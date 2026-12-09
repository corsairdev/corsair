import { odooEndpointMeta } from './endpoints/catalog';
import { ODOO_DENIED_FIELDS } from './endpoints/denied-fields';
import {
	OdooManifestSchema,
	odooDefinitions,
	odooManifest,
	odooOperations,
} from './endpoints/manifest';
import {
	getOdooInputSchema,
	getOdooOutputSchema,
} from './endpoints/openapi-schema';
import { ODOO_OPERATION_IDS } from './endpoints/operation-types';

const ids = odooOperations.map((operation) => operation.id);
const OPERATION_COUNT = 79;

describe('odoo-manifest.json', () => {
	it('matches the manifest schema', () => {
		expect(
			OdooManifestSchema.safeParse(odooManifest).error?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...ODOO_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(odooOperations.map((o) => `${o.method} ${o.path}`));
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
					!(inner in odooDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(odooManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of odooOperations) {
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
				getOdooInputSchema(id);
				getOdooOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		for (const operation of odooOperations) {
			if (operation.request !== 'none') continue;
			const schema = getOdooInputSchema(operation.id);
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
		for (const operation of odooOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (odooDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getOdooOutputSchema(operation.id).safeParse({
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

	it('keeps the fields a caller asked for inside record arrays', () => {
		// A contacts.list answer as Odoo's search_read sends it.
		const rows = [
			{
				id: 14,
				name: 'Azure Interior',
				email: false,
				country_id: [233, 'United States'],
				category_id: [5, 9],
			},
		];
		expect(getOdooOutputSchema('contacts.list').parse(rows)).toEqual(rows);
		expect(getOdooOutputSchema('records.getMany').parse(rows)).toEqual(rows);
	});
});

describe('risk levels (R8)', () => {
	it('rates every records.* call destructive: any model, any field (X36)', () => {
		const levels = Object.fromEntries(
			odooOperations
				.filter((o) => o.id.startsWith('records.'))
				.map((o) => [
					o.id,
					odooEndpointMeta[o.id as keyof typeof odooEndpointMeta].riskLevel,
				]),
		);
		expect(Object.keys(levels).sort()).toEqual([
			'records.count',
			'records.createMany',
			'records.deleteMany',
			'records.getMany',
			'records.list',
			'records.search',
			'records.updateMany',
		]);
		expect(new Set(Object.values(levels))).toEqual(new Set(['destructive']));
	});

	it('marks every non-GET route other than the read POSTs as a change', () => {
		// Routes that only read although they are not a GET (a search sent as POST).
		const readPosts = [
			'activities.count',
			'activities.getMany',
			'activities.list',
			'calendarEvents.count',
			'calendarEvents.getMany',
			'calendarEvents.list',
			'contacts.count',
			'contacts.getMany',
			'contacts.list',
			'employees.count',
			'employees.getMany',
			'employees.list',
			'invoices.count',
			'invoices.getMany',
			'invoices.list',
			'leads.count',
			'leads.getMany',
			'leads.list',
			'models.getFields',
			'models.list',
			'products.count',
			'products.getMany',
			'products.list',
			'projects.count',
			'projects.getMany',
			'projects.list',
			'purchaseOrders.count',
			'purchaseOrders.getMany',
			'purchaseOrders.list',
			'saleOrders.count',
			'saleOrders.getMany',
			'saleOrders.list',
			'tasks.count',
			'tasks.getMany',
			'tasks.list',
			'users.count',
			'users.getMany',
			'users.list',
		];
		const wrong = odooOperations
			.filter((o) => o.method !== 'GET' && !readPosts.includes(o.id))
			.filter(
				(o) =>
					odooEndpointMeta[o.id as keyof typeof odooEndpointMeta].riskLevel ===
					'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('marks every GET read', () => {
		const wrong = odooOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					odooEndpointMeta[o.id as keyof typeof odooEndpointMeta].riskLevel !==
					'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					odooEndpointMeta[id as keyof typeof odooEndpointMeta].description ??
					''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

describe('denied fields (X6, X36, X41)', () => {
	it('refuses the same names in each typed `fields` pattern as in domains and sort orders', () => {
		const fromPatterns: Record<string, string[]> = {};
		for (const operation of odooOperations) {
			const [group, action] = operation.id.split('.');
			if (!group || (action !== 'list' && action !== 'getMany')) continue;
			if (group === 'records' || group === 'models') continue;
			const properties = operation.input.properties as Record<
				string,
				{ items?: { pattern?: string } }
			>;
			const pattern = properties.fields?.items?.pattern ?? '';
			const denied = /^\^\(\?!\(\?:(.*)\)\$\)/.exec(pattern)?.[1];
			fromPatterns[group] = denied ? denied.split('|') : [];
		}
		const fromRuntime = Object.fromEntries(
			Object.keys(fromPatterns).map((group) => [
				group,
				[...(ODOO_DENIED_FIELDS[group] ?? [])],
			]),
		);
		expect(fromRuntime).toEqual(fromPatterns);
		expect(
			Object.keys(ODOO_DENIED_FIELDS).every((g) => g in fromPatterns),
		).toBe(true);
	});
});
