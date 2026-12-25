// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { pcloud, pcloudEndpointSchemas } from './index';

type Example = {
	method: string;
	path: string;
	args: object;
	risk: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	// Captured bodies can be JSON, multipart entries, raw bytes or an empty request.
	body: unknown;
	raw: boolean;
	binary?: boolean;
	// The mock also serves file bytes and responses with no body.
	reply: unknown;
	code: number;
	// Each operation validates its own result before comparison with this fixture.
	expected?: unknown;
};
const cases = require('./wire.json') as Record<string, Example>;
const options = { key: 'example', hostname: 'api.pcloud.com' };
const plugin = pcloud(options);
const api = createCorsair({ plugins: [plugin] }).pcloud.api;
const invoke = (name: string, args: object) => {
	const [g, m] = name.split('.');
	// Fixture names are resolved at runtime. The endpoint's schema checks the arguments.
	const group = Reflect.get(api, g!);
	const action = Reflect.get(group, m!);
	if (typeof action !== 'function')
		throw new Error('Missing fixture operation');
	// The operation is chosen from the fixture, so its result type varies by row.
	return action(args) as Promise<unknown>;
};
afterEach(() => jest.restoreAllMocks());
it('covers every registered operation', () =>
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(pcloudEndpointSchemas).sort(),
	));
it.each(Object.entries(cases))('%s', async (name, c) => {
	const spy = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(
				c.reply === null
					? null
					: c.binary
						? Buffer.from(String(c.reply), 'base64')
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
	if (name === 'files.download' || name === 'publicLinks.download')
		spy.mockResolvedValueOnce(Response.json(c.reply)).mockResolvedValueOnce(
			new Response('Hi', {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		);
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	if (name === 'files.download' || name === 'publicLinks.download') {
		expect(spy).toHaveBeenCalledTimes(2);
		const [target, init] = spy.mock.calls[1]!;
		expect(String(target)).toBe('https://c63.pcloud.com/hash/Guide.pdf');
		expect(init?.method).toBe('GET');
		expect(Object.fromEntries(new Headers(init?.headers))).toEqual({
			accept: '*/*',
		});
	} else expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe('https://api.pcloud.com' + c.path);
	expect([...url.searchParams.entries()].sort()).toEqual(
		Object.entries(c.query).sort(),
	);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(Object.fromEntries(headers)).toEqual(c.headers);
	// Normalization below replaces the fetch body with its decoded representation.
	let body: unknown = init?.body ?? null;
	if (body instanceof FormData) {
		const parts: Record<
			string,
			string | { filename: string; content: string }
		> = {};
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
		plugin.endpointMeta?.[name as keyof typeof pcloudEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'account.get';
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

it('shares just the named selection and never infers a parent folder', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ result: 0, linkid: 42 }));
	await invoke('publicLinks.createTree', { name: 'Selected', fileids: [7, 9] });
	expect(
		Object.fromEntries(
			new URLSearchParams(String(spy.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({ name: 'Selected', fileids: '7,9' });
	for (const args of [
		{ name: 'Empty' },
		{ folderid: 1 },
		{ name: 'Empty', fileids: [] },
	])
		await expect(invoke('publicLinks.createTree', args)).rejects.toThrow();
	for (const key of [
		'archives.download',
		'archives.getLink',
		'archives.save',
	] as const) {
		const input = pcloudEndpointSchemas[key].input;
		const extra =
			key === 'archives.save' ? { tofolderid: 2, toname: 'test.zip' } : {};
		expect(input.safeParse({ ...extra, fileids: [1, 2] }).success).toBe(true);
		expect(input.safeParse(extra).success).toBe(false);
	}
	expect(plugin.oauthConfig?.authParams).toEqual({
		permissions: 'manageshares',
	});
});
it('routes archive and upload progress only to the issuing API server', async () => {
	const reply = {
		result: 0,
		finished: false,
		hostname: 'api5.pcloud.com',
		lines: 10,
		progresshash: 'KooPMKmcEBp',
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(reply));
	const job = await api.archives.extract({ fileid: 1, tofolderid: 2 });
	for (const action of ['archives.extractionProgress', 'files.progress']) {
		await invoke(action, {
			hostname: job.hostname,
			progresshash: job.progresshash,
		});
		const url = new URL(String(spy.mock.calls.at(-1)?.[0]));
		expect(url.hostname).toBe('api5.pcloud.com');
		expect(url.searchParams.has('hostname')).toBe(false);
		for (const hostname of [
			'foo.pcloud.com',
			'eapi.pcloud.com@evil.test',
			'api5.pcloud.com/path',
			'api5.pcloud.com.evil.test',
		])
			await expect(
				invoke(action, { hostname, progresshash: 'test' }),
			).rejects.toThrow();
	}
	expect(spy).toHaveBeenCalledTimes(3);
});
it('encodes import names before form encoding and keeps existing links without passwords', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ result: 0 }))
		.mockResolvedValueOnce(
			Response.json({
				result: 0,
				publinks: [
					{
						linkid: 1,
						link: 'https://pc.cd/abc',
						code: 'abc',
						linkpassword: 'hidden',
					},
				],
			}),
		);
	await api.files.importUrl({
		folderid: 1,
		url: 'https://example.org/a',
		target: 'a,b%.txt',
	});
	expect(
		new URLSearchParams(String(spy.mock.calls[0]?.[1]?.body)).get('target'),
	).toBe('a%2Cb%25.txt');
	expect(await api.publicLinks.list({})).toMatchObject({
		publinks: [{ linkid: 1, link: 'https://pc.cd/abc', code: 'abc' }],
	});
});
it('uses non-root folders in destructive and rename examples', () => {
	const docs = require('./plugin-docs.yaml');
	for (const key of ['folders.delete', 'folders.rename', 'shares.invite'])
		expect(docs.apiExamples[key].args.folderid).not.toBe(0);
});

it.each([
	'archives.download',
	'publicLinks.downloadZip',
	'thumbnails.download',
	'publicLinks.downloadThumbnail',
])('rejects HTML masquerading as %s', async (name) => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const type of ['text/html; charset=utf-8', 'application/octet-stream']) {
		spy.mockResolvedValueOnce(
			new Response(
				'<!DOCTYPE html><html><title>Storage unavailable</title></html>',
				{ headers: { 'Content-Type': type } },
			),
		);
		await expect(invoke(name, cases[name]!.args)).rejects.toThrow(
			/invalid pcloud/i,
		);
	}
});
it('keeps ordinary HTML files intact when a real filename happens to be archive.zip', async () => {
	const html = '<html><body>My page</body></html>';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				result: 0,
				hosts: ['c63.pcloud.com'],
				path: '/hash/archive.zip',
			}),
		)
		.mockResolvedValueOnce(
			new Response(html, { headers: { 'Content-Type': 'text/html' } }),
		);
	await expect(api.files.download({ fileid: 1 })).resolves.toMatchObject({
		text: html,
		contentType: 'text/html',
	});
});
