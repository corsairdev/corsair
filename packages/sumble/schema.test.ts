import { sumbleEndpointMeta } from './endpoints/catalog';
import {
	SumbleManifestSchema,
	sumbleManifest,
	sumbleOperations,
} from './endpoints/manifest';
import {
	getSumbleInputSchema,
	getSumbleOutputSchema,
} from './endpoints/openapi-schema';

it('initializes the input and output schemas of all 38 operations', () => {
	expect(
		SumbleManifestSchema.safeParse(sumbleManifest).error?.issues ?? [],
	).toEqual([]);
	expect(sumbleOperations).toHaveLength(38);
	for (const { id } of sumbleOperations) {
		expect(getSumbleInputSchema(id)).toBeDefined();
		expect(getSumbleOutputSchema(id)).toBeDefined();
	}
});

it('marks paid job starts and account signal settings destructive', () => {
	expect(sumbleEndpointMeta['people.enrich'].riskLevel).toBe('destructive');
	expect(
		sumbleEndpointMeta['organizations.getIntelligenceBrief'].riskLevel,
	).toBe('destructive');
	expect(sumbleEndpointMeta['organizationLists.setSignals'].riskLevel).toBe(
		'destructive',
	);
	expect(sumbleEndpointMeta['organizations.query'].riskLevel).toBe('read');
});
