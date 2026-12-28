import { EventEmitter } from 'node:events';
import { createCorsair, exchangeCodeForTokens } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { awork } from './index';

const TOKEN_URL = 'https://api.awork.com/api/v1/accounts/token';
const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'fixture',
	signingSecret: 'fixture',
};
afterEach(() => {
	jest.restoreAllMocks();
});

it('exchanges a code for tokens as the configuration says', async () => {
	const config = awork({ authType: 'oauth_2' }).oauthConfig!;
	expect(config).toMatchObject({
		authUrl: 'https://api.awork.com/api/v1/accounts/authorize',
		tokenUrl: TOKEN_URL,
		scopes: ['work:write', 'users:read', 'workspace:write', 'offline_access'],
		pkce: true,
		requiresRegisteredRedirect: true,
	});
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	request.mockImplementation(((
		_: object,
		callback: (res: EventEmitter) => void,
	) => {
		const res = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(res);
		return Object.assign(new EventEmitter(), {
			write,
			end() {
				res.emit('data', JSON.stringify({ access_token: 'issued' }));
				res.emit('end');
			},
		});
		// Only the parts of a request that the exchange uses are made up here.
	}) as unknown as typeof import('node:https').request);
	expect(
		await exchangeCodeForTokens(
			'example',
			'client',
			'private',
			config,
			'https://example.org/callback',
			'verifier',
		),
	).toMatchObject({ access_token: 'issued' });
	const sent = new URLSearchParams(String(write.mock.calls[0]![0]));
	expect(sent.get('grant_type')).toBe('authorization_code');
	expect(sent.get('code_verifier')).toBe(true ? 'verifier' : null);
});

describe('a sign-in', () => {
	const account = (authType: 'oauth_2' | 'managed') => ({
		authType,
		tenantId: 'default',
		hasExplicitAccount: false,
		hub,
		keys: {
			get_integration_credentials: async () => ({
				client_id: null,
				client_secret: null,
			}),
			get_access_token: async () => 'granted',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_api_key: async () => 'stored',
		},
	});
	it.each(['oauth_2', 'managed'] as const)(
		'with %s through Hub needs no client credentials, and no key takes its place',
		async (authType) => {
			const build = awork({ authType, key: 'fixture' }).keyBuilder!;
			const ctx = account(authType);
			expect(JSON.parse(await build(ctx as never, 'endpoint'))).toEqual({
				key: 'granted',
			});
			for (const wrong of [
				{ ...ctx, keys: undefined },
				{ ...ctx, authType: 'api_key' },
				{ ...ctx, authType: authType === 'managed' ? 'oauth_2' : 'managed' },
				{ ...ctx, keys: { ...ctx.keys, get_access_token: async () => 'a\nb' } },
			])
				await expect(build(wrong as never, 'endpoint')).rejects.toThrow();
		},
	);
	it('is not used when the plugin is set up with a key', async () => {
		const build = awork({ key: 'fixture' }).keyBuilder!;
		await expect(
			build(account('oauth_2') as never, 'endpoint'),
		).rejects.toThrow();
	});
});

/** A stored sign-in whose token is no longer good. */
async function expired(work: (app: ReturnType<typeof start>) => Promise<void>) {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'awork', 'default');
		const app = start(db.db);
		await app.keys.awork.issue_new_dek();
		await app.keys.awork.set_client_id('client');
		await app.keys.awork.set_client_secret('private');
		await app.awork.keys.issue_new_dek();
		await app.awork.keys.set_access_token('old');
		await app.awork.keys.set_refresh_token('first');
		await work(app);
	} finally {
		db.cleanup();
	}
}
const start = (database: ReturnType<typeof createTestDatabase>['db']) =>
	createCorsair({
		plugins: [awork({ authType: 'oauth_2' })],
		database,
		kek: '0123456789abcdef0123456789abcdef',
	});
const refused = () => new Response(null, { status: 401 });
const renewed = () =>
	Response.json({
		access_token: 'next',
		refresh_token: 'rotated',
		expires_in: 3600,
	});

const cases = {
	read: {
		run: (app: ReturnType<typeof start>) =>
			app.awork.api.projects.get({
				projectId: '5f0c2f6e-3f0b-4d57-9f0e-000000000001',
			}),
		reply: () =>
			Response.json({
				id: '5f0c2f6e-3f0b-4d57-9f0e-000000000001',
				name: 'Website Design',
				projectKey: 'WEB',
				description: 'New online shop',
				isPrivate: false,
				startDate: '2026-11-01T00:00:00Z',
				dueDate: '2027-02-01T00:00:00Z',
				companyId: '5f0c2f6e-3f0b-4d57-9f0e-000000000005',
				timeBudget: 576000,
				isBillableByDefault: true,
				projectTypeId: '5f0c2f6e-3f0b-4d57-9f0e-000000000015',
				color: 'purple',
				deductNonBillableHours: false,
				isProjectKeyVisible: null,
				projectStatusId: '5f0c2f6e-3f0b-4d57-9f0e-000000000009',
				projectStatus: {
					id: '5f0c2f6e-3f0b-4d57-9f0e-000000000009',
					name: 'In progress',
					type: 'progress',
				},
				projectType: {
					id: '5f0c2f6e-3f0b-4d57-9f0e-000000000015',
					name: 'Design',
					icon: 'award',
				},
				company: {
					id: '5f0c2f6e-3f0b-4d57-9f0e-000000000005',
					name: 'Example Ltd',
				},
				tags: [
					{
						id: '5f0c2f6e-3f0b-4d57-9f0e-000000000025',
						name: 'Design',
						color: 'purple',
					},
				],
				members: [
					{
						id: '5f0c2f6e-3f0b-4d57-9f0e-000000000030',
						userId: '5f0c2f6e-3f0b-4d57-9f0e-000000000003',
						firstName: 'Sam',
						lastName: 'Example',
						projectRoleId: '5f0c2f6e-3f0b-4d57-9f0e-000000000014',
						projectRoleName: 'Project Manager',
						isResponsible: true,
					},
				],
				plannedDuration: 432000,
				trackedDuration: 72000,
				tasksCount: 12,
				tasksDoneCount: 3,
				customFields: [],
				teams: [],
				isExternal: false,
				isRetainer: false,
				closedOn: null,
				createdOn: '2026-11-02T09:00:00Z',
				createdBy: '5f0c2f6e-3f0b-4d57-9f0e-000000000003',
				updatedOn: '2026-12-01T10:30:00Z',
				updatedBy: '5f0c2f6e-3f0b-4d57-9f0e-000000000003',
			}),
	},
	change: {
		run: (app: ReturnType<typeof start>) =>
			app.awork.api.tasks.setAssignees({
				taskId: '5f0c2f6e-3f0b-4d57-9f0e-000000000002',
				userIds: [
					'5f0c2f6e-3f0b-4d57-9f0e-000000000003',
					'5f0c2f6e-3f0b-4d57-9f0e-000000000021',
				],
			}),
		reply: () => new Response(null, { status: 204 }),
	},
};
it.each(['read', 'change'] as const)(
	'renews the token once for a refused %s, and keeps the new refresh token',
	(kind) =>
		expired(async (app) => {
			const mock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(refused())
				.mockResolvedValueOnce(renewed())
				.mockResolvedValueOnce(cases[kind].reply());
			await cases[kind].run(app);
			expect(mock).toHaveBeenCalledTimes(3);
			expect(String(mock.mock.calls[1]![0])).toBe(TOKEN_URL);
			const form = new URLSearchParams(String(mock.mock.calls[1]![1]?.body));
			expect(form.get('refresh_token')).toBe('first');
			expect(
				new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
			).toBe('Bearer next');
			expect(await app.awork.keys.get_refresh_token()).toBe('rotated');
		}),
);
it.each(['read', 'change'] as const)(
	'gives up a %s that is refused again',
	(kind) =>
		expired(async (app) => {
			const mock = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (url) =>
					String(url) === TOKEN_URL ? renewed() : refused(),
				);
			await expect(cases[kind].run(app)).rejects.toMatchObject({ status: 401 });
			expect(
				mock.mock.calls.filter(([url]) => String(url) !== TOKEN_URL),
			).toHaveLength(2);
		}),
);
