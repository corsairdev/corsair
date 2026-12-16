import { createCorsair } from 'corsair/core';
import { gradium } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [gradium({ key })] }).gradium.api;

it('usage.credits sends the documented GET request', async () => {
	const fixture = {
		remaining_credits: 75,
		allocated_credits: 100,
		billing_period: 'monthly',
		next_rollover_date: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.usage.credits({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/usages/credits',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('usage.credits rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.usage.credits({})).rejects.toThrow(/response/);
});

it('voices.list sends the documented GET request', async () => {
	const fixture = [
		{
			uid: 'example_voice',
			name: 'Example',
			is_catalog: true,
			is_pro_clone: false,
			language: 'en',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.voices.list({
			skip: 0,
			limit: 10,
			include_catalog: true,
			language: 'en',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.gradium.ai/api/voices/');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		skip: '0',
		limit: '10',
		include_catalog: 'true',
		language: 'en',
	});
	expect(init?.body).toBeUndefined();
});
it('voices.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.voices.list({
			skip: 0,
			limit: 10,
			include_catalog: true,
			language: 'en',
		}),
	).rejects.toThrow(/response/);
});

it('voices.get sends the documented GET request', async () => {
	const fixture = {
		uid: 'example_voice',
		name: 'Example',
		is_catalog: true,
		is_pro_clone: false,
		language: 'en',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.voices.get({ voice_uid: 'example_voice' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/voices/example_voice',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('voices.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.voices.get({ voice_uid: 'example_voice' })).rejects.toThrow(
		/response/,
	);
});

it('voices.similar sends the documented GET request', async () => {
	const fixture = { matches: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.voices.similar({
			voice_uid: 'example_voice',
			language: 'en',
			top_k: 5,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/voices/example_voice/similar',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		language: 'en',
		top_k: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('voices.similar rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.voices.similar({
			voice_uid: 'example_voice',
			language: 'en',
			top_k: 5,
		}),
	).rejects.toThrow(/response/);
});

it('dictionaries.get sends the documented GET request', async () => {
	const fixture = {
		name: 'Places',
		uid: 'dictionary_one',
		org_uid: 'org_demo',
		language: 'en',
		created_at: '2025-01-01T00:00:00Z',
		rules: [{ original: 'NYC', rewrite: 'New York City', id: 1 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.dictionaries.get({ uid: 'dictionary_one' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/pronunciations/dictionary_one',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('dictionaries.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.dictionaries.get({ uid: 'dictionary_one' })).rejects.toThrow(
		/response/,
	);
});

it('dictionaries.list sends the documented GET request', async () => {
	const fixture = {
		total: 1,
		dictionaries: [
			{
				name: 'Places',
				uid: 'dictionary_one',
				org_uid: 'org_demo',
				language: 'en',
				created_at: '2025-01-01T00:00:00Z',
				rules: [{ original: 'NYC', rewrite: 'New York City', id: 1 }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.dictionaries.list({ language: 'en', limit: 10, offset: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/pronunciations/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		language: 'en',
		limit: '10',
		offset: '0',
	});
	expect(init?.body).toBeUndefined();
});
it('dictionaries.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.dictionaries.list({ language: 'en', limit: 10, offset: 0 }),
	).rejects.toThrow(/response/);
});

it('voices.accents sends the documented GET request', async () => {
	const fixture = { languages: { en: ['American'] } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.voices.accents({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/voice-generator/available-accents',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('voices.accents rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.voices.accents({})).rejects.toThrow(/response/);
});

it('voices.candidates sends the documented GET request', async () => {
	const fixture = { embeddings: [{ embedding_id: 'example', ready: false }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.voices.candidates({ skip: 0, limit: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.gradium.ai/api/voice-generator/embeddings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('x-api-key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		skip: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('voices.candidates rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.voices.candidates({ skip: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});
