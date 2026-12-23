// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { nextcloud, nextcloudEndpointSchemas } from './index';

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
	// The mock also serves file bytes and responses with no body.
	reply: unknown;
	code: number;
	// Each operation validates its own result before comparison with this fixture.
	expected?: unknown;
};
// The JSON table uses a different request and result pair for every operation.
const cases = require('./wire.json') as Record<string, Example>;
const options = {
	server:
		'https://cloud.example.org/team/index.php/apps/files/files?dir=/Docs#recent',
	username: 'alice',
	key: 'example',
};
const plugin = nextcloud(options);
const api = createCorsair({ plugins: [plugin] }).nextcloud.api;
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
		Object.keys(nextcloudEndpointSchemas).sort(),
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
	const dav = c.path.startsWith('/remote.php/dav/');
	if (dav)
		spy.mockResolvedValueOnce(Response.json(cases['account.get']!.reply));
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	expect(spy).toHaveBeenCalledTimes(dav ? 2 : 1);
	const [input, init] = spy.mock.calls.at(-1)!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.example.org/team' + c.path,
	);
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
	// The registration test checks every fixture name before this dynamic lookup.
	expect(
		plugin.endpointMeta?.[name as keyof typeof nextcloudEndpointSchemas]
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
		([, item]) => item.risk === 'destructive' && item.path.startsWith('/ocs'),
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
		([, v]) => v.risk === 'destructive' && v.path.startsWith('/ocs'),
	)!;
	spy.mockResolvedValueOnce(new Response(null, { status: 429 }));
	await expect(invoke(name, item.args)).rejects.toMatchObject({ status: 429 });
	expect(spy).toHaveBeenCalledTimes(3);
});

it('only advertises sign-in methods available on a customer server', () => {
	expect(Object.keys(plugin.authConfig!)).toEqual(['api_key', 'oauth_2']);
});

it('round-trips DAV entities, decoded names and quoted validators for an email login', async () => {
	const cloud = createCorsair({
		plugins: [
			nextcloud({
				server: 'https://cloud.example.org/team/index.php/login',
				username: 'a@example.org',
				key: 'example',
			}),
		],
	}).nextcloud.api;
	const profile = () => Response.json(cases['account.get']!.reply);
	const xml =
		'<d:multistatus xmlns:d="DAV:"><d:response><d:href>/team/remote.php/dav/files/alice/My%20File.txt</d:href><d:propstat><d:prop><d:getetag>&quot;6436d084d4805&quot;</d:getetag><d:displayname>Tom &amp; Ana &#x26; Joe</d:displayname></d:prop><d:status>HTTP/1.1 200 OK</d:status></d:propstat></d:response></d:multistatus>';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) =>
			String(url).endsWith('/cloud/user')
				? profile()
				: init?.method === 'PUT'
					? new Response(null, { status: 204 })
					: new Response(xml, { status: 207 }),
		);
	const got = await cloud.files.stat({ path: '/My File.txt/' });
	const row = got.entries[0]!;
	expect(row).toMatchObject({
		name: 'My File.txt',
		properties: [
			{ prop: { getetag: '"6436d084d4805"', displayname: 'Tom & Ana & Joe' } },
		],
	});
	const prop = row.properties[0]!.prop;
	if (!prop || !prop.getetag) throw new Error('Expected DAV ETag');
	await cloud.files.replace({
		path: row.name!,
		etag: prop.getetag,
		file: { base64: 'SGk=' },
	});
	const [url, init] = spy.mock.calls.at(-1)!;
	expect(String(url)).toBe(
		'https://cloud.example.org/team/remote.php/dav/files/alice/My%20File.txt',
	);
	expect(new Headers(init?.headers).get('if-match')).toBe(prop.getetag);
	expect(new Headers(init?.headers).get('authorization')).toBe(
		'Basic ' + Buffer.from('a@example.org:example').toString('base64'),
	);
});
it('quotes the ETag returned by Notes exactly once', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(cases['notes.get']!.reply));
	const note = await api.notes.get({ id: 76 });
	for (const etag of [note.etag!, '"' + note.etag + '"']) {
		await api.notes.update({ id: note.id, etag, content: 'New text' });
		expect(
			new Headers(spy.mock.calls.at(-1)?.[1]?.headers).get('if-match'),
		).toBe('"' + note.etag + '"');
	}
});
it('sends share flags as literal strings on create and update', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(cases['shares.create']!.reply),
		);
	await api.shares.create({
		path: '/docs',
		shareType: 3,
		publicUpload: true,
		sendMail: false,
	});
	await api.shares.update({ id: 4, publicUpload: false });
	expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body))).toMatchObject({
		publicUpload: 'true',
		sendMail: 'false',
	});
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toMatchObject({
		publicUpload: 'false',
	});
});
it('keeps the public URL and omits the password and token fields', async () => {
	const record = {
		id: 4,
		share_type: 3,
		url: 'https://site/s/abc',
		password: 'private',
		token: 'hidden',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			ocs: { data: [record], meta: { status: 'ok', statuscode: 200 } },
		}),
	);
	expect(await api.shares.list({})).toEqual([
		{ id: 4, share_type: 3, url: record.url },
	]);
});
it('queries calendar and address book resources and accepts no matches', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url) =>
			String(url).endsWith('/cloud/user')
				? Response.json(cases['account.get']!.reply)
				: new Response('<d:multistatus xmlns:d="DAV:"/>', { status: 207 }),
		);
	for (const [name, args] of [
		[
			'calendar.query',
			{
				collection: 'personal',
				start: '20260101T000000Z',
				end: '20260108T000000Z',
			},
		],
		['contacts.query', { collection: 'contacts', query: 'Tom & Ana' }],
	] as const) {
		expect(await invoke(name, args)).toMatchObject({ entries: [] });
		expect(spy.mock.calls.at(-1)?.[1]?.method).toBe('REPORT');
	}
	expect(String(spy.mock.calls.at(-1)?.[1]?.body)).toContain('Tom &amp; Ana');
});

it('returns event and vCard data on their own DAV resource paths', async () => {
	for (const [name, field, content, filename] of [
		[
			'calendar.query',
			'calendar-data',
			'SUMMARY:Planning & review',
			'planning.ics',
		],
		['contacts.query', 'address-data', 'FN:Ana Lee', 'ana.vcf'],
	] as const) {
		const fixture = cases[name]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(cases['account.get']!.reply))
			.mockResolvedValueOnce(
				new Response(String(fixture.reply), {
					status: 207,
					headers: { 'content-type': 'application/xml' },
				}),
			);
		const result = await invoke(name, fixture.args);
		expect(result).toMatchObject({
			entries: [
				{
					name: filename,
					href: '/team' + fixture.path + filename,
					properties: [{ prop: { [field]: expect.stringContaining(content) } }],
				},
			],
		});
		expect(String(spy.mock.calls.at(-1)?.[1]?.body)).toContain(
			'<c:' + field + '/>',
		);
		spy.mockRestore();
	}
});
