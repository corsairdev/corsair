import type { z } from 'zod';
import {
	positionstackEndpointInputSchemas,
	positionstackEndpointOutputSchemas,
	positionstackEndpointSchemas,
} from './index';

it('keeps the public schema maps specific to geocoding.forwardBatch', () => {
	type Input = z.input<
		(typeof positionstackEndpointInputSchemas)['geocoding.forwardBatch']
	>;
	const input: Input = {
		batch: [{ query: 'London', country: 'GB', limit: 1 }],
	};
	const data = {
		data: [
			{
				results: [
					{ latitude: 51.5, longitude: -0.12, name: 'London', region: null },
				],
			},
		],
	};
	expect(
		positionstackEndpointInputSchemas['geocoding.forwardBatch'].parse(input),
	).toEqual(input);
	expect(
		positionstackEndpointSchemas['geocoding.forwardBatch'].input.parse(input),
	).toEqual(input);
	expect(
		positionstackEndpointOutputSchemas['geocoding.forwardBatch'].parse(data)
			.data.length,
	).toBe(1);
	expect(
		positionstackEndpointSchemas['geocoding.forwardBatch'].output.parse(data)
			.data.length,
	).toBe(1);
});
