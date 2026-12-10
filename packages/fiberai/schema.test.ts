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

it('initializes the schemas of all 277 documented API operations', () => {
	expect(
		FiberAiManifestSchema.safeParse(fiberaiManifest).error?.issues ?? [],
	).toEqual([]);
	expect(fiberaiOperations).toHaveLength(277);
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

it('keeps paid starts and membership changes behind their intended permission levels', () => {
	expect(fiberaiEndpointMeta['googleMaps.startSearch'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['googleMaps.checkSearch'].riskLevel).toBe('read');
	expect(fiberaiEndpointMeta['googleMaps.pollSearch'].riskLevel).toBe('read');
	expect(fiberaiEndpointMeta['audiences.buildAudience'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['jobChanges.addProfilesToList'].riskLevel).toBe(
		'destructive',
	);
	expect(fiberaiEndpointMeta['jobChanges.deleteJobChangeList'].riskLevel).toBe(
		'destructive',
	);
	expect(
		fiberaiEndpointMeta['exclusions.addCompaniesToExclusionList'].riskLevel,
	).toBe('write');
	expect(fiberaiEndpointMeta['companyInfo.pollDepthChart'].riskLevel).toBe(
		'read',
	);
});

it('checks known multi-source search variants against their declared tags', () => {
	const search = getFiberAiOutputSchema('agenticSearch.multiSourceSearch');
	const output = {
		data: { type: 'prospects', results: [{ firstName: 7 }] },
		message: 'Results',
	};
	expect(search.safeParse({ output }).success).toBe(false);
	expect(
		search.safeParse({
			output: {
				...output,
				data: { type: 'prospects', results: [{ firstName: 'Jane' }] },
			},
		}).success,
	).toBe(true);
	expect(
		search.safeParse({
			output: {
				...output,
				data: { type: 'future-kind', results: [{ customField: 1 }] },
			},
		}).success,
	).toBe(true);
});
