// Salesloft-specific behavior from the API reference and guides (developers.salesloft.com):
// answers under `data`, credential fields (recording links, audit report links, webhook tokens)
// left out of plain reads and kept on the named link ops (Y44, Y54), the webhook token filled
// from the tenant's secret, and Rails-style filters ("ids[]=1", "updated_at[gt]=...").
import type { ApiError } from 'corsair/http';
import { createSalesloftOperation } from './endpoints';
import type { SalesloftContext } from './index';

const KEY = 'salesloft-test-key-5d81c0';
const WEBHOOK_SECRET = 'whsec-salesloft-test-81f2';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	options: { tenantId?: string; stored?: string | null; option?: string } = {},
): SalesloftContext {
	return {
		key: KEY,
		tenantId: options.tenantId ?? 'default',
		options: options.option ? { webhookSecret: options.option } : {},
		db: {},
		$getAccountId: async () => '',
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_webhook_signature: () =>
				Promise.resolve(
					options.stored === undefined ? WEBHOOK_SECRET : options.stored,
				),
		},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SalesloftContext;
}

// `unknown` because each reply is the JSON Salesloft would send.
function respond(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

// `unknown` because each reply is the JSON Salesloft would send.
type Reply = [status: number, body: unknown, headers?: Record<string, string>];

/** Answers the calls in order with these replies, the last one repeating. */
function respondAll(...replies: Reply[]) {
	let index = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(index++, replies.length - 1)
		] ?? [500, {}];
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

// `unknown` because the sent body is the JSON text the client wrote.
function sentBody(index = 0): unknown {
	return JSON.parse(String(sent[index]?.body));
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

const RECORDING = 'https://recordings.salesloft.com/c/1/audio.mp3?token=abc123';
const call = {
	id: 1,
	to: '7705551234',
	duration: 60,
	disposition: 'Connected',
	recordings: [
		{ url: RECORDING, recording_status: 'completed', status: 'completed' },
	],
};
const callDataRecord = {
	id: 1,
	to: '7705551234',
	status: 'completed',
	recording: {
		url: RECORDING,
		status: 'completed',
		recording_status: 'completed',
	},
};
const auditReport = {
	id: 3,
	name: 'Q3 people audit',
	status: 'completed',
	download_url: 'https://s3.amazonaws.com/sl-audits/3.csv?X-Amz-Signature=f00d',
};
const subscription = {
	id: 1,
	callback_url: 'https://hooks.acme.example/salesloft',
	callback_token: 'token-the-tenant-chose',
	event_type: 'person_created',
	enabled: true,
	user_guid: '9c3c9fbc-4a2c-4b2a-8f1e-1d2f0a7d6f51',
	tenant_id: 12,
};
const paging = {
	paging: {
		per_page: 25,
		current_page: 1,
		next_page: null,
		prev_page: null,
	},
};

describe('answers', () => {
	it('hands back a record under data, as Salesloft sends it', async () => {
		respond(200, { data: { id: 1, first_name: 'Pat', last_name: 'Johnson' } });
		const result = await createSalesloftOperation('people.get')(context(), {
			id: '1',
		});
		expect(result).toEqual({
			data: { id: 1, first_name: 'Pat', last_name: 'Johnson' },
		});
		expect(sent[0]?.url.pathname).toBe('/v2/people/1');
	});

	it('wraps an answer that comes back bare under data', async () => {
		respond(200, { id: 1, first_name: 'Pat' });
		const result = await createSalesloftOperation('people.get')(context(), {
			id: '1',
		});
		expect(result).toEqual({ data: { id: 1, first_name: 'Pat' } });
	});

	it('keeps metadata.paging on a list', async () => {
		respond(200, { data: [{ id: 1, name: 'Acme' }], metadata: paging });
		const result = await createSalesloftOperation('accounts.list')(context(), {
			per_page: 25,
			page: 1,
		});
		expect(result).toEqual({
			data: [{ id: 1, name: 'Acme' }],
			metadata: paging,
		});
		expect(sent[0]?.url.searchParams.get('per_page')).toBe('25');
		expect(sent[0]?.url.searchParams.get('page')).toBe('1');
	});
});

describe('recording and report links (Y44, Y54)', () => {
	it('leaves recording links out of calls.get and calls.list', async () => {
		respond(200, { data: call });
		const one = await createSalesloftOperation('calls.get')(context(), {
			id: '1',
		});
		expect(JSON.stringify(one)).not.toContain(RECORDING);
		expect(one).toEqual({
			data: {
				...call,
				recordings: [{ recording_status: 'completed', status: 'completed' }],
			},
		});
		jest.restoreAllMocks();
		respond(200, { data: [call, { ...call, id: 2 }], metadata: paging });
		const many = await createSalesloftOperation('calls.list')(context(), {});
		expect(JSON.stringify(many)).not.toContain(RECORDING);
	});

	it('keeps them on calls.getRecordingLinks, which reads the same call', async () => {
		respond(200, { data: call });
		const result = await createSalesloftOperation('calls.getRecordingLinks')(
			context(),
			{ id: '1' },
		);
		expect(result).toEqual({ data: call });
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.pathname).toBe('/v2/activities/calls/1');
	});

	it('leaves the recording link out of call data records and keeps it on getRecordingLink', async () => {
		respond(200, { data: [callDataRecord], metadata: paging });
		const list = await createSalesloftOperation('callDataRecords.list')(
			context(),
			{},
		);
		expect(list).toEqual({
			data: [
				{
					...callDataRecord,
					recording: { status: 'completed', recording_status: 'completed' },
				},
			],
			metadata: paging,
		});
		jest.restoreAllMocks();
		respond(200, { data: callDataRecord });
		const one = await createSalesloftOperation(
			'callDataRecords.getRecordingLink',
		)(context(), { id: 1 });
		expect(one).toEqual({ data: callDataRecord });
		expect(sent[1]?.url.pathname).toBe('/v2/call_data_records/1');
	});

	it('leaves the audit report link out of the list and keeps it on auditReports.get', async () => {
		respond(200, { data: [auditReport], metadata: paging });
		const list = await createSalesloftOperation('auditReports.list')(
			context(),
			{},
		);
		expect(JSON.stringify(list)).not.toContain('X-Amz-Signature');
		jest.restoreAllMocks();
		respond(200, { data: auditReport });
		const one = await createSalesloftOperation('auditReports.get')(context(), {
			id: 3,
		});
		expect(one).toEqual({ data: auditReport });
	});

	it("never hands back a webhook subscription's callback token", async () => {
		respond(200, { data: [subscription], metadata: paging });
		const list = await createSalesloftOperation('webhookSubscriptions.list')(
			context(),
			{},
		);
		jest.restoreAllMocks();
		respond(200, { data: subscription });
		const one = await createSalesloftOperation('webhookSubscriptions.get')(
			context(),
			{ id: 1 },
		);
		for (const answer of [list, one]) {
			expect(JSON.stringify(answer)).not.toContain('callback_token');
			expect(JSON.stringify(answer)).not.toContain('token-the-tenant-chose');
		}
	});
});

describe('webhook subscriptions', () => {
	const input = {
		callback_url: 'https://hooks.acme.example/salesloft',
		event_type: 'person_created',
	} as const;

	it("signs with the tenant's stored webhook secret", async () => {
		respond(200, { data: { ...subscription, callback_token: WEBHOOK_SECRET } });
		const result = await createSalesloftOperation(
			'webhookSubscriptions.create',
		)(context(), input);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url.pathname).toBe('/v2/webhook_subscriptions');
		expect(sentBody()).toEqual({ ...input, callback_token: WEBHOOK_SECRET });
		expect(JSON.stringify(result)).not.toContain(WEBHOOK_SECRET);
	});

	it('takes the webhookSecret option for the default tenant only', async () => {
		respond(200, { data: subscription });
		await createSalesloftOperation('webhookSubscriptions.create')(
			context({ stored: null, option: 'whsec-from-options' }),
			input,
		);
		expect(sentBody()).toEqual({
			...input,
			callback_token: 'whsec-from-options',
		});
		await expect(
			createSalesloftOperation('webhookSubscriptions.create')(
				context({
					tenantId: 'acme',
					stored: null,
					option: 'whsec-from-options',
				}),
				input,
			),
		).rejects.toThrow('No Salesloft webhook secret is set');
		expect(sent).toHaveLength(1);
	});

	it('refuses to create one without a secret, before calling Salesloft', async () => {
		respond(200, { data: subscription });
		await expect(
			createSalesloftOperation('webhookSubscriptions.create')(
				context({ stored: null }),
				input,
			),
		).rejects.toThrow('No Salesloft webhook secret is set');
		expect(sent).toHaveLength(0);
	});

	it('does not take a callback_token from the caller', async () => {
		respond(200, { data: subscription });
		await expect(
			createSalesloftOperation('webhookSubscriptions.create')(context(), {
				...input,
				callback_token: 'caller-token',
			} as typeof input),
		).rejects.toThrow();
		expect(sent).toHaveLength(0);
	});
});

describe('filters', () => {
	it('sends list filters the Rails way: name[], map keys and comparison operators', async () => {
		respond(200, { data: [], metadata: paging });
		await createSalesloftOperation('accounts.list')(context(), {
			ids: [1, 2],
			name: { _starts_with: 'Acm' },
			tag_id: { _not_in: [7, 8] },
			custom_fields: { Industry: 'SaaS' },
			updated_at: { gt: '2024-01-01T00:00:00Z' },
		});
		const params = sent[0]?.url.searchParams;
		expect(params?.getAll('ids[]')).toEqual(['1', '2']);
		expect(params?.get('name[_starts_with]')).toBe('Acm');
		expect(params?.getAll('tag_id[_not_in][]')).toEqual(['7', '8']);
		expect(params?.get('custom_fields[Industry]')).toBe('SaaS');
		expect(params?.get('updated_at[gt]')).toBe('2024-01-01T00:00:00Z');
	});

	it('takes the null markers the reference lists ("_is_null")', async () => {
		respond(200, { data: [], metadata: paging });
		await createSalesloftOperation('people.list')(context(), {
			cadence_id: ['_is_null'],
			person_stage_id: [3, '_is_null'],
		});
		const params = sent[0]?.url.searchParams;
		expect(params?.getAll('cadence_id[]')).toEqual(['_is_null']);
		expect(params?.getAll('person_stage_id[]')).toEqual(['3', '_is_null']);
	});

	it('refuses a _starts_with prefix shorter than 3 characters', async () => {
		respond(200, { data: [], metadata: paging });
		await expect(
			createSalesloftOperation('accounts.list')(context(), {
				name: { _starts_with: 'Ac' },
			}),
		).rejects.toThrow();
		expect(sent).toHaveLength(0);
	});
});

describe('answers that are not answers', () => {
	it('refuses a bare JSON null instead of reporting it as a record', async () => {
		respond(200, null);
		await expect(
			createSalesloftOperation('accountStages.get')(context(), { id: '1' }),
		).rejects.toThrow(
			'Salesloft accountStages.get answered without a valid JSON body',
		);
	});
});

// api-basics/rate-limits: every answer carries `x-ratelimit-endpoint-cost` and
// `x-ratelimit-remaining-minute`; the page documents no Retry-After and no reset time.
describe('429s with the headers Salesloft sends (Y72, Y64)', () => {
	const spent = {
		'x-ratelimit-endpoint-cost': '1',
		'x-ratelimit-remaining-minute': '0',
	};
	const page = { data: [], metadata: paging };
	afterEach(() => {
		jest.useRealTimers();
	});

	it('retries after 1 and then 2 seconds, and answers', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:00Z') });
		respondAll([429, {}, spent], [429, {}, spent], [200, page]);
		const pending = createSalesloftOperation('people.list')(context(), {});
		await jest.advanceTimersByTimeAsync(3_000);
		await expect(pending).resolves.toMatchObject({ data: [] });
		expect(sent).toHaveLength(3);
	});

	it('reads an epoch Retry-After as a time, never as a wait of decades', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:00Z') });
		const at = String(Date.parse('2026-12-10T10:00:20Z') / 1000);
		respondAll([429, {}, { ...spent, 'retry-after': at }], [200, page]);
		const pending = createSalesloftOperation('people.list')(context(), {});
		await jest.advanceTimersByTimeAsync(19_000);
		expect(sent).toHaveLength(1);
		await jest.advanceTimersByTimeAsync(1_000);
		await expect(pending).resolves.toMatchObject({ data: [] });
		expect(sent).toHaveLength(2);
	});

	it('hands back the 429 once the waits of one call would pass a minute in all', async () => {
		jest.useFakeTimers({ now: Date.parse('2026-12-10T10:00:00Z') });
		const wait = { ...spent, 'retry-after': '25' };
		respondAll([429, {}, wait], [429, {}, wait], [429, {}, wait], [200, page]);
		const pending = createSalesloftOperation('people.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		await jest.advanceTimersByTimeAsync(60_000);
		const error = (await pending) as ApiError;
		// 25 + 25 seconds waited; a third 25 would make 75.
		expect(sent).toHaveLength(3);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(25_000);
		expect(error.rateLimitRemaining).toBe(0);
	});
});
