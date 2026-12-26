import { logEventFromContext } from 'corsair/core';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { PowerPointEndpoints } from '..';
import { PowerPointAPIError } from '../client';
import {
	createFile,
	downloadPresentation,
	filePath,
	listPresentations,
	MAX_DOWNLOAD_BYTES,
	openPresentation,
	replaceItem,
	resolvePresentation,
} from '../drive';
import { createDeck, Deck, MAX_PPTX_BYTES, PPTX_MIME } from '../pptx';
import { applyEdits, asPluginError, picturesOfSlides, slidesOf } from './apply';
import { editPresentation, targetOf } from './edit';
import { allComments, readDeck } from './read';
import type { DeckInput, PresentationRef } from './types';

export const list: PowerPointEndpoints['presentationsList'] = async (
	ctx,
	input,
) => {
	const result = await listPresentations(ctx.key, input);
	await logEventFromContext(
		ctx,
		'powerpoint.presentations.list',
		{ search: input.query !== undefined },
		'completed',
	);
	return result;
};

export const read: PowerPointEndpoints['presentationsRead'] = async (
	ctx,
	input,
) => {
	try {
		const { ref, deck } = await openPresentation(ctx.key, targetOf(input));
		const result = readDeck(deck, input);
		await logEventFromContext(
			ctx,
			'powerpoint.presentations.read',
			{ id: ref.id },
			'completed',
		);
		return { presentation: ref, ...result };
	} catch (error) {
		throw asPluginError(error);
	}
};

/** A new deck's bytes, and the slides whose text is too long. */
export async function buildDeck(input: DeckInput): Promise<{
	bytes: Uint8Array;
	crowdedSlides?: number[];
}> {
	try {
		const pictures = await picturesOfSlides(input.slides);
		const { deck, crowded } = createDeck(slidesOf(input, pictures), {
			title: input.title,
			style: input.style,
		});
		return {
			bytes: deck.save(),
			...(crowded.length > 0 ? { crowdedSlides: crowded } : {}),
		};
	} catch (error) {
		throw asPluginError(error);
	}
}

export const create: PowerPointEndpoints['presentationsCreate'] = async (
	ctx,
	input,
) => {
	const { bytes, ...crowded } = await buildDeck(input);
	const ref = await createFile(ctx.key, input, bytes);
	await logEventFromContext(
		ctx,
		'powerpoint.presentations.create',
		{ id: ref.id },
		'completed',
	);
	return { ...ref, ...crowded };
};

export const upload: PowerPointEndpoints['presentationsUpload'] = async (
	ctx,
	input,
) => {
	const file = await resolveFileInput(input.file, {
		maxBytes: MAX_PPTX_BYTES,
		fallbackName: 'presentation.pptx',
	});
	try {
		// Refuse anything that is not a readable presentation before it lands in the drive.
		Deck.open(file.bytes);
	} catch (error) {
		throw asPluginError(error);
	}
	const ref = await createFile(ctx.key, input, file.bytes);
	await logEventFromContext(
		ctx,
		'powerpoint.presentations.upload',
		{ id: ref.id },
		'completed',
	);
	return ref;
};

export const download: PowerPointEndpoints['presentationsDownload'] = async (
	ctx,
	input,
) => {
	const ref = await resolvePresentation(ctx.key, targetOf(input));
	const { bytes } = await downloadPresentation(ctx.key, ref);
	await logEventFromContext(
		ctx,
		'powerpoint.presentations.download',
		{ id: ref.id },
		'completed',
	);
	return {
		presentation: ref,
		file: toFileOutput(bytes, PPTX_MIME, {
			filename: ref.name,
			// Without a host's file store, a file up to the download limit still comes back inline.
			maxBytes: MAX_DOWNLOAD_BYTES,
		}),
	};
};

export const exportPdf: PowerPointEndpoints['presentationsExportPdf'] = async (
	ctx,
	input,
) => {
	const ref = await resolvePresentation(ctx.key, targetOf(input));
	const { bytes } = await downloadPresentation(ctx.key, ref, 'pdf');
	await logEventFromContext(
		ctx,
		'powerpoint.presentations.exportPdf',
		{ id: ref.id },
		'completed',
	);
	return {
		presentation: ref,
		file: toFileOutput(bytes, 'application/pdf', {
			filename: `${ref.name.replace(/\.pptx$/i, '')}.pdf`,
			maxBytes: MAX_DOWNLOAD_BYTES,
		}),
	};
};

export const edit: PowerPointEndpoints['presentationsEdit'] = async (
	ctx,
	input,
) => {
	const { presentation, changed, results } = await editPresentation(
		ctx.key,
		input,
		input.edits,
	);
	await logEventFromContext(
		ctx,
		'powerpoint.presentations.edit',
		{ id: presentation.id, edits: input.edits.length },
		'completed',
	);
	return { presentation, changed, results };
};

/**
 * Writes the filled copy. With replace, the destination is looked up first
 * and only a 404 counts as "nothing there": an existing file is replaced by
 * its id under If-Match, and the template itself is never the destination,
 * even if it moves to that path while this runs.
 */
async function saveCopy(
	token: string,
	templateId: string,
	saveAs: {
		path: string;
		conflictBehavior?: 'fail' | 'rename' | 'replace';
	},
	driveId: string | undefined,
	bytes: Uint8Array,
): Promise<PresentationRef> {
	const drive = driveId ? { driveId } : {};
	if (saveAs.conflictBehavior !== 'replace')
		return createFile(token, { ...saveAs, ...drive }, bytes);
	const path = filePath(saveAs.path);
	let existing: PresentationRef | null = null;
	try {
		existing = await resolvePresentation(token, { path, ...drive });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
	if (!existing) {
		// Nothing was there: create it, and refuse if something appeared meanwhile.
		return createFile(
			token,
			{ path, conflictBehavior: 'fail', ...drive },
			bytes,
		);
	}
	if (existing.id === templateId) {
		throw new PowerPointAPIError(
			'saveAs points at the template itself. Pick another path, or leave saveAs out to fill the presentation in place.',
			'invalid',
		);
	}
	if (!existing.eTag) {
		throw new PowerPointAPIError(
			'OneDrive gave no version (eTag) for the file at that path, so it was not replaced.',
			'stale',
		);
	}
	return replaceItem(
		token,
		{
			id: existing.id,
			eTag: existing.eTag,
			...(existing.driveId ? { driveId: existing.driveId } : {}),
		},
		bytes,
	);
}

export const fillTemplate: PowerPointEndpoints['presentationsFillTemplate'] =
	async (ctx, input) => {
		const fill = { action: 'fillTemplate', values: input.values } as const;
		const log = (ref: PresentationRef) =>
			logEventFromContext(
				ctx,
				'powerpoint.presentations.fillTemplate',
				{ id: ref.id },
				'completed',
			);
		if (!input.saveAs) {
			const { presentation, results, extra } = await editPresentation(
				ctx.key,
				input,
				[fill],
				(deck) => deck.placeholders(),
			);
			await log(presentation);
			return {
				presentation,
				...withoutAction(results[0]),
				unfilled: extra ?? [],
			};
		}
		try {
			// Fill a copy and keep the template unchanged.
			const { ref, deck } = await openPresentation(
				ctx.key,
				targetOf(input),
				input.eTag,
			);
			const [result] = applyEdits(deck, [fill], new Map(), '');
			const unfilled = deck.placeholders();
			if (!result?.changed) {
				throw new PowerPointAPIError(
					`None of the values matched a placeholder, so no copy was made. The presentation has ${unfilled.length} placeholder(s); presentations.read lists them.`,
					'invalid',
				);
			}
			const presentation = await saveCopy(
				ctx.key,
				ref.id,
				input.saveAs,
				input.driveId,
				deck.save(),
			);
			await log(presentation);
			return { presentation, ...withoutAction(result), unfilled };
		} catch (error) {
			throw asPluginError(error);
		}
	};

function withoutAction<T extends { action: string; changed: boolean }>(
	result: T | undefined,
): Omit<T, 'action'> | { changed: boolean } {
	if (!result) return { changed: false };
	const { action: _action, ...rest } = result;
	return rest;
}

export const listComments: PowerPointEndpoints['commentsList'] = async (
	ctx,
	input,
) => {
	try {
		const { ref, deck } = await openPresentation(ctx.key, targetOf(input));
		const comments = allComments(deck);
		await logEventFromContext(
			ctx,
			'powerpoint.comments.list',
			{ id: ref.id },
			'completed',
		);
		return { presentation: ref, comments };
	} catch (error) {
		throw asPluginError(error);
	}
};
