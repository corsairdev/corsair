import type { z } from 'zod';
import {
	bexioEndpointInputSchemas,
	bexioEndpointOutputSchemas,
	bexioEndpointSchemas,
} from './index';

it('retains operation-specific schema types for relations.get', () => {
	type Input = z.input<(typeof bexioEndpointInputSchemas)['relations.get']>;
	const input: Input = { contact_relation_id: 8 };
	const data = { id: 8, contact_id: 41, contact_sub_id: 62 };
	expect(bexioEndpointSchemas['relations.get'].input.parse(input)).toEqual(
		input,
	);
	expect(bexioEndpointInputSchemas['relations.get'].parse(input)).toEqual(
		input,
	);
	expect(
		bexioEndpointSchemas['relations.get'].output.parse(data).contact_sub_id,
	).toBe(62);
	expect(
		bexioEndpointOutputSchemas['relations.get'].parse(data).contact_sub_id,
	).toBe(62);
});
