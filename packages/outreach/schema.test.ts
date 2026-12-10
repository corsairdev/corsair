import { outreachEndpointMeta } from './endpoints/catalog';
import {
	OutreachManifestSchema,
	outreachDefinitions,
	outreachManifest,
	outreachOperations,
} from './endpoints/manifest';
import {
	getOutreachInputSchema,
	getOutreachOutputSchema,
	outreachInputFields,
} from './endpoints/openapi-schema';
import { OUTREACH_OPERATION_IDS } from './endpoints/operation-types';

const ids = outreachOperations.map((operation) => operation.id);
// 254 routes in Outreach's OpenAPI file, plus the five custom object record routes and GET /schema
// from the Custom Objects guide (developers.outreach.io/api/custom-objects).
const OPERATION_COUNT = 263;

const riskOf = (id: string) =>
	outreachEndpointMeta[id as keyof typeof outreachEndpointMeta].riskLevel;

describe('outreach-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			OutreachManifestSchema.safeParse(outreachManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...OUTREACH_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			outreachOperations.map((o) => `${o.method} ${o.path}`),
		);
		expect(routes.size).toBe(OPERATION_COUNT);
	});

	it('resolves every schema reference', () => {
		const missing = new Set<string>();
		let refs = 0;
		// `unknown` because the walk covers raw JSON Schema documents.
		const visit = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(visit);
			if (typeof value !== 'object' || value === null) return;
			for (const [key, inner] of Object.entries(value)) {
				if (key === '$ref' && typeof inner === 'string') {
					refs++;
					if (!(inner in outreachDefinitions)) missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(outreachManifest);
		expect(refs).toBeGreaterThan(100);
		expect([...missing]).toEqual([]);
	});

	it('declares and requires every path parameter', () => {
		const withPath = outreachOperations.filter((o) => o.path.includes('{'));
		expect(withPath.length).toBeGreaterThan(100);
		const loose: string[] = [];
		for (const operation of withPath) {
			const pathFields = outreachInputFields(operation.id).filter(
				(field) => field.in === 'path',
			);
			const required = new Set(
				(operation.input.required as string[] | undefined) ?? [],
			);
			const wires = [...operation.path.matchAll(/\{(\w+)\}/g)].map(
				(match) => match[1],
			);
			expect([operation.id, pathFields.map((f) => f.wire).sort()]).toEqual([
				operation.id,
				[...wires].sort(),
			]);
			for (const field of pathFields) {
				if (!required.has(field.name))
					loose.push(`${operation.id}.${field.name}`);
			}
		}
		expect(loose).toEqual([]);
	});

	it('places every input field in the path, the query string or the document (Y24)', () => {
		const places = new Set(
			outreachOperations.flatMap((o) =>
				outreachInputFields(o.id).map((field) => field.in),
			),
		);
		expect([...places].sort()).toEqual(['body', 'path', 'query']);
	});
});

describe('schemas', () => {
	it('builds every input and output schema', () => {
		const failed: string[] = [];
		for (const id of ids) {
			try {
				getOutreachInputSchema(id);
				getOutreachOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('refuses an unknown top-level key on every operation, never drops it (Y18)', () => {
		const accepted = ids.filter(
			(id) =>
				!getOutreachInputSchema(id)
					.safeParse({ __not_a_field__: 1 })
					.error?.issues.some((issue) => issue.code === 'unrecognized_keys'),
		);
		expect(accepted).toEqual([]);
	});

	it('refuses a call without its path parameters', () => {
		const withPath = ids.filter((id) =>
			outreachInputFields(id).some((field) => field.in === 'path'),
		);
		expect(withPath.length).toBeGreaterThan(100);
		expect(
			withPath.filter((id) => getOutreachInputSchema(id).safeParse({}).success),
		).toEqual([]);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const objects = outreachOperations.filter(
			(operation) =>
				operation.response === 'json' &&
				!operation.emptyOk &&
				typeof operation.output === 'object',
		);
		expect(objects.length).toBeGreaterThan(150);
		const failed = objects
			.map((operation) => operation.id)
			.filter((id) => {
				// A collection, a single resource, or the API schema document.
				const parsed = [
					{ data: [] },
					{ data: { type: 'prospect', id: 1 } },
					{ definitions: {} },
				]
					.map((body) =>
						getOutreachOutputSchema(id).safeParse({
							...body,
							__added_later__: { nested: true },
						}),
					)
					.find((result) => result.success);
				return (
					!parsed?.success ||
					(parsed.data as Record<string, unknown>).__added_later__ === undefined
				);
			});
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive', () => {
		const deletes = outreachOperations.filter((o) => o.method === 'DELETE');
		expect(deletes.length).toBe(36);
		expect(
			deletes.filter((o) => riskOf(o.id) !== 'destructive').map((o) => o.id),
		).toEqual([]);
	});

	it('rates no non-GET operation read, except the two POST checks', () => {
		const reads = outreachOperations
			.filter((o) => o.method !== 'GET' && riskOf(o.id) === 'read')
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual(['imports.validateUpload', 'mailboxes.testSync']);
	});

	it('rates the same side effect the same way (X46)', () => {
		expect(
			[
				'sequenceStates.create',
				'sequenceSteps.create',
				'sequenceSteps.update',
				'users.create',
				'webhooks.create',
				'webhooks.update',
				'customObjects.delete',
				'rulesets.update',
			].map((id) => [id, riskOf(id)]),
		).toEqual([
			['sequenceStates.create', 'destructive'],
			['sequenceSteps.create', 'destructive'],
			['sequenceSteps.update', 'destructive'],
			['users.create', 'destructive'],
			['webhooks.create', 'destructive'],
			['webhooks.update', 'destructive'],
			['customObjects.delete', 'destructive'],
			['rulesets.update', 'destructive'],
		]);
		expect(
			[
				'calls.get',
				'calls.list',
				'kaiaRecordings.get',
				'customObjects.list',
				'schema.get',
				'schema.customFields',
			].map((id) => [id, riskOf(id)]),
		).toEqual([
			['calls.get', 'read'],
			['calls.list', 'read'],
			['kaiaRecordings.get', 'read'],
			['customObjects.list', 'read'],
			['schema.get', 'read'],
			['schema.customFields', 'read'],
		]);
	});

	it('rates the two link reads destructive: their links work for anyone holding them (Y54)', () => {
		expect(
			['calls.getRecordingLinks', 'kaiaRecordings.getLinks'].map((id) => [
				id,
				riskOf(id),
			]),
		).toEqual([
			['calls.getRecordingLinks', 'destructive'],
			['kaiaRecordings.getLinks', 'destructive'],
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					outreachEndpointMeta[id as keyof typeof outreachEndpointMeta]
						.description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
