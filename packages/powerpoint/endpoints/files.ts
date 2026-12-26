import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { PowerPointEndpoints } from '..';
import { PowerPointAPIError } from '../client';
import { Deck, MAX_PPTX_BYTES, PPTX_MIME } from '../pptx';
import { applyEdits, asPluginError, picturesOfEdits } from './apply';
import { buildDeck } from './presentations';
import { commentsOf, readDeck } from './read';
import type { PowerPointEndpointInputs } from './types';

// Presentations that are not in anyone's OneDrive: one the person attached,
// or one another app returned. Nothing here calls Microsoft, so index.ts
// gives these operations no token, and nothing is logged to an account.

async function openFile(input: PowerPointEndpointInputs['filesRead']['file']) {
	const file = await resolveFileInput(input, {
		maxBytes: MAX_PPTX_BYTES,
		fallbackName: 'presentation.pptx',
	});
	return {
		deck: Deck.open(file.bytes),
		bytes: file.bytes,
		filename: pptxName(file.filename),
	};
}

const pptxName = (name: string) =>
	/\.pptx$/i.test(name) ? name : `${name}.pptx`;

function fileOutput(bytes: Uint8Array, filename: string) {
	const file = toFileOutput(bytes, PPTX_MIME, {
		filename,
		// Without a host's file store the presentation comes back inline.
		maxBytes: MAX_PPTX_BYTES,
	});
	// The new deck exists nowhere else, so one that can't be handed over is a failure.
	if (file.contentOmitted) {
		throw new PowerPointAPIError(
			`The presentation was made (${bytes.byteLength} bytes) but could not be stored or returned. Try again.`,
			'not_delivered',
		);
	}
	return file;
}

export const read: PowerPointEndpoints['filesRead'] = async (_ctx, input) => {
	try {
		const { deck, filename } = await openFile(input.file);
		return {
			filename,
			...readDeck(deck, input),
			comments: commentsOf(deck, input),
		};
	} catch (error) {
		throw asPluginError(error);
	}
};

export const create: PowerPointEndpoints['filesCreate'] = async (
	_ctx,
	input,
) => {
	const { bytes, ...crowded } = await buildDeck(input);
	return {
		file: fileOutput(bytes, pptxName(input.filename ?? 'presentation.pptx')),
		...crowded,
	};
};

export const edit: PowerPointEndpoints['filesEdit'] = async (_ctx, input) => {
	try {
		const pictures = await picturesOfEdits(input.edits);
		const { deck, bytes, filename } = await openFile(input.file);
		const results = applyEdits(deck, input.edits, pictures, 'Corsair');
		const changed = results.some((r) => r.changed);
		// Read before the file is handed over: a failure here must not leave one behind.
		const unfilled = deck.placeholders();
		return {
			file: fileOutput(
				changed ? deck.save() : bytes,
				input.filename ? pptxName(input.filename) : filename,
			),
			changed,
			results,
			unfilled,
		};
	} catch (error) {
		throw asPluginError(error);
	}
};
