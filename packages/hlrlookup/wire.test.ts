import { createCorsair } from 'corsair/core';
import { hlrlookup } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [hlrlookup({ key, secret: 'paired' })] })
	.hlrlookup.api;
const openApi = createCorsair({
	plugins: [
		hlrlookup({ permissions: { mode: 'open' }, key, secret: 'paired' }),
	],
}).hlrlookup.api;

it('account.balance sends the documented POST request', async () => {
	const fixture = { Status: 'OK', Credits: 1234.5 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.balance({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.hlrlookup.com/apiv2/balance',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
	});
});
it('account.balance rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.balance({})).rejects.toThrow(/response/);
});

it('numbers.validate sends the documented POST request', async () => {
	const fixture = {
		results: [
			{
				error: 'NONE',
				uuid: 'd8c15b2a-5b9b-4e3d-97e9-4a4f8b1b0cb5',
				credits_spent: 0,
				detected_telephone_number: '12025550123',
				formatted_telephone_number: '+12025550123',
				telephone_number_type: 'MOBILE',
				original_network: 'AVAILABLE',
				original_network_details: {
					name: 'Vodafone',
					mccmnc: '23415',
					country_name: 'United Kingdom',
					country_iso3: 'GBR',
					area: '',
					country_prefix: '44',
				},
				timestamp: '2026-04-21T09:17:10Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.numbers.validate({
			telephone_number: '12025550123',
			save_to_cache: 'NO',
			input_format: '',
			output_format: '',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.hlrlookup.com/apiv2/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
		telephone_number: '12025550123',
		save_to_cache: 'NO',
		input_format: '',
		output_format: '',
	});
});
it('numbers.validate rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.numbers.validate({
			telephone_number: '12025550123',
			save_to_cache: 'NO',
			output_format: 'PLUS_E164',
		}),
	).rejects.toThrow(/response/);
});

it('numbers.validateBatch sends the documented POST request', async () => {
	const fixture = {
		results: [
			{
				error: 'NONE',
				uuid: 'd8c15b2a-5b9b-4e3d-97e9-4a4f8b1b0cb5',
				credits_spent: 0,
				detected_telephone_number: '12025550123',
				formatted_telephone_number: '+12025550123',
				telephone_number_type: 'MOBILE',
				original_network: 'AVAILABLE',
				original_network_details: {
					name: 'Vodafone',
					mccmnc: '23415',
					country_name: 'United Kingdom',
					country_iso3: 'GBR',
					area: '',
					country_prefix: '44',
				},
				timestamp: '2026-04-21T09:17:10Z',
			},
			{ error: 'NULL_RESULT' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.numbers.validateBatch({
			requests: [
				{
					telephone_number: '12025550123',
					save_to_cache: 'NO',
					output_format: 'PLUS_E164',
				},
				{
					telephone_number: '2025550124',
					input_format: 'USA',
					cache_days_private: 0,
					cache_days_global: 0,
				},
			],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.hlrlookup.com/apiv2/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
		requests: [
			{
				telephone_number: '12025550123',
				save_to_cache: 'NO',
				output_format: 'PLUS_E164',
			},
			{
				telephone_number: '2025550124',
				input_format: 'USA',
				cache_days_private: 0,
				cache_days_global: 0,
			},
		],
	});
});
it('numbers.validateBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.numbers.validateBatch({
			requests: [
				{
					telephone_number: '12025550123',
					save_to_cache: 'NO',
					output_format: 'PLUS_E164',
				},
				{
					telephone_number: '2025550124',
					input_format: 'USA',
					cache_days_private: 0,
					cache_days_global: 0,
				},
			],
		}),
	).rejects.toThrow(/response/);
});

it('numbers.mnp sends the documented POST request', async () => {
	const fixture = {
		results: [
			{
				error: 'NONE',
				uuid: '2f57a2f9-f0b1-4f2a-9a44-b1a0df2d6b44',
				credits_spent: 1,
				detected_telephone_number: '12025550123',
				formatted_telephone_number: '+12025550123',
				live_status: 'NOT_AVAILABLE_NETWORK_ONLY',
				original_network: 'AVAILABLE',
				original_network_details: {
					name: 'New England Telephone',
					mccmnc: '',
					country_name: 'United States',
					country_iso3: 'USA',
					area: 'Boston, MA',
					country_prefix: '1',
				},
				current_network: 'AVAILABLE',
				current_network_details: {
					name: 'Verizon Wireless',
					mccmnc: '311480',
					country_name: 'United States',
					country_iso3: 'USA',
					country_prefix: '1',
				},
				is_ported: 'UNKNOWN',
				sms_email: '',
				mms_email: '',
				timestamp: '2026-04-21T09:16:47Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.numbers.mnp({
			telephone_number: '12025550123',
			save_to_cache: 'NO',
			output_format: 'PLUS_E164',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.hlrlookup.com/apiv2/mnp');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
		telephone_number: '12025550123',
		save_to_cache: 'NO',
		output_format: 'PLUS_E164',
	});
});
it('numbers.mnp rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.numbers.mnp({
			telephone_number: '12025550123',
			save_to_cache: 'NO',
			output_format: 'PLUS_E164',
		}),
	).rejects.toThrow(/response/);
});

it('numbers.mnpBatch sends the documented POST request', async () => {
	const fixture = {
		results: [
			{
				error: 'NONE',
				uuid: '2f57a2f9-f0b1-4f2a-9a44-b1a0df2d6b44',
				credits_spent: 1,
				detected_telephone_number: '12025550123',
				formatted_telephone_number: '+12025550123',
				live_status: 'NOT_AVAILABLE_NETWORK_ONLY',
				original_network: 'AVAILABLE',
				original_network_details: {
					name: 'New England Telephone',
					mccmnc: '',
					country_name: 'United States',
					country_iso3: 'USA',
					area: 'Boston, MA',
					country_prefix: '1',
				},
				current_network: 'AVAILABLE',
				current_network_details: {
					name: 'Verizon Wireless',
					mccmnc: '311480',
					country_name: 'United States',
					country_iso3: 'USA',
					country_prefix: '1',
				},
				is_ported: 'UNKNOWN',
				sms_email: '',
				mms_email: '',
				timestamp: '2026-04-21T09:16:47Z',
			},
			{ error: 'NULL_RESULT' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.numbers.mnpBatch({
			requests: [
				{
					telephone_number: '12025550123',
					save_to_cache: 'NO',
					output_format: 'PLUS_E164',
				},
				{
					telephone_number: '2025550124',
					input_format: 'USA',
					cache_days_private: 0,
					cache_days_global: 0,
				},
			],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.hlrlookup.com/apiv2/mnp');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
		requests: [
			{
				telephone_number: '12025550123',
				save_to_cache: 'NO',
				output_format: 'PLUS_E164',
			},
			{
				telephone_number: '2025550124',
				input_format: 'USA',
				cache_days_private: 0,
				cache_days_global: 0,
			},
		],
	});
});
it('numbers.mnpBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.numbers.mnpBatch({
			requests: [
				{
					telephone_number: '12025550123',
					save_to_cache: 'NO',
					output_format: 'PLUS_E164',
				},
				{
					telephone_number: '2025550124',
					input_format: 'USA',
					cache_days_private: 0,
					cache_days_global: 0,
				},
			],
		}),
	).rejects.toThrow(/response/);
});

it('numbers.hlr sends the documented POST request', async () => {
	const fixture = {
		results: [
			{
				error: 'NONE',
				uuid: '6f1b8b3e-9a5e-4c7b-9a37-3e1d2b8e0a11',
				credits_spent: 1,
				detected_telephone_number: '12025550123',
				formatted_telephone_number: '+12025550123',
				telephone_number_type: 'MOBILE',
				live_status: 'LIVE',
				original_network: 'AVAILABLE',
				original_network_details: {
					name: 'Vodafone',
					mccmnc: '23415',
					country_name: 'United Kingdom',
					country_iso3: 'GBR',
					area: '',
					country_prefix: '44',
				},
				current_network: 'AVAILABLE',
				current_network_details: {
					name: 'EE',
					mccmnc: '23430',
					country_name: 'United Kingdom',
					country_iso3: 'GBR',
					country_prefix: '44',
				},
				is_ported: 'YES',
				sms_email: '',
				mms_email: '',
				timestamp: '2026-04-21T09:15:02Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.numbers.hlr({
			telephone_number: '12025550123',
			save_to_cache: 'NO',
			output_format: 'PLUS_E164',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.hlrlookup.com/apiv2/hlr');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
		telephone_number: '12025550123',
		save_to_cache: 'NO',
		output_format: 'PLUS_E164',
	});
});
it('numbers.hlr rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.numbers.hlr({
			telephone_number: '12025550123',
			save_to_cache: 'NO',
			output_format: 'PLUS_E164',
		}),
	).rejects.toThrow(/response/);
});

it('numbers.hlrBatch sends the documented POST request', async () => {
	const fixture = {
		results: [
			{
				error: 'NONE',
				uuid: '6f1b8b3e-9a5e-4c7b-9a37-3e1d2b8e0a11',
				credits_spent: 1,
				detected_telephone_number: '12025550123',
				formatted_telephone_number: '+12025550123',
				telephone_number_type: 'MOBILE',
				live_status: 'LIVE',
				original_network: 'AVAILABLE',
				original_network_details: {
					name: 'Vodafone',
					mccmnc: '23415',
					country_name: 'United Kingdom',
					country_iso3: 'GBR',
					area: '',
					country_prefix: '44',
				},
				current_network: 'AVAILABLE',
				current_network_details: {
					name: 'EE',
					mccmnc: '23430',
					country_name: 'United Kingdom',
					country_iso3: 'GBR',
					country_prefix: '44',
				},
				is_ported: 'YES',
				sms_email: '',
				mms_email: '',
				timestamp: '2026-04-21T09:15:02Z',
			},
			{ error: 'NULL_RESULT' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.numbers.hlrBatch({
			requests: [
				{
					telephone_number: '12025550123',
					save_to_cache: 'NO',
					output_format: 'PLUS_E164',
				},
				{
					telephone_number: '2025550124',
					input_format: 'USA',
					cache_days_private: 0,
					cache_days_global: 0,
				},
			],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.hlrlookup.com/apiv2/hlr');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(JSON.parse(String(init?.body))).toMatchObject({
		api_key: key,
		api_secret: 'paired',
	});
	expect(url.search).toBe('');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		api_key: key,
		api_secret: 'paired',
		requests: [
			{
				telephone_number: '12025550123',
				save_to_cache: 'NO',
				output_format: 'PLUS_E164',
			},
			{
				telephone_number: '2025550124',
				input_format: 'USA',
				cache_days_private: 0,
				cache_days_global: 0,
			},
		],
	});
});
it('numbers.hlrBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.numbers.hlrBatch({
			requests: [
				{
					telephone_number: '12025550123',
					save_to_cache: 'NO',
					output_format: 'PLUS_E164',
				},
				{
					telephone_number: '2025550124',
					input_format: 'USA',
					cache_days_private: 0,
					cache_days_global: 0,
				},
			],
		}),
	).rejects.toThrow(/response/);
});
