import { twitchEndpointMeta } from './endpoints/catalog';
import {
	TwitchManifestSchema,
	twitchDefinitions,
	twitchManifest,
	twitchOperations,
} from './endpoints/manifest';
import {
	getTwitchInputSchema,
	getTwitchOutputSchema,
} from './endpoints/openapi-schema';
import { TWITCH_OPERATION_IDS } from './endpoints/operation-types';

const ids = twitchOperations.map((operation) => operation.id);
const OPERATION_COUNT = 137;

describe('twitch-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			TwitchManifestSchema.safeParse(twitchManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...TWITCH_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			twitchOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in twitchDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(twitchManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of twitchOperations) {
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
				getTwitchInputSchema(id);
				getTwitchOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of twitchOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (twitchDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getTwitchOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = twitchOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					twitchEndpointMeta[o.id as keyof typeof twitchEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval to reveal the stream key and marks other GETs read', () => {
		const wrong = twitchOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					twitchEndpointMeta[o.id as keyof typeof twitchEndpointMeta]
						.riskLevel !== (o.id === 'streams.getKey' ? 'destructive' : 'read'),
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					twitchEndpointMeta[id as keyof typeof twitchEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
