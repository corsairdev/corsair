import type { z } from 'zod';
import {
	predicthqEndpointInputSchemas,
	predicthqEndpointOutputSchemas,
	predicthqEndpointSchemas,
} from './index';

it('retains operation-specific schema types for places.search', () => {
	type Input = z.input<(typeof predicthqEndpointInputSchemas)['places.search']>;
	const input: Input = { q: 'London', country: 'GB', limit: 5 };
	const data = {
		count: 1,
		results: [
			{
				id: '2643743',
				name: 'London',
				type: 'locality',
				location: [-0.1257, 51.5085],
			},
		],
	};
	expect(predicthqEndpointSchemas['places.search'].input.parse(input)).toEqual(
		input,
	);
	expect(predicthqEndpointInputSchemas['places.search'].parse(input)).toEqual(
		input,
	);
	expect(
		predicthqEndpointSchemas['places.search'].output.parse(data).results[0]!
			.name,
	).toBe('London');
	expect(
		predicthqEndpointOutputSchemas['places.search'].parse(data).results[0]!
			.name,
	).toBe('London');
});
