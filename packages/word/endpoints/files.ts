import type { Element } from '@xmldom/xmldom';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { WordEndpoints } from '..';
import { WordAPIError } from '../client';
import {
	createDocument,
	DOCX_MIME,
	listComments,
	MAX_DOCX_BYTES,
	MAX_TEXT_GROWTH,
	WordDocument,
} from '../docx';
import { asPluginError } from './edit';
import type { Edited } from './edits';
import * as edits from './edits';
import type { FileEdit, FileEditResult, FilesReadInput } from './types';

// Word files that are not in anyone's OneDrive: one the person attached, or
// one another app returned. Nothing here calls Microsoft, so index.ts gives
// these operations no token, and nothing is logged to a Word account.

const DEFAULT_MAX_BLOCKS = 200;

async function openFile(input: FilesReadInput['file']) {
	const file = await resolveFileInput(input, {
		maxBytes: MAX_DOCX_BYTES,
		fallbackName: 'document.docx',
	});
	const doc = WordDocument.open(file.bytes);
	return { doc, bytes: file.bytes, filename: docxName(file.filename) };
}

const docxName = (name: string) =>
	/\.docx$/i.test(name) ? name : `${name}.docx`;

function fileOutput(bytes: Uint8Array, filename: string) {
	const file = toFileOutput(bytes, DOCX_MIME, {
		filename,
		// Without a host's file store the document comes back inline.
		maxBytes: MAX_DOCX_BYTES,
	});
	// The new document exists nowhere else, so one that can't be handed over is a failure.
	if (file.contentOmitted) {
		throw new WordAPIError(
			`The document was made (${bytes.byteLength} bytes) but could not be stored or returned. Try again.`,
			'not_delivered',
		);
	}
	return file;
}

export const read: WordEndpoints['filesRead'] = async (_ctx, input) => {
	try {
		const { doc, filename } = await openFile(input.file);
		const blocks = doc.blocks();
		const from = input.fromBlock ?? 0;
		const to = from + (input.maxBlocks ?? DEFAULT_MAX_BLOCKS);
		return {
			filename,
			totalBlocks: blocks.length,
			blocks: blocks.slice(from, to).map((b) => doc.view(b)),
			...(to < blocks.length ? { nextBlock: to } : {}),
			comments: listComments(doc),
			placeholders: doc.placeholders(),
		};
	} catch (error) {
		throw asPluginError(error);
	}
};

export const create: WordEndpoints['filesCreate'] = async (_ctx, input) => {
	try {
		return {
			file: fileOutput(
				createDocument(input.markdown, input.title),
				docxName(input.filename ?? 'document.docx'),
			),
		};
	} catch (error) {
		throw asPluginError(error);
	}
};

/** Characters an edit put into the document, at most. */
function addedText(edit: FileEdit, result: object): number {
	switch (edit.action) {
		case 'replaceText': {
			const times = 'replaced' in result ? Number(result.replaced) : 0;
			return times * Math.max(0, edit.replace.length - edit.find.length);
		}
		case 'fillTemplate': {
			const filled =
				'filled' in result ? Object.entries(result.filled as object) : [];
			return filled.reduce(
				(sum, [name, times]) =>
					sum + Number(times) * (edit.values[name]?.length ?? 0),
				0,
			);
		}
		case 'insertContent':
			return edit.markdown.length;
		default:
			return 0;
	}
}

/**
 * Applies edits in order. Every block number means the document as it was
 * given, so an insert or a delete never shifts the numbers the edits after
 * it use.
 */
function applyEdits(doc: WordDocument, list: FileEdit[]): FileEditResult[] {
	const given = doc.blocks();
	/** Where the last insert at a place ended, so inserts there stay in the order written. */
	const inserted = new Map<number | 'start', Element>();

	/** Whether the edit at hand uses a block that earlier edits moved. */
	let moved = false;

	const indexOf = (el: Element) => doc.blocks().findIndex((b) => b.el === el);
	const now = (block: number): number => {
		const found = given[block];
		if (!found) {
			throw new WordAPIError(
				`There is no block ${block}: the document has ${given.length} (0 to ${given.length - 1}).`,
				'invalid',
			);
		}
		const index = indexOf(found.el);
		if (index < 0) {
			throw new WordAPIError(
				`An earlier edit in this list deleted block ${block}.`,
				'invalid',
			);
		}
		if (index !== block) moved = true;
		return index;
	};

	const insert = (
		edit: Extract<FileEdit, { action: 'insertContent' }>,
	): Edited<{ inserted: number }> => {
		const place = edits.positionOf(edit);
		const key =
			'after' in place
				? place.after
				: 'at' in place && place.at === 'start'
					? 'start'
					: undefined;
		// Looked up first, so a block that is gone is refused after another insert there too.
		const asked =
			'after' in place
				? { after: now(place.after) }
				: 'before' in place
					? { before: now(place.before) }
					: place;
		const last = key === undefined ? undefined : inserted.get(key);
		const at = last ? { after: indexOf(last) } : asked;
		const nodes = edits.insertMarkdown(doc, edit.markdown, at);
		if (key !== undefined) {
			const added = new Set(nodes);
			const end = doc.blocks().findLast((b) => added.has(b.el));
			if (end) inserted.set(key, end.el);
		}
		return { result: { inserted: nodes.length }, changed: nodes.length > 0 };
	};

	const remove = (
		edit: Extract<FileEdit, { action: 'deleteBlocks' }>,
	): Edited<{ deleted: number }> => {
		const to = edit.toBlock ?? edit.fromBlock;
		const range = { fromBlock: now(edit.fromBlock), toBlock: now(to) };
		const held = given.slice(edit.fromBlock, to + 1);
		const found = doc.blocks().slice(range.fromBlock, range.toBlock + 1);
		// Block by block: one added and one deleted would leave the length the same.
		if (
			found.length !== held.length ||
			found.some((b, i) => b.el !== held[i]?.el)
		) {
			throw new WordAPIError(
				'An earlier edit in this list added or deleted blocks inside that range. Put this delete before it.',
				'invalid',
			);
		}
		return edits.deleteBlocks(doc, range);
	};

	const apply = (edit: FileEdit): Edited<object> => {
		switch (edit.action) {
			case 'replaceText':
				return edits.replaceText(doc, edit);
			case 'fillTemplate': {
				const { result, changed } = edits.fillTemplate(doc, edit);
				return {
					result: { filled: result.filled, notFound: result.notFound },
					changed,
				};
			}
			case 'insertContent':
				return insert(edit);
			case 'updateParagraph':
				return edits.updateParagraph(doc, { ...edit, block: now(edit.block) });
			case 'deleteBlocks':
				return remove(edit);
			case 'updateCell':
				return edits.updateCell(doc, { ...edit, table: now(edit.table) });
			case 'addRows':
				return edits.addRows(doc, { ...edit, table: now(edit.table) });
			case 'deleteRows':
				return edits.deleteRows(doc, { ...edit, table: now(edit.table) });
			case 'addComment':
				return edits.comment(
					doc,
					{ ...edit, block: now(edit.block) },
					edit.author ?? 'Corsair',
				);
		}
	};

	let grown = 0;
	return list.map((edit, i) => {
		moved = false;
		try {
			const { result, changed } = apply(edit);
			// The engine limits one edit. A list of them shares one limit too, so
			// that 200 edits can't fill the memory before the document is saved.
			grown += addedText(edit, result);
			if (grown > MAX_TEXT_GROWTH) {
				throw new WordAPIError(
					`These edits together add more than ${MAX_TEXT_GROWTH} characters. Split them over several calls.`,
					'too_large',
				);
			}
			return { action: edit.action, changed, ...result };
		} catch (error) {
			const known = asPluginError(error);
			if (!(known instanceof WordAPIError)) throw error;
			// The engine names blocks by where they are now, not by the caller's number.
			const note =
				moved && /\bblock \d/i.test(known.message)
					? ' (That number counts the blocks earlier edits added or deleted.)'
					: '';
			throw new WordAPIError(
				`Edit ${i + 1} (${edit.action}) failed, so no file was made. ${known.message}${note}`,
				known.code,
			);
		}
	});
}

export const edit: WordEndpoints['filesEdit'] = async (_ctx, input) => {
	try {
		const { doc, bytes, filename } = await openFile(input.file);
		const results = applyEdits(doc, input.edits);
		const changed = results.some((r) => r.changed);
		// Read before the file is handed over: a failure here must not leave one behind.
		const unfilled = doc.placeholders();
		return {
			file: fileOutput(
				changed ? doc.save() : bytes,
				input.filename ? docxName(input.filename) : filename,
			),
			changed,
			results,
			unfilled,
		};
	} catch (error) {
		throw asPluginError(error);
	}
};
