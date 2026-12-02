import { createCorsair } from 'corsair';
import { lookupTcp } from './endpoints/operations';
import { mxtoolbox, mxtoolboxEndpointSchemas } from './index';

const KEY = '00000000-1111-2222-3333-444444444444';

function client() {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [mxtoolbox({ key: KEY, permissions: { mode: 'open' } })],
	}).mxtoolbox.api;
}

// Trimmed from a live mx:example.com lookup (12-02).
const MX_RESULT = {
	UID: null,
	ArgumentType: 'domain',
	Command: 'mx',
	IsTransitioned: false,
	CommandArgument: 'example.com',
	TimeRecorded: '2026-12-01T18:55:27.7882525-06:00',
	ReportingNameServer: 'hera.ns.cloudflare.com',
	TimeToComplete: '35',
	RelatedIP: null,
	ResourceRecordType: 15,
	Failed: [],
	Warnings: [],
	Passed: [
		{
			ID: 506,
			Name: 'DNS Record Published',
			Info: 'DNS Record found',
			Url: 'https://mxtoolbox.com/Problem/mx/DNS-Record-Published',
			PublicDescription: null,
			IsExcludedByUser: false,
		},
	],
	Timeouts: [],
	Errors: [],
	IsError: false,
	Information: [
		{ Pref: '0', Hostname: '.', 'IP Address': '{No A Record}', TTL: '5 min' },
	],
	MultiInformation: [],
	Transcript: [{ Transcript: '- - - mx:example.com' }],
	MxRep: 0,
	RelatedLookups: [
		{
			Name: 'dns lookup',
			URL: 'https://mxtoolbox.com/api/v1/lookup/a/example.com',
			Command: 'a',
			CommandArgument: 'example.com',
		},
	],
	SomeNewField: 'kept',
};

const MONITOR = {
	MonitorUID: 'm-1',
	ActionString: 'mx:example.com',
	LastTransition: '2026-11-30T10:00:00',
	MxRep: '100',
	HistoryUrl: 'https://mxtoolbox.com/history',
	Name: 'example.com',
	TimeElapsed: '1h',
	RecordCount: '2',
	LarUID: 'l-1',
	Tags: [
		{
			Name: 'production',
			UID: 't-1',
			IsHidden: false,
			IsNegative: false,
			MonitorCount: 3,
		},
	],
	Failing: [],
	Warnings: [],
};

afterEach(() => jest.restoreAllMocks());

function mockFetch(body: unknown, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body, { status }));
}

function lastCall(fetchMock: jest.SpyInstance) {
	const [url, init] = fetchMock.mock.calls.at(-1) ?? [];
	return { url: new URL(String(url)), headers: new Headers(init?.headers) };
}

// Every per-command operation and the URL command it calls.
const COMMANDS: Array<[keyof ReturnType<typeof client>['lookup'], string]> = [
	['a', 'a'],
	['aaaa', 'aaaa'],
	['arin', 'arin'],
	['asn', 'asn'],
	['bimi', 'bimi'],
	['blacklist', 'blacklist'],
	['dmarc', 'dmarc'],
	['dns', 'dns'],
	['http', 'http'],
	['https', 'https'],
	['mtaSts', 'mta-sts'],
	['mx', 'mx'],
	['ping', 'ping'],
	['ptr', 'ptr'],
	['smtp', 'smtp'],
	['soa', 'soa'],
	['spf', 'spf'],
	['tlsrpt', 'tlsrpt'],
	['trace', 'trace'],
	['txt', 'txt'],
];

describe('mxtoolbox lookups', () => {
	it('registers 27 operations', () => {
		expect(Object.keys(mxtoolboxEndpointSchemas)).toHaveLength(27);
	});

	it.each(COMMANDS)(
		'lookup.%s calls /api/v1/Lookup/%s/ with the key header',
		async (op, command) => {
			const fetchMock = mockFetch(MX_RESULT);
			const run = client().lookup[op] as (input: {
				argument: string;
			}) => Promise<unknown>;
			const result = await run({ argument: 'example.com' });
			expect(result).toEqual(MX_RESULT);
			const { url, headers } = lastCall(fetchMock);
			expect(url.origin + url.pathname).toBe(
				`https://api.mxtoolbox.com/api/v1/Lookup/${command}/`,
			);
			expect(url.searchParams.get('argument')).toBe('example.com');
			expect(url.searchParams.has('port')).toBe(false);
			expect(headers.get('authorization')).toBe(KEY);
		},
	);

	it('returns the full lookup result, unknown fields included', async () => {
		mockFetch(MX_RESULT);
		const result = await client().lookup.mx({ argument: 'example.com' });
		expect(result.Information?.[0]?.Hostname).toBe('.');
		expect(result.Passed?.[0]?.Name).toBe('DNS Record Published');
		expect((result as Record<string, unknown>).SomeNewField).toBe('kept');
	});

	it('builds the dkim argument from domain and selector', async () => {
		const fetchMock = mockFetch(MX_RESULT);
		await client().lookup.dkim({ domain: 'example.com', selector: 'google' });
		const { url } = lastCall(fetchMock);
		expect(url.pathname).toBe('/api/v1/Lookup/dkim/');
		expect(url.searchParams.get('argument')).toBe('example.com:google');
	});

	it('rejects a dkim selector with a colon before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().lookup.dkim({ domain: 'example.com', selector: 'a:b' }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends the port for tcp and requires it', async () => {
		const fetchMock = mockFetch(MX_RESULT);
		await client().lookup.tcp({ argument: 'example.com', port: '443' });
		const { url } = lastCall(fetchMock);
		expect(url.pathname).toBe('/api/v1/Lookup/tcp/');
		expect(url.searchParams.get('port')).toBe('443');
		await expect(
			client().lookup.tcp({ argument: 'example.com' } as never),
		).rejects.toThrow();
	});

	it('runs any command through lookup.run', async () => {
		const fetchMock = mockFetch(MX_RESULT);
		await client().lookup.run({
			command: 'mta-sts',
			argument: 'example.com',
			port: '25',
		});
		const { url } = lastCall(fetchMock);
		expect(url.pathname).toBe('/api/v1/Lookup/mta-sts/');
		expect(url.searchParams.get('port')).toBe('25');
		await expect(
			client().lookup.run({ command: 'nope', argument: 'x' } as never),
		).rejects.toThrow();
	});
});

describe('mxtoolbox lookup.run checks command-specific values', () => {
	it('refuses tcp without a port and dkim without a selector, before any call', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().lookup.run({ command: 'tcp', argument: 'mail.example.com' }),
		).rejects.toThrow(/port/);
		await expect(
			client().lookup.run({ command: 'dkim', argument: 'example.com' }),
		).rejects.toThrow(/domain:selector/);
		expect(fetchMock).not.toHaveBeenCalled();
		fetchMock.mockRestore();
	});

	it('sends tcp with a port and dkim as domain:selector', async () => {
		const fetchMock = mockFetch(MX_RESULT);
		await client().lookup.run({
			command: 'tcp',
			argument: 'mail.example.com',
			port: '587',
		});
		expect(lastCall(fetchMock).url.searchParams.get('port')).toBe('587');
		await client().lookup.run({
			command: 'dkim',
			argument: 'example.com:google',
		});
		expect(lastCall(fetchMock).url.searchParams.get('argument')).toBe(
			'example.com:google',
		);
	});
});

describe('mxtoolbox lookup rows', () => {
	it('keeps one row per host and port for tcp', async () => {
		jest.spyOn(console, 'warn').mockImplementation(() => undefined);
		const upsertByEntityId = jest.fn(
			async (_id: string, _row: Record<string, unknown>) => undefined,
		);
		const ctx = {
			key: KEY,
			database: {},
			db: { lookups: { upsertByEntityId } },
			$getAccountId: async () => {
				throw new Error('no account in this test');
			},
		} as unknown as Parameters<typeof lookupTcp>[0];
		mockFetch(MX_RESULT);
		await lookupTcp(ctx, { argument: 'mail.example.com', port: '25' });
		await lookupTcp(ctx, { argument: 'mail.example.com', port: '587' });
		await lookupTcp(ctx, { argument: 'mail.example.com', port: '25' });
		const ids = upsertByEntityId.mock.calls.map((call) => call[0]);
		expect(ids).toEqual([
			'tcp:mail.example.com#25',
			'tcp:mail.example.com#587',
			'tcp:mail.example.com#25',
		]);
		expect(upsertByEntityId).toHaveBeenLastCalledWith(
			'tcp:mail.example.com#25',
			expect.objectContaining({ argument: 'mail.example.com', port: '25' }),
		);
		jest.restoreAllMocks();
	});
});

describe('mxtoolbox monitors and usage', () => {
	it('lists monitors with filters', async () => {
		const fetchMock = mockFetch([MONITOR]);
		const result = await client().monitors.list({
			command: 'mx',
			name: 'example.com',
			tag: 'production',
		});
		expect(result).toEqual([MONITOR]);
		const { url } = lastCall(fetchMock);
		expect(url.pathname).toBe('/api/v1/Monitor');
		expect(Object.fromEntries(url.searchParams)).toEqual({
			command: 'mx',
			name: 'example.com',
			tag: 'production',
		});
	});

	it('lists every monitor without filters (Free returns [])', async () => {
		const fetchMock = mockFetch([]);
		await expect(client().monitors.list({})).resolves.toEqual([]);
		expect(lastCall(fetchMock).url.search).toBe('');
	});

	it('gets one monitor and its tags', async () => {
		const fetchMock = mockFetch([MONITOR]);
		await expect(client().monitors.get({ monitorUid: 'm-1' })).resolves.toEqual(
			[MONITOR],
		);
		expect(lastCall(fetchMock).url.pathname).toBe('/api/v1/Monitor/m-1');
		fetchMock.mockResolvedValue(Response.json(MONITOR.Tags));
		await expect(
			client().monitors.listTags({ monitorUid: 'm-1' }),
		).resolves.toEqual(MONITOR.Tags);
		expect(lastCall(fetchMock).url.pathname).toBe('/api/v1/Monitor/m-1/Tag');
	});

	it('refuses a monitor id with a slash', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			client().monitors.get({ monitorUid: '../Usage' }),
		).rejects.toThrow('Invalid path segment');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('reads usage', async () => {
		const usage = {
			DnsRequests: 3,
			DnsMax: 64,
			DnsOverageErrors: 0,
			NetworkRequests: 0,
			NetworkMax: 0,
			NetworkOverageErrors: 0,
		};
		const fetchMock = mockFetch(usage);
		await expect(client().usage.get({})).resolves.toEqual(usage);
		expect(lastCall(fetchMock).url.pathname).toBe('/api/v1/Usage');
	});
});

describe('mxtoolbox errors', () => {
	it('removes the API key from the error text', async () => {
		mockFetch(`The AlertGroup for ApiKey ${KEY} could not be loaded.`, 400);
		const error = await client()
			.usage.get({})
			.then(
				() => undefined,
				(e: unknown) => e as Error & { status?: number; body?: unknown },
			);
		expect(error?.status).toBe(400);
		expect(error?.message).toBe(
			'MXToolbox request failed (HTTP 400): The AlertGroup for ApiKey [api key] could not be loaded.',
		);
		expect(error?.body).toBe(
			'The AlertGroup for ApiKey [api key] could not be loaded.',
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('keeps the reason a command was refused', async () => {
		mockFetch('Command is not allowed - arin. Documentation available', 400);
		await expect(client().lookup.arin({ argument: '8.8.8.8' })).rejects.toThrow(
			'Command is not allowed - arin',
		);
	});

	it('drops an HTML error page', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('<!DOCTYPE html><html></html>', {
				status: 404,
				headers: { 'content-type': 'text/html' },
			}),
		);
		const error = await client()
			.monitors.get({ monitorUid: '1' })
			.then(
				() => undefined,
				(e: unknown) => e as Error & { status?: number; body?: unknown },
			);
		expect(error?.status).toBe(404);
		expect(error?.message).toBe('MXToolbox request failed (HTTP 404)');
		expect(error?.body).toBeUndefined();
	});

	it('does not retry a 429 (the daily quota) and keeps its status', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('"This request is not authorized. API limit exceeded."', {
				status: 429,
				headers: { 'content-type': 'application/json' },
			}),
		);
		await expect(
			client().lookup.http({ argument: 'example.com' }),
		).rejects.toMatchObject({ status: 429 });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('refuses a response that is not a lookup result', async () => {
		mockFetch('not json object');
		await expect(
			client().lookup.mx({ argument: 'example.com' }),
		).rejects.toThrow('unexpected response');
	});
});
