import { podioEndpointMeta } from './endpoints/catalog';
import {
	PodioManifestSchema,
	podioDefinitions,
	podioManifest,
	podioOperations,
} from './endpoints/manifest';
import {
	getPodioInputSchema,
	getPodioOutputSchema,
} from './endpoints/openapi-schema';
import { PODIO_OPERATION_IDS } from './endpoints/operation-types';

const ids = podioOperations.map((operation) => operation.id);
const OPERATION_COUNT = 420;

describe('podio-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			PodioManifestSchema.safeParse(podioManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...PODIO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(podioOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in podioDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(podioManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of podioOperations) {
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
				getPodioInputSchema(id);
				getPodioOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		let checked = 0;
		for (const operation of podioOperations) {
			if (operation.request !== 'none') continue;
			const schema = getPodioInputSchema(operation.id);
			if (/\{[\w.-]+\}/.test(operation.path)) {
				expect(schema.safeParse({}).success).toBe(false);
			}
			const result = schema.safeParse({ __not_a_field__: 1 });
			expect(result.error?.issues.map((issue) => issue.code)).toContain(
				'unrecognized_keys',
			);
			checked++;
		}
		expect(checked).toBeGreaterThan(0);
	});

	it('parses JSON responses leniently: unknown fields pass', () => {
		const failed: string[] = [];
		let checked = 0;
		for (const operation of podioOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (podioDefinitions[output.$ref] ?? {})
					: output;
			// Podio documents answers as prose, so most object answers are open objects.
			if (resolved.type !== 'object') continue;
			checked++;
			const parsed = getPodioOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toMatchObject({
					__added_later__: { nested: true },
				});
		}
		expect(failed).toEqual([]);
		expect(checked).toBeGreaterThan(0);
	});
});

describe('risk levels (R8)', () => {
	it('marks every DELETE destructive, except the ones that undo a mark the same call can set again', () => {
		// Each takes back a flag, a vote, a rating, a tag or a reminder the caller
		// can put back with one call; nothing is lost.
		const undoable = new Set([
			'conversations.markUnread',
			'conversations.unstar',
			'notifications.markUnviewed',
			'notifications.markUnviewedByReference',
			'notifications.unstar',
			'ratings.remove',
			'reminders.delete',
			'subscriptions.unsubscribe',
			'subscriptions.unsubscribeByReference',
			'tags.remove',
			'votings.unvote',
		]);
		expect(
			podioOperations.filter((o) => o.method === 'DELETE' && undoable.has(o.id))
				.length,
		).toBe(undoable.size);
		const deletes = podioOperations.filter(
			(o) => o.method === 'DELETE' && !undoable.has(o.id),
		);
		expect(deletes.length).toBeGreaterThan(0);
		const wrong = deletes
			.filter(
				(o) =>
					podioEndpointMeta[o.id as keyof typeof podioEndpointMeta]
						.riskLevel !== 'destructive',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const gets = podioOperations.filter((o) => o.method === 'GET');
		expect(gets.length).toBeGreaterThan(0);
		const wrong = gets
			.filter(
				(o) =>
					podioEndpointMeta[o.id as keyof typeof podioEndpointMeta]
						.riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('rates every non-GET operation above read, except the listed POST reads', () => {
		const reads = podioOperations
			.filter(
				(o) =>
					o.method !== 'GET' &&
					podioEndpointMeta[o.id as keyof typeof podioEndpointMeta]
						.riskLevel === 'read',
			)
			.map((o) => o.id)
			.sort();
		expect(reads).toEqual([
			'calendar.filterApp',
			'contacts.getLinkedAccountContact',
			'flows.listAttributes',
			'flows.listEffectAttributes',
			'importer.preview',
			'items.calculate',
			'items.filter',
			'items.filterByView',
			'references.search',
			'search.global',
			'search.inApp',
			'search.inOrg',
			'search.inSpace',
			'stream.filterApp',
		]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					podioEndpointMeta[id as keyof typeof podioEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});
