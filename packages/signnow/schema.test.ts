import { signnowEndpointMeta } from './endpoints/catalog';
import {
	SignNowManifestSchema,
	signnowDefinitions,
	signnowManifest,
	signnowOperations,
} from './endpoints/manifest';
import {
	getSignNowInputSchema,
	getSignNowOutputSchema,
} from './endpoints/openapi-schema';
import { SIGNNOW_OPERATION_IDS } from './endpoints/operation-types';

const ids = signnowOperations.map((operation) => operation.id);
const OPERATION_COUNT = 336;

describe('signnow-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SignNowManifestSchema.safeParse(signnowManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SIGNNOW_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			signnowOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in signnowDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(signnowManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of signnowOperations) {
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
				getSignNowInputSchema(id);
				getSignNowOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of signnowOperations) {
			// A header-paged route wraps its body in { items, nextCursor }.
			if (operation.response !== 'json' || operation.headerCursor) continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (signnowDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getSignNowOutputSchema(operation.id).safeParse({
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
		const wrong = signnowOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					signnowEndpointMeta[o.id as keyof typeof signnowEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for reads that can expose credential material', () => {
		const wrong = signnowOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					signnowEndpointMeta[o.id as keyof typeof signnowEndpointMeta]
						.riskLevel !==
					(/request-logs|event-subscriptions|integration-credentials/.test(
						o.path,
					)
						? 'destructive'
						: 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					signnowEndpointMeta[id as keyof typeof signnowEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
