import { readFileSync } from 'node:fs';
import { send } from './client';
import { endpointSchemas, endpoints } from './endpoints';
import models from './endpoints/models.json';
import { routes } from './endpoints/routes';
import { inputFields, schema, scrub } from './endpoints/types';

const key = JSON.stringify({ token: 'mock-access', region: 'eu_west_1' });
const fields: Record<string, Record<string, string>> = models;
const wire: [string, string, string, string, string, string][] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
// Keys depend on the selected route and its validated input schema.
const examples: Record<string, unknown> = JSON.parse(
	readFileSync(__dirname + '/examples.json', 'utf8'),
);
// Swagger publishes field examples, not complete resources. Exercise requests
// independently against a refusal so no successful vendor reply is assumed.
function probe(code: string): unknown {
	if (code.startsWith('@'))
		return Object.fromEntries(
			Object.entries(fields[code.slice(1)]!)
				.filter(([, t]) => t.startsWith('!'))
				.map(([k, t]) => [
					k,
					(t === '!string'
						? inputFields[code.slice(1)]?.[k]?.[1]?.[0]
						: undefined) ?? probe(t.slice(1)),
				]),
		);
	if (code.startsWith('[')) return [];
	if (code.startsWith('{') || code === 'object') return {};
	if (code === 'integer' || code === 'number') return 1;
	if (code === 'boolean') return false;
	return 'sample';
}
it('covers all operations', () =>
	expect(wire.map((x) => x[0]).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
afterEach(() => jest.restoreAllMocks());
it.each(wire)(
	'%s sends the specified verb, path and media types',
	async (id, method, path, accept, content) => {
		const route = routes[id]!;
		// Keys depend on the selected route and its validated input schema.
		const args: Record<string, unknown> = {};
		for (const [name, [where, type, , choices]] of Object.entries(
			route.parameters,
		)) {
			if (route.blocked?.includes(name)) continue;
			args[name] =
				where === 'query' && type.startsWith('[')
					? choices?.length
						? choices.slice(0, 2)
						: ['alpha', 'beta']
					: ((type === 'string' ? choices?.[0] : undefined) ??
						(where === 'query' || type === 'integer' ? probe(type) : 'sample'));
		}
		if (route.body) args.body = probe(route.body);
		const [group, action] = id.split('.') as [keyof typeof endpoints, string];
		const run =
			// The fixture selects a handler dynamically, so its input type is known only at runtime.
			(
				endpoints[group] as Record<
					string,
					// Each operation validates the decoded reply with its own response schema.
					(ctx: never, args: never) => Promise<unknown>
				>
			)[action]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 429 }));
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		await expect(run({ key } as never, args as never)).rejects.toMatchObject({
			status: 429,
		});
		const [url, init] = spy.mock.calls[0]!;
		const parsed = new URL(String(url));
		expect(parsed.origin + parsed.pathname).toBe(
			'https://api.mypurecloud.ie' +
				path.replace(/\{([^}]+)\}/g, (_, n: string) =>
					encodeURIComponent(String(args[n])),
				),
		);
		expect(init?.method).toBe(method);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer mock-access');
		expect(h.get('Accept')).toBe(accept);
		expect(h.get('Content-Type')).toBe(
			content ||
				(path.includes('/scim/')
					? 'application/scim+json'
					: 'application/json'),
		);
		const expected = new URLSearchParams();
		for (const [name, [where]] of Object.entries(route.parameters)) {
			if (route.blocked?.includes(name)) continue;
			if (where === 'query') expected.append(name, String(args[name]));
			if (where === 'header') expect(h.get(name)).toBe(String(args[name]));
		}
		expect(parsed.search.slice(1)).toBe(expected.toString());
	},
);
it.each(Object.entries(examples))(
	'accepts published Swagger properties for %s',
	(name, sample) => {
		for (const [prop, value] of Object.entries(
			// Keys depend on the selected route and its validated input schema.
			sample as Record<string, unknown>,
		)) {
			const code = fields[name]![prop]!.replace(/^!/, '');
			expect(schema(code).safeParse(value).error?.issues).toBeUndefined();
		}
	},
);
it('rejects missing list envelopes and path traversal', () => {
	expect(endpointSchemas['users.list']!.output.safeParse({}).success).toBe(
		false,
	);
	expect(
		endpointSchemas['users.get']!.input.safeParse({ userId: '..' }).success,
	).toBe(false);
});
it('keeps customer properties while masking nested integration secrets', () => {
	const data = {
		entities: [
			{
				webhookHeaders: { foo: 'hidden' },
				outboundNotificationWebhookUrl: 'https://host.test/path',
				outboundNotificationWebhookSignatureSecretToken: 'hidden',
				custom: { secret: 'keep' },
			},
		],
	};
	scrub('@OpenIntegrationEntityListing', data);
	expect(data.entities).toEqual([
		{
			outboundNotificationWebhookUrl: 'https://host.test/path',
			custom: { secret: 'keep' },
		},
	]);
});
it('returns the audit download address without forwarding authorization', async () => {
	const url = 'https://files.test/log';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { location: url } }),
		);
	await expect(
		send(key, 'audit.listQueryResults', {
			transactionId: 'tx',
			allowRedirect: true,
		}),
	).resolves.toEqual({ downloadUrl: url });
	expect(spy).toHaveBeenCalledTimes(1);
});
it('preserves quoted versions in SCIM conditional requests', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await send(key, 'scim.deleteUser', {
		userId: 'u',
		'If-Match': 'W/"123"',
	});
	expect(new Headers(spy.mock.calls[0]![1]?.headers).get('If-Match')).toBe(
		'W/"123"',
	);
});
it('flags ambiguous mutations without including vendor errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ status: 504, code: 'timeout', message: 'private' }),
		)
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(
			send(key, 'routing.createSkill', { body: { name: 'demo' } }),
		).rejects.toThrow(/^(?!.*private).*Check the outcome/);
});

it('accepts array search nodes and empty command objects but rejects missing lists', () => {
	expect(
		schema('@JsonSearchResponse').safeParse({ results: [{ id: 1 }] }).success,
	).toBe(true);
	expect(schema('@JsonSearchResponse').safeParse({ results: [] }).success).toBe(
		true,
	);
	expect(
		endpointSchemas['groups.createMember']!.output.safeParse({}).success,
	).toBe(true);
	expect(endpointSchemas['users.list']!.output.safeParse({}).success).toBe(
		false,
	);
});
it('returns the download location and preserves customer map keys', async () => {
	const url = 'https://files.test/content';
	const data = { status: 500, code: 'example', message: 'not an error' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { location: url } }),
		)
		.mockResolvedValueOnce(Response.json(data));
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.downloads.get({ key } as never, { downloadId: 'abc' }),
	).resolves.toEqual({ url });
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.architect.getFlowsDataTableRow({ key } as never, {
			datatableId: 'a',
			rowId: 'b',
		}),
	).resolves.toEqual(data);
	expect(spy).toHaveBeenCalledTimes(2);
});

it.each([
	'externalContacts.replaceContact',
	'externalContacts.updateContactIdentifiers',
	'externalContacts.updateOrganizationIdentifiers',
	'externalContacts.replaceOrganization',
	'conversations.updateUtilizationLabel',
	'outbound.replaceCallableTimeSet',
	'journey.updateActionTemplate',
	'journey.updateSegment',
	'presence.replaceDefinition',
	'presence.replaceSource',
	'routing.updateSkill',
	'users.updateRoutingLanguage',
	'architect.replacePromptResource',
	'architect.createPromptResource',
	'architect.replacePrompt',
	'architect.createSystemPromptResource',
	'taskManagement.updateWorkType',
])('requires approval before %s can change live behavior or access', (id) => {
	expect(routes[id]!.riskLevel).toBe('destructive');
});
it('enforces every restricted option even when explicitly false', () => {
	let count = 0;
	for (const [id, route] of Object.entries(routes)) {
		if (route.riskLevel !== 'write' || !route.blocked) continue;
		const args: Record<string, ReturnType<typeof probe>> = {};
		for (const [key, [where, type, required, choices]] of Object.entries(
			route.parameters,
		)) {
			if (required)
				args[key] = choices?.[0] ?? (where === 'path' ? 'sample' : probe(type));
		}
		const base = route.body ? probe(route.body) : undefined;
		if (route.body) args.body = base;
		const input = endpointSchemas[id]!.input;
		expect(input.safeParse(args).error?.issues).toBeUndefined();
		for (const key of route.blocked) {
			const body = Array.isArray(base)
				? [{ [key]: false }]
				: { ...Object(base), [key]: false };
			const result = input.safeParse(
				route.parameters[key] ? { ...args, [key]: false } : { ...args, body },
			);
			expect(result.success).toBe(false);
			count++;
		}
	}
	expect(count).toBeGreaterThan(30);
});
it('refuses queue copying, publication, invalid list choices and nested query filters', () => {
	const queue = endpointSchemas['routing.createQueue']!.input;
	expect(
		queue.safeParse({ body: { name: 'draft', sourceQueueId: 'existing' } })
			.success,
	).toBe(false);
	const form = endpointSchemas['quality.createFormsEvaluation']!.input;
	expect(
		form.safeParse({
			body: { name: 'draft', questionGroups: [], published: true },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['users.list']!.input.safeParse({ expand: ['fake'] })
			.success,
	).toBe(false);
	const query = endpointSchemas['analytics.queryConversationsDetails']!.input;
	expect(
		query.safeParse({
			body: { interval: 'example', segmentFilters: [{ type: 'bad' }] },
		}).error?.issues[0]?.path,
	).toEqual(['body', 'segmentFilters', 0, 'type']);
});
it('preserves vendor warnings and distinguishes all descriptions', () => {
	const operations = Object.values(routes);
	expect(new Set(operations.map((route) => route.description)).size).toBe(
		operations.length,
	);
	expect(routes['journey.deleteView']!.description).toContain(
		'deletes all versions',
	);
	expect(routes['responseManagement.deleteLibrary']!.description).toContain(
		'remove any responses',
	);
	expect(
		operations.some((route) => route.description.includes('21st channel')),
	).toBe(true);
});
it('omits installer, trace, pairing and live session credentials', () => {
	for (const [model, field] of [
		['MetaData', 'pairing-token'],
		['MetaData', 'auth-token'],
		['SipSearchResult', 'auth'],
		['HomerRecord', 'auth'],
		['ConversationEventVideo', 'jwt'],
		['ConversationEventCoBrowse', 'sessionJoinToken'],
		['WebMessagingEventVideo', 'jwt'],
		['WebMessagingEventCoBrowse', 'sessionJoinToken'],
	] as const) {
		const value = { [field]: 'private', other: 'keep' };
		scrub('@' + model, value);
		expect(value).toEqual({ other: 'keep' });
	}
	for (const name of ['TrunkBase', 'EdgeTrunkBase']) {
		const value = {
			properties: {
				trunk_sip_authentication_credentials_password: {
					value: { instance: 'private' },
				},
				other: true,
			},
		};
		scrub('@' + name, value);
		expect(value).toEqual({ properties: { other: true } });
	}
	const integration = {
		outboundNotificationWebhookUrl:
			'https://name:private@host.test/events/abc?a=1',
	};
	scrub('@OpenIntegration', integration);
	expect(integration.outboundNotificationWebhookUrl).toBe(
		'https://name:***@host.test/events/abc?a=1',
	);
});
it('uses null for undocumented command replies and names a pending recording', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		send(key, 'outbound.createDncListPhoneNumber', {
			dncListId: 'list',
			body: [],
		}),
	).resolves.toBeNull();
	await expect(
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		endpoints.recording.listConversationRecordings({ key } as never, {
			conversationId: 'abc',
		}),
	).resolves.toEqual({ status: 'pending' });
});
it('explains required access without echoing the customer error message', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ code: 'forbidden', message: 'private' }, { status: 403 }),
		);
	await expect(
		send(key, 'routing.createQueue', { body: { name: 'sample' } }),
	).rejects.toThrow(
		/^(?!.*private).*forbidden.*scope: routing.*routing:queue:add/,
	);
});
it('keeps additional response fields available to TypeScript callers', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'u', title: 'Agent', division: { id: 'a' } }),
		);
	// The test supplies only the credential and callbacks this handler reads from the bound context.
	const user = await endpoints.users.current({ key } as never, {});
	expect(user.title).toEqual('Agent');
	expect(user.division).toEqual({ id: 'a' });
});

it('enforces required parameters and exposes typed group and queue properties', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'g', name: 'Sales', memberCount: 3 }),
		)
		.mockResolvedValueOnce(
			Response.json({ entities: [{ id: 'q', name: 'Sales' }] }),
		);
	// These direct tests only need the credential on the handler context.
	const ctx = { key } as never;
	const group = await endpoints.groups.get(ctx, { groupId: 'g' });
	const count: number | null | undefined = group.memberCount;
	expect(count).toBe(3);
	const page = await endpoints.routing.listQueues(ctx, { pageSize: 3 });
	const first: string | null | undefined = page.entities[0]?.name;
	expect(first).toBe('Sales');
	// @ts-expect-error userId is required even before runtime validation.
	await expect(endpoints.users.get(ctx, {})).rejects.toThrow('userId');
	await expect(
		// @ts-expect-error a conversation details query requires an interval.
		endpoints.analytics.queryConversationsDetails(ctx, { body: {} }),
	).rejects.toThrow('interval');
	expect(spy).toHaveBeenCalledTimes(2);
});
it('explains replacement, activation, query identifiers and supported forecast parameters', () => {
	expect(routes['users.replaceProfileSkills']).toMatchObject({
		riskLevel: 'destructive',
		description: expect.stringContaining('clears every skill'),
	});
	expect(
		routes['messaging.createIntegrationsWhatsAppEmbeddedSignup']!.description,
	).toContain('both pin and name');
	for (const id of [
		'usage.queryClientAggregatesQueryJobs',
		'usage.queryAggregatesQueryJobs',
	])
		expect(routes[id]!.description).toContain('save the id');
	for (const route of Object.values(routes))
		expect(route.description).not.toContain('doNotApplyModifications');
});
