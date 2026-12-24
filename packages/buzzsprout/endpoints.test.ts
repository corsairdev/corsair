// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { buzzsprout, buzzsproutEndpointSchemas } from './index';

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
const plugin = buzzsprout(options);
const api = createCorsair({ plugins: [plugin] }).buzzsprout.api;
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
		Object.keys(buzzsproutEndpointSchemas).sort(),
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
	if (name === 'uploads.attach')
		spy
			.mockResolvedValueOnce(
				Response.json({
					upload: {
						id: 'upload-id',
						multipart: false,
						upload_url: 'https://uploads.example.com/...',
					},
				}),
			)
			.mockResolvedValueOnce(new Response(null));
	const value = await invoke(name, c.args);
	expect(value).toEqual('expected' in c ? c.expected : c.reply);
	if (name === 'uploads.attach') {
		expect(spy).toHaveBeenCalledTimes(3);
		const [, transfer, finish] = spy.mock.calls;
		expect(String(transfer?.[0])).toBe('https://uploads.example.com/...');
		expect(transfer?.[1]?.method).toBe('PUT');
		expect(Object.fromEntries(new Headers(transfer?.[1]?.headers))).toEqual({
			'content-type': 'audio/mpeg',
		});
		expect(await (transfer?.[1]?.body as Blob).text()).toBe('Hi');
		expect(String(finish?.[0])).toBe(
			'https://www.buzzsprout.com/api' + c.path + '/upload-id/complete',
		);
		expect(finish?.[1]?.method).toBe('POST');
		expect(new Headers(finish?.[1]?.headers).get('authorization')).toBe(
			'Token token=example',
		);
	} else expect(spy).toHaveBeenCalledTimes(1);
	const [input, init] = spy.mock.calls[0]!;
	const url = new URL(String(input));
	expect(url.origin + url.pathname).toBe(
		'https://www.buzzsprout.com/api' + c.path,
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
	expect(
		plugin.endpointMeta?.[name as keyof typeof buzzsproutEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'podcasts.list';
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

it('keeps text unchanged and refuses draft publication fields', async () => {
	const description =
		'https://example.org/reset?token=abc your verification code is 123456';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ id: 1, description }));
	await expect(
		invoke('episodes.createDraft', {
			podcast_id: 1,
			title: 'Draft',
			private: false,
		}),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
	const item = await api.episodes.get({ id: 1, podcast_id: 1 });
	await api.episodes.update({
		id: 1,
		podcast_id: 1,
		description: item.description,
	});
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({
		description,
	});
});
it('retains a failed upload ID and HTTP status without exposing the transfer URL', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				upload: {
					id: 'session-1',
					upload_url: 'https://uploads.example.org/private',
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		invoke('uploads.attach', cases['uploads.attach']!.args),
	).rejects.toMatchObject({ status: 503, uploadId: 'session-1' });
});
it('retries a short rate limit on a read', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'retry-after': '0' } }),
		)
		.mockResolvedValueOnce(Response.json([]));
	await expect(api.podcasts.list({})).resolves.toEqual([]);
	expect(spy).toHaveBeenCalledTimes(2);
});
it('resolves URL strings as file inputs before talking to Buzzsprout', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.transcripts.upload({
			podcast_id: 1,
			episode_id: 2,
			transcript_file: 'file:///invalid',
			transcript_format: 'srt',
		}),
	).rejects.toThrow();
	expect(spy).not.toHaveBeenCalled();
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

it('retries a controller throttle even without Retry-After', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Rate limit exceeded. Try again later.' },
				{ status: 429 },
			),
		)
		.mockResolvedValueOnce(Response.json([]));
	await expect(api.podcasts.list({})).resolves.toEqual([]);
	expect(spy).toHaveBeenCalledTimes(2);
});
it('exposes the recovery ID on a refused completion without the signed URL', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				upload: {
					id: 'upload-42',
					upload_url: 'https://uploads.example.org/private',
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null))
		.mockResolvedValueOnce(
			Response.json(
				{ error: { code: 'suspended', message: 'private' } },
				{ status: 403 },
			),
		);
	const err = await invoke(
		'uploads.attach',
		cases['uploads.attach']!.args,
	).catch((e: Error) => e);
	expect(err).toMatchObject({
		status: 403,
		uploadId: 'upload-42',
		message: expect.stringMatching(/suspended.*upload-42/),
	});
	expect(String(err)).not.toContain('private');
	expect(spy).toHaveBeenCalledTimes(3);
});
it('removes read-only chapter IDs on replacement', async () => {
	const chapters = [
		{ id: 1, title: 'Intro', start_time: '00:00:00', url: null },
	];
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(chapters));
	const args = { podcast_id: 1, episode_id: 2 };
	await invoke('chapters.replace', {
		...args,
		chapters: await api.chapters.list(args),
	});
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({
		chapters: [{ title: 'Intro', start_time: '00:00:00', url: null }],
	});
});
it('discloses publishing, terms and removal side effects', () => {
	expect(plugin.endpointMeta?.['listings.submitAll']?.description).toMatch(
		/Amazon Music.*iHeartRadio/,
	);
	expect(
		plugin.endpointMeta?.['insertionPoints.update']?.description,
	).toContain('true');
	for (const op of ['contributors.delete', 'affiliations.delete'] as const)
		expect(plugin.endpointMeta?.[op]?.description).toMatch(/every episode/);
});

it('validates each transcript and download field while retaining provider additions', async () => {
	const transcript = {
		id: 99,
		status: 'transcribed',
		published: true,
		download_url: 'https://www.buzzsprout.com/transcripts/demo',
		extra: 'preserved',
	};
	const stats = {
		episodes: [
			{
				id: 788881,
				downloads: [
					{
						app: 'Spotify',
						device: 'Unknown Device',
						country_code: null,
						media_type: 'video',
						future: 1,
					},
				],
			},
		],
		pagination: { page: 1, per_page: 100, next_page: null, has_more: false },
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(transcript))
		.mockResolvedValueOnce(Response.json(stats));
	const args = { podcast_id: 10, episode_id: 788881 };
	const read = await api.transcripts.get(args);
	const url: string | null | undefined = read.download_url;
	expect(url).toBe(transcript.download_url);
	expect(read).toEqual(transcript);
	const result = await api.stats.episode({ ...args, date: '2026-09-01' });
	const country: string | null | undefined =
		result.episodes[0]?.downloads?.[0]?.country_code;
	expect(country).toBeNull();
	expect(result).toEqual(stats);
	expect(
		buzzsproutEndpointSchemas['transcripts.get'].output.safeParse({
			...transcript,
			download_url: 1,
		}).success,
	).toBe(false);
	expect(
		buzzsproutEndpointSchemas['stats.episode'].output.safeParse({
			...stats,
			episodes: [{ id: 1, downloads: {} }],
		}).success,
	).toBe(false);
	expect(
		buzzsproutEndpointSchemas['stats.episode'].output.safeParse({
			...stats,
			episodes: [{ id: 1, downloads: [] }],
		}).success,
	).toBe(true);
});
