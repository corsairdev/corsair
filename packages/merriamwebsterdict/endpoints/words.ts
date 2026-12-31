import { logEventFromContext } from 'corsair/core';
import {
	buildAudioUrl,
	etymologyTexts,
	lookupWord,
	referenceName,
} from '../client';
import type { MerriamWebsterDictEndpoints } from '../index';
import type { MerriamWebsterDictEntry, MWRawEntry } from './types';
import {
	MerriamWebsterDictEndpointInputSchemas,
	MerriamWebsterDictEndpointOutputSchemas,
	MWLookupResponseSchema,
} from './types';

function toMerriamWebsterDictEntry(entry: MWRawEntry): MerriamWebsterDictEntry {
	const pronunciation = entry.hwi?.prs?.[0];
	const etymology = etymologyTexts(entry.et);
	const some = (lists: string[][] | undefined) =>
		lists?.length ? lists : undefined;
	return {
		id: entry.meta.id,
		headword: entry.hwi?.hw ?? entry.meta.id,
		partOfSpeech: entry.fl,
		pronunciation: pronunciation?.mw ?? pronunciation?.ipa,
		audioUrl: pronunciation?.sound
			? buildAudioUrl(pronunciation.sound.audio, entry.meta.lang === 'es')
			: undefined,
		shortDefinitions: entry.shortdef,
		synonyms: some(entry.meta.syns),
		antonyms: some(entry.meta.ants),
		language: entry.meta.lang,
		etymology: etymology.length > 0 ? etymology : undefined,
		stems: entry.meta.stems,
		offensive: entry.meta.offensive,
	};
}

async function cacheEntries(
	ctx: Parameters<MerriamWebsterDictEndpoints['wordsGet']>[0],
	reference: string,
	rawEntries: MWRawEntry[],
	mapped: MerriamWebsterDictEntry[],
): Promise<void> {
	if (!ctx.db?.entries) {
		return;
	}
	for (let i = 0; i < rawEntries.length; i++) {
		const raw = rawEntries[i]!;
		const mappedEntry = mapped[i]!;
		const entityId = `${reference}:${raw.meta.uuid ?? raw.meta.id}`;
		try {
			await ctx.db.entries.upsertByEntityId(entityId, {
				id: raw.meta.id,
				uuid: raw.meta.uuid,
				src: raw.meta.src,
				section: raw.meta.section,
				stems: raw.meta.stems,
				offensive: raw.meta.offensive,
				hw: mappedEntry.headword,
				fl: raw.fl,
				shortdef: raw.shortdef,
				et: mappedEntry.etymology,
				date: raw.date,
				mw: mappedEntry.pronunciation,
				audioUrl: mappedEntry.audioUrl,
				captured_at: new Date(),
			});
		} catch (error) {
			console.warn(
				`[merriamwebsterdict] Failed to cache entry ${entityId}:`,
				error,
			);
		}
	}
}

export const get: MerriamWebsterDictEndpoints['wordsGet'] = async (
	ctx,
	rawInput,
) => {
	const input = MerriamWebsterDictEndpointInputSchemas.wordsGet.parse(rawInput);
	const { reference, body } = await lookupWord(
		input.word,
		ctx.key,
		ctx.options.reference,
	);
	const parsed = MWLookupResponseSchema.parse(body);

	const suggestions = parsed.filter(
		(item): item is string => typeof item === 'string',
	);
	const rawEntries = parsed.filter(
		(item): item is MWRawEntry => typeof item !== 'string',
	);
	const entries = rawEntries.map(toMerriamWebsterDictEntry);

	await cacheEntries(ctx, reference, rawEntries, entries);

	await logEventFromContext(
		ctx,
		'merriamwebsterdict.words.get',
		{ word: input.word },
		'completed',
	);

	return MerriamWebsterDictEndpointOutputSchemas.wordsGet.parse({
		found: entries.length > 0,
		dictionary: referenceName(reference),
		entries,
		suggestions,
	});
};
