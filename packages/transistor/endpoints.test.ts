// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { transistor, transistorEndpointSchemas } from './index';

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
const options = { key: 'example' };
const plugin = transistor(options);
const api = createCorsair({ plugins: [plugin] }).transistor.api;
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
		Object.keys(transistorEndpointSchemas).sort(),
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
	if (name === 'media.upload') {
		expect(spy).toHaveBeenCalledTimes(2);
		const [target, put] = spy.mock.calls[1]!;
		expect(new URL(String(target)).hostname).toMatch(/cloudflarestorage.com$/);
		expect(put?.method).toBe('PUT');
		expect(Object.fromEntries(new Headers(put?.headers))).toEqual({
			'content-type': 'audio/mpeg',
		});
		expect(await (put?.body as Blob).text()).toBe('Hi');
	} else expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe(
		'https://api.transistor.fm/v1' + c.path,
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
	} else if (body instanceof URLSearchParams)
		body =
			name === 'subscribers.createBatch'
				? { show_id: body.get('show_id'), 'emails[]': body.getAll('emails[]') }
				: Object.fromEntries(body);
	else if (body instanceof Blob) body = await body.text();
	else if (body instanceof Uint8Array) body = Buffer.from(body).toString();
	else if (
		typeof body === 'string' &&
		headers.get('content-type')?.includes('json')
	)
		body = JSON.parse(body);
	expect(body).toEqual(c.body);
	expect(
		plugin.endpointMeta?.[name as keyof typeof transistorEndpointSchemas]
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

it('accepts the documented string override after publishing and on reads', async () => {
	const data = {
		id: '1',
		type: 'episode',
		attributes: { email_notifications: 'enabled' },
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ data }));
	expect(
		await api.episodes.publish({ id: '1', status: 'published' }),
	).toMatchObject({ data });
	expect(await api.episodes.get({ id: '1' })).toMatchObject({ data });
	expect(spy).toHaveBeenCalledTimes(2);
	expect(plugin.endpointMeta?.['episodes.publish']?.description).toMatch(
		/email.*time zone/,
	);
	expect(plugin.endpointMeta?.['analytics.episode']?.description).toContain(
		'dd-mm-yyyy',
	);
	expect(plugin.endpointMeta?.['subscribers.create']?.description).toContain(
		'skip_welcome_email',
	);
});
it('honors the Transistor ten-second window without Retry-After', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 429 }))
		.mockResolvedValueOnce(Response.json(cases[check]!.reply));
	const clock = jest.useFakeTimers();
	try {
		const pending = invoke(check, {}).catch(() => null);
		await jest.advanceTimersByTimeAsync(9999);
		expect(spy).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await pending;
		expect(spy).toHaveBeenCalledTimes(2);
	} finally {
		clock.useRealTimers();
	}
});
it('passes only the fixed code from a JSON API error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ errors: [{ code: 'forbidden', detail: 'private' }] },
				{ status: 403 },
			),
		);
	await expect(api.account.get({})).rejects.toThrow(/403 forbidden/);
});

it('types daily downloads and episodes while retaining extra analytics fields', async () => {
	const downloads = [{ date: '10-12-2026', downloads: 0, additional: true }];
	const replies = ['show', 'episode', 'episodes'].map((type) => ({
		data: {
			type: type + '_analytics',
			id: '1',
			attributes:
				type === 'episodes'
					? {
							episodes: [
								{ id: 2, published_at: null, title: 'Episode Two', downloads },
							],
						}
					: { downloads },
		},
	}));
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const reply of replies) spy.mockResolvedValueOnce(Response.json(reply));
	const show = await api.analytics.show({ id: 'show' });
	const episode = await api.analytics.episode({ id: 1 });
	const series = await api.analytics.episodes({ id: 'show' });
	const first: number | string | undefined | null =
		show.data.attributes?.downloads?.[0]?.downloads;
	expect(first).toBe(0);
	expect(episode).toEqual(replies[1]);
	const title: string | undefined | null =
		series.data.attributes?.episodes?.[0]?.title;
	expect(title).toBe('Episode Two');
	expect(series).toEqual(replies[2]);
	for (const [name, invalid] of [
		['analytics.show', { downloads: [{ date: 'today', downloads: false }] }],
		['analytics.episode', { downloads: {} }],
		['analytics.episodes', { episodes: [{ id: 1, downloads: 1 }] }],
	] as const) {
		expect(
			transistorEndpointSchemas[name].output.safeParse({
				data: { id: '1', type: 'analytics', attributes: invalid },
			}).success,
		).toBe(false);
	}
});
