import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { enrichlayer } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-enrichlayer-key';
const plugin = enrichlayer({ key });
const { api } = createCorsair({ plugins: [plugin] }).enrichlayer;

afterEach(() => jest.restoreAllMocks());

function get(url: string, data: unknown, init?: ResponseInit) {
	return async (input: string | URL | Request, initRequest?: RequestInit) => {
		expect(String(input)).toBe(url);
		expect(initRequest?.method).toBe('GET');
		expect(new Headers(initRequest?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		expect(initRequest?.redirect).toBe('manual');
		return Response.json(data, init);
	};
}

it('gets remaining credits without putting the key in the URL', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		get('https://enrichlayer.com/api/v2/credit-balance', {
			credit_balance: 100000,
		}),
	);
	await expect(api.credits.get({})).resolves.toEqual({
		credit_balance: 100000,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('takes the cursor from the employee page and sends it with the same company', async () => {
	const company = 'https://www.linkedin.com/company/microsoft';
	const url =
		'https://enrichlayer.com/api/v2/company/employees/?url=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fmicrosoft&page_size=1';
	const next = `${url}&after=cGhJbVQ`;
	const first = {
		employees: [
			{
				profile_url: 'https://www.linkedin.com/in/satyanadella',
				profile: null,
			},
		],
		next_page: next,
	};
	const second = {
		employees: [
			{
				profile_url: 'https://www.linkedin.com/in/williamhgates',
				profile: null,
			},
		],
		next_page: null,
	};
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(get(url, first))
		.mockImplementationOnce(get(next, second));
	const page = await api.employees.list({ url: company, page_size: '1' });
	expect(page).toEqual(first);
	const after = new URL(page.next_page ?? '').searchParams.get('after') ?? '';
	await expect(
		api.employees.list({ url: company, page_size: '1', after }),
	).resolves.toEqual(second);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('uses the v3 host for a company logo name or domain lookup', async () => {
	const result = [
		{
			companyName: 'Microsoft',
			domain: { resolved: 'microsoft.com', original: 'www.microsoft.com' },
		},
	];
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://api.enrichlayer.com/v3/company/logo?q=microsoft.com',
				result,
			),
		);
	await expect(
		api.companies.findLogos({ q: 'microsoft.com' }),
	).resolves.toEqual(result);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('maps a 403 credit error without exposing the request', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://enrichlayer.com/api/v2/credit-balance',
				{ message: 'You have run out of credits' },
				{ status: 403 },
			),
		);
	const error = await api.credits.get({}).catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 403,
		message: expect.stringContaining('You have run out of credits'),
	});
	expect(errorHandlers.CREDIT_ERROR.match(error as Error)).toBe(true);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects a fresh company search page larger than ten', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.companies.search({
			country: 'US',
			page_size: '11',
			use_cache: 'if-recent',
		}),
	).rejects.toThrow('page_size');
	expect(mock).not.toHaveBeenCalled();
});

it('redacts the input email, returned contact details, and API key from an error', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		get(
			'https://api.enrichlayer.com/v3/email/validate?email=satya%40microsoft.com',
			{
				message: `Invalid mailbox satya@microsoft.com. Try support@acme.test. Bearer ${key}`,
			},
			{ status: 400 },
		),
	);
	const error = await api.emails
		.validate({ email: 'satya@microsoft.com' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		message:
			'Enrich Layer HTTP 400: Invalid mailbox [REDACTED]. Try [REDACTED]. Bearer [REDACTED]',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('resolves a named tenant’s own key', async () => {
	const ctx = {
		tenantId: 'sales',
		keys: { get_api_key: async () => 'mock-sales-key' },
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'mock-sales-key',
	);
});
