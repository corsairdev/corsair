import { AuthMissingError } from 'corsair/core';
import { lovable, lovableEndpointSchemas } from './index';

const operations = [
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
	'projects.update',
	'workspaces.get',
	'workspaces.list',
];

function keyContext(apiKey: string | null, webhook: string | null = null) {
	return {
		authType: 'api_key' as const,
		options: {},
		tenantId: 'default',
		keys: {
			get_api_key: jest.fn().mockResolvedValue(apiKey),
			get_webhook_signature: jest.fn().mockResolvedValue(webhook),
		},
	};
}

function buildKey(
	plugin: ReturnType<typeof lovable>,
	ctx: ReturnType<typeof keyContext>,
	source: 'endpoint' | 'webhook',
) {
	return plugin.keyBuilder?.(ctx as never, source);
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

	it('exposes the project, deploy, workspace, and token operations', () => {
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
});
