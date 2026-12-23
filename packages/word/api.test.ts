import { createCorsair } from 'corsair/core';
import { makeWordRequest } from './client';
import { createDocument, WordDocument } from './docx';
import { word } from './index';

// Runs every operation against a real OneDrive, in a folder of its own that
// is deleted at the end. WORD_ACCESS_TOKEN is a Graph token with
// Files.ReadWrite and User.Read (Graph Explorer gives one).

const token = process.env.WORD_ACCESS_TOKEN?.trim();
if (!token)
	process.stderr.write(
		'Skipping Word live tests. Set WORD_ACCESS_TOKEN to enable them.\n',
	);

const folder = `Corsair Word live test ${Date.now()}`;

(token ? describe : describe.skip)('Word live API', () => {
	const api = () =>
		createCorsair({ plugins: [word({ key: token as string })] }).word.api;
	let itemId = '';

	afterAll(async () => {
		const found = await makeWordRequest<{ id: string }>(
			`me/drive/root:/${encodeURIComponent(folder)}`,
			token as string,
		).catch(() => null);
		if (found) {
			await makeWordRequest(`me/drive/items/${found.id}`, token as string, {
				method: 'DELETE',
			});
		}
	});

	it('creates a document from Markdown', async () => {
		const ref = await api().documents.create({
			path: `${folder}/Report`,
			markdown:
				'# Quarterly report\n\nRevenue grew **12%**.\n\n- EU\n- US\n\n| Region | Revenue |\n|---|---|\n| EU | 1 |\n\nPrepared for {{customer}}.',
			title: 'Quarterly report',
		});
		expect(ref.name).toBe('Report.docx');
		expect(ref.eTag).toBeTruthy();
		itemId = ref.id;
	});

	it('refuses to overwrite it by default', async () => {
		await expect(
			api().documents.create({ path: `${folder}/Report.docx` }),
		).rejects.toThrow(/already exists/);
	});

	it('finds it by path and reads it', async () => {
		const read = await api().documents.read({ path: `${folder}/Report.docx` });
		expect(read.document.id).toBe(itemId);
		expect(read.blocks[0]).toMatchObject({
			text: 'Quarterly report',
			style: 'Heading 1',
		});
		expect(read.placeholders).toEqual(['customer']);
	});

	it('edits with the eTag from the read, and refuses a stale one', async () => {
		const read = await api().documents.read({ itemId });
		const edited = await api().documents.replaceText({
			itemId,
			find: '12%',
			replace: '14%',
			eTag: read.document.eTag,
		});
		expect(edited).toMatchObject({ replaced: 1, changed: true });
		expect(edited.document.eTag).not.toBe(read.document.eTag);
		await expect(
			api().documents.replaceText({
				itemId,
				find: '14%',
				replace: '15%',
				eTag: read.document.eTag,
			}),
		).rejects.toThrow(/changed since you read it/);
	});

	it('is refused by OneDrive itself when saving over a newer version', async () => {
		const read = await api().documents.read({ itemId });
		await api().documents.insertContent({ itemId, markdown: 'A newer line.' });
		await expect(
			makeWordRequest(`me/drive/items/${itemId}/content`, token as string, {
				method: 'PUT',
				body: new Blob([createDocument('stale')]),
				contentType: 'application/octet-stream',
				headers: { 'If-Match': read.document.eTag as string },
			}),
		).rejects.toMatchObject({ status: 412 });
	});

	it('inserts, rewrites and deletes content, and edits the table', async () => {
		await api().documents.insertContent({
			itemId,
			markdown: '## Next steps\n\n1. Sign\n2. Kick off',
			position: 'after',
			block: 1,
		});
		await api().documents.updateParagraph({
			itemId,
			block: 1,
			text: 'Revenue grew **14%** this quarter.',
		});
		const read = await api().documents.read({ itemId });
		const table = read.blocks.find((b) => b.type === 'table');
		expect(table).toBeDefined();
		await api().tables.addRows({
			itemId,
			table: table!.index,
			rows: [['US', '2']],
		});
		await api().tables.updateCell({
			itemId,
			table: table!.index,
			row: 1,
			column: 1,
			text: '1.5',
		});
		const after = await api().documents.read({ itemId });
		expect(after.blocks.find((b) => b.type === 'table')).toMatchObject({
			rows: [
				['Region', 'Revenue'],
				['EU', '1.5'],
				['US', '2'],
			],
		});
		const last = after.totalBlocks - 1;
		const deleted = await api().documents.deleteBlocks({
			itemId,
			fromBlock: last,
		});
		expect(deleted.deleted).toBe(1);
	});

	it('comments on text and lists the comment', async () => {
		const added = await api().comments.add({
			itemId,
			block: 1,
			comment: 'Source for this figure?',
			anchorText: '14%',
		});
		const listed = await api().comments.list({ itemId });
		expect(listed.comments).toEqual([
			expect.objectContaining({
				id: added.commentId,
				text: 'Source for this figure?',
				anchorText: '14%',
			}),
		]);
	});

	it('fills a template into a new copy', async () => {
		const filled = await api().documents.fillTemplate({
			itemId,
			values: { customer: 'Acme' },
			saveAs: { path: `${folder}/Report for Acme.docx` },
		});
		expect(filled.filled).toEqual({ customer: 1 });
		const copy = await api().documents.download({ itemId: filled.document.id });
		const text = WordDocument.open(
			Buffer.from(copy.file.contentBase64 as string, 'base64'),
		)
			.blocks()
			.map((b) => b.el.textContent)
			.join(' ');
		expect(text).toContain('Acme');
	});

	it('converts to PDF through OneDrive', async () => {
		const pdf = await api().documents.exportPdf({ itemId });
		expect(pdf.file.contentType).toBe('application/pdf');
		expect(
			Buffer.from(pdf.file.contentBase64 as string, 'base64')
				.subarray(0, 5)
				.toString(),
		).toBe('%PDF-');
	});

	it('uploads a .docx from a file', async () => {
		const ref = await api().documents.upload({
			file: {
				base64: Buffer.from(createDocument('uploaded')).toString('base64'),
				filename: 'Up.docx',
			},
			path: `${folder}/Up.docx`,
		});
		expect(ref.name).toBe('Up.docx');
	});

	it('lists the documents of a folder at once', async () => {
		const result = await api().documents.list({ folder });
		expect(result.documents.map((d) => d.name).sort()).toEqual([
			'Report for Acme.docx',
			'Report.docx',
			'Up.docx',
		]);
	});
});
