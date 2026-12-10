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
				{ headers: { 'X-EnrichLayer-Credit-Cost': '1' } },
			),
		);
	await expect(
		api.companies.findLogos({ q: 'microsoft.com' }),
	).resolves.toEqual({ data: result, creditCost: 1 });
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	[
		'Insufficient credits. You need 1 credits for this request. Please top-up your credits or modify your request.',
		true,
	],
	[
		'Account has been suspended. Please email support@enrichlayer.com for more information.',
		false,
	],
	[
		'This account has been deleted. For further assistance, please contact support@enrichlayer.com',
		false,
	],
	[
		'1000 of the 1000 auto top up limit has been made in the current period. Subsequent auto top ups would exceed the limit.',
		true,
	],
])('retains the vendor 403 reason: %s', async (description, isCreditError) => {
	const body = { code: 403, name: 'Forbidden', description };
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		get('https://api.enrichlayer.com/v3/company/search?q=Microsoft', body, {
			status: 403,
		}),
	);
	const error = await api.companies
		.findByName({ q: 'Microsoft' })
		.catch((failure: unknown) => failure);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 403,
		message: `Enrich Layer HTTP 403: Forbidden: ${description}`,
	});
	expect(errorHandlers.CREDIT_ERROR.match(error as Error)).toBe(isCreditError);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('retains the documented unauthorized response', async () => {
	const body = {
		code: 401,
		name: 'Unauthorized',
		description: 'Invalid API key',
	};
	jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		get('https://api.enrichlayer.com/v3/company/search?q=Microsoft', body, {
			status: 401,
		}),
	);
	const error = await api.companies
		.findByName({ q: 'Microsoft' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 401,
		message: 'Enrich Layer HTTP 401: Unauthorized: Invalid API key',
		body,
	});
});

it.each([
	{
		code: 429,
		name: 'Too Many Requests',
		description:
			'Rate limit exceeded. See https://enrichlayer.com/docs/guides/rate-limits',
	},
	{
		code: 503,
		name: 'Service Unavailable',
		description: 'Billing service unavailable',
	},
])(
	'backs off and retries the documented $code error',
	async (body) => {
		const url = 'https://api.enrichlayer.com/v3/company/search?q=Microsoft';
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(
				get(url, body, { status: body.code, headers: { 'Retry-After': '1' } }),
			)
			.mockImplementationOnce(
				get(url, [], { headers: { 'X-EnrichLayer-Credit-Cost': '0' } }),
			);
		await expect(api.companies.findByName({ q: 'Microsoft' })).resolves.toEqual(
			{ data: [], creditCost: 0 },
		);
		expect(mock).toHaveBeenCalledTimes(2);
	},
	process.env.CI ? 10_000 : 5_000,
);

it(
	'returns a rate limit error when Retry-After exceeds a minute',
	async () => {
		const body = {
			code: 429,
			name: 'Too Many Requests',
			description:
				'Rate limit exceeded. See https://enrichlayer.com/docs/guides/rate-limits',
		};
		const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
			get('https://api.enrichlayer.com/v3/company/search?q=Microsoft', body, {
				status: 429,
				headers: { 'Retry-After': '61' },
			}),
		);
		const error = await api.companies
			.findByName({ q: 'Microsoft' })
			.catch((failure: unknown) => failure);
		expect(error).toMatchObject({
			status: 429,
			body,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	},
	process.env.CI ? 10_000 : 5_000,
);

it('requests a synchronous work email from the v3 person endpoint', async () => {
	const data = {
		slug: {
			linkedin: 'williamhgates',
			github: null,
			facebook: null,
			twitter: null,
		},
		contactInformation: {
			emails: [{ type: 'work', email: 'person@example.com' }],
		},
	};
	const mock = jest.spyOn(globalThis, 'fetch').mockImplementationOnce(
		get(
			'https://api.enrichlayer.com/v3/person?profile=https%3A%2F%2Flinkedin.com%2Fin%2Fwilliamhgates%2F&socialLink=exclude&phoneNumber=exclude&personalEmail=exclude&workEmail=include&careerInsight=exclude&developerProfile=exclude&activities=exclude&maxAgeSeconds=2592000',
			data,
			{
				headers: { 'X-EnrichLayer-Credit-Cost': '2' },
			},
		),
	);
	await expect(
		api.people.identify({
			profile: 'https://linkedin.com/in/williamhgates/',
			workEmail: 'include',
		}),
	).resolves.toMatchObject({
		data: { slug: { linkedin: 'williamhgates' } },
		creditCost: 2,
	});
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
			'https://api.enrichlayer.com/v3/email/validate?email=person%40example.com',
			{
				code: 400,
				name: 'Bad Request',
				description: `Invalid mailbox person@example.com. Try support@acme.test. Bearer ${key}`,
			},
			{ status: 400 },
		),
	);
	const error = await api.emails
		.validate({ email: 'person@example.com' })
		.catch((failure: unknown) => failure);
	expect(error).toMatchObject({
		status: 400,
		message:
			'Enrich Layer HTTP 400: Bad Request: Invalid mailbox [REDACTED]. Try [REDACTED]. Bearer [REDACTED]',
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

it('prefers an account key when the default tenant selects a stored account', async () => {
	const ctx = {
		tenantId: 'default',
		keys: { get_api_key: async () => 'mock-account-key' },
	} as Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
	await expect(plugin.keyBuilder?.(ctx, 'endpoint')).resolves.toBe(
		'mock-account-key',
	);
});

it('rejects a malformed authorization value before fetch', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const invalid = createCorsair({
		plugins: [enrichlayer({ key: 'fake\ncredential' })],
	}).enrichlayer;
	await expect(invalid.api.credits.get({})).rejects.toThrow(
		'Enrich Layer API key contains invalid characters',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('retains the age on a documented v3 freshness conflict', async () => {
	const data = {
		code: 409,
		name: 'Conflict',
		description:
			'A fresh profile could not be fetched; a cached profile exists but is older than the requested maxAgeSeconds. Retry the request, or raise maxAgeSeconds to accept the cached profile.',
		cachedProfileAgeSeconds: 5184000,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected vendor request'))
		.mockResolvedValueOnce(Response.json(data, { status: 409 }));
	await expect(
		api.people.identify({
			profile: 'https://linkedin.com/in/williamhgates/',
			maxAgeSeconds: 3600,
		}),
	).rejects.toMatchObject({
		status: 409,
		message: expect.stringContaining('cached profile age 5184000 s'),
		body: data,
	});
});

it('reports a body-less v2 credit exhaustion response as a credit error', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected vendor request'))
		.mockResolvedValueOnce(new Response(null, { status: 403 }));
	const err = await api.employees
		.list({
			url: 'https://www.linkedin.com/company/enrich-layer',
			page_size: '1',
		})
		.catch((failure: unknown) => failure);
	expect(err).toBeInstanceOf(ApiError);
	expect(errorHandlers.CREDIT_ERROR.match(err as Error)).toBe(true);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('keeps status and retry metadata when provider reason text is oversized', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected vendor request'))
		.mockResolvedValueOnce(
			Response.json(
				{ code: 400, name: 'Bad Request', description: 'a'.repeat(32768) },
				{
					status: 400,
					headers: { 'Retry-After': '91' },
				},
			),
		);
	await expect(api.credits.get({})).rejects.toMatchObject({
		status: 400,
		retryAfter: 91000,
		body: { description: '[Provider error text exceeded 4096 characters]' },
	});
});

it('preserves a v2 OAuth-style error and nested reasons', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'invalid_request',
				error_description: 'The search filters are not compatible',
				errors: [
					{ loc: ['query', 'country'], msg: 'Check the country filter' },
				],
			},
			{ status: 400 },
		),
	);
	await expect(
		api.companies.search({ country: 'US', page_size: '1' }),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Enrich Layer HTTP 400: invalid_request: The search filters are not compatible: query.country: Check the country filter',
		body: {
			errors: [{ loc: ['query', 'country'], msg: 'Check the country filter' }],
		},
	});
});

it('retains credit numbers and option labels in a provider error', async () => {
	const description =
		'You need 5 credits for this request. The extra field must be include or exclude.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ description }, { status: 403 }));
	await expect(
		api.emails.findPersonal({
			profile_url: 'https://www.linkedin.com/in/williamhgates/',
			page_size: '5',
		} as never),
	).rejects.toThrow(description);
});

it('rejects an invalid prose-enum value locally without echoing it', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.companies.search({
			type: 'invalid_personal_value',
			page_size: '1',
		} as never),
	).rejects.toThrow(/type: Invalid option/);
	expect(mock).not.toHaveBeenCalled();
});

it('does not scrub accepted option labels from vendor guidance', async () => {
	const description =
		'extra must be include or exclude. live_fetch=force is not allowed.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ description }, { status: 400 }));
	await expect(
		api.people.get({
			profile_url: 'https://www.linkedin.com/in/williamhgates/',
			extra: 'include',
			live_fetch: 'force',
		} as never),
	).rejects.toThrow(description);
});

it('rejects an empty required company URL before making a request', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(api.companies.get({ url: '' })).rejects.toThrow(
		/url: Too short/,
	);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('preserves the country code and ordinary vendor words in a search reason', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 400,
				name: 'Bad Request',
				description: 'Let us know if the country US cannot be selected.',
			},
			{ status: 400 },
		),
	);
	await expect(
		api.people.search({ country: 'US', page_size: '1' }),
	).rejects.toThrow('Let us know if the country US cannot be selected.');
});

it('masks the submitted company while keeping the case of other words in the reason', async () => {
	const description =
		'Microsoft had no ceo matches. Try a different role or microsoft alias.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ description }, { status: 400 }));
	await expect(
		api.employees.findByRole({ company_name: 'Microsoft', role: 'ceo' }),
	).rejects.toMatchObject({
		message:
			'Enrich Layer HTTP 400: [REDACTED] had no [REDACTED] matches. Try a different role or microsoft alias.',
	});
});

it('rejects whitespace-only company URLs before making a request', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(api.companies.get({ url: '   ' })).rejects.toThrow('url:');
	expect(fetchMock).not.toHaveBeenCalled();
});

it.each([
	['an identifier', () => api.companies.resolveId({ id: ' ' } as never)],
	[
		'a person name',
		() =>
			api.people.search({
				country: 'US',
				page_size: '1',
				first_name: ' ',
			} as never),
	],
])(
	'keeps the vendor reason whole when %s is a lone space',
	async (_label, call) => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					description: 'Invalid value: "" (empty) - add a value, then retry.',
				},
				{ status: 400 },
			),
		);
		await expect(call()).rejects.toMatchObject({
			message:
				'Enrich Layer HTTP 400: Invalid value: "" (empty) - add a value, then retry.',
		});
		expect(fetchMock).toHaveBeenCalledTimes(1);
	},
);

it.each([
	[
		'a sent numeric ID inside a list',
		() => api.companies.resolveId({ id: '1441' } as never),
		'Invalid IDs: 1441,1442',
		'Enrich Layer HTTP 400: Invalid IDs: [REDACTED],1442',
	],
	[
		'a caller subdomain of the vendor domain',
		() =>
			api.companies.resolve({
				company_domain: 'customer.enrichlayer.com',
			} as never),
		'Unknown domain customer.enrichlayer.com; see https://docs.enrichlayer.com/errors',
		'Enrich Layer HTTP 400: Unknown domain [REDACTED]; see https://docs.enrichlayer.com/errors',
	],
])(
	'masks %s in a vendor reason',
	async (_label, call, description, message) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ description }, { status: 400 }));
		await expect(call()).rejects.toMatchObject({ message });
	},
);
