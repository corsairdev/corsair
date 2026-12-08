import { fireworksEndpointMeta } from './endpoints/catalog';
import {
	FireworksManifestSchema,
	fireworksDefinitions,
	fireworksManifest,
	fireworksOperations,
} from './endpoints/manifest';
import {
	getFireworksInputSchema,
	getFireworksOutputSchema,
} from './endpoints/openapi-schema';
import { FIREWORKS_OPERATION_IDS } from './endpoints/operation-types';

const ids = fireworksOperations.map((operation) => operation.id);
const OPERATION_COUNT = 88;

describe('fireworks-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			FireworksManifestSchema.safeParse(fireworksManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...FIREWORKS_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			fireworksOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in fireworksDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(fireworksManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of fireworksOperations) {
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
				getFireworksInputSchema(id);
				getFireworksOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of fireworksOperations) {
			if (operation.request !== 'none') continue;
			const schema = getFireworksInputSchema(operation.id);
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
		const failed: string[] = [];
		for (const operation of fireworksOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (fireworksDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getFireworksOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = fireworksOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					fireworksEndpointMeta[o.id as keyof typeof fireworksEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = fireworksOperations
			.filter(
				(o) =>
					o.method === 'GET' &&
					![
						'models.getDownloadUrl',
						'secrets.get',
						'dpoJobs.getMetricsUrl',
						'dpoJobs.get',
						'dpoJobs.list',
						'fineTuningJobs.get',
						'fineTuningJobs.list',
						'models.validateUpload',
					].includes(o.id),
			)
			.filter(
				(o) =>
					fireworksEndpointMeta[o.id as keyof typeof fireworksEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('guards signed job URLs and treats model validation as a write', () => {
		expect(fireworksEndpointMeta['dpoJobs.get'].riskLevel).toBe('destructive');
		expect(fireworksEndpointMeta['dpoJobs.list'].riskLevel).toBe('destructive');
		expect(fireworksEndpointMeta['fineTuningJobs.get'].riskLevel).toBe(
			'destructive',
		);
		expect(fireworksEndpointMeta['fineTuningJobs.list'].riskLevel).toBe(
			'destructive',
		);
		expect(fireworksEndpointMeta['models.validateUpload'].riskLevel).toBe(
			'write',
		);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					fireworksEndpointMeta[id as keyof typeof fireworksEndpointMeta]
						.description ?? ''
				)
					.replace(/through the Fireworks API\.$/, '')
					.trim().length === 0,
		);
		expect(missing).toEqual([]);
	});
});

it('strips nested output-only fields from a model create request', () => {
	const input = getFireworksInputSchema('models.create').parse({
		modelId: 'support-classifier',
		account_id: 'fireworks',
		model: {
			displayName: 'Support classifier',
			createTime: '2026-01-01T00:00:00Z',
		},
	});
	expect(input).toMatchObject({ model: { displayName: 'Support classifier' } });
	expect(input).not.toHaveProperty('model.createTime');
});
