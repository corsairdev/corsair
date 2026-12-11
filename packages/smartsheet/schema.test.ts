import { smartsheetEndpointMeta } from './endpoints/catalog';
import {
	SmartsheetManifestSchema,
	smartsheetDefinitions,
	smartsheetManifest,
	smartsheetOperations,
} from './endpoints/manifest';
import {
	getSmartsheetInputSchema,
	getSmartsheetOutputSchema,
} from './endpoints/openapi-schema';
import { SMARTSHEET_OPERATION_IDS } from './endpoints/operation-types';

const ids = smartsheetOperations.map((operation) => operation.id);
const OPERATION_COUNT = 182;

describe('smartsheet-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			SmartsheetManifestSchema.safeParse(smartsheetManifest).error?.issues ??
				[],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...SMARTSHEET_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			smartsheetOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in smartsheetDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(smartsheetManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of smartsheetOperations) {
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
				getSmartsheetInputSchema(id);
				getSmartsheetOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of smartsheetOperations) {
			if (operation.request !== 'none') continue;
			const schema = getSmartsheetInputSchema(operation.id);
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
		for (const operation of smartsheetOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (smartsheetDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getSmartsheetOutputSchema(operation.id).safeParse({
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

describe('update request body', () => {
	// "The UpdateRequest object in the request body must specify one or more of
	// the following attributes" (Update an update request).
	it('needs at least one field to change', () => {
		const schema = getSmartsheetInputSchema('updateRequests.update');
		const ids = { sheetId: 4583173393803140, updateRequestId: 965780272637828 };
		const empty = schema.safeParse(ids);
		expect(empty.success).toBe(false);
		expect(empty.error?.issues[0]?.message).toBe(
			'Smartsheet needs at least one of: ccMe, columnIds, includeAttachments, includeDiscussions, message, schedule, sendTo, subject',
		);
		expect(
			schema.safeParse({ ...ids, subject: 'Sample Monthly Update Request' })
				.success,
		).toBe(true);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const wrong = smartsheetOperations
			.filter((o) => o.method === 'DELETE')
			.filter(
				(o) =>
					smartsheetEndpointMeta[o.id as keyof typeof smartsheetEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks a full replace with no restore destructive, like its delete (X56)', () => {
		expect(smartsheetEndpointMeta['reports.updateDefinition'].riskLevel).toBe(
			'destructive',
		);
		expect(smartsheetEndpointMeta['reports.delete'].riskLevel).toBe(
			'destructive',
		);
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = ['events.listFiltered', 'images.listUrls'];
		const wrong = smartsheetOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					smartsheetEndpointMeta[o.id as keyof typeof smartsheetEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read, except the reads that return a webhook secret', () => {
		// The Webhook object carries its live `sharedSecret`: whoever reads it can
		// sign callbacks, so these reads need approval like a change.
		const secretReads = ['webhooks.get', 'webhooks.list'];
		for (const id of secretReads) {
			expect(
				smartsheetEndpointMeta[id as keyof typeof smartsheetEndpointMeta]
					.riskLevel,
			).toBe('destructive');
		}
		const wrong = smartsheetOperations
			.filter((o) => o.method === 'GET' && !secretReads.includes(o.id))
			.filter(
				(o) =>
					smartsheetEndpointMeta[o.id as keyof typeof smartsheetEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					smartsheetEndpointMeta[id as keyof typeof smartsheetEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('string lengths (shared runtime fix, X64)', () => {
	it('refuses an oversized value before copying it, and counts code points, not UTF-16 units', () => {
		const schema = getSmartsheetInputSchema('folders.update');
		const base = { folderId: 7960873114331012 };
		const huge = schema.safeParse({ ...base, name: 'k'.repeat(4_000_000) });
		expect(huge.success).toBe(false);
		expect(JSON.stringify(huge.error?.issues)).toContain('Too long');
		// 50 emoji are 100 UTF-16 units but 50 characters: within the limit.
		expect(
			schema.safeParse({ ...base, name: '\u{1F600}'.repeat(50) }).success,
		).toBe(true);
		expect(
			schema.safeParse({ ...base, name: '\u{1F600}'.repeat(51) }).success,
		).toBe(false);
	});
});
