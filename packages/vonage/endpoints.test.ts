jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	resolveFileInput: jest.fn(async () => ({
		bytes: new Uint8Array([1, 2, 3]),
		contentType: 'video/mp4',
	})),
}));

// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { generateKeyPairSync, randomBytes, verify } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { vonage } from './index';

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

const expectedOrigins = {
	applications: 'https://api.nexmo.com',
	messages: 'https://api.nexmo.com/v1',
	voice: 'https://api.nexmo.com',
	verify: 'https://api.nexmo.com/v2/verify',
	insight: 'https://api.nexmo.com/ni',
	reports: 'https://api.nexmo.com',
	subaccounts: 'https://api.nexmo.com/accounts',
	video: 'https://video.api.vonage.com',
} as const;
const pair = generateKeyPairSync('rsa', { modulusLength: 2048 });
const apiId = randomBytes(12).toString('hex');
const applicationId = 'aaaabbbb-1111-2222-3333-444455556666';
const privateKey = pair.privateKey
	.export({ type: 'pkcs8', format: 'pem' })
	.toString()
	.trim();
const plugin = vonage({
	key,
	apiId,
	applicationId,
	privateKey,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).vonage.api;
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
		const files: Record<string, string> = {
			'voice.downloadRecording': 'audio/mpeg',
			'media.download': 'application/octet-stream',
			'reports.downloadReport': 'application/zip',
		};
		const mime = files[c.id];
		mock.mockResolvedValueOnce(
			mime
				? new Response(new Uint8Array([1, 2, 3]), {
						headers: { 'Content-Type': mime },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		if (mime)
			expect(result).toMatchObject({
				contentBase64: 'AQID',
				contentType: mime,
				byteLength: 3,
			});
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			(c.service === 'primary'
				? 'https://rest.nexmo.com'
				: expectedOrigins[c.service as keyof typeof expectedOrigins]) +
				c.path.replace('~account~', apiId).replace('~app~', applicationId),
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		if (c.scheme === 'jwt') {
			const token = h.get('Authorization')!;
			const [a, b, s] = token.slice(7).split('.');
			expect(token.startsWith('Bearer ')).toBe(true);
			expect(
				JSON.parse(Buffer.from(b!, 'base64url').toString()).application_id,
			).toBe(applicationId);
			expect(
				verify(
					'RSA-SHA256',
					Buffer.from(a + '.' + b),
					pair.publicKey,
					Buffer.from(s!, 'base64url'),
				),
			).toBe(true);
		} else
			expect(h.get('Authorization')).toBe(
				'Basic ' + Buffer.from(apiId + ':' + key).toString('base64'),
			);
		if (c.id === 'video.createSession') {
			expect(String(init?.body)).toBe('archiveMode=manual');
			expect(url.search).toBe('');
			expect(h.get('Content-Type')).toBe('application/x-www-form-urlencoded');
		} else if (c.service === 'primary') {
			const expected = Object.entries(c.args).map(([k, v]) => [k, String(v)]);
			expect([...url.searchParams]).toEqual(c.method === 'GET' ? expected : []);
			expect([...new URLSearchParams(String(init?.body ?? ''))].sort()).toEqual(
				c.method === 'POST' ? expected.sort() : [],
			);
		} else {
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
		}
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response(mime ? null : 'invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'account.balance') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_api_id: async () => null,
		get_application_id: async () => null,
		get_private_key: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({
		key: saved,
		apiId,
		applicationId,
		privateKey,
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
it('updates one callback without sending undefined fields', async () => {
	const c = cases.find((x) => x.id === 'account.update')!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, {
		moCallBackUrl: 'https://example.org/inbox',
		drCallBackUrl: undefined,
	});
	expect(
		Object.fromEntries(
			new URLSearchParams(String(mock.mock.calls[0]![1]?.body)),
		),
	).toEqual({ moCallBackUrl: 'https://example.org/inbox' });
	expect(
		endpointSchemas['numbers.update'].input.safeParse({
			country: 'GB',
			msisdn: '447700900000',
			app_id: 'app-1',
		}).success,
	).toBe(true);
});
it('clears callbacks with an empty string', async () => {
	const clear: [Id, Record<string, string>, string][] = [
		['account.update', { moCallBackUrl: '' }, 'moCallBackUrl='],
		['account.update', { drCallBackUrl: '' }, 'drCallBackUrl='],
		[
			'numbers.update',
			{ country: 'GB', msisdn: '447700900000', moHttpUrl: '' },
			'country=GB&msisdn=447700900000&moHttpUrl=',
		],
	];
	for (const [id, args, body] of clear) {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, 200));
		await call(id, args);
		expect(String(mock.mock.calls.at(-1)![1]?.body)).toBe(body);
	}
	expect(endpointSchemas['account.update'].input.safeParse({}).success).toBe(
		false,
	);
	expect(
		endpointSchemas['numbers.update'].input.safeParse({
			country: 'GB',
			msisdn: '447700900000',
		}).success,
	).toBe(false);
});
it('accepts a video connector receipt and a single ID or name', () => {
	expect(
		endpointSchemas['video.connect'].output.safeParse({
			id: 'connector',
			connectionId: 'call',
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['applications.getUser'].input.safeParse({ id: 'user' })
			.success,
	).toBe(true);
});
const vendorCases: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'vendor-samples.json'), 'utf8'),
);
it.each(vendorCases)(
	'checks the documented %s shape through transport',
	async (id, value) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(reply(value, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>(['numbers.list', 'numbers.search']);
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
	const c = cases.find((x) => x.id === 'applications.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, id: 'part%?#' });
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
		await createIntegrationAndAccount(db, 'vonage');
		const account = createCorsair({
			plugins: [vonage()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).vonage;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_api_id(apiId);
		await account.keys.set_application_id(applicationId);
		await account.keys.set_private_key(privateKey);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.account.balance({})).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [vonage({ key: bad, apiId, applicationId, privateKey })],
	}).vonage;
	const error = await account.api.account.balance({}).catch((e: unknown) => e);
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
	const c = cases.find((v) => v.id === 'account.balance')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});

it('R8 uses an application JWT to update a message', async () => {
	const c = cases.find((x) => x.id === 'messages.update')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, c.args);
	expect(
		new Headers(mock.mock.calls[0]![1]?.headers).get('Authorization'),
	).toMatch(/^Bearer /);
});
it.each(['numbers.list', 'numbers.search'] as const)(
	'R8 accepts an empty %s',
	async (id) => {
		mock.mockResolvedValueOnce(reply({}, 200));
		expect(await call(id, cases.find((x) => x.id === id)!.args)).toEqual({});
	},
);
it('R8 keeps subaccount identifiers and returns a new secret only once', async () => {
	for (const id of [
		'subaccounts.createSubAccount',
		'subaccounts.retrieveSubaccount',
	] as const) {
		const c = cases.find((x) => x.id === id)!;
		const data = {
			...(c.response as object),
			api_key: 'child',
			primary_account_api_key: 'parent',
			secret: 'once',
		};
		mock.mockResolvedValueOnce(reply(data, 200));
		const answer = await call(id, c.args);
		expect(answer).toMatchObject({
			api_key: 'child',
			primary_account_api_key: 'parent',
		});
		if (id === 'subaccounts.createSubAccount')
			expect(answer).toHaveProperty('secret', 'once');
		else expect(answer).not.toHaveProperty('secret');
	}
});
it('R8 leaves cellular redirects to the mobile device', () =>
	expect(Object.keys(endpointMeta)).not.toContain('verify.silentAuthCheck'));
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

import { match } from './webhooks';

it('leaves other apps’ requests alone', () => {
	expect(
		match({
			headers: { 'content-type': 'application/json' },
			body: { request_id: 'other' },
		}),
	).toBe(false);
});
it.each([43, 44, 45])(
	'keeps paid partial insight status %i',
	async (status) => {
		const c = cases.find((x) => x.id === 'insight.getAdvanced')!;
		mock.mockResolvedValueOnce(
			reply({ ...(c.response as object), status, request_price: '0.03' }, 200),
		);
		expect(await call(c.id, c.args)).toMatchObject({
			status,
			request_price: '0.03',
		});
	},
);
it('keeps custom event content and user fields', async () => {
	const c = cases.find((x) => x.id === 'conversations.getEvent')!;
	const body = { pin: '9', headers: customerFields };
	mock.mockResolvedValueOnce(reply({ ...(c.response as object), body }, 200));
	expect(await call(c.id, c.args)).toMatchObject({ body });
});
it('shows a Verify error fragment without the full address', async () => {
	const c = cases.find((x) => x.id === 'verify.checkCode')!;
	mock.mockResolvedValueOnce(
		reply({ type: 'https://example.org/verify#wrong-code' }, 400),
	);
	await expect(call(c.id, c.args)).rejects.toThrow('wrong-code');
});

// Provider JSON examples supply the body. The route fixture supplies path and query arguments.
const requests: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)('accepts the documented %s request %#', (id, body) => {
	const c = cases.find((x) => x.id === id)!;
	expect(endpointSchemas[id].input.parse({ ...c.args, body })).toBeDefined();
});
