// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { namecheap } from './index';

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
const plugin = namecheap({
	key,
	apiUser: 'exampleuser',
	clientIp: '192.0.2.1',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).namecheap.api;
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
	return new Response(status === 204 ? null : String(data), { status });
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
			'https://api.namecheap.com' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(
				routes[c.id].path.matchAll(/\{([\w-]+)\}/g),
				(match) => match[1],
			),
		);
		const commands = {
			'domains.list': 'namecheap.domains.getList',
			'domains.check': 'namecheap.domains.check',
			'domains.get': 'namecheap.domains.getInfo',
			'domains.listTlds': 'namecheap.domains.getTldList',
			'domains.getRegistrarLock': 'namecheap.domains.getRegistrarLock',
			'domains.setRegistrarLock': 'namecheap.domains.setRegistrarLock',
			'domains.renew': 'namecheap.domains.renew',
			'dns.getEmailForwarding': 'namecheap.domains.dns.getEmailForwarding',
			'dns.listNameservers': 'namecheap.domains.dns.getList',
			'dns.getHosts': 'namecheap.domains.dns.getHosts',
			'dns.setDefault': 'namecheap.domains.dns.setDefault',
			'dns.setCustom': 'namecheap.domains.dns.setCustom',
			'dns.setHosts': 'namecheap.domains.dns.setHosts',
			'ns.create': 'namecheap.domains.ns.create',
			'ns.delete': 'namecheap.domains.ns.delete',
			'ns.update': 'namecheap.domains.ns.update',
			'ns.get': 'namecheap.domains.ns.getInfo',
			'transfer.getStatus': 'namecheap.domains.transfer.getStatus',
			'transfer.list': 'namecheap.domains.transfer.getList',
			'users.getBalances': 'namecheap.users.getBalances',
			'domains.create': 'namecheap.domains.create',
			'dns.setEmailForwarding': 'namecheap.domains.dns.setEmailForwarding',
			'domains.getContacts': 'namecheap.domains.getContacts',
			'domains.reactivate': 'namecheap.domains.reactivate',
			'domains.setContacts': 'namecheap.domains.setContacts',
			'transfer.create': 'namecheap.domains.transfer.create',
			'transfer.updateStatus': 'namecheap.domains.transfer.updateStatus',
			'ssl.activate': 'namecheap.ssl.activate',
			'ssl.create': 'namecheap.ssl.create',
			'ssl.editDcvMethod': 'namecheap.ssl.editDCVMethod',
			'ssl.listApproverEmails': 'namecheap.ssl.getApproverEmailList',
			'ssl.get': 'namecheap.ssl.getInfo',
			'ssl.list': 'namecheap.ssl.getList',
			'ssl.parseCsr': 'namecheap.ssl.parseCSR',
			'ssl.purchaseAdditionalSans': 'namecheap.ssl.purchasemoresans',
			'ssl.reissue': 'namecheap.ssl.reissue',
			'ssl.renew': 'namecheap.ssl.renew',
			'ssl.resendApproverEmail': 'namecheap.ssl.resendApproverEmail',
			'ssl.resendFulfillmentEmail': 'namecheap.ssl.resendfulfillmentemail',
			'ssl.revoke': 'namecheap.ssl.revokecertificate',
			'address.create': 'namecheap.users.address.create',
			'address.delete': 'namecheap.users.address.delete',
			'address.get': 'namecheap.users.address.getInfo',
			'address.list': 'namecheap.users.address.getList',
			'address.setDefault': 'namecheap.users.address.setDefault',
			'address.update': 'namecheap.users.address.update',
			'users.getPricing': 'namecheap.users.getPricing',
			'users.update': 'namecheap.users.update',
			'whoisguard.changeEmailAddress':
				'namecheap.whoisguard.changeemailaddress',
			'whoisguard.disable': 'namecheap.whoisguard.disable',
			'whoisguard.enable': 'namecheap.whoisguard.enable',
			'whoisguard.list': 'namecheap.whoisguard.getlist',
		} as const;
		const expected = new URLSearchParams({
			ApiUser: 'exampleuser',
			UserName: 'exampleuser',
			ClientIp: '192.0.2.1',
			Command: commands[c.id],
			ApiKey: key,
		});
		for (const [k, v] of Object.entries(c.args)) {
			if (pathNames.has(k)) continue;
			if (k === 'records' && Array.isArray(v)) {
				v.forEach((r, i) => {
					for (const [n, x] of Object.entries(r))
						expected.set(n + (i + 1), String(x));
				});
			} else expected.set(k, String(v));
		}
		expected.sort();
		expect(url.search).toBe('');
		const actual = new URLSearchParams(String(init?.body));
		actual.sort();
		expect([...actual]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Content-Type')).toBe('application/x-www-form-urlencoded');
		expect(h.get('Authorization')).toBeNull();
		expect(h.get('Accept')).toBe('application/xml');
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'users.getBalances') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toContain(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toContain(
		saved,
	);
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
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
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
it.each([
	'',
	'<ApiResponse Status="OK"/>',
	'<!DOCTYPE root><root/>',
	'<ApiResponse Status="ERROR"><Errors><Error Number="1011102">private</Error></Errors></ApiResponse>',
])('rejects missing or refused command results', async (xml) => {
	mock.mockResolvedValueOnce(new Response(xml));
	await expect(call('users.getBalances', {})).rejects.toThrow();
});
it('requires an explicit mail mode when replacing the zone', async () => {
	const c = cases.find((c) => c.id === 'dns.setHosts')!;
	const payload = {
		SLD: 'example',
		TLD: 'org',
		records: [
			{
				HostName: '@',
				RecordType: 'MX',
				MXPref: 10,
				Address: 'mail.example.org',
			},
		],
	};
	for (const EmailType of [undefined, 'NONE', 'FWD', 'GMAIL', 'MXE'])
		await expect(call(c.id, { ...payload, EmailType })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(new Response(String(c.response)));
	await call(c.id, { ...payload, EmailType: 'MX' });
	const q = new URLSearchParams(String(mock.mock.calls[0]![1]?.body));
	expect(q.get('EmailType')).toBe('MX');
	expect(q.get('MXPref1')).toBe('10');
});

it('combines the stored account key with individual default settings only when allowed', async () => {
	const saved = randomBytes(16).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_api_user: async () => null,
		get_client_ip: async () => null,
	};
	const connect = (selected: boolean) =>
		plugin.keyBuilder!(
			{ keys, tenantId: 'default', hasExplicitAccount: selected } as never,
			'endpoint',
		);
	expect(JSON.parse(await connect(false))).toEqual({
		key: saved,
		apiUser: 'exampleuser',
		clientIp: '192.0.2.1',
	});
	await expect(connect(true)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('rejects a malformed token without exposing its contents', async () => {
	const broken = key + '\ninvalid';
	const e = await Promise.resolve(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => broken },
			} as never,
			'endpoint',
		),
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('sends every replacement email rule and accepts premium and multi-domain fields', async () => {
	const c = cases.find((c) => c.id === 'dns.setEmailForwarding')!;
	mock.mockResolvedValueOnce(new Response(String(c.response)));
	await call(c.id, {
		...c.args,
		additionalRules: [{ MailBox: 'second', ForwardTo: 'admin@example.org' }],
	});
	const query = new URLSearchParams(String(mock.mock.calls[0]![1]?.body));
	expect(query.get('MailBox2')).toBe('second');
	expect(query.get('ForwardTo2')).toBe('admin@example.org');
	expect(
		endpointSchemas['domains.renew'].input.safeParse({
			DomainName: 'example.org',
			Years: 1,
			IsPremiumDomain: true,
			PremiumPrice: '100.00',
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['ssl.editDcvMethod'].input.safeParse({
			CertificateID: '1',
			DNSNames: 'example.org,example.net',
			DCVMethods: 'DNS,DNS',
		}).success,
	).toBe(true);
});

it('distinguishes an explicit clear from an incomplete rule and skips undefined numbers', async () => {
	const c = cases.find((x) => x.id === 'dns.setEmailForwarding')!;
	const domain = { DomainName: 'example.org' };
	await expect(call(c.id, domain)).rejects.toThrow();
	mock.mockResolvedValueOnce(new Response(String(c.response)));
	await call(c.id, { ...domain, clearAll: true });
	const q = new URLSearchParams(String(mock.mock.calls[0]![1]?.body));
	expect(q.has('clearAll')).toBe(false);
	expect(q.has('MailBox1')).toBe(false);
	expect(q.has('ForwardTo1')).toBe(false);
	const h = cases.find((x) => x.id === 'dns.setHosts')!;
	mock.mockResolvedValueOnce(new Response(String(h.response)));
	await call(h.id, {
		SLD: 'example',
		TLD: 'com',
		records: [
			{
				HostName: 'www',
				RecordType: 'A',
				Address: '192.0.2.1',
				TTL: undefined,
				MXPref: undefined,
			},
		],
	});
	const params = new URLSearchParams(String(mock.mock.calls[1]![1]?.body));
	expect(params.has('TTL1')).toBe(false);
	expect(params.has('MXPref1')).toBe(false);
});

it('strips transfer credentials in XML fields', async () => {
	const c = cases.find((item) => item.id === 'domains.get')!;
	mock.mockResolvedValueOnce(
		new Response(
			String(c.response).replace(
				'<DomainGetInfoResult ',
				'<DomainGetInfoResult EPPCode="' + key + '" ',
			),
		),
	);
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it('reports the Namecheap error number even on HTTP 200', async () => {
	mock.mockResolvedValueOnce(
		new Response(
			'<ApiResponse Status="ERROR"><Errors><Error Number="1011102">' +
				key +
				'</Error></Errors></ApiResponse>',
		),
	);
	const failure = await call('users.getBalances', {}).catch(
		(error: unknown) => error,
	);
	expect(failure).toMatchObject({ status: 401 });
	expect(String(failure)).toContain('1011102');
	expect(String(failure)).not.toContain(key);
});

it('preserves a TXT record containing a reset link and a verification template in XML', async () => {
	const content =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const c = cases.find((x) => x.id === 'dns.getHosts')!;
	const save = cases.find((x) => x.id === 'dns.setHosts')!;
	const response = String(c.response).replace(
		/<host [^>]*\/>/,
		'<host Name="@" Type="TXT" Address="' +
			content +
			'">' +
			content +
			'</host>',
	);
	mock
		.mockResolvedValueOnce(new Response(response))
		.mockResolvedValueOnce(new Response(String(save.response)));
	const result = await api.dns.getHosts({ SLD: 'example', TLD: 'com' });
	const host = result.items[0]!.children[0]!;
	expect(host.text).toBe(content);
	expect(host.attributes.Address).toBe(content);
	await call(save.id, {
		...save.args,
		records: [
			{ HostName: '@', RecordType: 'TXT', Address: host.attributes.Address },
		],
	});
	expect(
		new URLSearchParams(String(mock.mock.calls[1]![1]?.body)).get('Address1'),
	).toBe(content);
});

it('retains customer-defined XML fields outside credential paths', async () => {
	const c = cases.find((x) => x.id === 'dns.getHosts')!;
	const xml = String(c.response).replace(
		'<host ',
		'<host secret="one" token="two" authorization="three" webhook_url="four" ',
	);
	mock.mockResolvedValueOnce(new Response(xml));
	const result = await api.dns.getHosts({ SLD: 'example', TLD: 'com' });
	expect(result.items[0]?.children[0]?.attributes).toMatchObject({
		secret: 'one',
		token: 'two',
		authorization: 'three',
		webhook_url: 'four',
	});
});

it('posts company contacts and registry attributes only in the body', async () => {
	const ex = cases.find((x) => x.id === 'domains.setContacts')!;
	mock.mockResolvedValueOnce(reply(ex.response, 200));
	await call(ex.id, {
		...ex.args,
		RegistrantOrganizationName: 'Example Co',
		AdminPhoneExt: '4',
		TechFax: '+1.2025550100',
		AuxBillingAddress2: 'A',
		RegistrantNexus: 'C11',
		RegistrantPurpose: 'P1',
		IdnCode: 'de',
	});
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe('https://api.namecheap.com/xml.response');
	expect(init?.method).toBe('POST');
	const form = new URLSearchParams(String(init?.body));
	expect(form.get('RegistrantOrganizationName')).toBe('Example Co');
	expect(form.get('RegistrantPurpose')).toBe('P1');
	expect(form.get('ApiKey')).toBe(key);
});
it('encodes special transfer codes with the vendor prefix', async () => {
	const ex = cases.find((x) => x.id === 'transfer.create')!;
	mock.mockResolvedValueOnce(reply(ex.response, 200));
	await call(ex.id, { ...ex.args, EPPCode: 'test&+' });
	expect(
		new URLSearchParams(String(mock.mock.calls[0]![1]?.body)).get('EPPCode'),
	).toBe('base64:' + Buffer.from('test&+').toString('base64'));
});
it.each([
	'5050900',
	'5019169',
	'3050900',
	'3031900',
	'3028166',
	'3050511',
	'4023271',
	'4023166',
	'4026312',
])('warns about ambiguous paid XML errors %s', async (code) => {
	const ex = cases.find((x) => x.id === 'domains.create')!;
	mock.mockResolvedValueOnce(
		new Response(
			'<ApiResponse Status="ERROR"><Errors><Error Number="' +
				code +
				'">error</Error></Errors></ApiResponse>',
		),
	);
	await expect(call(ex.id, ex.args)).rejects.toThrow('Check the outcome');
	expect(mock).toHaveBeenCalledTimes(1);
});
it.each(['Registered', 'IsSuccess'])(
	'rejects a false %s in an OK envelope',
	async (field) => {
		const ex = cases.find((x) => x.id === 'domains.create')!;
		mock.mockResolvedValueOnce(
			new Response(
				'<ApiResponse Status="OK"><CommandResponse Type="namecheap.domains.create"><DomainCreateResult ' +
					field +
					'="false"/></CommandResponse></ApiResponse>',
			),
		);
		await expect(call(ex.id, ex.args)).rejects.toBeInstanceOf(ApiError);
	},
);
it('accepts the TTL and MX preference strings returned by getHosts', () => {
	expect(
		endpointSchemas['dns.setHosts'].input.safeParse({
			SLD: 'example',
			TLD: 'org',
			EmailType: 'MX',
			records: [
				{
					HostName: '@',
					RecordType: 'MX',
					Address: 'mail.example.org',
					TTL: '1800',
					MXPref: '10',
				},
			],
		}).success,
	).toBe(true);
});
it('uses the sandbox only when configured', async () => {
	const sandbox = createCorsair({
		plugins: [
			namecheap({
				key,
				apiUser: 'exampleuser',
				clientIp: '192.0.2.1',
				sandbox: true,
			}),
		],
	});
	const ex = cases.find((x) => x.id === 'users.getBalances')!;
	mock.mockResolvedValueOnce(reply(ex.response, 200));
	await sandbox.namecheap.api.users.getBalances({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.sandbox.namecheap.com/xml.response',
	);
});

it.each([
	'domains.create',
	'domains.renew',
	'domains.reactivate',
	'transfer.create',
	'ssl.create',
	'ssl.renew',
	'ssl.purchaseAdditionalSans',
] as const)(
	'preserves %s order evidence and warns on an unconfirmed failure',
	async (id) => {
		const fixture = cases.find((x) => x.id === id)!;
		const field =
			id === 'domains.create'
				? 'Registered'
				: id === 'domains.renew'
					? 'Renew'
					: 'IsSuccess';
		const respond = (attrs: string) =>
			mock.mockResolvedValueOnce(
				new Response(
					String(fixture.response).replace(
						/<([A-Za-z]+Result)\s[^>]*?(\/?)>/,
						'<$1 ' + field + '="false" ' + attrs + '$2>',
					),
				),
			);
		for (const [name, value] of [
			['ChargedAmount', '20.36'],
			['OrderID', '196074'],
			['NonRealTimeDomain', 'true'],
		] as const) {
			respond(name + '="' + value + '"');
			expect(await call(id, fixture.args)).toMatchObject({
				items: [{ attributes: { [name]: value, [field]: 'false' } }],
			});
		}
		respond('ChargedAmount="0.00" OrderID="0" NonRealTimeDomain="false"');
		await expect(call(id, fixture.args)).rejects.toThrow(
			'Check the outcome before retrying.',
		);
	},
);
it.each([
	'dns.setHosts',
	'dns.setCustom',
	'address.update',
	'users.update',
] as const)('keeps a plain failure for unpaid %s', async (id) => {
	const fixture = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(
		new Response(
			String(fixture.response).replace(
				/(IsSuccess|Updated|Success)="true"/i,
				'$1="false"',
			),
		),
	);
	await expect(call(id, fixture.args)).rejects.toThrow(
		new Error('Namecheap rejected ' + id + ' (HTTP 200)'),
	);
});
it('accepts an empty registrant organization and preserves a pending order', async () => {
	const fixture = cases.find((x) => x.id === 'domains.create')!;
	mock.mockResolvedValueOnce(
		new Response(
			String(fixture.response)
				.replace('NonRealTimeDomain="false"', 'NonRealTimeDomain="true"')
				.replace('Registered="true"', 'Registered="false"'),
		),
	);
	expect(
		await call(fixture.id, { ...fixture.args, RegistrantOrganizationName: '' }),
	).toMatchObject({
		items: [
			{
				attributes: {
					Registered: 'false',
					NonRealTimeDomain: 'true',
					ChargedAmount: '10.87',
					OrderID: '987654',
				},
			},
		],
	});
	expect(
		new URLSearchParams(String(mock.mock.calls[0]![1]?.body)).get(
			'RegistrantOrganizationName',
		),
	).toBe('');
});
it('distinguishes a missing list result from an empty one', async () => {
	const xml = (inner: string) =>
		new Response(
			'<ApiResponse Status="OK"><CommandResponse Type="namecheap.domains.getList">' +
				inner +
				'</CommandResponse></ApiResponse>',
		);
	mock
		.mockResolvedValueOnce(xml(''))
		.mockResolvedValueOnce(xml('<DomainGetListResult/>'));
	await expect(call('domains.list', {})).rejects.toThrow();
	expect(await call('domains.list', {})).toMatchObject({
		items: [{ children: [] }],
	});
});
it('decodes domain records, pagination, DNS records and nested prices', async () => {
	async function readFixture(id: Id) {
		const fixture = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(new Response(String(fixture.response)));
		return call(id, fixture.args);
	}
	expect(await readFixture('domains.list')).toMatchObject({
		paging: { TotalItems: '2' },
		items: [
			{
				children: [
					{ attributes: { Name: 'domain.com' } },
					{ attributes: { Name: 'domain2.net' } },
				],
			},
		],
	});
	expect(await readFixture('dns.getHosts')).toMatchObject({
		items: [
			{
				children: expect.arrayContaining([
					expect.objectContaining({
						attributes: expect.objectContaining({
							Address: 'addr.domain.com.',
							MXPref: '10',
						}),
					}),
				]),
			},
		],
	});
	expect(await readFixture('users.getPricing')).toHaveProperty(
		'items.0.children.0.children.0.children.0.children.0.attributes.YourPrice',
		'13.98',
	);
});

// https://www.namecheap.com/support/api/error-codes/
it.each([
	['1011150', 'Invalid request IP: 203.0.113.9', '203.0.113.9'],
	['1017150', 'Parameter RequestIP is disabled or locked', 'API allowlist'],
	['1010105', 'Parameter ClientIP is missing', 'client IP setting'],
	['1011105', 'Parameter ClientIP is invalid', 'client IP setting'],
	['1017105', 'Parameter ClientIP is disabled or locked', 'client IP setting'],
])(
	'reports address error %s as an allowlist problem, not a bad key',
	async (number, detail, expected) => {
		mock.mockResolvedValueOnce(
			new Response(
				`<ApiResponse Status="ERROR"><Errors><Error Number="${number}">${detail} ${key}</Error></Errors></ApiResponse>`,
			),
		);
		const failure = await call('users.getBalances', {}).catch(
			(error: unknown) => error,
		);
		expect(failure).toMatchObject({
			status: 403,
			body: { message: expect.stringContaining(expected) },
		});
		expect(String(failure)).toContain(number);
		expect(JSON.stringify(failure) + String(failure)).not.toContain(key);
	},
);
it('does not ask to check the outcome when Namecheap refused the address of a purchase', async () => {
	mock.mockResolvedValueOnce(
		new Response(
			'<ApiResponse Status="ERROR"><Errors><Error Number="1011150">Invalid request IP: 999.1.1.1</Error></Errors></ApiResponse>',
		),
	);
	const c = cases.find((x) => x.id === 'domains.create')!;
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toMatchObject({ status: 403 });
	expect(String(failure)).not.toContain('999.1.1.1');
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names the address error when Namecheap lists another error first', async () => {
	mock.mockResolvedValueOnce(
		new Response(
			'<ApiResponse Status="ERROR"><Errors><Error Number="2010324">Other</Error><Error Number="1011150">Invalid request IP: 203.0.113.9</Error></Errors></ApiResponse>',
		),
	);
	const failure = await call('users.getBalances', {}).catch(
		(error: unknown) => error,
	);
	expect(String(failure)).toContain('1011150');
	expect(String(failure)).not.toContain('2010324');
});
// Words the sandbox answered with on 2026-12-22.
it("passes on Namecheap's own reason with its number", async () => {
	mock.mockResolvedValueOnce(
		new Response(
			'<ApiResponse Status="ERROR"><Errors><Error Number="2011168">Invalid nameservers.\n Namecheap BasicDNS can not be used as &quot;Custom DNS&quot;.</Error></Errors></ApiResponse>',
		),
	);
	const c = cases.find((x) => x.id === 'dns.setCustom')!;
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	const reason =
		'Invalid nameservers. Namecheap BasicDNS can not be used as "Custom DNS"';
	expect(failure).toMatchObject({ status: 400, body: { message: reason } });
	expect(String(failure)).toContain('2011168: ' + reason);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('replaces the key and every form of the transfer code in the reason', async () => {
	const code = 'aB3$xYz-9(q';
	const encoded = Buffer.from(code).toString('base64');
	const c = cases.find((x) => x.id === 'transfer.create')!;
	const reason = async (text: string) => {
		mock.mockResolvedValueOnce(
			new Response(
				`<ApiResponse Status="ERROR"><Errors><Error Number="2011170">${text}</Error></Errors></ApiResponse>`,
			),
		);
		return call(c.id, { ...c.args, EPPCode: code }).catch(
			(error: unknown) => error,
		);
	};
	// One at a time, so no form can hide behind another or behind the length limit.
	const each = (text: string, write: (char: string) => string) =>
		[...text].map(write).join('');
	for (const secret of [
		key,
		key.toUpperCase(),
		code,
		encoded,
		'base64:' + encoded,
		// The same values as XML character references and as form data.
		each(key, (char) => `&#${char.charCodeAt(0)};`),
		each(code, (char) => `&#x${char.charCodeAt(0).toString(16)};`),
		each(key, (char) => `&#${String(char.charCodeAt(0)).padStart(12, '0')};`),
		each(
			code,
			(char) => `&#x${char.charCodeAt(0).toString(16).padStart(12, '0')};`,
		),
		each(code, (char) => `%${char.charCodeAt(0).toString(16)}`),
		encodeURIComponent(code),
		new URLSearchParams([['', code]]).toString().slice(1),
	]) {
		const failure = await reason(`Refused ${secret} here`);
		expect(failure).toMatchObject({
			body: { message: 'Refused [redacted] here' },
		});
		expect(String(failure)).toContain('Refused [redacted] here');
	}
	// Given in base64, the plain code is just as secret.
	mock.mockResolvedValueOnce(
		new Response(
			`<ApiResponse Status="ERROR"><Errors><Error Number="2011170">Refused ${code} here</Error></Errors></ApiResponse>`,
		),
	);
	expect(
		await call(c.id, { ...c.args, EPPCode: 'base64:' + encoded }).catch(
			(error: unknown) => error,
		),
	).toMatchObject({ body: { message: 'Refused [redacted] here' } });
	// A reference to no character is dropped, not an error of its own.
	expect(await reason('Bad &#9999999; name')).toMatchObject({
		body: { message: 'Bad name' },
	});
	// Redacted before it is cut, so the limit can't leave the start of a key.
	const long = await reason('x'.repeat(190) + ' ' + key);
	expect(JSON.stringify(long) + String(long)).not.toContain(key.slice(0, 6));
});
it('reports the refusal even when the transfer code is not valid text', async () => {
	const c = cases.find((x) => x.id === 'transfer.create')!;
	for (const [status, text] of [
		[
			502,
			'<Errors><Error Number="5050900">Unhandled exception</Error></Errors>',
		],
		[
			200,
			'<ApiResponse Status="ERROR"><Errors><Error Number="5050900">Unhandled exception</Error></Errors></ApiResponse>',
		],
	] as const) {
		mock.mockResolvedValueOnce(new Response(text, { status }));
		const failure = await call(c.id, {
			...c.args,
			EPPCode: 'code \ud800 half a character',
		}).catch((error: unknown) => error);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({
			body: {
				message: 'Unhandled exception. Check the outcome before retrying.',
			},
		});
	}
});
it('keeps the retry warning where a host that shows only the body can see it', async () => {
	const c = cases.find((x) => x.id === 'domains.create')!;
	for (const [body, message] of [
		[
			'<Error Number="3031510">Error From Enom.</Error>',
			'Error From Enom. Check the outcome before retrying.',
		],
		['<Error Number="3031510"/>', 'Check the outcome before retrying.'],
	]) {
		mock.mockResolvedValueOnce(
			new Response(
				`<ApiResponse Status="ERROR"><Errors>${body}</Errors></ApiResponse>`,
			),
		);
		const failure = await call(c.id, c.args).catch((error: unknown) => error);
		expect(failure).toMatchObject({ body: { message } });
		expect(String(failure)).toContain(message);
	}
	// The same for an answer that is OK but says the purchase was not made.
	mock.mockResolvedValueOnce(
		new Response(
			String(c.response)
				.replace('Registered="true"', 'Registered="false"')
				.replace(/ (?:OrderID|ChargedAmount|TransactionID)="[^"]*"/g, ''),
		),
	);
	const refused = await call(c.id, c.args).catch((error: unknown) => error);
	expect(refused).toMatchObject({
		status: 400,
		body: { message: 'Check the outcome before retrying.' },
	});
});
