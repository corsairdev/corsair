import { createCorsair } from 'corsair/core';
import { typecast } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [typecast({ key })] }).typecast.api;

it('account.subscription sends the documented GET request', async () => {
	const fixture = {
		plan: 'free',
		credits: { plan_credits: 100, used_credits: 20 },
		limits: { concurrency_limit: 1 },
		professional_clone_generations: {},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.subscription({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.typecast.ai/v1/users/me/subscription',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.subscription rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.subscription({})).rejects.toThrow(/response/);
});

it('voices.list sends the documented GET request', async () => {
	const fixture = [
		{
			voice_id: 'tc_sample',
			voice_name: { eng: 'Demo', kor: '\ub370\ubaa8' },
			voice_type: 'original',
			models: [{ version: 'ssfm-v30', emotions: ['normal'] }],
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.voices.list({ model: 'ssfm-v30', use_cases: 'Ads' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.typecast.ai/v3/voices');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		model: 'ssfm-v30',
		use_cases: 'Ads',
	});
	expect(init?.body).toBeUndefined();
});
it('voices.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.voices.list({ model: 'ssfm-v30', use_cases: 'Ads' }),
	).rejects.toThrow(/response/);
});

it('voices.get sends the documented GET request', async () => {
	const fixture = {
		voice_id: 'tc_sample',
		voice_name: { eng: 'Demo', kor: '\ub370\ubaa8' },
		voice_type: 'original',
		models: [{ version: 'ssfm-v30', emotions: ['normal'] }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.voices.get({ voice_id: 'tc_sample' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.typecast.ai/v3/voices/tc_sample',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('voices.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.voices.get({ voice_id: 'tc_sample' })).rejects.toThrow(
		/response/,
	);
});

it('voices.recommend sends the documented GET request', async () => {
	const fixture = [{ voice_id: 'tc_sample', voice_name: 'Demo', score: 0.88 }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.voices.recommend({ query: 'clear and bright', count: 3 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.typecast.ai/v1/voices/recommendations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'clear and bright',
		count: '3',
	});
	expect(init?.body).toBeUndefined();
});
it('voices.recommend rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.voices.recommend({ query: 'clear and bright', count: 3 }),
	).rejects.toThrow(/response/);
});

it('customVoices.list sends the documented GET request', async () => {
	const fixture = [
		{
			voice_id: 'tc_demo',
			name: 'Example',
			model: 'ssfm-v30',
			source: 'instant',
			status: 'completed',
			created_at: '2026-01-01T00:00:00Z',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.customVoices.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.typecast.ai/v1/custom-voices',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('customVoices.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.customVoices.list({})).rejects.toThrow(/response/);
});

it('customVoices.get sends the documented GET request', async () => {
	const fixture = {
		voice_id: 'tc_demo',
		name: 'Example',
		model: 'ssfm-v30',
		source: 'instant',
		status: 'completed',
		created_at: '2026-01-01T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.customVoices.get({ voice_id: 'tc_demo' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.typecast.ai/v1/custom-voices/tc_demo',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-KEY')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('customVoices.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.customVoices.get({ voice_id: 'tc_demo' })).rejects.toThrow(
		/response/,
	);
});
