import { quicknodeEndpointMeta } from './endpoints/catalog';
import {
	QuickNodeManifestSchema,
	quicknodeDefinitions,
	quicknodeManifest,
	quicknodeOperations,
} from './endpoints/manifest';
import {
	getQuickNodeInputSchema,
	getQuickNodeOutputSchema,
} from './endpoints/openapi-schema';
import { QUICKNODE_OPERATION_IDS } from './endpoints/operation-types';

const ids = quicknodeOperations.map((operation) => operation.id);
const OPERATION_COUNT = 138;

/** A test's subject from the manifest: the test fails when there is none. */
function subject<T>(value: T | undefined): T {
	if (value === undefined)
		throw new Error('The manifest has no subject for this test.');
	return value;
}

describe('quicknode-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			QuickNodeManifestSchema.safeParse(quicknodeManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...QUICKNODE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			quicknodeOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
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
					!(inner in quicknodeDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(quicknodeManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of quicknodeOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				// A segment the vendor marks optional is the one exception.
				if (
					schema['x-corsair-in'] === 'path' &&
					schema['x-corsair-optional-segment'] !== true &&
					!required.has(name)
				) {
					loose.push(`${operation.id}.${name}`);
				}
			}
			for (const match of operation.path.matchAll(/\{(\w+)\}/g)) {
				const wire = match[1];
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
				getQuickNodeInputSchema(id);
				getQuickNodeOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = subject(
			quicknodeOperations.find((o) => {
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
			}),
		);
		const schema = getQuickNodeInputSchema(operation.id);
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
		for (const operation of quicknodeOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (quicknodeDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getQuickNodeOutputSchema(operation.id).safeParse({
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
		const wrong = quicknodeOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					quicknodeEndpointMeta[o.id as keyof typeof quicknodeEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('applies the documented GET operation risk levels', () => {
		const overrides = new Map<string, string>([
			['endpoints.get', 'destructive'],
			['endpoints.getUrls', 'destructive'],
			['endpoints.list', 'destructive'],
			['endpoints.listLogs', 'destructive'],
			['endpoints.getLogDetails', 'destructive'],
			['endpoints.security.get', 'destructive'],
			['streams.get', 'destructive'],
			['streams.list', 'destructive'],
			['webhooks.get', 'destructive'],
			['webhooks.list', 'destructive'],
		]);
		const wrong = quicknodeOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					quicknodeEndpointMeta[o.id as keyof typeof quicknodeEndpointMeta]
						.riskLevel !== (overrides.get(o.id) ?? 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every non-GET operation above read', () => {
		const searches = new Set<string>([
			'activityLogs.list',
			'endpoints.getErrorSummary',
			'metrics.getErrorSummary',
			'metrics.getTrafficSummary',
			'sql.query',
			'streams.testFilter',
			'transactions.get',
			'transactions.list',
			'usage.getCreditsSummary',
			'usage.getRpcSummary',
			'usage.getStreamsSummary',
			'usage.getWebhooksSummary',
		]);
		const wrong = quicknodeOperations
			.filter((o) => o.method !== 'GET' && !searches.has(o.id))
			.filter(
				(o) =>
					quicknodeEndpointMeta[o.id as keyof typeof quicknodeEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					quicknodeEndpointMeta[id as keyof typeof quicknodeEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
