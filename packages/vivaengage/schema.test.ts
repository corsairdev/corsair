import { vivaengageEndpointMeta } from './endpoints/catalog';
import {
	VivaEngageManifestSchema,
	vivaengageDefinitions,
	vivaengageManifest,
	vivaengageOperations,
} from './endpoints/manifest';
import {
	getVivaEngageInputSchema,
	getVivaEngageOutputSchema,
} from './endpoints/openapi-schema';
import { VIVAENGAGE_OPERATION_IDS } from './endpoints/operation-types';

const ids = vivaengageOperations.map((operation) => operation.id);
const OPERATION_COUNT = 29;

describe('vivaengage-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			VivaEngageManifestSchema.safeParse(vivaengageManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...VIVAENGAGE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			vivaengageOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in vivaengageDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(vivaengageManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of vivaengageOperations) {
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
			for (const match of operation.path.matchAll(/\{([^{}]+)\}/g)) {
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
				getVivaEngageInputSchema(id);
				getVivaEngageOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const schema = getVivaEngageInputSchema('messages.listInGroup');
		const valid = { group_id: 25 };
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse(valid).success).toBe(true);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const response = { __added_later__: { nested: true } };
		expect(getVivaEngageOutputSchema('messages.list').parse(response)).toEqual(
			response,
		);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = vivaengageOperations
			.filter(
				(o) => o.method === 'DELETE' && String(o.id) !== 'messages.unlike',
			)
			.filter(
				(o) =>
					vivaengageEndpointMeta[o.id as keyof typeof vivaengageEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = vivaengageOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					vivaengageEndpointMeta[o.id as keyof typeof vivaengageEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					vivaengageEndpointMeta[id as keyof typeof vivaengageEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('requires exactly one explicit message destination in the public input schema', () => {
	const schema = getVivaEngageInputSchema('messages.send');
	const body = 'The draft is ready.';
	expect(schema.safeParse({ body }).success).toBe(false);
	expect(schema.safeParse({ body, group_id: 25, network_id: 12 }).success).toBe(
		false,
	);
	for (const destination of [
		{ group_id: 25 },
		{ network_id: 12 },
		{ replied_to_id: 2912 },
		{ direct_to_user_ids: [5] },
	]) {
		expect(schema.parse({ body, ...destination })).toEqual({
			body,
			...destination,
		});
	}
});
