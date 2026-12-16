import type { z } from 'zod';
import {
	nationalparksEndpointInputSchemas,
	nationalparksEndpointOutputSchemas,
	nationalparksEndpointSchemas,
} from './index';

it('retains operation-specific schema types for parks.list', () => {
	type Input = z.input<
		(typeof nationalparksEndpointInputSchemas)['parks.list']
	>;
	const input: Input = { stateCode: 'ME', q: 'Acadia', start: 0, limit: 5 };
	const data = {
		total: '1',
		start: '0',
		limit: '5',
		data: [
			{
				parkCode: 'acad',
				id: 'example-site',
				fullName: 'Acadia National Park',
				states: 'ME',
				activities: [{ id: 'sample', name: 'Hiking' }],
			},
		],
	};
	expect(nationalparksEndpointSchemas['parks.list'].input.parse(input)).toEqual(
		input,
	);
	expect(nationalparksEndpointInputSchemas['parks.list'].parse(input)).toEqual(
		input,
	);
	expect(
		nationalparksEndpointSchemas['parks.list'].output.parse(data).data[0]!
			.parkCode,
	).toBe('acad');
	expect(
		nationalparksEndpointOutputSchemas['parks.list'].parse(data).data[0]!
			.parkCode,
	).toBe('acad');
});
