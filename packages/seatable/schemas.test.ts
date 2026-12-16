import type { z } from 'zod';
import {
	seatableEndpointInputSchemas,
	seatableEndpointOutputSchemas,
	seatableEndpointSchemas,
} from './index';

it('retains operation-specific schema types for rows.list', () => {
	type Input = z.input<(typeof seatableEndpointInputSchemas)['rows.list']>;
	const input: Input = {
		table_name: 'Open orders',
		start: 10,
		limit: 10,
		convert_keys: true,
	};
	const data = { rows: [{ _id: 'Bko1e60YT-egit2SljWSZA', Name: 'Widget' }] };
	expect(seatableEndpointSchemas['rows.list'].input.parse(input)).toEqual(
		input,
	);
	expect(seatableEndpointInputSchemas['rows.list'].parse(input)).toEqual(input);
	expect(
		seatableEndpointSchemas['rows.list'].output.parse(data).rows[0]?._id,
	).toBe('Bko1e60YT-egit2SljWSZA');
	expect(
		seatableEndpointOutputSchemas['rows.list'].parse(data).rows[0]?._id,
	).toBe('Bko1e60YT-egit2SljWSZA');
});
