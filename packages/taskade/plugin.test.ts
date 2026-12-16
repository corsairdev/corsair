import { AuthMissingError } from 'corsair/core';
import { taskade, taskadeEndpointSchemas } from './index';
import { taskadeKeyBuilderContext } from './test-fixtures';

const OPERATIONS = [
	'workspaces.list',
	'projects.list',
	'projects.get',
	'projects.create',
	'projects.archive',
	'projects.restore',
	'tasks.list',
	'tasks.create',
	'tasks.update',
	'tasks.complete',
	'tasks.uncomplete',
	'agents.list',
	'agents.prompt',
	'webhooks.create',
	'webhooks.list',
	'webhooks.delete',
] as const;

const WEBHOOKS = [
	'tasks.due',
	'tasks.assigned',
	'comments.created',
	'projects.created',
	'projects.assigned',
	'projects.joined',
] as const;

function flatten(tree: Record<string, object>): string[] {
	const paths: string[] = [];
	for (const [group, members] of Object.entries(tree)) {
		for (const name of Object.keys(members)) {
			paths.push(`${group}.${name}`);
		}
	}
	return paths.sort();
}

describe('taskade plugin', () => {
	const plugin = taskade();

	const build = (
		candidate: ReturnType<typeof taskade>,
		source: 'endpoint' | 'webhook',
		apiKey: string | null,
		webhookSecret: string | null = null,
	) => {
		if (!candidate.keyBuilder) throw new Error('keyBuilder is missing');
		return candidate.keyBuilder(
			taskadeKeyBuilderContext(apiKey, webhookSecret),
			source,
		);
	};

	it('registers the taskade id and api_key auth', () => {
		expect(plugin.id).toBe('taskade');
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('registers every operation with schemas and metadata', () => {
		expect(flatten(plugin.endpoints ?? {})).toEqual([...OPERATIONS].sort());
		expect(Object.keys(taskadeEndpointSchemas).sort()).toEqual(
			[...OPERATIONS].sort(),
		);
		for (const operation of OPERATIONS) {
			expect(plugin.endpointMeta?.[operation]?.description).toBeTruthy();
		}
	});

	it('marks the prompt and webhook delete as destructive', () => {
		expect(plugin.endpointMeta?.['agents.prompt']?.riskLevel).toBe(
			'destructive',
		);
		expect(plugin.endpointMeta?.['webhooks.delete']?.riskLevel).toBe(
			'destructive',
		);
		expect(plugin.endpointMeta?.['tasks.list']?.riskLevel).toBe('read');
	});

	it('registers every webhook with a schema', () => {
		expect(flatten(plugin.webhooks ?? {})).toEqual([...WEBHOOKS].sort());
		expect(Object.keys(plugin.webhookSchemas ?? {}).sort()).toEqual(
			[...WEBHOOKS].sort(),
		);
	});

	it('uses the option key before the stored key', async () => {
		await expect(
			build(taskade({ key: 'tskdp_option' }), 'endpoint', 'tskdp_stored'),
		).resolves.toBe('tskdp_option');
		await expect(build(plugin, 'endpoint', 'tskdp_stored')).resolves.toBe(
			'tskdp_stored',
		);
	});

	it('asks for a token when none is stored', async () => {
		await expect(build(plugin, 'endpoint', null)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('resolves the webhook secret from options, then the key manager', async () => {
		await expect(
			build(taskade({ webhookSecret: 'whsec_option' }), 'webhook', null),
		).resolves.toBe('whsec_option');
		await expect(build(plugin, 'webhook', null, 'whsec_stored')).resolves.toBe(
			'whsec_stored',
		);
		await expect(build(plugin, 'webhook', null)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('keeps DEFAULT as the last error handler when a caller adds one', () => {
		const custom = taskade({
			errorHandlers: {
				DEFAULT: { match: () => true, handler: async () => ({}) },
			},
		});
		const names = Object.keys(custom.errorHandlers ?? {});
		expect(names.at(-1)).toBe('DEFAULT');
		expect(names).toContain('RATE_LIMIT_ERROR');
	});
});
