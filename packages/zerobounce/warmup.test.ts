import { createHmac } from 'node:crypto';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	Account,
	InboxTests,
	RemoteFiles,
	Warmup,
	WarmupWebhooks,
} from './endpoints';
import { zerobounce } from './index';
import {
	matchZeroBounceWebhook,
	verifyZeroBounceSignature,
	zeroBounceWebhooksNested,
} from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const mockLog = jest.mocked(logEventFromContext);
const API_KEY = 'zb-test-key-0123456789abcdef';
const WARMUP_KEY = 'warmup-team-key-0123456789';

type AnyEndpoint = (ctx: never, input: never) => Promise<unknown>;

// unknown: negative cases pass values no schema accepts.
function invoke(
	endpoint: AnyEndpoint,
	input: unknown,
	keys: { main?: string; warmup?: string | null; tenantId?: string } = {},
) {
	return endpoint(
		{
			key: keys.main ?? API_KEY,
			options: {},
			tenantId: keys.tenantId ?? 'tenant-a',
			keys: {
				get_warmup_api_key: jest
					.fn()
					.mockResolvedValue(
						keys.warmup === undefined ? WARMUP_KEY : keys.warmup,
					),
			},
		} as never,
		input as never,
	);
}

let fetchMock: jest.SpyInstance;

// unknown: response bodies are arbitrary JSON.
function respond(body: unknown, status = 200) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

function respondEmpty(status: 200 | 204) {
	fetchMock.mockResolvedValueOnce(new Response(null, { status }));
}

function lastRequest() {
	const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	const parsed = new URL(url);
	return {
		origin: parsed.origin,
		path: parsed.pathname,
		query: Object.fromEntries(parsed.searchParams),
		method: init.method,
		headers: new Headers(init.headers),
		body: init.body,
	};
}

// unknown: a rejection can be any value.
async function caught(promise: Promise<unknown>): Promise<unknown> {
	return promise.catch((error: unknown) => error);
}

beforeEach(() => {
	// Every expected call queues its own answer; anything else fails here
	// instead of reaching ZeroBounce.
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(() =>
			Promise.reject(new Error('unexpected fetch in a unit test')),
		);
	mockLog.mockClear();
});

afterEach(() => {
	fetchMock.mockRestore();
});

describe('inbox test webhook', () => {
	it('reads the URL with the Bearer key', async () => {
		respond({ webhookUrl: '' });
		await expect(invoke(InboxTests.getWebhook, {})).resolves.toEqual({
			webhookUrl: '',
		});
		const req = lastRequest();
		expect(req).toMatchObject({
			method: 'GET',
			origin: 'https://bulkapi.zerobounce.net',
			path: '/api/ipt/webhook',
		});
		expect(req.headers.get('authorization')).toBe(`Bearer ${API_KEY}`);
	});

	it('fails a non-empty answer that is not JSON instead of reporting it saved', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response('{"webhookUrl": "https://exa', {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await expect(
			invoke(InboxTests.setWebhook, { webhookUrl: 'https://example.com/ipt' }),
		).rejects.toThrow(/not valid JSON/);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('fails a whitespace-only answer instead of reporting it saved', async () => {
		fetchMock.mockResolvedValueOnce(new Response('  \n', { status: 200 }));
		await expect(
			invoke(InboxTests.setWebhook, { webhookUrl: 'https://example.com/ipt' }),
		).rejects.toThrow(/not valid JSON/);
	});

	it.each([
		['null', null],
		['a list', []],
		['a refusal', { success: false, message: 'Invalid URL' }],
	])('fails %s instead of reporting the URL saved', async (_, body) => {
		respond(body);
		await expect(
			invoke(InboxTests.setWebhook, { webhookUrl: 'https://example.com/ipt' }),
		).rejects.toThrow(/not confirmed/);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('sets the URL and accepts the undocumented empty 200', async () => {
		respondEmpty(200);
		await expect(
			invoke(InboxTests.setWebhook, { webhookUrl: 'https://example.com/ipt' }),
		).resolves.toEqual({ webhookUrl: 'https://example.com/ipt', saved: true });
		const req = lastRequest();
		expect(req.method).toBe('PUT');
		expect(JSON.parse(req.body as string)).toEqual({
			webhookUrl: 'https://example.com/ipt',
		});
	});
});

describe('S3 and SFTP jobs', () => {
	it('lists S3 files with the key in the query, and wraps a bare list', async () => {
		respond({
			success: true,
			files: [{ Name: 'lists/a.csv', Size: 100, LastModified: 'Mon' }],
		});
		await invoke(RemoteFiles.listS3, { bucket: 'b', search: 'a' });
		expect(lastRequest()).toMatchObject({
			method: 'GET',
			origin: 'https://bulkapi.zerobounce.net',
			path: '/listS3files',
			query: { api_key: API_KEY, bucket: 'b', search: 'a' },
		});

		respond([{ Name: 'lists/b.csv', Size: 5 }]);
		await expect(invoke(RemoteFiles.listS3, {})).resolves.toMatchObject({
			success: true,
			files: [{ Name: 'lists/b.csv' }],
		});
	});

	it('maps the missing-credentials 404', async () => {
		respond(
			{
				success: false,
				message: 'Could not find any AWS credentials for this user',
			},
			404,
		);
		const error = await caught(invoke(RemoteFiles.listS3, {}));
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain('AWS credentials');
		expect((error as ApiError).message).not.toContain(API_KEY);
	});

	it.each([
		['/validateS3file', RemoteFiles.validateS3],
		['/scoreS3file', RemoteFiles.scoreS3],
		['/emailFinderS3file', RemoteFiles.findEmailsS3],
		['/domainSearchS3file', RemoteFiles.searchDomainsS3],
		['/validateSFTPfile', RemoteFiles.validateSftp],
		['/scoreSFTPfile', RemoteFiles.scoreSftp],
		['/emailFinderSFTPfile', RemoteFiles.findEmailsSftp],
		['/domainSearchSFTPfile', RemoteFiles.searchDomainsSftp],
	])(
		'posts a form to %s with remove_duplicates (plural)',
		async (path, endpoint) => {
			respond({
				success: true,
				message: 'The file was successfully processed',
			});
			await invoke(endpoint as AnyEndpoint, {
				file_name: 'lists/a.csv',
				has_header_row: true,
				remove_duplicates: false,
				return_url: 'https://example.com/done',
			});
			const req = lastRequest();
			expect(req).toMatchObject({ method: 'POST', path, query: {} });
			expect(
				Object.fromEntries(new URLSearchParams(req.body as string)),
			).toEqual({
				api_key: API_KEY,
				file_name: 'lists/a.csv',
				has_header_row: 'true',
				remove_duplicates: 'false',
				return_url: 'https://example.com/done',
			});
			// The file name stays out of the log.
			expect(JSON.stringify(mockLog.mock.calls)).not.toContain('lists/a.csv');
		},
	);

	it('refuses a job without return_url before calling', async () => {
		await expect(
			invoke(RemoteFiles.validateS3, {
				file_name: 'a.csv',
				has_header_row: true,
			}),
		).rejects.toThrow(/return_url/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('reads a 200 success:false as a failure', async () => {
		respond({ success: false, message: 'File not found' });
		await expect(
			invoke(RemoteFiles.exportS3, { file_id: 'f1' }),
		).rejects.toThrow(/File not found/);
	});

	it('exports to S3 and SFTP', async () => {
		respond({ success: true, message: 'File f1 was successfully exported' });
		await invoke(RemoteFiles.exportS3, { file_id: 'f1', export_bucket: 'out' });
		expect(
			Object.fromEntries(new URLSearchParams(lastRequest().body as string)),
		).toEqual({ api_key: API_KEY, file_id: 'f1', export_bucket: 'out' });

		respond({ success: true, message: 'File f1 was successfully exported' });
		await invoke(RemoteFiles.exportSftp, { file_id: 'f1', export_path: '/r' });
		expect(lastRequest().path).toBe('/exportSFTPfile');
		expect(
			Object.fromEntries(new URLSearchParams(lastRequest().body as string)),
		).toEqual({ api_key: API_KEY, file_id: 'f1', export_path: '/r' });
	});
});

const ADDR = 'sales@example.com';
const enc = encodeURIComponent(ADDR);

// [endpoint, input, response, method, path, query, body]
const WARMUP_ROUTES: Array<
	[
		string,
		AnyEndpoint,
		Record<string, unknown>,
		unknown,
		string,
		string,
		Record<string, string>,
		unknown,
	]
> = [
	[
		'accounts.list',
		Warmup.listAccounts,
		{},
		{ accounts: [], statistics: {} },
		'GET',
		'/sending-accounts',
		{},
		undefined,
	],
	[
		'accounts.get',
		Warmup.getAccount,
		{ from_address: ADDR },
		{ from_address: ADDR },
		'GET',
		'/sending-account',
		{ from_address: ADDR },
		undefined,
	],
	[
		'accounts.add',
		Warmup.addAccount,
		{
			from_address: ADDR,
			onboarding_model: 'self_managed',
			engagement_rule_id: 1,
		},
		{ from_address: ADDR },
		'POST',
		'/sending-accounts',
		{},
		{
			from_address: ADDR,
			onboarding_model: 'self_managed',
			engagement_rule_id: 1,
		},
	],
	[
		'accounts.update',
		Warmup.updateAccount,
		{
			from_address: ADDR,
			engagement_rule_id: 0,
			status_id: 4,
			auto_enable: false,
		},
		{ status_id: 4 },
		'PUT',
		'/sending-accounts',
		{},
		{
			from_address: ADDR,
			engagement_rule_id: 0,
			status_id: 4,
			auto_enable: false,
		},
	],
	[
		'accounts.listFromAddresses',
		Warmup.listFromAddresses,
		{ search_from: 'example.com', limit: 5 },
		{ count: 1, results: [ADDR] },
		'GET',
		'/from-addresses',
		{ search_from: 'example.com', limit: '5' },
		undefined,
	],
	[
		'accounts.checkDmarc',
		Warmup.checkDmarc,
		{ from_address: ADDR, dkim_selector: 'google' },
		{
			SPF_status: true,
			DKIM_status: false,
			DMARC_status: true,
			dkim_selector: 'google',
		},
		'GET',
		'/check-domain-dmarc',
		{ from_address: ADDR, dkim_selector: 'google' },
		undefined,
	],
	[
		'accounts.testSmtp',
		Warmup.testSmtp,
		{
			from_address: ADDR,
			username: 'u',
			password: 'smtp-secret-pw',
			server: 'smtp.example.com',
			port: 587,
		},
		{ message: 'Test email sent.' },
		'POST',
		'/test-smtp-configuration',
		{},
		{
			from_address: ADDR,
			username: 'u',
			password: 'smtp-secret-pw',
			server: 'smtp.example.com',
			port: 587,
		},
	],
	[
		'engagement.listRules',
		Warmup.listRules,
		{},
		[{ id: 0, name: 'Default' }],
		'GET',
		'/engagement-rules',
		{},
		undefined,
	],
	[
		'engagement.getCustom',
		Warmup.getCustom,
		{ c_from: ADDR },
		{ can_update: true, remaining_seconds: 0 },
		'GET',
		`/custom-engagement/${enc}`,
		{},
		undefined,
	],
	[
		'engagement.createCustom',
		Warmup.createCustom,
		{ c_from: ADDR, reply_pct: 20, important_pct: 20, click_pct: 30 },
		{ can_update: false },
		'POST',
		'/custom-engagement',
		{},
		{ c_from: ADDR, reply_pct: 20, important_pct: 20, click_pct: 30 },
	],
	[
		'engagement.updateCustom',
		Warmup.updateCustom,
		{ c_from: ADDR, reply_pct: 25, important_pct: 20, click_pct: 30 },
		{ can_update: false },
		'PUT',
		'/custom-engagement',
		{},
		{ c_from: ADDR, reply_pct: 25, important_pct: 20, click_pct: 30 },
	],
	[
		'engagement.deleteCustom',
		Warmup.deleteCustom,
		{ c_from: ADDR, engagement_rule_id: 1 },
		{ status: 'ok', deleted: true },
		'DELETE',
		'/custom-engagement',
		{},
		{ c_from: ADDR, engagement_rule_id: 1 },
	],
	[
		'seeds.list',
		Warmup.listSeeds,
		{},
		[{ seed: 'seed-1@example.net', provider: 'gmail' }],
		'GET',
		'/seeds',
		{},
		undefined,
	],
	[
		'stats.progressToday',
		Warmup.progressToday,
		{},
		{ processed_today: 3, max_emails_today: 10 },
		'GET',
		'/progress-today',
		{},
		undefined,
	],
	[
		'stats.sentToday',
		Warmup.sentToday,
		{},
		{ sent_today: 3 },
		'GET',
		'/sent-today',
		{},
		undefined,
	],
	[
		'stats.emailsPerDay',
		Warmup.emailsPerDay,
		{},
		{ remaining_emails: 7, total_emails: 10 },
		'GET',
		'/emails-per-day',
		{},
		undefined,
	],
	[
		'stats.get',
		Warmup.getStats,
		{ from_address: ADDR },
		{ inbox: 9 },
		'GET',
		'/statistics',
		{ from_address: ADDR },
		undefined,
	],
	[
		'stats.perDay',
		Warmup.statsPerDay,
		{ from_address: ADDR, start_date: '2026-11-01', end_date: '2026-11-30' },
		[{ day: '2026-11-01' }],
		'GET',
		'/statistics-per-day',
		{ from_address: ADDR, start_date: '2026-11-01', end_date: '2026-11-30' },
		undefined,
	],
	[
		'stats.detailed',
		Warmup.statsDetailed,
		{ c_from: ADDR },
		{ inbox: 9 },
		'GET',
		'/statistics-detailed',
		{ c_from: ADDR },
		undefined,
	],
	[
		'stats.fromAddress',
		Warmup.fromAddressStats,
		{ from_address: ADDR },
		{ inbox: 9 },
		'GET',
		'/from-address-statistics',
		{ from_address: ADDR },
		undefined,
	],
	[
		'webhooks.listEventTypes',
		WarmupWebhooks.listEventTypes,
		{},
		['seeds.updated', 'webhook.test'],
		'GET',
		'/webhooks/event-types',
		{},
		undefined,
	],
	[
		'webhooks.list',
		WarmupWebhooks.list,
		{},
		[{ id: 'wh_1', status: 'active' }],
		'GET',
		'/webhooks',
		{},
		undefined,
	],
	[
		'webhooks.get',
		WarmupWebhooks.get,
		{ id: 'wh/1' },
		{ id: 'wh/1', status: 'active' },
		'GET',
		'/webhooks/wh%2F1',
		{},
		undefined,
	],
	[
		'webhooks.create',
		WarmupWebhooks.create,
		{
			url: 'https://example.com/h',
			event_types: ['seeds.updated'],
			interval_minutes: 60,
		},
		{ id: 'wh_1', status: 'pending_verification', secret: 'whsec_abc' },
		'POST',
		'/webhooks',
		{},
		{
			url: 'https://example.com/h',
			event_types: ['seeds.updated'],
			interval_minutes: 60,
		},
	],
	[
		'webhooks.update',
		WarmupWebhooks.update,
		{ id: 'wh_1', status: 'paused' },
		{ id: 'wh_1', status: 'paused' },
		'PATCH',
		'/webhooks/wh_1',
		{},
		{ status: 'paused' },
	],
	[
		'webhooks.rotateSecret',
		WarmupWebhooks.rotateSecret,
		{ id: 'wh_1', expire_previous_in_hours: 0 },
		{ secret: 'whsec_new' },
		'POST',
		'/webhooks/wh_1/rotate-secret',
		{},
		{ expire_previous_in_hours: 0 },
	],
	[
		'webhooks.listDeliveries',
		WarmupWebhooks.listDeliveries,
		{ id: 'wh_1' },
		[{ id: 'd1', status: 200 }],
		'GET',
		'/webhooks/wh_1/deliveries',
		{},
		undefined,
	],
];

describe('Warmup API', () => {
	it.each(WARMUP_ROUTES)(
		'%s calls the Warmup host with the Warmup key',
		async (_, endpoint, input, response, method, path, query, body) => {
			respond(response);
			await invoke(endpoint, input);
			const req = lastRequest();
			expect(req.origin).toBe('https://warmup-api.zerobounce.net');
			expect(req.method).toBe(method);
			expect(req.path).toBe(`/api/v1/warmup${path}`);
			expect(req.query).toEqual(query);
			expect(req.headers.get('api-key')).toBe(WARMUP_KEY);
			expect(req.headers.get('authorization')).toBeNull();
			if (body === undefined) expect(req.body ?? undefined).toBeUndefined();
			else expect(JSON.parse(req.body as string)).toEqual(body);
			// Neither the address nor a secret reaches the log.
			const logged = JSON.stringify(mockLog.mock.calls);
			expect(logged).not.toContain('sales@');
			expect(logged).not.toContain('smtp-secret-pw');
			expect(logged).not.toContain('whsec_');
		},
	);

	it.each([
		[
			'accounts.delete',
			Warmup.deleteAccount,
			{ from_address: ADDR },
			'DELETE',
			'/sending-accounts',
			{ from_address: ADDR },
			204,
		],
		[
			'accounts.changeFromAddress',
			Warmup.changeFromAddress,
			{ old_from_address: ADDR, new_from_address: 'hi@example.com' },
			'PUT',
			'/smtp-credentials',
			{},
			200,
		],
		[
			'engagement.setRule',
			Warmup.setRule,
			{ c_from: ADDR, rule_id: 2 },
			'PUT',
			'/engagement-rule',
			{ c_from: ADDR },
			204,
		],
		[
			'webhooks.delete',
			WarmupWebhooks.remove,
			{ id: 'wh_1' },
			'DELETE',
			'/webhooks/wh_1',
			{},
			204,
		],
		[
			'webhooks.endPreviousSecret',
			WarmupWebhooks.endPreviousSecret,
			{ id: 'wh_1' },
			'DELETE',
			'/webhooks/wh_1/previous-secret',
			{},
			204,
		],
	] as const)(
		'%s reads an empty answer as success',
		async (_, endpoint, input, method, path, query, status) => {
			respondEmpty(status);
			await expect(invoke(endpoint as AnyEndpoint, input)).resolves.toEqual({
				success: true,
			});
			expect(lastRequest()).toMatchObject({
				method,
				path: `/api/v1/warmup${path}`,
				query,
			});
		},
	);

	it('sends the engagement rule id in the body and the address in the query', async () => {
		respondEmpty(204);
		await invoke(Warmup.setRule, { c_from: ADDR, rule_id: 2 });
		expect(JSON.parse(lastRequest().body as string)).toEqual({ rule_id: 2 });
	});

	it('wraps the bare seed count', async () => {
		respond(42);
		await expect(invoke(Warmup.countSeeds, {})).resolves.toEqual({ count: 42 });
		expect(lastRequest().path).toBe('/api/v1/warmup/seed-count');
	});

	it('downloads the seed and statistics CSVs as text', async () => {
		fetchMock.mockResolvedValueOnce(
			new Response('seed,provider\nseed-1@example.net,gmail\n', {
				status: 200,
				headers: { 'Content-Type': 'text/csv' },
			}),
		);
		const seeds = (await invoke(Warmup.downloadSeeds, {})) as {
			text?: string;
			filename?: string;
		};
		expect(lastRequest().path).toBe('/api/v1/warmup/seeds/download');
		expect(seeds.filename).toBe('warmup_seeds.csv');
		expect(seeds.text).toContain('seed,provider');

		fetchMock.mockResolvedValueOnce(
			new Response('date,inbox\n2026-11-01,9\n', {
				status: 200,
				headers: { 'Content-Type': 'text/csv' },
			}),
		);
		await invoke(Warmup.downloadStats, { c_from: ADDR });
		expect(lastRequest()).toMatchObject({
			path: '/api/v1/warmup/statistics/download',
			query: { c_from: ADDR },
		});
	});

	it('sends a webhook test and returns the delivery receipt', async () => {
		respond({ event_id: 'evt_9', delivery_id: 'd_9', status: 'pending' });
		await expect(
			invoke(WarmupWebhooks.sendTest, { id: 'wh_1' }),
		).resolves.toEqual({
			event_id: 'evt_9',
			delivery_id: 'd_9',
			status: 'pending',
		});
		expect(lastRequest()).toMatchObject({
			method: 'POST',
			path: '/api/v1/warmup/webhooks/wh_1/test',
		});
	});

	it('fails a rotation whose answer has no new secret, without replaying it', async () => {
		respond({ previous_secret_expires_at: '2026-12-10T00:00:00Z' });
		const error = await caught(
			invoke(WarmupWebhooks.rotateSecret, { id: 'wh_1' }),
		);
		expect((error as Error).message).toMatch(/no new secret/);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('says a rotation may have happened when the answer is empty or cut off', async () => {
		respondEmpty(200);
		await expect(
			invoke(WarmupWebhooks.rotateSecret, { id: 'wh_1' }),
		).rejects.toThrow(/may have been rotated/);
		fetchMock.mockResolvedValueOnce(
			new Response('{"secret": "whsec_', {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await expect(
			invoke(WarmupWebhooks.rotateSecret, { id: 'wh_1' }),
		).rejects.toThrow(/may or may not have been saved/);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('fails a webhook test whose receipt is empty or cut off', async () => {
		respondEmpty(200);
		await expect(
			invoke(WarmupWebhooks.sendTest, { id: 'wh_1' }),
		).rejects.toThrow();
		fetchMock.mockResolvedValueOnce(
			new Response('{"event_id": "evt', {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
		await expect(
			invoke(WarmupWebhooks.sendTest, { id: 'wh_1' }),
		).rejects.toThrow();
	});

	it('takes a numeric webhook id from get or list', async () => {
		respond({ id: 42, status: 'active' });
		await invoke(WarmupWebhooks.get, { id: 42 });
		expect(lastRequest().path).toBe('/api/v1/warmup/webhooks/42');
	});

	it('refuses inputs ZeroBounce documents as errors, before calling', async () => {
		await expect(
			invoke(Warmup.addAccount, {
				from_address: ADDR,
				onboarding_model: 'self_managed',
			}),
		).rejects.toThrow(/engagement_rule_id/);
		await expect(
			invoke(Warmup.createCustom, {
				c_from: ADDR,
				reply_pct: 20,
				important_pct: 5,
				click_pct: 10,
			}),
		).rejects.toThrow(/1\.75/);
		await expect(
			invoke(WarmupWebhooks.create, {
				url: 'https://example.com/h',
				event_types: ['seeds.updated'],
			}),
		).rejects.toThrow(/interval_minutes/);
		expect(fetchMock).not.toHaveBeenCalled();

		// Rule 0 is a real rule, and zb_managed needs none.
		respond({ from_address: ADDR });
		await invoke(Warmup.addAccount, {
			from_address: ADDR,
			onboarding_model: 'self_managed',
			engagement_rule_id: 0,
		});
		respond({ from_address: ADDR });
		await invoke(Warmup.addAccount, {
			from_address: ADDR,
			onboarding_model: 'zb_managed',
		});
	});

	it('keeps the address out of a 404 on a path that carries it', async () => {
		respond({ detail: 'Not Found' }, 404);
		const error = (await caught(
			invoke(Warmup.getCustom, { c_from: ADDR }),
		)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		const shown = JSON.stringify({
			message: error.message,
			url: error.url,
			request: error.request,
			body: error.body,
		});
		expect(shown).not.toMatch(/sales(@|%40)/);
		expect(error.request.url).toContain('/custom-engagement/[address]');
	});

	it('keeps an echoed address out of a 422 message', async () => {
		respond(
			{
				detail: [{ loc: ['query', 'from_address'], msg: `bad value ${ADDR}` }],
			},
			422,
		);
		const error = (await caught(
			invoke(Warmup.getStats, { from_address: ADDR }),
		)) as ApiError;
		expect(error.message).toContain('query.from_address: bad value [address]');
		expect(error.message).not.toContain('sales@');
	});

	it.each([
		['null', null],
		['a list', []],
		['a bare value', 'ok'],
		['a refusal', { success: false, message: `No account ${ADDR}` }],
	])(
		'fails a delete answered with %s instead of reporting success',
		async (_, body) => {
			respond(body);
			const error = (await caught(
				invoke(Warmup.deleteAccount, { from_address: ADDR }),
			)) as Error;
			expect(error.message).toMatch(/not confirmed/);
			expect(error.message).not.toContain('sales@');
		},
	);

	it('keeps the fields of a delete answered with an object', async () => {
		respond({ message: 'Deleted' });
		await expect(
			invoke(Warmup.deleteAccount, { from_address: ADDR }),
		).resolves.toMatchObject({ message: 'Deleted', success: true });
	});

	it('redacts addresses in linear time and leaves other text alone', async () => {
		respond(
			{ detail: [{ loc: ['query', 'x'], msg: `${'!'.repeat(50_000)}@` }] },
			422,
		);
		const started = Date.now();
		await caught(invoke(Warmup.getStats, { from_address: ADDR }));
		expect(Date.now() - started).toBeLessThan(1_000);

		respond(
			{
				detail: [
					{
						loc: ['query', 'x'],
						msg: `<${ADDR}> sales%40example.com @handle user@ "keep this"`,
					},
				],
			},
			422,
		);
		const error = (await caught(
			invoke(Warmup.getStats, { from_address: ADDR }),
		)) as Error;
		expect(error.message).toContain(
			'<[address]> [address] @handle user@ "keep this"',
		);
	});

	it('rotates with an empty body when no expiry is given', async () => {
		respond({ secret: 'whsec_new' });
		await invoke(WarmupWebhooks.rotateSecret, { id: 'wh_1' });
		expect(JSON.parse(lastRequest().body as string)).toEqual({});
	});

	it('keeps the reason of a 422 validation error', async () => {
		respond(
			{ detail: [{ loc: ['body', 'reply_pct'], msg: 'must be at least 5' }] },
			422,
		);
		const error = await caught(
			invoke(Warmup.createCustom, {
				c_from: ADDR,
				reply_pct: 5,
				important_pct: 5,
				click_pct: 0,
			}),
		);
		expect((error as ApiError).message).toContain(
			'reply_pct: must be at least 5',
		);
		expect((error as ApiError).message).not.toContain(WARMUP_KEY);
	});

	it('does not read a Warmup success message as a failure', async () => {
		respond({ message: 'Test email sent.' });
		await expect(
			invoke(Warmup.testSmtp, {
				from_address: ADDR,
				username: 'u',
				password: 'p',
				server: 's.example.com',
				port: 465,
			}),
		).resolves.toEqual({ message: 'Test email sent.' });
	});

	it('refuses input outside the documented ranges before calling', async () => {
		await expect(
			invoke(Warmup.createCustom, {
				c_from: ADDR,
				reply_pct: 50,
				important_pct: 20,
				click_pct: 10,
			}),
		).rejects.toThrow();
		await expect(
			invoke(Warmup.setRule, { c_from: ADDR, rule_id: 7 }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('fails only Warmup calls, with a clear message, when no Warmup key is stored', async () => {
		const error = await caught(invoke(Warmup.listSeeds, {}, { warmup: null }));
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as Error).message).toMatch(/Warmup API key/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('fails main-key calls with a clear message on a Warmup-only account', async () => {
		const error = await caught(invoke(Account.getCredits, {}, { main: '' }));
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as Error).message).toMatch(/ZeroBounce API key/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('uses the warmupKey option for the default tenant only', async () => {
		const endpoint = Warmup.sentToday as AnyEndpoint;
		respond({ sent_today: 1 });
		await endpoint(
			{
				key: API_KEY,
				options: { warmupKey: 'option-warmup' },
				tenantId: 'default',
				keys: { get_warmup_api_key: jest.fn().mockResolvedValue('stored') },
			} as never,
			{} as never,
		);
		expect(lastRequest().headers.get('api-key')).toBe('option-warmup');

		respond({ sent_today: 1 });
		await endpoint(
			{
				key: API_KEY,
				options: { warmupKey: 'option-warmup' },
				tenantId: 'tenant-b',
				keys: { get_warmup_api_key: jest.fn().mockResolvedValue('stored') },
			} as never,
			{} as never,
		);
		expect(lastRequest().headers.get('api-key')).toBe('stored');
	});
});

// ── signed Warmup webhooks ───────────────────────────────────────────────

const SECRET_BYTES = Buffer.from('zerobounce-webhook-test-secret!!');
const SECRET = `whsec_${SECRET_BYTES.toString('base64')}`;
const OTHER = `whsec_${Buffer.from('another-secret-of-32-bytes-long!').toString('base64')}`;

function sign(secret: string, id: string, ts: string, body: string): string {
	const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
	return createHmac('sha256', key)
		.update(`${id}.${ts}.${body}`)
		.digest('base64');
}

const seedsBody = JSON.stringify({
	id: 'evt_1',
	type: 'seeds.updated',
	api_version: '2026-10-21',
	occurred_at: '2026-11-26T07:15:00Z',
	data: {
		new_seeds: [{ seed: 'seed-104@example.net', provider: 'gmail' }],
		replaced_seeds: [{ seed: 'seed-017@example.net', provider: 'gmail' }],
	},
});

function delivery(
	body: string,
	options: {
		secret?: string;
		ts?: number;
		signature?: string;
		ua?: string;
	} = {},
) {
	const ts = String(options.ts ?? Math.floor(Date.now() / 1000));
	const signature =
		options.signature ??
		`v1,${sign(options.secret ?? SECRET, 'msg_1', ts, body)}`;
	return {
		headers: {
			'webhook-id': 'msg_1',
			'webhook-timestamp': ts,
			'webhook-signature': signature,
			'user-agent':
				options.ua ??
				'ZeroBounce-Webhooks/1.0 (+https://www.zerobounce.net/docs/warmup-api/webhooks)',
			'content-type': 'application/json',
		},
		body: JSON.parse(body),
		rawBody: body,
		payload: JSON.parse(body),
	};
}

describe('Warmup webhooks', () => {
	it('matches ZeroBounce deliveries of known events only', () => {
		expect(matchZeroBounceWebhook(delivery(seedsBody))).toBe(true);
		expect(
			matchZeroBounceWebhook(delivery(seedsBody, { ua: 'Svix-Webhooks/1.0' })),
		).toBe(false);
		expect(
			matchZeroBounceWebhook(
				delivery(JSON.stringify({ id: 'evt', type: 'other.event', data: {} })),
			),
		).toBe(false);
		expect(matchZeroBounceWebhook({ headers: {}, body: seedsBody })).toBe(
			false,
		);
	});

	it('verifies a Standard Webhooks signature, including during a rotation', () => {
		expect(verifyZeroBounceSignature(delivery(seedsBody), SECRET)).toBe(true);
		// One timestamp for the header and both signatures; the wrong secret's
		// signature comes first, so a later match must still be found.
		const now = Math.floor(Date.now() / 1000);
		const rotated = delivery(seedsBody, {
			ts: now,
			signature: `v1,${sign(OTHER, 'msg_1', String(now), seedsBody)} v1,${sign(SECRET, 'msg_1', String(now), seedsBody)}`,
		});
		expect(verifyZeroBounceSignature(rotated, SECRET)).toBe(true);
	});

	it('refuses a wrong secret, a changed body, a stale timestamp and another version', () => {
		expect(verifyZeroBounceSignature(delivery(seedsBody), OTHER)).toBe(false);
		const changed = { ...delivery(seedsBody), rawBody: `${seedsBody} ` };
		expect(verifyZeroBounceSignature(changed, SECRET)).toBe(false);
		const stale = delivery(seedsBody, {
			ts: Math.floor(Date.now() / 1000) - 301,
		});
		expect(verifyZeroBounceSignature(stale, SECRET)).toBe(false);
		const now = Math.floor(Date.now() / 1000);
		const v2 = delivery(seedsBody, {
			ts: now,
			signature: `v2,${sign(SECRET, 'msg_1', String(now), seedsBody)}`,
		});
		expect(verifyZeroBounceSignature(v2, SECRET)).toBe(false);
		expect(verifyZeroBounceSignature(delivery(seedsBody), '')).toBe(false);
	});

	it('parses a verified seeds.updated delivery', async () => {
		const result = await zeroBounceWebhooksNested.warmup.seedsUpdated.handler(
			{ key: SECRET } as never,
			delivery(seedsBody) as never,
		);
		expect(result).toMatchObject({
			success: true,
			data: {
				type: 'seeds.updated',
				data: { new_seeds: [{ seed: 'seed-104@example.net' }] },
			},
		});
	});

	it('answers 401 on a bad signature and 400 on a bad payload', async () => {
		const bad = await zeroBounceWebhooksNested.warmup.seedsUpdated.handler(
			{ key: OTHER } as never,
			delivery(seedsBody) as never,
		);
		expect(bad).toMatchObject({ success: false, statusCode: 401 });

		const body = JSON.stringify({ id: 'evt_2', type: 'seeds.updated' });
		const invalid = await zeroBounceWebhooksNested.warmup.seedsUpdated.handler(
			{ key: SECRET } as never,
			delivery(body) as never,
		);
		expect(invalid).toMatchObject({ success: false, statusCode: 400 });
	});

	it('routes webhook.test to its own handler', () => {
		const body = JSON.stringify({
			id: 'evt_3',
			type: 'webhook.test',
			data: { message: 'hi', webhook_id: 'wh_1' },
		});
		expect(zeroBounceWebhooksNested.warmup.test.match(delivery(body))).toBe(
			true,
		);
		expect(
			zeroBounceWebhooksNested.warmup.seedsUpdated.match(delivery(body)),
		).toBe(false);
	});

	it('is wired into the plugin', () => {
		const plugin = zerobounce();
		expect(plugin.pluginWebhookMatcher?.(delivery(seedsBody))).toBe(true);
	});
});
