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
