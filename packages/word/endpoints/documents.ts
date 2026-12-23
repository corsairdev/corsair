import { logEventFromContext } from 'corsair/core';
import { resolveFileInput, toFileOutput } from 'corsair/http';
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
	openDocument,
	resolveDocument,
} from '../drive';
import { asPluginError, editDocument, targetOf } from './edit';

const DEFAULT_MAX_BLOCKS = 200;

export const list: WordEndpoints['documentsList'] = async (ctx, input) => {
	const result = await listDocuments(ctx.key, input);
	await logEventFromContext(
		ctx,
		'word.documents.list',
		{ query: input.query, folder: input.folder },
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
		// Refuse anything that is not a Word document before it lands in the drive.
		WordDocument.open(file.bytes);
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
		file: toFileOutput(bytes, DOCX_MIME, { filename: ref.name }),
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

/** The placeholder names written as {{ name }} in the document, with each way it is spelled. */
function placeholderForms(doc: WordDocument): Map<string, Set<string>> {
	const forms = new Map<string, Set<string>>();
	for (const name of doc.placeholders()) forms.set(name, new Set());
	const text = doc
		.blocks()
		.map((b) => {
			const v = doc.view(b);
			return v.type === 'paragraph' ? v.text : v.rows.flat().join('\n');
		})
		.join('\n');
	const scan = (source: string) => {
		for (const m of source.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)) {
			if (m[1]) forms.get(m[1])?.add(m[0]);
		}
	};
	scan(text);
	for (const part of doc.headerFooterParts())
		scan(doc.pkg.xml(part).documentElement?.textContent ?? '');
	for (const [name, set] of forms) if (set.size === 0) set.add(`{{${name}}}`);
	return forms;
}

export const fillTemplate: WordEndpoints['documentsFillTemplate'] = async (
	ctx,
	input,
) => {
	const fill = (doc: WordDocument) => {
		const forms = placeholderForms(doc);
		const filled: Record<string, number> = {};
		const notFound: string[] = [];
		for (const [name, value] of Object.entries(input.values)) {
			const spellings = forms.get(name.trim());
			if (!spellings) {
				notFound.push(name);
				continue;
			}
			let n = 0;
			for (const raw of spellings) n += doc.replaceText(raw, value);
			filled[name] = n;
			if (n === 0) notFound.push(name);
		}
		return { filled, notFound, unfilled: doc.placeholders() };
	};

	try {
		if (input.saveAs) {
			// Fill a copy and keep the template unchanged.
			const { doc } = await openDocument(ctx.key, targetOf(input), input.eTag);
			const result = fill(doc);
			const document = await createFile(
				ctx.key,
				{
					path: input.saveAs.path,
					conflictBehavior: input.saveAs.conflictBehavior,
					...(input.driveId ? { driveId: input.driveId } : {}),
				},
				doc.save(),
			);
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
			const runs = new MarkdownWriter(doc, doc.firstRunProperties(p)).inline(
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
