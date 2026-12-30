import type { z } from 'zod';
import {
	congressgovEndpointInputSchemas,
	congressgovEndpointOutputSchemas,
	congressgovEndpointSchemas,
} from './index';

it('retains operation-specific schema types for bills.get', () => {
	type Input = z.input<(typeof congressgovEndpointInputSchemas)['bills.get']>;
	const input: Input = { congress: 117, billType: 'hr', billNumber: 3076 };
	const data = {
		bill: {
			congress: 117,
			number: '3076',
			type: 'HR',
			title: 'Postal Service Reform Act of 2022',
			latestAction: {
				actionDate: '2022-04-06',
				text: 'Became Public Law No: 117-108.',
			},
		},
	};
	expect(congressgovEndpointSchemas['bills.get'].input.parse(input)).toEqual(
		input,
	);
	expect(congressgovEndpointInputSchemas['bills.get'].parse(input)).toEqual(
		input,
	);
	expect(
		congressgovEndpointSchemas['bills.get'].output.parse(data).bill.type,
	).toBe('HR');
	expect(
		congressgovEndpointOutputSchemas['bills.get'].parse(data).bill.type,
	).toBe('HR');
});
