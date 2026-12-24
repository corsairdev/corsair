import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// A linked record comes as its ID, or in full when expand names it.
const linked = z.looseObject({ id: identifier.nullish() });
// These act on every record the filter matches. An empty one could match them all, so it is refused.
const filter = z
	.record(z.string(), z.json())
	.refine(
		(v) => Object.keys(v).length > 0,
		'Give at least one filter, such as ids',
	);
const outAttendanceRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	customer: z.union([numeric.nullable(), linked]).nullish(),
	event: z.union([numeric, linked]).nullish(),
	status: z.string().nullish(),
	customer_membership: z.union([numeric, linked]).nullish(),
	booking_source: z
		.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
		.nullish(),
	gympass_booking: linked.nullish(),
	waitlist_spot: linked.nullish(),
});
const outIntervalsRequest = z.looseObject({
	start: z.string().nullish(),
	end: z.string().nullish(),
});
const outAvailabilityScheduleOfferingType = z.looseObject({
	offering_type: z.union([numeric, linked]).nullish(),
	availability_schedule: z
		.union([
			numeric,
			z.union([
				z.looseObject({
					name: z.string().nullish(),
					venue: numeric.nullish(),
					default_monday: z.array(outIntervalsRequest).nullish(),
					default_tuesday: z.array(outIntervalsRequest).nullish(),
					default_wednesday: z.array(outIntervalsRequest).nullish(),
					default_thursday: z.array(outIntervalsRequest).nullish(),
					default_friday: z.array(outIntervalsRequest).nullish(),
					default_saturday: z.array(outIntervalsRequest).nullish(),
					default_sunday: z.array(outIntervalsRequest).nullish(),
					schedule_type: z.string().nullish(),
				}),
				z.looseObject({
					name: z.string().nullish(),
					venue: numeric.nullish(),
					default_monday: z.array(outIntervalsRequest).nullish(),
					default_tuesday: z.array(outIntervalsRequest).nullish(),
					default_wednesday: z.array(outIntervalsRequest).nullish(),
					default_thursday: z.array(outIntervalsRequest).nullish(),
					default_friday: z.array(outIntervalsRequest).nullish(),
					default_saturday: z.array(outIntervalsRequest).nullish(),
					default_sunday: z.array(outIntervalsRequest).nullish(),
					schedule_type: z.string().nullish(),
					instructor: numeric.nullish(),
				}),
			]),
		])
		.nullish(),
	venue_rooms: z.union([z.array(numeric), z.array(linked)]).nullish(),
});
const outVenueRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	address: z.string().nullish(),
	physical_address: z
		.looseObject({
			street: z.string().nullish(),
			street_secondary: z.string().nullish(),
			city: z.string().nullish(),
			region: z.string().nullish(),
			postal_code: z.string().nullish(),
			country: z.string().nullish(),
			lat: numeric.nullish(),
			lng: numeric.nullish(),
		})
		.nullish(),
	timezone: z.string().nullish(),
	video_url: z.string().nullish(),
	zoom_user: numeric.nullish(),
	venue_type: z.string().nullish(),
	venue_rooms: z.union([z.string(), z.array(linked)]).nullish(),
	lat: numeric.nullish(),
	lng: numeric.nullish(),
	archived: z.boolean().nullish(),
	is_online: z.boolean().nullish(),
	video_url_type: z.string().nullish(),
});
const outIntervals = z.looseObject({
	start: z.string().nullish(),
	end: z.string().nullish(),
});
const outAppointmentSettingsRead = z.looseObject({
	duration: numeric.nullish(),
	buffer_before: numeric.nullish(),
	buffer_after: numeric.nullish(),
	start_time_increments: z.json().nullish(),
	default_venue: numeric.nullish(),
	default_venue_rooms: z.array(numeric).nullish(),
});
const outRoomRentalSettingsRead = z.looseObject({
	duration: numeric.nullish(),
	buffer_before: numeric.nullish(),
	buffer_after: numeric.nullish(),
	start_time_increments: z.json().nullish(),
	room_uniformity: z.boolean().nullish(),
});
const outOfferingTypeRead = z.looseObject({
	allows_dropins: z.boolean().nullish(),
	appointment_settings: z
		.union([
			outAppointmentSettingsRead,
			z.looseObject({
				duration: numeric.nullish(),
				buffer_before: numeric.nullish(),
				buffer_after: numeric.nullish(),
				start_time_increments: z.json().nullish(),
				default_venue: numeric.nullish(),
				default_venue_rooms: z.array(numeric).nullish(),
			}),
		])
		.nullish(),
	background_color: z.string().nullish(),
	cancellation_notice_interval: numeric.nullish(),
	category: z.union([numeric.nullable(), linked]).nullish(),
	color: z.string().nullish(),
	customer_visibility: z.string().nullish(),
	description: z.string().nullish(),
	dropin_price: z.string().nullish(),
	has_active_schedules: z.boolean().nullish(),
	has_pricing: z.boolean().nullish(),
	id: identifier.nullish(),
	image: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	instructors: z.union([z.string(), z.array(linked)]).nullish(),
	is_draft: z.boolean().nullish(),
	max_allowed_age: numeric.nullish(),
	memberships_count: numeric.nullish(),
	memberships_summary_description: z.string().nullish(),
	min_allowed_age: numeric.nullish(),
	name: z.string().nullish(),
	object: z.json().nullish(),
	order: numeric.nullish(),
	registrations_close_interval: numeric.nullish(),
	registrations_open_interval: numeric.nullish(),
	room_rental_settings: z
		.union([
			outRoomRentalSettingsRead,
			z.looseObject({
				duration: numeric.nullish(),
				buffer_before: numeric.nullish(),
				buffer_after: numeric.nullish(),
				start_time_increments: z.json().nullish(),
				room_uniformity: z.boolean().nullish(),
			}),
		])
		.nullish(),
	schedule_type: z.string().nullish(),
	status: z.string().nullish(),
	waitlist_max: numeric.nullish(),
	availability_schedule_offering_types: z
		.array(outAvailabilityScheduleOfferingType)
		.nullish(),
	memberships: z.array(linked).nullish(),
	registration_timelines: z.array(linked).nullish(),
});
const outICalendarLinks = z.looseObject({
	link: z.string().nullish(),
	webcal_url: z.string().nullish(),
	integrations: z.array(z.json()).nullish(),
});
const outInstructor = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	picture_url: z.string().nullish(),
	description: z.string().nullish(),
	is_active: z.boolean().nullish(),
	permissions: z
		.looseObject({
			email_notifications: z.boolean().nullish(),
			revenue: z.boolean().nullish(),
			attendances: z.boolean().nullish(),
			super_admin: z.boolean().nullish(),
			customers: z.boolean().nullish(),
			discount_codes: z.boolean().nullish(),
			manage_events: z.boolean().nullish(),
			store: z.boolean().nullish(),
			developer: z.boolean().nullish(),
			customer_payments: z.boolean().nullish(),
			instructor_attendances: z.boolean().nullish(),
			instructor_manage_events: z.boolean().nullish(),
			pos: z.boolean().nullish(),
			crm_all_customer_records: z.boolean().nullish(),
			crm_own_customer_records: z.boolean().nullish(),
			crm_lifecycle_status_admin: z.boolean().nullish(),
			perform_by_boxmate: z.boolean().nullish(),
			marketing_suite: z.boolean().nullish(),
			on_demand: z.boolean().nullish(),
			kiosk: z.boolean().nullish(),
		})
		.nullish(),
	staff: numeric.nullish(),
	availability_schedules: z.array(linked).nullish(),
	icalendar_links: outICalendarLinks.nullish(),
});
const inIntervalsRequest = z.strictObject({
	start: z.string(),
	end: z.string(),
});
const outBusinessClosure = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	closure_date: z.string().nullish(),
});
const outFeeLineItem = z.looseObject({
	amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	purchase_fee: linked.nullish(),
});
const outUniversalCheckoutRead = z.looseObject({
	checkout_items: z
		.array(
			z.union([
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					event: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					membership: numeric.nullish(),
					plan: numeric.nullish(),
					downgrade_from_customer_membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					store_product_variant: numeric.nullish(),
					store_order_item: numeric.nullish(),
					store_order: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					membership: numeric.nullish(),
					renew_from_customer_membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					appointment_slot: z.string().nullish(),
					event: numeric.nullish(),
					customer_membership: numeric.nullish(),
					customer_membership_checkout_item: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					room_rental_slot: z.string().nullish(),
					event: numeric.nullish(),
					customer_membership: numeric.nullish(),
					customer_membership_checkout_item: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					room_rental_slot: z.string().nullish(),
					event: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					event: numeric.nullish(),
					customer_membership_checkout_item: z.string().nullish(),
					customer_membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					course_date: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					course_date_series: numeric.nullish(),
					customer_membership_checkout_item: z.string().nullish(),
					customer_membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					membership: numeric.nullish(),
					plan: numeric.nullish(),
					renew_from_customer_membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					joining_fee: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					recipient: numeric.nullish(),
					recipient_email: z.string().nullish(),
					recipient_name: z.string().nullish(),
					deliver_on_date: z.string().nullish(),
					personal_message: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					appointment_slot: z.string().nullish(),
					event: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					membership: numeric.nullish(),
					plan: numeric.nullish(),
					upgrade_from_customer_membership: numeric.nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					item_type: z.string().nullish(),
					quantity: numeric.nullish(),
					unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_unit_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					standard_recurring_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					total_price: z
						.looseObject({
							decimal: numeric.nullish(),
							string: z.string().nullish(),
							iso_currency_code: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							currency_symbol_position: z.string().nullish(),
						})
						.nullish(),
					associated_checkout_items: z.array(linked).nullish(),
					description: z.string().nullish(),
					course_date_series: numeric.nullish(),
				}),
			]),
		)
		.nullish(),
	checkout_url: z.string().nullish(),
	created_at: z.string().nullish(),
	customer: z.union([numeric, linked]).nullish(),
	discount_code: z.string().nullish(),
	id: identifier.nullish(),
	origin: z.string().nullish(),
	status: z.string().nullish(),
	return_to: z.string().nullish(),
	use_account_credit: z.boolean().nullish(),
	fee_line_items: z.array(outFeeLineItem).nullish(),
});
const inUniversalCheckoutWriteRequest = z.strictObject({
	customer: z.number().int().optional(),
	discount_code: z.string().nullable().optional(),
	return_to: z.string().nullable().optional(),
	use_account_credit: z.boolean().optional(),
});
const outContent = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	collection: numeric.nullish(),
	thumbnail: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	instructors: z.array(linked).nullish(),
	tags: z.array(linked).nullish(),
	is_favorited_by_active_customer: z.boolean().nullish(),
});
const outContentThumbnail = z.looseObject({
	url: z.string().nullish(),
	original_width: numeric.nullish(),
	original_height: numeric.nullish(),
});
const outContentCollection = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	order: numeric.nullish(),
	thumbnail: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	content_count: numeric.nullish(),
	memberships: z.array(linked).nullish(),
	active_customer_has_access: z.boolean().nullish(),
	content_thumbnail: outContentThumbnail.nullish(),
});
const outContentFilter = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	order: numeric.nullish(),
	tags: z.array(linked).nullish(),
});
const outCourseSeriesRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	course: numeric.nullish(),
	session_count: numeric.nullish(),
	max_occupancy: numeric.nullish(),
	attending_count: numeric.nullish(),
	spots_remaining: numeric.nullish(),
	is_full: z.boolean().nullish(),
	course_sessions: z.union([z.string(), z.array(linked)]).nullish(),
});
const outCourseSessionRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	status: z.string().nullish(),
	attending_count: numeric.nullish(),
	max_occupancy: numeric.nullish(),
	venue: z.union([numeric, linked]).nullish(),
	instructors: z.union([z.string(), z.array(linked)]).nullish(),
	course: z.union([numeric, linked]).nullish(),
	series: z.union([numeric, linked]).nullish(),
	session_number: numeric.nullish(),
	session_total: numeric.nullish(),
	customer_url: z.string().nullish(),
	provider_url: z.string().nullish(),
});
const outCourseRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	offering_type: z.union([numeric, linked]).nullish(),
	published: z.boolean().nullish(),
	image: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	status: z.string().nullish(),
	starts_on: z.string().nullish(),
	ends_on: z.string().nullish(),
	timeframe: z.string().nullish(),
	category: z
		.looseObject({
			id: identifier.nullish(),
			object: z.json().nullish(),
			name: z.string().nullish(),
			image: z
				.looseObject({
					id: identifier.nullish(),
					url: z.string().nullish(),
					original_width: numeric.nullish(),
					original_height: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	allow_single_session_registrations: z.boolean().nullish(),
	allow_changing_sessions_after_purchase: z.boolean().nullish(),
	allow_registration_after_start: z.boolean().nullish(),
	full_course_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	session_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	has_member_pricing: z.boolean().nullish(),
	max_occupancy: numeric.nullish(),
	attending_count: numeric.nullish(),
	spots_remaining: numeric.nullish(),
	is_full: z.boolean().nullish(),
	registered_customers: z.array(linked).nullish(),
	course_sessions: z.union([z.string(), z.array(linked)]).nullish(),
	course_series: z.union([z.string(), z.array(linked)]).nullish(),
});
const outCRMBulkStatusEvaluation = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	status: z.string().nullish(),
	dispatch_at: z.string().nullish(),
	status_updated_at: z.string().nullish(),
	items_total: numeric.nullish(),
	items_completed: numeric.nullish(),
	override_locked_status: z.boolean().nullish(),
});
const outFilterCriteria = z.looseObject({
	query: z.string().nullish(),
	ids: z.array(identifier).nullish(),
	status: z.array(z.string()).nullish(),
	lead_source: z.array(numeric).nullish(),
	is_claimed: z.boolean().nullish(),
	active_memberships: z.array(numeric).nullish(),
	has_active_membership: z.boolean().nullish(),
	has_open_issues: z.boolean().nullish(),
	assigned_staff: z.array(numeric).nullish(),
	created_at_lte: z.string().nullish(),
	created_at_gte: z.string().nullish(),
	date_of_birth_lte: z.string().nullish(),
	date_of_birth_gte: z.string().nullish(),
	registration_blocked: z.boolean().nullish(),
	has_account_credit: z.boolean().nullish(),
	has_failed_payments: z.boolean().nullish(),
	total_spend_amount_gte: numeric.nullish(),
	total_spend_amount_lte: numeric.nullish(),
	last_payment_amount_gte: numeric.nullish(),
	last_payment_amount_lte: numeric.nullish(),
	registered_and_attended_count_gte: numeric.nullish(),
	registered_and_attended_count_lte: numeric.nullish(),
	next_registration_starts_at_gte: z.string().nullish(),
	next_registration_starts_at_lte: z.string().nullish(),
	last_registration_starts_at_gte: z.string().nullish(),
	last_registration_starts_at_lte: z.string().nullish(),
	last_broadcast_at_gte: z.string().nullish(),
	last_broadcast_at_lte: z.string().nullish(),
});
const outCustomerSegmentRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	segment_type: numeric.nullish(),
	query: outFilterCriteria.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inFilterCriteriaRequest = z.strictObject({
	query: z.string().optional(),
	ids: z.array(identifier).optional(),
	status: z.array(z.string()).optional(),
	lead_source: z.array(z.number().int()).optional(),
	is_claimed: z.boolean().nullable().optional(),
	active_memberships: z.array(z.number().int()).optional(),
	has_active_membership: z.boolean().optional(),
	has_open_issues: z.boolean().optional(),
	assigned_staff: z.array(z.number().int()).optional(),
	created_at_lte: z.string().optional(),
	created_at_gte: z.string().optional(),
	date_of_birth_lte: z.string().optional(),
	date_of_birth_gte: z.string().optional(),
	registration_blocked: z.boolean().optional(),
	has_account_credit: z.boolean().optional(),
	has_failed_payments: z.boolean().optional(),
	total_spend_amount_gte: z.number().optional(),
	total_spend_amount_lte: z.number().optional(),
	last_payment_amount_gte: z.number().optional(),
	last_payment_amount_lte: z.number().optional(),
	registered_and_attended_count_gte: z.number().int().optional(),
	registered_and_attended_count_lte: z.number().int().optional(),
	next_registration_starts_at_gte: z.string().optional(),
	next_registration_starts_at_lte: z.string().optional(),
	last_registration_starts_at_gte: z.string().optional(),
	last_registration_starts_at_lte: z.string().optional(),
	last_broadcast_at_gte: z.string().optional(),
	last_broadcast_at_lte: z.string().optional(),
});
const inCustomerSegmentCreateRequest = z.strictObject({
	name: z.string(),
	segment_type: z.union([z.literal(1), z.literal(2)]),
	query: inFilterCriteriaRequest,
});
const inPatchedCustomerSegmentUpdateRequest = z.strictObject({
	name: z.string().optional(),
});
const outCRMInteractionRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	customer: numeric.nullish(),
	logged_by: numeric.nullish(),
	interaction_type: z.string().nullish(),
	call_outcome: z.string().nullish(),
	note: z.string().nullish(),
	created_at: z.string().nullish(),
});
const inCRMInteractionWriteRequest = z.strictObject({
	customer: z.number().int(),
	interaction_type: z.enum(['Call', 'Contacted', 'Email', 'Meeting']),
	call_outcome: z
		.enum(['Connected', 'No Answer', 'Voicemail'])
		.nullable()
		.optional(),
	note: z.string().optional(),
});
const outLeadForm = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	uuid: identifier.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	lead_source: z.union([numeric.nullable(), linked]).nullish(),
	redirect_url: z.string().nullish(),
	send_invite_email: z.boolean().nullish(),
});
const inLeadFormCustomerFieldRequest = z.strictObject({
	customer_field: z.number().int(),
});
const inLeadFormRequest = z.strictObject({
	name: z.string(),
	description: z.string().nullable().optional(),
	lead_source: z.number().int().nullable().optional(),
	redirect_url: z.string().nullable().optional(),
	send_invite_email: z.boolean().optional(),
	customer_fields: z.array(inLeadFormCustomerFieldRequest).optional(),
});
const inPatchedLeadFormRequest = z.strictObject({
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	lead_source: z.number().int().nullable().optional(),
	redirect_url: z.string().nullable().optional(),
	send_invite_email: z.boolean().optional(),
	customer_fields: z.array(inLeadFormCustomerFieldRequest).optional(),
});
const outLeadSource = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	archived: z.boolean().nullish(),
});
const inLeadSourceRequest = z.strictObject({
	name: z.string(),
	slug: z.string().nullable().optional(),
	archived: z.boolean().optional(),
});
const inPatchedLeadSourceRequest = z.strictObject({
	name: z.string().optional(),
	slug: z.string().nullable().optional(),
	archived: z.boolean().optional(),
});
const outCRMStatusChange = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	customer: z.union([numeric, linked]).nullish(),
	new_status: z.string().nullish(),
	old_status: z.string().nullish(),
	changed_by: numeric.nullish(),
	created_at: z.string().nullish(),
});
const outCRMStatusRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	color: z.string().nullish(),
	enabled: z.boolean().nullish(),
	condition_match_type: z.string().nullish(),
	precedence: numeric.nullish(),
	updated_at: z.string().nullish(),
	triggered_bulk_evaluation: numeric.nullish(),
	conditions: z
		.array(
			z.union([
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
					include_unconfirmed: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
					last_n_days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
					last_n_days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
					include_unconfirmed: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
					last_n_days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					days: numeric.nullish(),
					in_status: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					days: numeric.nullish(),
					include_unconfirmed: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					is_claimed: z.boolean().nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
					memberships: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
					memberships: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					lead_sources: z.array(numeric).nullish(),
				}),
			]),
		)
		.nullish(),
});
const inCRMStatusWriteRequest = z.strictObject({
	name: z.string(),
	enabled: z.boolean(),
	color: z.string(),
	condition_match_type: z.enum(['all', 'any']),
	conditions: z.array(
		z.union([
			z.strictObject({
				condition_type: z.enum(['attendance_penalty_exists']),
				exists: z.boolean().optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['recurring_membership_payment_failure_count']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				count: z.number().int(),
			}),
			z.strictObject({
				condition_type: z.enum(['attendance_exists']),
				exists: z.boolean().optional(),
				include_unconfirmed: z.boolean().nullable().optional(),
				offering_types: z.array(z.number().int()).optional(),
				last_n_days: z.number().int().nullable().optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['no_show_count']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				count: z.number().int(),
				last_n_days: z.number().int().nullable().optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['attendance_count']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				count: z.number().int(),
				include_unconfirmed: z.boolean().nullable().optional(),
				offering_types: z.array(z.number().int()).optional(),
				last_n_days: z.number().int().nullable().optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['days_since_signup']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				days: z.number().int(),
			}),
			z.strictObject({
				condition_type: z.enum(['days_in_status']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				days: z.number().int(),
				in_status: z.number().int(),
			}),
			z.strictObject({
				condition_type: z.enum(['customer_registration_block_exists']),
				exists: z.boolean().optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['days_since_last_attendance']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				days: z.number().int(),
				include_unconfirmed: z.boolean().nullable().optional(),
				offering_types: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['account_claimed']),
				operator: z.enum(['equals', 'not_equals']),
				is_claimed: z.boolean(),
			}),
			z.strictObject({
				condition_type: z.enum(['remaining_pack_uses_count']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				count: z.number().int(),
				memberships: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['late_cancel_count']),
				operator: z.enum(['gt', 'lt', 'gte', 'lte']),
				count: z.number().int(),
				last_n_days: z.number().int().nullable().optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['customer_membership_hold_exists']),
				exists: z.boolean().optional(),
				memberships: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['has_upcoming_registration']),
				exists: z.boolean().optional(),
				offering_types: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['cancelled_customer_membership_exists']),
				exists: z.boolean().optional(),
				memberships: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['completed_membership_pack_exists']),
				exists: z.boolean().optional(),
				memberships: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['active_customer_membership_exists']),
				exists: z.boolean().optional(),
				memberships: z.array(z.number().int()).optional(),
			}),
			z.strictObject({
				condition_type: z.enum(['lead_source']),
				lead_sources: z.array(z.number().int()),
			}),
		]),
	),
	apply_to_existing_customers: z.boolean().optional(),
	override_locked_status: z.boolean().optional(),
});
const outEmailTemplate = z.looseObject({
	subject: z.string().nullish(),
	body: z.string().nullish(),
});
const inEmailTemplateRequest = z.strictObject({
	subject: z.string(),
	body: z.string(),
});
const outCRMWorkflowRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	trigger: z.string().nullish(),
});
const inCRMWorkflowCreateRequest = z.strictObject({
	name: z.string().nullable().optional(),
	trigger: z.enum(['lead_form.submitted', 'customer_status.changed']),
});
const inPatchedCRMWorkflowUpdateRequest = z.strictObject({
	name: z.string().nullable().optional(),
});
const outFieldChoice = z.looseObject({
	value: z.string().nullish(),
	label: z.string().nullish(),
	order: numeric.nullish(),
	created_at: z.string().nullish(),
});
const outCustomerField = z.looseObject({
	id: identifier.nullish(),
	created_at: z.string().nullish(),
	object: z.json().nullish(),
	label: z.string().nullish(),
	full_text: z.string().nullish(),
	type: z.string().nullish(),
	key: z.string().nullish(),
	explanation_required_condition: z.string().nullish(),
	choices: z.array(outFieldChoice).nullish(),
	is_required: z.boolean().nullish(),
	is_visible_to_all_staff: z.boolean().nullish(),
	show_on_customer_profile: z.boolean().nullish(),
	show_on_new_customer_form: z.boolean().nullish(),
	system_use: z.string().nullish(),
	forms: z.union([z.string(), z.array(linked)]).nullish(),
	is_deletable: z.boolean().nullish(),
});
const outReadValue = z.looseObject({
	answer: z.boolean().nullish(),
	explanation: z.string().nullish(),
});
const outValueRead = z.looseObject({
	address_line1: z.string().nullish(),
	address_line2: z.string().nullish(),
	city: z.string().nullish(),
	region: z.string().nullish(),
	postcode: z.string().nullish(),
	country: z.string().nullish(),
});
const inFieldChoiceRequest = z.strictObject({
	value: z.string(),
	order: z.number().int(),
});
const inCustomerFieldCreateUpdateRequest = z.strictObject({
	label: z.string().optional(),
	full_text: z.string().optional(),
	type: z.enum([
		'short_text',
		'long_text',
		'boolean',
		'date',
		'datetime',
		'integer',
		'decimal',
		'choice',
		'multiple_choice',
		'address',
		'phone_number',
	]),
	explanation_required_condition: z
		.enum(['always', 'never', 'optional', 'if_true', 'if_false'])
		.optional(),
	choices: z.array(inFieldChoiceRequest).optional(),
	forms: z.array(z.number().int()).optional(),
	is_required: z.boolean().optional(),
	is_visible_to_all_staff: z.boolean().nullable().optional(),
	show_on_customer_profile: z.boolean().optional(),
	show_on_new_customer_form: z.boolean().optional(),
});
const inPatchedCustomerFieldCreateUpdateRequest = z.strictObject({
	label: z.string().optional(),
	full_text: z.string().optional(),
	type: z
		.enum([
			'short_text',
			'long_text',
			'boolean',
			'date',
			'datetime',
			'integer',
			'decimal',
			'choice',
			'multiple_choice',
			'address',
			'phone_number',
		])
		.optional(),
	explanation_required_condition: z
		.enum(['always', 'never', 'optional', 'if_true', 'if_false'])
		.optional(),
	choices: z.array(inFieldChoiceRequest).optional(),
	forms: z.array(z.number().int()).optional(),
	is_required: z.boolean().optional(),
	is_visible_to_all_staff: z.boolean().nullable().optional(),
	show_on_customer_profile: z.boolean().optional(),
	show_on_new_customer_form: z.boolean().optional(),
});
const outCustomerFormSubmission = z.looseObject({
	id: identifier.nullish(),
	latest_values: z
		.array(
			z.union([
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: z.string().nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: outReadValue.nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: numeric.nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: outValueRead.nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: z.array(z.string()).nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
			]),
		)
		.nullish(),
	customer: z.union([numeric, linked]).nullish(),
	created_at: z.string().nullish(),
	form: numeric.nullish(),
});
const inValueWriteRequest = z.strictObject({
	answer: z.boolean(),
	explanation: z.string().nullable().optional(),
});
const inCustomerFormSubmissionRequest = z.strictObject({
	values: z.array(
		z.union([
			z.strictObject({
				field: z.number().int(),
				customer: z.number().int(),
				value: inValueWriteRequest,
			}),
			z.strictObject({
				field: z.number().int(),
				customer: z.number().int(),
				value: z.string(),
			}),
			z.strictObject({
				value: z.string().optional(),
				field: z.number().int().optional(),
				customer: z.number().int().optional(),
			}),
			z.strictObject({
				field: z.number().int(),
				customer: z.number().int(),
				value: z.number().int(),
			}),
			z.strictObject({
				value: z.array(z.string()).optional(),
				field: z.number().int().optional(),
				customer: z.number().int().optional(),
			}),
		]),
	),
	customer: z.number().int(),
	form: z.number().int(),
});
const outCustomerFormRead = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	order: numeric.nullish(),
	offering_types_applies_to: z.string().nullish(),
	offering_types: z.union([z.string(), z.array(linked)]).nullish(),
	memberships_applies_to: z.string().nullish(),
	memberships: z.union([z.string(), z.array(linked)]).nullish(),
	timing_mode: z.string().nullish(),
	submissions_expire_after: z.string().nullish(),
	force_stale_updates: z.boolean().nullish(),
	is_deletable: z.boolean().nullish(),
	fields: z.union([z.string(), z.array(linked)]).nullish(),
	offering_type_settings: z.array(linked).nullish(),
	membership_settings: z.array(linked).nullish(),
	stale_submissions_count: numeric.nullish(),
});
const inFormOfferingTypeSettingRequest = z.strictObject({
	offering_type: z.number().int(),
	timing: z.enum(['before', 'after']),
});
const inFormMembershipSettingRequest = z.strictObject({
	membership: z.number().int(),
	timing: z.enum(['before', 'after']),
});
const inCustomerFormCreateUpdateRequest = z.strictObject({
	name: z.string(),
	order: z.number().int().optional(),
	offering_types_applies_to: z
		.enum(['all', 'only', 'all_except', 'none'])
		.optional(),
	offering_types: z.array(z.number().int()).optional(),
	memberships_applies_to: z
		.enum(['all', 'only', 'all_except', 'none'])
		.optional(),
	memberships: z.array(z.number().int()).optional(),
	timing_mode: z.enum(['before', 'after', 'custom']).optional(),
	offering_type_settings: z.array(inFormOfferingTypeSettingRequest).optional(),
	membership_settings: z.array(inFormMembershipSettingRequest).optional(),
	submissions_expire_after: z.string().nullable().optional(),
	force_stale_updates: z.boolean().nullable().optional(),
	fields: z.array(z.number().int()).optional(),
});
const outCustomerFormCreateUpdate = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: z.string().nullish(),
	order: numeric.nullish(),
	offering_types_applies_to: z.string().nullish(),
	offering_types: z.array(numeric).nullish(),
	memberships_applies_to: z.string().nullish(),
	memberships: z.array(numeric).nullish(),
	timing_mode: z.string().nullish(),
	offering_type_settings: z.array(linked).nullish(),
	membership_settings: z.array(linked).nullish(),
	submissions_expire_after: z.string().nullish(),
	force_stale_updates: z.boolean().nullish(),
	fields: z.array(numeric).nullish(),
});
const inPatchedCustomerFormCreateUpdateRequest = z.strictObject({
	name: z.string().optional(),
	order: z.number().int().optional(),
	offering_types_applies_to: z
		.enum(['all', 'only', 'all_except', 'none'])
		.optional(),
	offering_types: z.array(z.number().int()).optional(),
	memberships_applies_to: z
		.enum(['all', 'only', 'all_except', 'none'])
		.optional(),
	memberships: z.array(z.number().int()).optional(),
	timing_mode: z.enum(['before', 'after', 'custom']).optional(),
	offering_type_settings: z.array(inFormOfferingTypeSettingRequest).optional(),
	membership_settings: z.array(inFormMembershipSettingRequest).optional(),
	submissions_expire_after: z.string().nullable().optional(),
	force_stale_updates: z.boolean().nullable().optional(),
	fields: z.array(z.number().int()).optional(),
});
const outProviderCaseType = z.looseObject({ name: z.string().nullish() });
const outCustomerIssueRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	customer: numeric.nullish(),
	status: z
		.union([numeric, z.looseObject({ importance: z.string().nullish() })])
		.nullish(),
	case_type: outProviderCaseType.nullish(),
});
const outCustomerMembershipHold = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	customer_membership: z.union([numeric, linked]).nullish(),
	active: z.boolean().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	days_to_add: numeric.nullish(),
	prorate_usage: z.boolean().nullish(),
});
const outUsageSummary = z.looseObject({
	is_unlimited: z.boolean().nullish(),
	max_uses: numeric.nullish(),
	used_count: numeric.nullish(),
	remaining_count: numeric.nullish(),
});
const outCancellationPreview = z.looseObject({
	cancel_end_date: z.string().nullish(),
	end_date_reason: z.string().nullish(),
	commitment_end_date: z.string().nullish(),
	commitment_length: numeric.nullish(),
	commitment_unit: z.string().nullish(),
	payments_due_before_end: z
		.looseObject({
			count: numeric.nullish(),
			total: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			account_credit: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	older_debt: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
});
const outCoolingOffRead = z.looseObject({
	is_open: z.boolean().nullish(),
	window_ends_on: z.string().nullish(),
	refund_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	kept_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	joining_fee_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	owed_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	uncollected_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	hold_credit_removed: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	is_full_refund: z.boolean().nullish(),
	refund_timing: z.string().nullish(),
	refund_state: z.string().nullish(),
	window_kind: z.string().nullish(),
	commitment_length: numeric.nullish(),
	commitment_unit: z.string().nullish(),
	used_count: numeric.nullish(),
	used_unit: z.string().nullish(),
	payment_failed: z.boolean().nullish(),
	owed_unit: z.string().nullish(),
	older_debt_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	hold_credit_spent: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	account_credit_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	nothing_paid: z.boolean().nullish(),
});
const outCustomerMembershipRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	start_date: z.string().nullish(),
	expiration_date: z.string().nullish(),
	renewal_date: z.string().nullish(),
	status: z.string().nullish(),
	membership: z.union([numeric, linked]).nullish(),
	customer: z.union([numeric, linked]).nullish(),
	discount_code: z.union([numeric, linked]).nullish(),
	billed_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	active_hold: z.union([numeric, linked]).nullish(),
	payment_subscription: z.union([numeric, linked]).nullish(),
	discount_code_makes_free_forever: z.string().nullish(),
	can_cancel_before_start: z.boolean().nullish(),
	is_set_for_cancellation: z.string().nullish(),
	cancellation_reason: z.string().nullish(),
	renew_from: numeric.nullish(),
	cancellation_notice_days: numeric.nullish(),
	customer_can_cancel_online: z.boolean().nullish(),
	cancellation_gate_applies: z.boolean().nullish(),
	expiration_date_is_fixed_term_end: z.boolean().nullish(),
	next_billing_date: z.string().nullish(),
	shared_with: z.array(linked).nullish(),
	usage_summary: outUsageSummary.nullish(),
	cancellation_preview: outCancellationPreview.nullish(),
	plan_change_options: z
		.array(
			z.looseObject({
				plan: numeric.nullish(),
				membership: numeric.nullish(),
				name: z.string().nullish(),
				price: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				price_with_period: z.string().nullish(),
				billing_period_length: numeric.nullish(),
				direction: z.string().nullish(),
				price_delta: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				price_delta_period: z.string().nullish(),
				effective_date: z.string().nullish(),
				is_prorated: z.boolean().nullish(),
				cancellation_notice_days: numeric.nullish(),
				committed_billing_periods: numeric.nullish(),
				commitment_expiration_scheme: z.string().nullish(),
				customer_can_cancel_online: z.boolean().nullish(),
			}),
		)
		.nullish(),
	cooling_off: outCoolingOffRead.nullish(),
});
const inCustomerMembershipCreateRequest = z.strictObject({
	customer: z.number().int(),
	membership: z.number().int(),
	start_date: z.string().optional(),
	payment_plan: z.number().int().optional(),
});
const outCustomerRegistrationBlockRead = z.looseObject({
	id: identifier.nullish(),
	customer: numeric.nullish(),
	is_active: z.boolean().nullish(),
	created_at: z.string().nullish(),
	deactivated_at: z.string().nullish(),
});
const outDiscountCodeApplicabilityRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	allow_use: z.boolean().nullish(),
	item: z.string().nullish(),
	discount_code: numeric.nullish(),
});
const inDiscountApplicableItemWriteFieldRequest = z.strictObject({
	id: identifier,
	type: z.enum([
		'store_product',
		'offering_type',
		'membership',
		'event',
		'course',
	]),
});
const inDiscountCodeApplicabilityWriteRequest = z.strictObject({
	discount_code: z.number().int(),
	allow_use: z.boolean().optional(),
	item: inDiscountApplicableItemWriteFieldRequest,
});
const inPatchedDiscountCodeApplicabilityWriteRequest = z.strictObject({
	discount_code: z.number().int().optional(),
	allow_use: z.boolean().optional(),
	item: inDiscountApplicableItemWriteFieldRequest.optional(),
});
const outDiscountCodeGroupRead = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
});
const outDiscountCodeRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	code: z.string().nullish(),
	status: z.string().nullish(),
	uses: numeric.nullish(),
	allowed_uses: numeric.nullish(),
	allowed_uses_per_customer: numeric.nullish(),
	discount_type: z.string().nullish(),
	discount_amount: z.union([z.record(z.string(), z.json()), numeric]).nullish(),
	usable_start_date: z.string().nullish(),
	usable_end_date: z.string().nullish(),
	usable_purchase_types: z.array(z.string()).nullish(),
	usable_by_new_customers_only: z.boolean().nullish(),
	usable_by_default_for_purchase_types: z.boolean().nullish(),
	applicable_billing_cycles: numeric.nullish(),
	group: linked.nullish(),
});
const inDiscountCodeCreateRequest = z.strictObject({
	name: z.string(),
	allowed_uses: z.number().int().nullable(),
	allowed_uses_per_customer: z.number().int().nullable(),
	discount_type: z.enum(['flat', 'percent']),
	discount_amount: z.string(),
	usable_start_date: z.string().nullable().optional(),
	usable_end_date: z.string().nullable().optional(),
	usable_purchase_types: z.array(
		z.enum(['event', 'course', 'membership', 'store', 'joining_fee']),
	),
	usable_by_new_customers_only: z.boolean(),
	usable_by_default_for_purchase_types: z.boolean(),
	applicable_billing_cycles: z.number().int(),
	code: z.string(),
});
const inPatchedDiscountUpdateUpdateRequest = z.strictObject({
	name: z.string().optional(),
	allowed_uses: z.number().int().nullable().optional(),
	allowed_uses_per_customer: z.number().int().nullable().optional(),
	discount_type: z.enum(['flat', 'percent']).optional(),
	discount_amount: z.string().optional(),
	usable_start_date: z.string().nullable().optional(),
	usable_end_date: z.string().nullable().optional(),
	usable_purchase_types: z
		.array(z.enum(['event', 'course', 'membership', 'store', 'joining_fee']))
		.optional(),
	usable_by_new_customers_only: z.boolean().optional(),
	usable_by_default_for_purchase_types: z.boolean().optional(),
	applicable_billing_cycles: z.number().int().optional(),
	status: z.enum(['inactive', 'active']).optional(),
});
const outActiveRegistrationStatus = z.looseObject({
	suggested_action: z.string().nullish(),
	current_status: z.string().nullish(),
	restriction_codes: z.array(z.string().nullable()).nullish(),
	registrations_open_at: z.string().nullish(),
	registrations_close_at: z.string().nullish(),
	late_cancels_after: z.string().nullish(),
	cancellation_closes_at: z.string().nullish(),
});
const outEventRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	status: z.string().nullish(),
	max_occupancy: numeric.nullish(),
	waitlist_max_override: numeric.nullish(),
	attending_count: numeric.nullish(),
	waiting_count: numeric.nullish(),
	is_appointment: z.string().nullish(),
	small_session_attendances: z
		.union([z.array(numeric), z.array(linked)])
		.nullish(),
	venue: z.union([numeric, linked]).nullish(),
	venue_room: z.union([numeric.nullable(), linked]).nullish(),
	registrations_open_at: z.string().nullish(),
	registrations_close_at: z.string().nullish(),
	late_cancel_deadline: z.string().nullish(),
	instructors: z.union([z.string(), z.array(linked)]).nullish(),
	offering_type: z.union([numeric, linked]).nullish(),
	customer_url: z.string().nullish(),
	provider_url: z.string().nullish(),
	description: z.string().nullish(),
	schedule_type: z.string().nullish(),
	is_full: z.boolean().nullish(),
	all_instructors: z.array(linked).nullish(),
	category: linked.nullish(),
	active_registration_status: outActiveRegistrationStatus.nullish(),
	overriden_registration_timelines: z.array(linked).nullish(),
});
const outCalendarSourceAccountRead = z.looseObject({
	id: identifier.nullish(),
	calendar_source: z.string().nullish(),
	account_id: identifier.nullish(),
	username: z.string().nullish(),
});
const outProviderUserReciprocalCalendarSettingsRead = z.looseObject({
	base64_calendar_source_calendar_id: identifier.nullish(),
	calendar_source_calendar_id: identifier.nullish(),
	constrain_only_busy: z.boolean().nullish(),
	id: identifier.nullish(),
	is_active: z.boolean().nullish(),
	is_destination_for_teamup_events: z.boolean().nullish(),
	is_source_for_busy_periods: z.boolean().nullish(),
	calendar_ready: z.boolean().nullish(),
	events_ready: z.boolean().nullish(),
	push_only_if_event_has_attendees: z.boolean().nullish(),
	reminder_number_of_minutes_prior: numeric.nullish(),
	set_external_reminders_for_pushed_events: z.boolean().nullish(),
	calendar_source_account: linked.nullish(),
});
const inProviderUserReciprocalCalendarSettingsCreateRequest = z.strictObject({
	base64_calendar_source_calendar_id: identifier.optional(),
	calendar_source_account: z.number().int(),
	calendar_source_calendar_id: identifier.optional(),
	constrain_only_busy: z.boolean().optional(),
	is_destination_for_teamup_events: z.boolean(),
	is_source_for_busy_periods: z.boolean(),
	push_only_if_event_has_attendees: z.boolean().optional(),
	reminder_number_of_minutes_prior: z.number().int().optional(),
	set_external_reminders_for_pushed_events: z.boolean().optional(),
});
const inPatchedProviderUserReciprocalCalendarSettingsUpdateRequest =
	z.strictObject({
		constrain_only_busy: z.boolean().optional(),
		is_destination_for_teamup_events: z.boolean().optional(),
		is_source_for_busy_periods: z.boolean().optional(),
		push_only_if_event_has_attendees: z.boolean().optional(),
		reminder_number_of_minutes_prior: z.number().int().optional(),
		set_external_reminders_for_pushed_events: z.boolean().optional(),
	});
const outGiftCardRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	provider: z.union([numeric, linked]).nullish(),
	purchaser: z.union([numeric, linked]).nullish(),
	purchased_at: z.string().nullish(),
	recipient_email: z.string().nullish(),
	recipient_name: z.string().nullish(),
	recipient: z.union([numeric, linked]).nullish(),
	personal_message: z.string().nullish(),
	amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	image: z
		.looseObject({
			id: identifier.nullish(),
			object: z.json().nullish(),
			url: z.string().nullish(),
			profile: numeric.nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
			user: numeric.nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
	redeem_by: z.string().nullish(),
	deliver_on_date: z.string().nullish(),
	is_delivered: z.boolean().nullish(),
	delivered_at: z.string().nullish(),
	is_redeemed: z.boolean().nullish(),
	redeemed_at: z.string().nullish(),
	is_expired: z.boolean().nullish(),
	status: z.string().nullish(),
});
const outTieredRateRead = z.looseObject({
	lower_bound: numeric.nullish(),
	upper_bound: numeric.nullish(),
	per_customer_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
});
const outInstructorPayRateRead = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	archived_at: z.string().nullish(),
	instructor: numeric.nullish(),
	type: z.string().nullish(),
	base: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	empty_session_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	include_late_cancels: z.boolean().nullish(),
	include_no_shows: z.boolean().nullish(),
	include_comped: z.boolean().nullish(),
	max_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	session_criteria: z.string().nullish(),
	min_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	tiers: z.array(outTieredRateRead).nullish(),
});
const inSessionCriterionWriteRequest = z.strictObject({
	venue: z.number().int(),
	offering_types: z.string(),
});
const inTieredRateWriteRequest = z.strictObject({
	lower_bound: z.number().int(),
	upper_bound: z.number().int().nullable().optional(),
	per_customer_amount: z.string(),
});
const inInstructorPayRateCreateRequest = z.strictObject({
	name: z.string(),
	instructor: z.number().int(),
	type: z.enum(['per_customer', 'per_hour', 'per_customer_tiered']),
	base: z.string().nullable().optional(),
	empty_session_amount: z.string().nullable().optional(),
	max_amount: z.string().nullable().optional(),
	include_late_cancels: z.boolean().optional(),
	include_no_shows: z.boolean().optional(),
	include_comped: z.boolean().optional(),
	session_criteria: z.array(inSessionCriterionWriteRequest).optional(),
	tiers: z.array(inTieredRateWriteRequest).optional(),
	min_amount: z.string().nullable().optional(),
});
const inPatchedInstructorPayRateUpdateRequest = z.strictObject({
	status: z.enum(['active', 'archived']).optional(),
});
const inInstructorCreateRequest = z.strictObject({
	name: z.string(),
	email: z.string(),
	description: z.string().optional(),
	permissions: z.strictObject({
		email_notifications: z.boolean().optional(),
		revenue: z.boolean().optional(),
		attendances: z.boolean().optional(),
		super_admin: z.boolean().optional(),
		customers: z.boolean().optional(),
		discount_codes: z.boolean().optional(),
		manage_events: z.boolean().optional(),
		store: z.boolean().optional(),
		developer: z.boolean().optional(),
		customer_payments: z.boolean().optional(),
		instructor_attendances: z.boolean().optional(),
		instructor_manage_events: z.boolean().optional(),
		pos: z.boolean().optional(),
		crm_all_customer_records: z.boolean().optional(),
		crm_own_customer_records: z.boolean().optional(),
		crm_lifecycle_status_admin: z.boolean().optional(),
		perform_by_boxmate: z.boolean().optional(),
		marketing_suite: z.boolean().optional(),
		on_demand: z.boolean().optional(),
		kiosk: z.boolean().optional(),
	}),
});
const outKisiGroup = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	exclude_blocked_customer_memberships: z.boolean().nullish(),
	before_offering_start_leeway_minutes: numeric.nullish(),
	after_offering_start_leeway_minutes: numeric.nullish(),
	allow_full_day_offering_access: z.boolean().nullish(),
	synced_memberships: z.union([z.array(numeric), z.array(linked)]).nullish(),
	synced_offering_types: z.union([z.string(), z.array(linked)]).nullish(),
});
const outGympassVenueMappingRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	gym_id: identifier.nullish(),
	venue: z.union([numeric, linked]).nullish(),
	offering_types: z.union([z.string(), z.array(linked)]).nullish(),
});
const inGympassVenueMappingCreateRequest = z.strictObject({
	gym_id: identifier,
	venue: z.number().int(),
	offering_types: z.string(),
});
const inGympassVenueMappingUpdateRequest = z.strictObject({
	offering_types: z.string(),
});
const outInvoiceRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	status: z.string().nullish(),
	due_date: z.string().nullish(),
	created_at: z.string().nullish(),
	is_credit_note: z.boolean().nullish(),
	total_amount_due: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	payer: z
		.union([
			numeric,
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		])
		.nullish(),
	legacy_invoice_key: z.string().nullish(),
	receipt_url: z.string().nullish(),
	charges: z.array(linked).nullish(),
	line_items: z.array(linked).nullish(),
	discounts: z.array(linked).nullish(),
	adjustments: z.array(linked).nullish(),
	applied_credits: z.array(linked).nullish(),
	taxes: z.array(linked).nullish(),
	credit_notes: z.array(linked).nullish(),
});
const outMembershipCategoryRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	order: numeric.nullish(),
	memberships_count: numeric.nullish(),
});
const inMembershipCategoryCreateRequest = z.strictObject({
	provider: z.string().nullable().optional(),
	name: z.string(),
	order: z.number().int().optional(),
});
const inPatchedMembershipCategoryUpdateRequest = z.strictObject({
	name: z.string().optional(),
	order: z.number().int().optional(),
});
const outMembershipPaymentPlanRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	status: z.string().nullish(),
	membership: numeric.nullish(),
	price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	pre_tax_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	post_tax_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	billing_period_length: numeric.nullish(),
	billing_period_unit: z.string().nullish(),
	committed_billing_periods: numeric.nullish(),
	fixed_billing_day_of_month: numeric.nullish(),
	fixed_billing_day_of_week: z.string().nullish(),
	commitment_expiration_scheme: z.string().nullish(),
	cancellation_notice_days: numeric.nullish(),
	enrollment_schedule: z.string().nullish(),
	duration_description: z.string().nullish(),
	price_with_period: z.string().nullish(),
	customer_can_cancel_online: z.boolean().nullish(),
	joining_fee: linked.nullish(),
});
const inMembershipPaymentPlanCreateRequest = z.strictObject({
	membership: z.number().int(),
	price: z.string(),
	billing_period_length: z.number().int(),
	billing_period_unit: z.enum(['months', 'weeks']),
	committed_billing_periods: z.number().int().nullable().optional(),
	fixed_billing_day_of_month: z.number().int().optional(),
	fixed_billing_day_of_week: z
		.enum([
			'monday',
			'tuesday',
			'wednesday',
			'thursday',
			'friday',
			'saturday',
			'sunday',
		])
		.optional(),
	commitment_expiration_scheme: z
		.enum(['stop_contract', 'renew_contract', 'continue_by_period'])
		.optional(),
	cancellation_notice_days: z.number().int().nullable().optional(),
});
const inPatchedMembershipPaymentPlanUpdateRequest = z.strictObject({
	cancellation_notice_days: z.number().int().nullable().optional(),
	price: z.string().optional(),
	status: z.enum(['for_sale', 'unavailable']).optional(),
});
const outMembershipPenaltySystemRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	memberships: z.union([z.array(numeric), z.array(linked)]).nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	no_show_rule: z
		.looseObject({
			price: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			max_infractions: numeric.nullish(),
			days: numeric.nullish(),
		})
		.nullish(),
	late_cancel_rule: z
		.looseObject({
			price: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			max_infractions: numeric.nullish(),
			days: numeric.nullish(),
		})
		.nullish(),
	late_cancel_or_no_show_rule: z
		.looseObject({
			price: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			max_infractions: numeric.nullish(),
			days: numeric.nullish(),
		})
		.nullish(),
	deferred_charge_days: numeric.nullish(),
	archived_at: z.string().nullish(),
});
const inMembershipPenaltySystemWriteRequest = z.strictObject({
	name: z.string(),
	memberships: z.array(z.number().int()),
	status: z.enum(['active', 'archived']).optional(),
	no_show_rule: z
		.strictObject({
			price: z.string(),
			max_infractions: z.number().int(),
			days: z.number().int(),
		})
		.nullable()
		.optional(),
	late_cancel_rule: z
		.strictObject({
			price: z.string(),
			max_infractions: z.number().int(),
			days: z.number().int(),
		})
		.nullable()
		.optional(),
	late_cancel_or_no_show_rule: z
		.strictObject({
			price: z.string(),
			max_infractions: z.number().int(),
			days: z.number().int(),
		})
		.nullable()
		.optional(),
	deferred_charge_days: z.number().int().optional(),
});
const inPatchedMembershipPenaltySystemWriteRequest = z.strictObject({
	name: z.string().optional(),
	memberships: z.array(z.number().int()).optional(),
	status: z.enum(['active', 'archived']).optional(),
	no_show_rule: z
		.strictObject({
			price: z.string(),
			max_infractions: z.number().int(),
			days: z.number().int(),
		})
		.nullable()
		.optional(),
	late_cancel_rule: z
		.strictObject({
			price: z.string(),
			max_infractions: z.number().int(),
			days: z.number().int(),
		})
		.nullable()
		.optional(),
	late_cancel_or_no_show_rule: z
		.strictObject({
			price: z.string(),
			max_infractions: z.number().int(),
			days: z.number().int(),
		})
		.nullable()
		.optional(),
	deferred_charge_days: z.number().int().optional(),
});
const outMembershipRegistrationGrant = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	membership: numeric.nullish(),
	registration_option: z.union([numeric, linked]).nullish(),
	on_allotment_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
});
const inMembershipRegistrationGrantRequest = z.strictObject({
	membership: z.number().int(),
	registration_option: z.number().int(),
	on_allotment_price: z.string(),
});
const outMembershipTermsRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	membership: numeric.nullish(),
	plan: numeric.nullish(),
	base_terms: z.string().nullish(),
});
const inMembershipTermsUpdateRequest = z.strictObject({
	base_terms: z.string(),
});
const outMembershipRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	begin_on_first_registration: z.boolean().nullish(),
	start_date: z.string().nullish(),
	expiration_date: z.string().nullish(),
	duration: numeric.nullish(),
	duration_unit: z.string().nullish(),
	one_time_fee: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	display_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	use_prorate: z.boolean().nullish(),
	category: z.union([numeric, linked]).nullish(),
	is_dropin: z.boolean().nullish(),
	for_sale: z.boolean().nullish(),
	has_active_members: z.boolean().nullish(),
	active_member_count: numeric.nullish(),
	allow_repeat_purchases: z.boolean().nullish(),
	visible_to_customers: z.boolean().nullish(),
	purchasable_only_by_provider: z.boolean().nullish(),
	new_customers_only: z.boolean().nullish(),
	penalty_system: z.union([numeric.nullable(), linked]).nullish(),
	allotment: z.string().nullish(),
	plans: z.union([z.string(), z.array(linked)]).nullish(),
	terms: z.union([z.string(), z.array(linked)]).nullish(),
	is_draft: z.boolean().nullish(),
	incomplete_reasons: z.array(z.string()).nullish(),
	shareable: z.boolean().nullish(),
});
const outOfferingTypeCategoryRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	image: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
});
const inAppointmentSettingsRequest = z.strictObject({
	duration: z.number().int(),
	buffer_before: z.number().int().optional(),
	buffer_after: z.number().int().optional(),
	start_time_increments: z
		.union([z.literal(15), z.literal(30), z.literal(45), z.literal(60)])
		.nullable()
		.optional(),
	default_venue: z.number().int(),
	default_venue_rooms: z.array(z.number().int()).optional(),
});
const inRoomRentalSettingsRequest = z.strictObject({
	duration: z.number().int(),
	buffer_before: z.number().int().optional(),
	buffer_after: z.number().int().optional(),
	start_time_increments: z
		.union([z.literal(15), z.literal(30), z.literal(45), z.literal(60)])
		.nullable()
		.optional(),
	room_uniformity: z.boolean().optional(),
});
const inPatchedOfferingTypeUpdateRequest = z.strictObject({
	appointment_settings: inAppointmentSettingsRequest.optional(),
	cancellation_notice_interval: z.number().int().optional(),
	customer_visibility: z
		.enum(['public', 'private', 'membership_holders'])
		.optional(),
	description: z.string().nullable().optional(),
	dropin_price_decimal: z.string().nullable().optional(),
	image: z.number().int().nullable().optional(),
	memberships: z.array(z.number().int()).optional(),
	name: z.string().optional(),
	order: z.number().int().optional(),
	registrations_close_interval: z.number().int().optional(),
	registrations_open_interval: z.number().int().optional(),
	room_rental_settings: inRoomRentalSettingsRequest.optional(),
	status: z.enum(['active', 'archived']).optional(),
});
const outPolicy = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	current_or_impending_version: z.union([numeric, linked]).nullish(),
	status: z.string().nullish(),
});
const outCurrency = z.looseObject({
	iso_currency_code: z.string().nullish(),
	symbol: z.string().nullish(),
	position: z.string().nullish(),
});
const outContactInfo = z.looseObject({
	email: z.string().nullish(),
	phone_number: z.string().nullish(),
});
const outDefaultRegistrationSettings = z.looseObject({
	registrations_open_interval: z.string().nullish(),
	registrations_close_interval: z.string().nullish(),
	cancellation_notice_interval: z.string().nullish(),
});
const outRegistrationSettingsRead = z.looseObject({
	late_cancellation_note: z.string().nullish(),
	max_daily_registrations_per_customer: numeric.nullish(),
	max_daily_waitlists_per_customer: numeric.nullish(),
});
const outAddress = z.looseObject({
	street: z.string().nullish(),
	street_secondary: z.string().nullish(),
	city: z.string().nullish(),
	region: z.string().nullish(),
	postal_code: z.string().nullish(),
	country: z.string().nullish(),
	timezone: z.string().nullish(),
});
const outProviderRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	logo: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	country: z.string().nullish(),
	currency: outCurrency.nullish(),
	is_marketing_preference_on_customer_forms: z.boolean().nullish(),
	icalendar_links: outICalendarLinks.nullish(),
	contact_info: outContactInfo.nullish(),
	default_registration_settings: outDefaultRegistrationSettings.nullish(),
	registration_settings: outRegistrationSettingsRead.nullish(),
	address: outAddress.nullish(),
});
const outPurchaseFeeRead = z.looseObject({
	applicable_to: z.array(z.string()).nullish(),
	flat_fee: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	percent_fee: z.string().nullish(),
	rounding_strategy: z.string().nullish(),
	type: z.string().nullish(),
});
const outRegistrationOption = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	offering_type: z.union([numeric, linked]).nullish(),
	drop_in_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	requires_membership_grant: z.boolean().nullish(),
	type: z.string().nullish(),
	time_slots: z.array(linked).nullish(),
});
const outRegistrationTimelineRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	audience_type: z.string().nullish(),
	thumbnail: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
});
const outSlotRead = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	offering_type: numeric.nullish(),
	instructor: numeric.nullish(),
	venue: numeric.nullish(),
	venue_room: numeric.nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	is_available: z.boolean().nullish(),
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
	utc_start: z.string().nullish(),
	utc_end: z.string().nullish(),
	encoded_slot_data: z.string().nullish(),
	registrations_open: z.string().nullish(),
	registrations_close: z.string().nullish(),
	cancellation_cutoff: z.string().nullish(),
});
const outStaffRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	image: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	permissions: z
		.looseObject({
			email_notifications: z.boolean().nullish(),
			revenue: z.boolean().nullish(),
			attendances: z.boolean().nullish(),
			super_admin: z.boolean().nullish(),
			customers: z.boolean().nullish(),
			discount_codes: z.boolean().nullish(),
			manage_events: z.boolean().nullish(),
			store: z.boolean().nullish(),
			developer: z.boolean().nullish(),
			customer_payments: z.boolean().nullish(),
			instructor_attendances: z.boolean().nullish(),
			instructor_manage_events: z.boolean().nullish(),
			pos: z.boolean().nullish(),
			crm_all_customer_records: z.boolean().nullish(),
			crm_own_customer_records: z.boolean().nullish(),
			crm_lifecycle_status_admin: z.boolean().nullish(),
			perform_by_boxmate: z.boolean().nullish(),
			marketing_suite: z.boolean().nullish(),
			on_demand: z.boolean().nullish(),
			kiosk: z.boolean().nullish(),
		})
		.nullish(),
	email: z.string().nullish(),
	user: numeric.nullish(),
});
const inStaffCreateRequest = z.strictObject({
	name: z.string(),
	email: z.string(),
	permissions: z.strictObject({
		email_notifications: z.boolean().optional(),
		revenue: z.boolean().optional(),
		attendances: z.boolean().optional(),
		super_admin: z.boolean().optional(),
		customers: z.boolean().optional(),
		discount_codes: z.boolean().optional(),
		manage_events: z.boolean().optional(),
		store: z.boolean().optional(),
		developer: z.boolean().optional(),
		customer_payments: z.boolean().optional(),
		instructor_attendances: z.boolean().optional(),
		instructor_manage_events: z.boolean().optional(),
		pos: z.boolean().optional(),
		crm_all_customer_records: z.boolean().optional(),
		crm_own_customer_records: z.boolean().optional(),
		crm_lifecycle_status_admin: z.boolean().optional(),
		perform_by_boxmate: z.boolean().optional(),
		marketing_suite: z.boolean().optional(),
		on_demand: z.boolean().optional(),
		kiosk: z.boolean().optional(),
	}),
});
const outProductVariantInventoryAdjustmentRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	created_at: z.string().nullish(),
	product_variant: numeric.nullish(),
	type: z.string().nullish(),
	quantity: numeric.nullish(),
	description: z.string().nullish(),
});
const inProductVariantInventoryAdjustmentWriteRequest = z.strictObject({
	product_variant: z.number().int(),
	type: z.enum([
		'inventory_addition',
		'inventory_reduction',
		'store_return',
		'order_cancelled',
	]),
	quantity: z.number().int(),
	description: z.string().optional(),
});
const outOrderItemRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	price_for_display: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	quantity: numeric.nullish(),
	product_variant: z.union([numeric, linked]).nullish(),
	created_at: z.string().nullish(),
	order: numeric.nullish(),
	delivery_status: z.string().nullish(),
});
const inOrderItemCreateRequest = z.strictObject({
	order: z.number().int(),
	product_variant: z.number().int(),
	quantity: z.number().int(),
});
const inPatchedOrderItemUpdateRequest = z.strictObject({
	quantity: z.number().int().optional(),
});
const outOrderRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	number: z.string().nullish(),
	cart_uuid: identifier.nullish(),
	customer: z.union([numeric.nullable(), linked]).nullish(),
	comments: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	locked_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	total_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	total_price_for_display: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	items: z.union([z.string(), z.array(linked)]).nullish(),
	is_delivered: z.boolean().nullish(),
	is_payment_confirmed: z.boolean().nullish(),
	payment_confirmed_at: z.string().nullish(),
	items_count: numeric.nullish(),
});
const outReferralCode = z.looseObject({
	code: z.string().nullish(),
	share_url: z.string().nullish(),
});
const outSMSAccountRead = z.looseObject({
	verified: z.boolean().nullish(),
	country: z.string().nullish(),
	full_number: z.string().nullish(),
	phone_number: z.string().nullish(),
	enabled: z.boolean().nullish(),
});
const outCustomerRead = z.looseObject({
	created_at: z.string().nullish(),
	email: z.string().nullish(),
	family_role: z.string().nullish(),
	family: numeric.nullish(),
	first_name: z.string().nullish(),
	id: identifier.nullish(),
	image: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	invitation_url: z.string().nullish(),
	is_lead: z.boolean().nullish(),
	last_name: z.string().nullish(),
	lead_source: z.union([numeric.nullable(), linked]).nullish(),
	object: z.json().nullish(),
	participating: z.boolean().nullish(),
	provider: z.union([numeric, linked]).nullish(),
	referral_code: outReferralCode.nullish(),
	visibility: z.string().nullish(),
	status: z.string().nullish(),
	is_status_locked: z.boolean().nullish(),
	field_values: z
		.array(
			z.union([
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: z.string().nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: outReadValue.nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: numeric.nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: outValueRead.nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					field: z.union([numeric, linked]).nullish(),
					value: z.array(z.string()).nullish(),
					created_at: z.string().nullish(),
					last_updated_at: z.string().nullish(),
				}),
			]),
		)
		.nullish(),
	is_opted_into_broadcast_messages: z.boolean().nullish(),
	is_opted_into_sms_marketing: z.boolean().nullish(),
	sms_account: outSMSAccountRead.nullish(),
	customer_venue: linked.nullish(),
	credit_balance: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	staff_assignments: z.array(linked).nullish(),
});
const inOrderCreateRequest = z.strictObject({
	customer: z.number().int(),
	comments: z.string().optional(),
});
const outProductVariantAttribute = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	order: numeric.nullish(),
});
const inProductVariantAttributeRequest = z.strictObject({
	name: z.string(),
	order: z.number().int().optional(),
});
const outProductVariantRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	product: z.union([numeric, linked]).nullish(),
	sku: z.string().nullish(),
	description: z.string().nullish(),
	price_adjustment_direction: z.string().nullish(),
	price_adjustment_magnitude: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	active: z.boolean().nullish(),
	order: numeric.nullish(),
	price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	price_fee_inclusive: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	price_fee_exclusive: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	details: z.array(linked).nullish(),
	active_details: z.array(linked).nullish(),
	images: z
		.union([
			z.array(numeric),
			z.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					image: z
						.looseObject({
							id: identifier.nullish(),
							url: z.string().nullish(),
							original_width: numeric.nullish(),
							original_height: numeric.nullish(),
						})
						.nullish(),
					caption: z.string().nullish(),
				}),
			),
		])
		.nullish(),
	inventory: numeric.nullish(),
	inventory_adjustments: z.string().nullish(),
});
const inProductVariantDetailWriteRequest = z.strictObject({
	attribute: z.number().int(),
	value: z.string().optional(),
	description: z.string().optional(),
});
const inProductVariantImageRequest = z.strictObject({
	image: z.strictObject({
		id: identifier.optional(),
		url: z.string().optional(),
		original_width: z.number().optional(),
		original_height: z.number().int().optional(),
	}),
	caption: z.string().nullable().optional(),
});
const inProductVariantWriteRequest = z.strictObject({
	product: z.number().int(),
	sku: z.string().optional(),
	description: z.string().optional(),
	active: z.boolean().optional(),
	order: z.number().int().optional(),
	price_adjustment_direction: z.enum(['higher', 'lower']).optional(),
	price_adjustment_magnitude: z.string().optional(),
	details: z.array(inProductVariantDetailWriteRequest).optional(),
	images: z.array(inProductVariantImageRequest).optional(),
});
const inPatchedProductVariantWriteRequest = z.strictObject({
	product: z.number().int().optional(),
	sku: z.string().optional(),
	description: z.string().optional(),
	active: z.boolean().optional(),
	order: z.number().int().optional(),
	price_adjustment_direction: z.enum(['higher', 'lower']).optional(),
	price_adjustment_magnitude: z.string().optional(),
	details: z.array(inProductVariantDetailWriteRequest).optional(),
	images: z.array(inProductVariantImageRequest).optional(),
});
const outProductPriceRange = z.looseObject({
	min: z.string().nullish(),
	max: z.string().nullish(),
});
const outProductRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	images: z
		.union([
			z.array(numeric),
			z.array(
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					image: z
						.looseObject({
							id: identifier.nullish(),
							url: z.string().nullish(),
							original_width: numeric.nullish(),
							original_height: numeric.nullish(),
						})
						.nullish(),
					caption: z.string().nullish(),
				}),
			),
		])
		.nullish(),
	status: z.string().nullish(),
	ordering: numeric.nullish(),
	base_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	variants: z.union([z.string(), z.array(linked)]).nullish(),
	price_range: outProductPriceRange.nullish(),
	inventory_count: numeric.nullish(),
	product_variant_attributes: z.array(linked).nullish(),
});
const inProductImageWriteRequest = z.strictObject({
	image: z.number().int(),
	caption: z.string().nullable().optional(),
});
const inProductWriteRequest = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	status: z
		.enum(['for_sale_visible', 'for_sale_hidden', 'not_for_sale', 'archived'])
		.optional(),
	base_price: z.string(),
	images: z.array(inProductImageWriteRequest).optional(),
	product_variant_attributes: z.array(z.number().int()).optional(),
});
const inPatchedProductWriteRequest = z.strictObject({
	name: z.string().optional(),
	description: z.string().optional(),
	status: z
		.enum(['for_sale_visible', 'for_sale_hidden', 'not_for_sale', 'archived'])
		.optional(),
	base_price: z.string().optional(),
	images: z.array(inProductImageWriteRequest).optional(),
	product_variant_attributes: z.array(z.number().int()).optional(),
});
const outVenueRoom = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	status: z.string().nullish(),
	name: z.string().nullish(),
	venue: z.union([numeric, linked]).nullish(),
	thumbnail: z
		.looseObject({
			id: identifier.nullish(),
			object: z.json().nullish(),
			url: z.string().nullish(),
			profile: numeric.nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
			user: numeric.nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
	sequence: numeric.nullish(),
});
const inCreateVenueRoomRequest = z.strictObject({
	name: z.string(),
	venue: z.number().int(),
	thumbnail: z.number().int().nullable().optional(),
});
const inPatchedUpdateVenueRoomRequest = z.strictObject({
	name: z.string().optional(),
	status: z.enum(['active', 'archived']).optional(),
	thumbnail: z.number().int().nullable().optional(),
});
const outWaiverAgreement = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	waiver: z.union([numeric, linked]).nullish(),
	customer: z.union([numeric, linked]).nullish(),
	signed_at: z.string().nullish(),
	signature_image: z.string().nullish(),
});
const inWaiverAgreementRequest = z.strictObject({
	waiver: z.number().int(),
	customer: z.number().int(),
	signature_image: z.string().nullable().optional(),
});
const outWaiverRead = z.looseObject({
	id: identifier.nullish(),
	name: z.string().nullish(),
	text: z.string().nullish(),
	object: z.json().nullish(),
	status: z.string().nullish(),
	when_required: z.array(z.string()).nullish(),
	signature_image_required: z.boolean().nullish(),
	offering_types: z.union([z.string(), z.array(linked)]).nullish(),
	memberships: z.union([z.string(), z.array(linked)]).nullish(),
	timing_mode: z.string().nullish(),
	created_datetime: z.string().nullish(),
	offering_type_settings: z.array(linked).nullish(),
	membership_settings: z.array(linked).nullish(),
	can_edit: z.boolean().nullish(),
	signed_profile_waiver_count: numeric.nullish(),
});
const inWaiverOfferingTypeSettingRequest = z.strictObject({
	offering_type: z.number().int(),
	timing: z.enum(['before', 'after']),
});
const inWaiverMembershipSettingRequest = z.strictObject({
	membership: z.number().int(),
	timing: z.enum(['before', 'after']),
});
const inWaiverWriteRequest = z.strictObject({
	name: z.string(),
	text: z.string(),
	sign_once: z.boolean().optional(),
	signature_image_required: z.boolean().optional(),
	when_required: z
		.array(z.enum(['signup', 'all_memberships', 'all_offering_types']))
		.optional(),
	offering_types: z.array(z.number().int()).optional(),
	memberships: z.array(z.number().int()).optional(),
	timing_mode: z.enum(['before', 'after', 'custom']).optional(),
	offering_type_settings: z
		.array(inWaiverOfferingTypeSettingRequest)
		.optional(),
	membership_settings: z.array(inWaiverMembershipSettingRequest).optional(),
});
const inPatchedWaiverWriteRequest = z.strictObject({
	name: z.string().optional(),
	text: z.string().optional(),
	sign_once: z.boolean().optional(),
	signature_image_required: z.boolean().optional(),
	when_required: z
		.array(z.enum(['signup', 'all_memberships', 'all_offering_types']))
		.optional(),
	offering_types: z.array(z.number().int()).optional(),
	memberships: z.array(z.number().int()).optional(),
	timing_mode: z.enum(['before', 'after', 'custom']).optional(),
	offering_type_settings: z
		.array(inWaiverOfferingTypeSettingRequest)
		.optional(),
	membership_settings: z.array(inWaiverMembershipSettingRequest).optional(),
});
const outWebhookDestination = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	url: z.string().nullish(),
	status: z.string().nullish(),
	feed_item_types: z.array(z.string()).nullish(),
	application: numeric.nullish(),
});
const inWebhookDestinationRequest = z.strictObject({
	url: z.string(),
	status: z.enum(['active', 'disabled']).optional(),
	feed_item_types: z.array(
		z.enum([
			'*',
			'event_registration.created',
			'event_registration.removed',
			'event_registration.late_cancelled',
			'event_registration.attended',
			'event_registration.noshowed',
			'event_registration.waitlist.added',
			'event_registration.waitlist.removed',
			'event_registration.waitlist.spot_reserved',
			'event_registration.waitlist.spot_expired',
			'event_registration.waitlist.spot_declined',
			'event_registration.waitlist.reserved_spot_removed',
			'event.ended',
			'event.cancelled',
			'customer.created',
			'customer.invited',
			'customer.signed_up',
			'customer.deleted',
			'customer.updated',
			'customer_membership.created',
			'customer_membership.started',
			'customer_membership.ended',
			'customer_membership.cancelled',
			'customer_membership.completed',
			'customer_referral.created',
			'customer_referral.confirmed',
			'course_session.ended',
			'lead_form.submitted',
			'customer_status.changed',
			'crm_interaction.created',
			'crm_email.sent',
		]),
	),
	application: z.number().int(),
});
const inPatchedWebhookDestinationRequest = z.strictObject({
	url: z.string().optional(),
	status: z.enum(['active', 'disabled']).optional(),
	feed_item_types: z
		.array(
			z.enum([
				'*',
				'event_registration.created',
				'event_registration.removed',
				'event_registration.late_cancelled',
				'event_registration.attended',
				'event_registration.noshowed',
				'event_registration.waitlist.added',
				'event_registration.waitlist.removed',
				'event_registration.waitlist.spot_reserved',
				'event_registration.waitlist.spot_expired',
				'event_registration.waitlist.spot_declined',
				'event_registration.waitlist.reserved_spot_removed',
				'event.ended',
				'event.cancelled',
				'customer.created',
				'customer.invited',
				'customer.signed_up',
				'customer.deleted',
				'customer.updated',
				'customer_membership.created',
				'customer_membership.started',
				'customer_membership.ended',
				'customer_membership.cancelled',
				'customer_membership.completed',
				'customer_referral.created',
				'customer_referral.confirmed',
				'course_session.ended',
				'lead_form.submitted',
				'customer_status.changed',
				'crm_interaction.created',
				'crm_email.sent',
			]),
		)
		.optional(),
	application: z.number().int().optional(),
});
const outJoiningFee = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	applies_to: z.string().nullish(),
});
const outPaymentProcessor = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	type: numeric.nullish(),
	name: z.string().nullish(),
	is_usable: z.boolean().nullish(),
	is_offline: z.boolean().nullish(),
});
const outPaymentSubscription = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	plan: z.union([numeric.nullable(), linked]).nullish(),
	retry_count: numeric.nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	payment_method: z
		.union([
			numeric.nullable(),
			z.union([
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					type: z.string().nullish(),
					profile: z.looseObject({ name: z.string().nullish() }).nullish(),
					long_description: z.string().nullish(),
					short_description: z.string().nullish(),
					can_delete: z.boolean().nullish(),
					label: z.string().nullish(),
					brand: z.string().nullish(),
					cardholder_name: z.string().nullish(),
					last_four: z.string().nullish(),
					expiration_month: z.string().nullish(),
					expiration_year: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					type: z.string().nullish(),
					profile: z.looseObject({ name: z.string().nullish() }).nullish(),
					long_description: z.string().nullish(),
					short_description: z.string().nullish(),
					can_delete: z.boolean().nullish(),
					label: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					type: z.string().nullish(),
					profile: z.looseObject({ name: z.string().nullish() }).nullish(),
					long_description: z.string().nullish(),
					short_description: z.string().nullish(),
					can_delete: z.boolean().nullish(),
					label: z.string().nullish(),
					email: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					type: z.string().nullish(),
					profile: z.looseObject({ name: z.string().nullish() }).nullish(),
					long_description: z.string().nullish(),
					short_description: z.string().nullish(),
					can_delete: z.boolean().nullish(),
					label: z.string().nullish(),
					bank_name: z.string().nullish(),
					account_holder_name: z.string().nullish(),
					account_number_ending: z.string().nullish(),
				}),
				z.looseObject({
					id: identifier.nullish(),
					object: z.json().nullish(),
					type: z.string().nullish(),
					profile: z.looseObject({ name: z.string().nullish() }).nullish(),
					long_description: z.string().nullish(),
					short_description: z.string().nullish(),
					can_delete: z.boolean().nullish(),
					label: z.string().nullish(),
					bank_name: z.string().nullish(),
					last_four: z.string().nullish(),
				}),
			]),
		])
		.nullish(),
});
const outRecurringReservationRead = z.looseObject({
	offering_type: z.union([numeric, linked]).nullish(),
	offering_type_subtype: numeric.nullish(),
	venue: z.union([numeric, linked]).nullish(),
	instructor: numeric.nullish(),
	start_date: z.string().nullish(),
	day: z.string().nullish(),
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
	first_session_starts_at: z.string().nullish(),
	first_session_ends_at: z.string().nullish(),
	customer: z.union([numeric, linked]).nullish(),
	end_date: z.string().nullish(),
	status: z.string().nullish(),
	id: identifier.nullish(),
});
const inPatchedRecurringReservationUpdateRequest = z.strictObject({
	end_date: z.string().nullable().optional(),
	cancel: z.boolean().optional(),
});
const outZoomUser = z.looseObject({
	id: identifier.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const outBusinessAdvisorConfigRead = z.looseObject({
	business_type: z.string().nullish(),
	typical_customers: z.string().nullish(),
	main_goal: z.string().nullish(),
	additional_context: z.string().nullish(),
});
const inPatchedBusinessAdvisorConfigUpdateRequest = z.strictObject({
	business_type: z.string().nullable().optional(),
	typical_customers: z.string().nullable().optional(),
	main_goal: z.string().nullable().optional(),
	additional_context: z.string().nullable().optional(),
});
const outBusinessAdvisorReport = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	available_at: z.string().nullish(),
	headline: z.string().nullish(),
	content: z.string().nullish(),
});
const inAvailabilityScheduleOfferingTypeRequest = z.strictObject({
	offering_type: z.number().int(),
	availability_schedule: z.number().int(),
	venue_rooms: z.array(z.number().int()).optional(),
});
const inBulkUpdateAvailabilityScheduleOfferingTypeRequest = z.strictObject({
	items: z.array(inAvailabilityScheduleOfferingTypeRequest),
});
const outAvailabilityOverride = z.looseObject({
	date: z.string().nullish(),
	availability: z.array(outIntervals).nullish(),
});
const outAvailabilityOverrides = z.looseObject({
	overrides: z.array(outAvailabilityOverride).nullish(),
});
const inAvailabilityOverrideRequest = z.strictObject({
	date: z.string(),
	availability: z.array(inIntervalsRequest).optional(),
});
const inPatchedAvailabilityOverridesRequest = z.strictObject({
	overrides: z.array(inAvailabilityOverrideRequest).optional(),
});
const outBulkAction = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	type: z.string().nullish(),
	job: z.union([numeric.nullable(), linked]).nullish(),
});
const outBulkActionResult = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	primary_object: numeric.nullish(),
	status: z.string().nullish(),
	error_message: z.string().nullish(),
	job: linked.nullish(),
});
const inBulkCloseParamsRequest = z.strictObject({ dates: z.array(z.string()) });
const inCheckinCreateRequest = z.strictObject({
	date: z.string(),
	venue: z.number().int(),
	customer: z.number().int(),
	customer_membership: z.number().int().optional(),
	comped: z.boolean().optional(),
});
const outCheckinRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	timestamp: z.string().nullish(),
	comped: z.boolean().nullish(),
	customer_membership: numeric.nullish(),
});
const outCheckinSettings = z.looseObject({
	enabled: z.boolean().nullish(),
	granularity: z.string().nullish(),
});
const inPatchedCheckinSettingsRequest = z.strictObject({
	enabled: z.boolean().optional(),
	granularity: z.enum(['business', 'venue']).optional(),
});
const outAssociatedCheckoutItem = z.looseObject({ id: identifier.nullish() });
const inUniversalCheckoutItemPriceRequest = z.strictObject({
	recurring_price: z.string().nullable().optional(),
	unit_price: z.string().nullable().optional(),
});
const inUniversalCheckoutItemQuantityRequest = z.strictObject({
	quantity: z.number().int(),
});
const inDiscountCodePreviewWriteRequest = z.strictObject({
	item: z.union([
		z.strictObject({ event: z.number().int() }),
		z.strictObject({
			membership: z.number().int(),
			plan: z.number().int(),
			downgrade_from_customer_membership: z.number().int(),
		}),
		z.strictObject({
			quantity: z.number().int(),
			store_product_variant: z.number().int().optional(),
			store_order_item: z.number().int().optional(),
			store_order: z.number().int().optional(),
		}),
		z.strictObject({
			membership: z.number().int(),
			renew_from_customer_membership: z.number().int().nullable().optional(),
		}),
		z.strictObject({
			appointment_slot: z.string().optional(),
			event: z.number().int().optional(),
			customer_membership: z.number().int().optional(),
			customer_membership_checkout_item: z.string().optional(),
		}),
		z.strictObject({
			room_rental_slot: z.string().optional(),
			event: z.number().int().optional(),
			customer_membership: z.number().int().optional(),
			customer_membership_checkout_item: z.string().optional(),
		}),
		z.strictObject({
			room_rental_slot: z.string().optional(),
			event: z.number().int().optional(),
		}),
		z.strictObject({
			event: z.number().int(),
			customer_membership_checkout_item: z.string().optional(),
			customer_membership: z.number().int().optional(),
		}),
		z.strictObject({ course_date: z.number().int() }),
		z.strictObject({
			course_date_series: z.number().int(),
			customer_membership_checkout_item: z.string().optional(),
			customer_membership: z.number().int().optional(),
		}),
		z.strictObject({ membership: z.number().int() }),
		z.strictObject({
			membership: z.number().int(),
			plan: z.number().int(),
			renew_from_customer_membership: z.number().int().nullable().optional(),
		}),
		z.strictObject({ joining_fee: z.number().int() }),
		z.strictObject({
			unit_price: z.string(),
			recipient: z.number().int().nullable().optional(),
			recipient_email: z.string(),
			recipient_name: z.string(),
			deliver_on_date: z.string().nullable().optional(),
			personal_message: z.string().nullable().optional(),
		}),
		z.strictObject({
			appointment_slot: z.string().optional(),
			event: z.number().int().optional(),
		}),
		z.strictObject({
			membership: z.number().int(),
			plan: z.number().int(),
			upgrade_from_customer_membership: z.number().int(),
		}),
		z.strictObject({ course_date_series: z.number().int() }),
	]),
	discount_code: z.string(),
	customer: z.number().int().nullable().optional(),
});
const outDiscountCodePreviewRead = z.looseObject({
	valid: z.boolean().nullish(),
	reason: z.string().nullish(),
	original_total: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	adjusted_total: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	discount_value: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	discount_code: z
		.looseObject({
			id: identifier.nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
});
const outBroadcastMessageContentCheck = z.looseObject({
	status: z.string().nullish(),
	reason: z.string().nullish(),
	spam_score: numeric.nullish(),
	acknowledged: z.boolean().nullish(),
});
const outBroadcastMessageRead = z.looseObject({
	id: identifier.nullish(),
	message: z.string().nullish(),
	subject: z.string().nullish(),
	channel: z.string().nullish(),
	use_case: z.string().nullish(),
	sent_by: numeric.nullish(),
	is_sent: z.boolean().nullish(),
	sent_at: z.string().nullish(),
	scheduled_at: z.string().nullish(),
	recipient_counts: z.string().nullish(),
	content_check: outBroadcastMessageContentCheck.nullish(),
});
const inPatchedBroadcastMessageUpdateRequest = z.strictObject({
	message: z.string().optional(),
	subject: z.string().nullable().optional(),
	use_case: z.enum(['marketing', 'general']).optional(),
});
const outEmailQuota = z.looseObject({
	limit: numeric.nullish(),
	used: numeric.nullish(),
	remaining: numeric.nullish(),
	billing_period_start: z.string().nullish(),
	billing_period_end: z.string().nullish(),
	resets_at: z.string().nullish(),
});
const inRecipientsPreviewRequestRequest = z.strictObject({
	channel: z.enum(['sms', 'email']),
	use_case: z.enum(['marketing', 'general']).optional(),
	target_recipients: z.union([
		z.strictObject({
			query: z.record(z.string(), z.json()),
			query_type: z.enum(['attendance']),
		}),
		z.strictObject({
			query: z.record(z.string(), z.json()),
			query_type: z.enum(['customer']),
		}),
	]),
});
const outBroadcastMessageRecipientCount = z.looseObject({
	total: numeric.nullish(),
	recipients: numeric.nullish(),
	no_sms_account: numeric.nullish(),
	opted_out_of_broadcast_messages: numeric.nullish(),
	opted_out_of_sms_marketing: numeric.nullish(),
	unclaimed_account: numeric.nullish(),
});
const outRecipientsPreviewResponse = z.looseObject({
	channel: z.string().nullish(),
	recipient_counts: outBroadcastMessageRecipientCount.nullish(),
	sms_enabled: z.boolean().nullish(),
});
const inSendTestEmailRequest = z.strictObject({
	subject: z.string(),
	body_html: z.string(),
});
const outSendTestEmail = z.looseObject({
	subject: z.string().nullish(),
	body_html: z.string().nullish(),
});
const outMembershipPenaltyMessageRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	email_template: outEmailTemplate.nullish(),
	trigger_type: z.string().nullish(),
	penalty_systems: z.union([z.array(numeric), z.array(linked)]).nullish(),
});
const inMembershipPenaltyMessageWriteRequest = z.strictObject({
	email_template: inEmailTemplateRequest,
	trigger_type: z.enum(['non_penalized_infraction', 'penalty']),
	penalty_systems: z.array(z.number().int()),
});
const inPatchedMembershipPenaltyMessageWriteRequest = z.strictObject({
	email_template: inEmailTemplateRequest.optional(),
	trigger_type: z.enum(['non_penalized_infraction', 'penalty']).optional(),
	penalty_systems: z.array(z.number().int()).optional(),
});
const outMissingFormsWaiversSettingsRead = z.looseObject({
	id: identifier.nullish(),
	enabled: z.boolean().nullish(),
	frequency: z.string().nullish(),
	resend_interval_days: numeric.nullish(),
	email_template: z.record(z.string(), z.json()).nullish(),
});
const inPatchedMissingFormsWaiversSettingsWriteRequest = z.strictObject({
	enabled: z.boolean().optional(),
	frequency: z.enum(['manual_only', 'once', 'recurring']).optional(),
	resend_interval_days: z.number().int().optional(),
	email_template: inEmailTemplateRequest.optional(),
});
const outPushSettingsRead = z.looseObject({
	notification_types: z.array(linked).nullish(),
	missing_forms_and_waivers: z
		.looseObject({
			frequency: z.string().nullish(),
			resend_interval_days: numeric.nullish(),
		})
		.nullish(),
});
const inPushNotificationTypeWriteRequest = z.strictObject({
	id: identifier,
	enabled: z.boolean(),
});
const inPatchedPushSettingsWriteRequest = z.strictObject({
	notification_types: z.array(inPushNotificationTypeWriteRequest).optional(),
	missing_forms_and_waivers: z
		.strictObject({
			frequency: z.enum(['once', 'recurring']).optional(),
			resend_interval_days: z.number().int().nullable().optional(),
		})
		.optional(),
});
const outEventPushScheduleRead = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	minutes: numeric.nullish(),
	timing: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const inEventPushScheduleWriteRequest = z.strictObject({
	minutes: z.number().int(),
	timing: z.enum(['before', 'after']),
});
const inPatchedEventPushScheduleWriteRequest = z.strictObject({
	minutes: z.number().int().optional(),
	timing: z.enum(['before', 'after']).optional(),
});
const outCRMConfig = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	allow_backward_status_transitions: z.boolean().nullish(),
	earliest_backward_transition_status: numeric.nullish(),
	updated_at: z.string().nullish(),
	triggered_bulk_evaluation: numeric.nullish(),
});
const inPatchedCRMConfigRequest = z.strictObject({
	allow_backward_status_transitions: z.boolean().optional(),
	earliest_backward_transition_status: z.number().int().nullable().optional(),
});
const outDefaultsResponse = z.looseObject({
	conditions: z
		.array(
			z.union([
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
					include_unconfirmed: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
					last_n_days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
					last_n_days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
					include_unconfirmed: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
					last_n_days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					days: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					days: numeric.nullish(),
					in_status: numeric.nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					days: numeric.nullish(),
					include_unconfirmed: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					is_claimed: z.boolean().nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					operator: z.string().nullish(),
					count: numeric.nullish(),
					memberships: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
					memberships: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					exists: z.boolean().nullish(),
					offering_types: z.array(numeric).nullish(),
				}),
				z.looseObject({
					condition_type: z.string().nullish(),
					lead_sources: z.array(numeric).nullish(),
				}),
			]),
		)
		.nullish(),
	condition_match_type: z.string().nullish(),
	enabled: z.boolean().nullish(),
});
const outCRMActionType = z.looseObject({
	compatible_triggers: z.string().nullish(),
});
const outWorkflowTrigger = z.looseObject({
	template_variables: z.string().nullish(),
});
const inSendFormRequest = z.strictObject({ customer: z.number().int() });
const inPatchedOrderingRequest = z.strictObject({
	ordering: z.array(z.number().int()).optional(),
});
const outOKSuccess = z.looseObject({
	status: z.string().nullish(),
	detail: z.string().nullish(),
});
const outPeriod = z.looseObject({
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
});
const outStartRatio = z.looseObject({
	unavailable_units: numeric.nullish(),
	total_units: numeric.nullish(),
});
const outReactivationRatio = z.looseObject({
	available_units: numeric.nullish(),
	total_units: numeric.nullish(),
});
const outHoldPaymentResolution = z.looseObject({
	prorate_strategy: z.string().nullish(),
	start_billing_period: z
		.looseObject({
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			original_price: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			inactive_period: outPeriod.nullish(),
			ratio: outStartRatio.nullish(),
		})
		.nullish(),
	reactivation_billing_period: z
		.looseObject({
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			original_price: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			active_period: outPeriod.nullish(),
			ratio: outReactivationRatio.nullish(),
			already_paid_price: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	resolution: z
		.looseObject({
			type: z.string().nullish(),
			amount: z
				.looseObject({
					decimal: numeric.nullish(),
					string: z.string().nullish(),
					iso_currency_code: z.string().nullish(),
					currency_symbol: z.string().nullish(),
					currency_symbol_position: z.string().nullish(),
				})
				.nullish(),
			is_customized: z.boolean().nullish(),
		})
		.nullish(),
});
const inCustomerMembershipCancelRequest = z.strictObject({
	forced_expiration_date: z.string().nullable().optional(),
	expected_end_date: z.string().nullable().optional(),
});
const outPlanChangeOptionRead = z.looseObject({
	plan: numeric.nullish(),
	membership: numeric.nullish(),
	name: z.string().nullish(),
	price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	price_with_period: z.string().nullish(),
	billing_period_length: numeric.nullish(),
	direction: z.string().nullish(),
	price_delta: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	price_delta_period: z.string().nullish(),
	effective_date: z.string().nullish(),
	is_prorated: z.boolean().nullish(),
	cancellation_notice_days: numeric.nullish(),
	committed_billing_periods: numeric.nullish(),
	commitment_expiration_scheme: z.string().nullish(),
	customer_can_cancel_online: z.boolean().nullish(),
});
const inShareMembershipRequest = z.strictObject({
	customers: z.array(z.number().int()),
});
const outShareMembership = z.looseObject({
	customers: z.array(numeric).nullish(),
});
const outShare = z.looseObject({
	customer: numeric.nullish(),
	family: z.boolean().nullish(),
	shared: z.boolean().nullish(),
});
const outUsageRead = z.looseObject({
	date: z.string().nullish(),
	usage_periods: z
		.array(
			z.looseObject({
				end_date: z.json().nullish(),
				max_uses: z.json().nullish(),
				offering_type_limits: z
					.array(
						z.looseObject({
							is_extra: z.boolean().nullish(),
							max_uses: z.json().nullish(),
							offering_type: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							prorate_adjustment: z.json().nullish(),
							remaining_count: z.json().nullish(),
							used_count: numeric.nullish(),
						}),
					)
					.nullish(),
				period_type: z.string().nullish(),
				prorate_adjustment: z.json().nullish(),
				remaining_count: z.json().nullish(),
				start_date: z.json().nullish(),
				used_count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const inBulkCreateHoldsRequest = z.strictObject({
	customermembership_ids: z.array(identifier).optional(),
	customer_memberships: z.record(z.string(), z.json()).optional(),
	hold_type: z.enum(['open_ended', 'finite']),
	start_date: z.string(),
	end_date: z.string().optional(),
	disable_prorates: z.boolean().optional(),
	extend_expirations: z.boolean().optional(),
});
const outBulkCreateHolds = z.looseObject({
	customermembership_ids: z.array(identifier).nullish(),
	customer_memberships: z.record(z.string(), z.json()).nullish(),
	hold_type: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	disable_prorates: z.boolean().nullish(),
	extend_expirations: z.boolean().nullish(),
});
const inBulkEditHoldsRequest = z.strictObject({
	customermembership_ids: z.array(identifier).optional(),
	customer_memberships: z.record(z.string(), z.json()).optional(),
	start_date: z.string().optional(),
	end_date: z.string().optional(),
	days_to_add: z.number().int().optional(),
	end_immediately: z.boolean().optional(),
	make_open_ended: z.boolean().optional(),
});
const outBulkEditHolds = z.looseObject({
	customermembership_ids: z.array(identifier).nullish(),
	customer_memberships: z.record(z.string(), z.json()).nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	days_to_add: numeric.nullish(),
	end_immediately: z.boolean().nullish(),
	make_open_ended: z.boolean().nullish(),
});
const inBulkExtendExpirationDatesRequest = z.strictObject({
	customermembership_ids: z.array(identifier).optional(),
	days: z.number().int(),
	customer_memberships: z.record(z.string(), z.json()).optional(),
});
const outBulkExtendExpirationDates = z.looseObject({
	customermembership_ids: z.array(identifier).nullish(),
	days: numeric.nullish(),
	customer_memberships: z.record(z.string(), z.json()).nullish(),
});
const inAddChildRequest = z.strictObject({
	first_name: z.string(),
	last_name: z.string(),
	field_values: z
		.array(
			z.union([
				z.strictObject({ value: z.string(), field: z.string().optional() }),
				z.strictObject({
					value: z.number().int(),
					field: z.string().optional(),
				}),
				z.strictObject({
					value: inValueWriteRequest,
					field: z.string().optional(),
				}),
				z.strictObject({
					value: z.string().optional(),
					field: z.string().optional(),
				}),
				z.strictObject({
					value: z.array(z.string()).optional(),
					field: z.string().optional(),
				}),
			]),
		)
		.optional(),
});
const outMissingRequisites = z.looseObject({
	missing_forms: z.string().nullish(),
	missing_waivers: z.string().nullish(),
	missing_requisites_workflow_url: z.string().nullish(),
});
const outSendMissingFormsEmailResult = z.looseObject({
	success: z.boolean().nullish(),
	reason: z.string().nullish(),
	message: z.string().nullish(),
});
const inBulkDeleteCustomersRequest = z.strictObject({
	customers: z.record(z.string(), z.json()).optional(),
	cancel_active_memberships: z.boolean().optional(),
	cancel_pending_payments: z.boolean().optional(),
});
const inBulkResendInviteRequest = z.strictObject({
	offset: z.number().int().optional(),
	limit: z.number().int().optional(),
	id_gt: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	format: z.enum(['csv', 'json']).optional(),
	segment: z.number().int().optional(),
	columns: z
		.array(
			z.enum([
				'id',
				'full_name',
				'first_name',
				'last_name',
				'email',
				'created_at',
				'deleted_at',
				'is_active',
				'date_of_birth',
				'age',
				'phone_number',
				'address',
				'days_until_birthday',
				'gender',
				'is_claimed',
				'is_new',
				'is_slipping_away',
				'registration_blocked',
				'has_failed_payments',
				'has_retry_payments',
				'family_id',
				'family.id',
				'family',
				'family_name',
				'family.name',
				'family_role',
				'family.role',
				'family_managers',
				'family.managers',
				'venue_id',
				'venue.id',
				'venue',
				'venue_name',
				'venue.name',
				'instructor_id',
				'instructor.id',
				'instructor',
				'instructor_name',
				'instructor.name',
				'referral_code',
				'thumbnail_url',
				'active_customer_memberships',
				'inactive_customer_memberships',
				'on_hold_customer_memberships',
				'referring_member_id',
				'referring_member.id',
				'referring_member',
				'referrering_member_name',
				'referring_member.name',
				'account_credit_balance',
				'total_spend_amount',
				'last_payment_at',
				'last_payment_amount',
				'last_broadcast_at',
				'registered_and_attended_count',
				'registrations_count',
				'attendances_count',
				'late_cancels_count',
				'no_shows_count',
				'latest_registration',
				'next_registration_starts_at',
				'next_registration.starts_at',
				'next_registration',
				'next_registration_id',
				'next_registration.id',
				'next_registration_type',
				'next_registration.type',
				'last_registration_starts_at',
				'last_registration.starts_at',
				'last_registration',
				'last_registration_id',
				'last_registration.id',
				'last_registration_type',
				'last_registration.type',
				'emergency_contact_name',
				'emergency_contact.name',
				'emergency_contact',
				'emergency_contact_relationship',
				'emergency_contact.relationship',
				'emergency_contact_phone',
				'emergency_contact.phone',
				'lead_source',
				'lead_source.name',
				'is_lead',
				'status_slug',
				'status.slug',
				'status',
				'issues',
			]),
		)
		.optional(),
	query: z.string().optional(),
	include_deleted: z.boolean().optional(),
	created_at_lte: z.string().optional(),
	created_at_gte: z.string().optional(),
	latest_registration_starts_at_lte: z.string().optional(),
	latest_registration_starts_at_gte: z.string().optional(),
	next_registration_starts_at_lte: z.string().optional(),
	next_registration_starts_at_gte: z.string().optional(),
	last_registration_starts_at_lte: z.string().optional(),
	last_registration_starts_at_gte: z.string().optional(),
	date_of_birth_lte: z.string().optional(),
	date_of_birth_gte: z.string().optional(),
	created_at_timeframe: z.string().optional(),
	ids: z.array(identifier).optional(),
	is_new: z.boolean().optional(),
	is_claimed: z.boolean().nullable().optional(),
	is_active: z.boolean().optional(),
	is_slipping_away: z.boolean().optional(),
	is_any: z
		.array(
			z.enum([
				'new',
				'claimed',
				'slipping_away',
				'inactive',
				'active',
				'registration_blocked',
				'lead',
			]),
		)
		.optional(),
	registration_blocked: z.boolean().optional(),
	has_account_credit: z.boolean().optional(),
	total_spend_amount_gte: z.string().optional(),
	total_spend_amount_lte: z.string().optional(),
	last_payment_amount_gte: z.string().optional(),
	last_payment_amount_lte: z.string().optional(),
	last_broadcast_at_gte: z.string().optional(),
	last_broadcast_at_lte: z.string().optional(),
	registered_and_attended_count_gte: z.number().int().optional(),
	registered_and_attended_count_lte: z.number().int().optional(),
	active_memberships: z.array(z.number().int()).optional(),
	has_active_membership: z.boolean().optional(),
	has_open_issues: z.boolean().optional(),
	has_failed_payments: z.boolean().optional(),
	assigned_staff: z.array(z.number().int()).optional(),
	status: z.array(z.string()).optional(),
	lead_source: z.array(z.number().int()).optional(),
});
const inConfirmAttendanceParamsRequest = z.strictObject({
	customer: z.number().int(),
});
const inNoshowAttendanceParamsRequest = z.strictObject({
	customer: z.number().int(),
});
const inEventRegisterParamsRequest = z.strictObject({
	customer: z.number().int(),
	customer_membership: z.number().int().optional(),
	comped: z.boolean().optional(),
});
const outEventRegisterSuccess = z.looseObject({
	attendance: numeric.nullish(),
});
const inUnregisterParamsRequest = z.strictObject({
	customer: z.number().int(),
	is_late_cancel: z.boolean().optional(),
});
const outUnregisterRead = z.looseObject({
	late: z.string().nullish(),
	attendance: numeric.nullish(),
});
const outResolvedEventRegistrationTimeline = z.looseObject({
	registration_timeline: linked.nullish(),
	calendar_opens_at: z.string().nullish(),
	registrations_open_at: z.string().nullish(),
	registrations_close_at: z.string().nullish(),
	late_cancels_after: z.string().nullish(),
});
const inEventBulkCancelParamsRequest = z.strictObject({
	events: z.record(z.string(), z.json()),
});
const inEventBulkUncancelParamsRequest = z.strictObject({
	events: z.record(z.string(), z.json()),
});
const outCalendarSourceEventRead = z.looseObject({
	base64_calendar_source_calendar_id: identifier.nullish(),
	calendar_is_primary: z.string().nullish(),
	calendar_name: z.string().nullish(),
	calendar_source_calendar_id: identifier.nullish(),
	calendar_source_created_at: z.string().nullish(),
	calendar_source_event_id: identifier.nullish(),
	calendar_source_updated_at: z.string().nullish(),
	calendar_timezone: z.string().nullish(),
	description: z.string().nullish(),
	end_datetime_utc: z.string().nullish(),
	etag: z.string().nullish(),
	is_all_day: z.boolean().nullish(),
	is_busy: z.boolean().nullish(),
	link: z.string().nullish(),
	location_address: z.string().nullish(),
	location_latitude: numeric.nullish(),
	location_longitude: numeric.nullish(),
	location_name: z.string().nullish(),
	start_datetime_utc: z.string().nullish(),
	status: z.string().nullish(),
	timezone: z.string().nullish(),
	title: z.string().nullish(),
	visibility: z.string().nullish(),
	calendar_source_account: linked.nullish(),
});
const inFeesCalculatorParamsRequest = z.strictObject({
	pre_tax_price: z.string().optional(),
	post_tax_price: z.string().optional(),
	purchase_type: z.enum([
		'event',
		'course',
		'membership',
		'recurring_membership',
		'store',
		'gift_card',
		'joining_fee',
	]),
});
const outCalculatedLineItem = z.looseObject({
	amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	description: z.string().nullish(),
});
const outCalculatedFee = z.looseObject({
	pre_tax_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	post_tax_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	fee_line_items: z.array(outCalculatedLineItem).nullish(),
	rounding_amount: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
});
const inFeesBulkCalculatorParamsRequest = z.strictObject({
	items: z.array(inFeesCalculatorParamsRequest),
});
const outFeesBulkCalculatorResponse = z.looseObject({
	results: z.array(outCalculatedFee).nullish(),
});
const outGiftCardConfigRead = z.looseObject({
	id: identifier.nullish(),
	is_enabled_provider_site: z.boolean().nullish(),
	is_enabled_customer_site: z.boolean().nullish(),
	image_choices: z.array(linked).nullish(),
	amount_choices: z.json().nullish(),
	do_gift_cards_expire: z.boolean().nullish(),
	redemption_expiration_days: numeric.nullish(),
	redemption_email_template: outEmailTemplate.nullish(),
	is_personal_message_enabled: z.boolean().nullish(),
});
const inPatchedGiftCardConfigWriteRequest = z.strictObject({
	is_enabled_provider_site: z.boolean().optional(),
	is_enabled_customer_site: z.boolean().optional(),
	image_choices: z.array(z.number().int()).optional(),
	amount_choices: z.json().optional(),
	do_gift_cards_expire: z.boolean().optional(),
	redemption_expiration_days: z.number().int().optional(),
	redemption_email_template: inEmailTemplateRequest.optional(),
});
const outReadImage = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	url: z.string().nullish(),
	profile: numeric.nullish(),
	original_width: numeric.nullish(),
	original_height: numeric.nullish(),
	user: numeric.nullish(),
	created_at: z.string().nullish(),
});
const outInstructorPayRateCoverage = z.looseObject({
	venues: z.array(linked).nullish(),
});
const outKisiConfig = z.looseObject({
	object: z.json().nullish(),
	enabled: z.boolean().nullish(),
	organization_name: z.string().nullish(),
});
const inKisiConfigRequest = z.strictObject({});
const outMarketingSuiteConfig = z.looseObject({
	object: z.json().nullish(),
	status: z.string().nullish(),
	status_updated_at: z.string().nullish(),
	send_teamup_invite: z.boolean().nullish(),
});
const inPatchedMarketingSuiteConfigWriteRequest = z.strictObject({
	send_teamup_invite: z.boolean().optional(),
});
const outJob = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	result_url: z.string().nullish(),
	total_items: numeric.nullish(),
	complete_items: numeric.nullish(),
});
const outOfferingTypeLimitRead = z.looseObject({
	max_uses: numeric.nullish(),
	is_extra: z.boolean().nullish(),
	allow_zero: z.boolean().nullish(),
	offering_type: z
		.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
		.nullish(),
});
const outPeriodLimitRead = z.looseObject({
	max_uses: numeric.nullish(),
	period: z.string().nullish(),
	type: z.string().nullish(),
	offering_type_limits: z.array(outOfferingTypeLimitRead).nullish(),
});
const outMembershipAllotmentRead = z.looseObject({
	ignore_no_shows: z.boolean().nullish(),
	period_limits: z.array(outPeriodLimitRead).nullish(),
	types: z.array(z.string()).nullish(),
});
const inOfferingTypeLimitUpdateRequest = z.strictObject({
	offering_type: z.number().int(),
	max_uses: z.number().int(),
	is_extra: z.boolean(),
});
const inPeriodLimitUpdateRequest = z.strictObject({
	max_uses: z.number().int(),
	period: z.string(),
	type: z.string(),
	offering_type_limits: z.array(inOfferingTypeLimitUpdateRequest),
});
const inMembershipAllotmentUpdateRequest = z.strictObject({
	ignore_no_shows: z.boolean().optional(),
	types: z.array(z.string()),
	period_limits: z.array(inPeriodLimitUpdateRequest),
});
const inPatchedOrderRequest = z.strictObject({
	ordering: z.record(z.string(), z.number().int()).optional(),
});
const outTeamUpPaymentError = z.looseObject({
	attempt_date: z.string().nullish(),
	details: z.string().nullish(),
});
const outRefereeServiceFeeDiscount = z.looseObject({
	activated_at: z.string().nullish(),
	months_used: numeric.nullish(),
	months_total: numeric.nullish(),
	discount_percentage: numeric.nullish(),
});
const outPromotionAddonDiscount = z.looseObject({
	addon: z.string().nullish(),
	discount_percentage: z.string().nullish(),
});
const outFranchiseFeeIssueManager = z.looseObject({
	name: z.string().nullish(),
});
const outFranchiseFeeIssue = z.looseObject({
	status: z.string().nullish(),
	manager: outFranchiseFeeIssueManager.nullish(),
});
const outProviderAccountStatus = z.looseObject({
	locked_out: z.boolean().nullish(),
	lock_out_override_applied: z.boolean().nullish(),
	teamup_billing: z
		.looseObject({
			in_retry: z.boolean().nullish(),
			retry_count: numeric.nullish(),
			payment_errors: z.array(outTeamUpPaymentError).nullish(),
			subscription: z.looseObject({ id: identifier.nullish() }).nullish(),
			has_payment_method: z.boolean().nullish(),
			is_comped: z.boolean().nullish(),
			referee_service_fee_discount: outRefereeServiceFeeDiscount.nullish(),
			promotion: z
				.looseObject({
					code: z.string().nullish(),
					status: z.string().nullish(),
					redeemed_at: z.string().nullish(),
					discounted_invoices_total: numeric.nullish(),
					discounted_invoices_used: numeric.nullish(),
					service_fee_discount_percentage: z.string().nullish(),
					addon_discounts: z.array(outPromotionAddonDiscount).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	franchise_fee_issues: z.array(outFranchiseFeeIssue).nullish(),
	go_cardless: z
		.looseObject({
			verified: z.boolean().nullish(),
			verify_url: z.string().nullish(),
		})
		.nullish(),
	stripe: z
		.looseObject({
			charges_enabled: z.boolean().nullish(),
			payouts_enabled: z.boolean().nullish(),
			verify_current_deadline: z.string().nullish(),
			stripe_dashboard_url: z.string().nullish(),
		})
		.nullish(),
});
const outCustomerReferralSettingsRead = z.looseObject({
	enabled: z.boolean().nullish(),
	referral_reward_type: z.string().nullish(),
	referral_bonus_credit: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	signup_free_membership: z.union([numeric, linked]).nullish(),
});
const outEmailSettingsRead = z.looseObject({
	base_template: z.string().nullish(),
});
const outProviderEntitlements = z.looseObject({
	custom_branded_app: z.boolean().nullish(),
	teamup_perform: z.boolean().nullish(),
	perform_cap: z.boolean().nullish(),
	marketing_suite: z.boolean().nullish(),
});
const outProviderPlatformSubscription = z.looseObject({
	current_billing_period: z
		.looseObject({
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
		})
		.nullish(),
});
const outProviderTheme = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	homescreen_logo: z
		.looseObject({
			id: identifier.nullish(),
			url: z.string().nullish(),
			original_width: numeric.nullish(),
			original_height: numeric.nullish(),
		})
		.nullish(),
	accent_color: z.string().nullish(),
	underlay_background_color: z.string().nullish(),
});
const inPatchedProviderThemeRequest = z.strictObject({
	homescreen_logo: z
		.strictObject({
			id: identifier.optional(),
			url: z.string().optional(),
			original_width: z.number().optional(),
			original_height: z.number().int().optional(),
		})
		.nullable()
		.optional(),
});
const outTrialStatus = z.looseObject({
	status: z.string().nullish(),
	has_payment_method: z.boolean().nullish(),
	billing_date: z.string().nullish(),
	is_blocked: z.boolean().nullish(),
	trial_customers_count: numeric.nullish(),
	days_total: numeric.nullish(),
	days_remaining: numeric.nullish(),
	show_chat: z.boolean().nullish(),
	only_customer: z
		.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
		.nullish(),
});
const inRegistrationEligibilityParamsRequest = z.strictObject({
	target_type: z.enum([
		'appointment_slot',
		'room_rental_slot',
		'class',
		'checkin',
	]),
	event: z.number().int().optional(),
	appointment_slot: z.string().optional(),
	room_rental_slot: z.string().optional(),
	checkin_date: z.string().optional(),
	checkin_venue: z.number().int().optional(),
	customer: z.number().int(),
});
const inSlotRegisterParamsRequest = z.strictObject({
	customer: z.number().int(),
	customer_membership: z.number().int().optional(),
});
const outSlotRegisterSuccess = z.looseObject({
	attendance: numeric.nullish(),
	event: numeric.nullish(),
});
const inOrderCheckoutRequest = z.strictObject({
	order: z.number().int(),
	return_to: z.string().optional(),
});
const outOrderCheckoutRead = z.looseObject({ next_url: z.string().nullish() });
const inProductReorderRequest = z.strictObject({
	id: identifier,
	ordering: z.number().int(),
});
const inPatchedProductBulkReorderRequest = z.strictObject({
	products: z.array(inProductReorderRequest).optional(),
});
const outProviderStoreSettingsRead = z.looseObject({
	provider: numeric.nullish(),
	enabled: z.boolean().nullish(),
	purchase_terms: z.string().nullish(),
});
const inPatchedProviderStoreSettingsUpdateRequest = z.strictObject({
	enabled: z.boolean().optional(),
	purchase_terms: z.string().optional(),
});
const inPatchedBlockedTimesRequest = z.strictObject({
	data: z
		.array(
			z.union([
				z.strictObject({
					date: z.string(),
					blocked_times: z.array(inIntervalsRequest),
					applicable_to_availability_schedule_type: z
						.enum(['IU', 'RRTL', 'GC'])
						.optional(),
					venue: z.number().int().nullable().optional(),
				}),
				z.strictObject({
					date: z.string(),
					blocked_times: z.array(inIntervalsRequest),
					applicable_to_availability_schedule_type: z
						.enum(['IU', 'RRTL', 'GC'])
						.optional(),
					instructor: z.number().int().nullable().optional(),
				}),
			]),
		)
		.optional(),
	applicable_to_availability_schedule_type: z
		.enum(['IU', 'RRTL', 'GC'])
		.optional(),
});
const outBlockedTimes = z.looseObject({
	data: z
		.array(
			z.union([
				z.looseObject({
					date: z.string().nullish(),
					blocked_times: z.array(outIntervals).nullish(),
					created_at: z.string().nullish(),
					applicable_to_availability_schedule_type: z.string().nullish(),
					venue: numeric.nullish(),
				}),
				z.looseObject({
					date: z.string().nullish(),
					blocked_times: z.array(outIntervals).nullish(),
					created_at: z.string().nullish(),
					applicable_to_availability_schedule_type: z.string().nullish(),
					instructor: numeric.nullish(),
				}),
			]),
		)
		.nullish(),
	applicable_to_availability_schedule_type: z.string().nullish(),
});
const inPatchedInstructorRequest = z.strictObject({
	permissions: z
		.strictObject({
			email_notifications: z.boolean().optional(),
			revenue: z.boolean().optional(),
			attendances: z.boolean().optional(),
			super_admin: z.boolean().optional(),
			customers: z.boolean().optional(),
			discount_codes: z.boolean().optional(),
			manage_events: z.boolean().optional(),
			store: z.boolean().optional(),
			developer: z.boolean().optional(),
			customer_payments: z.boolean().optional(),
			instructor_attendances: z.boolean().optional(),
			instructor_manage_events: z.boolean().optional(),
			pos: z.boolean().optional(),
			crm_all_customer_records: z.boolean().optional(),
			crm_own_customer_records: z.boolean().optional(),
			crm_lifecycle_status_admin: z.boolean().optional(),
			perform_by_boxmate: z.boolean().optional(),
			marketing_suite: z.boolean().optional(),
			on_demand: z.boolean().optional(),
			kiosk: z.boolean().optional(),
		})
		.optional(),
});
const inArchiveAndCopyRequest = z.strictObject({
	apply_signatures: z.boolean().optional(),
});
const outArchiveAndCopyResponse = z.looseObject({
	waiver: z
		.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			text: z.string().nullish(),
			object: z.json().nullish(),
			status: z.string().nullish(),
			when_required: z.array(z.string()).nullish(),
			signature_image_required: z.boolean().nullish(),
			offering_types: z.union([z.string(), z.array(linked)]).nullish(),
			memberships: z.union([z.string(), z.array(linked)]).nullish(),
			timing_mode: z.string().nullish(),
			created_datetime: z.string().nullish(),
			offering_type_settings: z.array(linked).nullish(),
			membership_settings: z.array(linked).nullish(),
			can_edit: z.boolean().nullish(),
			signed_profile_waiver_count: numeric.nullish(),
		})
		.nullish(),
	job: z
		.looseObject({
			id: identifier.nullish(),
			object: z.json().nullish(),
			result_url: z.string().nullish(),
			total_items: numeric.nullish(),
			complete_items: numeric.nullish(),
		})
		.nullish(),
});
const inSendWaiverRequest = z.strictObject({ customer: z.number().int() });
const outWebhook = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	destination: z.union([numeric, linked]).nullish(),
	feed_item: z
		.union([
			numeric,
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				type: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		])
		.nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	next_attempt_at: z.string().nullish(),
	delivery_attempts: z.array(linked).nullish(),
});
const outCourseMemberRegistrationState = z.looseObject({
	customer: numeric.nullish(),
	name: z.string().nullish(),
	registration_blocked: z.boolean().nullish(),
	prerequisites: z
		.looseObject({
			forms: z.array(linked).nullish(),
			waivers: z.array(linked).nullish(),
			unfulfilled_requisites: z.array(linked).nullish(),
			deferred_forms: z.array(linked).nullish(),
			deferred_waivers: z.array(linked).nullish(),
			completion_url: z.string().nullish(),
		})
		.nullish(),
	series: z.array(linked).nullish(),
});
const outCourseRegistrationState = z.looseObject({
	members: z.array(outCourseMemberRegistrationState).nullish(),
});
const inBroadcastMessageCreateRequest = z.strictObject({
	message: z.string(),
	subject: z.string().nullable().optional(),
	channel: z.enum(['sms', 'email']).optional(),
	use_case: z.enum(['marketing', 'general']),
	target_recipients: z.union([
		z.strictObject({
			query: z.record(z.string(), z.json()),
			query_type: z.enum(['attendance']),
		}),
		z.strictObject({
			query: z.record(z.string(), z.json()),
			query_type: z.enum(['customer']),
		}),
	]),
	defer_sending: z.boolean().optional(),
});

const attendancesListInput = z.strictObject({
	provider_id: segment.optional(),
	counts_toward_membership: z.number().int().optional(),
	customer: z.array(z.number().int()).optional(),
	event: z.array(z.number().int()).optional(),
	event_applicable_to_recurring_reservation: z.number().int().optional(),
	event_local_starts_at_gte: z.string().optional(),
	event_local_starts_at_lte: z.string().optional(),
	event_starts_at_gte: z.string().optional(),
	event_starts_at_lte: z.string().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z
		.array(
			z.enum([
				'-customer.created_at',
				'-event_starts_at',
				'customer.created_at',
				'event_starts_at',
			]),
		)
		.optional(),
	status: z
		.array(
			z.enum([
				'not_registered',
				'registered',
				'attended',
				'no_show',
				'late_cancelled',
				'plans_to_attend',
			]),
		)
		.optional(),
	venue: z.array(z.number().int()).optional(),
});
const attendancesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const availabilityOfferingsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const availabilitySchedulesListInput = z.strictObject({
	provider_id: segment.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const availabilitySchedulesGetInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const availabilitySchedulesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	body: z.union([
		z.strictObject({
			name: z.string().optional(),
			venue: z.number().int().nullable().optional(),
			default_monday: z.array(inIntervalsRequest).optional(),
			default_tuesday: z.array(inIntervalsRequest).optional(),
			default_wednesday: z.array(inIntervalsRequest).optional(),
			default_thursday: z.array(inIntervalsRequest).optional(),
			default_friday: z.array(inIntervalsRequest).optional(),
			default_saturday: z.array(inIntervalsRequest).optional(),
			default_sunday: z.array(inIntervalsRequest).optional(),
			schedule_type: z.enum(['IU', 'RRTL', 'GC']).optional(),
		}),
		z.strictObject({
			name: z.string().optional(),
			venue: z.number().int().nullable().optional(),
			default_monday: z.array(inIntervalsRequest).optional(),
			default_tuesday: z.array(inIntervalsRequest).optional(),
			default_wednesday: z.array(inIntervalsRequest).optional(),
			default_thursday: z.array(inIntervalsRequest).optional(),
			default_friday: z.array(inIntervalsRequest).optional(),
			default_saturday: z.array(inIntervalsRequest).optional(),
			default_sunday: z.array(inIntervalsRequest).optional(),
			schedule_type: z.enum(['IU', 'RRTL', 'GC']).optional(),
			instructor: z.number().int(),
		}),
	]),
});
const availabilitySchedulesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: z.union([
		z.strictObject({
			name: z.string().optional(),
			venue: z.number().int().nullable().optional(),
			default_monday: z.array(inIntervalsRequest).optional(),
			default_tuesday: z.array(inIntervalsRequest).optional(),
			default_wednesday: z.array(inIntervalsRequest).optional(),
			default_thursday: z.array(inIntervalsRequest).optional(),
			default_friday: z.array(inIntervalsRequest).optional(),
			default_saturday: z.array(inIntervalsRequest).optional(),
			default_sunday: z.array(inIntervalsRequest).optional(),
			schedule_type: z.enum(['IU', 'RRTL', 'GC']).optional(),
		}),
		z.strictObject({
			name: z.string().optional(),
			venue: z.number().int().nullable().optional(),
			default_monday: z.array(inIntervalsRequest).optional(),
			default_tuesday: z.array(inIntervalsRequest).optional(),
			default_wednesday: z.array(inIntervalsRequest).optional(),
			default_thursday: z.array(inIntervalsRequest).optional(),
			default_friday: z.array(inIntervalsRequest).optional(),
			default_saturday: z.array(inIntervalsRequest).optional(),
			default_sunday: z.array(inIntervalsRequest).optional(),
			schedule_type: z.enum(['IU', 'RRTL', 'GC']).optional(),
			instructor: z.number().int(),
		}),
	]),
});
const availabilitySchedulesDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const closuresListInput = z.strictObject({
	provider_id: segment.optional(),
	closure_date_gte: z.string().optional(),
	closure_date_lte: z.string().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const closuresDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const checkoutsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const checkoutsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const checkoutsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inUniversalCheckoutWriteRequest,
});
const checkoutsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const contentListInput = z.strictObject({
	provider_id: segment.optional(),
	active_customer: z.number().int().optional(),
	collection: z.number().int().optional(),
	expand: z.array(z.string()).optional(),
	favorited_by: z.number().optional(),
	fields: z.array(z.string()).optional(),
	instructor: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
	tags: z.array(z.number().int()).optional(),
});
const contentGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const contentCollectionsListInput = z.strictObject({
	provider_id: segment.optional(),
	active_customer: z.number().int().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	membership: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const contentCollectionsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const contentFiltersListInput = z.strictObject({
	provider_id: segment.optional(),
	collection: z.number().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const courseSeriesListInput = z.strictObject({
	provider_id: segment.optional(),
	course: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const courseSeriesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const courseSessionsListInput = z.strictObject({
	provider_id: segment.optional(),
	course: z.array(z.number().int()).optional(),
	ends_at_gte: z.string().optional(),
	ends_at_lte: z.string().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	instructors: z.number().int().optional(),
	local_starts_at_gte: z.string().optional(),
	local_starts_at_lte: z.string().optional(),
	occupancy_status: z
		.array(
			z.enum([
				'full',
				'not_full',
				'has_registrations',
				'has_waitlist',
				'empty',
			]),
		)
		.optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	series: z.array(z.number().int()).optional(),
	sort: z.array(z.enum(['-start', 'start'])).optional(),
	start_gte: z.string().optional(),
	start_lte: z.string().optional(),
	starts_at_gte: z.string().optional(),
	starts_at_lte: z.string().optional(),
	status: z.array(z.enum(['active', 'cancelled'])).optional(),
	venues: z.array(z.number().int()).optional(),
});
const courseSessionsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const coursesListInput = z.strictObject({
	provider_id: segment.optional(),
	category: z.array(z.number().int()).optional(),
	ends_on_gte: z.string().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	published: z.boolean().optional(),
	registered: z.boolean().optional(),
	status: z.array(z.enum(['active', 'cancelled'])).optional(),
	timeframe: z
		.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
		.optional(),
	timezone: z.string().optional(),
});
const coursesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	timezone: z.string().optional(),
});
const statusEvaluationsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z
		.array(
			z.enum([
				'queued',
				'dispatching',
				'in_progress',
				'completed',
				'cancelled',
			]),
		)
		.optional(),
});
const statusEvaluationsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const segmentsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const segmentsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const segmentsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCustomerSegmentCreateRequest,
});
const segmentsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedCustomerSegmentUpdateRequest,
});
const segmentsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const interactionsListInput = z.strictObject({
	provider_id: segment.optional(),
	customer: z.number().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const interactionsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCRMInteractionWriteRequest,
});
const leadFormsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const leadFormsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const leadFormsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inLeadFormRequest,
});
const leadFormsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedLeadFormRequest,
});
const leadFormsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const leadSourcesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const leadSourcesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const leadSourcesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inLeadSourceRequest,
});
const leadSourcesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedLeadSourceRequest,
});
const statusChangesListInput = z.strictObject({
	provider_id: segment.optional(),
	customer: z.number().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const statusChangesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const statusesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const statusesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const statusesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inCRMStatusWriteRequest,
});
const workflowActionsListInput = z.strictObject({
	provider_id: segment.optional(),
	action_type: z.array(z.enum(['email_customer', 'email_staff'])).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	workflow_trigger: z
		.enum(['customer_status.changed', 'lead_form.submitted'])
		.optional(),
});
const workflowActionsGetInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const workflowActionsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	body: z.union([
		z.strictObject({
			name: z.string().nullable().optional(),
			action_type: z.enum(['email_customer', 'email_staff']),
			workflow: z.number().int(),
			conditions: z.array(
				z.union([
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						label: z.string(),
					}),
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						new_status: z.string().nullable().optional(),
						old_status: z.string().nullable().optional(),
					}),
				]),
			),
			enabled: z.boolean().optional(),
			email_template: inEmailTemplateRequest,
			scheduled_delay: z.string().nullable(),
			use_case: z.enum(['marketing', 'general']).optional(),
		}),
		z.strictObject({
			name: z.string().nullable().optional(),
			action_type: z.enum(['email_customer', 'email_staff']),
			workflow: z.number().int(),
			conditions: z.array(
				z.union([
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						label: z.string(),
					}),
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						new_status: z.string().nullable().optional(),
						old_status: z.string().nullable().optional(),
					}),
				]),
			),
			enabled: z.boolean().optional(),
			email_template: inEmailTemplateRequest,
			scheduled_delay: z.string().nullable(),
		}),
	]),
});
const workflowActionsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: z.union([
		z.strictObject({
			name: z.string().nullable().optional(),
			action_type: z.enum(['email_customer', 'email_staff']),
			workflow: z.number().int(),
			conditions: z.array(
				z.union([
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						label: z.string(),
					}),
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						new_status: z.string().nullable().optional(),
						old_status: z.string().nullable().optional(),
					}),
				]),
			),
			enabled: z.boolean().optional(),
			email_template: inEmailTemplateRequest,
			scheduled_delay: z.string().nullable(),
			use_case: z.enum(['marketing', 'general']).optional(),
		}),
		z.strictObject({
			name: z.string().nullable().optional(),
			action_type: z.enum(['email_customer', 'email_staff']),
			workflow: z.number().int(),
			conditions: z.array(
				z.union([
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						label: z.string(),
					}),
					z.strictObject({
						condition_type: z.enum(['status_change', 'customer_label']),
						operator: z.enum(['equals', 'not_equals']),
						new_status: z.string().nullable().optional(),
						old_status: z.string().nullable().optional(),
					}),
				]),
			),
			enabled: z.boolean().optional(),
			email_template: inEmailTemplateRequest,
			scheduled_delay: z.string().nullable(),
		}),
	]),
});
const workflowActionsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const workflowsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const workflowsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const workflowsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCRMWorkflowCreateRequest,
});
const workflowsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedCRMWorkflowUpdateRequest,
});
const customerFieldValuesListInput = z.strictObject({
	provider_id: segment.optional(),
	customers: z.array(z.number().int()).optional(),
	field: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const customerFieldValuesGetInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const customerFieldsListInput = z.strictObject({
	provider_id: segment.optional(),
	applicable_scenario: z
		.enum([
			'child_signup',
			'customer_registration',
			'non_participating_parent',
			'participating_parent',
			'provider_new_customer_form',
		])
		.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	forms: z.array(z.number().int()).optional(),
	include_virtual: z.boolean().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	system_use: z.enum(['date_of_birth', 'marketing_preference']).optional(),
});
const customerFieldsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const customerFieldsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCustomerFieldCreateUpdateRequest,
});
const customerFieldsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedCustomerFieldCreateUpdateRequest,
});
const customerFieldsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const formSubmissionsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const formSubmissionsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const formSubmissionsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCustomerFormSubmissionRequest,
});
const formsListInput = z.strictObject({
	provider_id: segment.optional(),
	applicable_to: z
		.array(
			z.enum([
				'all_offering_types',
				'all_memberships',
				'at_least_one_membership',
				'at_least_one_offering_type',
			]),
		)
		.optional(),
	applicable_to_memberships: z.array(z.number().int()).optional(),
	applicable_to_offering_types: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	no_signup: z.boolean().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	submitted_by: z.array(z.number().int()).optional(),
});
const formsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const formsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCustomerFormCreateUpdateRequest,
});
const formsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedCustomerFormCreateUpdateRequest,
});
const formsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const customerIssuesListInput = z.strictObject({
	provider_id: segment.optional(),
	customer: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	importance: z
		.array(z.enum(['flag_on_profile', 'normal', 'closed']))
		.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	provider_managed: z.boolean().optional(),
	status: z.number().int().optional(),
});
const customerIssuesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const membershipHoldsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const membershipHoldsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const customerMembershipsListInput = z.strictObject({
	provider_id: segment.optional(),
	active_hold_end_date_gte: z.string().optional(),
	active_hold_end_date_lte: z.string().optional(),
	active_hold_start_date_gte: z.string().optional(),
	active_hold_start_date_lte: z.string().optional(),
	customer: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	expiration_date_gte: z.string().optional(),
	expiration_date_lte: z.string().optional(),
	fields: z.array(z.string()).optional(),
	has_active_hold: z.boolean().optional(),
	has_expiration_date: z.boolean().optional(),
	ids: z.array(identifier).optional(),
	membership: z.array(z.number().int()).optional(),
	membership_type: z.array(z.enum(['pack', 'recurring', 'prepaid'])).optional(),
	owned_or_shared_with_customer: z.number().optional(),
	owned_or_shared_with_family: z.number().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z
		.array(
			z.enum([
				'-expiration_date',
				'-membership.name',
				'-membership.type',
				'-start_date',
				'-status',
				'expiration_date',
				'membership.name',
				'membership.type',
				'start_date',
				'status',
			]),
		)
		.optional(),
	start_date_gte: z.string().optional(),
	start_date_lte: z.string().optional(),
	status: z
		.array(z.enum(['active', 'hold', 'complete', 'cancelled']))
		.optional(),
});
const customerMembershipsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const customerMembershipsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCustomerMembershipCreateRequest,
});
const registrationBlocksListInput = z.strictObject({
	provider_id: segment.optional(),
	customer: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	is_active: z.boolean().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const registrationBlocksGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const discountRulesListInput = z.strictObject({
	provider_id: segment.optional(),
	discount_code: z.number().int().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const discountRulesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const discountRulesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inDiscountCodeApplicabilityWriteRequest,
});
const discountRulesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedDiscountCodeApplicabilityWriteRequest,
});
const discountRulesDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const discountGroupsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const discountCodesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	group: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
	status: z.enum(['active', 'inactive']).optional(),
});
const discountCodesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const discountCodesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inDiscountCodeCreateRequest,
});
const discountCodesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedDiscountUpdateUpdateRequest,
});
const eventsListInput = z.strictObject({
	provider_id: segment.optional(),
	active_customer: z.number().int().optional(),
	applicable_to_recurring_reservation: z.number().int().optional(),
	category: z.array(z.number().int()).optional(),
	ends_at_gte: z.string().nullable().optional(),
	ends_at_lte: z.string().nullable().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	ids: z.array(identifier).optional(),
	instructors: z.number().int().optional(),
	local_starts_at_gte: z.string().optional(),
	local_starts_at_lte: z.string().optional(),
	max_allowed_age: z.number().int().optional(),
	min_allowed_age: z.number().int().optional(),
	occupancy_status: z
		.array(
			z.enum([
				'full',
				'has_registrations',
				'has_waitlist',
				'empty',
				'not_full',
			]),
		)
		.optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	registration_timelines: z.array(z.number().int()).optional(),
	sort: z.array(z.enum(['-end', '-start', 'end', 'start'])).optional(),
	start_gte: z.string().optional(),
	start_lte: z.string().optional(),
	starts_at_gte: z.string().optional(),
	starts_at_lte: z.string().optional(),
	status: z.array(z.enum(['active', 'cancelled'])).optional(),
	venues: z.array(z.number().int()).optional(),
});
const eventsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const eventsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		starts_at: z.string(),
		ends_at: z.string(),
		name: z.string(),
		venue: z.number().int(),
		offering_type: z.number().int(),
		instructors: z.array(z.number().int()),
		category: z.number().int().nullable().optional(),
		max_occupancy: z.number().int().nullable().optional(),
		description: z.string().nullable().optional(),
		registration_timelines: z.array(z.number().int()).nullable().optional(),
		calendar_opens_at: z.string().nullable().optional(),
		external_id: identifier.nullable().optional(),
	}),
});
const eventsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: z.strictObject({
		starts_at: z.string(),
		ends_at: z.string(),
		name: z.string(),
		venue: z.number().int(),
		instructors: z.array(z.number().int()),
		category: z.number().int().nullable().optional(),
		max_occupancy: z.number().int().nullable().optional(),
		description: z.string().nullable().optional(),
		registration_timelines: z.array(z.number().int()).nullable().optional(),
		calendar_opens_at: z.string().nullable().optional(),
		notify: z
			.strictObject({
				email: z
					.strictObject({
						send: z.boolean().optional(),
						message: z.string().nullable().optional(),
					})
					.nullable()
					.optional(),
			})
			.nullable()
			.optional(),
	}),
});
const calendarAccountsListInput = z.strictObject({
	provider_id: segment.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const calendarAccountsGetInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const calendarAccountsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const calendarSyncListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const calendarSyncGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const calendarSyncCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inProviderUserReciprocalCalendarSettingsCreateRequest,
});
const calendarSyncUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedProviderUserReciprocalCalendarSettingsUpdateRequest,
});
const calendarSyncDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const giftCardsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const payRatesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	instructor: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z.array(z.enum(['active', 'archived'])).optional(),
});
const payRatesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const payRatesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inInstructorPayRateCreateRequest,
});
const payRatesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedInstructorPayRateUpdateRequest,
});
const instructorsListInput = z.strictObject({
	provider_id: segment.optional(),
	content_collection: z.number().optional(),
	events: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	offering_type: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
});
const instructorsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const instructorsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inInstructorCreateRequest,
});
const kisiGroupsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const kisiGroupsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const wellhubVenuesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const wellhubVenuesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inGympassVenueMappingCreateRequest,
});
const wellhubVenuesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inGympassVenueMappingUpdateRequest,
});
const wellhubVenuesDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const invoicesListInput = z.strictObject({
	provider_id: segment.optional(),
	customer_membership: z.number().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.enum(['-due_date', '-id', 'due_date', 'id'])).optional(),
	status: z
		.array(
			z.enum([
				'open',
				'paid',
				'pending_offline',
				'pending',
				'failed',
				'voided',
				'retrying',
				'retry_failed',
				'upcoming',
				'draft',
				'skipped',
			]),
		)
		.optional(),
	store_order: z.number().optional(),
});
const invoicesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const membershipCategoriesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const membershipCategoriesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inMembershipCategoryCreateRequest,
});
const membershipCategoriesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedMembershipCategoryUpdateRequest,
});
const membershipCategoriesDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const paymentPlansListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	membership: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const paymentPlansGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const paymentPlansCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inMembershipPaymentPlanCreateRequest,
});
const paymentPlansUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedMembershipPaymentPlanUpdateRequest,
});
const penaltySystemsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z.array(z.enum(['active', 'archived'])).optional(),
});
const penaltySystemsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const penaltySystemsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inMembershipPenaltySystemWriteRequest,
});
const penaltySystemsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedMembershipPenaltySystemWriteRequest,
});
const membershipGrantsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	membership: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const membershipGrantsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inMembershipRegistrationGrantRequest,
});
const membershipTermsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	membership: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const membershipTermsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inMembershipTermsUpdateRequest,
});
const membershipsListInput = z.strictObject({
	provider_id: segment.optional(),
	allow_repeat_purchases: z.boolean().optional(),
	categories: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	for_sale: z.boolean().optional(),
	forms: z.array(z.number().int()).optional(),
	is_dropin: z.boolean().optional(),
	name_contains: z.string().optional(),
	offering_type: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	permits_registration_for_course: z.number().int().optional(),
	permits_registration_for_event: z.number().int().optional(),
	visible_to_customers: z.boolean().optional(),
	waivers: z.array(z.number().int()).optional(),
});
const membershipsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const membershipsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.union([
		z.strictObject({
			name: z.string(),
			type: z.enum(['prepaid_plan']).optional(),
			description: z.string().nullable().optional(),
			category: z.number().int(),
			for_sale: z.boolean().optional(),
			allow_repeat_purchases: z.boolean(),
			visible_to_customers: z.boolean(),
			purchasable_only_by_provider: z.boolean(),
			new_customers_only: z.boolean(),
			one_time_fee: z.string(),
			begin_on_first_registration: z.boolean().optional(),
			duration: z.number().int().optional(),
			duration_unit: z.enum(['days', 'weeks', 'months']).optional(),
			start_date: z.string().nullable().optional(),
			expiration_date: z.string().nullable().optional(),
			use_prorate: z.boolean().optional(),
		}),
		z.strictObject({
			name: z.string(),
			type: z.enum(['recurring_plan']).optional(),
			description: z.string().nullable().optional(),
			category: z.number().int(),
			for_sale: z.boolean().optional(),
			allow_repeat_purchases: z.boolean(),
			visible_to_customers: z.boolean(),
			purchasable_only_by_provider: z.boolean(),
			new_customers_only: z.boolean(),
		}),
		z.strictObject({
			name: z.string(),
			type: z.enum(['pack']).optional(),
			description: z.string().nullable().optional(),
			category: z.number().int(),
			for_sale: z.boolean().optional(),
			allow_repeat_purchases: z.boolean(),
			visible_to_customers: z.boolean(),
			purchasable_only_by_provider: z.boolean(),
			new_customers_only: z.boolean(),
			one_time_fee: z.string(),
			begin_on_first_registration: z.boolean().optional(),
			duration: z.number().int().optional(),
			duration_unit: z.enum(['days', 'weeks', 'months']).optional(),
			start_date: z.string().nullable().optional(),
			expiration_date: z.string().nullable().optional(),
		}),
	]),
});
const membershipsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: z.union([
		z.strictObject({
			name: z.string(),
			type: z.enum(['prepaid_plan']).optional(),
			description: z.string().nullable().optional(),
			category: z.number().int(),
			for_sale: z.boolean().optional(),
			allow_repeat_purchases: z.boolean(),
			visible_to_customers: z.boolean(),
			purchasable_only_by_provider: z.boolean(),
			new_customers_only: z.boolean(),
			one_time_fee: z.string(),
			begin_on_first_registration: z.boolean().optional(),
			duration: z.number().int().optional(),
			duration_unit: z.enum(['days', 'weeks', 'months']).optional(),
			start_date: z.string().nullable().optional(),
			expiration_date: z.string().nullable().optional(),
			use_prorate: z.boolean().optional(),
		}),
		z.strictObject({
			name: z.string(),
			type: z.enum(['recurring_plan']).optional(),
			description: z.string().nullable().optional(),
			category: z.number().int(),
			for_sale: z.boolean().optional(),
			allow_repeat_purchases: z.boolean(),
			visible_to_customers: z.boolean(),
			purchasable_only_by_provider: z.boolean(),
			new_customers_only: z.boolean(),
		}),
		z.strictObject({
			name: z.string(),
			type: z.enum(['pack']).optional(),
			description: z.string().nullable().optional(),
			category: z.number().int(),
			for_sale: z.boolean().optional(),
			allow_repeat_purchases: z.boolean(),
			visible_to_customers: z.boolean(),
			purchasable_only_by_provider: z.boolean(),
			new_customers_only: z.boolean(),
			one_time_fee: z.string(),
			begin_on_first_registration: z.boolean().optional(),
			duration: z.number().int().optional(),
			duration_unit: z.enum(['days', 'weeks', 'months']).optional(),
			start_date: z.string().nullable().optional(),
			expiration_date: z.string().nullable().optional(),
		}),
	]),
});
const offeringCategoriesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const offeringsListInput = z.strictObject({
	provider_id: segment.optional(),
	availability_schedule_venue: z.array(z.number().int()).optional(),
	default_appointment_default_venue: z.array(z.number().int()).optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	forms: z.array(z.number().int()).optional(),
	has_active_sessions: z.boolean().optional(),
	has_sessions_at_venue: z.array(z.number().int()).optional(),
	id: z.array(identifier).optional(),
	instructor: z.array(z.number().int()).optional(),
	is_age_restricted: z.boolean().optional(),
	name_contains: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	schedule_type: z
		.array(z.enum(['class', 'course', 'appointment', 'room_rental']))
		.optional(),
	sort: z.array(z.enum(['-name', '-order', 'name', 'order'])).optional(),
	status: z.enum(['active', 'archived']).optional(),
	waivers: z.array(z.number().int()).optional(),
});
const offeringsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const offeringsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.looseObject({
		name: z.string().min(1),
		description: z.string().optional(),
		category: identifier.optional(),
		schedule_type: z.string().optional(),
		dropin_price_decimal: z.string().nullable().optional(),
		cancellation_notice_interval: z.number().int().optional(),
		registrations_open_interval: z.number().int().optional(),
		registrations_close_interval: z.number().int().optional(),
		customer_visibility: z.string().optional(),
		memberships: z.array(identifier).optional(),
	}),
});
const offeringsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedOfferingTypeUpdateRequest,
});
const policiesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z.array(z.enum(['active', 'archived'])).optional(),
});
const policiesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const businessesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const businessesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const purchaseFeesListInput = z.strictObject({
	provider_id: segment.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const purchaseFeesGetInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const registrationOptionsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	ids: z.array(identifier).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const registrationTimelinesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const slotsListInput = z.strictObject({
	provider_id: segment.optional(),
	available_slots_only: z.boolean().nullable().optional(),
	end_date: z.string().optional(),
	ends_at: z.string().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	instructor: z.number().int().optional(),
	offering_type: z.number().int(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	start_date: z.string().optional(),
	starts_at: z.string().optional(),
	timezone: z.string().optional(),
	venue_rooms: z.string().optional(),
});
const slotsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const staffListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	has_any_permissions: z
		.array(
			z.enum([
				'email_notifications',
				'revenue',
				'attendances',
				'super_admin',
				'customers',
				'discount_codes',
				'manage_events',
				'store',
				'developer',
				'customer_payments',
				'instructor_attendances',
				'instructor_manage_events',
			]),
		)
		.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const staffCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inStaffCreateRequest,
});
const storeInventoryListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	product_variant: z.number().int().optional(),
});
const storeInventoryCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inProductVariantInventoryAdjustmentWriteRequest,
});
const storeOrderItemsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	order: z.number().int().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const storeOrderItemsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inOrderItemCreateRequest,
});
const storeOrderItemsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedOrderItemUpdateRequest,
});
const storeOrderItemsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeOrdersListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	is_complete: z.boolean().optional(),
	is_open: z.boolean().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const storeOrdersGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeOrdersCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inOrderCreateRequest,
});
const storeAttributesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const storeAttributesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inProductVariantAttributeRequest,
});
const storeAttributesDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeVariantsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	product: z.number().int().optional(),
	product_variant_detail_id: z.array(identifier).optional(),
	query: z.string().optional(),
});
const storeVariantsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeVariantsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inProductVariantWriteRequest,
});
const storeVariantsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedProductVariantWriteRequest,
});
const storeVariantsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeProductsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: z.array(identifier).optional(),
	is_in_stock: z.boolean().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
	sort: z
		.array(
			z.enum([
				'-inventory_count',
				'-name',
				'-ordering',
				'-status',
				'inventory_count',
				'name',
				'ordering',
				'status',
			]),
		)
		.optional(),
	status: z
		.array(
			z.enum([
				'for_sale_visible',
				'for_sale_hidden',
				'not_for_sale',
				'archived',
			]),
		)
		.optional(),
});
const storeProductsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeProductsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inProductWriteRequest,
});
const storeProductsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedProductWriteRequest,
});
const storeProductsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const roomsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.enum(['-name', '-sequence', 'name', 'sequence'])).optional(),
	status: z.enum(['active', 'archived']).optional(),
	venue: z.string().optional(),
});
const roomsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const roomsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inCreateVenueRoomRequest,
});
const roomsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedUpdateVenueRoomRequest,
});
const venuesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	has_active_sessions: z.boolean().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z.enum(['active', 'archived']).optional(),
});
const venuesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const venuesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		name: z.string(),
		venue_type: z.enum(['physical', 'online']),
		description: z.string().nullable().optional(),
		physical_address: z
			.strictObject({
				street: z.string(),
				street_secondary: z.string().nullable(),
				city: z.string(),
				region: z.string(),
				postal_code: z.string(),
				country: z.string(),
				lat: z.number().optional(),
				lng: z.number().optional(),
			})
			.nullable()
			.optional(),
		timezone: z.string(),
		video_url: z.string().nullable().optional(),
		video_url_type: z.enum(['static', 'zoom']).optional(),
		zoom_user: z.number().int().nullable().optional(),
	}),
});
const venuesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: z.strictObject({
		name: z.string().optional(),
		venue_type: z.enum(['physical', 'online']).optional(),
		description: z.string().nullable().optional(),
		physical_address: z
			.strictObject({
				street: z.string(),
				street_secondary: z.string().nullable(),
				city: z.string(),
				region: z.string(),
				postal_code: z.string(),
				country: z.string(),
				lat: z.number().optional(),
				lng: z.number().optional(),
			})
			.nullable()
			.optional(),
		timezone: z.string().optional(),
		video_url: z.string().nullable().optional(),
		video_url_type: z.enum(['static', 'zoom']).optional(),
		zoom_user: z.number().int().nullable().optional(),
	}),
});
const signedWaiversListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.enum(['-signed_at', 'signed_at'])).optional(),
});
const signedWaiversGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const signedWaiversCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inWaiverAgreementRequest,
});
const waiversListInput = z.strictObject({
	provider_id: segment.optional(),
	applicable_to: z
		.array(z.enum(['all_offering_types', 'all_memberships']))
		.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z.union([z.literal(0), z.literal(2)]).optional(),
});
const waiversGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const waiversCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inWaiverWriteRequest,
});
const waiversUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedWaiverWriteRequest,
});
const webhookDestinationsListInput = z.strictObject({
	provider_id: segment.optional(),
	application: z.number().optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const webhookDestinationsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const webhookDestinationsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inWebhookDestinationRequest,
});
const webhookDestinationsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedWebhookDestinationRequest,
});
const webhookDestinationsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const joiningFeesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const paymentProcessorsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const paymentSubscriptionsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const paymentMethodsListInput = z.strictObject({
	provider_id: segment.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const paymentMethodsDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const recurringBookingsListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z.enum(['active', 'ended']).optional(),
});
const recurringBookingsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const recurringBookingsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedRecurringReservationUpdateRequest,
});
const zoomUsersListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const advisorGetConfigInput = z.strictObject({
	provider_id: segment.optional(),
});
const advisorUpdateConfigInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedBusinessAdvisorConfigUpdateRequest,
});
const advisorListReportsInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.enum(['-available_at', 'available_at'])).optional(),
});
const availabilityOfferingsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	body: inBulkUpdateAvailabilityScheduleOfferingTypeRequest,
});
const availabilitySchedulesRemoveOfferingInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	offering_type_id: segment,
});
const availabilitySchedulesListOverridesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const availabilitySchedulesSetOverridesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inPatchedAvailabilityOverridesRequest,
});
const availabilitySchedulesDeleteOverridesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const bulkActionsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const bulkActionsListResultsInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const closuresCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inBulkCloseParamsRequest,
});
const checkinsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	body: inCheckinCreateRequest,
});
const checkinsGetSettingsInput = z.strictObject({
	provider_id: segment.optional(),
});
const checkinsUpdateSettingsInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedCheckinSettingsRequest,
});
const checkoutsAddItemInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: z.union([
		z.strictObject({ event: z.number().int() }),
		z.strictObject({
			membership: z.number().int(),
			plan: z.number().int(),
			downgrade_from_customer_membership: z.number().int(),
		}),
		z.strictObject({
			quantity: z.number().int(),
			store_product_variant: z.number().int().optional(),
			store_order_item: z.number().int().optional(),
			store_order: z.number().int().optional(),
		}),
		z.strictObject({
			membership: z.number().int(),
			renew_from_customer_membership: z.number().int().nullable().optional(),
		}),
		z.strictObject({
			appointment_slot: z.string().optional(),
			event: z.number().int().optional(),
			customer_membership: z.number().int().optional(),
			customer_membership_checkout_item: z.string().optional(),
		}),
		z.strictObject({
			room_rental_slot: z.string().optional(),
			event: z.number().int().optional(),
			customer_membership: z.number().int().optional(),
			customer_membership_checkout_item: z.string().optional(),
		}),
		z.strictObject({
			room_rental_slot: z.string().optional(),
			event: z.number().int().optional(),
		}),
		z.strictObject({
			event: z.number().int(),
			customer_membership_checkout_item: z.string().optional(),
			customer_membership: z.number().int().optional(),
		}),
		z.strictObject({ course_date: z.number().int() }),
		z.strictObject({
			course_date_series: z.number().int(),
			customer_membership_checkout_item: z.string().optional(),
			customer_membership: z.number().int().optional(),
		}),
		z.strictObject({ membership: z.number().int() }),
		z.strictObject({
			membership: z.number().int(),
			plan: z.number().int(),
			renew_from_customer_membership: z.number().int().nullable().optional(),
		}),
		z.strictObject({ joining_fee: z.number().int() }),
		z.strictObject({
			unit_price: z.string(),
			recipient: z.number().int().nullable().optional(),
			recipient_email: z.string(),
			recipient_name: z.string(),
			deliver_on_date: z.string().nullable().optional(),
			personal_message: z.string().nullable().optional(),
		}),
		z.strictObject({
			appointment_slot: z.string().optional(),
			event: z.number().int().optional(),
		}),
		z.strictObject({
			membership: z.number().int(),
			plan: z.number().int(),
			upgrade_from_customer_membership: z.number().int(),
		}),
		z.strictObject({ course_date_series: z.number().int() }),
	]),
});
const checkoutsGetItemInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	item_id: segment,
});
const checkoutsRemoveItemInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	item_id: segment,
});
const checkoutsSetItemPriceInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	item_id: segment,
	body: inUniversalCheckoutItemPriceRequest,
});
const checkoutsSetItemQuantityInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	item_id: segment,
	body: inUniversalCheckoutItemQuantityRequest,
});
const checkoutsPreviewDiscountInput = z.strictObject({
	provider_id: segment.optional(),
	body: inDiscountCodePreviewWriteRequest,
});
const broadcastsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const broadcastsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedBroadcastMessageUpdateRequest,
});
const broadcastsSendInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const broadcastsGetEmailQuotaInput = z.strictObject({
	provider_id: segment.optional(),
});
const broadcastsPreviewRecipientsInput = z.strictObject({
	provider_id: segment.optional(),
	body: inRecipientsPreviewRequestRequest,
});
const broadcastsSendTestInput = z.strictObject({
	provider_id: segment.optional(),
	body: inSendTestEmailRequest,
});
const penaltyMessagesGetSettingsInput = z.strictObject({
	provider_id: segment.optional(),
});
const penaltyMessagesListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const penaltyMessagesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const penaltyMessagesCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inMembershipPenaltyMessageWriteRequest,
});
const penaltyMessagesUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedMembershipPenaltyMessageWriteRequest,
});
const penaltyMessagesDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const formRemindersGetInput = z.strictObject({
	provider_id: segment.optional(),
});
const formRemindersUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedMissingFormsWaiversSettingsWriteRequest,
});
const formRemindersGetTemplateFieldsInput = z.strictObject({
	provider_id: segment.optional(),
});
const pushSettingsGetInput = z.strictObject({
	provider_id: segment.optional(),
});
const pushSettingsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedPushSettingsWriteRequest,
});
const classRemindersListInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const classRemindersGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const classRemindersCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inEventPushScheduleWriteRequest,
});
const classRemindersUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedEventPushScheduleWriteRequest,
});
const classRemindersDeleteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const crmSettingsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
});
const crmSettingsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inPatchedCRMConfigRequest,
});
const statusesGetDefaultsInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const workflowsGetActionTypeInput = z.strictObject({
	provider_id: segment.optional(),
	type: segment,
});
const workflowsGetTriggerInput = z.strictObject({
	provider_id: segment.optional(),
	trigger: segment,
});
const formsSendInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inSendFormRequest,
});
const formsReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedOrderingRequest,
});
const membershipHoldsGetPaymentResolutionInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const customerMembershipsCancelInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inCustomerMembershipCancelRequest,
});
const customerMembershipsListPlanOptionsInput = z.strictObject({
	provider_id: segment.optional(),
	active_hold_end_date_gte: z.string().optional(),
	active_hold_end_date_lte: z.string().optional(),
	active_hold_start_date_gte: z.string().optional(),
	active_hold_start_date_lte: z.string().optional(),
	customer: z.array(z.number().int()).optional(),
	expiration_date_gte: z.string().optional(),
	expiration_date_lte: z.string().optional(),
	has_active_hold: z.boolean().optional(),
	has_expiration_date: z.boolean().optional(),
	id: segment,
	ids: z.array(identifier).optional(),
	membership: z.array(z.number().int()).optional(),
	membership_type: z.array(z.enum(['pack', 'recurring', 'prepaid'])).optional(),
	owned_or_shared_with_customer: z.number().optional(),
	owned_or_shared_with_family: z.number().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z
		.array(
			z.enum([
				'-expiration_date',
				'-membership.name',
				'-membership.type',
				'-start_date',
				'-status',
				'expiration_date',
				'membership.name',
				'membership.type',
				'start_date',
				'status',
			]),
		)
		.optional(),
	start_date_gte: z.string().optional(),
	start_date_lte: z.string().optional(),
	status: z
		.array(z.enum(['active', 'hold', 'complete', 'cancelled']))
		.optional(),
});
const customerMembershipsShareInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inShareMembershipRequest,
});
const customerMembershipsListSharedWithInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const customerMembershipsGetUsageInput = z.strictObject({
	provider_id: segment.optional(),
	date: z.string().optional(),
	id: segment,
});
const customerMembershipsPauseInput = z.strictObject({
	provider_id: segment.optional(),
	body: z
		.strictObject({
			customermembership_ids: z.array(identifier).optional(),
			customer_memberships: z.record(z.string(), z.json()).optional(),
			hold_type: z.enum(['open_ended', 'finite']),
			start_date: z.string(),
			end_date: z.string().optional(),
			disable_prorates: z.boolean().optional(),
			extend_expirations: z.boolean().optional(),
		})
		.refine(
			(v) =>
				Boolean(
					v.customermembership_ids?.length ||
						(v.customer_memberships &&
							Object.keys(v.customer_memberships).length),
				),
			{ message: 'Choose the memberships', path: ['customermembership_ids'] },
		),
});
const customerMembershipsUpdatePausesInput = z.strictObject({
	provider_id: segment.optional(),
	body: z
		.strictObject({
			customermembership_ids: z.array(identifier).optional(),
			customer_memberships: z.record(z.string(), z.json()).optional(),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			days_to_add: z.number().int().optional(),
			end_immediately: z.boolean().optional(),
			make_open_ended: z.boolean().optional(),
		})
		.refine(
			(v) =>
				Boolean(
					v.customermembership_ids?.length ||
						(v.customer_memberships &&
							Object.keys(v.customer_memberships).length),
				),
			{ message: 'Choose the memberships', path: ['customermembership_ids'] },
		),
});
const customerMembershipsExtendInput = z.strictObject({
	provider_id: segment.optional(),
	body: z
		.strictObject({
			customermembership_ids: z.array(identifier).optional(),
			days: z.number().int(),
			customer_memberships: z.record(z.string(), z.json()).optional(),
		})
		.refine(
			(v) =>
				Boolean(
					v.customermembership_ids?.length ||
						(v.customer_memberships &&
							Object.keys(v.customer_memberships).length),
				),
			{ message: 'Choose the memberships', path: ['customermembership_ids'] },
		),
});
const customersListInput = z.strictObject({
	provider_id: segment.optional(),
	active_memberships: z.array(z.number().int()).optional(),
	age_gte: z.number().optional(),
	age_lte: z.number().optional(),
	autocomplete: z.string().optional(),
	barcode: z.string().optional(),
	broadcast_message_non_recipients: z.number().optional(),
	broadcast_message_recipients: z.number().optional(),
	can_delete: z.boolean().optional(),
	deleted: z.boolean().optional(),
	expand: z.array(z.string()).optional(),
	family: z.number().optional(),
	fields: z.array(z.string()).optional(),
	ids: z.array(identifier).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
	status: z.array(z.string()).optional(),
});
const customersGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const customersUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: z.looseObject({
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		email: z.string().optional(),
		lead_source: identifier.nullable().optional(),
		customer_venue: identifier.nullable().optional(),
		status: z.string().optional(),
		field_values: z.array(z.json()).optional(),
		is_opted_into_broadcast_messages: z.boolean().optional(),
	}),
});
const customersAddChildInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inAddChildRequest,
});
const customersGetMissingFormsInput = z.strictObject({
	provider_id: segment.optional(),
	hypothetical_membership: z.string().optional(),
	hypothetical_offering_type: z.string().optional(),
	id: segment,
	include_past_registrations: z.boolean().optional(),
});
const customersResendInviteInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const customersSendMissingFormsInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const customersDeleteManyInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		customers: filter,
		cancel_active_memberships: z.boolean().optional(),
		cancel_pending_payments: z.boolean().optional(),
	}),
});
const customersResendInvitesInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z
		.strictObject({
			offset: z.number().int().optional(),
			limit: z.number().int().optional(),
			id_gt: z.number().int().optional(),
			page: z.number().int().optional(),
			page_size: z.number().int().optional(),
			sort: z.array(z.string()).optional(),
			format: z.enum(['csv', 'json']).optional(),
			segment: z.number().int().optional(),
			columns: z
				.array(
					z.enum([
						'id',
						'full_name',
						'first_name',
						'last_name',
						'email',
						'created_at',
						'deleted_at',
						'is_active',
						'date_of_birth',
						'age',
						'phone_number',
						'address',
						'days_until_birthday',
						'gender',
						'is_claimed',
						'is_new',
						'is_slipping_away',
						'registration_blocked',
						'has_failed_payments',
						'has_retry_payments',
						'family_id',
						'family.id',
						'family',
						'family_name',
						'family.name',
						'family_role',
						'family.role',
						'family_managers',
						'family.managers',
						'venue_id',
						'venue.id',
						'venue',
						'venue_name',
						'venue.name',
						'instructor_id',
						'instructor.id',
						'instructor',
						'instructor_name',
						'instructor.name',
						'referral_code',
						'thumbnail_url',
						'active_customer_memberships',
						'inactive_customer_memberships',
						'on_hold_customer_memberships',
						'referring_member_id',
						'referring_member.id',
						'referring_member',
						'referrering_member_name',
						'referring_member.name',
						'account_credit_balance',
						'total_spend_amount',
						'last_payment_at',
						'last_payment_amount',
						'last_broadcast_at',
						'registered_and_attended_count',
						'registrations_count',
						'attendances_count',
						'late_cancels_count',
						'no_shows_count',
						'latest_registration',
						'next_registration_starts_at',
						'next_registration.starts_at',
						'next_registration',
						'next_registration_id',
						'next_registration.id',
						'next_registration_type',
						'next_registration.type',
						'last_registration_starts_at',
						'last_registration.starts_at',
						'last_registration',
						'last_registration_id',
						'last_registration.id',
						'last_registration_type',
						'last_registration.type',
						'emergency_contact_name',
						'emergency_contact.name',
						'emergency_contact',
						'emergency_contact_relationship',
						'emergency_contact.relationship',
						'emergency_contact_phone',
						'emergency_contact.phone',
						'lead_source',
						'lead_source.name',
						'is_lead',
						'status_slug',
						'status.slug',
						'status',
						'issues',
					]),
				)
				.optional(),
			query: z.string().optional(),
			include_deleted: z.boolean().optional(),
			created_at_lte: z.string().optional(),
			created_at_gte: z.string().optional(),
			latest_registration_starts_at_lte: z.string().optional(),
			latest_registration_starts_at_gte: z.string().optional(),
			next_registration_starts_at_lte: z.string().optional(),
			next_registration_starts_at_gte: z.string().optional(),
			last_registration_starts_at_lte: z.string().optional(),
			last_registration_starts_at_gte: z.string().optional(),
			date_of_birth_lte: z.string().optional(),
			date_of_birth_gte: z.string().optional(),
			created_at_timeframe: z.string().optional(),
			ids: z.array(identifier).optional(),
			is_new: z.boolean().optional(),
			is_claimed: z.boolean().nullable().optional(),
			is_active: z.boolean().optional(),
			is_slipping_away: z.boolean().optional(),
			is_any: z
				.array(
					z.enum([
						'new',
						'claimed',
						'slipping_away',
						'inactive',
						'active',
						'registration_blocked',
						'lead',
					]),
				)
				.optional(),
			registration_blocked: z.boolean().optional(),
			has_account_credit: z.boolean().optional(),
			total_spend_amount_gte: z.string().optional(),
			total_spend_amount_lte: z.string().optional(),
			last_payment_amount_gte: z.string().optional(),
			last_payment_amount_lte: z.string().optional(),
			last_broadcast_at_gte: z.string().optional(),
			last_broadcast_at_lte: z.string().optional(),
			registered_and_attended_count_gte: z.number().int().optional(),
			registered_and_attended_count_lte: z.number().int().optional(),
			active_memberships: z.array(z.number().int()).optional(),
			has_active_membership: z.boolean().optional(),
			has_open_issues: z.boolean().optional(),
			has_failed_payments: z.boolean().optional(),
			assigned_staff: z.array(z.number().int()).optional(),
			status: z.array(z.string()).optional(),
			lead_source: z.array(z.number().int()).optional(),
		})
		.refine(
			(v) =>
				Object.keys(v).some(
					(k) =>
						![
							'offset',
							'limit',
							'id_gt',
							'page',
							'page_size',
							'sort',
							'format',
							'columns',
						].includes(k),
				),
			{ message: 'Choose the customers', path: ['ids'] },
		),
});
const discountCodesActivateAllInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
});
const discountCodesDeactivateAllInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
});
const eventsConfirmAttendanceInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inConfirmAttendanceParamsRequest,
});
const eventsMarkNoShowInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inNoshowAttendanceParamsRequest,
});
const eventsRegisterInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inEventRegisterParamsRequest,
});
const eventsUnregisterInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inUnregisterParamsRequest,
});
const eventsGetDeadlinesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const eventsCancelInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({ events: filter }),
});
const eventsReinstateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({ events: filter }),
});
const eventsSaveByExternalIdInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	external_id: segment,
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		starts_at: z.string(),
		ends_at: z.string(),
		name: z.string(),
		venue: z.number().int(),
		offering_type: z.number().int(),
		instructors: z.array(z.number().int()),
		category: z.number().int().nullable().optional(),
		max_occupancy: z.number().int().nullable().optional(),
		description: z.string().nullable().optional(),
		registration_timelines: z.array(z.number().int()).nullable().optional(),
		calendar_opens_at: z.string().nullable().optional(),
		external_id: identifier.nullable().optional(),
	}),
});
const calendarAccountsListCalendarsInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const calendarAccountsGetCalendarInput = z.strictObject({
	provider_id: segment.optional(),
	base64_calendar_id: segment,
	id: segment,
});
const calendarAccountsListEventsInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	happens_after: z.string().optional(),
	happens_before: z.string().optional(),
	instructor_id: identifier.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const feesCalculateInput = z.strictObject({
	provider_id: segment.optional(),
	body: inFeesCalculatorParamsRequest,
});
const feesCalculateManyInput = z.strictObject({
	provider_id: segment.optional(),
	body: inFeesBulkCalculatorParamsRequest,
});
const giftCardsDeliverInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const giftCardsRedeemInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const giftCardsGetSettingsInput = z.strictObject({
	provider_id: segment.optional(),
});
const giftCardsUpdateSettingsInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedGiftCardConfigWriteRequest,
});
const giftCardsGetTemplateFieldsInput = z.strictObject({
	provider_id: segment.optional(),
});
const imagesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const instructorsGetAvailabilityInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const instructorsGetBlockedTimesInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const instructorsGetPayCoverageInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const integrationsGetInput = z.strictObject({
	provider_id: segment.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
});
const kisiGetConfigInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
});
const kisiSetKeyInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inKisiConfigRequest,
});
const marketingSuiteGetConfigInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
});
const marketingSuiteUpdateConfigInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: inPatchedMarketingSuiteConfigWriteRequest,
});
const jobsGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const membershipCategoriesReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedOrderingRequest,
});
const penaltySystemsVoidPendingInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const membershipsGetAllotmentInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const membershipsSetAllotmentInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inMembershipAllotmentUpdateRequest,
});
const membershipsShareWithFamiliesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const membershipsReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedOrderingRequest,
});
const offeringsReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedOrderRequest,
});
const businessesGetAccountStatusInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const businessesGetReferralSettingsInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const businessesGetEmailSettingsInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const businessesGetEntitlementsInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const businessesGetSubscriptionInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const businessesGetBookingSettingsInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const businessesGetThemeInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const businessesUpdateThemeInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedProviderThemeRequest,
});
const businessesGetTrialStatusInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const bookingsCheckOptionsInput = z.strictObject({
	provider_id: segment.optional(),
	body: inRegistrationEligibilityParamsRequest,
});
const slotsRegisterInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inSlotRegisterParamsRequest,
});
const storeOrderItemsConfirmDeliveryInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeOrdersCancelInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const storeOrdersGetCheckoutLinkInput = z.strictObject({
	provider_id: segment.optional(),
	body: inOrderCheckoutRequest,
});
const storeProductsReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedProductBulkReorderRequest,
});
const storeSettingsGetInput = z.strictObject({
	provider_id: segment.optional(),
});
const storeSettingsUpdateInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedProviderStoreSettingsUpdateRequest,
});
const roomsReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedOrderingRequest,
});
const venuesGetBlockedTimesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const venuesSetBlockedTimesInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inPatchedBlockedTimesRequest,
});
const instructorsSetBlockedTimesInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: inPatchedInstructorRequest,
});
const waiversArchiveInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const waiversReplaceInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inArchiveAndCopyRequest,
});
const waiversSendInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
	body: inSendWaiverRequest,
});
const waiversReorderInput = z.strictObject({
	provider_id: segment.optional(),
	body: inPatchedOrderingRequest,
});
const webhookDeliveriesListInput = z.strictObject({
	provider_id: segment.optional(),
	created_at_gte: z.string().optional(),
	created_at_lte: z.string().optional(),
	destination: z.number(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	status: z
		.array(z.enum(['pending', 'processing', 'success', 'failed']))
		.optional(),
});
const webhookDeliveriesGetInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const advisorGetReportInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
});
const coursesGetBookingStateInput = z.strictObject({
	provider_id: segment.optional(),
	id: segment,
});
const customersCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		first_name: z.string(),
		last_name: z.string(),
		email: z.string().optional(),
		invitation_note: z.string().optional(),
		field_values: z
			.array(
				z.union([
					z.strictObject({ value: z.string(), field: z.string().optional() }),
					z.strictObject({
						value: z.number().int(),
						field: z.string().optional(),
					}),
					z.strictObject({
						value: inValueWriteRequest,
						field: z.string().optional(),
					}),
					z.strictObject({
						value: z.string().optional(),
						field: z.string().optional(),
					}),
					z.strictObject({
						value: z.array(z.string()).optional(),
						field: z.string().optional(),
					}),
				]),
			)
			.optional(),
		send_invitation_email: z.literal(false),
	}),
});
const customersCreateAndInviteInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		first_name: z.string(),
		last_name: z.string(),
		email: z.string().optional(),
		invitation_note: z.string().optional(),
		field_values: z
			.array(
				z.union([
					z.strictObject({ value: z.string(), field: z.string().optional() }),
					z.strictObject({
						value: z.number().int(),
						field: z.string().optional(),
					}),
					z.strictObject({
						value: inValueWriteRequest,
						field: z.string().optional(),
					}),
					z.strictObject({
						value: z.string().optional(),
						field: z.string().optional(),
					}),
					z.strictObject({
						value: z.array(z.string()).optional(),
						field: z.string().optional(),
					}),
				]),
			)
			.optional(),
		send_invitation_email: z.literal(true),
	}),
});
const broadcastsCreateInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		message: z.string(),
		subject: z.string().nullable().optional(),
		channel: z.enum(['sms', 'email']).optional(),
		use_case: z.enum(['marketing', 'general']),
		target_recipients: z.union([
			z.strictObject({
				query: z.record(z.string(), z.json()),
				query_type: z.enum(['attendance']),
			}),
			z.strictObject({
				query: z.record(z.string(), z.json()),
				query_type: z.enum(['customer']),
			}),
		]),
		defer_sending: z.literal(true),
	}),
});
const broadcastsCreateAndSendInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	body: z.strictObject({
		message: z.string(),
		subject: z.string().nullable().optional(),
		channel: z.enum(['sms', 'email']).optional(),
		use_case: z.enum(['marketing', 'general']),
		target_recipients: z.union([
			z.strictObject({
				query: z.record(z.string(), z.json()),
				query_type: z.enum(['attendance']),
			}),
			z.strictObject({
				query: z.record(z.string(), z.json()),
				query_type: z.enum(['customer']),
			}),
		]),
		defer_sending: z.literal(false),
	}),
});
const venuesSetArchivedInput = z.strictObject({
	provider_id: segment.optional(),
	expand: z.array(z.string()).optional(),
	fields: z.array(z.string()).optional(),
	id: segment,
	body: z.strictObject({
		archived: z.boolean().optional(),
		confirm_archive: z.boolean().optional(),
	}),
});
const reportsAttendanceStrikesGroupedInput = z.strictObject({
	attendance_status: z.array(z.enum(['late_cancel', 'no_show'])).optional(),
	columns: z.array(
		z.enum([
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'status',
			'attendance_status',
			'attendance.status',
			'attendance',
			'rule_applies_to',
			'rule.applies_to',
			'rule',
			'offering_type_id',
			'event.offering_type.id',
			'event',
			'event.offering_type',
			'offering_type_name',
			'event.offering_type.name',
			'venue_id',
			'event.venue.id',
			'event.venue',
			'venue_name',
			'event.venue.name',
			'membership_id',
			'customer_membership.membership.id',
			'customer_membership',
			'customer_membership.membership',
			'membership_name',
			'customer_membership.membership.name',
			'day_of_week',
			'event_start_time',
			'event.start_time',
			'count',
		]),
	),
	customers: z.array(z.number().int()).optional(),
	event_starts_at_gte: z.string().optional(),
	event_starts_at_lte: z.string().optional(),
	max_pivot_columns: z.number().int().optional(),
	memberships: z.array(z.number().int()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	penalty: z.number().int().optional(),
	pivot: z.enum(['all', 'year', 'month', 'week']).optional(),
	rule_applies_to: z
		.array(z.enum(['no_shows', 'late_cancels', 'late_cancels_or_no_shows']))
		.optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(
			z.enum([
				'open',
				'voided',
				'expired',
				'in_penalty_sequence',
				'upcoming_charge',
				'charged',
				'charge_skipped',
			]),
		)
		.optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsAttendanceStrikesInput = z.strictObject({
	attendance_status: z.array(z.enum(['late_cancel', 'no_show'])).optional(),
	columns: z
		.array(
			z.enum([
				'id',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'customer_thumbnail_url',
				'customer.thumbnail_url',
				'status',
				'rule_applies_to',
				'rule.applies_to',
				'rule',
				'penalty_rule_max_infractions',
				'rule.max_infractions',
				'penalty_rule_days',
				'rule.days',
				'penalty_system_id',
				'rule.system.id',
				'rule.system',
				'penalty_system_name',
				'rule.system.name',
				'offering_type_id',
				'event.offering_type.id',
				'event',
				'event.offering_type',
				'offering_type_name',
				'event.offering_type.name',
				'membership_id',
				'customer_membership.membership.id',
				'customer_membership',
				'customer_membership.membership',
				'membership_name',
				'customer_membership.membership.name',
				'event_type',
				'event.type',
				'event_starts_at',
				'event.starts_at',
				'attendance_status',
				'attendance.status',
				'attendance',
				'venue_id',
				'event.venue.id',
				'event.venue',
				'venue_name',
				'event.venue.name',
				'sequence_position',
				'penalty_charge_amount',
				'penalty.charge.amount',
				'penalty',
				'penalty.charge',
				'penalty_charge_due_date',
				'penalty.charge.due_date',
				'penalty_id',
				'penalty.id',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	event_starts_at_gte: z.string().optional(),
	event_starts_at_lte: z.string().optional(),
	memberships: z.array(z.number().int()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	penalty: z.number().int().optional(),
	rule_applies_to: z
		.array(z.enum(['no_shows', 'late_cancels', 'late_cancels_or_no_shows']))
		.optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(
			z.enum([
				'open',
				'voided',
				'expired',
				'in_penalty_sequence',
				'upcoming_charge',
				'charged',
				'charge_skipped',
			]),
		)
		.optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsAttendancesGroupedInput = z.strictObject({
	attendance_status: z
		.array(z.enum(['attended', 'registered', 'no_show', 'late_cancelled']))
		.optional(),
	booking_methods: z.array(z.enum(['membership', 'dropin', 'free'])).optional(),
	booking_sources: z.array(z.string()).optional(),
	columns: z.array(
		z.enum([
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'day_of_week',
			'event_start_time',
			'event.start_time',
			'event',
			'offering_type_id',
			'offering_type.id',
			'offering_type',
			'offering_type_name',
			'offering_type.name',
			'venue_id',
			'venue.id',
			'venue',
			'venue_name',
			'venue.name',
			'booking_method',
			'booking_source',
			'status',
			'count',
		]),
	),
	customer_memberships: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	event_start_gte: z.string().optional(),
	event_start_lte: z.string().optional(),
	event_timeframe: z.string().optional(),
	event_types: z.array(z.enum(['appointment', 'class'])).optional(),
	include_future: z.boolean().optional(),
	instructors: z.string().optional(),
	max_pivot_columns: z.number().int().optional(),
	memberships: z.array(z.number().int()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	pivot: z.enum(['all', 'year', 'month', 'week']).optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(z.enum(['attended', 'registered', 'no_show', 'late_cancelled']))
		.optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsAttendancesInput = z.strictObject({
	attendance_status: z
		.array(z.enum(['attended', 'registered', 'no_show', 'late_cancelled']))
		.optional(),
	booking_methods: z.array(z.enum(['membership', 'dropin', 'free'])).optional(),
	booking_sources: z.array(z.string()).optional(),
	columns: z
		.array(
			z.enum([
				'id',
				'updated_at',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'customer_thumbnail_url',
				'customer.thumbnail_url',
				'event_id',
				'event.id',
				'event',
				'event_starts_at',
				'event.starts_at',
				'event_ends_at',
				'event.ends_at',
				'event_name',
				'event.name',
				'offering_type_id',
				'offering_type.id',
				'offering_type',
				'offering_type_name',
				'offering_type.name',
				'venue_id',
				'venue.id',
				'venue',
				'venue_name',
				'venue.name',
				'instructors',
				'booking_method',
				'customer_membership_id',
				'customer_membership.id',
				'customer_membership',
				'membership_id',
				'customer_membership.membership.id',
				'customer_membership.membership',
				'membership_name',
				'customer_membership.membership.name',
				'booking_source',
				'status',
				'checkin_ocurred_at',
				'checkin.ocurred_at',
				'checkin',
				'is_first_attendance',
			]),
		)
		.optional(),
	customer_memberships: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	event_start_gte: z.string().optional(),
	event_start_lte: z.string().optional(),
	event_timeframe: z.string().optional(),
	event_types: z.array(z.enum(['appointment', 'class'])).optional(),
	include_future: z.boolean().optional(),
	instructors: z.string().optional(),
	memberships: z.array(z.number().int()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(z.enum(['attended', 'registered', 'no_show', 'late_cancelled']))
		.optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsClassesGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'start_time',
			'day_of_week',
			'offering_type_id',
			'offering_type.id',
			'offering_type',
			'offering_type_name',
			'offering_type.name',
			'venue_id',
			'venue.id',
			'venue',
			'venue_name',
			'venue.name',
			'duration_minutes',
			'instructor_id',
			'instructor.id',
			'instructor',
			'instructor_name',
			'instructor.name',
			'year',
			'month',
			'average_attendees',
			'count',
		]),
	),
	day_of_week: z
		.array(
			z.enum([
				'sunday',
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			]),
		)
		.optional(),
	durations: z.array(z.number().int()).optional(),
	has_notes: z.boolean().optional(),
	include_future: z.boolean().optional(),
	instructors: z.string().optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	starts_at_gte: z.string().optional(),
	starts_at_lte: z.string().optional(),
	status: z.string().optional(),
	timeframe: z.string().optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsClassesInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'starts_at',
				'updated_at',
				'status',
				'offering_type_id',
				'offering_type.id',
				'offering_type',
				'offering_type_name',
				'offering_type.name',
				'venue_id',
				'venue.id',
				'venue',
				'venue_name',
				'venue.name',
				'instructors',
				'start_time',
				'duration_minutes',
				'day_of_week',
				'attendance_count',
				'late_cancel_count',
				'no_show_count',
				'notes',
			]),
		)
		.optional(),
	day_of_week: z
		.array(
			z.enum([
				'sunday',
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			]),
		)
		.optional(),
	durations: z.array(z.number().int()).optional(),
	has_notes: z.boolean().optional(),
	include_future: z.boolean().optional(),
	instructors: z.string().optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	starts_at_gte: z.string().optional(),
	starts_at_lte: z.string().optional(),
	status: z.string().optional(),
	timeframe: z.string().optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsContentViewsGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'content_id',
			'content.id',
			'content',
			'content_name',
			'content.name',
			'month',
			'year',
			'count',
		]),
	),
	content: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	viewed_at_gte: z.string().optional(),
	viewed_at_lte: z.string().optional(),
	viewed_at_timeframe: z.string().optional(),
});
const reportsContentViewsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'content_id',
				'content.id',
				'content',
				'content_name',
				'content.name',
				'viewed_at',
			]),
		)
		.optional(),
	content: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	viewed_at_gte: z.string().optional(),
	viewed_at_lte: z.string().optional(),
	viewed_at_timeframe: z.string().optional(),
});
const reportsCourseSessionAttendancesGroupedInput = z.strictObject({
	booking_methods: z
		.array(z.enum(['session_dropin', 'membership', 'course_dropin']))
		.optional(),
	columns: z.array(
		z.enum([
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'venue_id',
			'venue.id',
			'venue',
			'venue_name',
			'venue.name',
			'offering_type_id',
			'offering_type.id',
			'offering_type',
			'offering_type_name',
			'offering_type.name',
			'booking_method',
			'is_makeup',
			'status',
			'course_session_start_time',
			'course_session.start_time',
			'course_session',
			'day_of_week',
			'count',
		]),
	),
	customers: z.array(z.number().int()).optional(),
	include_future: z.boolean().optional(),
	instructors: z.string().optional(),
	is_makeup: z.boolean().optional(),
	max_pivot_columns: z.number().int().optional(),
	memberships: z.array(z.number().int()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	pivot: z.enum(['all', 'year', 'month', 'week']).optional(),
	session_starts_at_gte: z.string().optional(),
	session_starts_at_lte: z.string().optional(),
	session_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	status: z.array(z.enum(['no_show', 'registered', 'attended'])).optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsCourseSessionAttendancesInput = z.strictObject({
	booking_methods: z
		.array(z.enum(['session_dropin', 'membership', 'course_dropin']))
		.optional(),
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'course_session_id',
				'course_session.id',
				'course_session',
				'course_session_starts_at',
				'course_session.starts_at',
				'course_id',
				'course.id',
				'course',
				'course_name',
				'course.name',
				'course_series_id',
				'course_series.id',
				'course_series',
				'course_series_name',
				'course_series.name',
				'offering_type_id',
				'offering_type.id',
				'offering_type',
				'offering_type_name',
				'offering_type.name',
				'venue_id',
				'venue.id',
				'venue',
				'venue_name',
				'venue.name',
				'instructors',
				'booking_method',
				'customer_membership_id',
				'customer_membership.id',
				'customer_membership',
				'membership_id',
				'customer_membership.membership.id',
				'customer_membership.membership',
				'membership_name',
				'customer_membership.membership.name',
				'is_makeup',
				'status',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	include_future: z.boolean().optional(),
	instructors: z.string().optional(),
	is_makeup: z.boolean().optional(),
	memberships: z.array(z.number().int()).optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	session_starts_at_gte: z.string().optional(),
	session_starts_at_lte: z.string().optional(),
	session_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	status: z.array(z.enum(['no_show', 'registered', 'attended'])).optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsCustomerCreditsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'created_at',
				'amount',
				'balance',
				'memo',
			]),
		)
		.optional(),
	created_at_gte: z.string().optional(),
	created_at_lte: z.string().optional(),
	created_at_timeframe: z.string().optional(),
	customers: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
});
const reportsCustomerCrmProgressionInput = z.strictObject({
	columns: z.array(
		z.enum([
			'max_progressed_status_id',
			'max_progressed_status.id',
			'max_progressed_status',
			'max_progressed_status_name',
			'max_progressed_status.name',
			'max_progressed_status_slug',
			'max_progressed_status.slug',
			'current_status_id',
			'current_status.id',
			'current_status',
			'current_status_name',
			'current_status.name',
			'count',
		]),
	),
	first_reached_status: z.number().int().optional(),
	first_reached_status_at_gte: z.string().optional(),
	first_reached_status_at_lte: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	status_first_assigned_at_gte: z.string().optional(),
	status_first_assigned_at_lte: z.string().optional(),
});
const reportsCustomerFieldChangesInput = z.strictObject({
	changed_at_gte: z.string().optional(),
	changed_at_lte: z.string().optional(),
	changed_at_timeframe: z.string().optional(),
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'field_id',
				'field.id',
				'field',
				'field_label',
				'field.label',
				'changed_at',
				'previous_value',
				'new_value',
			]),
		)
		.optional(),
	customer_fields: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
});
const reportsCustomerMembershipHoldsGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'status',
			'membership_name',
			'membership.name',
			'membership',
			'membership_type',
			'membership.type',
			'payment_resolution_type',
			'start_month',
			'start_year',
			'end_month',
			'end_year',
			'average_hold_duration',
			'count',
		]),
	),
	created_at_gte: z.string().optional(),
	created_at_lte: z.string().optional(),
	created_at_timeframe: z.string().optional(),
	customers: z.array(z.number().int()).optional(),
	end_date_gte: z.string().optional(),
	end_date_lte: z.string().optional(),
	end_timeframe: z.string().optional(),
	is_usage_prorated: z.boolean().optional(),
	max_pivot_columns: z.number().int().optional(),
	membership_types: z
		.array(z.enum(['pack', 'prepaid', 'recurring']))
		.optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_resolution_type: z
		.array(z.enum(['charge', 'credit', 'none']))
		.optional(),
	pivot: z.enum(['all', 'year', 'month', 'week']).optional(),
	sort: z.array(z.string()).optional(),
	start_date_gte: z.string().optional(),
	start_date_lte: z.string().optional(),
	start_timeframe: z.string().optional(),
	status: z.array(z.enum(['active', 'ended', 'upcoming'])).optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
});
const reportsCustomerMembershipHoldsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'created_at',
				'updated_at',
				'start_date',
				'end_date',
				'status',
				'is_usage_prorated',
				'credit_amount',
				'reactivation_charge_amount',
				'is_payment_resolution_customized',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'customer_venue_id',
				'customer.venue.id',
				'customer.venue',
				'customer_venue_name',
				'customer.venue.name',
				'customer_membership_id',
				'customer_membership.id',
				'customer_membership',
				'membership_id',
				'customer_membership.membership.id',
				'customer_membership.membership',
				'membership_type',
				'customer_membership.membership.type',
				'membership_name',
				'customer_membership.membership.name',
				'membership_start_date',
				'customer_membership.start_date',
				'membership_expiration_date',
				'customer_membership.expiration_date',
				'membership_allowed_cancellation_date',
				'customer_membership.allowed_cancellation_date',
				'previous_expiration_date',
				'previous_allowed_cancellation_date',
				'other_active_customer_memberships',
				'days_to_add',
			]),
		)
		.optional(),
	created_at_gte: z.string().optional(),
	created_at_lte: z.string().optional(),
	created_at_timeframe: z.string().optional(),
	customers: z.array(z.number().int()).optional(),
	end_date_gte: z.string().optional(),
	end_date_lte: z.string().optional(),
	end_timeframe: z.string().optional(),
	is_usage_prorated: z.boolean().optional(),
	membership_types: z
		.array(z.enum(['pack', 'prepaid', 'recurring']))
		.optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_resolution_type: z
		.array(z.enum(['charge', 'credit', 'none']))
		.optional(),
	sort: z.array(z.string()).optional(),
	start_date_gte: z.string().optional(),
	start_date_lte: z.string().optional(),
	start_timeframe: z.string().optional(),
	status: z.array(z.enum(['active', 'ended', 'upcoming'])).optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
});
const reportsCustomerMembershipsGroupedInput = z.strictObject({
	active_hold_end_date_gte: z.string().optional(),
	active_hold_end_date_lte: z.string().optional(),
	active_hold_start_date_gte: z.string().optional(),
	active_hold_start_date_lte: z.string().optional(),
	cancelled_at_gte: z.string().optional(),
	cancelled_at_lte: z.string().optional(),
	cancelled_at_timeframe: z.string().optional(),
	columns: z.array(
		z.enum([
			'type',
			'status',
			'payment_processor',
			'purchase_month',
			'purchase_year',
			'start_month',
			'start_year',
			'expiration_month',
			'expiration_year',
			'cancelled_month',
			'cancelled_year',
			'membership_id',
			'membership.id',
			'membership',
			'membership_name',
			'membership.name',
			'count',
			'billed_price',
		]),
	),
	customers: z.array(z.number().int()).optional(),
	downgrade_date_gte: z.string().optional(),
	downgrade_date_lte: z.string().optional(),
	downgrade_date_timeframe: z.string().optional(),
	expiration_date_gte: z.string().optional(),
	expiration_date_lte: z.string().optional(),
	expiration_date_timeframe: z.string().optional(),
	has_active_hold: z.boolean().optional(),
	has_custom_limits: z.boolean().optional(),
	has_expiration_date: z.boolean().optional(),
	ids: z.array(identifier).optional(),
	is_first_membership: z.boolean().optional(),
	is_first_recurring_membership: z.boolean().optional(),
	max_pivot_columns: z.number().int().optional(),
	membership_categories: z.array(z.number().int()).optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_processors: z.array(z.string()).optional(),
	pivot: z.enum(['active_by_year', 'active_by_month']).optional(),
	purchased_at_gte: z.string().optional(),
	purchased_at_lte: z.string().optional(),
	purchased_at_timeframe: z.string().optional(),
	renewal_date_gte: z.string().optional(),
	renewal_date_lte: z.string().optional(),
	renewal_date_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	start_date_gte: z.string().optional(),
	start_date_lte: z.string().optional(),
	start_date_timeframe: z.string().optional(),
	status: z
		.array(
			z.enum([
				'active',
				'hold',
				'cancelled',
				'completed',
				'upgraded',
				'downgraded',
			]),
		)
		.optional(),
	types: z.array(z.enum(['pack', 'prepaid', 'recurring'])).optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
	upgrade_date_gte: z.string().optional(),
	upgrade_date_lte: z.string().optional(),
	upgrade_date_timeframe: z.string().optional(),
});
const reportsCustomerMembershipsInput = z.strictObject({
	active_hold_end_date_gte: z.string().optional(),
	active_hold_end_date_lte: z.string().optional(),
	active_hold_start_date_gte: z.string().optional(),
	active_hold_start_date_lte: z.string().optional(),
	cancelled_at_gte: z.string().optional(),
	cancelled_at_lte: z.string().optional(),
	cancelled_at_timeframe: z.string().optional(),
	columns: z
		.array(
			z.enum([
				'id',
				'updated_at',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'customer_venue_id',
				'customer.venue.id',
				'customer.venue',
				'customer_venue_name',
				'customer.venue.name',
				'other_active',
				'membership_id',
				'membership.id',
				'membership',
				'membership_name',
				'membership.name',
				'type',
				'status',
				'payment_processor',
				'purchase_date',
				'start_date',
				'expiration_date',
				'renewal_date',
				'cancelled_date',
				'downgraded_date',
				'upgraded_date',
				'has_custom_limits',
				'is_first_membership',
				'billed_price',
				'cancellation_reason',
				'completed_at',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	downgrade_date_gte: z.string().optional(),
	downgrade_date_lte: z.string().optional(),
	downgrade_date_timeframe: z.string().optional(),
	expiration_date_gte: z.string().optional(),
	expiration_date_lte: z.string().optional(),
	expiration_date_timeframe: z.string().optional(),
	has_active_hold: z.boolean().optional(),
	has_custom_limits: z.boolean().optional(),
	has_expiration_date: z.boolean().optional(),
	ids: z.array(identifier).optional(),
	is_first_membership: z.boolean().optional(),
	is_first_recurring_membership: z.boolean().optional(),
	membership_categories: z.array(z.number().int()).optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_processors: z.array(z.string()).optional(),
	purchased_at_gte: z.string().optional(),
	purchased_at_lte: z.string().optional(),
	purchased_at_timeframe: z.string().optional(),
	renewal_date_gte: z.string().optional(),
	renewal_date_lte: z.string().optional(),
	renewal_date_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	start_date_gte: z.string().optional(),
	start_date_lte: z.string().optional(),
	start_date_timeframe: z.string().optional(),
	status: z
		.array(
			z.enum([
				'active',
				'hold',
				'cancelled',
				'completed',
				'upgraded',
				'downgraded',
			]),
		)
		.optional(),
	types: z.array(z.enum(['pack', 'prepaid', 'recurring'])).optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
	upgrade_date_gte: z.string().optional(),
	upgrade_date_lte: z.string().optional(),
	upgrade_date_timeframe: z.string().optional(),
});
const reportsCustomerReferralsGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'referring_customer_id',
			'referring_customer.id',
			'referring_customer',
			'referrering_customer_name',
			'referring_customer.name',
			'referrering_customer_email',
			'referring_customer.email',
			'membership_id',
			'signup_membership.id',
			'signup_membership',
			'membership_name',
			'signup_membership.name',
			'signup_month',
			'signup_year',
			'status',
			'count',
		]),
	),
	confirmation_date_gte: z.string().optional(),
	confirmation_date_lte: z.string().optional(),
	confirmation_date_timeframe: z.string().optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	referring_customers: z.array(z.number().int()).optional(),
	signup_customers: z.array(z.number().int()).optional(),
	signup_date_gte: z.string().optional(),
	signup_date_lte: z.string().optional(),
	signup_date_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	status: z.array(z.enum(['pending', 'confirmed'])).optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
});
const reportsCustomerReferralsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'referring_customer_id',
				'referring_customer.id',
				'referring_customer',
				'referrering_customer_name',
				'referring_customer.name',
				'referrering_customer_email',
				'referring_customer.email',
				'referring_customer_venue_id',
				'referring_customer.venue.id',
				'referring_customer.venue',
				'referring_customer_venue_name',
				'referring_customer.venue.name',
				'signup_customer_id',
				'signup_customer.id',
				'signup_customer',
				'signup_customer_name',
				'signup_customer.name',
				'signup_customer_email',
				'signup_customer.email',
				'customer_membership_id',
				'signup_customer_membership.id',
				'signup_customer_membership',
				'customer_membership_status',
				'signup_customer_membership.status',
				'signup_customer_venue_id',
				'signup_customer.venue.id',
				'signup_customer.venue',
				'signup_customer_venue_name',
				'signup_customer.venue.name',
				'membership_id',
				'signup_customer_membership.membership.id',
				'signup_customer_membership.membership',
				'membership_name',
				'signup_customer_membership.membership.name',
				'credit_given',
				'signup_date',
				'confirmation_date',
				'updated_at',
				'status',
				'membership_use_count',
				'signup_customer_membership.use_count',
			]),
		)
		.optional(),
	confirmation_date_gte: z.string().optional(),
	confirmation_date_lte: z.string().optional(),
	confirmation_date_timeframe: z.string().optional(),
	memberships: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	referring_customers: z.array(z.number().int()).optional(),
	signup_customers: z.array(z.number().int()).optional(),
	signup_date_gte: z.string().optional(),
	signup_date_lte: z.string().optional(),
	signup_date_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	status: z.array(z.enum(['pending', 'confirmed'])).optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
});
const reportsCustomersGroupedInput = z.strictObject({
	active_memberships: z.array(z.number().int()).optional(),
	assigned_staff: z.array(z.number().int()).optional(),
	columns: z.array(
		z.enum([
			'created_date',
			'is_claimed',
			'is_active',
			'has_account_credit',
			'created_month',
			'created_year',
			'birth_month',
			'gender',
			'created_hour',
			'age',
			'is_new',
			'is_slipping_away',
			'registration_blocked',
			'status_slug',
			'status.slug',
			'status',
			'count',
		]),
	),
	created_at_gte: z.string().optional(),
	created_at_lte: z.string().optional(),
	created_at_timeframe: z.string().optional(),
	date_of_birth_gte: z.string().optional(),
	date_of_birth_lte: z.string().optional(),
	has_account_credit: z.boolean().optional(),
	has_active_membership: z.boolean().optional(),
	has_failed_payments: z.boolean().optional(),
	has_open_issues: z.boolean().optional(),
	ids: z.array(identifier).optional(),
	include_deleted: z.boolean().optional(),
	is_active: z.boolean().optional(),
	is_any: z
		.array(
			z.enum([
				'new',
				'claimed',
				'slipping_away',
				'inactive',
				'active',
				'registration_blocked',
				'lead',
			]),
		)
		.optional(),
	is_claimed: z.boolean().nullable().optional(),
	is_new: z.boolean().optional(),
	is_slipping_away: z.boolean().optional(),
	last_broadcast_at_gte: z.string().optional(),
	last_broadcast_at_lte: z.string().optional(),
	last_payment_amount_gte: z.string().optional(),
	last_payment_amount_lte: z.string().optional(),
	last_registration_starts_at_gte: z.string().optional(),
	last_registration_starts_at_lte: z.string().optional(),
	latest_registration_starts_at_gte: z.string().optional(),
	latest_registration_starts_at_lte: z.string().optional(),
	lead_source: z.array(z.number().int()).optional(),
	next_registration_starts_at_gte: z.string().optional(),
	next_registration_starts_at_lte: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
	registered_and_attended_count_gte: z.number().int().optional(),
	registered_and_attended_count_lte: z.number().int().optional(),
	registration_blocked: z.boolean().optional(),
	segment: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	status: z.array(z.string()).optional(),
	total_spend_amount_gte: z.string().optional(),
	total_spend_amount_lte: z.string().optional(),
});
const reportsCustomersInput = z.strictObject({
	active_memberships: z.array(z.number().int()).optional(),
	assigned_staff: z.array(z.number().int()).optional(),
	columns: z
		.array(
			z.enum([
				'id',
				'full_name',
				'first_name',
				'last_name',
				'email',
				'created_at',
				'deleted_at',
				'is_active',
				'date_of_birth',
				'age',
				'phone_number',
				'address',
				'days_until_birthday',
				'gender',
				'is_claimed',
				'is_new',
				'is_slipping_away',
				'registration_blocked',
				'has_failed_payments',
				'has_retry_payments',
				'family_id',
				'family.id',
				'family',
				'family_name',
				'family.name',
				'family_role',
				'family.role',
				'family_managers',
				'family.managers',
				'venue_id',
				'venue.id',
				'venue',
				'venue_name',
				'venue.name',
				'instructor_id',
				'instructor.id',
				'instructor',
				'instructor_name',
				'instructor.name',
				'referral_code',
				'thumbnail_url',
				'active_customer_memberships',
				'inactive_customer_memberships',
				'on_hold_customer_memberships',
				'referring_member_id',
				'referring_member.id',
				'referring_member',
				'referrering_member_name',
				'referring_member.name',
				'account_credit_balance',
				'total_spend_amount',
				'last_payment_at',
				'last_payment_amount',
				'last_broadcast_at',
				'registered_and_attended_count',
				'registrations_count',
				'attendances_count',
				'late_cancels_count',
				'no_shows_count',
				'latest_registration',
				'next_registration_starts_at',
				'next_registration.starts_at',
				'next_registration',
				'next_registration_id',
				'next_registration.id',
				'next_registration_type',
				'next_registration.type',
				'last_registration_starts_at',
				'last_registration.starts_at',
				'last_registration',
				'last_registration_id',
				'last_registration.id',
				'last_registration_type',
				'last_registration.type',
				'emergency_contact_name',
				'emergency_contact.name',
				'emergency_contact',
				'emergency_contact_relationship',
				'emergency_contact.relationship',
				'emergency_contact_phone',
				'emergency_contact.phone',
				'lead_source',
				'lead_source.name',
				'is_lead',
				'status_slug',
				'status.slug',
				'status',
				'issues',
			]),
		)
		.optional(),
	created_at_gte: z.string().optional(),
	created_at_lte: z.string().optional(),
	created_at_timeframe: z.string().optional(),
	date_of_birth_gte: z.string().optional(),
	date_of_birth_lte: z.string().optional(),
	has_account_credit: z.boolean().optional(),
	has_active_membership: z.boolean().optional(),
	has_failed_payments: z.boolean().optional(),
	has_open_issues: z.boolean().optional(),
	ids: z.array(identifier).optional(),
	include_deleted: z.boolean().optional(),
	is_active: z.boolean().optional(),
	is_any: z
		.array(
			z.enum([
				'new',
				'claimed',
				'slipping_away',
				'inactive',
				'active',
				'registration_blocked',
				'lead',
			]),
		)
		.optional(),
	is_claimed: z.boolean().nullable().optional(),
	is_new: z.boolean().optional(),
	is_slipping_away: z.boolean().optional(),
	last_broadcast_at_gte: z.string().optional(),
	last_broadcast_at_lte: z.string().optional(),
	last_payment_amount_gte: z.string().optional(),
	last_payment_amount_lte: z.string().optional(),
	last_registration_starts_at_gte: z.string().optional(),
	last_registration_starts_at_lte: z.string().optional(),
	latest_registration_starts_at_gte: z.string().optional(),
	latest_registration_starts_at_lte: z.string().optional(),
	lead_source: z.array(z.number().int()).optional(),
	next_registration_starts_at_gte: z.string().optional(),
	next_registration_starts_at_lte: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	query: z.string().optional(),
	registered_and_attended_count_gte: z.number().int().optional(),
	registered_and_attended_count_lte: z.number().int().optional(),
	registration_blocked: z.boolean().optional(),
	segment: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	status: z.array(z.string()).optional(),
	total_spend_amount_gte: z.string().optional(),
	total_spend_amount_lte: z.string().optional(),
});
const reportsDiscountCodeUsesGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'discount_code_id',
			'discount_code.id',
			'discount_code',
			'discount_code_name',
			'discount_code.name',
			'discount_code_code',
			'discount_code.code',
			'group_id',
			'group.id',
			'group',
			'group_name',
			'group.name',
			'use_type',
			'month',
			'year',
			'count',
		]),
	),
	customers: z.array(z.number().int()).optional(),
	discount_codes: z.array(z.number().int()).optional(),
	groups: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	use_types: z
		.array(
			z.enum([
				'class',
				'course',
				'appointment',
				'room_rental',
				'membership',
				'store_order',
				'joining_fee',
				'mixed',
			]),
		)
		.optional(),
	used_at_gte: z.string().optional(),
	used_at_lte: z.string().optional(),
	used_at_timeframe: z.string().optional(),
});
const reportsDiscountCodeUsesInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'discount_code_id',
				'discount_code.id',
				'discount_code',
				'discount_code_name',
				'discount_code.name',
				'discount_code_code',
				'discount_code.code',
				'group_id',
				'group.id',
				'group',
				'group_name',
				'group.name',
				'use_type',
				'used_for',
				'used_for_items',
				'used_at',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	discount_codes: z.array(z.number().int()).optional(),
	groups: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	use_types: z
		.array(
			z.enum([
				'class',
				'course',
				'appointment',
				'room_rental',
				'membership',
				'store_order',
				'joining_fee',
				'mixed',
			]),
		)
		.optional(),
	used_at_gte: z.string().optional(),
	used_at_lte: z.string().optional(),
	used_at_timeframe: z.string().optional(),
});
const reportsGiftCardsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'purchased_at',
				'purchaser_pk',
				'purchaser_id',
				'purchaser_name',
				'recipient_email',
				'recipient_name',
				'amount',
				'redeem_by',
				'deliver_on_date',
				'is_delivered',
				'delivered_at',
				'is_redeemed',
				'redeemed_at',
				'status',
				'is_paid',
				'personal_message',
			]),
		)
		.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	purchased_at_gte: z.string().optional(),
	purchased_at_lte: z.string().optional(),
	purchased_at_timeframe: z.string().optional(),
	purchasers: z.array(z.number().int()).optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(z.enum(['scheduled', 'delivered', 'redeemed', 'expired']))
		.optional(),
});
const reportsInstructedSessionsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'name',
				'offering_type_id',
				'offering_type.id',
				'offering_type',
				'offering_type_name',
				'offering_type.name',
				'instructor_id',
				'instructor.id',
				'instructor',
				'instructor_name',
				'instructor.name',
				'instructor_thumbnail_url',
				'instructor.thumbnail_url',
				'starts_at',
				'venue_id',
				'venue.id',
				'venue',
				'venue_name',
				'venue.name',
				'venue_timezone',
				'max_occupancy',
				'hours',
				'attended_count',
				'no_show_count',
				'late_cancel_count',
				'attended_comped_count',
				'comped_counts.attended',
				'comped_counts',
				'session_type',
				'instructor_pay_rate_id',
				'instructor_pay_rate.id',
				'instructor_pay_rate',
				'instructor_pay_rate_name',
				'instructor_pay_rate.name',
				'instructor_pay_rate_type',
				'instructor_pay_rate.type',
				'instructor_pay_rate_base',
				'instructor_pay_rate.base',
				'instructor_pay',
				'pay_rate_tiers',
				'instructor_pay_rate.tiers',
				'instructor_pay_calculation_pending',
			]),
		)
		.optional(),
	instructors: z.string().optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	pay_rates: z.array(z.number().int()).optional(),
	session_types: z.array(z.enum(['class', 'course_session'])).optional(),
	sort: z.array(z.string()).optional(),
	starts_at_gte: z.string().optional(),
	starts_at_lte: z.string().optional(),
	timeframe: z.string().optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsInstructorsInput = z.strictObject({
	instructors: z.string().optional(),
	offering_types: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	pay_rates: z.array(z.number().int()).optional(),
	sort: z.array(z.string()).optional(),
	starts_at_gte: z.string().optional(),
	starts_at_lte: z.string().optional(),
	timeframe: z.string().optional(),
	venues: z.array(z.number().int()).optional(),
});
const reportsInvoiceLineItemsGroupedInput = z.strictObject({
	columns: z.array(z.enum(['total_amount', 'type'])).optional(),
	invoice_confirmed_at_gte: z.string().optional(),
	invoice_confirmed_at_lte: z.string().optional(),
	invoice_due_date_gte: z.string().optional(),
	invoice_due_date_lte: z.string().optional(),
	invoice_paid_at_gte: z.string().optional(),
	invoice_paid_at_lte: z.string().optional(),
	invoice_status: z.string().optional(),
	invoice_updated_at_gte: z.string().optional(),
	invoice_updated_at_lte: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
});
const reportsInvoiceLineItemsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'invoice_id',
				'invoice.id',
				'invoice',
				'due_date',
				'invoice.due_date',
				'invoice_number',
				'invoice.number',
				'invoice_confirmed_at',
				'invoice.confirmed_at',
				'paid_at',
				'invoice.paid_at',
				'invoice_updated_at',
				'invoice.updated_at',
				'invoice_status',
				'invoice.status',
				'invoice_is_credit_note',
				'invoice.is_credit_note',
				'discount_code_name',
				'invoice.discount_code.name',
				'invoice.discount_code',
				'discount_code',
				'invoice.discount_code.code',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'customer_venue_id',
				'customer.venue.id',
				'customer.venue',
				'customer_venue_name',
				'customer.venue.name',
				'amount',
				'type',
				'billed_item',
				'description',
				'tax_amount',
				'discount_amount',
				'credit_amount',
				'refund_amount',
			]),
		)
		.optional(),
	invoice_confirmed_at_gte: z.string().optional(),
	invoice_confirmed_at_lte: z.string().optional(),
	invoice_due_date_gte: z.string().optional(),
	invoice_due_date_lte: z.string().optional(),
	invoice_paid_at_gte: z.string().optional(),
	invoice_paid_at_lte: z.string().optional(),
	invoice_status: z.string().optional(),
	invoice_updated_at_gte: z.string().optional(),
	invoice_updated_at_lte: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
});
const reportsInvoicesGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'status',
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'purchase_type',
			'payment_processor',
			'due_date_month',
			'due_date_year',
			'payment_month',
			'payment_year',
			'payout_month',
			'payout_year',
			'purchased_item',
			'purchase_fee_type',
			'count',
		]),
	),
	confirmed_at_gte: z.string().optional(),
	confirmed_at_lte: z.string().optional(),
	credit_applied: z.boolean().optional(),
	customer_memberships: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	discount_applied: z.boolean().optional(),
	due_date_gte: z.string().optional(),
	due_date_lte: z.string().optional(),
	due_date_timeframe: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	paid_at_gte: z.string().optional(),
	paid_at_lte: z.string().optional(),
	paid_at_timeframe: z.string().optional(),
	payment_processors: z.array(z.number().int()).optional(),
	purchase_types: z
		.array(z.enum(['class', 'course', 'course_session', 'membership', 'store']))
		.optional(),
	sort: z.array(z.string()).optional(),
	status: z.string().optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
});
const reportsInvoicesInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'due_date',
				'confirmed_at',
				'paid_at',
				'status',
				'is_credit_note',
				'refunded_invoice_id',
				'refunded_invoice.id',
				'refunded_invoice',
				'number',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'customer_venue_id',
				'customer.venue.id',
				'customer.venue',
				'customer_venue_name',
				'customer.venue.name',
				'total_amount',
				'subtotal_amount',
				'discount_amount',
				'tax_amount',
				'credit_amount',
				'adjustment_amount',
				'expected_payment_amount',
				'refund_amount',
				'refund_date',
				'discount_code_name',
				'discount_code.name',
				'discount_code',
				'discount_code.code',
				'payment_processor',
				'purchase_type',
				'purchase_items',
				'payout',
				'applied_credits',
				'charges',
				'updated_at',
				'legacy_mapping',
			]),
		)
		.optional(),
	confirmed_at_gte: z.string().optional(),
	confirmed_at_lte: z.string().optional(),
	credit_applied: z.boolean().optional(),
	customer_memberships: z.array(z.number().int()).optional(),
	customers: z.array(z.number().int()).optional(),
	discount_applied: z.boolean().optional(),
	due_date_gte: z.string().optional(),
	due_date_lte: z.string().optional(),
	due_date_timeframe: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	paid_at_gte: z.string().optional(),
	paid_at_lte: z.string().optional(),
	paid_at_timeframe: z.string().optional(),
	payment_processors: z.array(z.number().int()).optional(),
	purchase_types: z
		.array(z.enum(['class', 'course', 'course_session', 'membership', 'store']))
		.optional(),
	sort: z.array(z.string()).optional(),
	status: z.string().optional(),
	updated_at_gte: z.string().optional(),
	updated_at_lte: z.string().optional(),
});
const reportsSmsMessagesGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'customer_id',
			'customer.id',
			'customer',
			'customer_name',
			'customer.name',
			'customer_email',
			'customer.email',
			'status',
			'interaction_trigger',
			'interaction.trigger',
			'interaction',
			'count',
		]),
	),
	customers: z.array(z.number().int()).optional(),
	interaction_triggers: z
		.array(
			z.enum([
				'waitlist_added',
				'waitlist_spot_available',
				'waitlist_spot_expired',
				'waitlist_removed',
				'event_cancelled',
				'event_changed',
				'event_registration_confirmed',
				'event_reminder',
				'verification_code',
				'two_factor_authentication',
				'broadcast_message',
				'boxmate_journey',
			]),
		)
		.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(
			z.enum([
				'queued',
				'sent',
				'external_error',
				'delivered',
				'failed',
				'undelivered',
			]),
		)
		.optional(),
	status_updated_at_gte: z.string().optional(),
	status_updated_at_lte: z.string().optional(),
	status_updated_at_timeframe: z.string().optional(),
});
const reportsSmsMessagesInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'status',
				'status_updated_at',
				'queued_at',
				'content',
				'interaction_trigger',
				'interaction.trigger',
				'interaction',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	interaction_triggers: z
		.array(
			z.enum([
				'waitlist_added',
				'waitlist_spot_available',
				'waitlist_spot_expired',
				'waitlist_removed',
				'event_cancelled',
				'event_changed',
				'event_registration_confirmed',
				'event_reminder',
				'verification_code',
				'two_factor_authentication',
				'broadcast_message',
				'boxmate_journey',
			]),
		)
		.optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	sort: z.array(z.string()).optional(),
	status: z
		.array(
			z.enum([
				'queued',
				'sent',
				'external_error',
				'delivered',
				'failed',
				'undelivered',
			]),
		)
		.optional(),
	status_updated_at_gte: z.string().optional(),
	status_updated_at_lte: z.string().optional(),
	status_updated_at_timeframe: z.string().optional(),
});
const reportsStoreOrderItemsGroupedInput = z.strictObject({
	columns: z.array(
		z.enum([
			'product_id',
			'product_variant.product.id',
			'product_variant',
			'product_variant.product',
			'product_name',
			'product_variant.product.name',
			'total_quantity',
			'summed_line_total',
			'orders_count',
			'month',
			'year',
		]),
	),
	customers: z.array(z.number().int()).optional(),
	delivery_status: z.array(z.enum(['delivered', 'not_delivered'])).optional(),
	ordered_at_gte: z.string().optional(),
	ordered_at_lte: z.string().optional(),
	ordered_at_timeframe: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_status: z.array(z.enum(['paid', 'not_paid'])).optional(),
	products: z.array(z.number().int()).optional(),
	sort: z.array(z.string()).optional(),
});
const reportsStoreOrderItemsInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'product_id',
				'product_variant.product.id',
				'product_variant',
				'product_variant.product',
				'product_name',
				'product_variant.product.name',
				'product_variant_id',
				'product_variant.id',
				'product_variant_detials',
				'product_variant.details',
				'order_id',
				'order.id',
				'order',
				'order_number',
				'order.number',
				'ordered_at',
				'order.ordered_at',
				'order_comments',
				'order.comments',
				'payment_status',
				'delivery_status',
				'quantity',
				'unit_price',
				'line_total',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	delivery_status: z.array(z.enum(['delivered', 'not_delivered'])).optional(),
	ordered_at_gte: z.string().optional(),
	ordered_at_lte: z.string().optional(),
	ordered_at_timeframe: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_status: z.array(z.enum(['paid', 'not_paid'])).optional(),
	products: z.array(z.number().int()).optional(),
	sort: z.array(z.string()).optional(),
});
const reportsStoreOrdersInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'id',
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'number',
				'ordered_at',
				'comments',
				'items',
				'payment_status',
				'delivery_status',
				'items_count',
				'total_price',
				'total_price_for_display',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	delivery_status: z.array(z.enum(['delivered', 'not_delivered'])).optional(),
	ordered_at_gte: z.string().optional(),
	ordered_at_lte: z.string().optional(),
	ordered_at_timeframe: z.string().optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	payment_status: z.array(z.enum(['paid', 'not_paid'])).optional(),
	sort: z.array(z.string()).optional(),
});
const reportsWaiverSignaturesInput = z.strictObject({
	columns: z
		.array(
			z.enum([
				'customer_id',
				'customer.id',
				'customer',
				'customer_name',
				'customer.name',
				'customer_email',
				'customer.email',
				'waiver_id',
				'waiver.id',
				'waiver',
				'waiver_name',
				'waiver.name',
				'signed_at',
				'download_url',
			]),
		)
		.optional(),
	customers: z.array(z.number().int()).optional(),
	page: z.number().int().optional(),
	page_size: z.number().int().optional(),
	signed_at_gte: z.string().optional(),
	signed_at_lte: z.string().optional(),
	signed_at_timeframe: z.string().optional(),
	sort: z.array(z.string()).optional(),
	waivers: z.array(z.number().int()).optional(),
});
export const teamupEndpointInputSchemas: {
	'attendances.list': typeof attendancesListInput;
	'attendances.get': typeof attendancesGetInput;
	'availabilityOfferings.list': typeof availabilityOfferingsListInput;
	'availabilitySchedules.list': typeof availabilitySchedulesListInput;
	'availabilitySchedules.get': typeof availabilitySchedulesGetInput;
	'availabilitySchedules.create': typeof availabilitySchedulesCreateInput;
	'availabilitySchedules.update': typeof availabilitySchedulesUpdateInput;
	'availabilitySchedules.delete': typeof availabilitySchedulesDeleteInput;
	'closures.list': typeof closuresListInput;
	'closures.delete': typeof closuresDeleteInput;
	'checkouts.list': typeof checkoutsListInput;
	'checkouts.get': typeof checkoutsGetInput;
	'checkouts.create': typeof checkoutsCreateInput;
	'checkouts.delete': typeof checkoutsDeleteInput;
	'content.list': typeof contentListInput;
	'content.get': typeof contentGetInput;
	'contentCollections.list': typeof contentCollectionsListInput;
	'contentCollections.get': typeof contentCollectionsGetInput;
	'contentFilters.list': typeof contentFiltersListInput;
	'courseSeries.list': typeof courseSeriesListInput;
	'courseSeries.get': typeof courseSeriesGetInput;
	'courseSessions.list': typeof courseSessionsListInput;
	'courseSessions.get': typeof courseSessionsGetInput;
	'courses.list': typeof coursesListInput;
	'courses.get': typeof coursesGetInput;
	'statusEvaluations.list': typeof statusEvaluationsListInput;
	'statusEvaluations.get': typeof statusEvaluationsGetInput;
	'segments.list': typeof segmentsListInput;
	'segments.get': typeof segmentsGetInput;
	'segments.create': typeof segmentsCreateInput;
	'segments.update': typeof segmentsUpdateInput;
	'segments.delete': typeof segmentsDeleteInput;
	'interactions.list': typeof interactionsListInput;
	'interactions.create': typeof interactionsCreateInput;
	'leadForms.list': typeof leadFormsListInput;
	'leadForms.get': typeof leadFormsGetInput;
	'leadForms.create': typeof leadFormsCreateInput;
	'leadForms.update': typeof leadFormsUpdateInput;
	'leadForms.delete': typeof leadFormsDeleteInput;
	'leadSources.list': typeof leadSourcesListInput;
	'leadSources.get': typeof leadSourcesGetInput;
	'leadSources.create': typeof leadSourcesCreateInput;
	'leadSources.update': typeof leadSourcesUpdateInput;
	'statusChanges.list': typeof statusChangesListInput;
	'statusChanges.get': typeof statusChangesGetInput;
	'statuses.list': typeof statusesListInput;
	'statuses.get': typeof statusesGetInput;
	'statuses.update': typeof statusesUpdateInput;
	'workflowActions.list': typeof workflowActionsListInput;
	'workflowActions.get': typeof workflowActionsGetInput;
	'workflowActions.create': typeof workflowActionsCreateInput;
	'workflowActions.update': typeof workflowActionsUpdateInput;
	'workflowActions.delete': typeof workflowActionsDeleteInput;
	'workflows.list': typeof workflowsListInput;
	'workflows.get': typeof workflowsGetInput;
	'workflows.create': typeof workflowsCreateInput;
	'workflows.update': typeof workflowsUpdateInput;
	'customerFieldValues.list': typeof customerFieldValuesListInput;
	'customerFieldValues.get': typeof customerFieldValuesGetInput;
	'customerFields.list': typeof customerFieldsListInput;
	'customerFields.get': typeof customerFieldsGetInput;
	'customerFields.create': typeof customerFieldsCreateInput;
	'customerFields.update': typeof customerFieldsUpdateInput;
	'customerFields.delete': typeof customerFieldsDeleteInput;
	'formSubmissions.list': typeof formSubmissionsListInput;
	'formSubmissions.get': typeof formSubmissionsGetInput;
	'formSubmissions.create': typeof formSubmissionsCreateInput;
	'forms.list': typeof formsListInput;
	'forms.get': typeof formsGetInput;
	'forms.create': typeof formsCreateInput;
	'forms.update': typeof formsUpdateInput;
	'forms.delete': typeof formsDeleteInput;
	'customerIssues.list': typeof customerIssuesListInput;
	'customerIssues.get': typeof customerIssuesGetInput;
	'membershipHolds.list': typeof membershipHoldsListInput;
	'membershipHolds.get': typeof membershipHoldsGetInput;
	'customerMemberships.list': typeof customerMembershipsListInput;
	'customerMemberships.get': typeof customerMembershipsGetInput;
	'customerMemberships.create': typeof customerMembershipsCreateInput;
	'registrationBlocks.list': typeof registrationBlocksListInput;
	'registrationBlocks.get': typeof registrationBlocksGetInput;
	'discountRules.list': typeof discountRulesListInput;
	'discountRules.get': typeof discountRulesGetInput;
	'discountRules.create': typeof discountRulesCreateInput;
	'discountRules.update': typeof discountRulesUpdateInput;
	'discountRules.delete': typeof discountRulesDeleteInput;
	'discountGroups.list': typeof discountGroupsListInput;
	'discountCodes.list': typeof discountCodesListInput;
	'discountCodes.get': typeof discountCodesGetInput;
	'discountCodes.create': typeof discountCodesCreateInput;
	'discountCodes.update': typeof discountCodesUpdateInput;
	'events.list': typeof eventsListInput;
	'events.get': typeof eventsGetInput;
	'events.create': typeof eventsCreateInput;
	'events.update': typeof eventsUpdateInput;
	'calendarAccounts.list': typeof calendarAccountsListInput;
	'calendarAccounts.get': typeof calendarAccountsGetInput;
	'calendarAccounts.delete': typeof calendarAccountsDeleteInput;
	'calendarSync.list': typeof calendarSyncListInput;
	'calendarSync.get': typeof calendarSyncGetInput;
	'calendarSync.create': typeof calendarSyncCreateInput;
	'calendarSync.update': typeof calendarSyncUpdateInput;
	'calendarSync.delete': typeof calendarSyncDeleteInput;
	'giftCards.get': typeof giftCardsGetInput;
	'payRates.list': typeof payRatesListInput;
	'payRates.get': typeof payRatesGetInput;
	'payRates.create': typeof payRatesCreateInput;
	'payRates.update': typeof payRatesUpdateInput;
	'instructors.list': typeof instructorsListInput;
	'instructors.get': typeof instructorsGetInput;
	'instructors.create': typeof instructorsCreateInput;
	'kisiGroups.list': typeof kisiGroupsListInput;
	'kisiGroups.get': typeof kisiGroupsGetInput;
	'wellhubVenues.list': typeof wellhubVenuesListInput;
	'wellhubVenues.create': typeof wellhubVenuesCreateInput;
	'wellhubVenues.update': typeof wellhubVenuesUpdateInput;
	'wellhubVenues.delete': typeof wellhubVenuesDeleteInput;
	'invoices.list': typeof invoicesListInput;
	'invoices.get': typeof invoicesGetInput;
	'membershipCategories.list': typeof membershipCategoriesListInput;
	'membershipCategories.create': typeof membershipCategoriesCreateInput;
	'membershipCategories.update': typeof membershipCategoriesUpdateInput;
	'membershipCategories.delete': typeof membershipCategoriesDeleteInput;
	'paymentPlans.list': typeof paymentPlansListInput;
	'paymentPlans.get': typeof paymentPlansGetInput;
	'paymentPlans.create': typeof paymentPlansCreateInput;
	'paymentPlans.update': typeof paymentPlansUpdateInput;
	'penaltySystems.list': typeof penaltySystemsListInput;
	'penaltySystems.get': typeof penaltySystemsGetInput;
	'penaltySystems.create': typeof penaltySystemsCreateInput;
	'penaltySystems.update': typeof penaltySystemsUpdateInput;
	'membershipGrants.list': typeof membershipGrantsListInput;
	'membershipGrants.create': typeof membershipGrantsCreateInput;
	'membershipTerms.list': typeof membershipTermsListInput;
	'membershipTerms.update': typeof membershipTermsUpdateInput;
	'memberships.list': typeof membershipsListInput;
	'memberships.get': typeof membershipsGetInput;
	'memberships.create': typeof membershipsCreateInput;
	'memberships.update': typeof membershipsUpdateInput;
	'offeringCategories.list': typeof offeringCategoriesListInput;
	'offerings.list': typeof offeringsListInput;
	'offerings.get': typeof offeringsGetInput;
	'offerings.create': typeof offeringsCreateInput;
	'offerings.update': typeof offeringsUpdateInput;
	'policies.list': typeof policiesListInput;
	'policies.get': typeof policiesGetInput;
	'businesses.list': typeof businessesListInput;
	'businesses.get': typeof businessesGetInput;
	'purchaseFees.list': typeof purchaseFeesListInput;
	'purchaseFees.get': typeof purchaseFeesGetInput;
	'registrationOptions.list': typeof registrationOptionsListInput;
	'registrationTimelines.list': typeof registrationTimelinesListInput;
	'slots.list': typeof slotsListInput;
	'slots.get': typeof slotsGetInput;
	'staff.list': typeof staffListInput;
	'staff.create': typeof staffCreateInput;
	'storeInventory.list': typeof storeInventoryListInput;
	'storeInventory.create': typeof storeInventoryCreateInput;
	'storeOrderItems.list': typeof storeOrderItemsListInput;
	'storeOrderItems.create': typeof storeOrderItemsCreateInput;
	'storeOrderItems.update': typeof storeOrderItemsUpdateInput;
	'storeOrderItems.delete': typeof storeOrderItemsDeleteInput;
	'storeOrders.list': typeof storeOrdersListInput;
	'storeOrders.get': typeof storeOrdersGetInput;
	'storeOrders.create': typeof storeOrdersCreateInput;
	'storeAttributes.list': typeof storeAttributesListInput;
	'storeAttributes.create': typeof storeAttributesCreateInput;
	'storeAttributes.delete': typeof storeAttributesDeleteInput;
	'storeVariants.list': typeof storeVariantsListInput;
	'storeVariants.get': typeof storeVariantsGetInput;
	'storeVariants.create': typeof storeVariantsCreateInput;
	'storeVariants.update': typeof storeVariantsUpdateInput;
	'storeVariants.delete': typeof storeVariantsDeleteInput;
	'storeProducts.list': typeof storeProductsListInput;
	'storeProducts.get': typeof storeProductsGetInput;
	'storeProducts.create': typeof storeProductsCreateInput;
	'storeProducts.update': typeof storeProductsUpdateInput;
	'storeProducts.delete': typeof storeProductsDeleteInput;
	'rooms.list': typeof roomsListInput;
	'rooms.get': typeof roomsGetInput;
	'rooms.create': typeof roomsCreateInput;
	'rooms.update': typeof roomsUpdateInput;
	'venues.list': typeof venuesListInput;
	'venues.get': typeof venuesGetInput;
	'venues.create': typeof venuesCreateInput;
	'venues.update': typeof venuesUpdateInput;
	'signedWaivers.list': typeof signedWaiversListInput;
	'signedWaivers.get': typeof signedWaiversGetInput;
	'signedWaivers.create': typeof signedWaiversCreateInput;
	'waivers.list': typeof waiversListInput;
	'waivers.get': typeof waiversGetInput;
	'waivers.create': typeof waiversCreateInput;
	'waivers.update': typeof waiversUpdateInput;
	'webhookDestinations.list': typeof webhookDestinationsListInput;
	'webhookDestinations.get': typeof webhookDestinationsGetInput;
	'webhookDestinations.create': typeof webhookDestinationsCreateInput;
	'webhookDestinations.update': typeof webhookDestinationsUpdateInput;
	'webhookDestinations.delete': typeof webhookDestinationsDeleteInput;
	'joiningFees.list': typeof joiningFeesListInput;
	'paymentProcessors.list': typeof paymentProcessorsListInput;
	'paymentSubscriptions.list': typeof paymentSubscriptionsListInput;
	'paymentMethods.list': typeof paymentMethodsListInput;
	'paymentMethods.delete': typeof paymentMethodsDeleteInput;
	'recurringBookings.list': typeof recurringBookingsListInput;
	'recurringBookings.get': typeof recurringBookingsGetInput;
	'recurringBookings.update': typeof recurringBookingsUpdateInput;
	'zoomUsers.list': typeof zoomUsersListInput;
	'advisor.getConfig': typeof advisorGetConfigInput;
	'advisor.updateConfig': typeof advisorUpdateConfigInput;
	'advisor.listReports': typeof advisorListReportsInput;
	'availabilityOfferings.update': typeof availabilityOfferingsUpdateInput;
	'availabilitySchedules.removeOffering': typeof availabilitySchedulesRemoveOfferingInput;
	'availabilitySchedules.listOverrides': typeof availabilitySchedulesListOverridesInput;
	'availabilitySchedules.setOverrides': typeof availabilitySchedulesSetOverridesInput;
	'availabilitySchedules.deleteOverrides': typeof availabilitySchedulesDeleteOverridesInput;
	'bulkActions.get': typeof bulkActionsGetInput;
	'bulkActions.listResults': typeof bulkActionsListResultsInput;
	'closures.create': typeof closuresCreateInput;
	'checkins.create': typeof checkinsCreateInput;
	'checkins.getSettings': typeof checkinsGetSettingsInput;
	'checkins.updateSettings': typeof checkinsUpdateSettingsInput;
	'checkouts.addItem': typeof checkoutsAddItemInput;
	'checkouts.getItem': typeof checkoutsGetItemInput;
	'checkouts.removeItem': typeof checkoutsRemoveItemInput;
	'checkouts.setItemPrice': typeof checkoutsSetItemPriceInput;
	'checkouts.setItemQuantity': typeof checkoutsSetItemQuantityInput;
	'checkouts.previewDiscount': typeof checkoutsPreviewDiscountInput;
	'broadcasts.get': typeof broadcastsGetInput;
	'broadcasts.update': typeof broadcastsUpdateInput;
	'broadcasts.send': typeof broadcastsSendInput;
	'broadcasts.getEmailQuota': typeof broadcastsGetEmailQuotaInput;
	'broadcasts.previewRecipients': typeof broadcastsPreviewRecipientsInput;
	'broadcasts.sendTest': typeof broadcastsSendTestInput;
	'penaltyMessages.getSettings': typeof penaltyMessagesGetSettingsInput;
	'penaltyMessages.list': typeof penaltyMessagesListInput;
	'penaltyMessages.get': typeof penaltyMessagesGetInput;
	'penaltyMessages.create': typeof penaltyMessagesCreateInput;
	'penaltyMessages.update': typeof penaltyMessagesUpdateInput;
	'penaltyMessages.delete': typeof penaltyMessagesDeleteInput;
	'formReminders.get': typeof formRemindersGetInput;
	'formReminders.update': typeof formRemindersUpdateInput;
	'formReminders.getTemplateFields': typeof formRemindersGetTemplateFieldsInput;
	'pushSettings.get': typeof pushSettingsGetInput;
	'pushSettings.update': typeof pushSettingsUpdateInput;
	'classReminders.list': typeof classRemindersListInput;
	'classReminders.get': typeof classRemindersGetInput;
	'classReminders.create': typeof classRemindersCreateInput;
	'classReminders.update': typeof classRemindersUpdateInput;
	'classReminders.delete': typeof classRemindersDeleteInput;
	'crmSettings.get': typeof crmSettingsGetInput;
	'crmSettings.update': typeof crmSettingsUpdateInput;
	'statuses.getDefaults': typeof statusesGetDefaultsInput;
	'workflows.getActionType': typeof workflowsGetActionTypeInput;
	'workflows.getTrigger': typeof workflowsGetTriggerInput;
	'forms.send': typeof formsSendInput;
	'forms.reorder': typeof formsReorderInput;
	'membershipHolds.getPaymentResolution': typeof membershipHoldsGetPaymentResolutionInput;
	'customerMemberships.cancel': typeof customerMembershipsCancelInput;
	'customerMemberships.listPlanOptions': typeof customerMembershipsListPlanOptionsInput;
	'customerMemberships.share': typeof customerMembershipsShareInput;
	'customerMemberships.listSharedWith': typeof customerMembershipsListSharedWithInput;
	'customerMemberships.getUsage': typeof customerMembershipsGetUsageInput;
	'customerMemberships.pause': typeof customerMembershipsPauseInput;
	'customerMemberships.updatePauses': typeof customerMembershipsUpdatePausesInput;
	'customerMemberships.extend': typeof customerMembershipsExtendInput;
	'customers.list': typeof customersListInput;
	'customers.get': typeof customersGetInput;
	'customers.update': typeof customersUpdateInput;
	'customers.addChild': typeof customersAddChildInput;
	'customers.getMissingForms': typeof customersGetMissingFormsInput;
	'customers.resendInvite': typeof customersResendInviteInput;
	'customers.sendMissingForms': typeof customersSendMissingFormsInput;
	'customers.deleteMany': typeof customersDeleteManyInput;
	'customers.resendInvites': typeof customersResendInvitesInput;
	'discountCodes.activateAll': typeof discountCodesActivateAllInput;
	'discountCodes.deactivateAll': typeof discountCodesDeactivateAllInput;
	'events.confirmAttendance': typeof eventsConfirmAttendanceInput;
	'events.markNoShow': typeof eventsMarkNoShowInput;
	'events.register': typeof eventsRegisterInput;
	'events.unregister': typeof eventsUnregisterInput;
	'events.getDeadlines': typeof eventsGetDeadlinesInput;
	'events.cancel': typeof eventsCancelInput;
	'events.reinstate': typeof eventsReinstateInput;
	'events.saveByExternalId': typeof eventsSaveByExternalIdInput;
	'calendarAccounts.listCalendars': typeof calendarAccountsListCalendarsInput;
	'calendarAccounts.getCalendar': typeof calendarAccountsGetCalendarInput;
	'calendarAccounts.listEvents': typeof calendarAccountsListEventsInput;
	'fees.calculate': typeof feesCalculateInput;
	'fees.calculateMany': typeof feesCalculateManyInput;
	'giftCards.deliver': typeof giftCardsDeliverInput;
	'giftCards.redeem': typeof giftCardsRedeemInput;
	'giftCards.getSettings': typeof giftCardsGetSettingsInput;
	'giftCards.updateSettings': typeof giftCardsUpdateSettingsInput;
	'giftCards.getTemplateFields': typeof giftCardsGetTemplateFieldsInput;
	'images.get': typeof imagesGetInput;
	'instructors.getAvailability': typeof instructorsGetAvailabilityInput;
	'instructors.getBlockedTimes': typeof instructorsGetBlockedTimesInput;
	'instructors.getPayCoverage': typeof instructorsGetPayCoverageInput;
	'integrations.get': typeof integrationsGetInput;
	'kisi.getConfig': typeof kisiGetConfigInput;
	'kisi.setKey': typeof kisiSetKeyInput;
	'marketingSuite.getConfig': typeof marketingSuiteGetConfigInput;
	'marketingSuite.updateConfig': typeof marketingSuiteUpdateConfigInput;
	'jobs.get': typeof jobsGetInput;
	'membershipCategories.reorder': typeof membershipCategoriesReorderInput;
	'penaltySystems.voidPending': typeof penaltySystemsVoidPendingInput;
	'memberships.getAllotment': typeof membershipsGetAllotmentInput;
	'memberships.setAllotment': typeof membershipsSetAllotmentInput;
	'memberships.shareWithFamilies': typeof membershipsShareWithFamiliesInput;
	'memberships.reorder': typeof membershipsReorderInput;
	'offerings.reorder': typeof offeringsReorderInput;
	'businesses.getAccountStatus': typeof businessesGetAccountStatusInput;
	'businesses.getReferralSettings': typeof businessesGetReferralSettingsInput;
	'businesses.getEmailSettings': typeof businessesGetEmailSettingsInput;
	'businesses.getEntitlements': typeof businessesGetEntitlementsInput;
	'businesses.getSubscription': typeof businessesGetSubscriptionInput;
	'businesses.getBookingSettings': typeof businessesGetBookingSettingsInput;
	'businesses.getTheme': typeof businessesGetThemeInput;
	'businesses.updateTheme': typeof businessesUpdateThemeInput;
	'businesses.getTrialStatus': typeof businessesGetTrialStatusInput;
	'bookings.checkOptions': typeof bookingsCheckOptionsInput;
	'slots.register': typeof slotsRegisterInput;
	'storeOrderItems.confirmDelivery': typeof storeOrderItemsConfirmDeliveryInput;
	'storeOrders.cancel': typeof storeOrdersCancelInput;
	'storeOrders.getCheckoutLink': typeof storeOrdersGetCheckoutLinkInput;
	'storeProducts.reorder': typeof storeProductsReorderInput;
	'storeSettings.get': typeof storeSettingsGetInput;
	'storeSettings.update': typeof storeSettingsUpdateInput;
	'rooms.reorder': typeof roomsReorderInput;
	'venues.getBlockedTimes': typeof venuesGetBlockedTimesInput;
	'venues.setBlockedTimes': typeof venuesSetBlockedTimesInput;
	'instructors.setBlockedTimes': typeof instructorsSetBlockedTimesInput;
	'waivers.archive': typeof waiversArchiveInput;
	'waivers.replace': typeof waiversReplaceInput;
	'waivers.send': typeof waiversSendInput;
	'waivers.reorder': typeof waiversReorderInput;
	'webhookDeliveries.list': typeof webhookDeliveriesListInput;
	'webhookDeliveries.get': typeof webhookDeliveriesGetInput;
	'advisor.getReport': typeof advisorGetReportInput;
	'courses.getBookingState': typeof coursesGetBookingStateInput;
	'customers.create': typeof customersCreateInput;
	'customers.createAndInvite': typeof customersCreateAndInviteInput;
	'broadcasts.create': typeof broadcastsCreateInput;
	'broadcasts.createAndSend': typeof broadcastsCreateAndSendInput;
	'venues.setArchived': typeof venuesSetArchivedInput;
	'reports.attendanceStrikesGrouped': typeof reportsAttendanceStrikesGroupedInput;
	'reports.attendanceStrikes': typeof reportsAttendanceStrikesInput;
	'reports.attendancesGrouped': typeof reportsAttendancesGroupedInput;
	'reports.attendances': typeof reportsAttendancesInput;
	'reports.classesGrouped': typeof reportsClassesGroupedInput;
	'reports.classes': typeof reportsClassesInput;
	'reports.contentViewsGrouped': typeof reportsContentViewsGroupedInput;
	'reports.contentViews': typeof reportsContentViewsInput;
	'reports.courseSessionAttendancesGrouped': typeof reportsCourseSessionAttendancesGroupedInput;
	'reports.courseSessionAttendances': typeof reportsCourseSessionAttendancesInput;
	'reports.customerCredits': typeof reportsCustomerCreditsInput;
	'reports.customerCrmProgression': typeof reportsCustomerCrmProgressionInput;
	'reports.customerFieldChanges': typeof reportsCustomerFieldChangesInput;
	'reports.customerMembershipHoldsGrouped': typeof reportsCustomerMembershipHoldsGroupedInput;
	'reports.customerMembershipHolds': typeof reportsCustomerMembershipHoldsInput;
	'reports.customerMembershipsGrouped': typeof reportsCustomerMembershipsGroupedInput;
	'reports.customerMemberships': typeof reportsCustomerMembershipsInput;
	'reports.customerReferralsGrouped': typeof reportsCustomerReferralsGroupedInput;
	'reports.customerReferrals': typeof reportsCustomerReferralsInput;
	'reports.customersGrouped': typeof reportsCustomersGroupedInput;
	'reports.customers': typeof reportsCustomersInput;
	'reports.discountCodeUsesGrouped': typeof reportsDiscountCodeUsesGroupedInput;
	'reports.discountCodeUses': typeof reportsDiscountCodeUsesInput;
	'reports.giftCards': typeof reportsGiftCardsInput;
	'reports.instructedSessions': typeof reportsInstructedSessionsInput;
	'reports.instructors': typeof reportsInstructorsInput;
	'reports.invoiceLineItemsGrouped': typeof reportsInvoiceLineItemsGroupedInput;
	'reports.invoiceLineItems': typeof reportsInvoiceLineItemsInput;
	'reports.invoicesGrouped': typeof reportsInvoicesGroupedInput;
	'reports.invoices': typeof reportsInvoicesInput;
	'reports.smsMessagesGrouped': typeof reportsSmsMessagesGroupedInput;
	'reports.smsMessages': typeof reportsSmsMessagesInput;
	'reports.storeOrderItemsGrouped': typeof reportsStoreOrderItemsGroupedInput;
	'reports.storeOrderItems': typeof reportsStoreOrderItemsInput;
	'reports.storeOrders': typeof reportsStoreOrdersInput;
	'reports.waiverSignatures': typeof reportsWaiverSignaturesInput;
} = {
	'attendances.list': attendancesListInput,
	'attendances.get': attendancesGetInput,
	'availabilityOfferings.list': availabilityOfferingsListInput,
	'availabilitySchedules.list': availabilitySchedulesListInput,
	'availabilitySchedules.get': availabilitySchedulesGetInput,
	'availabilitySchedules.create': availabilitySchedulesCreateInput,
	'availabilitySchedules.update': availabilitySchedulesUpdateInput,
	'availabilitySchedules.delete': availabilitySchedulesDeleteInput,
	'closures.list': closuresListInput,
	'closures.delete': closuresDeleteInput,
	'checkouts.list': checkoutsListInput,
	'checkouts.get': checkoutsGetInput,
	'checkouts.create': checkoutsCreateInput,
	'checkouts.delete': checkoutsDeleteInput,
	'content.list': contentListInput,
	'content.get': contentGetInput,
	'contentCollections.list': contentCollectionsListInput,
	'contentCollections.get': contentCollectionsGetInput,
	'contentFilters.list': contentFiltersListInput,
	'courseSeries.list': courseSeriesListInput,
	'courseSeries.get': courseSeriesGetInput,
	'courseSessions.list': courseSessionsListInput,
	'courseSessions.get': courseSessionsGetInput,
	'courses.list': coursesListInput,
	'courses.get': coursesGetInput,
	'statusEvaluations.list': statusEvaluationsListInput,
	'statusEvaluations.get': statusEvaluationsGetInput,
	'segments.list': segmentsListInput,
	'segments.get': segmentsGetInput,
	'segments.create': segmentsCreateInput,
	'segments.update': segmentsUpdateInput,
	'segments.delete': segmentsDeleteInput,
	'interactions.list': interactionsListInput,
	'interactions.create': interactionsCreateInput,
	'leadForms.list': leadFormsListInput,
	'leadForms.get': leadFormsGetInput,
	'leadForms.create': leadFormsCreateInput,
	'leadForms.update': leadFormsUpdateInput,
	'leadForms.delete': leadFormsDeleteInput,
	'leadSources.list': leadSourcesListInput,
	'leadSources.get': leadSourcesGetInput,
	'leadSources.create': leadSourcesCreateInput,
	'leadSources.update': leadSourcesUpdateInput,
	'statusChanges.list': statusChangesListInput,
	'statusChanges.get': statusChangesGetInput,
	'statuses.list': statusesListInput,
	'statuses.get': statusesGetInput,
	'statuses.update': statusesUpdateInput,
	'workflowActions.list': workflowActionsListInput,
	'workflowActions.get': workflowActionsGetInput,
	'workflowActions.create': workflowActionsCreateInput,
	'workflowActions.update': workflowActionsUpdateInput,
	'workflowActions.delete': workflowActionsDeleteInput,
	'workflows.list': workflowsListInput,
	'workflows.get': workflowsGetInput,
	'workflows.create': workflowsCreateInput,
	'workflows.update': workflowsUpdateInput,
	'customerFieldValues.list': customerFieldValuesListInput,
	'customerFieldValues.get': customerFieldValuesGetInput,
	'customerFields.list': customerFieldsListInput,
	'customerFields.get': customerFieldsGetInput,
	'customerFields.create': customerFieldsCreateInput,
	'customerFields.update': customerFieldsUpdateInput,
	'customerFields.delete': customerFieldsDeleteInput,
	'formSubmissions.list': formSubmissionsListInput,
	'formSubmissions.get': formSubmissionsGetInput,
	'formSubmissions.create': formSubmissionsCreateInput,
	'forms.list': formsListInput,
	'forms.get': formsGetInput,
	'forms.create': formsCreateInput,
	'forms.update': formsUpdateInput,
	'forms.delete': formsDeleteInput,
	'customerIssues.list': customerIssuesListInput,
	'customerIssues.get': customerIssuesGetInput,
	'membershipHolds.list': membershipHoldsListInput,
	'membershipHolds.get': membershipHoldsGetInput,
	'customerMemberships.list': customerMembershipsListInput,
	'customerMemberships.get': customerMembershipsGetInput,
	'customerMemberships.create': customerMembershipsCreateInput,
	'registrationBlocks.list': registrationBlocksListInput,
	'registrationBlocks.get': registrationBlocksGetInput,
	'discountRules.list': discountRulesListInput,
	'discountRules.get': discountRulesGetInput,
	'discountRules.create': discountRulesCreateInput,
	'discountRules.update': discountRulesUpdateInput,
	'discountRules.delete': discountRulesDeleteInput,
	'discountGroups.list': discountGroupsListInput,
	'discountCodes.list': discountCodesListInput,
	'discountCodes.get': discountCodesGetInput,
	'discountCodes.create': discountCodesCreateInput,
	'discountCodes.update': discountCodesUpdateInput,
	'events.list': eventsListInput,
	'events.get': eventsGetInput,
	'events.create': eventsCreateInput,
	'events.update': eventsUpdateInput,
	'calendarAccounts.list': calendarAccountsListInput,
	'calendarAccounts.get': calendarAccountsGetInput,
	'calendarAccounts.delete': calendarAccountsDeleteInput,
	'calendarSync.list': calendarSyncListInput,
	'calendarSync.get': calendarSyncGetInput,
	'calendarSync.create': calendarSyncCreateInput,
	'calendarSync.update': calendarSyncUpdateInput,
	'calendarSync.delete': calendarSyncDeleteInput,
	'giftCards.get': giftCardsGetInput,
	'payRates.list': payRatesListInput,
	'payRates.get': payRatesGetInput,
	'payRates.create': payRatesCreateInput,
	'payRates.update': payRatesUpdateInput,
	'instructors.list': instructorsListInput,
	'instructors.get': instructorsGetInput,
	'instructors.create': instructorsCreateInput,
	'kisiGroups.list': kisiGroupsListInput,
	'kisiGroups.get': kisiGroupsGetInput,
	'wellhubVenues.list': wellhubVenuesListInput,
	'wellhubVenues.create': wellhubVenuesCreateInput,
	'wellhubVenues.update': wellhubVenuesUpdateInput,
	'wellhubVenues.delete': wellhubVenuesDeleteInput,
	'invoices.list': invoicesListInput,
	'invoices.get': invoicesGetInput,
	'membershipCategories.list': membershipCategoriesListInput,
	'membershipCategories.create': membershipCategoriesCreateInput,
	'membershipCategories.update': membershipCategoriesUpdateInput,
	'membershipCategories.delete': membershipCategoriesDeleteInput,
	'paymentPlans.list': paymentPlansListInput,
	'paymentPlans.get': paymentPlansGetInput,
	'paymentPlans.create': paymentPlansCreateInput,
	'paymentPlans.update': paymentPlansUpdateInput,
	'penaltySystems.list': penaltySystemsListInput,
	'penaltySystems.get': penaltySystemsGetInput,
	'penaltySystems.create': penaltySystemsCreateInput,
	'penaltySystems.update': penaltySystemsUpdateInput,
	'membershipGrants.list': membershipGrantsListInput,
	'membershipGrants.create': membershipGrantsCreateInput,
	'membershipTerms.list': membershipTermsListInput,
	'membershipTerms.update': membershipTermsUpdateInput,
	'memberships.list': membershipsListInput,
	'memberships.get': membershipsGetInput,
	'memberships.create': membershipsCreateInput,
	'memberships.update': membershipsUpdateInput,
	'offeringCategories.list': offeringCategoriesListInput,
	'offerings.list': offeringsListInput,
	'offerings.get': offeringsGetInput,
	'offerings.create': offeringsCreateInput,
	'offerings.update': offeringsUpdateInput,
	'policies.list': policiesListInput,
	'policies.get': policiesGetInput,
	'businesses.list': businessesListInput,
	'businesses.get': businessesGetInput,
	'purchaseFees.list': purchaseFeesListInput,
	'purchaseFees.get': purchaseFeesGetInput,
	'registrationOptions.list': registrationOptionsListInput,
	'registrationTimelines.list': registrationTimelinesListInput,
	'slots.list': slotsListInput,
	'slots.get': slotsGetInput,
	'staff.list': staffListInput,
	'staff.create': staffCreateInput,
	'storeInventory.list': storeInventoryListInput,
	'storeInventory.create': storeInventoryCreateInput,
	'storeOrderItems.list': storeOrderItemsListInput,
	'storeOrderItems.create': storeOrderItemsCreateInput,
	'storeOrderItems.update': storeOrderItemsUpdateInput,
	'storeOrderItems.delete': storeOrderItemsDeleteInput,
	'storeOrders.list': storeOrdersListInput,
	'storeOrders.get': storeOrdersGetInput,
	'storeOrders.create': storeOrdersCreateInput,
	'storeAttributes.list': storeAttributesListInput,
	'storeAttributes.create': storeAttributesCreateInput,
	'storeAttributes.delete': storeAttributesDeleteInput,
	'storeVariants.list': storeVariantsListInput,
	'storeVariants.get': storeVariantsGetInput,
	'storeVariants.create': storeVariantsCreateInput,
	'storeVariants.update': storeVariantsUpdateInput,
	'storeVariants.delete': storeVariantsDeleteInput,
	'storeProducts.list': storeProductsListInput,
	'storeProducts.get': storeProductsGetInput,
	'storeProducts.create': storeProductsCreateInput,
	'storeProducts.update': storeProductsUpdateInput,
	'storeProducts.delete': storeProductsDeleteInput,
	'rooms.list': roomsListInput,
	'rooms.get': roomsGetInput,
	'rooms.create': roomsCreateInput,
	'rooms.update': roomsUpdateInput,
	'venues.list': venuesListInput,
	'venues.get': venuesGetInput,
	'venues.create': venuesCreateInput,
	'venues.update': venuesUpdateInput,
	'signedWaivers.list': signedWaiversListInput,
	'signedWaivers.get': signedWaiversGetInput,
	'signedWaivers.create': signedWaiversCreateInput,
	'waivers.list': waiversListInput,
	'waivers.get': waiversGetInput,
	'waivers.create': waiversCreateInput,
	'waivers.update': waiversUpdateInput,
	'webhookDestinations.list': webhookDestinationsListInput,
	'webhookDestinations.get': webhookDestinationsGetInput,
	'webhookDestinations.create': webhookDestinationsCreateInput,
	'webhookDestinations.update': webhookDestinationsUpdateInput,
	'webhookDestinations.delete': webhookDestinationsDeleteInput,
	'joiningFees.list': joiningFeesListInput,
	'paymentProcessors.list': paymentProcessorsListInput,
	'paymentSubscriptions.list': paymentSubscriptionsListInput,
	'paymentMethods.list': paymentMethodsListInput,
	'paymentMethods.delete': paymentMethodsDeleteInput,
	'recurringBookings.list': recurringBookingsListInput,
	'recurringBookings.get': recurringBookingsGetInput,
	'recurringBookings.update': recurringBookingsUpdateInput,
	'zoomUsers.list': zoomUsersListInput,
	'advisor.getConfig': advisorGetConfigInput,
	'advisor.updateConfig': advisorUpdateConfigInput,
	'advisor.listReports': advisorListReportsInput,
	'availabilityOfferings.update': availabilityOfferingsUpdateInput,
	'availabilitySchedules.removeOffering':
		availabilitySchedulesRemoveOfferingInput,
	'availabilitySchedules.listOverrides':
		availabilitySchedulesListOverridesInput,
	'availabilitySchedules.setOverrides': availabilitySchedulesSetOverridesInput,
	'availabilitySchedules.deleteOverrides':
		availabilitySchedulesDeleteOverridesInput,
	'bulkActions.get': bulkActionsGetInput,
	'bulkActions.listResults': bulkActionsListResultsInput,
	'closures.create': closuresCreateInput,
	'checkins.create': checkinsCreateInput,
	'checkins.getSettings': checkinsGetSettingsInput,
	'checkins.updateSettings': checkinsUpdateSettingsInput,
	'checkouts.addItem': checkoutsAddItemInput,
	'checkouts.getItem': checkoutsGetItemInput,
	'checkouts.removeItem': checkoutsRemoveItemInput,
	'checkouts.setItemPrice': checkoutsSetItemPriceInput,
	'checkouts.setItemQuantity': checkoutsSetItemQuantityInput,
	'checkouts.previewDiscount': checkoutsPreviewDiscountInput,
	'broadcasts.get': broadcastsGetInput,
	'broadcasts.update': broadcastsUpdateInput,
	'broadcasts.send': broadcastsSendInput,
	'broadcasts.getEmailQuota': broadcastsGetEmailQuotaInput,
	'broadcasts.previewRecipients': broadcastsPreviewRecipientsInput,
	'broadcasts.sendTest': broadcastsSendTestInput,
	'penaltyMessages.getSettings': penaltyMessagesGetSettingsInput,
	'penaltyMessages.list': penaltyMessagesListInput,
	'penaltyMessages.get': penaltyMessagesGetInput,
	'penaltyMessages.create': penaltyMessagesCreateInput,
	'penaltyMessages.update': penaltyMessagesUpdateInput,
	'penaltyMessages.delete': penaltyMessagesDeleteInput,
	'formReminders.get': formRemindersGetInput,
	'formReminders.update': formRemindersUpdateInput,
	'formReminders.getTemplateFields': formRemindersGetTemplateFieldsInput,
	'pushSettings.get': pushSettingsGetInput,
	'pushSettings.update': pushSettingsUpdateInput,
	'classReminders.list': classRemindersListInput,
	'classReminders.get': classRemindersGetInput,
	'classReminders.create': classRemindersCreateInput,
	'classReminders.update': classRemindersUpdateInput,
	'classReminders.delete': classRemindersDeleteInput,
	'crmSettings.get': crmSettingsGetInput,
	'crmSettings.update': crmSettingsUpdateInput,
	'statuses.getDefaults': statusesGetDefaultsInput,
	'workflows.getActionType': workflowsGetActionTypeInput,
	'workflows.getTrigger': workflowsGetTriggerInput,
	'forms.send': formsSendInput,
	'forms.reorder': formsReorderInput,
	'membershipHolds.getPaymentResolution':
		membershipHoldsGetPaymentResolutionInput,
	'customerMemberships.cancel': customerMembershipsCancelInput,
	'customerMemberships.listPlanOptions':
		customerMembershipsListPlanOptionsInput,
	'customerMemberships.share': customerMembershipsShareInput,
	'customerMemberships.listSharedWith': customerMembershipsListSharedWithInput,
	'customerMemberships.getUsage': customerMembershipsGetUsageInput,
	'customerMemberships.pause': customerMembershipsPauseInput,
	'customerMemberships.updatePauses': customerMembershipsUpdatePausesInput,
	'customerMemberships.extend': customerMembershipsExtendInput,
	'customers.list': customersListInput,
	'customers.get': customersGetInput,
	'customers.update': customersUpdateInput,
	'customers.addChild': customersAddChildInput,
	'customers.getMissingForms': customersGetMissingFormsInput,
	'customers.resendInvite': customersResendInviteInput,
	'customers.sendMissingForms': customersSendMissingFormsInput,
	'customers.deleteMany': customersDeleteManyInput,
	'customers.resendInvites': customersResendInvitesInput,
	'discountCodes.activateAll': discountCodesActivateAllInput,
	'discountCodes.deactivateAll': discountCodesDeactivateAllInput,
	'events.confirmAttendance': eventsConfirmAttendanceInput,
	'events.markNoShow': eventsMarkNoShowInput,
	'events.register': eventsRegisterInput,
	'events.unregister': eventsUnregisterInput,
	'events.getDeadlines': eventsGetDeadlinesInput,
	'events.cancel': eventsCancelInput,
	'events.reinstate': eventsReinstateInput,
	'events.saveByExternalId': eventsSaveByExternalIdInput,
	'calendarAccounts.listCalendars': calendarAccountsListCalendarsInput,
	'calendarAccounts.getCalendar': calendarAccountsGetCalendarInput,
	'calendarAccounts.listEvents': calendarAccountsListEventsInput,
	'fees.calculate': feesCalculateInput,
	'fees.calculateMany': feesCalculateManyInput,
	'giftCards.deliver': giftCardsDeliverInput,
	'giftCards.redeem': giftCardsRedeemInput,
	'giftCards.getSettings': giftCardsGetSettingsInput,
	'giftCards.updateSettings': giftCardsUpdateSettingsInput,
	'giftCards.getTemplateFields': giftCardsGetTemplateFieldsInput,
	'images.get': imagesGetInput,
	'instructors.getAvailability': instructorsGetAvailabilityInput,
	'instructors.getBlockedTimes': instructorsGetBlockedTimesInput,
	'instructors.getPayCoverage': instructorsGetPayCoverageInput,
	'integrations.get': integrationsGetInput,
	'kisi.getConfig': kisiGetConfigInput,
	'kisi.setKey': kisiSetKeyInput,
	'marketingSuite.getConfig': marketingSuiteGetConfigInput,
	'marketingSuite.updateConfig': marketingSuiteUpdateConfigInput,
	'jobs.get': jobsGetInput,
	'membershipCategories.reorder': membershipCategoriesReorderInput,
	'penaltySystems.voidPending': penaltySystemsVoidPendingInput,
	'memberships.getAllotment': membershipsGetAllotmentInput,
	'memberships.setAllotment': membershipsSetAllotmentInput,
	'memberships.shareWithFamilies': membershipsShareWithFamiliesInput,
	'memberships.reorder': membershipsReorderInput,
	'offerings.reorder': offeringsReorderInput,
	'businesses.getAccountStatus': businessesGetAccountStatusInput,
	'businesses.getReferralSettings': businessesGetReferralSettingsInput,
	'businesses.getEmailSettings': businessesGetEmailSettingsInput,
	'businesses.getEntitlements': businessesGetEntitlementsInput,
	'businesses.getSubscription': businessesGetSubscriptionInput,
	'businesses.getBookingSettings': businessesGetBookingSettingsInput,
	'businesses.getTheme': businessesGetThemeInput,
	'businesses.updateTheme': businessesUpdateThemeInput,
	'businesses.getTrialStatus': businessesGetTrialStatusInput,
	'bookings.checkOptions': bookingsCheckOptionsInput,
	'slots.register': slotsRegisterInput,
	'storeOrderItems.confirmDelivery': storeOrderItemsConfirmDeliveryInput,
	'storeOrders.cancel': storeOrdersCancelInput,
	'storeOrders.getCheckoutLink': storeOrdersGetCheckoutLinkInput,
	'storeProducts.reorder': storeProductsReorderInput,
	'storeSettings.get': storeSettingsGetInput,
	'storeSettings.update': storeSettingsUpdateInput,
	'rooms.reorder': roomsReorderInput,
	'venues.getBlockedTimes': venuesGetBlockedTimesInput,
	'venues.setBlockedTimes': venuesSetBlockedTimesInput,
	'instructors.setBlockedTimes': instructorsSetBlockedTimesInput,
	'waivers.archive': waiversArchiveInput,
	'waivers.replace': waiversReplaceInput,
	'waivers.send': waiversSendInput,
	'waivers.reorder': waiversReorderInput,
	'webhookDeliveries.list': webhookDeliveriesListInput,
	'webhookDeliveries.get': webhookDeliveriesGetInput,
	'advisor.getReport': advisorGetReportInput,
	'courses.getBookingState': coursesGetBookingStateInput,
	'customers.create': customersCreateInput,
	'customers.createAndInvite': customersCreateAndInviteInput,
	'broadcasts.create': broadcastsCreateInput,
	'broadcasts.createAndSend': broadcastsCreateAndSendInput,
	'venues.setArchived': venuesSetArchivedInput,
	'reports.attendanceStrikesGrouped': reportsAttendanceStrikesGroupedInput,
	'reports.attendanceStrikes': reportsAttendanceStrikesInput,
	'reports.attendancesGrouped': reportsAttendancesGroupedInput,
	'reports.attendances': reportsAttendancesInput,
	'reports.classesGrouped': reportsClassesGroupedInput,
	'reports.classes': reportsClassesInput,
	'reports.contentViewsGrouped': reportsContentViewsGroupedInput,
	'reports.contentViews': reportsContentViewsInput,
	'reports.courseSessionAttendancesGrouped':
		reportsCourseSessionAttendancesGroupedInput,
	'reports.courseSessionAttendances': reportsCourseSessionAttendancesInput,
	'reports.customerCredits': reportsCustomerCreditsInput,
	'reports.customerCrmProgression': reportsCustomerCrmProgressionInput,
	'reports.customerFieldChanges': reportsCustomerFieldChangesInput,
	'reports.customerMembershipHoldsGrouped':
		reportsCustomerMembershipHoldsGroupedInput,
	'reports.customerMembershipHolds': reportsCustomerMembershipHoldsInput,
	'reports.customerMembershipsGrouped': reportsCustomerMembershipsGroupedInput,
	'reports.customerMemberships': reportsCustomerMembershipsInput,
	'reports.customerReferralsGrouped': reportsCustomerReferralsGroupedInput,
	'reports.customerReferrals': reportsCustomerReferralsInput,
	'reports.customersGrouped': reportsCustomersGroupedInput,
	'reports.customers': reportsCustomersInput,
	'reports.discountCodeUsesGrouped': reportsDiscountCodeUsesGroupedInput,
	'reports.discountCodeUses': reportsDiscountCodeUsesInput,
	'reports.giftCards': reportsGiftCardsInput,
	'reports.instructedSessions': reportsInstructedSessionsInput,
	'reports.instructors': reportsInstructorsInput,
	'reports.invoiceLineItemsGrouped': reportsInvoiceLineItemsGroupedInput,
	'reports.invoiceLineItems': reportsInvoiceLineItemsInput,
	'reports.invoicesGrouped': reportsInvoicesGroupedInput,
	'reports.invoices': reportsInvoicesInput,
	'reports.smsMessagesGrouped': reportsSmsMessagesGroupedInput,
	'reports.smsMessages': reportsSmsMessagesInput,
	'reports.storeOrderItemsGrouped': reportsStoreOrderItemsGroupedInput,
	'reports.storeOrderItems': reportsStoreOrderItemsInput,
	'reports.storeOrders': reportsStoreOrdersInput,
	'reports.waiverSignatures': reportsWaiverSignaturesInput,
};
const attendancesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outAttendanceRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const attendancesGetOutput = outAttendanceRead;
const availabilityOfferingsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outAvailabilityScheduleOfferingType),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const availabilitySchedulesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(
		z.union([
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				name: z.string().nullish(),
				venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
				default_monday: z.array(outIntervals).nullish(),
				default_tuesday: z.array(outIntervals).nullish(),
				default_wednesday: z.array(outIntervals).nullish(),
				default_thursday: z.array(outIntervals).nullish(),
				default_friday: z.array(outIntervals).nullish(),
				default_saturday: z.array(outIntervals).nullish(),
				default_sunday: z.array(outIntervals).nullish(),
				schedule_type: z.string().nullish(),
				offering_types: z.array(outOfferingTypeRead).nullish(),
				availability_schedule_offering_types: z
					.array(outAvailabilityScheduleOfferingType)
					.nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				name: z.string().nullish(),
				venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
				default_monday: z.array(outIntervals).nullish(),
				default_tuesday: z.array(outIntervals).nullish(),
				default_wednesday: z.array(outIntervals).nullish(),
				default_thursday: z.array(outIntervals).nullish(),
				default_friday: z.array(outIntervals).nullish(),
				default_saturday: z.array(outIntervals).nullish(),
				default_sunday: z.array(outIntervals).nullish(),
				schedule_type: z.string().nullish(),
				instructor: z.union([numeric, outInstructor]).nullish(),
				is_default: z.string().nullish(),
				has_availability: z.string().nullish(),
				offering_types: z.array(outOfferingTypeRead).nullish(),
				availability_schedule_offering_types: z
					.array(outAvailabilityScheduleOfferingType)
					.nullish(),
			}),
		]),
	),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const availabilitySchedulesGetOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		instructor: z.union([numeric, outInstructor]).nullish(),
		is_default: z.string().nullish(),
		has_availability: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
]);
const availabilitySchedulesCreateOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		instructor: z.union([numeric, outInstructor]).nullish(),
		is_default: z.string().nullish(),
		has_availability: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
]);
const availabilitySchedulesUpdateOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		instructor: z.union([numeric, outInstructor]).nullish(),
		is_default: z.string().nullish(),
		has_availability: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
]);
const availabilitySchedulesDeleteOutput = z.null();
const closuresListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outBusinessClosure),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const closuresDeleteOutput = z.null();
const checkoutsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outUniversalCheckoutRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const checkoutsGetOutput = outUniversalCheckoutRead;
const checkoutsCreateOutput = outUniversalCheckoutRead;
const checkoutsDeleteOutput = z.null();
const contentListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContent),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const contentGetOutput = outContent;
const contentCollectionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContentCollection),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const contentCollectionsGetOutput = outContentCollection;
const contentFiltersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outContentFilter),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const courseSeriesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCourseSeriesRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const courseSeriesGetOutput = outCourseSeriesRead;
const courseSessionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCourseSessionRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const courseSessionsGetOutput = outCourseSessionRead;
const coursesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCourseRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const coursesGetOutput = outCourseRead;
const statusEvaluationsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCRMBulkStatusEvaluation),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const statusEvaluationsGetOutput = outCRMBulkStatusEvaluation;
const segmentsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerSegmentRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const segmentsGetOutput = outCustomerSegmentRead;
const segmentsCreateOutput = outCustomerSegmentRead;
const segmentsUpdateOutput = outCustomerSegmentRead;
const segmentsDeleteOutput = z.null();
const interactionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCRMInteractionRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const interactionsCreateOutput = outCRMInteractionRead;
const leadFormsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outLeadForm),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const leadFormsGetOutput = outLeadForm;
const leadFormsCreateOutput = outLeadForm;
const leadFormsUpdateOutput = outLeadForm;
const leadFormsDeleteOutput = z.null();
const leadSourcesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outLeadSource),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const leadSourcesGetOutput = outLeadSource;
const leadSourcesCreateOutput = outLeadSource;
const leadSourcesUpdateOutput = outLeadSource;
const statusChangesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCRMStatusChange),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const statusChangesGetOutput = outCRMStatusChange;
const statusesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCRMStatusRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const statusesGetOutput = outCRMStatusRead;
const statusesUpdateOutput = outCRMStatusRead;
const workflowActionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(
		z.union([
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				name: z.string().nullish(),
				action_type: z.string().nullish(),
				workflow: numeric.nullish(),
				conditions: z
					.array(
						z.union([
							z.looseObject({
								condition_type: z.string().nullish(),
								operator: z.string().nullish(),
								label: z.string().nullish(),
							}),
							z.looseObject({
								condition_type: z.string().nullish(),
								operator: z.string().nullish(),
								new_status: z.string().nullish(),
								old_status: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				enabled: z.boolean().nullish(),
				email_template: outEmailTemplate.nullish(),
				scheduled_delay: z.string().nullish(),
				use_case: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				name: z.string().nullish(),
				action_type: z.string().nullish(),
				workflow: numeric.nullish(),
				conditions: z
					.array(
						z.union([
							z.looseObject({
								condition_type: z.string().nullish(),
								operator: z.string().nullish(),
								label: z.string().nullish(),
							}),
							z.looseObject({
								condition_type: z.string().nullish(),
								operator: z.string().nullish(),
								new_status: z.string().nullish(),
								old_status: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				enabled: z.boolean().nullish(),
				email_template: outEmailTemplate.nullish(),
				scheduled_delay: z.string().nullish(),
			}),
		]),
	),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const workflowActionsGetOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		action_type: z.string().nullish(),
		workflow: numeric.nullish(),
		conditions: z
			.array(
				z.union([
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						label: z.string().nullish(),
					}),
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						new_status: z.string().nullish(),
						old_status: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		enabled: z.boolean().nullish(),
		email_template: outEmailTemplate.nullish(),
		scheduled_delay: z.string().nullish(),
		use_case: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		action_type: z.string().nullish(),
		workflow: numeric.nullish(),
		conditions: z
			.array(
				z.union([
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						label: z.string().nullish(),
					}),
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						new_status: z.string().nullish(),
						old_status: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		enabled: z.boolean().nullish(),
		email_template: outEmailTemplate.nullish(),
		scheduled_delay: z.string().nullish(),
	}),
]);
const workflowActionsCreateOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		action_type: z.string().nullish(),
		workflow: numeric.nullish(),
		conditions: z
			.array(
				z.union([
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						label: z.string().nullish(),
					}),
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						new_status: z.string().nullish(),
						old_status: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		enabled: z.boolean().nullish(),
		email_template: outEmailTemplate.nullish(),
		scheduled_delay: z.string().nullish(),
		use_case: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		action_type: z.string().nullish(),
		workflow: numeric.nullish(),
		conditions: z
			.array(
				z.union([
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						label: z.string().nullish(),
					}),
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						new_status: z.string().nullish(),
						old_status: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		enabled: z.boolean().nullish(),
		email_template: outEmailTemplate.nullish(),
		scheduled_delay: z.string().nullish(),
	}),
]);
const workflowActionsUpdateOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		action_type: z.string().nullish(),
		workflow: numeric.nullish(),
		conditions: z
			.array(
				z.union([
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						label: z.string().nullish(),
					}),
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						new_status: z.string().nullish(),
						old_status: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		enabled: z.boolean().nullish(),
		email_template: outEmailTemplate.nullish(),
		scheduled_delay: z.string().nullish(),
		use_case: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		action_type: z.string().nullish(),
		workflow: numeric.nullish(),
		conditions: z
			.array(
				z.union([
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						label: z.string().nullish(),
					}),
					z.looseObject({
						condition_type: z.string().nullish(),
						operator: z.string().nullish(),
						new_status: z.string().nullish(),
						old_status: z.string().nullish(),
					}),
				]),
			)
			.nullish(),
		enabled: z.boolean().nullish(),
		email_template: outEmailTemplate.nullish(),
		scheduled_delay: z.string().nullish(),
	}),
]);
const workflowActionsDeleteOutput = z.null();
const workflowsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCRMWorkflowRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const workflowsGetOutput = outCRMWorkflowRead;
const workflowsCreateOutput = outCRMWorkflowRead;
const workflowsUpdateOutput = outCRMWorkflowRead;
const customerFieldValuesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(
		z.union([
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				field: z.union([numeric, outCustomerField]).nullish(),
				value: z.string().nullish(),
				created_at: z.string().nullish(),
				last_updated_at: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				field: z.union([numeric, outCustomerField]).nullish(),
				value: outReadValue.nullish(),
				created_at: z.string().nullish(),
				last_updated_at: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				field: z.union([numeric, outCustomerField]).nullish(),
				value: numeric.nullish(),
				created_at: z.string().nullish(),
				last_updated_at: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				field: z.union([numeric, outCustomerField]).nullish(),
				value: outValueRead.nullish(),
				created_at: z.string().nullish(),
				last_updated_at: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				field: z.union([numeric, outCustomerField]).nullish(),
				value: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				last_updated_at: z.string().nullish(),
			}),
		]),
	),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const customerFieldValuesGetOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		field: z.union([numeric, outCustomerField]).nullish(),
		value: z.string().nullish(),
		created_at: z.string().nullish(),
		last_updated_at: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		field: z.union([numeric, outCustomerField]).nullish(),
		value: outReadValue.nullish(),
		created_at: z.string().nullish(),
		last_updated_at: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		field: z.union([numeric, outCustomerField]).nullish(),
		value: numeric.nullish(),
		created_at: z.string().nullish(),
		last_updated_at: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		field: z.union([numeric, outCustomerField]).nullish(),
		value: outValueRead.nullish(),
		created_at: z.string().nullish(),
		last_updated_at: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		field: z.union([numeric, outCustomerField]).nullish(),
		value: z.array(z.string()).nullish(),
		created_at: z.string().nullish(),
		last_updated_at: z.string().nullish(),
	}),
]);
const customerFieldsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerField),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const customerFieldsGetOutput = outCustomerField;
const customerFieldsCreateOutput = outCustomerField;
const customerFieldsUpdateOutput = outCustomerField;
const customerFieldsDeleteOutput = z.null();
const formSubmissionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerFormSubmission),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const formSubmissionsGetOutput = outCustomerFormSubmission;
const formSubmissionsCreateOutput = outCustomerFormSubmission;
const formsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerFormRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const formsGetOutput = outCustomerFormRead;
const formsCreateOutput = outCustomerFormCreateUpdate;
const formsUpdateOutput = outCustomerFormCreateUpdate;
const formsDeleteOutput = z.null();
const customerIssuesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerIssueRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const customerIssuesGetOutput = outCustomerIssueRead;
const membershipHoldsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerMembershipHold),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const membershipHoldsGetOutput = outCustomerMembershipHold;
const customerMembershipsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerMembershipRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const customerMembershipsGetOutput = outCustomerMembershipRead;
const customerMembershipsCreateOutput = outCustomerMembershipRead;
const registrationBlocksListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerRegistrationBlockRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const registrationBlocksGetOutput = outCustomerRegistrationBlockRead;
const discountRulesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDiscountCodeApplicabilityRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const discountRulesGetOutput = outDiscountCodeApplicabilityRead;
const discountRulesCreateOutput = outDiscountCodeApplicabilityRead;
const discountRulesUpdateOutput = outDiscountCodeApplicabilityRead;
const discountRulesDeleteOutput = z.null();
const discountGroupsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDiscountCodeGroupRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const discountCodesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outDiscountCodeRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const discountCodesGetOutput = outDiscountCodeRead;
const discountCodesCreateOutput = outDiscountCodeRead;
const discountCodesUpdateOutput = outDiscountCodeRead;
const eventsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outEventRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const eventsGetOutput = outEventRead;
const eventsCreateOutput = outEventRead;
const eventsUpdateOutput = outEventRead;
const calendarAccountsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCalendarSourceAccountRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const calendarAccountsGetOutput = outCalendarSourceAccountRead;
const calendarAccountsDeleteOutput = z.null();
const calendarSyncListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProviderUserReciprocalCalendarSettingsRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const calendarSyncGetOutput = outProviderUserReciprocalCalendarSettingsRead;
const calendarSyncCreateOutput = outProviderUserReciprocalCalendarSettingsRead;
const calendarSyncUpdateOutput = outProviderUserReciprocalCalendarSettingsRead;
const calendarSyncDeleteOutput = z.null();
const giftCardsGetOutput = outGiftCardRead;
const payRatesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInstructorPayRateRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const payRatesGetOutput = outInstructorPayRateRead;
const payRatesCreateOutput = outInstructorPayRateRead;
const payRatesUpdateOutput = outInstructorPayRateRead;
const instructorsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInstructor),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const instructorsGetOutput = outInstructor;
const instructorsCreateOutput = outInstructor;
const kisiGroupsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outKisiGroup),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const kisiGroupsGetOutput = outKisiGroup;
const wellhubVenuesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outGympassVenueMappingRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const wellhubVenuesCreateOutput = outGympassVenueMappingRead;
const wellhubVenuesUpdateOutput = outGympassVenueMappingRead;
const wellhubVenuesDeleteOutput = z.null();
const invoicesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outInvoiceRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const invoicesGetOutput = outInvoiceRead;
const membershipCategoriesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipCategoryRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const membershipCategoriesCreateOutput = outMembershipCategoryRead;
const membershipCategoriesUpdateOutput = outMembershipCategoryRead;
const membershipCategoriesDeleteOutput = z.null();
const paymentPlansListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipPaymentPlanRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const paymentPlansGetOutput = outMembershipPaymentPlanRead;
const paymentPlansCreateOutput = outMembershipPaymentPlanRead;
const paymentPlansUpdateOutput = outMembershipPaymentPlanRead;
const penaltySystemsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipPenaltySystemRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const penaltySystemsGetOutput = outMembershipPenaltySystemRead;
const penaltySystemsCreateOutput = outMembershipPenaltySystemRead;
const penaltySystemsUpdateOutput = outMembershipPenaltySystemRead;
const membershipGrantsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipRegistrationGrant),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const membershipGrantsCreateOutput = outMembershipRegistrationGrant;
const membershipTermsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipTermsRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const membershipTermsUpdateOutput = outMembershipTermsRead;
const membershipsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const membershipsGetOutput = outMembershipRead;
const membershipsCreateOutput = outMembershipRead;
const membershipsUpdateOutput = outMembershipRead;
const offeringCategoriesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outOfferingTypeCategoryRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const offeringsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outOfferingTypeRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const offeringsGetOutput = outOfferingTypeRead;
const offeringsCreateOutput = outOfferingTypeRead;
const offeringsUpdateOutput = outOfferingTypeRead;
const policiesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outPolicy),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const policiesGetOutput = outPolicy;
const businessesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProviderRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const businessesGetOutput = outProviderRead;
const purchaseFeesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outPurchaseFeeRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const purchaseFeesGetOutput = outPurchaseFeeRead;
const registrationOptionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outRegistrationOption),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const registrationTimelinesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outRegistrationTimelineRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const slotsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outSlotRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const slotsGetOutput = outSlotRead;
const staffListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outStaffRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const staffCreateOutput = outStaffRead;
const storeInventoryListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProductVariantInventoryAdjustmentRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const storeInventoryCreateOutput = outProductVariantInventoryAdjustmentRead;
const storeOrderItemsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outOrderItemRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const storeOrderItemsCreateOutput = outOrderItemRead;
const storeOrderItemsUpdateOutput = outOrderItemRead;
const storeOrderItemsDeleteOutput = z.null();
const storeOrdersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outOrderRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const storeOrdersGetOutput = z.looseObject({
	id: identifier.nullish(),
	object: z.json().nullish(),
	number: z.string().nullish(),
	cart_uuid: identifier.nullish(),
	customer: z.union([numeric.nullable(), outCustomerRead]).nullish(),
	comments: z.string().nullish(),
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	modified_at: z.string().nullish(),
	locked_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	total_price: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	total_price_for_display: z
		.looseObject({
			decimal: numeric.nullish(),
			string: z.string().nullish(),
			iso_currency_code: z.string().nullish(),
			currency_symbol: z.string().nullish(),
			currency_symbol_position: z.string().nullish(),
		})
		.nullish(),
	items: z.union([z.string(), z.array(outOrderItemRead)]),
	is_delivered: z.boolean().nullish(),
	is_payment_confirmed: z.boolean().nullish(),
	payment_confirmed_at: z.string().nullish(),
	items_count: numeric.nullish(),
});
const storeOrdersCreateOutput = outOrderRead;
const storeAttributesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProductVariantAttribute),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const storeAttributesCreateOutput = outProductVariantAttribute;
const storeAttributesDeleteOutput = z.null();
const storeVariantsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProductVariantRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const storeVariantsGetOutput = outProductVariantRead;
const storeVariantsCreateOutput = outProductVariantRead;
const storeVariantsUpdateOutput = outProductVariantRead;
const storeVariantsDeleteOutput = z.null();
const storeProductsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outProductRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const storeProductsGetOutput = outProductRead;
const storeProductsCreateOutput = outProductRead;
const storeProductsUpdateOutput = outProductRead;
const storeProductsDeleteOutput = z.null();
const roomsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outVenueRoom),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const roomsGetOutput = outVenueRoom;
const roomsCreateOutput = outVenueRoom;
const roomsUpdateOutput = outVenueRoom;
const venuesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outVenueRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const venuesGetOutput = outVenueRead;
const venuesCreateOutput = outVenueRead;
const venuesUpdateOutput = outVenueRead;
const signedWaiversListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outWaiverAgreement),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const signedWaiversGetOutput = outWaiverAgreement;
const signedWaiversCreateOutput = outWaiverAgreement;
const waiversListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outWaiverRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const waiversGetOutput = outWaiverRead;
const waiversCreateOutput = outWaiverRead;
const waiversUpdateOutput = outWaiverRead;
const webhookDestinationsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outWebhookDestination),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const webhookDestinationsGetOutput = outWebhookDestination;
const webhookDestinationsCreateOutput = outWebhookDestination;
const webhookDestinationsUpdateOutput = outWebhookDestination;
const webhookDestinationsDeleteOutput = z.null();
const joiningFeesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outJoiningFee),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const paymentProcessorsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outPaymentProcessor),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const paymentSubscriptionsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outPaymentSubscription),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const paymentMethodsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(
		z.union([
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				type: z.string().nullish(),
				profile: z.looseObject({ name: z.string().nullish() }).nullish(),
				long_description: z.string().nullish(),
				short_description: z.string().nullish(),
				can_delete: z.boolean().nullish(),
				label: z.string().nullish(),
				brand: z.string().nullish(),
				cardholder_name: z.string().nullish(),
				last_four: z.string().nullish(),
				expiration_month: z.string().nullish(),
				expiration_year: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				type: z.string().nullish(),
				profile: z.looseObject({ name: z.string().nullish() }).nullish(),
				long_description: z.string().nullish(),
				short_description: z.string().nullish(),
				can_delete: z.boolean().nullish(),
				label: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				type: z.string().nullish(),
				profile: z.looseObject({ name: z.string().nullish() }).nullish(),
				long_description: z.string().nullish(),
				short_description: z.string().nullish(),
				can_delete: z.boolean().nullish(),
				label: z.string().nullish(),
				email: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				type: z.string().nullish(),
				profile: z.looseObject({ name: z.string().nullish() }).nullish(),
				long_description: z.string().nullish(),
				short_description: z.string().nullish(),
				can_delete: z.boolean().nullish(),
				label: z.string().nullish(),
				bank_name: z.string().nullish(),
				account_holder_name: z.string().nullish(),
				account_number_ending: z.string().nullish(),
			}),
			z.looseObject({
				id: identifier.nullish(),
				object: z.json().nullish(),
				type: z.string().nullish(),
				profile: z.looseObject({ name: z.string().nullish() }).nullish(),
				long_description: z.string().nullish(),
				short_description: z.string().nullish(),
				can_delete: z.boolean().nullish(),
				label: z.string().nullish(),
				bank_name: z.string().nullish(),
				last_four: z.string().nullish(),
			}),
		]),
	),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const paymentMethodsDeleteOutput = z.null();
const recurringBookingsListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outRecurringReservationRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const recurringBookingsGetOutput = outRecurringReservationRead;
const recurringBookingsUpdateOutput = outRecurringReservationRead;
const zoomUsersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outZoomUser),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const advisorGetConfigOutput = outBusinessAdvisorConfigRead;
const advisorUpdateConfigOutput = outBusinessAdvisorConfigRead;
const advisorListReportsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outBusinessAdvisorReport),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const availabilityOfferingsUpdateOutput = z.null();
const availabilitySchedulesRemoveOfferingOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		object: z.json().nullish(),
		name: z.string().nullish(),
		venue: z.union([numeric.nullable(), outVenueRead]).nullish(),
		default_monday: z.array(outIntervals).nullish(),
		default_tuesday: z.array(outIntervals).nullish(),
		default_wednesday: z.array(outIntervals).nullish(),
		default_thursday: z.array(outIntervals).nullish(),
		default_friday: z.array(outIntervals).nullish(),
		default_saturday: z.array(outIntervals).nullish(),
		default_sunday: z.array(outIntervals).nullish(),
		schedule_type: z.string().nullish(),
		instructor: z.union([numeric, outInstructor]).nullish(),
		is_default: z.string().nullish(),
		has_availability: z.string().nullish(),
		offering_types: z.array(outOfferingTypeRead).nullish(),
		availability_schedule_offering_types: z
			.array(outAvailabilityScheduleOfferingType)
			.nullish(),
	}),
]);
const availabilitySchedulesListOverridesOutput = outAvailabilityOverrides;
const availabilitySchedulesSetOverridesOutput = z.null();
const availabilitySchedulesDeleteOverridesOutput = z.null();
const bulkActionsGetOutput = outBulkAction;
const bulkActionsListResultsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outBulkActionResult),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const closuresCreateOutput = outBulkAction;
const checkinsCreateOutput = outCheckinRead;
const checkinsGetSettingsOutput = outCheckinSettings;
const checkinsUpdateSettingsOutput = outCheckinSettings;
const checkoutsAddItemOutput = outUniversalCheckoutRead;
const checkoutsGetItemOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		downgrade_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		store_product_variant: numeric.nullish(),
		store_order_item: numeric.nullish(),
		store_order: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		renew_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		appointment_slot: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		room_rental_slot: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		room_rental_slot: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
		customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date_series: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
		customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		renew_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		joining_fee: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		recipient: numeric.nullish(),
		recipient_email: z.string().nullish(),
		recipient_name: z.string().nullish(),
		deliver_on_date: z.string().nullish(),
		personal_message: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		appointment_slot: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		upgrade_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date_series: numeric.nullish(),
	}),
]);
const checkoutsRemoveItemOutput = z.null();
const checkoutsSetItemPriceOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		downgrade_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		store_product_variant: numeric.nullish(),
		store_order_item: numeric.nullish(),
		store_order: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		renew_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		appointment_slot: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		room_rental_slot: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		room_rental_slot: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
		customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date_series: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
		customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		renew_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		joining_fee: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		recipient: numeric.nullish(),
		recipient_email: z.string().nullish(),
		recipient_name: z.string().nullish(),
		deliver_on_date: z.string().nullish(),
		personal_message: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		appointment_slot: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		upgrade_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date_series: numeric.nullish(),
	}),
]);
const checkoutsSetItemQuantityOutput = z.union([
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		downgrade_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		store_product_variant: numeric.nullish(),
		store_order_item: numeric.nullish(),
		store_order: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		renew_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		appointment_slot: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		room_rental_slot: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		room_rental_slot: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		event: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
		customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date_series: numeric.nullish(),
		customer_membership_checkout_item: z.string().nullish(),
		customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		renew_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		joining_fee: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		recipient: numeric.nullish(),
		recipient_email: z.string().nullish(),
		recipient_name: z.string().nullish(),
		deliver_on_date: z.string().nullish(),
		personal_message: z.string().nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		appointment_slot: z.string().nullish(),
		event: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		membership: numeric.nullish(),
		plan: numeric.nullish(),
		upgrade_from_customer_membership: numeric.nullish(),
	}),
	z.looseObject({
		id: identifier.nullish(),
		item_type: z.string().nullish(),
		quantity: numeric.nullish(),
		unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_unit_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		standard_recurring_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		total_price: z
			.looseObject({
				decimal: numeric.nullish(),
				string: z.string().nullish(),
				iso_currency_code: z.string().nullish(),
				currency_symbol: z.string().nullish(),
				currency_symbol_position: z.string().nullish(),
			})
			.nullish(),
		associated_checkout_items: z.array(outAssociatedCheckoutItem).nullish(),
		description: z.string().nullish(),
		course_date_series: numeric.nullish(),
	}),
]);
const checkoutsPreviewDiscountOutput = outDiscountCodePreviewRead;
const broadcastsGetOutput = outBroadcastMessageRead;
const broadcastsUpdateOutput = outBroadcastMessageRead;
const broadcastsSendOutput = outBroadcastMessageRead;
const broadcastsGetEmailQuotaOutput = outEmailQuota;
const broadcastsPreviewRecipientsOutput = outRecipientsPreviewResponse;
const broadcastsSendTestOutput = outSendTestEmail;
const penaltyMessagesGetSettingsOutput = z.looseObject({
	template_variables: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				sample_value: z.string().nullish(),
				required: z.boolean().nullish(),
				required_group: z.string().nullish(),
			}),
		)
		.nullish(),
	multiple_messages_allowed: z.boolean().nullish(),
});
const penaltyMessagesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outMembershipPenaltyMessageRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const penaltyMessagesGetOutput = outMembershipPenaltyMessageRead;
const penaltyMessagesCreateOutput = outMembershipPenaltyMessageRead;
const penaltyMessagesUpdateOutput = outMembershipPenaltyMessageRead;
const penaltyMessagesDeleteOutput = z.null();
const formRemindersGetOutput = outMissingFormsWaiversSettingsRead;
const formRemindersUpdateOutput = outMissingFormsWaiversSettingsRead;
const formRemindersGetTemplateFieldsOutput = z.looseObject({
	template_variables: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				sample_value: z.string().nullish(),
				required: z.boolean().nullish(),
				required_group: z.string().nullish(),
			}),
		)
		.nullish(),
	multiple_messages_allowed: z.boolean().nullish(),
});
const pushSettingsGetOutput = outPushSettingsRead;
const pushSettingsUpdateOutput = outPushSettingsRead;
const classRemindersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outEventPushScheduleRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const classRemindersGetOutput = outEventPushScheduleRead;
const classRemindersCreateOutput = outEventPushScheduleRead;
const classRemindersUpdateOutput = outEventPushScheduleRead;
const classRemindersDeleteOutput = z.null();
const crmSettingsGetOutput = outCRMConfig;
const crmSettingsUpdateOutput = outCRMConfig;
const statusesGetDefaultsOutput = outDefaultsResponse;
const workflowsGetActionTypeOutput = outCRMActionType;
const workflowsGetTriggerOutput = outWorkflowTrigger;
const formsSendOutput = z.null();
const formsReorderOutput = outOKSuccess;
const membershipHoldsGetPaymentResolutionOutput = outHoldPaymentResolution;
const customerMembershipsCancelOutput = outCustomerMembershipRead;
const customerMembershipsListPlanOptionsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outPlanChangeOptionRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const customerMembershipsShareOutput = outShareMembership;
const customerMembershipsListSharedWithOutput = outShare;
const customerMembershipsGetUsageOutput = outUsageRead;
const customerMembershipsPauseOutput = outBulkCreateHolds;
const customerMembershipsUpdatePausesOutput = outBulkEditHolds;
const customerMembershipsExtendOutput = outBulkExtendExpirationDates;
const customersListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCustomerRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const customersGetOutput = outCustomerRead;
const customersUpdateOutput = outCustomerRead;
const customersAddChildOutput = outCustomerRead;
const customersGetMissingFormsOutput = outMissingRequisites;
const customersResendInviteOutput = outOKSuccess;
const customersSendMissingFormsOutput = outSendMissingFormsEmailResult;
const customersDeleteManyOutput = outBulkAction;
const customersResendInvitesOutput = outBulkAction;
const discountCodesActivateAllOutput = outDiscountCodeRead;
const discountCodesDeactivateAllOutput = outDiscountCodeRead;
const eventsConfirmAttendanceOutput = outAttendanceRead;
const eventsMarkNoShowOutput = outAttendanceRead;
const eventsRegisterOutput = outEventRegisterSuccess;
const eventsUnregisterOutput = outUnregisterRead;
const eventsGetDeadlinesOutput = outResolvedEventRegistrationTimeline;
const eventsCancelOutput = outBulkAction;
const eventsReinstateOutput = outBulkAction;
const eventsSaveByExternalIdOutput = outEventRead;
const calendarAccountsListCalendarsOutput = outCalendarSourceAccountRead;
const calendarAccountsGetCalendarOutput = outCalendarSourceAccountRead;
const calendarAccountsListEventsOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outCalendarSourceEventRead),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const feesCalculateOutput = outCalculatedFee;
const feesCalculateManyOutput = outFeesBulkCalculatorResponse;
const giftCardsDeliverOutput = outGiftCardRead;
const giftCardsRedeemOutput = outGiftCardRead;
const giftCardsGetSettingsOutput = outGiftCardConfigRead;
const giftCardsUpdateSettingsOutput = outGiftCardConfigRead;
const giftCardsGetTemplateFieldsOutput = z.looseObject({
	template_variables: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				sample_value: z.string().nullish(),
				required: z.boolean().nullish(),
				required_group: z.string().nullish(),
			}),
		)
		.nullish(),
	multiple_messages_allowed: z.boolean().nullish(),
});
const imagesGetOutput = outReadImage;
const instructorsGetAvailabilityOutput = outInstructor;
const instructorsGetBlockedTimesOutput = outInstructor;
const instructorsGetPayCoverageOutput = outInstructorPayRateCoverage;
const integrationsGetOutput = z.null();
const kisiGetConfigOutput = outKisiConfig;
const kisiSetKeyOutput = outKisiConfig;
const marketingSuiteGetConfigOutput = outMarketingSuiteConfig;
const marketingSuiteUpdateConfigOutput = outMarketingSuiteConfig;
const jobsGetOutput = outJob;
const membershipCategoriesReorderOutput = outOKSuccess;
const penaltySystemsVoidPendingOutput = outMembershipPenaltySystemRead;
const membershipsGetAllotmentOutput = outMembershipAllotmentRead;
const membershipsSetAllotmentOutput = outOKSuccess;
const membershipsShareWithFamiliesOutput = z.null();
const membershipsReorderOutput = outOKSuccess;
const offeringsReorderOutput = z.null();
const businessesGetAccountStatusOutput = outProviderAccountStatus;
const businessesGetReferralSettingsOutput = outCustomerReferralSettingsRead;
const businessesGetEmailSettingsOutput = outEmailSettingsRead;
const businessesGetEntitlementsOutput = outProviderEntitlements;
const businessesGetSubscriptionOutput = outProviderPlatformSubscription;
const businessesGetBookingSettingsOutput = outRegistrationSettingsRead;
const businessesGetThemeOutput = outProviderTheme;
const businessesUpdateThemeOutput = outProviderTheme;
const businessesGetTrialStatusOutput = outTrialStatus;
const bookingsCheckOptionsOutput = z.null();
const slotsRegisterOutput = outSlotRegisterSuccess;
const storeOrderItemsConfirmDeliveryOutput = outOrderItemRead;
const storeOrdersCancelOutput = outOrderRead;
const storeOrdersGetCheckoutLinkOutput = outOrderCheckoutRead;
const storeProductsReorderOutput = outOKSuccess;
const storeSettingsGetOutput = outProviderStoreSettingsRead;
const storeSettingsUpdateOutput = outProviderStoreSettingsRead;
const roomsReorderOutput = z.null();
const venuesGetBlockedTimesOutput = z.looseObject({
	data: z.array(
		z.union([
			z.looseObject({
				date: z.string().nullish(),
				blocked_times: z.array(outIntervals).nullish(),
				created_at: z.string().nullish(),
				applicable_to_availability_schedule_type: z.string().nullish(),
				venue: numeric.nullish(),
			}),
			z.looseObject({
				date: z.string().nullish(),
				blocked_times: z.array(outIntervals).nullish(),
				created_at: z.string().nullish(),
				applicable_to_availability_schedule_type: z.string().nullish(),
				instructor: numeric.nullish(),
			}),
		]),
	),
	applicable_to_availability_schedule_type: z.string().nullish(),
});
const venuesSetBlockedTimesOutput = outBlockedTimes;
const instructorsSetBlockedTimesOutput = outInstructor;
const waiversArchiveOutput = outWaiverRead;
const waiversReplaceOutput = outArchiveAndCopyResponse;
const waiversSendOutput = z.null();
const waiversReorderOutput = outOKSuccess;
const webhookDeliveriesListOutput = z.looseObject({
	count: numeric.nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
	results: z.array(outWebhook),
	page: numeric.nullish(),
	page_size: numeric.nullish(),
});
const webhookDeliveriesGetOutput = outWebhook;
const advisorGetReportOutput = outBusinessAdvisorReport;
const coursesGetBookingStateOutput = outCourseRegistrationState;
const customersCreateOutput = outCustomerRead;
const customersCreateAndInviteOutput = outCustomerRead;
const broadcastsCreateOutput = outBroadcastMessageRead;
const broadcastsCreateAndSendOutput = outBroadcastMessageRead;
const venuesSetArchivedOutput = outVenueRead;
const reportsAttendanceStrikesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				attendance: z.looseObject({ status: z.string().nullish() }).nullish(),
				rule: z.looseObject({ applies_to: z.string().nullish() }).nullish(),
				event: z
					.looseObject({
						offering_type: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						start_time: z.string().nullish(),
					})
					.nullish(),
				customer_membership: z
					.looseObject({
						membership: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				day_of_week: z.string().nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsAttendanceStrikesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						thumbnail_url: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				rule: z
					.looseObject({
						applies_to: z.string().nullish(),
						max_infractions: numeric.nullish(),
						days: numeric.nullish(),
						system: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				event: z
					.looseObject({
						offering_type: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						type: z.string().nullish(),
						starts_at: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				customer_membership: z
					.looseObject({
						membership: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				attendance: z.looseObject({ status: z.string().nullish() }).nullish(),
				sequence_position: numeric.nullish(),
				penalty: z
					.looseObject({
						charge: z
							.looseObject({
								amount: z
									.looseObject({
										decimal: numeric.nullish(),
										string: z.string().nullish(),
										iso_currency_code: z.string().nullish(),
										currency_symbol: z.string().nullish(),
										currency_symbol_position: z.string().nullish(),
									})
									.nullish(),
								due_date: z.string().nullish(),
							})
							.nullish(),
						id: identifier.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsAttendancesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				day_of_week: z.string().nullish(),
				event: z.looseObject({ start_time: z.string().nullish() }).nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				booking_method: z.string().nullish(),
				booking_source: z.string().nullish(),
				status: z.string().nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsAttendancesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				updated_at: z.string().nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						thumbnail_url: z.string().nullish(),
					})
					.nullish(),
				event: z
					.looseObject({
						id: identifier.nullish(),
						starts_at: z.string().nullish(),
						ends_at: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				instructors: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				booking_method: z.string().nullish(),
				customer_membership: z
					.looseObject({
						id: identifier.nullish(),
						membership: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				booking_source: z.string().nullish(),
				status: z.string().nullish(),
				checkin: z.looseObject({ ocurred_at: z.string().nullish() }).nullish(),
				is_first_attendance: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const reportsClassesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				start_time: z.string().nullish(),
				day_of_week: z.string().nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				duration_minutes: numeric.nullish(),
				instructor: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				year: numeric.nullish(),
				month: numeric.nullish(),
				average_attendees: numeric.nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsClassesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				starts_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				instructors: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				start_time: z.string().nullish(),
				duration_minutes: numeric.nullish(),
				day_of_week: z.string().nullish(),
				attendance_count: numeric.nullish(),
				late_cancel_count: numeric.nullish(),
				no_show_count: numeric.nullish(),
				notes: z
					.array(z.looseObject({ content: z.string().nullish() }))
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsContentViewsGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				month: numeric.nullish(),
				year: numeric.nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsContentViewsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				content: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				viewed_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCourseSessionAttendancesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				booking_method: z.string().nullish(),
				is_makeup: z.boolean().nullish(),
				status: z.string().nullish(),
				course_session: z
					.looseObject({ start_time: z.string().nullish() })
					.nullish(),
				day_of_week: z.string().nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsCourseSessionAttendancesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				course_session: z
					.looseObject({
						id: identifier.nullish(),
						starts_at: z.string().nullish(),
					})
					.nullish(),
				course: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				course_series: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				instructors: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				booking_method: z.string().nullish(),
				customer_membership: z
					.looseObject({
						id: identifier.nullish(),
						membership: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				is_makeup: z.boolean().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerCreditsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				created_at: z.string().nullish(),
				amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				balance: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				memo: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerCrmProgressionOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				max_progressed_status: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
					})
					.nullish(),
				current_status: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerFieldChangesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				field: z
					.looseObject({
						id: identifier.nullish(),
						label: z.string().nullish(),
					})
					.nullish(),
				changed_at: z.string().nullish(),
				previous_value: z.string().nullish(),
				new_value: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerMembershipHoldsGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				status: z.string().nullish(),
				membership: z
					.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				payment_resolution_type: z.string().nullish(),
				start_month: numeric.nullish(),
				start_year: numeric.nullish(),
				end_month: numeric.nullish(),
				end_year: numeric.nullish(),
				average_hold_duration: numeric.nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerMembershipHoldsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				status: z.string().nullish(),
				is_usage_prorated: z.boolean().nullish(),
				credit_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				reactivation_charge_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				is_payment_resolution_customized: z.boolean().nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				customer_membership: z
					.looseObject({
						id: identifier.nullish(),
						membership: z
							.looseObject({
								id: identifier.nullish(),
								type: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						start_date: z.string().nullish(),
						expiration_date: z.string().nullish(),
						allowed_cancellation_date: z.string().nullish(),
					})
					.nullish(),
				previous_expiration_date: z.string().nullish(),
				previous_allowed_cancellation_date: z.string().nullish(),
				other_active_customer_memberships: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							membership: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				days_to_add: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerMembershipsGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				status: z.string().nullish(),
				payment_processor: z.string().nullish(),
				purchase_month: numeric.nullish(),
				purchase_year: numeric.nullish(),
				start_month: numeric.nullish(),
				start_year: numeric.nullish(),
				expiration_month: numeric.nullish(),
				expiration_year: numeric.nullish(),
				cancelled_month: numeric.nullish(),
				cancelled_year: numeric.nullish(),
				membership: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				count: numeric.nullish(),
				billed_price: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerMembershipsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				updated_at: z.string().nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				other_active: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							membership: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				membership: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				payment_processor: z.string().nullish(),
				purchase_date: z.string().nullish(),
				start_date: z.string().nullish(),
				expiration_date: z.string().nullish(),
				renewal_date: z.string().nullish(),
				cancelled_date: z.string().nullish(),
				downgraded_date: z.string().nullish(),
				upgraded_date: z.string().nullish(),
				has_custom_limits: z.boolean().nullish(),
				is_first_membership: z.boolean().nullish(),
				billed_price: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				cancellation_reason: z.string().nullish(),
				completed_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerReferralsGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				referring_customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				signup_membership: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				signup_month: z.string().nullish(),
				signup_year: z.string().nullish(),
				status: z.string().nullish(),
				count: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomerReferralsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				referring_customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				signup_customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				signup_customer_membership: z
					.looseObject({
						id: identifier.nullish(),
						status: z.string().nullish(),
						membership: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						use_count: z.string().nullish(),
					})
					.nullish(),
				credit_given: z.string().nullish(),
				signup_date: z.string().nullish(),
				confirmation_date: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomersGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				created_date: z.string().nullish(),
				is_claimed: z.boolean().nullish(),
				is_active: z.boolean().nullish(),
				has_account_credit: z.boolean().nullish(),
				created_month: numeric.nullish(),
				created_year: numeric.nullish(),
				birth_month: numeric.nullish(),
				gender: z.string().nullish(),
				created_hour: numeric.nullish(),
				age: numeric.nullish(),
				is_new: z.boolean().nullish(),
				is_slipping_away: z.boolean().nullish(),
				registration_blocked: z.boolean().nullish(),
				status: z.looseObject({ slug: z.string().nullish() }).nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsCustomersOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				full_name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				created_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				is_active: z.boolean().nullish(),
				date_of_birth: z.string().nullish(),
				age: numeric.nullish(),
				phone_number: z.string().nullish(),
				address: z
					.looseObject({
						first_line: z.string().nullish(),
						second_line: z.string().nullish(),
						city: z.string().nullish(),
						region: z.string().nullish(),
						country: z.string().nullish(),
						postal_code: z.string().nullish(),
					})
					.nullish(),
				days_until_birthday: numeric.nullish(),
				gender: z.string().nullish(),
				is_claimed: z.boolean().nullish(),
				is_new: z.boolean().nullish(),
				is_slipping_away: z.boolean().nullish(),
				registration_blocked: z.boolean().nullish(),
				has_failed_payments: z.boolean().nullish(),
				has_retry_payments: z.boolean().nullish(),
				family: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
						managers: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									email: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				instructor: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				referral_code: z.string().nullish(),
				thumbnail_url: z.string().nullish(),
				active_customer_memberships: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							membership: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				inactive_customer_memberships: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							membership: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				on_hold_customer_memberships: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							membership: z
								.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				referring_member: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				account_credit_balance: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				total_spend_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				last_payment_at: z.string().nullish(),
				last_payment_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				last_broadcast_at: z.string().nullish(),
				registered_and_attended_count: numeric.nullish(),
				registrations_count: numeric.nullish(),
				attendances_count: numeric.nullish(),
				late_cancels_count: numeric.nullish(),
				no_shows_count: numeric.nullish(),
				latest_registration: z
					.looseObject({
						id: identifier.nullish(),
						starts_at: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				next_registration: z
					.looseObject({
						starts_at: z.string().nullish(),
						id: identifier.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				last_registration: z
					.looseObject({
						starts_at: z.string().nullish(),
						id: identifier.nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				emergency_contact: z
					.looseObject({
						name: z.string().nullish(),
						relationship: z.string().nullish(),
						phone: z.string().nullish(),
					})
					.nullish(),
				lead_source: z.looseObject({ name: z.string().nullish() }).nullish(),
				is_lead: z.boolean().nullish(),
				status: z.looseObject({ slug: z.string().nullish() }).nullish(),
				issues: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsDiscountCodeUsesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				discount_code: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						code: z.string().nullish(),
					})
					.nullish(),
				group: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				use_type: z.string().nullish(),
				month: numeric.nullish(),
				year: numeric.nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsDiscountCodeUsesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				discount_code: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						code: z.string().nullish(),
					})
					.nullish(),
				group: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				use_type: z.string().nullish(),
				used_for: z
					.looseObject({
						id: identifier.nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				used_for_items: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							label: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				used_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsGiftCardsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				purchased_at: z.string().nullish(),
				purchaser_id: identifier.nullish(),
				purchaser_name: z.string().nullish(),
				recipient_email: z.string().nullish(),
				recipient_name: z.string().nullish(),
				amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				redeem_by: z.string().nullish(),
				deliver_on_date: z.string().nullish(),
				is_delivered: z.boolean().nullish(),
				delivered_at: z.string().nullish(),
				is_redeemed: z.boolean().nullish(),
				redeemed_at: z.string().nullish(),
				status: z.string().nullish(),
				is_paid: z.boolean().nullish(),
				personal_message: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsInstructedSessionsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				offering_type: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				instructor: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						thumbnail_url: z.string().nullish(),
					})
					.nullish(),
				starts_at: z.string().nullish(),
				venue: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				venue_timezone: z.string().nullish(),
				max_occupancy: numeric.nullish(),
				hours: numeric.nullish(),
				attended_count: numeric.nullish(),
				no_show_count: numeric.nullish(),
				late_cancel_count: numeric.nullish(),
				comped_counts: z.looseObject({ attended: numeric.nullish() }).nullish(),
				session_type: z.string().nullish(),
				instructor_pay_rate: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						base: z.string().nullish(),
						tiers: z
							.array(
								z.looseObject({
									upper_bound: numeric.nullish(),
									lower_bound: numeric.nullish(),
									per_customer_amount: z
										.looseObject({
											amount: numeric.nullish(),
											currency: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				instructor_pay: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				instructor_pay_calculation_pending: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const reportsInstructorsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				name: z.string().nullish(),
				total_sessions: numeric.nullish(),
				total_hours: numeric.nullish(),
				total_pay: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsInvoiceLineItemsGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				total_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsInvoiceLineItemsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				invoice: z
					.looseObject({
						id: identifier.nullish(),
						due_date: z.string().nullish(),
						number: z.string().nullish(),
						confirmed_at: z.string().nullish(),
						paid_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						status: z.string().nullish(),
						is_credit_note: z.boolean().nullish(),
						discount_code: z
							.looseObject({
								name: z.string().nullish(),
								code: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				type: z.string().nullish(),
				billed_item: z
					.looseObject({
						object: z.string().nullish(),
						id: identifier.nullish(),
					})
					.nullish(),
				description: z.string().nullish(),
				tax_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				discount_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				credit_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				refund_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsInvoicesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				status: z.string().nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				purchase_type: z.string().nullish(),
				payment_processor: z.string().nullish(),
				due_date_month: z.string().nullish(),
				due_date_year: z.string().nullish(),
				payment_month: numeric.nullish(),
				payment_year: numeric.nullish(),
				payout_month: z.string().nullish(),
				payout_year: z.string().nullish(),
				purchased_item: z.record(z.string(), z.json()).nullish(),
				purchase_fee_type: z.string().nullish(),
				count: z.string().nullish(),
			}),
		)
		.nullish(),
});
const reportsInvoicesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				due_date: z.string().nullish(),
				confirmed_at: z.string().nullish(),
				paid_at: z.string().nullish(),
				status: z.string().nullish(),
				is_credit_note: z.boolean().nullish(),
				refunded_invoice: z.looseObject({ id: identifier.nullish() }).nullish(),
				number: z.string().nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						venue: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				total_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				subtotal_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				discount_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				tax_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				credit_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				adjustment_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				expected_payment_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				refund_amount: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				refund_date: z.string().nullish(),
				discount_code: z
					.looseObject({
						name: z.string().nullish(),
						code: z.string().nullish(),
					})
					.nullish(),
				payment_processor: z.string().nullish(),
				purchase_type: z.string().nullish(),
				purchase_items: z.string().nullish(),
				payout: z.string().nullish(),
				applied_credits: z
					.array(
						z.looseObject({
							amount: z
								.looseObject({ decimal: z.string().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
				charges: z
					.array(
						z.looseObject({
							created_at: z.string().nullish(),
							amount: z
								.looseObject({
									decimal: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							confirmed_at: z.string().nullish(),
						}),
					)
					.nullish(),
				updated_at: z.string().nullish(),
				legacy_mapping: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullish(),
});
const reportsSmsMessagesGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				interaction: z.looseObject({ trigger: z.string().nullish() }).nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsSmsMessagesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				status_updated_at: z.string().nullish(),
				queued_at: z.string().nullish(),
				content: z.string().nullish(),
				interaction: z.looseObject({ trigger: z.string().nullish() }).nullish(),
			}),
		)
		.nullish(),
});
const reportsStoreOrderItemsGroupedOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				product_variant: z
					.looseObject({
						product: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				total_quantity: numeric.nullish(),
				summed_line_total: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				orders_count: numeric.nullish(),
				month: numeric.nullish(),
				year: numeric.nullish(),
			}),
		)
		.nullish(),
});
const reportsStoreOrderItemsOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				product_variant: z
					.looseObject({
						product: z
							.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						id: identifier.nullish(),
						details: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									value: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				order: z
					.looseObject({
						id: identifier.nullish(),
						number: z.string().nullish(),
						ordered_at: z.string().nullish(),
						comments: z.string().nullish(),
					})
					.nullish(),
				payment_status: z.string().nullish(),
				delivery_status: z.string().nullish(),
				quantity: numeric.nullish(),
				unit_price: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				line_total: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsStoreOrdersOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				number: z.string().nullish(),
				ordered_at: z.string().nullish(),
				comments: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							id: identifier.nullish(),
							product_variant: z
								.looseObject({
									id: identifier.nullish(),
									product: z
										.looseObject({
											id: identifier.nullish(),
											name: z.string().nullish(),
										})
										.nullish(),
									details: z
										.array(
											z.looseObject({
												name: z.string().nullish(),
												value: z.string().nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
							quantity: numeric.nullish(),
						}),
					)
					.nullish(),
				payment_status: z.string().nullish(),
				delivery_status: z.string().nullish(),
				items_count: numeric.nullish(),
				total_price: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
				total_price_for_display: z
					.looseObject({
						decimal: numeric.nullish(),
						string: z.string().nullish(),
						iso_currency_code: z.string().nullish(),
						currency_symbol: z.string().nullish(),
						currency_symbol_position: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const reportsWaiverSignaturesOutput = z.looseObject({
	total: numeric.nullish(),
	column_headers: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				key: z.string().nullish(),
				sortable: z.boolean().nullish(),
				holds_customer_id: z.boolean().nullish(),
				sorted: z
					.looseObject({
						order: z.string().nullish(),
						priority: numeric.nullish(),
					})
					.nullish(),
				required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	rows: z
		.array(
			z.looseObject({
				customer: z
					.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					})
					.nullish(),
				waiver: z
					.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
					.nullish(),
				signed_at: z.string().nullish(),
				download_url: z.string().nullish(),
			}),
		)
		.nullish(),
});
export const teamupEndpointOutputSchemas: {
	'attendances.list': typeof attendancesListOutput;
	'attendances.get': typeof attendancesGetOutput;
	'availabilityOfferings.list': typeof availabilityOfferingsListOutput;
	'availabilitySchedules.list': typeof availabilitySchedulesListOutput;
	'availabilitySchedules.get': typeof availabilitySchedulesGetOutput;
	'availabilitySchedules.create': typeof availabilitySchedulesCreateOutput;
	'availabilitySchedules.update': typeof availabilitySchedulesUpdateOutput;
	'availabilitySchedules.delete': typeof availabilitySchedulesDeleteOutput;
	'closures.list': typeof closuresListOutput;
	'closures.delete': typeof closuresDeleteOutput;
	'checkouts.list': typeof checkoutsListOutput;
	'checkouts.get': typeof checkoutsGetOutput;
	'checkouts.create': typeof checkoutsCreateOutput;
	'checkouts.delete': typeof checkoutsDeleteOutput;
	'content.list': typeof contentListOutput;
	'content.get': typeof contentGetOutput;
	'contentCollections.list': typeof contentCollectionsListOutput;
	'contentCollections.get': typeof contentCollectionsGetOutput;
	'contentFilters.list': typeof contentFiltersListOutput;
	'courseSeries.list': typeof courseSeriesListOutput;
	'courseSeries.get': typeof courseSeriesGetOutput;
	'courseSessions.list': typeof courseSessionsListOutput;
	'courseSessions.get': typeof courseSessionsGetOutput;
	'courses.list': typeof coursesListOutput;
	'courses.get': typeof coursesGetOutput;
	'statusEvaluations.list': typeof statusEvaluationsListOutput;
	'statusEvaluations.get': typeof statusEvaluationsGetOutput;
	'segments.list': typeof segmentsListOutput;
	'segments.get': typeof segmentsGetOutput;
	'segments.create': typeof segmentsCreateOutput;
	'segments.update': typeof segmentsUpdateOutput;
	'segments.delete': typeof segmentsDeleteOutput;
	'interactions.list': typeof interactionsListOutput;
	'interactions.create': typeof interactionsCreateOutput;
	'leadForms.list': typeof leadFormsListOutput;
	'leadForms.get': typeof leadFormsGetOutput;
	'leadForms.create': typeof leadFormsCreateOutput;
	'leadForms.update': typeof leadFormsUpdateOutput;
	'leadForms.delete': typeof leadFormsDeleteOutput;
	'leadSources.list': typeof leadSourcesListOutput;
	'leadSources.get': typeof leadSourcesGetOutput;
	'leadSources.create': typeof leadSourcesCreateOutput;
	'leadSources.update': typeof leadSourcesUpdateOutput;
	'statusChanges.list': typeof statusChangesListOutput;
	'statusChanges.get': typeof statusChangesGetOutput;
	'statuses.list': typeof statusesListOutput;
	'statuses.get': typeof statusesGetOutput;
	'statuses.update': typeof statusesUpdateOutput;
	'workflowActions.list': typeof workflowActionsListOutput;
	'workflowActions.get': typeof workflowActionsGetOutput;
	'workflowActions.create': typeof workflowActionsCreateOutput;
	'workflowActions.update': typeof workflowActionsUpdateOutput;
	'workflowActions.delete': typeof workflowActionsDeleteOutput;
	'workflows.list': typeof workflowsListOutput;
	'workflows.get': typeof workflowsGetOutput;
	'workflows.create': typeof workflowsCreateOutput;
	'workflows.update': typeof workflowsUpdateOutput;
	'customerFieldValues.list': typeof customerFieldValuesListOutput;
	'customerFieldValues.get': typeof customerFieldValuesGetOutput;
	'customerFields.list': typeof customerFieldsListOutput;
	'customerFields.get': typeof customerFieldsGetOutput;
	'customerFields.create': typeof customerFieldsCreateOutput;
	'customerFields.update': typeof customerFieldsUpdateOutput;
	'customerFields.delete': typeof customerFieldsDeleteOutput;
	'formSubmissions.list': typeof formSubmissionsListOutput;
	'formSubmissions.get': typeof formSubmissionsGetOutput;
	'formSubmissions.create': typeof formSubmissionsCreateOutput;
	'forms.list': typeof formsListOutput;
	'forms.get': typeof formsGetOutput;
	'forms.create': typeof formsCreateOutput;
	'forms.update': typeof formsUpdateOutput;
	'forms.delete': typeof formsDeleteOutput;
	'customerIssues.list': typeof customerIssuesListOutput;
	'customerIssues.get': typeof customerIssuesGetOutput;
	'membershipHolds.list': typeof membershipHoldsListOutput;
	'membershipHolds.get': typeof membershipHoldsGetOutput;
	'customerMemberships.list': typeof customerMembershipsListOutput;
	'customerMemberships.get': typeof customerMembershipsGetOutput;
	'customerMemberships.create': typeof customerMembershipsCreateOutput;
	'registrationBlocks.list': typeof registrationBlocksListOutput;
	'registrationBlocks.get': typeof registrationBlocksGetOutput;
	'discountRules.list': typeof discountRulesListOutput;
	'discountRules.get': typeof discountRulesGetOutput;
	'discountRules.create': typeof discountRulesCreateOutput;
	'discountRules.update': typeof discountRulesUpdateOutput;
	'discountRules.delete': typeof discountRulesDeleteOutput;
	'discountGroups.list': typeof discountGroupsListOutput;
	'discountCodes.list': typeof discountCodesListOutput;
	'discountCodes.get': typeof discountCodesGetOutput;
	'discountCodes.create': typeof discountCodesCreateOutput;
	'discountCodes.update': typeof discountCodesUpdateOutput;
	'events.list': typeof eventsListOutput;
	'events.get': typeof eventsGetOutput;
	'events.create': typeof eventsCreateOutput;
	'events.update': typeof eventsUpdateOutput;
	'calendarAccounts.list': typeof calendarAccountsListOutput;
	'calendarAccounts.get': typeof calendarAccountsGetOutput;
	'calendarAccounts.delete': typeof calendarAccountsDeleteOutput;
	'calendarSync.list': typeof calendarSyncListOutput;
	'calendarSync.get': typeof calendarSyncGetOutput;
	'calendarSync.create': typeof calendarSyncCreateOutput;
	'calendarSync.update': typeof calendarSyncUpdateOutput;
	'calendarSync.delete': typeof calendarSyncDeleteOutput;
	'giftCards.get': typeof giftCardsGetOutput;
	'payRates.list': typeof payRatesListOutput;
	'payRates.get': typeof payRatesGetOutput;
	'payRates.create': typeof payRatesCreateOutput;
	'payRates.update': typeof payRatesUpdateOutput;
	'instructors.list': typeof instructorsListOutput;
	'instructors.get': typeof instructorsGetOutput;
	'instructors.create': typeof instructorsCreateOutput;
	'kisiGroups.list': typeof kisiGroupsListOutput;
	'kisiGroups.get': typeof kisiGroupsGetOutput;
	'wellhubVenues.list': typeof wellhubVenuesListOutput;
	'wellhubVenues.create': typeof wellhubVenuesCreateOutput;
	'wellhubVenues.update': typeof wellhubVenuesUpdateOutput;
	'wellhubVenues.delete': typeof wellhubVenuesDeleteOutput;
	'invoices.list': typeof invoicesListOutput;
	'invoices.get': typeof invoicesGetOutput;
	'membershipCategories.list': typeof membershipCategoriesListOutput;
	'membershipCategories.create': typeof membershipCategoriesCreateOutput;
	'membershipCategories.update': typeof membershipCategoriesUpdateOutput;
	'membershipCategories.delete': typeof membershipCategoriesDeleteOutput;
	'paymentPlans.list': typeof paymentPlansListOutput;
	'paymentPlans.get': typeof paymentPlansGetOutput;
	'paymentPlans.create': typeof paymentPlansCreateOutput;
	'paymentPlans.update': typeof paymentPlansUpdateOutput;
	'penaltySystems.list': typeof penaltySystemsListOutput;
	'penaltySystems.get': typeof penaltySystemsGetOutput;
	'penaltySystems.create': typeof penaltySystemsCreateOutput;
	'penaltySystems.update': typeof penaltySystemsUpdateOutput;
	'membershipGrants.list': typeof membershipGrantsListOutput;
	'membershipGrants.create': typeof membershipGrantsCreateOutput;
	'membershipTerms.list': typeof membershipTermsListOutput;
	'membershipTerms.update': typeof membershipTermsUpdateOutput;
	'memberships.list': typeof membershipsListOutput;
	'memberships.get': typeof membershipsGetOutput;
	'memberships.create': typeof membershipsCreateOutput;
	'memberships.update': typeof membershipsUpdateOutput;
	'offeringCategories.list': typeof offeringCategoriesListOutput;
	'offerings.list': typeof offeringsListOutput;
	'offerings.get': typeof offeringsGetOutput;
	'offerings.create': typeof offeringsCreateOutput;
	'offerings.update': typeof offeringsUpdateOutput;
	'policies.list': typeof policiesListOutput;
	'policies.get': typeof policiesGetOutput;
	'businesses.list': typeof businessesListOutput;
	'businesses.get': typeof businessesGetOutput;
	'purchaseFees.list': typeof purchaseFeesListOutput;
	'purchaseFees.get': typeof purchaseFeesGetOutput;
	'registrationOptions.list': typeof registrationOptionsListOutput;
	'registrationTimelines.list': typeof registrationTimelinesListOutput;
	'slots.list': typeof slotsListOutput;
	'slots.get': typeof slotsGetOutput;
	'staff.list': typeof staffListOutput;
	'staff.create': typeof staffCreateOutput;
	'storeInventory.list': typeof storeInventoryListOutput;
	'storeInventory.create': typeof storeInventoryCreateOutput;
	'storeOrderItems.list': typeof storeOrderItemsListOutput;
	'storeOrderItems.create': typeof storeOrderItemsCreateOutput;
	'storeOrderItems.update': typeof storeOrderItemsUpdateOutput;
	'storeOrderItems.delete': typeof storeOrderItemsDeleteOutput;
	'storeOrders.list': typeof storeOrdersListOutput;
	'storeOrders.get': typeof storeOrdersGetOutput;
	'storeOrders.create': typeof storeOrdersCreateOutput;
	'storeAttributes.list': typeof storeAttributesListOutput;
	'storeAttributes.create': typeof storeAttributesCreateOutput;
	'storeAttributes.delete': typeof storeAttributesDeleteOutput;
	'storeVariants.list': typeof storeVariantsListOutput;
	'storeVariants.get': typeof storeVariantsGetOutput;
	'storeVariants.create': typeof storeVariantsCreateOutput;
	'storeVariants.update': typeof storeVariantsUpdateOutput;
	'storeVariants.delete': typeof storeVariantsDeleteOutput;
	'storeProducts.list': typeof storeProductsListOutput;
	'storeProducts.get': typeof storeProductsGetOutput;
	'storeProducts.create': typeof storeProductsCreateOutput;
	'storeProducts.update': typeof storeProductsUpdateOutput;
	'storeProducts.delete': typeof storeProductsDeleteOutput;
	'rooms.list': typeof roomsListOutput;
	'rooms.get': typeof roomsGetOutput;
	'rooms.create': typeof roomsCreateOutput;
	'rooms.update': typeof roomsUpdateOutput;
	'venues.list': typeof venuesListOutput;
	'venues.get': typeof venuesGetOutput;
	'venues.create': typeof venuesCreateOutput;
	'venues.update': typeof venuesUpdateOutput;
	'signedWaivers.list': typeof signedWaiversListOutput;
	'signedWaivers.get': typeof signedWaiversGetOutput;
	'signedWaivers.create': typeof signedWaiversCreateOutput;
	'waivers.list': typeof waiversListOutput;
	'waivers.get': typeof waiversGetOutput;
	'waivers.create': typeof waiversCreateOutput;
	'waivers.update': typeof waiversUpdateOutput;
	'webhookDestinations.list': typeof webhookDestinationsListOutput;
	'webhookDestinations.get': typeof webhookDestinationsGetOutput;
	'webhookDestinations.create': typeof webhookDestinationsCreateOutput;
	'webhookDestinations.update': typeof webhookDestinationsUpdateOutput;
	'webhookDestinations.delete': typeof webhookDestinationsDeleteOutput;
	'joiningFees.list': typeof joiningFeesListOutput;
	'paymentProcessors.list': typeof paymentProcessorsListOutput;
	'paymentSubscriptions.list': typeof paymentSubscriptionsListOutput;
	'paymentMethods.list': typeof paymentMethodsListOutput;
	'paymentMethods.delete': typeof paymentMethodsDeleteOutput;
	'recurringBookings.list': typeof recurringBookingsListOutput;
	'recurringBookings.get': typeof recurringBookingsGetOutput;
	'recurringBookings.update': typeof recurringBookingsUpdateOutput;
	'zoomUsers.list': typeof zoomUsersListOutput;
	'advisor.getConfig': typeof advisorGetConfigOutput;
	'advisor.updateConfig': typeof advisorUpdateConfigOutput;
	'advisor.listReports': typeof advisorListReportsOutput;
	'availabilityOfferings.update': typeof availabilityOfferingsUpdateOutput;
	'availabilitySchedules.removeOffering': typeof availabilitySchedulesRemoveOfferingOutput;
	'availabilitySchedules.listOverrides': typeof availabilitySchedulesListOverridesOutput;
	'availabilitySchedules.setOverrides': typeof availabilitySchedulesSetOverridesOutput;
	'availabilitySchedules.deleteOverrides': typeof availabilitySchedulesDeleteOverridesOutput;
	'bulkActions.get': typeof bulkActionsGetOutput;
	'bulkActions.listResults': typeof bulkActionsListResultsOutput;
	'closures.create': typeof closuresCreateOutput;
	'checkins.create': typeof checkinsCreateOutput;
	'checkins.getSettings': typeof checkinsGetSettingsOutput;
	'checkins.updateSettings': typeof checkinsUpdateSettingsOutput;
	'checkouts.addItem': typeof checkoutsAddItemOutput;
	'checkouts.getItem': typeof checkoutsGetItemOutput;
	'checkouts.removeItem': typeof checkoutsRemoveItemOutput;
	'checkouts.setItemPrice': typeof checkoutsSetItemPriceOutput;
	'checkouts.setItemQuantity': typeof checkoutsSetItemQuantityOutput;
	'checkouts.previewDiscount': typeof checkoutsPreviewDiscountOutput;
	'broadcasts.get': typeof broadcastsGetOutput;
	'broadcasts.update': typeof broadcastsUpdateOutput;
	'broadcasts.send': typeof broadcastsSendOutput;
	'broadcasts.getEmailQuota': typeof broadcastsGetEmailQuotaOutput;
	'broadcasts.previewRecipients': typeof broadcastsPreviewRecipientsOutput;
	'broadcasts.sendTest': typeof broadcastsSendTestOutput;
	'penaltyMessages.getSettings': typeof penaltyMessagesGetSettingsOutput;
	'penaltyMessages.list': typeof penaltyMessagesListOutput;
	'penaltyMessages.get': typeof penaltyMessagesGetOutput;
	'penaltyMessages.create': typeof penaltyMessagesCreateOutput;
	'penaltyMessages.update': typeof penaltyMessagesUpdateOutput;
	'penaltyMessages.delete': typeof penaltyMessagesDeleteOutput;
	'formReminders.get': typeof formRemindersGetOutput;
	'formReminders.update': typeof formRemindersUpdateOutput;
	'formReminders.getTemplateFields': typeof formRemindersGetTemplateFieldsOutput;
	'pushSettings.get': typeof pushSettingsGetOutput;
	'pushSettings.update': typeof pushSettingsUpdateOutput;
	'classReminders.list': typeof classRemindersListOutput;
	'classReminders.get': typeof classRemindersGetOutput;
	'classReminders.create': typeof classRemindersCreateOutput;
	'classReminders.update': typeof classRemindersUpdateOutput;
	'classReminders.delete': typeof classRemindersDeleteOutput;
	'crmSettings.get': typeof crmSettingsGetOutput;
	'crmSettings.update': typeof crmSettingsUpdateOutput;
	'statuses.getDefaults': typeof statusesGetDefaultsOutput;
	'workflows.getActionType': typeof workflowsGetActionTypeOutput;
	'workflows.getTrigger': typeof workflowsGetTriggerOutput;
	'forms.send': typeof formsSendOutput;
	'forms.reorder': typeof formsReorderOutput;
	'membershipHolds.getPaymentResolution': typeof membershipHoldsGetPaymentResolutionOutput;
	'customerMemberships.cancel': typeof customerMembershipsCancelOutput;
	'customerMemberships.listPlanOptions': typeof customerMembershipsListPlanOptionsOutput;
	'customerMemberships.share': typeof customerMembershipsShareOutput;
	'customerMemberships.listSharedWith': typeof customerMembershipsListSharedWithOutput;
	'customerMemberships.getUsage': typeof customerMembershipsGetUsageOutput;
	'customerMemberships.pause': typeof customerMembershipsPauseOutput;
	'customerMemberships.updatePauses': typeof customerMembershipsUpdatePausesOutput;
	'customerMemberships.extend': typeof customerMembershipsExtendOutput;
	'customers.list': typeof customersListOutput;
	'customers.get': typeof customersGetOutput;
	'customers.update': typeof customersUpdateOutput;
	'customers.addChild': typeof customersAddChildOutput;
	'customers.getMissingForms': typeof customersGetMissingFormsOutput;
	'customers.resendInvite': typeof customersResendInviteOutput;
	'customers.sendMissingForms': typeof customersSendMissingFormsOutput;
	'customers.deleteMany': typeof customersDeleteManyOutput;
	'customers.resendInvites': typeof customersResendInvitesOutput;
	'discountCodes.activateAll': typeof discountCodesActivateAllOutput;
	'discountCodes.deactivateAll': typeof discountCodesDeactivateAllOutput;
	'events.confirmAttendance': typeof eventsConfirmAttendanceOutput;
	'events.markNoShow': typeof eventsMarkNoShowOutput;
	'events.register': typeof eventsRegisterOutput;
	'events.unregister': typeof eventsUnregisterOutput;
	'events.getDeadlines': typeof eventsGetDeadlinesOutput;
	'events.cancel': typeof eventsCancelOutput;
	'events.reinstate': typeof eventsReinstateOutput;
	'events.saveByExternalId': typeof eventsSaveByExternalIdOutput;
	'calendarAccounts.listCalendars': typeof calendarAccountsListCalendarsOutput;
	'calendarAccounts.getCalendar': typeof calendarAccountsGetCalendarOutput;
	'calendarAccounts.listEvents': typeof calendarAccountsListEventsOutput;
	'fees.calculate': typeof feesCalculateOutput;
	'fees.calculateMany': typeof feesCalculateManyOutput;
	'giftCards.deliver': typeof giftCardsDeliverOutput;
	'giftCards.redeem': typeof giftCardsRedeemOutput;
	'giftCards.getSettings': typeof giftCardsGetSettingsOutput;
	'giftCards.updateSettings': typeof giftCardsUpdateSettingsOutput;
	'giftCards.getTemplateFields': typeof giftCardsGetTemplateFieldsOutput;
	'images.get': typeof imagesGetOutput;
	'instructors.getAvailability': typeof instructorsGetAvailabilityOutput;
	'instructors.getBlockedTimes': typeof instructorsGetBlockedTimesOutput;
	'instructors.getPayCoverage': typeof instructorsGetPayCoverageOutput;
	'integrations.get': typeof integrationsGetOutput;
	'kisi.getConfig': typeof kisiGetConfigOutput;
	'kisi.setKey': typeof kisiSetKeyOutput;
	'marketingSuite.getConfig': typeof marketingSuiteGetConfigOutput;
	'marketingSuite.updateConfig': typeof marketingSuiteUpdateConfigOutput;
	'jobs.get': typeof jobsGetOutput;
	'membershipCategories.reorder': typeof membershipCategoriesReorderOutput;
	'penaltySystems.voidPending': typeof penaltySystemsVoidPendingOutput;
	'memberships.getAllotment': typeof membershipsGetAllotmentOutput;
	'memberships.setAllotment': typeof membershipsSetAllotmentOutput;
	'memberships.shareWithFamilies': typeof membershipsShareWithFamiliesOutput;
	'memberships.reorder': typeof membershipsReorderOutput;
	'offerings.reorder': typeof offeringsReorderOutput;
	'businesses.getAccountStatus': typeof businessesGetAccountStatusOutput;
	'businesses.getReferralSettings': typeof businessesGetReferralSettingsOutput;
	'businesses.getEmailSettings': typeof businessesGetEmailSettingsOutput;
	'businesses.getEntitlements': typeof businessesGetEntitlementsOutput;
	'businesses.getSubscription': typeof businessesGetSubscriptionOutput;
	'businesses.getBookingSettings': typeof businessesGetBookingSettingsOutput;
	'businesses.getTheme': typeof businessesGetThemeOutput;
	'businesses.updateTheme': typeof businessesUpdateThemeOutput;
	'businesses.getTrialStatus': typeof businessesGetTrialStatusOutput;
	'bookings.checkOptions': typeof bookingsCheckOptionsOutput;
	'slots.register': typeof slotsRegisterOutput;
	'storeOrderItems.confirmDelivery': typeof storeOrderItemsConfirmDeliveryOutput;
	'storeOrders.cancel': typeof storeOrdersCancelOutput;
	'storeOrders.getCheckoutLink': typeof storeOrdersGetCheckoutLinkOutput;
	'storeProducts.reorder': typeof storeProductsReorderOutput;
	'storeSettings.get': typeof storeSettingsGetOutput;
	'storeSettings.update': typeof storeSettingsUpdateOutput;
	'rooms.reorder': typeof roomsReorderOutput;
	'venues.getBlockedTimes': typeof venuesGetBlockedTimesOutput;
	'venues.setBlockedTimes': typeof venuesSetBlockedTimesOutput;
	'instructors.setBlockedTimes': typeof instructorsSetBlockedTimesOutput;
	'waivers.archive': typeof waiversArchiveOutput;
	'waivers.replace': typeof waiversReplaceOutput;
	'waivers.send': typeof waiversSendOutput;
	'waivers.reorder': typeof waiversReorderOutput;
	'webhookDeliveries.list': typeof webhookDeliveriesListOutput;
	'webhookDeliveries.get': typeof webhookDeliveriesGetOutput;
	'advisor.getReport': typeof advisorGetReportOutput;
	'courses.getBookingState': typeof coursesGetBookingStateOutput;
	'customers.create': typeof customersCreateOutput;
	'customers.createAndInvite': typeof customersCreateAndInviteOutput;
	'broadcasts.create': typeof broadcastsCreateOutput;
	'broadcasts.createAndSend': typeof broadcastsCreateAndSendOutput;
	'venues.setArchived': typeof venuesSetArchivedOutput;
	'reports.attendanceStrikesGrouped': typeof reportsAttendanceStrikesGroupedOutput;
	'reports.attendanceStrikes': typeof reportsAttendanceStrikesOutput;
	'reports.attendancesGrouped': typeof reportsAttendancesGroupedOutput;
	'reports.attendances': typeof reportsAttendancesOutput;
	'reports.classesGrouped': typeof reportsClassesGroupedOutput;
	'reports.classes': typeof reportsClassesOutput;
	'reports.contentViewsGrouped': typeof reportsContentViewsGroupedOutput;
	'reports.contentViews': typeof reportsContentViewsOutput;
	'reports.courseSessionAttendancesGrouped': typeof reportsCourseSessionAttendancesGroupedOutput;
	'reports.courseSessionAttendances': typeof reportsCourseSessionAttendancesOutput;
	'reports.customerCredits': typeof reportsCustomerCreditsOutput;
	'reports.customerCrmProgression': typeof reportsCustomerCrmProgressionOutput;
	'reports.customerFieldChanges': typeof reportsCustomerFieldChangesOutput;
	'reports.customerMembershipHoldsGrouped': typeof reportsCustomerMembershipHoldsGroupedOutput;
	'reports.customerMembershipHolds': typeof reportsCustomerMembershipHoldsOutput;
	'reports.customerMembershipsGrouped': typeof reportsCustomerMembershipsGroupedOutput;
	'reports.customerMemberships': typeof reportsCustomerMembershipsOutput;
	'reports.customerReferralsGrouped': typeof reportsCustomerReferralsGroupedOutput;
	'reports.customerReferrals': typeof reportsCustomerReferralsOutput;
	'reports.customersGrouped': typeof reportsCustomersGroupedOutput;
	'reports.customers': typeof reportsCustomersOutput;
	'reports.discountCodeUsesGrouped': typeof reportsDiscountCodeUsesGroupedOutput;
	'reports.discountCodeUses': typeof reportsDiscountCodeUsesOutput;
	'reports.giftCards': typeof reportsGiftCardsOutput;
	'reports.instructedSessions': typeof reportsInstructedSessionsOutput;
	'reports.instructors': typeof reportsInstructorsOutput;
	'reports.invoiceLineItemsGrouped': typeof reportsInvoiceLineItemsGroupedOutput;
	'reports.invoiceLineItems': typeof reportsInvoiceLineItemsOutput;
	'reports.invoicesGrouped': typeof reportsInvoicesGroupedOutput;
	'reports.invoices': typeof reportsInvoicesOutput;
	'reports.smsMessagesGrouped': typeof reportsSmsMessagesGroupedOutput;
	'reports.smsMessages': typeof reportsSmsMessagesOutput;
	'reports.storeOrderItemsGrouped': typeof reportsStoreOrderItemsGroupedOutput;
	'reports.storeOrderItems': typeof reportsStoreOrderItemsOutput;
	'reports.storeOrders': typeof reportsStoreOrdersOutput;
	'reports.waiverSignatures': typeof reportsWaiverSignaturesOutput;
} = {
	'attendances.list': attendancesListOutput,
	'attendances.get': attendancesGetOutput,
	'availabilityOfferings.list': availabilityOfferingsListOutput,
	'availabilitySchedules.list': availabilitySchedulesListOutput,
	'availabilitySchedules.get': availabilitySchedulesGetOutput,
	'availabilitySchedules.create': availabilitySchedulesCreateOutput,
	'availabilitySchedules.update': availabilitySchedulesUpdateOutput,
	'availabilitySchedules.delete': availabilitySchedulesDeleteOutput,
	'closures.list': closuresListOutput,
	'closures.delete': closuresDeleteOutput,
	'checkouts.list': checkoutsListOutput,
	'checkouts.get': checkoutsGetOutput,
	'checkouts.create': checkoutsCreateOutput,
	'checkouts.delete': checkoutsDeleteOutput,
	'content.list': contentListOutput,
	'content.get': contentGetOutput,
	'contentCollections.list': contentCollectionsListOutput,
	'contentCollections.get': contentCollectionsGetOutput,
	'contentFilters.list': contentFiltersListOutput,
	'courseSeries.list': courseSeriesListOutput,
	'courseSeries.get': courseSeriesGetOutput,
	'courseSessions.list': courseSessionsListOutput,
	'courseSessions.get': courseSessionsGetOutput,
	'courses.list': coursesListOutput,
	'courses.get': coursesGetOutput,
	'statusEvaluations.list': statusEvaluationsListOutput,
	'statusEvaluations.get': statusEvaluationsGetOutput,
	'segments.list': segmentsListOutput,
	'segments.get': segmentsGetOutput,
	'segments.create': segmentsCreateOutput,
	'segments.update': segmentsUpdateOutput,
	'segments.delete': segmentsDeleteOutput,
	'interactions.list': interactionsListOutput,
	'interactions.create': interactionsCreateOutput,
	'leadForms.list': leadFormsListOutput,
	'leadForms.get': leadFormsGetOutput,
	'leadForms.create': leadFormsCreateOutput,
	'leadForms.update': leadFormsUpdateOutput,
	'leadForms.delete': leadFormsDeleteOutput,
	'leadSources.list': leadSourcesListOutput,
	'leadSources.get': leadSourcesGetOutput,
	'leadSources.create': leadSourcesCreateOutput,
	'leadSources.update': leadSourcesUpdateOutput,
	'statusChanges.list': statusChangesListOutput,
	'statusChanges.get': statusChangesGetOutput,
	'statuses.list': statusesListOutput,
	'statuses.get': statusesGetOutput,
	'statuses.update': statusesUpdateOutput,
	'workflowActions.list': workflowActionsListOutput,
	'workflowActions.get': workflowActionsGetOutput,
	'workflowActions.create': workflowActionsCreateOutput,
	'workflowActions.update': workflowActionsUpdateOutput,
	'workflowActions.delete': workflowActionsDeleteOutput,
	'workflows.list': workflowsListOutput,
	'workflows.get': workflowsGetOutput,
	'workflows.create': workflowsCreateOutput,
	'workflows.update': workflowsUpdateOutput,
	'customerFieldValues.list': customerFieldValuesListOutput,
	'customerFieldValues.get': customerFieldValuesGetOutput,
	'customerFields.list': customerFieldsListOutput,
	'customerFields.get': customerFieldsGetOutput,
	'customerFields.create': customerFieldsCreateOutput,
	'customerFields.update': customerFieldsUpdateOutput,
	'customerFields.delete': customerFieldsDeleteOutput,
	'formSubmissions.list': formSubmissionsListOutput,
	'formSubmissions.get': formSubmissionsGetOutput,
	'formSubmissions.create': formSubmissionsCreateOutput,
	'forms.list': formsListOutput,
	'forms.get': formsGetOutput,
	'forms.create': formsCreateOutput,
	'forms.update': formsUpdateOutput,
	'forms.delete': formsDeleteOutput,
	'customerIssues.list': customerIssuesListOutput,
	'customerIssues.get': customerIssuesGetOutput,
	'membershipHolds.list': membershipHoldsListOutput,
	'membershipHolds.get': membershipHoldsGetOutput,
	'customerMemberships.list': customerMembershipsListOutput,
	'customerMemberships.get': customerMembershipsGetOutput,
	'customerMemberships.create': customerMembershipsCreateOutput,
	'registrationBlocks.list': registrationBlocksListOutput,
	'registrationBlocks.get': registrationBlocksGetOutput,
	'discountRules.list': discountRulesListOutput,
	'discountRules.get': discountRulesGetOutput,
	'discountRules.create': discountRulesCreateOutput,
	'discountRules.update': discountRulesUpdateOutput,
	'discountRules.delete': discountRulesDeleteOutput,
	'discountGroups.list': discountGroupsListOutput,
	'discountCodes.list': discountCodesListOutput,
	'discountCodes.get': discountCodesGetOutput,
	'discountCodes.create': discountCodesCreateOutput,
	'discountCodes.update': discountCodesUpdateOutput,
	'events.list': eventsListOutput,
	'events.get': eventsGetOutput,
	'events.create': eventsCreateOutput,
	'events.update': eventsUpdateOutput,
	'calendarAccounts.list': calendarAccountsListOutput,
	'calendarAccounts.get': calendarAccountsGetOutput,
	'calendarAccounts.delete': calendarAccountsDeleteOutput,
	'calendarSync.list': calendarSyncListOutput,
	'calendarSync.get': calendarSyncGetOutput,
	'calendarSync.create': calendarSyncCreateOutput,
	'calendarSync.update': calendarSyncUpdateOutput,
	'calendarSync.delete': calendarSyncDeleteOutput,
	'giftCards.get': giftCardsGetOutput,
	'payRates.list': payRatesListOutput,
	'payRates.get': payRatesGetOutput,
	'payRates.create': payRatesCreateOutput,
	'payRates.update': payRatesUpdateOutput,
	'instructors.list': instructorsListOutput,
	'instructors.get': instructorsGetOutput,
	'instructors.create': instructorsCreateOutput,
	'kisiGroups.list': kisiGroupsListOutput,
	'kisiGroups.get': kisiGroupsGetOutput,
	'wellhubVenues.list': wellhubVenuesListOutput,
	'wellhubVenues.create': wellhubVenuesCreateOutput,
	'wellhubVenues.update': wellhubVenuesUpdateOutput,
	'wellhubVenues.delete': wellhubVenuesDeleteOutput,
	'invoices.list': invoicesListOutput,
	'invoices.get': invoicesGetOutput,
	'membershipCategories.list': membershipCategoriesListOutput,
	'membershipCategories.create': membershipCategoriesCreateOutput,
	'membershipCategories.update': membershipCategoriesUpdateOutput,
	'membershipCategories.delete': membershipCategoriesDeleteOutput,
	'paymentPlans.list': paymentPlansListOutput,
	'paymentPlans.get': paymentPlansGetOutput,
	'paymentPlans.create': paymentPlansCreateOutput,
	'paymentPlans.update': paymentPlansUpdateOutput,
	'penaltySystems.list': penaltySystemsListOutput,
	'penaltySystems.get': penaltySystemsGetOutput,
	'penaltySystems.create': penaltySystemsCreateOutput,
	'penaltySystems.update': penaltySystemsUpdateOutput,
	'membershipGrants.list': membershipGrantsListOutput,
	'membershipGrants.create': membershipGrantsCreateOutput,
	'membershipTerms.list': membershipTermsListOutput,
	'membershipTerms.update': membershipTermsUpdateOutput,
	'memberships.list': membershipsListOutput,
	'memberships.get': membershipsGetOutput,
	'memberships.create': membershipsCreateOutput,
	'memberships.update': membershipsUpdateOutput,
	'offeringCategories.list': offeringCategoriesListOutput,
	'offerings.list': offeringsListOutput,
	'offerings.get': offeringsGetOutput,
	'offerings.create': offeringsCreateOutput,
	'offerings.update': offeringsUpdateOutput,
	'policies.list': policiesListOutput,
	'policies.get': policiesGetOutput,
	'businesses.list': businessesListOutput,
	'businesses.get': businessesGetOutput,
	'purchaseFees.list': purchaseFeesListOutput,
	'purchaseFees.get': purchaseFeesGetOutput,
	'registrationOptions.list': registrationOptionsListOutput,
	'registrationTimelines.list': registrationTimelinesListOutput,
	'slots.list': slotsListOutput,
	'slots.get': slotsGetOutput,
	'staff.list': staffListOutput,
	'staff.create': staffCreateOutput,
	'storeInventory.list': storeInventoryListOutput,
	'storeInventory.create': storeInventoryCreateOutput,
	'storeOrderItems.list': storeOrderItemsListOutput,
	'storeOrderItems.create': storeOrderItemsCreateOutput,
	'storeOrderItems.update': storeOrderItemsUpdateOutput,
	'storeOrderItems.delete': storeOrderItemsDeleteOutput,
	'storeOrders.list': storeOrdersListOutput,
	'storeOrders.get': storeOrdersGetOutput,
	'storeOrders.create': storeOrdersCreateOutput,
	'storeAttributes.list': storeAttributesListOutput,
	'storeAttributes.create': storeAttributesCreateOutput,
	'storeAttributes.delete': storeAttributesDeleteOutput,
	'storeVariants.list': storeVariantsListOutput,
	'storeVariants.get': storeVariantsGetOutput,
	'storeVariants.create': storeVariantsCreateOutput,
	'storeVariants.update': storeVariantsUpdateOutput,
	'storeVariants.delete': storeVariantsDeleteOutput,
	'storeProducts.list': storeProductsListOutput,
	'storeProducts.get': storeProductsGetOutput,
	'storeProducts.create': storeProductsCreateOutput,
	'storeProducts.update': storeProductsUpdateOutput,
	'storeProducts.delete': storeProductsDeleteOutput,
	'rooms.list': roomsListOutput,
	'rooms.get': roomsGetOutput,
	'rooms.create': roomsCreateOutput,
	'rooms.update': roomsUpdateOutput,
	'venues.list': venuesListOutput,
	'venues.get': venuesGetOutput,
	'venues.create': venuesCreateOutput,
	'venues.update': venuesUpdateOutput,
	'signedWaivers.list': signedWaiversListOutput,
	'signedWaivers.get': signedWaiversGetOutput,
	'signedWaivers.create': signedWaiversCreateOutput,
	'waivers.list': waiversListOutput,
	'waivers.get': waiversGetOutput,
	'waivers.create': waiversCreateOutput,
	'waivers.update': waiversUpdateOutput,
	'webhookDestinations.list': webhookDestinationsListOutput,
	'webhookDestinations.get': webhookDestinationsGetOutput,
	'webhookDestinations.create': webhookDestinationsCreateOutput,
	'webhookDestinations.update': webhookDestinationsUpdateOutput,
	'webhookDestinations.delete': webhookDestinationsDeleteOutput,
	'joiningFees.list': joiningFeesListOutput,
	'paymentProcessors.list': paymentProcessorsListOutput,
	'paymentSubscriptions.list': paymentSubscriptionsListOutput,
	'paymentMethods.list': paymentMethodsListOutput,
	'paymentMethods.delete': paymentMethodsDeleteOutput,
	'recurringBookings.list': recurringBookingsListOutput,
	'recurringBookings.get': recurringBookingsGetOutput,
	'recurringBookings.update': recurringBookingsUpdateOutput,
	'zoomUsers.list': zoomUsersListOutput,
	'advisor.getConfig': advisorGetConfigOutput,
	'advisor.updateConfig': advisorUpdateConfigOutput,
	'advisor.listReports': advisorListReportsOutput,
	'availabilityOfferings.update': availabilityOfferingsUpdateOutput,
	'availabilitySchedules.removeOffering':
		availabilitySchedulesRemoveOfferingOutput,
	'availabilitySchedules.listOverrides':
		availabilitySchedulesListOverridesOutput,
	'availabilitySchedules.setOverrides': availabilitySchedulesSetOverridesOutput,
	'availabilitySchedules.deleteOverrides':
		availabilitySchedulesDeleteOverridesOutput,
	'bulkActions.get': bulkActionsGetOutput,
	'bulkActions.listResults': bulkActionsListResultsOutput,
	'closures.create': closuresCreateOutput,
	'checkins.create': checkinsCreateOutput,
	'checkins.getSettings': checkinsGetSettingsOutput,
	'checkins.updateSettings': checkinsUpdateSettingsOutput,
	'checkouts.addItem': checkoutsAddItemOutput,
	'checkouts.getItem': checkoutsGetItemOutput,
	'checkouts.removeItem': checkoutsRemoveItemOutput,
	'checkouts.setItemPrice': checkoutsSetItemPriceOutput,
	'checkouts.setItemQuantity': checkoutsSetItemQuantityOutput,
	'checkouts.previewDiscount': checkoutsPreviewDiscountOutput,
	'broadcasts.get': broadcastsGetOutput,
	'broadcasts.update': broadcastsUpdateOutput,
	'broadcasts.send': broadcastsSendOutput,
	'broadcasts.getEmailQuota': broadcastsGetEmailQuotaOutput,
	'broadcasts.previewRecipients': broadcastsPreviewRecipientsOutput,
	'broadcasts.sendTest': broadcastsSendTestOutput,
	'penaltyMessages.getSettings': penaltyMessagesGetSettingsOutput,
	'penaltyMessages.list': penaltyMessagesListOutput,
	'penaltyMessages.get': penaltyMessagesGetOutput,
	'penaltyMessages.create': penaltyMessagesCreateOutput,
	'penaltyMessages.update': penaltyMessagesUpdateOutput,
	'penaltyMessages.delete': penaltyMessagesDeleteOutput,
	'formReminders.get': formRemindersGetOutput,
	'formReminders.update': formRemindersUpdateOutput,
	'formReminders.getTemplateFields': formRemindersGetTemplateFieldsOutput,
	'pushSettings.get': pushSettingsGetOutput,
	'pushSettings.update': pushSettingsUpdateOutput,
	'classReminders.list': classRemindersListOutput,
	'classReminders.get': classRemindersGetOutput,
	'classReminders.create': classRemindersCreateOutput,
	'classReminders.update': classRemindersUpdateOutput,
	'classReminders.delete': classRemindersDeleteOutput,
	'crmSettings.get': crmSettingsGetOutput,
	'crmSettings.update': crmSettingsUpdateOutput,
	'statuses.getDefaults': statusesGetDefaultsOutput,
	'workflows.getActionType': workflowsGetActionTypeOutput,
	'workflows.getTrigger': workflowsGetTriggerOutput,
	'forms.send': formsSendOutput,
	'forms.reorder': formsReorderOutput,
	'membershipHolds.getPaymentResolution':
		membershipHoldsGetPaymentResolutionOutput,
	'customerMemberships.cancel': customerMembershipsCancelOutput,
	'customerMemberships.listPlanOptions':
		customerMembershipsListPlanOptionsOutput,
	'customerMemberships.share': customerMembershipsShareOutput,
	'customerMemberships.listSharedWith': customerMembershipsListSharedWithOutput,
	'customerMemberships.getUsage': customerMembershipsGetUsageOutput,
	'customerMemberships.pause': customerMembershipsPauseOutput,
	'customerMemberships.updatePauses': customerMembershipsUpdatePausesOutput,
	'customerMemberships.extend': customerMembershipsExtendOutput,
	'customers.list': customersListOutput,
	'customers.get': customersGetOutput,
	'customers.update': customersUpdateOutput,
	'customers.addChild': customersAddChildOutput,
	'customers.getMissingForms': customersGetMissingFormsOutput,
	'customers.resendInvite': customersResendInviteOutput,
	'customers.sendMissingForms': customersSendMissingFormsOutput,
	'customers.deleteMany': customersDeleteManyOutput,
	'customers.resendInvites': customersResendInvitesOutput,
	'discountCodes.activateAll': discountCodesActivateAllOutput,
	'discountCodes.deactivateAll': discountCodesDeactivateAllOutput,
	'events.confirmAttendance': eventsConfirmAttendanceOutput,
	'events.markNoShow': eventsMarkNoShowOutput,
	'events.register': eventsRegisterOutput,
	'events.unregister': eventsUnregisterOutput,
	'events.getDeadlines': eventsGetDeadlinesOutput,
	'events.cancel': eventsCancelOutput,
	'events.reinstate': eventsReinstateOutput,
	'events.saveByExternalId': eventsSaveByExternalIdOutput,
	'calendarAccounts.listCalendars': calendarAccountsListCalendarsOutput,
	'calendarAccounts.getCalendar': calendarAccountsGetCalendarOutput,
	'calendarAccounts.listEvents': calendarAccountsListEventsOutput,
	'fees.calculate': feesCalculateOutput,
	'fees.calculateMany': feesCalculateManyOutput,
	'giftCards.deliver': giftCardsDeliverOutput,
	'giftCards.redeem': giftCardsRedeemOutput,
	'giftCards.getSettings': giftCardsGetSettingsOutput,
	'giftCards.updateSettings': giftCardsUpdateSettingsOutput,
	'giftCards.getTemplateFields': giftCardsGetTemplateFieldsOutput,
	'images.get': imagesGetOutput,
	'instructors.getAvailability': instructorsGetAvailabilityOutput,
	'instructors.getBlockedTimes': instructorsGetBlockedTimesOutput,
	'instructors.getPayCoverage': instructorsGetPayCoverageOutput,
	'integrations.get': integrationsGetOutput,
	'kisi.getConfig': kisiGetConfigOutput,
	'kisi.setKey': kisiSetKeyOutput,
	'marketingSuite.getConfig': marketingSuiteGetConfigOutput,
	'marketingSuite.updateConfig': marketingSuiteUpdateConfigOutput,
	'jobs.get': jobsGetOutput,
	'membershipCategories.reorder': membershipCategoriesReorderOutput,
	'penaltySystems.voidPending': penaltySystemsVoidPendingOutput,
	'memberships.getAllotment': membershipsGetAllotmentOutput,
	'memberships.setAllotment': membershipsSetAllotmentOutput,
	'memberships.shareWithFamilies': membershipsShareWithFamiliesOutput,
	'memberships.reorder': membershipsReorderOutput,
	'offerings.reorder': offeringsReorderOutput,
	'businesses.getAccountStatus': businessesGetAccountStatusOutput,
	'businesses.getReferralSettings': businessesGetReferralSettingsOutput,
	'businesses.getEmailSettings': businessesGetEmailSettingsOutput,
	'businesses.getEntitlements': businessesGetEntitlementsOutput,
	'businesses.getSubscription': businessesGetSubscriptionOutput,
	'businesses.getBookingSettings': businessesGetBookingSettingsOutput,
	'businesses.getTheme': businessesGetThemeOutput,
	'businesses.updateTheme': businessesUpdateThemeOutput,
	'businesses.getTrialStatus': businessesGetTrialStatusOutput,
	'bookings.checkOptions': bookingsCheckOptionsOutput,
	'slots.register': slotsRegisterOutput,
	'storeOrderItems.confirmDelivery': storeOrderItemsConfirmDeliveryOutput,
	'storeOrders.cancel': storeOrdersCancelOutput,
	'storeOrders.getCheckoutLink': storeOrdersGetCheckoutLinkOutput,
	'storeProducts.reorder': storeProductsReorderOutput,
	'storeSettings.get': storeSettingsGetOutput,
	'storeSettings.update': storeSettingsUpdateOutput,
	'rooms.reorder': roomsReorderOutput,
	'venues.getBlockedTimes': venuesGetBlockedTimesOutput,
	'venues.setBlockedTimes': venuesSetBlockedTimesOutput,
	'instructors.setBlockedTimes': instructorsSetBlockedTimesOutput,
	'waivers.archive': waiversArchiveOutput,
	'waivers.replace': waiversReplaceOutput,
	'waivers.send': waiversSendOutput,
	'waivers.reorder': waiversReorderOutput,
	'webhookDeliveries.list': webhookDeliveriesListOutput,
	'webhookDeliveries.get': webhookDeliveriesGetOutput,
	'advisor.getReport': advisorGetReportOutput,
	'courses.getBookingState': coursesGetBookingStateOutput,
	'customers.create': customersCreateOutput,
	'customers.createAndInvite': customersCreateAndInviteOutput,
	'broadcasts.create': broadcastsCreateOutput,
	'broadcasts.createAndSend': broadcastsCreateAndSendOutput,
	'venues.setArchived': venuesSetArchivedOutput,
	'reports.attendanceStrikesGrouped': reportsAttendanceStrikesGroupedOutput,
	'reports.attendanceStrikes': reportsAttendanceStrikesOutput,
	'reports.attendancesGrouped': reportsAttendancesGroupedOutput,
	'reports.attendances': reportsAttendancesOutput,
	'reports.classesGrouped': reportsClassesGroupedOutput,
	'reports.classes': reportsClassesOutput,
	'reports.contentViewsGrouped': reportsContentViewsGroupedOutput,
	'reports.contentViews': reportsContentViewsOutput,
	'reports.courseSessionAttendancesGrouped':
		reportsCourseSessionAttendancesGroupedOutput,
	'reports.courseSessionAttendances': reportsCourseSessionAttendancesOutput,
	'reports.customerCredits': reportsCustomerCreditsOutput,
	'reports.customerCrmProgression': reportsCustomerCrmProgressionOutput,
	'reports.customerFieldChanges': reportsCustomerFieldChangesOutput,
	'reports.customerMembershipHoldsGrouped':
		reportsCustomerMembershipHoldsGroupedOutput,
	'reports.customerMembershipHolds': reportsCustomerMembershipHoldsOutput,
	'reports.customerMembershipsGrouped': reportsCustomerMembershipsGroupedOutput,
	'reports.customerMemberships': reportsCustomerMembershipsOutput,
	'reports.customerReferralsGrouped': reportsCustomerReferralsGroupedOutput,
	'reports.customerReferrals': reportsCustomerReferralsOutput,
	'reports.customersGrouped': reportsCustomersGroupedOutput,
	'reports.customers': reportsCustomersOutput,
	'reports.discountCodeUsesGrouped': reportsDiscountCodeUsesGroupedOutput,
	'reports.discountCodeUses': reportsDiscountCodeUsesOutput,
	'reports.giftCards': reportsGiftCardsOutput,
	'reports.instructedSessions': reportsInstructedSessionsOutput,
	'reports.instructors': reportsInstructorsOutput,
	'reports.invoiceLineItemsGrouped': reportsInvoiceLineItemsGroupedOutput,
	'reports.invoiceLineItems': reportsInvoiceLineItemsOutput,
	'reports.invoicesGrouped': reportsInvoicesGroupedOutput,
	'reports.invoices': reportsInvoicesOutput,
	'reports.smsMessagesGrouped': reportsSmsMessagesGroupedOutput,
	'reports.smsMessages': reportsSmsMessagesOutput,
	'reports.storeOrderItemsGrouped': reportsStoreOrderItemsGroupedOutput,
	'reports.storeOrderItems': reportsStoreOrderItemsOutput,
	'reports.storeOrders': reportsStoreOrdersOutput,
	'reports.waiverSignatures': reportsWaiverSignaturesOutput,
};
