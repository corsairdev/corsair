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

describe('review fixes', () => {
	it('refuses a small file that unpacks past the limit', () => {
		const zeros = new Uint8Array(8 * 1024 * 1024);
		const files: Record<string, Uint8Array> = {};
		for (let i = 0; i < 9; i += 1) files[`word/media/x${i}.bin`] = zeros;
		const zip = zipSync({
			'[Content_Types].xml': strToU8('<Types/>'),
			...files,
		});
		expect(zip.byteLength).toBeLessThan(MAX_DOCX_BYTES);
		expect(() => WordDocument.open(zip)).toThrow(/unpacks to more/);
	});

	it('refuses an XML part too large to parse safely', () => {
		const body = '<w:p/>'.repeat(1_100_000);
		const doc = WordDocument.open(docx(body));
		expect(() => doc.blocks()).toThrow(/parts up to/);
	});

	it('finds placeholders in linear time on hostile text', () => {
		const doc = WordDocument.open(
			docx(
				`<w:p><w:r><w:t xml:space="preserve">{{${' '.repeat(20000)}</w:t></w:r></w:p>`,
			),
		);
		const start = Date.now();
		expect(doc.placeholders()).toEqual([]);
		expect(Date.now() - start).toBeLessThan(500);
	});

	it('keeps text in angle brackets and turns <br> into a line break', () => {
		const doc = WordDocument.open(
			createDocument(
				'Agreement with <Client Name> dated <TBD>, if a<b.\n\n<Client Name>\n\n| a |\n|---|\n| one<br>two |',
			),
		);
		expect(texts(doc)).toEqual([
			'Agreement with <Client Name> dated <TBD>, if a<b.',
			'<Client Name>',
			JSON.stringify([['a'], ['one\ntwo']]),
		]);
	});

	it('strips characters XML cannot hold, and reads a vertical tab as a line break', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>a X b</w:t></w:r></w:p>'),
		);
		doc.replaceText('X', 'one\u000btwo\u0001\u0007');
		const xml = partOf(doc.save(), 'word/document.xml');
		expect(xml).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
		expect(texts(WordDocument.open(doc.save()))).toEqual(['a one\ntwo b']);
	});

	it('refuses to set the text of a cell that holds a table', () => {
		const doc = WordDocument.open(
			docx(
				'<w:tbl><w:tr><w:tc><w:p/><w:tbl><w:tr><w:tc><w:p/></w:tc></w:tr></w:tbl><w:p/></w:tc></w:tr></w:tbl>',
			),
		);
		expect(() => doc.setCellText(doc.cell(doc.table(0), 0, 0), 'x')).toThrow(
			/holds a table/,
		);
	});

	it('copies a row as an empty one: no text, comments, ids or merges', () => {
		const doc = WordDocument.open(
			docx(
				'<w:tbl><w:tr><w:tc><w:tcPr><w:vMerge/></w:tcPr><w:p w14:paraId="1A" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml"><w:commentRangeStart w:id="3"/><w:r><w:t>old</w:t></w:r><w:r><w:commentReference w:id="3"/></w:r><w:bookmarkStart w:id="1" w:name="b"/></w:p></w:tc></w:tr></w:tbl>',
			),
		);
		const row = doc.blankRow(doc.rowsOf(doc.table(0))[0] as never);
		const xml = row.toString();
		expect(xml).not.toMatch(
			/old|commentReference|commentRangeStart|bookmarkStart|paraId|vMerge/,
		);
		expect(xml).toContain('<w:tc>');
	});

	it('flags what a paragraph holds besides text, and protects it on edit', () => {
		const doc = WordDocument.open(
			docx(
				'<w:p><w:r><w:drawing/></w:r></w:p>' +
					'<w:p><w:pPr><w:sectPr/></w:pPr></w:p>' +
					'<w:p><w:r><w:t>See</w:t></w:r><w:r><w:footnoteReference w:id="1"/></w:r></w:p>',
			),
		);
		expect(doc.blocks().map((b) => doc.view(b))).toEqual([
			{ index: 0, type: 'paragraph', text: '', holds: ['image'] },
			{ index: 1, type: 'paragraph', text: '', holds: ['sectionBreak'] },
			{ index: 2, type: 'paragraph', text: 'See', holds: ['footnote'] },
		]);
		expect(() => doc.deleteBlocks(1, 1)).toThrow(/ends a section/);
		expect(() =>
			doc.replaceParagraphContent(
				doc.paragraph(2),
				new MarkdownWriter(doc).inline('x'),
			),
		).toThrow(/holds footnote/);
	});

	it('refuses a delete that cuts through a field', () => {
		const doc = WordDocument.open(
			docx(
				'<w:p><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText>TOC</w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>Intro</w:t></w:r></w:p>' +
					'<w:p><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p><w:p><w:r><w:t>after</w:t></w:r></w:p>',
			),
		);
		expect(() => doc.deleteBlocks(0, 0)).toThrow(/cuts through a field/);
		expect(doc.deleteBlocks(0, 1)).toBe(2);
	});

	it('writes task lists without a stray paragraph', () => {
		expect(
			texts(WordDocument.open(createDocument('- [ ] todo\n- [x] done'))),
		).toEqual(['☐ todo', '☒ done']);
	});

	it('keeps numIdMacAtCleanup last when adding a list', () => {
		const doc = WordDocument.open(
			docx('<w:p/>', {
				'word/_rels/document.xml.rels':
					'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>',
				'word/numbering.xml': `<?xml version="1.0"?><w:numbering xmlns:w="${W}"><w:numIdMacAtCleanup w:val="0"/></w:numbering>`,
			}),
		);
		doc.insertNodes(new MarkdownWriter(doc).blocks('- a'), { at: 'end' });
		expect(partOf(doc.save(), 'word/numbering.xml')).toMatch(
			/<w:num w:numId="1">.*<\/w:num><w:numIdMacAtCleanup/,
		);
	});

	it('indents a nested quote once', () => {
		const doc = WordDocument.open(docx('<w:p/>'));
		doc.insertNodes(new MarkdownWriter(doc).blocks('> > > deep'), {
			at: 'end',
		});
		expect(
			partOf(doc.save(), 'word/document.xml').match(/<w:ind /g),
		).toHaveLength(1);
	});

	it('inserts at the start outside a cover-page content control, and keeps tables apart', () => {
		const doc = WordDocument.open(
			docx(
				'<w:sdt><w:sdtContent><w:p><w:r><w:t>Cover</w:t></w:r></w:p></w:sdtContent></w:sdt>',
			),
		);
		doc.insertNodes(
			new MarkdownWriter(doc).blocks(
				'| a |\n|---|\n| 1 |\n\n| b |\n|---|\n| 2 |',
			),
			{ at: 'start' },
		);
		const xml = partOf(doc.save(), 'word/document.xml');
		expect(xml).toMatch(
			/<w:body><w:tbl>.*<\/w:tbl><w:p\/><w:tbl>.*<\/w:tbl><w:sdt>/,
		);
	});

	it('fills placeholders at once, so a value naming another placeholder stays as written', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>{{a}} / {{ b }}</w:t></w:r></w:p>'),
		);
		expect(
			doc.fillPlaceholders({ a: 'see {{b}}', b: 'SECRET', c: 'x' }),
		).toEqual({
			filled: { a: 1, b: 1 },
			notFound: ['c'],
		});
		expect(texts(doc)).toEqual(['see {{b}} / SECRET']);
	});

	it('fills placeholders in footnotes too', () => {
		const doc = WordDocument.open(
			docx('<w:p/>', {
				'word/_rels/document.xml.rels':
					'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes" Target="footnotes.xml"/></Relationships>',
				'word/footnotes.xml': `<?xml version="1.0"?><w:footnotes xmlns:w="${W}"><w:footnote w:id="1"><w:p><w:r><w:t>Source: {{source}}</w:t></w:r></w:p></w:footnote></w:footnotes>`,
			}),
		);
		expect(doc.fillPlaceholders({ source: 'Q3 report' }).filled).toEqual({
			source: 1,
		});
		expect(partOf(doc.save(), 'word/footnotes.xml')).toContain(
			'Source: Q3 report',
		);
	});

	it('says a password-protected file is one', () => {
		const cfb = new Uint8Array([
			0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1,
		]);
		expect(() => WordDocument.open(cfb)).toThrow(/password-protected/);
	});
});

describe('second review fixes', () => {
	const fld = (type: string) =>
		`<w:r><w:fldChar w:fldCharType="${type}"/></w:r>`;

	it('refuses a delete that holds one field end and the next field begin', () => {
		const doc = WordDocument.open(
			docx(
				`<w:p>${fld('begin')}</w:p><w:p>${fld('end')}</w:p><w:p>${fld('begin')}</w:p><w:p>${fld('end')}</w:p>`,
			),
		);
		expect(() => doc.deleteBlocks(1, 2)).toThrow(/cuts through a field/);
		expect(doc.deleteBlocks(0, 1)).toBe(2);
	});

	it('checks every paragraph of a cell before changing any', () => {
		const doc = WordDocument.open(
			docx(
				'<w:tbl><w:tr><w:tc><w:p><w:r><w:t>text</w:t></w:r></w:p><w:p><w:r><w:drawing/></w:r></w:p></w:tc></w:tr></w:tbl>',
			),
		);
		const before = partOf(doc.save(), 'word/document.xml');
		expect(() => doc.setCellText(doc.cell(doc.table(0), 0, 0), 'x')).toThrow(
			/holds image/,
		);
		expect(partOf(doc.save(), 'word/document.xml')).toBe(before);
	});

	it('fills placeholders even when values hold private-use characters', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>{{a}} / {{b}}</w:t></w:r></w:p>'),
		);
		doc.fillPlaceholders({ a: '\ue0001\ue000', b: 'B' });
		expect(texts(doc)).toEqual(['\ue0001\ue000 / B']);
	});

	it('keeps code spans literal and decodes character references in text', () => {
		expect(
			texts(
				WordDocument.open(
					createDocument('`&amp;` &#x41; &copy; &#169; &nosuch;'),
				),
			),
		).toEqual(['&amp; A © © &nosuch;']);
	});

	it('creates new parts beside a main part outside word/', () => {
		const bytes = zipSync({
			'[Content_Types].xml': strToU8(
				'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/custom/doc.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
			),
			'_rels/.rels': strToU8(
				'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="custom/doc.xml"/></Relationships>',
			),
			'custom/doc.xml': strToU8(
				`<?xml version="1.0"?><w:document xmlns:w="${W}"><w:body><w:p><w:r><w:t>hi</w:t></w:r></w:p></w:body></w:document>`,
			),
		});
		const doc = WordDocument.open(bytes);
		addComment(doc, { paragraph: doc.paragraph(0), comment: 'c', author: 'A' });
		doc.insertNodes(new MarkdownWriter(doc).blocks('- x'), { at: 'end' });
		const out = doc.save();
		expect(Object.keys(unzipSync(out))).toEqual(
			expect.arrayContaining(['custom/comments.xml', 'custom/numbering.xml']),
		);
		expect(listComments(WordDocument.open(out))).toHaveLength(1);
	});

	it('reads a UTF-16 part', () => {
		const xml = `<?xml version="1.0" encoding="UTF-16"?><w:document xmlns:w="${W}"><w:body><w:p><w:r><w:t>wide</w:t></w:r></w:p></w:body></w:document>`;
		const utf16 = new Uint8Array(2 + xml.length * 2);
		utf16.set([0xff, 0xfe]);
		for (let i = 0; i < xml.length; i += 1) {
			utf16[2 + i * 2] = xml.charCodeAt(i) & 0xff;
			utf16[3 + i * 2] = xml.charCodeAt(i) >> 8;
		}
		const bytes = unzipSync(docx(''));
		bytes['word/document.xml'] = utf16;
		const doc = WordDocument.open(zipSync(bytes));
		expect(texts(doc)).toEqual(['wide']);
		doc.replaceText('wide', 'narrow');
		expect(partOf(doc.save(), 'word/document.xml')).toMatch(
			/^<\?xml version="1.0" encoding="UTF-8"\?>.*narrow/s,
		);
	});

	it('refuses a part xmldom would only have warned about', () => {
		const bytes = unzipSync(docx('<w:p/>'));
		bytes['word/document.xml'] = strToU8(
			`<w:document xmlns:w="${W}"><w:body><w:p w:x=value/></w:body></w:document>`,
		);
		expect(() => WordDocument.open(zipSync(bytes)).blocks()).toThrow(
			/not valid XML/,
		);
	});

	it('keeps the anchor text out of the refusal', () => {
		const doc = WordDocument.open(createDocument('Hello'));
		expect(() =>
			addComment(doc, {
				paragraph: doc.paragraph(0),
				comment: 'x',
				author: 'X',
				anchorText: 'person@example.com',
			}),
		).toThrow(
			expect.objectContaining({
				message: expect.not.stringContaining('person@example.com'),
			}),
		);
	});
});

describe('third review fixes', () => {
	it('gives a new comments part a free name when another part has the usual one', () => {
		const header = `<?xml version="1.0"?><w:hdr xmlns:w="${W}"><w:p><w:r><w:t>Letterhead</w:t></w:r></w:p></w:hdr>`;
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>hi</w:t></w:r></w:p>', {
				'word/_rels/document.xml.rels':
					'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="comments.xml"/></Relationships>',
				'word/comments.xml': header,
			}),
		);
		addComment(doc, { paragraph: doc.paragraph(0), comment: 'c', author: 'A' });
		doc.insertNodes(new MarkdownWriter(doc).blocks('- x'), { at: 'end' });
		const out = doc.save();
		expect(partOf(out, 'word/comments.xml')).toContain('Letterhead');
		expect(partOf(out, 'word/comments1.xml')).toContain('<w:comment ');
		expect(partOf(out, 'word/_rels/document.xml.rels')).toContain(
			'Target="comments1.xml"',
		);
		expect(listComments(WordDocument.open(out))).toHaveLength(1);
	});

	it('leaves &constructor; and other unknown names as written', () => {
		expect(
			texts(
				WordDocument.open(createDocument('&constructor; &toString; &copy;')),
			),
		).toEqual(['&constructor; &toString; ©']);
	});

	it('reads a literal replacement character', () => {
		const doc = WordDocument.open(
			docx('<w:p><w:r><w:t>bad \ufffd byte</w:t></w:r></w:p>'),
		);
		expect(texts(doc)).toEqual(['bad \ufffd byte']);
	});

	it('rewrites an encoding declaration written with spaces', () => {
		const bytes = unzipSync(docx('<w:p><w:r><w:t>x</w:t></w:r></w:p>'));
		const xml = strFromU8(bytes['word/document.xml'] as Uint8Array).replace(
			'<?xml version="1.0" encoding="UTF-8"?>',
			"<?xml version='1.0' encoding = 'UTF-16'?>",
		);
		const utf16 = new Uint8Array(2 + xml.length * 2);
		utf16.set([0xff, 0xfe]);
		for (let i = 0; i < xml.length; i += 1) {
			utf16[2 + i * 2] = xml.charCodeAt(i) & 0xff;
			utf16[3 + i * 2] = xml.charCodeAt(i) >> 8;
		}
		bytes['word/document.xml'] = utf16;
		const doc = WordDocument.open(zipSync(bytes));
		doc.replaceText('x', 'y');
		expect(partOf(doc.save(), 'word/document.xml')).toMatch(
			/^<\?xml version='1.0' encoding = 'UTF-8'\?>/,
		);
	});
});

describe('fourth review fixes', () => {
	it('refuses a part that is not valid UTF-8 instead of turning it into U+FFFD', () => {
		const bytes = unzipSync(docx('<w:p><w:r><w:t>x</w:t></w:r></w:p>'));
		const xml = bytes['word/document.xml'] as Uint8Array;
		const bad = new Uint8Array(xml.byteLength + 1);
		bad.set(xml);
		// A lone continuation byte just before the closing tag.
		const at = strFromU8(xml).indexOf('</w:t>');
		bad.set(xml.subarray(0, at));
		bad[at] = 0x80;
		bad.set(xml.subarray(at), at + 1);
		bytes['word/document.xml'] = bad;
		expect(() => WordDocument.open(zipSync(bytes)).blocks()).toThrow(
			/not valid UTF-8/,
		);
	});

	it('refuses a replacement that would grow the document too much', () => {
		const doc = WordDocument.open(
			docx(`<w:p><w:r><w:t>${'a '.repeat(3000)}</w:t></w:r></w:p>`),
		);
		expect(() => doc.replaceText('a', 'x'.repeat(1000))).toThrow(
			/One call may add 2000000/,
		);
		expect(texts(doc)[0]?.startsWith('a a')).toBe(true);
	});

	it('never saves a part larger than it could open again', () => {
		const filler =
			'<w:p><w:r><w:t>xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</w:t></w:r></w:p>'.repeat(
				70_000,
			);
		const doc = WordDocument.open(
			docx(`${filler}<w:p><w:r><w:t>END</w:t></w:r></w:p>`),
		);
		doc.replaceText('END', 'y'.repeat(1_500_000));
		expect(() => doc.save()).toThrow(/nothing was saved/);
	});

	it('keeps a paragraph between two tables when the one between them is deleted', () => {
		const tbl = '<w:tbl><w:tr><w:tc><w:p/></w:tc></w:tr></w:tbl>';
		const doc = WordDocument.open(
			docx(`${tbl}<w:p><w:r><w:t>between</w:t></w:r></w:p>${tbl}`),
		);
		doc.deleteBlocks(1, 1);
		expect(partOf(doc.save(), 'word/document.xml')).toMatch(
			/<\/w:tbl><w:p\/><w:tbl>/,
		);
	});

	it('refuses deleting rows that hold one end of a field', () => {
		const row = (inner: string) =>
			`<w:tr><w:tc><w:p>${inner}</w:p></w:tc></w:tr>`;
		const doc = WordDocument.open(
			docx(
				`<w:tbl>${row('<w:r><w:fldChar w:fldCharType="begin"/></w:r>')}${row('<w:r><w:fldChar w:fldCharType="end"/></w:r>')}${row('')}</w:tbl>`,
			),
		);
		const tbl = doc.table(0);
		expect(() => doc.checkRowFields(tbl, 1, 1)).toThrow(/cut through a field/);
		expect(() => doc.checkRowFields(tbl, 0, 1)).not.toThrow();
		expect(() => doc.checkRowFields(tbl, 2, 2)).not.toThrow();
	});

	it('starts a nested numbered list at its own number', () => {
		const bytes = createDocument('- a\n  5. five\n  6. six');
		const numbering = partOf(bytes, 'word/numbering.xml');
		expect(numbering).toMatch(
			/<w:lvl w:ilvl="1"><w:start w:val="5"\/><w:numFmt w:val="lowerLetter"\/>/,
		);
	});
});

describe('fifth review fixes', () => {
	it('edits a header once when two relationships point at it', () => {
		const doc = WordDocument.open(
			docx('<w:p/>', {
				'word/_rels/document.xml.rels':
					'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId8" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/><Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/></Relationships>',
				'word/header1.xml': `<?xml version="1.0"?><w:hdr xmlns:w="${W}"><w:p><w:r><w:t>X</w:t></w:r></w:p></w:hdr>`,
			}),
		);
		expect(doc.replaceText('X', 'XX')).toBe(1);
		expect(partOf(doc.save(), 'word/header1.xml')).toContain('<w:t>XX</w:t>');
	});

	it('refuses deleting a row that holds the end of a field begun before the table', () => {
		const fld = (type: string) =>
			`<w:r><w:fldChar w:fldCharType="${type}"/></w:r>`;
		const row = (inner: string) =>
			`<w:tr><w:tc><w:p>${inner}</w:p></w:tc></w:tr>`;
		const doc = WordDocument.open(
			docx(
				`<w:p>${fld('begin')}</w:p><w:tbl>${row(fld('end'))}${row('')}</w:tbl>`,
			),
		);
		const tbl = doc.table(1);
		expect(() => doc.checkRowFields(tbl, 0, 0)).toThrow(/cut through a field/);
		expect(() => doc.checkRowFields(tbl, 1, 1)).not.toThrow();
	});

	it('starts a numbered list nested in a numbered list at its own number', () => {
		const numbering = partOf(
			createDocument('1. parent\n\n   5. child\n   6. next'),
			'word/numbering.xml',
		);
		expect(numbering).toMatch(/<w:lvl w:ilvl="1"><w:start w:val="5"\/>/);
		// A plain nested list still continues the parent's numbering.
		const plain = partOf(
			createDocument('1. parent\n\n   1. child'),
			'word/numbering.xml',
		);
		expect(plain.match(/<w:num /g)).toHaveLength(1);
	});

	it('refuses a save that would unpack past the open limit', () => {
		const bytes = unzipSync(docx('<w:p><w:r><w:t>X</w:t></w:r></w:p>'));
		// 59 MB of untouched, highly compressible data.
		bytes['customXml/big.xml'] = strToU8(
			`<x>${'a'.repeat(59 * 1024 * 1024)}</x>`,
		);
		const doc = WordDocument.open(zipSync(bytes));
		doc.replaceText('X', 'y'.repeat(1_500_000));
		expect(() => doc.save()).toThrow(/unpack to .* more than/);
	});
});

describe('sixth review fix', () => {
	it('keeps a list that starts at 0, top level and nested', () => {
		expect(
			partOf(createDocument('0. zero\n1. one'), 'word/numbering.xml'),
		).toMatch(/<w:lvl w:ilvl="0"><w:start w:val="0"\/>/);
		const nested = partOf(
			createDocument('1. parent\n\n   0. child'),
			'word/numbering.xml',
		);
		expect(nested).toMatch(/<w:lvl w:ilvl="1"><w:start w:val="0"\/>/);
	});
});
