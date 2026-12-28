import type { ApiError } from 'corsair/http';
import { strToU8 } from 'fflate';
import { retryAfterMs } from './client';
import {
	add,
	byPath,
	calls,
	client,
	deckOf,
	items,
	respond,
	slidesIn,
	textIn,
	useFakeDrive,
} from './fake-drive';
import { Deck } from './pptx';

const PNG =
	'iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAADwyuo0AAAAEklEQVR4nGP4z8AARwzIHAYGAF/kA/2KgfjHAAAAAElFTkSuQmCC';
const image = { base64: PNG, filename: 'logo.png' };

useFakeDrive();

const review = () =>
	add(
		'Decks/Review.pptx',
		deckOf([
			{ title: 'Review for {{customer}}', notes: 'Hello {{customer}}' },
			{
				title: 'Numbers',
				table: [
					['Region', 'Q1'],
					['EU', '1'],
				],
			},
			{ title: 'Next steps', body: '- Sign\n- Start' },
		]),
	);
const writes = () => calls.filter((c) => c.method !== 'GET');

describe('presentations', () => {
	it('lists the .pptx files and subfolders of a folder, and searches', async () => {
		review();
		add('Decks/notes.docx', strToU8('x'));
		add('Decks/2026/Plan.pptx', deckOf([{}]));
		const list = await client().presentations.list({ folder: 'Decks' });
		expect(list.presentations.map((p) => p.name)).toEqual(['Review.pptx']);
		expect(list.folders).toEqual([{ name: '2026', path: 'Decks/2026' }]);
		const found = await client().presentations.list({ query: 'plan' });
		expect(found.presentations.map((p) => p.name)).toEqual(['Plan.pptx']);
	});

	it.each(['$skiptoken', '$skipToken', 'skipToken'])(
		'gives the next page from a link that spells it %s',
		async (name) => {
			jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
				respond(200, {
					value: [],
					'@odata.nextLink': `https://graph.microsoft.com/v1.0/x?${name}=page2`,
				}),
			);
			const list = await client().presentations.list({ query: 'plan' });
			expect(list.nextCursor).toBe('page2');
		},
	);

	it('reads slides a page at a time, with what an edit needs', async () => {
		const { id } = review();
		const read = await client().presentations.read({
			itemId: id,
			maxSlides: 2,
		});
		expect(read).toMatchObject({
			presentation: { id, eTag: `"{${id}},1"` },
			totalSlides: 3,
			nextSlide: 3,
			size: { width: 13.33, height: 7.5 },
			placeholders: ['customer'],
		});
		expect(read.layouts).toContain('Two Content');
		expect(read.slides.map((s) => s.slide)).toEqual([1, 2]);
		expect(read.slides[0]?.notes).toBe('Hello {{customer}}');
		const rest = await client().presentations.read({
			path: 'Decks/Review.pptx',
			fromSlide: 3,
		});
		expect(rest.slides.map((s) => s.title)).toEqual(['Next steps']);
		expect(rest.nextSlide).toBeUndefined();
	});

	it('refuses a target named twice, not at all, or outside the drive', async () => {
		const { read } = client().presentations;
		await expect(read({})).rejects.toThrow('exactly one of itemId, path');
		await expect(read({ itemId: 'a', path: 'b' })).rejects.toThrow(
			'exactly one',
		);
		await expect(read({ path: '../../me/messages' })).rejects.toThrow(
			'not a path in the drive',
		);
		await expect(read({ itemId: '..' })).rejects.toThrow('not an id');
		expect(calls).toEqual([]);
	});

	it.each(['Old.ppt', 'Macro.pptm', 'Show.ppsx', 'Theme.potx'])(
		'says how to convert %s',
		async (name) => {
			const { id } = add(name, strToU8('x'));
			await expect(client().presentations.read({ itemId: id })).rejects.toThrow(
				'save it as a PowerPoint Presentation (.pptx) first',
			);
		},
	);

	it('creates a deck and does not overwrite one by default', async () => {
		const input = {
			path: 'Decks/New',
			title: 'New',
			style: { accent: '#ff5500' },
			slides: [
				{ title: 'Hi', subtitle: 'there' },
				{ title: 'Logo', image: { file: image, altText: 'Our logo' } },
			],
		};
		const created = await client().presentations.create(input);
		expect(created.name).toBe('New.pptx');
		expect(created.crowdedSlides).toBeUndefined();
		const slides = slidesIn(byPath('Decks/New.pptx')?.bytes as Uint8Array);
		expect(slides[1]?.shapes[1]).toMatchObject({
			type: 'image',
			altText: 'Our logo',
		});
		await expect(client().presentations.create(input)).rejects.toThrow(
			'already exists',
		);
	});

	it('names the slides whose text is too long', async () => {
		const created = await client().presentations.create({
			path: 'Long.pptx',
			slides: [{ title: 'ok' }, { title: 'x', body: 'word '.repeat(1900) }],
		});
		expect(created.crowdedSlides).toEqual([2]);
	});

	it('uploads a .pptx, and nothing else', async () => {
		const file = (bytes: Uint8Array) => ({
			base64: Buffer.from(bytes).toString('base64'),
			filename: 'a.pptx',
		});
		const up = await client().presentations.upload({
			file: file(deckOf([{ title: 'Up' }])),
			path: 'Up.pptx',
		});
		expect(textIn(items.get(up.id)?.bytes as Uint8Array)).toEqual([['Up']]);
		await expect(
			client().presentations.upload({
				file: file(strToU8('no')),
				path: 'No.pptx',
			}),
		).rejects.toThrow('not a PowerPoint presentation');
		expect(byPath('No.pptx')).toBeUndefined();
	});

	it('downloads the file and converts it to PDF', async () => {
		const { id, bytes } = review();
		const got = await client().presentations.download({ itemId: id });
		expect(
			Buffer.compare(
				Buffer.from(got.file.contentBase64 as string, 'base64'),
				bytes,
			),
		).toBe(0);
		const pdf = await client().presentations.exportPdf({ itemId: id });
		expect(pdf.file).toMatchObject({
			filename: 'Review.pdf',
			contentType: 'application/pdf',
		});
	});
});

describe('editing in OneDrive', () => {
	it('saves only over the version it read', async () => {
		const item = review();
		const read = await client().presentations.read({ itemId: item.id });
		const edited = await client().presentations.replaceText({
			itemId: item.id,
			find: 'Next',
			replace: 'Last',
			eTag: read.presentation.eTag,
		});
		expect(edited).toMatchObject({ changed: true, replaced: 1 });
		expect(edited.presentation.eTag).toBe(`"{${item.id}},2"`);
		expect(writes()[0]?.headers['if-match']).toBe(`"{${item.id}},1"`);
		await expect(
			client().slides.delete({
				itemId: item.id,
				slide: 1,
				eTag: read.presentation.eTag,
			}),
		).rejects.toThrow('changed since you read it');
		expect(writes()).toHaveLength(1);
	});

	it('saves nothing when nothing changed, or when it changed meanwhile', async () => {
		const item = review();
		const { replaceText } = client().presentations;
		const same = await replaceText({
			itemId: item.id,
			find: 'zzz',
			replace: 'y',
		});
		expect(same).toMatchObject({ changed: false, replaced: 0 });
		expect(writes()).toEqual([]);

		const real = (globalThis.fetch as jest.Mock).getMockImplementation() as (
			...args: Parameters<typeof fetch>
		) => Promise<Response>;
		(globalThis.fetch as jest.Mock).mockImplementation(
			async (...args: Parameters<typeof fetch>) => {
				// Someone saves just before our save arrives.
				if (args[1]?.method === 'PUT') item.version += 1;
				return real(...args);
			},
		);
		const before = item.bytes;
		await expect(
			replaceText({ itemId: item.id, find: 'Next', replace: 'Last' }),
		).rejects.toThrow('changed by someone else while this edit ran');
		expect(item.bytes).toBe(before);
	});

	it('runs every operation on its own', async () => {
		const item = review();
		const on = { itemId: item.id };
		const c = client();
		const added = await c.slides.add({
			...on,
			title: 'Added',
			body: '- x',
			after: 1,
		});
		expect(added).toMatchObject({ changed: true, slide: 2 });
		expect(added).not.toHaveProperty('action');
		expect(await c.slides.duplicate({ ...on, slide: 2 })).toMatchObject({
			slide: 3,
		});
		expect(await c.slides.move({ ...on, slide: 3, after: 0 })).toMatchObject({
			slide: 1,
		});
		await c.slides.setNotes({ ...on, slide: 1, notes: 'Say hi' });
		await c.shapes.setText({ ...on, slide: 1, shape: 2, text: 'Copy' });
		const box = await c.shapes.addText({
			...on,
			slide: 1,
			text: '**Note**',
			x: 1,
			y: 5,
			width: 3,
			color: '#c0392b',
			fontSize: 12,
		});
		const pic = await c.shapes.addImage({
			...on,
			slide: 1,
			file: image,
			x: 9,
			y: 5,
			width: 2,
		});
		await c.shapes.update({ ...on, slide: 1, shape: pic.shape ?? 0, x: 10 });
		const first = slidesIn(item.bytes)[0];
		expect(first).toMatchObject({ title: 'Copy', notes: 'Say hi' });
		expect(first?.shapes.find((s) => s.id === pic.shape)?.box).toEqual({
			x: 10,
			y: 5,
			width: 2,
			height: 1,
		});
		await c.shapes.delete({ ...on, slide: 1, shape: box.shape ?? 0 });
		expect(slidesIn(item.bytes)[0]?.shapes.map((s) => s.id)).not.toContain(
			box.shape,
		);
		const table = await c.tables.add({
			...on,
			slide: 1,
			rows: [['a', 'b'], ['c']],
		});
		const cells = { ...on, slide: 1, table: table.shape ?? 0 };
		await c.tables.updateCell({ ...cells, row: 1, column: 1, text: 'd' });
		expect(
			await c.tables.addRows({ ...cells, rows: [['e', 'f']] }),
		).toMatchObject({ added: 1 });
		expect(await c.tables.deleteRows({ ...cells, fromRow: 1 })).toMatchObject({
			deleted: 1,
		});
		expect(slidesIn(item.bytes)[0]?.shapes.at(-1)?.rows).toEqual([
			['a', 'b'],
			['e', 'f'],
		]);
		await c.slides.delete({ ...on, slide: 1 });
		expect(slidesIn(item.bytes).map((s) => s.title)).toEqual([
			'Review for {{customer}}',
			'Added',
			'Numbers',
			'Next steps',
		]);
	});

	it('comments under the signed-in name, or the one given', async () => {
		const { id } = review();
		await client().comments.add({ itemId: id, slide: 2, comment: 'Source?' });
		const { commentId } = await client().comments.add({
			itemId: id,
			slide: 2,
			comment: 'Fixed',
			author: 'Bo',
		});
		const { comments } = await client().comments.list({ itemId: id });
		expect(comments.map((c) => [c.slide, c.author, c.text])).toEqual([
			[2, 'Ana Silva', 'Source?'],
			[2, 'Bo', 'Fixed'],
		]);
		expect(comments[1]?.id).toBe(commentId);
	});

	it('makes many edits in one save, all or none', async () => {
		const item = review();
		const { edit } = client().presentations;
		const done = await edit({
			itemId: item.id,
			edits: [
				{ action: 'deleteSlide', slide: 1 },
				{ action: 'addSlide', after: 2, title: 'One' },
				{ action: 'addSlide', after: 2, title: 'Two' },
				{
					action: 'updateCell',
					slide: 2,
					table: 3,
					row: 1,
					column: 1,
					text: '9',
				},
				{ action: 'moveSlide', slide: 3, after: 0 },
				{ action: 'setText', slide: 3, shape: 2, text: 'Done' },
			],
		});
		expect(writes()).toHaveLength(1);
		expect(slidesIn(item.bytes).map((s) => s.title)).toEqual([
			'Done',
			'Numbers',
			'One',
			'Two',
		]);
		expect(done.results.map((r) => r.slide)).toEqual([
			undefined,
			3,
			4,
			2,
			1,
			1,
		]);

		const before = item.bytes;
		await expect(
			edit({
				itemId: item.id,
				edits: [
					{ action: 'replaceText', find: 'Done', replace: 'X' },
					{ action: 'deleteSlide', slide: 9 },
				],
			}),
		).rejects.toThrow(
			'Edit 2 (deleteSlide) failed, so none were saved. There is no slide 9: the presentation has 4 (1 to 4).',
		);
		expect(item.bytes).toBe(before);
	});

	it('fetches no deck when a picture cannot be used', async () => {
		const { id } = review();
		await expect(
			client().shapes.addImage({
				itemId: id,
				slide: 1,
				file: {
					base64: Buffer.from('<svg/>').toString('base64'),
					filename: 'a.svg',
				},
			}),
		).rejects.toThrow('not a PNG, JPEG or GIF');
		expect(calls).toEqual([]);
	});
});

describe('what an edit reports', () => {
	it('says nothing changed, and saves nothing, when the text is the same', async () => {
		const item = review();
		const on = { itemId: item.id };
		const c = client();
		const same = [
			await c.slides.setNotes({ ...on, slide: 2, notes: '' }),
			await c.slides.setNotes({ ...on, slide: 1, notes: 'Hello {{customer}}' }),
			await c.shapes.setText({ ...on, slide: 2, shape: 2, text: 'Numbers' }),
			await c.tables.updateCell({
				...on,
				slide: 2,
				table: 3,
				row: 1,
				column: 1,
				text: '1',
			}),
			await c.slides.move({ ...on, slide: 2, after: 1 }),
		];
		expect(same.map((r) => r.changed)).toEqual(same.map(() => false));
		expect(writes()).toEqual([]);
	});

	it('says when a table runs off its slide', async () => {
		const { id } = review();
		const rows = Array.from({ length: 60 }, (_, i) => [`${i}`, 'x']);
		const add = await client().tables.add({ itemId: id, slide: 3, rows });
		expect(add.crowded).toBe(true);
		const more = { itemId: id, slide: 2, table: 3 };
		const few = await client().tables.addRows({ ...more, rows: [['US', '2']] });
		expect(few.crowded).toBeUndefined();
		expect(
			(await client().tables.addRows({ ...more, rows: rows.slice(0, 40) }))
				.crowded,
		).toBe(true);
		const deck = await client().presentations.create({
			path: 'Tables',
			slides: [{ title: 'x', table: rows }],
		});
		expect(deck.crowdedSlides).toEqual([1]);
	});

	it('refuses a path that names a folder', async () => {
		await expect(
			client().presentations.create({ path: 'Decks/', slides: [] }),
		).rejects.toThrow('names a folder');
		expect(calls).toEqual([]);
	});
});

describe('templates', () => {
	const fill = { values: { customer: 'Acme' } };

	it('fills a copy and leaves the template as it was', async () => {
		const item = review();
		const before = item.bytes;
		const filled = await client().presentations.fillTemplate({
			itemId: item.id,
			values: { ...fill.values, none: 'x' },
			saveAs: { path: 'Decks/Acme' },
		});
		expect(filled).toMatchObject({
			filled: { customer: 2 },
			notFound: ['none'],
			unfilled: [],
			presentation: { name: 'Acme.pptx' },
		});
		expect(item.bytes).toBe(before);
		expect(
			slidesIn(byPath('Decks/Acme.pptx')?.bytes as Uint8Array)[0],
		).toMatchObject({ title: 'Review for Acme', notes: 'Hello Acme' });
	});

	it('fills in place, and makes no copy when nothing matched', async () => {
		const item = review();
		await expect(
			client().presentations.fillTemplate({
				itemId: item.id,
				values: { nope: 'x' },
				saveAs: { path: 'Copy' },
			}),
		).rejects.toThrow('None of the values matched');
		expect(writes()).toEqual([]);
		await client().presentations.fillTemplate({ itemId: item.id, ...fill });
		expect(slidesIn(item.bytes)[0]?.title).toBe('Review for Acme');
	});

	it('takes a name with its braces, and refuses the same name twice', async () => {
		const { id } = review();
		const fillWith = (values: Record<string, string>) =>
			client().presentations.fillTemplate({ itemId: id, values });
		await expect(fillWith({ customer: 'A', ' customer': 'B' })).rejects.toThrow(
			'for the same placeholder',
		);
		expect(await fillWith({ '{{customer}}': 'Acme' })).toMatchObject({
			filled: { '{{customer}}': 2 },
			notFound: [],
		});
	});

	it('replaces another file by its id, never the template', async () => {
		const item = review();
		const old = add('Decks/Old.pptx', deckOf([{ title: 'old' }]));
		const to = (path: string) =>
			client().presentations.fillTemplate({
				itemId: item.id,
				...fill,
				saveAs: { path, conflictBehavior: 'replace' },
			});
		await to('Decks/Old');
		expect(old.version).toBe(2);
		expect(writes()[0]?.headers['if-match']).toBe(`"{${old.id}},1"`);
		await expect(to('Decks/Review.pptx')).rejects.toThrow('template itself');
		expect((await to('Decks/Fresh')).presentation.name).toBe('Fresh.pptx');
	});
});

describe('refusals', () => {
	it('checks inputs before anything runs, and keeps caller data out of the message', async () => {
		// A JavaScript caller can pass anything.
		const bad = (input: object) =>
			client()
				.presentations.edit({ itemId: 'x', ...input } as never)
				.catch((e: Error) => e.message);
		expect(await bad({ edits: [{ action: 'deleteSlide', slide: '1' }] })).toBe(
			'Invalid input. edits[0].slide: Invalid input: expected number, received string',
		);
		expect(
			await bad({
				edits: [{ action: 'fillTemplate', values: { secretName: 5 } }],
			}),
		).not.toContain('secretName');
		expect(await bad({ edits: [] })).toContain('edits:');
		// "slide" for "slides" would have replaced on every slide.
		expect(
			await bad({
				edits: [{ action: 'replaceText', find: 'a', replace: 'b', slide: 2 }],
			}),
		).toContain('edits[0]: Unrecognized key: "slide"');
		expect(
			await client()
				.slides.add({ itemId: 'x', title: 'T', bullets: ['a'] } as never)
				.catch((e: Error) => e.message),
		).toContain('Unrecognized key: "bullets"');
		expect(calls).toEqual([]);
	});

	const refuse = (status: number, code: string, message: string) =>
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				respond(status, { error: { code, message } }),
			);

	it('says plainly when the account has no OneDrive', async () => {
		for (const [status, message, says] of [
			[400, 'Tenant does not have a SPO license.', 'has no OneDrive'],
			[404, "User's mysite not found.", 'not set up yet'],
		] as const) {
			refuse(status, 'x', message);
			const error: Error = await client()
				.presentations.list({})
				.then(
					() => new Error('did not fail'),
					(e) => e,
				);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(says);
			// Hub shows the first 200 characters.
			expect(error.message.length).toBeLessThanOrEqual(200);
		}
	});

	it('says what to do about a refused save, and keeps what OneDrive answered', async () => {
		const { id } = review();
		const real = (globalThis.fetch as jest.Mock).getMockImplementation() as (
			...args: Parameters<typeof fetch>
		) => Promise<Response>;
		(globalThis.fetch as jest.Mock).mockImplementation(
			async (...args: Parameters<typeof fetch>) =>
				args[1]?.method === 'PUT' && String(args[0]).includes('/items/')
					? respond(412, {
							error: {
								code: 'resourceModified',
								message: 'eTag mismatch',
								innerError: { 'request-id': 'r1' },
							},
						})
					: real(...args),
		);
		const refused = await client()
			.slides.delete({ itemId: id, slide: 1 })
			.catch((e: unknown) => e);
		expect(refused).toMatchObject({
			status: 412,
			message: expect.stringContaining('changed by someone else'),
			body: {
				error: {
					code: 'resourceModified',
					innerError: { 'request-id': 'r1' },
				},
			},
			cause: { status: 412, body: { error: { message: 'eTag mismatch' } } },
		});
		// The deck that was being saved is not handed on with the error.
		const { request, cause } = refused as ApiError & { cause: ApiError };
		expect(request.method).toBe('PUT');
		expect(request).not.toHaveProperty('body');
		expect(cause.request).not.toHaveProperty('body');
		await expect(
			client().presentations.create({ path: 'Decks/Review', slides: [] }),
		).rejects.toMatchObject({
			status: 409,
			message: expect.stringContaining('already exists'),
		});
	});

	it('passes other refusals through', async () => {
		await expect(
			client().presentations.read({ itemId: 'nope' }),
		).rejects.toMatchObject({ status: 404 });
	});

	it('waits out a 429 on a download, and hands back a long one', async () => {
		const { id } = review();
		const real = (globalThis.fetch as jest.Mock).getMockImplementation() as (
			...args: Parameters<typeof fetch>
		) => Promise<Response>;
		let wait = '0';
		let refused = 0;
		(globalThis.fetch as jest.Mock).mockImplementation(
			async (...args: Parameters<typeof fetch>) => {
				if (String(args[0]).endsWith('/content') && refused < 2) {
					refused += 1;
					return new Response('{}', {
						status: 429,
						headers: { 'retry-after': wait },
					});
				}
				return real(...args);
			},
		);
		const read = await client().presentations.read({ itemId: id });
		expect(read.totalSlides).toBe(3);
		[wait, refused] = ['600', 0];
		await expect(
			client().presentations.read({ itemId: id }),
		).rejects.toMatchObject({ status: 429, retryAfter: 600_000 });
		expect(refused).toBe(1);
	});

	it('reads Retry-After as seconds or a date', () => {
		expect(retryAfterMs('2')).toBe(2000);
		expect(retryAfterMs(new Date(Date.now() - 1000).toUTCString())).toBe(0);
		expect(retryAfterMs('soon')).toBeUndefined();
	});
});

it('opens what it saved', () => {
	expect(Deck.open(review().bytes).slides()).toHaveLength(3);
});
