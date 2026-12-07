import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { companieshouseEndpointMeta } from './endpoints/catalog';
import {
	CompaniesHouseManifestSchema,
	companieshouseDefinitions,
	companieshouseManifest,
	companieshouseOperations,
} from './endpoints/manifest';
import {
	getCompaniesHouseInputSchema,
	getCompaniesHouseOutputSchema,
} from './endpoints/openapi-schema';
import { COMPANIESHOUSE_OPERATION_IDS } from './endpoints/operation-types';

const ids = companieshouseOperations.map((operation) => operation.id);
const OPERATION_COUNT = 34;

describe('companieshouse-manifest.json', () => {
	it('matches the committed TypeScript declarations', () => {
		execFileSync(process.execPath, [
			resolve(__dirname, 'scripts/generate-types.mjs'),
			'--check',
		]);
	});
	it('matches the manifest schema', () => {
		expect(
			CompaniesHouseManifestSchema.safeParse(companieshouseManifest).error
				?.issues ?? [],
		).toEqual([]);
	});

	it(`has ${OPERATION_COUNT} operations, one per id and route`, () => {
		expect(ids).toHaveLength(OPERATION_COUNT);
		expect(new Set(ids).size).toBe(OPERATION_COUNT);
		expect([...COMPANIESHOUSE_OPERATION_IDS].sort()).toEqual([...ids].sort());
		const routes = new Set(
			companieshouseOperations.map((o) => `${o.method} ${o.path}`),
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
					!(inner in companieshouseDefinitions)
				) {
					missing.add(inner);
				}
				visit(inner);
			}
		};
		visit(companieshouseManifest);
		expect([...missing]).toEqual([]);
	});

	it('marks every path parameter required', () => {
		const loose: string[] = [];
		for (const operation of companieshouseOperations) {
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
				getCompaniesHouseInputSchema(id);
				getCompaniesHouseOutputSchema(id);
			} catch (error) {
				failed.push(`${id}: ${(error as Error).message}`);
			}
		}
		expect(failed).toEqual([]);
	});

	it('requires path parameters and refuses unknown keys on body-less routes', () => {
		// A route whose only required fields are plain-string path values.
		const operation = companieshouseOperations.find((o) => {
			if (o.request !== 'none' || !/\{\w+\}/.test(o.path)) return false;
			const properties = (o.input.properties ?? {}) as Record<
				string,
				// A manifest property can contain any JSON Schema keyword.
				Record<string, unknown>
			>;
			return ((o.input.required ?? []) as string[]).every((name) => {
				const field = properties[name];
				return (
					field?.['x-corsair-in'] === 'path' &&
					field.type === 'string' &&
					!field.format &&
					!field.pattern &&
					!field.enum
				);
			});
		});
		if (!operation) return;
		const schema = getCompaniesHouseInputSchema(operation.id);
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
		for (const operation of companieshouseOperations) {
			if (operation.response !== 'json') continue;
			const output = operation.output ?? {};
			const resolved =
				typeof output.$ref === 'string'
					? (companieshouseDefinitions[output.$ref] ?? {})
					: output;
			if (resolved.type !== 'object' || !resolved.properties) continue;
			const parsed = getCompaniesHouseOutputSchema(operation.id).safeParse({
				__added_later__: { nested: true },
			});
			if (!parsed.success) failed.push(operation.id);
			else
				expect(parsed.data).toHaveProperty('__added_later__', { nested: true });
		}
		expect(failed).toEqual([]);
	});
});

describe('risk levels (R8)', () => {
	it('marks every GET read', () => {
		const wrong = companieshouseOperations
			.filter((o) => o.method === 'GET')
			.filter(
				(o) =>
					companieshouseEndpointMeta[
						o.id as keyof typeof companieshouseEndpointMeta
					].riskLevel !== 'read',
			)
			.map((o) => o.id);
		expect(wrong).toEqual([]);
	});

	it('gives every operation a description', () => {
		const missing = ids.filter(
			(id) =>
				(
					companieshouseEndpointMeta[
						id as keyof typeof companieshouseEndpointMeta
					].description ?? ''
				).length < 20,
		);
		expect(missing).toEqual([]);
	});
});

it('validates nested company profile fields and keeps new address keys', () => {
	const schema = getCompaniesHouseOutputSchema('companies.get');
	const profile = {
		accounts: { accounting_reference_date: { day: '05', month: '04' } },
		links: { self: '/company/00000006' },
		registered_office_address: { locality: 'Cardiff', new_field: true },
	};
	expect(schema.parse(profile)).toEqual(profile);
	expect(schema.safeParse({ links: { self: 123 } }).success).toBe(false);
	expect(
		schema.safeParse({ registered_office_address: { locality: 42 } }).success,
	).toBe(false);
});

it('validates branch details, registers, exemptions and officer birth dates', () => {
	const profile = getCompaniesHouseOutputSchema('companies.get');
	const branch = {
		branch_company_details: {
			parent_company_number: 'FC012345',
			parent_company_name: 'Parent',
			business_activity: 'Retail',
		},
	};
	expect(profile.parse(branch)).toEqual(branch);
	expect(
		profile.safeParse({ branch_company_details: { parent_company_number: 42 } })
			.success,
	).toBe(false);
	for (const [id, data] of [
		['companies.registers', { registers: { directors: 'invalid' } }],
		[
			'companies.exemptions',
			{
				exemptions: { psc_exempt_as_trading_on_uk_regulated_market: 'invalid' },
			},
		],
		['search.officers', { items: [{ date_of_birth: { month: 'June' } }] }],
	] as const)
		expect(getCompaniesHouseOutputSchema(id).safeParse(data).success).toBe(
			false,
		);
});

it.each([
	[
		'companies.registers',
		{
			registers: {
				directors: {
					register_type: 'directors',
					items: [
						{ moved_on: '2024-02-01', register_moved_to: 'public-register' },
					],
				},
			},
		},
	],
	[
		'companies.exemptions',
		{
			exemptions: {
				psc_exempt_as_trading_on_uk_regulated_market: {
					exemption_type: 'psc-exempt-as-trading-on-uk-regulated-market',
					items: [{ exempt_from: '2024-02-01' }],
				},
			},
		},
	],
	['search.officers', { items: [{ date_of_birth: { month: 6, year: 1975 } }] }],
] as const)('preserves documented nested fields for %s', (id, response) => {
	expect(getCompaniesHouseOutputSchema(id).parse(response)).toEqual(response);
});

it('checks fields inside both charge and practitioner address forms', () => {
	for (const classification of [{ type: 42 }, [{ type: 42 }]]) {
		expect(
			getCompaniesHouseOutputSchema('charges.get').safeParse({ classification })
				.success,
		).toBe(false);
		expect(
			getCompaniesHouseOutputSchema('charges.list').safeParse({
				items: [{ classification }],
			}).success,
		).toBe(false);
	}
	for (const address of [{ locality: 42 }, [{ locality: 42 }]]) {
		const response = { cases: [{ practitioners: [{ address }] }] };
		expect(
			getCompaniesHouseOutputSchema('companies.insolvency').safeParse(response)
				.success,
		).toBe(false);
	}
});

it('accepts documented array forms for charge details and insolvency practitioner addresses', () => {
	const charge = {
		classification: [{ type: 'charge-description' }],
		particulars: [{ description: 'Property' }],
		links: [{ self: '/charge' }],
	};
	const insolvency = {
		cases: [{ practitioners: [{ address: [{ locality: 'Cardiff' }] }] }],
	};
	expect(getCompaniesHouseOutputSchema('charges.get').parse(charge)).toEqual(
		charge,
	);
	expect(
		getCompaniesHouseOutputSchema('charges.list').parse({ items: [charge] }),
	).toEqual({ items: [charge] });
	expect(
		getCompaniesHouseOutputSchema('companies.insolvency').parse(insolvency),
	).toEqual(insolvency);
});

it('checks links on a populated controller statement page', () => {
	const schema = getCompaniesHouseOutputSchema('controllers.statements');
	const page = {
		items: [
			{
				statement: 'no-individual-or-entity-with-signficant-control',
				links: { self: '/statement/1' },
			},
		],
	};
	expect(schema.parse(page)).toEqual(page);
	expect(schema.safeParse({ items: [{ links: { self: 42 } }] }).success).toBe(
		false,
	);
});
