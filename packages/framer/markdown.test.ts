import { addressOf, toBlocks, toMarkdown } from './markdown';

const text = (...spans: object[]) => ({ kind: 'text', tag: 'p', spans });

describe('Markdown to blocks', () => {
	it.each<[string, string, object[]]>([
		[
			'marks inside marks',
			'a **b *c*** `d` [e](https://x.dev)',
			[
				text(
					{ text: 'a ' },
					{ text: 'b ', bold: true },
					{ text: 'c', bold: true, italic: true },
					{ text: ' ' },
					{ text: 'd', inlineCode: true },
					{ text: ' ' },
					{ text: 'e', href: 'https://x.dev' },
				),
			],
		],
		[
			'headings and line breaks',
			'## Hi\n\none\ntwo  \nthree<br>four',
			[
				{ kind: 'text', tag: 'h2', spans: [{ text: 'Hi' }] },
				text(
					{ text: 'one two' },
					{ lineBreak: true },
					{ text: 'three' },
					{ lineBreak: true },
					{ text: 'four' },
				),
			],
		],
		[
			'an image in the middle of a line',
			'before ![alt](https://x.dev/a.png) after',
			[
				text({ text: 'before ' }),
				{ kind: 'image', src: 'https://x.dev/a.png', alt: 'alt' },
				text({ text: ' after' }),
			],
		],
		[
			'character references, but not in code',
			'AT&amp;T &#8364; &nosuch; `&amp;`',
			[text({ text: 'AT&T € &nosuch; ' }, { text: '&amp;', inlineCode: true })],
		],
		[
			'code in a language Framer has, and in one it has not',
			'```ts\na\n```\n\n```zig\nb\n```',
			[
				{ kind: 'code', code: 'a', language: 'TypeScript' },
				{ kind: 'code', code: 'b', language: 'Markdown' },
			],
		],
		[
			'a task list and a line between paragraphs',
			'- [x] done\n- [ ] open\n\n---\n\nend',
			[
				{
					kind: 'list',
					ordered: false,
					items: [
						[text({ text: '☑ ' }, { text: 'done' })],
						[text({ text: '☐ ' }, { text: 'open' })],
					],
				},
				text({ text: 'end' }),
			],
		],
		[
			'tags in tags',
			'<strong>a<b>b</b>c</strong>d <em>e*f*<i>g</i>h</em>i',
			[
				text(
					{ text: 'a', bold: true },
					{ text: 'b', bold: true },
					{ text: 'c', bold: true },
					{ text: 'd ' },
					{ text: 'e', italic: true },
					{ text: 'f', italic: true },
					{ text: 'g', italic: true },
					{ text: 'h', italic: true },
					{ text: 'i' },
				),
			],
		],
		['nothing', '\n\n', []],
	])('%s', (_what, markdown, blocks) => {
		expect(toBlocks(markdown)).toEqual(blocks);
	});
});

describe('blocks to Markdown', () => {
	const run = (words: string, more: object = {}) => ({
		type: 'TextRun',
		text: words,
		...more,
	});
	const block = (...children: object[]) => ({
		type: 'TextBlock',
		tag: 'p',
		children,
	});

	it.each<[string, object[], string]>([
		[
			'marks stand against the words',
			[block(run('a '), run(' b ', { bold: true }), run('c'))],
			'a  **b** c',
		],
		[
			'text that looks like Markdown',
			[
				block(run('# no heading')),
				block(run('1. no list')),
				block(run('- no list')),
				block(run('5 * 3 _x_ snake_case [y]')),
			],
			'\\# no heading\n\n1\\. no list\n\n\\- no list\n\n5 \\* 3 \\_x\\_ snake_case \\[y\\]',
		],
		[
			'empty lines at the end of a field',
			[block(run('a')), block({ type: 'TextLineBreak' })],
			'a',
		],
		[
			'a pipe in a table',
			[
				{
					type: 'TextTable',
					children: [
						{
							type: 'TextTableRow',
							children: [
								{ type: 'TextTableCell', children: [block(run('a|b'))] },
							],
						},
					],
				},
			],
			'| a\\|b |\n| --- |',
		],
		[
			'what has no form in Markdown',
			[{ type: 'TextUnsupportedBlock' }, { type: 'TextComponentInstance' }],
			'[something Markdown has no form for]\n\n[a component]',
		],
	])('%s', (_what, nodes, markdown) => {
		expect(toMarkdown(nodes as never)).toBe(markdown);
	});
});

describe('text that Markdown would read as something else comes back the same', () => {
	const WORDS = [
		'a|b',
		'a\\|b',
		'a\\\\|b\\',
		'C:\\new\\`x`',
		'`a``b`',
		'&lt;b&gt; &#36; R&D',
		'[a](b) *c* _d_ ![e]',
	];
	const paragraph = (words: string, more: object) => ({
		type: 'TextBlock',
		tag: 'p',
		children: [{ type: 'TextRun', text: words, ...more }],
	});
	const table = (words: string, more: object) => ({
		type: 'TextTable',
		children: [
			{
				type: 'TextTableRow',
				children: [
					{ type: 'TextTableCell', children: [paragraph(words, more)] },
					{ type: 'TextTableCell', children: [paragraph('next', {})] },
				],
			},
		],
	});
	const words = (spans: object[]) =>
		spans.map((span) => ('text' in span ? span.text : '\n')).join('');
	const back = (node: object) =>
		toBlocks(toMarkdown([node] as never)).map((block) =>
			block.kind === 'table'
				? block.rows[0]!.cells.map(words)
				: block.kind === 'text'
					? words(block.spans)
					: block,
		);

	it.each([
		['plain', {}],
		['bold', { bold: true }],
		['code', { inlineCode: true }],
		['a link', { link: { href: 'https://x.dev/a_(b)?c=d|e' } }],
	])('%s', (_what, more) => {
		// marked reads a link in the text of a link, even where its signs are escaped.
		for (const word of 'link' in more ? WORDS.slice(0, -1) : WORDS) {
			expect(back(paragraph(word, more))).toEqual([word]);
			expect(back(table(word, more))).toEqual([[word, 'next']]);
		}
	});

	it('any mix of signs, wherever it stands', () => {
		const SIGNS = [
			...['a', 'b c', 'é', 'x_y', ' ', '  ', '\t', '\\', '|', '`', '``'],
			...['*', '**', '_', '__', '~', '~~', '[', ']', '(', ')', '!', ':'],
			...['#', '##', '-', '---', '=', '===', '+', '1.', '2)', '>', '<'],
			...['&', '&amp;', '&#38;', '<br>', '<b>'],
		];
		// The same mixes each time.
		let seed = 7;
		const pick = (from: number) => {
			seed = (seed * 48271) % 2147483647;
			return seed % from;
		};
		const run = (words: string, more = {}) => ({
			type: 'TextRun',
			text: words,
			...more,
		});
		const block = (tag: string, ...children: object[]) => ({
			type: 'TextBlock',
			tag,
			children,
		});
		// Spaces at the ends are not kept, as in Markdown.
		const same = (words: string) => words.replace(/\s+/g, ' ').trim();
		for (let count = 0; count < 3000; count++) {
			const mix = Array.from(
				{ length: 1 + pick(7) },
				() => SIGNS[pick(SIGNS.length)],
			).join('');
			if (!mix.trim()) continue;
			for (const [node, whole] of [
				[block('p', run(mix)), mix],
				[block('h2', run(mix)), mix],
				[block('p', run('x'), { type: 'TextLineBreak' }, run(mix)), `x ${mix}`],
				[block('p', run('x '), run(mix, { inlineCode: true })), `x ${mix}`],
			] as const)
				expect(back(node).map((got) => same(String(got)))).toEqual([
					same(whole),
				]);
			expect(same(String((back(table(mix, {})) as string[][])[0]![0]))).toBe(
				same(mix),
			);
		}
	});

	const line = (...runs: object[]) => ({
		type: 'TextBlock',
		tag: 'p',
		children: runs.map((run) => ({ type: 'TextRun', ...run })),
	});

	it.each<[string, object[], string]>([
		[
			'the same marks twice',
			[
				{ text: 'a', bold: true },
				{ text: 'b', bold: true },
			],
			'**ab**',
		],
		[
			'a mark in a mark',
			[
				{ text: 'a ', bold: true },
				{ text: 'b', bold: true, italic: true },
			],
			'**a *b***',
		],
		[
			'a sign before a letter',
			[{ text: 'Note:', bold: true }, { text: 'text' }],
			'<strong>Note:</strong>text',
		],
		[
			'a sign before a space',
			[{ text: 'Note:', bold: true }, { text: ' text' }],
			'**Note:** text',
		],
		[
			'marks in a link',
			[
				{ text: 'a', link: 'https://x.dev' },
				{ text: 'b', bold: true, link: 'https://x.dev' },
			],
			'[a**b**](https://x.dev)',
		],
		[
			'a "!" before a link',
			[{ text: 'See!' }, { text: 'a', link: 'https://x.dev' }],
			'See\\![a](https://x.dev)',
		],
		[
			'code in a link',
			[{ text: 'a`b', inlineCode: true, link: 'https://x.dev' }],
			'[``a`b``](https://x.dev)',
		],
		[
			'an address that is no link',
			[{ text: 'https://x.dev' }],
			'https\\://x.dev',
		],
		['a tag that is only text', [{ text: 'use <b>' }], 'use &lt;b>'],
	])('marks beside other text: %s', (_what, runs, markdown) => {
		const [paragraph] = [line(...runs)];
		expect(toMarkdown([paragraph] as never)).toBe(markdown);
		expect(toMarkdown(nodes(markdown) as never)).toBe(markdown);
	});

	/** What Framer has after the Markdown was written to it. */
	const nodes = (markdown: string) =>
		toBlocks(markdown).map((block) =>
			line(
				...(block as unknown as { spans: { href?: string }[] }).spans.map(
					({ href, ...span }) => ({
						...span,
						...(href ? { link: { href } } : {}),
					}),
				),
			),
		);

	it('any marks on any neighbors', () => {
		const TEXTS = [
			'a',
			'b c',
			' ',
			'.',
			'(',
			'*',
			'**',
			'_',
			'~',
			'`',
			'!',
			'<b>',
			'<',
			'>',
			'&',
			'\\',
			'😀',
			'€',
		];
		let seed = 11;
		const pick = (from: number) => {
			seed = (seed * 48271) % 2147483647;
			return seed % from;
		};
		// Each sign with its marks. Spaces look the same with and without.
		const looks = (
			runs: {
				text?: string;
				bold?: boolean;
				italic?: boolean;
				inlineCode?: boolean;
			}[],
		) =>
			runs.flatMap(({ text = '', bold, italic, inlineCode }) =>
				[...text.replace(/\s/g, '')].map(
					(sign) =>
						`${sign}${bold ? 'B' : ''}${italic ? 'I' : ''}${inlineCode ? 'C' : ''}`,
				),
			);
		for (let count = 0; count < 3000; count++) {
			const runs = Array.from({ length: 1 + pick(5) }, () => ({
				text: TEXTS[pick(TEXTS.length)]! + TEXTS[pick(TEXTS.length)]!,
				...(pick(3) === 0 ? { bold: true } : {}),
				...(pick(3) === 0 ? { italic: true } : {}),
				...(pick(6) === 0 ? { inlineCode: true } : {}),
			}));
			if (!runs.some(({ text }) => text.trim())) continue;
			const [block] = toBlocks(toMarkdown([line(...runs)] as never));
			expect(looks((block as unknown as { spans: [] }).spans)).toEqual(
				looks(runs),
			);
		}
	});

	it('empty lines inside of a paragraph', () => {
		const gap = { type: 'TextLineBreak' };
		const [block] = toBlocks(
			toMarkdown([
				{
					type: 'TextBlock',
					tag: 'p',
					children: [
						{ type: 'TextRun', text: 'a' },
						gap,
						gap,
						{ type: 'TextRun', text: 'b' },
					],
				},
			] as never),
		);
		expect(block).toEqual(
			text(
				{ text: 'a' },
				{ lineBreak: true },
				{ lineBreak: true },
				{ text: 'b' },
			),
		);
	});

	it('code with a bar stays code in a table', () => {
		const code = table('a | b', { inlineCode: true });
		expect(toMarkdown([code] as never)).toContain('| `a \\| b` | next |');
		expect(toBlocks(toMarkdown([code] as never))).toMatchObject([
			{ rows: [{ cells: [[{ text: 'a | b', inlineCode: true }], [{}]] }] },
		]);
	});

	it('addresses, pictures and code with fences in it', () => {
		const at = (href: string) =>
			toBlocks(toMarkdown([paragraph('x', { link: href })] as never));
		expect(at('https://x.dev/a_(b)')).toEqual([
			text({ text: 'x', href: 'https://x.dev/a_(b)' }),
		]);
		expect(at('https://x.dev/a)b c')).toEqual([
			text({ text: 'x', href: 'https://x.dev/a%29b%20c' }),
		]);
		for (const [address, sent] of [
			['https://x.dev/a(b))c(d', 'https://x.dev/a%28b%29%29c%28d'],
			['https://x.dev/)(', 'https://x.dev/%29%28'],
			['https://x.dev/((a)', 'https://x.dev/%28%28a%29'],
			['https://x.dev/((a)b)?q=_*~#"\'', 'https://x.dev/((a)b)?q=_*~#"\''],
			['https://x.dev/a\u2003b', 'https://x.dev/a%E2%80%83b'],
		] as const)
			expect(at(address)).toEqual([text({ text: 'x', href: sent })]);
		expect(
			back({
				type: 'TextMediaBlock',
				media: { src: 'https://x.dev/a b.png', alt: 'a [b] \\' },
			}),
		).toEqual([
			{ kind: 'image', src: 'https://x.dev/a%20b.png', alt: 'a [b] \\' },
		]);
		const code = '```ts\na\n```';
		expect(
			back({
				type: 'TextComponentInstance',
				$control__code: code,
				$control__language: 'Markdown',
			}),
		).toEqual([{ kind: 'code', code, language: 'Markdown' }]);
	});
});

it('gives the public address of a file in a project', () => {
	const file = (name: string) =>
		`data:framer/asset-reference,${name}?originalFilename=a%20b.png&width=1`;
	expect([
		addressOf(file('a1.png')),
		addressOf(file('a1.pdf')),
		addressOf('https://x.dev/a.png'),
		addressOf(undefined),
	]).toEqual([
		'https://framerusercontent.com/images/a1.png',
		'https://framerusercontent.com/assets/a1.pdf',
		'https://x.dev/a.png',
		undefined,
	]);
});
