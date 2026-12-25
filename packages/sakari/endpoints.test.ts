import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { sakari, sakariEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof sakariEndpointSchemas;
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
	key: 'fixture-secret',
	clientId: 'fixture-client',
	accountId: 'acc5',
};
const plugin = sakari({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the tree is read by name. Every operation
// takes and gives something else: its own schemas check both.
const api: Record<
	string,
	Record<string, (args: never) => Promise<unknown>>
> = createCorsair({ plugins: [plugin] }).sakari.api;
// Wrong arguments are tried too, so nothing is known about them here.
const call = (id: Id, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args as never);
};
const mock = jest.spyOn(globalThis, 'fetch');
// The first call signs in; the token then serves every test here.
beforeAll(async () => {
	mock.mockResolvedValueOnce(
		Response.json({ access_token: 'fixture-token', token_type: 'Bearer' }),
	);
	mock.mockResolvedValueOnce(Response.json({ success: true, data: {} }));
	await call('accounts.getBalance', {});
});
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
		typeof c.response === 'string' && c.accept !== 'application/json';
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
	expect(url.origin + url.pathname).toBe(`https://api.sakari.io${c.path}`);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture-token',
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
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(sakariEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = sakariEndpointSchemas[example.id][io];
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
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of ['..', '.', 'a/b', 'a\\b', '', 'a\nb'])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes only no answer or the documented one for a finished change', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeNull();
		}
		for (const [body, words] of [
			['0', 'does not know'],
			['false', 'does not know'],
			['"Failed"', 'does not know'],
			['["private"]', 'does not know'],
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('takes a bare word or number for no result of a change', async () => {
	for (const c of wire.filter(
		(v) => v.risk !== 'read' && v.accept === 'application/json',
	))
		for (const body of ['0', 'false', '"Failed"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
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
	'accounts.get': ['accountId'],
	'accounts.getBalance': ['accountId'],
	'accounts.getPlan': ['accountId'],
	'accounts.changePlan': ['accountId'],
	'accounts.listPlans': ['accountId'],
	'accounts.createCheckout': ['accountId'],
	'accounts.requestEnterprisePlan': ['accountId'],
	'accounts.setAutoTopup': ['accountId'],
	'accounts.disableAutoTopup': ['accountId'],
	'accounts.updateBilling': ['accountId'],
	'attributes.listAll': ['accountId'],
	'attributes.list': ['accountId', 'attributeType'],
	'attributes.create': ['accountId', 'attributeType'],
	'attributes.get': ['accountId', 'attributeType', 'attributeId'],
	'attributes.update': ['accountId', 'attributeType', 'attributeId'],
	'attributes.delete': ['accountId', 'attributeType', 'attributeId'],
	'autoresponders.list': ['accountId'],
	'autoresponders.create': ['accountId'],
	'autoresponders.get': ['accountId', 'autoresponderId'],
	'autoresponders.update': ['accountId', 'autoresponderId'],
	'autoresponders.delete': ['accountId', 'autoresponderId'],
	'phoneNumbers.listAvailable': ['accountId'],
	'calls.list': ['accountId'],
	'calls.get': ['accountId', 'callId'],
	'calls.getRecording': ['accountId', 'recordingId'],
	'contacts.list': ['accountId'],
	'contacts.create': ['accountId'],
	'contacts.createInLists': ['accountId'],
	'contacts.import': ['accountId'],
	'contacts.get': ['accountId', 'contactId'],
	'contacts.update': ['accountId', 'contactId'],
	'contacts.setMobileNumber': ['accountId', 'contactId'],
	'contacts.delete': ['accountId', 'contactId'],
	'conversations.list': ['accountId'],
	'conversations.get': ['accountId', 'conversationId'],
	'conversations.close': ['accountId', 'conversationId'],
	'messages.list': ['accountId'],
	'messages.send': ['accountId'],
	'messages.sendToTags': ['accountId'],
	'messages.get': ['accountId', 'messageId'],
	'campaigns.list': ['accountId'],
	'campaigns.createManual': ['accountId'],
	'campaigns.get': ['accountId', 'campaignId'],
	'campaigns.update': ['accountId', 'campaignId'],
	'campaigns.delete': ['accountId', 'campaignId'],
	'campaigns.createAndSend': ['accountId'],
	'templates.list': ['accountId'],
	'templates.create': ['accountId'],
	'templates.get': ['accountId', 'templateId'],
	'templates.update': ['accountId', 'templateId'],
	'templates.delete': ['accountId', 'templateId'],
	'dripCampaigns.list': ['accountId'],
	'dripCampaigns.create': ['accountId'],
	'dripCampaigns.get': ['accountId', 'dripCampaignId'],
	'dripCampaigns.update': ['accountId', 'dripCampaignId'],
	'dripCampaigns.delete': ['accountId', 'dripCampaignId'],
	'dripCampaigns.activate': ['accountId', 'dripCampaignId'],
	'dripCampaigns.deactivate': ['accountId', 'dripCampaignId'],
	'dripCampaigns.duplicate': ['accountId', 'dripCampaignId'],
	'dripCampaigns.migrateToWorkflow': ['accountId', 'dripCampaignId'],
	'dripCampaigns.listExecutions': ['accountId', 'dripCampaignId'],
	'forms.list': ['accountId'],
	'forms.create': ['accountId'],
	'forms.listTemplates': ['accountId'],
	'forms.get': ['accountId', 'formId'],
	'forms.rename': ['accountId', 'formId'],
	'forms.delete': ['accountId', 'formId'],
	'forms.activate': ['accountId', 'formId'],
	'forms.deactivate': ['accountId', 'formId'],
	'forms.getAnalytics': ['accountId', 'formId'],
	'forms.listConversions': ['accountId', 'formId'],
	'links.list': ['accountId'],
	'links.get': ['accountId', 'linkId'],
	'links.delete': ['accountId', 'linkId'],
	'links.listSources': ['accountId', 'linkId'],
	'links.getSource': ['accountId', 'linkId', 'sourceId'],
	'links.getSourceStats': ['accountId', 'linkId', 'sourceId'],
	'meetings.list': ['accountId'],
	'meetings.get': ['accountId', 'meetingId'],
	'meetings.update': ['accountId', 'meetingId'],
	'meetings.cancel': ['accountId', 'meetingId'],
	'meetingEvents.list': ['accountId'],
	'meetingEvents.create': ['accountId'],
	'meetingEvents.get': ['accountId', 'meetingEventId'],
	'meetingEvents.update': ['accountId', 'meetingEventId'],
	'meetingEvents.delete': ['accountId', 'meetingEventId'],
	'meetingEvents.enable': ['accountId', 'meetingEventId'],
	'meetingEvents.disable': ['accountId', 'meetingEventId'],
	'meetingEvents.duplicate': ['accountId', 'meetingEventId'],
	'workflows.list': ['accountId'],
	'workflows.create': ['accountId'],
	'workflows.get': ['accountId', 'workflowId'],
	'workflows.rename': ['accountId', 'workflowId'],
	'workflows.delete': ['accountId', 'workflowId'],
	'workflows.duplicate': ['accountId', 'workflowId'],
	'workflows.publish': ['accountId', 'workflowId'],
	'workflows.deactivate': ['accountId', 'workflowId'],
	'workflows.listVersions': ['accountId', 'workflowId'],
	'workflows.getVersion': ['accountId', 'workflowId', 'versionId'],
	'workflows.updateVersion': ['accountId', 'workflowId', 'versionId'],
	'workflows.deleteVersion': ['accountId', 'workflowId', 'versionId'],
	'workflows.listProperties': ['accountId', 'workflowId', 'versionId'],
	'workflows.createProperty': ['accountId', 'workflowId', 'versionId'],
	'workflows.getMetrics': ['accountId', 'workflowId', 'versionId'],
	'workflows.addNode': ['accountId', 'workflowId'],
	'workflows.updateNode': ['accountId', 'workflowId', 'nodeId'],
	'workflows.removeNode': ['accountId', 'workflowId', 'nodeId'],
	'workflows.removeEdge': ['accountId', 'workflowId', 'edgeId'],
	'workflows.listExecutions': ['accountId', 'workflowId'],
	'workflows.getExecution': ['accountId', 'workflowId', 'executionId'],
	'workflowTemplates.get': ['workflowTemplateId'],
	'webhooks.list': ['accountId'],
	'webhooks.subscribe': ['accountId'],
	'webhooks.unsubscribe': ['accountId', 'url'],
};
const LISTS: readonly Id[] = [
	'accounts.list',
	'accounts.listPlans',
	'attributes.listAll',
	'attributes.list',
	'attributes.get',
	'autoresponders.list',
	'phoneNumbers.listAvailable',
	'calls.list',
	'contacts.list',
	'conversations.list',
	'messages.list',
	'campaigns.list',
	'templates.list',
	'dripCampaigns.list',
	'forms.list',
	'forms.listTemplates',
	'forms.listConversions',
	'links.list',
	'links.listSources',
	'links.getSourceStats',
	'meetings.list',
	'meetingEvents.list',
	'workflows.list',
	'workflows.listProperties',
	'workflows.listExecutions',
	'workflowTemplates.list',
	'webhooks.list',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [
	'contacts.import',
	'contacts.update',
	'contacts.setMobileNumber',
	'campaigns.update',
	'meetings.update',
	'meetingEvents.update',
];
