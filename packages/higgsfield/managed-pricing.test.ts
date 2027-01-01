import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { submit } from './endpoints/generations';
import { higgsfield } from './index';
import { MAX_COST_CENTS } from './limits';
import { parseManagedRunId } from './managed';
import { MANAGED_FIELDS, MANAGED_MODELS } from './managed-models';
import { REQUEST_ID } from './test-fixtures';

// Calls on Corsair's key, through createCorsair with Hub configured: what Hub is
// asked, what reaches Higgsfield, and what is refused because the account is shared.

const HUB = 'https://hub.test';
const KLING = 'kling-video/v4.0/text-to-video';
const KLING_RATES =
	'Standard self-serve rates in USD per video second: 720p: $0.1257; 1080p: $0.1879; 4K: $0.549. Total price = selected rate × output duration in seconds.\n\nHDR adds $0.047 per second of output video at 1080p or $0.078 at 4K, after base-price discounts, including fixed-price agreements. SDR has no additional charge.';
const IMAGE = 'higgsfield-ai/soul/v2/standard';
// unknown: request bodies are parsed JSON, read with matchers.
type Json = Record<string, unknown>;
type Sent = { url: string; body: Json; headers: Headers };

const start = {
	plugin: 'higgsfield',
	role: 'start',
	id_path: 'request_id',
	status_operation: 'requests.status',
	cap_path: 'maxCostCents',
	cap_max: MAX_COST_CENTS,
};
const read = { plugin: 'higgsfield', id_arg: 'requestId' };

async function managed(
	answers: {
		quote?: Json;
		status?: Json;
		submit?: number;
		unanswered?: number;
		whilePricing?: () => void;
	} = {},
) {
	const sent: Sent[] = [];
	let unanswered = answers.unanswered ?? 0;
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			headers: new Headers(init?.headers),
		});
		if (url.endsWith('/managed-pricing/credentials'))
			return Response.json({ api_key: 'our-id:our-secret', expires_in: 300 });
		if (url.endsWith('/managed-pricing/job-kinds'))
			return Response.json({
				kinds: [
					{ ...start, operation: 'generations.run' },
					{ ...start, operation: 'generations.submit' },
					{
						...read,
						operation: 'requests.status',
						role: 'status',
						status_path: 'status',
						usage_path: 'cost_usd',
					},
					{ ...read, operation: 'requests.cancel', role: 'scoped' },
				],
			});
		if (url.includes('/estimate/')) {
			answers.whilePricing?.();
			return Response.json(
				answers.quote ?? { type: 'estimate', credits: '0.050', usd: '0.004' },
			);
		}
		if (url.includes('api.higgsfield.ai/models'))
			return Response.json({
				total: 2,
				items: [
					{
						slug: KLING,
						base_credits: '0.0000',
						input_schema: {
							type: 'object',
							properties: {
								prompt: { type: 'string' },
								dynamic_range: { type: 'string' },
							},
						},
					},
					{ slug: 'kling-video/v4.0/video-edit', base_credits: '0.0000' },
				],
			});
		if (unanswered && url.endsWith(`ai/${KLING}`)) {
			unanswered--;
			throw new TypeError('fetch failed');
		}
		if (answers.submit && url.includes('api.higgsfield.ai'))
			return Response.json({ detail: 'boom' }, { status: answers.submit });
		if (url.includes('api.higgsfield.ai'))
			return Response.json({
				status: 'queued',
				request_id: REQUEST_ID,
				status_url: `https://api.higgsfield.ai/requests/${REQUEST_ID}/status`,
				cancel_url: `https://api.higgsfield.ai/requests/${REQUEST_ID}/cancel`,
				...(url.endsWith('/status') && answers.status),
			});
		return Response.json({});
	});
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'higgsfield', 'default');
	const corsair = createCorsair({
		plugins: [higgsfield({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: '0123456789abcdef0123456789abcdef',
		// A dev key would otherwise start the dev tunnel, which outlives the test.
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 's',
			apiUrl: HUB,
			tunnel: false,
		},
	});
	open.push(testDb.cleanup);
	const to = (part: string) => sent.filter((s) => s.url.includes(part));
	return {
		api: corsair.higgsfield.api,
		toHiggsfield: () => to('api.higgsfield.ai'),
		ran: () =>
			to('api.higgsfield.ai').filter(
				(s) => !/\/(estimate|models|requests)\b/.test(s.url),
			),
		toHub: (path: string) => to(`${HUB}/managed-pricing/${path}`),
	};
}

const open: (() => void)[] = [];
afterEach(() => {
	for (const close of open.splice(0)) close();
	jest.restoreAllMocks();
});

const kling = (
	input: Json = {},
	maxCostCents?: number,
): { modelPath: string; input: Json; maxCostCents?: number } => ({
	modelPath: KLING,
	input: { prompt: 'waves', ...input },
	...(maxCostCents && { maxCostCents }),
});

describe("higgsfield on Corsair's key", () => {
	it('runs a model at the price it was quoted, and names the run with it', async () => {
		const { api, ran, toHiggsfield, toHub } = await managed({
			quote: { type: 'description', pricing_description: KLING_RATES },
			status: { status: 'completed', video: { url: 'https://cdn/x.mp4' } },
		});
		const run = await api.generations.submit(
			kling({ duration: 3, resolution: '720p' }, 38),
		);
		expect(run.request_id).toBe(`${REQUEST_ID}~0.3771`);
		// They answer to Corsair's key alone.
		expect(run.status_url ?? run.cancel_url).toBeUndefined();

		const done = await api.requests.status({ requestId: run.request_id });
		expect(done).toMatchObject({
			status: 'completed',
			request_id: run.request_id,
			cost_usd: 0.3771,
		});
		expect(toHub('credentials').map((s) => s.body)).toMatchObject([
			{ operation: 'generations.submit', cap: 38 },
			{ operation: 'requests.status', jobId: run.request_id },
		]);
		expect(toHub('jobs').map((s) => s.body)).toMatchObject([
			{ providerJobId: run.request_id },
			{
				providerJobId: run.request_id,
				providerStatus: 'completed',
				units: 0.3771,
			},
		]);
		expect(ran().map((s) => s.body)).toEqual([
			{ prompt: 'waves', duration: 3, resolution: '720p' },
		]);
		expect(toHiggsfield().at(-1)?.url).toBe(
			`https://api.higgsfield.ai/requests/${REQUEST_ID}/status`,
		);
		for (const call of toHiggsfield())
			expect(call.headers.get('authorization')).toBe('Key our-id:our-secret');
	});

	it.each(['failed', 'nsfw', 'canceled'])(
		'reports a run that ended %s as free',
		async (status) => {
			const { api, toHub } = await managed({ status: { status } });
			const requestId = `${REQUEST_ID}~0.3771`;
			expect(await api.requests.status({ requestId })).toMatchObject({
				status,
				cost_usd: 0,
			});
			expect(toHub('jobs/report')[0]?.body).toMatchObject({ units: 0 });
		},
	);

	it('says nothing of the cost while a run goes on', async () => {
		const { api } = await managed({ status: { status: 'in_progress' } });
		const requestId = `${REQUEST_ID}~0.3771`;
		expect(await api.requests.status({ requestId })).not.toHaveProperty(
			'cost_usd',
		);
	});

	it('answers a run that ends within the wait with its cost', async () => {
		const { api } = await managed({
			status: { status: 'completed', images: [{ url: 'https://cdn/x.png' }] },
		});
		expect(
			await api.generations.run({
				modelPath: IMAGE,
				input: { prompt: 'a boat' },
				waitSeconds: 4,
			}),
		).toMatchObject({
			status: 'completed',
			request_id: `${REQUEST_ID}~0.004`,
			cost_usd: 0.004,
		});
	});

	it('sends the fields that set the price even when the caller left them out', async () => {
		const { api, ran } = await managed({
			quote: { type: 'description', pricing_description: KLING_RATES },
		});
		await api.generations.submit(kling({}, 188));
		expect(ran()[0]?.body).toEqual({
			prompt: 'waves',
			duration: 10,
			resolution: '1080p',
		});
	});

	it('refuses a run over its limit, before it starts, and says what to pass', async () => {
		const { api, ran } = await managed({
			quote: { type: 'description', pricing_description: KLING_RATES },
		});
		await expect(api.generations.submit(kling())).rejects.toMatchObject({
			status: 400,
			message:
				'higgsfield: this run costs $1.879 (duration 10, resolution 1080p) and maxCostCents is 20. Pass maxCostCents: 188 to run it. Nothing ran.',
		});
		await expect(
			api.generations.submit(kling({ resolution: '4k' }, 400)),
		).rejects.toThrow("Corsair's key runs up to $4");
		expect(ran()).toEqual([]);
	});

	it('keeps the approved price for the retry of a submit that got no answer', async () => {
		const answers = {
			quote: { type: 'description', pricing_description: KLING_RATES },
			unanswered: 1,
		};
		const { api, ran, toHiggsfield } = await managed(answers);
		const run = api.generations.submit(kling({ duration: 5 }, 94));
		// What it would cost a moment later, over the limit.
		while (ran().length === 0) await new Promise((r) => setTimeout(r, 1));
		answers.quote = { type: 'estimate', pricing_description: '' };
		Object.assign(answers.quote, { usd: '9.000' });
		expect((await run).request_id).toBe(`${REQUEST_ID}~0.9395`);
		expect(
			toHiggsfield().filter((s) => s.url.includes('/estimate/')),
		).toHaveLength(1);
		const [first, second] = ran();
		expect(second?.body).toEqual(first?.body);
		expect(second?.headers.get('idempotency-key')).toBe(
			first?.headers.get('idempotency-key'),
		);
	});

	it.each<[string, (args: ReturnType<typeof kling>) => void]>([
		[
			'model',
			(args) => {
				args.modelPath = 'kling-video/v3.0/4k/text-to-video';
			},
		],
		[
			'input',
			(args) => {
				args.input.duration = 15;
			},
		],
		[
			'limit',
			(args) => {
				args.maxCostCents = 30;
			},
		],
	])(
		'prices again when only the %s differs from a failed submit',
		async (_what, change) => {
			const answers: Parameters<typeof managed>[0] = {
				quote: { type: 'estimate', usd: '0.100' },
				submit: 503,
			};
			const { api, ran } = await managed(answers);
			const args = kling({ duration: 3 });
			await expect(api.generations.submit(args)).rejects.toThrow('503');

			answers.submit = undefined;
			answers.quote = { type: 'estimate', usd: '3.000' };
			change(args);
			await expect(api.generations.submit(args)).rejects.toThrow(
				'this run costs $3',
			);
			expect(ran()).toHaveLength(1);
		},
	);

	it('prices again after a clear rejection, when nothing can have run', async () => {
		const answers: Parameters<typeof managed>[0] = {
			quote: { type: 'estimate', usd: '0.100' },
			submit: 423,
		};
		const { api, ran } = await managed(answers);
		const args = kling({ duration: 3 });
		await expect(api.generations.submit(args)).rejects.toThrow('423');
		answers.submit = undefined;
		answers.quote = { type: 'estimate', usd: '3.000' };
		await expect(api.generations.submit(args)).rejects.toThrow(
			'this run costs $3',
		);
		expect(ran()).toHaveLength(1);
	});

	it("does not take a call on your own key for an approval on Corsair's", async () => {
		const answers: Parameters<typeof managed>[0] = {
			quote: { type: 'estimate', usd: '3.000' },
			submit: 503,
		};
		const { ran } = await managed(answers);
		const args = kling();
		// Only what submit reads; the event log it can't write is a warning.
		const on = (authType: 'api_key' | 'managed_pricing') =>
			({ key: 'id:secret', options: { authType } }) as unknown as Parameters<
				typeof submit
			>[0];
		await expect(submit(on('api_key'), args)).rejects.toThrow('503');
		answers.submit = undefined;
		await expect(submit(on('managed_pricing'), args)).rejects.toThrow(
			'this run costs $3',
		);
		expect(ran()).toHaveLength(1);
	});

	it('sends the input it priced, whatever the caller does to it meanwhile', async () => {
		const image_urls = ['https://example.com/a.png'];
		const { api, toHiggsfield, ran } = await managed({
			whilePricing: () => image_urls.push('https://example.com/b.png'),
		});
		await api.generations.submit({
			modelPath: 'xai/grok-imagine-image-2.0',
			input: { prompt: 'a boat', image_urls },
		});
		expect(image_urls).toHaveLength(2);
		const sent = { prompt: 'a boat', image_urls: image_urls.slice(0, 1) };
		expect(toHiggsfield().map((s) => s.body)).toEqual([sent, sent]);
		expect(ran()).toHaveLength(1);
	});

	it.each([[['0.1']], [true], [0.1], ['free'], ['0'], ['1e1'], ['']])(
		'takes %j for no price',
		async (usd) => {
			const { api, ran } = await managed({
				// The rates are right, and still not used in its place.
				quote: { usd, pricing_description: KLING_RATES },
			});
			await expect(api.generations.submit(kling({}, 400))).rejects.toThrow(
				"couldn't be read",
			);
			expect(ran()).toEqual([]);
		},
	);

	it("takes Higgsfield's own price over the rate", async () => {
		const { api } = await managed({
			quote: { type: 'estimate', usd: '0.100' },
		});
		const run = await api.generations.submit(kling());
		expect(run.request_id).toBe(`${REQUEST_ID}~0.1`);
	});

	it.each([
		['a rate that changed', KLING_RATES.replace('0.1879', '0.2879')],
		[
			'a new rate whose old number is now for something else',
			KLING_RATES.replace('1080p: $0.1879', '900p: $0.1879; 1080p: $0.2879'),
		],
		['a price it does not know', 'Pricing on request.'],
	])('does not run at %s', async (_what, pricing_description) => {
		const { api, ran } = await managed({
			quote: { type: 'description', pricing_description },
		});
		await expect(api.generations.submit(kling({}, 400))).rejects.toThrow(
			"Higgsfield's price for this changed",
		);
		expect(ran()).toEqual([]);
	});

	it.each<[Json, string]>([
		[{ modelPath: 'kling-video/v4.0/video-edit' }, 'this model needs your own'],
		[{ modelPath: 'soul-id' }, 'this model needs your own'],
		[{ modelPath: 'constructor' }, 'this model needs your own'],
		[{ input: { video_urls: ['https://x/v.mp4'] } }, 'video_urls needs your'],
		[{ input: { dynamic_range: 'hdr' } }, 'dynamic_range needs your own'],
		[{ input: { multi_shots: true } }, 'multi_shots needs your own'],
		[{ input: { duration: null } }, 'leave out duration'],
		[{ input: { duration: '5' } }, 'whole number of seconds'],
		[{ input: { duration: -1 } }, 'whole number of seconds'],
		[{ input: { duration: 2.5 } }, 'whole number of seconds'],
		[{ input: { resolution: '8k' } }, 'resolution 720p, 1080p, 4k'],
		[{ input: { resolution: 'constructor' } }, 'resolution 720p, 1080p, 4k'],
		[{ webhookUrl: 'https://example.com/hook' }, 'webhookUrl needs your own'],
		[{ idempotencyKey: 'mine' }, 'idempotencyKey needs your own'],
	])('refuses %j without asking Higgsfield', async (change, why) => {
		const { api, toHiggsfield } = await managed();
		const failed = api.generations.submit({ ...kling({}, 400), ...change });
		await expect(failed).rejects.toThrow(why);
		// Corsair's cloud cuts an app's words at 200 characters.
		await failed.catch((error) => {
			expect(error.status).toBe(400);
			expect(error.message.length).toBeLessThan(200);
		});
		expect(toHiggsfield()).toEqual([]);
	});

	it('keeps what belongs to the whole account for your own key', async () => {
		const { api, toHiggsfield } = await managed();
		const requestId = `${REQUEST_ID}~0.3771`;
		for (const call of [
			() => api.usage.get({}),
			() => api.requests.delete({ requestId }),
			() => api.files.createUploadUrl({ contentType: 'image/png' }),
			() => api.files.upload({ file: 'https://example.com/a.png' }),
			() => api.models.get({ modelPath: 'kling-video/v4.0/video-edit' }),
		])
			await expect(call()).rejects.toThrow('needs your own Higgsfield key');
		expect(toHiggsfield()).toEqual([]);
	});

	it('reads and cancels a run only by its whole name', async () => {
		const { api, toHiggsfield } = await managed();
		for (const call of [api.requests.status, api.requests.cancel])
			await expect(call({ requestId: REQUEST_ID })).rejects.toThrow(
				'pass the whole request_id',
			);
		expect(toHiggsfield()).toEqual([]);
		const requestId = `${REQUEST_ID}~0.3771`;
		expect(await api.requests.cancel({ requestId })).toEqual({
			request_id: requestId,
			status: 'canceled',
		});
		expect(toHiggsfield()[0]?.url).toBe(
			`https://api.higgsfield.ai/requests/${REQUEST_ID}/cancel`,
		);
	});

	it('lists the models it runs, with a price and the fields it takes', async () => {
		const { api } = await managed();
		const { total, items } = await api.models.list({ includeSchema: true });
		expect(total).toBe(1);
		expect(items[0]).toMatchObject({
			slug: KLING,
			price:
				'US dollars a second of video: $0.1257 at 720p; $0.1879 at 1080p; $0.549 at 4k.',
		});
		expect(items[0]).not.toHaveProperty('base_credits');
		expect(Object.keys(items[0]?.input_schema?.properties ?? {})).toEqual([
			'prompt',
		]);
		expect(await api.models.get({ modelPath: KLING })).toEqual(items[0]);
	});

	it('prices a run without starting it', async () => {
		const { api, ran } = await managed({
			quote: { type: 'description', pricing_description: KLING_RATES },
		});
		expect(
			await api.generations.estimate(kling({ duration: 5 })),
		).toMatchObject({ usd: '0.9395' });
		expect(ran()).toEqual([]);
	});

	it('does not tell a caller to repeat with a key they cannot pass', async () => {
		const { api } = await managed({ submit: 503 });
		const failed = api.generations.submit({
			modelPath: IMAGE,
			input: { prompt: 'a boat' },
		});
		await expect(failed).rejects.toThrow('503');
		await expect(failed).rejects.not.toThrow('idempotencyKey');
	});

	it('has a price for every model and a rate for each default', () => {
		expect(Object.keys(MANAGED_MODELS)).toHaveLength(96);
		for (const { price, perSecond } of Object.values(MANAGED_MODELS)) {
			expect(price).toMatch(/\$0\.\d/);
			if (!perSecond) continue;
			const { by, rates, defaults, quoted } = perSecond;
			expect(rates).toHaveProperty([by.map((f) => defaults[f]).join('/')]);
			for (const rate of Object.values(rates)) {
				expect(rate).toMatch(/^0\.\d+$/);
				expect(quoted.split(' ')).toContain(rate);
			}
			for (const field of by) expect(MANAGED_FIELDS).toContain(field);
		}
	});

	it.each([
		REQUEST_ID,
		`${REQUEST_ID}~`,
		`${REQUEST_ID}~-1`,
		`${REQUEST_ID}~1e5`,
		`${REQUEST_ID}/x~1`,
		`../models~1`,
		`${REQUEST_ID}~1~2`,
	])('reads no run from %s', (value) => {
		expect(parseManagedRunId(value)).toBeNull();
	});

	it('refuses a key beside managed pricing', () => {
		expect(() =>
			higgsfield({ authType: 'managed_pricing', key: 'a:b' }),
		).toThrow("`key` can't be used");
	});
});
