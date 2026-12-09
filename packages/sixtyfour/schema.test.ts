import { sixtyfourEndpointMeta } from './endpoints/catalog';
import {
	SixtyfourManifestSchema,
	sixtyfourManifest,
	sixtyfourOperations,
} from './endpoints/manifest';
import {
	getSixtyfourInputSchema,
	getSixtyfourOutputSchema,
} from './endpoints/openapi-schema';

it('initializes the schemas for all 99 supported v1 operations', () => {
	expect(
		SixtyfourManifestSchema.safeParse(sixtyfourManifest).error?.issues ?? [],
	).toEqual([]);
	expect(sixtyfourOperations).toHaveLength(99);
	for (const { id } of sixtyfourOperations) {
		expect(getSixtyfourInputSchema(id)).toBeDefined();
		expect(getSixtyfourOutputSchema(id)).toBeDefined();
	}
});

it('gates scheduled spending and file exports', () => {
	expect(sixtyfourEndpointMeta['monitors.createMonitor'].riskLevel).toBe(
		'destructive',
	);
	expect(sixtyfourEndpointMeta['schedules.updateSchedule'].riskLevel).toBe(
		'destructive',
	);
	expect(sixtyfourEndpointMeta['jobs.createJobDownloadLinks'].riskLevel).toBe(
		'destructive',
	);
	expect(sixtyfourEndpointMeta['jobs.getJob'].riskLevel).toBe('read');
});

it('caps a contact job before it can spend on 26 rows', () => {
	expect(
		getSixtyfourInputSchema('contacts.find').safeParse({
			people: Array.from({ length: 26 }, () => ({
				name: 'Alex Morgan',
				company: 'Acme',
			})),
			find: ['work_email'],
		}).success,
	).toBe(false);
});
