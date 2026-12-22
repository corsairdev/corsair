import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { keycloak } from './index';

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
const settings = {
	baseUrl: 'https://login.example/auth/admin/master/console/',
	realm: 'master',
	clientId: 'reports',
};
const plugin = keycloak({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).keycloak.api;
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
	grant();
	mock.mockResolvedValueOnce(reply(c));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://login.example/auth' + c.path);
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
	if (c.encoding === 'multipart') {
		expect(init?.body).toBeInstanceOf(FormData);
		expect((init?.body as FormData).has('keystoreFormat')).toBe(true);
		const file = (init?.body as FormData).get('file') as File;
		expect({
			file: {
				filename: file.name,
				base64: Buffer.from(await file.arrayBuffer()).toString('base64'),
			},
			keystoreFormat: (init?.body as FormData).get('keystoreFormat'),
		}).toEqual(
			c.form
				? Object.fromEntries(
						Object.entries(c.args.body as object).map(([k, v]) => [
							k,
							String(v),
						]),
					)
				: c.args.body,
		);
	} else
		expect(
			init?.body
				? ['xml', 'text', 'description'].includes(c.encoding)
					? init.body
					: c.form
						? Object.fromEntries(new URLSearchParams(String(init.body)))
						: JSON.parse(String(init.body))
				: undefined,
		).toEqual(
			c.form
				? Object.fromEntries(
						Object.entries(c.args.body as object).map(([k, v]) => [
							k,
							String(v),
						]),
					)
				: c.args.body,
		);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer ' + access,
	);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

	grant();
	mock.mockResolvedValueOnce(
		new Response(
			c.reply === 'text'
				? '<html>login</html>'
				: ['textFile', 'binary'].includes(c.reply)
					? null
					: 'broken',
		),
	);
	if (c.id === 'localization.getTranslation')
		expect(await call(c.id, c.args)).toBe('<html>login</html>');
	else await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_client_id: async () => null,
		get_realm: async () => null,
		get_base_url: async () => null,
	};
	expect(JSON.parse(await resolve(scope, keys))).toEqual({
		...settings,
		key: saved,
		scope: 'default',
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
		grant();
		if (status === 401) {
			mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
			grant();
		}
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const err = await call(c.id, c.args).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(err)).not.toContain(key);
		expect(
			mock.mock.calls.filter(([target]) => String(target).includes(c.path)),
		).toHaveLength(status === 401 ? 2 : 1);
	},
);
const access = randomBytes(30).toString('hex');
function grant(seconds = 1) {
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				access_token: access,
				expires_in: seconds,
				token_type: 'Bearer',
			}),
		),
	);
}
it('exchanges credentials once, reuses the grant and drops it after rejection', async () => {
	const c = cases[0]!;
	grant(180);
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, c.args);
	const [target, init] = mock.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://login.example/auth/realms/master/protocol/openid-connect/token',
	);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		grant_type: 'client_credentials',
		client_id: settings.clientId,
		client_secret: key,
	});
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));

	grant();
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(5);
});

it.each(['http://outside.example', 'https://name@host'])(
	'refuses %s before transport',
	async (baseUrl) => {
		const account = createCorsair({
			plugins: [keycloak({ key, ...settings, baseUrl })],
		}).keycloak;
		await expect(
			account.api.realms.list({ briefRepresentation: true }),
		).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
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
		grant();
		mock.mockResolvedValueOnce(reply({ ...c, response: value }));
		expect(await call(id, c.args)).toBeDefined();
	},
);

it('reads through a temporary stored account and fills missing default fields independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'keycloak');
		const account = createCorsair({
			plugins: [
				keycloak({ key: randomBytes(12).toString('hex'), ...settings }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).keycloak;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		grant();
		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(
			await account.api.realms.list({ briefRepresentation: true }),
		).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + access);
	} finally {
		cleanup();
	}
});

it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of ['', '/admin', '/admin/master/console/']) {
		const base = 'https://example.org/tools';
		const account = createCorsair({
			plugins: [
				keycloak({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).keycloak;
		grant();
		mock.mockResolvedValueOnce(reply(c));
		await account.api.realms.list({ briefRepresentation: true });
		const url = new URL(String(mock.mock.calls.at(-1)![0]));
		expect(url.origin + url.pathname).toBe(base + c.path);
		expect(url.searchParams.has('tab')).toBe(false);
		expect(url.hash).toBe('');
	}
});
it('accepts a documented empty response on a different 2xx status', async () => {
	const c = cases.find((x) => x.reply === 'empty')!;
	grant();
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('reads a nested group', async () => {
	const c = cases.find((x) => x.path.includes('/group-by-path/'))!;
	grant();
	mock.mockResolvedValueOnce(Response.json({ id: 'g' }));
	const result = await call(c.id, { ...c.args, path: 'parent/child' });
	expect(String(mock.mock.calls.at(-1)![0])).toContain(
		'/group-by-path/parent/child',
	);
	expect(result).toMatchObject({ id: 'g' });
});
it('extracts the new object ID without following Location', async () => {
	const c = cases.find((x) => x.reply === 'created')!;
	grant();
	mock.mockResolvedValueOnce(reply(c));
	expect(await call(c.id, c.args)).toEqual({ id: 'new-id' });
	expect(mock).toHaveBeenCalledTimes(2);
});

it('shares a single in-flight exchange across parallel calls', async () => {
	const c = cases[0]!;
	grant();
	mock.mockResolvedValueOnce(reply(c)).mockResolvedValueOnce(reply(c));
	await Promise.all([call(c.id, c.args), call(c.id, c.args)]);
	expect(mock).toHaveBeenCalledTimes(3);
});
it('rejects a malformed issued token before a bearer header is built', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ access_token: key + 'é', expires_in: 120 }),
	);
	const err = await call(cases[0]!.id, cases[0]!.args).catch((e: unknown) => e);
	expect(err).toBeInstanceOf(Error);
	expect(String(err)).not.toContain(key);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	'clients.getAuthzResourceServerPermission',
	'clients.createAuthzResourceServerPermission',
	'clients.getAuthzResourceServerPermissionSearch',
	'clients.getAuthzResourceServerPolicy',
	'clients.createAuthzResourceServerPolicy',
	'clients.getAuthzResourceServerPolicySearch',
	'clients.getAuthzResourceServerResourceSearch',
	'clients.createAuthzResourceServerScope',
	'clients.getAuthzResourceServerScopeSearch',
] as Id[])('%s accepts documented empty success', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	grant();
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(id, c.args)).toBeNull();
});
it('preserves URLs and arbitrary translation keys on locale reads', async () => {
	const c = cases.find((x) => x.id === 'localization.getLocale')!;
	grant();
	mock.mockResolvedValueOnce(
		Response.json({
			help: 'https://help.example/search?key=login',
			inviteLink: 'translation',
		}),
	);
	expect(await call(c.id, c.args)).toEqual({
		help: 'https://help.example/search?key=login',
		inviteLink: 'translation',
	});
});

it('keeps a provider error code and status without echoing its message', async () => {
	const c = cases[0]!;
	grant();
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
	grant();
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
	grant();
	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;
	expect(item).toMatchObject(fields);

	const save = cases.find((x) => x.id === 'realms.create')!;
	const body = { ...(save.args.body as object), displayName: item.description };
	grant();
	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('displayName') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'realms.get')!;
	const error = await call(c.id, {
		...c.args,
		realm: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('realm');
	expect(String(error)).not.toContain(key);
});

it('binds interactive authorization and refresh to the configured realm', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'keycloak');
		const oauth = keycloak({
			authType: 'oauth_2',
			baseUrl: 'https://login.example/auth',
			realm: 'admin',
		});
		expect(oauth.oauthConfig?.authUrl).toBe(
			'https://login.example/auth/realms/admin/protocol/openid-connect/auth',
		);
		const app = createCorsair({
			plugins: [oauth],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.keycloak.issue_new_dek();
		await app.keys.keycloak.set_client_id('admin-client');
		await app.keys.keycloak.set_client_secret(randomBytes(32).toString('hex'));
		await app.keycloak.keys.issue_new_dek();
		await app.keycloak.keys.set_access_token(key);
		await app.keycloak.keys.set_refresh_token(randomBytes(24).toString('hex'));
		mock
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				Response.json({
					access_token: access,
					expires_in: 3600,
					refresh_token: randomBytes(24).toString('hex'),
				}),
			)
			.mockResolvedValueOnce(Response.json([]));
		expect(await app.keycloak.api.realms.list({})).toEqual([]);
		expect(String(mock.mock.calls[1]![0])).toBe(
			'https://login.example/auth/realms/admin/protocol/openid-connect/token',
		);
		expect(
			new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + access);
	} finally {
		cleanup();
	}
});

it('allows the realm to use its host as the default WebAuthn RP ID', () => {
	const input = {
		realm: 'demo',
		body: { webAuthnPolicyRpId: '', webAuthnPolicyPasswordlessRpId: '' },
	};
	expect(endpointSchemas['realms.update'].input.parse(input)).toEqual(input);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'realms.list')!;
	grant();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('warns before retrying a disconnected write', async () => {
	const c = cases.find((v) => v.risk === 'destructive')!;
	grant();
	mock.mockRejectedValueOnce(new Error('Socket disconnected'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
});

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
	grant();
	mock.mockResolvedValueOnce(Response.json(value));
	return call(id, args ?? fixture(id).args);
}
async function saveBody(id: Id, body: object) {
	const c = fixture(id);
	grant();
	mock.mockResolvedValueOnce(reply(c));
	await call(id, { ...c.args, body });
	return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
}

it('removes rotated secrets and private keys from clients while preserving ordinary attributes', async () => {
	const attributes = {
		...customerFields,
		'client.secret.rotated': key,
		'saml.encryption.private.key': key,
	};
	const client = (await receive('clients.get', {
		attributes,
		secret: key,
	})) as { attributes: object };
	expect(client).toEqual({ attributes: customerFields });
	expect(await saveBody('clients.update', client)).toMatchObject({
		attributes: customerFields,
	});
	const invitations = await receive('organizations.listInvitations', [
		{ id: 'invite', inviteLink: key },
	]);
	expect(invitations).toEqual([{ id: 'invite' }]);
});
it('keeps masked SMTP and provider secrets on replacement', async () => {
	const mask = '**********';
	const smtp = (await receive('realms.get', {
		smtpServer: { password: mask, host: 'mail.example' },
	})) as object;
	expect(await saveBody('realms.update', smtp)).toMatchObject({
		smtpServer: { password: mask },
	});
	const provider = (await receive('identityProviders.getInstances', {
		config: { clientSecret: mask },
	})) as object;
	expect(
		await saveBody('identityProviders.updateInstances', provider),
	).toMatchObject({ config: { clientSecret: mask } });
});
it('preserves translations and unmanaged attributes', async () => {
	expect(await receive('localization.getLocale', customerFields)).toEqual(
		customerFields,
	);
	expect(
		await receive('users.getUnmanagedAttributes', { secret: ['x'] }),
	).toEqual({ secret: ['x'] });
});
it('encodes the issuer realm and never echoes the new password on failure', async () => {
	const app = createCorsair({
		plugins: [
			keycloak({
				...settings,
				baseUrl: 'https://login.example/auth/admin',
				realm: 'my realm',
				key,
				permissions: { mode: 'open' },
			}),
		],
	});
	grant();
	mock.mockResolvedValueOnce(Response.json({ message: key }, { status: 400 }));
	const err = await app.keycloak.api.users
		.resetPassword({
			realm: 'my realm',
			'user-id': 'user',
			body: { type: 'password', temporary: true, value: key },
		})
		.catch((e: unknown) => e);
	expect(String(mock.mock.calls[0]![0])).toContain(
		'/auth/realms/my%20realm/protocol/',
	);
	expect(String(err)).not.toContain(key);
	expect(JSON.stringify(err)).not.toContain(key);
});

it('keeps customer-defined fields nested in an editable record', async () => {
	const c = fixture('clients.get');
	expect(
		await receive(c.id, {
			...(c.response as object),
			customerAttributes: customerFields,
		}),
	).toMatchObject({ customerAttributes: customerFields });
});

it.each([
	'groups.listRoleMappings',
	'users.listRoleMappings',
	'organizations.listGroupsRoleMappings',
	'clients.listTestNodesAvailable',
] as const)('accepts an empty %s result', async (id) => {
	expect(await receive(id, {})).toEqual({});
});
it('only returns credential metadata and links it to deletion', async () => {
	const value = await receive('users.listCredentials', [
		{
			id: 'credential',
			type: 'otp',
			secretData: key,
			value: key,
			credentialData: key,
			salt: key,
		},
	]);
	expect(value).toEqual([{ id: 'credential', type: 'otp' }]);
});
it('retains exact vault references when saving credentials', async () => {
	const ref = '$' + '{vault.mail}';
	const realm = (await receive('realms.get', {
		smtpServer: { password: ref },
	})) as object;
	expect(await saveBody('realms.update', realm)).toMatchObject({
		smtpServer: { password: ref },
	});
	const provider = (await receive('identityProviders.getInstances', {
		config: { clientSecret: ref, password: ref + 'other' },
	})) as object;
	expect(
		await saveBody('identityProviders.updateInstances', provider),
	).toMatchObject({ config: { clientSecret: ref } });
	expect(JSON.stringify(provider)).not.toContain('other');
});
it('returns empty and HTML translations and leaves locale keys alone', async () => {
	expect(await receive('localization.getLocale', { error: 'Error' })).toEqual({
		error: 'Error',
	});
	const c = fixture('localization.getTranslation');
	for (const text of ['', '<html>Saved text</html>']) {
		grant();
		mock.mockResolvedValueOnce(new Response(text));
		expect(await call(c.id, c.args)).toBe(text);
	}
});
