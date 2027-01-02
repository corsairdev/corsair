import { runInNewContext } from 'node:vm';
import { framerEndpointMeta } from './index';
import type { Block } from './markdown';
import type * as programs from './programs';
import { FakeFramer } from './test-data/fake-framer';
// Framer's own list of tools on 2027-01-02.
import listed from './test-data/tools.json';
import { FRAMER_TOOLS, LEFT_OUT } from './tools';

it('calls or leaves out every tool of Framer', () => {
	expect(listed.map(({ name }) => name).sort()).toEqual(
		[...FRAMER_TOOLS, ...Object.keys(LEFT_OUT)].sort(),
	);
});

it('reads with a tool that Framer marks as reading', () => {
	const readOnly = (name: string) =>
		listed.find((tool) => tool.name === name)?.readOnly;
	expect(readOnly('read_only_exec')).toBe(true);
	expect(readOnly('exec')).toBe(false);
});

it('marks what others see, what gives access and what is lost as destructive', () => {
	const level = (wanted: string) =>
		Object.entries(framerEndpointMeta)
			.filter(([, { riskLevel }]) => riskLevel === wanted)
			.map(([operation]) => operation);
	expect(level('destructive')).toEqual([
		'pages.delete',
		'collections.delete',
		'items.delete',
		'publishing.publish',
		'publishing.deploy',
		'publishing.unpublish',
		'publishing.setStaging',
		'branches.merge',
		'branches.delete',
		'redirects.delete',
		'customCode.delete',
		'code.delete',
		'members.add',
		'members.update',
		'members.remove',
		'domains.add',
		'domains.remove',
		'programs.run',
	]);
	expect(level('write')).toEqual([
		'projects.create',
		'projects.rename',
		'site.update',
		'pages.create',
		'pages.update',
		'text.replace',
		'collections.create',
		'collections.addFields',
		'items.create',
		'items.update',
		'branches.create',
		'redirects.create',
		'redirects.update',
		'customCode.create',
		'customCode.update',
		'code.create',
		'code.update',
		'comments.resolve',
		'assets.upload',
	]);
});

// A program is sent as the text of a function, so it has to stand on its own after
// whatever the build of an app does to it. `keepNames` wraps named functions in a
// helper, and minifying gives that helper another name.
describe('the programs after an app was built', () => {
	// Found through tsup, which builds this package with it.
	const { buildSync } = require(
		require.resolve('esbuild', { paths: [require.resolve('tsup')] }),
	) as {
		buildSync(options: object): { outputFiles: { text: string }[] };
	};
	const built = (options: object) => {
		const { outputFiles } = buildSync({
			entryPoints: [`${__dirname}/programs.ts`],
			bundle: true,
			write: false,
			format: 'cjs',
			...options,
		});
		const module = { exports: {} as typeof programs };
		runInNewContext(
			outputFiles[0]!.text,
			{ module, exports: module.exports },
			{ contextCodeGeneration: { strings: false, wasm: false } },
		);
		return module.exports;
	};

	it.each([
		['as it is', {}],
		['minified', { minify: true }],
		['with its names kept', { keepNames: true }],
		['minified with its names kept', { minify: true, keepNames: true }],
	])('%s', async (_how, options) => {
		const { source, ...bodies } = built(options);
		const site = new FakeFramer();
		const home = site.page('/', ['Hello']);
		const run = async <I>(
			body: Parameters<typeof source<I>>[0],
			input: I,
			reading = false,
		) => (await site.run(source(body, input), reading)).output;

		const spans = [{ text: 'Hi' }];
		const block: Block = { kind: 'text', tag: 'p', spans };
		const made = await run(bodies.collectionsCreate, {
			name: 'Posts',
			fields: [
				{ name: 'Title', type: 'string' },
				{ name: 'Body', type: 'richtext' },
				{ name: 'Photos', type: 'gallery' },
			],
		});
		expect(made.error).toBeUndefined();
		const wrote = await run(bodies.itemsCreate, {
			collection: 'Posts',
			position: 'end',
			items: [
				{
					fields: { Title: 'One', Body: 'x', Photos: ['https://a.com/b.png'] },
					markdown: {
						Body: [
							block,
							{ kind: 'list', ordered: true, items: [[block]] },
							{ kind: 'quote', blocks: [block] },
							{
								kind: 'table',
								rows: [{ header: true, cells: [spans] }],
							},
							{ kind: 'image', src: 'https://a.com/c.png', alt: '' },
							{ kind: 'code', code: 'a', language: 'Shell' },
						],
					},
				},
			],
		});
		expect(wrote.error).toBeUndefined();

		// Every other program runs as well, or ends with a refusal of its own.
		const input = {
			...{ pageId: home.id, id: home.id, path: '/new', limit: 5, offset: 0 },
			...{ query: 'hello', find: 'Hello', replace: 'Hi', title: 'T' },
			...{ collection: 'Posts', item: 'one', items: [], fields: undefined },
			...{ version: 'v1', branch: 'b1', redirects: [], ids: [], changes: {} },
			...{ kind: 'RedirectNode', what: 'redirect', threadId: 'x' },
			...{ hostname: 'a.com', email: 'a@b.co', permissions: [], code: 'x' },
			...{ from: '2026-12-01', timeZone: 'UTC', sql: 'SELECT 1', pattern: 'a' },
		};
		for (const [name, body] of Object.entries(bodies)) {
			if (typeof body !== 'function' || name === 'settingOf') continue;
			if (['collectionsCreate', 'itemsCreate'].includes(name)) continue;
			const given = name.startsWith('collectionsAdd')
				? { ...input, fields: [] }
				: input;
			const { error } = await run(body as never, given as never);
			expect([name, String(error ?? '')]).toEqual([
				name,
				expect.not.stringMatching(/is not defined|is not a function/),
			]);
		}
	});
});
