import type { z } from 'zod';
import {
	meilisearchEndpointInputSchemas,
	meilisearchEndpointOutputSchemas,
	meilisearchEndpointSchemas,
} from './index';

it('retains operation-specific schema types for projects.list', () => {
	type Input = z.input<
		(typeof meilisearchEndpointInputSchemas)['projects.list']
	>;
	const input: Input = {
		offset: 0,
		limit: 10,
		teamId: 3,
		includeTerminated: false,
	};
	const data = {
		offset: 0,
		limit: 10,
		total: 1,
		results: [
			{
				id: 5,
				name: 'Example',
				projectUid: 'sample',
				teamId: 3,
				resourceId: 2,
				msVersion: '1.14',
				readOnly: false,
				status: 'available',
				paused: false,
				createdAt: '2026-02-01T00:00:00Z',
				resource: {
					id: 2,
					name: 'Small',
					plan: 'grow_plan',
					regionId: 1,
					productionReady: true,
				},
			},
		],
	};
	expect(
		meilisearchEndpointSchemas['projects.list'].input.parse(input),
	).toEqual(input);
	expect(meilisearchEndpointInputSchemas['projects.list'].parse(input)).toEqual(
		input,
	);
	expect(
		meilisearchEndpointSchemas['projects.list'].output.parse(data).results[0]
			?.id,
	).toBe(5);
	expect(
		meilisearchEndpointOutputSchemas['projects.list'].parse(data).results[0]
			?.id,
	).toBe(5);
});
