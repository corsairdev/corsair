import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { EDENAI_API_BASE, resolveEdenAIBaseUrl } from './client';
import { edenai } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'test-edenai-api-key';
const api = createCorsair({ plugins: [edenai({ key: KEY })] }).edenai.api;
const EU = 'https://api.eu.edenai.run';

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	body?: object,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				`Bearer ${KEY}`,
			);
			if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
			else expect(init?.body).toBeUndefined();
			return response;
		});
}

async function failure(call: Promise<unknown>): Promise<ApiError> {
	const error = await call.catch((caught: unknown) => caught);
	expect(error).toBeInstanceOf(ApiError);
	return error as ApiError;
}

// Live response 12-08 (management key): https://www.edenai.co/docs/api-reference/organization/whoami
it('reads the management key it was called with', async () => {
	const body = {
		organization_id: 1267618,
		organization_name: 'Corsair Plugin Test',
		key_id: '99689541-8f8b-428a-bf29-a62d61d9b65e',
		name: 'corsair-plugin-test',
		scopes: ['manage:read', 'manage:write'],
		expires_at: null,
	};
	expectCall(
		'GET',
		'https://api.edenai.run/v3/manage/whoami/',
		Response.json(body),
	);
	await expect(api.account.whoami({})).resolves.toEqual(body);
});

// Live response 12-08: `tokens` and `directory_groups` are lists, where the spec
// types them (and `role`, `guardrail`, `own_limits`) as strings.
it('reads a member with their API keys and directory groups', async () => {
	const body = {
		id: '9089289d-0cd4-4292-973a-fbd101d56a74',
		email: 'maria.lopez@acme-support.dev',
		fullname: 'Maria Lopez',
		is_confirmed: true,
		role: null,
		guardrail: null,
		own_limits: null,
		effective_rate_limit: '20/sec',
		tokens: [
			{
				name: 'base_token',
				token_type: 'api_token',
				balance: null,
				active_balance: false,
				expire_time: null,
				balance_reset_amount: null,
				balance_reset_period: 'none',
			},
			{
				name: 'support-bot-sandbox',
				token_type: 'sandbox_api_token',
				balance: null,
				active_balance: false,
				expire_time: null,
				balance_reset_amount: null,
				balance_reset_period: 'none',
			},
		],
		is_org_owner: true,
		directory_groups: [],
	};
	expectCall(
		'GET',
		'https://api.edenai.run/v3/manage/members/maria.lopez%40acme-support.dev/',
		Response.json(body),
	);
	await expect(
		api.members.get({ email: 'maria.lopez@acme-support.dev' }),
	).resolves.toEqual(body);
});

// Live response 12-08: management lists page with limit and offset.
it('pages guardrails with limit and offset', async () => {
	const body = {
		results: [
			{
				id: 4182,
				name: 'Support team budget',
				description: 'Monthly cap for the support team keys',
				is_active: true,
				budget_cap: 50,
				budget_period: 'monthly',
			},
		],
		limit: 1,
		offset: 1,
		total_count: 2,
		next: null,
		previous: 'https://api.edenai.run/v3/manage/guardrails/?limit=1',
	};
	expectCall(
		'GET',
		'https://api.edenai.run/v3/manage/guardrails/?limit=1&offset=1',
		Response.json(body),
	);
	await expect(api.guardrails.list({ limit: 1, offset: 1 })).resolves.toEqual(
		body,
	);
});

// Live response shape 12-08 (Sandbox key): chat completions never stream here.
it('sends a chat completion with streaming off', async () => {
	const messages = [
		{ role: 'user' as const, content: 'Where is order 10482?' },
	];
	const body = {
		id: 'chatcmpl-B71qqu4Y7m1ZVuF5YGqxz7LXzgf0Y',
		object: 'chat.completion',
		created: 1741015112,
		model: 'gpt-4o-mini-2024-07-18',
		choices: [
			{
				index: 0,
				finish_reason: 'stop',
				message: { role: 'assistant', content: 'It ships today.' },
			},
		],
	};
	expectCall(
		'POST',
		'https://api.edenai.run/v3/chat/completions',
		Response.json(body),
		{ model: 'openai/gpt-4o-mini', messages, stream: false },
	);
	await expect(
		api.chat.complete({
			model: 'openai/gpt-4o-mini',
			messages,
			stream: false,
		}),
	).resolves.toMatchObject({ id: body.id });
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	fetchMock.mockClear();
	await expect(
		api.chat.complete({
			model: 'openai/gpt-4o-mini',
			messages,
			// @ts-expect-error streaming is not available through this plugin
			stream: true,
		}),
	).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});

// GET /v3/upload/{file_id}/content answers 302 to a link valid for 5 minutes;
// fetch follows it and the file comes back.
it('downloads an uploaded file', async () => {
	expectCall(
		'GET',
		'https://api.edenai.run/v3/upload/file-eden-rjmmhk6ay5gvff3o53ozjhr5bm/content',
		new Response(new TextEncoder().encode('{"custom_id":"request-1"}\n'), {
			headers: { 'content-type': 'application/octet-stream' },
		}),
	);
	await expect(
		api.files.download({ file_id: 'file-eden-rjmmhk6ay5gvff3o53ozjhr5bm' }),
	).resolves.toMatchObject({
		contentType: 'application/octet-stream',
		byteLength: 26,
	});
});

describe('Eden AI error bodies (live 12-08)', () => {
	it('keeps the management API detail on a 401', async () => {
		expectCall(
			'GET',
			'https://api.edenai.run/v3/manage/whoami/',
			Response.json(
				{
					detail:
						'This endpoint needs a management key. An inference key cannot manage an organization; mint a management key from the dashboard and use it here.',
				},
				{ status: 401 },
			),
		);
		const error = await failure(api.account.whoami({}));
		expect(error.status).toBe(401);
		expect(error.message).toContain('This endpoint needs a management key');
	});

	it('does not retry a 402 for an empty balance', async () => {
		const fetchMock = expectCall(
			'POST',
			'https://api.edenai.run/v3/chat/completions',
			Response.json(
				{
					error: {
						message:
							'Insufficient AI credit. You requested up to 5 output tokens (max_tokens=5) on greenpt/gemma4, but your balance cannot cover any. Please top up your balance.',
						type: 'insufficient_quota',
						param: null,
						code: 'insufficient_quota',
					},
				},
				{ status: 402 },
			),
			{
				model: 'gemma-4-31b-it',
				messages: [{ role: 'user', content: 'Reply with one word' }],
				max_tokens: 5,
			},
		);
		const error = await failure(
			api.chat.complete({
				model: 'gemma-4-31b-it',
				messages: [{ role: 'user', content: 'Reply with one word' }],
				max_tokens: 5,
			}),
		);
		expect(error.status).toBe(402);
		expect(error.message).toContain('Insufficient AI credit');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('names the fields of a universal-ai validation error', async () => {
		expectCall(
			'POST',
			'https://api.edenai.run/v3/universal-ai/async',
			Response.json(
				{
					detail: 'Validation error',
					errors: [{ field: 'prompt', message: 'Field required' }],
				},
				{ status: 422 },
			),
			{
				model: 'web/research_async/tavily',
				input: { query: 'EU e-invoicing mandate 2026' },
			},
		);
		const error = await failure(
			api.asyncJobs.create({
				model: 'web/research_async/tavily',
				input: { query: 'EU e-invoicing mandate 2026' },
			}),
		);
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Eden AI 422: Validation error: prompt: Field required',
		);
	});

	it('names the fields of a management API 400', async () => {
		expectCall(
			'PATCH',
			'https://api.edenai.run/v3/manage/keys/f183f175-92ee-4666-80ce-c3b6fc662272/',
			Response.json(
				{
					budget_alert_percent: [
						'A budget_alert_percent requires a balance_reset_period and balance_reset_amount.',
					],
				},
				{ status: 400 },
			),
			{ budget_alert_percent: 80 },
		);
		const error = await failure(
			api.apiKeys.update({
				key_id: 'f183f175-92ee-4666-80ce-c3b6fc662272',
				budget_alert_percent: 80,
			}),
		);
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Eden AI 400: budget_alert_percent: A budget_alert_percent requires a balance_reset_period and balance_reset_amount.',
		);
	});

	it('reads a detail object', async () => {
		expectCall(
			'POST',
			'https://api.edenai.run/v3/universal-ai/async',
			Response.json(
				{
					detail: {
						error: 'Not an async feature',
						message:
							'ocr/ocr does not support async execution. Use POST /v3/universal-ai for sync execution.',
					},
				},
				{ status: 400 },
			),
			{
				model: 'ocr/ocr/amazon',
				input: { file: 'file-eden-rjmmhk6ay5gvff3o53ozjhr5bm' },
			},
		);
		const error = await failure(
			api.asyncJobs.create({
				model: 'ocr/ocr/amazon',
				input: { file: 'file-eden-rjmmhk6ay5gvff3o53ozjhr5bm' },
			}),
		);
		expect(error.message).toContain('does not support async execution');
	});
});

// Rule 13: one key works on the global and the EU endpoint; the EU endpoint only
// routes to models cleared for EU data residency
// (https://www.edenai.co/docs/v3/data-governance/eu-endpoint).
describe('EU data residency endpoint', () => {
	const stored = (value: string | null) => ({
		get_base_url: async () => value,
	});

	it('sends the default tenant to the baseUrl option', async () => {
		const eu = createCorsair({
			plugins: [edenai({ key: KEY, baseUrl: `${EU}/` })],
		}).edenai.api;
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ object: 'list', data: [] }));
		await eu.models.list({});
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(`${EU}/v3/models`);
	});

	it('uses each account’s stored base_url and ignores the option for other tenants', async () => {
		await expect(
			resolveEdenAIBaseUrl({
				key: KEY,
				tenantId: 'tenant-eu',
				options: { baseUrl: 'https://edenai.default-tenant.dev' },
				keys: stored(`${EU}/`),
			}),
		).resolves.toBe(EU);
		await expect(
			resolveEdenAIBaseUrl({
				key: KEY,
				tenantId: 'tenant-global',
				options: { baseUrl: 'https://edenai.default-tenant.dev' },
				keys: stored(null),
			}),
		).resolves.toBe(EDENAI_API_BASE);
		await expect(
			resolveEdenAIBaseUrl({
				key: KEY,
				tenantId: 'tenant-eu',
				options: {},
				keys: stored('http://api.eu.edenai.run'),
			}),
		).rejects.toThrow(/https/);
	});
});

describe('response checks', () => {
	// `view: 'models'` nests endpoints; `view: 'endpoints'` lists them flat. One entry
	// schema checks the fields of whichever view answered.
	it('refuses a model entry whose endpoints is not a list', async () => {
		expectCall(
			'GET',
			'https://api.edenai.run/v3/models?view=models',
			Response.json({
				object: 'list',
				data: [{ id: 'gpt-oss-120b', endpoints: 'invalid' }],
			}),
		);
		await expect(api.models.list({ view: 'models' })).rejects.toThrow(
			'did not match its documented schema',
		);
	});

	// The 7 feature model lists answer the same two views and share the entry schema.
	it.each([
		['moderations.listModels', 'moderations/models'],
		['embeddings.listModels', 'embeddings/models'],
		['decisions.listModels', 'alpha/decisions/models'],
		['rerank.listModels', 'rerank/models'],
		['images.listModels', 'images/models'],
		['audio.listTranscriptionModels', 'audio/transcriptions/models'],
		['audio.listSpeechModels', 'audio/speech/models'],
	] as const)(
		'%s refuses an entry whose endpoints is not a list, and reads a grouped one',
		async (op, path) => {
			const [group, name] = op.split('.') as [keyof typeof api, string];
			const call = (
				api[group] as unknown as Record<
					string,
					(input: object) => Promise<unknown>
				>
			)[name]!;
			expectCall(
				'GET',
				`https://api.edenai.run/v3/${path}?view=models`,
				Response.json({
					object: 'list',
					data: [{ id: 'example', endpoints: 'invalid' }],
				}),
			);
			await expect(call({ view: 'models' })).rejects.toThrow(
				'did not match its documented schema',
			);
			expectCall(
				'GET',
				`https://api.edenai.run/v3/${path}?view=models`,
				Response.json({
					object: 'list',
					data: [
						{
							id: 'example',
							endpoints: [{ id: 'provider/example', model_name: 'example' }],
							endpoint_count: 1,
						},
					],
				}),
			);
			await expect(call({ view: 'models' })).resolves.toMatchObject({
				data: [{ id: 'example', endpoint_count: 1 }],
			});
		},
	);

	it('reads both views of the model list', async () => {
		const endpoint = {
			id: 'openai/gpt-4o-mini',
			object: 'model',
			created: 1721172741,
			owned_by: 'openai',
			model_name: 'gpt-4o-mini',
		};
		expectCall(
			'GET',
			'https://api.edenai.run/v3/models?view=models',
			Response.json({
				object: 'list',
				data: [
					{
						id: 'gpt-4o-mini',
						object: 'model',
						owned_by: 'openai',
						endpoints: [endpoint],
						endpoint_count: 1,
					},
				],
			}),
		);
		await expect(api.models.list({ view: 'models' })).resolves.toMatchObject({
			data: [{ id: 'gpt-4o-mini', endpoint_count: 1 }],
		});
		expectCall(
			'GET',
			'https://api.edenai.run/v3/models?view=endpoints',
			Response.json({ object: 'list', data: [endpoint] }),
		);
		await expect(api.models.list({ view: 'endpoints' })).resolves.toMatchObject(
			{ data: [{ model_name: 'gpt-4o-mini' }] },
		);
	});

	// `strategy` is a strategy name or null (NullEnum), never an object.
	it('refuses a routing policy strategy that is neither a string nor null', async () => {
		expectCall(
			'GET',
			'https://api.edenai.run/v3/manage/routing-policies/support-default/',
			Response.json({
				name: 'support-default',
				strategy: { kind: 'fallback' },
			}),
		);
		await expect(
			api.routingPolicies.get({ name: 'support-default' }),
		).rejects.toThrow('did not match its documented schema');
		expectCall(
			'GET',
			'https://api.edenai.run/v3/manage/routing-policies/support-default/',
			Response.json({ name: 'support-default', strategy: null }),
		);
		await expect(
			api.routingPolicies.get({ name: 'support-default' }),
		).resolves.toMatchObject({ strategy: null });
	});
});
