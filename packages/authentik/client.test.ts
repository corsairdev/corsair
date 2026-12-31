import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	authentikEndpointInputSchemas as inputs,
	authentikEndpointOutputSchemas as outputs,
} from './index';
import { clean, lost, masked, secret, secrets, veil } from './secret';
import type { Raw } from './transport';

const ORIGIN = 'https://auth.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<Raw>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

const TEAM = '3f6a1c52-7d1e-4b0a-9c55-1d2e3f4a5b6c';
const ABOVE = '5b0c7d11-2f3e-4a4b-8c5d-6e7f80912a3b';
const DESK = '8b7c0f7e-5a0b-4c3d-9e61-0f6f0c1d2e3a';
const APP = '7f1980a7-2245-40aa-9c3d-e118d51c4b75';
const RULE = 'a1d5e8c4-2b7f-4e16-8f3a-6c9b0d1e2f34';
const FLOW = '98751c92-d88e-49d5-af6a-cf356a5e356a';
const CERT = 'fb955e4b-f317-419e-8fbe-66407cfa831b';
const MAPPING = 'd917343c-3fce-4eb5-8cbb-58d694f587e0';
const INVITED = 'cb5f98bf-fc9f-4b00-9b0e-44cc8b80f06f';
const me = {
	pk: 4,
	username: 'admin',
	is_superuser: true,
	groups: [{ pk: ABOVE, name: 'Admins' }],
	roles: [{ pk: DESK, name: 'Desk' }],
	system_permissions: [],
};
const person = {
	pk: 12,
	is_superuser: false,
	is_active: true,
	type: 'internal',
	username: 'kim',
	name: 'Kim Example',
	email: 'kim@example.org',
	attributes: { department: 'Sales', phone: '1', api_token: 'key-of-user' },
	groups_obj: [],
	roles_obj: [],
};
const team = {
	pk: TEAM,
	name: 'Team',
	is_superuser: false,
	parents: [],
	children: [],
	users: [12],
	users_obj: [person],
	roles_obj: [],
	attributes: {},
};
const wiki = {
	pk: APP,
	slug: 'wiki',
	name: 'Wiki',
	launch_url: '/launch',
	meta_launch_url: '',
	policy_engine_mode: 'any',
	provider_obj: null,
	backchannel_providers_obj: [] as object[],
};
const access = {
	pk: RULE,
	target: APP,
	group: TEAM,
	group_obj: { pk: TEAM, name: 'Team' },
	user: null,
	policy: null,
	enabled: true,
	negate: false,
	dry_run: false,
	order: 3,
};
const oauth = {
	pk: 7,
	name: 'Wiki',
	meta_model_name: 'authentik_providers_oauth2.oauth2provider',
	client_id: 'public-id',
	client_secret: 'key-of-client',
	client_type: 'confidential',
	redirect_uris: [
		{
			url: 'https://wiki.example.org/cb',
			matching_mode: 'strict',
			redirect_uri_type: 'authorization',
		},
	],
	property_mappings: [MAPPING],
	signing_key: CERT,
};
const invited = {
	pk: INVITED,
	name: 'sam',
	flow_obj: { slug: 'join' },
	expires: '2099-01-31T00:00:00Z',
	single_use: true,
	fixed_data: { email: 'sam@example.org', password: 'key-of-guest' },
};
const matcher = {
	pk: MAPPING,
	name: 'Failed',
	component: 'ak-policy-event-matcher-form',
	bound_to: 1,
	action: 'login_failed',
};
const alarm = {
	pk: RULE,
	name: 'Failed',
	severity: 'notice',
	transports: [],
	destination_group_obj: { pk: TEAM, name: 'Team' },
	destination_event_user: false,
};
const page = (...results: Raw[]) => ({
	pagination: { next: 0, count: results.length, current: 1, total_pages: 1 },
	results,
});

/** A small authentik. A list of replies is used up one by one, and the last one stays. */
let authentik: Record<string, Raw>;
class Status {
	constructor(
		readonly status: number,
		readonly body: Raw = { detail: 'vendor words' },
	) {}
}
class Turns {
	constructor(readonly replies: Raw[]) {}
}
const NOTHING = new Status(204);
beforeEach(() => {
	authentik = {
		'GET /core/users/me/': { user: me },
		'GET /core/users/12/': person,
		'GET /core/users/9/': { ...person, pk: 9 },
		[`GET /core/groups/${TEAM}/`]: team,
		'GET /core/groups/': page({ pk: ABOVE, is_superuser: true, children: [] }),
		'GET /core/users/': page({ ...person, pk: 5 }),
		'GET /core/applications/': page(wiki),
		...Object.fromEntries(
			['scim', 'google_workspace', 'microsoft_entra'].flatMap((kind) =>
				['users', 'groups'].map((what) => [
					`GET /providers/${kind}_${what}/`,
					page(),
				]),
			),
		),
		'GET /providers/scim/': page(),
		[`GET /core/groups/${ABOVE}/`]: {
			...team,
			pk: ABOVE,
			name: 'Above',
			parents: [TEAM],
		},
		[`GET /rbac/roles/${RULE}/`]: { pk: RULE, name: 'Support' },
		'GET /core/applications/wiki/': wiki,
		'GET /policies/bindings/': page(access),
		'GET /providers/all/7/': oauth,
		'GET /providers/oauth2/7/': oauth,
		'GET /flows/instances/': page({ pk: FLOW, slug: 'x' }),
		'GET /flows/instances/join/': {
			pk: FLOW,
			slug: 'join',
			designation: 'enrollment',
		},
		'GET /crypto/certificatekeypairs/': page({ pk: CERT, name: 'Self-signed' }),
		'GET /propertymappings/provider/scope/': page(
			{ pk: MAPPING, managed: 'goauthentik.io/providers/oauth2/scope-openid' },
			{
				pk: FLOW,
				managed: 'goauthentik.io/providers/oauth2/scope-offline_access',
			},
		),
		'GET /stages/invitation/stages/': page({
			pk: 'x',
			flow_set: [{ slug: 'join' }],
		}),
		'GET /stages/invitation/invitations/': page(invited),
		[`GET /events/rules/${RULE}/`]: alarm,
	};
	jest.mocked(globalThis.fetch).mockImplementation(async (url, init) => {
		const path = String(url).replace(`${ORIGIN}/api/v3`, '');
		calls.push({
			method: init?.method,
			url: path,
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		const name = `${init?.method} ${path.split('?')[0]}`;
		let reply = authentik[name];
		if (reply instanceof Turns)
			reply =
				reply.replies.length > 1 ? reply.replies.shift() : reply.replies[0];
		if (reply instanceof Status)
			return reply.status === 204 ? done() : json(reply.body, reply.status);
		return name in authentik
			? json(reply)
			: json({ detail: 'Not found.' }, 404);
	});
});
/** What changed something on the server. */
const changes = () =>
	calls
		.filter(({ method }) => method !== 'GET')
		.map(({ method, url, body }) =>
			body === undefined ? [`${method} ${url}`] : [`${method} ${url}`, body],
		);

describe('address and token', () => {
	it.each([
		['auth.example.org', 'https://auth.example.org'],
		[
			'https://auth.example.org/if/admin/#/core/applications',
			'https://auth.example.org',
		],
		['https://auth.example.org/if/user/', 'https://auth.example.org'],
		['https://example.org/sso/api/v3/', 'https://example.org/sso'],
		[
			'https://auth.example.org/application/o/wiki/.well-known/openid-configuration',
			'https://auth.example.org',
		],
		['http://127.0.0.1:9000/', 'http://127.0.0.1:9000'],
	])('reads %s', (given, wanted) => expect(server(given)).toBe(wanted));
	it.each([
		'http://auth.example.org',
		'https://a:b@auth.example.org',
		'https://auth.example.org\\@evil.example',
		'ftp://127.0.0.1',
		'https://',
	])('refuses %s', (given) =>
		expect(() => server(given)).toThrow('Invalid server URL'),
	);

	it('takes the 403 for a wrong token as a refused token', async () => {
		authentik['GET /core/users/me/'] = new Status(403, {
			detail: 'Token invalid/expired',
		});
		expect(await failure(run('account.get', {}))).toMatchObject({
			status: 401,
			message: expect.stringMatching(/\(401\).*token was not accepted/),
		});
	});
	it('keeps the 403 for a missing right', async () => {
		authentik['PATCH /core/users/12/'] = new Status(403, {
			detail: 'You do not have permission to perform this action.',
		});
		expect(await failure(run('users.enable', { userId: 12 }))).toMatchObject({
			status: 403,
			message: expect.stringContaining('may not do this'),
		});
	});
	it('reads a 405 as the fault it stands for', async () => {
		authentik['PATCH /core/users/12/'] = new Status(405, '');
		expect(await failure(run('users.enable', { userId: 12 }))).toMatchObject({
			status: 500,
			message: expect.stringMatching(/server had a fault.*Check the outcome/),
		});
	});
	it('names a field the way it was given', async () => {
		authentik['POST /core/users/'] = new Status(400, {
			groups: ['Invalid pk "x" - object does not exist.'],
		});
		expect(
			(
				await failure(
					run('users.create', { username: 'a', name: 'a', groupIds: [TEAM] }),
				)
			).message,
		).toMatch(/no record with the id given.*Check groupIds/);
	});
});

describe('what never comes back', () => {
	const mail = {
		pk: RULE,
		action: 'email_sent',
		context: {
			body: '<a href="https://auth.example.org/if/flow/join/?itoken=key-of-link">',
			subject: 'Join',
		},
	};
	it.each<[Id, object, string, unknown]>([
		['users.get', { userId: 12 }, 'GET /core/users/12/', person],
		[
			'users.createServiceAccount',
			{ name: 'a' },
			'POST /core/users/service_account/',
			{ user_pk: 13, username: 'a', token: 'key-of-account' },
		],
		[
			'tokens.create',
			{ identifier: 'a', userId: 12, kind: 'api' },
			'POST /core/tokens/',
			{ pk: RULE, identifier: 'a', user: 12, key: 'key-of-token' },
		],
		[
			'grants.list',
			{ kind: 'refresh' },
			'GET /oauth2/refresh_tokens/',
			page({
				pk: 1,
				scope: ['openid'],
				id_token: 'key-of-token',
				provider: oauth,
			}),
		],
		['providers.get', { providerId: 7 }, 'GET /providers/oauth2/7/', oauth],
		[
			'invitations.list',
			{},
			'GET /stages/invitation/invitations/',
			page(invited),
		],
		['events.get', { eventId: RULE }, `GET /events/events/${RULE}/`, mail],
		[
			'events.list',
			{},
			'GET /events/events/',
			page({ pk: RULE, context: { note: { secret: 'key-of-app' } } }),
		],
		[
			'users.get',
			{ userId: 12 },
			'GET /core/users/12/',
			{
				...person,
				attributes: {
					credentials: { value: 'key-of-mail', all: [{ a: ['key-of-vpn'] }] },
				},
			},
		],
		[
			'groups.get',
			{ groupId: TEAM },
			`GET /core/groups/${TEAM}/`,
			{
				...team,
				attributes: { secrets: { app: 'key-a', name: 'key-b', pk: 'key-c' } },
			},
		],
		[
			'policies.get',
			{ policyId: RULE },
			`GET /policies/all/${RULE}/`,
			{ pk: RULE, name: 'a', api_key: 'key-of-service' },
		],
		[
			'notificationTransports.list',
			{},
			'GET /events/transports/',
			page({
				pk: RULE,
				name: 'Slack',
				mode: 'webhook_slack',
				webhook_url: 'https://hooks.example.org/key-of-hook',
			}),
		],
	])('%s leaves out keys', async (id, args, path, reply) => {
		authentik[path] = reply;
		expect(JSON.stringify(await run(id, args))).not.toMatch(/key-of|itoken/);
	});
	it('hides the id of an invitation in events and notifications', async () => {
		const bare = INVITED.replaceAll('-', '');
		const model = {
			pk: bare,
			app: 'authentik_stages_invitation',
			model_name: 'invitation',
			name: 'sam',
		};
		const context = {
			model,
			http_request: {
				method: 'POST',
				path: `/api/v3/stages/invitation/invitations/${INVITED}/send_email/`,
				args: { itoken: INVITED },
			},
			invitation_uuid: bare,
		};
		authentik['GET /events/events/'] = page({
			pk: RULE,
			action: 'model_updated',
			context,
		});
		authentik['GET /events/notifications/'] = page({
			pk: RULE,
			body: `model_updated: {'model': {'pk': '${bare}'}}`,
			event: { pk: RULE, action: 'model_updated' },
		});
		const seen = JSON.stringify([
			await run('events.list', {}),
			await run('notifications.list', {}),
		]);
		expect(seen).toContain('"name":"sam"');
		expect(seen).not.toMatch(new RegExp(`${INVITED}|${bare}`));
	});
	it('gives the link of an invitation where it is asked for', async () =>
		expect(await run('invitations.getLink', { name: 'sam' })).toEqual({
			link: `${ORIGIN}/if/flow/join/?itoken=${INVITED}`,
			expires: '2099-01-31T00:00:00Z',
			singleUse: true,
		}));
});

describe('users', () => {
	it.each<[Id, object]>([
		['users.disable', { userId: 4 }],
		['users.delete', { userId: 4 }],
		['users.setPassword', { userId: 4, password: 'long enough' }],
		['groups.removeMember', { groupId: TEAM, userId: 4 }],
		['roles.removeMember', { roleId: DESK, userId: 4 }],
	])('%s does not touch the user of the token', async (id, args) => {
		expect((await failure(run(id, args))).message).toContain(
			'the user the token belongs to',
		);
		expect(changes()).toEqual([]);
	});
	it('does not go on when it cannot tell who that is', async () => {
		authentik['GET /core/users/me/'] = {};
		expect(
			(await failure(run('users.delete', { userId: 12 }))).message,
		).toContain('nothing was changed');
		expect(changes()).toEqual([]);
	});
	it('merges attributes, and takes one off with null', async () => {
		authentik['PATCH /core/users/12/'] = person;
		await run('users.update', {
			userId: 12,
			attributes: { phone: null, city: 'Pune' },
		});
		expect(changes()).toEqual([
			[
				'PATCH /core/users/12/',
				{
					attributes: {
						department: 'Sales',
						api_token: 'key-of-user',
						city: 'Pune',
					},
				},
			],
		]);
	});
	it('does not lose a value that is not shown', async () => {
		authentik['PATCH /core/users/12/'] = person;
		authentik['GET /core/users/12/'] = {
			...person,
			attributes: { vpn: { ip: '10.0.0.1', password: 'key-of-vpn' } },
		};
		const error = await failure(
			run('users.update', {
				userId: 12,
				attributes: { vpn: { ip: '10.0.0.2' } },
			}),
		);
		expect(error).toMatchObject({
			status: 400,
			message: expect.stringContaining(
				'vpn.password is not shown, and this would delete it',
			),
		});
		expect(changes()).toEqual([]);
		await run('users.update', { userId: 12, attributes: { vpn: null } });
		expect(changes()).toEqual([['PATCH /core/users/12/', { attributes: {} }]]);
	});
	it.each<[Id, string, object, Raw]>(
		['Kim', true, null, 5, { on: true }].flatMap(
			(value): [Id, string, object, Raw][] => [
				['users.update', '/core/users/12/', { userId: 12 }, value],
				['groups.update', `/core/groups/${TEAM}/`, { groupId: TEAM }, value],
			],
		),
	)('%s keeps a name that is not shown', async (id, path, args, value) => {
		const attributes = { api_keys: { 'a1b2-c3d4': value, door: true } };
		const saved = { ...(id === 'users.update' ? person : team), attributes };
		authentik[`GET ${path}`] = saved;
		authentik[`PATCH ${path}`] = saved;
		for (const less of [{}, { door: true }, { '1': value, door: true }]) {
			const error = await failure(
				run(id, { ...args, attributes: { api_keys: less } }),
			);
			expect(error).toMatchObject({
				status: 400,
				message: expect.stringContaining(
					'api_keys.[hidden] 1 is not shown, and this would delete it',
				),
			});
			expect(error.message).not.toContain('a1b2');
		}
		expect(changes()).toEqual([]);
		await run(id, { ...args, attributes });
		expect(changes()).toEqual([[`PATCH ${path}`, { attributes }]]);
	});
	it('hides in claims and mappings what it hides in the user', async () => {
		authentik['GET /core/users/12/'] = {
			...person,
			attributes: { app_password: 'key-of-app', vpn: { pin: 471199 } },
			groups_obj: [{ pk: TEAM }],
		};
		authentik['GET /core/groups/'] = page({
			...team,
			attributes: { wifi_password: 'key-of-wifi' },
		});
		const claims = {
			sub: 'a',
			auth_time: 1,
			ak_proxy: { user_attributes: { app_password: 'key-of-app', room: '1' } },
			door: 471199,
			note: 'use key-of-wifi here',
		};
		const shown = {
			sub: 'a',
			auth_time: 1,
			ak_proxy: { user_attributes: { app_password: '[hidden]', room: '1' } },
			door: '[hidden]',
			note: 'use [hidden] here',
		};
		authentik['GET /providers/oauth2/7/preview_user/'] = { preview: claims };
		authentik['GET /providers/saml/7/preview_user/'] = {
			preview: {
				attributes: [{ Name: 'x', FriendlyName: 'password', Value: ['other'] }],
				nameID: 'a',
			},
		};
		authentik[`POST /propertymappings/all/${MAPPING}/test/`] = new Turns([
			{ successful: true, result: JSON.stringify(claims) },
			{ successful: true, result: 'key-of-app' },
		]);
		expect(
			await run('providers.previewClaims', {
				protocol: 'oauth2',
				providerId: 7,
				userId: 12,
			}),
		).toEqual({ claims: shown });
		expect(
			await run('providers.previewClaims', {
				protocol: 'saml',
				providerId: 7,
				userId: 12,
			}),
		).toEqual({
			claims: {
				attributes: [
					{ Name: 'x', FriendlyName: 'password', Value: ['[hidden]'] },
				],
				nameID: 'a',
			},
		});
		expect(
			await run('mappings.test', { mappingId: MAPPING, userId: 12 }),
		).toEqual({ successful: true, result: shown });
		expect(
			await run('mappings.test', { mappingId: MAPPING, userId: 12 }),
		).toEqual({ successful: true, result: '[hidden]' });
	});
	it('hides a short secret where it is the whole value', async () => {
		authentik['GET /core/users/12/'] = {
			...person,
			attributes: {
				pin: 1234,
				otp: '0042',
				vpn: { password: 'abc', secret_set: true, token: '' },
			},
			groups_obj: [{ pk: TEAM }],
		};
		authentik['GET /core/groups/'] = page({
			...team,
			attributes: { wifi_key: 77 },
		});
		authentik[`GET /core/groups/${TEAM}/`] = {
			pk: TEAM,
			attributes: { wifi_key: 77 },
		};
		const claims = {
			door: 1234,
			text: '1234',
			codes: ['0042', 42],
			vpn: { a: 'abc' },
			wifi: '77',
			empty: '',
			on: true,
			other: 12345,
			note: 'abcdef since 1234',
			sub: '12',
		};
		const shown = {
			door: '[hidden]',
			text: '[hidden]',
			codes: ['[hidden]', '[hidden]'],
			vpn: { a: '[hidden]' },
			wifi: '[hidden]',
			empty: '',
			on: true,
			other: 12345,
			note: 'abcdef since [hidden]',
			sub: '12',
		};
		authentik['GET /providers/oauth2/7/preview_user/'] = { preview: claims };
		authentik[`POST /propertymappings/all/${MAPPING}/test/`] = new Turns(
			[claims, 1234, '0042', { wifi: 77, door: 1234 }].map((result) => ({
				successful: true,
				result: JSON.stringify(result),
			})),
		);
		expect(
			await run('providers.previewClaims', {
				protocol: 'oauth2',
				providerId: 7,
				userId: 12,
			}),
		).toEqual({ claims: shown });
		for (const result of [shown, '[hidden]', '[hidden]'])
			expect(
				await run('mappings.test', { mappingId: MAPPING, userId: 12 }),
			).toEqual({ successful: true, result });
		// Only what this group has, as no user was named.
		expect(
			await run('mappings.test', { mappingId: MAPPING, groupId: TEAM }),
		).toEqual({ successful: true, result: { wifi: '[hidden]', door: 1234 } });
	});
	it('hides what is a pair of a name and a value in the user', async () => {
		authentik['GET /core/users/12/'] = {
			...person,
			attributes: {
				claims: [
					{ name: 'pin', value: 1234 },
					{ name: 'room', value: '2.14' },
				],
				list: [
					['otp', '7733'],
					['room', '3.1'],
				],
			},
		};
		const reply = {
			passing: false,
			messages: ['1234', 'the code is 7733.', 'room 2.14'],
			log_messages: [],
		};
		authentik[`POST /policies/all/${RULE}/test/`] = reply;
		authentik['GET /providers/oauth2/7/preview_user/'] = {
			preview: { door: 1234, codes: ['1234', 7733], room: '2.14' },
		};
		authentik[`POST /propertymappings/all/${MAPPING}/test/`] = {
			successful: true,
			result: '{"door": 1234, "room": "3.1"}',
		};
		expect(
			await run('policies.test', { policyId: RULE, userId: 12 }),
		).toMatchObject({
			messages: ['[hidden]', 'the code is [hidden].', 'room 2.14'],
		});
		expect(
			await run('providers.previewClaims', {
				protocol: 'oauth2',
				providerId: 7,
				userId: 12,
			}),
		).toEqual({
			claims: {
				door: '[hidden]',
				codes: ['[hidden]', '[hidden]'],
				room: '2.14',
			},
		});
		expect(
			await run('mappings.test', { mappingId: MAPPING, userId: 12 }),
		).toEqual({ successful: true, result: { door: '[hidden]', room: '3.1' } });
	});
	it('hides what a user has from the groups above theirs', async () => {
		authentik['GET /core/users/12/'] = {
			...person,
			groups_obj: [{ pk: TEAM }],
		};
		authentik['GET /core/groups/'] = page({ ...team, parents: [ABOVE] });
		authentik[`GET /core/groups/${TEAM}/`] = { ...team, parents: [ABOVE] };
		authentik[`GET /core/groups/${ABOVE}/`] = {
			...team,
			pk: ABOVE,
			attributes: { wifi_password: 'key-from-above' },
		};
		authentik[`POST /propertymappings/all/${MAPPING}/test/`] = {
			successful: true,
			result: '{"net": "key-from-above"}',
		};
		for (const who of [{ userId: 12 }, { groupId: TEAM }])
			expect(
				await run('mappings.test', { mappingId: MAPPING, ...who }),
			).toEqual({ successful: true, result: { net: '[hidden]' } });
		// Without a look at all groups it would show what it does not know.
		calls = [];
		for (const groups of [
			new Status(403, {
				detail: 'You do not have permission to perform this action.',
			}),
			page(),
		]) {
			authentik['GET /core/groups/'] = groups;
			expect(
				await failure(run('mappings.test', { mappingId: MAPPING, userId: 12 })),
			).toMatchObject({
				status: 403,
				message: expect.stringContaining('authentik_core.view_group'),
			});
		}
		expect(changes()).toEqual([]);
	});
	it('hides it in the texts of policies and of a mapping that fails', async () => {
		authentik['GET /core/users/12/'] = {
			...person,
			attributes: { app_password: 'key-of-app', pin: 1234 },
		};
		authentik['GET /core/users/me/'] = { user: { ...me, is_superuser: true } };
		const reply = {
			passing: false,
			messages: ['code key-of-app', '1234', 'since 1234'],
			log_messages: [{ event: 'got key-of-app' }],
		};
		const shown = {
			passing: false,
			messages: ['code [hidden]', '[hidden]', 'since [hidden]'],
			log: ['got [hidden]'],
		};
		authentik[`POST /policies/all/${RULE}/test/`] = reply;
		authentik['GET /core/applications/wiki/check_access/'] = reply;
		authentik[`POST /propertymappings/all/${MAPPING}/test/`] = {
			successful: false,
			result: "ValueError: invalid literal: 'key-of-app'",
		};
		expect(await run('policies.test', { policyId: RULE, userId: 12 })).toEqual(
			shown,
		);
		expect(
			await run('applications.checkAccess', {
				application: 'wiki',
				userId: 12,
			}),
		).toEqual(shown);
		expect(
			await run('mappings.test', { mappingId: MAPPING, userId: 12 }),
		).toEqual({
			successful: false,
			error: "ValueError: invalid literal: '[hidden]'",
		});
		// A policy runs its code, so the look comes before it.
		authentik['GET /core/users/12/'] = new Status(404, {
			detail: 'No User matches the given query.',
		});
		calls = [];
		expect(
			await failure(run('policies.test', { policyId: RULE, userId: 12 })),
		).toMatchObject({ status: 404 });
		expect(changes()).toEqual([]);
	});
	it('leaves out the texts of a check when the token may not read its own user', async () => {
		authentik['GET /core/applications/wiki/check_access/'] = {
			passing: true,
			messages: ['code key-of-app'],
			log_messages: [],
		};
		for (const status of [403, 404]) {
			authentik['GET /core/users/4/'] = new Status(status, { detail: 'x' });
			expect(
				await run('applications.checkAccess', {
					application: 'wiki',
					userId: 4,
				}),
			).toEqual({ passing: true });
		}
		authentik['GET /core/users/4/'] = new Status(503, {});
		expect(
			await failure(
				run('applications.checkAccess', { application: 'wiki', userId: 4 }),
			),
		).toMatchObject({ status: 503 });
	});
	it.each([
		'users.list',
		'groups.list',
		'applications.list',
		'tokens.list',
		'invitations.list',
		'sessions.list',
	] as const)('%s takes words and no query', (id) => {
		expect(inputs[id].safeParse({ search: 'kim, sales & co' }).success).toBe(
			true,
		);
		for (const search of [
			'attributes.pin > 4710',
			'attributes.a startswith "h"',
			'a = 1',
			'a ~ 1',
			'a in (1)',
			'a < 1',
		])
			expect(inputs[id].safeParse({ search }).success).toBe(false);
	});
	it.each(['events.list', 'events.getVolume'] as const)(
		'%s has no search, which would find what is hidden',
		(id) => expect(inputs[id].safeParse({ search: 'a' }).success).toBe(false),
	);
	it('still names the token or secret an event is about', async () => {
		const secret = {
			app: 'authentik_core',
			model_name: 'token',
			name: 'backup',
			pk: RULE,
		};
		authentik[`GET /events/events/${RULE}/`] = {
			pk: RULE,
			context: { secret, token: { ...secret, key: 'x' } },
		};
		expect(await run('events.get', { eventId: RULE })).toMatchObject({
			event: {
				context: { secret, token: { name: '[hidden]', key: '[hidden]' } },
			},
		});
	});
	it('does not turn a number that is too large into nothing', async () => {
		jest
			.mocked(globalThis.fetch)
			.mockImplementationOnce(
				async () =>
					new Response('{"pk":12,"attributes":{"badge":1e400,"note":"keep"}}'),
			);
		expect(
			(
				await failure(
					run('users.update', { userId: 12, attributes: { city: 'Bonn' } }),
				)
			).message,
		).toContain('more than 15 digits');
		expect(changes()).toEqual([]);
	});
	it('does not write a number back that it could not read', async () => {
		authentik['GET /core/users/12/'] = {
			...person,
			attributes: { badge: 12345678901234567000 },
		};
		expect(
			(await failure(run('users.update', { userId: 12, attributes: { a: 1 } })))
				.message,
		).toContain('more than 15 digits');
		expect(await run('users.get', { userId: 12 })).toMatchObject({
			user: { attributes: { badge: '[number with more than 15 digits]' } },
		});
	});
	it('takes the only email stage, and asks when there are more', async () => {
		authentik['POST /core/users/12/recovery_email/'] = NOTHING;
		authentik['GET /stages/email/'] = new Turns([
			page({ pk: FLOW, name: 'a' }),
			page({ pk: FLOW, name: 'a' }, { pk: CERT, name: 'b' }),
		]);
		expect(await run('users.sendRecoveryEmail', { userId: 12 })).toEqual({
			done: true,
		});
		expect(changes()).toEqual([
			['POST /core/users/12/recovery_email/', { email_stage: FLOW }],
		]);
		expect(
			(await failure(run('users.sendRecoveryEmail', { userId: 12 }))).message,
		).toContain(`a (${FLOW}), b (${CERT})`);
	});
	it('only deletes a device of this user', async () => {
		authentik['GET /authenticators/admin/all/'] = [
			{
				pk: 4,
				meta_model_name: 'authentik_stages_authenticator_totp.totpdevice',
			},
		];
		authentik['DELETE /authenticators/admin/totp/4/'] = NOTHING;
		expect(
			(
				await failure(
					run('users.deleteDevice', {
						userId: 12,
						kind: 'static',
						deviceId: '4',
					}),
				)
			).message,
		).toContain('no such device');
		expect(
			await run('users.deleteDevice', {
				userId: 12,
				kind: 'totp',
				deviceId: '4',
			}),
		).toEqual({ deleted: true });
	});
});

describe('the last person with full rights', () => {
	const boss = { ...person, is_superuser: true };
	const LAST = 'nobody who can sign in would have full rights';
	/** Full rights come from Admins (ABOVE), and Team is below it. */
	beforeEach(() => {
		authentik['GET /core/users/me/'] = {
			user: { ...me, pk: 4, groups: [], roles: [] },
		};
		authentik['GET /core/users/12/'] = boss;
		authentik['GET /core/users/'] = page(
			boss,
			{ ...boss, pk: 13, type: 'service_account' },
			{ ...boss, pk: 14, is_active: false },
		);
		authentik['GET /core/groups/'] = page({
			pk: ABOVE,
			is_superuser: true,
			children: [TEAM],
		});
		authentik[`GET /core/groups/${TEAM}/`] = { ...team, parents: [ABOVE] };
		authentik['GET /policies/bindings/'] = page();
		authentik['PATCH /core/users/12/'] = boss;
		authentik['DELETE /core/users/12/'] =
			authentik[`DELETE /core/groups/${TEAM}/`] =
			authentik[`POST /core/groups/${TEAM}/remove_user/`] =
				NOTHING;
		authentik[`PATCH /core/groups/${TEAM}/`] = team;
	});
	it.each<[Id, object]>([
		['users.disable', { userId: 12 }],
		['users.delete', { userId: 12 }],
	])('%s keeps them', async (id, args) => {
		expect(await failure(run(id, args))).toMatchObject({
			status: 400,
			message: expect.stringContaining(LAST),
		});
		authentik['GET /core/groups/'] = new Status(403, {
			detail: 'You do not have permission to perform this action.',
		});
		expect(await failure(run(id, args))).toMatchObject({
			status: 403,
			message: expect.stringContaining('cannot see who else'),
		});
		authentik['GET /core/groups/'] = page({ pk: ABOVE, is_superuser: true });
		expect((await failure(run(id, args))).message).toContain(
			'could not be read',
		);
		expect(changes()).toEqual([]);
		// Somebody else has them through the group below.
		authentik['GET /core/groups/'] = page({
			pk: ABOVE,
			is_superuser: true,
			children: [TEAM],
		});
		authentik['GET /core/users/'] = new Turns([
			page(boss),
			page({ ...boss, pk: 15 }),
		]);
		await run(id, args);
		expect(changes()).toHaveLength(1);
	});
	it.each<[Id, object]>([
		['groups.removeMember', { groupId: TEAM, userId: 12 }],
		['groups.update', { groupId: TEAM, parentIds: [] }],
		['groups.delete', { groupId: TEAM }],
	])('%s does not take the rights of a group from them', async (id, args) => {
		const members = new Turns([page(), page(boss)]);
		authentik['GET /core/users/'] = members;
		expect((await failure(run(id, args))).message).toContain(LAST);
		expect(changes()).toEqual([]);
		// They are in the group with full rights themselves too.
		authentik['GET /core/users/'] = page(boss);
		await run(id, args);
		expect(changes()).toHaveLength(1);
	});
	it('does not let two at once lock each other out', async () => {
		const people = [boss, { ...boss, pk: 13 }];
		const list = () => page(...people.filter((one) => one.is_active));
		authentik['GET /core/users/13/'] = people[1];
		const answer = jest
			.mocked(globalThis.fetch)
			.getMockImplementation() as typeof fetch;
		jest.mocked(globalThis.fetch).mockImplementation(async (url, init) => {
			const [, pk] = /\/core\/users\/(\d+)\/$/.exec(String(url)) ?? [];
			if (init?.method === 'PATCH')
				for (const one of people)
					if (String(one.pk) === pk) one.is_active = false;
			authentik['PATCH /core/users/13/'] = people[1];
			authentik['GET /core/users/'] = list();
			return answer(url, init);
		});
		const both = await Promise.allSettled(
			[12, 13].map((userId) => run('users.disable', { userId })),
		);
		expect(both.map(({ status }) => status).sort()).toEqual([
			'fulfilled',
			'rejected',
		]);
		expect(list().results).toHaveLength(1);
		// The refusal of one does not stop the next.
		people.forEach((one) => (one.is_active = true));
		await run('users.disable', { userId: 13 });
		expect(list().results).toHaveLength(1);
	});
	it('lets a group move below another one with full rights', async () => {
		authentik['GET /core/groups/'] = page(
			{ pk: ABOVE, is_superuser: true, children: [TEAM] },
			{ pk: DESK, is_superuser: true, children: [] },
		);
		authentik[`GET /core/groups/${DESK}/`] = { ...team, pk: DESK, parents: [] };
		authentik['GET /core/users/'] = new Turns([page(), page(), page(boss)]);
		await run('groups.update', { groupId: TEAM, parentIds: [DESK] });
		expect(changes()).toHaveLength(1);
	});
	it('does not look for anybody when the user is a program or has no full rights', async () => {
		authentik['GET /core/users/'] = page();
		for (const one of [
			{ ...boss, type: 'service_account' },
			{ ...boss, is_active: false },
			{ ...boss, is_superuser: false },
		]) {
			authentik['GET /core/users/12/'] = one;
			await run('users.disable', { userId: 12 });
		}
		expect(changes()).toHaveLength(3);
	});
});

describe('names of secrets', () => {
	it.each([
		'app_password',
		'signing_key',
		'access_key',
		'wifiPsk',
		'pwd',
		'pin',
		'apiKey',
		'API-KEY',
		'clientSecret',
		'totp',
		'basic_auth',
		'vpnPass',
		'webhook_url',
		'Passwort',
		'SSHKey',
		'sshkey',
		'pin1',
		'PINCode',
		'doorpin',
		'door_code',
		'recovery_codes',
		'public_wifi_password',
		'Contraseña',
	])('%s is one', (name) => expect(secret(name)).toBe(true));
	it.each([
		'department',
		'author',
		'keyboard',
		'authorized_application',
		'auth_method',
		'auth_time',
		'password_field',
		'key_type',
		'num_historical_passwords',
		'sshPublicKey',
		'public_api_key',
		'compass',
		'spinning',
		'monkey',
		'postal_code',
		'error_code',
		'oauth2',
		'access_code_validity',
	])('%s is none', (name) => expect(secret(name)).toBe(false));
	it.each([
		['api_key = "s3cret"', 'api_key = "[hidden]"'],
		[
			"conf = {'token': 's3cret', 'room': 'a'}",
			"conf = {'token': \"[hidden]\", 'room': 'a'}",
		],
		[
			'if request.context["prompt_data"]["password"] == "s3cret":',
			'if request.context["prompt_data"]["password"] == "[hidden]":',
		],
		['key: str = f"""s3\ncret"""', 'key: str = "[hidden]"'],
		['pin = 4711', 'pin = "[hidden]"'],
		[
			'h = {"Authorization": "Bearer s3cret-key-1", "Accept": "text"}',
			'h = {"Authorization": "[hidden]", "Accept": "text"}',
		],
		['curl -H Bearer s3cret-key-1', 'curl -H Bearer [hidden]'],
		[
			'requests.get("https://a.example.org", auth=("joe", "s3cret"))',
			'requests.get("https://a.example.org", auth=("[hidden]", "[hidden]"))',
		],
		[
			'"https://joe:s3cret@a.example.org/x"',
			'"https://[hidden]@a.example.org/x"',
		],
		[
			'"https://a.example.org/x?room=1&token=s3cret"',
			'"https://a.example.org/x?room=1&token=[hidden]"',
		],
		['u = "https://hooks.example.org/services/s3cret"', 'u = "[hidden]"'],
		[
			'-----BEGIN RSA PRIVATE KEY-----\ns3cret\n-----END RSA PRIVATE KEY----- x',
			'[hidden] x',
		],
	])('takes it out of %s', (text, wanted) => expect(veil(text)).toBe(wanted));
	it.each([
		'return {"groups": [group.name for group in user.ak_groups.all()]}',
		'ak_message("Basic authentication is off")',
		'password_field = "password"',
		'x == "y"',
	])('leaves %s', (text) => expect(veil(text)).toBe(text));
	it('knows a pair of a name and a value', () => {
		expect(
			clean([
				{
					Name: 'https://example.org/claims/password',
					FriendlyName: 'pw',
					Value: ['a'],
				},
				{ key: 'room', value: 'b' },
				{ name: 'pin', value: 1234 },
			]),
		).toEqual([
			{
				Name: 'https://example.org/claims/password',
				FriendlyName: 'pw',
				Value: ['[hidden]'],
			},
			{ key: 'room', value: 'b' },
			{ name: 'pin', value: '[hidden]' },
		]);
	});
	it.each<[Raw, Raw]>([
		[
			{ key: 'pin', value: 1 },
			{ key: 'pin', value: '[hidden]' },
		],
		[
			{ Key: 'door PIN', VALUE: 'x9' },
			{ Key: 'door PIN', VALUE: '[hidden]' },
		],
		[
			{ title: 'PIN', val: 5 },
			{ title: 'PIN', val: '[hidden]' },
		],
		[
			{ field: 'otp', old_value: 1, newValue: '2' },
			{ field: 'otp', old_value: '[hidden]', newValue: '[hidden]' },
		],
		[
			{ claim_type: 'pin', value: { now: 1 } },
			{ claim_type: 'pin', value: { now: '[hidden]' } },
		],
		[
			[
				['pin', 1],
				['room', 2],
			],
			[
				['pin', '[hidden]'],
				['room', 2],
			],
		],
		[
			['pwd', 'mfa'],
			['pwd', 'mfa'],
		],
		[
			{ api_keys: { 'a1b2-c3d4': 'Kim', door: 'x' } },
			{ api_keys: { '[hidden] 1': '[hidden]', door: '[hidden]' } },
		],
		[{ api_key_2024: 'x' }, { api_key_2024: '[hidden]' }],
	])('hides in %j', (value, wanted) => {
		expect(clean(value)).toEqual(wanted);
		// What is hidden in the record is known, so it stays hidden under another name.
		for (const one of secrets(value))
			expect(
				clean({ other: one, text: [String(one)] }, secrets(value)),
			).toEqual({ other: '[hidden]', text: ['[hidden]'] });
		expect(secrets(value).length > 0).toBe(
			JSON.stringify(wanted).includes('[hidden]'),
		);
		expect(masked(clean(value))).toBe(
			JSON.stringify(wanted).includes('[hidden]'),
		);
	});
	const PUBLIC =
		'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIJNKwYYtv4FxEhhDRqbtLuJ7j+xzdGOU5JG8JsnfPDZx kim@laptop';
	const PEM =
		'-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEA\n-----END PUBLIC KEY-----';
	it.each([
		PUBLIC,
		PUBLIC.replace(' kim@laptop', ''),
		`${PUBLIC}\n${PUBLIC}\n`,
		PEM,
		`${PEM}\n${PEM.replaceAll('PUBLIC KEY', 'CERTIFICATE')}\n`,
	])('shows a public key: %s', (value) => {
		expect(clean({ ssh_keys: [value] })).toEqual({ ssh_keys: [value] });
		expect(secrets({ ssh_keys: [value] })).toEqual([]);
	});
	it.each([
		'ssh-2026-winter',
		'ssh-ed25519 AAAA kim',
		'ssh-rsa hunter',
		'sk-ssh-hunter',
		'ecdsa-sha2-hunter',
		`${PUBLIC}\nhunter`,
		`hunter ${PUBLIC}`,
		'-----BEGIN CERTIFICATE-----hunter',
		`${PEM}\nhunter`,
		PEM.replace('END PUBLIC', 'END PRIVATE'),
	])('hides what only looks like one: %s', (value) => {
		expect(clean({ app_password: value })).toEqual({
			app_password: '[hidden]',
		});
		expect(secrets({ app_password: value })).toEqual([value]);
	});
	it.each<[string, Raw[], string]>([
		['code 1234, or (1234).', [1234], 'code [hidden], or ([hidden]).'],
		[
			'1234-05-06, 12.1234, a1234 and 12345',
			[1234],
			'1234-05-06, 12.1234, a1234 and 12345',
		],
		['a+b* or a+b', ['a+b*'], '[hidden] or a+b'],
		['abcdefghi', ['abcdef', 'abcdefghi'], '[hidden]'],
		['no 12345678901234567890', [12345678901234567890], 'no [hidden]'],
		['01234', [1234], '[hidden]'],
		['ab is short', ['ab'], 'ab is short'],
	])('takes what is known out of %s', (text, known, wanted) =>
		expect(clean(text, known)).toBe(wanted),
	);
	it('is quick with odd texts', () => {
		// CPU time, because the clock also counts the time other suites take.
		const before = process.cpuUsage();
		for (const piece of [
			'a',
			'"',
			'a="',
			"a='''",
			'auth=(',
			'http://',
			'?a=',
			'Bearer ',
			'-----BEGIN PRIVATE KEY-----',
			'\\"',
			'http://hook',
		])
			veil(piece.repeat(20_000));
		for (const piece of [
			'a',
			' ',
			'ssh-',
			'\n',
			'-----BEGIN CERTIFICATE-----',
			'-----BEGIN CERTIFICATE-----a-----END CERTIFICATE-----',
			'1',
			'1 ',
		])
			clean(
				{
					[piece.repeat(20_000)]: 1,
					ssh_key: piece.repeat(20_000) + '!',
					note: piece.repeat(20_000),
				},
				[1234, 'a-1', 'abcdef'],
			);
		const { user, system } = process.cpuUsage(before);
		expect(user + system).toBeLessThan(5_000_000);
	});
	it.each<[string, Raw, Raw, string | undefined]>([
		['vpn', { ip: '1', password: 'a' }, { ip: '2' }, 'vpn.password'],
		['vpn', { ip: '1', password: 'a' }, 'off', 'vpn.password'],
		['vpn', { all: [{ pin: 1 }] }, { all: [] }, 'vpn.all.0.pin'],
		['vpn', { ip: '1', password: 'a' }, { password: 'b' }, undefined],
		['vpn', { ip: '1', password: 'a' }, { password: null }, undefined],
		['password', 'a', 'b', undefined],
		['badge', { no: 12345678901234567000 }, {}, 'badge.no'],
		['new', undefined, { a: 1 }, undefined],
		['api_keys', { 'a1b2-c3d4': 'Kim' }, { 'a1b2-c3d4': 'Kim' }, undefined],
		['api_keys', { 'a1b2-c3d4': 'Kim' }, {}, 'api_keys.[hidden] 1'],
		[
			'api_keys',
			{ door: 'a', 'a1b2-c3d4': true },
			{ door: 'b' },
			'api_keys.[hidden] 2',
		],
		['api_keys', { 'a1b2-c3d4': true }, { 'a1b2-c3d4': null }, undefined],
		[
			'api_keys',
			{ 'a1b2-c3d4': { pin: 1 } },
			{ 'a1b2-c3d4': {} },
			'api_keys.[hidden] 1.pin',
		],
		['api_keys', { 'a1b2-c3d4': { on: true } }, 'off', 'api_keys.[hidden] 1'],
		['api_keys', { constructor: 'a' }, {}, 'api_keys.constructor'],
		['vpn', { 'a1b2-c3d4': true }, {}, undefined],
	])('%s: %j to %j loses %s', (name, saved, next, wanted) =>
		expect(lost(name, saved, next)).toBe(wanted),
	);
});

describe('groups and roles', () => {
	it('does not make a circle of groups', async () => {
		expect(
			(
				await failure(
					run('groups.update', { groupId: TEAM, parentIds: [ABOVE] }),
				)
			).message,
		).toContain('below itself');
		expect(changes()).toEqual([]);
	});
	it.each<[Id, object, string]>([
		['groups.update', { groupId: ABOVE, roleIds: [] }, 'is in this group'],
		['groups.delete', { groupId: ABOVE }, 'is in this group'],
		[
			'groups.removeMember',
			{ groupId: TEAM, userId: 9 },
			'not a direct member',
		],
		['roles.delete', { roleId: DESK }, 'has this role'],
		[
			'roles.removePermission',
			{ roleId: DESK, permission: 'a.b' },
			'has this role',
		],
	])('%s refuses %j', async (id, args, words) => {
		expect((await failure(run(id, args))).message).toContain(words);
		expect(changes()).toEqual([]);
	});
	it('keeps a group with full rights', async () => {
		authentik[`GET /core/groups/${TEAM}/`] = { ...team, is_superuser: true };
		expect(
			(await failure(run('groups.delete', { groupId: TEAM }))).message,
		).toContain('full rights');
	});
	const OPENS = 'keeps Wiki from being open to everybody';
	const mine = { ...access, group: null, user: 12 };
	it.each<[Id, object, object]>([
		['groups.delete', { groupId: TEAM }, access],
		['users.delete', { userId: 12 }, mine],
	])('%s does not open an application to everybody', async (id, args, rule) => {
		authentik['GET /policies/bindings/'] = page(rule);
		expect((await failure(run(id, args))).message).toContain(OPENS);
		// One that ends by itself, is off or only on trial does not keep it closed.
		for (const other of [
			{ expiring: true },
			{ enabled: false },
			{ dry_run: true },
		]) {
			authentik['GET /policies/bindings/'] = page(rule, {
				...access,
				pk: DESK,
				group: ABOVE,
				...other,
			});
			expect((await failure(run(id, args))).message).toContain(OPENS);
		}
		// Nothing at all to see is no answer.
		authentik['GET /policies/bindings/'] = new Status(403, {
			detail: 'You do not have permission to perform this action.',
		});
		expect(await failure(run(id, args))).toMatchObject({
			status: 403,
			message: expect.stringContaining('cannot see access rules'),
		});
		expect(changes()).toEqual([]);
	});
	it('says when an application is open after all', async () => {
		authentik['GET /policies/bindings/'] = new Turns([
			page(access, { ...access, pk: DESK, group: ABOVE }),
			page(),
		]);
		authentik[`DELETE /core/groups/${TEAM}/`] = NOTHING;
		const error = await failure(run('groups.delete', { groupId: TEAM }));
		expect(error.message).toContain(
			'it is deleted, but another rule of Wiki went away',
		);
		expect(error).not.toHaveProperty('status');
	});
	it.each([
		['another rule stays', page(access, { ...access, pk: DESK, group: ABOVE })],
		['the rule was off', page({ ...access, enabled: false })],
	])('deletes a group when %s', async (_, rules) => {
		authentik['GET /policies/bindings/'] = rules;
		authentik[`DELETE /core/groups/${TEAM}/`] = NOTHING;
		expect(await run('groups.delete', { groupId: TEAM })).toEqual({
			deleted: true,
		});
	});
	it.each<[Id, object, string, string]>([
		['users.delete', { userId: 12 }, 'user', 'DELETE /core/users/12/'],
		[
			'groups.delete',
			{ groupId: TEAM },
			'group',
			`DELETE /core/groups/${TEAM}/`,
		],
	])('%s names the systems it deletes in too', async (id, args, what, path) => {
		authentik['GET /policies/bindings/'] = page();
		authentik[path] = NOTHING;
		authentik[`GET /providers/scim_${what}s/`] = page({ id: 'a', provider: 3 });
		authentik['GET /providers/scim/3/'] = { pk: 3, name: 'Chat' };
		authentik[`GET /providers/google_workspace_${what}s/`] = page({
			id: 'b',
			provider: 5,
		});
		authentik['GET /providers/google_workspace/5/'] = {
			pk: 5,
			name: 'Mail',
			[`${what}_delete_action`]: 'suspend',
		};
		expect(await failure(run(id, args))).toMatchObject({
			status: 400,
			message: expect.stringMatching(
				/deleteSyncedAccounts has to be true.*: Chat \(SCIM\), Mail \(Google Workspace, only locked there\)\.$/,
			),
		});
		authentik[`GET /providers/scim_${what}s/`] = new Status(403, {
			detail: 'You do not have permission to perform this action.',
		});
		expect(await failure(run(id, args))).toMatchObject({
			status: 403,
			message: expect.stringContaining('cannot see whether'),
		});
		expect(changes()).toEqual([]);
		expect(await run(id, { ...args, deleteSyncedAccounts: true })).toEqual({
			deleted: true,
		});
	});
	const scim = {
		pk: 3,
		name: 'Chat',
		meta_model_name: 'authentik_providers_scim.scimprovider',
		assigned_backchannel_application_slug: 'wiki',
	};
	it.each<[Id, object, string]>([
		['groups.delete', { groupId: TEAM }, `DELETE /core/groups/${TEAM}/`],
		[
			'groups.update',
			{ groupId: TEAM, parentIds: [] },
			`PATCH /core/groups/${TEAM}/`,
		],
	])(
		'%s asks before accounts in a SCIM app go with it',
		async (id, args, path) => {
			authentik[`GET /core/groups/${TEAM}/`] = { ...team, parents: [ABOVE] };
			authentik[`GET /core/groups/${ABOVE}/`] = { ...team, pk: ABOVE };
			authentik['GET /core/users/me/'] = { user: { ...me, groups: [] } };
			authentik[path] = path.startsWith('DELETE') ? NOTHING : team;
			authentik['GET /providers/scim/'] = page(scim);
			authentik['GET /policies/bindings/'] = page({ ...access, group: ABOVE });
			expect(await failure(run(id, args))).toMatchObject({
				status: 400,
				message: expect.stringContaining(
					'lose their account in Chat (SCIM) too',
				),
			});
			authentik['GET /providers/scim/'] = new Status(403, {
				detail: 'You do not have permission to perform this action.',
			});
			expect(await failure(run(id, args))).toMatchObject({
				status: 403,
				message: expect.stringContaining('cannot see whether'),
			});
			expect(changes()).toEqual([]);
			await run(id, { ...args, deleteSyncedAccounts: true });
			// A rule for another group, one that is off, and a provider without an application take nothing.
			for (const rule of [{ group: DESK }, { group: ABOVE, enabled: false }]) {
				authentik['GET /providers/scim/'] = page(scim);
				authentik['GET /policies/bindings/'] = page({ ...access, ...rule });
				await run(id, args);
			}
			authentik['GET /providers/scim/'] = page({
				...scim,
				assigned_backchannel_application_slug: null,
			});
			authentik['GET /policies/bindings/'] = page({ ...access, group: ABOVE });
			await run(id, args);
			expect(changes()).toHaveLength(4);
		},
	);
	it('does not ask where the provider leaves the account alone', async () => {
		authentik['GET /policies/bindings/'] = page();
		authentik['GET /providers/microsoft_entra_users/'] = page({
			id: 'b',
			provider: 5,
		});
		authentik['GET /providers/microsoft_entra/5/'] = {
			pk: 5,
			name: 'Mail',
			user_delete_action: 'do_nothing',
		};
		authentik['DELETE /core/users/12/'] = NOTHING;
		expect(await run('users.delete', { userId: 12 })).toEqual({
			deleted: true,
		});
	});
	it('looks a permission up before it gives it', async () => {
		authentik['GET /rbac/permissions/'] = page({
			app_label: 'authentik_core',
			codename: 'view_user',
			model: 'user',
		});
		const args = {
			roleId: RULE,
			permission: 'authentik_core.view_user',
			object: { model: 'authentik_core.group', id: TEAM },
		};
		expect((await failure(run('roles.addPermission', args))).message).toContain(
			'for a record of the kind authentik_core.user',
		);
		authentik['GET /rbac/permissions/'] = page();
		expect((await failure(run('roles.addPermission', args))).message).toContain(
			'no such permission',
		);
		expect(changes()).toEqual([]);
	});
});

describe('applications', () => {
	it.each<[Id, object]>([
		['applications.removeAccess', {}],
		['applications.updateAccess', { enabled: false }],
	])('%s does not open an application unless told to', async (id, more) => {
		authentik[`DELETE /policies/bindings/${RULE}/`] = NOTHING;
		authentik[`PATCH /policies/bindings/${RULE}/`] = access;
		const args = { application: 'wiki', accessId: RULE, ...more };
		expect((await failure(run(id, args))).message).toContain('allowEverybody');
		expect(changes()).toEqual([]);
		await run(id, { ...args, allowEverybody: true });
		expect(changes()).toHaveLength(1);
	});
	const other = { ...access, pk: DESK, group: ABOVE };
	it.each<[Id, object, string, Raw[]]>([
		[
			'applications.removeAccess',
			{},
			`POST /policies/bindings/`,
			[`DELETE /policies/bindings/${RULE}/`],
		],
		[
			'applications.updateAccess',
			{ enabled: false },
			`PATCH /policies/bindings/${RULE}/`,
			[
				`PATCH /policies/bindings/${RULE}/`,
				{ target: APP, group: TEAM, enabled: false },
			],
		],
	])(
		'%s puts the rule back when the other one went away in the same moment',
		async (id, more, back, first) => {
			authentik[`DELETE /policies/bindings/${RULE}/`] = NOTHING;
			authentik[`PATCH /policies/bindings/${RULE}/`] = authentik[
				'POST /policies/bindings/'
			] = access;
			const args = { application: 'wiki', accessId: RULE, ...more };
			authentik['GET /policies/bindings/'] = page(access, other);
			await run(id, args);
			expect(changes()).toEqual([first]);
			authentik['GET /policies/bindings/'] = new Turns([
				page(access, other),
				page({ ...access, enabled: false }),
			]);
			const error = await failure(run(id, args));
			expect(error.message).toContain(`put back, as ${RULE}`);
			expect(error).not.toHaveProperty('status');
			expect(changes().slice(1)).toEqual([
				first,
				[
					back,
					{
						target: APP,
						group: TEAM,
						enabled: true,
						...(back.startsWith('POST') ? { negate: false, order: 3 } : {}),
					},
				],
			]);
			authentik['GET /policies/bindings/'] = new Turns([
				page(access, other),
				page(),
			]);
			authentik[back] = new Turns([
				...(back.startsWith('PATCH') ? [access] : []),
				new Status(403),
			]);
			expect((await failure(run(id, args))).message).toContain(
				'Everybody can open the application now',
			);
		},
	);
	describe('with a SCIM provider', () => {
		const mail = {
			pk: 5,
			name: 'Mail',
			meta_model_name:
				'authentik_providers_google_workspace.googleworkspaceprovider',
		};
		const chat = {
			pk: 3,
			name: 'Chat',
			meta_model_name: 'authentik_providers_scim.scimprovider',
		};
		const off = { ...access, enabled: false };
		const add = ['applications.addAccess', { userId: 12 }] as const;
		const change = (more: object) =>
			['applications.updateAccess', { accessId: RULE, ...more }] as const;
		const remove = ['applications.removeAccess', { accessId: RULE }] as const;
		const open = { allowEverybody: true };
		it.each<[string, readonly [Id, object], string, object[], boolean]>([
			['the first rule', add, 'any', [], true],
			[
				'the first rule that is on',
				add,
				'any',
				[off, { ...other, dry_run: true }],
				true,
			],
			['one more rule with match any', add, 'any', [access], false],
			['one more rule with match all', add, 'all', [access], true],
			['a rule with match any goes', remove, 'any', [access, other], true],
			['a rule with match all goes', remove, 'all', [access, other], false],
			[
				'the last rule goes',
				[remove[0], { ...remove[1], ...open }],
				'all',
				[access],
				true,
			],
			['a rule that was off goes', remove, 'any', [off, other], false],
			[
				'a rule with match any is switched off',
				change({ enabled: false }),
				'any',
				[access, other],
				true,
			],
			[
				'a rule with match all is switched off',
				change({ enabled: false }),
				'all',
				[access, other],
				false,
			],
			[
				'a rule is switched on as the first',
				change({ enabled: true }),
				'any',
				[off],
				true,
			],
			[
				'a rule is switched on with match any',
				change({ enabled: true }),
				'any',
				[off, other],
				false,
			],
			[
				'a rule is switched on with match all',
				change({ enabled: true }),
				'all',
				[off, other],
				true,
			],
			[
				'a rule turns around',
				change({ negate: true }),
				'any',
				[access, other],
				true,
			],
			[
				'a rule that is off turns around',
				change({ negate: true }),
				'any',
				[off, other],
				false,
			],
			[
				'a rule stays as it is',
				change({ negate: false, enabled: true, order: 1 }),
				'all',
				[access, other],
				false,
			],
			[
				'any becomes all',
				['applications.update', { match: 'all' }],
				'any',
				[access],
				true,
			],
			[
				'all stays all',
				['applications.update', { match: 'all' }],
				'all',
				[access],
				false,
			],
			[
				'all becomes any',
				['applications.update', { match: 'any' }],
				'all',
				[access],
				false,
			],
		])('%s', async (_, [id, more], policy_engine_mode, rules, asks) => {
			const args = { application: 'wiki', ...more };
			authentik['GET /policies/bindings/'] = page(...rules);
			authentik[`DELETE /policies/bindings/${RULE}/`] = NOTHING;
			authentik[`PATCH /policies/bindings/${RULE}/`] = authentik[
				'POST /policies/bindings/'
			] = access;
			authentik['PATCH /core/applications/wiki/'] = wiki;
			// Google Workspace does not look at the rules of the application.
			for (const synced of [[], [mail]]) {
				authentik['GET /core/applications/wiki/'] = {
					...wiki,
					policy_engine_mode,
					backchannel_providers_obj: synced,
				};
				await run(id, args);
			}
			expect(changes()).toHaveLength(2);
			authentik['GET /core/applications/wiki/'] = {
				...wiki,
				policy_engine_mode,
				backchannel_providers_obj: [mail, chat],
			};
			if (asks)
				expect(await failure(run(id, args))).toMatchObject({
					status: 400,
					message: expect.stringMatching(
						/lose their account in Chat \(SCIM\) too.*deleteSyncedAccounts has to be true/,
					),
				});
			expect(changes()).toHaveLength(2);
			await run(id, asks ? { ...args, deleteSyncedAccounts: true } : args);
			expect(changes()).toHaveLength(3);
			expect(JSON.stringify(changes())).not.toContain('deleteSynced');
		});
		it('looks at a provider whose kind the application does not name', async () => {
			// As authentik 2026.5 answers.
			const bare = {
				pk: 3,
				name: 'Chat',
				component: '',
				meta_model_name: 'authentik_core.provider',
			};
			authentik['GET /policies/bindings/'] = page();
			authentik['POST /policies/bindings/'] = access;
			authentik['GET /core/applications/wiki/'] = {
				...wiki,
				backchannel_providers_obj: [bare],
			};
			authentik['GET /providers/all/3/'] = chat;
			const args = { application: 'wiki', userId: 12 };
			expect(
				(await failure(run('applications.addAccess', args))).message,
			).toContain('lose their account in Chat (SCIM) too');
			for (const status of [403, 404]) {
				authentik['GET /providers/all/3/'] = new Status(status);
				expect(
					await failure(run('applications.addAccess', args)),
				).toMatchObject({
					status: 403,
					message: expect.stringContaining(
						'cannot see whether this deletes accounts',
					),
				});
			}
			expect(changes()).toEqual([]);
			await run('applications.addAccess', {
				...args,
				deleteSyncedAccounts: true,
			});
			authentik['GET /providers/all/3/'] = {
				...chat,
				meta_model_name: 'authentik_providers_ldap.ldapprovider',
			};
			await run('applications.addAccess', args);
			expect(changes()).toHaveLength(2);
		});
		it('does not go on when it cannot see the providers', async () => {
			authentik['GET /policies/bindings/'] = page();
			authentik['GET /core/applications/wiki/'] = {
				...wiki,
				backchannel_providers_obj: undefined,
			};
			expect(
				(
					await failure(
						run('applications.addAccess', { application: 'wiki', userId: 12 }),
					)
				).message,
			).toContain('could not be read, so nothing was changed');
			expect(changes()).toEqual([]);
		});
	});
	it('reads every page of the rules', async () => {
		const { pagination, results } = page(access);
		authentik['GET /policies/bindings/'] = new Turns([
			{ pagination: { ...pagination, next: 2 }, results },
			page(other),
		]);
		expect(
			await run('applications.listAccess', { application: 'wiki' }),
		).toMatchObject({
			match: 'any',
			total: 2,
			rules: [{ id: RULE }, { id: DESK }],
		});
		authentik['GET /policies/bindings/'] = {};
		expect(
			(await failure(run('applications.listAccess', { application: 'wiki' })))
				.message,
		).toMatch(/could not be read\.$/);
	});
	it('does not count a rule that ends by itself', async () => {
		authentik['GET /policies/bindings/'] = page(access, {
			...other,
			expiring: true,
			expires: '2099-01-31T00:00:00Z',
		});
		expect(
			(
				await failure(
					run('applications.removeAccess', {
						application: 'wiki',
						accessId: RULE,
					}),
				)
			).message,
		).toContain('once the temporary ones end');
		expect(changes()).toEqual([]);
		expect(
			await run('applications.listAccess', { application: 'wiki' }),
		).toMatchObject({ rules: [{ id: RULE }, { id: DESK, expiring: true }] });
		// A lasting rule can come beside it.
		authentik['POST /policies/bindings/'] = access;
		await run('applications.addAccess', {
			application: 'wiki',
			groupId: ABOVE,
		});
		expect(changes()).toHaveLength(1);
	});
	it('names the group again when a rule changes', async () => {
		authentik[`PATCH /policies/bindings/${RULE}/`] = access;
		await run('applications.updateAccess', {
			application: 'wiki',
			accessId: RULE,
			order: 5,
		});
		expect(changes()).toEqual([
			[
				`PATCH /policies/bindings/${RULE}/`,
				{ target: APP, group: TEAM, order: 5 },
			],
		]);
	});
	it('puts a new rule last, and only once', async () => {
		authentik['POST /policies/bindings/'] = access;
		await run('applications.addAccess', { application: 'wiki', userId: 12 });
		expect(changes()).toEqual([
			[
				'POST /policies/bindings/',
				{ target: APP, user: 12, enabled: true, order: 4 },
			],
		]);
		expect(
			(
				await failure(
					run('applications.addAccess', { application: 'wiki', groupId: TEAM }),
				)
			).message,
		).toContain('a rule for this already');
	});
	it('does not answer for somebody else what authentik would answer for the token', async () => {
		authentik['GET /core/users/me/'] = { user: { ...me, is_superuser: false } };
		expect(
			await failure(
				run('applications.checkAccess', { application: 'wiki', userId: 12 }),
			),
		).toMatchObject({ status: 403 });
		authentik['GET /core/applications/wiki/check_access/'] = {
			passing: true,
			messages: [],
			log_messages: [],
		};
		authentik['GET /core/users/4/'] = { ...me, attributes: {} };
		expect(
			await run('applications.checkAccess', { application: 'wiki', userId: 4 }),
		).toEqual({ passing: true, messages: [], log: [] });
	});
	it.each([
		['2026.8.2', '/core/applications/?'],
		['2026.11.1', '/core/applications/@accessible/?'],
		['2027.2.0', '/core/applications/@accessible/?'],
	])(
		'asks %s for the applications of a user where it answers',
		async (version_current, path) => {
			authentik['GET /admin/version/'] = { version_current };
			authentik['GET /core/applications/'] = authentik[
				'GET /core/applications/@accessible/'
			] = page(wiki);
			expect(
				await run('applications.listForUser', { userId: 12 }),
			).toMatchObject({
				applications: [{ slug: 'wiki', opens_at: `${ORIGIN}/launch` }],
			});
			expect(calls.at(-1)?.url).toContain(`${path}for_user=12`);
		},
	);
});

describe('providers', () => {
	it('fills in what authentik fills in on its own page', async () => {
		authentik['POST /providers/oauth2/'] = oauth;
		await run('providers.createOAuth2', {
			name: 'Wiki',
			redirectUris: [{ url: 'https://wiki.example.org/cb' }],
		});
		expect(changes()[0]?.[1]).toEqual({
			name: 'Wiki',
			client_type: 'confidential',
			grant_types: ['authorization_code', 'refresh_token'],
			authorization_flow: FLOW,
			invalidation_flow: FLOW,
			signing_key: CERT,
			property_mappings: [MAPPING],
			redirect_uris: [
				{
					url: 'https://wiki.example.org/cb',
					matching_mode: 'strict',
					redirect_uri_type: 'authorization',
				},
			],
		});
	});
	it('asks which certificate to sign with when there are several', async () => {
		authentik['GET /crypto/certificatekeypairs/'] = page(
			{ pk: CERT, name: 'a' },
			{ pk: MAPPING, name: 'b' },
		);
		expect(
			(
				await failure(
					run('providers.createOAuth2', { name: 'Wiki', redirectUris: [] }),
				)
			).message,
		).toContain(`a (${CERT}), b (${MAPPING})`);
		expect(changes()).toEqual([]);
	});
	it('shows settings in the form it takes', async () => {
		const { provider } = Object(await run('providers.get', { providerId: 7 }));
		const { redirectUris, mappingIds, clientType } = provider.settings;
		expect(
			inputs['providers.updateOAuth2'].safeParse({
				providerId: 7,
				redirectUris,
				mappingIds,
				clientType,
			}).success,
		).toBe(true);
	});
	it('has a type for the settings of each kind', async () => {
		const { provider } = outputs['providers.get'].parse(
			await run('providers.get', { providerId: 7 }),
		);
		const type: string | null | undefined = provider.settings?.clientType;
		const [address]: (string | null | undefined)[] = (
			provider.settings?.redirectUris ?? []
		).map(({ url }) => url);
		expect([type, address]).toEqual([
			oauth.client_type,
			oauth.redirect_uris[0]?.url,
		]);
		// Nothing has to be there, and what authentik adds later gets through.
		const later = {
			provider: { id: 7, url: 'x', settings: { clientType: null, later: 1 } },
		};
		for (const id of [
			'providers.get',
			'providers.createOAuth2',
			'providers.updateSaml',
			'providers.createProxy',
		] as const)
			expect(outputs[id].parse(later)).toEqual(later);
		const saml: boolean | null | undefined =
			outputs['providers.updateSaml'].parse(later).provider.settings
				?.signAssertion;
		const proxy: string | null | undefined =
			outputs['providers.updateProxy'].parse(later).provider.settings
				?.externalUrl;
		expect([saml, proxy]).toEqual([undefined, undefined]);
	});
	it('does not give an outpost a provider it cannot serve', async () => {
		authentik[`GET /outposts/instances/${RULE}/`] = {
			pk: RULE,
			type: 'ldap',
			providers: [],
		};
		expect(
			(
				await failure(
					run('outposts.addProvider', { outpostId: RULE, providerId: 7 }),
				)
			).message,
		).toContain('serves ldap providers');
		expect(changes()).toEqual([]);
	});
	it('keeps the other providers of an outpost', async () => {
		authentik[`GET /outposts/instances/${RULE}/`] = {
			pk: RULE,
			type: 'proxy',
			providers: [3, 7],
		};
		authentik[`PATCH /outposts/instances/${RULE}/`] = { pk: RULE };
		await run('outposts.removeProvider', { outpostId: RULE, providerId: 7 });
		expect(changes()[0]?.[1]).toEqual({ providers: [3] });
	});
	it('only changes a provider of the kind that is named', async () => {
		authentik['GET /providers/all/7/'] = {
			...oauth,
			meta_model_name: 'authentik_providers_proxy.proxyprovider',
		};
		for (const id of [
			'providers.updateOAuth2',
			'providers.updateSaml',
		] as const)
			expect(
				(await failure(run(id, { providerId: 7, name: 'x' }))).message,
			).toContain('of the kind proxy');
		expect(changes()).toEqual([]);
	});
	it('shows where an application syncs its users to', async () => {
		authentik['GET /core/applications/wiki/'] = {
			...wiki,
			backchannel_providers_obj: [
				{
					pk: 3,
					name: 'Chat',
					meta_model_name: 'authentik_providers_scim.scimprovider',
					token: 'key',
				},
			],
		};
		expect(
			await run('applications.get', { application: 'wiki' }),
		).toMatchObject({
			application: { syncProviders: [{ id: 3, name: 'Chat', kind: 'scim' }] },
		});
	});
	it('gives the status of a webhook and not what it answered', async () => {
		authentik[`POST /events/transports/${RULE}/test/`] = new Turns([
			{ messages: ['201', '{"token":"key-of-hook"}'] },
			{ messages: [] },
		]);
		expect(
			await run('notificationTransports.test', { transportId: RULE }),
		).toEqual({ sent: true, status: '201' });
		expect(
			await run('notificationTransports.test', { transportId: RULE }),
		).toEqual({ sent: true });
	});
	it('says when a license is missing', async () => {
		authentik['PATCH /core/users/12/'] = new Status(400, {
			detail: 'Request denied due to expired/invalid license.',
			code: 'denied_license',
		});
		expect(
			(await failure(run('users.enable', { userId: 12 }))).message,
		).toContain('needs a valid Enterprise license');
	});
	it('needs full rights to know all that uses a certificate', async () => {
		authentik['GET /core/users/me/'] = { user: { ...me, is_superuser: false } };
		expect(
			await failure(run('certificates.delete', { certificateId: CERT })),
		).toMatchObject({
			status: 403,
			message: expect.stringContaining('full rights'),
		});
		expect(changes()).toEqual([]);
	});
	it('keeps a certificate that is in use', async () => {
		authentik[`GET /crypto/certificatekeypairs/${CERT}/used_by/`] = [
			{ name: 'Wiki' },
		];
		expect(
			(await failure(run('certificates.delete', { certificateId: CERT })))
				.message,
		).toContain('still used by Wiki');
	});
});

describe('notification rules', () => {
	const make = { name: 'Failed', action: 'login_failed', groupId: TEAM };
	beforeEach(() => {
		authentik['POST /policies/event_matcher/'] = matcher;
		authentik['POST /events/rules/'] = alarm;
		authentik['POST /policies/bindings/'] = access;
		authentik['GET /policies/bindings/'] = page({
			target: RULE,
			policy: MAPPING,
			policy_obj: matcher,
			enabled: true,
		});
		authentik[`DELETE /policies/all/${MAPPING}/`] = authentik[
			`DELETE /events/rules/${RULE}/`
		] = NOTHING;
	});
	it('makes the rule with what it looks for', async () => {
		expect(await run('notificationRules.create', make)).toMatchObject({
			rule: {
				id: RULE,
				matches: [{ policy: 'Failed', action: 'login_failed' }],
			},
		});
		expect(changes().map(([what]) => what)).toEqual([
			'POST /policies/event_matcher/',
			'POST /events/rules/',
			'POST /policies/bindings/',
		]);
		// The rule is there, so nothing after it may say that it failed.
		expect(calls).toHaveLength(3);
	});
	it.each([
		['POST /events/rules/', [`DELETE /policies/all/${MAPPING}/`]],
		[
			'POST /policies/bindings/',
			[`DELETE /events/rules/${RULE}/`, `DELETE /policies/all/${MAPPING}/`],
		],
	])('takes back what it made when %s fails', async (path, back) => {
		authentik[path] = new Status(400);
		// Nothing is left of it, so it is a plain refusal.
		expect(await failure(run('notificationRules.create', make))).toMatchObject({
			status: 400,
		});
		expect(
			changes()
				.map(([what]) => what)
				.slice(-back.length),
		).toEqual(back);
	});
	it('gives no status of a refusal when a part of it is left', async () => {
		authentik['POST /policies/bindings/'] = new Status(400);
		authentik[`DELETE /policies/all/${MAPPING}/`] = new Status(405, '');
		const error = await failure(run('notificationRules.create', make));
		expect(error).not.toHaveProperty('status');
		expect(error.message).toContain('a part can be left');
	});
	it.each([
		['POST /policies/event_matcher/', {}, []],
		['POST /policies/event_matcher/', new Status(502), []],
		['POST /events/rules/', {}, [`DELETE /policies/all/${MAPPING}/`]],
		[
			'POST /events/rules/',
			new Status(502),
			[`DELETE /policies/all/${MAPPING}/`],
		],
	])('names what can be left when %s answers %j', async (path, reply, back) => {
		authentik[path] = reply;
		expect(
			(await failure(run('notificationRules.create', make))).message,
		).toContain('both with the name Failed');
		expect(
			changes()
				.map(([what]) => what)
				.filter((what) => String(what).startsWith('DELETE')),
		).toEqual(back);
	});
	it('takes everything back when the binding has no id', async () => {
		authentik['POST /policies/bindings/'] = {};
		expect(
			(await failure(run('notificationRules.create', make))).message,
		).toContain('a shape that is not known');
		expect(
			changes()
				.map(([what]) => what)
				.slice(-2),
		).toEqual([
			`DELETE /events/rules/${RULE}/`,
			`DELETE /policies/all/${MAPPING}/`,
		]);
	});
	it.each([
		['its own matcher', matcher, 2],
		['no matcher others use', { ...matcher, bound_to: 2 }, 1],
		['no policy with another name', { ...matcher, name: 'Shared' }, 1],
	])('deletes %s', async (_, policy_obj, count) => {
		authentik['GET /policies/bindings/'] = page({
			target: RULE,
			policy: MAPPING,
			policy_obj,
		});
		expect(await run('notificationRules.delete', { ruleId: RULE })).toEqual({
			deleted: true,
		});
		expect(changes()).toHaveLength(count);
	});
});

describe('a rule without its matcher', () => {
	it('says what is left when only the rule could be deleted', async () => {
		authentik['GET /policies/bindings/'] = page({
			target: RULE,
			policy: MAPPING,
			policy_obj: matcher,
		});
		authentik[`DELETE /events/rules/${RULE}/`] = NOTHING;
		authentik[`DELETE /policies/all/${MAPPING}/`] = new Status(405, '');
		expect(await run('notificationRules.delete', { ruleId: RULE })).toEqual({
			deleted: true,
			note: expect.stringContaining(`matcher ${MAPPING} could not be deleted`),
		});
	});
});

describe('invitations', () => {
	const invite = { name: 'new', flow: 'join', expires: '2099-01-31T00:00:00Z' };
	beforeEach(() => {
		authentik['POST /stages/invitation/invitations/'] = invited;
	});
	it('makes one that works once', async () => {
		authentik['GET /stages/invitation/invitations/'] = page();
		await run('invitations.create', invite);
		expect(changes()[0]?.[1]).toEqual({
			name: 'new',
			flow: FLOW,
			expires: '2099-01-31T00:00:00Z',
			single_use: true,
		});
	});
	it.each<[string, string, unknown]>([
		[
			'with this name already',
			'GET /stages/invitation/invitations/',
			page(invited),
		],
		[
			'not an enrollment flow',
			'GET /flows/instances/join/',
			{ pk: FLOW, designation: 'authentication' },
		],
		['no invitation stage', 'GET /stages/invitation/stages/', page()],
		['could not be read', 'GET /stages/invitation/stages/', { results: {} }],
	])('refuses one: %s', async (words, path, reply) => {
		authentik[path] = reply;
		expect(
			(await failure(run('invitations.create', invite))).message,
		).toContain(words);
		expect(changes()).toEqual([]);
	});
	it('does not guess between two with one name', async () => {
		authentik['GET /stages/invitation/invitations/'] = page(invited, invited);
		for (const id of [
			'invitations.getLink',
			'invitations.delete',
			'invitations.sendEmail',
		] as const)
			expect(
				(await failure(run(id, { name: 'sam', to: ['sam@example.org'] })))
					.message,
			).toContain('2 invitations with this name');
		expect(changes()).toEqual([]);
	});
});

describe('tokens', () => {
	it('deletes a token authentik made for the wrong user', async () => {
		authentik['POST /core/tokens/'] = { pk: RULE, identifier: 'a', user: 4 };
		authentik['DELETE /core/tokens/a/'] = NOTHING;
		expect(
			(
				await failure(
					run('tokens.create', { identifier: 'a', userId: 12, kind: 'api' }),
				)
			).message,
		).toContain('deleted again');
		expect(changes()).toHaveLength(2);
	});
	it.each([
		[{ intent: 'api', user: 4 }, 'token of this connection'],
		[
			{ intent: 'api', user: 12, managed: 'goauthentik.io/outpost/x' },
			'for itself',
		],
	])('keeps %j', async (token, words) => {
		authentik['GET /core/tokens/a/'] = { pk: RULE, identifier: 'a', ...token };
		expect(
			(await failure(run('tokens.delete', { token: 'a' }))).message,
		).toContain(words);
		expect(changes()).toEqual([]);
	});
});

describe('odd answers', () => {
	it.each<[Id, object, string]>([
		[
			'groups.addMember',
			{ groupId: TEAM, userId: 12 },
			`POST /core/groups/${TEAM}/add_user/`,
		],
		[
			'applications.delete',
			{ application: 'wiki' },
			'DELETE /core/applications/wiki/',
		],
		['groups.create', { name: 'a' }, 'POST /core/groups/'],
		[
			'sessions.endAll',
			{ userId: 12 },
			'DELETE /core/authenticated_sessions/bulk_delete/',
		],
	])('%s does not call an unknown answer a success', async (id, args, path) => {
		authentik[path] = 'maintenance';
		expect((await failure(run(id, args))).message).toContain(
			'Check the outcome before retrying',
		);
	});
	it('does not take an odd list for an empty one', async () => {
		authentik['GET /policies/bindings/'] = { results: [] };
		expect(
			(
				await failure(
					run('applications.removeAccess', {
						application: 'wiki',
						accessId: RULE,
					}),
				)
			).message,
		).toContain('nothing was changed');
		expect(changes()).toEqual([]);
	});
	it('reads every page of a list', async () => {
		authentik['GET /policies/bindings/'] = new Turns([
			{ ...page({ ...access, pk: DESK }), pagination: { next: 2 } },
			page(access),
		]);
		authentik[`DELETE /policies/bindings/${RULE}/`] = NOTHING;
		expect(
			await run('applications.removeAccess', {
				application: 'wiki',
				accessId: RULE,
			}),
		).toEqual({ deleted: true });
	});
});

describe('input', () => {
	it.each<[Id, object]>([
		['users.update', { userId: 12 }],
		['users.update', { userId: 12, attributes: { a: ['[hidden]'] } }],
		['users.update', { userId: 12, attributes: { a: { '[hidden] 1': 'x' } } }],
		['groups.update', { groupId: TEAM, deleteSyncedAccounts: true }],
		[
			'applications.update',
			{ application: 'wiki', deleteSyncedAccounts: true },
		],
		['users.update', { userId: 12, attributes: { a: 12345678901234567000 } }],
		['users.create', { username: 'a', name: 'a', path: 'a//b' }],
		['users.sendRecoveryEmail', { userId: 12, validFor: '2h' }],
		['applications.create', { name: 'a', slug: 'a b' }],
		[
			'applications.create',
			{ name: 'a', slug: 'a', launchUrl: 'javascript:alert(1)' },
		],
		['applications.addAccess', { application: 'a' }],
		['applications.addAccess', { application: 'a', userId: 1, groupId: TEAM }],
		[
			'providers.createOAuth2',
			{ name: 'a', redirectUris: [{ url: '.*', matching: 'regex' }] },
		],
		[
			'providers.createOAuth2',
			{
				name: 'a',
				redirectUris: [
					{ url: '^https?://.*\\.example\\.org/cb', matching: 'regex' },
				],
			},
		],
		[
			'providers.createOAuth2',
			{
				name: 'a',
				redirectUris: [
					{
						url: '(https:\\/\\/wiki[a-z]\\.example\\.org.*)',
						matching: 'regex',
					},
				],
			},
		],
		[
			'providers.createOAuth2',
			{ name: 'a', redirectUris: [{ url: '/callback' }] },
		],
		[
			'providers.createProxy',
			{ name: 'a', mode: 'proxy', externalUrl: 'https://a.example.org' },
		],
		[
			'providers.createProxy',
			{
				name: 'a',
				mode: 'forward_domain',
				externalUrl: 'https://a.example.org',
			},
		],
		['invitations.sendEmail', { name: 'a', to: ['nobody'] }],
		['notificationRules.create', { name: 'a', groupId: TEAM }],
	])('%s does not take %j', (id, args) =>
		expect(inputs[id].safeParse(args).success).toBe(false),
	);
	const takes = (url: string) =>
		inputs['providers.createOAuth2'].safeParse({
			name: 'a',
			redirectUris: [{ url, matching: 'regex' }],
		}).success;
	it.each([
		'https://[a-z0-9-]+\\.acme\\.vercel\\.app/cb',
		'https://acme\\.vercel\\.app/cb',
		'https://[a-z0-9-]+\\.acme\\.co\\.uk/cb',
		'https://[a-z0-9-]+\\.disco\\.org/cb',
		'https://[a-z0-9-]+\\.example\\.org/cb',
		'https://wiki\\.example\\.org/.*',
		'^https?:\\/\\/wiki\\.example\\.org\\/cb$',
		'http://localhost(:\\d+)?/cb',
		'https://(app|www)\\.example\\.org/(a|b)',
		'https://(?:www\\.)?example\\.org(/.*)?',
		'https://[\\w.-]+\\.example\\.org',
		'com\\.example\\.app:/cb',
		'http://127\\.0\\.0\\.1:8080/',
	])('takes the pattern %s', (url) => expect(takes(url)).toBe(true));
	it.each([
		// Anything can be the host, also with a class.
		'https://[^/]+/callback$',
		'^https://[a-z0-9.-]+/callback$',
		'https://\\S+\\.example\\.org/',
		'.*://a\\.example\\.org/',
		'https?:.*',
		'HTTPS://.*',
		'http+s://.*',
		'https://[a-z]+\\.org/',
		// evil.example?.example.org
		'https://[^/.]+\\.example\\.org/cb',
		'https://[.-a-z]+\\.example\\.org/',
		'https://[A-z]+\\.example\\.org/',
		'https://[]/]+\\.example\\.org/',
		'https://x\\\\.example\\.org/',
		// wikixexample.org and evil-example.org
		'https://wiki.example.org/cb',
		'https://[a-z-]+example\\.org/cb',
		'https://[a-z0-9-]+\\.vercel\\.app/.*',
		'https://[a-z0-9-]+-acme\\.vercel\\.app/cb',
		'https://[a-z0-9-]+\\.github\\.io/',
		'https://[a-z0-9-]+\\.CO\\.uk/cb',
		'https://[a-z0-9-]+\\.com\\.au/cb',
		'https://[a-z0-9-]+\\.s3\\.eu-west-1\\.amazonaws\\.com/cb',
		'https://[a-z0-9-]+\\.a\\.run\\.app/cb',
		'^https://\\w+\\.herokuapp\\.com$',
		// a.example.org.evil.example and a.example.org:1@evil.example
		'https://a\\.example\\.org.*',
		'https://a\\.example\\.org/?.*',
		'https://a\\.example\\.org(/a)?.*',
		'https://a\\.example\\.org(:\\d+)?.*',
		'https://a\\.example\\.org:.*',
		'https://a\\.example\\.org*/',
		// One of several ways is enough.
		'https://a\\.example\\.org/cb|.*',
		'app://cb|https://.*',
		'https://(a\\.example\\.org/cb|evil\\.example)',
		'https://a\\.example\\.org(/a|.*)',
		'[',
		'(',
		'\\',
	])('does not take the pattern %s', (url) => expect(takes(url)).toBe(false));
});
