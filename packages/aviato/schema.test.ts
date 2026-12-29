import { getSchema } from 'corsair';
import { createCorsair } from 'corsair/core';
import { aviatoEndpointMeta } from './endpoints/catalog';
import {
	AviatoManifestSchema,
	aviatoManifest,
	aviatoOperations,
} from './endpoints/manifest';
import {
	getAviatoInputSchema,
	getAviatoOutputSchema,
} from './endpoints/openapi-schema';
import type { AviatoOperationId } from './endpoints/operation-types';
import { aviato } from './index';

it('validates the 35 supported routes and initializes their schemas', () => {
	expect(
		AviatoManifestSchema.safeParse(aviatoManifest).error?.issues ?? [],
	).toEqual([]);
	expect(aviatoOperations).toHaveLength(35);
	expect(
		new Set(aviatoOperations.map(({ method, path }) => `${method} ${path}`))
			.size,
	).toBe(35);
	for (const { id } of aviatoOperations) {
		expect(getAviatoInputSchema(id)).toBeDefined();
		expect(getAviatoOutputSchema(id)).toBeDefined();
	}
});

it('marks private export file retrieval as read and classifies hash lookups as reads', () => {
	const ids: AviatoOperationId[] = [
		'exports.downloadChunk',
		'exports.getLinks',
	];
	for (const id of ids) expect(aviatoEndpointMeta[id].riskLevel).toBe('read');
	expect(aviatoEndpointMeta['exports.listChunks'].riskLevel).toBe('read');
	expect(aviatoEndpointMeta['people.getEmailHash'].riskLevel).toBe('read');
	expect(aviatoEndpointMeta['people.getAdEmailHashes'].riskLevel).toBe('read');
});

it('requires the export ID and accepts expiry in minutes', () => {
	const schema = getAviatoInputSchema('exports.downloadChunk');
	expect(schema.safeParse({ chunk: 'chunk', expiry: 10 }).success).toBe(false);
	expect(
		schema.safeParse({ exportID: 'exportID', chunk: 'chunk', expiry: 9 })
			.success,
	).toBe(false);
});

it.each(['companies.search', 'people.search'] as const)(
	'validates single-column sorts and filter groups for %s',
	(id) => {
		const schema = getAviatoInputSchema(id);
		const filter = { name: { operation: 'eq', value: 'Acme' } };
		const dsl = { filters: [filter], limit: 1, offset: 0 };
		expect(schema.safeParse({ dsl: { ...dsl, sort: [] } }).success).toBe(true);
		expect(schema.safeParse({ dsl: { ...dsl, sort: [{}] } }).success).toBe(
			false,
		);
		expect(
			schema.safeParse({
				dsl: {
					...dsl,
					filters: [{ ...filter, headcount: { operation: 'gt', value: 10 } }],
				},
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({ dsl: { ...dsl, filters: [{ AND: filter.name }] } })
				.success,
		).toBe(false);

		let nested: object = filter;
		for (let count = 0; count < 100; count++) nested = { AND: [nested] };
		expect(
			schema.safeParse({ dsl: { ...dsl, filters: [nested] } }).success,
		).toBe(true);
		expect(
			schema.safeParse({ dsl: { ...dsl, filters: [{ AND: [nested] }] } })
				.success,
		).toBe(false);
	},
);

it('enforces 1-based page and bounded per-page counts on relationship reads', () => {
	const schema = getAviatoInputSchema('companies.listEmployees');
	const args = { id: 'companyID' };
	expect(schema.safeParse({ ...args, page: 1, perPage: 1 }).success).toBe(true);
	expect(schema.safeParse({ ...args, page: 0, perPage: 1 }).success).toBe(
		false,
	);
	expect(schema.safeParse({ ...args, page: 1, perPage: 0 }).success).toBe(
		false,
	);
	expect(schema.safeParse({ ...args, page: 1, perPage: 101 }).success).toBe(
		false,
	);
});

it.each(['companies.search', 'people.search'] as const)(
	'exposes the DSL object to schema discovery for %s',
	(id) => {
		const text = getSchema(
			createCorsair({ plugins: [aviato()] }),
			`aviato.${id}`,
		);
		expect(text).toContain('dsl');
		expect(text).toContain('filters');
		expect(text).toContain('sort');
		const schema = getAviatoInputSchema(id);
		const invalid = schema.safeParse({
			dsl: { filters: [{ OR: 'invalid' }], limit: 1, offset: 0 },
		});
		expect(invalid.error?.issues[0]?.message).toContain(
			'Use one filter column',
		);
	},
);
