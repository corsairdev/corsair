import { logEventFromContext } from 'corsair/core';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { WordEndpoints } from '..';
import { WordAPIError } from '../client';
import type { Position } from '../docx';
import {
	createDocument,
	DOCX_MIME,
	MAX_DOCX_BYTES,
	MarkdownWriter,
	WordDocument,
} from '../docx';
import {
	createFile,
	downloadDocument,
	listDocuments,
	MAX_DOWNLOAD_BYTES,
	openDocument,
	replaceItem,
	resolveDocument,
} from '../drive';
import { asPluginError, editDocument, targetOf } from './edit';
import type { DocumentRef } from './types';

const DEFAULT_MAX_BLOCKS = 200;

export const list: WordEndpoints['documentsList'] = async (ctx, input) => {
	const result = await listDocuments(ctx.key, input);
	await logEventFromContext(
		ctx,
		'word.documents.list',
		{ search: input.query !== undefined },
		'completed',
	);
	return result;
};

export const read: WordEndpoints['documentsRead'] = async (ctx, input) => {
	try {
		const { ref, doc } = await openDocument(ctx.key, targetOf(input));
		const blocks = doc.blocks();
		const from = input.fromBlock ?? 0;
		const max = input.maxBlocks ?? DEFAULT_MAX_BLOCKS;
		const page = blocks.slice(from, from + max).map((b) => doc.view(b));
		const next = from + max < blocks.length ? from + max : undefined;
		await logEventFromContext(
			ctx,
			'word.documents.read',
			{ id: ref.id },
			'completed',
		);
		return {
			document: ref,
			totalBlocks: blocks.length,
			blocks: page,
			...(next !== undefined ? { nextBlock: next } : {}),
			comments: countComments(doc),
			placeholders: doc.placeholders(),
		};
	} catch (error) {
		throw asPluginError(error);
	}
};

function countComments(doc: WordDocument): number {
	const part = doc.pkg.relatedPart(
		doc.pkg.mainPart,
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments',
	);
	if (!part || !doc.pkg.has(part)) return 0;
	const root = doc.pkg.xml(part).documentElement;
	if (!root) return 0;
	let n = 0;
	for (let c = root.firstChild; c; c = c.nextSibling) {
		if (
			c.nodeType === 1 &&
			(c as { localName?: string }).localName === 'comment'
		)
			n += 1;
	}
	return n;
}

export const create: WordEndpoints['documentsCreate'] = async (ctx, input) => {
	const bytes = createDocument(input.markdown ?? '', input.title);
	const ref = await createFile(ctx.key, input, bytes);
	await logEventFromContext(
		ctx,
		'word.documents.create',
		{ id: ref.id },
		'completed',
	);
	return ref;
};

export const upload: WordEndpoints['documentsUpload'] = async (ctx, input) => {
	const file = await resolveFileInput(input.file, {
		maxBytes: MAX_DOCX_BYTES,
		fallbackName: 'document.docx',
	});
	try {
		// Refuse anything that is not a readable Word document before it lands in the drive.
		WordDocument.open(file.bytes).blocks();
	} catch (error) {
		throw asPluginError(error);
	}
	const ref = await createFile(ctx.key, input, file.bytes);
	await logEventFromContext(
		ctx,
		'word.documents.upload',
		{ id: ref.id },
		'completed',
	);
	return ref;
};

export const download: WordEndpoints['documentsDownload'] = async (
	ctx,
	input,
) => {
	const ref = await resolveDocument(ctx.key, targetOf(input));
	const { bytes } = await downloadDocument(ctx.key, ref);
	await logEventFromContext(
		ctx,
		'word.documents.download',
		{ id: ref.id },
		'completed',
	);
	return {
		document: ref,
		file: toFileOutput(bytes, DOCX_MIME, {
			filename: ref.name,
			// Without a host's file store, a file up to the download limit still comes back inline.
			maxBytes: MAX_DOWNLOAD_BYTES,
		}),
	};
};

export const exportPdf: WordEndpoints['documentsExportPdf'] = async (
	ctx,
	input,
) => {
	const ref = await resolveDocument(ctx.key, targetOf(input));
	const { bytes } = await downloadDocument(ctx.key, ref, 'pdf');
	await logEventFromContext(
		ctx,
		'word.documents.exportPdf',
		{ id: ref.id },
		'completed',
	);
	return {
		document: ref,
		file: toFileOutput(bytes, 'application/pdf', {
			filename: ref.name.replace(/\.docx$/i, '') + '.pdf',
			maxBytes: MAX_DOWNLOAD_BYTES,
		}),
	};
};

export const replaceText: WordEndpoints['documentsReplaceText'] = async (
	ctx,
	input,
) => {
	const result = await editDocument(ctx.key, input, (doc) => {
		const replaced = doc.replaceText(input.find, input.replace, {
			matchCase: input.matchCase,
			wholeWord: input.wholeWord,
			headersAndFooters: input.headersAndFooters,
		});
		return { result: { replaced }, changed: replaced > 0 };
	});
	await logEventFromContext(
		ctx,
		'word.documents.replaceText',
		{ id: result.document.id, replaced: result.replaced },
		'completed',
	);
	return result;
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
	input: {
		saveAs?: { path: string; conflictBehavior?: 'fail' | 'rename' | 'replace' };
		driveId?: string;
	},
	bytes: Uint8Array,
): Promise<DocumentRef> {
	const saveAs = input.saveAs as {
		path: string;
		conflictBehavior?: 'fail' | 'rename' | 'replace';
	};
	const drive = input.driveId ? { driveId: input.driveId } : {};
	if (saveAs.conflictBehavior !== 'replace') {
		return createFile(
			token,
			{
				path: saveAs.path,
				conflictBehavior: saveAs.conflictBehavior,
				...drive,
			},
			bytes,
		);
	}
	const path = /\.docx$/i.test(saveAs.path)
		? saveAs.path
		: `${saveAs.path}.docx`;
	let existing: DocumentRef | null = null;
	try {
		existing = await resolveDocument(token, { path, ...drive });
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
		throw new WordAPIError(
			'saveAs points at the template itself. Pick another path, or leave saveAs out to fill the document in place.',
			'invalid',
		);
	}
	if (!existing.eTag) {
		throw new WordAPIError(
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

export const fillTemplate: WordEndpoints['documentsFillTemplate'] = async (
	ctx,
	input,
) => {
	const fill = (doc: WordDocument) => {
		const { filled, notFound } = doc.fillPlaceholders(input.values);
		return { filled, notFound, unfilled: doc.placeholders() };
	};

	try {
		if (input.saveAs) {
			// Fill a copy and keep the template unchanged.
			const { ref, doc } = await openDocument(
				ctx.key,
				targetOf(input),
				input.eTag,
			);
			const result = fill(doc);
			if (Object.keys(result.filled).length === 0) {
				throw new WordAPIError(
					`None of the values matched a placeholder, so no copy was made. The document has ${doc.placeholders().length} placeholder(s); documents.read lists them.`,
					'invalid',
				);
			}
			const document = await saveCopy(ctx.key, ref.id, input, doc.save());
			await logEventFromContext(
				ctx,
				'word.documents.fillTemplate',
				{ id: document.id },
				'completed',
			);
			return { ...result, document, changed: true };
		}
		const result = await editDocument(ctx.key, input, (doc) => {
			const r = fill(doc);
			return { result: r, changed: Object.values(r.filled).some((n) => n > 0) };
		});
		await logEventFromContext(
			ctx,
			'word.documents.fillTemplate',
			{ id: result.document.id },
			'completed',
		);
		return result;
	} catch (error) {
		throw asPluginError(error);
	}
};

function positionOf(input: {
	position?: 'start' | 'end' | 'after' | 'before';
	block?: number;
}): Position {
	const position = input.position ?? 'end';
	if (position === 'start' || position === 'end') return { at: position };
	if (input.block === undefined) {
		throw new WordAPIError(`position ${position} needs block.`, 'invalid');
	}
	return position === 'after'
		? { after: input.block }
		: { before: input.block };
}

export const insertContent: WordEndpoints['documentsInsertContent'] = async (
	ctx,
	input,
) => {
	const position = positionOf(input);
	const result = await editDocument(ctx.key, input, (doc) => {
		const nodes = new MarkdownWriter(doc).blocks(input.markdown);
		if (nodes.length === 0)
			return { result: { inserted: 0, firstBlock: -1 }, changed: false };
		doc.insertNodes(nodes, position);
		const first = nodes[0];
		const firstBlock = doc.blocks().findIndex((b) => b.el === first);
		return { result: { inserted: nodes.length, firstBlock }, changed: true };
	});
	await logEventFromContext(
		ctx,
		'word.documents.insertContent',
		{ id: result.document.id },
		'completed',
	);
	return result;
};

export const updateParagraph: WordEndpoints['documentsUpdateParagraph'] =
	async (ctx, input) => {
		const result = await editDocument(ctx.key, input, (doc) => {
			const p = doc.paragraph(input.block);
			const runs = new MarkdownWriter(doc, doc.baseRunProperties(p)).inline(
				input.text,
			);
			doc.replaceParagraphContent(p, runs);
			return { result: {}, changed: true };
		});
		await logEventFromContext(
			ctx,
			'word.documents.updateParagraph',
			{ id: result.document.id },
			'completed',
		);
		return result;
	};

export const deleteBlocks: WordEndpoints['documentsDeleteBlocks'] = async (
	ctx,
	input,
) => {
	const result = await editDocument(ctx.key, input, (doc) => {
		const deleted = doc.deleteBlocks(
			input.fromBlock,
			input.toBlock ?? input.fromBlock,
		);
		return { result: { deleted }, changed: true };
	});
	await logEventFromContext(
		ctx,
		'word.documents.deleteBlocks',
		{ id: result.document.id },
		'completed',
	);
	return result;
};
