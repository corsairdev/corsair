// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { spreaker, spreakerEndpointSchemas } from './index';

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
	responseHeaders?: Record<string, string>;
	// Each operation validates its own result before comparison with this fixture.
	expected?: unknown;
};
// The table combines responses from every resource. Their schemas are checked below.
const cases = require('./wire.json') as Record<string, Example>;
const plugin = spreaker();
const { db, cleanup } = createTestDatabase();
const sdk = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 4).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'spreaker', 'default');
	await sdk.keys.spreaker.issue_new_dek();
	await sdk.keys.spreaker.set_client_id('example');
	await sdk.keys.spreaker.set_client_secret('sample');
	await sdk.spreaker.keys.issue_new_dek();
	await sdk.spreaker.keys.set_access_token('example');
});
afterAll(cleanup);
const api = sdk.spreaker.api;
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
		Object.keys(spreakerEndpointSchemas).sort(),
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
					headers: c.responseHeaders ?? {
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
	expect(url.origin + url.pathname).toBe('https://api.spreaker.com' + c.path);
	expect([...url.searchParams.entries()].sort()).toEqual(
		Object.entries(c.query)
			.flatMap(([k, v]) => (Array.isArray(v) ? v.map((x) => [k, x]) : [[k, v]]))
			.sort(),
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
		// The set equality test ensures this fixture name exists on the plugin.
		plugin.endpointMeta?.[name as keyof typeof spreakerEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'users.me';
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

it('round-trips paging links and refuses other origins and routes', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['episodes.byShow']!.reply))
		.mockResolvedValueOnce(
			Response.json({ response: { items: [], next_url: null } }),
		);
	const page = await api.episodes.byShow({ show_id: 1433865 });
	expect(page.next_url).toBeTruthy();
	const more = await api.episodes.byShow({
		show_id: 1433865,
		next_url: page.next_url!,
	});
	expect(more.items).toEqual([]);
	expect(String(spy.mock.calls[1]![0])).toBe(page.next_url);
	for (const next_url of [
		'https://attacker.invalid/v2/shows/1433865/episodes',
		'https://api.spreaker.com/v2/me',
	])
		await expect(
			api.episodes.byShow({ show_id: 1433865, next_url }),
		).rejects.toThrow(/next_url/);
	expect(spy).toHaveBeenCalledTimes(2);
});
const paged = Object.entries(cases).filter(
	([name]) =>
		'next_url' in
		spreakerEndpointSchemas[name as keyof typeof spreakerEndpointSchemas].input
			.shape,
);
it('has paged operations to follow', () =>
	expect(paged.length).toBeGreaterThan(20));
it.each(paged)('follows its own page link on %s', async (name, c) => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(c.reply));
	// Each paged reply has next_url beside its items, or null on the last page.
	const first = (await invoke(name, c.args)) as { next_url?: string | null };
	const next_url = first.next_url ?? 'https://api.spreaker.com' + c.path;
	await invoke(name, { ...c.args, next_url });
	const sent = new URL(String(spy.mock.calls[1]![0]));
	expect(sent.pathname).toBe(c.path);
	for (const [key, value] of new URL(next_url).searchParams)
		expect(sent.searchParams.get(key)).toBe(value);
});
it('follows the numeric page link Spreaker returns for a username', async () => {
	// Taken from GET /v2/users/spreakerliveevents/shows?limit=1.
	const next_url =
		'https://api.spreaker.com/v2/users/8114541/shows?filter=listenable&offset=1&limit=1';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ response: { items: [], next_url: null } }),
		);
	await api.shows.byUser({ user_id: 'spreakerliveevents', next_url });
	expect(String(spy.mock.calls[0]![0])).toBe(next_url);
	await api.search.userShows({
		user_id: 'spreakerliveevents',
		q: 'rock',
		next_url:
			'https://api.spreaker.com/v2/search/users/8114541?q=rock&type=shows&offset=2&limit=2',
	});
	expect(spy).toHaveBeenCalledTimes(2);
	for (const [user_id, link] of [
		[42, next_url],
		['spreakerliveevents', next_url.replace('/shows', '/episodes')],
		['spreakerliveevents', next_url.replace('8114541', 'someone')],
		['spreakerliveevents', next_url.replace('/users/', '/shows/')],
		[
			'spreakerliveevents',
			next_url.replace('api.spreaker.com', 'attacker.invalid'),
		],
	] as const)
		await expect(api.shows.byUser({ user_id, next_url: link })).rejects.toThrow(
			/next_url/,
		);
	expect(spy).toHaveBeenCalledTimes(2);
});
it('returns a private show link only from a rotation or an explicit export', async () => {
	const site_limited_url = 'https://www.spreaker.com/podcast/t--2?key=NEW';
	const show = {
		show_id: 2,
		site_limited_key: 'NEW',
		site_limited_url,
		previous_site_limited_key: 'OLD',
		previous_site_limited_key_expires_at: '2026-11-30 10:15:00',
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ response: { show } }));
	const access = {
		show_id: 2,
		site_limited_key: 'NEW',
		site_limited_url,
		previous_site_limited_key_expires_at: '2026-11-30 10:15:00',
	};
	expect(await api.shows.rotatePrivateKey({ show_id: 2 })).toEqual({
		show: access,
	});
	expect(
		await api.shows.get({ show_id: 2, export: 'show_visibility' }),
	).toEqual({ show: access });
	expect(String(spy.mock.calls[1]![0])).toBe(
		'https://api.spreaker.com/v2/shows/2?export=show_visibility',
	);
	expect(JSON.stringify(await api.shows.get({ show_id: 2 }))).not.toContain(
		'NEW',
	);
});
it('states what each deletion and default list leaves out', () => {
	const text = (name: keyof typeof spreakerEndpointSchemas) =>
		plugin.endpointMeta?.[name]?.description ?? '';
	expect(text('campaigns.delete')).toMatch(/all of its line items/);
	expect(text('shows.delete')).toMatch(/no episodes/);
	for (const name of [
		'shows.byUser',
		'episodes.byUser',
		'episodes.byShow',
	] as const)
		expect(text(name)).toMatch(/filter editable/);
	// GET /v2/googleplay-categories answers 404 on the live API.
	expect(Object.keys(spreakerEndpointSchemas)).not.toContain(
		'categories.googlePlay',
	);
});
it('preserves text and customer fields and removes limited-access credentials on nested resources', async () => {
	const description =
		'https://example.org/?token=abc your verification code is 123456';
	const props = { secret: 'x', token: 1, authorization: 'y', webhook_url: 'z' };
	const episode = {
		episode_id: 1,
		description,
		props,
		site_limited_key: 'hidden',
		site_limited_url: 'https://www.spreaker.com/episode/1?key=own',
		show: {
			show_id: 2,
			previous_site_limited_key: 'hidden',
			site_limited_url: 'hidden',
		},
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ response: { episode } }));
	const { episode: read } = await api.episodes.get({ episode_id: 1 });
	expect(read).toEqual({
		episode_id: 1,
		description,
		props,
		site_limited_url: 'https://www.spreaker.com/episode/1?key=own',
		show: { show_id: 2 },
	});
	await api.episodes.editDetails({
		episode_id: 1,
		description: read.description!,
	});
	const form = spy.mock.calls[1]![1]!.body;
	expect(form instanceof FormData && form.get('description')).toBe(description);
});
it('rejects publication in a draft and accepts an empty cuepoint replacement', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		invoke('episodes.createDraft', {
			title: 'News',
			show_id: 64,
			published_at: 'now',
		}),
	).rejects.toThrow(/published_at/);
	await api.cuepoints.replace({ episode_id: 77, cuepoints: [] });
	const form = spy.mock.calls[0]![1]!.body;
	expect(form instanceof FormData && form.get('cuepoints')).toBe('[]');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('retries rate limits on reads only and handles error envelopes without messages', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '1' } }),
		)
		.mockResolvedValueOnce(Response.json(cases[check]!.reply))
		.mockResolvedValueOnce(
			Response.json({
				response: { error: { code: 503, messages: ['private'] } },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 429 }));
	await invoke(check, {});
	await expect(
		api.messages.send({ episode_id: 1, text: 'Hello' }),
	).rejects.toThrow(/503.*Check the outcome/);
	await expect(
		api.messages.send({ episode_id: 1, text: 'Hello' }),
	).rejects.toMatchObject({ status: 429 });
	expect(spy).toHaveBeenCalledTimes(4);
});
it('rejects malformed tokens before constructing headers', async () => {
	const { request } = await import('./client');
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		request('bad\ntoken', {
			id: 'users.me',
			method: 'GET',
			path: '/v2/me',
			args: {},
			mode: '',
			write: false,
		}),
	).rejects.toThrow(/access token/);
	expect(spy).not.toHaveBeenCalled();
});
it('returns a safe failure for a non-HTTPS audio redirect', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(null, {
			status: 302,
			headers: { location: 'http://localhost/private' },
		}),
	);
	await expect(api.episodes.download({ episode_id: 1 })).rejects.toThrow(
		/download failed/,
	);
	expect(spy).toHaveBeenCalledTimes(1);
});

it('requires episode identities on episode totals and follows the show-specific page', async () => {
	const args = { show_id: 1433865, from: '2026-06-01', to: '2026-06-07' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['statistics.userTotals']!.reply))
		.mockResolvedValueOnce(
			Response.json(cases['statistics.episodeTotals']!.reply),
		)
		.mockResolvedValueOnce(Response.json({ response: { items: [] } }));
	await expect(api.statistics.episodeTotals(args)).rejects.toThrow(
		/Invalid Spreaker response/,
	);
	const page = await api.statistics.episodeTotals(args);
	expect(page.items.map((row) => row.episode_id)).toEqual([
		7869337, 7869150, 7811083,
	]);
	expect(page.next_url).toBeTruthy();
	await api.statistics.episodeTotals({ ...args, next_url: page.next_url! });
	expect(String(spy.mock.calls[2]![0])).toBe(page.next_url);
});
