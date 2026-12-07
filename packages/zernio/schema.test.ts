import { zernioEndpointMeta } from './endpoints/catalog';
import {
	ZernioManifestSchema,
	zernioDefinitions,
	zernioManifest,
	zernioOperations,
} from './endpoints/manifest';
import {
	getZernioInputSchema,
	getZernioOutputSchema,
} from './endpoints/openapi-schema';
import { ZERNIO_OPERATION_IDS } from './endpoints/operation-types';

const ids = zernioOperations.map((operation) => operation.id);
const OPERATION_COUNT = 48;

describe('zernio-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZernioManifestSchema.safeParse(zernioManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZERNIO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zernioOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in zernioDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zernioManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zernioOperations) {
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
				getZernioInputSchema(id);
				getZernioOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = zernioOperations.find((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				// A manifest property can contain any JSON Schema keyword.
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
		const schema = getZernioInputSchema(operation.id);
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
		for (const operation of zernioOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zernioDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getZernioOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toHaveProperty('__added_later__', { nested: true });
		}
		expect(failed).toEqual([]);
	});

	it('validates every declared field in a post validation response', () => {
		const schema = getZernioOutputSchema('validation.post');
		expect(
			schema.safeParse({ valid: false, errors: 'unavailable' }).success,
		).toBe(false);
		expect(schema.safeParse({ valid: true, message: 42 }).success).toBe(false);
		const invalid = {
			valid: false,
			errors: [{ error: 'Missing media' }],
			traceId: 'abc',
		};
		expect(schema.parse(invalid)).toEqual(invalid);
		const valid = { valid: true, message: 'Ready', warnings: [] };
		expect(schema.parse(valid)).toEqual(valid);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = zernioOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					zernioEndpointMeta[o.id as keyof typeof zernioEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = zernioOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					zernioEndpointMeta[o.id as keyof typeof zernioEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zernioEndpointMeta[id as keyof typeof zernioEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('checks settings against the target platform', () => {
	const schema = getZernioInputSchema('posts.create');
	const discord = { platform: 'discord', accountId: 'account-1' };
	for (const target of [
		discord,
		{ ...discord, platformSpecificData: {} },
		{ ...discord, platformSpecificData: { channelId: 42 } },
	]) {
		expect(schema.safeParse({ platforms: [target] }).success).toBe(false);
	}
	const targets = [
		{ ...discord, platformSpecificData: { channelId: '123' } },
		{ platform: 'twitter', accountId: 'account-2' },
	];
	expect(schema.safeParse({ platforms: targets }).success).toBe(true);
});
