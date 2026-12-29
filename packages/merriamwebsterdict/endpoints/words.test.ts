import { createCorsair } from 'corsair/core';
import { ApiError, request } from 'corsair/http';
import { buildAudioUrl, MerriamWebsterDictAPIError } from '../client';
import { merriamwebsterdict as plugin } from '../index';
import { get } from './words';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

function createTestContext(reference?: string) {
	return {
		key: 'test-api-key',
		options: { authType: 'api_key' as const, reference },
		$getAccountId: async () => null,
		db: {
			entries: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	};
}

describe('Words.get (mocked Merriam-Webster responses)', () => {
	afterEach(() => {
		mockRequest.mockReset();
	});

	it('maps a full raw entry including etymology, pronunciation, audio, and stems', async () => {
		mockRequest.mockResolvedValue([
			{
				meta: {
					id: 'pencil',
					uuid: 'u1',
					src: 'collegiate',
					section: 'alpha',
					stems: ['pencil', 'pencils'],
					offensive: false,
				},
				hwi: {
					hw: 'pen*cil',
					prs: [{ mw: 'ˈpen-səl', sound: { audio: 'pencil001' } }],
				},
				fl: 'noun',
				shortdef: ['a thin cylindrical instrument for writing or drawing'],
				et: [['text', 'Middle English pencel']],
			},
		]);

		const ctx = createTestContext();
		const result = await get(ctx as never, { word: 'pencil' });

		expect(result.found).toBe(true);
		expect(result.suggestions).toEqual([]);
		expect(result.entries).toEqual([
			{
				id: 'pencil',
				headword: 'pen*cil',
				partOfSpeech: 'noun',
				pronunciation: 'ˈpen-səl',
				audioUrl: buildAudioUrl('pencil001'),
				shortDefinitions: [
					'a thin cylindrical instrument for writing or drawing',
				],
				etymology: ['Middle English pencel'],
				stems: ['pencil', 'pencils'],
				offensive: false,
			},
		]);
		expect(ctx.db.entries.upsertByEntityId).toHaveBeenCalledWith(
			'collegiate:u1',
			expect.objectContaining({
				id: 'pencil',
				hw: 'pen*cil',
				shortdef: ['a thin cylindrical instrument for writing or drawing'],
				et: ['Middle English pencel'],
			}),
		);
	});

	it('falls back to the entry id as headword and omits pronunciation/audio when hwi is missing', async () => {
		mockRequest.mockResolvedValue([
			{
				meta: { id: 'xyz:2', stems: [], offensive: false },
				fl: 'noun',
				shortdef: ['an obscure sense'],
			},
		]);

		const result = await get(createTestContext() as never, { word: 'xyz' });

		expect(result.entries[0]?.headword).toBe('xyz:2');
		expect(result.entries[0]?.pronunciation).toBeUndefined();
		expect(result.entries[0]?.audioUrl).toBeUndefined();
	});

	it('returns suggestions and found:false when Merriam-Webster returns only strings', async () => {
		mockRequest.mockResolvedValue(['pencle', 'pinole', 'penciled']);

		const ctx = createTestContext();
		const result = await get(ctx as never, { word: 'pencle' });

		expect(result.found).toBe(false);
		expect(result.entries).toEqual([]);
		expect(result.suggestions).toEqual(['pencle', 'pinole', 'penciled']);
		expect(ctx.db.entries.upsertByEntityId).not.toHaveBeenCalled();
	});

	/** Merriam-Webster with a key for one reference work: the others refuse it. */
	const keyFor = (reference: string, reply: unknown[]) =>
		mockRequest.mockImplementation(async (config: { BASE: string }) =>
			config.BASE.endsWith(`/${reference}/json`)
				? reply
				: 'Invalid API key. Not subscribed for this reference.',
		);
	const asked = () =>
		mockRequest.mock.calls.map(
			([config]) => /references\/(\w+)\//.exec(config.BASE)?.[1],
		);
	const apple = { meta: { id: 'apple' }, shortdef: ['a fruit'] };

	it.each([
		['collegiate', 'Collegiate Dictionary'],
		['thesaurus', 'Collegiate Thesaurus'],
		['learners', "Learner's Dictionary"],
		['spanish', 'Spanish-English Dictionary'],
		['medical', 'Medical Dictionary'],
		['sd2', 'Elementary Dictionary'],
		['sd3', 'Intermediate Dictionary'],
		['sd4', 'School Dictionary'],
		['ithesaurus', 'Intermediate Thesaurus'],
	])(
		'finds that a key is for %s, and asks only it from then on',
		async (reference, dictionary) => {
			keyFor(reference, [apple]);
			const ctx = { ...createTestContext(), key: `key-${reference}` };
			await expect(get(ctx as never, { word: 'apple' })).resolves.toMatchObject(
				{
					found: true,
					dictionary,
				},
			);
			expect(asked()).toHaveLength(reference === 'collegiate' ? 1 : 9);

			mockRequest.mockClear();
			await get(ctx as never, { word: 'apple' });
			expect(asked()).toEqual([reference]);
		},
	);

	it('looks again when the remembered dictionary no longer takes the key', async () => {
		const ctx = { ...createTestContext(), key: 'moved' };
		keyFor('sd4', [apple]);
		await get(ctx as never, { word: 'apple' });
		keyFor('collegiate', [apple]);
		await expect(get(ctx as never, { word: 'apple' })).resolves.toMatchObject({
			dictionary: 'Collegiate Dictionary',
		});
	});

	it('reads a key no dictionary takes, refused in a 200, as a 401', async () => {
		keyFor('none', []);
		await expect(
			get({ ...createTestContext(), key: 'bad' } as never, { word: 'apple' }),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 401,
			body: {
				error: {
					message:
						'Invalid API key: none of the Merriam-Webster dictionaries accepts it',
				},
			},
		});
	});

	it('does not call a key wrong while one dictionary could not be asked', async () => {
		mockRequest.mockImplementation(async (config: { BASE: string }) => {
			if (config.BASE.includes('/medical/')) throw new Error('socket closed');
			return 'Invalid API key. Not subscribed for this reference.';
		});
		await expect(
			get({ ...createTestContext(), key: 'odd' } as never, { word: 'apple' }),
		).rejects.toThrow('socket closed');
	});

	it('answers as soon as one dictionary takes the key', async () => {
		mockRequest.mockImplementation(async (config: { BASE: string }) => {
			if (config.BASE.includes('/sd4/')) return [apple];
			if (config.BASE.includes('/medical/')) return new Promise(() => {});
			return 'Invalid API key. Not subscribed for this reference.';
		});
		await expect(
			get({ ...createTestContext(), key: 'slow' } as never, { word: 'apple' }),
		).resolves.toMatchObject({ dictionary: 'School Dictionary' });
	});

	it('goes on when the first dictionary it asks is down', async () => {
		mockRequest.mockImplementation(async (config: { BASE: string }) => {
			if (config.BASE.includes('/collegiate/')) throw new Error('down');
			return config.BASE.includes('/sd3/')
				? [apple]
				: 'Invalid API key. Not subscribed for this reference.';
		});
		await expect(
			get({ ...createTestContext(), key: 'past' } as never, { word: 'apple' }),
		).resolves.toMatchObject({ dictionary: 'Intermediate Dictionary' });
	});

	it('asks only the known dictionary when that one is down', async () => {
		const ctx = { ...createTestContext(), key: 'known' };
		keyFor('sd3', [apple]);
		await get(ctx as never, { word: 'apple' });
		mockRequest.mockClear();
		mockRequest.mockRejectedValue(new Error('down'));
		await expect(get(ctx as never, { word: 'apple' })).rejects.toThrow('down');
		expect(asked()).toEqual(['sd3']);
	});

	it('does not repeat the search after a rate limit', async () => {
		const limited = new ApiError(
			{ method: 'GET', url: '/apple' },
			{
				url: '/apple',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: undefined,
			},
			'Too Many Requests',
		);
		mockRequest.mockImplementation(async (config: { BASE: string }) => {
			if (config.BASE.includes('/medical/')) throw limited;
			return 'Invalid API key. Not subscribed for this reference.';
		});
		const { merriamwebsterdict } = createCorsair({
			plugins: [plugin({ key: 'limited' })],
		});
		await expect(
			merriamwebsterdict.api.words.get({ word: 'apple' }),
		).rejects.toMatchObject({ status: 429 });
		expect(asked()).toHaveLength(9);
	});

	it('forgets one key at the limit, and none for a key it knows', async () => {
		// A module of its own, so its memory starts empty.
		await jest.isolateModulesAsync(async () => {
			const http = await import('corsair/http');
			const { lookupWord } = await import('../client');
			const wire = http.request as jest.Mock;
			wire.mockImplementation(async (config: { BASE: string }) =>
				config.BASE.includes('/sd2/')
					? [apple]
					: 'Invalid API key. Not subscribed for this reference.',
			);
			for (let n = 0; n < 1000; n++) await lookupWord('apple', `many-${n}`);
			await lookupWord('apple', 'many-999');
			wire.mockClear();
			await lookupWord('apple', 'many-998');
			expect(wire).toHaveBeenCalledTimes(1);

			// A new key takes the place of one, not of all.
			await lookupWord('apple', 'one more');
			wire.mockClear();
			await lookupWord('apple', 'many-998');
			expect(wire).toHaveBeenCalledTimes(1);
		});
	});

	it('asks only the dictionary named in `reference`, and names it when it refuses', async () => {
		keyFor('collegiate', [apple]);
		await expect(
			get(createTestContext('sd3') as never, { word: 'apple' }),
		).rejects.toMatchObject({
			status: 401,
			message: expect.stringContaining(
				'Invalid API key for the Intermediate Dictionary',
			),
		});
		expect(asked()).toEqual(['sd3']);
	});

	it('gives synonyms and antonyms from a thesaurus, one list per meaning', async () => {
		keyFor('thesaurus', [
			{
				meta: {
					id: 'above',
					src: 'coll_thes',
					stems: ['above'],
					syns: [['aloft', 'over', 'overhead']],
					ants: [['below', 'beneath', 'under']],
				},
				hwi: { hw: 'above' },
				fl: 'adverb',
				shortdef: ['to or in a higher place'],
			},
			{ meta: { id: 'umpire', syns: [['judge']], ants: [] } },
		]);
		const { entries } = await get(
			{ ...createTestContext(), key: 'thes' } as never,
			{ word: 'above' },
		);
		expect(entries[0]).toMatchObject({
			synonyms: [['aloft', 'over', 'overhead']],
			antonyms: [['below', 'beneath', 'under']],
		});
		expect(entries[1]?.antonyms).toBeUndefined();
	});

	it("reads the Learner's Dictionary's phonetic pronunciation", async () => {
		keyFor('learners', [
			{
				...apple,
				hwi: {
					hw: 'ap*ple',
					prs: [{ ipa: 'ˈæpəl', sound: { audio: 'apple001' } }],
				},
			},
		]);
		const { entries } = await get(
			{ ...createTestContext(), key: 'learn' } as never,
			{ word: 'apple' },
		);
		expect(entries[0]).toMatchObject({
			pronunciation: 'ˈæpəl',
			audioUrl:
				'https://media.merriam-webster.com/audio/prons/en/us/mp3/a/apple001.mp3',
		});
	});

	it('gives the language of a Spanish-English entry, and the Spanish recording', async () => {
		keyFor('spanish', [
			{
				meta: { id: 'hola', lang: 'es' },
				hwi: { hw: 'hola', prs: [{ sound: { audio: 'hola001sp' } }] },
				shortdef: ['hello, hi'],
			},
			{
				meta: { id: 'language', lang: 'en' },
				hwi: { hw: 'language', prs: [{ sound: { audio: 'langua01' } }] },
			},
		]);
		const { entries } = await get(
			{ ...createTestContext(), key: 'span' } as never,
			{ word: 'hola' },
		);
		expect(entries.map((e) => [e.language, e.audioUrl])).toEqual([
			[
				'es',
				'https://media.merriam-webster.com/audio/prons/es/me/mp3/h/hola001sp.mp3',
			],
			[
				'en',
				'https://media.merriam-webster.com/audio/prons/en/us/mp3/l/langua01.mp3',
			],
		]);
	});

	it('surfaces any other text as a MerriamWebsterDictAPIError', async () => {
		mockRequest.mockResolvedValue('Service unavailable');

		await expect(
			get(createTestContext() as never, { word: 'pencil' }),
		).rejects.toThrow(MerriamWebsterDictAPIError);
	});

	it('rejects an unknown dictionary reference before calling the API', async () => {
		await expect(
			get(createTestContext('not-a-product') as never, { word: 'pencil' }),
		).rejects.toThrow(MerriamWebsterDictAPIError);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
