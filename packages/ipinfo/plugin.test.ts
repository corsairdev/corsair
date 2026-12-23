import { AuthMissingError } from 'corsair/core';
import { ipinfo, ipinfoEndpointSchemas } from './index';
import { ipinfoKeyBuilderContext } from './test-fixtures';

const OPERATIONS = [
	'ip.lookup',
	'ip.lookupLite',
	'ip.lookupCore',
	'ip.batch',
	'ip.getResidentialProxy',
	'asn.get',
	'domains.listHosted',
	'domains.getRanges',
	'account.getQuota',
] as const;

function flatten(endpoints: Record<string, object>): string[] {
	const paths: string[] = [];
	for (const [group, members] of Object.entries(endpoints)) {
		for (const name of Object.keys(members)) {
			paths.push(`${group}.${name}`);
		}
	}
	return paths.sort();
}

describe('ipinfo plugin', () => {
	const plugin = ipinfo();
	const meta = plugin.endpointMeta;
	const build = (
		candidate: ReturnType<typeof ipinfo>,
		stored: string | null,
		source: 'endpoint' | 'webhook',
	) => {
		if (!candidate.keyBuilder) throw new Error('keyBuilder is missing');
		return candidate.keyBuilder(ipinfoKeyBuilderContext(stored), source);
	};

	it('registers the ipinfo id and api_key auth type', () => {
		expect(plugin.id).toBe('ipinfo');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.webhooks).toEqual({});
		expect(
			plugin.pluginWebhookMatcher?.({
				headers: {},
				body: {},
			}),
		).toBe(false);
	});

	it('registers every advertised operation', () => {
		expect(flatten(plugin.endpoints ?? {})).toEqual([...OPERATIONS].sort());
	});

	it('declares input and output schemas for every operation', () => {
		expect(Object.keys(ipinfoEndpointSchemas).sort()).toEqual(
			[...OPERATIONS].sort(),
		);
		for (const operation of OPERATIONS) {
			const entry = ipinfoEndpointSchemas[operation];
			expect(entry.input).toBeDefined();
			expect(entry.output).toBeDefined();
		}
	});

	it('classifies every operation as read with non-placeholder descriptions', () => {
		for (const operation of OPERATIONS) {
			const entry = meta?.[operation];
			if (!entry) throw new Error(`Expected "${operation}" to be registered`);
			expect(entry.riskLevel).toBe('read');
			const description = entry.description ?? '';
			expect(description.length).toBeGreaterThan(20);
			expect(description).not.toMatch(/example resource/i);
		}
	});

	describe('keyBuilder', () => {
		it('prefers inline key over stored key', async () => {
			const configured = ipinfo({ key: 'inline-token' });
			await expect(build(configured, 'stored-token', 'endpoint')).resolves.toBe(
				'inline-token',
			);
		});

		it('falls back to stored api_key', async () => {
			await expect(build(plugin, 'stored-token', 'endpoint')).resolves.toBe(
				'stored-token',
			);
		});

		it('throws AuthMissingError when no key is available', async () => {
			await expect(build(plugin, null, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		});

		it('throws AuthMissingError for non-endpoint sources', async () => {
			await expect(
				build(plugin, 'stored-token', 'webhook'),
			).rejects.toBeInstanceOf(AuthMissingError);
		});
	});
});
