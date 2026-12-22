import { logEventFromContext } from 'corsair/core';
import { CloroAPIError } from './client';
import { Monitor, Tasks, Utility } from './endpoints';
import { errorHandlers } from './error-handlers';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
	AuthMissingError: class AuthMissingError extends Error {},
}));

// unknown: tests call endpoints with a stub context, not the full plugin context.
type AnyEndpoint = (ctx: unknown, input: unknown) => Promise<unknown>;

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>();

function respond(
	status: number,
	body: object | unknown[],
	headers: Record<string, string> = {},
) {
	fetchMock.mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'Content-Type': 'application/json', ...headers },
			}),
	);
}

function createContext() {
	return {
		key: 'test-key',
		options: {},
		db: {
			snapshots: {
				upsertByEntityId: jest.fn().mockResolvedValue(undefined),
			},
		},
	};
}

function lastCall() {
	const [url, init] = fetchMock.mock.calls[fetchMock.mock.calls.length - 1]!;
	return {
		url: new URL(url),
		method: init.method,
		headers: new Headers(init.headers),
		body: init.body ? JSON.parse(String(init.body)) : undefined,
	};
}

const sources = [
	{
		position: 1,
		url: 'https://stripe.com/',
		label: 'Stripe | Financial Infrastructure',
		description: 'Stripe powers online payment processing.',
	},
	{
		position: 2,
		url: 'https://en.wikipedia.org/wiki/Stripe,_Inc.',
		label: 'Stripe, Inc. - Wikipedia',
	},
];

const citationPills = [
	{
		label: 'Stripe',
		citationPillId: 1,
		url: 'https://stripe.com/',
		domain: 'stripe.com',
		position: 1,
	},
];

beforeAll(() => {
	// unknown: the jest mock lacks fetch's static members, so it needs a two-step cast.
	global.fetch = fetchMock as unknown as typeof fetch;
});

beforeEach(() => {
	fetchMock.mockReset();
	jest.mocked(logEventFromContext).mockClear();
});

describe('monitor.chatgpt', () => {
	const answer = {
		text: 'Stripe is a financial infrastructure platform.',
		sources: [{ ...sources[0], footnote: true }],
		citationPills: [{ ...citationPills[0], type: 'searchResult' }],
		model: 'gpt-5-3',
		searchQueries: ['what does stripe do'],
		followUpForm: null,
	};

	it('posts the prompt with bearer auth and saves a snapshot', async () => {
		respond(200, { success: true, result: answer });
		const ctx = createContext();

		const result = await (Monitor.chatgpt as AnyEndpoint)(ctx, {
			prompt: 'What does Stripe do?',
			country: 'US',
			include: { markdown: true, searchQueries: true },
		});

		const { url, method, headers, body } = lastCall();
		expect(method).toBe('POST');
		expect(url.href).toBe('https://api.cloro.dev/v1/monitor/chatgpt');
		expect(headers.get('authorization')).toBe('Bearer test-key');
		expect(headers.get('content-type')).toContain('application/json');
		expect(body).toEqual({
			prompt: 'What does Stripe do?',
			country: 'US',
			include: { markdown: true, searchQueries: true },
		});
		expect(result).toEqual({ success: true, result: answer });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'chatgpt:US:any:What does Stripe do?',
			expect.objectContaining({
				engine: 'chatgpt',
				model: 'gpt-5-3',
				sourceUrls: ['https://stripe.com/'],
			}),
		);
		expect(logEventFromContext).toHaveBeenCalledWith(
			ctx,
			'cloro.monitor.chatgpt',
			{ sourceCount: 1 },
			'completed',
		);
	});

	it('returns the credits cloro charged from X-Credits-Charged', async () => {
		respond(
			200,
			{ success: true, result: answer },
			{ 'X-Credits-Charged': '9', 'X-Credits-Remaining': '1234' },
		);

		const result = await (Monitor.chatgpt as AnyEndpoint)(createContext(), {
			prompt: 'What does Stripe do?',
			country: 'US',
			state: 'CA',
		});

		// The charge is kept for metering; the account balance is not returned.
		expect(result).toEqual({
			success: true,
			result: answer,
			creditsCharged: 9,
		});
	});

	it('leaves creditsCharged out when the header is missing or not a number', async () => {
		respond(
			200,
			{ success: true, result: answer },
			{ 'X-Credits-Charged': 'n/a' },
		);

		const result = await (Monitor.chatgpt as AnyEndpoint)(createContext(), {
			prompt: 'What does Stripe do?',
			country: 'US',
		});

		expect(result).toEqual({ success: true, result: answer });
	});

	it('accepts a multi-turn prompt and an array result', async () => {
		respond(200, {
			success: true,
			result: [answer, { ...answer, text: 'Second answer' }],
		});
		const ctx = createContext();

		await (Monitor.chatgpt as AnyEndpoint)(ctx, {
			prompt: ['What does Stripe do?', 'Who founded it?'],
			country: 'GB',
		});

		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'chatgpt:GB:any:What does Stripe do?\nWho founded it?',
			expect.objectContaining({ text: 'Second answer' }),
		);
	});

	it('rejects more than 5 prompts', async () => {
		await expect(
			(Monitor.chatgpt as AnyEndpoint)(createContext(), {
				prompt: ['1', '2', '3', '4', '5', '6'],
				country: 'US',
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('monitor.gemini', () => {
	it('posts to /v1/monitor/gemini and parses shopping cards', async () => {
		const result = {
			text: 'Stripe offers payment APIs.',
			sources,
			shoppingCards: [
				{
					position: 1,
					title: 'Stripe Terminal Reader',
					productLink: 'https://example.com/reader',
					productId: 'p1',
					price: { value: 59, currency: 'USD', raw: '$59.00' },
				},
			],
		};
		respond(200, { success: true, result });

		const response = await (Monitor.gemini as AnyEndpoint)(createContext(), {
			prompt: 'What does Stripe do?',
			country: 'US',
		});

		expect(lastCall().url.pathname).toBe('/v1/monitor/gemini');
		expect(response).toEqual({ success: true, result });
	});
});

describe('monitor.googleAiMode', () => {
	it('accepts gl instead of country', async () => {
		const result = {
			text: 'Popular picks include the Brooks Adrenaline.',
			sources: [
				{ ...sources[0], redirectLink: 'https://www.google.com/goto?url=x' },
			],
			places: [{ title: 'Fleet Feet', index: 1, rating: 4.8 }],
		};
		respond(200, { success: true, result });
		const ctx = createContext();

		await (Monitor.googleAiMode as AnyEndpoint)(ctx, {
			prompt: 'best running shoes for flat feet',
			gl: 'us',
			hl: 'en',
		});

		const { url, body } = lastCall();
		expect(url.pathname).toBe('/v1/monitor/aimode');
		expect(body).toEqual({
			prompt: 'best running shoes for flat feet',
			gl: 'us',
			hl: 'en',
		});
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'aimode:US:any:best running shoes for flat feet',
			expect.anything(),
		);
	});

	it('requires country or gl', async () => {
		await expect(
			(Monitor.googleAiMode as AnyEndpoint)(createContext(), {
				prompt: 'best running shoes',
			}),
		).rejects.toThrow('Provide country or gl');
	});

	it('rejects location and uule together', async () => {
		await expect(
			(Monitor.googleAiMode as AnyEndpoint)(createContext(), {
				prompt: 'running shoes',
				country: 'US',
				location: 'Austin,Texas,United States',
				uule: 'w+CAIQICIN',
			}),
		).rejects.toThrow('mutually exclusive');
	});
});

describe('monitor.googleSearch', () => {
	const result = {
		organicResults: [
			{
				position: 1,
				title: 'Running Shoes',
				link: 'https://www.nike.com/w/running-shoes',
				displayedLink: 'nike.com',
				snippet: 'Find running shoes.',
				page: 1,
			},
			{
				position: 11,
				title: 'Best Running Shoes',
				link: 'https://www.runnersworld.com/gear/',
				page: 2,
			},
		],
		peopleAlsoAsk: [
			{ question: 'What are the best running shoes?', type: 'LINK' },
		],
		relatedSearches: [
			{
				query: 'running shoes women',
				link: 'https://www.google.com/search?q=x',
			},
		],
		ads: [
			{ position: 1, blockPosition: 'top', type: 'RESULT', title: 'Shop Now' },
		],
		aioverview: {
			text: 'Running shoes are designed for...',
			sources: [
				{
					position: 1,
					url: 'https://www.runnersworld.com/',
					label: 'Runners World',
				},
			],
		},
	};

	it('pages through results and returns the AI Overview', async () => {
		respond(200, { success: true, result });
		const ctx = createContext();

		const response = await (Monitor.googleSearch as AnyEndpoint)(ctx, {
			query: 'running shoes',
			country: 'US',
			pages: 2,
			include: { aioverview: { markdown: true } },
		});

		const { url, body } = lastCall();
		expect(url.pathname).toBe('/v1/monitor/google');
		expect(body.pages).toBe(2);
		expect(response).toEqual({ success: true, result });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'google:US:any:running shoes',
			expect.objectContaining({
				text: 'Running shoes are designed for...',
				sourceUrls: [
					'https://www.nike.com/w/running-shoes',
					'https://www.runnersworld.com/gear/',
				],
			}),
		);
	});

	it('accepts a null aioverview', async () => {
		respond(200, {
			success: true,
			result: { organicResults: [], aioverview: null },
		});

		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				query: 'running shoes',
				country: 'US',
			}),
		).resolves.toMatchObject({ result: { aioverview: null } });
	});

	it('accepts a Google search url on its own', async () => {
		respond(200, { success: true, result: { organicResults: [] } });

		await (Monitor.googleSearch as AnyEndpoint)(createContext(), {
			url: 'https://www.google.com/search?q=running+shoes&gl=us',
		});

		expect(lastCall().body).toEqual({
			url: 'https://www.google.com/search?q=running+shoes&gl=us',
		});
	});

	it('rejects url combined with pages', async () => {
		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				url: 'https://www.google.com/search?q=x',
				pages: 2,
			}),
		).rejects.toThrow();
	});

	it('rejects more than 10 pages', async () => {
		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				query: 'running shoes',
				country: 'US',
				pages: 11,
			}),
		).rejects.toThrow();
	});
});

// What cloro sent on 2026-12-22 that its description doesn't mention. It had
// already charged for these answers, so refusing one loses it.
describe('answers that differ from the description', () => {
	it('keeps a Google answer whose sources have a null description and pills no url', async () => {
		const result = {
			organicResults: [{ position: 1, title: 'Running Shoes', link: null }],
			peopleAlsoAsk: [
				{
					question: 'Which running shoe is best?',
					type: 'AIOVERVIEW',
					sources: [{ label: 'Reddit', position: 1, description: null }],
				},
			],
			aioverview: {
				text: 'An API gateway sits in front of services.',
				citationPills: [{ label: 'Kong', citationPillId: 1, position: 1 }],
			},
		};
		respond(200, { success: true, result }, { 'X-Credits-Charged': '5' });

		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				query: 'best running shoes',
				country: 'US',
				include: { aioverview: true, paaAioverview: true },
			}),
		).resolves.toEqual({ success: true, result, creditsCharged: 5 });
	});

	it('keeps a ChatGPT product with no rating', async () => {
		const result = {
			text: 'Try the Brooks Adrenaline.',
			model: null,
			inlineProducts: [
				{
					product: { title: 'Adrenaline GTS', rating: null, num_reviews: null },
					render_as: 'carousel',
				},
			],
		};
		respond(200, { success: true, result });
		const ctx = createContext();

		await expect(
			(Monitor.chatgpt as AnyEndpoint)(ctx, {
				prompt: 'best running shoes',
				country: 'US',
				include: { shopping: true, productDetails: true },
			}),
		).resolves.toEqual({ success: true, result });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'chatgpt:US:any:best running shoes',
			expect.objectContaining({ model: undefined, sourceUrls: [] }),
		);
	});

	it('returns result blocks and fields it does not know', async () => {
		const result = {
			sportsResults: { title: 'Premier League', standings: [] },
			hotelResults: [{ title: 'Hotels', brandNewField: 1 }],
			aBlockAddedLater: { items: [1] },
		};
		respond(200, { success: true, result });

		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				query: 'premier league table',
				country: 'US',
			}),
		).resolves.toEqual({ success: true, result });
	});

	it('still refuses an answer without a result', async () => {
		respond(200, { success: true });

		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				query: 'premier league table',
				country: 'US',
			}),
		).rejects.toThrow();
	});
});

describe('monitor.googleSearch options', () => {
	it('sends udm, infiniteScroll and aioverview.expand', async () => {
		respond(200, { success: true, result: {} });
		const input = {
			query: 'corsair sdk',
			country: 'US',
			device: 'ios',
			pages: 5,
			infiniteScroll: true,
			udm: 14,
			include: { aioverview: { markdown: true, expand: true } },
		};

		await (Monitor.googleSearch as AnyEndpoint)(createContext(), input);

		expect(lastCall().body).toEqual(input);
	});

	it('rejects a url with a location', async () => {
		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				url: 'https://www.google.com/search?q=x&gl=us',
				location: 'Austin,Texas,United States',
			}),
		).rejects.toThrow('Google search url');
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('monitor.googleProduct', () => {
	it('sends the token and returns the panel with its charge', async () => {
		const result = {
			productResults: [
				{
					title: "adidas Men's Adizero Boston 13",
					brand: 'adidas',
					rating: 4.69,
					stores: [{ name: 'adidas', price: { value: 140, currency: 'USD' } }],
				},
			],
		};
		respond(200, { success: true, result }, { 'X-Credits-Charged': '1' });

		const response = await (Monitor.googleProduct as AnyEndpoint)(
			createContext(),
			{ productResultToken: 'token-1' },
		);

		const { url, body } = lastCall();
		expect(url.pathname).toBe('/v1/monitor/google/product');
		expect(body).toEqual({ productResultToken: 'token-1' });
		expect(response).toEqual({ success: true, result, creditsCharged: 1 });
	});
});

describe('utility.resolveGoogleLink', () => {
	it('returns the destination and the fraction of a credit it cost', async () => {
		respond(
			200,
			{ url: 'https://www.dickssportinggoods.com/f/shop-running-shoes' },
			{ 'X-Credits-Charged': '0.1' },
		);

		const response = await (Utility.resolveGoogleLink as AnyEndpoint)(
			createContext(),
			{ url: 'https://www.google.com/goto?url=CAES' },
		);

		const { url, method, body } = lastCall();
		expect(method).toBe('POST');
		expect(url.pathname).toBe('/v1/monitor/google/goto');
		expect(body).toEqual({ url: 'https://www.google.com/goto?url=CAES' });
		expect(response).toEqual({
			url: 'https://www.dickssportinggoods.com/f/shop-running-shoes',
			creditsCharged: 0.1,
		});
	});
});

describe('tasks', () => {
	const taskId = 'b27a21e1-7c39-4aa2-a347-23e828c426f9';
	const task = {
		id: taskId,
		taskType: 'GOOGLE_NEWS',
		status: 'QUEUED',
		priority: 5,
		createdAt: '2026-12-22T12:00:00.000Z',
		latencyMs: null,
		idempotencyKey: null,
	};
	const credits = { creditsToCharge: 3, creditsCharged: null };
	const news = {
		taskType: 'GOOGLE_NEWS',
		priority: 5,
		payload: { query: 'Stripe', country: 'US' },
	};

	it('create queues one monitor call', async () => {
		respond(200, { success: true, task, credits });

		const response = await (Tasks.create as AnyEndpoint)(createContext(), news);

		const { url, method, body } = lastCall();
		expect(method).toBe('POST');
		expect(url.pathname).toBe('/v1/async/task');
		expect(body).toEqual(news);
		expect(response).toEqual({ success: true, task, credits });
	});

	it("create checks the payload with its own engine's schema", async () => {
		await expect(
			(Tasks.create as AnyEndpoint)(createContext(), {
				taskType: 'CHATGPT',
				payload: { query: 'Stripe', country: 'US' },
			}),
		).rejects.toThrow();
		await expect(
			(Tasks.create as AnyEndpoint)(createContext(), {
				taskType: 'GOOGLE',
				payload: { query: 'Stripe' },
			}),
		).rejects.toThrow('Provide query with country or gl');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('create names the task that already holds an idempotency key', async () => {
		respond(409, {
			success: false,
			error: {
				code: 'RESOURCE_ALREADY_EXISTS',
				message: 'Task already exists',
				details: { field: 'idempotencyKey', value: 'k1', taskId },
			},
		});

		await expect(
			(Tasks.create as AnyEndpoint)(createContext(), {
				...news,
				idempotencyKey: 'k1',
			}),
		).rejects.toThrow(
			`409 RESOURCE_ALREADY_EXISTS: Task already exists. Its task id is ${taskId}.`,
		);
	});

	it('create is not sent again after a 5xx, which may have queued it', async () => {
		respond(502, { success: false, error: { code: 'X', message: 'Bad' } });

		const error = (await (Tasks.create as AnyEndpoint)(
			createContext(),
			news,
		).catch((e: Error) => e)) as CloroAPIError;

		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.SERVER_ERROR.handler(error)).toMatchObject({
			maxRetries: 0,
		});
	});

	it('createBatch sends a bare list and returns each outcome', async () => {
		const reply = {
			success: true,
			summary: { total: 2, succeeded: 1, failed: 1 },
			results: [
				{ success: true, index: 0, task, credits },
				{
					success: false,
					index: 1,
					error: {
						code: 'INSUFFICIENT_CREDITS',
						message: 'Insufficient credits',
						timestamp: '2026-12-22T12:00:00.000Z',
					},
				},
			],
		};
		respond(200, reply);

		const response = await (Tasks.createBatch as AnyEndpoint)(createContext(), {
			tasks: [news, news],
		});

		expect(lastCall().url.pathname).toBe('/v1/async/task/batch');
		expect(lastCall().body).toEqual([news, news]);
		expect(response).toEqual(reply);
	});

	it.each([
		['an answer', { newsResults: [{ title: 'Stripe' }] }],
		['a multi-turn answer', [{ text: 'one' }, { text: 'two' }]],
		['an error', { error: { code: 'TIMEOUT', message: 'No result' } }],
	])('get returns %s', async (_name, answer) => {
		const reply = { task: { ...task, status: 'COMPLETED' }, response: answer };
		respond(200, reply);

		await expect(
			(Tasks.get as AnyEndpoint)(createContext(), { taskId }),
		).resolves.toEqual(reply);
		expect(lastCall().method).toBe('GET');
		expect(lastCall().url.pathname).toBe(`/v1/async/task/${taskId}`);
	});

	it('get takes only a task id, so nothing else reaches the path', async () => {
		await expect(
			(Tasks.get as AnyEndpoint)(createContext(), { taskId: '../../credits' }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('queueStatus and clearQueue read and empty the queue', async () => {
		const status = {
			queuedTasks: 1,
			processingTasks: 0,
			priorityBreakdown: [{ priority: 5, count: 1 }],
			concurrency: { used: 0, max: 1 },
		};
		respond(200, status);
		await expect(
			(Tasks.queueStatus as AnyEndpoint)(createContext(), undefined),
		).resolves.toEqual(status);
		expect(lastCall().url.pathname).toBe('/v1/async/status');

		respond(200, { success: true, cleared: 1 });
		await expect(
			(Tasks.clearQueue as AnyEndpoint)(createContext(), undefined),
		).resolves.toEqual({ success: true, cleared: 1 });
		expect(lastCall().method).toBe('DELETE');
		expect(lastCall().url.pathname).toBe('/v1/async/queue');
	});

	it('with your own key, create takes a priority and an idempotency key', async () => {
		respond(200, { success: true, task });
		const input = { ...news, priority: 9, idempotencyKey: 'daily-1' };

		await (Tasks.create as AnyEndpoint)(createContext(), input);

		expect(lastCall().body).toEqual(input);
	});

	it('clearQueue is not sent again after a 5xx, which may have cleared it', async () => {
		respond(502, { error: { code: 'BAD_GATEWAY' } });

		const error = await (Tasks.clearQueue as AnyEndpoint)(
			createContext(),
			undefined,
		).catch((e: Error) => e);

		await expect(
			errorHandlers.SERVER_ERROR.handler(error as Error),
		).resolves.toMatchObject({ maxRetries: 0 });
	});

	// Corsair's key has one queue for every customer.
	it.each([
		['createBatch', Tasks.createBatch, { tasks: [news] }],
		['queueStatus', Tasks.queueStatus, {}],
		['clearQueue', Tasks.clearQueue, {}],
		['create with a priority', Tasks.create, { ...news, priority: 10 }],
		[
			'create with an idempotency key',
			Tasks.create,
			// No priority, which would be refused first.
			{
				taskType: news.taskType,
				payload: news.payload,
				idempotencyKey: 'daily-1',
			},
		],
	])('%s is refused under managed pricing', async (_name, endpoint, input) => {
		const ctx = {
			...createContext(),
			options: { authType: 'managed_pricing' },
		};

		await expect((endpoint as AnyEndpoint)(ctx, input)).rejects.toThrow(
			/managed_pricing/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('monitor.googleNews', () => {
	it('posts the query and saves article links', async () => {
		const result = {
			newsResults: [
				{
					position: 1,
					title: 'Stripe launches new feature',
					link: 'https://techcrunch.com/stripe',
					source: 'TechCrunch',
					date: '2 hours ago',
					page: 1,
				},
			],
		};
		respond(200, { success: true, result });
		const ctx = createContext();

		const response = await (Monitor.googleNews as AnyEndpoint)(ctx, {
			query: 'Stripe',
			country: 'US',
		});

		expect(lastCall().url.pathname).toBe('/v1/monitor/google/news');
		expect(response).toEqual({ success: true, result });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'googleNews:US:any:Stripe',
			expect.objectContaining({
				sourceUrls: ['https://techcrunch.com/stripe'],
			}),
		);
	});
});

describe('monitor.bingSearch', () => {
	const result = {
		organicResults: [
			{
				position: 1,
				title: 'Stripe | Financial Infrastructure',
				link: 'https://stripe.com/',
				displayedLink: 'https://stripe.com',
				snippet: 'Stripe powers online payment processing.',
				page: 1,
			},
			{
				position: 2,
				title: 'Stripe, Inc. - Wikipedia',
				link: 'https://en.wikipedia.org/wiki/Stripe,_Inc.',
				displayedLink: 'https://en.wikipedia.org',
				snippet: 'Stripe is a payments company.',
				page: 1,
			},
		],
		aioverview: {
			text: 'Stripe is a payments platform.',
			sources: [
				{
					position: 1,
					label: 'Stripe',
					url: 'https://stripe.com/',
					description: null,
				},
			],
			citationPills,
		},
		peopleAlsoAsk: [
			{
				question: 'Is Stripe free?',
				type: 'LINK',
				link: 'https://stripe.com/pricing',
			},
		],
	};

	it('posts to /v1/monitor/bing and saves the AI Overview and result links', async () => {
		respond(200, { success: true, result }, { 'X-Credits-Charged': '5' });
		const ctx = createContext();

		const response = await (Monitor.bingSearch as AnyEndpoint)(ctx, {
			query: 'stripe',
			country: 'US',
			pages: 2,
			include: { aioverview: { markdown: true } },
		});

		const { url, body } = lastCall();
		expect(url.href).toBe('https://api.cloro.dev/v1/monitor/bing');
		expect(body).toEqual({
			query: 'stripe',
			country: 'US',
			pages: 2,
			include: { aioverview: { markdown: true } },
		});
		expect(response).toEqual({ success: true, result, creditsCharged: 5 });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'bing:US:any:stripe',
			expect.objectContaining({
				engine: 'bing',
				text: 'Stripe is a payments platform.',
				sourceUrls: [
					'https://stripe.com/',
					'https://en.wikipedia.org/wiki/Stripe,_Inc.',
				],
			}),
		);
	});

	it('accepts aioverview as a boolean', async () => {
		respond(200, { success: true, result: { organicResults: [] } });

		await (Monitor.bingSearch as AnyEndpoint)(createContext(), {
			query: 'stripe',
			country: 'GB',
			include: { aioverview: true },
		});

		expect(lastCall().body.include).toEqual({ aioverview: true });
	});

	it('rejects a query over 3,500 characters before calling cloro', async () => {
		await expect(
			(Monitor.bingSearch as AnyEndpoint)(createContext(), {
				query: 'a'.repeat(3501),
				country: 'US',
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('rejects more than 10 pages', async () => {
		await expect(
			(Monitor.bingSearch as AnyEndpoint)(createContext(), {
				query: 'stripe',
				country: 'US',
				pages: 11,
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('monitor.bingAiMode', () => {
	it('posts to /v1/monitor/bing/aimode and parses places and ads', async () => {
		const result = {
			text: 'Stripe is a financial infrastructure platform.',
			sources: [{ position: 1, label: 'Stripe', url: 'https://stripe.com/' }],
			citationPills,
			places: [
				{
					index: 0,
					title: 'Stripe HQ',
					placeId: 'YN123',
					phone: '+1 888 926 2289',
					details: [{ label: 'Address', value: '354 Oyster Point Blvd' }],
				},
			],
			ads: [
				{
					position: 1,
					type: 'RESULT',
					title: 'Stripe Payments',
					url: 'https://stripe.com/payments',
					domain: 'stripe.com',
				},
			],
		};
		respond(200, { success: true, result });
		const ctx = createContext();

		const response = await (Monitor.bingAiMode as AnyEndpoint)(ctx, {
			prompt: 'What does Stripe do?',
			country: 'US',
			state: 'CA',
			include: { ads: true },
		});

		const { url, body } = lastCall();
		expect(url.pathname).toBe('/v1/monitor/bing/aimode');
		expect(body).toEqual({
			prompt: 'What does Stripe do?',
			country: 'US',
			state: 'CA',
			include: { ads: true },
		});
		expect(response).toEqual({ success: true, result });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'bingAimode:US:CA:What does Stripe do?',
			expect.objectContaining({
				engine: 'bingAimode',
				area: 'CA',
				sourceUrls: ['https://stripe.com/'],
			}),
		);
	});

	it('requires country', async () => {
		await expect(
			(Monitor.bingAiMode as AnyEndpoint)(createContext(), {
				prompt: 'What does Stripe do?',
			}),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('monitor.metaAi', () => {
	it('posts to /v1/monitor/meta-ai and parses search steps and places', async () => {
		const result = {
			text: 'Stripe is a payments company.',
			sources: [{ position: 1, label: 'Stripe', url: 'https://stripe.com/' }],
			citationPills: [
				{
					label: 'Stripe',
					url: 'https://stripe.com/',
					domain: 'stripe.com',
					citationPillId: 1,
				},
			],
			searchQueries: ['what does stripe do'],
			searchSteps: ['Searching the web'],
			searchedPages: [
				{ position: 1, label: 'Stripe', url: 'https://stripe.com/' },
			],
			places: [{ position: 1, placeId: '1234', title: 'Stripe HQ' }],
		};
		respond(200, { success: true, result }, { 'X-Credits-Charged': '4' });
		const ctx = createContext();

		const response = await (Monitor.metaAi as AnyEndpoint)(ctx, {
			prompt: 'What does Stripe do?',
			country: 'US',
			include: { markdown: true, placeDetails: true },
		});

		const { url, body } = lastCall();
		expect(url.pathname).toBe('/v1/monitor/meta-ai');
		expect(body.include).toEqual({ markdown: true, placeDetails: true });
		expect(response).toEqual({ success: true, result, creditsCharged: 4 });
		expect(ctx.db.snapshots.upsertByEntityId).toHaveBeenCalledWith(
			'metaAi:US:any:What does Stripe do?',
			expect.objectContaining({
				engine: 'metaAi',
				text: 'Stripe is a payments company.',
				sourceUrls: ['https://stripe.com/'],
			}),
		);
	});
});

describe('utility', () => {
	it('countries passes the model filter', async () => {
		respond(200, ['US', 'GB', 'DE']);

		const result = await (Utility.countries as AnyEndpoint)(createContext(), {
			model: 'chatgpt',
		});

		const { url, method } = lastCall();
		expect(method).toBe('GET');
		expect(url.pathname).toBe('/v1/countries');
		expect(url.searchParams.get('model')).toBe('chatgpt');
		expect(result).toEqual(['US', 'GB', 'DE']);
	});

	it('countries takes the Bing and Meta AI models and not the dropped ones', async () => {
		respond(200, ['US']);

		await (Utility.countries as AnyEndpoint)(createContext(), {
			model: 'meta_ai',
		});
		expect(lastCall().url.searchParams.get('model')).toBe('meta_ai');

		for (const model of ['perplexity', 'copilot']) {
			await expect(
				(Utility.countries as AnyEndpoint)(createContext(), { model }),
			).rejects.toThrow();
		}
	});

	it('states requires an uppercase country code', async () => {
		respond(200, [{ code: 'CA', name: 'California' }]);

		await expect(
			(Utility.states as AnyEndpoint)(createContext(), { country: 'US' }),
		).resolves.toEqual([{ code: 'CA', name: 'California' }]);
		expect(lastCall().url.searchParams.get('country')).toBe('US');

		await expect(
			(Utility.states as AnyEndpoint)(createContext(), { country: 'usa' }),
		).rejects.toThrow();
	});

	it('credits is refused under managed pricing', async () => {
		fetchMock.mockClear();
		const ctx = {
			...createContext(),
			options: { authType: 'managed_pricing' },
		};

		await expect((Utility.credits as AnyEndpoint)(ctx, {})).rejects.toThrow(
			/managed_pricing/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('credits reads the balance', async () => {
		respond(200, { remaining: 462, perCycle: null, cycleResetsAt: null });

		await expect(
			(Utility.credits as AnyEndpoint)(createContext(), {}),
		).resolves.toEqual({ remaining: 462, perCycle: null, cycleResetsAt: null });
		expect(lastCall().url.pathname).toBe('/v1/credits');
	});
});

describe('errors', () => {
	it('maps 401 to CloroAPIError with the error code', async () => {
		respond(401, {
			success: false,
			error: {
				code: 'INVALID_OR_EXPIRED_API_KEY',
				message: 'Invalid or expired API key',
				timestamp: '2026-10-16T12:00:00.000Z',
			},
		});

		const error = (await (Utility.credits as AnyEndpoint)(
			createContext(),
			{},
		).catch((e: Error) => e)) as CloroAPIError;

		expect(error).toBeInstanceOf(CloroAPIError);
		expect(error.status).toBe(401);
		expect(error.code).toBe('INVALID_OR_EXPIRED_API_KEY');
		expect(error.message).toBe(
			'401 INVALID_OR_EXPIRED_API_KEY: Invalid or expired API key',
		);
		expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	});

	it('says which field cloro refused and why', async () => {
		respond(400, {
			success: false,
			error: {
				code: 'VALIDATION_ERROR',
				message: 'Request validation failed',
				details: [
					{ field: 'pages', message: 'Google stops at page 3.' },
					{ field: 'country', message: 'Not supported.' },
				],
			},
		});

		await expect(
			(Monitor.googleSearch as AnyEndpoint)(createContext(), {
				query: 'x',
				country: 'US',
				pages: 5,
			}),
		).rejects.toThrow(
			'400 VALIDATION_ERROR: Request validation failed. pages: Google stops at page 3. country: Not supported.',
		);
	});

	it('scrubs the key from an error body that echoes it', async () => {
		respond(400, {
			success: false,
			error: { code: 'BAD_REQUEST', message: 'Bad key test-key in request' },
		});

		const error = (await (Utility.countries as AnyEndpoint)(
			createContext(),
			{},
		).catch((e: Error) => e)) as CloroAPIError;

		expect(error.status).toBe(400);
		expect(error.message).not.toContain('test-key');
		expect(JSON.stringify(error.body)).not.toContain('test-key');
	});

	it('keeps the status and Retry-After when an error body fails mid-read', async () => {
		fetchMock.mockImplementationOnce(async () => {
			const body = new ReadableStream({
				start(controller) {
					controller.error(new TypeError('terminated'));
				},
			});
			return new Response(body, {
				status: 503,
				headers: { 'Retry-After': '7' },
			});
		});

		const error = (await (Utility.countries as AnyEndpoint)(
			createContext(),
			{},
		).catch((e: Error) => e)) as CloroAPIError;

		expect(error).toBeInstanceOf(CloroAPIError);
		expect(error.status).toBe(503);
		expect(error.retryAfter).toBe(7_000);
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
	});

	it('wraps a network failure in CloroAPIError', async () => {
		fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));

		const error = (await (Utility.countries as AnyEndpoint)(
			createContext(),
			{},
		).catch((e: Error) => e)) as CloroAPIError;

		expect(error).toBeInstanceOf(CloroAPIError);
		expect(error.message).toBe('fetch failed');
		expect(error.status).toBeUndefined();
	});

	it('does not retry insufficient credits', async () => {
		respond(403, {
			success: false,
			error: { code: 'INSUFFICIENT_CREDITS', message: 'Insufficient credits' },
		});

		const error = (await (Monitor.gemini as AnyEndpoint)(createContext(), {
			prompt: 'x',
			country: 'US',
		}).catch((e: Error) => e)) as CloroAPIError;

		expect(errorHandlers.INSUFFICIENT_CREDITS_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.INSUFFICIENT_CREDITS_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
	});

	it('hands a 429 to the rate-limit handler after one request', async () => {
		respond(429, {
			success: false,
			error: {
				code: 'CONCURRENCY_LIMIT_EXCEEDED',
				message: 'Concurrency limit exceeded',
				details: { limit: 10 },
			},
		});

		const error = (await (Monitor.googleNews as AnyEndpoint)(createContext(), {
			query: 'Stripe',
			country: 'US',
		}).catch((e: Error) => e)) as CloroAPIError;

		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error.status).toBe(429);
		expect(error.code).toBe('CONCURRENCY_LIMIT_EXCEEDED');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toMatchObject({
			maxRetries: 3,
		});
	});

	it('waits for Retry-After on a 503', async () => {
		respond(
			503,
			{
				success: false,
				error: {
					code: 'SERVICE_UNAVAILABLE',
					message: 'Service temporarily unavailable',
				},
			},
			{ 'Retry-After': '30' },
		);

		const error = (await (Utility.credits as AnyEndpoint)(
			createContext(),
			{},
		).catch((e: Error) => e)) as CloroAPIError;

		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(error.status).toBe(503);
		expect(error.retryAfter).toBe(30_000);
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.SERVER_ERROR.handler(error)).toMatchObject({
			maxRetries: 2,
			headersRetryAfterMs: 30_000,
		});
	});

	it('surfaces MODEL_UNAVAILABLE as a non-retried 400', async () => {
		respond(400, {
			success: false,
			error: {
				code: 'MODEL_UNAVAILABLE',
				message: "We're currently unable to access Meta AI.",
			},
		});

		const error = (await (Monitor.metaAi as AnyEndpoint)(createContext(), {
			prompt: 'x',
			country: 'US',
		}).catch((e: Error) => e)) as CloroAPIError;

		expect(error.code).toBe('MODEL_UNAVAILABLE');
		expect(errorHandlers.VALIDATION_ERROR.match(error)).toBe(true);
	});

	it('does not retry a client timeout', async () => {
		const error = new CloroAPIError('The operation was aborted due to timeout');
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(false);
		expect(errorHandlers.TIMEOUT_ERROR.match(error)).toBe(true);
		expect(await errorHandlers.TIMEOUT_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
	});

	it('fails zod validation when success is false in a 200', async () => {
		respond(200, { success: false, result: {} });

		const error = (await (Monitor.googleNews as AnyEndpoint)(createContext(), {
			query: 'Stripe',
			country: 'US',
		}).catch((e: Error) => e)) as Error;

		expect(error.name).toBe('ZodError');
		expect(errorHandlers.VALIDATION_ERROR.match(error)).toBe(true);
	});
});
