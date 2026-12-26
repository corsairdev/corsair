import { createCorsair } from 'corsair/core';
import { setFileSink } from 'corsair/http';
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import type { Edit } from './endpoints/types';
import { deckOf, slidesIn, textIn } from './fake-drive';
import { powerpoint } from './index';

// files.* takes a presentation and returns a new one, so every call here runs
// with no sign-in at all, and any request to Microsoft fails the test.

const api = () => createCorsair({ plugins: [powerpoint()] }).powerpoint.api;
const given = (bytes: Uint8Array, filename = 'pitch.pptx') => ({
	base64: Buffer.from(bytes).toString('base64'),
	filename,
});
const PNG =
	'iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAADwyuo0AAAAEklEQVR4nGP4z8AARwzIHAYGAF/kA/2KgfjHAAAAAElFTkSuQmCC';
const pitch = () =>
	given(
		deckOf([
			{ title: 'Pitch for {{name}}' },
			{
				title: 'Price',
				table: [
					['Plan', 'Cost'],
					['Pro', '20'],
				],
			},
		]),
	);

type Out = { file: { contentBase64?: string } };
const bytesOf = (out: Out) =>
	new Uint8Array(Buffer.from(out.file.contentBase64 as string, 'base64'));

let fetchSpy: jest.SpyInstance;
beforeEach(() => {
	fetchSpy = jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('files.* must not make a request');
	});
});
afterEach(() => {
	expect(fetchSpy).not.toHaveBeenCalled();
	jest.restoreAllMocks();
	setFileSink(() => undefined);
});

it('needs a sign-in for everything else', async () => {
	await expect(api().presentations.list({})).rejects.toThrow();
});

describe('files.read', () => {
	it('reads slides, comments and placeholders', async () => {
		const read = await api().files.read({ file: pitch() });
		expect(read).toMatchObject({
			filename: 'pitch.pptx',
			totalSlides: 2,
			comments: [],
			placeholders: ['name'],
		});
		expect(read.slides[1]?.shapes[1]?.rows).toEqual([
			['Plan', 'Cost'],
			['Pro', '20'],
		]);
	});

	it('gives the comments of the slides on the page', async () => {
		const { file } = await api().files.edit({
			file: pitch(),
			edits: [
				{ action: 'addComment', slide: 1, comment: 'one' },
				{ action: 'addComment', slide: 2, comment: 'two' },
			],
		});
		const deck = {
			base64: file.contentBase64 as string,
			filename: 'pitch.pptx',
		};
		const texts = async (page: object) =>
			(await api().files.read({ file: deck, ...page })).comments.map(
				(c) => `${c.slide} ${c.text}`,
			);
		expect(await texts({})).toEqual(['1 one', '2 two']);
		expect(await texts({ maxSlides: 1 })).toEqual(['1 one']);
		expect(await texts({ fromSlide: 2 })).toEqual(['2 two']);
	});

	it('takes a Blob from TypeScript', async () => {
		const blob = new Blob([deckOf([{ title: 'Hi' }])]);
		// A Blob has no JSON form, so the input type doesn't list it.
		const read = await api().files.read({ file: blob as never });
		expect(read.slides[0]?.title).toBe('Hi');
	});

	it('refuses another kind of file', async () => {
		await expect(
			api().files.read({ file: given(Buffer.from('hello'), 'notes.txt') }),
		).rejects.toThrow('not a PowerPoint presentation');
	});
});

describe('files.create', () => {
	it('makes a deck with a picture given as a Blob', async () => {
		const out = await api().files.create({
			filename: 'Team update',
			slides: [
				{ title: 'Team update', subtitle: 'May' },
				{
					title: 'Photo',
					image: { file: new Blob([Buffer.from(PNG, 'base64')]) as never },
				},
			],
		});
		expect(out.file).toMatchObject({ filename: 'Team update.pptx' });
		expect(slidesIn(bytesOf(out))[1]?.shapes.map((s) => s.type)).toEqual([
			'title',
			'image',
		]);
	});

	it('says so when the host cannot keep the new deck', async () => {
		setFileSink(() => () => null, { inlineMaxBytes: 10 });
		await expect(
			api().files.create({ slides: [{ title: 'x' }] }),
		).rejects.toThrow('could not be stored or returned');
	});
});

describe('files.edit', () => {
	it('applies edits by the numbers of the deck it was given', async () => {
		const file = pitch();
		const before = file.base64;
		const out = await api().files.edit({
			file,
			filename: 'Acme',
			edits: [
				{ action: 'fillTemplate', values: { name: 'Acme' } },
				{ action: 'addSlide', after: 0, title: 'First' },
				{ action: 'duplicateSlide', slide: 1 },
				{
					action: 'updateCell',
					slide: 2,
					table: 3,
					row: 1,
					column: 1,
					text: '25',
				},
				{ action: 'setNotes', slide: 2, notes: 'Pause here' },
				{ action: 'addComment', slide: 2, comment: 'Check' },
			],
		});
		expect(out.file).toMatchObject({ filename: 'Acme.pptx' });
		expect(out.results.map((r) => r.slide)).toEqual([undefined, 1, 3, 4, 4, 4]);
		expect(out.unfilled).toEqual([]);
		expect(textIn(bytesOf(out))).toEqual([
			['First'],
			['Pitch for Acme'],
			['Pitch for Acme'],
			['Price', '[["Plan","Cost"],["Pro","25"]]'],
		]);
		expect(slidesIn(bytesOf(out))[3]).toMatchObject({
			notes: 'Pause here',
			comments: 1,
		});
		expect(file.base64).toBe(before);
	});

	it('returns the same bytes when nothing changed', async () => {
		const file = pitch();
		const out = await api().files.edit({
			file,
			edits: [{ action: 'replaceText', find: 'zzz', replace: 'y' }],
		});
		expect(out.changed).toBe(false);
		expect(out.file.contentBase64).toBe(file.base64);
	});

	it('says which edit used a slide an earlier one deleted', async () => {
		await expect(
			api().files.edit({
				file: pitch(),
				edits: [
					{ action: 'deleteSlide', slide: 1 },
					{ action: 'setNotes', slide: 1, notes: 'x' },
				],
			}),
		).rejects.toThrow(
			'Edit 2 (setNotes) failed, so none were saved. An earlier edit in this list deleted slide 1.',
		);
	});

	/** Titles of a deck of slides 1 to 5 after these edits. */
	const after = async (...edits: Edit[]) => {
		const out = await api().files.edit({
			file: given(deckOf([1, 2, 3, 4, 5].map((n) => ({ title: `${n}` })))),
			edits,
		});
		return slidesIn(bytesOf(out))
			.map((s) => s.title)
			.join(' ');
	};
	const add = (title: string, place?: number): Edit => ({
		action: 'addSlide',
		title,
		after: place,
	});
	const move = (slide: number, place: number): Edit => ({
		action: 'moveSlide',
		slide,
		after: place,
	});

	it('never takes a new slide for one that was deleted', async () => {
		for (const next of [
			{ action: 'setText', slide: 5, shape: 2, text: 'HIT' },
			{ action: 'deleteSlide', slide: 5 },
			{ action: 'replaceText', slides: [5], find: 'X', replace: 'HIT' },
		] satisfies Edit[])
			await expect(
				after({ action: 'deleteSlide', slide: 5 }, add('X', 0), next),
			).rejects.toThrow('An earlier edit in this list deleted slide 5');
		const out = await api().files.edit({
			file: pitch(),
			edits: [
				{ action: 'setNotes', slide: 2, notes: 'n' },
				{ action: 'deleteSlide', slide: 2 },
				add('X', 0),
			],
		});
		expect(out.results.map((r) => r.slide)).toEqual([undefined, undefined, 1]);
	});

	it('never takes a new shape for one that was deleted', async () => {
		const edits: Edit[] = [
			{ action: 'deleteShape', slide: 2, shape: 3 },
			{ action: 'addText', slide: 2, text: 'new', x: 1, y: 1, width: 2 },
		];
		const out = await api().files.edit({ file: pitch(), edits });
		expect(out.results[1]?.shape).toBe(4);
		for (const next of [
			{ action: 'setText', slide: 2, shape: 3, text: 'HIT' },
			{ action: 'deleteShape', slide: 2, shape: 3 },
		] satisfies Edit[])
			await expect(
				api().files.edit({ file: pitch(), edits: [...edits, next] }),
			).rejects.toThrow('That slide has no shape 3');
	});

	it('puts a slide behind the one named, wherever that is by then', async () => {
		expect(await after(add('A', 2), move(2, 5), add('B', 2))).toBe(
			'1 A 3 4 5 2 B',
		);
		expect(await after(move(1, 3), move(3, 5), add('X', 3))).toBe(
			'2 1 4 5 3 X',
		);
		expect(await after(add('A', 2), move(5, 2), move(5, 0), add('C', 2))).toBe(
			'5 1 2 A C 3 4',
		);
		expect(await after(add('A', 2), add('B', 2), add('End'))).toBe(
			'1 2 A B 3 4 5 End',
		);
		expect(await after(move(4, 1), move(5, 1), move(4, 1))).toBe('1 5 4 2 3');
	});

	it('makes many replacements in order, as one walk through the deck', async () => {
		const out = await api().files.edit({
			file: given(
				deckOf([{ title: 'a b' }, { title: 'a', notes: 'a' }, { title: 'a' }]),
			),
			edits: [
				{ action: 'replaceText', find: 'a', replace: 'b' },
				{ action: 'replaceText', find: 'b', replace: 'c', slides: [1] },
				{ action: 'replaceText', find: 'b', replace: 'd', notes: false },
				{ action: 'setNotes', slide: 3, notes: 'last' },
			],
		});
		expect(out.results.map((r) => r.replaced)).toEqual([4, 2, 2, undefined]);
		expect(slidesIn(bytesOf(out))).toMatchObject([
			{ title: 'c c' },
			{ title: 'd', notes: 'b' },
			{ title: 'd', notes: 'last' },
		]);
	});

	it('reads one picture once, however it is given', async () => {
		const blob = new Blob([Buffer.from(PNG, 'base64')]);
		const read = jest.spyOn(blob, 'arrayBuffer');
		const slides = [1, 2, 3].map((n) => ({
			// Text that looks like the stand-in for a Blob stays text.
			title: `blob:corsair-${n}`,
			image: { file: blob as never },
		}));
		const out = await api().files.create({ slides });
		expect(read.mock.calls.length).toBeLessThanOrEqual(1);
		expect(slidesIn(bytesOf(out))[0]?.title).toBe('blob:corsair-1');
	});

	it('sets the text of both copies of a shape kept for older versions', async () => {
		const sp = (text: string) =>
			`<p:sp><p:nvSpPr><p:cNvPr id="30" name="S"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:p><a:r><a:t>${text}</a:t></a:r></a:p></p:txBody></p:sp>`;
		const parts = unzipSync(deckOf([{ title: 'T' }]));
		const name = 'ppt/slides/slide1.xml';
		const xml = (bytes: Record<string, Uint8Array>) =>
			strFromU8(bytes[name] as Uint8Array);
		parts[name] = strToU8(
			xml(parts).replace(
				'</p:spTree>',
				`<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice Requires="p14" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main">${sp('new')}</mc:Choice><mc:Fallback>${sp('old')}</mc:Fallback></mc:AlternateContent></p:spTree>`,
			),
		);
		const out = await api().files.edit({
			file: given(zipSync(parts)),
			edits: [{ action: 'setText', slide: 1, shape: 30, text: 'same' }],
		});
		const after = xml(unzipSync(bytesOf(out)));
		expect(after.match(/<a:t>same<\/a:t>/g)).toHaveLength(2);
		expect(after).not.toMatch(/<a:t>(new|old)</);
	});

	it('names the slide that cannot be made', async () => {
		await expect(
			api().files.create({
				slides: [{ title: 'ok' }, { title: 'x', layout: 'Fancy' }],
			}),
		).rejects.toThrow('Slide 2: The presentation has no layout');
	});

	it('keeps slides put in one place in the order written', async () => {
		const out = await api().files.edit({
			file: pitch(),
			edits: [
				{ action: 'addSlide', after: 1, title: 'a' },
				{ action: 'moveSlide', slide: 2, after: 1 },
				{ action: 'addSlide', after: 1, title: 'b' },
				{ action: 'moveSlide', slide: 2, after: 0 },
				{ action: 'addSlide', after: 1, title: 'c' },
			],
		});
		expect(slidesIn(bytesOf(out)).map((s) => s.title)).toEqual([
			'Price',
			'Pitch for {{name}}',
			'a',
			'b',
			'c',
		]);
	});
});
