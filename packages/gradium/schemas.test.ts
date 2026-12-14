import type { z } from 'zod';
import {
	gradiumEndpointInputSchemas,
	gradiumEndpointOutputSchemas,
	gradiumEndpointSchemas,
} from './index';

it('retains operation-specific schema types for usage.credits', () => {
	type Input = z.input<(typeof gradiumEndpointInputSchemas)['usage.credits']>;
	const input: Input = {};
	const data = {
		remaining_credits: 75,
		allocated_credits: 100,
		billing_period: 'monthly',
		next_rollover_date: null,
	};
	expect(gradiumEndpointSchemas['usage.credits'].input.parse(input)).toEqual(
		input,
	);
	expect(gradiumEndpointInputSchemas['usage.credits'].parse(input)).toEqual(
		input,
	);
	expect(
		gradiumEndpointSchemas['usage.credits'].output.parse(data)
			.remaining_credits,
	).toBe(75);
	expect(
		gradiumEndpointOutputSchemas['usage.credits'].parse(data).remaining_credits,
	).toBe(75);
});
