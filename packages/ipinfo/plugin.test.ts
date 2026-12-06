import { AuthMissingError } from 'corsair/core';
import type { IpinfoKeyBuilderContext } from './index';
import { ipinfo, ipinfoEndpointSchemas } from './index';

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

type EndpointMeta = { riskLevel: string; description: string };
type KeyBuilder = (
	ctx: IpinfoKeyBuilderContext,
	source: string,
) => Promise<string>;

function required<T>(source: Record<string, T>, key: string): T {
	const value = source[key];
	if (value === undefined) {
		throw new Error(`Expected "${key}" to be registered`);
	}
	return value;
}

function flatten(endpoints: Record<string, unknown>): string[] {
	const paths: string[] = [];
	for (const [group, members] of Object.entries(endpoints)) {
		for (const name of Object.keys(members as Record<string, unknown>)) {
			paths.push(`${group}.${name}`);
		}
	}
	return paths.sort();
}

describe('ipinfo plugin', () => {
	const plugin = ipinfo();
	const meta = plugin.endpointMeta as unknown as Record<string, EndpointMeta>;
	const keyBuilderOf = (candidate: { keyBuilder?: unknown }): KeyBuilder =>
		candidate.keyBuilder as KeyBuilder;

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
		expect(flatten(plugin.endpoints as Record<string, unknown>)).toEqual(
			[...OPERATIONS].sort(),
		);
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
			const entry = required(meta, operation);
			expect(entry.riskLevel).toBe('read');
			expect(entry.description.length).toBeGreaterThan(20);
			expect(entry.description).not.toMatch(/example resource/i);
		}
	});

	describe('keyBuilder', () => {
		const keyContext = (key?: string) =>
			({
				authType: 'api_key',
				keys: { get_api_key: async () => key },
			}) as unknown as IpinfoKeyBuilderContext;

		it('prefers inline key over stored key', async () => {
			const configured = ipinfo({ key: 'inline-token' });
			await expect(
				keyBuilderOf(configured)(keyContext('stored-token'), 'endpoint'),
			).resolves.toBe('inline-token');
		});

		it('falls back to stored api_key', async () => {
			await expect(
				keyBuilderOf(plugin)(keyContext('stored-token'), 'endpoint'),
			).resolves.toBe('stored-token');
		});

		it('throws AuthMissingError when no key is available', async () => {
			await expect(
				keyBuilderOf(plugin)(keyContext(undefined), 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		});

		it('throws AuthMissingError for non-endpoint sources', async () => {
			await expect(
				keyBuilderOf(plugin)(keyContext('stored-token'), 'webhook'),
			).rejects.toBeInstanceOf(AuthMissingError);
		});
	});
});
