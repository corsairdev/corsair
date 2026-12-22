import { workosEndpointMeta } from './endpoints/catalog';
import {
	WorkOSManifestSchema,
	workosDefinitions,
	workosManifest,
	workosOperations,
} from './endpoints/manifest';
import {
	getWorkOSInputSchema,
	getWorkOSOutputSchema,
} from './endpoints/openapi-schema';
import { WORKOS_OPERATION_IDS } from './endpoints/operation-types';

const ids = workosOperations.map((operation) => operation.id);
const OPERATION_COUNT = 292;

describe('workos-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			WorkOSManifestSchema.safeParse(workosManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...WORKOS_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			workosOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in workosDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(workosManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of workosOperations) {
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
				getWorkOSInputSchema(id);
				getWorkOSOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	{
		// A route whose only required fields are plain-string path values.
		const operation = workosOperations.find((o) => {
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
		if (operation) {
			it('requires path parameters and refuses unknown keys on body-less routes', () => {
				const schema = getWorkOSInputSchema(operation.id);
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
		}
	}

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of workosOperations) {
			// A header-paged route wraps its body in { items, nextCursor }.
			if (operation.response !== 'json' || operation.headerCursor) continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (workosDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getWorkOSOutputSchema(operation.id).safeParse({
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
		const wrong = workosOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					workosEndpointMeta[o.id as keyof typeof workosEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for secret-revealing GET operations and marks the others read', () => {
		const requiresApproval = new Set<string>([
			'passwordReset.get',
			'webhookEndpoints.get',
			'webhookEndpoints.list',
		]);
		const wrong = workosOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					workosEndpointMeta[o.id as keyof typeof workosEndpointMeta]
						.riskLevel !==
					(requiresApproval.has(o.id) ? 'destructive' : 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					workosEndpointMeta[id as keyof typeof workosEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
