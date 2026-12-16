import { ApiError, request } from 'corsair/http';
import { dictionary } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

function ctx() {
	return { key: 'test-key', options: {} } as never;
}

function calls() {
	const plugin = dictionary({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	return {
		config: mockRequest.mock.calls[0]?.[0],
		options: mockRequest.mock.calls[0]?.[1],
	};
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('dictionary endpoints', () => {
	it('looks up a word and keeps short definitions', async () => {
		mockRequest.mockResolvedValue([
			{
				meta: { id: 'hello', uuid: 'secret' },
				fl: 'noun',
				shortdef: ['a greeting'],
				hwi: { prs: [{ sound: { audio: 'hello' } }] },
			},
		]);
		const result = await calls().words.define(ctx(), { word: 'Hello' });
		expect(result).toEqual({
			entries: [{ part_of_speech: 'noun', definitions: ['a greeting'] }],
			suggestions: [],
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://www.dictionaryapi.com',
			HEADERS: { Accept: 'application/json' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v3/references/collegiate/json/hello',
			query: { key: 'test-key' },
		});
	});

	it('returns spelling suggestions', async () => {
		mockRequest.mockResolvedValue(['hell', 'hello']);
		const result = await calls().words.define(ctx(), { word: 'helo' });
		expect(result).toEqual({
			entries: [],
			suggestions: ['hell', 'hello'],
		});
	});

	it('returns an empty result for an empty array', async () => {
		mockRequest.mockResolvedValue([]);
		await expect(
			calls().words.define(ctx(), { word: 'zzzz' }),
		).resolves.toEqual({ entries: [], suggestions: [] });
	});

	it('rejects a text body instead of returning an empty result', async () => {
		mockRequest.mockResolvedValue(
			'Invalid API key. Not subscribed for this reference.',
		);
		await expect(
			calls().words.define(ctx(), { word: 'hello' }),
		).rejects.toThrow('unexpected response');
	});

	it('rejects an entry with malformed short definitions', async () => {
		mockRequest.mockResolvedValue([{ fl: 'noun', shortdef: 'a greeting' }]);
		await expect(
			calls().words.define(ctx(), { word: 'hello' }),
		).rejects.toThrow('malformed entry');
	});

	it('accepts a headword that starts with a digit', async () => {
		mockRequest.mockResolvedValue([]);
		await expect(calls().words.define(ctx(), { word: '3-D' })).resolves.toEqual(
			{ entries: [], suggestions: [] },
		);
		expect(mockRequest).toHaveBeenCalled();
	});

	it('accepts a decomposed accented word', async () => {
		mockRequest.mockResolvedValue([]);
		await calls().words.define(ctx(), { word: 'cafe\u0301' });
		expect(mockRequest).toHaveBeenCalled();
	});

	it('rejects a word with a slash', async () => {
		await expect(calls().words.define(ctx(), { word: '../x' })).rejects.toThrow(
			'word is invalid',
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips the key from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://www.dictionaryapi.com/api/v3/references/collegiate/json/hello?key=test-key',
				},
				{
					url: 'https://www.dictionaryapi.com/api/v3/references/collegiate/json/hello',
					ok: false,
					status: 403,
					statusText: 'Forbidden',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.words.define(ctx(), { word: 'hello' })
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.message).toBe('Dictionary API HTTP 403');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});
