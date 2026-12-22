import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { expo } from './index';

type Id = keyof typeof endpointMeta;
// Fixtures span multiple operations and include malformed input. Each operation validates its own values.
type Case = {
	accept: string;
	contentType: string | null;
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	payload?: unknown;
	risk: string;
	reply: string;
	encoding: string;
	query: Record<string, string>;
	form: boolean;
	location: string | null;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = {};
const plugin = expo({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).expo.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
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
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());

function reply(c: Case) {
	return new Response(
		['empty', 'created'].includes(c.reply) || c.location
			? null
			: ['text', 'textFile'].includes(c.reply)
				? String(c.response)
				: c.reply === 'binary'
					? 'file'
					: JSON.stringify(c.response),
		{ status: c.status, headers: c.location ? { Location: c.location } : {} },
	);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)('$id checks wire format, risk and response', async (c) => {
	mock.mockResolvedValueOnce(reply(c));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		(!c.path.startsWith('/--/') ? 'https://api.expo.dev' : 'https://exp.host') +
			c.path,
	);
	expect([...new Set(url.searchParams.keys())].sort()).toEqual(
		Object.keys(c.query).sort(),
	);
	for (const [k, v] of Object.entries(c.query))
		expect(url.searchParams.getAll(k)).toEqual(Array.isArray(v) ? v : [v]);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(new Headers(init?.headers).get('Accept')).toBe(c.accept);
	expect(new Headers(init?.headers).get('Content-Type')).toBe(c.contentType);
	expect(
		init?.body
			? ['xml', 'text'].includes(c.encoding)
				? init.body
				: c.form
					? Object.fromEntries(new URLSearchParams(String(init.body)))
					: JSON.parse(String(init.body))
			: undefined,
	).toEqual(c.payload ?? c.args.body);
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

	mock.mockResolvedValueOnce(
		new Response(
			c.reply === 'text'
				? '<html>login</html>'
				: ['textFile', 'binary'].includes(c.reply)
					? null
					: 'broken',
		),
	);
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = { get_api_key: async () => saved };
	expect(JSON.parse(await resolve(scope, keys))).toEqual({
		...settings,
		key: saved,
	});
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i and hides the error body',
	async (status) => {
		const c = cases.find((c) => c.risk === 'destructive') ?? cases[0]!;

		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const err = await call(c.id, c.args).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(err)).not.toContain(key);
		expect(
			mock.mock.calls.filter(([target]) => String(target).includes(c.path)),
		).toHaveLength(1);
	},
);

const published: { id: Id; value: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
it.each(published)(
	'$id parses the published example',
	async ({ id, value }) => {
		expect(endpointSchemas[id].output.safeParse(value).success).toBe(true);
		const c = cases.find((x) => x.id === id)!;

		mock.mockResolvedValueOnce(reply({ ...c, response: value }));
		expect(await call(id, c.args)).toBeDefined();
	},
);

it('reads through a temporary stored account and fills missing default fields independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'expo');
		const account = createCorsair({
			plugins: [expo({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).expo;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.account.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + key);
	} finally {
		cleanup();
	}
});

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [expo({ ...settings, key: malformed })],
	}).expo;
	const error = await account.api.account.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('never exposes the remote session credential', async () => {
	const c = cases.find((x) => x.id === 'simulators.get')!;
	const value = JSON.parse(JSON.stringify(c.response));
	value.data.remoteConfig = { agentDeviceRemoteSessionToken: key };
	value.data.metadata = {
		agentDeviceRemoteSessionToken: key,
		link: 'https://example.org/file?sig=customer',
	};
	mock.mockResolvedValueOnce(Response.json(value));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});
it('rejects partial GraphQL data without leaking provider errors', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: { meActor: { id: 'partial', __typename: 'User' } },
			errors: [{ message: key }],
		}),
	);
	const error = await api.account.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
});

it('distinguishes partial push failures from a fully rejected batch', async () => {
	const c = cases.find((x) => x.id === 'push.send')!;
	const rejected = {
		status: 'error',
		details: { error: 'DeviceNotRegistered' },
	};
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ status: 'ok', id: 'ticket-1' }, rejected] }),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		data: [{ id: 'ticket-1' }, rejected],
	});
	mock.mockResolvedValueOnce(Response.json({ data: [rejected] }));
	expect(await call(c.id, c.args)).toMatchObject({ data: [rejected] });
});

it('keeps a provider error code and status without echoing its message', async () => {
	const c = cases[0]!;

	mock.mockResolvedValueOnce(
		Response.json({ code: 'INVALID_ARGUMENT', message: key }, { status: 400 }),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(error).toMatchObject({ status: 400, code: 'INVALID_ARGUMENT' });
	expect(String(error)).not.toContain(key);
	expect(String(error)).not.toContain('Check the outcome');
});
it('recognizes sign-in errors sent inside successful HTTP responses', async () => {
	const c = cases[0]!;

	mock.mockResolvedValueOnce(
		Response.json({
			ok: false,
			error: { code: 'invalid_token', message: key },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({
		status: 401,
		code: 'invalid_token',
	});
});

it('preserves customer text and URLs outside connection settings', async () => {
	const c = cases[0]!;
	const message =
		'your verification code is 123456 https://example.com/reset-password/{{token}}?token=abc';
	const fields = {
		description: message,
		link: 'https://example.org/?code=abc',
		webhookUrl: 'https://name:pass@example.org/hook',
	};
	const data = Array.isArray(c.response)
		? [fields]
		: { ...(c.response as object), ...fields };

	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;
	expect(item).toMatchObject(fields);

	const save = cases.find((x) => x.id === 'push.send')!;
	const body = [{ to: 'ExpoPushToken[recipient]', body: item.description }];

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('body') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'workflows.get')!;
	const error = await call(c.id, { ...c.args, id: { sensitive: key } }).catch(
		(e: unknown) => e,
	);
	expect(String(error)).toContain('id');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'simulators.list')!;

	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('warns before retrying a disconnected write', async () => {
	const c = cases.find((v) => v.risk === 'destructive')!;

	mock.mockRejectedValueOnce(new Error('Socket disconnected'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
});

it('sends the continuation value from the previous response unchanged', async () => {
	const c = cases.find((x) => x.id === 'simulators.list')!;
	const marker = 'page+A/B==';
	mock.mockResolvedValueOnce(
		Response.json({ data: { sessions: [], nextCursor: marker } }),
	);
	const previous = (await call(c.id, c.args)) as {
		data: { nextCursor: string };
	};
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, { ...c.args, cursor: previous.data.nextCursor });
	expect(
		new URL(String(mock.mock.calls.at(-1)![0])).searchParams.get('cursor'),
	).toBe(marker);
});

const requests: { id: Id; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)(
	'$id accepts the provider request example',
	({ id, body }) => {
		const sample = cases.find((c) => c.id === id)!;
		expect(
			endpointSchemas[id].input.parse({ ...sample.args, body }),
		).toBeDefined();
	},
);

const customerFields = {
	secret: 'secret-label',
	token: 'template',
	authorization: 'label',
	webhook_url: 'https://example.org/endpoint',
};
function fixture(id: Id) {
	return cases.find((c) => c.id === id)!;
}
async function receive(id: Id, value: unknown, args?: object) {
	mock.mockResolvedValueOnce(Response.json(value));
	return call(id, args ?? fixture(id).args);
}
async function saveBody(id: Id, body: object) {
	const c = fixture(id);

	mock.mockResolvedValueOnce(reply(c));
	await call(id, { ...c.args, body });
	return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
}

it('keeps every failed ticket and exposes only a request error code', async () => {
	const data = ['DeviceNotRegistered', 'MessageTooBig'].map((error) => ({
		status: 'error',
		details: { error },
	}));
	expect(await receive('push.send', { data })).toEqual({ data });
	for (const id of ['push.send', 'push.receipts', 'projects.list'] as const) {
		await expect(
			receive(id, {
				errors: [{ extensions: { errorCode: 'INVALID_INPUT' }, message: key }],
			}),
		).rejects.toMatchObject({ code: 'INVALID_INPUT' });
	}
});
it('keeps workflow output names and accepts simulator controls', async () => {
	const c = fixture('workflows.get');
	const value = await receive(c.id, {
		data: { id: 'run', jobs: [{ id: 'job', outputs: customerFields }] },
	});
	expect(value).toMatchObject({
		data: { jobs: [{ outputs: customerFields }] },
	});
	expect(
		await saveBody('simulators.create', {
			...(fixture('simulators.create').args.body as object),
			android: { logSources: ['main'] },
			frameAncestors: ['https://example.org'],
		}),
	).toHaveProperty('android');
});

it('passes the returned workflow cursor to the next page', async () => {
	const c = fixture('workflows.listRuns');
	mock.mockResolvedValueOnce(reply(c)).mockResolvedValueOnce(reply(c));
	const result = await api.workflows.listRuns({ appId: 'demo', limit: 1 });
	const page = result.data.app.byId.runs.pageInfo;
	expect(page.hasNextPage).toBe(true);
	await api.workflows.listRuns({
		appId: 'demo',
		limit: 1,
		after: page.endCursor!,
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).variables.after).toBe(
		'page/2+',
	);
	expect(
		await receive('account.current', fixture('account.current').response),
	).toMatchObject({ data: { meActor: { accounts: [{ name: 'acme' }] } } });
});
it('retains simulator artifact metadata without the download URL', async () => {
	const c = fixture('simulators.get');
	const data = {
		...(c.response as { data: object }).data,
		artifacts: [{ id: 'file', kind: 'log', downloadUrl: key }],
	};
	expect(await receive(c.id, { data })).toMatchObject({
		data: { artifacts: [{ id: 'file', kind: 'log' }] },
	});
	expect(JSON.stringify(await receive(c.id, { data }))).not.toContain(key);
});
it('classifies Expo GraphQL sign-in errors', async () => {
	await expect(
		receive('account.current', {
			errors: [{ extensions: { errorCode: 'UNAUTHORIZED_ERROR' } }],
		}),
	).rejects.toMatchObject({ status: 401 });
});
