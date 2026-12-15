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
