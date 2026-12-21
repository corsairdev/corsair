import { z } from 'zod';

const id = z.string().regex(/^[A-Za-z0-9_-]+$/);
const page = {
	limit: z.int().min(1).max(100).optional(),
	starting_after: id.optional(),
	ending_before: id.optional(),
};
const amounts = z
	.record(id, z.int().nonnegative())
	.refine((m) => Object.keys(m).length > 0);
const association = z
	.record(id, z.enum(['1', '0', '']))
	.refine((m) => Object.keys(m).length > 0);
const dateFilters = {
	created_at: z.int().optional(),
	'created_at.gt': z.int().optional(),
	'created_at.gte': z.int().optional(),
	'created_at.lt': z.int().optional(),
	'created_at.lte': z.int().optional(),
};
const eventDates = {
	start_at: z.int().optional(),
	'start_at.gt': z.int().optional(),
	'start_at.gte': z.int().optional(),
	'start_at.lt': z.int().optional(),
	'start_at.lte': z.int().optional(),
	end_at: z.int().optional(),
	'end_at.gt': z.int().optional(),
	'end_at.gte': z.int().optional(),
	'end_at.lt': z.int().optional(),
	'end_at.lte': z.int().optional(),
};
const override = z
	.strictObject({
		price: z.int().nonnegative().optional(),
		quantity: z.int().nonnegative().optional(),
		status: z
			.enum(['ON_SALE', 'HIDDEN', 'SOLD_OUT', 'UNAVAILABLE', 'ADMIN_ONLY'])
			.optional(),
	})
	.refine((x) => Object.values(x).some((v) => v !== undefined));
export const inputAccountGetApiKey = z.strictObject({});
export const inputAccountOverview = z.strictObject({});
export const inputAccountPing = z.strictObject({});
export const inputBundlesCreate = z.strictObject({
	event_series_id: id,
	body: z.strictObject({
		access_code: z.string().optional(),
		booking_fee: z.int().nonnegative().optional(),
		description: z.string().min(1),
		name: z.string().min(1),
		price: z.int().nonnegative(),
		product_ids: amounts.optional(),
		status: z
			.enum([
				'ADMIN_ONLY',
				'HIDDEN',
				'LOCKED',
				'SOLD_OUT',
				'ON_SALE',
				'UNAVAILABLE',
			])
			.optional(),
		ticket_type_ids: amounts,
	}),
});
export const inputBundlesDelete = z.strictObject({
	event_series_id: id,
	bundle_id: id,
});
export const inputBundlesUpdate = z.strictObject({
	event_series_id: id,
	bundle_id: id,
	body: z
		.strictObject({
			access_code: z.string().optional(),
			booking_fee: z.int().nonnegative().optional(),
			description: z.string().optional(),
			name: z.string().optional(),
			price: z.int().nonnegative().optional(),
			product_ids: amounts.optional(),
			status: z
				.enum([
					'ADMIN_ONLY',
					'HIDDEN',
					'LOCKED',
					'SOLD_OUT',
					'ON_SALE',
					'UNAVAILABLE',
				])
				.optional(),
			ticket_type_ids: amounts.optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputCheckInsCreate = z.strictObject({
	body: z.strictObject({
		check_in_at: z.int().optional(),
		issued_ticket_id: id,
		local_unique_id: z.string().optional(),
		quantity: z.literal([-1, 1]),
	}),
});
export const inputCheckInsList = z.strictObject({
	...page,
	event_id: id.optional(),
	event_series_id: id.optional(),
	issued_ticket_id: id.optional(),
	...dateFilters,
	check_in_at: z.int().optional(),
	'check_in_at.gt': z.int().optional(),
	'check_in_at.gte': z.int().optional(),
	'check_in_at.lt': z.int().optional(),
	'check_in_at.lte': z.int().optional(),
});
export const inputCheckoutFormElementsGet = z.strictObject({
	checkout_form_id: id,
	checkout_form_element_id: id,
});
export const inputCheckoutFormElementsList = z.strictObject({
	...page,
	checkout_form_id: id,
});
export const inputCheckoutFormElementsUpdate = z.strictObject({
	checkout_form_id: id,
	checkout_form_element_id: id,
	body: z
		.strictObject({
			options: z.array(z.string().min(1)).min(1).optional(),
			question: z.string().optional(),
			per_ticket: z.boolean().optional(),
			required: z.boolean().optional(),
			type: z
				.enum([
					'multiCheckbox',
					'radio',
					'select',
					'termsCheckbox',
					'termsSignature',
				])
				.optional(),
			terms_and_conditions: z.string().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputCheckoutFormsList = z.strictObject({
	...page,
});
export const inputDiscountCodesCreate = z.strictObject({
	body: z.strictObject({
		booking_fee: z.int().nonnegative().optional(),
		booking_fee_percent: z.int().optional(),
		code: z.string().min(1),
		expires: z.int().optional(),
		max_redemptions: z.int().nonnegative().optional(),
		name: z.string().min(1),
		price: z.int().nonnegative().optional(),
		price_percent: z.int().optional(),
		ticket_types: z.array(z.string().min(1)).min(1).optional(),
		products: z.array(z.string().min(1)).min(1).optional(),
		type: z.enum(['fixed_amount', 'percentage']),
	}),
});
export const inputDiscountCodesDelete = z.strictObject({ discount_id: id });
export const inputDiscountCodesGet = z.strictObject({ discount_id: id });
export const inputDiscountCodesList = z.strictObject({
	...page,
	code: z.string().optional(),
});
export const inputDiscountCodesUpdate = z.strictObject({
	discount_id: id,
	body: z
		.strictObject({
			booking_fee: z.int().nonnegative().optional(),
			booking_fee_percent: z.int().optional(),
			code: z.string().optional(),
			expires: z.int().optional(),
			max_redemptions: z.int().nonnegative().optional(),
			name: z.string().optional(),
			price: z.int().nonnegative().optional(),
			price_percent: z.int().optional(),
			ticket_types: association.optional(),
			products: association.optional(),
			type: z.enum(['fixed_amount', 'percentage']).optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputEventSeriesChangeStatus = z.strictObject({
	event_series_id: id,
	body: z.strictObject({
		status: z.enum(['DRAFT', 'PUBLISHED', 'CLOSE_SALES']),
	}),
});
export const inputEventSeriesCreate = z.strictObject({
	body: z.strictObject({
		access_code: z.string().optional(),
		country: z.string().min(1).optional(),
		currency: z
			.string()
			.regex(/^[a-z]{3}$/)
			.optional(),
		description: z.string().optional(),
		max_tickets_sold_per_occurrence: z.int().optional(),
		name: z.string().min(1),
		postal_code: z.string().optional(),
		tickets_available_at: z.int().optional(),
		tickets_available_at_message: z.string().optional(),
		tickets_unavailable_at: z.int().optional(),
		tickets_unavailable_at_message: z.string().optional(),
		online_platform: z.string().optional(),
		venue: z.string().optional(),
		voucher_ids: z.array(z.string().min(1)).min(1).optional(),
		waitlist_active: z
			.enum(['true', 'no_tickets_available', 'false'])
			.optional(),
		waitlist_call_to_action: z.string().optional(),
		waitlist_event_page_text: z.string().optional(),
		waitlist_confirmation_message: z.string().optional(),
	}),
});
export const inputEventSeriesDelete = z.strictObject({ event_series_id: id });
export const inputEventSeriesDuplicate = z.strictObject({
	event_series_id: id,
});
export const inputEventSeriesGet = z.strictObject({ event_series_id: id });
export const inputEventSeriesList = z.strictObject({
	...page,
	...dateFilters,
	status: z
		.string()
		.regex(/^(published|draft|sales_closed)(,(published|draft|sales_closed))*$/)
		.optional(),
	name: z.string().optional(),
	venue: z.string().optional(),
});
export const inputEventSeriesUpdate = z.strictObject({
	event_series_id: id,
	body: z
		.strictObject({
			access_code: z.string().optional(),
			call_to_action: z.string().optional(),
			country: z.string().min(1).optional(),
			currency: z
				.string()
				.regex(/^[a-z]{3}$/)
				.optional(),
			description: z.string().optional(),
			max_tickets_sold_per_occurrence: z.int().optional(),
			name: z.string().optional(),
			postal_code: z.string().optional(),
			tickets_available_at: z.int().optional(),
			tickets_available_at_message: z.string().optional(),
			tickets_unavailable_at: z.int().optional(),
			tickets_unavailable_at_message: z.string().optional(),
			online_platform: z.string().optional(),
			venue: z.string().optional(),
			voucher_ids: association.optional(),
			waitlist_active: z
				.enum(['true', 'no_tickets_available', 'false'])
				.optional(),
			waitlist_call_to_action: z.string().optional(),
			waitlist_event_page_text: z.string().optional(),
			waitlist_confirmation_message: z.string().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputEventsGet = z.strictObject({ event_id: id });
export const inputEventsList = z.strictObject({
	...page,
	...eventDates,
	status: z
		.string()
		.regex(/^(published|draft|sales_closed)(,(published|draft|sales_closed))*$/)
		.optional(),
	name: z.string().optional(),
	venue: z.string().optional(),
});
export const inputHoldsCreate = z.strictObject({
	body: z.strictObject({
		event_id: id,
		note: z.string().min(1),
		ticket_type_id: amounts,
	}),
});
export const inputHoldsDelete = z.strictObject({ hold_id: id });
export const inputHoldsGet = z.strictObject({ hold_id: id });
export const inputHoldsList = z.strictObject({
	...page,
	event_id: id.optional(),
	...dateFilters,
	updated_at: z.int().optional(),
	'updated_at.gt': z.int().optional(),
	'updated_at.gte': z.int().optional(),
	'updated_at.lt': z.int().optional(),
	'updated_at.lte': z.int().optional(),
});
export const inputHoldsUpdate = z.strictObject({
	hold_id: id,
	body: z
		.strictObject({
			note: z.string().optional(),
			ticket_type_id: amounts.optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputIssuedMembershipsCreate = z.strictObject({
	body: z
		.strictObject({
			membership_type_id: id,
			first_name: z.string().min(1),
			last_name: z.string().min(1),
			email: z.email(),
			valid_from_type: z.enum(['fixed', 'relative']).optional(),
			valid_from_date: z.int().optional(),
			valid_to_type: z.enum(['fixed', 'relative']).optional(),
			valid_to_date: z.int().optional(),
			valid_to_interval_days: z.int().min(1).max(1095).optional(),
			max_redemptions: z.string().optional(),
		})
		.refine(
			(body) =>
				body.valid_from_type !== 'fixed' || body.valid_from_date !== undefined,
		)
		.refine(
			(body) =>
				body.valid_to_type !== 'fixed' || body.valid_to_date !== undefined,
		),
});
export const inputIssuedMembershipsGet = z.strictObject({
	issued_membership_id: id,
});
export const inputIssuedMembershipsGetPhotoLink = z.strictObject({
	issued_membership_code: z.string().min(1),
});
export const inputIssuedMembershipsList = z.strictObject({
	...page,
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	email: z.email().optional(),
	search: z.string().optional(),
	issued_membership_code: z.string().optional(),
	memberships_status: z.enum(['valid', 'invalid', 'both']).optional(),
	order_by: z.enum(['first_name', 'last_name']).optional(),
	order: z.enum(['asc', 'desc']).optional(),
	issued_after: z.int().optional(),
	issued_before: z.int().optional(),
	valid_from_after: z.int().optional(),
	valid_from_before: z.int().optional(),
	valid_to_after: z.int().optional(),
	valid_to_before: z.int().optional(),
});
export const inputIssuedMembershipsRedeem = z.strictObject({
	event_id: id,
	body: z.strictObject({ code: z.string().min(1) }),
});
export const inputIssuedMembershipsUpdate = z.strictObject({
	issued_membership_id: id,
	body: z
		.strictObject({
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			email: z.email().optional(),
			valid_from_date: z.int().optional(),
			valid_to_date: z.int().optional(),
			max_redemptions: z.string().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputIssuedMembershipsVoid = z.strictObject({
	issued_membership_id: id,
});
export const inputIssuedTicketsCreate = z.strictObject({
	body: z
		.strictObject({
			event_id: id.optional(),
			ticket_type_id: id.optional(),
			hold_id: id.optional(),
			full_name: z.string().min(1),
			email: z.email().optional(),
			send_email: z.boolean().optional(),
			barcode: z.string().optional(),
			reference: z.string().optional(),
		})
		.refine((body) =>
			body.hold_id
				? !body.event_id && !body.ticket_type_id
				: Boolean(body.event_id && body.ticket_type_id),
		)
		.refine((body) => !body.send_email || Boolean(body.email)),
});
export const inputIssuedTicketsGet = z.strictObject({ issued_ticket_id: id });
export const inputIssuedTicketsList = z.strictObject({
	...page,
	event_id: id.optional(),
	event_series_id: id.optional(),
	order_id: id.optional(),
	barcode: z.string().optional(),
	name: z.string().optional(),
	email: z.email().optional(),
	reference: z.string().optional(),
	status: z.enum(['valid', 'voided']).optional(),
	...dateFilters,
});
export const inputIssuedTicketsVoid = z.strictObject({
	issued_ticket_id: id,
	body: z
		.strictObject({ void_to_hold: z.enum(['true', 'false']).optional() })
		.optional(),
});
export const inputMembershipTypesCreate = z.strictObject({
	body: z
		.strictObject({
			name: z.string().min(1),
			valid_from_type: z.enum(['fixed', 'relative']),
			valid_from_date: z.int().optional(),
			valid_to_type: z.enum(['fixed', 'relative']),
			valid_to_date: z.int().optional(),
			valid_to_interval_days: z.int().min(1).max(1095).optional(),
			max_redemptions: z.string().optional(),
			conditions_and_benefits: z.array(z.string().min(1)).min(1).optional(),
			photo_required: z.enum(['true', 'false']).optional(),
		})
		.refine(
			(body) =>
				body.valid_from_type !== 'fixed' || body.valid_from_date !== undefined,
		)
		.refine(
			(body) =>
				body.valid_to_type !== 'fixed' || body.valid_to_date !== undefined,
		)
		.refine(
			(body) =>
				body.valid_to_type !== 'relative' ||
				body.valid_to_interval_days !== undefined,
		),
});
export const inputMembershipTypesDelete = z.strictObject({
	membership_type_id: id,
});
export const inputMembershipTypesGet = z.strictObject({
	membership_type_id: id,
});
export const inputMembershipTypesList = z.strictObject({
	...page,
});
export const inputMembershipTypesUpdate = z.strictObject({
	membership_type_id: id,
	body: z
		.strictObject({
			name: z.string().optional(),
			valid_from_type: z.enum(['fixed', 'relative']).optional(),
			valid_from_date: z.int().optional(),
			valid_to_type: z.enum(['fixed', 'relative']).optional(),
			valid_to_date: z.int().optional(),
			valid_to_interval_days: z.int().min(1).max(1095).optional(),
			max_redemptions: z.string().optional(),
			conditions_and_benefits: z.array(z.string().min(1)).min(1).optional(),
			photo_required: z.enum(['true', 'false']).optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined))
		.refine(
			(body) =>
				body.valid_from_type !== 'fixed' || body.valid_from_date !== undefined,
		)
		.refine(
			(body) =>
				body.valid_to_type !== 'fixed' || body.valid_to_date !== undefined,
		)
		.refine(
			(body) =>
				body.valid_to_type !== 'relative' ||
				body.valid_to_interval_days !== undefined,
		),
});
export const inputOccurrencesCreate = z.strictObject({
	event_series_id: id,
	body: z.strictObject({
		end_date: z.iso.date(),
		end_time: z.iso.time({ precision: 0 }).optional(),
		hidden: z.boolean().optional(),
		online_link: z.string().optional(),
		override_id: id.optional(),
		start_date: z.iso.date(),
		start_time: z.iso.time({ precision: 0 }).optional(),
		unavailable: z.boolean().optional(),
		unavailable_status: z.string().optional(),
	}),
});
export const inputOccurrencesDelete = z.strictObject({
	event_series_id: id,
	event_occurrence_id: id,
});
export const inputOccurrencesGet = z.strictObject({
	event_series_id: id,
	event_occurrence_id: id,
});
export const inputOccurrencesList = z.strictObject({
	...page,
	event_series_id: id,
	...eventDates,
	override_id: id.optional(),
});
export const inputOccurrencesUpdate = z.strictObject({
	event_series_id: id,
	event_occurrence_id: id,
	body: z
		.strictObject({
			end_date: z.iso.date().optional(),
			end_time: z.iso.time({ precision: 0 }).optional(),
			hidden: z.boolean().optional(),
			online_link: z.string().optional(),
			override_id: id.optional(),
			start_date: z.iso.date().optional(),
			start_time: z.iso.time({ precision: 0 }).optional(),
			unavailable: z.boolean().optional(),
			unavailable_status: z.string().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputOrdersConfirmPayment = z.strictObject({
	order_id: id,
	body: z.strictObject({ transaction_id: z.string().optional() }).optional(),
});
export const inputOrdersGet = z.strictObject({ order_id: id });
export const inputOrdersList = z.strictObject({
	...page,
	...dateFilters,
	name: z.string().optional(),
	email: z.email().optional(),
	txn_id: z.string().optional(),
	barcode: z.string().optional(),
	event_id: id.optional(),
	event_series_id: id.optional(),
	status: z.enum(['completed', 'pending', 'canceled']).optional(),
	store_id: id.optional(),
	referral_tag: z.string().optional(),
});
export const inputOrdersUpdate = z.strictObject({
	order_id: id,
	body: z
		.strictObject({
			address_1: z.string().optional(),
			address_2: z.string().optional(),
			address_3: z.string().optional(),
			email: z.email().optional(),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			phone: z.string().optional(),
			postal_code: z.string().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputOrdersV2Get = z.strictObject({ order_id: id });
export const inputOrdersV2List = z.strictObject({
	...page,
	...dateFilters,
	name: z.string().optional(),
	email: z.email().optional(),
	txn_id: z.string().optional(),
	barcode: z.string().optional(),
	event_id: id.optional(),
	event_series_id: id.optional(),
	status: z.enum(['completed', 'pending', 'cancelled']).optional(),
	store_id: id.optional(),
	referral_tag: z.string().optional(),
});
export const inputOrdersV2Update = z.strictObject({
	order_id: id,
	body: z
		.strictObject({
			address_1: z.string().optional(),
			address_2: z.string().optional(),
			address_3: z.string().optional(),
			email: z.email().optional(),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			phone: z.string().optional(),
			postal_code: z.string().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputOverridesCreate = z.strictObject({
	event_series_id: id,
	body: z.strictObject({
		max_sellable_tickets: z.int().optional(),
		name: z.string().min(1),
		override_lines: z
			.record(id, override)
			.refine((m) => Object.keys(m).length > 0),
	}),
});
export const inputOverridesList = z.strictObject({
	...page,
	event_series_id: id,
	...dateFilters,
	reference_id: z.string().optional(),
	reference_type: z.enum(['ticket', 'ticket_group']).optional(),
	status: z
		.enum([
			'ON_SALE',
			'SOLD_OUT',
			'UNAVAILABLE',
			'HIDDEN',
			'ADMIN_ONLY',
			'LOCKED',
		])
		.optional(),
});
export const inputOverridesUpdate = z.strictObject({
	event_series_id: id,
	override_id: id,
	body: z
		.strictObject({
			max_sellable_tickets: z.int().optional(),
			name: z.string().optional(),
			override_lines: z
				.record(id, override)
				.refine((m) => Object.keys(m).length > 0)
				.optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputProductsCreate = z.strictObject({
	body: z
		.strictObject({
			booking_fee: z.int().nonnegative().optional(),
			currency: z.string().min(1).optional(),
			description: z.string().optional(),
			event_series_ids: z.array(z.string().min(1)).min(1).optional(),
			instructions: z.string().optional(),
			issue_ticket_voucher: z.enum(['true', 'false']).optional(),
			linked_to_all_event_series: z.enum(['true', 'false']).optional(),
			membership_type_id: z
				.string()
				.regex(/^mt_[A-Za-z0-9_-]+$/)
				.optional(),
			name: z.string().min(1),
			price: z.int().nonnegative(),
			quantity: z.int().nonnegative().optional(),
			quantity_per_event: z.int().optional(),
			status: z.enum(['on_sale', 'hidden', 'sold_out']).optional(),
			voucher_id: z
				.string()
				.regex(/^vo_[A-Za-z0-9_-]+$/)
				.optional(),
		})
		.refine(
			(body) =>
				[
					body.voucher_id,
					body.membership_type_id,
					body.issue_ticket_voucher === 'true',
				].filter(Boolean).length <= 1,
		),
});
export const inputProductsDelete = z.strictObject({ product_id: id });
export const inputProductsGet = z.strictObject({ product_id: id });
export const inputProductsList = z.strictObject({
	...page,
	event_series_id: id.optional(),
	status: z.enum(['ON_SALE', 'HIDDEN', 'SOLD_OUT']).optional(),
	...dateFilters,
	updated_at: z.int().optional(),
	'updated_at.gt': z.int().optional(),
	'updated_at.gte': z.int().optional(),
	'updated_at.lt': z.int().optional(),
	'updated_at.lte': z.int().optional(),
});
export const inputProductsUpdate = z.strictObject({
	product_id: id,
	body: z
		.strictObject({
			booking_fee: z.int().nonnegative().optional(),
			currency: z.string().min(1).optional(),
			description: z.string().optional(),
			event_series_ids: association.optional(),
			instructions: z.string().optional(),
			linked_to_all_event_series: z.enum(['true', 'false']).optional(),
			modify_quantity: z
				.string()
				.regex(/^[+-]\d+$/)
				.optional(),
			name: z.string().optional(),
			price: z.int().nonnegative().optional(),
			quantity: z.int().nonnegative().optional(),
			quantity_per_event: z.int().optional(),
			quantity_unlimited: z.enum(['true', 'false']).optional(),
			status: z.enum(['on_sale', 'hidden', 'sold_out']).optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputStoresGet = z.strictObject({ store_id: id });
export const inputStoresList = z.strictObject({
	...page,
});
export const inputStoresUpdate = z.strictObject({
	store_id: id,
	body: z
		.strictObject({
			currency: z
				.string()
				.regex(/^[a-z]{3}$/)
				.optional(),
			name: z.string().optional(),
			products: z.array(z.string().min(1)).min(1).optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputTicketGroupsCreate = z.strictObject({
	event_series_id: id,
	body: z.strictObject({
		bundle_ids: z.array(z.string().min(1)).min(1).optional(),
		name: z.string().min(1),
		max_per_order: z.int().optional(),
		max_quantity: z.int().optional(),
		min_per_order: z.int().optional(),
		ticket_type_ids: z.array(z.string().min(1)).min(1).optional(),
	}),
});
export const inputTicketGroupsDelete = z.strictObject({
	event_series_id: id,
	ticket_group_id: id,
});
export const inputTicketGroupsUpdate = z.strictObject({
	event_series_id: id,
	ticket_group_id: id,
	body: z
		.strictObject({
			bundle_ids: z.array(z.string().min(1)).min(1).optional(),
			name: z.string().optional(),
			max_per_order: z.int().optional(),
			max_quantity: z.int().optional(),
			min_per_order: z.int().optional(),
			ticket_type_ids: z.array(z.string().min(1)).min(1).optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputTicketTypesCreate = z.strictObject({
	event_series_id: id,
	body: z.strictObject({
		access_code: z.string().optional(),
		booking_fee: z.int().nonnegative().optional(),
		description: z.string().optional(),
		discounts: z.array(z.string().min(1)).min(1).optional(),
		hide_after: z.int().optional(),
		hide_until: z.int().optional(),
		hide_when_sold_out: z.boolean().optional(),
		max_per_order: z.int().optional(),
		min_per_order: z.int().optional(),
		name: z.string().min(1),
		price: z.int().nonnegative(),
		quantity: z.int().nonnegative(),
		show_quantity_remaining: z.enum(['true', 'false']).optional(),
		show_quantity_remaining_less_than: z.int().optional(),
		status: z
			.enum([
				'ON_SALE',
				'SOLD_OUT',
				'UNAVAILABLE',
				'HIDDEN',
				'ADMIN_ONLY',
				'LOCKED',
			])
			.optional(),
		group_id: id.optional(),
	}),
});
export const inputTicketTypesDelete = z.strictObject({
	event_series_id: id,
	ticket_type_id: id,
});
export const inputTicketTypesUpdate = z.strictObject({
	event_series_id: id,
	ticket_type_id: id,
	body: z
		.strictObject({
			access_code: z.string().optional(),
			booking_fee: z.int().nonnegative().optional(),
			description: z.string().optional(),
			discounts: association.optional(),
			hide_after: z.int().optional(),
			hide_until: z.int().optional(),
			hide_when_sold_out: z.boolean().optional(),
			max_per_order: z.int().optional(),
			min_per_order: z.int().optional(),
			modify_quantity: z
				.string()
				.regex(/^[+-]\d+$/)
				.optional(),
			name: z.string().optional(),
			price: z.int().nonnegative().optional(),
			show_quantity_remaining: z.enum(['true', 'false']).optional(),
			show_quantity_remaining_less_than: z.int().optional(),
			status: z
				.enum([
					'ON_SALE',
					'SOLD_OUT',
					'UNAVAILABLE',
					'HIDDEN',
					'ADMIN_ONLY',
					'LOCKED',
				])
				.optional(),
			zero_tickets: z.enum(['true', 'false']).optional(),
			group_id: id.optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputVoucherCodesList = z.strictObject({
	...page,
	voucher_id: id,
	expiry_date: z.int().optional(),
	'expiry_date.gt': z.int().optional(),
	'expiry_date.gte': z.int().optional(),
	'expiry_date.lt': z.int().optional(),
	'expiry_date.lte': z.int().optional(),
	...dateFilters,
});
export const inputVoucherCodesVoid = z.strictObject({
	voucher_id: id,
	voucher_code_id: id,
});
export const inputVouchersCreate = z.strictObject({
	body: z.strictObject({
		codes: z.array(z.string().min(1)).min(1).optional(),
		event_series_ids: z.array(z.string().min(1)).min(1).optional(),
		expiry: z.int().optional(),
		interval: z.literal([30, 90, 365]).optional(),
		name: z.string().min(1),
		partial_redemption: z.enum(['true', 'false']).optional(),
		usable_on_any_event: z.enum(['true', 'false']).optional(),
		voucher_type: z.enum(['PROMO', 'GIFT_CARD']).optional(),
		value: z.int().nonnegative(),
	}),
});
export const inputVouchersDelete = z.strictObject({ voucher_id: id });
export const inputVouchersGet = z.strictObject({ voucher_id: id });
export const inputVouchersList = z.strictObject({
	...page,
	expiry_date: z.int().optional(),
	'expiry_date.gt': z.int().optional(),
	'expiry_date.gte': z.int().optional(),
	'expiry_date.lt': z.int().optional(),
	'expiry_date.lte': z.int().optional(),
	...dateFilters,
});
export const inputVouchersUpdate = z.strictObject({
	voucher_id: id,
	body: z
		.strictObject({
			codes: z.array(z.string().min(1)).min(1).optional(),
			event_series_ids: association.optional(),
			expiry: z.int().optional(),
			interval: z.literal([30, 90, 365]).optional(),
			name: z.string().optional(),
			usable_on_any_event: z.enum(['true', 'false']).optional(),
			value: z.int().nonnegative().optional(),
		})
		.refine((body) => Object.values(body).some((value) => value !== undefined)),
});
export const inputWaitlistSignupsDelete = z.strictObject({
	event_series_id: id,
	waitlist_signup_id: id,
});
export const inputWaitlistSignupsList = z.strictObject({
	...page,
	event_series_id: id,
	...dateFilters,
	is_notified: z.int().optional(),
	email: z.email().optional(),
	event_ids: z.string().optional(),
});
