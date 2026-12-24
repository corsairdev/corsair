import { WordAPIError } from '../client';
import type { WordDocument } from '../docx';
import { DocxFormatError } from '../docx';
import type { DocumentTarget } from '../drive';
import { openDocument, saveDocument } from '../drive';
import type { DocumentRef } from './types';

export function targetOf(input: DocumentTarget): DocumentTarget {
	return {
		...(input.itemId !== undefined ? { itemId: input.itemId } : {}),
		...(input.path !== undefined ? { path: input.path } : {}),
		...(input.url !== undefined ? { url: input.url } : {}),
		...(input.driveId !== undefined ? { driveId: input.driveId } : {}),
	};
}

/** Our own refusals (a block out of range, a damaged file) as plugin errors with their message. */
// unknown: a catch clause can hold anything; only DocxFormatError is changed.
export function asPluginError(error: unknown): unknown {
	if (error instanceof DocxFormatError)
		return new WordAPIError(error.message, 'document');
	return error;
}

/**
 * Downloads a document, runs `change` on it and saves it back when it
 * changed. `change` returns its result and whether anything changed.
 */
export async function editDocument<R>(
	token: string,
	input: DocumentTarget & { eTag?: string },
	change: (
		doc: WordDocument,
		ref: DocumentRef,
	) =>
		| { result: R; changed: boolean }
		| Promise<{ result: R; changed: boolean }>,
): Promise<R & { document: DocumentRef; changed: boolean }> {
	try {
		const { ref, doc } = await openDocument(token, targetOf(input), input.eTag);
		const { result, changed } = await change(doc, ref);
		const document = changed ? await saveDocument(token, ref, doc.save()) : ref;
		return { ...result, document, changed };
	} catch (error) {
		throw asPluginError(error);
	}
}
