// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { podbean, podbeanEndpointSchemas } from './index';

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
const cases = require('./wire.json') as Record<string, Example>;
const options = { key: 'sample', clientId: 'example' };
const plugin = podbean(options);
beforeAll(async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ access_token: 'example', expires_in: 600 }),
		);
	await plugin.keyBuilder!(
		{ tenantId: 'default', hasExplicitAccount: false } as never,
		'endpoint',
	);
	spy.mockRestore();
});
const api = createCorsair({ plugins: [plugin] }).podbean.api;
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
		Object.keys(podbeanEndpointSchemas).sort(),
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
	if (name === 'files.upload')
		spy
			.mockResolvedValueOnce(Response.json(c.reply))
			.mockResolvedValueOnce(new Response(null));
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	if (name === 'files.upload') {
		expect(spy).toHaveBeenCalledTimes(2);
		const [target, put] = spy.mock.calls[1]!;
		expect(String(target)).toBe(
			'https://s3.amazonaws.com/bucket.podbean.com/tmp2/49755/abc.mp3',
		);
		expect(put?.method).toBe('PUT');
		expect(Object.fromEntries(new Headers(put?.headers))).toEqual({
			'content-type': 'audio/mpeg',
		});
		expect(await (put?.body as Blob).text()).toBe('Hi');
	} else expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe('https://api.podbean.com/v1' + c.path);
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
		plugin.endpointMeta?.[name as keyof typeof podbeanEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'podcast.get';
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

it('keeps customer episode content through a form update', async () => {
	const content =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const episode = {
		id: 'A',
		status: 'draft',
		title: 'Test',
		content,
		properties: { secret: 1, token: 2, authorization: 3, webhook_url: 4 },
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ episode }));
	const read = await api.episodes.get({ episodeId: 'A' });
	expect(read.episode).toEqual(episode);
	await api.episodes.update({
		episodeId: 'A',
		title: 'Test',
		content: read.episode.content!,
		status: 'draft',
	});
	expect(
		new URLSearchParams(String(spy.mock.calls[1]?.[1]?.body)).get('content'),
	).toBe(content);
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

it('distinguishes new publication from releasing a draft and warns about timestamp defaults', () => {
	expect(plugin.endpointMeta?.['episodes.publish']?.description).toMatch(
		/new episode.*episodes.update/,
	);
	expect(plugin.endpointMeta?.['episodes.update']?.description).toMatch(
		/publish_timestamp.*now.*publish_time/,
	);
	const s = podbeanEndpointSchemas;
	expect(
		s['stats.countries'].input.safeParse({
			start: '2024-01-01',
			end: '2024-01-03',
			period: 'w',
		}).success,
	).toBe(false);
	expect(s['stats.retention'].input.safeParse({ period: 'd' }).success).toBe(
		false,
	);
	expect(
		s['stats.engagement'].input.safeParse({
			episode_id: 1,
			period: 'yesterday',
		}).success,
	).toBe(false);
	expect(
		s['stats.podcastListeners'].input.safeParse({ month: '2024-12' }).success,
	).toBe(false);
});

it('rejects malformed publication times', () => {
	expect(
		podbeanEndpointSchemas['episodes.get'].output.safeParse({
			episode: { id: 1, publish_time: {} },
		}).success,
	).toBe(false);
});
