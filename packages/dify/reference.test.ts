import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { DIFY_API_BASE, resolveDifyBaseUrl } from './client';
import { errorHandlers } from './error-handlers';
import { dify } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'app-fixtureAppKey0123456789';
const api = createCorsair({ plugins: [dify({ key: KEY })] }).dify.api;

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	body?: object,
	headers: Record<string, string> = {},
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
			const sent = new Headers(init?.headers);
			expect(sent.get('Authorization')).toBe(`Bearer ${KEY}`);
			for (const [name, value] of Object.entries(headers)) {
				expect(sent.get(name)).toBe(value);
			}
			if (body) expect(JSON.parse(String(init?.body))).toEqual(body);
			else expect(init?.body).toBeUndefined();
			return response;
		});
}

// https://docs.dify.ai/en/api-reference/applications/get-app-info (example "appInfo")
it('reads the app info with the app key as a Bearer token', async () => {
	const info = {
		author_name: 'Dify Team',
		description: 'A helpful customer service chatbot.',
		mode: 'chat',
		name: 'My Chat App',
		tags: ['customer-service', 'chatbot'],
	};
	expectCall('GET', 'https://api.dify.ai/v1/info', Response.json(info));
	await expect(api.app.getInfo({})).resolves.toEqual(info);
});

// https://docs.dify.ai/en/api-reference/chat-messages/send-chat-message
// (request "blocking_example", response "blockingResponse")
it('sends a chat message in blocking mode with the documented body', async () => {
	const reply = {
		answer: 'iPhone 13 Pro Max specs are listed here:...',
		conversation_id: '45701982-8118-4bc5-8e9b-64562b4555f2',
		created_at: 1705407629,
		event: 'message',
		id: 'b01a39de-3480-4f3e-9f1e-4841a80f8e5e',
		message_id: '9da23599-e713-473b-982c-4328d4f5c78a',
		metadata: {
			retriever_resources: [
				{
					content:
						'"Model","Release Date","Display Size","Resolution","Processor","RAM","Storage","Camera","Battery","Operating System" "iPhone 13 Pro Max","September 24, 2021","6.7 inch","1284 x 2778","Hexa-core (2x3.23 GHz Avalanche + 4x1.82 GHz Blizzard)","6 GB","128, 256, 512 GB, 1TB","12 MP","4352 mAh","iOS 15"',
					dataset_id: '101b4c97-fc2e-463c-90b1-5261a4cdcafb',
					dataset_name: 'iPhone',
					doc_metadata: { category: 'Smartphones', release_year: 2021 },
					document_id: '8dd1ad74-0b5f-4175-b735-7d98bbbb4e00',
					document_name: 'iPhone List',
					position: 1,
					score: 0.98457545,
					segment_id: 'ed599c7f-2766-4294-9d1d-e5235a61270a',
				},
			],
			usage: {
				completion_price: '0.0002560',
				completion_price_unit: '0.001',
				completion_tokens: 128,
				completion_unit_price: '0.002',
				currency: 'USD',
				latency: 0.7682376249867957,
				prompt_price: '0.0010330',
				prompt_price_unit: '0.001',
				prompt_tokens: 1033,
				prompt_unit_price: '0.001',
				total_price: '0.0012890',
				total_tokens: 1161,
			},
		},
		mode: 'chat',
		task_id: 'c3800678-a077-43df-a102-53f23ed20b88',
	};
	const request = {
		conversation_id: '45701982-8118-4bc5-8e9b-64562b4555f2',
		inputs: {},
		query: 'What are the specs of the iPhone 13 Pro Max?',
		response_mode: 'blocking' as const,
		user: 'abc-123',
	};
	expectCall(
		'POST',
		'https://api.dify.ai/v1/chat-messages',
		Response.json(reply),
		request,
	);
	await expect(api.chat.send(request)).resolves.toEqual(reply);
});

it('refuses streaming mode before calling Dify', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.chat.send({
			inputs: {},
			query: 'What are the specs of the iPhone 13 Pro Max?',
			// @ts-expect-error the plugin only offers blocking mode
			response_mode: 'streaming',
			user: 'abc-123',
		}),
	).rejects.toThrow(/response_mode/);
	expect(fetchMock).not.toHaveBeenCalled();
});

// https://docs.dify.ai/en/api-reference/conversations/list-conversations:
// the next page starts after `last_id` while `has_more` is true.
it('pages conversations with last_id', async () => {
	const conversation = {
		created_at: 1705407629,
		id: '45701982-8118-4bc5-8e9b-64562b4555f2',
		inputs: { city: 'San Francisco' },
		introduction: 'Welcome! How can I help you today?',
		name: 'iPhone Specs Chat',
		status: 'normal',
		updated_at: 1705411229,
	};
	const first = { data: [conversation], has_more: true, limit: 1 };
	const last = { data: [], has_more: false, limit: 1 };
	expectCall(
		'GET',
		'https://api.dify.ai/v1/conversations?user=abc-123&limit=1',
		Response.json(first),
	);
	expectCall(
		'GET',
		'https://api.dify.ai/v1/conversations?user=abc-123&limit=1&last_id=45701982-8118-4bc5-8e9b-64562b4555f2',
		Response.json(last),
	);
	const page = await api.conversations.list({ user: 'abc-123', limit: 1 });
	expect(page.has_more).toBe(true);
	await expect(
		api.conversations.list({
			user: 'abc-123',
			limit: 1,
			last_id: page.data?.[0]?.id ?? undefined,
		}),
	).resolves.toEqual(last);
});

// https://docs.dify.ai/en/api-reference/documents/delete-document: 204 No Content.
it('accepts the empty document delete response', async () => {
	expectCall(
		'DELETE',
		'https://api.dify.ai/v1/datasets/c42e2a6e-40b3-4330-96f8-f1e4d768e8c9/documents/a8e0e5b5-78c6-4130-a5ce-25feb0e0b4ac',
		new Response(null, { status: 204 }),
	);
	await expect(
		api.documents.delete({
			dataset_id: 'c42e2a6e-40b3-4330-96f8-f1e4d768e8c9',
			document_id: 'a8e0e5b5-78c6-4130-a5ce-25feb0e0b4ac',
		}),
	).resolves.toEqual({ success: true });
});

// https://docs.dify.ai/en/api-reference/knowledge-bases/get-knowledge-base (example "not_found")
it('keeps Dify’s error message and status', async () => {
	expectCall(
		'GET',
		'https://api.dify.ai/v1/datasets/c42e2a6e-40b3-4330-96f8-f1e4d768e8c9',
		Response.json(
			{ code: 'not_found', message: 'Dataset not found.', status: 404 },
			{ status: 404 },
		),
	);
	const error = await api.knowledgeBases
		.get({ dataset_id: 'c42e2a6e-40b3-4330-96f8-f1e4d768e8c9' })
		.catch((caught: unknown) => caught);
	expect(error).toBeInstanceOf(ApiError);
	expect((error as ApiError).status).toBe(404);
	expect((error as ApiError).message).toContain('Dataset not found.');
});

// Live 12-08, Sandbox plan: the knowledge base request limit came back as this
// documented 403 ("forbidden" example on List Documents), not as a 429.
it('reads the knowledge base request limit (403) as a rate limit, not an auth error', async () => {
	expectCall(
		'GET',
		'https://api.dify.ai/v1/datasets?page=1&limit=20',
		Response.json(
			{
				code: 'forbidden',
				message:
					'Sorry, you have reached the knowledge base request rate limit of your subscription.',
				status: 403,
			},
			{ status: 403 },
		),
	);
	const error = (await api.knowledgeBases
		.list({ page: 1, limit: 20 })
		.catch((caught: unknown) => caught)) as ApiError;
	expect(error).toBeInstanceOf(ApiError);
	expect(error.status).toBe(403);
	expect(error.message).toContain('knowledge base request rate limit');
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
		maxRetries: 0,
	});
});

// https://docs.dify.ai/en/api-reference/source-syncs-and-imports/sync-source (202 "success")
it('sends the required Idempotency-Key header when syncing a source', async () => {
	const run = {
		canceled_at: null,
		checkpoint: 'queued',
		completed_at: null,
		created_at: '2026-10-20T10:00:00Z',
		cursor: null,
		execution_attempts: 0,
		failure: null,
		id: 'e1f2a3b4-c5d6-4e7f-8a9b-0c1d2e3f4a5b',
		kind: 'sync',
		knowledge_space_id: '0a9d3c2e-5b6f-4e1a-8c7d-2f3e4a5b6c7d',
		last_error_code: null,
		max_execution_attempts: 5,
		progress_completed: 0,
		progress_failed: 0,
		progress_skipped: 0,
		progress_total: null,
		source_id: '6f1c2b0e-3d0b-4a5e-9f4c-1c0e6a7b8d90',
		state: 'queued',
		updated_at: '2026-10-20T10:00:00Z',
	};
	expectCall(
		'POST',
		'https://api.dify.ai/v1/knowledge-fs/spaces/0a9d3c2e-5b6f-4e1a-8c7d-2f3e4a5b6c7d/sources/6f1c2b0e-3d0b-4a5e-9f4c-1c0e6a7b8d90/sync',
		Response.json(run, { status: 202 }),
		undefined,
		{ 'Idempotency-Key': 'sync-docs-source-2026-11-28' },
	);
	await expect(
		api.sources.sync({
			knowledge_base_id: '0a9d3c2e-5b6f-4e1a-8c7d-2f3e4a5b6c7d',
			source_id: '6f1c2b0e-3d0b-4a5e-9f4c-1c0e6a7b8d90',
			idempotencyKey: 'sync-docs-source-2026-11-28',
		}),
	).resolves.toEqual(run);
	await expect(
		// @ts-expect-error Dify answers 400 without the key
		api.sources.sync({
			knowledge_base_id: '0a9d3c2e-5b6f-4e1a-8c7d-2f3e4a5b6c7d',
			source_id: '6f1c2b0e-3d0b-4a5e-9f4c-1c0e6a7b8d90',
		}),
	).rejects.toThrow(/idempotencyKey/);
});

describe('self-hosted Dify', () => {
	const stored = (value: string | null) => ({
		get_base_url: async () => value,
	});

	it('sends the default tenant to the baseUrl option', async () => {
		const own = createCorsair({
			plugins: [
				dify({ key: KEY, baseUrl: 'https://dify.acme-support.dev/v1/' }),
			],
		}).dify.api;
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ name: 'Support bot', mode: 'chat' }),
			);
		await own.app.getInfo({});
		expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
			'https://dify.acme-support.dev/v1/info',
		);
	});

	it('uses each account’s stored base_url and ignores the option for other tenants', async () => {
		await expect(
			resolveDifyBaseUrl({
				key: KEY,
				tenantId: 'tenant-acme',
				options: { baseUrl: 'https://dify.default-tenant.dev/v1' },
				keys: stored('https://dify.acme-support.dev/v1/'),
			}),
		).resolves.toBe('https://dify.acme-support.dev/v1');
		await expect(
			resolveDifyBaseUrl({
				key: KEY,
				tenantId: 'tenant-acme',
				options: { baseUrl: 'https://dify.default-tenant.dev/v1' },
				keys: stored(null),
			}),
		).resolves.toBe(DIFY_API_BASE);
		await expect(
			resolveDifyBaseUrl({
				key: KEY,
				tenantId: 'tenant-acme',
				options: {},
				keys: stored('http://dify.acme-support.dev/v1'),
			}),
		).rejects.toThrow(/https/);
	});
});

// https://docs.dify.ai/en/api-reference/documents/get-document ("success"), with the
// fractional upload time Dify Cloud returned live on 12-08 (the spec says integer).
it('reads a document whose upload time has a fraction of a second', async () => {
	const document = {
		archived: false,
		average_segment_length: 70.0,
		completed_at: 1741267260,
		created_at: 1741267200,
		created_by: 'ad313dd6-ef04-4dd1-a5b0-c0f0b9e2e7e4',
		created_from: 'api',
		data_source_info: {
			upload_file: {
				created_at: 1741267199.734512,
				created_by: 'ad313dd6-ef04-4dd1-a5b0-c0f0b9e2e7e4',
				extension: 'txt',
				id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
				mime_type: 'text/plain',
				name: 'guide.txt',
				size: 2048,
			},
		},
		data_source_type: 'upload_file',
		dataset_process_rule: {
			id: 'e1f2a3b4-c5d6-7890-ef12-345678901234',
			mode: 'custom',
		},
		dataset_process_rule_id: 'e1f2a3b4-c5d6-7890-ef12-345678901234',
		disabled_at: null,
		disabled_by: null,
		display_status: 'available',
		doc_form: 'text_model',
		doc_language: 'English',
		doc_metadata: [],
		doc_type: null,
		document_process_rule: {
			mode: 'custom',
			rules: {
				pre_processing_rules: [],
				segmentation: { chunk_overlap: 50, max_tokens: 500, separator: '###' },
			},
		},
		enabled: true,
		error: null,
		hit_count: 0,
		id: 'a8e0e5b5-78c6-4130-a5ce-25feb0e0b4ac',
		indexing_latency: 60.0,
		indexing_status: 'completed',
		name: 'guide.txt',
		need_summary: false,
		position: 1,
		segment_count: 5,
		summary_index_status: null,
		tokens: 512,
		updated_at: 1741267260,
	};
	expectCall(
		'GET',
		'https://api.dify.ai/v1/datasets/c42e2a6e-40b3-4330-96f8-f1e4d768e8c9/documents/a8e0e5b5-78c6-4130-a5ce-25feb0e0b4ac',
		Response.json(document),
	);
	await expect(
		api.documents.get({
			dataset_id: 'c42e2a6e-40b3-4330-96f8-f1e4d768e8c9',
			document_id: 'a8e0e5b5-78c6-4130-a5ce-25feb0e0b4ac',
		}),
	).resolves.toEqual(document);
});

// Dify's InputFileObject requires `type` and `transfer_method` on top of the
// branch that matches the transfer method; the branch alone must not pass.
describe('file attachments', () => {
	const base = {
		inputs: {},
		query: 'Summarize the attached contract',
		response_mode: 'blocking' as const,
		user: 'customer-10482',
	};

	it('refuses an attachment without type and transfer_method before calling Dify', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.completions.create({
				...base,
				files: [{ upload_file_id: '72fa9618-8f89-4a37-9b33-7e1178a24a67' }],
			} as Parameters<typeof api.completions.create>[0]),
		).rejects.toThrow();
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('sends complete local and remote attachments', async () => {
		const files = [
			{
				type: 'document' as const,
				transfer_method: 'local_file' as const,
				upload_file_id: '72fa9618-8f89-4a37-9b33-7e1178a24a67',
			},
			{
				type: 'image' as const,
				transfer_method: 'remote_url' as const,
				url: 'https://cdn.acme-support.dev/scans/contract-10482.png',
			},
		];
		expectCall(
			'POST',
			'https://api.dify.ai/v1/completion-messages',
			Response.json({
				event: 'message',
				task_id: 'c3800678-a077-43df-a102-53f23ed20b88',
				id: '9da23599-e713-473b-982c-4328d4f5c78a',
				message_id: '9da23599-e713-473b-982c-4328d4f5c78a',
				mode: 'completion',
				answer: 'The contract renews on 1 March.',
				metadata: {},
				created_at: 1765213832,
			}),
			{ ...base, files },
		);
		await expect(
			api.completions.create({ ...base, files }),
		).resolves.toMatchObject({
			answer: 'The contract renews on 1 March.',
		});
	});

	// InputFileObject: a remote attachment must not carry `upload_file_id`, a local one not `url`.
	it.each([
		{
			type: 'image',
			transfer_method: 'remote_url',
			url: 'https://cdn.acme-support.dev/scans/contract-10482.png',
			upload_file_id: '72fa9618-8f89-4a37-9b33-7e1178a24a67',
		},
		{
			type: 'document',
			transfer_method: 'local_file',
			upload_file_id: '72fa9618-8f89-4a37-9b33-7e1178a24a67',
			url: 'https://cdn.acme-support.dev/scans/contract-10482.png',
		},
	])(
		'refuses a $transfer_method attachment that names both locators',
		async (file) => {
			const fetchSpy = jest.spyOn(globalThis, 'fetch');
			await expect(
				// Cast through unknown: the attachment types already refuse both locators.
				api.completions.create({
					...base,
					files: [file],
				} as unknown as Parameters<typeof api.completions.create>[0]),
			).rejects.toThrow();
			expect(fetchSpy).not.toHaveBeenCalled();
		},
	);
});

// https://docs.dify.ai/en/api-reference/sources/update-source: at least one non-null update
// field, and providerParameters is a map of at most 50 booleans, numbers or strings.
describe('source updates', () => {
	const ids = {
		knowledge_base_id: 'c2a2e3f4-7a51-4b9e-8d3c-2f6a1e0b9d47',
		source_id: '7d8e9f0a-1b2c-4d3e-b4f5-a6b7c8d9e0f1',
		expectedVersion: 3,
	};
	const url =
		'https://api.dify.ai/v1/knowledge-fs/spaces/c2a2e3f4-7a51-4b9e-8d3c-2f6a1e0b9d47/sources/7d8e9f0a-1b2c-4d3e-b4f5-a6b7c8d9e0f1';
	const fifty = Object.fromEntries(
		Array.from({ length: 50 }, (_, index) => [`param${index}`, index]),
	);

	it.each([
		['no update field', {}],
		['only a null update field', { name: null }],
		['a list as a provider parameter', { providerParameters: { limit: [10] } }],
		[
			'51 provider parameters',
			{ providerParameters: { ...fifty, param50: true } },
		],
	])('refuses %s before calling Dify', async (_, fields) => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.sources.update({ ...ids, ...fields } as Parameters<
				typeof api.sources.update
			>[0]),
		).rejects.toThrow();
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it.each([
		['a new name alone', { name: 'Dify docs (English)' }],
		['50 provider parameters', { providerParameters: fifty }],
		[
			'scalar provider parameters',
			{
				providerParameters: {
					limit: 10,
					crawl_subpages: true,
					url: 'https://docs.dify.ai',
				},
			},
		],
	])('sends %s', async (_, fields) => {
		const {
			knowledge_base_id: _kb,
			source_id: _source,
			...body
		} = {
			...ids,
			...fields,
		};
		expectCall('PATCH', url, Response.json({ id: ids.source_id }), body);
		await expect(
			api.sources.update({ ...ids, ...fields }),
		).resolves.toMatchObject({ id: ids.source_id });
	});
});

// scoreThreshold: the parent's `value` range (0 to 1) applies to the enabled branch too.
describe('knowledge base retrieval settings', () => {
	const retrieval = (scoreThreshold: object) => ({
		knowledge_base_id: 'c2a2e3f4-7a51-4b9e-8d3c-2f6a1e0b9d47',
		expectedRevision: 3,
		retrieval: {
			defaultMode: 'deep' as const,
			reasoningModel: {
				pluginId: 'langgenius/openai',
				provider: 'openai',
				model: 'gpt-4o-mini',
			},
			rerank: {
				enabled: true,
				model: {
					pluginId: 'langgenius/cohere',
					provider: 'cohere',
					model: 'rerank-v3.5',
				},
			},
			scoreThreshold,
			topK: 5,
		},
	});

	it('refuses an update that sets neither embedding nor retrieval', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.spaceSettings.update({
				knowledge_base_id: 'c2a2e3f4-7a51-4b9e-8d3c-2f6a1e0b9d47',
				expectedRevision: 3,
			}),
		).rejects.toThrow();
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('refuses an enabled score cutoff above 1 before calling Dify', async () => {
		const fetchSpy = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.spaceSettings.update(
				retrieval({ enabled: true, value: 2 }) as Parameters<
					typeof api.spaceSettings.update
				>[0],
			),
		).rejects.toThrow();
		expect(fetchSpy).not.toHaveBeenCalled();
	});

	it('accepts a disabled cutoff without a value', async () => {
		const input = retrieval({ enabled: false }) as Parameters<
			typeof api.spaceSettings.update
		>[0];
		const { knowledge_base_id: _id, ...body } = input as {
			knowledge_base_id: string;
		};
		// https://docs.dify.ai/en/api-reference/settings/update-knowledge-base-settings
		// (response "success"): the revision sits in `settings`, next to `migration`.
		const updated = {
			migration: null,
			settings: {
				active_profile_available: false,
				active_profile_revisions: { embedding: null, retrieval: null },
				capabilities: {
					deep: false,
					index: false,
					ingest: true,
					query: false,
					research: false,
					source_sync: true,
				},
				configuration_state: 'active',
				embedding: {
					dimension: null,
					model: 'text-embedding-3-small',
					plugin_id: 'langgenius/openai',
					provider: 'openai',
					revision: null,
					vector_space_id: null,
				},
				issues: [],
				retrieval: {
					default_mode: 'fast',
					reasoning_model: {
						dimension: null,
						model: 'gpt-4.1-mini',
						plugin_id: 'langgenius/openai',
						provider: 'openai',
						revision: null,
						vector_space_id: null,
					},
					rerank: {
						enabled: true,
						model: {
							model: 'rerank-v3.5',
							pluginId: 'langgenius/cohere',
							provider: 'cohere',
						},
					},
					revision: null,
					score_threshold: { enabled: true, stage: 'mode-final', value: 0.4 },
					top_k: 10,
				},
				revision: 8,
			},
		};
		expectCall(
			'PATCH',
			'https://api.dify.ai/v1/knowledge-fs/spaces/c2a2e3f4-7a51-4b9e-8d3c-2f6a1e0b9d47/settings',
			Response.json(updated),
			body,
		);
		const result = await api.spaceSettings.update(input);
		expect(result).toEqual(updated);
		expect(result).toMatchObject({
			settings: { revision: 8 },
			migration: null,
		});
	});
});
