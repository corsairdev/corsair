import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import {
	addComment,
	createDocument,
	DocxFormatError,
	listComments,
	MAX_DOCX_BYTES,
	MarkdownWriter,
	WordDocument,
} from './docx';

const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';

/** A minimal .docx as Word lays one out, with the body given as XML. */
function docx(body: string, extra: Record<string, string> = {}): Uint8Array {
	return zipSync({
		'[Content_Types].xml': strToU8(
			'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
		),
		'_rels/.rels': strToU8(
			'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
		),
		'word/document.xml': strToU8(
			`<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="${W}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${body}<w:sectPr/></w:body></w:document>`,
		),
		...Object.fromEntries(
			Object.entries(extra).map(([k, v]) => [k, strToU8(v)]),
		),
	});
}

function partOf(bytes: Uint8Array, name: string): string {
	const part = unzipSync(bytes)[name];
	if (!part) throw new Error(`no ${name}`);
	return strFromU8(part);
}

function texts(doc: WordDocument): string[] {
	return doc.blocks().map((b) => {
		const v = doc.view(b);
		return v.type === 'paragraph' ? v.text : JSON.stringify(v.rows);
	});
}

describe('reading', () => {
	it('numbers paragraphs and tables in reading order, through content controls', () => {
		const doc = WordDocument.open(
			docx(
				'<w:p><w:r><w:t>One</w:t></w:r></w:p>' +
					'<w:sdt><w:sdtContent><w:p><w:r><w:t>Inside a control</w:t></w:r></w:p></w:sdtContent></w:sdt>' +
					'<w:tbl><w:tr><w:tc><w:p><w:r><w:t>A</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>B</w:t></w:r></w:p></w:tc></w:tr></w:tbl>',
			),
		);
		expect(doc.blocks().map((b) => doc.view(b))).toEqual([
			{ index: 0, type: 'paragraph', text: 'One' },
			{ index: 1, type: 'paragraph', text: 'Inside a control' },
			{ index: 2, type: 'table', rows: [['A', 'B']] },
		]);
	});

	it('reads tabs and breaks, and leaves out deleted text and field codes', () => {
		const doc = WordDocument.open(
			docx(
				'<w:p><w:r><w:t>a</w:t><w:tab/><w:t>b</w:t><w:br/><w:t>c</w:t></w:r>' +
					'<w:del><w:r><w:delText>gone</w:delText></w:r></w:del>' +
					'<w:r><w:instrText> PAGE </w:instrText></w:r><w:r><w:t>1</w:t></w:r></w:p>',
			),
		);
		expect(texts(doc)).toEqual(['a\tb\nc1']);
	});

	it('names the style and list of each paragraph from styles.xml and numbering.xml', () => {
		const md = createDocument('# Title\n\n- bullet\n\n1. number');
		const doc = WordDocument.open(md);
		const views = doc.blocks().map((b) => doc.view(b));
		expect(views[0]).toMatchObject({ text: 'Title', style: 'Heading 1' });
		expect(views[1]).toMatchObject({
			text: 'bullet',
			list: { level: 0, ordered: false },
		});
		expect(views[2]).toMatchObject({
			text: 'number',
			list: { level: 0, ordered: true },
		});
	});

	it('finds {{placeholders}} in the body and in headers', () => {
		const header = `<?xml version="1.0"?><w:hdr xmlns:w="${W}"><w:p><w:r><w:t>{{company}}</w:t></w:r></w:p></w:hdr>`;
		const bytes = docx('<w:p><w:r><w:t>Dear {{ name }},</w:t></w:r></w:p>', {
			'word/_rels/document.xml.rels':
				'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/></Relationships>',
			'word/header1.xml': header,
		});
		expect(WordDocument.open(bytes).placeholders().sort()).toEqual([
			'company',
			'name',
		]);
	});
});

describe('replacing text', () => {
	it('replaces a match split across runs and keeps the first run formatting', () => {
		const doc = WordDocument.open(
			docx(
				'<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>{{na</w:t></w:r><w:r><w:t>me}} and more</w:t></w:r></w:p>',
			),
		);
		expect(doc.replaceText('{{name}}', 'Ana')).toBe(1);
		expect(texts(doc)).toEqual(['Ana and more']);
		const xml = partOf(doc.save(), 'word/document.xml');
		expect(xml).toMatch(/<w:b\/><\/w:rPr><w:t>Ana<\/w:t>/);
	});

	it('replaces every match, case-insensitive and whole words when asked', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>cat Cat category CAT</w:t></w:r></w:p>'),
		);
		expect(
			doc.replaceText('cat', 'dog', { matchCase: false, wholeWord: true }),
		).toBe(3);
		expect(texts(doc)).toEqual(['dog dog category dog']);
	});

	it('turns line breaks in the replacement into Word line breaks', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>Address: X</w:t></w:r></w:p>'),
		);
		doc.replaceText('X', '1 Main St\nSpringfield');
		expect(partOf(doc.save(), 'word/document.xml')).toContain(
			'<w:t>Address: 1 Main St</w:t><w:br/><w:t>Springfield</w:t>',
		);
	});

	it('leaves alone a match that crosses a tab', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>a</w:t><w:tab/><w:t>b</w:t></w:r></w:p>'),
		);
		expect(doc.replaceText('a\tb', 'x')).toBe(0);
	});

	it('keeps leading and trailing spaces of edited text', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>Hello NAME</w:t></w:r></w:p>'),
		);
		doc.replaceText('NAME', ' ');
		expect(partOf(doc.save(), 'word/document.xml')).toContain(
			'xml:space="preserve"',
		);
	});

	it('replaces in headers and footers unless told not to', () => {
		const bytes = docx('<w:p><w:r><w:t>body ACME</w:t></w:r></w:p>', {
			'word/_rels/document.xml.rels':
				'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/></Relationships>',
			'word/footer1.xml': `<?xml version="1.0"?><w:ftr xmlns:w="${W}"><w:p><w:r><w:t>ACME Ltd</w:t></w:r></w:p></w:ftr>`,
		});
		expect(
			WordDocument.open(bytes).replaceText('ACME', 'Acme', {
				headersAndFooters: false,
			}),
		).toBe(1);
		const doc = WordDocument.open(bytes);
		expect(doc.replaceText('ACME', 'Acme')).toBe(2);
		expect(partOf(doc.save(), 'word/footer1.xml')).toContain('Acme Ltd');
	});

	it('refuses an empty search', () => {
		const doc = WordDocument.open(docx('<w:p/>'));
		expect(() => doc.replaceText('', 'x')).toThrow(DocxFormatError);
	});
});

describe('writing Markdown', () => {
	it('creates a document with headings, lists, a table, a link and a quote', () => {
		const bytes = createDocument(
			'# Report\n\nRevenue **grew** *fast*, see [site](https://corsair.dev).\n\n- a\n  - b\n\n| x | y |\n|---|--:|\n| 1 | 2 |\n\n> quoted',
			'Report',
		);
		const doc = WordDocument.open(bytes);
		expect(texts(doc)).toEqual([
			'Report',
			'Revenue grew fast, see site.',
			'a',
			'b',
			JSON.stringify([
				['x', 'y'],
				['1', '2'],
			]),
			'quoted',
		]);
		const xml = partOf(bytes, 'word/document.xml');
		expect(xml).toContain('<w:hyperlink');
		expect(partOf(bytes, 'word/_rels/document.xml.rels')).toContain(
			'Target="https://corsair.dev" TargetMode="External"',
		);
		expect(partOf(bytes, 'word/numbering.xml')).toContain(
			'w:numFmt w:val="bullet"',
		);
		expect(partOf(bytes, '[Content_Types].xml')).toContain(
			'/word/numbering.xml',
		);
		expect(partOf(bytes, 'docProps/core.xml')).toContain(
			'<dc:title>Report</dc:title>',
		);
	});

	it('keeps run properties in schema order', () => {
		const bytes = createDocument('[**bold link**](https://a.example)');
		const xml = partOf(bytes, 'word/document.xml');
		expect(xml).toMatch(/<w:rStyle w:val="Hyperlink"\/><w:b\/>/);
	});

	it('leaves a link without a scheme as text', () => {
		const xml = partOf(
			createDocument('[here](javascript:alert(1))'),
			'word/document.xml',
		);
		expect(xml).not.toContain('<w:hyperlink');
	});

	it('inserts after a block, and uses the document heading style names', () => {
		const doc = WordDocument.open(createDocument('first\n\nlast'));
		doc.insertNodes(new MarkdownWriter(doc).blocks('## Middle'), { after: 0 });
		expect(texts(doc)).toEqual(['first', 'Middle', 'last']);
		expect(doc.view(doc.block(1))).toMatchObject({ style: 'Heading 2' });
	});

	it('falls back to bold text for a heading when the document has no heading style', () => {
		const doc = WordDocument.open(docx('<w:p><w:r><w:t>x</w:t></w:r></w:p>'));
		doc.insertNodes(new MarkdownWriter(doc).blocks('# Big'), { at: 'start' });
		expect(texts(doc)).toEqual(['Big', 'x']);
		expect(partOf(doc.save(), 'word/document.xml')).toMatch(
			/<w:b\/>.*<w:t>Big<\/w:t>/,
		);
	});

	it('adds numbering.xml with its relationship to a document that had none', () => {
		const doc = WordDocument.open(docx('<w:p/>'));
		doc.insertNodes(new MarkdownWriter(doc).blocks('1. one\n2. two'), {
			at: 'end',
		});
		const out = doc.save();
		expect(partOf(out, 'word/_rels/document.xml.rels')).toContain(
			'numbering.xml',
		);
		expect(partOf(out, 'word/numbering.xml')).toContain(
			'w:numFmt w:val="decimal"',
		);
	});
});

describe('editing blocks and tables', () => {
	it('rewrites a paragraph, keeping its style, bookmarks and the first run look', () => {
		const doc = WordDocument.open(
			docx(
				'<w:p><w:pPr><w:pStyle w:val="Title"/></w:pPr><w:bookmarkStart w:id="1" w:name="top"/><w:r><w:rPr><w:i/></w:rPr><w:t>Old</w:t></w:r><w:bookmarkEnd w:id="1"/></w:p>',
			),
		);
		const p = doc.paragraph(0);
		doc.replaceParagraphContent(
			p,
			new MarkdownWriter(doc, doc.firstRunProperties(p)).inline('New **text**'),
		);
		const xml = partOf(doc.save(), 'word/document.xml');
		expect(texts(doc)).toEqual(['New text']);
		expect(xml).toContain('<w:pStyle w:val="Title"/>');
		expect(xml).toMatch(
			/<w:bookmarkStart[^>]*\/><w:r><w:rPr><w:i\/><\/w:rPr><w:t xml:space="preserve">New <\/w:t>/,
		);
		expect(xml).toContain('<w:bookmarkEnd w:id="1"/>');
	});

	it('deletes blocks and never leaves the body without a paragraph', () => {
		const doc = WordDocument.open(createDocument('a\n\nb\n\nc'));
		expect(doc.deleteBlocks(0, 1)).toBe(2);
		expect(texts(doc)).toEqual(['c']);
		doc.deleteBlocks(0, 0);
		expect(texts(doc)).toEqual(['']);
		expect(() => doc.deleteBlocks(3, 4)).toThrow(/out of range/);
	});

	it('sets a cell text, one paragraph per line', () => {
		const doc = WordDocument.open(
			createDocument('| a | b |\n|---|---|\n| 1 | 2 |'),
		);
		const tbl = doc.table(0);
		doc.setCellText(doc.cell(tbl, 1, 1), 'two\nlines');
		expect(doc.view(doc.block(0))).toEqual({
			index: 0,
			type: 'table',
			rows: [
				['a', 'b'],
				['1', 'two\nlines'],
			],
		});
	});

	it('says which index exists when one is out of range', () => {
		const doc = WordDocument.open(createDocument('| a |\n|---|\n| 1 |'));
		expect(() => doc.cell(doc.table(0), 5, 0)).toThrow(/0 to 1/);
		expect(() => doc.paragraph(0)).toThrow(/table, not a paragraph/);
		expect(() => doc.table(9)).toThrow(/no block 9/);
	});
});

describe('comments', () => {
	it('adds a comment on some text, and reads it back with its anchor', () => {
		const doc = WordDocument.open(
			createDocument('Revenue grew 14% this year.'),
		);
		const id = addComment(doc, {
			paragraph: doc.paragraph(0),
			comment: 'Source?',
			author: 'Ana Silva',
			anchorText: '14%',
		});
		const reopened = WordDocument.open(doc.save());
		expect(listComments(reopened)).toEqual([
			expect.objectContaining({
				id,
				author: 'Ana Silva',
				initials: 'AS',
				text: 'Source?',
				anchorText: '14%',
			}),
		]);
		expect(texts(reopened)).toEqual(['Revenue grew 14% this year.']);
	});

	it('comments on the whole paragraph without anchor text, and gives each comment its own id', () => {
		const doc = WordDocument.open(createDocument('One\n\nTwo'));
		const a = addComment(doc, {
			paragraph: doc.paragraph(0),
			comment: 'first',
			author: 'X',
		});
		const b = addComment(doc, {
			paragraph: doc.paragraph(1),
			comment: 'second',
			author: 'X',
		});
		expect(a).not.toBe(b);
		const comments = listComments(WordDocument.open(doc.save()));
		expect(comments.map((c) => [c.text, c.anchorText])).toEqual([
			['first', 'One'],
			['second', 'Two'],
		]);
	});

	it('refuses anchor text the paragraph does not hold as one piece', () => {
		const doc = WordDocument.open(createDocument('Hello'));
		expect(() =>
			addComment(doc, {
				paragraph: doc.paragraph(0),
				comment: 'x',
				author: 'X',
				anchorText: 'nope',
			}),
		).toThrow(/nowhere to attach/);
	});
});

describe('the package', () => {
	it('keeps every part the edit did not touch byte for byte', () => {
		const original = docx('<w:p><w:r><w:t>hi</w:t></w:r></w:p>', {
			'word/media/image1.png': 'not really a png',
			'customXml/item1.xml': '<x  a="1"   />',
		});
		const doc = WordDocument.open(original);
		doc.replaceText('hi', 'hello');
		const before = unzipSync(original);
		const after = unzipSync(doc.save());
		expect(Object.keys(after).sort()).toEqual(Object.keys(before).sort());
		expect(after['customXml/item1.xml']).toEqual(before['customXml/item1.xml']);
		expect(after['word/media/image1.png']).toEqual(
			before['word/media/image1.png'],
		);
		expect(strFromU8(after['word/document.xml'] as Uint8Array)).toContain(
			'hello',
		);
	});

	it('refuses a file that is not a Word document', () => {
		expect(() => WordDocument.open(strToU8('plain text'))).toThrow(
			/not a valid zip/,
		);
		const xlsx = zipSync({
			'[Content_Types].xml': strToU8(
				'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/></Types>',
			),
			'_rels/.rels': strToU8(
				'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
			),
			'xl/workbook.xml': strToU8('<workbook/>'),
		});
		expect(() => WordDocument.open(xlsx)).toThrow(/not a Word document/);
	});

	it('refuses Strict Open XML with a way out', () => {
		const strict = zipSync({
			'[Content_Types].xml': strToU8(
				'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>',
			),
			'_rels/.rels': strToU8(
				'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://purl.oclc.org/ooxml/officeDocument/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
			),
		});
		expect(() => WordDocument.open(strict)).toThrow(/Strict Open XML/);
	});

	it('refuses a document over the size limit before unpacking it', () => {
		expect(() => WordDocument.open(new Uint8Array(MAX_DOCX_BYTES + 1))).toThrow(
			/up to/,
		);
	});

	it('refuses a zip that unpacks to far more than it weighs', () => {
		const bomb = zipSync({
			'[Content_Types].xml': strToU8('<Types/>'),
			'big.xml': new Uint8Array(130 * 1024 * 1024),
		});
		expect(bomb.byteLength).toBeLessThan(MAX_DOCX_BYTES);
		expect(() => WordDocument.open(bomb)).toThrow(/unpacks to more/);
	});

	it('refuses a part that is not well-formed XML', () => {
		const bytes = docx('<w:p><w:r><w:t>broken</w:r></w:p>');
		expect(() => WordDocument.open(bytes).blocks()).toThrow(/not valid XML/);
	});
});
