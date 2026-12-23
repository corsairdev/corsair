// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { bookstack, bookstackEndpointSchemas } from './index';

type Example = {
	method: string;
	path: string;
	args: object;
	risk: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	body: unknown;
	raw: boolean;
	reply: unknown;
	code: number;
	expected?: unknown;
};
const cases = require('./wire.json') as Record<string, Example>;
const options = {
	key: 'example',
	server: 'https://docs.example.org/wiki/api/docs?test#token',
	tokenId: 'client',
};
const plugin = bookstack(options);
const api = createCorsair({ plugins: [plugin] }).bookstack.api;
const invoke = (name: string, args: object) => {
	const [g, m] = name.split('.');
	return (
		api as unknown as Record<
			string,
			Record<string, (x: object) => Promise<unknown>>
		>
	)[g!]![m!]!(args);
};
afterEach(() => jest.restoreAllMocks());
it('covers every registered operation', () =>
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(bookstackEndpointSchemas).sort(),
	));
it.each(Object.entries(cases))('%s', async (name, c) => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(
				c.reply === null
					? null
					: c.raw
						? String(c.reply)
						: JSON.stringify(c.reply),
				{
					status: c.code,
					headers: {
						'content-type': c.raw
							? 'application/octet-stream'
							: 'application/json',
					},
				},
			),
	);
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe(
		'https://docs.example.org/wiki/api' + c.path,
	);
	expect([...url.searchParams.entries()].sort()).toEqual(
		Object.entries(c.query).sort(),
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(Object.fromEntries(headers)).toEqual(c.headers);
	let body: unknown = init?.body ?? null;
	if (body instanceof FormData) {
		const parts: Record<string, unknown> = {};
		for (const [k, v] of body)
			parts[k] =
				typeof v === 'string'
					? v
					: { filename: v.name, content: await v.text() };
		body = parts;
	} else if (body instanceof URLSearchParams) body = Object.fromEntries(body);
	else if (body instanceof Blob) body = await body.text();
	else if (body instanceof Uint8Array) body = Buffer.from(body).toString();
	else if (
		typeof body === 'string' &&
		headers.get('content-type')?.includes('json')
	)
		body = JSON.parse(body);
	expect(body).toEqual(c.body);
	expect(
		plugin.endpointMeta?.[name as keyof typeof bookstackEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'books.list';
it('preserves rate limits without exposing the response', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('private content', {
				status: 429,
				headers: { 'retry-after': '61' },
			}),
	);
	const err = await invoke(check, cases[check]!.args).catch((e: Error) => e);
	expect(err).toBeInstanceOf(ApiError);
	expect(err).toMatchObject({ status: 429, retryAfter: 61000 });
	expect(JSON.stringify(err)).not.toContain('private content');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('warns about an uncertain change without repeating it', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('private content'));
	const [name, c] = Object.entries(cases).find(
		([, item]) => item.risk === 'destructive',
	)!;
	await expect(invoke(name, c.args)).rejects.toThrow(/check the outcome/i);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('rejects malformed replies', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	await expect(invoke(check, cases[check]!.args)).rejects.toThrow();
});

it('retries a short throttle on a read and never on a change', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(cases[check]!.reply));
	await invoke(check, cases[check]!.args);
	expect(spy).toHaveBeenCalledTimes(2);
	const [name, item] = Object.entries(cases).find(
		([, v]) => v.risk === 'destructive',
	)!;
	spy.mockResolvedValueOnce(new Response(null, { status: 429 }));
	await expect(invoke(name, item.args)).rejects.toMatchObject({ status: 429 });
	expect(spy).toHaveBeenCalledTimes(3);
});

it('encodes both boolean SQL filters as integers', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ data: [], total: 0 }));
	for (const external of [true, false])
		await api.attachments.list({ filter: { external } });
	expect(
		spy.mock.calls.map(([url]) =>
			new URL(String(url)).searchParams.get('filter[external]'),
		),
	).toEqual(['1', '0']);
});
it('reads Markdown export names from Content-Disposition and attachment types from extensions', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('# Guide', {
				headers: {
					'content-type': 'application/octet-stream',
					'Content-Disposition': "attachment; filename*=UTF-8''Team%20guide.md",
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 2,
				name: 'Guide',
				extension: 'txt',
				external: false,
				content: 'SGk=',
			}),
		);
	expect(await api.pages.exportMarkdown({ id: 1 })).toMatchObject({
		filename: 'Team guide.md',
		contentType: 'text/markdown',
		text: '# Guide',
	});
	expect(await api.attachments.get({ id: 2 })).toMatchObject({
		content: { text: 'Hi', contentType: 'text/plain', filename: 'Guide.txt' },
	});
});
it('preserves raw includes when editing a page and limits search counts', async () => {
	const row = { id: 1, html: '<p>expanded</p>', raw_html: '<p>{{@2}}</p>' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(row));
	const page = await api.pages.get({ id: 1 });
	await api.pages.editText({ id: 1, html: String(page.raw_html) });
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({
		html: row.raw_html,
	});
	expect(plugin.endpointMeta?.['pages.editText']?.description).toMatch(
		/raw_html.*Markdown.*non-empty/,
	);
	expect(
		bookstackEndpointSchemas['search.all'].input.safeParse({
			query: 'test',
			count: 101,
		}).success,
	).toBe(false);
});
