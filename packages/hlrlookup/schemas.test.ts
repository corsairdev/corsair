import type { z } from 'zod';
import {
	hlrlookupEndpointInputSchemas,
	hlrlookupEndpointOutputSchemas,
	hlrlookupEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.balance', () => {
	type Input = z.input<
		(typeof hlrlookupEndpointInputSchemas)['account.balance']
	>;
	const input: Input = {};
	const data = { Status: 'OK', Credits: 1234.5 };
	expect(
		hlrlookupEndpointSchemas['account.balance'].input.parse(input),
	).toEqual(input);
	expect(hlrlookupEndpointInputSchemas['account.balance'].parse(input)).toEqual(
		input,
	);
	expect(
		hlrlookupEndpointSchemas['account.balance'].output.parse(data).Credits,
	).toBe(1234.5);
	expect(
		hlrlookupEndpointOutputSchemas['account.balance'].parse(data).Credits,
	).toBe(1234.5);
});
