import type { z } from 'zod';
import {
	coinlayerEndpointInputSchemas,
	coinlayerEndpointOutputSchemas,
	coinlayerEndpointSchemas,
} from './index';

it('retains operation-specific schema types for rates.convert', () => {
	type Input = z.input<(typeof coinlayerEndpointInputSchemas)['rates.convert']>;
	const input: Input = { from: 'BTC', to: 'USD', amount: 2 };
	const data = {
		success: true,
		query: { from: 'BTC', to: 'USD', amount: 2 },
		info: { timestamp: 1525132744, rate: 6903.11 },
		result: 13806.22,
	};
	expect(coinlayerEndpointSchemas['rates.convert'].input.parse(input)).toEqual(
		input,
	);
	expect(coinlayerEndpointInputSchemas['rates.convert'].parse(input)).toEqual(
		input,
	);
	expect(
		coinlayerEndpointSchemas['rates.convert'].output.parse(data).result,
	).toBe(13806.22);
	expect(
		coinlayerEndpointOutputSchemas['rates.convert'].parse(data).result,
	).toBe(13806.22);
});
