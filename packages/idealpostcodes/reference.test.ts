import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { IDEALPOSTCODES_API_BASE, withoutRequestData } from './client';
import {
	getIdealPostcodesInputSchema,
	getIdealPostcodesOutputSchema,
} from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import { idealpostcodes } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const api = createCorsair({
	plugins: [
		idealpostcodes({ key: 'fixture-api', managementKey: 'fixture-management' }),
	],
}).idealpostcodes.api;

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: object,
	options: { auth?: string; body?: object; status?: number } = {},
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				options.auth ?? null,
			);
			if (options.body) {
				expect(JSON.parse(String(init?.body))).toEqual(options.body);
			} else {
				expect(init?.body).toBeUndefined();
			}
			return Response.json(response, { status: options.status });
		});
}

it('follows the zero-based pages of the postcode lookup', async () => {
	// https://docs.ideal-postcodes.co.uk/docs/api/postcodes
	const first = {
		result: [{ postcode: 'SW1A 2AA', postcode_outward: 'SW1A' }],
		code: 2000,
		message: 'Success',
	};
	const last = { result: [], code: 2000, message: 'Success' };
	expectCall(
		'GET',
		'https://api.ideal-postcodes.co.uk/v1/postcodes/SW1A2AA?page=0&api_key=fixture-api',
		first,
	);
	expectCall(
		'GET',
		'https://api.ideal-postcodes.co.uk/v1/postcodes/SW1A2AA?page=1&api_key=fixture-api',
		last,
	);
	const page = await api.postcodes.lookup({ postcode: 'SW1A2AA', page: 0 });
	expect(page).toEqual(first);
	expect(page.result?.length).toBe(1);
	await expect(
		api.postcodes.lookup({ postcode: 'SW1A2AA', page: 1 }),
	).resolves.toEqual(last);
});

it('uses the 401 body to retain the vendor auth reason', async () => {
	// https://docs.ideal-postcodes.co.uk/docs/guides/error-codes#4010
	const body = {
		code: 4010,
		message:
			'Invalid Key. For more information see https://docs.ideal-postcodes.co.uk/docs/guides/error-codes#4010',
	};
	expectCall(
		'GET',
		'https://api.ideal-postcodes.co.uk/v1/postcodes/SW1A2AA?api_key=fixture-api',
		body,
		{ status: 401 },
	);
	const result = api.postcodes.lookup({ postcode: 'SW1A2AA' });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	await expect(result).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining(body.message),
	});
	await expect(result.catch(errorHandlers.AUTH_ERROR.match)).resolves.toBe(
		true,
	);
});

it('creates a configuration with a serialized payload and a management bearer key', async () => {
	// https://docs.ideal-postcodes.co.uk/docs/api/create-config
	const input = {
		name: 'woocommerce',
		payload: '{\n  "removeOrganisation": false\n}\n',
	};
	const body = {
		result: {
			...input,
			updatedAt: '2016-01-21T17:14:49.971Z',
			createdAt: '2016-01-21T17:14:49.971Z',
		},
		code: 2000,
		message: 'Success',
	};
	expectCall(
		'POST',
		'https://api.ideal-postcodes.co.uk/v1/keys/fixture-api/configs',
		body,
		{
			auth: 'Bearer fixture-management',
			body: input,
		},
	);
	await expect(api.configs.create(input)).resolves.toEqual(body);
});

it('deletes a named configuration with no request body', async () => {
	// https://docs.ideal-postcodes.co.uk/docs/api/delete-config
	const body = { result: { deleted: 1 }, code: 2000, message: 'Success' };
	expectCall(
		'DELETE',
		'https://api.ideal-postcodes.co.uk/v1/keys/fixture-api/configs/woocommerce',
		body,
		{
			auth: 'Bearer fixture-management',
		},
	);
	await expect(api.configs.delete({ config: 'woocommerce' })).resolves.toEqual(
		body,
	);
});

it('gets the client configuration with the connected API key only', async () => {
	// https://docs.ideal-postcodes.co.uk/docs/api/retrieve-config
	const body = {
		result: {
			name: 'woocommerce',
			payload: '{\n  "removeOrganisation": false\n}\n',
			createdAt: '2016-01-21T17:14:49.971Z',
			updatedAt: '2016-01-21T17:14:49.971Z',
		},
		code: 2000,
		message: 'Success',
	};
	expectCall(
		'GET',
		'https://api.ideal-postcodes.co.uk/v1/keys/fixture-api/configs/woocommerce',
		body,
	);
	await expect(api.configs.get({ config: 'woocommerce' })).resolves.toEqual(
		body,
	);
});

it('validates a known phone or native address against its own variant', () => {
	const phone = getIdealPostcodesOutputSchema('phones.validate');
	expect(
		phone.safeParse({ result: { valid: true, current_carrier: 'unavailable' } })
			.success,
	).toBe(false);
	expect(
		phone.safeParse({ result: { valid: true, current_carrier: null } }).success,
	).toBe(true);

	const address = getIdealPostcodesOutputSchema('addresses.resolve');
	expect(
		address.safeParse({
			result: { native: { dataset: 'mr', udprn: 123, umprn: 'invalid' } },
		}).success,
	).toBe(false);
	expect(
		address.safeParse({
			result: { native: { dataset: 'mr', udprn: 123, umprn: 456 } },
		}).success,
	).toBe(true);
	expect(
		address.safeParse({
			result: { native: { dataset: 'new_dataset', added: true } },
		}).success,
	).toBe(true);

	const cleanse = getIdealPostcodesOutputSchema('addresses.cleanse');
	expect(cleanse.safeParse({ result: { match: 17 } }).success).toBe(false);
	expect(cleanse.safeParse({ result: { match: null } }).success).toBe(true);
});

it('requires a complete reverse-geocoding coordinate and bounds key lists', () => {
	const search = getIdealPostcodesInputSchema('addresses.search');
	expect(search.safeParse({ lon: 0 }).success).toBe(false);
	expect(search.safeParse({ lon: 0, lat: 51 }).success).toBe(true);
	expect(search.safeParse({ uprn: 100 }).success).toBe(true);
	const update = getIdealPostcodesInputSchema('keys.update');
	expect(update.safeParse({ allowed_urls: [] }).success).toBe(true);
	expect(
		update.safeParse({ allowed_urls: Array(11).fill('https://example.test') })
			.success,
	).toBe(false);
	expect(
		update.safeParse({
			notifications: { emails: Array(6).fill('owner@example.test') },
		}).success,
	).toBe(false);
});

it.each([
	[4020, 402, 'Key balance depleted'],
	[4021, 402, 'Lookup Limit Reached'],
	[4011, 401, 'Requesting URL not on whitelist'],
	[4015, 401, 'Key not licensed for this data'],
	[4042, 404, 'Key not found'],
])(
	'maps provider code %i and retains the provider message',
	async (code, status, message) => {
		expectCall(
			'GET',
			'https://api.ideal-postcodes.co.uk/v1/postcodes/SW1A2AA?api_key=fixture-api',
			{ code, message },
			{ status },
		);
		await expect(
			api.postcodes.lookup({ postcode: 'SW1A2AA' }),
		).rejects.toMatchObject({
			status,
			body: { code },
			message: `Ideal Postcodes HTTP ${status}: ${message}`,
		});
	},
);

it('keeps an unfamiliar provider explanation while removing an echoed query', async () => {
	expectCall(
		'GET',
		'https://api.ideal-postcodes.co.uk/v1/addresses?query=10+Downing+Street&api_key=fixture-api',
		{
			code: 40011,
			message: 'Search backend rejected 10 Downing Street for fixture-api',
		},
		{ status: 400 },
	);
	await expect(
		api.addresses.search({ query: '10 Downing Street' }),
	).rejects.toMatchObject({
		status: 400,
		body: { code: 40011 },
		message:
			'Ideal Postcodes HTTP 400: Search backend rejected [REDACTED] for [REDACTED]',
	});
});

it('redacts numeric coordinates echoed in a provider error', async () => {
	expectCall(
		'GET',
		'https://api.ideal-postcodes.co.uk/v1/addresses?lat=51.5034&lon=-0.1276&api_key=fixture-api',
		{ code: 40011, message: 'Search failed near 51.5034,-0.1276' },
		{ status: 400 },
	);
	await expect(
		api.addresses.search({ lat: 51.5034, lon: -0.1276 }),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Ideal Postcodes HTTP 400: Search failed near [REDACTED],[REDACTED]',
	});
});

it('keeps the HTTP status when the provider code disagrees', () => {
	const original = new ApiError(
		{ method: 'GET', url: '/addresses' },
		{
			url: IDEALPOSTCODES_API_BASE + '/addresses',
			ok: false,
			status: 503,
			statusText: '',
			body: { code: 4010 },
		},
		'Proxy unavailable',
		{ retryAfter: 1000 },
	);
	expect(withoutRequestData(original, IDEALPOSTCODES_API_BASE)).toMatchObject({
		status: 503,
		retryAfter: 1000,
		body: { code: 4010 },
		message: 'Ideal Postcodes HTTP 503: Invalid Key',
	});
});
