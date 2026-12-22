import { AuthMissingError } from 'corsair/core';
import { leadHash } from './client';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { endpointSchemas, mailbluster } from './index';

function names(tree: Record<string, unknown>, prefix = ''): string[] {
	const out: string[] = [];
	for (const [key, value] of Object.entries(tree)) {
		const name = prefix ? `${prefix}.${key}` : key;
		if (typeof value === 'function') out.push(name);
		else if (value && typeof value === 'object') {
			out.push(...names(value as Record<string, unknown>, name));
		}
	}
	return out;
}

describe('mailbluster plugin', () => {
	const plugin = mailbluster();
	const ops = names(plugin.endpoints as unknown as Record<string, unknown>);

	it('covers all 18 documented routes', () => {
		expect(plugin.id).toBe('mailbluster');
		expect(ops.sort()).toEqual(
			[
				'leads.create',
				'leads.get',
				'leads.update',
				'leads.delete',
				'fields.create',
				'fields.list',
				'fields.update',
				'fields.delete',
				'products.create',
				'products.list',
				'products.get',
				'products.update',
				'products.delete',
				'orders.create',
				'orders.list',
				'orders.get',
				'orders.update',
				'orders.delete',
			].sort(),
		);
	});

	it('has schemas and meta for every operation', () => {
		for (const op of ops) {
			expect(endpointSchemas).toHaveProperty([op]);
			expect(EndpointInputSchemas).toHaveProperty([op]);
			expect(EndpointOutputSchemas).toHaveProperty([op]);
			expect(plugin.endpointMeta).toHaveProperty([op]);
		}
	});

	it('marks deletes and anything that can email a lead destructive', () => {
		const meta = plugin.endpointMeta as Record<string, { riskLevel: string }>;
		const destructive = Object.entries(meta)
			.filter(([, m]) => m.riskLevel === 'destructive')
			.map(([op]) => op)
			.sort();
		expect(destructive).toEqual(
			[
				'fields.delete',
				'leads.create',
				'leads.delete',
				'orders.create',
				'orders.delete',
				'orders.update',
				'products.delete',
			].sort(),
		);
		for (const op of ops.filter((o) => /\.(get|list)$/.test(o))) {
			expect(meta[op]?.riskLevel).toBe('read');
		}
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

	it('hashes emails the way MailBluster keys leads', () => {
		// md5("richard@example.com")
		expect(leadHash(' Richard@Example.com ')).toBe(
			'5a91f0b2d2c1e5c3229d906d978b7337',
		);
	});
});
