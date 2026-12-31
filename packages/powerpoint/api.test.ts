import { createCorsair } from 'corsair/core';
import { makePowerPointRequest } from './client';
import { powerpoint } from './index';
import { createDeck, Deck, PPTX_MIME } from './pptx';

// Runs the operations against a real OneDrive, in a folder of its own that is
// deleted at the end. POWERPOINT_ACCESS_TOKEN is a Graph token with
// Files.ReadWrite and User.Read (Graph Explorer gives one).

const token = process.env.POWERPOINT_ACCESS_TOKEN?.trim() ?? '';
if (!token)
	process.stderr.write(
		'Skipping PowerPoint live tests. Set POWERPOINT_ACCESS_TOKEN to enable them.\n',
	);

const folder = `Corsair PowerPoint live test ${Date.now()}`;
const PNG =
	'iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAADwyuo0AAAAEklEQVR4nGP4z8AARwzIHAYGAF/kA/2KgfjHAAAAAElFTkSuQmCC';
const image = { base64: PNG, filename: 'logo.png' };

(token ? describe : describe.skip)('PowerPoint live API', () => {
	const api = () =>
		createCorsair({ plugins: [powerpoint({ key: token })] }).powerpoint.api;
	const isPdf = (file: { contentBase64?: string }) =>
		Buffer.from(file.contentBase64 ?? '', 'base64')
			.subarray(0, 5)
			.toString() === '%PDF-';
	let itemId = '';

	afterAll(async () => {
		const found = await makePowerPointRequest<{ id: string }>(
			`me/drive/root:/${encodeURIComponent(folder)}`,
			token,
		).catch(() => null);
		if (found)
			await makePowerPointRequest(`me/drive/items/${found.id}`, token, {
				method: 'DELETE',
			});
	});

	it('creates a deck with text, a table, a picture and notes', async () => {
		const ref = await api().presentations.create({
			path: `${folder}/Review`,
			title: 'Quarterly review',
			style: { accent: '#0B7A75' },
			slides: [
				{ title: 'Quarterly review', subtitle: 'For {{customer}}' },
				{
					title: 'Revenue grew **everywhere**',
					body: '- **EU** up 12%\n  - Germany led\n- US up 14%',
					image: { file: image, altText: 'Logo' },
					notes: 'Thank {{customer}} first.',
				},
				{
					title: 'By region',
					table: [
						['Region', 'Q1'],
						['EU', '1.2'],
					],
				},
			],
		});
		expect(ref).toMatchObject({ name: 'Review.pptx' });
		expect(ref.eTag).toBeTruthy();
		itemId = ref.id;
	});

	it('does not overwrite it by default', async () => {
		await expect(
			api().presentations.create({ path: `${folder}/Review.pptx`, slides: [] }),
		).rejects.toThrow('already exists');
	});

	it('finds it by path and reads it', async () => {
		const read = await api().presentations.read({
			path: `${folder}/Review.pptx`,
		});
		expect(read.presentation.id).toBe(itemId);
		expect(read).toMatchObject({ totalSlides: 3, placeholders: ['customer'] });
		expect(read.slides[1]).toMatchObject({
			layout: 'Two Content',
			notes: 'Thank {{customer}} first.',
		});
	});

	it('edits with the eTag of the read, and refuses a stale one', async () => {
		const { presentation } = await api().presentations.read({ itemId });
		const eTag = presentation.eTag;
		const edited = await api().presentations.replaceText({
			itemId,
			find: '12%',
			replace: '13%',
			eTag,
		});
		expect(edited).toMatchObject({ replaced: 1, changed: true });
		expect(edited.presentation.eTag).not.toBe(eTag);
		await expect(
			api().slides.delete({ itemId, slide: 1, eTag }),
		).rejects.toThrow('changed since you read it');
		// OneDrive itself refuses a save over a newer version too.
		await expect(
			makePowerPointRequest(`me/drive/items/${itemId}/content`, token, {
				method: 'PUT',
				body: new Blob([createDeck([]).deck.save()]),
				contentType: PPTX_MIME,
				headers: { 'If-Match': eTag ?? '' },
			}),
		).rejects.toMatchObject({ status: 412 });
	});

	it('makes every other kind of edit in one save', async () => {
		const { results } = await api().presentations.edit({
			itemId,
			edits: [
				{
					action: 'addSlide',
					after: 1,
					title: 'Agenda',
					body: '1. Numbers\n2. Plan',
				},
				{ action: 'duplicateSlide', slide: 2 },
				{ action: 'setText', slide: 1, shape: 2, text: 'Q1 review' },
				{ action: 'setNotes', slide: 3, notes: 'Pause here.' },
				{
					action: 'addText',
					slide: 3,
					text: 'In **millions**',
					x: 1,
					y: 6,
					width: 4,
				},
				{
					action: 'addImage',
					slide: 3,
					file: image,
					x: 10,
					y: 5.5,
					width: 1.5,
				},
				{
					action: 'updateCell',
					slide: 3,
					table: 3,
					row: 1,
					column: 1,
					text: '1.3',
				},
				{ action: 'addRows', slide: 3, table: 3, rows: [['US', '2.8']] },
				{
					action: 'addTable',
					slide: 1,
					rows: [
						['a', 'b'],
						['c', 'd'],
					],
					y: 5.5,
				},
				{ action: 'updateShape', slide: 2, shape: 2, y: 0.6 },
				{ action: 'addComment', slide: 3, comment: 'Source?' },
				{ action: 'moveSlide', slide: 3, after: 1 },
			],
		});
		expect(results.every((r) => r.changed)).toBe(true);
		const read = await api().presentations.read({ itemId });
		expect(read.slides.map((s) => s.title)).toEqual([
			'Q1 review',
			'Agenda',
			'By region',
			'Revenue grew **everywhere**',
			'Revenue grew **everywhere**',
		]);
		expect(read.slides[2]).toMatchObject({ notes: 'Pause here.', comments: 1 });
	});

	it('comments under the signed-in name', async () => {
		await api().comments.add({ itemId, slide: 1, comment: 'Looks good' });
		const { comments } = await api().comments.list({ itemId });
		expect(comments.map((c) => c.text)).toEqual(['Looks good', 'Source?']);
		expect(comments[0]?.author).toBeTruthy();
	});

	it("converts the edited deck with Microsoft's own PDF converter", async () => {
		const { file } = await api().presentations.exportPdf({ itemId });
		expect(file.contentType).toBe('application/pdf');
		expect(isPdf(file)).toBe(true);
	});

	it('fills a template into a copy, and downloads it', async () => {
		const filled = await api().presentations.fillTemplate({
			itemId,
			values: { customer: 'Acme' },
			saveAs: { path: `${folder}/Review for Acme.pptx` },
		});
		expect(filled).toMatchObject({ filled: { customer: 3 }, unfilled: [] });
		const { file } = await api().presentations.download({
			itemId: filled.presentation.id,
		});
		const deck = Deck.open(Buffer.from(file.contentBase64 ?? '', 'base64'));
		expect(deck.replaceText('Acme', 'x')).toBe(3);
	});

	it('uploads a file and lists the folder at once', async () => {
		await api().presentations.upload({
			file: {
				base64: Buffer.from(createDeck([{ title: 'Up' }]).deck.save()).toString(
					'base64',
				),
				filename: 'Up.pptx',
			},
			path: `${folder}/Up.pptx`,
		});
		const { presentations } = await api().presentations.list({ folder });
		expect(presentations.map((p) => p.name).sort()).toEqual([
			'Review for Acme.pptx',
			'Review.pptx',
			'Up.pptx',
		]);
	});
});
