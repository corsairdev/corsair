import { makeXeroRequest, XERO_CONNECTIONS_URL } from './client';

const originalFetch = global.fetch;
type Call = { url: string; headers: Record<string, string> };
let calls: Call[] = [];

function serve(connections: Array<{ tenantId: string }>) {
	calls = [];
	// unknown: a fetch double that answers only what makeXeroRequest asks.
	global.fetch = (async (input: unknown, init?: RequestInit) => {
		const url = String(input);
		const headers = Object.fromEntries(
			new Headers(
				init?.headers as ConstructorParameters<typeof Headers>[0],
			).entries(),
		);
		calls.push({ url, headers });
		const body = url.endsWith('/connections') ? connections : { Contacts: [] };
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		});
	}) as unknown as typeof fetch;
}

afterEach(() => {
	global.fetch = originalFetch;
});

describe('Xero tenant default', () => {
	it('calls https://api.xero.com/connections, not "/https://…"', async () => {
		serve([{ tenantId: 't-1' }]);
		await makeXeroRequest(XERO_CONNECTIONS_URL, 'token-a', { isRawUrl: true });
		expect(calls[0]?.url).toBe('https://api.xero.com/connections');
		expect(calls[0]?.headers['xero-tenant-id']).toBeUndefined();
	});

	it('sends the first connected organisation when the call names none, looked up once per token', async () => {
		serve([{ tenantId: 'org-1' }, { tenantId: 'org-2' }]);
		await makeXeroRequest('/Contacts', 'token-b');
		await makeXeroRequest('/Contacts', 'token-b');
		const connectionLookups = calls.filter((c) =>
			c.url.endsWith('/connections'),
		);
		const contactCalls = calls.filter((c) => c.url.includes('/Contacts'));
		expect(connectionLookups).toHaveLength(1);
		expect(contactCalls.map((c) => c.headers['xero-tenant-id'])).toEqual([
			'org-1',
			'org-1',
		]);
	});

	it('uses a tenantId the caller passes, without a lookup', async () => {
		serve([{ tenantId: 'org-1' }]);
		await makeXeroRequest('/Contacts', 'token-c', { tenantId: 'org-9' });
		expect(calls).toHaveLength(1);
		expect(calls[0]?.headers['xero-tenant-id']).toBe('org-9');
	});

	it('says so when the token reaches no organisation', async () => {
		serve([]);
		await expect(makeXeroRequest('/Contacts', 'token-d')).rejects.toThrow(
			/No Xero organisation is connected/,
		);
	});
});

function serveWith(
	handler: (url: string) => { status: number; body: unknown },
) {
	calls = [];
	// unknown: a fetch double that answers only what makeXeroRequest asks.
	global.fetch = (async (input: unknown, init?: RequestInit) => {
		const url = String(input);
		const headers = Object.fromEntries(
			new Headers(
				init?.headers as ConstructorParameters<typeof Headers>[0],
			).entries(),
		);
		calls.push({ url, headers });
		const { status, body } = handler(url);
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		});
	}) as unknown as typeof fetch;
}

describe('Xero tenant default, review cases', () => {
	it('makes one lookup for concurrent first calls on the same token', async () => {
		serve([{ tenantId: 'org-1' }]);
		await Promise.all([
			makeXeroRequest('/Contacts', 'token-e'),
			makeXeroRequest('/Invoices', 'token-e'),
		]);
		expect(calls.filter((c) => c.url.endsWith('/connections'))).toHaveLength(1);
	});

	it('prefers an ORGANISATION over a Practice Manager connection', async () => {
		serveWith((url) =>
			url.endsWith('/connections')
				? {
						status: 200,
						body: [
							{ tenantId: 'pm-1', tenantType: 'PRACTICEMANAGER' },
							{ tenantId: 'org-7', tenantType: 'ORGANISATION' },
						],
					}
				: { status: 200, body: {} },
		);
		await makeXeroRequest('/Contacts', 'token-f');
		expect(calls.at(-1)?.headers['xero-tenant-id']).toBe('org-7');
	});

	it('sends no tenant header when /connections refuses the token (client credentials)', async () => {
		serveWith((url) =>
			url.endsWith('/connections')
				? { status: 400, body: { Title: 'Bad Request' } }
				: { status: 200, body: { Contacts: [] } },
		);
		await makeXeroRequest('/Contacts', 'token-g');
		const contacts = calls.find((c) => c.url.includes('/Contacts'));
		expect(contacts?.headers['xero-tenant-id']).toBeUndefined();
	});

	it('forgets a defaulted organisation that Xero refuses, so the next call looks again', async () => {
		let refuse = true;
		serveWith((url) => {
			if (url.endsWith('/connections'))
				return { status: 200, body: [{ tenantId: 'org-gone' }] };
			if (refuse) {
				refuse = false;
				return { status: 403, body: { Title: 'Forbidden' } };
			}
			return { status: 200, body: { Contacts: [] } };
		});
		await expect(makeXeroRequest('/Contacts', 'token-h')).rejects.toBeDefined();
		await makeXeroRequest('/Contacts', 'token-h');
		expect(calls.filter((c) => c.url.endsWith('/connections'))).toHaveLength(2);
	});
});

describe('Xero tenant lookup failures', () => {
	it('surfaces a 5xx from /connections and retries the lookup on the next call', async () => {
		let failLookup = true;
		serveWith((url) => {
			if (url.endsWith('/connections')) {
				if (failLookup) {
					failLookup = false;
					return { status: 503, body: { Title: 'Service Unavailable' } };
				}
				return { status: 200, body: [{ tenantId: 'org-1' }] };
			}
			return { status: 200, body: { Contacts: [] } };
		});
		await expect(makeXeroRequest('/Contacts', 'token-i')).rejects.toBeDefined();
		await makeXeroRequest('/Contacts', 'token-i');
		expect(calls.at(-1)?.headers['xero-tenant-id']).toBe('org-1');
	});
});
