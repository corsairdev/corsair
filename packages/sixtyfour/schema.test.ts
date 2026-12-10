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

it('initializes the schemas for all 101 supported operations', () => {
	expect(
		SixtyfourManifestSchema.safeParse(sixtyfourManifest).error?.issues ?? [],
	).toEqual([]);
	expect(sixtyfourOperations).toHaveLength(101);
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
	expect(sixtyfourEndpointMeta['files.download'].riskLevel).toBe('destructive');
	expect(sixtyfourEndpointMeta['jobs.getJob'].riskLevel).toBe('read');
	expect(sixtyfourEndpointMeta['jobs.downloadResult'].riskLevel).toBe(
		'destructive',
	);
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

it('rejects blank idempotency headers in the public schema and accepts nullable values', () => {
	const schema = getSixtyfourInputSchema('contacts.find');
	const body = {
		person: { name: 'Alex Morgan', company: 'Acme' },
		find: ['work_email'],
	};
	expect(schema.safeParse({ ...body, idempotencyKey: ' ' }).success).toBe(
		false,
	);
	expect(
		schema.safeParse({ ...body, idempotencyKey: 'lookup-1' }).success,
	).toBe(true);
	expect(schema.safeParse({ ...body, idempotencyKey: null }).success).toBe(
		true,
	);
	expect(schema.safeParse(body).success).toBe(true);
});
