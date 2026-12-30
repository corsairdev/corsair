import type { z } from 'zod';
import {
	quickbaseEndpointInputSchemas,
	quickbaseEndpointOutputSchemas,
	quickbaseEndpointSchemas,
} from './index';

it('retains operation-specific schema types for records.query', () => {
	type Input = z.input<(typeof quickbaseEndpointInputSchemas)['records.query']>;
	const input: Input = {
		from: 'borders',
		select: [6],
		where: '{6.GT.0}',
		options: { skip: 5, top: 5 },
	};
	const data = {
		data: [{ '6': { value: 12 } }],
		fields: [{ id: 6, label: 'Quantity', type: 'numeric' }],
		metadata: { numRecords: 1, totalRecords: 6, skip: 5 },
	};
	expect(quickbaseEndpointSchemas['records.query'].input.parse(input)).toEqual(
		input,
	);
	expect(quickbaseEndpointInputSchemas['records.query'].parse(input)).toEqual(
		input,
	);
	expect(
		quickbaseEndpointSchemas['records.query'].output.parse(data).metadata
			.numRecords,
	).toBe(1);
	expect(
		quickbaseEndpointOutputSchemas['records.query'].parse(data).metadata
			.numRecords,
	).toBe(1);
});
