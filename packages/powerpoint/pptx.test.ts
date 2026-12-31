import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { deckOf, textIn } from './fake-drive';
import type { Picture } from './pptx';
import {
	addComment,
	addRows,
	addSlide,
	addTextBox,
	createDeck,
	Deck,
	deleteRows,
	deleteShape,
	deleteSlide,
	duplicateSlide,
	fitText,
	listComments,
	moveSlide,
	readPicture,
	setNotes,
	shapeById,
	textOnly,
	updateCell,
	updateShape,
	writeText,
} from './pptx';
import { CONTENT_TYPE, REL } from './pptx/package';
import { tableRows } from './pptx/tables';
import { below, kids, NS, rootOf } from './pptx/xml';
import { readZip } from './pptx/zip';

const PNG = Buffer.from(
	'iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAIAAADwyuo0AAAAEklEQVR4nGP4z8AARwzIHAYGAF/kA/2KgfjHAAAAAElFTkSuQmCC',
	'base64',
);
const picture: Picture = readPicture(new Uint8Array(PNG));

const newDeck = (...slides: Parameters<typeof createDeck>[0]) =>
	createDeck(slides).deck;
/** Saves and opens again: what a person who gets the file has. */
const saved = (deck: Deck) => Deck.open(deck.save());
const slide = (deck: Deck, n: number) => {
	const part = deck.slides()[n - 1];
	if (!part) throw new Error(`no slide ${n}`);
	return part;
};
const titles = (deck: Deck) =>
	deck.slides().map((part, i) => deck.view(part, i + 1).title);
const xmlOf = (bytes: Uint8Array, part: string) =>
	strFromU8(unzipSync(bytes)[part] as Uint8Array);

/** Rewrites one part of a saved deck, to make files our own writer does not. */
function patch(
	bytes: Uint8Array,
	part: string,
	change: (xml: string) => string,
): Uint8Array {
	const parts = unzipSync(bytes);
	parts[part] = strToU8(change(strFromU8(parts[part] as Uint8Array)));
	return zipSync(parts);
}

/** Every relationship leads to a part that is there and has a content type, and every r:id is defined. */
function problems(deck: Deck): string[] {
	const out: string[] = [];
	for (const part of ['', ...deck.pkg.reachable()]) {
		const rels = deck.pkg.relationshipsOf(part);
		for (const r of rels)
			if (!r.external && !deck.pkg.has(r.target))
				out.push(`${part} -> ${r.target}`);
		if (!part.endsWith('.xml')) continue;
		if (!deck.pkg.contentTypeOf(part)) out.push(`${part} has no type`);
		const ids = new Set(rels.map((r) => r.id));
		for (const m of deck.pkg
			.xml(part)
			.toString()
			.matchAll(/\sr:(?:id|embed|link|pict)="([^"]*)"/g))
			if (m[1] && !ids.has(m[1])) out.push(`${part} uses ${m[1]}`);
	}
	return out;
}

describe('a new deck', () => {
	it('picks a layout for each kind of slide', () => {
		const deck = saved(
			newDeck(
				{ title: 'Opening' },
				{ title: 'Text', body: '- a' },
				{ title: 'Columns', body: '- a', rightBody: '- b' },
				{ title: 'Picture', body: '- a', image: { picture } },
				{ title: 'Alone' },
				{ title: 'Part two', subtitle: 'Costs' },
				{ title: 'Part three', layout: 'section header' },
			),
		);
		expect(
			deck.slides().map((part, i) => deck.view(part, i + 1).layout),
		).toEqual([
			'Title Slide',
			'Title and Content',
			'Two Content',
			'Two Content',
			'Title Only',
			'Title Slide',
			'Section Header',
		]);
		expect(problems(deck)).toEqual([]);
	});

	it('writes Markdown as paragraphs with levels, formatting and links', () => {
		const deck = saved(
			newDeck({
				title: 'T',
				body: 'Intro\n\n- **bold** and *it*\n  - deep\n1. one\n2. two\n\n[site](https://example.com) and [bad](javascript:x)\n<Client name> &amp; Co',
			}),
		);
		const view = deck.view(slide(deck, 1), 1);
		expect(view.shapes[1]?.paragraphs).toEqual([
			{ text: 'Intro' },
			{ text: 'bold and it' },
			{ text: 'deep', level: 1 },
			{ text: 'one' },
			{ text: 'two' },
			{ text: 'site and bad' },
			{ text: '<Client name> & Co' },
		]);
		const xml = deck.pkg.xml(slide(deck, 1)).toString();
		expect(xml).toMatch(/<a:rPr b="1"\/><a:t>bold/);
		expect(xml).toMatch(/<a:rPr i="1"\/><a:t>it</);
		expect(xml).toContain('<a:buAutoNum type="arabicPeriod"/>');
		// Lines outside the lists lose the bullet the layout would give them.
		expect(xml).toMatch(/<a:pPr marL="0" indent="0"><a:buNone\/>/);
		const links = deck.pkg
			.relationshipsOf(slide(deck, 1))
			.filter((r) => r.external);
		expect(links.map((l) => l.target)).toEqual(['https://example.com']);
	});

	it('puts text and a table from the same Markdown one under the other', () => {
		const deck = newDeck({
			title: 'T',
			body: 'In millions\n\n| A | B |\n|---|---|\n| 1 | 2 |',
		});
		const [, text, table] = deck.view(slide(deck, 1), 1).shapes;
		expect(table?.rows).toEqual([
			['A', 'B'],
			['1', '2'],
		]);
		const bottom = (text?.box?.y ?? 0) + (text?.box?.height ?? 0);
		expect(table?.box?.y).toBeGreaterThanOrEqual(bottom);
	});

	it('refuses content that would overlap', () => {
		expect(() =>
			newDeck({ body: 'a', rightBody: 'b', image: { picture } }),
		).toThrow('rightBody fills the right half');
		expect(() => newDeck({ table: [['a']], image: { picture } })).toThrow(
			'a table or an image',
		);
		expect(() =>
			newDeck({ body: '|a|\n|-|\n|1|\n\nx\n\n|b|\n|-|\n|2|' }),
		).toThrow('one table');
	});

	it('names the layouts when the one asked for is not there', () => {
		expect(() => newDeck({ title: 'x', layout: 'Fancy' })).toThrow(
			/no layout with that name. It has: Title Slide, Title and Content/,
		);
		expect(() => newDeck({ title: 'x', layout: 'Blank' })).toThrow(
			'The layout "Blank" has no place for a title',
		);
	});

	it('shrinks long text to fit, and says when even that is not enough', () => {
		const bullets = (n: number) =>
			Array.from({ length: n }, (_, i) => `- Point number ${i}`).join('\n');
		const { deck, crowded } = createDeck([
			{ title: 'Short', body: bullets(3) },
			{ title: 'Long', body: bullets(16) },
			{ title: 'Far too long', body: bullets(80) },
		]);
		expect(crowded).toEqual([3]);
		const scale = (n: number) =>
			/normAutofit fontScale="(\d+)"/.exec(
				deck.pkg.xml(slide(deck, n)).toString(),
			)?.[1];
		expect(scale(1)).toBeUndefined();
		expect(Number(scale(2))).toBeGreaterThan(50_000);
		expect(scale(3)).toBe('50000');
	});

	it('takes a colour, a font and a dark look, with text that can be read', () => {
		const { deck } = createDeck([{ title: 'A', table: [['H'], ['1']] }], {
			style: { accent: 'f2b233', font: 'A & B', dark: true },
			title: 'Say "hi" <now>',
		});
		const bytes = deck.save();
		const theme = xmlOf(bytes, 'ppt/theme/theme1.xml');
		expect(theme).toContain('<a:accent1><a:srgbClr val="F2B233"/>');
		expect(theme).toContain('typeface="A &amp; B"');
		expect(xmlOf(bytes, 'ppt/slideMasters/slideMaster1.xml')).toContain(
			'<p:clrMap bg1="dk1" tx1="lt1"',
		);
		// The table header is white in PowerPoint's style: dark on a light colour.
		expect(xmlOf(bytes, 'ppt/slides/slide1.xml')).toMatch(
			/1A1F2B"\/><\/a:solidFill><\/a:rPr><a:t>H</,
		);
		expect(xmlOf(bytes, 'docProps/core.xml')).toContain(
			'Say &quot;hi&quot; &lt;now&gt;',
		);
		expect(problems(Deck.open(bytes))).toEqual([]);
	});

	it('strips characters a file cannot hold', () => {
		const deck = saved(newDeck({ title: 'a\u0001b\ud800c\u000bd' }));
		expect(titles(deck)).toEqual(['abc d']);
		// A Windows line end leaves nothing behind either.
		expect(
			deck.pkg.xml(slide(newDeck({ title: 'a\r\nb' }), 1)).toString(),
		).not.toMatch(/<a:t>[^<]*\n/);
	});
});

describe('opening a file', () => {
	it('refuses what is not a .pptx, and says what it is', () => {
		const open = (bytes: Uint8Array) => () => Deck.open(bytes);
		expect(open(strToU8('hello'))).toThrow('not a valid zip');
		expect(open(new Uint8Array())).toThrow('not a valid zip');
		expect(open(zipSync({ 'a.txt': strToU8('x') }))).toThrow(
			'no [Content_Types].xml',
		);
		expect(open(Uint8Array.of(0xd0, 0xcf, 0x11, 0xe0, 1, 2))).toThrow(
			'password-protected or in the old .ppt format',
		);
		const macro = patch(deckOf([{}]), '[Content_Types].xml', (xml) =>
			xml.replace(
				CONTENT_TYPE.presentation,
				'application/vnd.ms-powerpoint.presentation.macroEnabled.main+xml',
			),
		);
		expect(open(macro)).toThrow('macroEnabled');
	});

	it('stops unpacking a part that grows far past the size it declares', () => {
		const bomb = patch(deckOf([{ title: 'x' }]), 'ppt/slides/slide1.xml', () =>
			' '.repeat(40 * 1024 * 1024),
		);
		// The directory says the slide is small.
		const view = new DataView(bomb.buffer);
		for (let at = 0; at < bomb.length - 46; at += 1) {
			if (view.getUint32(at, true) !== 0x02014b50) continue;
			const name = strFromU8(
				bomb.subarray(at + 46, at + 46 + view.getUint16(at + 28, true)),
			);
			if (name === 'ppt/slides/slide1.xml') view.setUint32(at + 24, 10, true);
		}
		const deck = Deck.open(bomb);
		expect(() => deck.view(slide(deck, 1), 1)).toThrow(
			'larger than the file says',
		);
	});

	it('refuses broken XML instead of saving half of it', () => {
		const broken = patch(
			deckOf([{ title: 'x' }]),
			'ppt/slides/slide1.xml',
			(xml) => xml.replace('</p:cSld>', ''),
		);
		const deck = Deck.open(broken);
		expect(() => deck.replaceText('x', 'y')).toThrow('not valid XML');
	});

	it('keeps the exact packed bytes of everything an edit does not touch', () => {
		const bytes = deckOf([{ title: 'one' }, { image: { picture } }]);
		const deck = Deck.open(bytes);
		deck.replaceText('one', 'two');
		const [before, after] = [readZip(bytes, 999), readZip(deck.save(), 999)];
		expect([...after.keys()].sort()).toEqual([...before.keys()].sort());
		const changed = [...before].filter(([name, entry]) =>
			Buffer.compare(entry.data, after.get(name)?.data ?? new Uint8Array()),
		);
		expect(changed.map(([name]) => name)).toEqual(['ppt/slides/slide1.xml']);
		// Another zip reader agrees with ours.
		expect(Object.keys(unzipSync(deck.save()))).toHaveLength(before.size);
	});
});

describe('finding and replacing', () => {
	/** A slide whose title is these XML runs. */
	const withRuns = (runs: string) =>
		Deck.open(
			patch(deckOf([{ title: 'TITLE' }]), 'ppt/slides/slide1.xml', (xml) =>
				xml.replace(/<a:r><a:t>TITLE<\/a:t><\/a:r>/, runs),
			),
		);

	it('replaces a match across runs, in the look of its first run', () => {
		const deck = withRuns(
			'<a:r><a:t>Hello AC</a:t></a:r><a:r><a:rPr b="1"/><a:t>ME Co</a:t></a:r><a:r><a:t>rp and ACME Corp</a:t></a:r>',
		);
		expect(deck.replaceText('ACME Corp', 'Acme')).toBe(2);
		expect(titles(deck)).toEqual(['Hello Acme and Acme']);
		expect(deck.pkg.xml(slide(deck, 1)).toString()).toContain(
			'<a:t>Hello Acme</a:t></a:r><a:r><a:rPr b="1"/><a:t></a:t>'.replace(
				'<a:t></a:t>',
				'<a:t/>',
			),
		);
	});

	it('starts a new line for a line feed, with the same look', () => {
		const deck = withRuns('<a:r><a:rPr b="1"/><a:t>a X b</a:t></a:r>');
		deck.replaceText('X', 'one\ntwo');
		expect(titles(saved(deck))).toEqual(['a one\ntwo b']);
		expect(deck.pkg.xml(slide(deck, 1)).toString()).toContain(
			'<a:t>a one</a:t></a:r><a:br><a:rPr b="1"/></a:br><a:r><a:rPr b="1"/><a:t>two b</a:t>',
		);
	});

	it('leaves the slide number and a match across a line break alone', () => {
		const deck = withRuns(
			'<a:r><a:t>Page </a:t></a:r><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:t>7</a:t></a:fld><a:br/><a:r><a:t>end</a:t></a:r>',
		);
		expect(deck.replaceText('7', '8')).toBe(0);
		expect(deck.replaceText('Page 7', 'x')).toBe(0);
		expect(deck.replaceText('end', 'fin')).toBe(1);
		expect(titles(deck)).toEqual(['Page 7\nfin']);
		// A shape with a field in it is not rewritten whole.
		expect(() =>
			writeText(
				deck,
				slide(deck, 1),
				shapeById(deck, slide(deck, 1), 2).el,
				textOnly('new'),
			),
		).toThrow('a field PowerPoint fills in');
	});

	it('honours case, whole words, slides and notes', () => {
		const make = () =>
			newDeck(
				{ title: 'cat Cat category', notes: 'cat' },
				{ title: 'cat', table: [['cat']] },
			);
		expect(make().replaceText('cat', 'dog')).toBe(5);
		expect(make().replaceText('cat', 'dog', { wholeWord: true })).toBe(4);
		expect(make().replaceText('cat', 'dog', { matchCase: false })).toBe(6);
		expect(make().replaceText('cat', 'dog', { notes: false })).toBe(4);
		const deck = make();
		expect(deck.replaceText('cat', 'dog', { slides: [slide(deck, 2)] })).toBe(
			2,
		);
	});

	it('fills every placeholder in one pass, layouts and notes included', () => {
		const bytes = patch(
			deckOf([
				{
					title: 'For {{ name }} and {{name}}',
					body: '{{a}} {{missing}}',
					notes: 'Hi {{name}}',
				},
			]),
			'ppt/slideLayouts/slideLayout2.xml',
			(xml) =>
				xml.replace(
					'</p:spTree>',
					'<p:sp><p:nvSpPr><p:cNvPr id="90" name="Fixed"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:p><a:r><a:t>© {{name}}</a:t></a:r></a:p></p:txBody></p:sp></p:spTree>',
				),
		);
		const deck = Deck.open(bytes);
		expect(deck.placeholders()).toEqual(['name', 'a', 'missing']);
		expect(deck.fillPlaceholders({ name: '{{a}}', a: 'A', none: 'x' })).toEqual(
			{ filled: { name: 4, a: 1 }, notFound: ['none'], changed: true },
		);
		expect(textIn(deck.save())[0]).toEqual([
			'For {{a}} and {{a}}',
			'A {{missing}}',
		]);
		expect(xmlOf(deck.save(), 'ppt/slideLayouts/slideLayout2.xml')).toContain(
			'© {{a}}',
		);
	});

	it('stays quick on a paragraph with many runs and matches', () => {
		const run = '<a:r><a:t>ab</a:t></a:r>';
		const once = (n: number) => {
			const deck = withRuns(run.repeat(n));
			const start = performance.now();
			expect(deck.replaceText('ba', 'x')).toBe(n - 1);
			return performance.now() - start;
		};
		// The best of three, so a busy machine does not decide the result.
		const time = (n: number) => Math.min(once(n), once(n), once(n));
		const [small, large] = [time(2000), time(16_000)];
		// Eight times the runs: far from the 64 times of a loop in a loop.
		expect(large).toBeLessThan(small * 30 + 50);
	});

	it('stops text that multiplies past what one call may add', () => {
		const deck = newDeck({ title: 'x'.repeat(100) });
		expect(() => deck.replaceText('x', 'y'.repeat(50_000))).toThrow(
			'more text than one call may',
		);
	});
});

describe('the list of slides', () => {
	const abc = () => newDeck({ title: 'A' }, { title: 'B' }, { title: 'C' });

	it('moves slides', () => {
		const deck = abc();
		expect(moveSlide(deck, slide(deck, 3), null)).toBe(true);
		expect(titles(deck)).toEqual(['C', 'A', 'B']);
		expect(moveSlide(deck, slide(deck, 1), slide(deck, 2))).toBe(true);
		expect(titles(saved(deck))).toEqual(['A', 'C', 'B']);
		expect(moveSlide(deck, slide(deck, 2), slide(deck, 1))).toBe(false);
	});

	it('copies a slide with its own notes, and shares its picture', () => {
		const deck = newDeck({
			title: 'A',
			body: 'x',
			image: { picture },
			notes: 'mine',
		});
		addComment(deck, slide(deck, 1), { comment: 'c', author: 'Ana' });
		const copy = duplicateSlide(deck, slide(deck, 1), slide(deck, 1));
		setNotes(deck, copy, 'changed');
		const again = saved(deck);
		const [first, second] = [1, 2].map((n) => again.view(slide(again, n), n));
		expect(first).toMatchObject({ notes: 'mine', comments: 1 });
		expect(second).toMatchObject({ title: 'A', notes: 'changed' });
		expect(second?.comments).toBeUndefined();
		const media = [...again.pkg.reachable()].filter((p) => p.includes('media'));
		expect(media).toHaveLength(1);
		// The copy's notes page points back at the copy.
		const notes = again.pkg.related(slide(again, 2), REL.notesSlide) ?? '';
		expect(again.pkg.related(notes, REL.slide)).toBe(slide(again, 2));
		expect(problems(again)).toEqual([]);
	});

	it('copies a chart with the slide, so each has its own numbers', () => {
		const deck = withChart();
		const copy = duplicateSlide(deck, slide(deck, 1), slide(deck, 1));
		const charts = [slide(deck, 1), copy].map((part) =>
			deck.pkg.related(part, REL.chart),
		);
		expect(charts[0]).not.toBe(charts[1]);
		expect(deck.view(copy, 2).shapes.at(-1)?.chart).toEqual({
			types: ['bar'],
			title: 'Sales',
			categories: ['Q1', 'Q2', 'Q3'],
			series: [{ name: 'EU', values: [1.5, null, 3] }],
		});
		expect(problems(saved(deck))).toEqual([]);
	});

	it('deletes a slide with what only it used, and links to it', () => {
		const deck = newDeck(
			{ title: 'A' },
			{ title: 'B', image: { picture }, notes: 'secret' },
			{ title: 'C', body: 'jump' },
		);
		const [, b, c] = deck.slides() as [string, string, string];
		// A button on slide 3 that jumps to slide 2.
		const id = deck.pkg.relate(c, REL.slide, b);
		const run = below(rootOf(deck.pkg.xml(c)), 'a:r').at(-1);
		run?.insertBefore(
			deck.pkg
				.xml(c)
				.importNode(
					parse(
						`<a:rPr xmlns:a="${NS.a}" xmlns:r="${NS.r}"><a:hlinkClick r:id="${id}" action="ppaction://hlinksldjump"/></a:rPr>`,
					),
					true,
				),
			run.firstChild,
		);
		deck.pkg.touch(c);
		expect(problems(deck)).toEqual([]);
		deleteSlide(deck, b);
		const bytes = deck.save();
		const again = Deck.open(bytes);
		expect(titles(again)).toEqual(['A', 'C']);
		expect(problems(again)).toEqual([]);
		const names = [...readZip(bytes, 999).keys()];
		expect(names.filter((n) => /media|notesSlide\d/.test(n))).toEqual([]);
		expect(xmlOf(bytes, c)).not.toContain('hlinkClick');
	});

	it('keeps sections in step with the slides', () => {
		const ids = [256, 257, 258];
		const section = (name: string, list: number[]) =>
			`<p14:section name="${name}" id="{00000000-0000-0000-0000-00000000000${name.length}}"><p14:sldIdLst>${list.map((n) => `<p14:sldId id="${n}"/>`).join('')}</p14:sldIdLst></p14:section>`;
		const deck = Deck.open(
			patch(abc().save(), 'ppt/presentation.xml', (xml) =>
				xml.replace(
					'</p:presentation>',
					`<p:extLst><p:ext uri="{521415D9-36F7-43E2-AB2F-B90AF26B5E84}"><p14:sectionLst xmlns:p14="${NS.p14}">${section('I', [ids[0] as number])}${section('II', ids.slice(1))}</p14:sectionLst></p:ext></p:extLst></p:presentation>`,
				),
			),
		);
		const sections = () =>
			below(deck.root, 'p14:section').map((s) =>
				below(s, 'p14:sldId').map((el) => Number(el.getAttribute('id'))),
			);
		moveSlide(deck, slide(deck, 3), slide(deck, 1));
		expect(sections()).toEqual([[256, 258], [257]]);
		duplicateSlide(deck, slide(deck, 3), slide(deck, 3));
		expect(sections()).toEqual([
			[256, 258],
			[257, 259],
		]);
		deleteSlide(deck, slide(deck, 1));
		expect(sections()).toEqual([[258], [257, 259]]);
	});

	it('can lose every slide and take new ones', () => {
		const deck = newDeck({ title: 'Sample' });
		deleteSlide(deck, slide(deck, 1));
		const empty = saved(deck);
		expect(empty.slides()).toEqual([]);
		addSlide(empty, { title: 'Fresh' }, null);
		expect(titles(saved(empty))).toEqual(['Fresh']);
	});

	it('writes, replaces and clears notes', () => {
		const deck = newDeck({ title: 'A' }, { title: 'B' });
		setNotes(deck, slide(deck, 1), 'one\ntwo');
		setNotes(deck, slide(deck, 2), 'other');
		expect(deck.notes(slide(deck, 1))).toBe('one\ntwo');
		setNotes(deck, slide(deck, 1), '');
		const again = saved(deck);
		expect(again.notes(slide(again, 1))).toBe('');
		expect(again.notes(slide(again, 2))).toBe('other');
		expect(problems(again)).toEqual([]);
		expect(kids(again.root).map((el) => el.localName)).toEqual([
			'sldMasterIdLst',
			'notesMasterIdLst',
			'sldIdLst',
			'sldSz',
			'notesSz',
			'defaultTextStyle',
		]);
	});

	it('gives a new slide the slide number its neighbours show', () => {
		const number =
			'<p:sp><p:nvSpPr><p:cNvPr id="9" name="No"/><p:cNvSpPr/><p:nvPr><p:ph type="sldNum" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:p><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:t>1</a:t></a:fld></a:p></p:txBody></p:sp>';
		const deck = Deck.open(
			patch(
				deckOf([{ title: 'A', body: 'x' }]),
				'ppt/slides/slide1.xml',
				(xml) => xml.replace('</p:spTree>', `${number}</p:spTree>`),
			),
		);
		const { part } = addSlide(deck, { title: 'B', body: 'y' }, slide(deck, 1));
		expect(deck.pkg.xml(part).toString()).toContain('type="slidenum"');
	});
});

describe('decks from other templates', () => {
	it('goes by the slots of layouts that name no type', () => {
		let bytes = deckOf([{ title: 'A' }]);
		for (let i = 1; i <= 6; i += 1)
			bytes = patch(bytes, `ppt/slideLayouts/slideLayout${i}.xml`, (xml) =>
				xml.replace(/ type="[a-zA-Z]+" preserve/, ' preserve'),
			);
		const deck = Deck.open(bytes);
		const layout = (content: Parameters<typeof addSlide>[1]) =>
			deck.view(addSlide(deck, content, slide(deck, 1)).part, 0).layout;
		expect(layout({ title: 'x', body: 'y' })).toBe('Title and Content');
		expect(layout({ title: 'x', body: 'y', rightBody: 'z' })).toBe(
			'Two Content',
		);
		expect(layout({ title: 'x' })).toBe('Title Only');
		expect(layout({ title: 'x', subtitle: 'y' })).toBe('Title Slide');
	});

	it('writes place and font on the slide when the layout numbers no slots', () => {
		let bytes = deckOf([{ title: 'A' }]);
		bytes = patch(bytes, 'ppt/slideLayouts/slideLayout4.xml', (xml) =>
			xml
				.replace(/ sz="half" idx="\d"/g, ' type="body"')
				.replace(
					'<a:p><a:r><a:t>Click to add title',
					'<a:p><a:pPr algn="ctr"/><a:r><a:rPr sz="4400"/><a:t>Click to add title',
				),
		);
		const deck = Deck.open(bytes);
		const { part } = addSlide(
			deck,
			{ title: 'T', body: '- left', rightBody: '- right' },
			slide(deck, 1),
		);
		const xml = deck.pkg.xml(part).toString();
		expect(xml).toContain('<a:pPr algn="ctr"/><a:r><a:rPr sz="4400"/><a:t>T<');
		const [, left, right] = deck.view(part, 2).shapes.map((s) => s.box?.x ?? 0);
		expect(right).toBeGreaterThan((left ?? 0) + 5);
		expect(xml.match(/<a:off /g)?.length).toBeGreaterThanOrEqual(3);
	});

	it('declares new relationship files in a deck that lists each one, as LibreOffice does', () => {
		const rels = 'application/vnd.openxmlformats-package.relationships+xml';
		const bytes = deckOf([{ title: 'A', notes: 'n' }]);
		const names = [...readZip(bytes, 999).keys()];
		const deck = Deck.open(
			patch(bytes, '[Content_Types].xml', (xml) =>
				xml.replace(
					`<Default Extension="rels" ContentType="${rels}"/>`,
					names
						.filter((n) => n.endsWith('.rels'))
						.map((n) => `<Override PartName="/${n}" ContentType="${rels}"/>`)
						.join(''),
				),
			),
		);
		const copy = duplicateSlide(deck, slide(deck, 1), slide(deck, 1));
		addSlide(deck, { title: 'B' }, copy);
		const undeclared = () => {
			const out = deck.save();
			const types = xmlOf(out, '[Content_Types].xml');
			const listed = [...types.matchAll(/PartName="\/([^"]+\.rels)"/g)].map(
				(m) => m[1] as string,
			);
			const there = [...readZip(out, 999).keys()].filter((n) =>
				n.endsWith('.rels'),
			);
			return [listed.sort(), there.sort()];
		};
		const [listed, there] = undeclared();
		expect(listed).toEqual(there);
		deleteSlide(deck, copy);
		const [after, left] = undeclared();
		expect(after).toEqual(left);
	});

	it('writes a title as a text box when no layout has one', () => {
		let bytes = deckOf([{ layout: 'Blank' }]);
		bytes = patch(bytes, 'ppt/slideMasters/slideMaster1.xml', (xml) =>
			xml.replace(
				/<p:sldLayoutIdLst>.*<\/p:sldLayoutIdLst>/,
				'<p:sldLayoutIdLst><p:sldLayoutId id="2147483654" r:id="rId6"/></p:sldLayoutIdLst>',
			),
		);
		const deck = Deck.open(bytes);
		const { part } = addSlide(
			deck,
			{ title: 'Loose', body: '- text' },
			slide(deck, 1),
		);
		const view = deck.view(part, 2);
		expect(view.shapes.map((s) => s.type)).toEqual(['text', 'text']);
		expect(view.shapes[0]?.paragraphs).toEqual([{ text: 'Loose' }]);
		const [top, under] = view.shapes.map((s) => s.box);
		expect(under?.y).toBeGreaterThanOrEqual((top?.y ?? 0) + (top?.height ?? 0));
	});
});

describe('shapes', () => {
	it('rewrites text and keeps the look each level had', () => {
		const deck = Deck.open(
			patch(
				deckOf([{ title: 'T', body: '- a\n  - b' }]),
				'ppt/slides/slide1.xml',
				(xml) =>
					xml
						.replace(
							'<a:r><a:t>a</a:t></a:r>',
							'<a:r><a:rPr sz="3000" b="1"/><a:t>a</a:t></a:r>',
						)
						.replace(
							'<a:r><a:t>b</a:t></a:r>',
							'<a:r><a:rPr sz="1000"/><a:t>b</a:t></a:r>',
						),
			),
		);
		const part = slide(deck, 1);
		writeText(
			deck,
			part,
			shapeById(deck, part, 3).el,
			textOnly('- one\n- two\n  - three'),
		);
		const xml = deck.pkg.xml(part).toString();
		expect(xml.match(/<a:rPr sz="3000" b="1"\/>/g)).toHaveLength(2);
		expect(xml).toContain('<a:rPr sz="1000"/><a:t>three');
		// Plain lines keep the bullets of the text they replace.
		writeText(deck, part, shapeById(deck, part, 3).el, textOnly('x\ny'));
		expect(deck.pkg.xml(part).toString()).not.toContain('buNone');
	});

	it('refuses a table as text, and an unknown shape by listing the known', () => {
		const deck = newDeck({ title: 'T' });
		expect(() => textOnly('|a|\n|-|\n|1|')).toThrow('cannot hold a table');
		expect(() => shapeById(deck, slide(deck, 1), 99)).toThrow(
			'no shape 99. Its shapes are 2',
		);
	});

	it('moves a shape off its layout position, and scales a table', () => {
		const deck = newDeck({ title: 'T', table: [['a', 'b']] });
		const part = slide(deck, 1);
		updateShape(deck, part, { shape: 2, box: { x: 2 } });
		updateShape(deck, part, { shape: 3, box: { width: 4 }, altText: 'Data' });
		const [title, table] = deck.view(part, 1).shapes;
		expect(title?.box).toEqual({ x: 2, y: 0.45, width: 11.83, height: 1.05 });
		expect(table).toMatchObject({ altText: 'Data', box: { width: 4 } });
		const columns = below(rootOf(deck.pkg.xml(part)), 'a:gridCol').map((el) =>
			Number(el.getAttribute('w')),
		);
		expect(columns).toEqual([1_828_800, 1_828_800]);
	});

	const GROUP =
		'<p:grpSp><p:nvGrpSpPr><p:cNvPr id="20" name="G"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="914400" y="914400"/><a:ext cx="1828800" cy="1828800"/><a:chOff x="0" y="0"/><a:chExt cx="914400" cy="914400"/></a:xfrm></p:grpSpPr><p:sp><p:nvSpPr><p:cNvPr id="21" name="In"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="457200" y="0"/><a:ext cx="457200" cy="457200"/></a:xfrm></p:spPr><p:txBody><a:bodyPr/><a:p><a:r><a:t>in group</a:t></a:r></a:p></p:txBody></p:sp></p:grpSp>';
	const withShapes = (xml: string, after = '') =>
		Deck.open(
			patch(deckOf([{ title: 'T' }]), 'ppt/slides/slide1.xml', (s) =>
				s
					.replace('</p:spTree>', `${xml}</p:spTree>`)
					.replace('</p:sld>', `${after}</p:sld>`),
			),
		);

	it('places the shapes of a group where they show, and deletes an emptied group', () => {
		const deck = withShapes(GROUP);
		const part = slide(deck, 1);
		expect(deck.view(part, 1).shapes.at(-1)).toEqual({
			id: 21,
			name: 'In',
			type: 'text',
			paragraphs: [{ text: 'in group' }],
			box: { x: 2, y: 1, width: 1, height: 1 },
			group: 20,
		});
		expect(() => updateShape(deck, part, { shape: 21, box: { x: 1 } })).toThrow(
			'part of group 20',
		);
		deleteShape(deck, part, 21);
		expect(deck.view(part, 1).shapes.map((s) => s.id)).toEqual([2]);
	});

	it('counts text kept twice for older versions once, and changes both', () => {
		const sp = (id: number) =>
			`<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="S"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:p><a:r><a:t>both</a:t></a:r></a:p></p:txBody></p:sp>`;
		const deck = withShapes(
			`<mc:AlternateContent xmlns:mc="${NS.mc}"><mc:Choice xmlns:p14="${NS.p14}" Requires="p14">${sp(30)}</mc:Choice><mc:Fallback>${sp(30)}</mc:Fallback></mc:AlternateContent>`,
		);
		const part = slide(deck, 1);
		expect(deck.view(part, 1).shapes.map((s) => s.id)).toEqual([2, 30]);
		expect(deck.replaceText('both', 'one')).toBe(1);
		expect(deck.pkg.xml(part).toString()).not.toContain('both');
		deleteShape(deck, part, 30);
		expect(deck.pkg.xml(part).toString()).not.toContain('AlternateContent');
	});

	it('deletes a shape with its animation and picture', () => {
		const effect = (id: number) =>
			`<p:par><p:cTn id="${id}" fill="hold"><p:childTnLst><p:par><p:cTn id="${id + 1}"><p:childTnLst><p:set><p:cBhvr><p:cTn id="${id + 2}"/><p:tgtEl><p:spTgt spid="${id}"/></p:tgtEl></p:cBhvr></p:set></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`;
		const timing = (ids: number[]) =>
			`<p:timing><p:tnLst><p:par><p:cTn id="1"><p:childTnLst><p:seq><p:cTn id="99" nodeType="mainSeq"><p:childTnLst>${ids.map(effect).join('')}</p:childTnLst></p:cTn></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst><p:bldLst>${ids.map((id) => `<p:bldP spid="${id}" grpId="0"/>`).join('')}</p:bldLst></p:timing>`;
		const deck = withShapes(GROUP, timing([2, 20]));
		const part = slide(deck, 1);
		deleteShape(deck, part, 20);
		let xml = deck.pkg.xml(part).toString();
		expect(xml).toContain('spTgt spid="2"');
		expect(xml).not.toContain('spid="20"');
		deleteShape(deck, part, 2);
		xml = deck.pkg.xml(part).toString();
		expect(xml).not.toContain('p:timing');

		const pictures = newDeck({ image: { picture } });
		const id = pictures.view(slide(pictures, 1), 1).shapes[0]?.id ?? 0;
		deleteShape(pictures, slide(pictures, 1), id);
		expect(
			[...readZip(pictures.save(), 999).keys()].filter((n) =>
				n.includes('media'),
			),
		).toEqual([]);
	});

	it('says when new text is too long for its shape', () => {
		const deck = newDeck({ title: 'T', body: '- a' });
		const part = slide(deck, 1);
		const { el } = shapeById(deck, part, 3);
		writeText(deck, part, el, textOnly('word '.repeat(2000)));
		expect(fitText(deck, part, el)).toBe(false);
	});
});

describe('tables', () => {
	const make = () =>
		newDeck({
			title: 'T',
			table: [
				['Region', 'Q1'],
				['EU', '1'],
				['US', '2'],
			],
		});
	const rows = (deck: Deck) => deck.view(slide(deck, 1), 1).shapes[1]?.rows;

	it('sets a cell, adds rows with a row’s look, and deletes rows', () => {
		const deck = make();
		const part = slide(deck, 1);
		updateCell(deck, part, { shape: 3, row: 1, column: 1, text: '9\nup' });
		addRows(deck, part, { shape: 3, rows: [['APAC', '3'], ['LATAM']] });
		addRows(deck, part, { shape: 3, afterRow: 1, rows: [['UK', '4']] });
		expect(rows(deck)).toEqual([
			['Region', 'Q1'],
			['EU', '9\nup'],
			['UK', '4'],
			['US', '2'],
			['APAC', '3'],
			['LATAM', ''],
		]);
		expect(deleteRows(deck, part, { shape: 3, fromRow: 1, toRow: 2 })).toBe(2);
		expect(rows(saved(deck))?.map((r) => r[0])).toEqual([
			'Region',
			'US',
			'APAC',
			'LATAM',
		]);
		// The new cells keep the size of the text they were copied from.
		expect(
			new Set(
				[
					...deck.pkg
						.xml(part)
						.toString()
						.matchAll(/ sz="(\d+)"/g),
				].map((m) => m[1]),
			).size,
		).toBe(1);
	});

	it('refuses rows and cells that are not there', () => {
		const deck = make();
		const part = slide(deck, 1);
		const cell = (row: number, column: number) => () =>
			updateCell(deck, part, { shape: 3, row, column, text: '' });
		expect(cell(3, 0)).toThrow('3 rows (0 to 2)');
		expect(cell(0, 2)).toThrow('2 cells (0 to 1)');
		expect(() =>
			updateCell(deck, part, { shape: 2, row: 0, column: 0, text: '' }),
		).toThrow('Shape 2 is not a table (title)');
		expect(() =>
			addRows(deck, part, { shape: 3, rows: [['a', 'b', 'c']] }),
		).toThrow('3 values but row 2 has 2 cells');
		expect(() =>
			deleteRows(deck, part, { shape: 3, fromRow: 0, toRow: 2 }),
		).toThrow('every row');
		expect(() => deleteRows(deck, part, { shape: 3, fromRow: 5 })).toThrow(
			'out of range',
		);
	});

	it('never splits a cell merged across rows', () => {
		const deck = Deck.open(
			patch(make().save(), 'ppt/slides/slide1.xml', (xml) => {
				let n = 0;
				return xml.replace(/<a:tc>/g, (tc) => {
					n += 1;
					if (n === 3) return '<a:tc rowSpan="2">';
					return n === 5 ? '<a:tc vMerge="1">' : tc;
				});
			}),
		);
		const part = slide(deck, 1);
		expect(() => deleteRows(deck, part, { shape: 3, fromRow: 1 })).toThrow(
			'merged across rows 1 to 2',
		);
		expect(() =>
			addRows(deck, part, { shape: 3, afterRow: 1, rows: [['x']] }),
		).toThrow('share a merged cell');
		expect(() =>
			updateCell(deck, part, { shape: 3, row: 2, column: 0, text: 'x' }),
		).toThrow('merged into the one before or above');
		expect(deleteRows(deck, part, { shape: 3, fromRow: 1, toRow: 2 })).toBe(2);
	});
});

describe('pictures', () => {
	/** A JPEG's header with this size and, when given, a camera orientation. */
	const jpeg = (width: number, height: number, orientation?: number) => {
		const exif = orientation
			? [
					0xff,
					0xe1,
					0,
					34,
					0x45,
					0x78,
					0x69,
					0x66,
					0,
					0,
					0x4d,
					0x4d,
					0,
					42,
					0,
					0,
					0,
					8,
					0,
					1,
					1,
					0x12,
					0,
					3,
					0,
					0,
					0,
					1,
					0,
					orientation,
					0,
					0,
					0,
					0,
					0,
					0,
				]
			: [];
		return Uint8Array.of(
			0xff,
			0xd8,
			...exif,
			0xff,
			0xc0,
			0,
			17,
			8,
			height >> 8,
			height & 255,
			width >> 8,
			width & 255,
			3,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
		);
	};

	it('reads the size of PNG, JPEG and GIF, and turns a phone photo', () => {
		expect(picture).toMatchObject({ extension: 'png', width: 4, height: 2 });
		expect(readPicture(jpeg(640, 480))).toMatchObject({
			extension: 'jpeg',
			width: 640,
			height: 480,
			rotate: 0,
		});
		expect(readPicture(jpeg(640, 480, 6))).toMatchObject({
			width: 480,
			height: 640,
			rotate: 90,
		});
		const gif = Uint8Array.of(71, 73, 70, 56, 57, 97, 5, 0, 7, 0);
		expect(readPicture(gif)).toMatchObject({ width: 5, height: 7 });
	});

	it('refuses other kinds and cut-off files', () => {
		for (const bytes of [
			strToU8('<svg/>'),
			strToU8('RIFF....WEBP'),
			new Uint8Array(PNG.subarray(0, 12)),
			new Uint8Array(),
		])
			expect(() => readPicture(bytes)).toThrow('not a PNG, JPEG or GIF');
	});

	it('places a turned photo upright, and keeps one copy of a repeated picture', () => {
		const photo = readPicture(jpeg(640, 480, 6));
		const deck = newDeck(
			{ image: { picture: photo, altText: 'Shop' } },
			{ image: { picture: { ...photo, bytes: photo.bytes.slice() } } },
		);
		const xml = deck.pkg.xml(slide(deck, 1)).toString();
		expect(xml).toContain('<a:xfrm rot="5400000">');
		const ext = /<a:ext cx="(\d+)" cy="(\d+)"/g;
		const [, frame] = [...xml.matchAll(ext)];
		// Before turning the frame is wide; after it, tall.
		expect(Number(frame?.[1])).toBeGreaterThan(Number(frame?.[2]));
		expect(
			[...readZip(deck.save(), 999).keys()].filter((n) => n.includes('media')),
		).toHaveLength(1);
	});
});

describe('comments', () => {
	it('adds classic comments under one author each', () => {
		const deck = newDeck({ title: 'A' }, { title: 'B' });
		const add = (n: number, author: string, comment: string) =>
			addComment(deck, slide(deck, n), { author, comment });
		expect([
			add(1, 'Ana Silva', 'first'),
			add(1, 'Bo', 'second'),
			add(2, 'Ana Silva', 'third'),
		]).toEqual(['0:1', '1:1', '0:2']);
		const again = saved(deck);
		const list = listComments(
			again,
			again.slides().map((part, i) => ({ part, slide: i + 1 })),
		);
		expect(list.map((c) => [c.slide, c.author, c.text])).toEqual([
			[1, 'Ana Silva', 'first'],
			[1, 'Bo', 'second'],
			[2, 'Ana Silva', 'third'],
		]);
		expect(problems(again)).toEqual([]);
	});

	it('cuts an author name no person has', () => {
		const deck = newDeck({ title: 'A' });
		const part = slide(deck, 1);
		addComment(deck, part, { author: 'x'.repeat(5000), comment: 'hi' });
		expect(listComments(deck, [{ part, slide: 1 }])[0]?.author).toHaveLength(
			200,
		);
	});

	it('reads comments that many slides point at once', () => {
		const deck = newDeck({ title: 'A' }, { title: 'B' });
		addComment(deck, slide(deck, 1), { author: 'Ana', comment: 'x' });
		const shared = deck.pkg.related(slide(deck, 1), REL.comments) ?? '';
		deck.pkg.relate(slide(deck, 2), REL.comments, shared);
		const all = deck.slides().map((part, i) => ({ part, slide: i + 1 }));
		expect(listComments(deck, all).map((c) => c.slide)).toEqual([1]);
	});

	it('reads threads, and adds to them in a deck that has some', () => {
		const deck = newDeck({ title: 'A' });
		const part = slide(deck, 1);
		deck.pkg.addXml(
			'ppt/authors.xml',
			`<p188:authorLst xmlns:p188="${NS.p188}"><p188:author id="{A}" name="Ana" initials="A" userId="a" providerId="None"/></p188:authorLst>`,
			'application/vnd.ms-powerpoint.authors+xml',
		);
		deck.pkg.relate(deck.pkg.mainPart, REL.threadedAuthors, 'ppt/authors.xml');
		const body = (text: string) =>
			`<p188:txBody><a:bodyPr/><a:p><a:r><a:t>${text}</a:t></a:r></a:p></p188:txBody>`;
		deck.pkg.addXml(
			'ppt/comments/modernComment_100_0.xml',
			`<p188:cmLst xmlns:a="${NS.a}" xmlns:p188="${NS.p188}"><p188:cm id="{1}" authorId="{A}" status="resolved" created="2026-01-02T03:04:05"><p188:replyLst><p188:reply id="{2}" authorId="{A}" created="2026-01-03T00:00:00">${body('done')}</p188:reply></p188:replyLst>${body('fix this')}</p188:cm></p188:cmLst>`,
			CONTENT_TYPE.threadedComments,
		);
		deck.pkg.relate(
			part,
			REL.threadedComments,
			'ppt/comments/modernComment_100_0.xml',
		);
		const id = addComment(deck, part, { author: 'Bo', comment: 'new\nline' });
		const again = saved(deck);
		expect(listComments(again, [{ part, slide: 1 }])).toEqual([
			{
				id: '{1}',
				slide: 1,
				author: 'Ana',
				date: '2026-01-02T03:04:05',
				text: 'fix this',
				resolved: true,
			},
			{
				id: '{2}',
				slide: 1,
				author: 'Ana',
				date: '2026-01-03T00:00:00',
				text: 'done',
				parentId: '{1}',
			},
			expect.objectContaining({
				id,
				author: 'Bo',
				text: 'new\nline',
				resolved: false,
			}),
		]);
		expect(again.view(part, 1).comments).toBe(2);
		expect(problems(again)).toEqual([]);
	});
});

describe('damage a review found', () => {
	/** A deck of one titled slide with more shapes, and maybe a timing. */
	const withShapes = (shapes: string, after = '') =>
		Deck.open(
			patch(deckOf([{ title: 'T' }]), 'ppt/slides/slide1.xml', (s) =>
				s
					.replace('</p:spTree>', `${shapes}</p:spTree>`)
					.replace('</p:sld>', `${after}</p:sld>`),
			),
		);
	const box = (id: number, paragraphs = '<a:p><a:r><a:t>x</a:t></a:r></a:p>') =>
		`<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="S${id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>${paragraphs}</p:txBody></p:sp>`;
	const group = (id: number, inside: string) =>
		`<p:grpSp><p:nvGrpSpPr><p:cNvPr id="${id}" name="G"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>${inside}</p:grpSp>`;
	const target = (id: number, more = '') =>
		`<p:tgtEl><p:spTgt spid="${id}">${more}</p:spTgt></p:tgtEl>`;
	const effect = (id: number, more = '') =>
		`<p:par><p:cTn><p:childTnLst><p:set><p:cBhvr><p:cTn/>${target(id, more)}</p:cBhvr></p:set></p:childTnLst></p:cTn></p:par>`;
	/** Clicks in the main sequence, then videos that each have a track and a click of their own. */
	const timing = (effects: string[], videos: number[] = []) =>
		`<p:timing><p:tnLst><p:par><p:cTn nodeType="tmRoot"><p:childTnLst>${effects.length > 0 ? `<p:seq><p:cTn nodeType="mainSeq"><p:childTnLst>${effects.join('')}</p:childTnLst></p:cTn></p:seq>` : ''}${videos.map((id) => `<p:video><p:cMediaNode><p:cTn/>${target(id)}</p:cMediaNode></p:video><p:seq><p:cTn nodeType="interactiveSeq"><p:stCondLst><p:cond evt="onClick">${target(id)}</p:cond></p:stCondLst><p:childTnLst>${effect(id)}</p:childTnLst></p:cTn></p:seq>`).join('')}</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>`;
	const targets = (deck: Deck) =>
		below(rootOf(deck.pkg.xml(slide(deck, 1))), 'p:spTgt').map((el) =>
			Number(el.getAttribute('spid')),
		);

	it('keeps other animations when a shape or a video goes', () => {
		const make = () =>
			withShapes(
				[50, 51, 52].map((id) => box(id)).join(''),
				timing([effect(50), effect(51)], [52]),
			);
		const video = make();
		deleteShape(video, slide(video, 1), 52);
		expect(targets(video)).toEqual([50, 51]);
		const shapes = make();
		deleteShape(shapes, slide(shapes, 1), 50);
		deleteShape(shapes, slide(shapes, 1), 51);
		expect(targets(shapes)).toEqual([52, 52, 52]);
		deleteShape(shapes, slide(shapes, 1), 52);
		expect(shapes.pkg.xml(slide(shapes, 1)).toString()).not.toContain(
			'p:timing',
		);
	});

	it('takes the animation of a group along when its last shape goes', () => {
		const deck = withShapes(
			group(50, box(51)),
			timing([effect(50), effect(2)]),
		);
		deleteShape(deck, slide(deck, 1), 51);
		expect(targets(deck)).toEqual([2]);
	});

	it('keeps a group that still holds an equation or ink', () => {
		const ink = `<mc:AlternateContent xmlns:mc="${NS.mc}"><mc:Choice Requires="p14">${box(52)}</mc:Choice></mc:AlternateContent>`;
		const deck = withShapes(group(50, box(51) + ink));
		deleteShape(deck, slide(deck, 1), 51);
		expect(deck.view(slide(deck, 1), 1).shapes.map((s) => s.id)).toEqual([
			2, 50, 52,
		]);
	});

	it('drops animations of paragraphs a new text no longer has', () => {
		const line = '<a:p><a:r><a:t>x</a:t></a:r></a:p>';
		const range = (n: number) =>
			`<p:txEl><p:pRg st="${n}" end="${n}"/></p:txEl>`;
		const deck = withShapes(
			box(50, line.repeat(3)),
			timing([0, 1, 2].map((n) => effect(50, range(n)))),
		);
		const part = slide(deck, 1);
		writeText(deck, part, shapeById(deck, part, 50).el, textOnly('a\nb'));
		expect(
			below(rootOf(deck.pkg.xml(part)), 'p:pRg').map((el) =>
				el.getAttribute('end'),
			),
		).toEqual(['0', '1']);
	});

	it('writes one bullet font, a start number PowerPoint takes, and stepped indents', () => {
		const deck = withShapes(
			box(
				50,
				'<a:p><a:pPr marL="342900" indent="-342900"><a:buFontTx/><a:buChar char="-"/></a:pPr><a:r><a:t>x</a:t></a:r></a:p>',
			),
		);
		const part = slide(deck, 1);
		const write = (text: string) => {
			writeText(deck, part, shapeById(deck, part, 50).el, textOnly(text));
			return shapeById(deck, part, 50).el.toString();
		};
		const nested = write('- a\n  - b\n    - c');
		expect([...nested.matchAll(/marL="(\d+)"/g)].map((m) => m[1])).toEqual([
			'342900',
			'685800',
			'1028700',
		]);
		const numbered = write('1. one\n2. two');
		expect(numbered).not.toContain('buFontTx');
		expect(numbered).toContain('<a:buAutoNum type="arabicPeriod"/>');
		const address = newDeck({ body: '94107. San Francisco' })
			.pkg.xml('ppt/slides/slide1.xml')
			.toString();
		expect(address).toContain('94107. ');
		expect(address).not.toContain('buAutoNum');
	});

	it('goes on counting after a paragraph between two numbers', () => {
		const xml = newDeck({
			body: '1. first\n\n   more about it\n\n2. second\n3. third',
		})
			.pkg.xml('ppt/slides/slide1.xml')
			.toString();
		expect([...xml.matchAll(/<a:buAutoNum[^>]*>/g)].map((m) => m[0])).toEqual([
			'<a:buAutoNum type="arabicPeriod"/>',
			'<a:buAutoNum type="arabicPeriod" startAt="2"/>',
			'<a:buAutoNum type="arabicPeriod" startAt="2"/>',
		]);
	});

	it('takes a deleted slide out of the outline view, so its text is gone', () => {
		const deck = newDeck({ title: 'keep' }, { title: 'secret plan' });
		const view = 'ppt/viewProps.xml';
		deck.pkg.addXml(
			view,
			`<p:viewPr xmlns:p="${NS.p}" xmlns:r="${NS.r}"><p:outlineViewPr><p:sldLst><p:sld r:id="rId1"/></p:sldLst></p:outlineViewPr></p:viewPr>`,
			'application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml',
		);
		deck.pkg.relate(view, REL.slide, slide(deck, 2));
		deck.pkg.relate(
			deck.pkg.mainPart,
			REL.slide.replace(/slide$/, 'viewProps'),
			view,
		);
		deleteSlide(deck, slide(deck, 2));
		const bytes = deck.save();
		expect(problems(Deck.open(bytes))).toEqual([]);
		for (const xml of Object.values(unzipSync(bytes)))
			expect(strFromU8(xml)).not.toContain('secret plan');
	});

	it('never gives a new part a name that is taken in any way', () => {
		const bytes = deckOf([{ title: 'A' }]);
		const parts = unzipSync(bytes);
		// A picture in capitals, and leftovers of slides that are gone.
		parts['ppt/media/IMAGE1.PNG'] = new Uint8Array(PNG);
		parts['ppt/slides/_rels/slide2.xml.rels'] = strToU8(
			`<Relationships xmlns="${NS.rel}"/>`,
		);
		parts['[Content_Types].xml'] = strToU8(
			strFromU8(parts['[Content_Types].xml'] as Uint8Array).replace(
				'</Types>',
				`<Override PartName="/ppt/slides/slide3.xml" ContentType="${CONTENT_TYPE.slide}"/></Types>`,
			),
		);
		const deck = Deck.open(zipSync(parts));
		const { part } = addSlide(deck, { image: { picture } }, slide(deck, 1));
		expect(part).toBe('ppt/slides/slide4.xml');
		expect(deck.pkg.related(part, REL.image)).toBe('ppt/media/image2.png');
		// A name is not used again in the same call either.
		deleteSlide(deck, part);
		expect(addSlide(deck, {}, slide(deck, 1)).part).toBe(
			'ppt/slides/slide5.xml',
		);
	});

	it('leaves out a footer that needs a picture the new slide has not', () => {
		const footer = `<p:sp><p:nvSpPr><p:cNvPr id="9" name="F"/><p:cNvSpPr/><p:nvPr><p:ph type="ftr" sz="quarter" idx="11"/></p:nvPr></p:nvSpPr><p:spPr><a:blipFill><a:blip r:embed="rId1"/></a:blipFill></p:spPr></p:sp>`;
		const deck = withShapes(footer);
		addSlide(deck, { title: 'B' }, slide(deck, 1));
		expect(problems(deck).filter((p) => !p.includes('slide1.xml'))).toEqual([]);
	});

	it('refuses to clear a date out of the notes', () => {
		const deck = newDeck({ title: 'A', notes: 'NOTE' });
		const notes = deck.notesBody(slide(deck, 1));
		const p = kids(notes?.body as never, 'a:p')[0];
		p?.appendChild(
			deck.pkg
				.xml(notes?.part ?? '')
				.importNode(
					parse(
						`<a:fld xmlns:a="${NS.a}" id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="datetime1"><a:t>1/1</a:t></a:fld>`,
					),
					true,
				),
		);
		expect(() => setNotes(deck, slide(deck, 1), 'new')).toThrow(
			'Those notes hold a field',
		);
	});

	it('gives comments and shapes ids no other has', () => {
		const deck = newDeck({ title: 'A' });
		const part = slide(deck, 1);
		const comment = { author: 'Ana', comment: 'x' };
		addComment(deck, part, comment);
		const authors =
			deck.pkg.related(deck.pkg.mainPart, REL.commentAuthors) ?? '';
		// As a program that forgets to count leaves it.
		kids(rootOf(deck.pkg.xml(authors)))[0]?.setAttribute('lastIdx', '0');
		expect(addComment(deck, part, comment)).toBe('0:2');

		const high = withShapes(box(4_294_967_295));
		const { id } = addTextBox(
			high,
			slide(high, 1),
			textOnly('x'),
			{ x: 0, y: 0, w: 914_400 },
			{},
		);
		expect(id).toBe(3);
	});

	it('reads a slide hidden with "false", and nothing in a merged cell', () => {
		const deck = Deck.open(
			patch(
				deckOf([{ title: 'T', table: [['a', 'hidden']] }]),
				'ppt/slides/slide1.xml',
				(xml) => {
					let n = 0;
					return xml
						.replace('<p:sld ', '<p:sld show="false" ')
						.replace(/<a:tc>/g, () => {
							n += 1;
							return n === 1 ? '<a:tc gridSpan="2">' : '<a:tc hMerge="1">';
						});
				},
			),
		);
		const view = deck.view(slide(deck, 1), 1);
		expect(view.hidden).toBe(true);
		expect(view.shapes[1]?.rows).toEqual([['a', '']]);
	});

	it('reads dates as dates, and a scatter chart with each series’ own x', () => {
		const numbers = (values: number[], format = 'General') =>
			`<c:numRef><c:numCache><c:formatCode>${format}</c:formatCode>${values.map((v, i) => `<c:pt idx="${i}"><c:v>${v}</c:v></c:pt>`).join('')}</c:numCache></c:numRef>`;
		const chart = (plot: string) => {
			const deck = withChart();
			const part = deck.pkg.related(slide(deck, 1), REL.chart) ?? '';
			const area = below(rootOf(deck.pkg.xml(part)), 'c:plotArea')[0];
			area?.replaceChild(
				deck.pkg
					.xml(part)
					.importNode(
						parse(plot.replace(/^<c:\w+/, `$& xmlns:c="${NS.c}"`)),
						true,
					),
				area.firstChild as never,
			);
			return deck.view(slide(deck, 1), 1).shapes.at(-1)?.chart;
		};
		expect(
			chart(
				`<c:lineChart><c:ser><c:cat>${numbers([45292, 45323], 'mmm\\-yy')}</c:cat><c:val>${numbers([1, 2])}</c:val></c:ser></c:lineChart>`,
			)?.categories,
		).toEqual(['2024-01-01', '2024-02-01']);
		const series = (x: number[], y: number[]) =>
			`<c:ser><c:xVal>${numbers(x)}</c:xVal><c:yVal>${numbers(y)}</c:yVal></c:ser>`;
		expect(
			chart(
				`<c:scatterChart>${series([1, 2], [3, 4])}${series([100, 200], [5, 6])}</c:scatterChart>`,
			),
		).toMatchObject({
			types: ['scatter'],
			categories: [],
			series: [
				{ x: [1, 2], values: [3, 4] },
				{ x: [100, 200], values: [5, 6] },
			],
		});
	});

	it('deletes a diagram with its drawing, words included', () => {
		const deck = withShapes(
			`<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="50" name="D"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="0" y="0"/><a:ext cx="9" cy="9"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/diagram"><dgm:relIds xmlns:dgm="${NS.dgm}" r:dm="rId8"/></a:graphicData></a:graphic></p:graphicFrame>`,
		);
		const part = slide(deck, 1);
		const words = `<a:p xmlns:a="${NS.a}"><a:r><a:t>step one</a:t></a:r></a:p>`;
		deck.pkg.addXml(
			'ppt/diagrams/data1.xml',
			`<dgm:dataModel xmlns:dgm="${NS.dgm}"><dgm:ptLst><dgm:pt modelId="1"><dgm:t>${words}</dgm:t></dgm:pt></dgm:ptLst><dgm:extLst><ext><dsp:dataModelExt xmlns:dsp="http://schemas.microsoft.com/office/drawing/2008/diagram" relId="rId3"/></ext></dgm:extLst></dgm:dataModel>`,
			'application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml',
		);
		deck.pkg.addXml(
			'ppt/diagrams/drawing1.xml',
			`<d>${words}</d>`,
			'application/vnd.ms-office.drawingml.diagramDrawing+xml',
		);
		const data = deck.pkg.relate(
			part,
			REL.diagramData,
			'ppt/diagrams/data1.xml',
		);
		expect(
			deck.pkg.relate(part, REL.diagramDrawing, 'ppt/diagrams/drawing1.xml'),
		).toBe('rId3');
		below(rootOf(deck.pkg.xml(part)), 'dgm:relIds')[0]?.setAttributeNS(
			NS.r,
			'r:dm',
			data,
		);
		deck.pkg.touch(part);
		expect(deck.view(part, 1).shapes.at(-1)?.paragraphs).toEqual([
			{ text: 'step one' },
		]);
		// Words kept twice, in the data and in its drawing, count once.
		expect(deck.replaceText('step one', 'step 1')).toBe(1);
		deleteShape(deck, part, 50);
		expect(
			[...readZip(deck.save(), 999).keys()].filter((n) =>
				n.includes('diagrams'),
			),
		).toEqual([]);
	});

	it('drops a signature that no longer covers the file', () => {
		const deck = newDeck({ title: 'A' });
		const origin = '_xmlsignatures/origin.xml';
		deck.pkg.addXml(origin, '<x/>', 'text/xml');
		deck.pkg.relate(
			'',
			'http://schemas.openxmlformats.org/package/2006/relationships/digital-signature/origin',
			origin,
		);
		const names = [...readZip(deck.save(), 999).keys()];
		expect(names.filter((n) => n.includes('signature'))).toEqual([]);
	});
});

describe('a shape kept twice for older versions', () => {
	const box = (id: number, text: string) =>
		`<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="S"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:p><a:r><a:t>${text}</a:t></a:r></a:p></p:txBody></p:sp>`;
	const group = (inside: string) =>
		`<p:grpSp><p:nvGrpSpPr><p:cNvPr id="40" name="G"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>${inside}</p:grpSp>`;
	const PICTURE =
		'<p:pic><p:nvPicPr><p:cNvPr id="0" name="P"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill/><p:spPr/></p:pic>';

	it('deletes one shape of several from both copies, and no other', () => {
		const both = box(50, 'a') + box(51, 'b');
		for (const [newer, older] of [
			[both, both],
			[group(both), group(both)],
			// The older copy has only the shape that goes.
			[both, box(50, 'a')],
			[group(both), group(box(50, 'a'))],
		] as const) {
			const deck = twice(newer, older);
			const part = slide(deck, 1);
			deleteShape(deck, part, 50);
			const left = deck.view(part, 1).shapes.map((s) => s.id);
			expect(left.filter((id) => id >= 50)).toEqual([51]);
			expect(fallback(deck)).not.toContain('id="50"');
		}
		const timed = Deck.open(
			patch(
				twice(group(both), group(box(50, 'a'))).save(),
				'ppt/slides/slide1.xml',
				(xml) =>
					xml.replace(
						'</p:sld>',
						`<p:timing><p:tnLst><p:par><p:cTn><p:childTnLst>${[40, 50].map((id) => `<p:par><p:cTn><p:childTnLst><p:set><p:cBhvr><p:cTn/><p:tgtEl><p:spTgt spid="${id}"/></p:tgtEl></p:cBhvr></p:set></p:childTnLst></p:cTn></p:par>`).join('')}</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing></p:sld>`,
					),
			),
		);
		deleteShape(timed, slide(timed, 1), 50);
		// The group is gone from the older copy only, so it keeps its animation.
		expect(
			below(rootOf(timed.pkg.xml(slide(timed, 1))), 'p:spTgt').map((el) =>
				el.getAttribute('spid'),
			),
		).toEqual(['40']);
		const deck = twice(both, PICTURE);
		expect(() => deleteShape(deck, slide(deck, 1), 50)).toThrow(
			'keeps a second copy',
		);
		const alone = twice(box(50, 'a'), PICTURE);
		deleteShape(alone, slide(alone, 1), 50);
		expect(fallback(alone)).toBe('');
	});

	it('saves a replacement only the older copy needed, counting none', () => {
		const deck = twice(box(50, 'new'), box(50, 'old {{x}}'));
		expect(deck.replaceAll([{ find: 'old', replace: 'new' }])).toEqual([
			{ count: 0, changed: true },
		]);
		expect(deck.fillPlaceholders({ x: 'y' })).toEqual({
			filled: {},
			notFound: ['x'],
			changed: true,
		});
		expect(fallback(deck)).toContain('new y');
	});

	it('takes no prompt of a layout for a placeholder, in either copy', () => {
		const prompt = box(9, '{{company}}').replace(
			'<p:nvPr/>',
			'<p:nvPr><p:ph type="body" idx="9"/></p:nvPr>',
		);
		const deck = Deck.open(
			patch(
				deckOf([{ title: 'T' }]),
				'ppt/slideLayouts/slideLayout1.xml',
				(xml) =>
					xml.replace(
						'</p:spTree>',
						`<mc:AlternateContent xmlns:mc="${NS.mc}"><mc:Choice Requires="p">${prompt}</mc:Choice><mc:Fallback>${prompt}</mc:Fallback></mc:AlternateContent></p:spTree>`,
					),
			),
		);
		expect(deck.placeholders()).toEqual([]);
	});

	const frame = (id: number, cell: string) =>
		`<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="${id}" name="T"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="0" y="0"/><a:ext cx="914400" cy="400"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblGrid><a:gridCol w="914400"/></a:tblGrid>${['h', cell].map((t) => `<a:tr h="200"><a:tc><a:txBody><a:bodyPr/><a:p><a:r><a:t>${t}</a:t></a:r></a:p></a:txBody></a:tc></a:tr>`).join('')}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>`;
	const twice = (newer: string, older: string) =>
		Deck.open(
			patch(deckOf([{ title: 'T' }]), 'ppt/slides/slide1.xml', (xml) =>
				xml.replace(
					'</p:spTree>',
					`<mc:AlternateContent xmlns:mc="${NS.mc}"><mc:Choice xmlns:p14="${NS.p14}" Requires="p14">${newer}</mc:Choice><mc:Fallback>${older}</mc:Fallback></mc:AlternateContent></p:spTree>`,
				),
			),
		);
	const fallback = (deck: Deck) =>
		below(rootOf(deck.pkg.xml(slide(deck, 1))), 'mc:Fallback')[0]?.toString() ??
		'';

	it('changes both tables', () => {
		const deck = twice(frame(30, 'new'), frame(30, 'old'));
		const part = slide(deck, 1);
		updateCell(deck, part, { shape: 30, row: 1, column: 0, text: 'both' });
		addRows(deck, part, { shape: 30, rows: [['more']] });
		deleteRows(deck, part, { shape: 30, fromRow: 0 });
		updateShape(deck, part, {
			shape: 30,
			box: { x: 2, height: 2 },
			altText: 'Data',
		});
		const rows = below(rootOf(deck.pkg.xml(part)), 'a:tbl').map(tableRows);
		expect(rows).toEqual([
			[['both'], ['more']],
			[['both'], ['more']],
		]);
		expect(fallback(deck)).toContain('<a:off x="1828800" y="0"');
		expect(fallback(deck)).toContain('descr="Data"');
	});

	it('refuses new rows when the older copy is a picture of the table', () => {
		const deck = twice(
			frame(30, 'new'),
			'<p:pic><p:nvPicPr><p:cNvPr id="0" name="P"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill/><p:spPr/></p:pic>',
		);
		const part = slide(deck, 1);
		expect(() => addRows(deck, part, { shape: 30, rows: [['x']] })).toThrow(
			'keeps a second copy of that shape',
		);
		// Moving works: the picture moves along.
		updateShape(deck, part, { shape: 30, box: { x: 1 } });
		expect(fallback(deck)).toContain('<a:off x="914400" y="0"/>');
	});
});

it('changes a chart that two slides share once', () => {
	const deck = withChart();
	const first = slide(deck, 1);
	const { part: second } = addSlide(deck, { title: 'Again' }, first);
	const { part: third } = addSlide(deck, { title: 'Other' }, second);
	const chart = deck.pkg.related(first, REL.chart) ?? '';
	deck.pkg.relate(second, REL.chart, chart);
	expect(deck.replaceText('Sales', 'Sales Sales')).toBe(1);
	expect(deck.view(first, 1).shapes.at(-1)?.chart?.title).toBe('Sales Sales');
	// On either of its slides it is in reach, and on another one it is not.
	expect(deck.replaceText('Sales', 'x', { slides: [third] })).toBe(0);
	expect(() => deck.replaceText('Sales', 'x', { slides: [second] })).toThrow(
		'Slides 1, 2 share one chart',
	);
	expect(deck.replaceText('Other', 'x', { slides: [second] })).toBe(0);
	expect(deck.replaceText('Sales', 'x', { slides: [first, second] })).toBe(2);
});

it('keeps the drawing of a diagram another frame still shows', () => {
	const frame = (id: number) =>
		`<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="${id}" name="D"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/diagram"><dgm:relIds xmlns:dgm="${NS.dgm}" r:dm="rId2"/></a:graphicData></a:graphic></p:graphicFrame>`;
	const deck = Deck.open(
		patch(deckOf([{ title: 'T' }]), 'ppt/slides/slide1.xml', (xml) =>
			xml.replace('</p:spTree>', `${frame(50)}${frame(51)}</p:spTree>`),
		),
	);
	const part = slide(deck, 1);
	deck.pkg.addXml(
		'ppt/diagrams/data1.xml',
		`<dgm:dataModel xmlns:dgm="${NS.dgm}"><x><dsp:dataModelExt xmlns:dsp="d" relId="rId3"/></x></dgm:dataModel>`,
		'text/xml',
	);
	deck.pkg.addXml('ppt/diagrams/drawing1.xml', '<d/>', 'text/xml');
	expect(deck.pkg.relate(part, REL.diagramData, 'ppt/diagrams/data1.xml')).toBe(
		'rId2',
	);
	deck.pkg.relate(part, REL.diagramDrawing, 'ppt/diagrams/drawing1.xml');
	deleteShape(deck, part, 50);
	expect(deck.pkg.has('ppt/diagrams/drawing1.xml')).toBe(true);
	deleteShape(deck, part, 51);
	expect(deck.pkg.has('ppt/diagrams/drawing1.xml')).toBe(false);
	expect(deck.pkg.has('ppt/diagrams/data1.xml')).toBe(false);
});

it('keeps a subtitle clear of the other content', () => {
	const deck = newDeck(
		{ title: 'T', subtitle: 'S', body: 'Main' },
		{ title: 'T', subtitle: 'S', body: 'Main', layout: 'Title Slide' },
	);
	const [mixed, named] = [1, 2].map((n) => deck.view(slide(deck, n), n));
	expect(mixed?.layout).toBe('Title and Content');
	expect(mixed?.shapes[1]?.paragraphs).toEqual([
		{ text: 'S' },
		{ text: 'Main' },
	]);
	const [, subtitle, body] = named?.shapes.map((s) => s.box) ?? [];
	expect(body?.y).toBeGreaterThanOrEqual(
		(subtitle?.y ?? 0) + (subtitle?.height ?? 0),
	);
});

it('never puts a subtitle and content in one place, whatever layout is named', () => {
	for (const layout of [
		'Title Slide',
		'Title and Content',
		'Section Header',
		'Two Content',
		'Title Only',
	])
		for (const more of [
			{ body: 'Main' },
			{ table: [['a'], ['b']] },
			{ body: 'x', rightBody: 'y' },
		]) {
			const deck = newDeck({ title: 'T', subtitle: 'S', ...more, layout });
			const boxes = deck
				.view(slide(deck, 1), 1)
				.shapes.map((s) => s.box ?? { x: 0, y: 0, width: 0, height: 0 });
			for (const [i, a] of boxes.entries())
				for (const b of boxes.slice(i + 1))
					expect(
						a.x + a.width <= b.x + 0.02 ||
							b.x + b.width <= a.x + 0.02 ||
							a.y + a.height <= b.y + 0.02 ||
							b.y + b.height <= a.y + 0.02,
					).toBe(true);
		}
	const low = Deck.open(
		patch(deckOf([]), 'ppt/slideLayouts/slideLayout1.xml', (xml) =>
			xml.replace('y="3703320"', 'y="5600000"'),
		),
	);
	expect(() =>
		addSlide(
			low,
			{ title: 'T', subtitle: 'S', body: 'x', layout: 'Title Slide' },
			null,
		),
	).toThrow('no room for content');
});

it('gives text in an emptied box or cell the font it had', () => {
	const deck = newDeck({ title: 'T', table: [['a'], ['']] });
	const part = slide(deck, 1);
	const { id, el } = addTextBox(
		deck,
		part,
		textOnly('big'),
		{ x: 0, y: 0, w: 914_400 },
		{ size: 32 },
	);
	writeText(deck, part, el, textOnly(''));
	writeText(deck, part, shapeById(deck, part, id).el, textOnly('again'));
	updateCell(deck, part, { shape: 3, row: 1, column: 0, text: 'cell' });
	const xml = deck.pkg.xml(part).toString();
	expect(xml).toContain('<a:rPr sz="3200"/><a:t>again');
	expect(xml).toContain('<a:rPr sz="1600"/><a:t>cell');
});

it('drops an animation of characters a new text no longer has', () => {
	const target = (st: number, end: number) =>
		`<p:par><p:cTn><p:childTnLst><p:set><p:cBhvr><p:cTn/><p:tgtEl><p:spTgt spid="2"><p:txEl><p:charRg st="${st}" end="${end}"/></p:txEl></p:spTgt></p:tgtEl></p:cBhvr></p:set></p:childTnLst></p:cTn></p:par>`;
	const deck = Deck.open(
		patch(deckOf([{ title: 'long title' }]), 'ppt/slides/slide1.xml', (xml) =>
			xml.replace(
				'</p:sld>',
				`<p:timing><p:tnLst><p:par><p:cTn><p:childTnLst>${target(0, 3)}${target(5, 9)}</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing></p:sld>`,
			),
		),
	);
	const part = slide(deck, 1);
	writeText(deck, part, shapeById(deck, part, 2).el, textOnly('abc'));
	expect(
		below(rootOf(deck.pkg.xml(part)), 'p:charRg').map((el) =>
			el.getAttribute('end'),
		),
	).toEqual(['3']);
});

it('gives new text no link from the end of an emptied paragraph', () => {
	const deck = Deck.open(
		patch(deckOf([{ title: 'OLD' }]), 'ppt/slides/slide1.xml', (xml) =>
			xml.replace(
				'<a:r><a:t>OLD</a:t></a:r>',
				'<a:endParaRPr sz="900"><a:hlinkClick r:id=""/><a:hlinkMouseOver r:id=""/></a:endParaRPr>',
			),
		),
	);
	const part = slide(deck, 1);
	writeText(deck, part, shapeById(deck, part, 2).el, textOnly('new'));
	expect(deck.pkg.xml(part).toString()).toContain('<a:rPr sz="900"/><a:t>new');
});

it('quotes nothing of the presentation when its XML is broken', () => {
	const deck = Deck.open(
		patch(deckOf([{ title: 'x' }]), 'ppt/slides/slide1.xml', (xml) =>
			xml.replace('name="Title"', 'name="secret merger" name="secret merger"'),
		),
	);
	const read = () => deck.view(slide(deck, 1), 1);
	expect(read).toThrow('ppt/slides/slide1.xml is not valid XML');
	expect(read).not.toThrow('secret');
});

it('refuses an edit that would put more on a slide than it can read again', () => {
	const row = Array.from({ length: 75 }, () => '\n'.repeat(12));
	expect(() =>
		newDeck({ title: 'T', table: Array.from({ length: 75 }, () => row) }),
	).toThrow('more on one slide than this plugin can open again');
});

it('makes a table as tall as asked, rows and all', () => {
	const deck = newDeck({ title: 'T', table: [['a'], ['b']] });
	const part = slide(deck, 1);
	updateShape(deck, part, { shape: 3, box: { height: 4 } });
	const heights = below(rootOf(deck.pkg.xml(part)), 'a:tr').map((tr) =>
		Number(tr.getAttribute('h')),
	);
	expect(heights).toEqual([1_828_800, 1_828_800]);
});

it('shows the blanks at the end of a chart, and says when there are too many', () => {
	const withCount = (count: number) => {
		const deck = withChart();
		const part = deck.pkg.related(slide(deck, 1), REL.chart) ?? '';
		const cache = below(rootOf(deck.pkg.xml(part)), 'c:numCache')[0];
		cache?.insertBefore(
			deck.pkg
				.xml(part)
				.importNode(
					parse(`<c:ptCount xmlns:c="${NS.c}" val="${count}"/>`),
					true,
				),
			cache.firstChild,
		);
		return deck.view(slide(deck, 1), 1).shapes.at(-1)?.chart;
	};
	expect(withCount(5)?.series[0]?.values).toEqual([1.5, null, 3, null, null]);
	expect(withCount(5)?.truncated).toBeUndefined();
	const long = withCount(5000);
	expect(long?.series[0]?.values).toHaveLength(100);
	expect(long?.truncated).toBe(true);
});

it('saves nothing it could not open again', () => {
	const deck = newDeck({ title: 'T' });
	const words = 'text '.repeat(1_100_000);
	for (let i = 1; i <= 6; i += 1) {
		const part = `ppt/slides/slide${i + 1}.xml`;
		deck.pkg.addXml(part, `<x>${words}</x>`, CONTENT_TYPE.slide);
		deck.pkg.settle();
	}
	expect(() => deck.save()).toThrow('so nothing was saved');
});

describe('input made to exhaust the machine', () => {
	const slideOf = (inside: string) =>
		Deck.open(
			patch(deckOf([{ title: 'x' }]), 'ppt/slides/slide1.xml', (xml) =>
				xml.replace('</p:spTree>', `${inside}</p:spTree>`),
			),
		);
	const view = (deck: Deck) => () => deck.view(slide(deck, 1), 1);

	it('refuses a part of countless or endlessly nested elements', () => {
		expect(view(slideOf('<a:x/>'.repeat(300_000)))).toThrow(
			'pieces, more than',
		);
		const deep = 20_000;
		expect(
			view(slideOf(`${'<a:x>'.repeat(deep)}${'</a:x>'.repeat(deep)}`)),
		).toThrow('nested deeper');
	});

	it('refuses tables past PowerPoint’s own size, in Markdown too', () => {
		const wide = Array.from({ length: 76 }, () => '');
		expect(() => newDeck({ table: [wide, []] })).toThrow('75 columns');
		expect(() => newDeck({ body: `|a|\n|-|\n${'|b|\n'.repeat(80)}` })).toThrow(
			'75 rows',
		);
	});

	it('refuses Markdown that takes the reader forever', () => {
		for (const marks of ['*a ', '!', '\\'])
			expect(() => textOnly(marks.repeat(5000))).toThrow('Markdown marks');
		expect(() => textOnly('>'.repeat(9000))).toThrow('nested too deep');
		// Many marks are fine in a code block, and over many paragraphs.
		for (const text of [
			`\`\`\`\n${'snake_case\n'.repeat(5000)}\`\`\``,
			'**a** and *b*\n\n'.repeat(1500),
		])
			expect(() => textOnly(text)).not.toThrow();
	});

	it('reads thousands of placeholders in about the time they take one by one', () => {
		const sp = (n: number) =>
			`<p:sp><p:nvSpPr><p:cNvPr id="${n + 10}" name="P"/><p:cNvSpPr/><p:nvPr><p:ph idx="1"/></p:nvPr></p:nvSpPr><p:spPr/></p:sp>`;
		const once = (n: number) => {
			const deck = slideOf(Array.from({ length: n }, (_, i) => sp(i)).join(''));
			const start = performance.now();
			view(deck)();
			return performance.now() - start;
		};
		const time = (n: number) => Math.min(once(n), once(n), once(n));
		const [small, large] = [time(500), time(4000)];
		expect(large).toBeLessThan(small * 30 + 50);
	});
});

const parse = (xml: string) => {
	const deck = newDeck({});
	return rootOf(deck.pkg.addXml('x.xml', xml, 'text/xml'));
};

/** A deck whose one slide has a bar chart, with its workbook. */
function withChart(): Deck {
	const deck = newDeck({ title: 'Chart' });
	const part = slide(deck, 1);
	const chart = 'ppt/charts/chart1.xml';
	const cache = (values: [number, string][]) =>
		values.map(([i, v]) => `<c:pt idx="${i}"><c:v>${v}</c:v></c:pt>`).join('');
	deck.pkg.addXml(
		chart,
		`<c:chartSpace xmlns:c="${NS.c}" xmlns:a="${NS.a}" xmlns:r="${NS.r}"><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:t>Sales</a:t></a:r></a:p></c:rich></c:tx></c:title><c:plotArea><c:barChart><c:ser><c:tx><c:strRef><c:strCache>${cache([[0, 'EU']])}</c:strCache></c:strRef></c:tx><c:cat><c:strRef><c:strCache>${cache(
			[
				[0, 'Q1'],
				[1, 'Q2'],
				[2, 'Q3'],
			],
		)}</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:numCache>${cache([
			[0, '1.5'],
			[2, '3'],
		])}</c:numCache></c:numRef></c:val></c:ser></c:barChart></c:plotArea></c:chart><c:externalData r:id="rId1"/></c:chartSpace>`,
		'application/vnd.openxmlformats-officedocument.drawingml.chart+xml',
	);
	deck.pkg.addMedia(
		'ppt/embeddings/book1.xlsx',
		strToU8('workbook'),
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	);
	deck.pkg.relate(
		chart,
		'http://schemas.openxmlformats.org/officeDocument/2006/relationships/package',
		'ppt/embeddings/book1.xlsx',
	);
	const id = deck.pkg.relate(part, REL.chart, chart);
	const tree = deck.tree(part);
	tree.appendChild(
		deck.pkg
			.xml(part)
			.importNode(
				parse(
					`<p:graphicFrame xmlns:p="${NS.p}" xmlns:a="${NS.a}" xmlns:r="${NS.r}"><p:nvGraphicFramePr><p:cNvPr id="8" name="Chart"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="0" y="0"/><a:ext cx="914400" cy="914400"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="${NS.c}" r:id="${id}"/></a:graphicData></a:graphic></p:graphicFrame>`,
				),
				true,
			),
	);
	deck.pkg.touch(part);
	deck.pkg.settle();
	return deck;
}
