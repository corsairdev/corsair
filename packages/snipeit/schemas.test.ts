import type { z } from 'zod';
import {
	snipeitEndpointInputSchemas,
	snipeitEndpointOutputSchemas,
	snipeitEndpointSchemas,
} from './index';

it('retains operation-specific schema types for assets.list', () => {
	type Input = z.input<(typeof snipeitEndpointInputSchemas)['assets.list']>;
	const input: Input = { offset: 0, limit: 10 };
	const data = {
		total: 1,
		rows: [
			{
				id: 1,
				asset_tag: 'DEVICE-1',
				name: 'Demo',
				serial: 'TEST-1',
				model: { id: 2, name: 'Laptop' },
			},
		],
	};
	expect(snipeitEndpointSchemas['assets.list'].input.parse(input)).toEqual(
		input,
	);
	expect(snipeitEndpointInputSchemas['assets.list'].parse(input)).toEqual(
		input,
	);
	expect(
		snipeitEndpointSchemas['assets.list'].output.parse(data).rows[0]?.id,
	).toBe(1);
	expect(
		snipeitEndpointOutputSchemas['assets.list'].parse(data).rows[0]?.id,
	).toBe(1);
});
