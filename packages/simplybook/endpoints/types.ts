import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
// unknown: a value from the read, of any type, that is not sent.
const readOnly = z.unknown().optional();
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A real calendar date, such as 2027-02-28. */
const day = z.iso.date();
/** A real date and time in the time zone of the company, such as 2027-02-28 14:30:00. */
const moment = z
	.string()
	.refine(
		(value) =>
			/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(value) &&
			z.iso.datetime({ local: true }).safeParse(value.replace(' ', 'T'))
				.success,
		'Use YYYY-MM-DD HH:MM:SS, in the time zone of the company',
	);

const bookingRecurringSettingsInput = z.looseObject({
	days: z
		.number()
		.int()
		.optional()
		.describe(
			"Repeat days. For 'fixed' type: interval in days between bookings (e.g. 7 = every 7 days). For 'weekly' type: bitmask of week days. Sum the values for the days you need: Sunday=1, Saturday=2, Friday=4, Thursday=8, Wednesday=16, Tuesday=32, Monday=64. Example: Monday+Wednesday = 64+16 = 80.",
		),
	repeat_count: z.number().int().optional().describe('Repeat count'),
	type: z
		.enum(['fixed', 'weekly'])
		.optional()
		.describe(
			"Type of repeat. Can be 'fixed', 'weekly' 'weekly' means repeat every week day, that set in $days mask. 'fixed' means repeat every $days day.",
		),
	mode: z
		.enum(['skip', 'book_available', 'book_and_move'])
		.optional()
		.describe(
			"Mode when it is impossible to book appointment on some date. Can be: 'skip', 'book_available', 'book_and_move'. 'skip' - Skip all bookings 'book_available' - book only on available dates 'book_and_move' - move to next date in case some date is not available",
		),
	price_per_session: z
		.boolean()
		.optional()
		.describe(
			'Price per session flag If true, the price is per session, otherwise it is per whole pack',
		),
});
const bookingAdditionalFieldValueInput = z.looseObject({
	id: id.optional().describe('Additional field id'),
	field: z.string().optional().describe('Additional field name.'),
	value: z
		.union([z.string(), z.number().int(), z.number(), z.boolean()])
		.optional()
		.describe('Additional field value'),
	file_hash: z.string().optional().describe('Cloud field file hash'),
});
const detailedReportFilterInput = z.looseObject({
	created_date_from: day.optional().describe('Date in format YYYY-MM-DD'),
	created_date_to: day.optional().describe('Date in format YYYY-MM-DD'),
	date_from: day.optional().describe('Date in format YYYY-MM-DD'),
	date_to: day.optional().describe('Date in format YYYY-MM-DD'),
	event_id: id.optional().describe('Filter for event ID (service ID)'),
	unit_group_id: id
		.optional()
		.describe('Filter for provider ID (unit group ID)'),
	client_id: id.optional().describe('Filter for client ID'),
	booking_type: z
		.string()
		.optional()
		.describe(
			'Filter for booking type (one of: approved, non_approved_yet, cancelled_by_admin, cancelled_by_client, non_cancelled, cancelled, all)',
		),
	code: z.string().optional().describe('Filter for booking code'),
});
const clientEditFieldValueInput = z.looseObject({
	id: id
		.optional()
		.describe(
			'Field identifier. For built-in fields use the field name (e.g. "email", "phone", "name"). For custom fields use the field name (UUID string), not the numeric id. The name can be obtained from GET /admin/clients/fields response.',
		),
	value: z
		.union([z.string(), z.number().int(), z.boolean()])
		.optional()
		.describe('Field value'),
});
const adminCompanyInfoReply = z.looseObject({
	login: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	zip: text.nullish(),
	country_id: text.nullish(),
	state_id: text.nullish(),
	lat: count.nullish(),
	lng: count.nullish(),
	web: text.nullish(),
	cpr_number: text.nullish(),
	skip_address: flag.nullish(),
	hide_email: flag.nullish(),
	whatsapp: text.nullish(),
	timezone: text.nullish(),
	social_links: z.array(open).nullish(),
});
const adminCompanyConfigReply = z.looseObject({
	time_frame: count.nullish(),
	company_domain: text.nullish(),
	group_booking_max_participants: count.nullish(),
	monday_is_first_day: flag.nullish(),
	phone_country_prefix: text.nullish(),
	price_includes_tax: flag.nullish(),
	company_timezone: text.nullish(),
	sbpay_pro_enabled: flag.nullish(),
	paid_attributes_exclusive: flag.nullish(),
});
const providerReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	qty: count.nullish(),
	email: text.nullish(),
	description: text.nullish(),
	phone: text.nullish(),
	picture: text.nullish(),
	picture_preview: text.nullish(),
	color: text.nullish(),
	is_active: flag.nullish(),
	is_visible: flag.nullish(),
	services: z.array(text).nullish(),
});
const taxReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	ratio: count.nullish(),
	is_default: flag.nullish(),
});
const bookingRecurringSettingsReply = z.looseObject({
	days: count.nullish(),
	repeat_count: count.nullish(),
	type: text.nullish(),
	mode: text.nullish(),
	price_per_session: flag.nullish(),
});
const serviceReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	price: count.nullish(),
	currency: text.nullish(),
	deposit_price: count.nullish(),
	tax_id: text.nullish(),
	tax: z.union([taxReply, z.array(open)]).nullish(),
	duration: count.nullish(),
	buffer_time_after: count.nullish(),
	recurring_settings: z
		.union([bookingRecurringSettingsReply, z.array(open)])
		.nullish(),
	memberships: z.array(count).nullish(),
	providers: z.array(text).nullish(),
	picture: text.nullish(),
	picture_preview: text.nullish(),
	is_active: flag.nullish(),
	is_visible: flag.nullish(),
	limit_booking: count.nullish(),
	min_group_booking: count.nullish(),
});
const clientReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	zip: text.nullish(),
	country_id: text.nullish(),
	state_id: text.nullish(),
});
const categoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	services: z.array(text).nullish(),
	is_visible: flag.nullish(),
	is_default: flag.nullish(),
});
const locationReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	picture: text.nullish(),
	picture_preview: text.nullish(),
	providers: z.array(text).nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	phone: text.nullish(),
	city: text.nullish(),
	zip: text.nullish(),
	country_id: text.nullish(),
	is_visible: flag.nullish(),
	is_default: flag.nullish(),
	lat: count.nullish(),
	lng: count.nullish(),
});
const adminReportBookingReply = z.looseObject({
	provider: z.union([providerReply, z.array(open)]).nullish(),
	service: z.union([serviceReply, z.array(open)]).nullish(),
	client: z.union([clientReply, z.array(open)]).nullish(),
	status: text.nullish(),
	membership_id: text.nullish(),
	invoice_id: text.nullish(),
	invoice_status: text.nullish(),
	invoice_payment_received: flag.nullish(),
	invoice_number: text.nullish(),
	invoice_datetime: text.nullish(),
	invoice_payment_processor: text.nullish(),
	ticket_code: text.nullish(),
	ticket_validation_datetime: text.nullish(),
	ticket_is_used: flag.nullish(),
	testing_status: text.nullish(),
	user_status_id: text.nullish(),
	category_id: text.nullish(),
	location_id: text.nullish(),
	category: z.union([categoryReply, z.array(open)]).nullish(),
	location: z.union([locationReply, z.array(open)]).nullish(),
	can_be_edited: flag.nullish(),
	can_be_canceled: flag.nullish(),
	id: text.nullish(),
	code: text.nullish(),
	is_confirmed: flag.nullish(),
	client_time_offset: count.nullish(),
	client_timezone: text.nullish(),
	client_start_datetime: text.nullish(),
	client_end_datetime: text.nullish(),
	start_datetime: text.nullish(),
	end_datetime: text.nullish(),
	record_date: text.nullish(),
	service_id: text.nullish(),
	provider_id: text.nullish(),
	client_id: text.nullish(),
	duration: count.nullish(),
	is_sequential: flag.nullish(),
});
const adminAlphabetIndexReply = z.looseObject({
	letter: text.nullish(),
	index: count.nullish(),
});
const adminListMetadataReply = z.looseObject({
	items_count: count.nullish(),
	pages_count: count.nullish(),
	page: count.nullish(),
	on_page: count.nullish(),
	alphabet_index: z.array(adminAlphabetIndexReply).nullish(),
});
const bookingReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	is_confirmed: flag.nullish(),
	client_time_offset: count.nullish(),
	client_timezone: text.nullish(),
	client_start_datetime: text.nullish(),
	client_end_datetime: text.nullish(),
	start_datetime: text.nullish(),
	end_datetime: text.nullish(),
	record_date: text.nullish(),
	location_id: text.nullish(),
	category_id: text.nullish(),
	service_id: text.nullish(),
	provider_id: text.nullish(),
	client_id: text.nullish(),
	duration: count.nullish(),
	service: z.union([serviceReply, z.array(open)]).nullish(),
	provider: z.union([providerReply, z.array(open)]).nullish(),
	location: z.union([locationReply, z.array(open)]).nullish(),
	category: z.union([categoryReply, z.array(open)]).nullish(),
	is_sequential: flag.nullish(),
});
const bookingBatchReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	is_closed: flag.nullish(),
	is_sequential: flag.nullish(),
});
const bookingResultReply = z.looseObject({
	bookings: z.array(bookingReply).nullish(),
	batch: z.union([bookingBatchReply, z.array(open)]).nullish(),
});
const bookingLogReply = z.looseObject({
	id: text.nullish(),
	datetime: text.nullish(),
	type: text.nullish(),
	user_login: text.nullish(),
	user_name: text.nullish(),
});
const bookingAdditionalFieldValueReply = z.looseObject({
	id: text.nullish(),
	field: text.nullish(),
	value: z.union([text, count, flag]).nullish(),
	file_hash: text.nullish(),
});
const productReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	barcode: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	price: count.nullish(),
	currency: text.nullish(),
	tax_id: text.nullish(),
	tax: z.union([taxReply, z.array(open)]).nullish(),
	duration: count.nullish(),
	is_visible: flag.nullish(),
	services: z.array(map).nullish(),
	add_to_deposit: flag.nullish(),
});
const bookingDetailedProductQtyReply = z.looseObject({
	product: z.union([productReply, z.array(open)]).nullish(),
	product_id: text.nullish(),
	qty: count.nullish(),
});
const adminClientReply = z.looseObject({
	can_be_edited: flag.nullish(),
	is_deleted: flag.nullish(),
	email_promo_subscribed: flag.nullish(),
	sms_promo_subscribed: flag.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	zip: text.nullish(),
	country_id: text.nullish(),
	state_id: text.nullish(),
});
const userReply = z.looseObject({
	id: text.nullish(),
	login: text.nullish(),
	firstname: text.nullish(),
	lastname: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	company: z.union([map, z.array(open)]).nullish(),
});
const invoiceTaxReply = z.looseObject({
	amount: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	ratio: count.nullish(),
	is_default: flag.nullish(),
});
const invoiceLineReply = z.looseObject({
	booking_ids: z.array(text).nullish(),
	bookings: z.array(map).nullish(),
	id: text.nullish(),
	invoice_id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	discount_ratio: count.nullish(),
	discount_amount: count.nullish(),
	discount: count.nullish(),
	price: count.nullish(),
	final_price: count.nullish(),
	qty: count.nullish(),
	package_qty: count.nullish(),
	tax: z.union([taxReply, z.array(open)]).nullish(),
	tax_ratio: count.nullish(),
	tax_amount: count.nullish(),
	amount: count.nullish(),
	deposit: count.nullish(),
	rest_amount: count.nullish(),
	product_id: text.nullish(),
	booking_id: text.nullish(),
	product: z.union([map, z.array(open)]).nullish(),
	membership_id: text.nullish(),
	membership: z.union([map, z.array(open)]).nullish(),
	period_start: text.nullish(),
	membership_payment_id: text.nullish(),
	package_id: text.nullish(),
	package: z.union([map, z.array(open)]).nullish(),
	package_instance_id: text.nullish(),
	promotion_id: text.nullish(),
	promotion_instance_id: text.nullish(),
	promotion: z.union([map, z.array(open)]).nullish(),
	tip_amount: count.nullish(),
	tip_ratio: count.nullish(),
});
const promotionBookingRestrictionReply = z.looseObject({
	id: text.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	start_time: text.nullish(),
	end_time: text.nullish(),
});
const promotionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	file_id: text.nullish(),
	picture_preview: text.nullish(),
	picture_large: text.nullish(),
	is_visible: flag.nullish(),
	is_active: flag.nullish(),
	position: count.nullish(),
	price: count.nullish(),
	currency: text.nullish(),
	tax: z.union([taxReply, z.array(open)]).nullish(),
	promotion_type: text.nullish(),
	discount_type: text.nullish(),
	discount: count.nullish(),
	duration_type: text.nullish(),
	duration: count.nullish(),
	client_type: text.nullish(),
	allow_usage_count: count.nullish(),
	is_unlimited: flag.nullish(),
	affect_services: flag.nullish(),
	affect_products: flag.nullish(),
	affect_paid_attributes: flag.nullish(),
	affect_memberships: flag.nullish(),
	affect_packages: flag.nullish(),
	service_restrictions: z.array(open).nullish(),
	booking_restrictions: z.array(promotionBookingRestrictionReply).nullish(),
	product_restrictions: z.array(open).nullish(),
	paid_attribute_restrictions: z.array(open).nullish(),
	memberships_restrictions: z.array(open).nullish(),
	package_restrictions: z.array(open).nullish(),
	bonus_is_enabled: flag.nullish(),
	bonus_amount: count.nullish(),
});
const promotionInstanceReply = z.looseObject({
	id: text.nullish(),
	promotion: z.union([promotionReply, z.array(open)]).nullish(),
	start_date: text.nullish(),
	expired_date: text.nullish(),
	is_used: flag.nullish(),
	can_be_used: flag.nullish(),
	can_be_used_count: count.nullish(),
	code: text.nullish(),
	client_id: text.nullish(),
});
const packagePackageServiceReply = z.looseObject({
	id: text.nullish(),
	service_id: text.nullish(),
	qty: count.nullish(),
	name: text.nullish(),
	is_visible: flag.nullish(),
	service: z.union([map, z.array(open)]).nullish(),
});
const packagePackageProductReply = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	qty: count.nullish(),
	name: text.nullish(),
	is_visible: flag.nullish(),
	product: z.union([map, z.array(open)]).nullish(),
});
const packageReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	position: count.nullish(),
	file_id: text.nullish(),
	picture: text.nullish(),
	picture_path: text.nullish(),
	picture_preview: text.nullish(),
	picture_large: text.nullish(),
	price: count.nullish(),
	currency: text.nullish(),
	tax_id: text.nullish(),
	tax: z.union([taxReply, z.array(open)]).nullish(),
	duration: count.nullish(),
	duration_type: text.nullish(),
	sales_limit: count.nullish(),
	sold: count.nullish(),
	can_be_purchased: flag.nullish(),
	is_active: flag.nullish(),
	is_visible: flag.nullish(),
	services: z.array(packagePackageServiceReply).nullish(),
	products: z.array(packagePackageProductReply).nullish(),
	paid_attributes: z.array(packagePackageProductReply).nullish(),
	has_instances: flag.nullish(),
	is_use_package_limit: flag.nullish(),
	package_limit: count.nullish(),
});
const packageInstanceReply = z.looseObject({
	id: text.nullish(),
	client_id: text.nullish(),
	created: text.nullish(),
	period_start: text.nullish(),
	period_end: text.nullish(),
	status: text.nullish(),
	can_be_used: flag.nullish(),
	is_used: flag.nullish(),
	package_id: text.nullish(),
	package: z.union([packageReply, z.array(open)]).nullish(),
	services: z.array(packagePackageServiceReply).nullish(),
	products: z.array(packagePackageProductReply).nullish(),
	paid_attributes: z.array(packagePackageProductReply).nullish(),
	count_used_package_instance: count.nullish(),
});
const adminInvoiceReply = z.looseObject({
	client: z.union([adminClientReply, z.array(open)]).nullish(),
	created_by_user_id: text.nullish(),
	created_by_user: z.union([userReply, z.array(open)]).nullish(),
	approved_by_user_id: text.nullish(),
	approved_by_user: z.union([userReply, z.array(open)]).nullish(),
	refunded_by_user_id: text.nullish(),
	refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
	late_confirmation_issues: z.array(open).nullish(),
	id: text.nullish(),
	number: text.nullish(),
	datetime: text.nullish(),
	due_datetime: text.nullish(),
	payment_datetime: text.nullish(),
	refund_datetime: text.nullish(),
	amount: count.nullish(),
	recurring_amount: count.nullish(),
	deposit: count.nullish(),
	rest_amount: count.nullish(),
	taxes: z.array(invoiceTaxReply).nullish(),
	discount: count.nullish(),
	currency: text.nullish(),
	client_id: text.nullish(),
	description: text.nullish(),
	payment_received: flag.nullish(),
	payment_processor: text.nullish(),
	lines: z.array(invoiceLineReply).nullish(),
	promotion_instances: z.array(promotionInstanceReply).nullish(),
	package_instances: z.array(packageInstanceReply).nullish(),
	status: text.nullish(),
	can_be_paid: flag.nullish(),
	support_recurring_payment: flag.nullish(),
	require_recurring_payment: flag.nullish(),
	recurring_profile_id: text.nullish(),
});
const membershipReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	file_id: text.nullish(),
	picture_preview: text.nullish(),
	picture_large: text.nullish(),
	first_price: count.nullish(),
	recurring_price: count.nullish(),
	currency: text.nullish(),
	is_recurring: flag.nullish(),
	is_recurring_only: flag.nullish(),
	tax_id: text.nullish(),
	tax: z.union([taxReply, z.array(open)]).nullish(),
	duration: count.nullish(),
	duration_type: text.nullish(),
	limit: count.nullish(),
	simultaneous_limit: count.nullish(),
	is_unlimited: flag.nullish(),
	is_active: flag.nullish(),
	is_visible: flag.nullish(),
});
const clientMembershipPaymentReply = z.looseObject({
	rest: count.nullish(),
	simultaneous_rest: count.nullish(),
	count: count.nullish(),
	can_be_used: flag.nullish(),
	is_expired: flag.nullish(),
	invoice_id: text.nullish(),
	invoice_number: text.nullish(),
	invoice_datetime: text.nullish(),
	recurring_profile_id: text.nullish(),
	recurring_profile_status: text.nullish(),
	status: text.nullish(),
	bookings: z.array(map).nullish(),
	id: text.nullish(),
	client_id: text.nullish(),
	period_start: text.nullish(),
	period_end: text.nullish(),
	created: text.nullish(),
	membership_id: text.nullish(),
	membership: z.union([membershipReply, z.array(open)]).nullish(),
});
const statusReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	color: text.nullish(),
	is_default: flag.nullish(),
});
const resourceReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const adminBookingLinksReply = z.looseObject({
	booking_link: text.nullish(),
	cancel_link: text.nullish(),
	reschedule_link: text.nullish(),
});
const workDayReply = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	time_from: text.nullish(),
	time_to: text.nullish(),
	is_day_off: flag.nullish(),
});
const timeSlotReply = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	time: text.nullish(),
});
const timelineSlotReply = z.looseObject({
	id: text.nullish(),
	time: text.nullish(),
	available_count: count.nullish(),
	total_count: count.nullish(),
});
const timelineSlotsDateReply = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	slots: z.array(timelineSlotReply).nullish(),
});
const calendarTimePeriodReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
});
const calendarBookingReply = z.looseObject({
	id: text.nullish(),
	service_name: text.nullish(),
	service_id: text.nullish(),
	provider_name: text.nullish(),
	provider_color: text.nullish(),
	provider_id: text.nullish(),
	client_name: text.nullish(),
	client_email: text.nullish(),
	client_phone: text.nullish(),
	client_id: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	status: text.nullish(),
	invoice_id: text.nullish(),
	invoice_status: text.nullish(),
	invoice_payment_received: flag.nullish(),
	user_status: z.union([statusReply, z.array(open)]).nullish(),
	duration: count.nullish(),
});
const calendarNoteTypeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	is_default: flag.nullish(),
	position: count.nullish(),
});
const calendarNoteReply = z.looseObject({
	id: text.nullish(),
	note: text.nullish(),
	note_type: z.union([calendarNoteTypeReply, z.array(open)]).nullish(),
	time_blocked: flag.nullish(),
	service_name: text.nullish(),
	service_id: text.nullish(),
	provider_name: text.nullish(),
	provider_id: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
});
const calendarColumnReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	date: text.nullish(),
	type: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	is_day_off: flag.nullish(),
	is_special_day: flag.nullish(),
	breaktimes: z.array(calendarTimePeriodReply).nullish(),
	blocked: z.array(calendarTimePeriodReply).nullish(),
	bookings: z.array(calendarBookingReply).nullish(),
	notes: z.array(calendarNoteReply).nullish(),
});
const adminClientMembershipPaymentReply = z.looseObject({
	client: z.union([clientReply, z.array(open)]).nullish(),
	rest: count.nullish(),
	simultaneous_rest: count.nullish(),
	count: count.nullish(),
	can_be_used: flag.nullish(),
	is_expired: flag.nullish(),
	invoice_id: text.nullish(),
	invoice_number: text.nullish(),
	invoice_datetime: text.nullish(),
	recurring_profile_id: text.nullish(),
	recurring_profile_status: text.nullish(),
	status: text.nullish(),
	bookings: z.array(map).nullish(),
	id: text.nullish(),
	client_id: text.nullish(),
	period_start: text.nullish(),
	period_end: text.nullish(),
	created: text.nullish(),
	membership_id: text.nullish(),
	membership: z.union([membershipReply, z.array(open)]).nullish(),
});
const clientFieldSelectOptionReply = z.looseObject({
	value: text.nullish(),
	is_default: flag.nullish(),
	position: count.nullish(),
});
const clientFieldDetailsReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	default_value: z.union([text, count, flag]).nullish(),
	values: z.array(clientFieldSelectOptionReply).nullish(),
	value: z.union([text, count, flag]).nullish(),
	is_visible: flag.nullish(),
	is_optional: flag.nullish(),
	is_built_in: flag.nullish(),
	type: text.nullish(),
});
const clientFieldValueReply = z.looseObject({
	id: text.nullish(),
	field: z.union([clientFieldDetailsReply, z.array(open)]).nullish(),
	value: z.union([text, count, flag]).nullish(),
});
const serviceProductReply = z.looseObject({
	product: z.union([productReply, z.array(open)]).nullish(),
	qty: count.nullish(),
});
const additionalFieldReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	field_name: text.nullish(),
	field_type: text.nullish(),
	field_options: z.array(text).nullish(),
	default_value: z.union([text, count, flag]).nullish(),
	optional: flag.nullish(),
	is_visible: flag.nullish(),
	show_for_all_services: flag.nullish(),
	services: z.array(text).nullish(),
});
const calendarNoteReply2 = z.looseObject({
	id: text.nullish(),
	provider_id: text.nullish(),
	service_id: text.nullish(),
	provider: z.union([providerReply, z.array(open)]).nullish(),
	service: z.union([serviceReply, z.array(open)]).nullish(),
	start_date_time: text.nullish(),
	end_date_time: text.nullish(),
	note_type_id: text.nullish(),
	note_type: z.union([calendarNoteTypeReply, z.array(open)]).nullish(),
	note: text.nullish(),
	mode: text.nullish(),
	time_blocked: flag.nullish(),
});
const paymentMethodReply = z.looseObject({
	name: text.nullish(),
	is_active: flag.nullish(),
	is_recurring_supported: flag.nullish(),
	is_rebilling_supported: flag.nullish(),
	is_refund_supported: flag.nullish(),
	payment_system: text.nullish(),
});
const companyTariffReply = z.looseObject({
	subscription_name: text.nullish(),
	expire_date: text.nullish(),
	start_date: text.nullish(),
	is_expired: flag.nullish(),
	expire_in: count.nullish(),
	subscription_link: text.nullish(),
});
const statisticReply = z.looseObject({
	most_popular_provider: z.union([providerReply, z.array(open)]).nullish(),
	most_popular_provider_bookings: count.nullish(),
	most_popular_service: z.union([serviceReply, z.array(open)]).nullish(),
	most_popular_service_bookings: count.nullish(),
	bookings_today: count.nullish(),
	bookings_this_week: count.nullish(),
	bookings: count.nullish(),
});
const webhookReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
	event: text.nullish(),
	is_active: flag.nullish(),
});

export const simplybookEndpointInputSchemas = {
	'company.get': z.strictObject({}),
	'company.getSettings': z.strictObject({}),
	'bookings.list': z.strictObject({
		page: z.number().int().optional().describe('In list'),
		on_page: z.number().int().optional().describe('Items per page'),
		upcoming_only: z
			.boolean()
			.optional()
			.describe('Return upcoming bookings only (0 or 1)'),
		status: z
			.enum(['confirmed', 'confirmed_pending', 'pending', 'canceled'])
			.optional()
			.describe(
				'Filter by status (enum[confirmed,confirmed_pending,pending,canceled])',
			),
		services: z
			.array(id)
			.optional()
			.describe('Filter by services (array of service ids)'),
		providers: z
			.array(id)
			.optional()
			.describe('Filter by providers (array of provider ids)'),
		client_id: id.optional().describe('Filter by client id'),
		date: day.optional().describe('Filter by date (YYYY-MM-DD)'),
		date_from: day.optional().describe('Filter by date from (YYYY-MM-DD)'),
		date_to: day.optional().describe('Filter by date to (YYYY-MM-DD)'),
		record_date_from: day
			.optional()
			.describe(
				'Filter by booking creation date from (YYYY-MM-DD, company time zone)',
			),
		record_date_to: day
			.optional()
			.describe(
				'Filter by booking creation date to (YYYY-MM-DD, company time zone)',
			),
		edited_date_from: day
			.optional()
			.describe('Filter by last edit date from (YYYY-MM-DD)'),
		edited_date_to: day
			.optional()
			.describe('Filter by last edit date to (YYYY-MM-DD)'),
		search: z
			.string()
			.optional()
			.describe('Search string (by code, client data)'),
		additional_fields: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Values of intake form fields to search for, by the name of the field',
			),
	}),
	'bookings.create': z.strictObject({
		service_id: id.describe('Service id'),
		provider_id: id.describe('Provider id'),
		start_datetime: moment.describe(
			'Date and time in format YYYY-MM-DD HH:MM:SS',
		),
		skip_membership: z
			.boolean()
			.optional()
			.describe(
				'Do not use membership for this booking: skips the membership check, so client_membership_id is not required for services that need a membership',
			),
		user_status_id: id
			.optional()
			.describe('Id of a status from bookings.listStatuses'),
		accept_payment: z
			.boolean()
			.optional()
			.describe('Set true to make payment order for booking'),
		payment_processor: z
			.string()
			.nullable()
			.optional()
			.describe('Payment accepted by payment processor'),
		recurring_settings: bookingRecurringSettingsInput
			.optional()
			.describe(
				'Recurring settings. You can use either count or recurring_settings',
			),
		client_membership_id: id
			.optional()
			.describe(
				'Client membership instance id. Required when the Membership custom feature is enabled and the service can be booked only with a membership (error "Membership is required"), unless skip_membership is set.',
			),
		count: z
			.number()
			.int()
			.optional()
			.describe(
				'Group booking count. You can use either count or recurring_settings',
			),
		additional_fields: z
			.array(bookingAdditionalFieldValueInput)
			.optional()
			.describe('Array of additional fields values.'),
		batch_id: id.optional().describe('Multiple/group booking batch'),
		client_time_offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Client time offset in minutes (difference between client and company time), stored on booking',
			),
		client_timezone: z
			.string()
			.optional()
			.describe(
				'Client timezone stored on booking (when client timezone was set on booking)',
			),
		end_datetime: moment
			.optional()
			.describe('Date and time in format YYYY-MM-DD HH:MM:SS'),
		location_id: id.optional().describe('Location id'),
		category_id: id.optional().describe('Category id'),
		client_id: id.describe('Client id'),
		is_sequential: z
			.boolean()
			.optional()
			.describe(
				'Whether this booking belongs to a sequential (consecutive-services) batch',
			),
	}),
	'bookings.get': z.strictObject({ id: segment.describe('Booking id') }),
	'bookings.update': z.strictObject({
		id: segment.describe('Booking id'),
		service_id: id.describe('Service id'),
		provider_id: id.describe('Provider id'),
		start_datetime: moment.describe(
			'Date and time in format YYYY-MM-DD HH:MM:SS',
		),
		skip_membership: z
			.boolean()
			.optional()
			.describe(
				'Do not use membership for this booking: skips the membership check, so client_membership_id is not required for services that need a membership',
			),
		user_status_id: id
			.nullish()
			.describe('Id of a status from bookings.listStatuses'),
		recurring_settings: bookingRecurringSettingsInput
			.optional()
			.describe(
				'Recurring settings. You can use either count or recurring_settings',
			),
		client_membership_id: id
			.optional()
			.describe(
				'Client membership instance id. Required when the Membership custom feature is enabled and the service can be booked only with a membership (error "Membership is required"), unless skip_membership is set.',
			),
		count: z
			.number()
			.int()
			.optional()
			.describe(
				'Group booking count. You can use either count or recurring_settings',
			),
		additional_fields: z
			.array(bookingAdditionalFieldValueInput)
			.nullish()
			.describe('Array of additional fields values.'),
		batch_id: id.optional().describe('Multiple/group booking batch'),
		client_time_offset: z
			.number()
			.int()
			.nullish()
			.describe(
				'Client time offset in minutes (difference between client and company time), stored on booking',
			),
		client_timezone: z
			.string()
			.nullish()
			.describe(
				'Client timezone stored on booking (when client timezone was set on booking)',
			),
		end_datetime: moment
			.nullish()
			.describe('Date and time in format YYYY-MM-DD HH:MM:SS'),
		location_id: id.nullish().describe('Location id'),
		category_id: id.nullish().describe('Category id'),
		client_id: id.nullish().describe('Client id'),
		is_sequential: z
			.boolean()
			.nullish()
			.describe(
				'Whether this booking belongs to a sequential (consecutive-services) batch',
			),
		provider: readOnly.describe('Read only: it is not sent'),
		service: readOnly.describe('Read only: it is not sent'),
		client: readOnly.describe('Read only: it is not sent'),
		status: readOnly.describe('Read only: it is not sent'),
		membership_id: readOnly.describe('Read only: it is not sent'),
		invoice_id: readOnly.describe('Read only: it is not sent'),
		invoice_status: readOnly.describe('Read only: it is not sent'),
		invoice_payment_received: readOnly.describe('Read only: it is not sent'),
		invoice_number: readOnly.describe('Read only: it is not sent'),
		invoice_datetime: readOnly.describe('Read only: it is not sent'),
		invoice_payment_processor: readOnly.describe('Read only: it is not sent'),
		ticket_code: readOnly.describe('Read only: it is not sent'),
		ticket_validation_datetime: readOnly.describe('Read only: it is not sent'),
		ticket_is_used: readOnly.describe('Read only: it is not sent'),
		testing_status: readOnly.describe('Read only: it is not sent'),
		category: readOnly.describe('Read only: it is not sent'),
		location: readOnly.describe('Read only: it is not sent'),
		can_be_edited: readOnly.describe('Read only: it is not sent'),
		can_be_canceled: readOnly.describe('Read only: it is not sent'),
		code: readOnly.describe('Read only: it is not sent'),
		is_confirmed: readOnly.describe('Read only: it is not sent'),
		client_start_datetime: readOnly.describe('Read only: it is not sent'),
		client_end_datetime: readOnly.describe('Read only: it is not sent'),
		record_date: readOnly.describe('Read only: it is not sent'),
		duration: readOnly.describe('Read only: it is not sent'),
		log: readOnly.describe('Read only: it is not sent'),
		products: readOnly.describe('Read only: it is not sent'),
		attributes: readOnly.describe('Read only: it is not sent'),
		invoice: readOnly.describe('Read only: it is not sent'),
		membership: readOnly.describe('Read only: it is not sent'),
		user_status: readOnly.describe('Read only: it is not sent'),
		comment: readOnly.describe('Read only: it is not sent'),
		resources: readOnly.describe('Read only: it is not sent'),
	}),
	'bookings.cancel': z.strictObject({ id: segment.describe('Booking id') }),
	'bookings.approve': z.strictObject({ id: segment.describe('Booking id') }),
	'bookings.decline': z.strictObject({ id: segment.describe('Booking id') }),
	'bookings.setStatus': z.strictObject({
		id: segment.describe('Booking id'),
		status_id: id.describe('Status id'),
	}),
	'bookings.getLinks': z.strictObject({ id: segment.describe('Booking id') }),
	'bookings.setComment': z.strictObject({
		id: segment.describe('Booking id'),
		comment: z.string().describe('Booking comment'),
	}),
	'bookings.getHostMeetingLink': z.strictObject({
		id: segment.describe('Booking id'),
	}),
	'bookings.getMeetingLink': z.strictObject({
		id: segment.describe('Booking id'),
	}),
	'schedule.listDays': z.strictObject({
		service_id: id.describe('Selected service id'),
		provider_id: id.describe('Selected provider id'),
		date_from: day.describe('Date from (YYYY-MM-DD format)'),
		date_to: day.describe('Date to (YYYY-MM-DD format)'),
	}),
	'schedule.listSlots': z.strictObject({
		service_id: id.describe('Selected service id'),
		provider_id: id.describe('Selected provider id'),
		date: day.describe('Selected date (YYYY-MM-DD format)'),
	}),
	'schedule.listAvailableSlots': z.strictObject({
		service_id: id.describe('Selected service id'),
		provider_id: id.describe('Selected provider id'),
		date: day.describe('Selected date (YYYY-MM-DD format)'),
		count: z.number().int().describe('Group booking count'),
		products: z
			.array(id)
			.optional()
			.describe('Ids of the chosen products and add-ons'),
	}),
	'schedule.getFirstAvailableSlot': z.strictObject({
		service_id: id.describe('Selected service id'),
		provider_id: id.describe('Selected provider id'),
		date: day.describe('Selected date (YYYY-MM-DD format)'),
		count: z.number().int().describe('Group booking count'),
	}),
	'schedule.getEndTime': z.strictObject({
		service_id: id.describe('Selected service id'),
		provider_id: id.describe('Selected provider id'),
		start_datetime: moment.describe('Selected start date and time'),
		products: z
			.array(id)
			.optional()
			.describe('Ids of the chosen products and add-ons'),
	}),
	'schedule.listTimeline': z.strictObject({
		service_id: id.describe('Selected service id'),
		date_from: day.describe('Date from (YYYY-MM-DD format)'),
		date_to: day.describe(
			'Date to (YYYY-MM-DD format), max 45 days after date_from',
		),
		provider_id: id.optional().describe('Selected provider id'),
		count: z
			.number()
			.int()
			.optional()
			.describe('Group bookings count, default 1'),
		with_available_slots: z
			.boolean()
			.optional()
			.describe(
				'To calculate available slots count (Display Remaining Spaces custom feature required)',
			),
		booking_id: id
			.optional()
			.describe('Booking id to exclude from busy slots (edit booking case)'),
		product_ids: z
			.array(id)
			.optional()
			.describe('Array of selected products/service addons ids'),
		skip_min_max_restriction: z
			.boolean()
			.optional()
			.describe(
				"Ignore the company's minimum time before booking and maximum booking period. Without it the same booking window as on the booking page applies",
			),
	}),
	'calendar.get': z.strictObject({
		page: z.number().int().optional().describe('Page in list'),
		on_page: z.number().int().optional().describe('Items per page'),
		mode: z
			.enum(['day', 'week', 'provider', 'service'])
			.optional()
			.describe("Mode. can be enum['day','week','provider','service']"),
		upcoming_only: z
			.boolean()
			.optional()
			.describe('Return upcoming bookings only'),
		status: z
			.enum(['confirmed', 'confirmed_pending', 'pending', 'canceled'])
			.optional()
			.describe(
				"Booking status. can be enum['confirmed','confirmed_pending','pending','canceled']",
			),
		services: z
			.array(id)
			.optional()
			.describe('Array of service ids to filter by services'),
		providers: z
			.array(id)
			.optional()
			.describe('Array of provider ids to filter by providers'),
		client_id: id.optional().describe('Client id to filter by'),
		date_from: day
			.optional()
			.describe('Filter by date from (YYYY-MM-DD format)'),
		date_to: day.optional().describe('Filter by date to (YYYY-MM-DD format)'),
		search: z
			.string()
			.optional()
			.describe('Search string (by code, client data)'),
	}),
	'reports.create': z.strictObject({
		export_columns: map
			.optional()
			.describe('Export_columns object with columns to export'),
		order_direction: z.string().optional().describe('Asc or desc'),
		order_field: z.string().optional().describe('Field to order by'),
		filter: detailedReportFilterInput.describe('Filter object'),
	}),
	'reports.get': z.strictObject({ id: segment.describe('Report id') }),
	'bookings.setTestResult': z.strictObject({
		id: segment.describe('Booking id'),
		status: z
			.enum(['positive', 'negative', 'inconclusive'])
			.describe('The result'),
	}),
	'clients.list': z.strictObject({
		page: z.number().int().optional().describe('Page in list'),
		on_page: z.number().int().optional().describe('Items per page'),
		search: z.string().optional().describe('Search string'),
	}),
	'clients.create': z.strictObject({
		name: z.string().describe('Client name'),
		email: z.string().optional().describe('Client email'),
		phone: z.string().optional().describe('Client phone'),
		address1: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client address fields These fields related to Client login custom feature and can be null.',
			),
		address2: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client address fields These fields related to Client login custom feature and can be null.',
			),
		city: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client city These fields related to Client login custom feature and can be null.',
			),
		zip: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client zip code These fields related to Client login custom feature and can be null.',
			),
		country_id: id
			.nullable()
			.optional()
			.describe(
				'Client country id These fields related to Client login custom feature and can be null.',
			),
		state_id: id
			.nullable()
			.optional()
			.describe(
				'Client state id These fields related to Client login custom feature and can be null.',
			),
	}),
	'clients.get': z.strictObject({ id: segment.describe('Client id') }),
	'clients.update': z.strictObject({
		id: segment.describe('Client id'),
		name: z.string().nullish().describe('Client name'),
		email: z.string().nullish().describe('Client email'),
		phone: z.string().nullish().describe('Client phone'),
		address1: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client address fields These fields related to Client login custom feature and can be null.',
			),
		address2: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client address fields These fields related to Client login custom feature and can be null.',
			),
		city: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client city These fields related to Client login custom feature and can be null.',
			),
		zip: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Client zip code These fields related to Client login custom feature and can be null.',
			),
		country_id: id
			.nullable()
			.optional()
			.describe(
				'Client country id These fields related to Client login custom feature and can be null.',
			),
		state_id: id
			.nullable()
			.optional()
			.describe(
				'Client state id These fields related to Client login custom feature and can be null.',
			),
		can_be_edited: readOnly.describe('Read only: it is not sent'),
		is_deleted: readOnly.describe('Read only: it is not sent'),
		email_promo_subscribed: readOnly.describe('Read only: it is not sent'),
		sms_promo_subscribed: readOnly.describe('Read only: it is not sent'),
	}),
	'clients.delete': z.strictObject({ id: segment.describe('Client id') }),
	'clients.block': z.strictObject({ id: segment.describe('Client id') }),
	'clients.unblock': z.strictObject({ id: segment.describe('Client id') }),
	'clients.listMemberships': z.strictObject({
		page: z.number().int().optional().describe('Page in list'),
		on_page: z.number().int().optional().describe('Items per page'),
		client_id: id.optional().describe('Client id'),
		service_id: id.optional().describe('Service id'),
		service_start_date: day
			.optional()
			.describe(
				'Booking start date to filter actual memberships only (YYYY-MM-DD format)',
			),
		count: z.number().int().optional().describe('Group bookings count'),
		active_only: z.boolean().optional().describe('Active memberships only'),
		search: z.string().optional().describe('Search string'),
	}),
	'clients.listFields': z.strictObject({}),
	'clients.getFields': z.strictObject({ id: segment.describe('Client id') }),
	'clients.setFields': z.strictObject({
		id: segment.describe('Client id'),
		fields: z
			.array(clientEditFieldValueInput)
			.min(1)
			.describe('Array of fields with values'),
	}),
	'clients.createWithFields': z.strictObject({
		fields: z
			.array(clientEditFieldValueInput)
			.describe('Array of fields with values'),
	}),
	'services.list': z.strictObject({
		search: z.string().optional().describe('Search string'),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'services.create': z.strictObject({
		name: z.string().describe('Service name'),
		description: z.string().optional().describe('Service description'),
		duration: z.number().int().describe('Service duration'),
		providers: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Provider IDs that can perform this service. null means "leave existing connections untouched" (patch semantic on update); [] clears all, which in SimplyBook.me effectively means "any provider can perform it".',
			),
	}),
	'services.get': z.strictObject({ id: segment.describe('Service id') }),
	'services.update': z.strictObject({
		id: segment.describe('Service id'),
		name: z.string().nullish().describe('Service name'),
		description: z.string().nullish().describe('Service description'),
		price: z
			.number()
			.nullish()
			.describe(
				'Service price in company currency You can set only if accept payments custom feature is enabled.',
			),
		deposit_price: z
			.number()
			.nullish()
			.describe(
				'Deposit price in company currency You can set only if accept payments and deposit custom features are enabled.',
			),
		tax_id: id
			.nullish()
			.describe(
				'Tax ID You can set only if accept payments custom feature is enabled.',
			),
		duration: z.number().int().nullish().describe('Service duration'),
		is_visible: z.boolean().nullish().describe('Visibility status'),
		providers: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Provider IDs that can perform this service. null means "leave existing connections untouched" (patch semantic on update); [] clears all, which in SimplyBook.me effectively means "any provider can perform it".',
			),
		currency: readOnly.describe('Read only: it is not sent'),
		tax: readOnly.describe('Read only: it is not sent'),
		buffer_time_after: readOnly.describe('Read only: it is not sent'),
		recurring_settings: readOnly.describe('Read only: it is not sent'),
		memberships: readOnly.describe('Read only: it is not sent'),
		picture: readOnly.describe('Read only: it is not sent'),
		picture_preview: readOnly.describe('Read only: it is not sent'),
		is_active: readOnly.describe('Read only: it is not sent'),
		limit_booking: readOnly.describe('Read only: it is not sent'),
		min_group_booking: readOnly.describe('Read only: it is not sent'),
	}),
	'services.delete': z.strictObject({ id: segment.describe('Service id') }),
	'services.listProducts': z.strictObject({
		service_id: id.optional().describe('Service id'),
		type: z
			.enum(['product', 'attribute'])
			.optional()
			.describe("Type. can be enum['product','attribute']"),
	}),
	'services.listCategories': z.strictObject({
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'providers.list': z.strictObject({
		search: z.string().optional().describe('Search string'),
		service_id: id
			.optional()
			.describe(
				'Filter providers by service (only providers that can provide this service)',
			),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'providers.create': z.strictObject({
		name: z.string().describe('Provider name'),
		qty: z.number().int().optional().describe('Provider quantity'),
		email: z.string().optional().describe('Provider email'),
		description: z.string().optional().describe('Provider description'),
		phone: z.string().optional().describe('Provider phone'),
		color: z.string().optional().describe('Provider color'),
		services: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Service IDs the provider can perform. null means "leave existing connections untouched" (patch semantic on update); [] clears all.',
			),
	}),
	'providers.get': z.strictObject({ id: segment.describe('Provider id') }),
	'providers.update': z.strictObject({
		id: segment.describe('Provider id'),
		name: z.string().nullish().describe('Provider name'),
		qty: z.number().int().nullish().describe('Provider quantity'),
		email: z.string().nullish().describe('Provider email'),
		description: z.string().nullish().describe('Provider description'),
		phone: z.string().nullish().describe('Provider phone'),
		is_visible: z.boolean().nullish().describe('Provider visibility'),
		color: z.string().nullish().describe('Provider color'),
		services: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Service IDs the provider can perform. null means "leave existing connections untouched" (patch semantic on update); [] clears all.',
			),
		picture: readOnly.describe('Read only: it is not sent'),
		picture_preview: readOnly.describe('Read only: it is not sent'),
		is_active: readOnly.describe('Read only: it is not sent'),
	}),
	'providers.delete': z.strictObject({ id: segment.describe('Provider id') }),
	'locations.list': z.strictObject({
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'locations.create': z.strictObject({
		name: z.string().describe('Location name'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Location description'),
		providers: z
			.array(id)
			.optional()
			.describe('Location providers (list of ids)'),
		address1: z.string().nullable().optional().describe('Location address 1'),
		address2: z.string().nullable().optional().describe('Location address 2'),
		phone: z.string().nullable().optional().describe('Phone number'),
		city: z.string().nullable().optional().describe('Location city'),
		zip: z.string().nullable().optional().describe('Location zip code'),
		country_id: id
			.nullable()
			.optional()
			.describe(
				'Location country id. Must be an uppercase ISO 3166-1 alpha-2 code, e.g. "US". Lowercase input is normalized to uppercase.',
			),
		lat: z.number().optional().describe('Location latitude'),
		lng: z.number().optional().describe('Location longitude'),
	}),
	'locations.get': z.strictObject({ id: segment.describe('Location id') }),
	'locations.update': z.strictObject({
		id: segment.describe('Location id'),
		name: z.string().nullish().describe('Location name'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Location description'),
		providers: z
			.array(id)
			.nullish()
			.describe('Location providers (list of ids)'),
		address1: z.string().nullable().optional().describe('Location address 1'),
		address2: z.string().nullable().optional().describe('Location address 2'),
		phone: z.string().nullable().optional().describe('Phone number'),
		city: z.string().nullable().optional().describe('Location city'),
		zip: z.string().nullable().optional().describe('Location zip code'),
		country_id: id
			.nullable()
			.optional()
			.describe(
				'Location country id. Must be an uppercase ISO 3166-1 alpha-2 code, e.g. "US". Lowercase input is normalized to uppercase.',
			),
		is_visible: z
			.boolean()
			.nullish()
			.describe('If location is visible on public side'),
		is_default: z
			.boolean()
			.nullish()
			.describe('If location is the default location for the company'),
		lat: z.number().nullish().describe('Location latitude'),
		lng: z.number().nullish().describe('Location longitude'),
		picture: readOnly.describe('Read only: it is not sent'),
		picture_preview: readOnly.describe('Read only: it is not sent'),
	}),
	'locations.delete': z.strictObject({ id: segment.describe('Location id') }),
	'bookings.listFields': z.strictObject({
		service_id: id.optional().describe('Return fields for this service'),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'products.list': z.strictObject({
		service_id: id
			.optional()
			.describe('Return products/attributes for selected service'),
		search: z.string().optional().describe('Search string'),
		type: z
			.enum(['product', 'attribute'])
			.optional()
			.describe("Product type. can be enum['product','attribute']"),
		visible_only: z.boolean().optional().describe('Visible products only'),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'products.get': z.strictObject({ id: segment.describe('Product id') }),
	'bookings.listStatuses': z.strictObject({}),
	'notes.list': z.strictObject({
		page: z.number().int().optional().describe('Page in list'),
		on_page: z.number().int().optional().describe('Items per page'),
		providers: z
			.array(id)
			.optional()
			.describe('Array of provider ids to filter by providers'),
		services: z
			.array(id)
			.optional()
			.describe('Array of service ids to filter by services'),
		types: z
			.array(z.number().int())
			.optional()
			.describe('Array of note type ids to filter by types'),
		search: z.string().optional().describe('Search string'),
		date_from: day.optional().describe('Date from (YYYY-MM-DD format)'),
		date_to: day.optional().describe('Date to (YYYY-MM-DD format)'),
	}),
	'notes.create': z.strictObject({
		provider_id: id.optional().describe('Provider id (optional)'),
		service_id: id.optional().describe('Service id (optional)'),
		start_date_time: moment.describe(
			'Date and time in format YYYY-MM-DD HH:MM:SS',
		),
		end_date_time: moment.describe(
			'Date and time in format YYYY-MM-DD HH:MM:SS',
		),
		note_type_id: id.optional().describe('Note type id'),
		note: z.string().describe('Note body'),
		mode: z
			.enum(['service', 'provider', 'all'])
			.optional()
			.describe('Note mode (service/provider/all)'),
	}),
	'notes.blockTime': z
		.strictObject({
			provider_id: id.optional().describe('Provider id (optional)'),
			service_id: id.optional().describe('Service id (optional)'),
			start_date_time: moment.describe(
				'Date and time in format YYYY-MM-DD HH:MM:SS',
			),
			end_date_time: moment.describe(
				'Date and time in format YYYY-MM-DD HH:MM:SS',
			),
			note_type_id: id.optional().describe('Note type id'),
			note: z.string().optional().describe('Note body'),
			mode: z
				.enum(['service', 'provider', 'all'])
				.describe('Note mode (service/provider/all)'),
		})
		.refine(
			(value) =>
				value.mode === 'all' || value[`${value.mode}_id`] !== undefined,
			'Give provider_id for mode provider, or service_id for mode service',
		),
	'notes.get': z.strictObject({ id: segment.describe('Note id') }),
	'notes.update': z.strictObject({
		id: segment.describe('Note id'),
		provider_id: id.nullish().describe('Provider id (optional)'),
		service_id: id.nullish().describe('Service id (optional)'),
		start_date_time: moment
			.nullish()
			.describe('Date and time in format YYYY-MM-DD HH:MM:SS'),
		end_date_time: moment
			.nullish()
			.describe('Date and time in format YYYY-MM-DD HH:MM:SS'),
		note_type_id: id.nullish().describe('Note type id'),
		note: z.string().nullish().describe('Note body'),
		mode: z
			.enum(['service', 'provider', 'all'])
			.nullish()
			.describe('Note mode (service/provider/all)'),
		time_blocked: z.boolean().nullish().describe('Time is blocked'),
		provider: readOnly.describe('Read only: it is not sent'),
		service: readOnly.describe('Read only: it is not sent'),
		note_type: readOnly.describe('Read only: it is not sent'),
	}),
	'notes.delete': z.strictObject({ id: segment.describe('Note id') }),
	'notes.listTypes': z.strictObject({}),
	'notes.getDefaultType': z.strictObject({}),
	'invoices.list': z.strictObject({
		page: z.number().int().optional().describe('Page in list'),
		on_page: z.number().int().optional().describe('Items per page'),
		client_id: id.optional().describe('Client id'),
		datetime_from: day
			.optional()
			.describe('Order/invoice date and time from (YYYY-MM-DD format)'),
		datetime_to: day
			.optional()
			.describe('Order/invoice date and time to (YYYY-MM-DD format)'),
		status: z.string().optional().describe('Order/invoice status'),
		booking_code: z.string().optional().describe('Filter by booking code'),
	}),
	'invoices.get': z.strictObject({ id: segment.describe('Invoice id') }),
	'invoices.getLink': z.strictObject({ id: segment.describe('Invoice id') }),
	'invoices.acceptPayment': z.strictObject({
		id: segment.describe('Invoice id'),
		payment_processor: z.string().describe('Payment processor'),
	}),
	'invoices.getPaymentLink': z.strictObject({
		id: segment.describe('Invoice id'),
	}),
	'invoices.sendPaymentLink': z.strictObject({
		id: segment.describe('Invoice id'),
		type: z.enum(['email', 'sms']).describe('Message type. can be email/sms'),
	}),
	'invoices.applyPromoCode': z.strictObject({
		id: segment.describe('Invoice id'),
		code: z.string().describe('Promo code'),
	}),
	'invoices.removePromoCode': z.strictObject({
		id: segment.describe('Invoice id'),
		instanceId: segment.describe(
			'Id of the applied code, from promotion_instances of invoices.get',
		),
	}),
	'invoices.addTip': z
		.strictObject({
			id: segment.describe('Invoice id'),
			percent: z.number().int().optional().describe('Tip percent'),
			amount: z.number().optional().describe('Tip amount'),
		})
		.refine(
			(value) => (value.percent === undefined) !== (value.amount === undefined),
			'Give percent or amount, not both',
		),
	'invoices.removeTip': z.strictObject({ id: segment.describe('Invoice id') }),
	'invoices.chargeTerminal': z.strictObject({
		id: segment.describe('Invoice id'),
		paymentSystem: z.string().describe('Payment system'),
		readerId: id.describe('Reader id'),
	}),
	'invoices.listTerminalReaders': z.strictObject({}),
	'invoices.applyPackage': z.strictObject({
		id: segment.describe('Invoice id'),
		package_instance_id: id.describe('Package instance id'),
	}),
	'invoices.removePackage': z.strictObject({
		id: segment.describe('Invoice id'),
		instanceId: segment.describe(
			'Id of the applied package, from package_instances of invoices.get',
		),
	}),
	'clients.listPaymentMethods': z.strictObject({
		id: segment.describe('Client id'),
	}),
	'tickets.get': z.strictObject({
		code: segment.describe('Ticket code, the ticket_code of a booking'),
	}),
	'tickets.checkIn': z.strictObject({
		code: segment.describe('Ticket code, the ticket_code of a booking'),
	}),
	'promotions.list': z.strictObject({
		service_id: id.optional().describe('Filter by service'),
		visible_only: z.boolean().optional().describe('Visible only promotions'),
		promotion_type: z
			.enum(['gift_card', 'discount'])
			.optional()
			.describe("Promotion type. can be enum['gift_card','discount']"),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'promotions.listGiftCards': z.strictObject({
		purchased_by_client_id: id
			.optional()
			.describe('Filter by client who purchased gift card'),
		used_by_client_id: id
			.optional()
			.describe('Filter by client who used gift card'),
		service_id: id.optional().describe('Filter by service'),
		user_id: id.optional().describe('User who issued gift card'),
		duration: z.number().int().optional().describe('Duration'),
		duration_type: z.string().optional().describe('Duration type'),
		price_from: z.number().optional().describe('Gift card price from'),
		price_to: z.number().optional().describe('Gift card price to'),
		status: z
			.enum(['outdated', 'used', 'disabled', 'valid'])
			.optional()
			.describe(
				"Filter by status. can be enum['outdated','used','disabled','valid']",
			),
		expired_date_from: day
			.optional()
			.describe('Expired date from (YYYY-MM-DD format)'),
		expired_date_to: day
			.optional()
			.describe('Expired date to (YYYY-MM-DD format)'),
		start_date_from: day
			.optional()
			.describe('Start date from (YYYY-MM-DD format)'),
		start_date_to: day.optional().describe('Start date to (YYYY-MM-DD format)'),
		discount_from: z.number().optional().describe('Discount from'),
		discount_to: z.number().optional().describe('Discount to'),
		used_amount_from: z.number().optional().describe('Used amount from'),
		used_amount_to: z.number().optional().describe('Used amount to'),
		code: z.string().optional().describe('Filter by code'),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'promotions.listCoupons': z.strictObject({
		used_by_client_id: id
			.optional()
			.describe('Filter by client who used coupon'),
		service_id: id.optional().describe('Filter by service'),
		user_id: id.optional().describe('User who issued coupon'),
		duration: z.number().int().optional().describe('Duration'),
		duration_type: z.string().optional().describe('Duration type'),
		status: z
			.enum(['outdated', 'used', 'disabled', 'valid'])
			.optional()
			.describe(
				"Filter by status. can be enum['outdated','used','disabled','valid']",
			),
		expired_date_from: day
			.optional()
			.describe('Expired date from (YYYY-MM-DD format)'),
		expired_date_to: day
			.optional()
			.describe('Expired date to (YYYY-MM-DD format)'),
		start_date_from: day
			.optional()
			.describe('Start date from (YYYY-MM-DD format)'),
		start_date_to: day.optional().describe('Start date to (YYYY-MM-DD format)'),
		discount_from: z.number().optional().describe('Discount from'),
		discount_to: z.number().optional().describe('Discount to'),
		code: z.string().optional().describe('Filter by code'),
		page: z
			.number()
			.int()
			.optional()
			.describe('Page number, starting from 1 (default 1)'),
		on_page: z
			.number()
			.int()
			.optional()
			.describe('Items per page (max 100, bigger values are reduced to 100)'),
	}),
	'promotions.issueGiftCards': z
		.strictObject({
			promotion_id: id.describe('Gift card id'),
			start_date: day.describe('Date in format YYYY-MM-DD'),
			personalized: z
				.boolean()
				.describe('Gift card type personalized/non-personalized'),
			send_email: z
				.boolean()
				.nullable()
				.optional()
				.describe('Send email (for personalized cards only)'),
			send_sms: z
				.boolean()
				.nullable()
				.optional()
				.describe('Send sms (for personalized cards only)'),
			email_subject: z
				.string()
				.nullable()
				.optional()
				.describe('Email subject (for personalized cards only)'),
			email_body: z
				.string()
				.nullable()
				.optional()
				.describe('Email body (for personalized cards only)'),
			sms_body: z
				.string()
				.nullable()
				.optional()
				.describe('SMS body (for personalized cards only)'),
			clients: z
				.array(id)
				.optional()
				.describe('Client ids (for personalized cards only)'),
			count: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Count of non-personalized gift cards'),
		})
		.refine(
			(value) =>
				value.personalized
					? Boolean(value.clients?.length)
					: Boolean(value.count),
			'A personalized card needs clients, any other card needs count',
		),
	'memberships.assign': z.strictObject({
		membership_id: id.describe('Membership id.'),
		clients: z.array(id).min(1).describe('Client ids'),
		period_start: day.describe('Date in format YYYY-MM-DD'),
		is_invoice_needed: z.boolean().optional().describe('Generate an invoice'),
		payment_processor: z.string().nullable().optional().describe('Paid via'),
		auto_confirm_prolonging: z
			.boolean()
			.optional()
			.describe('Membership auto prolonging'),
		repeat_count: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Number of times to prolong'),
	}),
	'memberships.cancel': z.strictObject({
		id: segment.describe(
			'Id of the membership of a client, from clients.listMemberships',
		),
	}),
	'company.getPlan': z.strictObject({}),
	'company.getStatistics': z.strictObject({}),
	'webhooks.list': z.strictObject({
		is_active: z
			.boolean()
			.optional()
			.describe(
				'Filter by active status (0 or 1); when omitted, only active (1) subscriptions are returned',
			),
	}),
	'webhooks.create': z.strictObject({
		url: z
			.string()
			.describe('Webhook url, must be a valid absolute URL (http/https)'),
		event: z
			.enum([
				'cancel_booking',
				'change_booking',
				'new_booking',
				'new_invoice',
				'new_offer',
				'new_client',
				'change_client',
				'delete_client',
			])
			.describe('The one event this webhook gets'),
	}),
	'webhooks.delete': z.strictObject({ id: segment.describe('Webhook id') }),
	'company.listFeatures': z.strictObject({}),
};

export const simplybookEndpointOutputSchemas = {
	'company.get': adminCompanyInfoReply,
	'company.getSettings': adminCompanyConfigReply,
	'bookings.list': z.looseObject({
		data: z.array(adminReportBookingReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'bookings.create': bookingResultReply,
	'bookings.get': z.looseObject({
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		client: z.union([clientReply, z.array(open)]).nullish(),
		status: text.nullish(),
		membership_id: text.nullish(),
		invoice_id: text.nullish(),
		invoice_status: text.nullish(),
		invoice_payment_received: flag.nullish(),
		invoice_number: text.nullish(),
		invoice_datetime: text.nullish(),
		invoice_payment_processor: text.nullish(),
		ticket_code: text.nullish(),
		ticket_validation_datetime: text.nullish(),
		ticket_is_used: flag.nullish(),
		testing_status: text.nullish(),
		user_status_id: text.nullish(),
		category_id: text.nullish(),
		location_id: text.nullish(),
		category: z.union([categoryReply, z.array(open)]).nullish(),
		location: z.union([locationReply, z.array(open)]).nullish(),
		can_be_edited: flag.nullish(),
		can_be_canceled: flag.nullish(),
		id: text,
		code: text.nullish(),
		is_confirmed: flag.nullish(),
		client_time_offset: count.nullish(),
		client_timezone: text.nullish(),
		client_start_datetime: text.nullish(),
		client_end_datetime: text.nullish(),
		start_datetime: text.nullish(),
		end_datetime: text.nullish(),
		record_date: text.nullish(),
		service_id: text.nullish(),
		provider_id: text.nullish(),
		client_id: text.nullish(),
		duration: count.nullish(),
		is_sequential: flag.nullish(),
		log: z.array(bookingLogReply).nullish(),
		additional_fields: z.array(bookingAdditionalFieldValueReply).nullish(),
		products: z.array(bookingDetailedProductQtyReply).nullish(),
		attributes: z.array(bookingDetailedProductQtyReply).nullish(),
		invoice: z.union([adminInvoiceReply, z.array(open)]).nullish(),
		membership: z
			.union([clientMembershipPaymentReply, z.array(open)])
			.nullish(),
		user_status: z.union([statusReply, z.array(open)]).nullish(),
		comment: text.nullish(),
		resources: z.array(resourceReply).nullish(),
	}),
	'bookings.update': bookingResultReply,
	'bookings.cancel': z.looseObject({
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		client: z.union([clientReply, z.array(open)]).nullish(),
		status: text.nullish(),
		membership_id: text.nullish(),
		invoice_id: text.nullish(),
		invoice_status: text.nullish(),
		invoice_payment_received: flag.nullish(),
		invoice_number: text.nullish(),
		invoice_datetime: text.nullish(),
		invoice_payment_processor: text.nullish(),
		ticket_code: text.nullish(),
		ticket_validation_datetime: text.nullish(),
		ticket_is_used: flag.nullish(),
		testing_status: text.nullish(),
		user_status_id: text.nullish(),
		category_id: text.nullish(),
		location_id: text.nullish(),
		category: z.union([categoryReply, z.array(open)]).nullish(),
		location: z.union([locationReply, z.array(open)]).nullish(),
		can_be_edited: flag.nullish(),
		can_be_canceled: flag.nullish(),
		id: text,
		code: text.nullish(),
		is_confirmed: flag.nullish(),
		client_time_offset: count.nullish(),
		client_timezone: text.nullish(),
		client_start_datetime: text.nullish(),
		client_end_datetime: text.nullish(),
		start_datetime: text.nullish(),
		end_datetime: text.nullish(),
		record_date: text.nullish(),
		service_id: text.nullish(),
		provider_id: text.nullish(),
		client_id: text.nullish(),
		duration: count.nullish(),
		is_sequential: flag.nullish(),
		log: z.array(bookingLogReply).nullish(),
		additional_fields: z.array(bookingAdditionalFieldValueReply).nullish(),
		products: z.array(bookingDetailedProductQtyReply).nullish(),
		attributes: z.array(bookingDetailedProductQtyReply).nullish(),
		invoice: z.union([adminInvoiceReply, z.array(open)]).nullish(),
		membership: z
			.union([clientMembershipPaymentReply, z.array(open)])
			.nullish(),
		user_status: z.union([statusReply, z.array(open)]).nullish(),
		comment: text.nullish(),
		resources: z.array(resourceReply).nullish(),
	}),
	'bookings.approve': z.looseObject({
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		client: z.union([clientReply, z.array(open)]).nullish(),
		status: text.nullish(),
		membership_id: text.nullish(),
		invoice_id: text.nullish(),
		invoice_status: text.nullish(),
		invoice_payment_received: flag.nullish(),
		invoice_number: text.nullish(),
		invoice_datetime: text.nullish(),
		invoice_payment_processor: text.nullish(),
		ticket_code: text.nullish(),
		ticket_validation_datetime: text.nullish(),
		ticket_is_used: flag.nullish(),
		testing_status: text.nullish(),
		user_status_id: text.nullish(),
		category_id: text.nullish(),
		location_id: text.nullish(),
		category: z.union([categoryReply, z.array(open)]).nullish(),
		location: z.union([locationReply, z.array(open)]).nullish(),
		can_be_edited: flag.nullish(),
		can_be_canceled: flag.nullish(),
		id: text,
		code: text.nullish(),
		is_confirmed: flag.nullish(),
		client_time_offset: count.nullish(),
		client_timezone: text.nullish(),
		client_start_datetime: text.nullish(),
		client_end_datetime: text.nullish(),
		start_datetime: text.nullish(),
		end_datetime: text.nullish(),
		record_date: text.nullish(),
		service_id: text.nullish(),
		provider_id: text.nullish(),
		client_id: text.nullish(),
		duration: count.nullish(),
		is_sequential: flag.nullish(),
		log: z.array(bookingLogReply).nullish(),
		additional_fields: z.array(bookingAdditionalFieldValueReply).nullish(),
		products: z.array(bookingDetailedProductQtyReply).nullish(),
		attributes: z.array(bookingDetailedProductQtyReply).nullish(),
		invoice: z.union([adminInvoiceReply, z.array(open)]).nullish(),
		membership: z
			.union([clientMembershipPaymentReply, z.array(open)])
			.nullish(),
		user_status: z.union([statusReply, z.array(open)]).nullish(),
		comment: text.nullish(),
		resources: z.array(resourceReply).nullish(),
	}),
	'bookings.decline': z.looseObject({
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		client: z.union([clientReply, z.array(open)]).nullish(),
		status: text.nullish(),
		membership_id: text.nullish(),
		invoice_id: text.nullish(),
		invoice_status: text.nullish(),
		invoice_payment_received: flag.nullish(),
		invoice_number: text.nullish(),
		invoice_datetime: text.nullish(),
		invoice_payment_processor: text.nullish(),
		ticket_code: text.nullish(),
		ticket_validation_datetime: text.nullish(),
		ticket_is_used: flag.nullish(),
		testing_status: text.nullish(),
		user_status_id: text.nullish(),
		category_id: text.nullish(),
		location_id: text.nullish(),
		category: z.union([categoryReply, z.array(open)]).nullish(),
		location: z.union([locationReply, z.array(open)]).nullish(),
		can_be_edited: flag.nullish(),
		can_be_canceled: flag.nullish(),
		id: text,
		code: text.nullish(),
		is_confirmed: flag.nullish(),
		client_time_offset: count.nullish(),
		client_timezone: text.nullish(),
		client_start_datetime: text.nullish(),
		client_end_datetime: text.nullish(),
		start_datetime: text.nullish(),
		end_datetime: text.nullish(),
		record_date: text.nullish(),
		service_id: text.nullish(),
		provider_id: text.nullish(),
		client_id: text.nullish(),
		duration: count.nullish(),
		is_sequential: flag.nullish(),
		log: z.array(bookingLogReply).nullish(),
		additional_fields: z.array(bookingAdditionalFieldValueReply).nullish(),
		products: z.array(bookingDetailedProductQtyReply).nullish(),
		attributes: z.array(bookingDetailedProductQtyReply).nullish(),
		invoice: z.union([adminInvoiceReply, z.array(open)]).nullish(),
		membership: z
			.union([clientMembershipPaymentReply, z.array(open)])
			.nullish(),
		user_status: z.union([statusReply, z.array(open)]).nullish(),
		comment: text.nullish(),
		resources: z.array(resourceReply).nullish(),
	}),
	'bookings.setStatus': z.looseObject({
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		client: z.union([clientReply, z.array(open)]).nullish(),
		status: text.nullish(),
		membership_id: text.nullish(),
		invoice_id: text.nullish(),
		invoice_status: text.nullish(),
		invoice_payment_received: flag.nullish(),
		invoice_number: text.nullish(),
		invoice_datetime: text.nullish(),
		invoice_payment_processor: text.nullish(),
		ticket_code: text.nullish(),
		ticket_validation_datetime: text.nullish(),
		ticket_is_used: flag.nullish(),
		testing_status: text.nullish(),
		user_status_id: text.nullish(),
		category_id: text.nullish(),
		location_id: text.nullish(),
		category: z.union([categoryReply, z.array(open)]).nullish(),
		location: z.union([locationReply, z.array(open)]).nullish(),
		can_be_edited: flag.nullish(),
		can_be_canceled: flag.nullish(),
		id: text,
		code: text.nullish(),
		is_confirmed: flag.nullish(),
		client_time_offset: count.nullish(),
		client_timezone: text.nullish(),
		client_start_datetime: text.nullish(),
		client_end_datetime: text.nullish(),
		start_datetime: text.nullish(),
		end_datetime: text.nullish(),
		record_date: text.nullish(),
		service_id: text.nullish(),
		provider_id: text.nullish(),
		client_id: text.nullish(),
		duration: count.nullish(),
		is_sequential: flag.nullish(),
		log: z.array(bookingLogReply).nullish(),
		additional_fields: z.array(bookingAdditionalFieldValueReply).nullish(),
		products: z.array(bookingDetailedProductQtyReply).nullish(),
		attributes: z.array(bookingDetailedProductQtyReply).nullish(),
		invoice: z.union([adminInvoiceReply, z.array(open)]).nullish(),
		membership: z
			.union([clientMembershipPaymentReply, z.array(open)])
			.nullish(),
		user_status: z.union([statusReply, z.array(open)]).nullish(),
		comment: text.nullish(),
		resources: z.array(resourceReply).nullish(),
	}),
	'bookings.getLinks': adminBookingLinksReply,
	'bookings.setComment': z.looseObject({
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		client: z.union([clientReply, z.array(open)]).nullish(),
		status: text.nullish(),
		membership_id: text.nullish(),
		invoice_id: text.nullish(),
		invoice_status: text.nullish(),
		invoice_payment_received: flag.nullish(),
		invoice_number: text.nullish(),
		invoice_datetime: text.nullish(),
		invoice_payment_processor: text.nullish(),
		ticket_code: text.nullish(),
		ticket_validation_datetime: text.nullish(),
		ticket_is_used: flag.nullish(),
		testing_status: text.nullish(),
		user_status_id: text.nullish(),
		category_id: text.nullish(),
		location_id: text.nullish(),
		category: z.union([categoryReply, z.array(open)]).nullish(),
		location: z.union([locationReply, z.array(open)]).nullish(),
		can_be_edited: flag.nullish(),
		can_be_canceled: flag.nullish(),
		id: text,
		code: text.nullish(),
		is_confirmed: flag.nullish(),
		client_time_offset: count.nullish(),
		client_timezone: text.nullish(),
		client_start_datetime: text.nullish(),
		client_end_datetime: text.nullish(),
		start_datetime: text.nullish(),
		end_datetime: text.nullish(),
		record_date: text.nullish(),
		service_id: text.nullish(),
		provider_id: text.nullish(),
		client_id: text.nullish(),
		duration: count.nullish(),
		is_sequential: flag.nullish(),
		log: z.array(bookingLogReply).nullish(),
		additional_fields: z.array(bookingAdditionalFieldValueReply).nullish(),
		products: z.array(bookingDetailedProductQtyReply).nullish(),
		attributes: z.array(bookingDetailedProductQtyReply).nullish(),
		invoice: z.union([adminInvoiceReply, z.array(open)]).nullish(),
		membership: z
			.union([clientMembershipPaymentReply, z.array(open)])
			.nullish(),
		user_status: z.union([statusReply, z.array(open)]).nullish(),
		comment: text.nullish(),
		resources: z.array(resourceReply).nullish(),
	}),
	'bookings.getHostMeetingLink': z.string(),
	'bookings.getMeetingLink': z.string(),
	'schedule.listDays': z.array(workDayReply),
	'schedule.listSlots': z.array(timeSlotReply),
	'schedule.listAvailableSlots': z.array(timeSlotReply),
	'schedule.getFirstAvailableSlot': timeSlotReply.nullable(),
	'schedule.getEndTime': z.looseObject({
		id: text,
		date: text.nullish(),
		time: text.nullish(),
	}),
	'schedule.listTimeline': z.array(timelineSlotsDateReply),
	'calendar.get': z.looseObject({
		from: text.nullish(),
		to: text.nullish(),
		columns: z.array(calendarColumnReply),
	}),
	'reports.create': z.union([map, z.array(open)]),
	'reports.get': z.union([map, z.array(open)]),
	'bookings.setTestResult': z.null(),
	'clients.list': z.looseObject({
		data: z.array(adminClientReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'clients.create': z.looseObject({
		can_be_edited: flag.nullish(),
		is_deleted: flag.nullish(),
		email_promo_subscribed: flag.nullish(),
		sms_promo_subscribed: flag.nullish(),
		id: text,
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		state_id: text.nullish(),
	}),
	'clients.get': z.looseObject({
		can_be_edited: flag.nullish(),
		is_deleted: flag.nullish(),
		email_promo_subscribed: flag.nullish(),
		sms_promo_subscribed: flag.nullish(),
		id: text,
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		state_id: text.nullish(),
	}),
	'clients.update': z.looseObject({
		can_be_edited: flag.nullish(),
		is_deleted: flag.nullish(),
		email_promo_subscribed: flag.nullish(),
		sms_promo_subscribed: flag.nullish(),
		id: text,
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		state_id: text.nullish(),
	}),
	'clients.delete': z.null(),
	'clients.block': z.looseObject({
		can_be_edited: flag.nullish(),
		is_deleted: flag.nullish(),
		email_promo_subscribed: flag.nullish(),
		sms_promo_subscribed: flag.nullish(),
		id: text,
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		state_id: text.nullish(),
	}),
	'clients.unblock': z.looseObject({
		can_be_edited: flag.nullish(),
		is_deleted: flag.nullish(),
		email_promo_subscribed: flag.nullish(),
		sms_promo_subscribed: flag.nullish(),
		id: text,
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		state_id: text.nullish(),
	}),
	'clients.listMemberships': z.looseObject({
		data: z.array(adminClientMembershipPaymentReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'clients.listFields': z.array(clientFieldDetailsReply),
	'clients.getFields': z.looseObject({
		id: text.nullish(),
		fields: z.array(clientFieldValueReply),
	}),
	'clients.setFields': z.looseObject({
		id: text.nullish(),
		fields: z.array(clientFieldValueReply),
	}),
	'clients.createWithFields': z.looseObject({
		id: text,
		fields: z.array(clientFieldValueReply).nullish(),
	}),
	'services.list': z.looseObject({
		data: z.array(serviceReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'services.create': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		deposit_price: count.nullish(),
		tax_id: text.nullish(),
		tax: z.union([taxReply, z.array(open)]).nullish(),
		duration: count.nullish(),
		buffer_time_after: count.nullish(),
		recurring_settings: z
			.union([bookingRecurringSettingsReply, z.array(open)])
			.nullish(),
		memberships: z.array(count).nullish(),
		providers: z.array(text).nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		is_active: flag.nullish(),
		is_visible: flag.nullish(),
		limit_booking: count.nullish(),
		min_group_booking: count.nullish(),
	}),
	'services.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		deposit_price: count.nullish(),
		tax_id: text.nullish(),
		tax: z.union([taxReply, z.array(open)]).nullish(),
		duration: count.nullish(),
		buffer_time_after: count.nullish(),
		recurring_settings: z
			.union([bookingRecurringSettingsReply, z.array(open)])
			.nullish(),
		memberships: z.array(count).nullish(),
		providers: z.array(text).nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		is_active: flag.nullish(),
		is_visible: flag.nullish(),
		limit_booking: count.nullish(),
		min_group_booking: count.nullish(),
	}),
	'services.update': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		price: count.nullish(),
		currency: text.nullish(),
		deposit_price: count.nullish(),
		tax_id: text.nullish(),
		tax: z.union([taxReply, z.array(open)]).nullish(),
		duration: count.nullish(),
		buffer_time_after: count.nullish(),
		recurring_settings: z
			.union([bookingRecurringSettingsReply, z.array(open)])
			.nullish(),
		memberships: z.array(count).nullish(),
		providers: z.array(text).nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		is_active: flag.nullish(),
		is_visible: flag.nullish(),
		limit_booking: count.nullish(),
		min_group_booking: count.nullish(),
	}),
	'services.delete': z.null(),
	'services.listProducts': z.union([
		z.array(serviceProductReply),
		serviceProductReply,
	]),
	'services.listCategories': z.looseObject({
		data: z.array(categoryReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'providers.list': z.looseObject({
		data: z.array(providerReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'providers.create': z.looseObject({
		id: text,
		name: text.nullish(),
		qty: count.nullish(),
		email: text.nullish(),
		description: text.nullish(),
		phone: text.nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		color: text.nullish(),
		is_active: flag.nullish(),
		is_visible: flag.nullish(),
		services: z.array(text).nullish(),
	}),
	'providers.get': z.looseObject({
		id: text,
		name: text.nullish(),
		qty: count.nullish(),
		email: text.nullish(),
		description: text.nullish(),
		phone: text.nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		color: text.nullish(),
		is_active: flag.nullish(),
		is_visible: flag.nullish(),
		services: z.array(text).nullish(),
	}),
	'providers.update': z.looseObject({
		id: text,
		name: text.nullish(),
		qty: count.nullish(),
		email: text.nullish(),
		description: text.nullish(),
		phone: text.nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		color: text.nullish(),
		is_active: flag.nullish(),
		is_visible: flag.nullish(),
		services: z.array(text).nullish(),
	}),
	'providers.delete': z.null(),
	'locations.list': z.looseObject({
		data: z.array(locationReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'locations.create': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		providers: z.array(text).nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		phone: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		is_visible: flag.nullish(),
		is_default: flag.nullish(),
		lat: count.nullish(),
		lng: count.nullish(),
	}),
	'locations.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		providers: z.array(text).nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		phone: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		is_visible: flag.nullish(),
		is_default: flag.nullish(),
		lat: count.nullish(),
		lng: count.nullish(),
	}),
	'locations.update': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		picture: text.nullish(),
		picture_preview: text.nullish(),
		providers: z.array(text).nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		phone: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country_id: text.nullish(),
		is_visible: flag.nullish(),
		is_default: flag.nullish(),
		lat: count.nullish(),
		lng: count.nullish(),
	}),
	'locations.delete': z.null(),
	'bookings.listFields': z.looseObject({
		data: z.array(additionalFieldReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'products.list': z.looseObject({
		data: z.array(productReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'products.get': z.union([productReply, z.array(productReply)]),
	'bookings.listStatuses': z.array(statusReply),
	'notes.list': z.looseObject({
		data: z.array(calendarNoteReply2),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'notes.create': z.looseObject({
		id: text,
		provider_id: text.nullish(),
		service_id: text.nullish(),
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		start_date_time: text.nullish(),
		end_date_time: text.nullish(),
		note_type_id: text.nullish(),
		note_type: z.union([calendarNoteTypeReply, z.array(open)]).nullish(),
		note: text.nullish(),
		mode: text.nullish(),
		time_blocked: flag.nullish(),
	}),
	'notes.blockTime': z.looseObject({
		id: text,
		provider_id: text.nullish(),
		service_id: text.nullish(),
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		start_date_time: text.nullish(),
		end_date_time: text.nullish(),
		note_type_id: text.nullish(),
		note_type: z.union([calendarNoteTypeReply, z.array(open)]).nullish(),
		note: text.nullish(),
		mode: text.nullish(),
		time_blocked: flag.nullish(),
	}),
	'notes.get': z.looseObject({
		id: text,
		provider_id: text.nullish(),
		service_id: text.nullish(),
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		start_date_time: text.nullish(),
		end_date_time: text.nullish(),
		note_type_id: text.nullish(),
		note_type: z.union([calendarNoteTypeReply, z.array(open)]).nullish(),
		note: text.nullish(),
		mode: text.nullish(),
		time_blocked: flag.nullish(),
	}),
	'notes.update': z.looseObject({
		id: text,
		provider_id: text.nullish(),
		service_id: text.nullish(),
		provider: z.union([providerReply, z.array(open)]).nullish(),
		service: z.union([serviceReply, z.array(open)]).nullish(),
		start_date_time: text.nullish(),
		end_date_time: text.nullish(),
		note_type_id: text.nullish(),
		note_type: z.union([calendarNoteTypeReply, z.array(open)]).nullish(),
		note: text.nullish(),
		mode: text.nullish(),
		time_blocked: flag.nullish(),
	}),
	'notes.delete': z.null(),
	'notes.listTypes': z.array(calendarNoteTypeReply),
	'notes.getDefaultType': z.looseObject({
		id: text,
		name: text.nullish(),
		color: text.nullish(),
		is_default: flag.nullish(),
		position: count.nullish(),
	}),
	'invoices.list': z.looseObject({
		data: z.array(adminInvoiceReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'invoices.get': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.getLink': z.string(),
	'invoices.acceptPayment': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.getPaymentLink': open.nullable(),
	'invoices.sendPaymentLink': z.null(),
	'invoices.applyPromoCode': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.removePromoCode': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.addTip': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.removeTip': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.chargeTerminal': z.null(),
	'invoices.listTerminalReaders': z.array(open),
	'invoices.applyPackage': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'invoices.removePackage': z.looseObject({
		client: z.union([adminClientReply, z.array(open)]).nullish(),
		created_by_user_id: text.nullish(),
		created_by_user: z.union([userReply, z.array(open)]).nullish(),
		approved_by_user_id: text.nullish(),
		approved_by_user: z.union([userReply, z.array(open)]).nullish(),
		refunded_by_user_id: text.nullish(),
		refunded_by_user: z.union([userReply, z.array(open)]).nullish(),
		late_confirmation_issues: z.array(open).nullish(),
		id: text,
		number: text.nullish(),
		datetime: text.nullish(),
		due_datetime: text.nullish(),
		payment_datetime: text.nullish(),
		refund_datetime: text.nullish(),
		amount: count.nullish(),
		recurring_amount: count.nullish(),
		deposit: count.nullish(),
		rest_amount: count.nullish(),
		taxes: z.array(invoiceTaxReply).nullish(),
		discount: count.nullish(),
		currency: text.nullish(),
		client_id: text.nullish(),
		description: text.nullish(),
		payment_received: flag.nullish(),
		payment_processor: text.nullish(),
		lines: z.array(invoiceLineReply).nullish(),
		promotion_instances: z.array(promotionInstanceReply).nullish(),
		package_instances: z.array(packageInstanceReply).nullish(),
		status: text.nullish(),
		can_be_paid: flag.nullish(),
		support_recurring_payment: flag.nullish(),
		require_recurring_payment: flag.nullish(),
		recurring_profile_id: text.nullish(),
	}),
	'clients.listPaymentMethods': z.array(paymentMethodReply),
	'tickets.get': z.looseObject({
		booking: z.union([adminReportBookingReply, z.array(open)]).nullish(),
		check_in_allowed: flag.nullish(),
		processed: flag.nullish(),
		unavailable_check_in_reason: text.nullish(),
		check_in_date_time_from: text.nullish(),
		check_in_date_time_to: text.nullish(),
		id: text,
		created: text.nullish(),
		is_used: flag.nullish(),
		used_datetime: text.nullish(),
		code: text.nullish(),
		booking_id: text.nullish(),
		client_id: text.nullish(),
		template_id: text.nullish(),
		is_active: flag.nullish(),
	}),
	'tickets.checkIn': z.looseObject({
		booking: z.union([adminReportBookingReply, z.array(open)]).nullish(),
		check_in_allowed: flag.nullish(),
		processed: flag.nullish(),
		unavailable_check_in_reason: text.nullish(),
		check_in_date_time_from: text.nullish(),
		check_in_date_time_to: text.nullish(),
		id: text,
		created: text.nullish(),
		is_used: flag.nullish(),
		used_datetime: text.nullish(),
		code: text.nullish(),
		booking_id: text.nullish(),
		client_id: text.nullish(),
		template_id: text.nullish(),
		is_active: flag.nullish(),
	}),
	'promotions.list': z.looseObject({
		data: z.array(promotionReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'promotions.listGiftCards': z.looseObject({
		data: z.array(promotionInstanceReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'promotions.listCoupons': z.looseObject({
		data: z.array(promotionInstanceReply),
		metadata: z.union([adminListMetadataReply, z.array(open)]).nullish(),
	}),
	'promotions.issueGiftCards': z.array(promotionInstanceReply),
	'memberships.assign': z.null(),
	'memberships.cancel': z.null(),
	'company.getPlan': companyTariffReply,
	'company.getStatistics': statisticReply,
	'webhooks.list': z.array(webhookReply),
	'webhooks.create': z.looseObject({
		id: text,
		url: text.nullish(),
		event: text.nullish(),
		is_active: flag.nullish(),
	}),
	'webhooks.delete': z.null(),
	'company.listFeatures': z.union([z.array(open), map]),
};
