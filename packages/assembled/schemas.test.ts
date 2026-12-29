import type { z } from 'zod';
import {
	assembledEndpointInputSchemas,
	assembledEndpointOutputSchemas,
	assembledEndpointSchemas,
} from './index';

it('retains operation-specific schema types for people.list', () => {
	type Input = z.input<(typeof assembledEndpointInputSchemas)['people.list']>;
	const input: Input = {
		team: '005e7108-c85c-41d1-a945-4a8dc58c4399',
		limit: 20,
		offset: 0,
	};
	const data = {
		people: {
			'8ce1939e-cc6c-48e8-b0ef-a2326b562082': {
				id: '8ce1939e-cc6c-48e8-b0ef-a2326b562082',
				first_name: 'Alex',
				staffable: true,
				teams: ['005e7108-c85c-41d1-a945-4a8dc58c4399'],
				agent_id: '03537627-0a90-4718-a99d-11eb677bbe71',
			},
		},
		total: 1,
		limit: 20,
		offset: 0,
	};
	expect(assembledEndpointSchemas['people.list'].input.parse(input)).toEqual(
		input,
	);
	expect(assembledEndpointInputSchemas['people.list'].parse(input)).toEqual(
		input,
	);
	expect(assembledEndpointSchemas['people.list'].output.parse(data).total).toBe(
		1,
	);
	expect(assembledEndpointOutputSchemas['people.list'].parse(data).total).toBe(
		1,
	);
});
