import { AuthMissingError, createCorsair } from 'corsair/core';
import { censusdata } from './index';

const sample = {
	success: true,
	query: 'What was the population of Utah in 2022?',
	summary: 'A fixture for a Census query.',
	raw_data: [{ value: 123, token: 'synthetic-provider-token' }],
};

function api(key?: string) {
	return createCorsair({ plugins: [censusdata({ key })] }).censusdata.api;
}

afterEach(() => jest.restoreAllMocks());

it('queries via GET and POST with the key in the header only', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(sample))
		.mockResolvedValueOnce(Response.json(sample));
	const client = api('census-mock-key');
	await expect(client.queries.get({ q: sample.query })).resolves.toMatchObject({
		summary: sample.summary,
	});
	await expect(client.queries.run({ query: sample.query })).resolves.toEqual({
		...sample,
		raw_data: [{ value: 123 }],
	});
	const [getUrl, getRequest] = mock.mock.calls[0] ?? [];
	expect(new URL(String(getUrl)).searchParams.get('q')).toBe(sample.query);
	expect(new URL(String(getUrl)).searchParams.has('api_key')).toBe(false);
	expect(new Headers(getRequest?.headers).get('x-api-key')).toBe(
		'census-mock-key',
	);
	const [postUrl, postRequest] = mock.mock.calls[1] ?? [];
	expect(String(postUrl)).toBe('https://censusdata.xyz/query');
	expect(postRequest?.method).toBe('POST');
	expect(postRequest?.body).toBe(JSON.stringify({ query: sample.query }));
	expect(new Headers(postRequest?.headers).get('x-api-key')).toBe(
		'census-mock-key',
	);
});

it('calls all public read routes with no credentials', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				status: 'healthy',
				keys_configured: { private: true },
				signups_open: false,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ keyword: 'rent', variables: [{ id: 'DP04_0134E' }] }),
		)
		.mockResolvedValueOnce(
			Response.json({ total_matches: 12, variables: [{ id: 'median_rent' }] }),
		)
		.mockResolvedValueOnce(
			new Response('# CensusData guide', {
				headers: { 'Content-Type': 'text/markdown' },
			}),
		);
	const client = api();
	await expect(client.service.getHealth({})).resolves.toEqual({
		status: 'healthy',
		signups_open: false,
	});
	await expect(
		client.variables.explore({ keyword: 'rent' }),
	).resolves.toMatchObject({ variables: [{ id: 'DP04_0134E' }] });
	await expect(
		client.variables.list({ endpoint: 'curated', limit: 2 }),
	).resolves.toMatchObject({ total_matches: 12 });
	await expect(client.documentation.getSkill({})).resolves.toEqual({
		text: '# CensusData guide',
		contentType: 'text/markdown',
	});
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://censusdata.xyz/health',
		'https://censusdata.xyz/explore-variables?keyword=rent',
		'https://censusdata.xyz/api/variables-list?endpoint=curated&limit=2',
		'https://censusdata.xyz/skill',
	]);
	for (const [, init] of mock.mock.calls) {
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).has('x-api-key')).toBe(false);
	}
});

it('requires a query key and rejects empty terms before a request', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api().queries.get({ q: 'Utah population' }),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		api('census-mock-key').queries.run({ query: '' }),
	).rejects.toThrow('Invalid input');
	expect(mock).not.toHaveBeenCalled();
});

it('distinguishes empty reads and daily exhaustion without echoing vendor text', async () => {
	const throttled = Response.json(
		{ error: 'x'.repeat(80_000) },
		{ status: 429, headers: { 'Retry-After': '12' } },
	);
	if (!throttled.body) throw new Error('Missing throttled fixture body');
	const cancel = jest
		.spyOn(throttled.body, 'cancel')
		.mockRejectedValueOnce(new Error('synthetic failure'));
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(throttled);
	await expect(api().variables.list({})).rejects.toThrow(
		'empty or unreadable response',
	);
	jest.useFakeTimers();
	try {
		const expected = expect(
			api('census-mock-key').queries.run({ query: sample.query }),
		).rejects.toMatchObject({ status: 429, retryAfter: 12_000 });
		await jest.runAllTimersAsync();
		await expected;
		expect(fetch).toHaveBeenCalledTimes(2);
		expect(cancel).toHaveBeenCalledTimes(1);
	} finally {
		jest.useRealTimers();
	}
});
