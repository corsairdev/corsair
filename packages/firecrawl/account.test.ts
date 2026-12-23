import { firecrawl } from './index';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
	AuthMissingError: class AuthMissingError extends Error {},
}));
jest.mock('corsair/hub', () => ({
	createManagedPricingCredentialCache: jest.fn(),
	resolveManagedPricingApiKey: jest.fn(),
}));

const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
const originalFetch = global.fetch;

beforeEach(() => {
	global.fetch = fetchMock;
});

afterEach(() => {
	global.fetch = originalFetch;
	fetchMock.mockReset();
});

const creditUsage = (options: Parameters<typeof firecrawl>[0]) => {
	const plugin = firecrawl(options);
	const run = plugin.endpoints?.account.creditUsage as (
		// unknown: a stub context, not the full plugin context.
		ctx: unknown,
		input: object,
	) => Promise<unknown>;
	return {
		schemas: plugin.endpointSchemas?.['account.creditUsage'],
		result: run({ key: 'test-key', db: {}, options: plugin.options }, {}),
	};
};

it("account.creditUsage reads the team's balance", async () => {
	const answer = {
		success: true,
		data: {
			remainingCredits: 0,
			planCredits: 1000,
			billingPeriodStart: null,
			billingPeriodEnd: '2026-12-31T23:59:59Z',
		},
	};
	fetchMock.mockImplementation(
		async () =>
			new Response(JSON.stringify(answer), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}),
	);
	const { schemas, result } = creditUsage({});

	expect(await result).toEqual(answer);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.firecrawl.dev/v2/team/credit-usage');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer test-key',
	);
	expect(schemas?.input?.parse({})).toEqual({});
	expect(schemas?.output?.parse(answer)).toEqual(answer);
});

it("account.creditUsage never reads the shared account's balance", async () => {
	const { result } = creditUsage({ authType: 'managed_pricing' });

	await expect(result).rejects.toThrow(/isn't available with authType/);
	expect(fetchMock).not.toHaveBeenCalled();
});
