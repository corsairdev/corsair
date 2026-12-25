import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { gandi, gandiEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof gandiEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	status: number;
	/** The reply is bare text, without the quotes of JSON. */
	plain?: boolean;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { key: 'fixture' };
const plugin = gandi({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).gandi.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		c.plain ||
		(typeof c.response === 'string' && c.accept !== 'application/json');
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(`https://api.gandi.net${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe(
		c.id === 'domains.getOrderStatus' ? 'manual' : 'error',
	);
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(gandiEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	expect(examples.length).toBeGreaterThan(0);
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = gandiEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const wrong: Error = await call(c.id, {
			...c.args,
			'sam@example.org': 1,
		}).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(wrong.message).toContain('there is no such field');
		expect(wrong.message).not.toContain('sam');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a%2Fb',
				'a%252Fb',
				'a?b',
				'a#b',
				'a[set]',
				'a b',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	expect(lists.length).toBeGreaterThan(0);
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '{ }', '{\n}']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeNull();
		}
		for (const [body, words] of [
			['<html></html>', /its reply could not be read/],
			['{"id":', /its reply could not be read/],
			['{"error":"private"}', /the answer reports an error/],
			['false', /its reply (has a shape|could not be read)/],
			['0', /its reply (has a shape|could not be read)/],
			['"Failed"', /its reply (has a shape|could not be read)/],
			['{"status":"rejected"}', /its reply (has a shape|could not be read)/],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toMatch(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'access token'],
		[403, 'access token'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'acme.getSubscription': ['subscription_id'],
	'acme.renameSubscription': ['subscription_id'],
	'acme.deleteSubscription': ['subscription_id'],
	'acme.listAccounts': ['subscription_id'],
	'acme.getAccount': ['subscription_id', 'account_id'],
	'acme.listDomains': ['subscription_id'],
	'acme.updateDomains': ['subscription_id'],
	'acme.getDomain': ['subscription_id', 'domain_id'],
	'billing.getForOrganization': ['sharing_id'],
	'billing.getPrices': ['type'],
	'certificates.get': ['id'],
	'certificates.renew': ['id'],
	'certificates.update': ['id'],
	'certificates.revoke': ['id'],
	'certificates.listTags': ['id'],
	'certificates.addTag': ['id'],
	'certificates.replaceTags': ['id'],
	'certificates.updateTags': ['id'],
	'certificates.removeTags': ['id'],
	'certificates.getText': ['id'],
	'certificates.resendValidation': ['id'],
	'certificates.setValidationMethod': ['id'],
	'certificates.getValidation': ['id'],
	'certificatePackages.get': ['name'],
	'certificatePackages.getIntermediate': ['type'],
	'certificatePackages.getIntermediateFile': ['filename'],
	'comments.get': ['id'],
	'comments.set': ['id'],
	'comments.delete': ['id'],
	'domains.get': ['domain'],
	'domains.delete': ['domain'],
	'domains.resetTransferCode': ['domain'],
	'domains.setAutorenew': ['domain'],
	'domains.getClaims': ['domain'],
	'domains.acceptClaims': ['domain'],
	'domainContacts.get': ['domain'],
	'domainContacts.update': ['domain'],
	'domainContacts.updateOwner': ['domain'],
	'domains.getOrderStatus': ['domain'],
	'dnssecKeys.list': ['domain'],
	'dnssecKeys.create': ['domain'],
	'dnssecKeys.replaceAll': ['domain'],
	'dnssecKeys.delete': ['domain', 'id'],
	'glueRecords.list': ['domain'],
	'glueRecords.create': ['domain'],
	'glueRecords.get': ['domain', 'name'],
	'glueRecords.update': ['domain', 'name'],
	'glueRecords.delete': ['domain', 'name'],
	'nameservers.getLivednsStatus': ['domain'],
	'nameservers.useLivedns': ['domain'],
	'livednsDnssec.getStatus': ['domain'],
	'livednsDnssec.enable': ['domain'],
	'livednsDnssec.disable': ['domain'],
	'nameservers.get': ['domain'],
	'nameservers.replace': ['domain'],
	'domains.getRenewal': ['domain'],
	'domains.renew': ['domain'],
	'domains.getRestore': ['domain'],
	'domains.restore': ['domain'],
	'domains.listTags': ['domain'],
	'domains.addTag': ['domain'],
	'domains.replaceTags': ['domain'],
	'domains.updateTags': ['domain'],
	'domains.removeTags': ['domain'],
	'domains.setTransferLock': ['domain'],
	'webRedirects.list': ['domain'],
	'webRedirects.create': ['domain'],
	'webRedirects.get': ['domain', 'host'],
	'webRedirects.update': ['domain', 'host'],
	'webRedirects.delete': ['domain', 'host'],
	'domains.resendReachabilityEmail': ['domain'],
	'domainTransfers.answerOutgoing': ['domain'],
	'tlds.get': ['name'],
	'domainTransfers.get': ['domain'],
	'domainTransfers.restart': ['domain'],
	'domainTransfers.check': ['domain'],
	'domainTransfers.resendApproval': ['domain'],
	'domainTransfers.setCode': ['domain'],
	'domainOwner.getChange': ['domain'],
	'domainOwner.change': ['domain'],
	'domainOwner.resendApproval': ['domain'],
	'linkedZones.getDomain': ['domain'],
	'linkedZones.getTask': ['task_id'],
	'linkedZones.get': ['zone_id'],
	'linkedZones.deploy': ['zone_id'],
	'linkedZones.update': ['zone_id'],
	'linkedZones.delete': ['zone_id'],
	'linkedZones.linkDomains': ['zone_id'],
	'dnsZones.get': ['fqdn'],
	'dnsZones.setAutomaticSnapshots': ['fqdn'],
	'dnsRecords.list': ['fqdn'],
	'dnsRecords.create': ['fqdn'],
	'dnsRecords.replaceAll': ['fqdn'],
	'dnsRecords.deleteAll': ['fqdn'],
	'dnsRecords.listByName': ['fqdn', 'rrset_name'],
	'dnsRecords.createForName': ['fqdn', 'rrset_name'],
	'dnsRecords.replaceByName': ['fqdn', 'rrset_name'],
	'dnsRecords.deleteByName': ['fqdn', 'rrset_name'],
	'dnsRecords.get': ['fqdn', 'rrset_name', 'rrset_type'],
	'dnsRecords.createForType': ['fqdn', 'rrset_name', 'rrset_type'],
	'dnsRecords.replace': ['fqdn', 'rrset_name', 'rrset_type'],
	'dnsRecords.changeValues': ['fqdn', 'rrset_name', 'rrset_type'],
	'dnsRecords.delete': ['fqdn', 'rrset_name', 'rrset_type'],
	'dnsZones.getNameservers': ['fqdn'],
	'zoneKeys.list': ['fqdn'],
	'zoneKeys.create': ['fqdn'],
	'zoneKeys.get': ['fqdn', 'id'],
	'zoneKeys.restore': ['fqdn', 'id'],
	'zoneKeys.delete': ['fqdn', 'id'],
	'secondaryServers.list': ['fqdn'],
	'secondaryServers.add': ['fqdn', 'ip'],
	'secondaryServers.remove': ['fqdn', 'ip'],
	'tsigKeys.listForDomain': ['fqdn'],
	'tsigKeys.attach': ['fqdn', 'id'],
	'tsigKeys.detach': ['fqdn', 'id'],
	'dnsSnapshots.list': ['fqdn'],
	'dnsSnapshots.create': ['fqdn'],
	'dnsSnapshots.get': ['fqdn', 'id'],
	'dnsSnapshots.rename': ['fqdn', 'id'],
	'dnsSnapshots.delete': ['fqdn', 'id'],
	'dnsRecords.addVerification': ['fqdn', 'rrset_name', 'rrset_type'],
	'tsigKeys.get': ['id'],
	'dnsZones.getDefaultNameservers': ['fqdn'],
	'mailDomains.get': ['domain'],
	'mailDomains.validate': ['domain'],
	'mailForwards.update': ['source'],
	'mailForwards.delete': ['source'],
	'mailboxes.get': ['email'],
	'mailboxes.update': ['email'],
	'mailboxes.delete': ['email'],
	'mailboxes.renew': ['email'],
	'mailSlots.get': ['slot_id'],
	'organizations.get': ['org_id'],
	'organizations.update': ['org_id'],
	'organizations.delete': ['org_id'],
	'customers.list': ['org_id'],
	'customers.create': ['org_id'],
	'customers.get': ['org_id', 'id'],
	'customers.update': ['org_id', 'id'],
	'customers.delete': ['org_id', 'id'],
	'customers.release': ['org_id'],
	'hostingApps.get': ['application_name'],
	'hosting.get': ['instance_id'],
	'hosting.update': ['instance_id'],
	'hosting.delete': ['instance_id'],
	'hosting.runAction': ['instance_id'],
	'hosting.getUsage': ['instance_id'],
	'hostingSites.list': ['instance_id'],
	'hostingSites.create': ['instance_id'],
	'hostingSites.get': ['instance_id', 'vhost_fqdn'],
	'hostingSites.update': ['instance_id', 'vhost_fqdn'],
	'hostingSites.delete': ['instance_id', 'vhost_fqdn'],
	'hostingSites.clearCache': ['instance_id', 'vhost_fqdn'],
	'domainTemplates.get': ['id'],
	'domainTemplates.apply': ['id'],
	'domainTemplates.update': ['id'],
	'domainTemplates.delete': ['id'],
	'domainTemplates.getRun': ['id'],
};
const LISTS: readonly Id[] = [
	'billing.getPrices',
	'certificates.previewValidation',
	'certificates.getValidation',
	'domains.getClaims',
	'glueRecords.get',
	'nameservers.getLivednsStatus',
	'domains.checkAvailability',
	'dnsRecords.get',
	'mailDomains.get',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
