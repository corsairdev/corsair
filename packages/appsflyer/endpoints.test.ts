import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { appsflyer, appsflyerEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof appsflyerEndpointSchemas;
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
const options = {
	key: 'fixture',
	onelinkKey: 'fixture-link',
	devKey: 'fixture-dev',
	s2sKey: 'fixture-s2s',
};
const plugin = appsflyer({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).appsflyer
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The time of the events in the API reference.
jest.spyOn(Date, 'now').mockReturnValue(1625576172928);
// Each server has a sign-in of its own.
const signIn = (c: Case): Record<string, string> => {
	const host = new URL(c.path).hostname.split('.')[0];
	if (host === 'onelink') return { Authorization: 'fixture-link' };
	if (host === 'api3') return { Authentication: 'fixture-s2s' };
	if (host === 'events')
		return {
			Authorization: createHmac('sha256', 'fixture-dev')
				.update(JSON.stringify(c.body))
				.digest('hex'),
		};
	return host === 'hq1' ? { Authorization: 'Bearer fixture' } : {};
};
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
	expect(url.origin + url.pathname).toBe(`${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe(
		(routes[c.id] as Route).follow ? 'manual' : 'error',
	);
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries(signIn(c)))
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
		Object.keys(appsflyerEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	expect(examples.length).toBeGreaterThan(0);
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = appsflyerEndpointSchemas[example.id][io];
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
		[401, 'credentials'],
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
	'apps.updateSettings': ['app_id', 'platform'],
	'apps.delete': ['app_id', 'platform'],
	'rawReports.installs': ['app_id'],
	'rawReports.inAppEvents': ['app_id'],
	'rawReports.uninstalls': ['app_id'],
	'rawReports.reinstalls': ['app_id'],
	'rawReports.organicInstalls': ['app_id'],
	'rawReports.organicInAppEvents': ['app_id'],
	'rawReports.organicUninstalls': ['app_id'],
	'rawReports.organicReinstalls': ['app_id'],
	'rawReports.retargetingConversions': ['app_id'],
	'rawReports.retargetingInAppEvents': ['app_id'],
	'rawReports.adRevenue': ['app_id'],
	'rawReports.organicAdRevenue': ['app_id'],
	'rawReports.retargetingAdRevenue': ['app_id'],
	'rawReports.blockedInstalls': ['app_id'],
	'rawReports.blockedInAppEvents': ['app_id'],
	'rawReports.blockedClicks': ['app_id'],
	'rawReports.blockedInstallPostbacks': ['app_id'],
	'rawReports.fraudulentInstalls': ['app_id'],
	'rawReports.fraudulentInAppEvents': ['app_id'],
	'rawReports.installPostbacks': ['app_id'],
	'rawReports.inAppEventPostbacks': ['app_id'],
	'rawReports.retargetingPostbacks': ['app_id'],
	'rawReports.retargetingInAppEventPostbacks': ['app_id'],
	'reports.partners': ['app_id'],
	'reports.partnersDaily': ['app_id'],
	'reports.daily': ['app_id'],
	'reports.geo': ['app_id'],
	'reports.geoDaily': ['app_id'],
	'reports.master': ['app_ids'],
	'reports.cohort': ['app_id'],
	'skan.getPerformance': ['app_id'],
	'skan.getPostbacks': ['app_id'],
	'skan.exportConversionSchema': ['app_id'],
	'skan.getConversionSchema': ['app_id'],
	'skan.copyConversionSchema': ['from_app_id', 'to_app_id'],
	'links.create': ['onelink_id'],
	'links.get': ['onelink_id', 'shortlink_id'],
	'links.update': ['onelink_id', 'shortlink_id'],
	'links.delete': ['onelink_id', 'shortlink_id'],
	'links.getQrCode': ['onelink_id', 'shortlink_id'],
	'links.getQuota': ['account_id'],
	'events.sendInApp': ['app_id'],
	'events.sendFirstOpen': ['platform', 'app_id'],
	'events.sendSession': ['platform', 'app_id'],
	'events.sendDeviceEvent': ['platform', 'app_id'],
	'events.getInstallData': ['app_id'],
	'pushApi.get': ['app_id'],
	'pushApi.update': ['app_id'],
	'pushApi.listEventTypes': ['attributing_entity'],
	'pushApi.listFields': ['platform'],
	'pushApi.deleteToken': ['app_id'],
	'integrations.getSettings': ['app_id'],
	'integrations.getRequiredSettings': ['pid', 'platform'],
	'adRevenue.listIntegrations': ['app_ids'],
	'adRevenue.deleteIntegrations': ['app_ids'],
	'adRevenue.deleteAllIntegrations': ['app_ids'],
	'netRevenue.listCommissionRates': ['app_ids'],
	'netRevenue.deleteCommissionRates': ['app_ids'],
	'netRevenue.listTaxRates': ['app_id'],
	'netRevenue.createTaxRates': ['app_id'],
	'costs.upload': ['app_id'],
	'costs.getUpload': ['app_id', 'job_id'],
	'users.delete': ['emails'],
	'audiences.getPartners': ['audience_id'],
	'audiences.setPartners': ['audience_id'],
	'audiences.removeAllPartners': ['audience_id'],
	'audiences.getSplitPartners': ['audience_id'],
	'audiences.setSplitPartners': ['audience_id'],
	'audiences.uploadNow': ['audience_id'],
	'audiences.addIdentifiers': ['app_id'],
	'audiences.removeIdentifiers': ['app_id'],
	'privacy.getRequest': ['subject_request_id'],
	'privacy.cancelRequest': ['subject_request_id'],
	'privacy.downloadReport': ['subject_request_id'],
	'testDevices.add': ['app_id'],
	'testDevices.remove': ['app_id', 'device_id'],
	'testDevices.listEvents': ['app_id'],
	'clickSigning.setMode': ['signature_version'],
	'clickSigning.excludeApp': ['app_id'],
	'clickSigning.includeApp': ['app_id'],
	'clickSigning.revokeKey': ['secret_key_id'],
};
const LISTS: readonly Id[] = [
	'pushApi.get',
	'pushApi.listEventTypes',
	'netRevenue.listTaxRates',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
