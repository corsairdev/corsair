import { AuthMissingError } from 'corsair/core';
import { lovable, lovableEndpointSchemas } from './index';

const operations = [
	'analytics.getProject',
	'analytics.getProjectBreakdowns',
	'analytics.getProjectRealtime',
	'analytics.getWorkspace',
	'deployments.get',
	'deployments.publish',
	'deployments.unpublish',
	'deployments.update',
	'identity.get',
	'projects.createEmbedUrl',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.listCollaborators',
	'projects.listPiiLabels',
	'projects.update',
	'security.getInsights',
	'security.getScan',
	'security.listInsightProjects',
	'security.listScanFindings',
	'security.listScans',
	'workspaces.get',
	'workspaces.getMember',
	'workspaces.list',
	'workspaces.listFolders',
	'workspaces.listGroups',
	'workspaces.listMembers',
];

// Every GET in https://api.lovable.dev/v1/openapi.yaml (2026-09-11) that only
// reads. The four writes are update, delete, createEmbedUrl, and the deploys.
const reads = operations.filter(
	(op) =>
		![
			'projects.update',
			'projects.delete',
			'projects.createEmbedUrl',
			'deployments.publish',
			'deployments.update',
			'deployments.unpublish',
		].includes(op),
);

function keyContext(apiKey: string | null, webhook: string | null = null) {
	return {
		authType: 'api_key' as const,
		options: {},
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: {
			get_api_key: jest.fn().mockResolvedValue(apiKey),
			get_webhook_signature: jest.fn().mockResolvedValue(webhook),
		},
	};
}

type KeyBuilderArgs = Parameters<
	NonNullable<ReturnType<typeof lovable>['keyBuilder']>
>;

function buildKey(
	plugin: ReturnType<typeof lovable>,
	ctx: ReturnType<typeof keyContext>,
	source: KeyBuilderArgs[1],
) {
	// The key builder reads only authType and the two key getters, which this
	// stub provides. The full context type also needs a database-backed key
	// manager, so the stub is cast to the parameter type rather than built.
	return plugin.keyBuilder?.(ctx as unknown as KeyBuilderArgs[0], source);
}

describe('lovable plugin definition', () => {
	const plugin = lovable();

	it('registers lovable with api_key auth and signed project events', () => {
		expect(plugin.id).toBe('lovable');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.webhooks?.projects?.published).toBeDefined();
		expect(
			plugin.pluginWebhookMatcher?.({
				headers: {},
				body: { type: 'project.created.v1' },
			}),
		).toBe(false);
	});

	it('exposes all 27 operations of the Lovable API', () => {
		expect(operations).toHaveLength(27);
		const nested = Object.entries(plugin.endpoints ?? {}).flatMap(
			([group, fns]) => Object.keys(fns).map((name) => `${group}.${name}`),
		);
		expect(nested.sort()).toEqual(operations);
		expect(Object.keys(lovableEndpointSchemas).sort()).toEqual(operations);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(operations);
	});

	it('marks delete as destructive and publish as a job', () => {
		const meta = plugin.endpointMeta ?? {};
		for (const entry of Object.values(meta)) {
			expect(entry.description?.length).toBeGreaterThan(20);
		}
		expect(meta['projects.delete']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		expect(meta['projects.createEmbedUrl']?.riskLevel).toBe('write');
		expect(meta['deployments.publish']?.job).toMatchObject({
			idPath: 'id',
			status: { op: 'deployments.get', idArg: 'deployment_id' },
		});
		expect(meta['identity.get']?.riskLevel).toBe('read');
		for (const op of reads) {
			expect([op, meta[op as keyof typeof meta]?.riskLevel]).toEqual([
				op,
				'read',
			]);
		}
		for (const op of ['deployments.unpublish', 'projects.delete']) {
			expect(meta[op as keyof typeof meta]?.riskLevel).toBe('destructive');
		}
	});
});

describe('lovable key builder', () => {
	it('prefers an explicit key and does not read storage', async () => {
		const ctx = keyContext('stored-key');
		await expect(
			buildKey(lovable({ key: ' lov_option ' }), ctx, 'endpoint'),
		).resolves.toBe('lov_option');
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
	});

	it('reads the stored API key', async () => {
		await expect(
			buildKey(lovable(), keyContext('stored-key'), 'endpoint'),
		).resolves.toBe('stored-key');
	});

	it('throws AuthMissingError when no API key is available', async () => {
		await expect(
			buildKey(lovable(), keyContext(null), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('prefers the webhook secret option, then storage, then an empty string', async () => {
		const stored = keyContext(null, 'whsec_stored');
		await expect(
			buildKey(lovable({ webhookSecret: ' whsec_option ' }), stored, 'webhook'),
		).resolves.toBe('whsec_option');
		expect(stored.keys.get_webhook_signature).not.toHaveBeenCalled();
		await expect(
			buildKey(lovable(), keyContext(null, 'whsec_stored'), 'webhook'),
		).resolves.toBe('whsec_stored');
		await expect(
			buildKey(lovable(), keyContext(null, null), 'webhook'),
		).resolves.toBe('');
	});

	it('uses only the selected account for a named account or another tenant', async () => {
		const plugin = lovable({
			key: 'lov_default',
			webhookSecret: 'whsec_default',
		});
		const named = {
			...keyContext('lov_named', 'whsec_named'),
			hasExplicitAccount: true,
		};
		await expect(buildKey(plugin, named, 'endpoint')).resolves.toBe(
			'lov_named',
		);
		await expect(buildKey(plugin, named, 'webhook')).resolves.toBe(
			'whsec_named',
		);
		const tenant = { ...keyContext(null, null), tenantId: 'acme' };
		await expect(buildKey(plugin, tenant, 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(buildKey(plugin, tenant, 'webhook')).resolves.toBe('');
	});
});
