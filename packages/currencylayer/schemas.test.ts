import type { z } from 'zod';
import {
	currencylayerEndpointInputSchemas,
	currencylayerEndpointOutputSchemas,
	currencylayerEndpointSchemas,
} from './index';

it('keeps the public schema maps specific to rates.convert', () => {
	type Input = z.input<
		(typeof currencylayerEndpointInputSchemas)['rates.convert']
	>;
	// @ts-expect-error This operation requires arguments even though other operations accept {}.
	const missing: Input = {};
	expect(
		currencylayerEndpointSchemas['rates.convert'].input.safeParse(missing)
			.success,
	).toBe(false);
	const input: Input = {
		from: 'USD',
		to: 'EUR',
		amount: 10,
		date: '2025-01-01',
	};
	const data = {
		success: true,
		query: { from: 'USD', to: 'EUR', amount: 10 },
		info: { timestamp: 1735689600, quote: 0.96 },
		result: 9.6,
	};
	expect(
		currencylayerEndpointInputSchemas['rates.convert'].parse(input),
	).toEqual(input);
	expect(
		currencylayerEndpointSchemas['rates.convert'].input.parse(input),
	).toEqual(input);
	expect(
		currencylayerEndpointOutputSchemas['rates.convert'].parse(data).result,
	).toBe(9.6);
	expect(
		currencylayerEndpointSchemas['rates.convert'].output.parse(data).result,
	).toBe(9.6);
});
