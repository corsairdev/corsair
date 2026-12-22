// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { duo } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = duo({
	key,
	integrationKey: 'test-identifier',
	apiHost: 'api-12345678.duosecurity.com',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).duo.api;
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
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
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
		expect(url.origin + url.pathname).toBe(
			'https://api-12345678.duosecurity.com' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);

		const timestamp = h.get('Date');
		expect(Date.parse(timestamp!)).toBeGreaterThan(0);
		const empty = createHash('sha512').digest('hex');
		const canonical = [
			timestamp,
			c.method,
			'api-12345678.duosecurity.com',
			c.path,
			new URL(String(target)).search.slice(1),
			init?.body
				? createHash('sha512').update(String(init.body)).digest('hex')
				: empty,
			empty,
		].join('\n');
		const digest = createHmac('sha512', key).update(canonical).digest('hex');
		expect(h.get('Authorization')).toBe(
			'Basic ' + Buffer.from('test-identifier:' + digest).toString('base64'),
		);

		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));

			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'info.getSummary') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_integration_key: async () => null,
				get_api_host: async () => null,
			}),
		),
	).toEqual({
		key: saved,
		integrationKey: 'test-identifier',
		apiHost: 'api-12345678.duosecurity.com',
	});
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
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

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ stat: 'OK', response: { admin_count: 1 } }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'duo');
		const { duo: account } = createCorsair({
			plugins: [duo()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_integration_key('test-identifier');
		await account.keys.set_api_host('api-12345678.duosecurity.com');
		const result = await account.api.info.getSummary({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

import { createHash, createHmac } from 'node:crypto';

it('refuses lookalike hosts and signs the sorted, percent-encoded query', async () => {
	const lookup = (apiHost: string) =>
		createCorsair({
			plugins: [duo({ key, apiHost, integrationKey: 'test-identifier' })],
		}).duo.api.users.list({ username: 'A B+', limit: 1 });
	await expect(
		lookup('https://api-12345678.duosecurity.com.example.org'),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ stat: 'OK', response: [] }));
	await lookup('https://api-12345678.duosecurity.com/admin');
	expect(mock.mock.calls[0]![0]).toBe(
		'https://api-12345678.duosecurity.com/admin/v1/users?limit=1&username=A%20B%2B',
	);
});

it('does not return activation links, codes or secret keys in administrator results', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			stat: 'OK',
			response: {
				code: key,
				activation_url: key,
				skey: key,
				secret_key: key,
				admin_id: 'admin',
			},
		}),
	);
	expect(
		await api.admins.create({
			body: { email: 'example@example.org', name: 'Example' },
		}),
	).toEqual({ stat: 'OK', response: { admin_id: 'admin' } });
});

it('signs the POST bytes in the Duo v5 reference vector', async () => {
	const date = 'Tue, 21 Aug 2012 17:29:18 -0000';
	const clock = jest.spyOn(Date.prototype, 'toUTCString').mockReturnValue(date);
	try {
		const client = createCorsair({
			plugins: [
				duo({
					key,
					integrationKey: 'test',
					apiHost: 'api-xxxxxxxx.duosecurity.com',
					permissions: { mode: 'open' },
				}),
			],
		}).duo;
		mock.mockResolvedValueOnce(
			Response.json({ stat: 'OK', response: { user_id: 'example' } }),
		);
		await client.api.users.create({
			body: { realname: 'First Last', username: 'root' },
		});
		const req = mock.mock.calls[0]![1]!;
		expect(req.body).toBe('{"realname":"First Last","username":"root"}');
		const canonical = [
			date,
			'POST',
			'api-xxxxxxxx.duosecurity.com',
			'/admin/v1/users',
			'',
			'90a87eddaf3152f88132bc650b48eba1d1a1853a780c072303cec3d4f85631a0c5ef03d8c14d805af3212b4e5b7c82420970fc2e380ad91e1283028e7c476150',
			createHash('sha512').digest('hex'),
		].join('\n');
		expect(new Headers(req.headers).get('Authorization')).toBe(
			'Basic ' +
				Buffer.from(
					'test:' + createHmac('sha512', key).update(canonical).digest('hex'),
				).toString('base64'),
		);
	} finally {
		clock.mockRestore();
	}
});
it('preserves device and password status metadata on federal accounts', async () => {
	const client = createCorsair({
		plugins: [
			duo({
				key,
				integrationKey: 'test',
				apiHost: 'https://api-12345678.duofederal.com/admin?tab=x#view',
			}),
		],
	}).duo;
	mock.mockResolvedValueOnce(
		Response.json({
			stat: 'OK',
			response: {
				user_id: '1',
				has_password: true,
				webauthncredentials: [],
				skey: key,
			},
		}),
	);
	expect(await client.api.users.get({ user_id: '1' })).toMatchObject({
		response: { has_password: true, webauthncredentials: [] },
	});
	expect(mock.mock.calls[0]![0]).toBe(
		'https://api-12345678.duofederal.com/admin/v1/users/1',
	);
});

it('preserves named Duo custom attributes', async () => {
	const custom_attributes = { code: 'label', password: 'named property' };
	mock.mockResolvedValueOnce(
		Response.json({
			stat: 'OK',
			response: { user_id: '1', custom_attributes },
		}),
	);
	expect(await api.users.get({ user_id: '1' })).toMatchObject({
		response: { custom_attributes },
	});
});
it('rejects invalid quarantine and Passport settings', () => {
	expect(
		endpointSchemas['phones.setQuarantineStatus'].input.safeParse({
			phone_id: '1',
			body: { quarantine_status: 'unknown' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['passport.updateConfig'].input.safeParse({
			body: {
				enabled_status: 'enabled',
				enabled_groups: 'all',
				custom_supported_browsers: 'example',
			},
		}).success,
	).toBe(false);
});
it('drops the bare one-time enrollment response', async () => {
	const c = cases.find((c) => c.id === 'users.enroll')!;
	mock.mockResolvedValueOnce(Response.json({ stat: 'OK', response: key }));
	expect(await call(c.id, c.args)).toEqual({ stat: 'OK', response: '' });
});
it('emails invitations and never returns the activation material', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			stat: 'OK',
			response: {
				admin_activation_id: 'a',
				link: 'https://admin-abcd1234.duosecurity.com/activation/' + key,
				message: 'Activate: ' + key,
				code: key,
			},
		}),
	);
	expect(
		await api.admins.invite({ body: { email: 'admin@example.org' } }),
	).toEqual({ stat: 'OK', response: { admin_activation_id: 'a' } });
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body)).send_email).toBe(1);
	expect(
		endpointSchemas['admins.invite'].input.safeParse({
			body: { email: 'admin@example.org', send_email: 0 },
		}).success,
	).toBe(false);
	mock.mockResolvedValueOnce(
		Response.json({
			stat: 'OK',
			response: {
				activation_msg:
					'To activate Duo Mobile: https://m.duosecurity.com/iphone/' + key,
				installation_msg: 'Download Duo Mobile',
			},
		}),
	);
	expect(
		await api.phones.sendSmsActivation({ phone_id: '1', body: {} }),
	).toEqual({
		stat: 'OK',
		response: { installation_msg: 'Download Duo Mobile' },
	});
});
it('only exposes the new integration secret on create', async () => {
	for (const id of ['integrations.create', 'integrations.get'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json({
				stat: 'OK',
				response: { name: 'Example', secret_key: key },
			}),
		);
		expect(JSON.stringify(await call(id, c.args)).includes(key)).toBe(
			id === 'integrations.create',
		);
	}
});
it('keeps live branding gated and accepts a phone extension', async () => {
	expect(endpointMeta['branding.setCustomMessaging'].riskLevel).toBe(
		'destructive',
	);
	expect(
		endpointSchemas['branding.setCustomMessaging'].input.safeParse({
			body: { help_links: 'support' },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['users.trashMany'].input.safeParse({
			body: { user_id_list: 'all' },
		}).success,
	).toBe(false);
	mock.mockResolvedValueOnce(Response.json({ stat: 'OK', response: [] }));
	await api.phones.list({ number: '5551234', extension: '23' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('extension=23');
});

it.each(['policies.create', 'policies.update'] as const)(
	'sends structured policy assignments to %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		const body = {
			...(c.args.body as object),
			apply_to_user_groups: { apply_user_group_list: ['group'] },
			apply_to_apps: { affect_all_apps: 'inactive', apply_list: ['app'] },
			apply_to_groups_in_apps: {
				apply_group_policies_list: [
					{ app_integration_key: 'app', group_id_list: ['group'] },
				],
			},
			...(id === 'policies.update'
				? { sections_to_delete: ['remembered_devices'] }
				: {}),
		};
		mock.mockResolvedValueOnce(Response.json(c.response));
		await call(id, { ...c.args, body });
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(body);
	},
);
it('sends deletion-only changes to multiple policies', async () => {
	const c = cases.find((c) => c.id === 'policies.updateMany')!;
	const body = {
		policies_to_update: { edit_list: ['one'] },
		policy_changes: { sections_to_delete: ['remembered_devices'] },
	};
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { body });
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(body);
});
it.each(['integrations.create', 'integrations.update'] as const)(
	'accepts nested SSO settings in %s',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		const sso = {
			saml_config: {
				entity_id: 'https://example.org',
				acs_urls: [{ url: 'https://example.org/acs' }],
				sign_response: true,
				sign_assertion: true,
				nameid_attribute: 'mail',
				nameid_format: 'emailAddress',
			},
		};
		const body = { ...(c.args.body as object), sso };
		mock.mockResolvedValueOnce(Response.json(c.response));
		await call(id, { ...c.args, body });
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body)).sso).toEqual(sso);
		expect(
			endpointSchemas[id].input.safeParse({
				...c.args,
				body: { ...body, sso: '{}' },
			}).success,
		).toBe(false);
	},
);

it('preserves a Duo application error code but omits verbose details', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			stat: 'FAIL',
			code: 40002,
			message: 'not available ' + key,
		}),
	);
	const error = await api.users.list({}).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	expect(String(error)).toContain('40002');
	expect(String(error)).not.toContain(key);
});
// Successful list shapes follow https://duo.com/docs/adminapi
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'users.list',
		'users.listGroups',
		'users.listPhones',
		'groups.list',
		'groups.listUsers',
		'phones.list',
		'endpoints.list',
		'registeredDevices.list',
		'registeredDevices.listBlocked',
		'admins.list',
		'administrativeUnits.list',
		'users.listTokens',
		'users.listWebAuthnCredentials',
		'users.listDesktopAuthenticators',
		'users.listDirectorySyncs',
		'tokens.list',
		'desktopAuthenticators.list',
		'desktopAuthenticators.listSharedDeviceAuth',
		'integrations.list',
		'policies.list',
		'agentClasses.list',
		'agentInstances.list',
		'agentClasses.listAgentInstances',
		'agentClientInstances.list',
		'agentClasses.listAgentClientInstances',
		'nonHumanIdentities.list',
		'admins.listActivations',
		'adminRoles.list',
		'trustMonitor.listEvents',
		'admins.listExternalPasswordStatus',
		'webauthnCredentials.list',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['admins.invite', 'info.getSummary'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'admins.invite',
		);
	}
});
// https://duo.com/docs/adminapi
it.each([
	'integrations.create',
	'integrations.update',
	'branding.saveDraft',
] as const)('sends comma-separated identifiers on %s', async (id) => {
	const c = cases.find((v) => v.id === id)!;
	const field = id === 'branding.saveDraft' ? 'user_ids' : 'groups_allowed';
	for (const value of [
		['alpha', 'beta'],
		'alpha,beta',
		...(field === 'groups_allowed' ? [''] : []),
	]) {
		mock.mockResolvedValueOnce(Response.json(c.response));
		await call(id, {
			...c.args,
			body: { ...(c.args.body as object), [field]: value },
		});
		expect(JSON.parse(String(mock.mock.calls.at(-1)?.[1]?.body))[field]).toBe(
			Array.isArray(value) ? value.join(',') : value,
		);
	}
});
it('refuses secret rotation and accepts text Trust Monitor offsets', () => {
	expect(
		endpointSchemas['integrations.update'].input.safeParse({
			integration_key: 'key',
			body: { reset_secret_key: true },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['trustMonitor.listEvents'].input.safeParse({
			mintime: 1,
			maxtime: 2,
			offset: '31229',
		}).success,
	).toBe(true);
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'users.list')!;
	const wire = { ...(c.response as object), more: { count: 123, skey: key } };
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'endpoints.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, epkey: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [
			duo({
				key: invalid,
				integrationKey: 'test-identifier',
				apiHost: 'api-12345678.duosecurity.com',
			}),
		],
	}).duo;
	const error = await client.api.info.getSummary({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'info.getSummary')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			skey: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'info.getSummary')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'users.get')!;
	const error = await call(c.id, {
		...c.args,
		['user_id']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('user_id');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
