import { rebrandlyEndpointMeta } from './endpoints/catalog';
import {
	RebrandlyManifestSchema,
	rebrandlyDefinitions,
	rebrandlyManifest,
	rebrandlyOperations,
} from './endpoints/manifest';
import {
	getRebrandlyInputSchema,
	getRebrandlyOutputSchema,
} from './endpoints/openapi-schema';
import { REBRANDLY_OPERATION_IDS } from './endpoints/operation-types';

const ids = rebrandlyOperations.map((operation) => operation.id);
const OPERATION_COUNT = 165;

describe('rebrandly-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			RebrandlyManifestSchema.safeParse(rebrandlyManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...REBRANDLY_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			rebrandlyOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in rebrandlyDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(rebrandlyManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of rebrandlyOperations) {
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
				getRebrandlyInputSchema(id);
				getRebrandlyOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const bodyless = rebrandlyOperations.filter((o) => o.request === 'none');
		expect(bodyless).toHaveLength(128);
		for (const operation of bodyless) {
			const schema = getRebrandlyInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
		}
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = rebrandlyOperations.filter((operation) => {
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (rebrandlyDefinitions[output.$ref] ?? {})
					: output;
			return (
				operation.response === 'json' &&
				resolved.type === 'object' &&
				Boolean(resolved.properties)
			);
		});
		expect(objects).toHaveLength(94);
		const failed = objects
			.map((operation) => ({
				id: operation.id,
				parsed: getRebrandlyOutputSchema(operation.id).safeParse({
					__added_later__: { nested: true },
				}),
			}))
			.filter(
				({ parsed }) =>
					!parsed.success ||
					JSON.stringify(
						(parsed.data as Record<string, unknown>).__added_later__,
					) !== '{"nested":true}',
			)
			.map(({ id }) => id);
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive except the TTL clears and removing a tag', () => {
		const deletes = rebrandlyOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					rebrandlyEndpointMeta[o.id as keyof typeof rebrandlyEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong.sort()).toEqual([
			'accountWorkspaces.removeTtl',
			'links.removeTag',
			'workspaces.removeTtl',
		]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = rebrandlyOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					rebrandlyEndpointMeta[o.id as keyof typeof rebrandlyEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual(['links.countSearchByBody', 'links.searchByBody']);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					rebrandlyEndpointMeta[id as keyof typeof rebrandlyEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('populated outputs (Y74)', () => {
	// The answer every JSON route documents, with a value in every field and one
	// item in every list: a field that two allOf members type differently, or a
	// list item the spec's own (often empty) examples never fill, fails here.
	function populated(schema: unknown, depth = 0): unknown {
		let node = schema;
		for (
			let hops = 0;
			hops < 20 &&
			typeof node === 'object' &&
			node !== null &&
			typeof (node as { $ref?: unknown }).$ref === 'string';
			hops++
		) {
			const ref = (node as { $ref: string }).$ref;
			node =
				rebrandlyDefinitions[ref] ??
				rebrandlyDefinitions[ref.split('/').pop() ?? ''];
		}
		if (depth > 8 || typeof node !== 'object' || node === null)
			return undefined;
		// `unknown` because the walk covers raw JSON Schema documents.
		const record = node as Record<string, unknown>;
		if (Array.isArray(record.enum) && record.enum.length > 0) {
			return record.enum.find((member) => member !== null) ?? null;
		}
		if (record.const !== undefined) return record.const;
		if (Array.isArray(record.allOf)) {
			const parts = record.allOf.map((part) => populated(part, depth + 1));
			const objects = parts.filter(
				(part) =>
					typeof part === 'object' && part !== null && !Array.isArray(part),
			);
			if (objects.length > 0) return Object.assign({}, ...objects);
			return parts.find((part) => part !== undefined);
		}
		for (const key of ['oneOf', 'anyOf'] as const) {
			const options = record[key];
			if (Array.isArray(options) && options.length > 0) {
				return populated(
					options.find(
						(option) =>
							typeof option !== 'object' ||
							option === null ||
							(option as { type?: unknown }).type !== 'null',
					) ?? options[0],
					depth + 1,
				);
			}
		}
		const type = Array.isArray(record.type)
			? record.type.find((member) => member !== 'null')
			: record.type;
		if (
			type === 'array' ||
			(type === undefined && record.items !== undefined)
		) {
			const item = populated(record.items, depth + 1);
			return item === undefined ? [] : [item];
		}
		if (
			type === 'object' ||
			(type === undefined && record.properties !== undefined)
		) {
			const properties =
				typeof record.properties === 'object' && record.properties !== null
					? (record.properties as Record<string, unknown>)
					: {};
			return Object.fromEntries(
				Object.entries(properties)
					.map(([name, inner]) => [name, populated(inner, depth + 1)] as const)
					.filter(([, value]) => value !== undefined),
			);
		}
		if (type === 'integer') return 1;
		if (type === 'number') return 1.5;
		if (type === 'boolean') return true;
		if (type === 'null') return null;
		if (record.format === 'date-time') return '2026-12-10T06:00:00Z';
		if (record.format === 'date') return '2026-12-10';
		if (record.format === 'email') return 'maya@contoso.com';
		if (record.format === 'uri' || record.format === 'url') {
			return 'https://contoso.com/a';
		}
		return 'text';
	}

	it('parses a populated answer for every JSON route', () => {
		const routes = rebrandlyOperations.filter(
			(operation) =>
				operation.response === 'json' && operation.output !== undefined,
		);
		expect(routes.length).toBeGreaterThan(0);
		const failed = routes
			.map((operation) => {
				const answer = populated(operation.output);
				const parsed = getRebrandlyOutputSchema(operation.id).safeParse(answer);
				return parsed.success
					? undefined
					: `${operation.id}: ${parsed.error.issues
							.slice(0, 2)
							.map((issue) => `${issue.path.join('.')} ${issue.message}`)
							.join('; ')}`;
			})
			.filter((line) => line !== undefined);
		expect(failed).toEqual([]);
	});
});
