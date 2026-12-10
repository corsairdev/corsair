import { fiberaiEndpointMeta } from './endpoints/catalog';
import {
	FiberAiManifestSchema,
	fiberaiManifest,
	fiberaiOperations,
} from './endpoints/manifest';
import {
	getFiberAiInputSchema,
	getFiberAiOutputSchema,
} from './endpoints/openapi-schema';

it('initializes the schemas of all 173 documented API operations', () => {
	expect(
		FiberAiManifestSchema.safeParse(fiberaiManifest).error?.issues ?? [],
	).toEqual([]);
	expect(fiberaiOperations).toHaveLength(173);
	for (const { id } of fiberaiOperations) {
		expect(getFiberAiInputSchema(id)).toBeDefined();
		expect(getFiberAiOutputSchema(id)).toBeDefined();
	}
});

it('gates exported data, active tracking and top-ups', () => {
	expect(fiberaiEndpointMeta['audiences.exportProspects'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['tracker.createTrackerPersonList'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['account.updateAutoTopupSettings'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['search.companySearch'].riskLevel).toBe('read');
});
