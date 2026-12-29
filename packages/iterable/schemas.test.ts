import type { z } from 'zod';
import {
	iterableEndpointInputSchemas,
	iterableEndpointOutputSchemas,
	iterableEndpointSchemas,
} from './index';

it('retains operation-specific schema types for journeys.list', () => {
	type Input = z.input<(typeof iterableEndpointInputSchemas)['journeys.list']>;
	const input: Input = { page: 1, pageSize: 10 };
	const data = {
		journeys: [{ id: 1, name: 'Welcome', enabled: true }],
		totalJourneysCount: 1,
	};
	expect(iterableEndpointSchemas['journeys.list'].input.parse(input)).toEqual(
		input,
	);
	expect(iterableEndpointInputSchemas['journeys.list'].parse(input)).toEqual(
		input,
	);
	expect(
		iterableEndpointSchemas['journeys.list'].output.parse(data)
			.totalJourneysCount,
	).toBe(1);
	expect(
		iterableEndpointOutputSchemas['journeys.list'].parse(data)
			.totalJourneysCount,
	).toBe(1);
});
