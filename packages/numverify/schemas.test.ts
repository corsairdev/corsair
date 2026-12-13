import type { z } from 'zod';
import {
	numverifyEndpointInputSchemas,
	numverifyEndpointOutputSchemas,
	numverifyEndpointSchemas,
} from './index';

it('keeps the public schema maps specific to numbers.validate', () => {
	type Input = z.input<
		(typeof numverifyEndpointInputSchemas)['numbers.validate']
	>;
	// @ts-expect-error This operation requires arguments even though other operations accept {}.
	const missing: Input = {};
	expect(
		numverifyEndpointSchemas['numbers.validate'].input.safeParse(missing)
			.success,
	).toBe(false);
	const input: Input = { number: '02079460000', country_code: 'GB' };
	const data = {
		valid: true,
		number: '442079460000',
		location: null,
		line_type: 'landline',
		carrier: null,
	};
	expect(
		numverifyEndpointInputSchemas['numbers.validate'].parse(input),
	).toEqual(input);
	expect(
		numverifyEndpointSchemas['numbers.validate'].input.parse(input),
	).toEqual(input);
	expect(
		numverifyEndpointOutputSchemas['numbers.validate'].parse(data).valid,
	).toBe(true);
	expect(
		numverifyEndpointSchemas['numbers.validate'].output.parse(data).valid,
	).toBe(true);
});
