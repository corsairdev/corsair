import type { z } from 'zod';
import {
	fooddatacentralEndpointInputSchemas,
	fooddatacentralEndpointOutputSchemas,
	fooddatacentralEndpointSchemas,
} from './index';

it('retains operation-specific schema types for foods.search', () => {
	type Input = z.input<
		(typeof fooddatacentralEndpointInputSchemas)['foods.search']
	>;
	const input: Input = { query: 'cheddar cheese', pageSize: 5 };
	const data = {
		totalHits: 1,
		currentPage: 1,
		totalPages: 1,
		foods: [
			{
				fdcId: 123,
				description: 'Cheddar cheese',
				foodNutrients: [{ nutrientName: 'Protein', value: 23, unitName: 'G' }],
			},
		],
	};
	expect(
		fooddatacentralEndpointSchemas['foods.search'].input.parse(input),
	).toEqual(input);
	expect(
		fooddatacentralEndpointInputSchemas['foods.search'].parse(input),
	).toEqual(input);
	expect(
		fooddatacentralEndpointSchemas['foods.search'].output.parse(data).foods[0]!
			.fdcId,
	).toBe(123);
	expect(
		fooddatacentralEndpointOutputSchemas['foods.search'].parse(data).foods[0]!
			.fdcId,
	).toBe(123);
});
