import { iqairEndpointMeta } from './endpoints/catalog';
import {
	IqairManifestSchema,
	iqairDefinitions,
	iqairManifest,
	iqairOperations,
} from './endpoints/manifest';
import {
	getIqairInputSchema,
	getIqairOutputSchema,
} from './endpoints/openapi-schema';
import { IQAIR_OPERATION_IDS } from './endpoints/operation-types';

const ids = iqairOperations.map((operation) => operation.id);
const OPERATION_COUNT = 9;

describe('iqair-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			IqairManifestSchema.safeParse(iqairManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...IQAIR_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(iqairOperations.map((o) => `${o.method} ${o.path}`));
		expect(routes.size).toBe(OPERATION_COUNT);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getIqairInputSchema(id);
				getIqairOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of iqairOperations) {
			if (operation.request !== 'none') continue;
			const schema = getIqairInputSchema(operation.id);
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
		for (const operation of iqairOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (iqairDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getIqairOutputSchema(operation.id).safeParse({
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
	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					iqairEndpointMeta[id as keyof typeof iqairEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
