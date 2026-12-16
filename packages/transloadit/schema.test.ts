import { transloaditEndpointMeta } from './endpoints/catalog';
import {
	TransloaditManifestSchema,
	transloaditDefinitions,
	transloaditManifest,
	transloaditOperations,
} from './endpoints/manifest';
import {
	getTransloaditInputSchema,
	getTransloaditOutputSchema,
} from './endpoints/openapi-schema';
import { TRANSLOADIT_OPERATION_IDS } from './endpoints/operation-types';

const ids = transloaditOperations.map((operation) => operation.id);
const OPERATION_COUNT = 39;

describe('transloadit-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			TransloaditManifestSchema.safeParse(transloaditManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...TRANSLOADIT_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			transloaditOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in transloaditDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(transloaditManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of transloaditOperations) {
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
				getTransloaditInputSchema(id);
				getTransloaditOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of transloaditOperations) {
			// A header-paged route wraps its body in { items, nextCursor }.
			if (operation.response !== 'json' || operation.headerCursor) continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (transloaditDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getTransloaditOutputSchema(operation.id).safeParse({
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
		const wrong = transloaditOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					transloaditEndpointMeta[o.id as keyof typeof transloaditEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for GET requests that disclose live credentials', () => {
		const restricted = new Set([
			'templateCredentials.get',
			'templateCredentials.list',
		]);
		const wrong = transloaditOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					transloaditEndpointMeta[o.id as keyof typeof transloaditEndpointMeta]
						.riskLevel !== (restricted.has(o.id) ? 'destructive' : 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					transloaditEndpointMeta[id as keyof typeof transloaditEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('validates both audit log timestamp filters', () => {
	const schema = getTransloaditInputSchema('auditLog.list');
	for (const name of ['from', 'to']) {
		for (const value of [123, 'yesterday']) {
			expect(schema.safeParse({ params: { [name]: value } }).success).toBe(
				false,
			);
		}
		expect(
			schema.safeParse({ params: { [name]: '2026-11-01T00:00:00Z' } }).success,
		).toBe(true);
	}
});

it('requires a Robot in direct steps and accepts template overrides', () => {
	const schema = getTransloaditInputSchema('assemblies.create');
	const steps = { resize: { width: 320 } };
	expect(schema.safeParse({ params: { steps } }).success).toBe(false);
	expect(
		schema.safeParse({
			params: { template_id: '23c96d084c744219a2ce156772ec3211', steps },
		}).success,
	).toBe(true);
	expect(
		schema.safeParse({
			params: { steps: { resize: { robot: '/image/resize', width: 320 } } },
		}).success,
	).toBe(true);
});

it('keeps bill totals typed across the lenient response branches', () => {
	const schema = getTransloaditOutputSchema('billing.getBill');
	expect(schema.safeParse({ total: 'unavailable' }).success).toBe(false);
	expect(schema.parse({ total: 20, new_field: true })).toEqual({
		total: 20,
		new_field: true,
	});
	expect(schema.parse({ total: null })).toEqual({ total: null });
	expect(schema.parse({ error: 'BILL_NOT_FOUND' })).toEqual({
		error: 'BILL_NOT_FOUND',
	});
});

it('requires approval for edits that can enable scheduled assemblies', () => {
	expect(transloaditEndpointMeta['templates.update'].riskLevel).toBe(
		'destructive',
	);
});
