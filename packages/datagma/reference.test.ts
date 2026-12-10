import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { datagma } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-datagma-key';
const plugin = datagma({ key });
const { api } = createCorsair({ plugins: [plugin] }).datagma;

afterEach(() => jest.restoreAllMocks());

function get(url: string, data: unknown, init?: ResponseInit) {
	return async (input: string | URL | Request, options?: RequestInit) => {
		expect(String(input)).toBe(url);
		expect(options?.method).toBe('GET');
		expect(options?.redirect).toBe('manual');
		expect(new Headers(options?.headers).has('Authorization')).toBe(false);
		return Response.json(data, init);
	};
}

it('uses the apiId query credential and strips it from the credit balance', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://gateway.datagma.net/api/ingress/v1/mine?apiId=mock-datagma-key',
				{ currentCredit: '100', plan: '0', apiId: key },
			),
		);
	await expect(api.credits.get({})).resolves.toEqual({
		currentCredit: '100',
		plan: '0',
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('uses Datagma’s v8 work email lookup with the documented field names', async () => {
	const data = { status: 'VERIFIED', emailDomain: 'algolia.com' };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://gateway.datagma.net/api/ingress/v8/findEmail?apiId=mock-datagma-key&fullName=Emilio+Turco&company=Algolia',
				data,
			),
		);
	await expect(
		api.emails.findWork({ fullName: 'Emilio Turco', company: 'Algolia' }),
	).resolves.toEqual(data);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('sends the phone country code separately from the national number', async () => {
	const data = { name: 'Raphael Azot' };
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://gateway.datagma.net/api/ingress/v1/reverse_phone_lookup?apiId=mock-datagma-key&code=%2B33&number=612345678',
				data,
			),
		);
	await expect(
		api.phones.resolve({ code: '+33', number: '612345678' }),
	).resolves.toEqual(data);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('handles Datagma’s documented permission error and redacts lookup data', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		get(
			'https://gateway.datagma.net/api/ingress/v1/search?apiId=mock-datagma-key&email=person%40example.com&minimumMatch=1',
			{
				code: 7,
				message: `No permission search people who have data: person@example.com (apiId ${key})`,
			},
		),
	);
	const error = await api.phones
		.find({ email: 'person@example.com' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 403,
		url: 'https://gateway.datagma.net/api/ingress/v1/search',
		message:
			'Datagma HTTP 403: No permission search people who have data: [REDACTED] (apiId [REDACTED]) (code 7 PERMISSION_DENIED)',
		body: { code: 7 },
	});
	expect(errorHandlers.PERMISSION_ERROR.match(error as Error)).toBe(true);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('retains the documented permission error body even on HTTP 200', async () => {
	const body = {
		code: 7,
		message: 'No permission search people who have data: ...',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://gateway.datagma.net/api/ingress/v1/search?apiId=mock-datagma-key&email=person%40example.com&minimumMatch=1',
				body,
			),
		);
	const error = await api.phones
		.find({ email: 'person@example.com' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 403,
		body,
		message:
			'Datagma HTTP 403: No permission search people who have data: ... (code 7 PERMISSION_DENIED)',
	});
});

it('keeps form-encoded customer values out of messages while preserving field names', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(
			get(
				'https://gateway.datagma.net/api/ingress/v8/findEmail?apiId=mock-datagma-key&fullName=Jamie+Lee&company=Example',
				{ code: 3, message: 'Bad fullName: Jamie+Lee at Example' },
			),
		);
	await expect(
		api.emails.findWork({ fullName: 'Jamie Lee', company: 'Example' }),
	).rejects.toThrow('Bad fullName: [REDACTED] at [REDACTED]');
});

it('fails locally if the full enrichment data field is missing', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.profiles.enrich({ fullName: 'Raphael Azot' } as Parameters<
			typeof api.profiles.enrich
		>[0]),
	).rejects.toThrow(
		'Invalid Datagma input for profiles.enrich: data: Invalid input: expected string, received undefined',
	);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('resolves a named tenant’s stored API key', async () => {
	const ctx = {
		tenantId: 'sales',
		keys: { get_api_key: async () => 'mock-sales-key' },
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'mock-sales-key',
	);
});

it('preserves the documented gateway authentication error', async () => {
	const body = { code: 16, message: 'apiId is not valid', details: [] };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status: 401 }));
	await expect(api.credits.get({})).rejects.toMatchObject({
		status: 401,
		body: { code: 16, message: 'apiId is not valid' },
		message: 'Datagma HTTP 401: apiId is not valid (code 16 UNAUTHENTICATED)',
	});
});

it('rejects an extra fetch after the queued response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(fetch('https://example.test')).resolves.toHaveProperty(
		'status',
		200,
	);
	await expect(fetch('https://example.test')).rejects.toThrow(
		'Unmocked vendor fetch',
	);
});

it('preserves ordinary words and support addresses in structured Datagma reasons', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 3,
			message:
				'The data field must have a value in this form. Contact support@datagma.com.',
			details: [
				{
					'@type': 'type.googleapis.com/google.rpc.BadRequest',
					fieldViolations: [
						{
							field: 'companyName',
							description: 'The Data Company is incomplete',
						},
					],
				},
			],
		}),
	);
	await expect(
		api.profiles.enrich({
			data: 'example@example.com',
			companyKeyword: 'The Data Company',
			countryCode: 'IN',
		}),
	).rejects.toMatchObject({
		message:
			'Datagma HTTP 400: The data field must have a value in this form. Contact support@datagma.com. (code 3 INVALID_ARGUMENT)',
		body: {
			details: [
				{
					fieldViolations: [
						{ field: 'companyName', description: '[REDACTED] is incomplete' },
					],
				},
			],
		},
	});
});

it('lists the accepted request fields without echoing an unexpected key', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	const input = { data: 'example@example.com', unexpected: 'value' };
	await expect(api.profiles.enrich(input)).rejects.toThrow(
		/this operation takes .*data/,
	);
	expect(fetchMock).not.toHaveBeenCalled();
});

it.each([
	[
		'Data',
		'Data field: the data company is unknown.',
		'[REDACTED] field: the data company is unknown.',
	],
	[
		'AI',
		'AI said the company was unknown.',
		'AI said the company was unknown.',
	],
])(
	'preserves case and short prose in vendor reasons for %s',
	async (company, message, expected) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ code: 3, message }));
		await expect(
			api.emails.findWork({ fullName: 'Jane Doe', company }),
		).rejects.toMatchObject({
			message: 'Datagma HTTP 400: ' + expected + ' (code 3 INVALID_ARGUMENT)',
		});
	},
);

it.each([
	[
		'an identifier',
		() => api.phones.resolve({ number: ' ', code: 'US' } as never),
	],
	[
		'a person name',
		() =>
			api.phones.findByName({
				fullName: ' ',
				companyName: 'Acme',
			} as never),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				code: 3,
				message: 'Invalid value: "" (empty) - add a value, then retry.',
			}),
		);
		await expect(call()).rejects.toMatchObject({
			message:
				'Datagma HTTP 400: Invalid value: "" (empty) - add a value, then retry. (code 3 INVALID_ARGUMENT)',
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it.each([
	[
		'a sent number inside a list',
		() => api.phones.resolve({ number: '5550100', code: 'US' }),
		'Invalid numbers: 5550100,5550101',
		'Datagma HTTP 400: Invalid numbers: [REDACTED],5550101 (code 3 INVALID_ARGUMENT)',
	],
	[
		'a caller subdomain of the vendor domain',
		() =>
			api.emails.findWork({
				fullName: 'Jane Doe',
				company: 'customer.datagma.com',
			}),
		'Unknown company customer.datagma.com; see https://doc.datagma.com/errors',
		'Datagma HTTP 400: Unknown company [REDACTED]; see https://doc.datagma.com/errors (code 3 INVALID_ARGUMENT)',
	],
])('masks %s in a vendor reason', async (_label, call, message, expected) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 3, message }));
	await expect(call()).rejects.toMatchObject({ message: expected });
});
