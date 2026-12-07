import { zohosalesiqEndpointMeta } from './endpoints/catalog';
import {
	ZohoSalesIQManifestSchema,
	zohosalesiqDefinitions,
	zohosalesiqManifest,
	zohosalesiqOperations,
} from './endpoints/manifest';
import {
	getZohoSalesIQInputSchema,
	getZohoSalesIQOutputSchema,
} from './endpoints/openapi-schema';
import { ZOHOSALESIQ_OPERATION_IDS } from './endpoints/operation-types';

const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example arguments are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const ids = zohosalesiqOperations.map((operation) => operation.id);
const OPERATION_COUNT = 289;

describe('zohosalesiq-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			ZohoSalesIQManifestSchema.safeParse(zohosalesiqManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ZOHOSALESIQ_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			zohosalesiqOperations.map(
				(o) =>
					`${o.method} ${o.path.replace(/\{[^}]+\}/g, '{}')}:${o.request}:${JSON.stringify([o.fixedQuery, o.fixedBody, o.fixedHeaders])}`,
			),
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
					!(inner in zohosalesiqDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(zohosalesiqManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of zohosalesiqOperations) {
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
				getZohoSalesIQInputSchema(id);
				getZohoSalesIQOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		const operation = zohosalesiqOperations.find(
			(entry) => entry.request === 'none' && /\{\w+\}/.test(entry.path),
		);
		expect(operation).toBeDefined();
		if (!operation)
			throw new Error('A body-less route with a path parameter is required');
		const valid = docs.apiExamples[operation.id]?.args;
		const required = Array.isArray(operation.input.required)
			? operation.input.required[0]
			: undefined;
		if (!valid || typeof required !== 'string')
			throw new Error(`Missing required example for ${operation.id}`);
		const schema = getZohoSalesIQInputSchema(operation.id);
		expect(schema.safeParse(valid).success).toBe(true);
		expect(schema.safeParse({ ...valid, [required]: undefined }).success).toBe(
			false,
		);
		const withUnknown = schema.safeParse({ ...valid, __not_a_field__: 1 });
		expect(withUnknown.success).toBe(false);
		expect(JSON.stringify(withUnknown.error?.issues)).toContain(
			'unrecognized_keys',
		);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		for (const operation of zohosalesiqOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (zohosalesiqDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const sample = { __added_later__: { nested: true } };
			const paging = operation.headerCursor;
			const parsed = getZohoSalesIQOutputSchema(operation.id).safeParse(
				paging ? { [paging.items]: sample, nextCursor: null } : sample,
			);
			// The unknown field must survive the parse, not only be accepted.
			const result = parsed.success
				? (parsed.data as Record<string, unknown>)
				: undefined;
			const unpacked = paging
				? (result?.[paging.items] as Record<string, unknown> | undefined)
				: result;
			const kept = unpacked?.__added_later__;
			if (!parsed.success || JSON.stringify(kept) !== '{"nested":true}') {
				failed.push(operation.id);
			}
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = zohosalesiqOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					zohosalesiqEndpointMeta[o.id as keyof typeof zohosalesiqEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = zohosalesiqOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					zohosalesiqEndpointMeta[o.id as keyof typeof zohosalesiqEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					zohosalesiqEndpointMeta[id as keyof typeof zohosalesiqEndpointMeta]
						.description ?? ''
				).length === 0,
		);
		expect(missing).toEqual([]);
	});
});

test('validates documented timer and language-keyed handler values', () => {
	const schedule = getZohoSalesIQInputSchema('conversations.scheduleClose');
	expect(
		schedule.safeParse({
			portalid: 'zylker-inc',
			id: '323080000000069005',
			timer: '90',
		}).success,
	).toBe(false);
	const handlers = getZohoSalesIQInputSchema('bots.updateHandlers');
	expect(
		handlers.safeParse({
			screenname: 'zylker-inc',
			bot_id: '323080000000069005',
			trigger_handler: { en: 'hello' },
		}).success,
	).toBe(false);
});

test('requires approval for proactive messages and WhatsApp verification sends', () => {
	expect(
		zohosalesiqEndpointMeta['conversations.initiateProactive'].riskLevel,
	).toBe('destructive');
	expect(zohosalesiqEndpointMeta['whatsApp.initiatePhoneOtp'].riskLevel).toBe(
		'destructive',
	);
});
