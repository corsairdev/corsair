import { cloudflareEndpointMeta } from './endpoints/catalog';
import {
	CloudflareManifestSchema,
	cloudflareFullManifest,
	cloudflareOperationSummaries,
} from './endpoints/manifest';
import {
	getCloudflareInputSchema,
	getCloudflareOutputSchema,
} from './endpoints/openapi-schema';
import { CLOUDFLARE_OPERATION_IDS } from './endpoints/operation-types';

// Every entry parsed once: what a call does for one operation, done for all.
const cloudflareManifest = cloudflareFullManifest();
const cloudflareOperations = cloudflareManifest.operations;
const cloudflareDefinitions = cloudflareManifest.definitions;
const ids = cloudflareOperations.map((operation) => operation.id);
const OPERATION_COUNT = 3352;

describe('manifest', () => {
	it('matches the manifest schema', () => {
		expect(
			CloudflareManifestSchema.safeParse(cloudflareManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...CLOUDFLARE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			cloudflareOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
		// The cheap index the error handlers read matches the full entries.
		expect(
			cloudflareOperationSummaries.map((o) => `${o.id} ${o.method} ${o.path}`),
		).toEqual(cloudflareOperations.map((o) => `${o.id} ${o.method} ${o.path}`));
	});

	it('keeps no deprecated route and one route per {account_or_zone} resource', () => {
		const paths = new Set(
			cloudflareOperations.map((o) => `${o.method} ${o.path}`),
		);
		for (const operation of cloudflareOperations) {
			if (operation.scope !== 'account_or_zone') continue;
			const rest = operation.path.replace(
				'/{account_or_zone}/{account_or_zone_id}',
				'',
			);
			// The concrete copies were folded into the scoped operation.
			expect(paths.has(`${operation.method} /zones/{zone_id}${rest}`)).toBe(
				false,
			);
			expect(
				paths.has(`${operation.method} /accounts/{account_id}${rest}`),
			).toBe(false);
			expect(operation.input.properties).toHaveProperty('account_id');
			expect(operation.input.properties).toHaveProperty('zone_id');
		}
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (
					key === '$ref' &&
					typeof inner === 'string' &&
					!(inner in cloudflareDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(cloudflareManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of cloudflareOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				// account_id is the one exception: the connected account fills it.
				if (
					schema['x-corsair-in'] === 'path' &&
					schema['x-corsair-default'] !== 'account_id' &&
					!required.has(name)
				) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
				// Filled from account_id / zone_id.
				if (wire === 'account_or_zone' || wire === 'account_or_zone_id')
					continue;
				const declared = Object.entries(properties).some(
					([name, schema]) =>
						schema['x-corsair-in'] === 'path' &&
						(schema['x-corsair-name'] ?? name) === wire,
				);
				if (!declared) loose.push(`${operation.id}: {${wire}} undeclared`);
			}
		}
		expect(loose).toEqual([]);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getCloudflareInputSchema(id);
				getCloudflareOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = cloudflareOperations.find((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				Record<string, unknown>
			>;
			return ((o.input.required ?? []) as string[]).every((name) => {
				const field = properties[name];
				return (
					field?.['x-corsair-in'] === 'path' &&
					field.type === 'string' &&
					!field.format &&
					!field.pattern &&
					!field.enum
				);
			});
		});
		if (!operation) return;
		const schema = getCloudflareInputSchema(operation.id);
		const valid = Object.fromEntries(
			((operation.input.required ?? []) as string[]).map((name) => [
				name,
				'value-1',
			]),
		);
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of cloudflareOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (cloudflareDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			// A result Cloudflare may send as null is wrapped as allOf + nullable.
			const parsed = getCloudflareOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (
				!parsed.success ||
				!(
					typeof parsed.data === 'object' &&
					parsed.data !== null &&
					'__added_later__' in parsed.data
				)
			)
				failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = cloudflareOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					cloudflareEndpointMeta[o.id as keyof typeof cloudflareEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = cloudflareOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					cloudflareEndpointMeta[o.id as keyof typeof cloudflareEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					cloudflareEndpointMeta[id as keyof typeof cloudflareEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
