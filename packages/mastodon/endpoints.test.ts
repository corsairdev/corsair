// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mastodon, mastodonEndpointSchemas } from './index';

const plugin = mastodon({ key: 'provided' });
const api = createCorsair({ plugins: [plugin] }).mastodon.api;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof mastodonEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string | string[]>;
	fixture: unknown;
	body?: object;
	risk: string;

	code: number;
	expect?: unknown;
	raw?: string;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Keep the wire fixtures independent of the plugin route builder.
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(name: Operation, args: object): Promise<unknown> {
	const [group, action] = name.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(mastodonEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});
for (const name of Object.keys(cases) as Operation[]) {
	const { method, path, query, fixture, args, body, risk, code, raw } =
		cases[name];
	it(name + ' matches the HTTP contract and approval level', async () => {
		const reply =
			code === 204
				? new Response(null, { status: code })
				: raw !== undefined
					? new Response(raw, { status: code })
					: Response.json(fixture, { status: code });
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply);
		expect(
			mastodonEndpointSchemas[name].input.safeParse(
				docs.apiExamples[name]?.args,
			).success,
		).toBe(true);
		expect(plugin.endpointMeta?.[name]?.riskLevel).toBe(risk);
		await expect(invoke(name, args)).resolves.toEqual({
			result: cases[name].expect ?? fixture,
		});
		expect(wire).toHaveBeenCalledTimes(1);
		const [target, init] = wire.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://mastodon.social/api/' + path,
		);
		const params = new URLSearchParams();
		for (const [key, values] of Object.entries(query)) {
			for (const value of [values].flat()) params.append(key, value);
		}
		params.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...params]);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('manual');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			body,
		);
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer provided');
	});
	it(name + ' rejects a malformed response', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(null));
		await expect(invoke(name, args)).rejects.toThrow(
			/Invalid Mastodon response/,
		);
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
		const op = 'accounts.follow';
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
	await expect(
		invoke('accounts.verify', { unrecognized: true }),
	).rejects.toThrow(/Invalid Mastodon request/);
	expect(wire).not.toHaveBeenCalled();
});

it('preserves only cursor IDs from same-server pagination links', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([], {
			headers: {
				Link: '<https://mastodon.social/api/v1/bookmarks?max_id=77&secret=1>; rel="next", <https://mastodon.social/api/v1/bookmarks?min_id=99>; rel="prev"',
			},
		}),
	);
	await expect(api.timelines.bookmarks({})).resolves.toEqual({
		result: [],
		nextMaxId: '77',
		previousMinId: '99',
	});
});
it('keeps the idempotency key out of the published content', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(cases['statuses.create'].fixture));
	await api.statuses.create({
		data: { status: 'hello' },
		idempotencyKey: 'operation-1',
	});
	expect(
		new Headers(wire.mock.calls[0]![1]?.headers).get('idempotency-key'),
	).toBe('operation-1');
	expect(wire.mock.calls[0]![1]?.body).toBe(
		JSON.stringify({ status: 'hello' }),
	);
});
it('does not accept anonymous writes or borrow a key from another tenant', async () => {
	const app = createCorsair({ plugins: [plugin], multiTenancy: true });
	await expect(
		app.withTenant('north').mastodon.api.accounts.verify({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	await expect(
		createCorsair({ plugins: [mastodon()] }).mastodon.api.statuses.create({
			data: { status: 'news' },
		}),
	).rejects.toBeInstanceOf(AuthMissingError);
});
it('reads a non-expiring OAuth token from the selected account and uses S256', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mastodon', 'north');
		const connected = mastodon({ authType: 'oauth_2', key: 'personal' });
		expect(connected.oauthConfig).toMatchObject({
			pkce: true,
			scopes: ['read', 'write'],
			authUrl: 'https://mastodon.social/oauth/authorize',
		});
		const app = createCorsair({
			plugins: [connected],
			database: db,
			kek: Buffer.alloc(32, 5).toString('base64'),
			multiTenancy: true,
		});
		const account = app.withTenant('north').mastodon;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('oauth');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(cases['accounts.verify'].fixture));
		await account.api.accounts.verify({});
		expect(
			new Headers(wire.mock.calls[0]![1]?.headers).get('authorization'),
		).toBe('Bearer oauth');
	} finally {
		cleanup();
	}
});

// Representative published responses from docs.joinmastodon.org/methods/{source}.
// Keep nulls, nested objects and server field types while replacing profile content.
const examples = require('./examples.json') as {
	name: Operation;
	source: string;
	result: unknown;
}[];
for (const { name, source, result } of examples)
	it('accepts the ' + source + ' documentation example for ' + name, () => {
		expect(
			mastodonEndpointSchemas[name].output.safeParse({ result }).success,
		).toBe(true);
	});

it('accepts partial filter changes and keyword removals by ID', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const edits = [
		{ filter_action: 'hide' as const },
		{
			keywords_attributes: [
				{ id: '34978', _destroy: true },
				{ keyword: 'spoiler' },
			],
		},
	];
	for (const data of edits) {
		wire.mockResolvedValueOnce(Response.json(cases['filters.update'].fixture));
		await api.filters.update({ id: '25933', data });
	}
	expect(
		wire.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual(edits);
	const input = mastodonEndpointSchemas['filters.update'].input;
	for (const keyword of [
		{ _destroy: true },
		{ whole_word: true },
		{ keyword: '' },
	]) {
		expect(
			input.safeParse({ id: '25933', data: { keywords_attributes: [keyword] } })
				.success,
		).toBe(false);
	}
	expect(
		mastodonEndpointSchemas['filters.create'].input.safeParse({
			data: edits[0],
		}).success,
	).toBe(false);
});
it('requires source text on delete and rendered content on ordinary reads', () => {
	const removed = cases['statuses.delete'].fixture;
	const normal = cases['statuses.get'].fixture;
	expect(
		mastodonEndpointSchemas['statuses.delete'].output.safeParse({
			result: normal,
		}).success,
	).toBe(false);
	expect(
		mastodonEndpointSchemas['statuses.get'].output.safeParse({
			result: removed,
		}).success,
	).toBe(false);
});
