import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cloudflareapikey } from './index';

/**
 * This plugin is deprecated in favour of `@corsair-dev/cloudflare`. Each of
 * its operations maps to one there with the same method and route (the
 * cloudflare package's vendor.test.ts checks that side).
 */
const REPLACEMENTS: Record<string, string> = {
	'zones.list': 'zones.list',
	'zones.get': 'zones.get',
	'zones.update': 'zones.edit',
	'zones.delete': 'zones.delete',
	'zones.rerunActivationCheck': 'zones.rerunActivationCheck',
	'dns.list': 'dns.list',
	'dns.create': 'dns.create',
	'dns.overwrite': 'dns.update',
	'dns.delete': 'dns.delete',
	'dnssec.update': 'dnssec.edit',
	'dnssec.delete': 'dnssec.delete',
	'lockdowns.create': 'firewall.lockdowns.create',
	'lockdowns.get': 'firewall.lockdowns.get',
	'lockdowns.update': 'firewall.lockdowns.update',
	'rulesets.get': 'rulesets.get',
	'rulesets.create': 'rulesets.create',
	'rulesets.update': 'rulesets.update',
	'rulesets.delete': 'rulesets.delete',
	'rulesets.createRule': 'rulesets.rules.create',
	'rulesets.updateRule': 'rulesets.rules.edit',
	'rulesets.deleteRule': 'rulesets.rules.delete',
	'rulesets.getEntrypointVersion': 'rulesets.phases.entrypoint.versions.get',
	'cache.getRegionalTieredCache': 'cache.regionalTieredCache.get',
	'ips.get': 'ips.get',
	's3.upload': 'r2.buckets.objects.upload',
};

describe('deprecation', () => {
	it('names a replacement for every operation', () => {
		const plugin = cloudflareapikey();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(
			Object.keys(REPLACEMENTS).sort(),
		);
	});

	it('keeps the plugin id existing connections use', () => {
		expect(cloudflareapikey().id).toBe('cloudflareapikey');
	});

	it('marks the package and docs deprecated', () => {
		const pkg = JSON.parse(
			readFileSync(join(__dirname, 'package.json'), 'utf8'),
		) as { description: string };
		expect(pkg.description).toMatch(
			/^Deprecated: use @corsair-dev\/cloudflare/,
		);
		const docs = readFileSync(join(__dirname, 'plugin-docs.yaml'), 'utf8');
		expect(docs).toMatch(/^deprecated: true$/m);
		expect(docs).toMatch(/^replacedBy: cloudflare$/m);
	});
});
