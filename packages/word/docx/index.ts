import { WordDocument } from './document';
import { MarkdownWriter } from './markdown';
import { blankDocument } from './template';
import { wEl } from './xml';

export type { CommentView } from './comments';
export { addComment, listComments } from './comments';
export type { Block, BlockView, FindOptions, Position } from './document';
export { MAX_TEXT_GROWTH, run, WordDocument } from './document';
export { MarkdownWriter } from './markdown';
export { DOCX_MIME, DocxPackage, MAX_DOCX_BYTES } from './package';
export { DocxFormatError } from './xml';

/** A new .docx with `markdown` as its content. */
export function createDocument(markdown: string, title?: string): Uint8Array {
	const doc = new WordDocument(blankDocument(title));
	const nodes = new MarkdownWriter(doc).blocks(markdown);
	doc.insertNodes(nodes.length > 0 ? nodes : [wEl(doc.xml, 'p')], {
		at: 'end',
	});
	return doc.save();
}
export { cellsOf, paragraphText } from './text';
export { childElements, insertAfter } from './xml';
