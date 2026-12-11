import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type {
	SimpleLocalizeContext,
	SimpleLocalizeKeyBuilderContext,
} from './index';
import { createSimpleLocalizeOperation, simplelocalize } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from
// SimpleLocalize's API docs (https://simplelocalize.io/docs/api/get-started/)
// and the 12-08 live Community account (tokens, ids and names replaced).

const API_KEY = 'c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4';
const PERSONAL = 'pat-9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d';
const PROJECT_TOKEN = 'a3f9c27e5b8d41f0e6c2b7d9a1e4f508';
const BASE = 'https://api.simplelocalize.io';

const ctx = (
	options: SimpleLocalizeContext['options'] = {},
	extra: Record<string, unknown> = {},
) =>
	({
		key: API_KEY,
		options,
		$getAccountId: async () => 'test-account',
		...extra,
	}) as SimpleLocalizeContext;

/** The error a call fails with (the test fails if the call succeeds). */
const failure = (call: Promise<unknown>) =>
	call.then(
		() => {
			throw new Error('expected the call to fail');
		},
		(error: unknown) => error as Error,
	);

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);

afterEach(() => {
	jest.restoreAllMocks();
});

/** A project as projects.list answered it live (12-08); the API key is a secret. */
const PROJECT = {
	name: 'Acme Checkout',
	projectToken: PROJECT_TOKEN,
	apiKey: API_KEY,
	languages: [{ key: 'en', name: 'English' }],
	customers: [],
	namespaces: [],
	keys: 0,
	unpublishedChanges: 0,
	translatedPercentage: 0,
	lastActivityAt: '2026-12-08T20:41:07.512Z',
	lastEditedAt: '2026-12-08T20:41:07.512Z',
	createdAt: '2026-12-08T20:41:07.512Z',
	translatedKeysByLanguage: {},
	features: [],
};

it('lists translations (a list in data beside pageDetails, live) with the filters, paging and the project API key header', async () => {
	const answer = {
		msg: 'OK',
		status: 200,
		data: [
			{
				key: 'checkout.pay_button',
				namespace: 'checkout',
				language: 'de',
				text: 'Jetzt bezahlen',
				reviewStatus: 'NOT_REVIEWED',
				lastModifiedAt: '2026-12-08T20:44:31.009Z',
			},
		],
		pageDetails: {
			totalElements: 1,
			totalPages: 1,
			currentPage: 0,
			hasNext: false,
			first: true,
			last: true,
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(answer));
	const result = await createSimpleLocalizeOperation('translations.list')(
		ctx(),
		{ language: 'de', reviewStatus: 'NOT_REVIEWED', page: 0, size: 50 },
	);
	expect(result).toEqual(answer);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${BASE}/api/v2/translations?language=de&reviewStatus=NOT_REVIEWED&page=0&size=50`,
	);
	const headers = headersOf(fetch.mock.calls[0]);
	expect(headers.get('x-simplelocalize-token')).toBe(API_KEY);
	// Project routes never carry the personal token.
	expect(headers.get('authorization')).toBeNull();
});

describe('personal token routes', () => {
	it('send the personal token as the raw Authorization value and no project API key', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ msg: 'OK', status: 200, data: [PROJECT] }),
			);
		await createSimpleLocalizeOperation('projects.list')(
			ctx({ personalAccessToken: PERSONAL }),
			{},
		);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(`${BASE}/api/v2/projects`);
		const headers = headersOf(fetch.mock.calls[0]);
		expect(headers.get('authorization')).toBe(PERSONAL);
		expect(headers.get('x-simplelocalize-token')).toBeNull();
	});

	it("read a named tenant's stored personal_access_token", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ msg: 'OK', status: 200, data: [PROJECT] }),
			);
		const keys = { get_personal_access_token: async () => ` ${PERSONAL} ` };
		await createSimpleLocalizeOperation('projects.list')(
			ctx({}, { tenantId: 'acme', keys }),
			{},
		);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(PERSONAL);
	});

	it('give a named tenant only its own stored token: the personalAccessToken option serves the default tenant', async () => {
		const FACTORY =
			'pat-factory-0f1e2d3c4b5a69788796a5b4c3d2e1f00f1e2d3c4b5a6978';
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ msg: 'OK', status: 200, data: [PROJECT] }),
			);
		const stored = { get_personal_access_token: async () => PERSONAL };
		await createSimpleLocalizeOperation('projects.list')(
			ctx({ personalAccessToken: FACTORY }, { tenantId: 'acme', keys: stored }),
			{},
		);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBe(PERSONAL);
		await createSimpleLocalizeOperation('projects.list')(
			ctx(
				{ personalAccessToken: FACTORY },
				{ tenantId: 'default', keys: stored },
			),
			{},
		);
		expect(headersOf(fetch.mock.calls[1]).get('authorization')).toBe(FACTORY);
		const outcome = await createSimpleLocalizeOperation('projects.list')(
			ctx(
				{ personalAccessToken: FACTORY },
				{
					tenantId: 'acme',
					keys: { get_personal_access_token: async () => null },
				},
			),
			{},
		).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(AuthMissingError);
		expect(fetch).toHaveBeenCalledTimes(2);
	});

	it('refuse before any request when no personal token is set', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const outcome = await createSimpleLocalizeOperation('projects.list')(
			ctx(),
			{},
		).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(AuthMissingError);
		expect(String((outcome as Error).message)).toContain('personal token');
		expect(fetch).not.toHaveBeenCalled();
	});

	it('name the project with X-Project-Token on project.getAccess (403 "Incorrect credentials" without it, live)', async () => {
		const access = {
			role: 'OWNER',
			permissions: ['VIEW_ACTIVITY', 'EXPORT_FILES', 'PUBLISH_TRANSLATIONS'],
			languages: [{ key: 'en', access: 'WRITE_READ' }],
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ msg: 'OK', status: 200, data: access }),
			);
		await createSimpleLocalizeOperation('project.getAccess')(
			ctx({ personalAccessToken: PERSONAL }),
			{ projectToken: PROJECT_TOKEN },
		);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${BASE}/api/v2/project/access`,
		);
		const headers = headersOf(fetch.mock.calls[0]);
		expect(headers.get('x-project-token')).toBe(PROJECT_TOKEN);
		expect(headers.get('authorization')).toBe(PERSONAL);
	});

	it('require projectToken on project.getAccess', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSimpleLocalizeOperation('project.getAccess')(
				ctx({ personalAccessToken: PERSONAL }),
				{} as never,
			),
		).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
	});

	it('send both tokens on comments, and refuse without the personal token', async () => {
		// The live answer shape (12-08): a list in data beside pageDetails.
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				msg: 'OK',
				status: 200,
				data: [
					{
						id: '6f1e2d3c4b5a69788796a5b4c3d2e1f0',
						content: 'Is "Jetzt bezahlen" too long for the mobile button?',
						votes: 0,
						author: {
							id: '0a1b2c3d4e5f60718293a4b5c6d7e8f9',
							name: 'Jordan Lee',
							email: 'jordan@translators.test',
							role: 'OWNER',
							profileImageUrl: 'https://avatars.translators.test/jordan.png',
							isAnonymous: false,
						},
						createdAt: '2026-12-08T20:47:10.311Z',
						canDelete: true,
						canModify: true,
						canIgnore: true,
						link: 'https://simplelocalize.io/dashboard/projects/?id=a3f9c27e5b8d41f0e6c2b7d9a1e4f508&tab=translations',
						namespace: 'checkout',
						translationKey: 'checkout.pay_button',
						languageKey: 'de',
					},
				],
				pageDetails: {
					totalElements: 1,
					totalPages: 1,
					currentPage: 0,
					hasNext: false,
					first: true,
					last: true,
				},
			}),
		);
		await createSimpleLocalizeOperation('comments.list')(
			ctx({ personalAccessToken: PERSONAL }),
			{ key: 'checkout.pay_button', namespace: 'checkout', language: 'de' },
		);
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${BASE}/api/v1/comments?namespace=checkout&key=checkout.pay_button&language=de`,
		);
		const headers = headersOf(fetch.mock.calls[0]);
		expect(headers.get('x-simplelocalize-token')).toBe(API_KEY);
		expect(headers.get('authorization')).toBe(PERSONAL);
		const outcome = await createSimpleLocalizeOperation('comments.list')(
			ctx(),
			{ key: 'checkout.pay_button', language: 'de' },
		).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(AuthMissingError);
		expect(fetch).toHaveBeenCalledTimes(1);
	});

	it('send a suggestion anonymously without a personal token, and as the user with one', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(null, { status: 200 }));
		const input = {
			key: 'checkout.pay_button',
			language: 'de',
			suggestedTranslation: 'Jetzt zahlen',
			content: 'Shorter, fits the mobile button.',
		};
		await createSimpleLocalizeOperation('suggestions.create')(ctx(), input);
		await createSimpleLocalizeOperation('suggestions.create')(
			ctx({ personalAccessToken: PERSONAL }),
			input,
		);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBeNull();
		expect(headersOf(fetch.mock.calls[0]).get('x-simplelocalize-token')).toBe(
			API_KEY,
		);
		expect(headersOf(fetch.mock.calls[1]).get('authorization')).toBe(PERSONAL);
		expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toMatchObject(
			input,
		);
	});
});

it('creates a tag with the documented body (hex color without #) and answers success on the acknowledgement', async () => {
	// The live answer to tags.create (12-08).
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({ msg: 'OK', status: 200 }));
	await expect(
		createSimpleLocalizeOperation('tags.create')(ctx(), {
			name: 'checkout',
			color: 'FF5733',
		}),
	).resolves.toEqual({ success: true });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${BASE}/api/v1/tags`);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'checkout',
		color: 'FF5733',
	});
});

it('keeps every validation error of a 400 (msg repeats the first one) and no token', async () => {
	// The live answer to tags.create with name "x" and color "zz" (12-08). The plugin now refuses
	// those before sending, so valid values go out and the mock answers as SimpleLocalize did.
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				status: 400,
				msg: 'color: Color must be a valid hex color',
				errors: [
					'color: Color must be a valid hex color',
					'color: Color must be 6 characters long',
					'name: Tag name must be between 2 and 16 characters',
				],
			},
			{ status: 400 },
		),
	);
	const error = await failure(
		createSimpleLocalizeOperation('tags.create')(ctx(), {
			name: 'checkout',
			color: 'FF5733',
		}),
	);
	expect(error.message).toBe(
		'SimpleLocalize 400: color: Color must be a valid hex color; color: Color must be 6 characters long; name: Tag name must be between 2 and 16 characters',
	);
	expect(error.message).not.toContain(API_KEY);
});

it('reports a rejected key with SimpleLocalize\'s reason (403 "Authentication failed", live)', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ status: 403, msg: 'Authentication failed' },
				{ status: 403 },
			),
		);
	const error = await failure(
		createSimpleLocalizeOperation('languages.list')(ctx(), {}),
	);
	expect(error.message).toBe('SimpleLocalize 403: Authentication failed');
	expect(error.message).not.toContain(API_KEY);
});

it('retries a 429 (SimpleLocalize sends no rate-limit headers) and returns the next answer', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 429, msg: 'Too many requests' }, { status: 429 }),
		)
		.mockResolvedValueOnce(Response.json({ msg: 'OK', status: 200, data: [] }));
	await expect(
		createSimpleLocalizeOperation('languages.list')(ctx(), {}),
	).resolves.toEqual({ msg: 'OK', status: 200, data: [] });
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('imports a file as multipart field `file` with the format and language in the query', async () => {
	const result = {
		msg: 'OK',
		status: 200,
		data: { numberOfKeysFound: 1, numberOfUniqueKeysFound: 1 },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	const json = JSON.stringify({ 'checkout.pay_button': 'Jetzt bezahlen' });
	await createSimpleLocalizeOperation('files.import')(ctx(), {
		uploadFormat: 'single-language-json',
		languageKey: 'de',
		importOptions: ['REPLACE_TRANSLATION_IF_FOUND'],
		file: {
			base64: Buffer.from(json).toString('base64'),
			filename: 'de.json',
			contentType: 'application/json',
		},
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	const sent = new URL(String(url));
	expect(`${sent.origin}${sent.pathname}`).toBe(`${BASE}/api/v2/import`);
	expect(sent.searchParams.get('uploadFormat')).toBe('single-language-json');
	expect(sent.searchParams.get('languageKey')).toBe('de');
	expect(sent.searchParams.getAll('importOptions').join(',')).toBe(
		'REPLACE_TRANSLATION_IF_FOUND',
	);
	const form = init?.body as FormData;
	const file = form.get('file') as File;
	expect(file.name).toBe('de.json');
	expect(await file.text()).toBe(json);
});

it('deletes keys in bulk with a JSON body on DELETE and returns the failures list', async () => {
	const answer = { msg: 'OK', status: 200, data: { failures: [] } };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(answer));
	await expect(
		createSimpleLocalizeOperation('translationKeys.deleteMany')(ctx(), {
			translationKeys: [
				{ key: 'checkout.pay_button', namespace: 'checkout' },
				{ key: 'checkout.total', namespace: 'checkout' },
			],
		}),
	).resolves.toEqual(answer);
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${BASE}/api/v1/translation-keys/bulk`);
	expect(init?.method).toBe('DELETE');
	expect(JSON.parse(String(init?.body))).toEqual({
		translationKeys: [
			{ key: 'checkout.pay_button', namespace: 'checkout' },
			{ key: 'checkout.total', namespace: 'checkout' },
		],
	});
});

it('renames a key found by its current key and namespace (query) with bodyKey and bodyNamespace (body)', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await createSimpleLocalizeOperation('translationKeys.update')(ctx(), {
		key: 'checkout.pay_button',
		namespace: 'checkout',
		bodyKey: 'checkout.pay_now',
		bodyNamespace: 'payment',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${BASE}/api/v1/translation-keys?key=checkout.pay_button&namespace=checkout`,
	);
	expect(init?.method).toBe('PATCH');
	expect(JSON.parse(String(init?.body))).toEqual({
		key: 'checkout.pay_now',
		namespace: 'payment',
	});
});

it('publishes to the _production environment by key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 200 }));
	await createSimpleLocalizeOperation('environments.publish')(ctx(), {
		environmentKey: '_production',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${BASE}/api/v2/environments/_production/publish`);
	expect(init?.method).toBe('POST');
});

describe('a named tenant', () => {
	it('uses its stored project API key over the factory key; the factory key serves the default tenant', async () => {
		const keys = { get_api_key: async () => API_KEY };
		const keyBuilder = simplelocalize({ key: 'factory-project-api-key' })
			.keyBuilder as unknown as (
			context: SimpleLocalizeKeyBuilderContext,
			source: string,
		) => Promise<string>;
		await expect(
			keyBuilder(
				{
					tenantId: 'acme',
					keys,
				} as unknown as SimpleLocalizeKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe(API_KEY);
		await expect(
			keyBuilder(
				{
					tenantId: 'default',
					keys,
				} as unknown as SimpleLocalizeKeyBuilderContext,
				'endpoint',
			),
		).resolves.toBe('factory-project-api-key');
	});
});

describe('routes that return no data (CodeRabbit #3207)', () => {
	it('answer success on the acknowledgement and on an empty body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			// Live (12-08): tags.delete answers {"msg":"OK","status":200}.
			.mockResolvedValueOnce(Response.json({ msg: 'OK', status: 200 }))
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		const remove = createSimpleLocalizeOperation('tags.delete');
		await expect(remove(ctx(), { tagName: 'checkout' })).resolves.toEqual({
			success: true,
		});
		await expect(remove(ctx(), { tagName: 'checkout' })).resolves.toEqual({
			success: true,
		});
		expect(String(fetch.mock.calls[0]?.[0])).toBe(
			`${BASE}/api/v1/tags/checkout`,
		);
	});

	it.each([
		['false', false],
		['a list', []],
		['a failed status', { msg: 'Tag not found', status: 404 }],
	])('throw on %s instead of reporting success', async (_label, answer) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(answer));
		const error = await failure(
			createSimpleLocalizeOperation('tags.create')(ctx(), {
				name: 'checkout',
				color: 'FF5733',
			}),
		);
		expect(error.message).toBe(
			'SimpleLocalize tags.create answered with an unexpected body for a route that returns none',
		);
	});
});

describe('error answers (CodeRabbit #3207)', () => {
	it("scrub the caller's query values, including the `key` filter core masks before the plugin sees it", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					status: 400,
					msg: 'Unknown translation key checkout.pay_button in namespace checkout',
				},
				{ status: 400 },
			),
		);
		const error = await failure(
			createSimpleLocalizeOperation('translations.list')(ctx(), {
				key: 'checkout.pay_button',
				namespace: 'checkout',
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe(
			'SimpleLocalize 400: Unknown translation key [REDACTED] in namespace [REDACTED]',
		);
		expect(JSON.stringify((error as ApiError).body)).not.toContain(
			'pay_button',
		);
		expect((error as ApiError).request.query).toEqual({
			key: '[REDACTED]',
			namespace: '[REDACTED]',
		});
	});

	it("carry a fixed reason phrase, never the response's own", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('', {
				status: 400,
				statusText: 'Bad Request for checkout.pay_button',
			}),
		);
		const error = await failure(
			createSimpleLocalizeOperation('languages.list')(ctx(), {}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).statusText).toBe('Bad Request');
		expect(error.message).toBe('SimpleLocalize 400: Bad Request');
	});

	it('give the 422 ApiError when a validation location holds an object, not a TypeError', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					detail: [
						{
							loc: ['body', { toString: 1, valueOf: 2 }, 'name'],
							msg: 'is required',
						},
						{ loc: [{ toString: 1 }], msg: 'is invalid' },
					],
				},
				{ status: 422 },
			),
		);
		const error = await failure(
			createSimpleLocalizeOperation('languages.list')(ctx(), {}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(422);
		expect(error.message).toBe(
			'SimpleLocalize 422: name: is required; is invalid',
		);
	});
});

describe('input rules SimpleLocalize enforces (CodeRabbit #3207, live 12-08)', () => {
	const translation = {
		key: 'checkout.pay_button',
		language: 'de',
		text: 'Jetzt bezahlen',
	};

	it.each([
		// "Tag name must be between 2 and 16 characters"
		['tags.create', { name: 'x', color: 'FF5733' }],
		['tags.create', { name: 'checkout!', color: 'FF5733' }],
		['tags.create', { name: 'checkout', color: 'zz' }],
		// "color: Color must be 6 characters long"
		['tags.create', { name: 'checkout', color: 'FFF' }],
		['tags.create', { name: 'checkout', color: '#FF5733' }],
		// "Tag name cannot be empty"
		['tags.update', { tagName: 'checkout', color: 'FF5733' }],
		// "Request body parsing error"
		['translations.update', { ...translation, reviewStatus: 'PENDING' }],
		// "text: must not be null"
		[
			'translations.update',
			{ key: 'checkout.pay_button', language: 'de', reviewStatus: 'REVIEWED' },
		],
		['environments.create', { key: 'en!', name: 'Staging', color: '6E56CE' }],
	])('refuse %s %j before any request', async (id, input) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSimpleLocalizeOperation(id as 'tags.create')(ctx(), input as never),
		).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each([
		['tags.create', { name: 'checkout', color: 'FF5733' }],
		['tags.create', { name: 'pay_now-2.0', color: '6e56ce' }],
		['tags.update', { tagName: 'checkout', name: 'payment', color: 'FF5733' }],
		['translations.update', { ...translation, reviewStatus: 'REVIEWED' }],
		['translations.update', { ...translation, reviewStatus: 'NOT_REVIEWED' }],
		['translations.update', { ...translation, reviewStatus: '' }],
		['translations.update', translation],
		['environments.create', { key: 'en-us', name: 'Staging', color: '6E56CE' }],
	])('send %s %j', async (id, input) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ msg: 'OK', status: 200 }));
		await expect(
			createSimpleLocalizeOperation(id as 'tags.create')(ctx(), input as never),
		).resolves.toEqual({ success: true });
		expect(fetch).toHaveBeenCalledTimes(1);
	});
});
