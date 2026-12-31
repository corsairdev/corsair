import { createCorsair } from 'corsair/core';
import { setFileSink } from 'corsair/http';
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { createDocument, WordDocument } from './docx';
import type { FilesEditInput } from './endpoints/types';
import { word } from './index';

// files.* takes a document and returns a new one, so every call here runs
// with no sign-in at all, and any request to Microsoft fails the test.

const MARKDOWN = [
	'# Offer',
	'Dear {{name}},',
	'We pay **500** a month.',
	'| Role | Pay |\n|---|---|\n| Designer | 500 |',
	'Kind regards',
].join('\n\n');

const api = () => createCorsair({ plugins: [word()] }).word.api.files;
const given = (bytes: Uint8Array, filename = 'offer.docx') => ({
	base64: Buffer.from(bytes).toString('base64'),
	filename,
});
const offer = () => given(createDocument(MARKDOWN));

type Out = { file: { contentBase64?: string } };
function open(out: Out): WordDocument {
	return WordDocument.open(
		Buffer.from(out.file.contentBase64 as string, 'base64'),
	);
}
function lines(out: Out): string[] {
	const doc = open(out);
	return doc.blocks().map((b) => {
		const v = doc.view(b);
		return v.type === 'paragraph' ? v.text : JSON.stringify(v.rows);
	});
}

let fetchSpy: jest.SpyInstance;
beforeEach(() => {
	fetchSpy = jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('files.* must not make a request');
	});
});
afterEach(() => {
	expect(fetchSpy).not.toHaveBeenCalled();
	jest.restoreAllMocks();
});

describe('files.read', () => {
	it('reads a document with no sign-in', async () => {
		const read = await api().read({ file: offer() });
		expect(read).toMatchObject({
			filename: 'offer.docx',
			totalBlocks: 5,
			comments: [],
			placeholders: ['name'],
		});
		expect(read.blocks[0]).toMatchObject({
			index: 0,
			text: 'Offer',
			style: 'Heading 1',
		});
		expect(read.blocks[3]).toMatchObject({
			type: 'table',
			rows: [
				['Role', 'Pay'],
				['Designer', '500'],
			],
		});
	});

	it('pages through a long document', async () => {
		const file = offer();
		const first = await api().read({ file, maxBlocks: 2 });
		expect(first.blocks).toHaveLength(2);
		expect(first.nextBlock).toBe(2);
		const rest = await api().read({ file, fromBlock: 2 });
		expect(rest.blocks.map((b) => b.index)).toEqual([2, 3, 4]);
		expect(rest.nextBlock).toBeUndefined();
	});

	it('takes a Blob from TypeScript', async () => {
		const blob = new Blob([createDocument('Hello')]);
		// A Blob has no JSON form, so the input type doesn't list it.
		const read = await api().read({ file: blob as never });
		expect(read.blocks[0]).toMatchObject({ text: 'Hello' });
	});

	it('refuses a file that is not a Word document', async () => {
		await expect(
			api().read({ file: given(strToU8('hello'), 'notes.txt') }),
		).rejects.toThrow('not a Word document');
	});

	it.each([
		'application/vnd.ms-word.document.macroEnabled.main+xml',
		'application/vnd.openxmlformats-officedocument.wordprocessingml.template.main+xml',
	])('refuses a macro or template file named .docx (%s)', async (type) => {
		const parts = unzipSync(createDocument('Hi'));
		parts['[Content_Types].xml'] = strToU8(
			strFromU8(parts['[Content_Types].xml'] as Uint8Array).replace(
				'application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml',
				type,
			),
		);
		await expect(api().read({ file: given(zipSync(parts)) })).rejects.toThrow(
			'not a Word document',
		);
	});
});

describe('files.create', () => {
	it('makes a document from Markdown', async () => {
		const out = await api().create({
			markdown: '# Notes\n\nHello',
			title: 'Notes',
			filename: 'Meeting notes',
		});
		expect(out.file).toMatchObject({ filename: 'Meeting notes.docx' });
		expect(lines(out)).toEqual(['Notes', 'Hello']);
	});

	it('has a name when none is given', async () => {
		const out = await api().create({ markdown: 'Hi' });
		expect(out.file).toMatchObject({ filename: 'document.docx' });
	});
});

describe('files.edit', () => {
	it('runs every kind of edit in one call', async () => {
		const file = offer();
		const before = file.base64;
		const out = await api().edit({
			file,
			filename: 'Ana.docx',
			edits: [
				{ action: 'fillTemplate', values: { name: 'Ana', city: 'Lisbon' } },
				{ action: 'replaceText', find: '500', replace: '600' },
				{ action: 'updateParagraph', block: 0, text: 'Your offer' },
				{ action: 'insertContent', position: 'end', markdown: 'Corsair' },
				{ action: 'updateCell', table: 3, row: 1, column: 0, text: 'Lead' },
				{ action: 'addRows', table: 3, rows: [['Bonus', '50']] },
				{ action: 'addComment', block: 2, comment: 'Check', author: 'Yuri' },
			],
		});
		expect(lines(out)).toEqual([
			'Your offer',
			'Dear Ana,',
			'We pay 600 a month.',
			JSON.stringify([
				['Role', 'Pay'],
				['Lead', '600'],
				['Bonus', '50'],
			]),
			'Kind regards',
			'Corsair',
		]);
		expect(out).toMatchObject({
			changed: true,
			unfilled: [],
			file: { filename: 'Ana.docx' },
			results: [
				{ action: 'fillTemplate', filled: { name: 1 }, notFound: ['city'] },
				{ action: 'replaceText', replaced: 2 },
				{ action: 'updateParagraph', changed: true },
				{ action: 'insertContent', inserted: 1 },
				{ action: 'updateCell', changed: true },
				{ action: 'addRows', added: 1 },
				{ action: 'addComment', commentId: expect.any(String) },
			],
		});
		expect(file.base64).toBe(before);
		const again = await api().read({ file: given(open(out).save()) });
		expect(again.comments).toMatchObject([{ author: 'Yuri', text: 'Check' }]);
	});

	it('keeps block numbers as the document was given', async () => {
		const out = await api().edit({
			file: offer(),
			edits: [
				{ action: 'insertContent', position: 'start', markdown: 'A\n\nB' },
				{ action: 'deleteBlocks', fromBlock: 1 },
				{ action: 'updateParagraph', block: 2, text: 'Third' },
				{ action: 'deleteRows', table: 3, fromRow: 1 },
				{
					action: 'insertContent',
					position: 'before',
					block: 4,
					markdown: 'C',
				},
			],
		});
		expect(lines(out)).toEqual([
			'A',
			'B',
			'Offer',
			'Third',
			JSON.stringify([['Role', 'Pay']]),
			'C',
			'Kind regards',
		]);
	});

	it('keeps inserts at one place in the order written', async () => {
		const out = await api().edit({
			file: given(createDocument('One\n\nTwo')),
			edits: [
				{ action: 'insertContent', position: 'after', block: 0, markdown: 'a' },
				{ action: 'insertContent', position: 'after', block: 0, markdown: 'b' },
				{
					action: 'insertContent',
					position: 'before',
					block: 1,
					markdown: 'c',
				},
				{
					action: 'insertContent',
					position: 'before',
					block: 1,
					markdown: 'd',
				},
				{ action: 'insertContent', position: 'start', markdown: 'x' },
				{ action: 'insertContent', position: 'start', markdown: 'y' },
			],
		});
		expect(lines(out)).toEqual(['x', 'y', 'One', 'a', 'b', 'c', 'd', 'Two']);
	});

	it('refuses to use a block an earlier edit deleted', async () => {
		await expect(
			api().edit({
				file: offer(),
				edits: [
					{ action: 'deleteBlocks', fromBlock: 1, toBlock: 2 },
					{ action: 'updateParagraph', block: 2, text: 'x' },
				],
			}),
		).rejects.toThrow(
			'Edit 2 (updateParagraph) failed, so no file was made. An earlier edit in this list deleted block 2.',
		);
	});

	it('refuses a delete that would take an earlier insert with it', async () => {
		await expect(
			api().edit({
				file: offer(),
				edits: [
					{
						action: 'insertContent',
						position: 'after',
						block: 1,
						markdown: 'new',
					},
					{ action: 'deleteBlocks', fromBlock: 1, toBlock: 2 },
				],
			}),
		).rejects.toThrow('Put this delete before it');
	});

	it('refuses that delete also when another edit evened out the count', async () => {
		await expect(
			api().edit({
				file: given(createDocument('A\n\nB\n\nC\n\nD')),
				edits: [
					{
						action: 'insertContent',
						position: 'after',
						block: 0,
						markdown: 'X',
					},
					{ action: 'deleteBlocks', fromBlock: 1 },
					{ action: 'deleteBlocks', fromBlock: 0, toBlock: 2 },
				],
			}),
		).rejects.toThrow('Edit 3 (deleteBlocks) failed');
	});

	it('refuses an insert after a deleted block, also after an earlier insert there', async () => {
		await expect(
			api().edit({
				file: given(createDocument('A\n\nB')),
				edits: [
					{
						action: 'insertContent',
						position: 'after',
						block: 0,
						markdown: 'X',
					},
					{ action: 'deleteBlocks', fromBlock: 0 },
					{
						action: 'insertContent',
						position: 'after',
						block: 0,
						markdown: 'Y',
					},
				],
			}),
		).rejects.toThrow('deleted block 0');
	});

	it('fails when the host can not store the new file', async () => {
		const file = offer();
		setFileSink(() => () => null, { inlineMaxBytes: 10 });
		try {
			await expect(
				api().edit({
					file,
					edits: [{ action: 'replaceText', find: '500', replace: '600' }],
				}),
			).rejects.toThrow('could not be stored or returned');
		} finally {
			setFileSink(() => undefined);
		}
	});

	it('says which edit failed, with the numbers the caller knows', async () => {
		await expect(
			api().edit({
				file: offer(),
				edits: [
					{ action: 'insertContent', position: 'start', markdown: 'A' },
					{ action: 'updateCell', table: 9, row: 0, column: 0, text: 'x' },
				],
			}),
		).rejects.toThrow('There is no block 9: the document has 5 (0 to 4).');
	});

	it('explains a block number that earlier edits moved', async () => {
		await expect(
			api().edit({
				file: offer(),
				edits: [
					{ action: 'insertContent', position: 'start', markdown: 'A' },
					{ action: 'updateParagraph', block: 3, text: 'x' },
				],
			}),
		).rejects.toThrow(
			'Block 4 is a table, not a paragraph. (That number counts the blocks earlier edits added or deleted.)',
		);
	});

	it('limits what a list of edits adds together, not only each one', async () => {
		const grow = (find: string, to: string) => ({
			action: 'replaceText' as const,
			find,
			replace: to.repeat(100_000),
		});
		await expect(
			api().edit({
				file: given(createDocument('a '.repeat(15))),
				edits: [
					grow('a', 'b'),
					{ ...grow('b b', 'c'), replace: 'b b' },
					grow(' ', 'd'),
				],
			}),
		).rejects.toThrow(
			/Edit 3 \(replaceText\) failed.*One call may add 2000000/,
		);
	});

	it('counts every kind of edit that adds text', async () => {
		const long = 'x'.repeat(1_100_000);
		const file = offer();
		const edits: FilesEditInput['edits'] = [
			{ action: 'updateParagraph', block: 0, text: long },
			{ action: 'updateCell', table: 3, row: 0, column: 0, text: long },
			{ action: 'addRows', table: 3, rows: [[long]] },
			{ action: 'addComment', block: 0, comment: long },
		];
		for (const edit of edits)
			await expect(
				api().edit({ file, edits: [edit, { ...edit }] }),
			).rejects.toThrow('and 900000 are left');
	});

	// Compared with a smaller case in the same run, so a slow machine doesn't fail them.
	const took = async (run: () => Promise<unknown>) => {
		const started = performance.now();
		await run();
		return performance.now() - started;
	};

	it('refuses a template that would blow up before it does', async () => {
		const names = Array.from({ length: 100 }, (_, i) => `p${i}`);
		const file = given(
			createDocument(names.map((n) => `{{${n}}}`.repeat(50)).join('\n\n')),
		);
		const fill = (length: number) =>
			api().edit({
				file,
				edits: [
					{
						action: 'fillTemplate',
						values: Object.fromEntries(
							names.map((n) => [n, 'x'.repeat(length)]),
						),
					},
				],
			});
		// 1.9 million characters, just under the limit, then 100 million.
		const allowed = await took(() => fill(380));
		const refused = await took(() =>
			expect(fill(20_000)).rejects.toThrow('One call may add 2000000'),
		);
		expect(refused).toBeLessThan(allowed * 3);
	});

	it('stays quick with a long insert', async () => {
		const insert = (count: number) =>
			api().edit({
				file: offer(),
				edits: Array.from({ length: 5 }, () => ({
					action: 'insertContent' as const,
					position: 'start' as const,
					markdown: Array.from({ length: count }, (_, i) => `P${i}`).join(
						'\n\n',
					),
				})),
			});
		await insert(500);
		const small = await took(() => insert(500));
		let out: Out | undefined;
		const large = await took(async () => {
			out = await insert(2000);
		});
		expect(open(out!).blocks()).toHaveLength(10_005);
		// Four times the text: about 10 times as long today, 64 times if it grew with the cube.
		expect(large).toBeLessThan(small * 30);
	});

	it('returns the same bytes when nothing matched', async () => {
		const file = offer();
		const out = await api().edit({
			file,
			edits: [{ action: 'replaceText', find: 'nowhere', replace: 'x' }],
		});
		expect(out.changed).toBe(false);
		expect(out.file).toMatchObject({
			contentBase64: file.base64,
			filename: 'offer.docx',
		});
		expect(out.unfilled).toEqual(['name']);
	});

	it('refuses bad input before it opens anything', async () => {
		const file = offer();
		await expect(api().edit({ file, edits: [] })).rejects.toThrow(
			'Invalid input',
		);
		await expect(
			api().edit({
				file,
				edits: [{ action: 'insertContent', position: 'after', markdown: 'x' }],
			}),
		).rejects.toThrow('position after needs block');
	});
});

describe('sign-in', () => {
	it('still asks for one on the OneDrive operations', async () => {
		await expect(
			createCorsair({ plugins: [word()] }).word.api.documents.list({}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
	});
});

describe('input made to exhaust the machine, or to leak', () => {
	const withBody = (inside: string) => {
		const parts = unzipSync(createDocument('one'));
		parts['word/document.xml'] = strToU8(
			strFromU8(parts['word/document.xml'] as Uint8Array).replace(
				'<w:body>',
				inside,
			),
		);
		return given(zipSync(parts));
	};

	it('refuses Markdown that takes the reader forever', async () => {
		for (const marks of ['*a ', '!', '\\'])
			await expect(
				api().create({ markdown: marks.repeat(5000) }),
			).rejects.toThrow('Markdown marks');
		await expect(api().create({ markdown: '>'.repeat(9000) })).rejects.toThrow(
			'nested too deep',
		);
		// Many marks are fine in a code block, and over many paragraphs, items or cells.
		for (const markdown of [
			`\`\`\`\n${'snake_case\n'.repeat(5000)}\`\`\``,
			'**a** and *b*\n\n'.repeat(1500),
			'- **a** and *b*\n'.repeat(1500),
			`| a | b |\n|---|---|\n${'| **a** | b_c |\n'.repeat(1500)}`,
		])
			await expect(api().create({ markdown })).resolves.toHaveProperty('file');
	});

	it('refuses endless nesting', async () => {
		const deep = 20_000;
		await expect(
			api().read({
				file: withBody(
					`<w:body>${'<w:x>'.repeat(deep)}${'</w:x>'.repeat(deep)}`,
				),
			}),
		).rejects.toThrow('nested deeper');
	});

	it('quotes nothing of the document when its XML is broken', async () => {
		const read = api().read({
			file: withBody('<w:body w:a="secret merger" w:a="secret merger">'),
		});
		await expect(read).rejects.toThrow('word/document.xml is not valid XML');
		await expect(read).rejects.not.toThrow('secret');
	});
});
