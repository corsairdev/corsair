import { createCorsair, logEventFromContext } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import type { FramerContext, FramerEndpointInputs } from './index';
import { FramerUnconfirmedError, framer, framerEndpointSchemas } from './index';
import { FakeFramer } from './test-data/fake-framer';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(),
}));

type Operation = keyof typeof framerEndpointSchemas;
// unknown: arguments and answers of Framer's tools, which the tests look into.
type Args = Record<string, unknown>;
type Call = { tool: string; args: Args };

const PROJECT = 'kZ3fT9mQ2xLr7VbN4cWd';
let site: FakeFramer;
let sent: Call[];
let uploads: { url: string; size: number }[];
/** Answers a tool in place of the stand-in. */
let answers: Record<string, (args: Args) => Response | Promise<Response>>;
let sessions: number;
let token: string;
let tokens = 0;

const rpc = (result: object) =>
	new Response(
		`event: message\ndata: ${JSON.stringify({ jsonrpc: '2.0', id: 1, result })}\n\n`,
		{ headers: { 'content-type': 'text/event-stream' } },
	);
const structured = (value: object) =>
	rpc({
		content: [{ type: 'text', text: JSON.stringify(value) }],
		structuredContent: value,
	});
const refusal = (text: string) =>
	rpc({ isError: true, content: [{ type: 'text', text }] });

const realFetch = globalThis.fetch;
beforeEach(() => {
	site = new FakeFramer();
	sent = [];
	uploads = [];
	answers = {};
	sessions = 0;
	// Sessions are kept for a sign-in, so each test has one of its own.
	token = `token-${++tokens}`;
	jest.mocked(logEventFromContext).mockClear();
	globalThis.fetch = (async (input: string | URL, init: RequestInit) => {
		const url = String(input);
		if (init.method === 'PUT') {
			uploads.push({ url, size: (init.body as Uint8Array).byteLength });
			return Response.json(
				{ url: 'https://framerusercontent.com/images/a.png' },
				{ status: 201 },
			);
		}
		expect(url).toBe('https://mcp.framer.com/mcp');
		// The real Request refuses what a mock would let pass.
		const request = new Request(url, init);
		expect(request.headers.get('authorization')).toBe(`Bearer ${token}`);
		const { params } = (await request.json()) as {
			params: { name: string; arguments: Args };
		};
		const { name, arguments: args } = params;
		sent.push({ tool: name, args });
		const own = answers[name];
		if (own) return own(args);
		switch (name) {
			case 'open_project':
				return rpc({
					content: [{ type: 'text', text: 'README' }],
					_meta: {
						'com.framer/openedProject': {
							projectId: PROJECT,
							session: `S${++sessions}`,
							branchId: 'main',
						},
					},
				});
			case 'exec':
			case 'read_only_exec':
				return structured(
					await site.run(String(args.program), name === 'read_only_exec'),
				);
			default:
				throw new Error(`no answer for ${name}`);
		}
	}) as typeof fetch;
});
afterAll(() => {
	globalThis.fetch = realFetch;
});

const endpoints = framer().endpoints as unknown as Record<
	string,
	Record<string, (ctx: FramerContext, input: object) => Promise<object>>
>;
type InputOf<K extends Operation> = Omit<FramerEndpointInputs[K], 'projectId'>;
async function run<K extends Operation>(operation: K, input: InputOf<K>) {
	const [group, name] = operation.split('.') as [string, string];
	const needsProject =
		'projectId' in
		(
			framerEndpointSchemas[operation].input as unknown as {
				shape: object;
			}
		).shape;
	const output = await endpoints[group]![name]!(
		// Only the key is used: history is mocked.
		{ key: token } as unknown as FramerContext,
		needsProject ? { projectId: PROJECT, ...input } : input,
	);
	return framerEndpointSchemas[operation].output.parse(output) as Args;
}
const failing = async <K extends Operation>(
	operation: K,
	input: InputOf<K>,
): Promise<ApiError & FramerUnconfirmedError> => {
	try {
		await run(operation, input);
	} catch (error) {
		return error as ApiError & FramerUnconfirmedError;
	}
	throw new Error(`${operation} did not fail`);
};
const tools = () => sent.map(({ tool }) => tool);

describe('the connection to Framer', () => {
	it('opens a project once and goes on in its session', async () => {
		await Promise.all([run('pages.list', {}), run('redirects.list', {})]);
		await run('pages.list', {});
		expect(tools().filter((tool) => tool === 'open_project')).toHaveLength(1);
		expect(sent.at(-1)!.args.session).toBe('S1');
	});

	it('keeps a session for one sign-in, one project and one branch', async () => {
		await run('pages.list', {});
		await run('pages.list', { branch: 'Redesign' });
		token = `token-${++tokens}`;
		await run('pages.list', {});
		const opened = sent.filter(({ tool }) => tool === 'open_project');
		expect(opened.map(({ args }) => args.branch)).toEqual([
			undefined,
			'Redesign',
			undefined,
		]);
		expect(sent.at(-1)!.args.session).toBe('S3');
	});

	it('opens the project again when Framer has closed the session', async () => {
		await run('pages.list', {});
		let closed = true;
		const real = (args: Args) => site.run(String(args.program), false);
		answers.exec = async (args) => {
			if (closed) {
				closed = false;
				return refusal(
					'That session is not open. Call open_project again and retry with the new session it returns.',
				);
			}
			return structured(await real(args));
		};
		await run('pages.create', { path: '/about' });
		expect(tools()).toEqual([
			'open_project',
			'read_only_exec',
			'exec',
			'open_project',
			'exec',
		]);
		expect(site.byPath('/about')).toBeDefined();
	});

	it('goes on with the branch that Framer made for an edit, and not for the next one on main', async () => {
		answers.exec = async (args) =>
			structured({
				...(await site.run(String(args.program), false)),
				branchChange: {
					previousBranch: { id: 'main' },
					activeBranch: {
						id: 'b9',
						title: 'New',
						url: 'https://framer.com/b9',
					},
				},
			});
		const { branch } = await run('pages.create', { path: '/about' });
		expect(branch).toEqual({
			id: 'b9',
			title: 'New',
			url: 'https://framer.com/b9',
		});
		await run('pages.list', { branch: 'b9' });
		expect(sent.at(-1)!.args.session).toBe('S1');
		await run('pages.list', {});
		expect(sent.at(-1)!.args.session).toBe('S2');
	});

	it.each([
		['You do not have access to this project', 403, 'projects.list'],
		[
			'No branch has the ID or name “x”. List the project’s branches with api.tree.listBranches() in exec. (ref b44af8)',
			404,
			'No branch has the ID or name “x”. branches.list has them.',
		],
	])('says why a project did not open: %s', async (text, status, message) => {
		answers.open_project = () => refusal(text);
		const error = await failing('pages.list', {});
		expect(error.status).toBe(status);
		expect(error.message).toContain(message);
		// A project that did not open is not remembered as one.
		answers = {};
		await run('pages.list', {});
	});

	it('gives a call that waited for an edit a session of its own when the edit left main', async () => {
		let free = () => {};
		const held = new Promise<void>((resolve) => {
			free = resolve;
		});
		answers.exec = async (args) => {
			const ran = await site.run(String(args.program), false);
			if (args.session !== 'S1') return structured(ran);
			await held;
			return structured({
				...ran,
				branchChange: { activeBranch: { id: 'b9' } },
			});
		};
		const first = run('pages.create', { path: '/one' });
		const second = run('pages.create', { path: '/two' });
		const read = run('pages.list', {});
		await new Promise((resolve) => setTimeout(resolve, 20));
		// The other two wait, since the edit can move the session.
		expect(tools()).toEqual(['open_project', 'exec']);
		free();
		expect((await first).branch).toEqual({ id: 'b9' });
		expect((await second).branch).toBeUndefined();
		await read;
		expect(sent.slice(1).map(({ args }) => args.session)).toEqual([
			'S1',
			undefined,
			'S2',
			'S2',
		]);
		await run('pages.list', { branch: 'b9' });
		expect(sent.at(-1)!.args.session).toBe('S1');
	});

	it('runs what only reads side by side', async () => {
		let free = () => {};
		const held = new Promise<void>((resolve) => {
			free = resolve;
		});
		answers.read_only_exec = async (args) => {
			await held;
			return structured(await site.run(String(args.program), true));
		};
		const reads = [run('pages.list', {}), run('collections.list', {})];
		const edit = run('pages.create', { path: '/one' });
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(tools()).toEqual([
			'open_project',
			'read_only_exec',
			'read_only_exec',
		]);
		free();
		await Promise.all([...reads, edit]);
		expect(tools().slice(3)).toEqual(['exec']);
	});

	it('opens each of many projects once, also when it keeps fewer', async () => {
		const pages = (projectId: string) =>
			endpoints.pages!.list!({ key: token } as unknown as FramerContext, {
				projectId,
			});
		await Promise.all(
			Array.from({ length: 250 }, (_, index) => pages(`p${index}`)),
		);
		expect(tools().filter((tool) => tool === 'open_project')).toHaveLength(250);
	});

	it('leaves a session when nobody knows which branch it is on', async () => {
		answers.exec = () => new Response('no', { status: 502 });
		const error = await failing('pages.create', { path: '/one' });
		expect(error).toBeInstanceOf(FramerUnconfirmedError);
		await run('pages.list', {});
		expect(sent.at(-1)!.args.session).toBe('S2');
	});

	it("reads a page of Framer's manual", async () => {
		answers.read_docs = () =>
			rpc({ content: [{ type: 'text', text: '# Styles' }] });
		expect(await run('docs.read', { path: 'guides/styles.md' })).toEqual({
			path: 'guides/styles.md',
			text: '# Styles',
		});
		expect(sent.at(-1)).toEqual({
			tool: 'read_docs',
			args: { session: 'S1', path: 'guides/styles.md' },
		});
	});

	it('keeps the key in a signed link out of an error', async () => {
		const link = 'https://files.example.com/a.png?token=secret#part';
		answers.exec = () =>
			structured({
				output: {
					error: `Failed to fetch ${link} with response code 403`,
					errorType: 'script_error',
					tree: { changedNodeCount: 0 },
				},
			});
		const messages = [
			await failing('site.update', { socialImage: link }),
			await failing('programs.run', { program: 'return 1' }),
		].map(({ message }) => message);
		for (const message of messages) {
			expect(message).toContain('https://files.example.com/a.png with');
			expect(message).not.toContain('secret');
		}
	});

	it('asks for a new sign-in when Framer no longer takes the token', async () => {
		answers.open_project = () => new Response('{}', { status: 401 });
		const error = await failing('pages.list', {});
		expect(error.status).toBe(401);
		expect(error.message).toContain('Connect Framer again');
	});

	it('runs what only reads where Framer refuses changes', async () => {
		const error = await failing('programs.read', {
			program: 'api.tree.updateTitle("x")',
		});
		expect(error.status).toBe(400);
		expect(error.message).toContain('read-only program');
		expect(tools().at(-1)).toBe('read_only_exec');
	});
});

describe('a change whose outcome is not clear', () => {
	const gone = () =>
		Promise.reject(new DOMException('The operation timed out', 'TimeoutError'));

	it('is not reported as failed, and says where to look', async () => {
		await run('pages.list', {});
		answers.exec = gone;
		const error = await failing('pages.create', { path: '/about' });
		expect(error).toBeInstanceOf(FramerUnconfirmedError);
		expect(error.status).toBeUndefined();
		expect(error.message).toContain('Check pages.list before you try again.');
	});

	it('is a plain failure for what only reads', async () => {
		await run('pages.list', {});
		answers.read_only_exec = gone;
		expect((await failing('pages.list', {})).status).toBe(503);
	});

	it('counts what a program had changed when it stopped', async () => {
		const error = await failing('programs.run', {
			program:
				'api.tree.insert("WebPageNode","a",{path:"/a"}); throw new Error("half way")',
		});
		expect(error).toBeInstanceOf(FramerUnconfirmedError);
		expect(error.message).toMatch(/part of the changes \(1 places\).*half way/);
	});

	it.each([
		['in a refusal', { isError: true }, { changedNodeCount: 1 }],
		['without a count', {}, {}],
	])('reads how far a program came %s', async (_where, more, tree) => {
		const output = {
			error: 'Agent script line 1, column 1: Error: half way',
			errorType: 'script_error',
			tree,
		};
		answers.exec = () =>
			rpc({
				...more,
				content: [{ type: 'text', text: JSON.stringify({ output }) }],
			});
		const error = await failing('pages.create', { path: '/about' });
		expect(error).toBeInstanceOf(FramerUnconfirmedError);
		expect(error.message).toContain('half way');
	});

	it('does not take a refusal without a reason for a success', async () => {
		const odd = () =>
			rpc({
				isError: true,
				content: [
					{ type: 'text', text: JSON.stringify({ output: { error: {} } }) },
				],
			});
		answers.exec = odd;
		answers.read_only_exec = odd;
		expect(
			await failing('programs.run', { program: 'return 1' }),
		).toBeInstanceOf(FramerUnconfirmedError);
		expect((await failing('pages.list', {})).status).toBe(503);
	});

	it.each([
		['says', { branchChange: { activeBranch: { id: 'b9' } } }],
		['does not say', {}],
	])(
		'opens the project again after a program stopped and Framer %s where',
		async (_what, more) => {
			answers.exec = () =>
				structured({
					...more,
					output: {
						error: 'Error: half way',
						errorType: 'script_error',
						tree: { changedNodeCount: 1 },
					},
				});
			expect(await failing('pages.create', { path: '/a' })).toBeInstanceOf(
				FramerUnconfirmedError,
			);
			answers = {};
			await run('pages.list', {});
			expect(sent.at(-1)!.args.session).toBe('S2');
			await run('pages.list', { branch: 'b9' });
			expect(sent.at(-1)!.args.session).toBe('S3');
		},
	);

	it('keeps an invite that broke open, and a refused one not', async () => {
		const lost = await failing('members.add', {
			email: 'lost@example.com',
			permissions: [],
		});
		expect(lost).toBeInstanceOf(FramerUnconfirmedError);
		const refused = await failing('publishing.setStaging', { staging: true });
		expect(refused.status).toBe(400);
		expect(refused.message).toBe(
			'Cannot change staging because the site has no custom domain.',
		);
	});

	it('is never run again by an error handler of the app', async () => {
		await run('pages.list', {});
		answers.exec = gone;
		const handler = jest.fn(async () => ({ maxRetries: 3 }));
		const corsair = createCorsair({
			plugins: [
				framer({
					key: token,
					errorHandlers: { DEFAULT: { match: () => true, handler } },
				}),
			],
			kek: 'a'.repeat(44),
		} as never) as unknown as {
			framer: { api: { pages: { create(input: object): Promise<object> } } };
		};
		sent = [];
		await expect(
			corsair.framer.api.pages.create({ projectId: PROJECT, path: '/about' }),
		).rejects.toThrow('did not confirm');
		expect(tools().filter((tool) => tool === 'exec')).toHaveLength(1);
	});
});

describe('pages and text', () => {
	it('lists pages and reads the text of one, each layer once', async () => {
		const home = site.page('/', ['Hello world', '']);
		site.page('/about');
		expect((await run('pages.list', { limit: 1 })).total).toBe(2);
		const page = await run('pages.get', { pageId: home.id });
		expect(page.text).toEqual([
			{ id: expect.any(String), name: null, text: 'Hello world' },
		]);
		expect((await failing('pages.get', { pageId: 'nope' })).status).toBe(404);
	});

	it('creates a page, and no second one at the same path', async () => {
		const made = await run('pages.create', { path: '/about', title: 'About' });
		expect(made).toMatchObject({ path: '/about', title: 'About' });
		const error = await failing('pages.create', { path: '/about' });
		expect([error.status, error.message]).toEqual([
			409,
			'There is a page at /about already.',
		]);
	});

	it('changes only what it is given', async () => {
		const page = site.page('/about');
		page.metadata = { title: 'Old', description: 'Stays' };
		const changed = await run('pages.update', {
			pageId: page.id,
			title: 'New',
			noIndex: true,
		});
		expect(changed).toMatchObject({
			title: 'New',
			description: 'Stays',
			noIndex: true,
			draft: false,
		});
		await run('pages.update', { pageId: page.id, description: null });
		expect(page.metadata).toEqual({ title: 'New', noIndex: true });
	});

	it('leaves the home page where it is', async () => {
		const { id: pageId } = site.page('/');
		expect((await failing('pages.update', { pageId, path: '/x' })).status).toBe(
			400,
		);
		expect((await failing('pages.delete', { pageId })).status).toBe(400);
	});

	it('replaces text where it stands, and says when it stands nowhere', async () => {
		site.page('/', ['Hello world']);
		const about = site.page('/about', ['Hello there']);
		const { changed } = await run('text.replace', {
			find: 'Hello',
			replace: 'Hi',
			in: about.id,
		});
		expect(changed).toEqual([{ id: expect.any(String), text: 'Hi there' }]);
		const { layers } = await run('text.search', { query: 'hello' });
		expect(layers).toMatchObject([{ text: 'Hello world', in: { path: '/' } }]);
		expect(
			(await failing('text.replace', { find: 'hello', replace: 'x' })).status,
		).toBe(404);
	});
});

const BODY = `# Title

Plain **bold** and [a link](https://corsair.dev).

- one
  1. nested

| A | B |
| --- | --- |
| 1 | 2 |

![Logo](https://example.com/logo.png)

\`\`\`typescript
const a = 1;

const b = 2;
\`\`\``;

describe('the CMS', () => {
	const posts = () =>
		run('collections.create', {
			name: 'Posts',
			fields: [
				{ name: 'Title', type: 'string' },
				{ name: 'Body', type: 'richtext' },
				{ name: 'Date', type: 'date' },
				{ name: 'Kind', type: 'enum', options: ['News', 'Guide'] },
				{ name: 'Cover', type: 'image' },
				{ name: 'Photos', type: 'gallery' },
				{ name: 'Minutes', type: 'number' },
				{ name: 'Tint', type: 'color' },
			],
		});

	it('creates a collection with a slug made from its first text field', async () => {
		const { fields } = await posts();
		expect((fields as { name: string }[]).map(({ name }) => name)).toEqual([
			'Title',
			'Slug',
			'Body',
			'Date',
			'Kind',
			'Cover',
			'Photos',
			'Minutes',
			'Tint',
		]);
		expect(
			(
				await failing('collections.create', {
					name: 'posts',
					fields: [{ name: 'Title', type: 'string' }],
				})
			).status,
		).toBe(409);
	});

	it('takes each name of a field once', async () => {
		const twice = [
			{ name: 'Author', type: 'string' as const },
			{ name: 'author', type: 'string' as const },
		];
		const created = { name: 'News', fields: twice };
		expect((await failing('collections.create', created)).status).toBe(400);
		const slug = {
			name: 'News',
			fields: [{ name: 'Slug', type: 'string' as const }],
		};
		expect((await failing('collections.create', slug)).status).toBe(400);
		await posts();
		expect(
			(
				await failing('collections.addFields', {
					collection: 'Posts',
					fields: twice,
				})
			).status,
		).toBe(400);
		expect((await run('collections.list', {})).collections).toHaveLength(1);
	});

	it('writes an item by the names of its fields and reads the same back', async () => {
		await posts();
		const { items } = await run('items.create', {
			collection: 'posts',
			items: [
				{
					fields: {
						title: 'Hello there',
						Body: BODY,
						Date: '2027-01-31',
						Kind: 'guide',
						Cover: { url: 'https://example.com/c.png', alt: 'Cover' },
						Photos: ['https://example.com/p.png'],
						Minutes: 4,
					},
				},
			],
		});
		expect(items).toMatchObject([{ slug: 'hello-there', leftOut: ['Body'] }]);
		const item = await run('items.get', {
			collection: 'Posts',
			item: 'hello-there',
		});
		const url = (file: string) =>
			`https://framerusercontent.com/images/${file}`;
		expect(item.fields).toEqual({
			Title: 'Hello there',
			Body: BODY.replace('https://example.com/logo.png', url('logo.png')),
			Date: '2027-01-31T00:00:00.000Z',
			Kind: 'Guide',
			Cover: { url: url('c.png'), alt: 'Cover' },
			Photos: [{ url: url('p.png') }],
			Minutes: 4,
			Tint: null,
		});
	});

	it('replaces formatted text as a whole and leaves the other fields', async () => {
		await posts();
		const fields = { Title: 'One', Body: 'Old', Minutes: 4 };
		await run('items.create', { collection: 'Posts', items: [{ fields }] });
		const update = (body: string | null) =>
			run('items.update', {
				collection: 'Posts',
				items: [{ item: 'one', fields: { Body: body } }],
			});
		await update('**New**');
		const read = async () =>
			(await run('items.get', { collection: 'Posts', item: 'one' })).fields;
		expect(await read()).toMatchObject({ Body: '**New**', Minutes: 4 });
		await update(null);
		expect(await read()).toMatchObject({ Title: 'One', Body: '' });
	});

	it.each<[string, Args, number, string]>([
		['an unknown field', { Nope: 'x' }, 400, 'has no field "Nope"'],
		['a wrong type', { Minutes: '4' }, 400, '"Minutes" takes a number.'],
		['a wrong option', { Kind: 'x' }, 400, 'takes one of: News, Guide.'],
		['a wrong date', { Date: 'soon' }, 400, 'takes a date'],
		[
			'a file that is not there',
			{ Cover: 'https://example.com/missing.png' },
			400,
			'could not load the file for "Cover" (404)',
		],
	])(
		'writes nothing when one item has %s',
		async (_what, fields, status, why) => {
			await posts();
			const error = await failing('items.create', {
				collection: 'Posts',
				items: [{ fields: { Title: 'Fine' } }, { fields: fields as never }],
			});
			expect(error.status).toBe(status);
			expect(error.message).toContain(why);
			expect((await run('items.list', { collection: 'Posts' })).total).toBe(0);
		},
	);

	it('names the field and the item of what Framer did not take', async () => {
		await posts();
		const { items, problems } = await run('items.create', {
			collection: 'Posts',
			items: [{ fields: { Title: 'One', Tint: 'blue-ish' } }],
		});
		const [{ id }] = items as [{ id: string }];
		expect(problems).toEqual([
			`Invalid value \`{ Tint: "blue-ish" }\`. Expected a valid color. (${id})`,
		]);
	});

	it('finds items by their text, and deletes them only when all are there', async () => {
		await posts();
		await run('items.create', {
			collection: 'Posts',
			items: ['One', 'Two', 'Three'].map((Title) => ({ fields: { Title } })),
			position: 'end',
		});
		const list = async (query?: string) =>
			(
				(
					await run('items.list', {
						collection: 'Posts',
						query,
						fields: ['Title'],
					})
				).items as { slug: string }[]
			).map(({ slug }) => slug);
		expect(await list()).toEqual(['one', 'two', 'three']);
		expect(await list('T')).toEqual(['two', 'three']);
		const error = await failing('items.delete', {
			collection: 'Posts',
			items: ['one', 'four'],
		});
		expect(error.status).toBe(404);
		await run('items.delete', { collection: 'Posts', items: ['one'] });
		expect(await list()).toEqual(['two', 'three']);
	});

	it('checks every item before it changes anything', async () => {
		await posts();
		for (const fields of [
			{ Title: 'B', Cover: 42 },
			{ Title: 'B', Cover: true },
			{ Title: 'B', Photos: [42] },
			{ Title: 'B', Photos: [{ src: 'https://example.com/p.png' }] },
			{ Title: 'B', Minutes: '4' },
			{ Title: 'B', Date: '2027-02-30' },
			{ Title: 'B', Date: '2027-02-30T09:00:00+02:00' },
			{ Title: 'B', Date: '1/31/2027' },
		]) {
			const error = await failing('items.create', {
				collection: 'Posts',
				items: [
					{ fields: { Title: 'A', Body: '```js\na\n```' } },
					// Safe: a wrong value, as an agent could send it.
					{ fields: fields as never },
				],
			});
			expect(error.status).toBe(400);
		}
		expect((await run('items.list', { collection: 'Posts' })).total).toBe(0);
		expect(site.installed).toEqual([]);
		await run('items.create', {
			collection: 'Posts',
			items: [{ fields: { Title: 'A', Body: '```js\na\n```' } }],
		});
		expect(site.installed).toEqual(['code-1']);
	});

	it('takes an id for an id, also when another item has it as its slug', async () => {
		await posts();
		const create = async (title: string, slug?: string) => {
			const { items } = await run('items.create', {
				collection: 'Posts',
				items: [{ fields: { Title: title }, ...(slug ? { slug } : {}) }],
				position: 'end',
			});
			return (items as { id: string }[])[0]!.id;
		};
		// The slug is the id that the second item will have.
		const first = await create('First');
		const second = await create('Second');
		await run('items.update', {
			collection: 'Posts',
			items: [{ item: first, fields: {}, slug: second }],
		});
		expect(
			(await run('items.get', { collection: 'Posts', item: second })).fields,
		).toMatchObject({ Title: 'Second' });
		await run('items.delete', { collection: 'Posts', items: [second, second] });
		const { items } = await run('items.list', { collection: 'Posts' });
		expect(items).toMatchObject([{ id: first }]);
	});

	it('takes nothing in the values for code', async () => {
		await posts();
		const Title =
			'`${api.tree.updateTitle("x")}` "); throw 1; //\u2028</script>';
		await run('items.create', {
			collection: 'Posts',
			items: [{ fields: { Title } }],
		});
		const { items } = await run('items.list', { collection: 'Posts' });
		expect(items).toMatchObject([{ fields: { Title } }]);
	});
});

describe('publishing', () => {
	it('publishes, and says where to', async () => {
		const done = await run('publishing.publish', { target: 'production' });
		expect(done).toMatchObject({
			target: 'production',
			version: { id: 'v2' },
			urls: { published: 'https://test.framer.app' },
		});
		expect(site.published).toEqual(['production']);
	});

	it.each([
		['somewhere else than asked', { target: 'staging' as const }, 'ready', 409],
		['what Framer finds faults in', {}, 'blocked', 409],
		['without the permission', {}, 'unavailable', 403],
	])('does not publish %s', async (_what, input, status, expected) => {
		site.status = status;
		expect((await failing('publishing.publish', input)).status).toBe(expected);
		expect(site.published).toEqual([]);
	});

	it('deploys from staging only, and only a version that is ready', async () => {
		const deploy = { version: 'v1' };
		expect((await failing('publishing.deploy', deploy)).status).toBe(409);
		site.target = 'staging';
		expect((await failing('publishing.deploy', deploy)).message).toContain(
			'optimizing, not ready',
		);
		await run('publishing.deploy', { version: 'v0' });
		expect(site.published).toEqual(['v0']);
	});

	it("keeps Framer's advice for programs out of its answer", async () => {
		answers.exec = () =>
			structured({
				output: {
					error:
						'Agent script line 1, column 1: AgentScriptApiError: Version v9 was not found. Use the exact version id returned by api.publishing.publish() or api.publishing.status().',
					errorType: 'script_error',
					tree: { changedNodeCount: 0 },
				},
			});
		const error = await failing('publishing.getVersion', { version: 'v9' });
		expect(error.status).toBe(404);
		expect(error.message).toBe('Version v9 was not found.');
	});

	it('gives the page where the user confirms taking the site offline', async () => {
		expect((await failing('publishing.unpublish', {})).status).toBe(409);
		await run('publishing.publish', {});
		expect(await run('publishing.unpublish', {})).toEqual({
			status: 'confirmInFramer',
			confirmUrl: 'https://framer.com/confirm',
		});
		// Framer keeps the address of a site that is offline.
		site.offline = true;
		expect((await failing('publishing.unpublish', {})).status).toBe(409);
	});
});

describe('the rest of a site', () => {
	it('says when the plan is in the way, and that nothing was done', async () => {
		site.plan = 'free';
		const redirect = await failing('redirects.create', {
			redirects: [{ from: '/old', to: '/new' }],
		});
		expect([redirect.status, redirect.message]).toEqual([
			403,
			'Cannot add or change redirects because this project’s plan does not include redirects.',
		]);
		const branch = await failing('branches.create', { title: 'x' });
		expect(branch.status).toBe(403);
	});

	it('creates, changes and deletes redirects', async () => {
		const redirects = [{ from: '/old', to: '/new' }];
		expect(
			(
				await failing('redirects.create', {
					redirects: [...redirects, { from: '/old', to: '/other' }],
				})
			).status,
		).toBe(400);
		const made = await run('redirects.create', { redirects });
		const [{ id }] = made.redirects as [{ id: string }];
		expect((await failing('redirects.create', { redirects })).status).toBe(409);
		const more = await run('redirects.create', {
			redirects: [{ from: '/else', to: '/new' }],
		});
		const [{ id: other }] = more.redirects as [{ id: string }];
		expect(
			(await failing('redirects.update', { id: other, from: '/old' })).status,
		).toBe(409);
		await run('redirects.update', { id: other, from: '/else', to: '/x' });
		await run('redirects.delete', { ids: [other] });
		expect(await run('redirects.update', { id, to: '/newer' })).toEqual({
			id,
			to: '/newer',
		});
		expect((await failing('redirects.delete', { ids: [id, 'x'] })).status).toBe(
			404,
		);
		await run('redirects.delete', { ids: [id, id] });
		expect((await run('redirects.list', {})).redirects).toEqual([]);
	});

	it('takes back custom code that Framer did not accept', async () => {
		const error = await failing('customCode.create', {
			name: 'Bad',
			code: '<div>',
		});
		expect([error.status, error.message]).toEqual([
			400,
			expect.stringContaining('A <div> is not for the head.'),
		]);
		expect((await run('customCode.list', {})).snippets).toEqual([]);
		const { id } = await run('customCode.create', {
			name: 'Good',
			code: '<meta>',
		});
		await run('customCode.update', { id: String(id), disabled: true });
		expect((await run('customCode.list', {})).snippets).toMatchObject([
			{ id, code: '<meta>', disabled: true },
		]);
	});

	it('changes the one place in a code file that it is told', async () => {
		await run('code.create', { path: 'A.tsx', code: 'one two two' });
		expect(
			(await failing('code.create', { path: 'A.tsx', code: 'x' })).status,
		).toBe(409);
		const update = { path: 'A.tsx', replace: 'x' };
		expect(
			(await failing('code.update', { ...update, find: 'two' })).status,
		).toBe(409);
		await run('code.update', { ...update, find: 'one' });
		expect((await run('code.read', { path: 'A.tsx' })).code).toBe('x two two');
		await run('code.delete', { path: 'A.tsx' });
		expect((await failing('code.delete', { path: 'A.tsx' })).status).toBe(404);
	});

	it('works on members, comments and domains that are there', async () => {
		const permissions: [] = [];
		expect(
			(await failing('members.update', { id: 'x', permissions })).status,
		).toBe(404);
		expect(await run('members.remove', { id: 'user-1' })).toMatchObject({
			status: 'removed',
		});
		expect((await failing('comments.resolve', { threadId: 'x' })).status).toBe(
			404,
		);
		await run('comments.resolve', { threadId: 'thread-1' });
		expect((await run('comments.list', {})).threads).toEqual([]);
		expect(
			(await failing('domains.remove', { hostname: 'x.com' })).status,
		).toBe(404);
	});

	it('merges and deletes branches, and never main', async () => {
		expect(
			await run('branches.merge', { branch: 'redesign' } as never),
		).toMatchObject({ merged: { id: 'b1' }, into: { id: 'main' } });
		expect(
			await run('branches.delete', { branch: 'b1' } as never),
		).toMatchObject({ deleted: { id: 'b1' } });
		for (const operation of ['branches.merge', 'branches.delete'] as const)
			expect(
				(await failing(operation, { branch: 'main' } as never)).status,
			).toBe(400);
	});

	it('asks for the days it is given, in one go', async () => {
		const overview = await run('analytics.overview', {
			from: '2026-12-01',
			to: '2026-12-31',
			timeZone: 'Europe/Berlin',
		});
		expect(overview.totals).toEqual({ visitors: 3 });
		expect(site.queries).toHaveLength(6);
		for (const { range } of site.queries)
			expect([range.from.toJSON(), range.to?.toJSON()]).toEqual([
				'2026-12-01T00:00:00.000Z',
				'2026-12-31T00:00:00.000Z',
			]);
		expect(
			framerEndpointSchemas['analytics.overview'].input.safeParse({
				projectId: PROJECT,
				from: '2026-12-01',
				timeZone: "UTC') --",
			}).success,
		).toBe(false);
	});

	it('uploads a file to the address Framer gives, and to no other', async () => {
		const file = { base64: 'aGVsbG8=', filename: 'a.png' };
		const uploadUrl = 'https://mcp.framer.com/mcp/uploads/abc';
		answers.create_upload_url = () => structured({ uploadUrl });
		expect(await run('assets.upload', { file })).toEqual({
			url: 'https://framerusercontent.com/images/a.png',
			filename: 'a.png',
		});
		expect(uploads).toEqual([{ url: uploadUrl, size: 5 }]);
		answers.create_upload_url = () =>
			structured({ uploadUrl: 'https://example.com/mcp/uploads/abc' });
		expect((await failing('assets.upload', { file })).status).toBe(424);
		expect(uploads).toHaveLength(1);
	});

	it.each([
		['no answer', () => Promise.reject(new TypeError('fetch failed')), 503],
		['a fault', () => new Response('no', { status: 502 }), 503],
		['a timeout of theirs', () => new Response('no', { status: 408 }), 503],
		['an unreadable answer', () => new Response('ok'), 503],
		['a refusal', () => new Response('no', { status: 413 }), 424],
	])('says what became of a file after %s', async (_what, answer, status) => {
		answers.create_upload_url = () =>
			structured({ uploadUrl: 'https://mcp.framer.com/mcp/uploads/abc' });
		const framer = globalThis.fetch;
		globalThis.fetch = (async (url: string, init: RequestInit) =>
			init.method === 'PUT' ? answer() : framer(url, init)) as typeof fetch;
		const error = await failing('assets.upload', {
			file: { base64: 'aGVsbG8=', filename: 'a.png' },
		});
		expect(error.status).toBe(status);
		expect(error.message).toContain(
			status === 503 ? 'can be sent again' : 'Nothing was added',
		);
	});

	it('gives the result, the log and the ids of a program', async () => {
		const ran = await run('programs.run', {
			program:
				'const page = api.tree.insert("WebPageNode","mine",{path:"/a"}); return { at: page.path }',
		});
		expect(ran).toEqual({
			result: { at: '/a' },
			changed: 1,
			ids: { mine: expect.any(String) },
		});
	});

	it('keeps nothing of the site in the event history', async () => {
		site.page('/', ['Secret']);
		await run('text.search', { query: 'secret' });
		expect(jest.mocked(logEventFromContext).mock.calls).toEqual([
			[expect.anything(), 'framer.text.search', {}, 'completed'],
		]);
	});
});

describe('each of the other operations', () => {
	type Case = {
		[K in Operation]?: [
			input: (at: Record<string, string>) => InputOf<K>,
			tool: 'exec' | 'read_only_exec',
			reply: object,
		];
	};
	const cases: Case = {
		'projects.get': [
			() => ({}),
			'read_only_exec',
			{ title: 'Test', pages: 2, can: { canPublish: true } },
		],
		'projects.rename': [() => ({ title: 'Acme' }), 'exec', { title: 'Acme' }],
		'site.update': [
			() => ({ title: 'Acme' }),
			'exec',
			{ site: { title: 'Acme' } },
		],
		'pages.delete': [
			({ about }) => ({ pageId: about! }),
			'exec',
			{ deleted: { path: '/about' } },
		],
		'pages.screenshot': [
			({ home }) => ({ id: home! }),
			'read_only_exec',
			{ breakpoint: 'Desktop', url: expect.stringMatching(/\.jpg$/) },
		],
		'collections.get': [
			() => ({ collection: 'Posts' }),
			'read_only_exec',
			{ name: 'Posts', fields: [{ name: 'Title' }, { type: 'slug' }] },
		],
		'collections.addFields': [
			() => ({
				collection: 'Posts',
				fields: [{ name: 'Author', type: 'string' }],
			}),
			'exec',
			{ fields: [{}, {}, { name: 'Author', type: 'string' }] },
		],
		'collections.delete': [
			() => ({ collection: 'Posts' }),
			'exec',
			{ deleted: { name: 'Posts', items: 0 } },
		],
		'publishing.status': [
			() => ({}),
			'exec',
			{ status: 'ready', target: 'production', versions: [{ id: 'v1' }] },
		],
		'publishing.getVersion': [
			() => ({ version: 'v2' }),
			'exec',
			{ id: 'v2', status: 'ready' },
		],
		'branches.list': [
			() => ({}),
			'read_only_exec',
			{ branches: [{ id: 'main' }, { id: 'b1', baseId: 'main' }] },
		],
		'branches.create': [
			() => ({ title: 'New' }),
			'exec',
			{ id: 'b2', title: 'New' },
		],
		'branches.getChanges': [
			() => ({ branch: 'b1' }),
			'read_only_exec',
			{ into: { id: 'main' }, changes: [{ type: 'page', name: '/about' }] },
		],
		'customCode.delete': [
			({ snippet }) => ({ ids: [snippet!] }),
			'exec',
			{ deleted: [expect.any(String)] },
		],
		'code.list': [() => ({}), 'read_only_exec', { files: [{ path: 'A.tsx' }] }],
		'code.search': [
			() => ({ pattern: 'use' }),
			'read_only_exec',
			{ matches: '1:match' },
		],
		'members.list': [
			() => ({}),
			'read_only_exec',
			{ members: [{ id: 'user-1', name: 'Ada' }] },
		],
		'members.add': [
			() => ({ email: 'sam@example.com', permissions: ['content'] }),
			'exec',
			{ status: 'invited', email: 'sam@example.com' },
		],
		'members.update': [
			() => ({ id: 'user-1', permissions: ['content'] }),
			'exec',
			{ status: 'updated' },
		],
		'domains.list': [
			() => ({}),
			'read_only_exec',
			{
				domains: [{ hostname: 'test.framer.app' }],
				freeDomains: [expect.any(String)],
			},
		],
		'domains.add': [
			() => ({ hostname: 'acme.framer.website' }),
			'exec',
			{ hostname: 'acme.framer.website' },
		],
		'domains.remove': [
			() => ({ hostname: 'test.framer.app' }),
			'exec',
			{ status: 'removed', hostname: 'test.framer.app' },
		],
		'analytics.query': [
			() => ({ sql: 'SELECT 1', from: '2026-12-01' }),
			'read_only_exec',
			{ rows: [{ visitors: 3 }] },
		],
		'analytics.listFunnels': [() => ({}), 'read_only_exec', { funnels: [] }],
		'analytics.getFunnel': [
			() => ({ id: 'f1', from: '2026-12-01' }),
			'read_only_exec',
			{ id: 'f1', steps: [] },
		],
		'analytics.getAbTest': [
			() => ({ id: 'f1' }),
			'read_only_exec',
			{ id: 'f1', variants: [] },
		],
		'programs.read': [
			() => ({ program: 'return 1' }),
			'read_only_exec',
			{ result: 1, changed: 0 },
		],
	};

	it.each(Object.entries(cases))(
		'%s',
		async (operation, [input, tool, reply]) => {
			const at = {
				home: site.page('/', ['Hello']).id,
				about: site.page('/about').id,
				snippet: String(
					(await run('customCode.create', { name: 'A', code: '<meta>' })).id,
				),
			};
			await run('code.create', { path: 'A.tsx', code: 'use' });
			await run('collections.create', {
				name: 'Posts',
				fields: [{ name: 'Title', type: 'string' }],
			});
			await run('publishing.publish', {});
			const answer = await run(operation as Operation, input(at) as never);
			expect(sent.at(-1)!.tool).toBe(tool);
			expect(answer).toMatchObject(reply);
		},
	);
});

it('reads workspaces and projects, and creates a copy', async () => {
	answers.list_workspaces = () => structured({ workspaces: [] });
	answers.list_projects = () =>
		structured({ projects: [{ id: PROJECT, title: 'A', url: 'u' }] });
	answers.create_project = () => structured({ projectId: 'new', url: 'u' });
	expect((await run('workspaces.list', {})).workspaces).toEqual([]);
	expect((await run('projects.list', { query: 'a' })).projects).toHaveLength(1);
	const workspaceId = '3f0c2b9e-6d1a-4c57-9b8e-2a7d5e4f1c60';
	await run('projects.create', { workspaceId, copyOf: PROJECT } as never);
	expect(sent.at(-1)).toEqual({
		tool: 'create_project',
		args: { workspaceId, projectId: PROJECT },
	});
	expect(
		framerEndpointSchemas['projects.create'].input.safeParse({ workspaceId })
			.success,
	).toBe(false);
});
