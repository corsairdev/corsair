import { inspect } from 'node:util';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { desearch } from './index';

const fakeKey = '<DESEARCH_API_KEY>';
const api = createCorsair({ plugins: [desearch({ key: fakeKey })] }).desearch
	.api;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
});

afterEach(() => jest.restoreAllMocks());

it('discards echoed authentication data from errors and logs', async () => {
	const logged = ['error', 'warn', 'log'].map((method) =>
		jest
			.spyOn(console, method as 'error' | 'warn' | 'log')
			.mockImplementation(() => {}),
	);
	fetchMock.mockResolvedValueOnce(
		new Response(`Bad key ${fakeKey}`, { status: 401, statusText: fakeKey }),
	);

	const error: unknown = await api.search
		.web({ query: 'corsair' })
		.catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		message: 'Desearch rejected the API key',
		body: undefined,
	});
	expect(inspect(error)).not.toContain(fakeKey);
	expect(inspect(logged.map((spy) => spy.mock.calls))).not.toContain(fakeKey);
	expect(fetchMock).toHaveBeenCalledTimes(1);
});
