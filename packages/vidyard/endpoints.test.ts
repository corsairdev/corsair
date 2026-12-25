// Fixtures contain the different documented response shapes and body encodings.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { vidyard, vidyardEndpointSchemas } from './index';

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
const plugin = vidyard(options);
const api = createCorsair({ plugins: [plugin] }).vidyard.api;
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
		Object.keys(vidyardEndpointSchemas).sort(),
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
		'https://api.vidyard.com/dashboard/v1' + c.path,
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
		plugin.endpointMeta?.[name as keyof typeof vidyardEndpointSchemas]
			?.riskLevel,
	).toBe(c.risk);
});
const check = 'roles.current';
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

it('sends a raw list of selected thumbnails and handles a ready caption without following the redirect', async () => {
	const thumbnails = [
		{ url: 'http://www.pictureplace.com/thumbnail.jpg' },
		{ uuid: 'uuid' },
	];
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: {
					location: 'https://some-url.com/api/v1/captions/12/content',
				},
			}),
		);
	await invoke('thumbnails.select', { player_uuid: 'example', thumbnails });
	expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body))).toEqual(thumbnails);
	await expect(api.captions.getContentStatus({ id: 12 })).resolves.toEqual({
		status: 'complete',
	});
	expect(spy).toHaveBeenCalledTimes(2);
	expect(spy.mock.calls[1]?.[1]?.redirect).toBe('manual');
});
it('keeps the documented status redirect local', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(null, {
			status: 302,
			headers: { location: 'https://some-url.com/content' },
		}),
	);
	await expect(api.captions.getContentStatus({ id: 1 })).resolves.toEqual({
		status: 'complete',
	});
	await expect(api.videos.get({ id: 1 })).rejects.toMatchObject({
		status: 302,
	});
	expect(spy).toHaveBeenCalledTimes(2);
});
it('requires complete selectors and accepts clearable settings', () => {
	const s = vidyardEndpointSchemas;
	for (const invalid of [{}, { name: 'news' }])
		expect(s['tags.delete'].input.safeParse(invalid).success).toBe(false);
	expect(
		s['tags.delete'].input.safeParse({
			name: 'news',
			taggable_type: 'Player',
			taggable_id: 42,
		}).success,
	).toBe(true);
	expect(s['videos.facebookPush'].input.safeParse({ id: 1 }).success).toBe(
		false,
	);
	expect(
		s['players.update'].input.safeParse({
			id: 1,
			expiry_date: null,
			release_date: null,
			on_complete: null,
			organization_id: null,
		}),
	).toMatchObject({ success: true });
	expect(
		s['captions.create'].input.safeParse({ video_id: 1, creator_type: null })
			.success,
	).toBe(true);
	expect(plugin.endpointMeta?.['videos.editDetails']?.description).toContain(
		'future',
	);
	expect(plugin.endpointMeta?.['audioTracks.create']?.riskLevel).toBe('write');
	expect(
		s['attributes.updateDefault'].input.safeParse({
			attributes: [{ name: 'Color', value: 'red', is_public: true }],
		}).success,
	).toBe(false);
});
it('retains a safe error code without copying the description', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ error: '404: No caption exists with that id' },
				{ status: 404 },
			),
		);
	await expect(api.captions.getContentStatus({ id: 1 })).rejects.toThrow(
		/404 404/,
	);
});

it.each(['attributes.createDefault', 'attributes.createForPlayer'] as const)(
	'%s creates a hidden value and leaves publication to a separate operation',
	async (name) => {
		const args = cases[name]!.args;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ name: 'Demo', value: 'Blue', is_public: false }),
			);
		await invoke(name, args);
		expect(JSON.parse(String(spy.mock.calls[0]?.[1]?.body))).toMatchObject({
			is_public: false,
		});
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe('write');
		expect(
			vidyardEndpointSchemas[name].input.safeParse({ ...args, is_public: true })
				.success,
		).toBe(false);
		const publish =
			name === 'attributes.createDefault'
				? 'attributes.setVisibilityDefault'
				: 'attributes.setVisibilityForPlayer';
		expect(plugin.endpointMeta?.[publish]?.riskLevel).toBe('destructive');
		expect(plugin.endpointMeta?.[name]?.description).toContain(publish);
	},
);

it('allows text edits without enabling synchronization or emailing an approver', () => {
	const schema = vidyardEndpointSchemas['videos.editDetails'].input;
	expect(plugin.endpointMeta?.['videos.editDetails']?.riskLevel).toBe('write');
	expect(schema.safeParse({ id: 1, name: 'Updated', sync: true }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({ id: 1, approver: 'editor@example.org' }).success,
	).toBe(false);
	expect(plugin.endpointMeta?.['videos.update']?.riskLevel).toBe('destructive');
});

it('explains changes to published captions and hub listings before approval', () => {
	for (const name of [
		'captions.saveDraft',
		'players.addToCategory',
		'tags.updatePlayerTags',
		'tags.updateVideoTags',
	] as const) {
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe('destructive');
	}
	expect(plugin.endpointMeta?.['captions.saveDraft']?.description).toMatch(
		/viewer/i,
	);
	expect(plugin.endpointMeta?.['players.addToCategory']?.description).toMatch(
		/hub/i,
	);
	for (const name of [
		'tags.updateVideoTags',
		'tags.updatePlayerTags',
	] as const) {
		expect(plugin.endpointMeta?.[name]?.description).toMatch(/may remove/i);
		expect(plugin.endpointMeta?.[name]?.description).toMatch(/hub/i);
	}
});

it('requests the next team page and returns member and page details', async () => {
	const page = {
		teams: [
			{
				id: 8192,
				name: 'My Team',
				is_admin: false,
				account_id: 992,
				members: [{ id: 1, first_name: 'Jane', email: 'jane@example.com' }],
				member_count: 1,
			},
		],
		summary: { page: 2, per_page: 20, count: 80 },
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page));
	const result = await api.teams.list({
		page: 2,
		per_page: 20,
		enable_query_team_members: true,
	});
	const url = new URL(String(spy.mock.calls[0]?.[0]));
	expect(url.searchParams.get('page')).toBe('2');
	expect(url.searchParams.get('per_page')).toBe('20');
	expect(result).toEqual(page);
	if (Array.isArray(result)) throw new Error('Expected the team page envelope');
	const total: string | number | null | undefined = result.summary?.count;
	expect(total).toBe(80);
	expect(result.teams[0]?.members?.[0]?.first_name).toBe('Jane');
});
it('types WebVTT content, processing status and extra caption properties', async () => {
	const content =
		'WEBVTT\n\n00:00:00.000 --> 00:00:02.000\nThis is a test caption.\n';
	const track = {
		id: 1011,
		status: 'published',
		language: 'en',
		is_default: true,
		extra: 'kept',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ content }))
		.mockResolvedValueOnce(Response.json({ status: 'in_process' }))
		.mockResolvedValueOnce(Response.json(track));
	const vtt: string = (await api.captions.content({ id: 1011 })).content;
	const status: string = (await api.captions.getContentStatus({ id: 1011 }))
		.status;
	const item = await api.captions.get({ id: 1011 });
	const language: string | null | undefined = item.language;
	expect([vtt, status, language]).toEqual([content, 'in_process', 'en']);
	expect(item).toEqual(track);
	expect(
		vidyardEndpointSchemas['captions.content'].output.safeParse({ content: 3 })
			.success,
	).toBe(false);
	expect(
		vidyardEndpointSchemas['captions.getContentStatus'].output.safeParse({
			status: {},
		}).success,
	).toBe(false);
});
