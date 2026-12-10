import { blitzapiEndpointsNested } from './endpoints/catalog';
import { createBlitzApiOperation } from './endpoints/operations';
import type { BlitzApiContext } from './index';
import { blitzapi } from './index';
import API_FIXTURES from './wire-fixtures.json';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, never> }>;
};
const key = 'mock-blitz-api-key';
const context = { key, options: {} } as BlitzApiContext;
const fetchMock = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();

function json(body: unknown, status = 200, headers?: Record<string, string>) {
	return new Response(JSON.stringify(body), { status, headers });
}

beforeEach(() => {
	fetchMock.mockReset();
	fetchMock.mockRejectedValue(new Error('Unexpected vendor request'));
	jest.spyOn(globalThis, 'fetch').mockImplementation(fetchMock);
});

afterEach(() => jest.restoreAllMocks());

it.each(Object.entries(API_FIXTURES))(
	'parses the documented %s response',
	async (id, body) => {
		fetchMock.mockResolvedValueOnce(json(body));
		const run = createBlitzApiOperation(id as keyof typeof API_FIXTURES);
		expect(await run(context, docs.apiExamples[id]?.args ?? {})).toEqual(body);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it('uses x-api-key and passes the search cursor and nested filters through', async () => {
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['search.findCompanies']));
	const args = {
		...docs.apiExamples['search.findCompanies']?.args,
		max_results: 7,
		cursor: 'next-page',
	};
	const result = await blitzapiEndpointsNested.search.findCompanies(
		context,
		args,
	);
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.blitz-api.ai/v2/search/companies');
	expect(request?.headers).toMatchObject({ 'x-api-key': key });
	expect(JSON.parse(String(request?.body))).toEqual(args);
	expect(result).toHaveProperty('fair_usage');
});

it('omits the key from the public changelog request', async () => {
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['account.listChangelog']));
	await blitzapiEndpointsNested.account.listChangelog(context, {});
	expect(fetchMock.mock.calls[0]?.[1]?.headers).not.toHaveProperty('x-api-key');
});

it('keeps quota totals and redacts echoed request values without retrying a 402', async () => {
	const email = 'jane@example.test';
	fetchMock.mockResolvedValueOnce(
		json(
			{
				message: `Quota exhausted for ${email} using ${key}`,
				fair_usage: { records_remaining: 0 },
			},
			402,
		),
	);
	await expect(
		blitzapiEndpointsNested.people.resolveEmail(context, { email }),
	).rejects.toMatchObject({
		status: 402,
		message:
			'BlitzAPI HTTP 402: Quota exhausted for [REDACTED] using [REDACTED]',
		body: { fair_usage: { records_remaining: 0 } },
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('retries an explicit 429 rejection', async () => {
	fetchMock.mockResolvedValueOnce(
		json({ message: 'Rate limited' }, 429, { 'Retry-After': '0' }),
	);
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['account.getKeyInfo']));
	await blitzapiEndpointsNested.account.getKeyInfo(context, {});
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('does not repeat a metered POST after an ambiguous server failure', async () => {
	fetchMock.mockResolvedValueOnce(json({ message: 'Server error' }, 503));
	await expect(
		blitzapiEndpointsNested.people.findWorkEmail(context, {
			person_linkedin_url: 'https://www.linkedin.com/in/jane-doe',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('never falls back to the default account key for another tenant', async () => {
	const plugin = blitzapi({ key });
	const buildKey = plugin.keyBuilder;
	const tenant = {
		authType: 'api_key' as const,
		options: {},
		tenantId: 'another-tenant',
		keys: { get_api_key: async () => null },
	};
	await expect(
		buildKey?.(
			tenant as Parameters<NonNullable<typeof buildKey>>[0],
			'endpoint',
		),
	).rejects.toThrow();
});

it('sends a plain geographic filter list to the documented search route', async () => {
	const args = {
		company: {
			hq: {
				country_code: ['GB'],
				continent: ['Europe' as const],
				sales_region: ['EMEA' as const],
			},
		},
		max_results: 5,
	};
	fetchMock.mockResolvedValueOnce(json(API_FIXTURES['search.findCompanies']));
	await blitzapiEndpointsNested.search.findCompanies(context, args);
	const [url, request] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://api.blitz-api.ai/v2/search/companies');
	expect(JSON.parse(String(request?.body))).toEqual(args);
});

it.each([
	[{ success: false, message: 'Not recorded' }, 'declined the feedback'],
	[{ message: 'Missing success flag' }, 'invalid feedback acknowledgement'],
])(
	'rejects unexpected feedback acknowledgements without retry (%j)',
	async (body, reason) => {
		fetchMock.mockResolvedValueOnce(json(body));
		await expect(
			blitzapiEndpointsNested.feedback.send(context, {
				subject: 'Incorrect company name',
				message: 'Please check the displayed name.',
				contact: 'support@example.com',
			}),
		).rejects.toThrow(reason);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);
