import { muxEndpointMeta } from './endpoints/catalog';
import {
	MuxManifestSchema,
	muxDefinitions,
	muxManifest,
	muxOperations,
} from './endpoints/manifest';
import {
	getMuxInputSchema,
	getMuxOutputSchema,
} from './endpoints/openapi-schema';
import { MUX_OPERATION_IDS } from './endpoints/operation-types';

const ids = muxOperations.map((operation) => operation.id);
const OPERATION_COUNT = 142;

describe('mux-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			MuxManifestSchema.safeParse(muxManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...MUX_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(muxOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in muxDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(muxManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of muxOperations) {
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
				getMuxInputSchema(id);
				getMuxOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = muxOperations.find((o) => {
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
		const schema = getMuxInputSchema(operation.id);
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
		for (const operation of muxOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (muxDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getMuxOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (
				!parsed.success ||
				(parsed.data as Record<string, unknown>).__added_later__ === undefined
			) {
				failed.push(operation.id);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = muxOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					muxEndpointMeta[o.id as keyof typeof muxEndpointMeta].riskLevel !==
					'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('requires approval for responses that contain credentials', () => {
		for (const id of [
			'liveStreams.get',
			'liveStreams.getSimulcastTarget',
			'liveStreams.list',
			'liveStreams.update',
			'liveStreams.updateEmbeddedSubtitles',
			'liveStreams.updateGeneratedSubtitles',
			'liveStreams.updateNewAssetSettingsStaticRenditions',
			'signingKeys.create',
			'webhooks.create',
		] as const) {
			expect(muxEndpointMeta[id].riskLevel).toBe('destructive');
		}
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(muxEndpointMeta[id as keyof typeof muxEndpointMeta].description ?? '')
					.length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('validates only the matching known directive variant and preserves future variants', () => {
	const directives = getMuxOutputSchema('directives.get');
	expect(
		directives.safeParse({
			data: {
				bindings: [
					{ workflow: 'ask-questions', parameters: { questions: 42 } },
				],
			},
		}).success,
	).toBe(false);
	expect(
		directives.safeParse({
			data: {
				bindings: [
					{ workflow: 'future-workflow', parameters: { new_field: true } },
				],
			},
		}).success,
	).toBe(true);
	const runs = getMuxOutputSchema('directives.getRun');
	expect(
		runs.safeParse({
			data: { node_states: [{ status: 'failed', reason: 42 }] },
		}).success,
	).toBe(false);
});
