// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { courier } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	service: string;
	scheme: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');

const region = 'us';
const plugin = courier({
	key,
	region,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).courier.api;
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
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.courier.com' + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const query = Object.entries(c.args)
			.filter(
				([k]) => k !== 'body' && !routes[c.id].path.includes('{' + k + '}'),
			)
			.flatMap(([k, v]) =>
				(Array.isArray(v) ? v : [v]).map((x) => [k, String(x)]),
			);
		expect([...url.searchParams]).toEqual(query);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'messages.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_region: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, region });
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

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
const published: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it.each(published)(
	'accepts the published %s response',
	async (id, response) => {
		expect(endpointSchemas[id].output.parse(response)).toBeDefined();
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(reply(response, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('accepts null brand, subscription, routing and alias references', () => {
	for (const c of cases.filter((c) =>
		[
			'notifications.create',
			'notifications.replace',
			'journeys.createTemplate',
			'journeys.replaceTemplate',
		].includes(c.id),
	))
		expect(endpointSchemas[c.id].input.safeParse(c.args).success).toBe(true);
});
it('allows a template data key that is also a publication setting', () => {
	expect(
		endpointSchemas['notifications.putElement'].input.safeParse({
			id: 'n',
			elementId: 'e',
			body: { type: 'text', data: { status: 'paid' } },
		}).success,
	).toBe(true);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'audiences.delete')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, audience_id: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it('accepts an empty 200 on a no-content operation', async () => {
	const c = cases.find((x) => x.status === 204)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'courier');
		const account = createCorsair({
			plugins: [courier()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).courier;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_region(region);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.messages.list({})).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [courier({ key: bad, region })],
	}).courier;
	const error = await account.api.messages.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'messages.list')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});
it('round trips a password reset template through read and save', async () => {
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const read = cases.find((c) => c.id === 'notifications.retrieve')!,
		save = cases.find((c) => c.id === 'notifications.replace')!;
	const content = {
		version: '2022-01-01',
		elements: [{ type: 'text', content: text }],
	};
	mock.mockResolvedValueOnce(
		reply({ ...(read.response as object), content }, 200),
	);
	const template = await api.notifications.retrieve({ id: 'template' });
	mock.mockResolvedValueOnce(reply(save.response, 200));
	await call(save.id, {
		id: 'template',
		body: {
			notification: {
				...(save.args.body as { notification: object }).notification,
				content: template.content,
			},
		},
	});
	expect(
		JSON.parse(String(mock.mock.calls[1]![1]?.body)).notification.content,
	).toEqual(content);
});
it.each(['messages.send', 'journeys.invoke'])(
	'passes the retry key for %s only as a header',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const retryKey = 'f4024057-8497-4c22-8c13-2dc96a604e7e';
		await call(c.id, { ...c.args, retryKey });
		const [url, init] = mock.mock.calls[0]!;
		expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(retryKey);
		expect(String(url) + String(init?.body)).not.toContain(retryKey);
	},
);

it.each([
	'notifications.createPreview',
	'notifications.archive',
	'journeys.archive',
	'journeys.archiveTemplate',
	'workspacePreferences.archiveTopic',
	'profiles.create',
] as const)('R7 guards %s', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('destructive'),
);
it('R7 uses the EU API host', async () => {
	const eu = createCorsair({
		plugins: [courier({ key, region: 'eu' })],
	}).courier;
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await eu.api.messages.list({});
	expect(new URL(String(mock.mock.calls[0]![0])).origin).toBe(
		'https://api.eu.courier.com',
	);
});

it('R7 joins Courier list filters with commas', async () => {
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await call('messages.list', { tag: ['one', 'two'] });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('tag'),
	).toEqual(['one,two']);
});
it('reports the first invalid input path without echoing its value', async () => {
	const c = cases.find((x) =>
		Object.keys(x.args).some(
			(k) =>
				typeof x.args[k] === 'string' &&
				routes[x.id].path.includes('{' + k + '}'),
		),
	);
	if (!c) return;
	const field = Object.keys(c.args).find((k) =>
		routes[c.id].path.includes('{' + k + '}'),
	)!;
	const error = String(
		await call(c.id, { ...c.args, [field]: { label: 'hidden-value' } }).catch(
			(err: unknown) => err,
		),
	);
	expect(error).toContain(field);
	expect(error).not.toContain('hidden-value');
	expect(mock).not.toHaveBeenCalled();
});
const customerFields = {
	secret: 'spring',
	token: 'ticket',
	authorization: 'approved',
	webhook_url: 'https://customer.example.org',
};
it('retains customer-defined names in data maps', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'read' &&
			x.response &&
			typeof x.response === 'object' &&
			!Array.isArray(x.response) &&
			!x.id.includes('download'),
	)!;
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), metadata: customerFields }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ metadata: customerFields });
});
it.each(['broadcasts.archive', 'previews.archiveDeviceSet'] as const)(
	'guards %s',
	(id) => expect(endpointMeta[id].riskLevel).toBe('destructive'),
);
it('preserves journey headers and token references on replacement', async () => {
	const nodes = [
		{
			type: 'fetch',
			headers: { Authorization: '{{data.auth}}' },
			query_params: { token: 'query' },
		},
		{
			type: 'send',
			message: {
				data: customerFields,
				to: { slack: { access_token: '{{data.slack_token}}' } },
			},
		},
	];
	const c = cases.find((x) => x.id === 'journeys.get')!;
	mock
		.mockResolvedValueOnce(reply({ ...(c.response as object), nodes }, 200))
		.mockResolvedValueOnce(reply(c.response, 200));
	const result = (await call(c.id, c.args)) as { nodes: object[] };
	await call('journeys.replace', {
		...c.args,
		body: { name: 'Welcome', nodes: result.nodes },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).nodes).toEqual(nodes);
});
it('keeps custom profile keys and masks only Slack credentials', async () => {
	const c = cases.find((x) => x.id === 'profiles.get')!;
	mock.mockResolvedValueOnce(
		reply(
			{ profile: { ...customerFields, slack: { access_token: key } } },
			200,
		),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({ profile: customerFields });
	expect(result).not.toHaveProperty('profile.slack.access_token');
});
it('names the publishing operation in a refusal', async () => {
	await expect(
		call('journeys.create', {
			body: { name: 'Welcome', nodes: [], state: 'PUBLISHED' },
		}),
	).rejects.toThrow('journeys.createAndPublish');
});
it('allows customer topic fields named status', () => {
	expect(
		endpointSchemas['workspacePreferences.createTopic'].input.safeParse({
			section_id: 's',
			body: {
				name: 'VIP',
				default_status: 'OPTED_OUT',
				topic_data: { status: 'vip' },
			},
		}).success,
	).toBe(true);
});
it('preserves raw locale data while guarding publication', () => {
	const input = endpointSchemas['notifications.putLocale'].input;
	const args = {
		id: 'n',
		localeId: 'en',
		body: { elements: [{ id: 'e', raw: { status: 'paid', token: 'label' } }] },
	};
	expect(input.safeParse(args).success).toBe(true);
	expect(
		input.safeParse({ ...args, body: { ...args.body, state: 'PUBLISHED' } })
			.success,
	).toBe(false);
});
it('passes the returned preferences cursor to the next page', async () => {
	const c = cases.find((x) => x.id === 'users.listPreferences')!;
	mock
		.mockResolvedValueOnce(reply(c.response, 200))
		.mockResolvedValueOnce(reply(c.response, 200));
	const page = (await call(c.id, c.args)) as { paging: { cursor: string } };
	expect(page.paging.cursor).toBeTruthy();
	await call(c.id, { ...c.args, cursor: page.paging.cursor });
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('cursor'),
	).toBe(page.paging.cursor);
});

// Provider JSON examples supply the body. The route fixture supplies path and query arguments.
const requests: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)('accepts the documented %s request %#', (id, body) => {
	const c = cases.find((x) => x.id === id)!;
	expect(endpointSchemas[id].input.parse({ ...c.args, body })).toBeDefined();
});
