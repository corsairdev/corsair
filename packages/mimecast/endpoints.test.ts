// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { mimecast } from './index';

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

const multipart = new Set<string>([]);
const binaryDownloads = new Set<string>([
	'authz.getRolesExport',
	'authz.getRolesPrincipalsExport',
	'authz.getPrincipalsExport',
	'dmarcReports.downloadForensicReport',
	'ttp.getFeed',
]);
const binaryUploads = new Set<string>(['file.upload', 'user.importUsers']);
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = mimecast({
	key,
	clientId: 'test-app',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).mimecast.api;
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
const token = randomBytes(20).toString('hex');
const issuer = jest.fn(async (_url: string, _init?: RequestInit) =>
	Response.json({ access_token: token, expires_in: 3600 }),
);
const transport = jest
	.spyOn(globalThis, 'fetch')
	.mockImplementation((url, init) =>
		String(url).endsWith('/oauth/token')
			? issuer(String(url), init)
			: mock(url, init),
	);
const mock = jest
	.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>()
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => transport.mockRestore());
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
		mock.mockResolvedValueOnce(
			binaryDownloads.has(c.id)
				? new Response('test', {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.services.mimecast.com' + c.path,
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
		if (multipart.has(c.id)) {
			const form = init?.body;
			if (!(form instanceof FormData))
				throw new Error('Missing multipart body');
			const expected = c.args.body as Record<string, unknown>;
			for (const [name, input] of Object.entries(expected)) {
				const values = form.getAll(name);
				const items = Array.isArray(input) ? input : [input];
				expect(values).toHaveLength(items.length);
				for (const [idx, v] of values.entries()) {
					const item = items[idx];
					if (typeof v === 'string')
						expect(v).toBe(
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					else if (item && typeof item === 'object' && 'base64' in item)
						expect(Buffer.from(await v.arrayBuffer()).toString('base64')).toBe(
							item.base64,
						);
					else
						expect({
							fileName: v.name,
							contentType: v.type,
							contentBase64: Buffer.from(await v.arrayBuffer()).toString(
								'base64',
							),
						}).toEqual(item);
				}
			}
		} else if (binaryUploads.has(c.id)) {
			expect(Buffer.isBuffer(init?.body)).toBe(true);
			if (c.id === 'user.importUsers') {
				expect(String(init?.body)).toBe('name\n');
				expect(JSON.parse(new Headers(init?.headers).get('x-mc-arg')!)).toEqual(
					{
						data: [{ fileType: 'csv', groupId: 'example', clearGroup: false }],
					},
				);
			} else expect(String(init?.body)).toBe('test');
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.args.body,
			);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + token);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(
			new Response(binaryDownloads.has(c.id) ? '' : 'invalid JSON'),
		);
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
	const resolve = (s: object, keys?: object, op = 'account.get') =>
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
				get_client_id: async () => null,
			}),
		),
	).toEqual({ key: saved, clientId: 'test-app' });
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
it.each([301, 403, 429, 500])(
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
	mock.mockResolvedValueOnce(Response.json({ data: [], fail: [] }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mimecast');
		const { mimecast: account } = createCorsair({
			plugins: [mimecast()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id('test-app');
		const result = await account.api.account.get({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('rejects a 200 response with an embedded failure and never returns its content', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ data: [], fail: [{ errors: [{ message: key }] }] }),
	);
	const failure = await api.account.get({}).catch((e: unknown) => e);
	expect(failure).toBeInstanceOf(Error);
	expect(String(failure)).not.toContain(key);
});

it('relays the provider failure code alone', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [],
			fail: [{ errors: [{ code: 'err_permissions', message: key }] }],
		}),
	);
	const failure = await api.account.get({}).catch((e: unknown) => e);
	expect(String(failure)).toContain('err_permissions');
	expect(String(failure)).not.toContain(key);
});

import { errorHandlers } from './error-handlers';

it('retries throttled POST reads but never resends a held message release', async () => {
	for (const id of ['account.get', 'gateway.release'] as const) {
		const error = new ApiError(
			{ method: 'POST', url: id },
			{
				status: 429,
				ok: false,
				statusText: 'Rate limit',
				url: id,
				body: undefined,
			},
			'Throttled',
			{ retryAfter: 2000 },
		);
		expect((await errorHandlers.RATE_LIMIT.handler(error)).maxRetries).toBe(
			id === 'account.get' ? 3 : 0,
		);
	}
});
it('removes customer support credentials but keeps the account name', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			data: [{ accountName: 'Acme', passphrase: key, supportCode: key }],
			fail: [],
		}),
	);
	expect(await api.account.get({})).toEqual({
		data: [{ accountName: 'Acme' }],
		fail: [],
	});
});

it('uses the actual connector id and accepts the complete DMARC preset', () => {
	expect(
		endpointSchemas['connector.getConnector'].input.safeParse({
			connector_id: 'example',
		}).success,
	).toBe(true);
	const presets = cases.filter(
		(x) =>
			x.path.includes('/dmarc-policy-preset') &&
			['POST', 'PUT'].includes(x.method),
	);
	expect(presets.length).toBeGreaterThan(0);
	for (const c of presets) {
		expect(
			endpointSchemas[c.id].input.safeParse({
				...c.args,
				body: { version: 'v1', policy: 'none', name: 'Example' },
			}).success,
		).toBe(true);
	}
});

it('preserves partial mail delivery and only reports failed IDs and codes', async () => {
	for (const id of ['gateway.release', 'gateway.reject'] as const) {
		const data = [{ id: 'ok' }];
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json({
				data,
				fail: [
					{
						key:
							id === 'gateway.release'
								? { id: 'blocked' }
								: { ids: ['blocked'] },
						errors: [{ code: 'denied', message: key }],
					},
				],
			}),
		);
		expect(await call(id, c.args)).toEqual({
			data,
			fail: [{ ids: ['blocked'], codes: ['denied'] }],
		});
	}
});
it('checks the action of DNS verification, archive access and role lookup', () => {
	expect(
		endpointMeta['policyManagement.verifyOutboundDnsAuthentication'].riskLevel,
	).toBe('destructive');
	expect(endpointMeta['dataretention.addMessagesToSmartTag'].riskLevel).toBe(
		'destructive',
	);
	expect(endpointMeta['authz.getRolesForPrincipals'].riskLevel).toBe('read');
});
it('checks import bodies, filter arrays and optional failure lists', () => {
	for (const id of ['user.importUsers', 'user.getImportStatus'] as const)
		expect(endpointSchemas[id].input.safeParse({}).success).toBe(false);
	for (const [id, keys] of [
		['messageFinder.search', ['status', 'route']],
		['dlp.getLogs', ['actions', 'routes']],
		['ttp.getImpersonationLogs', ['actions', 'identifiers']],
	] as const) {
		const c = cases.find((c) => c.id === id)!;
		for (const field of keys) {
			const args = JSON.parse(JSON.stringify(c.args));
			args.body.data[0][field] = [];
			expect(endpointSchemas[id].input.safeParse(args).success).toBe(true);
		}
	}
	expect(
		endpointSchemas['attribute.findAttributeTypes'].output.safeParse({
			data: { attributeTypes: [] },
		}).success,
	).toBe(true);
});

it('accepts numeric DNS TTLs and preserves DMARC null filters', () => {
	const data = { record: { ttl: 86400 } };
	expect(
		endpointSchemas['dmarcDelegatedDomains.getDmarcDefinition'].output.parse(
			data,
		),
	).toEqual(data);
	const body = {
		timestampRangeStartsAt: '2026-01-01T00:00:00Z',
		timestampRangeEndsAt: null,
		searchClause: null,
	};
	expect(
		endpointSchemas['dmarcReports.queryReports'].input.safeParse({
			id: 'example',
			body,
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['gateway.reject'].input.safeParse({
			body: { data: [{ ids: [''] }] },
		}).success,
	).toBe(false);
});

// Successful list shapes follow https://developer.services.mimecast.com/api-overview
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'directory.findGroups',
		'user.findDelegateUsers',
		'remediation.findIncidents',
		'gateway.findProcessingMessages',
		'gateway.findHeldMessages',
		'messageFinder.search',
		'journaling.listServices',
		'ttp.listManagedUrls',
		'policyManagement.listGreylistingPolicies',
		'policyManagement.listDeliveryRoutePolicies',
		'policyManagement.listDeliveryRouteDefinitions',
		'policyManagement.listAntiSpoofingPolicies',
		'policyManagement.listAntiSpoofingBypassPolicies',
		'policyManagement.listDnsAuthenticationOutboundDefinitions',
		'policyManagement.listDnsAuthenticationOutboundPolicies',
		'policyManagement.listBlockedSendersPolicies',
		'archive.search',
		'dataretention.searchMessagesInSmartTag',
		'ttp.searchHash',
		'attribute.findAttributeTypes',
		'authz.listRoles',
		'authz.listRolesPrincipals',
		'directory.listGroups',
		'directory.listGroupMembers',
		'domain.listExternalDomains',
		'domain.listPendingDomains',
		'domain.listInternalDomains',
		'threats.listEvents',
		'threatReporting.listThreatReports',
		'threatReporting.listReportedEmails',
		'threatReporting.listSubscriptions',
		'humanRisk.searchIndividuals',
		'connector.listConnectors',
		'role.listRoles',
		'dmarcTasks.getAllTasks',
		'dmarcDomainGroups.listDomainGroups',
		'dmarcDetectedDomains.listAutoDetectedDomains',
		'dmarcNotifications.listNotifications',
		'dmarcReports.queryReports',
		'dmarcUsers.getAllUserDetails',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['gateway.release', 'account.get'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'gateway.release',
		);
	}
});
// https://developer.services.mimecast.com/docs/threatmanagement/1/overview
it.each([
	['csv', 'text/csv', 'date|type|value'],
	['stix', 'application/json', '{"type":"bundle","objects":[]}'],
	['csv', 'application/zip', 'PK\\x03\\x04'],
])('returns %s feeds as files (%s)', async (fileType, contentType, bytes) => {
	mock.mockResolvedValueOnce(
		new Response(bytes, { headers: { 'Content-Type': contentType } }),
	);
	expect(
		await call('ttp.getFeed', {
			body: {
				data: [{ fileType, compress: contentType === 'application/zip' }],
			},
		}),
	).toMatchObject({
		contentType,
		contentBase64: Buffer.from(bytes).toString('base64'),
	});
});
// https://developer.services.mimecast.com/docs/directory/1/overview
it('requires a member type in both group member variants', () => {
	const add = endpointSchemas['directory.addGroupMembers'].input;
	const remove = endpointSchemas['directory.deleteGroupMembers'].input;
	const group = (member: object) => ({
		groupId: 'group',
		body: { members: [member] },
	});
	expect(add.safeParse(group({ value: 'a@example.org' })).success).toBe(false);
	expect(
		add.safeParse(
			group({
				memberType: 'address',
				value: 'a@example.org',
				notes: 'Example',
			}),
		).success,
	).toBe(true);
	expect(
		add.safeParse(group({ memberType: 'domain', memberId: 'id' })).success,
	).toBe(true);
	expect(
		remove.safeParse(group({ memberType: 'domain', all: true })).success,
	).toBe(true);
	expect(remove.safeParse(group({ memberId: 'id' })).success).toBe(false);
	expect(
		remove.safeParse(group({ memberType: 'domain', memberId: 'a', all: true }))
			.success,
	).toBe(false);
});
it('maps Excel files to xls and omits retry warnings for rejected reads', async () => {
	const c = cases.find((v) => v.id === 'user.importUsers')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { body: { ...(c.args.body as object), fileType: 'xlsx' } });
	expect(
		JSON.parse(new Headers(mock.mock.calls[0]?.[1]?.headers).get('x-mc-arg')!)
			.data[0].fileType,
	).toBe('xls');
	mock.mockResolvedValueOnce(
		Response.json({ fail: [{ errors: [{ code: 'denied' }] }], data: [] }),
	);
	const error = await api.account.get({}).catch((e: unknown) => e);
	expect(String(error)).toContain('denied');
	expect(String(error)).not.toContain('retrying');
});
it('posts an encoded client grant once and rejects application failures', async () => {
	const account = createCorsair({
		plugins: [mimecast({ key, clientId: 'second' })],
	}).mimecast;
	issuer.mockClear();
	for (let i = 0; i < 2; i++) {
		mock.mockResolvedValueOnce(
			Response.json({ data: [], fail: [{ errors: [{ message: key }] }] }),
		);
		await expect(account.api.account.get({})).rejects.toThrow(
			'no successful items',
		);
	}
	expect(issuer).toHaveBeenCalledTimes(1);
	expect(issuer.mock.calls[0]![0]).toBe(
		'https://api.services.mimecast.com/oauth/token',
	);
	expect(
		Object.fromEntries(
			new URLSearchParams(String(issuer.mock.calls[0]![1]?.body)),
		),
	).toEqual({
		client_id: 'second',
		client_secret: key,
		grant_type: 'client_credentials',
	});
});
it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'email.updateGatewayDetails')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'dmarcReports.getResult')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, handle: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [mimecast({ key: invalid, clientId: 'test-app' })],
	}).mimecast;
	const error = await client.api.account.get({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('retries a rejected grant once, then lets a second 401 through', async () => {
	const client = createCorsair({
		plugins: [mimecast({ key, clientId: 'retry' })],
	}).mimecast;
	const get = () => client.api.account.get({});
	const ok = () => Response.json({ data: [], fail: [] });
	const refused = () => new Response(null, { status: 401 });
	issuer.mockClear();
	mock.mockResolvedValueOnce(ok()).mockResolvedValueOnce(ok());
	await Promise.all([get(), get()]);
	expect(issuer).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(refused()).mockResolvedValueOnce(ok());
	await get();
	expect(issuer).toHaveBeenCalledTimes(2);
	mock.mockResolvedValueOnce(refused()).mockResolvedValueOnce(refused());
	await expect(get()).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(6);
	expect(issuer).toHaveBeenCalledTimes(3);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'account.get')!;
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
	const c = cases.find((c) => c.id === 'account.getDashboardNotifications')!;
	const error = await call(c.id, {
		...c.args,
		['body']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('body');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
