import { deelEndpointMeta } from './endpoints/catalog';
import {
	DeelManifestSchema,
	deelDefinitions,
	deelManifest,
	deelOperations,
} from './endpoints/manifest';
import {
	getDeelInputSchema,
	getDeelOutputSchema,
} from './endpoints/openapi-schema';
import { DEEL_OPERATION_IDS } from './endpoints/operation-types';
import { DEEL_RECORD_DOWNLOADS } from './transfers';

const ids = deelOperations.map((operation) => operation.id);
const OPERATION_COUNT = 407;

describe('deel-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			DeelManifestSchema.safeParse(deelManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...DEEL_OPERATION_IDS].sort()).toEqual([...ids].sort());
		// A download op reads its source route (transfers.ts DEEL_RECORD_DOWNLOADS);
		// every other op has a route of its own.
		const own = deelOperations.filter((o) => !(o.id in DEEL_RECORD_DOWNLOADS));
		const routes = new Set(own.map((o) => `${o.method} ${o.path}`));
		expect(routes.size).toBe(own.length);
		for (const o of deelOperations) {
			expect(routes.has(`${o.method} ${o.path}`)).toBe(true);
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
					!(inner in deelDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(deelManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of deelOperations) {
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !required.has(name)) {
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
				getDeelInputSchema(id);
				getDeelOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters', () => {
		const withPath = deelOperations.filter((o) => /\{[\w.-]+\}/.test(o.path));
		expect(withPath.length).toBeGreaterThan(0);
		// Each path parameter is reported missing at its own path, so dropping one
		// requirement fails even while another path parameter is still required.
		const loose: string[] = [];
		for (const operation of withPath) {
			const result = getDeelInputSchema(operation.id).safeParse({});
			const missing = new Set(
				result.success
					? []
					: result.error.issues.map((issue) => String(issue.path[0])),
			);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			for (const [name, schema] of Object.entries(properties)) {
				if (schema['x-corsair-in'] === 'path' && !missing.has(name)) {
					loose.push(`${operation.id}.${name}`);
				}
			}
		}
		expect(loose).toEqual([]);
	});

	it('refuses unknown keys on body-less routes', () => {
		const bodiless = deelOperations.filter((o) => o.request === 'none');
		expect(bodiless.length).toBeGreaterThan(0);
		const open = bodiless
			.filter(
				(o) =>
					!getDeelInputSchema(o.id)
						.safeParse({ __not_a_field__: 1 })
						.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
			)
			.map((o) => o.id);
		expect(open).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = deelOperations.filter((o) => {
			const output = o.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (deelDefinitions[output.$ref] ?? {})
					: output;
			return (
				o.response === 'json' &&
				resolved.type === 'object' &&
				resolved.properties !== undefined
			);
		});
		expect(objects.length).toBeGreaterThan(0);
		const failed = objects
			.filter((o) => {
				const parsed = getDeelOutputSchema(o.id).safeParse({
					__added_later__: { nested: true },
				});
				return (
					!parsed.success ||
					JSON.stringify(parsed.data).indexOf('__added_later__') === -1
				);
			})
			.map((o) => o.id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = deelOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					deelEndpointMeta[o.id as keyof typeof deelEndpointMeta].riskLevel !==
					'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = deelOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					deelEndpointMeta[o.id as keyof typeof deelEndpointMeta].riskLevel ===
						'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'eorAmendments.validate',
			'eorHiring.calculateCost',
			'eorJobScopes.validate',
			'forms.listEorContractForms',
			'timeOffs.validate',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					deelEndpointMeta[id as keyof typeof deelEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
