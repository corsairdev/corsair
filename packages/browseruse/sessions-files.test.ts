import { send } from './client';
import * as endpoints from './endpoints';
import type { BrowserUseSaveContext } from './endpoints/save';
import { BrowserUseEndpointInputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BrowserUseAPIError, browseruse } from './index';

jest.mock('corsair/core', () => ({
	AuthMissingError: class extends Error {},
	logEventFromContext: jest.fn(),
}));

const download = jest.fn();
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	// unknown is necessary: the mock passes its arguments through. A stricter type is not practical.
	downloadPublicFile: (...args: unknown[]) => download(...args),
}));

const mockFetch = jest.fn();
const originalFetch = globalThis.fetch;
beforeAll(async () => {
	globalThis.fetch = (input, init) => mockFetch(input, init);
	// Settles the region of the test key, so each test sees only its own request.
	mockFetch.mockImplementation(async () => json({}));
	await send({ key: 'bu_test' }, '/browsers');
});
afterAll(() => {
	globalThis.fetch = originalFetch;
});

const saveRun = jest.fn();
const ctx: BrowserUseSaveContext = {
	key: 'bu_test',
	database: {},
	db: {
		browsers: { upsertByEntityId: jest.fn(), findByEntityId: jest.fn() },
		runs: { upsertByEntityId: saveRun, findByEntityId: jest.fn() },
	},
	$getAccountId: async () => 'test-account',
};

const API = 'https://api.browser-use.com/api/v4';
const ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6';
const S = { sessionId: ID };
const AT = '2026-12-26T05:07:09Z';

const session = {
	...S,
	workspaceId: ID,
	latestRunId: ID,
	task: 'Open the dashboard',
	title: null,
	status: 'completed',
	createdAt: AT,
	updatedAt: AT,
};
const message = {
	id: 7,
	...S,
	runId: null,
	mode: 'queue',
	status: 'pending',
	text: 'Export it',
	createdAt: AT,
	needsConfirmation: false,
};
const share = {
	id: ID,
	shareToken: 'tok',
	...S,
	isActive: true,
	viewCount: 0,
	createdAt: AT,
	shareUrl: 'https://cloud.browser-use.com/share/tok',
};
const workspace = {
	id: ID,
	name: 'Report',
	archived: false,
	createdAt: AT,
	updatedAt: AT,
};
const run = {
	id: ID,
	task: 'Open the dashboard',
	title: null,
	model: 'bu-4.0',
	contextLimit: 1,
	status: 'completed',
	result: 'done',
	error: null,
	...S,
	workspaceId: ID,
	totalInputTokens: 1,
	totalOutputTokens: 1,
	totalCostUsd: '0.01',
	createdAt: AT,
	updatedAt: AT,
};
const cost = {
	...S,
	numRuns: 1,
	llmCostUsd: '0.01',
	searchCostUsd: '0',
	browserCostUsd: '0.02',
	proxyCostUsd: '0',
	proxyUsedMb: '0',
	totalCostUsd: '0.03',
};

// unknown is necessary: each test passes a different JSON body. A stricter body type is not practical.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });

function call(index = 0): { method?: string; url: string; body?: string } {
	const [url, init] = mockFetch.mock.calls[index] ?? [];
	return { url: String(url), method: init?.method, body: init?.body };
}

beforeEach(() => {
	mockFetch.mockReset();
	download.mockReset();
	saveRun.mockReset();
});

type Case = [
	name: string,
	// unknown is necessary: the cases have different results. A stricter type is not practical.
	act: () => Promise<unknown>,
	request: [method: string, path: string, body?: object],
	reply: object | null,
];

const cases: Case[] = [
	[
		'sessions.list',
		() => endpoints.sessionsList(ctx, { limit: 2, cursor: 'c' }),
		['GET', '/sessions?limit=2&cursor=c'],
		{ sessions: [session], nextCursor: null, hasMore: false },
	],
	[
		'sessions.get',
		() => endpoints.sessionsGet(ctx, S),
		['GET', `/sessions/${ID}`],
		session,
	],
	[
		'sessions.update',
		() => endpoints.sessionsUpdate(ctx, { ...S, title: null }),
		['PATCH', `/sessions/${ID}`, { title: null }],
		session,
	],
	[
		'sessions.getCost',
		() => endpoints.sessionsGetCost(ctx, S),
		['GET', `/sessions/${ID}/cost`],
		cost,
	],
	[
		'sessions.getCostCap',
		() => endpoints.sessionsGetCostCap(ctx, S),
		['GET', `/sessions/${ID}/cost-cap`],
		{ ...S, spentUsd: '0.01', maxCostUsd: null, budgetScope: 'session' },
	],
	[
		'sessions.updateCostCap',
		() => endpoints.sessionsUpdateCostCap(ctx, { ...S, maxCostUsd: 5 }),
		['PATCH', `/sessions/${ID}/cost-cap`, { maxCostUsd: 5 }],
		{ ...S, maxCostUsd: '5' },
	],
	[
		'sessions.queueMessage',
		() =>
			endpoints.sessionsQueueMessage(ctx, {
				...S,
				text: 'Export it',
				interrupt: true,
			}),
		['POST', `/sessions/${ID}/queue`, { text: 'Export it', interrupt: true }],
		message,
	],
	[
		'sessions.listQueue',
		() => endpoints.sessionsListQueue(ctx, S),
		['GET', `/sessions/${ID}/queue`],
		{ queue: [message], steeringCutoffs: [] },
	],
	[
		'sessions.getQueuedMessage',
		() => endpoints.sessionsGetQueuedMessage(ctx, { ...S, messageId: 7 }),
		['GET', `/sessions/${ID}/queue/7`],
		message,
	],
	[
		'sessions.cancelQueuedMessage',
		() => endpoints.sessionsCancelQueuedMessage(ctx, { ...S, messageId: 7 }),
		['DELETE', `/sessions/${ID}/queue/7`],
		{ ...message, status: 'cancelled' },
	],
	[
		'sessions.getShare, never shared',
		() => endpoints.sessionsGetShare(ctx, S),
		['GET', `/sessions/${ID}/share`],
		null,
	],
	[
		'sessions.createShare',
		() => endpoints.sessionsCreateShare(ctx, S),
		['POST', `/sessions/${ID}/share`],
		share,
	],
	[
		'sessions.stopShare',
		() => endpoints.sessionsStopShare(ctx, S),
		['PUT', `/sessions/${ID}/share`, { isActive: false }],
		{ ...share, isActive: false },
	],
	[
		'runs.listEvents',
		() =>
			endpoints.runsListEvents(ctx, { id: ID, after: 3, includeOutput: false }),
		['GET', `/runs/${ID}/events?after=3&include_output=false`],
		{
			events: [{ runId: ID, id: 4, ts: AT, type: 'browser.ready', data: {} }],
			nextAfter: 4,
			hasMore: false,
		},
	],
	[
		'runs.listAttachments',
		() => endpoints.runsListAttachments(ctx, { id: ID }),
		['GET', `/runs/${ID}/attachments`],
		{
			attachments: [
				{
					id: ID,
					name: 'a.csv',
					contentType: 'text/csv',
					sizeBytes: 3,
					status: 'uploaded',
				},
			],
		},
	],
	[
		'browsers.listDownloads',
		() => endpoints.browsersListDownloads(ctx, { id: ID, includeUrls: true }),
		['GET', `/browsers/${ID}/downloads?includeUrls=true`],
		{ files: [{ path: 'a.pdf', size: 3, lastModified: AT, url: null }] },
	],
	[
		'workspaces.create',
		() => endpoints.workspacesCreate(ctx, { name: 'Report' }),
		['POST', '/workspaces', { name: 'Report' }],
		workspace,
	],
	[
		'workspaces.get',
		() => endpoints.workspacesGet(ctx, { id: ID }),
		['GET', `/workspaces/${ID}`],
		workspace,
	],
	[
		'workspaces.update',
		() => endpoints.workspacesUpdate(ctx, { id: ID, name: null }),
		['PATCH', `/workspaces/${ID}`, { name: null }],
		{ ...workspace, name: null },
	],
	[
		'workspaces.getSize',
		() => endpoints.workspacesGetSize(ctx, { id: ID }),
		['GET', `/workspaces/${ID}/size`],
		{ usedBytes: 1, maxBytes: 2 },
	],
	[
		'workspaces.listFiles',
		() => endpoints.workspacesListFiles(ctx, { id: ID, prefix: 'uploads/' }),
		['GET', `/workspaces/${ID}/files?prefix=uploads%2F`],
		{ files: [{ path: 'uploads/a.csv', size: 3, lastModified: AT }] },
	],
];

describe('Browser Use sessions, runs and workspaces', () => {
	it.each(cases)('%s', async (_name, act, [method, path, body], reply) => {
		mockFetch.mockResolvedValue(json(reply));
		await expect(act()).resolves.toEqual(reply);
		expect(call().method).toBe(method);
		expect(call().url).toBe(`${API}${path}`);
		expect(call().body && JSON.parse(call().body ?? '')).toEqual(body);
	});

	it('lists runs and saves each', async () => {
		mockFetch.mockResolvedValue(json({ runs: [run], hasMore: false }));
		const page = await endpoints.runsList(ctx, { sessionId: ID });
		expect(page.runs[0]?.result).toBe('done');
		expect(call().url).toBe(`${API}/runs?sessionId=${ID}`);
		expect(saveRun).toHaveBeenCalledWith(ID, expect.objectContaining(run));
	});

	it('keeps a newer saved run when a page of runs is older', async () => {
		const older = {
			...run,
			status: 'running',
			result: null,
			updatedAt: '2026-12-26T05:00:00Z',
		};
		const saved = { ...ctx, db: { ...ctx.db } };
		saved.db.runs = {
			upsertByEntityId: saveRun,
			findByEntityId: async () => ({
				data: { ...run, status: 'completed' as const },
			}),
		};
		mockFetch.mockResolvedValue(json({ runs: [older] }));
		await endpoints.runsList(saved, {});
		expect(saveRun).toHaveBeenCalledWith(ID, expect.objectContaining(run));
	});

	it('acknowledges deletes, which answer 204 with no body', async () => {
		mockFetch.mockImplementation(
			async () => new Response(null, { status: 204 }),
		);
		await expect(endpoints.sessionsDelete(ctx, S)).resolves.toEqual({
			...S,
			deleted: true,
		});
		await expect(endpoints.workspacesDelete(ctx, { id: ID })).resolves.toEqual({
			id: ID,
			deleted: true,
		});
		await expect(
			endpoints.workspacesDeleteFile(ctx, { id: ID, path: 'a b.csv' }),
		).resolves.toEqual({ path: 'a b.csv', deleted: true });
		expect(call(2).url).toBe(`${API}/workspaces/${ID}/files?path=a+b.csv`);
	});

	it('takes text or confirmInputId for a queued message, not both', () => {
		const { sessionsQueueMessage } = BrowserUseEndpointInputSchemas;
		const ok = (input: object) =>
			sessionsQueueMessage.safeParse({ ...S, ...input }).success;
		expect(ok({ text: 'hi' })).toBe(true);
		expect(ok({ confirmInputId: 7 })).toBe(true);
		expect(ok({})).toBe(false);
		expect(ok({ text: 'hi', confirmInputId: 7 })).toBe(false);
		expect(ok({ interrupt: true, confirmInputId: 7 })).toBe(false);
		expect(ok({ attachedFileIds: null, confirmInputId: 7 })).toBe(false);
		expect(ok({ text: 'hi', attachedFileIds: null })).toBe(true);
	});

	it('takes a budget as a number or as text, and refuses long text at once', () => {
		const { sessionsUpdateCostCap } = BrowserUseEndpointInputSchemas;
		const ok = (maxCostUsd: string | number) =>
			sessionsUpdateCostCap.safeParse({ ...S, maxCostUsd }).success;
		for (const good of [5, '5', '+05.50', '.5', '5.']) {
			expect(ok(good)).toBe(true);
		}
		for (const bad of [0, '', '.', '+', '1.2.3', 'x']) {
			expect(ok(bad)).toBe(false);
		}
		const start = performance.now();
		expect(ok(`${'0'.repeat(1_000_000)}x`)).toBe(false);
		expect(performance.now() - start).toBeLessThan(1000);
	});

	it('repeats a session delete that meets a finishing run, and no other 503', () => {
		const at = (path: string, operation: string) =>
			errorHandlers.FINISHING_ERROR.match(
				new BrowserUseAPIError('finishing', 503, 1000, path),
				{ operation },
			);
		expect(at(`/sessions/${ID}`, 'sessions.delete')).toBe(true);
		expect(at(`/runs/${ID}/cancel`, 'runs.cancel')).toBe(true);
		expect(at(`/sessions/${ID}`, 'sessions.update')).toBe(false);
		expect(at('/runs', 'runs.create')).toBe(false);
	});
});

describe('Browser Use files', () => {
	const grant = (over = {}) => ({
		files: [
			{
				id: ID,
				name: 'a.csv',
				storedName: 'a.csv',
				path: 'uploads/a.csv',
				willOverride: false,
				uploadUrl: 'https://storage.example.com/put?signature=secret',
				...over,
			},
		],
	});
	const file = {
		base64: Buffer.from('a,b\n').toString('base64'),
		filename: 'a.csv',
		contentType: 'text/csv',
	};

	it('uploads the bytes with the type and size it declared', async () => {
		mockFetch
			.mockResolvedValueOnce(json(grant()))
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		await expect(
			endpoints.workspacesUploadFile(ctx, { id: ID, file }),
		).resolves.toEqual({
			id: ID,
			path: 'uploads/a.csv',
			size: 4,
		});
		expect(JSON.parse(call(0).body ?? '')).toEqual({
			files: [{ name: 'a.csv', contentType: 'text/csv', size: 4 }],
			allowOverrides: false,
		});
		const [url, init] = mockFetch.mock.calls[1] ?? [];
		expect(url).toBe('https://storage.example.com/put?signature=secret');
		expect(init).toMatchObject({
			method: 'PUT',
			redirect: 'error',
			headers: { 'Content-Type': 'text/csv' },
		});
		expect(Buffer.from(init.body).toString()).toBe('a,b\n');
	});

	it('does not replace a file, and says what to do instead', async () => {
		mockFetch.mockResolvedValue(
			json({ detail: { code: 'workspace_files_would_override' } }, 409),
		);
		await expect(
			endpoints.workspacesUploadFile(ctx, { id: ID, file }),
		).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('workspaces.deleteFile'),
		});
		expect(mockFetch).toHaveBeenCalledTimes(1);
	});

	it('sends a file only over https', async () => {
		mockFetch.mockResolvedValue(
			json(grant({ uploadUrl: 'http://storage.example.com/put' })),
		);
		await expect(
			endpoints.workspacesUploadFile(ctx, { id: ID, file }),
		).rejects.toThrow('unsafe upload link');
		expect(mockFetch).toHaveBeenCalledTimes(1);
	});

	it('keeps the signed link out of upload errors', async () => {
		for (const fail of [
			() => mockFetch.mockResolvedValueOnce(new Response('x', { status: 403 })),
			() =>
				mockFetch.mockRejectedValueOnce(new Error('failed: signature=secret')),
		]) {
			mockFetch.mockResolvedValueOnce(json(grant()));
			fail();
			const error = await endpoints
				.workspacesUploadFile(ctx, { id: ID, file })
				.catch((e) => e);
			expect(error).toBeInstanceOf(BrowserUseAPIError);
			expect(error.message).not.toContain('secret');
		}
	});

	const listed = (path: string, size = 4) => ({
		path,
		size,
		lastModified: AT,
		url: `https://storage.example.com/${path}`,
	});

	it('returns a workspace file by its exact path', async () => {
		mockFetch.mockImplementation(async () =>
			json({ files: [listed('a.csv'), listed('a.csv.bak')] }),
		);
		download.mockResolvedValue({
			bytes: Buffer.from('a,b\n'),
			contentType: 'text/csv',
			url: '',
		});
		await expect(
			endpoints.workspacesDownloadFile(ctx, { id: ID, path: 'a.csv' }),
		).resolves.toMatchObject({
			text: 'a,b\n',
			filename: 'a.csv',
			sourceUrlExpiresAt: expect.stringMatching(/^\d{4}-.*Z$/),
		});
		expect(download.mock.calls[0][0]).toBe('https://storage.example.com/a.csv');
		await expect(
			endpoints.workspacesDownloadFile(ctx, { id: ID, path: 'a.cs' }),
		).rejects.toMatchObject({ status: 404, message: 'No file at this path.' });
	});

	it('pages through browser downloads to find a file', async () => {
		mockFetch
			.mockResolvedValueOnce(
				json({ files: [listed('x.pdf')], hasMore: true, nextCursor: 'n' }),
			)
			.mockResolvedValueOnce(json({ files: [listed('y.bin')] }));
		download.mockResolvedValue({
			bytes: new Uint8Array([1, 255]),
			contentType: 'application/octet-stream',
			url: '',
		});
		await expect(
			endpoints.browsersDownloadFile(ctx, { id: ID, path: 'y.bin' }),
		).resolves.toMatchObject({ byteLength: 2, contentBase64: 'Af8=' });
		expect(call(1).url).toContain('cursor=n');
	});

	it('returns the content of a file over 700 KB', async () => {
		mockFetch.mockResolvedValue(json({ files: [listed('r.pdf', 1e6)] }));
		download.mockResolvedValue({
			bytes: new Uint8Array(1e6),
			contentType: 'application/pdf',
			url: '',
		});
		const file = await endpoints.workspacesDownloadFile(ctx, {
			id: ID,
			path: 'r.pdf',
		});
		expect(file.contentOmitted).toBeUndefined();
		expect(file.contentBase64).toHaveLength(Math.ceil(1e6 / 3) * 4);
	});

	it('refuses a file over 50 MB before downloading it', async () => {
		mockFetch.mockResolvedValue(json({ files: [listed('big.mp4', 6e7)] }));
		await expect(
			endpoints.workspacesDownloadFile(ctx, { id: ID, path: 'big.mp4' }),
		).rejects.toThrow('over 50 MB');
		expect(download).not.toHaveBeenCalled();
	});
});

describe('Browser Use regions', () => {
	const EU = 'https://api.eu.browser-use.com/api/v4';
	const refused = () => json({ detail: 'Invalid API key' }, 401);
	const calls = () =>
		mockFetch.mock.calls.map(([url, init]) => `${init.method} ${url}`);

	const LOOK_US = `GET ${API}/browsers?pageSize=1`;
	const LOOK_EU = `GET ${EU}/browsers?pageSize=1`;
	const own = (key: string) => ({ ...ctx, key });

	it('finds an EU key before it sends anything of the caller', async () => {
		mockFetch
			.mockResolvedValueOnce(refused())
			// A key that may not list browsers is still a key of this region.
			.mockResolvedValueOnce(json({ detail: 'missing scope' }, 403))
			.mockImplementation(async () => json({ files: [] }));
		const input = { id: ID, prefix: 'private.csv' };
		// Two calls made together share one lookup.
		await Promise.all([
			endpoints.workspacesListFiles(own('bu_eu'), input),
			endpoints.workspacesListFiles(own('bu_eu'), input),
		]);
		const list = `GET ${EU}/workspaces/${ID}/files?prefix=private.csv`;
		expect(calls()).toEqual([LOOK_US, LOOK_EU, list, list]);
	});

	it('uses the US without asking the EU when the US takes the key', async () => {
		mockFetch.mockImplementation(async () => json(workspace));
		await endpoints.workspacesCreate(own('bu_us'), { name: 'a' });
		expect(calls()).toEqual([LOOK_US, `POST ${API}/workspaces`]);
	});

	it('sends nothing when no region takes the key or answers, and asks again next time', async () => {
		for (const [key, last] of [
			['bu_bad', () => Promise.resolve(refused())],
			['bu_offline', () => Promise.reject(new Error('offline'))],
		] as const) {
			mockFetch.mockReset();
			mockFetch.mockResolvedValueOnce(refused()).mockImplementationOnce(last);
			await expect(
				endpoints.workspacesCreate(own(key), { name: 'private' }),
			).rejects.toBeInstanceOf(BrowserUseAPIError);
			expect(calls()).toEqual([LOOK_US, LOOK_EU]);
			mockFetch.mockImplementation(async () => json(workspace));
			await endpoints.workspacesCreate(own(key), { name: 'private' });
			expect(calls()[2]).toBe(LOOK_US);
		}
	});

	const down = () => json({ detail: 'unavailable' }, 503);

	it('sends content only after a region has accepted the key', async () => {
		// The US is down and the EU refuses: that does not make it a US key.
		mockFetch.mockResolvedValueOnce(down()).mockResolvedValueOnce(refused());
		await expect(
			endpoints.workspacesCreate(own('bu_unknown'), { name: 'private' }),
		).rejects.toMatchObject({ status: 503 });
		expect(calls()).toEqual([LOOK_US, LOOK_EU]);
	});

	it('cancels and stops without a lookup, in the region that takes it', async () => {
		const cancel = `/runs/${ID}/cancel`;
		mockFetch.mockResolvedValueOnce(json(run));
		await endpoints.runsCancel(own('bu_us_cancel'), { id: ID });
		expect(calls()).toEqual([`POST ${API}${cancel}`]);

		for (const us of [refused, down]) {
			mockFetch.mockReset();
			mockFetch.mockResolvedValueOnce(us()).mockResolvedValueOnce(json(run));
			await endpoints.runsCancel(own('bu_eu_cancel'), { id: ID });
			expect(calls()).toEqual([`POST ${API}${cancel}`, `POST ${EU}${cancel}`]);
		}

		// Nor do they wait for the lookup of another call, here one that hangs.
		for (const [key, stop] of [
			['bu_hangs_1', endpoints.runsCancel],
			['bu_hangs_2', endpoints.browsersStop],
		] as const) {
			mockFetch.mockReset();
			mockFetch.mockReturnValueOnce(new Promise(() => {}));
			void endpoints.runsList(own(key), {});
			mockFetch.mockResolvedValueOnce(json({ detail: 'not found' }, 404));
			await expect(stop(own(key), { id: ID })).rejects.toMatchObject({
				status: 404,
			});
		}

		// The answer of the US counts when the EU refuses the key.
		mockFetch.mockReset();
		mockFetch.mockResolvedValueOnce(down()).mockResolvedValueOnce(refused());
		await expect(
			endpoints.browsersStop(own('bu_us_stop'), { id: ID }),
		).rejects.toMatchObject({ status: 503 });
	});

	it('looks again after a known key is refused', async () => {
		mockFetch
			.mockResolvedValueOnce(json({}))
			.mockResolvedValueOnce(refused())
			.mockImplementation(async () => json(workspace));
		await expect(
			endpoints.workspacesGet(own('bu_rotated'), { id: ID }),
		).rejects.toMatchObject({ status: 401 });
		await endpoints.workspacesGet(own('bu_rotated'), { id: ID });
		expect(calls()[2]).toBe(LOOK_US);
	});

	it('has a schema and risk level for every action', () => {
		const plugin = browseruse({ key: 'bu_test' });
		const actions = Object.entries(plugin.endpoints ?? {}).flatMap(
			([group, ops]) => Object.keys(ops).map((op) => `${group}.${op}`),
		);
		expect(actions).toHaveLength(41);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(
			[...actions].sort(),
		);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(
			[...actions].sort(),
		);
	});
});
