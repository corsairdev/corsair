import { vimeoEndpointMeta } from './endpoints/catalog';
import {
	VimeoManifestSchema,
	vimeoDefinitions,
	vimeoManifest,
	vimeoOperations,
} from './endpoints/manifest';
import {
	getVimeoInputSchema,
	getVimeoOutputSchema,
} from './endpoints/openapi-schema';
import { VIMEO_OPERATION_IDS } from './endpoints/operation-types';

const ids = vimeoOperations.map((operation) => operation.id);
const OPERATION_COUNT = 323;

describe('vimeo-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			VimeoManifestSchema.safeParse(vimeoManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...VIMEO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(vimeoOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in vimeoDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(vimeoManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of vimeoOperations) {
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
				getVimeoInputSchema(id);
				getVimeoOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = vimeoOperations.find((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				Record<string, unknown>
			>;
			const required = (o.input.required ?? []) as string[];
			return (
				required.length > 0 &&
				required.every((name) => {
					const field = properties[name];
					return (
						field?.['x-corsair-in'] === 'path' &&
						field.type === 'string' &&
						!field.format &&
						!field.pattern &&
						!field.enum
					);
				})
			);
		});
		expect(operation).toBeDefined();
		if (!operation) throw new Error('Expected a matching operation');
		const schema = getVimeoInputSchema(operation.id);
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
		for (const operation of vimeoOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (vimeoDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getVimeoOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = vimeoOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					vimeoEndpointMeta[o.id as keyof typeof vimeoEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for operations that reveal or rotate a webhook secret', () => {
		expect(vimeoEndpointMeta['apiApps.getWebhook'].riskLevel).toBe(
			'destructive',
		);
		expect(vimeoEndpointMeta['apiApps.listWebhooks'].riskLevel).toBe(
			'destructive',
		);
		expect(vimeoEndpointMeta['apiApps.updateWebhook'].riskLevel).toBe(
			'destructive',
		);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					vimeoEndpointMeta[id as keyof typeof vimeoEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
