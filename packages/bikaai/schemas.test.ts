import type { z } from 'zod';
import {
	bikaaiEndpointInputSchemas,
	bikaaiEndpointOutputSchemas,
	bikaaiEndpointSchemas,
} from './index';

it('retains operation-specific schema types for records.list', () => {
	type Input = z.input<(typeof bikaaiEndpointInputSchemas)['records.list']>;
	const input: Input = {
		spaceId: 'spcOperations',
		databaseId: 'datIntake',
		pageSize: 20,
		filter: 'Stage=="Review"',
		offset: 'opaque+/=',
	};
	const data = {
		success: true,
		code: 200,
		data: {
			hasMore: false,
			records: [
				{
					id: 'recExample',
					fields: { Stage: 'Review' },
					createdAt: '2026-01-01T00:00:00Z',
				},
			],
		},
	};
	expect(bikaaiEndpointSchemas['records.list'].input.parse(input)).toEqual(
		input,
	);
	expect(bikaaiEndpointInputSchemas['records.list'].parse(input)).toEqual(
		input,
	);
	expect(
		bikaaiEndpointSchemas['records.list'].output.parse(data).data.records[0]
			?.id,
	).toBe('recExample');
	expect(
		bikaaiEndpointOutputSchemas['records.list'].parse(data).data.records[0]?.id,
	).toBe('recExample');
});
