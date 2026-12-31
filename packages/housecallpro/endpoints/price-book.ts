import { z } from 'zod';
import { call } from '../client';
import { catalog, id, named, operation, page, text } from './shared';

const cents = z.int().nonnegative();
const minutes = z.int().nonnegative();
/** Housecall Pro answers a delete with an empty object, or with nothing. */
const emptied = (status: 200 | 204) => z.object({ status: z.literal(status) });

const materialFields = {
	description: text.optional(),
	unit_of_measure: text.optional(),
	part_number: text.optional(),
	flat_rate_enabled: z.boolean().optional(),
	taxable: z.boolean().optional(),
};

const zonePrices = z.strictObject({
	service_zone_id: id,
	price: cents.optional(),
	service_area_field_options_attributes: z
		.array(z.strictObject({ price: cents.optional() }))
		.optional(),
});
const formChoice = z.strictObject({
	name: text.optional(),
	price: cents.optional(),
	lower_bound: z.int().optional(),
	upper_bound: z.int().optional(),
	duration_in_minutes: minutes.optional(),
});
const formField = z.strictObject({
	name: text.optional(),
	kind: text
		.optional()
		.describe(
			'single_select, multiple select, quantity_select or numerical_range.',
		),
	price: cents.optional(),
	order_index: z.int().nonnegative().optional(),
	duration_in_minutes: minutes.optional(),
	options_attributes: z.array(formChoice).optional(),
	service_area_fields_attributes: z.array(zonePrices).optional(),
});
const formFields = {
	description: text.optional(),
	automatically_add_to_new_job: z.boolean().optional(),
	taxable: z.boolean().optional(),
	olb_enabled: z
		.boolean()
		.optional()
		.describe('Whether customers can book it online.'),
	duration_in_minutes: minutes.optional(),
	dynamic_duration_enabled: z.boolean().optional(),
	bookable_as: z.enum(['jobs', 'estimates']).optional(),
	question_1: text.optional(),
	question_2: text.optional(),
	service_area_pricing_enabled: z.boolean().optional(),
	default_service_zone_id: id.optional(),
	assigned: z
		.strictObject({
			pros: z
				.array(z.strictObject({ uuid: id, full_name: text.optional() }))
				.optional(),
			tags: z.array(text).optional(),
		})
		.optional(),
};
const remove = z.boolean().optional().describe('true deletes this entry.');
const changed = (v: object) => Object.keys(v).length > 0;

export const priceBook = {
	'materials.create': operation(
		z.strictObject({
			body: z.strictObject({
				material_category_uuid: id,
				name: text,
				price: cents,
				cost: cents,
				...materialFields,
			}),
		}),
		catalog,
		'Add a material to the price book. Prices are in cents.',
		// Housecall Pro documents the category in the address and in the body.
		(key, { body }) =>
			call(key, `/api/price_book/materials`, {
				method: 'POST',
				query: { material_category_uuid: body.material_category_uuid },
				body,
			}),
		'write',
	),
	'materials.update': operation(
		z.strictObject({
			uuid: id,
			body: z
				.strictObject({
					name: text.optional(),
					price: cents.optional(),
					cost: cents.optional(),
					...materialFields,
				})
				.refine(changed),
		}),
		catalog,
		'Change a material in the price book. Prices are in cents.',
		(key, { uuid, body }) =>
			call(key, `/api/price_book/materials/${uuid}`, { method: 'PUT', body }),
		'write',
	),
	'materials.delete': operation(
		z.strictObject({ uuid: id }),
		emptied(200),
		'Delete a material from the price book.',
		(key, { uuid }) =>
			call(key, `/api/price_book/materials/${uuid}`, {
				method: 'DELETE',
				emptyStatus: 200,
			}),
		'destructive',
	),
	'materialCategories.create': operation(
		z.strictObject({
			body: z.strictObject({ name: text, parent_uuid: id.optional() }),
		}),
		catalog,
		'Add a material category. Without parent_uuid it goes at the top level.',
		(key, { body }) =>
			call(key, `/api/price_book/material_categories`, {
				method: 'POST',
				body,
			}),
		'write',
	),
	'materialCategories.update': operation(
		z.strictObject({ uuid: id, body: z.strictObject({ name: text }) }),
		catalog,
		'Rename a material category.',
		(key, { uuid, body }) =>
			call(key, `/api/price_book/material_categories/${uuid}`, {
				method: 'PUT',
				body,
			}),
		'write',
	),
	'materialCategories.delete': operation(
		z.strictObject({ uuid: id }),
		emptied(200),
		'Delete a material category.',
		(key, { uuid }) =>
			call(key, `/api/price_book/material_categories/${uuid}`, {
				method: 'DELETE',
				emptyStatus: 200,
			}),
		'destructive',
	),
	'priceForms.list': operation(
		z.strictObject({}),
		z.looseObject({ ...page, data: z.union([z.array(named), named]) }),
		'List the active price forms, which work out a price from a few questions.',
		(key, _args) => call(key, `/api/price_book/price_forms`),
		'read',
	),
	'priceForms.get': operation(
		z.strictObject({ uuid: id }),
		named,
		'Get a price form.',
		(key, { uuid }) => call(key, `/api/price_book/price_forms/${uuid}`),
		'read',
	),
	'priceForms.create': operation(
		z.strictObject({
			body: z.strictObject({
				name: text,
				...formFields,
				fields_attributes: z.array(formField).optional(),
			}),
		}),
		named,
		'Create a price form. Prices are in cents. Its picture has to be added in Housecall Pro.',
		(key, { body }) =>
			call(key, `/api/price_book/price_forms`, { method: 'POST', body }),
		'write',
	),
	'priceForms.update': operation(
		z.strictObject({
			uuid: id,
			body: z
				.strictObject({
					name: text.optional(),
					...formFields,
					fields_attributes: z
						.array(
							formField.extend({
								id: id.optional(),
								_destroy: remove,
								options_attributes: z
									.array(formChoice.extend({ _destroy: remove }))
									.optional(),
							}),
						)
						.optional(),
				})
				.refine(changed),
		}),
		named,
		'Change a price form. Prices are in cents.',
		(key, { uuid, body }) =>
			call(key, `/api/price_book/price_forms/${uuid}`, { method: 'PUT', body }),
		'destructive',
	),
	'priceForms.delete': operation(
		z.strictObject({ uuid: id }),
		emptied(204),
		'Delete a price form.',
		(key, { uuid }) =>
			call(key, `/api/price_book/price_forms/${uuid}`, {
				method: 'DELETE',
				emptyStatus: 204,
			}),
		'destructive',
	),
};
