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

it('marks export links and ad identifiers destructive', () => {
	const ids: AviatoOperationId[] = [
		'exports.getChunkLink',
		'exports.getLinks',
		'people.getEmailHash',
		'people.getAdEmailHashes',
	];
	for (const id of ids)
		expect(aviatoEndpointMeta[id].riskLevel).toBe('destructive');
	expect(aviatoEndpointMeta['exports.listChunks'].riskLevel).toBe('read');
});

it('requires the export ID and constrains the link expiry', () => {
	const schema = getAviatoInputSchema('exports.getChunkLink');
	expect(schema.safeParse({ chunk: 'chunk', expiry: 10 }).success).toBe(false);
	expect(
		schema.safeParse({ exportID: 'exportID', chunk: 'chunk', expiry: 9 })
			.success,
	).toBe(false);
});
