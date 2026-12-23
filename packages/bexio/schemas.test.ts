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

it('keeps contact writes strict and relationship references required', () => {
	const input = {
		contact_type_id: 1,
		name_1: 'Example',
		user_id: 2,
		owner_id: 1,
	};
	for (const invalid of [
		{ name_1: '  ' },
		{ is_lead: true },
		{ updated_at: 'yesterday' },
		{ salutation_form: '2' },
		{ nr: 'abc' },
		{ phone_mobile: 1 },
	]) {
		expect(
			bexioEndpointInputSchemas['contacts.create'].safeParse({
				...input,
				...invalid,
			}).success,
		).toBe(false);
	}
	for (const body of [
		{ contact_id: 1 },
		{ contact_sub_id: null },
		{ contact_id: 0, contact_sub_id: 1 },
	]) {
		expect(
			bexioEndpointInputSchemas['relations.create'].safeParse(body).success,
		).toBe(false);
	}
	expect(
		bexioEndpointInputSchemas['relations.update'].safeParse({
			contact_id: null,
			contact_sub_id: 1,
			contact_relation_id: 0,
		}).success,
	).toBe(false);
});
