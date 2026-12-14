import { AuthMissingError, createCorsair } from 'corsair/core';
import { upstash, upstashEndpointSchemas } from './index';

// Each operation accepts different arguments. Its input schema checks the YAML values at the SDK boundary.
const examples: {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
} = require('./plugin-docs.yaml');
// Fixture bodies and responses vary by route. Each row exercises the corresponding input and output schemas.
type RouteCase = [
	string,
	string,
	string,
	Record<string, unknown> | null,
	unknown,
];
const routes: RouteCase[] = [
	[
		'redis.list',
		'GET',
		'/v2/redis/databases',
		null,
		[{ database_id: 'test-id' }],
	],
	[
		'redis.get',
		'GET',
		'/v2/redis/database/resource-123?credentials=hide',
		null,
		{ database_id: 'test-id' },
	],
	['redis.delete', 'DELETE', '/v2/redis/database/resource-123', null, 'OK'],
	[
		'redis.create',
		'POST',
		'/v2/redis/database',
		{ database_name: 'myredis', platform: 'aws', primary_region: 'us-east-1' },
		{ database_id: 'test-id' },
	],
	[
		'redis.rename',
		'POST',
		'/v2/redis/rename/resource-123',
		{ name: 'example' },
		{ database_id: 'test-id' },
	],
	[
		'redis.resetPassword',
		'POST',
		'/v2/redis/reset-password/resource-123',
		null,
		{ database_id: 'test-id' },
	],
	[
		'redis.enableTls',
		'POST',
		'/v2/redis/enable-tls/resource-123',
		null,
		{ database_id: 'test-id' },
	],
	[
		'redis.enableEviction',
		'POST',
		'/v2/redis/enable-eviction/resource-123',
		null,
		'OK',
	],
	[
		'redis.disableEviction',
		'POST',
		'/v2/redis/disable-eviction/resource-123',
		null,
		'OK',
	],
	[
		'redis.enableAutoUpgrade',
		'POST',
		'/v2/redis/enable-autoupgrade/resource-123',
		null,
		'OK',
	],
	[
		'redis.disableAutoUpgrade',
		'POST',
		'/v2/redis/disable-autoupgrade/resource-123',
		null,
		'OK',
	],
	[
		'redis.changePlan',
		'POST',
		'/v2/redis/resource-123/change-plan',
		{ plan_name: 'free' },
		'OK',
	],
	[
		'redis.updateBudget',
		'PATCH',
		'/v2/redis/update-budget/resource-123',
		{ budget: 1 },
		'OK',
	],
	[
		'redis.updateRegions',
		'POST',
		'/v2/redis/update-regions/resource-123',
		{ read_regions: ['us-west-1', 'us-west-2'] },
		'OK',
	],
	[
		'redis.moveToTeam',
		'POST',
		'/v2/redis/move-to-team',
		{ team_id: 'team-123', database_id: 'resource-123' },
		'OK',
	],
	[
		'redis.stats',
		'GET',
		'/v2/redis/stats/resource-123?period=1h',
		null,
		{ monitor_count: { x: '2026-01-01T00:00:00Z', y: 1 } },
	],
	[
		'redis.traffic',
		'GET',
		'/v2/redis/traffic/resource-123?period=1d',
		null,
		{ period: 'OK' },
	],
	[
		'redis.insights',
		'GET',
		'/v2/redis/insights/resource-123?period=3h&replica=example&by=region',
		null,
		{ groups: [{ key: 'OK' }] },
	],
	[
		'backups.getAnalysis',
		'GET',
		'/v2/redis/backup-analysis/resource-123/backup-123',
		null,
		{ analysis_state: 'OK' },
	],
	[
		'backups.analyze',
		'POST',
		'/v2/redis/backup-analysis/resource-123/backup-123',
		null,
		{ analysis_state: 'OK' },
	],
	[
		'backups.list',
		'GET',
		'/v2/redis/list-backup/resource-123',
		null,
		[{ backup_id: 'test-id' }],
	],
	[
		'backups.create',
		'POST',
		'/v2/redis/create-backup/resource-123',
		{ name: 'example' },
		'OK',
	],
	[
		'backups.delete',
		'DELETE',
		'/v2/redis/delete-backup/resource-123/backup-123',
		null,
		'OK',
	],
	[
		'backups.restore',
		'POST',
		'/v2/redis/restore-backup/resource-123',
		{ backup_id: 'backup-123' },
		'OK',
	],
	[
		'backups.enableDaily',
		'PATCH',
		'/v2/redis/enable-dailybackup/resource-123',
		null,
		'OK',
	],
	[
		'backups.disableDaily',
		'PATCH',
		'/v2/redis/disable-dailybackup/resource-123',
		null,
		'OK',
	],
	['teams.list', 'GET', '/v2/teams', null, [{ team_id: 'test-id' }]],
	['auditLogs.list', 'GET', '/auditlogs', null, [{ log_id: 'test-id' }]],
	[
		'teams.create',
		'POST',
		'/v2/team',
		{ team_name: 'myteam', copy_cc: true },
		{ team_id: 'test-id' },
	],
	['teams.delete', 'DELETE', '/v2/team/resource-123', null, 'OK'],
	[
		'teams.members',
		'GET',
		'/v2/teams/team-123',
		null,
		[{ member_email: 'test-id' }],
	],
	[
		'teams.addMember',
		'POST',
		'/v2/teams/member',
		{
			team_id: 'team-123',
			member_email: 'teammate@example.com',
			member_role: 'admin',
		},
		{ member_email: 'test-id' },
	],
	[
		'teams.removeMember',
		'DELETE',
		'/v2/teams/member',
		{ team_id: 'team-123', member_email: 'teammate@example.com' },
		'OK',
	],
	['vector.list', 'GET', '/v2/vector/index', null, [{ id: 'test-id' }]],
	[
		'vector.create',
		'POST',
		'/v2/vector/index',
		{
			name: 'myindex',
			region: 'eu-west-1',
			similarity_function: 'COSINE',
			dimension_count: 1024,
		},
		{ id: 'test-id' },
	],
	[
		'vector.get',
		'GET',
		'/v2/vector/index/resource-123',
		null,
		{ id: 'test-id' },
	],
	['vector.delete', 'DELETE', '/v2/vector/index/resource-123', null, 'OK'],
	[
		'vector.rename',
		'POST',
		'/v2/vector/index/resource-123/rename',
		{ name: 'example' },
		'OK',
	],
	[
		'vector.resetPasswords',
		'POST',
		'/v2/vector/index/resource-123/reset-password',
		null,
		'OK',
	],
	[
		'vector.setPlan',
		'POST',
		'/v2/vector/index/resource-123/setplan',
		{ target_plan: 'free' },
		'OK',
	],
	[
		'vector.transfer',
		'POST',
		'/v2/vector/index/resource-123/transfer',
		{ target_account: 'resource-123' },
		'OK',
	],
	[
		'vector.globalStats',
		'GET',
		'/v2/vector/index/stats',
		null,
		{ record_count: 1 },
	],
	[
		'vector.stats',
		'GET',
		'/v2/vector/index/resource-123/stats?period=1h',
		null,
		{ pending_index_count: 1 },
	],
	['search.list', 'GET', '/v2/search', null, [{ id: 'test-id' }]],
	[
		'search.create',
		'POST',
		'/v2/search',
		{ name: 'mySearchIndex', region: 'eu-west-1', type: 'free' },
		{ id: 'test-id' },
	],
	['search.get', 'GET', '/v2/search/resource-123', null, { id: 'test-id' }],
	['search.delete', 'DELETE', '/v2/search/resource-123', null, 'OK'],
	['search.globalStats', 'GET', '/v2/search/stats', null, { record_count: 1 }],
	[
		'search.stats',
		'GET',
		'/v2/search/resource-123/stats?period=1h',
		null,
		{ pending_index_count: 1 },
	],
	[
		'search.resetPassword',
		'POST',
		'/v2/search/resource-123/reset-password',
		null,
		'OK',
	],
	[
		'search.transfer',
		'POST',
		'/v2/search/resource-123/transfer',
		{ target_account: 'resource-123' },
		'OK',
	],
	[
		'search.rename',
		'POST',
		'/v2/search/resource-123/rename',
		{ name: 'new-index-name' },
		'OK',
	],
	['qstash.list', 'GET', '/v2/qstash/users', null, [{ id: 'test-id' }]],
	[
		'qstash.get',
		'GET',
		'/v2/qstash/user/resource-123',
		null,
		{ id: 'test-id' },
	],
	[
		'qstash.resetToken',
		'POST',
		'/v2/qstash/rotate-token/resource-123',
		null,
		{ id: 'test-id' },
	],
	[
		'qstash.nextToken',
		'POST',
		'/v2/qstash/next-token/resource-123',
		null,
		{ id: 'test', next_token: 'test-next', next_read_only_token: 'test-read' },
	],
	[
		'qstash.rollToken',
		'POST',
		'/v2/qstash/roll-token/resource-123',
		{
			next_token_hash:
				'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
		},
		{ id: 'test-id' },
	],
	[
		'qstash.setPlan',
		'POST',
		'/v2/qstash/set-plan/resource-123',
		{ plan_name: 'paid' },
		'OK',
	],
	[
		'qstash.stats',
		'GET',
		'/v2/qstash/stats/resource-123?period=1h',
		null,
		{ days: ['OK'] },
	],
	['qstash.ipv4', 'GET', '/v2/qstash/ipv4', null, ['OK']],
	[
		'qstash.moveToTeam',
		'POST',
		'/v2/qstash/move-to-team',
		{ qstash_id: 'resource-123', target_team_id: 'resource-123' },
		'OK',
	],
	[
		'qstash.updateBudget',
		'PATCH',
		'/v2/qstash/update-budget/resource-123',
		{ budget: 100 },
		'OK',
	],
	[
		'qstash.enableProdPack',
		'POST',
		'/v2/qstash/enable-prodpack/resource-123',
		null,
		'OK',
	],
	[
		'qstash.disableProdPack',
		'POST',
		'/v2/qstash/disable-prodpack/resource-123',
		null,
		'OK',
	],
];

const plugin = upstash({
	email: 'dev@example.com',
	key: 'fixture',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).upstash.api;
afterEach(() => jest.restoreAllMocks());

it('covers every registered and documented operation', () => {
	const ids = routes.map(([id]) => id).sort();
	expect(ids).toHaveLength(64);
	expect(ids).toEqual(Object.keys(plugin.endpointMeta ?? {}).sort());
	expect(ids).toEqual(Object.keys(upstashEndpointSchemas).sort());
	expect(ids).toEqual(Object.keys(examples.apiExamples).sort());
});

it.each(routes)(
	'%s sends the documented request',
	async (name, method, path, body, response) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(response));
		const [group, action] = name.split('.') as [keyof typeof api, string];
		// The route table selects a different public SDK signature on each row.
		const actions = api[group] as unknown as Record<
			string,
			(args: Record<string, unknown>) => Promise<unknown>
		>;
		const result = await actions[action]!(examples.apiExamples[name]!.args);
		expect(result).toEqual(response);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, request] = fetcher.mock.calls[0]!;
		expect(String(url)).toBe('https://api.upstash.com' + path);
		expect(request?.method).toBe(method);
		expect(new Headers(request?.headers).get('authorization')).toBe(
			'Basic ' + Buffer.from('dev@example.com:fixture').toString('base64'),
		);
		expect(
			request?.body == null ? null : JSON.parse(String(request.body)),
		).toEqual(body);
	},
);

it('requests metadata and strips credentials even when the provider sends them', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			database_id: 'abc',
			rest_token: 'test',
			password: 'test',
			read_only_rest_token: 'test',
			future_secret: 'test',
		}),
	);
	await expect(api.redis.get({ id: 'a/b?c' })).resolves.toEqual({
		database_id: 'abc',
	});
	expect(String(fetcher.mock.calls[0]?.[0])).toBe(
		'https://api.upstash.com/v2/redis/database/a%2Fb%3Fc?credentials=hide',
	);
	for (const schema of [
		upstashEndpointSchemas['vector.get'],
		upstashEndpointSchemas['search.get'],
		upstashEndpointSchemas['qstash.get'],
	]) {
		expect(
			schema.output.parse({
				id: 'abc',
				token: 'test',
				read_only_token: 'test',
			}),
		).toEqual({ id: 'abc' });
	}
});
it('rejects unsafe path segments and malformed input before an HTTP request', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(api.redis.delete({ id: '..' })).rejects.toThrow();
	await expect(
		api.qstash.rollToken({ id: 'q', next_token_hash: 'invalid' }),
	).rejects.toThrow();
	await expect(
		api.qstash.updateBudget({ id: 'q', budget: 12 }),
	).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it('rejects an invalid success body and preserves provider error status', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ message: 'wrong response' }))
		.mockResolvedValueOnce(new Response('Unauthorized', { status: 401 }));
	await expect(api.teams.list({})).rejects.toThrow();
	await expect(api.redis.list({})).rejects.toMatchObject({ status: 401 });
	expect(fetcher).toHaveBeenCalledTimes(2);
});
it('assigns approval-sensitive permissions to token, billing and irreversible changes', () => {
	for (const id of [
		'qstash.nextToken',
		'qstash.rollToken',
		'redis.enableEviction',
		'redis.changePlan',
		'backups.restore',
		'teams.addMember',
	] as const) {
		expect(plugin.endpointMeta?.[id]?.riskLevel).toBe('destructive');
	}
	expect(plugin.endpointMeta?.['redis.list']?.riskLevel).toBe('read');
	expect(plugin.endpointMeta?.['redis.rename']?.riskLevel).toBe('write');
});
describe('Upstash connection credentials', () => {
	const resolve = upstash({ email: 'sdk@example.com', key: 'sdk-key' })
		.keyBuilder!;
	// The resolver reads only the two account getters. Core supplies the other key-manager methods.
	function connection(email: string | null, apiKey: string | null) {
		return {
			keys: { get_email: async () => email, get_api_key: async () => apiKey },
		} as unknown as Parameters<typeof resolve>[0];
	}

	it('uses the selected connection even when SDK credentials are configured', async () => {
		const first = await resolve(connection('a@example.com', 'one'), 'endpoint');
		const second = await resolve(
			connection('b@example.com', 'two'),
			'endpoint',
		);
		expect(Buffer.from(first, 'base64').toString()).toBe('a@example.com:one');
		expect(Buffer.from(second, 'base64').toString()).toBe('b@example.com:two');
	});

	it.each([
		[null, 'one'],
		['a@example.com', null],
		[null, null],
	])(
		'rejects an incomplete stored pair even with SDK credentials',
		async (email, key) => {
			await expect(
				resolve(connection(email, key), 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		},
	);
});
