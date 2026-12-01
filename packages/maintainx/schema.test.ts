import {
	MaintainxOperationFixtures,
	MaintainxOperationKeys,
	MaintainxRoutes,
} from './endpoints';
import { MaintainxEndpointMeta } from './endpoints/meta';
import { MaintainxEndpointSchemas } from './endpoints/schemas';
import {
	MaintainxEndpointInputSchemas,
	MaintainxEndpointOutputSchemas,
	MaintainxFileInputSchema,
} from './endpoints/types';
import { MaintainxSchema } from './schema';

describe('MaintainX schemas and operation inventory', () => {
	it('declares an empty database schema with a semantic version', () => {
		expect(MaintainxSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(MaintainxSchema.entities).toEqual({});
	});

	it('keeps routes, input/output schemas, fixtures, and metadata in sync', () => {
		const routeKeys = [...MaintainxOperationKeys].sort();
		expect(routeKeys).toHaveLength(196);
		expect(Object.keys(MaintainxRoutes).sort()).toEqual(routeKeys);
		expect(Object.keys(MaintainxEndpointInputSchemas).sort()).toEqual(
			routeKeys,
		);
		expect(Object.keys(MaintainxEndpointOutputSchemas).sort()).toEqual(
			routeKeys,
		);
		expect(Object.keys(MaintainxEndpointSchemas).sort()).toEqual(routeKeys);
		expect(Object.keys(MaintainxEndpointMeta).sort()).toEqual(routeKeys);
				expect(Object.keys(MaintainxOperationFixtures).sort()).toEqual(routeKeys);
	});

	it('accepts each documented input and response fixture', () => {
		for (const key of MaintainxOperationKeys) {
			expect(
				MaintainxEndpointInputSchemas[key].safeParse(
					MaintainxOperationFixtures[key].input,
				).success,
			).toBe(true);
			expect(
				MaintainxEndpointOutputSchemas[key].safeParse(
					MaintainxOperationFixtures[key].output,
				).success,
			).toBe(true);
		}
	});

	it('rejects undocumented request fields and extra file input keys', () => {
		const input = MaintainxOperationFixtures['assets.create'].input;
		expect(
			MaintainxEndpointInputSchemas['assets.create'].safeParse({
				...input,
				undocumented: true,
			}).success,
		).toBe(false);
		expect(
			MaintainxEndpointInputSchemas['assets.create'].safeParse({
				...input,
				body: { ...input.body, undocumented: true },
			}).success,
		).toBe(false);
		expect(
			MaintainxFileInputSchema.safeParse({
				url: 'https://maintainx.invalid/file.pdf',
				undocumented: true,
			}).success,
		).toBe(false);
	});

	it('preserves documented nullable pagination values and 204 empty responses', () => {
		const page = MaintainxOperationFixtures['locations.list'].output;
		expect(
			MaintainxEndpointOutputSchemas['locations.list'].safeParse({
				...page,
				nextCursor: null,
				nextPageUrl: null,
			}).success,
		).toBe(true);
		expect(
			MaintainxEndpointOutputSchemas['assets.delete'].safeParse(undefined)
				.success,
		).toBe(true);
	});
});
