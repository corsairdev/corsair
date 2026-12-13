import { AuthMissingError } from 'corsair/core';
import { NOCRM_OPERATIONS } from './endpoints/operations';
import { endpointSchemas, nocrm } from './index';
import { NocrmSchema } from './schema';
import { LeadEntity } from './schema/database';
import { NOCRM_WEBHOOK_EVENTS } from './webhooks';

function names(tree: Record<string, unknown>, prefix = ''): string[] {
	return Object.entries(tree).flatMap(([key, value]) => {
		const name = prefix ? `${prefix}.${key}` : key;
		if (typeof value === 'function') return [name];
		if (value && typeof value === 'object' && !('match' in value))
			return names(value as Record<string, unknown>, name);
		return value && typeof value === 'object' ? [name] : [];
	});
}

describe('nocrm plugin', () => {
	const plugin = nocrm();
	const ops = names(plugin.endpoints as unknown as Record<string, unknown>);

	it('has 93 distinct API routes plus the mailbox helper', () => {
		expect(plugin.id).toBe('nocrm');
		expect(ops).toHaveLength(94);
		expect(ops.sort()).toEqual(
			[...Object.keys(NOCRM_OPERATIONS), 'mailbox.getSyncHelp'].sort(),
		);
		const routes = Object.values(NOCRM_OPERATIONS).map(
			(o) => `${o.method} ${o.path}`,
		);
		expect(new Set(routes).size).toBe(routes.length);
	});

	it('has schemas and meta for every operation', () => {
		for (const name of ops) {
			expect(endpointSchemas).toHaveProperty([name]);
			expect(plugin.endpointMeta).toHaveProperty([name]);
		}
	});

	it('marks sends, deletes, seats and disables destructive', () => {
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		for (const name of [
			'leads.sendEmail',
			'leads.sendTemplateEmail',
			'users.sendActivationEmail',
			'users.create',
			'users.disable',
			'leads.delete',
			'leads.deleteMany',
			'clients.delete',
			'teams.delete',
			'prospects.delete',
			'webhooks.disable',
			'leads.assign',
			'prospectingLists.assign',
			'leads.assignRoundRobin',
		])
			expect(meta[name]?.riskLevel).toBe('destructive');
		// The simplified API changes state with GET: those are not reads.
		for (const [name, o] of Object.entries(NOCRM_OPERATIONS)) {
			if (o.path.startsWith('/api/simple/'))
				expect(meta[name]?.riskLevel).not.toBe('read');
			if (o.method !== 'GET') expect(meta[name]?.riskLevel).not.toBe('read');
		}
	});

	it('has a webhook per documented event', () => {
		const hooks = names(plugin.webhooks as unknown as Record<string, unknown>);
		expect(hooks.sort()).toEqual(Object.keys(NOCRM_WEBHOOK_EVENTS).sort());
		expect(hooks).toHaveLength(28);
	});

	it('stores no lead description or contact', () => {
		expect(Object.keys(NocrmSchema.entities).sort()).toEqual([
			'clientFolders',
			'leads',
			'prospectingLists',
			'teams',
			'users',
		]);
		const row = LeadEntity.parse({
			id: '1',
			description: 'Email: person@example.com',
		} as never);
		expect(row).toEqual({ id: '1' });
	});

	it('requires an api key', async () => {
		const buildKey = plugin.keyBuilder;
		if (!buildKey) throw new Error('missing key builder');
		await expect(
			buildKey(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => undefined },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
