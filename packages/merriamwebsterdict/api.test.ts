import 'dotenv/config';
import {
	buildAudioUrl,
	lookupWord,
	MerriamWebsterDictAPIError,
	resolveMerriamWebsterDictReference,
} from './client';
import { Words } from './endpoints';
import {
	MerriamWebsterDictEndpointOutputSchemas,
	MWLookupResponseSchema,
} from './endpoints/types';

const TEST_API_KEY = process.env.MERRIAMWEBSTERDICT_API_KEY;
// Left out, the plugin finds the dictionary the key is for.
const TEST_REFERENCE = process.env.MERRIAMWEBSTERDICT_REFERENCE;

function createTestContext(key: string) {
	return {
		key,
		options: {
			authType: 'api_key' as const,
			reference: resolveMerriamWebsterDictReference(TEST_REFERENCE),
		},
		$getAccountId: async () => null,
		db: {
			entries: { upsertByEntityId: jest.fn().mockResolvedValue(undefined) },
		},
	};
}

describe('resolveMerriamWebsterDictReference', () => {
	it('leaves an unset one for the plugin to find', () => {
		expect(resolveMerriamWebsterDictReference(undefined)).toBeUndefined();
	});

	it('accepts official product path codes', () => {
		expect(resolveMerriamWebsterDictReference('sd2')).toBe('sd2');
		expect(resolveMerriamWebsterDictReference('sd3')).toBe('sd3');
		expect(resolveMerriamWebsterDictReference('sd4')).toBe('sd4');
		expect(resolveMerriamWebsterDictReference('thesaurus')).toBe('thesaurus');
		expect(resolveMerriamWebsterDictReference('spanish')).toBe('spanish');
	});

	it('rejects unknown products', () => {
		expect(() => resolveMerriamWebsterDictReference('oxford')).toThrow(
			MerriamWebsterDictAPIError,
		);
	});
});

describe('buildAudioUrl', () => {
	it('routes "bix"-prefixed filenames to the bix subdirectory', () => {
		expect(buildAudioUrl('bix1234')).toBe(
			'https://media.merriam-webster.com/audio/prons/en/us/mp3/bix/bix1234.mp3',
		);
	});

	it('routes "gg"-prefixed filenames to the gg subdirectory', () => {
		expect(buildAudioUrl('ggfoo')).toBe(
			'https://media.merriam-webster.com/audio/prons/en/us/mp3/gg/ggfoo.mp3',
		);
	});

	it('routes filenames starting with a digit or punctuation to "number"', () => {
		expect(buildAudioUrl('9foo')).toBe(
			'https://media.merriam-webster.com/audio/prons/en/us/mp3/number/9foo.mp3',
		);
	});

	it('routes other filenames to a subdirectory named after their first letter', () => {
		expect(buildAudioUrl('pencil001')).toBe(
			'https://media.merriam-webster.com/audio/prons/en/us/mp3/p/pencil001.mp3',
		);
	});
});

describe('MerriamWebsterDict Live API & Endpoint Integration Tests', () => {
	const maybeTest = TEST_API_KEY ? it : it.skip;

	maybeTest(
		'lookupWord returns a parseable response for a real word',
		async () => {
			const { body } = await lookupWord('hello', TEST_API_KEY!, TEST_REFERENCE);
			const parsed = MWLookupResponseSchema.parse(body);
			expect(parsed.length).toBeGreaterThan(0);
		},
	);

	maybeTest(
		'Words.get returns definitions, pronunciation, and audio for a known word',
		async () => {
			const ctx = createTestContext(TEST_API_KEY!);
			const result = await Words.get(ctx as never, { word: 'pencil' });
			const parsed =
				MerriamWebsterDictEndpointOutputSchemas.wordsGet.parse(result);

			expect(parsed.found).toBe(true);
			expect(parsed.entries.length).toBeGreaterThan(0);

			const entry = parsed.entries[0]!;
			expect(entry.headword).toBeTruthy();
			expect(entry.shortDefinitions.length).toBeGreaterThan(0);
			if (entry.audioUrl) {
				expect(entry.audioUrl).toMatch(
					/^https:\/\/media\.merriam-webster\.com/,
				);
			}
			expect(ctx.db.entries.upsertByEntityId).toHaveBeenCalled();
		},
	);

	maybeTest(
		'Words.get returns suggestions instead of entries for a misspelled word',
		async () => {
			const ctx = createTestContext(TEST_API_KEY!);
			const result = await Words.get(ctx as never, { word: 'recieve' });
			const parsed =
				MerriamWebsterDictEndpointOutputSchemas.wordsGet.parse(result);

			expect(parsed.found).toBe(false);
			expect(parsed.entries).toHaveLength(0);
			expect(parsed.suggestions.length).toBeGreaterThan(0);
		},
	);

	maybeTest('lookupWord reads an invalid key as a 401', async () => {
		await expect(
			lookupWord('hello', 'definitely-invalid-key', TEST_REFERENCE),
		).rejects.toMatchObject({ status: 401 });
	});

	maybeTest(
		'a key works for the dictionary the plugin found, and no other',
		async () => {
			const { reference } = await lookupWord('hello', TEST_API_KEY!);
			const other = reference === 'collegiate' ? 'sd3' : 'collegiate';
			await expect(
				lookupWord('hello', TEST_API_KEY!, other),
			).rejects.toMatchObject({ status: 401 });
		},
	);
});
