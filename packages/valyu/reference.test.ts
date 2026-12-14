import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { valyuEndpointMeta } from './endpoints/catalog';
import { valyuOperations } from './endpoints/manifest';
import { valyu } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'valyu_test_key';
const api = createCorsair({ plugins: [valyu({ key: KEY })] }).valyu.api;
const BASE = 'https://api.valyu.ai';
// IDs from the examples in Valyu's OpenAPI document.
const TASK = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
const JOB = 'cj_a1b2c3d4e5f6g7h8';

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	check?: (body: unknown, headers: Headers) => void,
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
			const headers = new Headers(init?.headers);
			expect(headers.get('X-API-Key')).toBe(KEY);
			expect(headers.get('Authorization')).toBeNull();
			check?.(
				typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
				headers,
			);
			return response;
		});
}

async function failure(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

function noFetch() {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('no request expected');
	});
}

// API reference "Search": a 206 is a partial success (some sources failed): it is
// returned like a 200, with the results that did come back.
it('runs a search and returns a 206 partial result as a success', async () => {
	const partial = {
		success: true,
		error: 'Some sources could not be searched',
		tx_id: 'tx_12345678-1234-1234-1234-123456789abc',
		query: 'GLP-1 agonist phase 3 trial results',
		results: [
			{
				title: 'Semaglutide phase 3 outcomes',
				url: 'https://example.com/trial',
				content: 'Phase 3 results...',
				source: 'web',
				price: 0.0001,
				length: 18,
			},
		],
		results_by_source: { web: 1, proprietary: 0 },
		total_deduction_dollars: 0.0001,
		total_characters: 18,
	};
	expectCall(
		'POST',
		`${BASE}/v1/search`,
		Response.json(partial, { status: 206 }),
		(body) => {
			expect(body).toEqual({
				query: 'GLP-1 agonist phase 3 trial results',
				max_num_results: 5,
				search_type: 'web',
				included_sources: ['valyu/valyu-pubmed'],
				max_price: 2,
			});
		},
	);
	await expect(
		api.search.run({
			query: 'GLP-1 agonist phase 3 trial results',
			max_num_results: 5,
			search_type: 'web',
			included_sources: ['valyu/valyu-pubmed'],
			max_price: 2,
		}),
	).resolves.toEqual(partial);
});

// API reference "Create DeepResearch task": the body needs `query`, `input` or
// `workflow_id` (anyOf required); Corsair refuses a body with none before sending.
it('starts a DeepResearch task and refuses one with no query, input or workflow', async () => {
	const started = {
		deepresearch_id: TASK,
		status: 'running',
		mode: 'instant',
		created_at: '2026-12-08T10:30:00.000Z',
		public: false,
	};
	expectCall(
		'POST',
		`${BASE}/v1/deepresearch/tasks`,
		Response.json(started, { status: 202 }),
		(body) => {
			expect(body).toEqual({
				query: 'What did the FDA approve for obesity treatment in 2025?',
				mode: 'instant',
				output_formats: ['markdown'],
			});
		},
	);
	await expect(
		api.deepResearch.create({
			query: 'What did the FDA approve for obesity treatment in 2025?',
			mode: 'instant',
			output_formats: ['markdown'],
		}),
	).resolves.toEqual(started);

	const fetch = noFetch();
	fetch.mockClear();
	await expect(api.deepResearch.create({ mode: 'fast' })).rejects.toThrow(
		'Valyu needs at least one of: query, input, workflow_id',
	);
	expect(fetch).not.toHaveBeenCalled();
});

// API reference "Get DeepResearch task status": `version` reads an earlier version.
it('reads a task status at a version', async () => {
	const running = {
		deepresearch_id: TASK,
		status: 'running',
		query: 'CRISPR trials',
		mode: 'standard',
		created_at: '2024-06-15T10:30:00.000Z',
		public: false,
		progress: { current_step: 5, total_steps: 15 },
	};
	expectCall(
		'GET',
		`${BASE}/v1/deepresearch/tasks/${TASK}/status?version=2`,
		Response.json(running),
	);
	await expect(api.deepResearch.get({ id: TASK, version: 2 })).resolves.toEqual(
		running,
	);
});

// Live 2026-12-08: a task's `messages` carry content parts (text, tool-call,
// tool-result), not the plain string the spec types.
it('reads a completed task whose messages carry content parts', async () => {
	const completed = {
		deepresearch_id: TASK,
		status: 'completed',
		query: 'What is the capital of Australia?',
		mode: 'instant',
		created_at: '2026-12-08T22:58:00.000Z',
		completed_at: '2026-12-08T22:59:10.000Z',
		public: false,
		output_type: 'markdown',
		output: 'Canberra is the capital of Australia.',
		cost: 0.05,
		messages: [
			{
				role: 'user',
				content: [{ type: 'text', text: 'What is the capital of Australia?' }],
			},
			{
				role: 'assistant',
				content: [
					{ type: 'text', text: 'Searching.' },
					{
						type: 'tool-call',
						toolCallId: 'call_1',
						toolName: 'search',
						input: { query: 'capital of Australia' },
					},
				],
			},
			{
				role: 'tool',
				content: [
					{
						type: 'tool-result',
						toolCallId: 'call_1',
						toolName: 'search',
						output: { type: 'json', value: [] },
					},
				],
			},
			{ role: 'assistant', content: 'Canberra is the capital of Australia.' },
		],
	};
	expectCall(
		'GET',
		`${BASE}/v1/deepresearch/tasks/${TASK}/status`,
		Response.json(completed),
	);
	await expect(api.deepResearch.get({ id: TASK })).resolves.toEqual(completed);
});

// API reference "Edit a report": the idempotency key travels in the
// `Idempotency-Key` header, not in the body; a 202 means the edit still runs.
it('sends an edit with its idempotency key as a header', async () => {
	const accepted = {
		edit_id: 'ed_01j9x4k2m8n7p3q5r6s8t0v2w4',
		deepresearch_id: TASK,
		status: 'running',
		target: { kind: 'report' },
		base_version: 1,
		created_at: '2026-11-19T14:20:00.000Z',
		retry_after_seconds: 3,
	};
	expectCall(
		'POST',
		`${BASE}/v1/deepresearch/tasks/${TASK}/edit`,
		Response.json(accepted, { status: 202 }),
		(body, headers) => {
			expect(headers.get('Idempotency-Key')).toBe('edit-2026-12-08-1');
			expect(body).toEqual({
				instruction: 'Shorten the executive summary to three sentences.',
				wait_seconds: 10,
			});
		},
	);
	await expect(
		api.deepResearch.edits.create({
			id: TASK,
			idempotency_key: 'edit-2026-12-08-1',
			instruction: 'Shorten the executive summary to three sentences.',
			wait_seconds: 10,
		}),
	).resolves.toEqual(accepted);
});

// API reference "Extract contents": `async: true` answers 202 with a job to read
// with contents.getJob.
it('starts an async extraction and reads the job', async () => {
	const job = {
		success: true,
		job_id: JOB,
		status: 'pending',
		urls_total: 2,
		poll_url: `/contents/jobs/${JOB}`,
		tx_id: 'tx_async-1234-5678-abcd-ef0123456789',
	};
	expectCall(
		'POST',
		`${BASE}/v1/contents`,
		Response.json(job, { status: 202 }),
		(body) => {
			expect(body).toEqual({
				urls: ['https://example.com/a', 'https://example.com/b'],
				async: true,
			});
		},
	);
	await expect(
		api.contents.extract({
			urls: ['https://example.com/a', 'https://example.com/b'],
			async: true,
		}),
	).resolves.toEqual(job);

	const done = {
		success: true,
		job_id: JOB,
		status: 'completed',
		urls_total: 2,
		urls_processed: 2,
		urls_failed: 0,
		created_at: 1765190000,
		updated_at: 1765190030,
		results: [],
	};
	expectCall('GET', `${BASE}/v1/contents/jobs/${JOB}`, Response.json(done));
	await expect(api.contents.getJob({ job_id: JOB })).resolves.toEqual(done);
});

it('updates a workflow with PATCH and deletes a task with DELETE', async () => {
	const workflow = {
		slug: 'corsair-plugin-test',
		title: 'Company snapshot (short)',
		owner: 'org',
	};
	expectCall(
		'PATCH',
		`${BASE}/v1/workflows/corsair-plugin-test`,
		Response.json(workflow),
		(body) => {
			expect(body).toEqual({ title: 'Company snapshot (short)' });
		},
	);
	await expect(
		api.workflows.update({
			slug: 'corsair-plugin-test',
			title: 'Company snapshot (short)',
		}),
	).resolves.toEqual(workflow);

	expectCall(
		'DELETE',
		`${BASE}/v1/deepresearch/tasks/${TASK}/delete`,
		Response.json({ success: true, message: 'Task deleted' }),
	);
	await expect(api.deepResearch.delete({ id: TASK })).resolves.toEqual({
		success: true,
		message: 'Task deleted',
	});
});

it('searches data sources with q and limit in the query', async () => {
	const found = { success: true, datasources: [], total_count: 0 };
	expectCall(
		'GET',
		`${BASE}/v1/datasources/search?q=clinical+trials&limit=5`,
		Response.json(found),
	);
	await expect(
		api.datasources.search({ q: 'clinical trials', limit: 5 }),
	).resolves.toEqual(found);
});

// API reference "Errors": branch on the status and `code`, not the message text.
it('keeps the error code in the message and drops the query it sent', async () => {
	expectCall(
		'POST',
		`${BASE}/v1/search`,
		Response.json(
			{
				success: false,
				error:
					'Your credit balance is used up. Nothing was charged. Searched: private merger target list',
				code: 'insufficient_credits',
			},
			{ status: 402 },
		),
	);
	const error = await failure(
		api.search.run({ query: 'private merger target list' }),
	);
	expect(error.status).toBe(402);
	expect(error.message).toContain('Valyu 402: Your credit balance is used up');
	expect(error.message).toContain('(insufficient_credits)');
	expect(error.message).not.toContain('private merger target list');
});

it('names a code alone when the error has no text', async () => {
	expectCall(
		'GET',
		`${BASE}/v1/datasources`,
		Response.json({ code: 'tier_insufficient' }, { status: 403 }),
	);
	const error = await failure(api.datasources.list({}));
	expect(error.message).toBe('Valyu 403: tier_insufficient');
});

// BATCH-W rule 3 + X24/X50: spends, AI steps, sharing and public links need approval.
it('marks every op that spends, publishes, shares or deletes as destructive', () => {
	const risk = (id: string) =>
		valyuEndpointMeta[id as keyof typeof valyuEndpointMeta].riskLevel;
	const destructive = valyuOperations
		.map((operation) => operation.id)
		.filter((id) => risk(id) === 'destructive')
		.sort();
	expect(destructive).toEqual([
		'batches.addTasks',
		'batches.cancel',
		'batches.create',
		'contents.extract',
		'deepResearch.addInstruction',
		'deepResearch.cancel',
		'deepResearch.create',
		'deepResearch.delete',
		'deepResearch.edits.create',
		'deepResearch.respond',
		'deepResearch.setPublic',
		'deepResearch.share',
		'workflows.delete',
	]);
	expect(risk('search.run')).toBe('read');
	expect(risk('workflows.preview')).toBe('read');
	expect(risk('batches.create')).toBe('destructive');
	expect(risk('deepResearch.versions.restore')).toBe('write');
	// The deprecated Answer route (sunset 2026-12-17) is not wrapped.
	expect(
		valyuOperations.some((operation) => operation.path === '/v1/answer'),
	).toBe(false);
	expect(valyuOperations).toHaveLength(35);
});

// X54: the plugin-level key serves the default tenant only.
it('uses the factory key for the default tenant and the stored key for others', async () => {
	const plugin = valyu({ key: 'factory-key' });
	const build = plugin.keyBuilder;
	if (!build) throw new Error('valyu has no keyBuilder');
	type BuilderContext = Parameters<typeof build>[0];
	// A key-builder context carries only what keyBuilder reads.
	const stored = (tenantId: string) =>
		({
			tenantId,
			options: plugin.options,
			keys: { get_api_key: async () => 'stored-key' },
		}) as unknown as BuilderContext;
	await expect(build(stored('default'), 'endpoint')).resolves.toBe(
		'factory-key',
	);
	await expect(build(stored('acme'), 'endpoint')).resolves.toBe('stored-key');
});

// #3222 review (X71, X68): a webhook secret or a token-signed deliverable link
// Valyu returns never reaches the agent.
it('leaves the webhook secret and deliverable download links out of results', async () => {
	expectCall(
		'POST',
		`${BASE}/v1/deepresearch/batches`,
		Response.json({
			batch_id: 'batch_a1b2c3d4',
			status: 'open',
			mode: 'standard',
			created_at: '2026-01-15T10:30:00Z',
			counts: {
				total: 0,
				queued: 0,
				running: 0,
				completed: 0,
				failed: 0,
				cancelled: 0,
			},
			cost: 0,
			webhook_secret: 'whsec_valyu_batch_secret',
		}),
	);
	const batch = await api.batches.create({
		name: 'Q1 market research',
		webhook_url: 'https://hooks.example.com/valyu',
	});
	expect(batch).toMatchObject({ batch_id: 'batch_a1b2c3d4', status: 'open' });
	expect(JSON.stringify(batch)).not.toContain('whsec_valyu_batch_secret');
	expect(batch).not.toHaveProperty('webhook_secret');

	expectCall(
		'GET',
		`${BASE}/v1/deepresearch/tasks/${TASK}/status`,
		Response.json({
			deepresearch_id: TASK,
			status: 'completed',
			query: 'EV battery supply chain',
			mode: 'fast',
			created_at: '2026-01-15T10:30:00Z',
			output: '# Report',
			deliverables: [
				{
					id: 'del_01',
					request: 'Supplier table',
					type: 'csv',
					status: 'completed',
					title: 'suppliers.csv',
					url: 'https://files.valyu.ai/d/del_01?token=signed-download-token',
					s3_key: 'deliverables/del_01.csv',
					created_at: 1736937000000,
				},
			],
		}),
	);
	const task = await api.deepResearch.get({ id: TASK });
	expect(task.deliverables?.[0]).toMatchObject({
		id: 'del_01',
		title: 'suppliers.csv',
	});
	expect(JSON.stringify(task)).not.toContain('signed-download-token');
	expect(task.output).toBe('# Report');
});

// Rule 1: batches.listTasks pages with Valyu's `last_key` cursor.
it('pages batch tasks with the last_key cursor', async () => {
	expectCall(
		'GET',
		`${BASE}/v1/deepresearch/batches/batch_a1b2c3d4/tasks?limit=2&last_key=task_0002`,
		Response.json({
			success: true,
			batch_id: 'batch_a1b2c3d4',
			tasks: [
				{ task_id: 'task_0003', deepresearch_id: TASK, status: 'completed' },
			],
			pagination: { count: 1, last_key: null, has_more: false },
		}),
	);
	const page = await api.batches.listTasks({
		id: 'batch_a1b2c3d4',
		limit: 2,
		last_key: 'task_0002',
	});
	expect(page).toMatchObject({
		tasks: [{ task_id: 'task_0003' }],
		pagination: { count: 1, last_key: null, has_more: false },
	});
});

// #3222 CodeRabbit: only Valyu's own deliverable links are dropped; a research
// output that has its own `deliverables[].url` keeps them.
it('keeps url fields inside a research output', async () => {
	const output = {
		deliverables: [
			{ name: 'Pricing page', url: 'https://example.com/pricing' },
		],
	};
	expectCall(
		'GET',
		`${BASE}/v1/deepresearch/tasks/${TASK}/status`,
		Response.json({
			deepresearch_id: TASK,
			status: 'completed',
			query: 'Competitor pricing pages',
			mode: 'fast',
			created_at: '2026-01-15T10:30:00Z',
			output_type: 'json',
			output,
		}),
	);
	const task = await api.deepResearch.get({ id: TASK });
	expect(task.output).toEqual(output);
});

// #3222 CodeRabbit: an outline review answer needs `approved` or `write_plan`.
it('refuses an outline review answer with neither approved nor write_plan', async () => {
	const fetchSpy = noFetch();
	await expect(
		api.deepResearch.respond({
			id: TASK,
			interaction_id: 'int_01',
			response: {},
		} as never),
	).rejects.toThrow(/Invalid input/);
	expect(fetchSpy).not.toHaveBeenCalled();
});

// An operation header (`Idempotency-Key`) is dropped from the error with the
// rest of the request, but the body can still quote it back.
it('scrubs a sent header value that an error body quotes back', async () => {
	expectCall(
		'POST',
		`${BASE}/v1/deepresearch/tasks/${TASK}/edit`,
		Response.json(
			{
				success: false,
				error:
					'Idempotency key edit-key-7f3a9c2d was used with another request',
				code: 'idempotency_conflict',
			},
			{ status: 409 },
		),
	);
	const error = await failure(
		api.deepResearch.edits.create({
			id: TASK,
			idempotency_key: 'edit-key-7f3a9c2d',
			instruction: 'Shorten the executive summary to three sentences.',
		}),
	);
	expect(error.status).toBe(409);
	expect(error.message).not.toContain('edit-key-7f3a9c2d');
	expect(error.message).toContain('Idempotency key [REDACTED] was used');
});
