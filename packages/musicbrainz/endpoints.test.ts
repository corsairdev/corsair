import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { musicbrainz, musicbrainzEndpointSchemas } from './index';

const key = 'fixture-access';
const plugin = musicbrainz({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).musicbrainz.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof musicbrainzEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	fixture: unknown;
	xml?: string;
	authenticated?: boolean;
	risk: string;

	code: number;
	expect?: unknown;
	raw?: string;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Keep the wire fixtures independent of the plugin route builder.
function invoke(name: Operation, args: object) {
	const [group, action] = name.split('.');
	const tree = api as unknown as Record<
		string,
		Record<string, (args: object) => Promise<unknown>>
	>;
	const fn = group && action && tree[group]?.[action];
	if (!fn) throw new Error('Missing fixture endpoint');
	return fn(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(musicbrainzEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});
for (const name of Object.keys(cases) as Operation[]) {
	const {
		method,
		path,
		query,
		fixture,
		args,
		xml,
		authenticated,
		risk,
		code,
		raw,
	} = cases[name];
	it(name + ' matches the HTTP contract and approval level', async () => {
		const reply =
			code === 204
				? new Response(null, { status: code })
				: raw !== undefined
					? new Response(raw, { status: code })
					: Response.json(fixture, { status: code });
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
		expect(
			musicbrainzEndpointSchemas[name].input.safeParse(
				docs.apiExamples[name]?.args,
			).success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		const check = musicbrainzEndpointSchemas[name].output.safeParse({
			result: fixture,
		});
		if (!check.success)
			throw new Error(
				check.error.issues.map((issue) => issue.path.join('.')).join(','),
			);
		await expect(invoke(name, args)).resolves.toEqual({ result: fixture });
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			name === 'account.me'
				? 'https://musicbrainz.org/oauth2/userinfo'
				: 'https://musicbrainz.org/ws/2/' + path,
		);
		expect(Object.fromEntries(url.searchParams)).toEqual(query);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(init?.credentials).toBe('omit');
		expect(init?.body).toEqual(xml);
		expect(String(target)).not.toContain(key);
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(
			authenticated ? 'Bearer ' + key : null,
		);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			xml ? 'application/xml; charset=UTF-8' : null,
		);
		expect(headers.get('user-agent')).toContain('https://corsair.dev');
	});
	it(name + ' rejects a malformed response', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(null));
		await expect(invoke(name, args)).rejects.toThrow(
			/Invalid MusicBrainz response/,
		);
		expect(mock).toHaveBeenCalledTimes(1);
	});
}
it.each([401, 403, 429, 503])(
	'keeps HTTP %s and retry delay without logging private data or replaying',
	async (status) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response('private', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '7' },
			}),
		);
		const op = 'areas.get';
		const failure = await invoke(op, cases[op].args).catch(
			(error: unknown) => error,
		);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(failure)).not.toMatch(/provided|private/);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed requests before sending', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(invoke('areas.get', { unrecognized: true })).rejects.toThrow(
		/Invalid MusicBrainz request/,
	);
	expect(wire).not.toHaveBeenCalled();
});

// All offline fetches are mocked. Advance the clock between calls instead of waiting on the real service budget.
let now = 0;
beforeEach(() => {
	jest.spyOn(Date, 'now').mockImplementation(() => {
		now += 1200;
		return now;
	});
});
it('paces consecutive requests from separate clients through the same queue', async () => {
	const next = createCorsair({ plugins: [musicbrainz()] }).musicbrainz.api;
	jest.mocked(Date.now).mockReturnValue(now + 5000);
	const wait = jest.spyOn(globalThis, 'setTimeout');
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(cases['genres.list'].fixture),
		);
	await Promise.all([api.genres.list({}), next.genres.list({})]);
	expect(wait.mock.calls.some(([, ms]) => ms === 1100)).toBe(true);
	now += 10000;
});
it('encodes include options and type filters without mutating the origin', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['artists.get'].fixture));
	await api.artists.get({
		mbid: '5b11f4ce-a62d-471e-81fc-a69a8278c7da',
		inc: ['release-groups', 'aliases'],
		type: ['album', 'ep'],
	});
	const query = new URL(String(wire.mock.calls[0]![0])).searchParams;
	expect(query.get('inc')).toBe('release-groups aliases');
	expect(query.get('type')).toBe('album|ep');
});
it('sends multiple resources as repeated URL parameters, never direct requests', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['urls.lookupMany'].fixture));
	const resource = ['https://www.madonna.com/', 'https://www.ladygaga.com/'];
	await api.urls.lookupMany({ resource });
	const url = new URL(String(wire.mock.calls[0]![0]));
	expect(url.hostname).toBe('musicbrainz.org');
	expect(url.searchParams.getAll('resource')).toEqual(resource);
	await expect(
		api.urls.byResource({ resource: 'https://user:private@example.org/' }),
	).rejects.toThrow(/Invalid MusicBrainz request/);
});
const additional = require('./examples.json') as Partial<
	Record<Operation, unknown>
>;
for (const name of Object.keys(additional) as Operation[])
	it(name + ' accepts the additional example from MusicBrainz', () => {
		const result = musicbrainzEndpointSchemas[name].output.safeParse({
			result: additional[name],
		});
		if (!result.success)
			throw new Error(
				result.error.issues.map((issue) => issue.path.join('.')).join(','),
			);
		expect(result.success).toBe(true);
	});

const client = 'ExamplePlayer-1.0';
const recording = {
	mbid: '047ea202-b98d-46ae-97f7-0180a20ee5cf',
	entity: 'recording' as const,
};
const membership = {
	client,
	collection: 'f4784850-3844-11e0-9e42-0800200c9a66',
	entity: recording.entity,
	mbids: [recording.mbid],
};

it('keeps anonymous reads available and rejects private access before fetching', async () => {
	const anonymous = createCorsair({
		plugins: [musicbrainz({ permissions: { mode: 'open' } })],
	}).musicbrainz.api;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['artists.get'].fixture));
	await anonymous.artists.get({ mbid: '5b11f4ce-a62d-471e-81fc-a69a8278c7da' });
	expect(
		new Headers(wire.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
	await expect(anonymous.account.me({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(anonymous.collections.add(membership)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(anonymous.ratings.get(recording)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(
		anonymous.tags.withdraw({ ...recording, client, tags: ['pop'] }),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('only uses the optional token for the confirmed unnamed default account', async () => {
	const build = plugin.keyBuilder!;
	const resolve = (
		tenantId: string,
		hasExplicitAccount?: boolean,
		value?: string,
	) =>
		build(
			{
				tenantId,
				hasExplicitAccount,
				keys: { get_api_key: async () => value },
			} as unknown as Parameters<typeof build>[0],
			'endpoint',
		);
	await expect(resolve('default', false)).resolves.toBe(key);
	await expect(resolve('default', true)).resolves.toBe('');
	await expect(resolve('default')).resolves.toBe('');
	await expect(resolve('other', false)).resolves.toBe('');
	await expect(resolve('other', true, 'stored-token')).resolves.toBe(
		'stored-token',
	);
	await expect(resolve('default', false, 'stored-token')).resolves.toBe(
		'stored-token',
	);
	await expect(
		resolve('default', false, 'token\r\nheader'),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('does not pass email, token or additional profile fields through the connection check', async () => {
	const profile = {
		sub: 'rob',
		profile: 'https://musicbrainz.org/user/rob',
		metabrainz_user_id: '1',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...profile,
			email: 'private@example.org',
			access_token: key,
			website: 'private',
		}),
	);
	await expect(api.account.me({})).resolves.toEqual({ result: profile });
});

it('preserves nullable ratings, empty tag results and a page with no collection members', async () => {
	const entry = {
		id: membership.collection,
		editor: 'rob',
		name: 'Favorites',
		'recording-count': 2,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ 'user-rating': { value: null } }))
		.mockResolvedValueOnce(Response.json({ 'user-tags': [] }))
		.mockResolvedValueOnce(Response.json({ ...entry, description: 'private' }));
	await expect(api.ratings.get(recording)).resolves.toEqual({
		result: { 'user-rating': { value: null } },
	});
	await expect(api.tags.get(recording)).resolves.toEqual({
		result: { 'user-tags': [] },
	});
	await expect(
		api.collections.listEntries({
			collection: membership.collection,
			entity: 'recording',
			offset: 2,
		}),
	).resolves.toEqual({ result: entry });
});

it('escapes tag text, preserves Unicode and supplies an explicit vote for every tag', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ message: 'OK' }));
	await api.tags.vote({
		...recording,
		client,
		votes: [
			{ name: 'R&B 🎶', vote: 'upvote' },
			{ name: '</name><user-tag>', vote: 'downvote' },
		],
	});
	const body = String(wire.mock.calls[0]?.[1]?.body);
	expect(body).toContain(
		'<user-tag vote="upvote"><name>R&amp;B 🎶</name></user-tag>',
	);
	expect(body).toContain(
		'<user-tag vote="downvote"><name>&lt;/name&gt;&lt;user-tag&gt;</name></user-tag>',
	);
	expect(body).not.toContain('<user-tag>');
});

it('rejects unsafe XML, invalid votes, ratings, client IDs, collection paths and oversized batches', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const vote = (name: string) => ({ name, vote: 'upvote' as const });
	for (const votes of [
		[vote('')],
		[vote('jazz, rock')],
		[vote('rock\u0000pop')],
		[vote('\ud800')],
		[vote('Pop'), vote('pop')],
		[],
	]) {
		await expect(
			api.tags.vote({ ...recording, client, votes }),
		).rejects.toThrow('Invalid MusicBrainz request');
	}
	for (const rating of [-1, 0, 1.5, 101]) {
		await expect(
			api.ratings.set({ ...recording, client, rating }),
		).rejects.toThrow('Invalid MusicBrainz request');
	}
	for (const args of [
		{ ...membership, client: 'player' },
		{ ...membership, collection: '../collection' },
		{ ...membership, mbids: [] },
		{ ...membership, mbids: [recording.mbid, recording.mbid.toUpperCase()] },
		{
			...membership,
			mbids: Array.from(
				{ length: 401 },
				(_, i) => '00000000-0000-0000-0000-' + String(i).padStart(12, '0'),
			),
		},
	])
		await expect(api.collections.add(args)).rejects.toThrow(
			'Invalid MusicBrainz request',
		);
	expect(
		musicbrainzEndpointSchemas['ratings.set'].input.safeParse({
			...recording,
			entity: 'release',
			client,
			rating: 70,
		}).success,
	).toBe(false);
	expect(
		musicbrainzEndpointSchemas['tags.vote'].input.safeParse({
			...recording,
			client,
			votes: [{ name: 'rock' }],
		}).success,
	).toBe(false);
	expect(wire).not.toHaveBeenCalled();
});

it.each([307, 401, 403, 429, 503])(
	'keeps HTTP %i and Retry-After on authenticated writes without leaks or replay',
	async (status) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(key, {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '4' },
			}),
		);
		const failure = await api.collections
			.add(membership)
			.catch((error: unknown) => error);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(failure)).not.toContain(key);
		expect(String(failure)).not.toContain('private');
		expect(wire).toHaveBeenCalledTimes(1);
	},
);

it('never replays a submission with a network error, malformed JSON or unrecognized receipt', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(key))
		.mockResolvedValueOnce(Response.json({ message: key }));
	for (let count = 1; count <= 3; count++) {
		await expect(
			api.ratings.set({ ...recording, client, rating: 80 }),
		).rejects.toThrow(
			/^Invalid MusicBrainz response\. Check the account before resubmitting\.$/,
		);
		expect(wire).toHaveBeenCalledTimes(count);
	}
});

it('denies authenticated writes and removals under readonly permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [musicbrainz({ key, permissions: { mode: 'readonly' } })],
	}).musicbrainz.api;
	await expect(readonly.collections.add(membership)).rejects.toThrow();
	await expect(readonly.collections.remove(membership)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
