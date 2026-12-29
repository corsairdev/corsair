import { createHash } from 'node:crypto';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class MerriamWebsterDictAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'MerriamWebsterDictAPIError';
	}
}

/**
 * Every reference work Merriam-Webster has an API for, by its path code.
 * https://dictionaryapi.com/products/index
 */
const REFERENCE_NAMES = {
	collegiate: 'Collegiate Dictionary',
	thesaurus: 'Collegiate Thesaurus',
	learners: "Learner's Dictionary",
	spanish: 'Spanish-English Dictionary',
	medical: 'Medical Dictionary',
	sd2: 'Elementary Dictionary',
	sd3: 'Intermediate Dictionary',
	sd4: 'School Dictionary',
	ithesaurus: 'Intermediate Thesaurus',
} as const;
export type MerriamWebsterDictReference = keyof typeof REFERENCE_NAMES;
export const MERRIAMWEBSTERDICT_REFERENCES = Object.keys(
	REFERENCE_NAMES,
) as MerriamWebsterDictReference[];

/** The one asked first when nothing says which one a key is for. */
export const DEFAULT_MERRIAMWEBSTERDICT_REFERENCE: MerriamWebsterDictReference =
	'collegiate';

export const referenceName = (reference: MerriamWebsterDictReference) =>
	REFERENCE_NAMES[reference];

function isMerriamWebsterDictReference(
	value: string,
): value is MerriamWebsterDictReference {
	return (MERRIAMWEBSTERDICT_REFERENCES as readonly string[]).includes(value);
}

function buildConfig(reference: MerriamWebsterDictReference): OpenAPIConfig {
	return {
		BASE: `https://www.dictionaryapi.com/api/v3/references/${reference}/json`,
		VERSION: '3',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {},
	};
}

export function resolveMerriamWebsterDictReference(
	value: string | undefined,
): MerriamWebsterDictReference | undefined {
	if (value === undefined) return undefined;
	if (!isMerriamWebsterDictReference(value)) {
		throw new MerriamWebsterDictAPIError(
			`Unknown Merriam-Webster reference "${value}". Use ${MERRIAMWEBSTERDICT_REFERENCES.join(', ')}.`,
		);
	}
	return value;
}

// Which reference work a key is for, by a hash of the key, so no key stays in memory here.
const known = new Map<string, MerriamWebsterDictReference>();
const MAX_KNOWN = 1000;
const hashOf = (key: string) => createHash('sha256').update(key).digest('hex');

/** `unknown`: the reply is checked by the endpoint's schema, not here. */
export type MWLookup = {
	reference: MerriamWebsterDictReference;
	body: unknown;
};

/**
 * Looks a word up. Merriam-Webster gives each reference work its own key and
 * nothing in a key says which one, so without `reference` this asks the
 * Collegiate Dictionary, then the others, and remembers the one that took it.
 */
export async function lookupWord(
	word: string,
	apiKey: string,
	reference?: string,
): Promise<MWLookup> {
	const chosen = resolveMerriamWebsterDictReference(reference);
	if (chosen) {
		const answer = await ask(chosen, word, apiKey);
		if (answer) return answer;
		throw keyRefusal(
			word,
			`Invalid API key for the ${referenceName(chosen)}, and Merriam-Webster gives each dictionary its own key`,
		);
	}

	const id = hashOf(apiKey);
	const last = known.get(id);
	const answer = last && (await ask(last, word, apiKey));
	if (answer) return answer;
	known.delete(id);

	// No colon after "key": Corsair hides what follows one, as it could be the key.
	const refusal = keyRefusal(
		word,
		'Invalid API key, none of the Merriam-Webster dictionaries accepts it',
	);
	const failures: unknown[] = [];
	const first = DEFAULT_MERRIAMWEBSTERDICT_REFERENCE;
	const others = MERRIAMWEBSTERDICT_REFERENCES.filter((r) => r !== first);
	for (const references of [[first], others]) {
		try {
			const taken = await Promise.any(
				references.map(async (each) => {
					const found = await ask(each, word, apiKey);
					if (found) return found;
					throw refusal;
				}),
			);
			// The key known the longest makes room.
			if (known.size >= MAX_KNOWN) known.delete([...known.keys()][0]!);
			known.set(id, taken.reference);
			return taken;
		} catch (error) {
			// Promise.any rejects with nothing else.
			failures.push(...(error as AggregateError).errors);
		}
	}
	// One that didn't answer may be the one the key is for, so its error counts first.
	throw failures.find((failure) => failure !== refusal) ?? refusal;
}

/**
 * GET /api/v3/references/{reference}/json/{word}?key=
 *
 * Merriam-Webster always responds with HTTP 200:
 * - A key it doesn't take for this reference: a line of text (null here).
 * - An unknown word: a JSON array of suggestion strings.
 */
async function ask(
	reference: MerriamWebsterDictReference,
	word: string,
	apiKey: string,
): Promise<MWLookup | null> {
	const requestOptions: ApiRequestOptions = {
		method: 'GET',
		url: `/${encodeURIComponent(word)}`,
		mediaType: 'application/json; charset=utf-8',
		query: { key: apiKey },
	};

	let body: unknown;
	try {
		body = await request<unknown>(buildConfig(reference), requestOptions);
	} catch (error) {
		if (error instanceof ApiError) {
			throw error;
		}
		if (error instanceof Error) {
			throw new MerriamWebsterDictAPIError(error.message);
		}
		throw new MerriamWebsterDictAPIError('Unknown error');
	}

	if (typeof body !== 'string') return { reference, body };
	if (/invalid api key/i.test(body)) return null;
	throw new MerriamWebsterDictAPIError(body);
}

/** The refusal as a 401: Merriam-Webster's comes in a 200, which reads as a reply. */
function keyRefusal(word: string, message: string): ApiError {
	const url = `/${encodeURIComponent(word)}`;
	return new ApiError(
		{ method: 'GET', url },
		{
			url,
			ok: false,
			status: 401,
			statusText: 'Unauthorized',
			body: { error: { message } },
		},
		message,
	);
}

/**
 * Pronunciation audio URL from official `sound.audio`.
 * A Spanish entry's recordings are in a folder of their own.
 * https://dictionaryapi.com/products/json#sec-2.prs
 */
export function buildAudioUrl(filename: string, spanish = false): string {
	let subdirectory: string;
	if (filename.startsWith('bix')) {
		subdirectory = 'bix';
	} else if (filename.startsWith('gg')) {
		subdirectory = 'gg';
	} else if (/^[^a-zA-Z]/.test(filename)) {
		subdirectory = 'number';
	} else {
		subdirectory = filename[0] as string;
	}
	return `https://media.merriam-webster.com/audio/prons/${spanish ? 'es/me' : 'en/us'}/mp3/${subdirectory}/${filename}.mp3`;
}

/** Official `et` is `[["text", "..."], ...]`. */
export function etymologyTexts(et: unknown): string[] {
	if (!Array.isArray(et)) {
		return [];
	}
	const texts: string[] = [];
	for (const item of et) {
		if (
			Array.isArray(item) &&
			item[0] === 'text' &&
			typeof item[1] === 'string'
		) {
			texts.push(item[1]);
		}
	}
	return texts;
}
