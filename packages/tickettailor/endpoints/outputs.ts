import { z } from 'zod';

// Ticket Tailor returns several numeric and boolean fields as strings.
const numeric = z.union([z.number(), z.string().regex(/^-?\d+(?:\.\d+)?$/)]);
const reference = z.union([z.string(), z.number()]);
const flag = z.union([
	z.boolean(),
	z.enum(['true', 'false', '1', '0']),
	z.literal([0, 1]),
]);
const dateTime = z.looseObject({
	date: z.string().nullish(),
	formatted: z.string().nullish(),
	iso: z.string().nullish(),
	time: z.string().nullish(),
	timezone: z.string().nullish(),
	unix: numeric.nullish(),
});
function page<T extends z.ZodType>(item: T) {
	return z.looseObject({
		data: z.array(item),
		links: z
			.looseObject({
				next: z.string().nullish(),
				previous: z.string().nullish(),
			})
			.nullish(),
	});
}
export const responseApiKey = z.object({
	name: z.string().min(1),
	roles: z.array(z.string()),
});
export const responseOverview = z.looseObject({
	box_office_name: z.string().min(1),
	climate_impact: z
		.looseObject({
			contribution: numeric.nullish(),
			estimated_footprint: numeric.nullish(),
		})
		.nullish(),
	credits: numeric.nullish(),
	currency: z
		.looseObject({
			code: z.string().nullish(),
			base_multiplier: numeric.nullish(),
			symbol: z.string().nullish(),
		})
		.nullish(),
	event_occurrences_draft: numeric.nullish(),
	event_occurrences_published: numeric.nullish(),
	event_series_draft: numeric.nullish(),
	event_series_published: numeric.nullish(),
	next_event_in: numeric.nullish(),
	orders_received: numeric.nullish(),
	period: z.string().nullish(),
	revenue: numeric.nullish(),
	total_issued_tickets: numeric.nullish(),
	waitlist_signups: numeric.nullish(),
});
export const responseAccountPing = z.looseObject({
	version: z.string().min(1),
});
export const responseBundle = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	booking_fee: numeric.nullish(),
	description: z.string().nullish(),
	group_id: z.string().nullish(),
	name: z.string().nullish(),
	price: numeric.nullish(),
	products: z
		.array(
			z.looseObject({ id: z.string().nullish(), quantity: numeric.nullish() }),
		)
		.nullish(),
	status: z.string().nullish(),
	ticket_types: z
		.array(
			z.looseObject({ id: z.string().nullish(), quantity: numeric.nullish() }),
		)
		.nullish(),
});
export const responseBundlesDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseCheckIn = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	check_in_at: numeric.nullish(),
	created_at: numeric.nullish(),
	event_id: z.string().nullish(),
	issued_ticket_id: z.string().nullish(),
	local_unique_id: z.string().nullish(),
	quantity: numeric.nullish(),
});
export const responseCheckInsList = page(responseCheckIn);
export const responseCheckoutFormElement = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	checkout_form_id: z.string().nullish(),
	options: z.array(z.string()).nullish(),
	per_ticket: flag.nullish(),
	question: z.string().nullish(),
	required: flag.nullish(),
	type: z.string().nullish(),
	terms_and_conditions: z.string().nullish(),
});
export const responseCheckoutFormElementsList = page(
	responseCheckoutFormElement,
);
export const responseCheckoutForm = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	checkout_form_elements: z.array(z.string()).nullish(),
	created_at: numeric.nullish(),
	event_series_id: z.string().nullish(),
});
export const responseCheckoutFormsList = page(responseCheckoutForm);
export const responseDiscountResponse = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	booking_fee: numeric.nullish(),
	booking_fee_percent: numeric.nullish(),
	code: z.string().nullish(),
	expires: dateTime.nullish(),
	max_redemptions: numeric.nullish(),
	name: z.string().nullish(),
	price: numeric.nullish(),
	price_percent: numeric.nullish(),
	ticket_types: z.array(z.string()).nullish(),
	products: z.array(z.string()).nullish(),
	times_redeemed: numeric.nullish(),
	type: z.string().nullish(),
});
export const responseDiscountCodesDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseDiscountCodesList = page(responseDiscountResponse);
export const responseEventSeries = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	bundles: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				description: z.string().nullish(),
				group_id: z.string().nullish(),
				name: z.string().nullish(),
				price: numeric.nullish(),
				products: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							quantity: numeric.nullish(),
						}),
					)
					.nullish(),
				status: z.string().nullish(),
				ticket_types: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							quantity: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	call_to_action: z.string().nullish(),
	created_at: dateTime.nullish(),
	currency: z.string().nullish(),
	default_max_tickets_sold_per_occurrence: numeric.nullish(),
	default_ticket_groups: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				bundle_ids: z.array(z.string()).nullish(),
				max_per_order: numeric.nullish(),
				max_quantity: numeric.nullish(),
				min_per_order: numeric.nullish(),
				name: z.string().nullish(),
				sort_order: numeric.nullish(),
				ticket_ids: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	default_ticket_types: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				description: z.string().nullish(),
				discounts: z.array(z.string()).nullish(),
				group_id: z.string().nullish(),
				has_overrides: flag.nullish(),
				hide_after: z.union([numeric, dateTime]).nullish(),
				hide_until: z.union([numeric, dateTime]).nullish(),
				hide_when_sold_out: flag.nullish(),
				max_per_order: numeric.nullish(),
				min_per_order: numeric.nullish(),
				name: z.string().nullish(),
				override_id: z.string().nullish(),
				price: numeric.nullish(),
				show_quantity_remaining: flag.nullish(),
				show_quantity_remaining_less_than: numeric.nullish(),
				status: z.string().nullish(),
				sort_order: numeric.nullish(),
				type: z.string().nullish(),
				quantity: numeric.nullish(),
				quantity_held: numeric.nullish(),
				quantity_in_baskets: numeric.nullish(),
				quantity_issued: numeric.nullish(),
				quantity_total: numeric.nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	images: z
		.looseObject({
			header: z.string().nullish(),
			thumbnail: z.string().nullish(),
		})
		.nullish(),
	name: z.string().nullish(),
	next_occurrence_date: dateTime.nullish(),
	online_event: flag.nullish(),
	payment_methods: z
		.array(
			z.looseObject({
				external_id: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				instructions: z.string().nullish(),
			}),
		)
		.nullish(),
	private: flag.nullish(),
	revenue: numeric.nullish(),
	show_map: flag.nullish(),
	sales_tax_label: z.string().nullish(),
	sales_tax_percentage: numeric.nullish(),
	sales_tax_treatment: z.string().nullish(),
	status: z.string().nullish(),
	timezone: z.string().nullish(),
	total_occurrences: numeric.nullish(),
	total_issued_tickets: numeric.nullish(),
	transaction_fee_fixed_amount: numeric.nullish(),
	transaction_fee_percentage: numeric.nullish(),
	upcoming_occurrences: numeric.nullish(),
	url: z.string().nullish(),
	tickets_available_at: dateTime.nullish(),
	tickets_available_at_message: z.string().nullish(),
	tickets_unavailable_at: dateTime.nullish(),
	tickets_unavailable_at_message: z.string().nullish(),
	venue: z
		.looseObject({
			country: z.string().nullish(),
			name: z.string().nullish(),
			postal_code: z.string().nullish(),
		})
		.nullish(),
	voucher_ids: z.array(z.string()).nullish(),
	waitlist_active: z.union([flag, z.literal('no_tickets_available')]).nullish(),
	waitlist_call_to_action: z.string().nullish(),
	waitlist_event_page_text: z.string().nullish(),
	waitlist_confirmation_message: z.string().nullish(),
});
export const responseEventSeriesDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseEventSeriesList = page(responseEventSeries);
export const responseEvent = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	available_status: z.string().nullish(),
	chk: z.string().nullish(),
	call_to_action: z.string().nullish(),
	checkout_url: z.string().nullish(),
	created_at: numeric.nullish(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	end: dateTime.nullish(),
	event_series_id: z.string().nullish(),
	hidden: flag.nullish(),
	images: z
		.looseObject({
			header: z.string().nullish(),
			thumbnail: z.string().nullish(),
		})
		.nullish(),
	max_tickets_sold_per_occurrence: numeric.nullish(),
	name: z.string().nullish(),
	online_event: flag.nullish(),
	online_link: z.string().nullish(),
	override_id: reference.nullish(),
	payment_methods: z
		.array(
			z.looseObject({
				external_id: z.string().nullish(),
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				instructions: z.string().nullish(),
			}),
		)
		.nullish(),
	private: flag.nullish(),
	revenue: numeric.nullish(),
	sales_tax_label: z.string().nullish(),
	sales_tax_percentage: numeric.nullish(),
	sales_tax_treatment: z.string().nullish(),
	show_map: flag.nullish(),
	start: dateTime.nullish(),
	status: z.string().nullish(),
	ticket_groups: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				bundle_ids: z.array(z.string()).nullish(),
				max_per_order: numeric.nullish(),
				max_quantity: numeric.nullish(),
				min_per_order: numeric.nullish(),
				name: z.string().nullish(),
				sort_order: numeric.nullish(),
				ticket_ids: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	ticket_types: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				description: z.string().nullish(),
				discounts: z.array(z.string()).nullish(),
				group_id: z.string().nullish(),
				has_overrides: flag.nullish(),
				hide_after: z.union([numeric, dateTime]).nullish(),
				hide_until: z.union([numeric, dateTime]).nullish(),
				hide_when_sold_out: flag.nullish(),
				max_per_order: numeric.nullish(),
				min_per_order: numeric.nullish(),
				name: z.string().nullish(),
				override_id: z.string().nullish(),
				price: numeric.nullish(),
				show_quantity_remaining: flag.nullish(),
				show_quantity_remaining_less_than: numeric.nullish(),
				status: z.string().nullish(),
				sort_order: numeric.nullish(),
				type: z.string().nullish(),
				quantity: numeric.nullish(),
				quantity_held: numeric.nullish(),
				quantity_in_baskets: numeric.nullish(),
				quantity_issued: numeric.nullish(),
				quantity_total: numeric.nullish(),
			}),
		)
		.nullish(),
	tickets_available: flag.nullish(),
	tickets_available_at: numeric.nullish(),
	tickets_available_at_message: z.string().nullish(),
	tickets_unavailable_at: numeric.nullish(),
	tickets_unavailable_at_message: z.string().nullish(),
	timezone: z.string().nullish(),
	total_holds: numeric.nullish(),
	total_issued_tickets: numeric.nullish(),
	total_orders: numeric.nullish(),
	transaction_fee_fixed_amount: numeric.nullish(),
	transaction_fee_percentage: numeric.nullish(),
	unavailable: flag.nullish(),
	unavailable_status: z.string().nullish(),
	url: z.string().nullish(),
	venue: z
		.looseObject({
			country: z.string().nullish(),
			name: z.string().nullish(),
			postal_code: z.string().nullish(),
		})
		.nullish(),
	voucher_ids: z.array(z.string()).nullish(),
	waitlist_active: z.union([flag, z.literal('no_tickets_available')]).nullish(),
	waitlist_call_to_action: z.string().nullish(),
	waitlist_event_page_text: z.string().nullish(),
	waitlist_confirmation_message: z.string().nullish(),
});
export const responseEventsList = page(responseEvent);
export const responseHold = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	created_at: dateTime.nullish(),
	event_id: z.string().nullish(),
	note: z.string().nullish(),
	total_on_hold: numeric.nullish(),
	updated_at: dateTime.nullish(),
	quantities: z
		.array(
			z.looseObject({
				ticket_type_id: z.string().nullish(),
				quantity: numeric.nullish(),
			}),
		)
		.nullish(),
});
export const responseHoldsDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseHoldsList = page(responseHold);
export const responseIssuedMembership = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	code: z.string().nullish(),
	benefits: z.array(z.string()).nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	full_name: z.string().nullish(),
	is_valid: flag.nullish(),
	issue_date: dateTime.nullish(),
	last_name: z.string().nullish(),
	max_redemptions: numeric.nullish(),
	membership_type_id: z.string().nullish(),
	membership_type_name: z.string().nullish(),
	redemption_collection: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				description: z.string().nullish(),
				issued_membership_id: z.string().nullish(),
				linked_event_id: z.string().nullish(),
				linked_order_id: z.string().nullish(),
			}),
		)
		.nullish(),
	redemptions: numeric.nullish(),
	valid_from: dateTime.nullish(),
	valid_to: dateTime.nullish(),
	voided_at: dateTime.nullish(),
});
export const responseIssuedMembershipsGetPhotoLink = z.looseObject({
	object: z.string().nullish(),
	photo_expiry_date: numeric,
	photo_url: z.string().min(1),
});
export const responseIssuedMembershipsList = page(responseIssuedMembership);
export const responseIssuedMembershipRedemption = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	created_at: z.string().nullish(),
	description: z.string().nullish(),
	issued_membership_id: z.string().nullish(),
	linked_event_id: z.string().nullish(),
	linked_order_id: z.string().nullish(),
});
export const responseIssuedMembershipsVoid = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	voided: flag,
});
export const responseIssuedTicket = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	add_on_id: z.string().nullish(),
	barcode: z.string().nullish(),
	barcode_url: z.string().nullish(),
	checked_in: flag.nullish(),
	created_at: numeric.nullish(),
	custom_questions: z
		.array(
			z.looseObject({
				question: z.string().nullish(),
				answer: z.string().nullish(),
			}),
		)
		.nullish(),
	description: z.string().nullish(),
	email: z.string().nullish(),
	event_id: z.string().nullish(),
	event_series_id: z.string().nullish(),
	group_ticket_barcode: z.string().nullish(),
	reference: z.string().nullish(),
	full_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	listed_currency: z
		.looseObject({
			base_multiplier: numeric.nullish(),
			code: z.string().nullish(),
		})
		.nullish(),
	listed_price: numeric.nullish(),
	reservation: z.string().nullish(),
	status: z.string().nullish(),
	source: z.string().nullish(),
	ticket_type_id: z.string().nullish(),
	updated_at: numeric.nullish(),
	voided_at: numeric.nullish(),
	order_id: z.string().nullish(),
	qr_code_url: z.string().nullish(),
});
export const responseIssuedTicketsCreate = z.looseObject({
	data: z.array(responseIssuedTicket).min(1),
});
export const responseIssuedTicketsList = page(responseIssuedTicket);
export const responseIssuedTicketsVoid = z.looseObject({
	id: z.string().min(1),
	hold_id: z.string().nullish(),
	object: z.string().nullish(),
	voided: flag,
});
export const responseMembershipType = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	conditions_and_benefits: z.array(z.string()).nullish(),
	max_redemptions: numeric.nullish(),
	name: z.string().nullish(),
	photo_required: flag.nullish(),
	valid_from_date: dateTime.nullish(),
	valid_from_type: z.string().nullish(),
	valid_to_date: dateTime.nullish(),
	valid_to_relative_days: numeric.nullish(),
	valid_to_type: z.string().nullish(),
});
export const responseMembershipTypesDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseMembershipTypesList = page(responseMembershipType);
export const responseEventOccurrence = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	available_status: z.string().nullish(),
	bundles: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				description: z.string().nullish(),
				group_id: z.string().nullish(),
				name: z.string().nullish(),
				price: numeric.nullish(),
				products: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							quantity: numeric.nullish(),
						}),
					)
					.nullish(),
				status: z.string().nullish(),
				ticket_types: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							quantity: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	chk: z.string().nullish(),
	currency: z.string().nullish(),
	end: dateTime.nullish(),
	event_series_id: z.string().nullish(),
	hidden: flag.nullish(),
	online_link: z.string().nullish(),
	override_id: z.string().nullish(),
	revenue: numeric.nullish(),
	sales_tax_label: z.string().nullish(),
	sales_tax_percentage: numeric.nullish(),
	sales_tax_treatment: z.string().nullish(),
	start: dateTime.nullish(),
	max_tickets_sold_per_occurrence: numeric.nullish(),
	tickets_available: flag.nullish(),
	ticket_groups: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				bundle_ids: z.array(z.string()).nullish(),
				max_per_order: numeric.nullish(),
				max_quantity: numeric.nullish(),
				min_per_order: numeric.nullish(),
				name: z.string().nullish(),
				sort_order: numeric.nullish(),
				ticket_ids: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
	ticket_types: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				description: z.string().nullish(),
				discounts: z.array(z.string()).nullish(),
				group_id: z.string().nullish(),
				has_overrides: flag.nullish(),
				hide_after: z.union([numeric, dateTime]).nullish(),
				hide_until: z.union([numeric, dateTime]).nullish(),
				hide_when_sold_out: flag.nullish(),
				max_per_order: numeric.nullish(),
				min_per_order: numeric.nullish(),
				name: z.string().nullish(),
				override_id: z.string().nullish(),
				price: numeric.nullish(),
				show_quantity_remaining: flag.nullish(),
				show_quantity_remaining_less_than: numeric.nullish(),
				status: z.string().nullish(),
				sort_order: numeric.nullish(),
				type: z.string().nullish(),
				quantity: numeric.nullish(),
				quantity_held: numeric.nullish(),
				quantity_in_baskets: numeric.nullish(),
				quantity_issued: numeric.nullish(),
				quantity_total: numeric.nullish(),
			}),
		)
		.nullish(),
	total_issued_tickets: numeric.nullish(),
	transaction_fee_fixed_amount: numeric.nullish(),
	transaction_fee_percentage: numeric.nullish(),
	unavailable: flag.nullish(),
	unavailable_status: z.string().nullish(),
	url: z.string().nullish(),
});
export const responseOccurrencesDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
	hidden: flag.nullish(),
});
export const responseOccurrencesList = page(responseEventOccurrence);
export const responseOrdersConfirmPayment = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	payment_received: flag,
});
export const responseOrder = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	buyer_details: z
		.looseObject({
			address: z
				.looseObject({
					address_1: z.string().nullish(),
					address_2: z.string().nullish(),
					address_3: z.string().nullish(),
					postal_code: z.string().nullish(),
				})
				.nullish(),
			custom_questions: z
				.array(
					z.looseObject({
						question: z.string().nullish(),
						answer: z.string().nullish(),
					}),
				)
				.nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			name: z.string().nullish(),
			phone: z.string().nullish(),
		})
		.nullish(),
	created_at: numeric.nullish(),
	currency: z
		.looseObject({
			code: z.string().nullish(),
			base_multiplier: numeric.nullish(),
		})
		.nullish(),
	event_summary: z
		.looseObject({
			id: z.string().nullish(),
			event_id: z.string().nullish(),
			event_series_id: z.string().nullish(),
			name: z.string().nullish(),
			start_date: dateTime.nullish(),
			end_date: dateTime.nullish(),
			venue: z
				.looseObject({
					country: z.string().nullish(),
					name: z.string().nullish(),
					postal_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	issued_tickets: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				add_on_id: z.string().nullish(),
				barcode: z.string().nullish(),
				barcode_url: z.string().nullish(),
				checked_in: flag.nullish(),
				created_at: numeric.nullish(),
				custom_questions: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							answer: z.string().nullish(),
						}),
					)
					.nullish(),
				description: z.string().nullish(),
				email: z.string().nullish(),
				event_id: z.string().nullish(),
				event_series_id: z.string().nullish(),
				group_ticket_barcode: z.string().nullish(),
				reference: z.string().nullish(),
				full_name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				listed_currency: z
					.looseObject({
						base_multiplier: numeric.nullish(),
						code: z.string().nullish(),
					})
					.nullish(),
				listed_price: numeric.nullish(),
				reservation: z.string().nullish(),
				status: z.string().nullish(),
				source: z.string().nullish(),
				ticket_type_id: z.string().nullish(),
				updated_at: numeric.nullish(),
				voided_at: numeric.nullish(),
				order_id: z.string().nullish(),
				qr_code_url: z.string().nullish(),
			}),
		)
		.nullish(),
	sold_products: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				event_id: z.string().nullish(),
				fulfilment: z.string().nullish(),
				fulfilment_reference_id: z.string().nullish(),
				fulfilment_reference_name: z.string().nullish(),
				order_id: z.string().nullish(),
				product_id: z.string().nullish(),
				product_name: z.string().nullish(),
				sales_channel: z.string().nullish(),
				sales_channel_reference_name: z.string().nullish(),
				status: z.string().nullish(),
				store_id: reference.nullish(),
			}),
		)
		.nullish(),
	line_items: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				description: z.string().nullish(),
				item_id: z.string().nullish(),
				quantity: numeric.nullish(),
				store_id: z.string().nullish(),
				total: numeric.nullish(),
				type: z.string().nullish(),
				value: numeric.nullish(),
			}),
		)
		.nullish(),
	marketing_opt_in: z.string().nullish(),
	meta_data: z
		.array(
			z.looseObject({ key: z.string().nullish(), value: z.string().nullish() }),
		)
		.nullish(),
	notes: z.string().nullish(),
	payment_method: z
		.looseObject({
			external_id: z.string().nullish(),
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullish(),
			instructions: z.string().nullish(),
			additional_stripe_payment_methods: z.array(z.string()).nullish(),
			paypal_pay_later_enabled: z.string().nullish(),
			min_order_value: numeric.nullish(),
			max_order_value: numeric.nullish(),
			lead_time_before_event: numeric.nullish(),
		})
		.nullish(),
	refund_amount: numeric.nullish(),
	refunded_voucher_id: reference.nullish(),
	credited_out_amount: numeric.nullish(),
	referral_tag: z.string().nullish(),
	status: z.string().nullish(),
	status_message: z.string().nullish(),
	subtotal: numeric.nullish(),
	tax: numeric.nullish(),
	tax_treatment: z.string().nullish(),
	total: numeric.nullish(),
	total_paid: numeric.nullish(),
	txn_id: z.string().nullish(),
});
export const responseOrdersList = page(responseOrder);
export const responseOrderV2 = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	buyer_details: z
		.looseObject({
			address: z
				.looseObject({
					address_1: z.string().nullish(),
					address_2: z.string().nullish(),
					address_3: z.string().nullish(),
					postal_code: z.string().nullish(),
				})
				.nullish(),
			custom_questions: z
				.array(
					z.looseObject({
						question: z.string().nullish(),
						answer: z.string().nullish(),
					}),
				)
				.nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			name: z.string().nullish(),
			phone: z.string().nullish(),
		})
		.nullish(),
	created_at: z.string().nullish(),
	currency: z
		.looseObject({
			base_multiplier: numeric.nullish(),
			code: z.string().nullish(),
			symbol: z.string().nullish(),
		})
		.nullish(),
	line_items: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: z.string().nullish(),
				booking_fee: numeric.nullish(),
				bundle_id: z.string().nullish(),
				description: z.string().nullish(),
				discount_id: z.string().nullish(),
				event_summary: z
					.looseObject({
						end_date: z.string().nullish(),
						event_id: z.string().nullish(),
						event_series_id: z.string().nullish(),
						name: z.string().nullish(),
						start_date: z.string().nullish(),
					})
					.nullish(),
				fulfilment: z.string().nullish(),
				fulfilments: z
					.array(
						z.looseObject({
							reference_id: z.string().nullish(),
							reference_name: z.string().nullish(),
						}),
					)
					.nullish(),
				item_id: z.string().nullish(),
				list_booking_fee: numeric.nullish(),
				list_price: numeric.nullish(),
				quantity: numeric.nullish(),
				store_summary: z
					.looseObject({
						name: z.string().nullish(),
						store_id: z.string().nullish(),
					})
					.nullish(),
				tax: z
					.looseObject({
						amount: numeric.nullish(),
						label: z.string().nullish(),
						rate: numeric.nullish(),
						treatment: z.string().nullish(),
					})
					.nullish(),
				total: numeric.nullish(),
				type: z.string().nullish(),
				value: numeric.nullish(),
			}),
		)
		.nullish(),
	marketing_opt_in: flag.nullish(),
	meta_data: z
		.array(
			z.looseObject({
				key: z.string().nullish(),
				// Answers can be scalars or compound values according to the ticket question.
				value: z.unknown().nullish(),
			}),
		)
		.nullish(),
	notes: z.string().nullish(),
	referral_tag: z.string().nullish(),
	status: z.string().nullish(),
	status_message: z.string().nullish(),
	total: numeric.nullish(),
	transactions: z
		.array(
			z.looseObject({
				transaction_id: z.string().nullish(),
				type: z.string().nullish(),
				amount: numeric.nullish(),
				currency: z.string().nullish(),
				payment_method: z.string().nullish(),
				pending: flag.nullish(),
				created_at: z.string().nullish(),
			}),
		)
		.nullish(),
	payment_plan: z
		.looseObject({
			status: z.string().nullish(),
			currency: z.string().nullish(),
			total: numeric.nullish(),
			amount_paid: numeric.nullish(),
			amount_outstanding: numeric.nullish(),
			instalments: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						sequence_number: numeric.nullish(),
						amount: numeric.nullish(),
						currency: z.string().nullish(),
						due_date: z.string().nullish(),
						status: z.string().nullish(),
						is_deposit: flag.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
export const responseOrdersV2List = page(responseOrderV2);
export const responseOverride = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	created_at: dateTime.nullish(),
	max_sellable_tickets: numeric.nullish(),
	name: z.string().nullish(),
	override_lines: z
		.array(
			z.looseObject({
				price: numeric.nullish(),
				quantity: numeric.nullish(),
				reference_type: z.string().nullish(),
				reference_id: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const responseOverridesList = page(responseOverride);
export const responseProduct = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	booking_fee: numeric.nullish(),
	created_at: dateTime.nullish(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	event_series_ids: z.array(z.string()).nullish(),
	image: z.string().nullish(),
	instructions: z.string().nullish(),
	issued_count: numeric.nullish(),
	issue_ticket_voucher: flag.nullish(),
	linked_to_all_event_series: flag.nullish(),
	membership_type_id: z.string().nullish(),
	name: z.string().nullish(),
	price: numeric.nullish(),
	quantity: numeric.nullish(),
	quantity_per_event_occurrence: numeric.nullish(),
	sell_in_store: flag.nullish(),
	status: z.string().nullish(),
	voucher_id: z.string().nullish(),
	updated_at: dateTime.nullish(),
});
export const responseProductsDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseProductsList = page(responseProduct);
export const responseStore = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	currency: z.string().nullish(),
	name: z.string().nullish(),
	payment_methods: z.array(z.string()).nullish(),
	products: z.array(z.string()).nullish(),
});
export const responseStoresList = page(responseStore);
export const responseTicketGroup = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	bundle_ids: z.array(z.string()).nullish(),
	max_per_order: numeric.nullish(),
	max_quantity: numeric.nullish(),
	min_per_order: numeric.nullish(),
	name: z.string().nullish(),
	sort_order: numeric.nullish(),
	ticket_ids: z.array(z.string()).nullish(),
});
export const responseTicketGroupsDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseTicketType = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	booking_fee: numeric.nullish(),
	description: z.string().nullish(),
	discounts: z.array(z.string()).nullish(),
	group_id: z.string().nullish(),
	has_overrides: flag.nullish(),
	hide_after: z.union([numeric, dateTime]).nullish(),
	hide_until: z.union([numeric, dateTime]).nullish(),
	hide_when_sold_out: flag.nullish(),
	max_per_order: numeric.nullish(),
	min_per_order: numeric.nullish(),
	name: z.string().nullish(),
	override_id: z.string().nullish(),
	price: numeric.nullish(),
	show_quantity_remaining: flag.nullish(),
	show_quantity_remaining_less_than: numeric.nullish(),
	status: z.string().nullish(),
	sort_order: numeric.nullish(),
	type: z.string().nullish(),
	quantity: numeric.nullish(),
	quantity_held: numeric.nullish(),
	quantity_in_baskets: numeric.nullish(),
	quantity_issued: numeric.nullish(),
	quantity_total: numeric.nullish(),
});
export const responseTicketTypesDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseVoucherCode = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	code: z.string().nullish(),
	expiry: dateTime.nullish(),
	used: dateTime.nullish(),
	value: numeric.nullish(),
	voucher_id: z.string().nullish(),
});
export const responseVoucherCodesList = page(responseVoucherCode);
export const responseVoucherCodesVoid = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	voided: flag,
});
export const responseVoucher = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	available_codes: numeric.nullish(),
	event_series_ids: z.array(z.string()).nullish(),
	expiry: dateTime.nullish(),
	name: z.string().nullish(),
	partial_redemption: flag.nullish(),
	total_codes: numeric.nullish(),
	usable_on_any_event: flag.nullish(),
	type: z.string().nullish(),
	value: numeric.nullish(),
});
export const responseVouchersDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseVouchersList = page(responseVoucher);
export const responseWaitlistSignupsDelete = z.looseObject({
	id: z.string().min(1),
	object: z.string().nullish(),
	deleted: flag,
});
export const responseWaitlistSignup = z.looseObject({
	object: z.string().nullish(),
	id: z.string().min(1),
	event_id: z.string().nullish(),
	email: z.string().nullish(),
	notified_date: dateTime.nullish(),
	created_at: dateTime.nullish(),
});
export const responseWaitlistSignupsList = page(responseWaitlistSignup);
