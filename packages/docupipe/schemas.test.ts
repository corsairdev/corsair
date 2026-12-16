import type { z } from 'zod';
import {
	docupipeEndpointInputSchemas,
	docupipeEndpointOutputSchemas,
	docupipeEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.get', () => {
	type Input = z.input<(typeof docupipeEndpointInputSchemas)['account.get']>;
	const input: Input = {};
	const data = {
		planName: 'Example',
		remainingCredits: 35,
		overageCredits: 0,
		renewalDate: null,
	};
	expect(docupipeEndpointSchemas['account.get'].input.parse(input)).toEqual(
		input,
	);
	expect(docupipeEndpointInputSchemas['account.get'].parse(input)).toEqual(
		input,
	);
	expect(
		docupipeEndpointSchemas['account.get'].output.parse(data).remainingCredits,
	).toBe(35);
	expect(
		docupipeEndpointOutputSchemas['account.get'].parse(data).remainingCredits,
	).toBe(35);
});
