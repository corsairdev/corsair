import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z
	.union([z.string().min(1), z.number()])
	.refine((value) => Number(value) !== 0, 'There is no id 0');
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open.
const open = z.json();

const address = z
	.string()
	.refine(
		(value) => URL.parse(value)?.protocol === 'https:',
		'Use an https address',
	);
const clock = z
	.string()
	.regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24 hours, such as 16:00');

const addressModelInput = z.strictObject({
	city: z.string().optional(),
	country: z.string().optional(),
	is_default: z.boolean().optional(),
	postal_code: z.string().optional(),
	province: z.string().optional(),
	state: z.string().optional(),
	street1: z.string().optional(),
	street2: z.string().optional(),
	type: z.enum(['home', 'work', 'other']).nullable().optional(),
});
const emailAddressModelInput = z.strictObject({
	address: z.string().optional(),
	is_default: z.boolean().optional(),
	type: z.enum(['home', 'work', 'mobile', 'other']).nullable().optional(),
});
const phoneModelInput = z.strictObject({
	extension: z.string().optional(),
	is_default: z.boolean().nullable().optional(),
	number: z.string().optional(),
	type: z.enum(['home', 'work', 'mobile', 'other']).nullable().optional(),
});
const surchargeAmountModelInput = z.strictObject({
	amount: z
		.number()
		.optional()
		.describe(
			'The amount at this threshold. Always a positive value, with at most 2 decimal places and less than 10000000000000.',
		),
	threshold: z
		.number()
		.int()
		.optional()
		.describe(
			'The threshold value: nights for a LengthOfStayDiscount, days before arrival for a LastMinuteDiscount or an EarlyBirdDiscount. An EarlyBirdDiscount threshold is a whole number of 28-day months, at most 36 months (1008 days); a multiple of 30 and not of 28 is read as 30-day months and stored as the same number of 28-day months, so 90 is stored and returned as 84. Two tiers that convert to one value, such as 28 and 30, are refused.',
		),
});
const surchargeCommissionModelInput = z.strictObject({
	calculation: z
		.enum(['owner', 'none', 'all'])
		.optional()
		.describe('How the commission is calculated (Owner, None, All).'),
	owner_percent: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The owner commission percentage (0–100), with at most 2 decimal places. Only applies when Calculation is Owner.',
		),
});
const surchargeIncrementModelInput = z.strictObject({
	cap: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The maximum number of increments that will be charged (null = no cap). For example, 10 means at most 10 units are charged even if the booking has more.',
		),
	group_size: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The multiplier group number (minimum 1). When multiple surcharges share the same group number, they share a combined free allowance rather than each getting their own.',
		),
	included: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The number of free increments before the surcharge kicks in (minimum 0). For example, 2 means the first 2 guests/pets/etc. are free.',
		),
	type: z
		.enum(['guest', 'adult', 'child', 'pet'])
		.nullable()
		.optional()
		.describe(
			'The type of increment unit (Guest, Adult, Child, Pet). Determines which booking count drives the per-unit charge.',
		),
});
const entityCriteriaViewModelInput = z.strictObject({
	field: z
		.enum([
			'arrival_days_from_now',
			'departure_days_from_now',
			'nights',
			'guests',
			'adults',
			'children',
			'pets',
			'booked_date',
			'arrival_date',
			'departure_date',
			'arrival_day_of_week',
			'arrival_day_of_month',
			'arrival_month_of_year',
			'departure_day_of_week',
			'departure_day_of_month',
			'departure_month_of_year',
			'booked_day_of_week',
			'booked_day_of_month',
			'booked_month_of_year',
			'has_holiday',
			'season',
			'property',
			'listing_site',
			'tag',
			'arrival_gap',
			'departure_gap',
			'arrival_or_departure_gap',
			'email_address_status',
			'payment_status',
			'deposit_status',
			'security_deposit_status',
			'card_on_file_status',
			'payment_method_status',
			'renter_agreement_status',
			'travel_insurance_status',
			'pending_status',
			'inquiry_status',
			'has_comment',
			'inquiry_source',
			'has_phone_number',
			'received_time',
			'quote_status',
			'dates_held',
			'created_on_channel',
			'guest_review_status',
			'door_code_status',
			'is_early_check_in',
			'is_late_checkout',
			'surcharge',
			'discount',
			'is_repeat_guest',
			'booked_to_arrival_days',
			'booked_to_departure_days',
			'sentiment_status',
			'booking_type',
			'stay_date',
		])
		.optional()
		.describe(
			'The booking attribute the condition tests. Fields each surcharge type accepts: - complex: nights, guests, adults, children, pets, booked_date, arrival_date, departure_date, arrival_day_of_week, arrival_day_of_month, arrival_month_of_year, departure_day_of_week, departure_day_of_month, departure_month_of_year, booked_day_of_week, booked_day_of_month, booked_month_of_year, has_holiday, booked_to_arrival_days, booked_to_departure_days, booking_type. - rate_adjustment: arrival_date, arrival_month_of_year, booked_to_arrival_days, booking_type. - guest_fee, pet_fee, cleaning_fee, linen_fee, other_fee: booking_type. - length_of_stay_discount, last_minute_discount, early_bird_discount: arrival_date, arrival_month_of_year, booking_type. - audience_promotion: arrival_date, arrival_month_of_year, booked_to_arrival_days, booking_type, stay_date; with listing_site_ids [15] (Airbnb): stay_date.',
		),
	friendly_summary: z
		.string()
		.optional()
		.describe('A readable summary of the condition. Ignored in changes.'),
	operator: z
		.enum([
			'equal_to',
			'greater_than',
			'greater_than_or_equal_to',
			'less_than',
			'less_than_or_equal_to',
			'not_equal_to',
			'on',
			'after',
			'on_or_after',
			'before',
			'on_or_before',
			'not_on',
			'yes',
			'no',
			'between',
			'in_list',
			'in_entity_list',
			'not_in_entity_list',
			'intersect_entity_list',
			'not_intersect_entity_list',
			'standard',
			'early',
			'late',
			'new_guest',
			'repeat_guest',
		])
		.optional()
		.describe(
			'How the field is compared, such as on_or_after, between or not_in_entity_list. Each field accepts its own operators, listed on field.',
		),
	value: z
		.string()
		.optional()
		.describe('The value compared against, for fields that take one value.'),
	value_to: z
		.string()
		.optional()
		.describe('The upper bound when Operator is Between.'),
	values: z
		.array(z.string())
		.optional()
		.describe(
			"The condition's list of values, such as property IDs or status names like paid_in_full. A Stay Date entry carries its excluded nights here as yyyy-MM-dd dates. Creates and updates read this list for Stay Date and Booking Type. Booking Type takes guest or owner; a single selection can also be sent in value. Saved nights before today stay on the condition whether or not they are sent, and sent nights before today that it doesn't hold are dropped; the response lists the nights saved. A Stay Date entry needs at least one night. To remove the condition and all its nights, leave its entry out of criteria.",
		),
});
const attachmentEditModelInput = z.strictObject({
	caption: z.string().nullable().optional().describe('An optional caption.'),
	file_id: id.describe(
		'The Id of a file uploaded through files.upload with a matching entity_type.',
	),
});
const agreementViewModelReply = z.looseObject({
	id: text.nullish(),
	created_utc: text.nullish(),
	updated_utc: text.nullish(),
	active: flag.nullish(),
	body: text.nullish(),
	description: text.nullish(),
	name: text.nullish(),
});
const pageableListOfAgreementViewModelReply = z.looseObject({
	items: z.array(agreementViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const fileViewModelReply = z.looseObject({
	id: text.nullish(),
	caption: text.nullish(),
	content_type: text.nullish(),
	created_utc: text.nullish(),
	download_url: text.nullish(),
	entity_id: text.nullish(),
	entity_type: text.nullish(),
	name: text.nullish(),
	size_bytes: count.nullish(),
});
const pageableListOfFileViewModelReply = z.looseObject({
	items: z.array(fileViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const fieldValueModelReply = z.looseObject({
	code: text.nullish(),
	value: text.nullish(),
});
const bookingLeaseModelReply = z.looseObject({
	date: text.nullish(),
	name: text.nullish(),
	url: text.nullish(),
});
const bookingChargeModelReply = z.looseObject({
	amount: count.nullish(),
	category: text.nullish(),
	commission_amount: count.nullish(),
	description: text.nullish(),
	expense_id: text.nullish(),
	is_channel_managed: flag.nullish(),
	is_commission_all: flag.nullish(),
	is_expense_all: flag.nullish(),
	is_taxable: flag.nullish(),
	owner_amount: count.nullish(),
	owner_commission_percent: count.nullish(),
	position: count.nullish(),
	rate: count.nullish(),
	rate_is_percent: flag.nullish(),
	surcharge_id: text.nullish(),
	tax_id: text.nullish(),
	type: text.nullish(),
});
const bookingCleaningModelReply = z.looseObject({
	assigned_user_name: text.nullish(),
	due_utc: text.nullish(),
	resolved_utc: text.nullish(),
	started_utc: text.nullish(),
	status: text.nullish(),
	task_id: text.nullish(),
});
const bookingDoorCodeModelReply = z.looseObject({
	code: text.nullish(),
	lock_names: text.nullish(),
});
const guestPartialModelReply = z.looseObject({
	id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
});
const propertyPartialModelReply = z.looseObject({
	id: text.nullish(),
	external_name: text.nullish(),
	internal_code: text.nullish(),
	name: text.nullish(),
	public_url: text.nullish(),
});
const bookingTravelInsuranceModelReply = z.looseObject({
	can_purchase: flag.nullish(),
	is_purchased: flag.nullish(),
	purchase_url: text.nullish(),
});
const bookingViewModelReply = z.looseObject({
	id: text.nullish(),
	fields: z.array(fieldValueModelReply).nullish(),
	tags: z.array(text).nullish(),
	adults: count.nullish(),
	agreements: z.array(bookingLeaseModelReply).nullish(),
	arrival: text.nullish(),
	booked_utc: text.nullish(),
	canceled_utc: text.nullish(),
	cancellation_policy_description: text.nullish(),
	cancellation_policy_id: text.nullish(),
	charges: z.array(bookingChargeModelReply).nullish(),
	check_in: text.nullish(),
	check_in_end: text.nullish(),
	check_out: text.nullish(),
	children: count.nullish(),
	cleaning: bookingCleaningModelReply.nullish(),
	cleaning_date: text.nullish(),
	created_utc: text.nullish(),
	currency_code: text.nullish(),
	departure: text.nullish(),
	door_codes: z.array(bookingDoorCodeModelReply).nullish(),
	form_key: text.nullish(),
	guest: guestPartialModelReply.nullish(),
	guest_id: text.nullish(),
	infants: count.nullish(),
	is_block: flag.nullish(),
	listing_site: text.nullish(),
	listing_site_id: text.nullish(),
	notes: text.nullish(),
	owner_id: text.nullish(),
	pending_until_utc: text.nullish(),
	pets: count.nullish(),
	platform_email_address: text.nullish(),
	platform_phone_number: text.nullish(),
	platform_reservation_number: text.nullish(),
	property: propertyPartialModelReply.nullish(),
	property_id: text.nullish(),
	quote_id: text.nullish(),
	status: text.nullish(),
	suggested_door_code: text.nullish(),
	thread_ids: z.array(text).nullish(),
	title: text.nullish(),
	total_amount: count.nullish(),
	total_host_fees: count.nullish(),
	total_owed: count.nullish(),
	total_paid: count.nullish(),
	total_refunded: count.nullish(),
	travel_insurance: bookingTravelInsuranceModelReply.nullish(),
	type: text.nullish(),
	updated_utc: text.nullish(),
});
const pageableEnumerableOfBookingViewModelReply = z.looseObject({
	items: z.array(bookingViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const calendarDayRateModelReply = z.looseObject({
	amount: count.nullish(),
	is_spot_rate: flag.nullish(),
	rent: count.nullish(),
	season_id: text.nullish(),
});
const calendarDayRulesModelReply = z.looseObject({
	is_arrival_disallowed: flag.nullish(),
	is_departure_disallowed: flag.nullish(),
	is_gap_required: flag.nullish(),
	is_stay_disallowed: flag.nullish(),
	max_nights: count.nullish(),
	min_nights: count.nullish(),
});
const calendarDayModelReply = z.looseObject({
	booking_id: text.nullish(),
	date: text.nullish(),
	gap_type: text.nullish(),
	holiday_name: text.nullish(),
	is_arrival: flag.nullish(),
	is_departure: flag.nullish(),
	rate: calendarDayRateModelReply.nullish(),
	rules: calendarDayRulesModelReply.nullish(),
	status: text.nullish(),
});
const calendarPropertyModelReply = z.looseObject({
	currency_code: text.nullish(),
	days: z.array(calendarDayModelReply).nullish(),
	property_id: text.nullish(),
});
const pageableListOfCalendarPropertyModelReply = z.looseObject({
	items: z.array(calendarPropertyModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const addressModelReply = z.looseObject({
	id: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	is_default: flag.nullish(),
	postal_code: text.nullish(),
	province: text.nullish(),
	state: text.nullish(),
	street1: text.nullish(),
	street2: text.nullish(),
	type: text.nullish(),
});
const emailAddressModelReply = z.looseObject({
	id: text.nullish(),
	address: text.nullish(),
	is_default: flag.nullish(),
	type: text.nullish(),
});
const phoneModelReply = z.looseObject({
	id: text.nullish(),
	extension: text.nullish(),
	is_default: flag.nullish(),
	number: text.nullish(),
	type: text.nullish(),
});
const contactReply = z.looseObject({
	id: text.nullish(),
	fields: z.array(fieldValueModelReply).nullish(),
	tags: z.array(text).nullish(),
	addresses: z.array(addressModelReply).nullish(),
	company_name: text.nullish(),
	created_utc: text.nullish(),
	email_addresses: z.array(emailAddressModelReply).nullish(),
	first_name: text.nullish(),
	is_banned: flag.nullish(),
	is_channel_identity: flag.nullish(),
	is_owner: flag.nullish(),
	is_vendor: flag.nullish(),
	last_name: text.nullish(),
	notes: text.nullish(),
	opt_out_marketing_email: flag.nullish(),
	opt_out_marketing_sms: flag.nullish(),
	opt_out_transactional_sms: flag.nullish(),
	phones: z.array(phoneModelReply).nullish(),
	preferred_language: text.nullish(),
	updated_utc: text.nullish(),
});
const pageableEnumerableOfContactReply = z.looseObject({
	items: z.array(contactReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const depositAdjustmentViewModelReply = z.looseObject({
	amount: count.nullish(),
	description: text.nullish(),
});
const feePartialViewModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	booking_id: text.nullish(),
});
const depositTransactionPartialViewModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	booking_id: text.nullish(),
	type: text.nullish(),
});
const depositViewModelReply = z.looseObject({
	id: text.nullish(),
	adjustments: z.array(depositAdjustmentViewModelReply).nullish(),
	deposited_utc: text.nullish(),
	external_deposit_number: text.nullish(),
	external_status: text.nullish(),
	fees: z.array(feePartialViewModelReply).nullish(),
	processing_status: text.nullish(),
	processor: text.nullish(),
	total_adjustments: count.nullish(),
	total_deposited: count.nullish(),
	total_fees: count.nullish(),
	total_transactions: count.nullish(),
	transactions: z.array(depositTransactionPartialViewModelReply).nullish(),
});
const pageableEnumerableOfDepositViewModelReply = z.looseObject({
	items: z.array(depositViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const surchargeAmountModelReply = z.looseObject({
	amount: count.nullish(),
	threshold: count.nullish(),
});
const surchargeCommissionModelReply = z.looseObject({
	calculation: text.nullish(),
	owner_percent: count.nullish(),
});
const surchargeIncrementModelReply = z.looseObject({
	cap: count.nullish(),
	group_size: count.nullish(),
	included: count.nullish(),
	type: text.nullish(),
});
const discountViewModelReply = z.looseObject({
	id: text.nullish(),
	criteria: z
		.array(
			z.looseObject({
				field: text.nullish(),
				friendly_summary: text.nullish(),
				operator: text.nullish(),
				value: text.nullish(),
				value_to: text.nullish(),
				values: z.array(text).nullish(),
			}),
		)
		.nullish(),
	active: flag.nullish(),
	amount: count.nullish(),
	amount_multiplier: text.nullish(),
	amounts: z.array(surchargeAmountModelReply).nullish(),
	auto_generate_description: flag.nullish(),
	category: text.nullish(),
	commission: surchargeCommissionModelReply.nullish(),
	created_utc: text.nullish(),
	description: text.nullish(),
	expense_amount: count.nullish(),
	expense_calculation: text.nullish(),
	expense_category_id: text.nullish(),
	expense_date_type: text.nullish(),
	expense_description: text.nullish(),
	expense_vendor_contact_id: text.nullish(),
	explanation: text.nullish(),
	increment: surchargeIncrementModelReply.nullish(),
	is_applicable_to_rent_only: flag.nullish(),
	is_expense_pre_deduct_pm: flag.nullish(),
	is_percent: flag.nullish(),
	is_taxable: flag.nullish(),
	listing_site_ids: z.array(text).nullish(),
	listing_site_scope: text.nullish(),
	mode: text.nullish(),
	place_under_tax: flag.nullish(),
	position: count.nullish(),
	property_ids: z.array(text).nullish(),
	property_scope: text.nullish(),
	season_ids: z.array(text).nullish(),
	season_scope: text.nullish(),
	show_as_rent: flag.nullish(),
	type: text.nullish(),
	updated_utc: text.nullish(),
	discount_code: text.nullish(),
	is_discount_code_exclusive: flag.nullish(),
});
const pageableEnumerableOfDiscountViewModelReply = z.looseObject({
	items: z.array(discountViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const expenseCategoryViewModelReply = z.looseObject({
	id: text.nullish(),
	created_utc: text.nullish(),
	updated_utc: text.nullish(),
	active: flag.nullish(),
	is_system: flag.nullish(),
	name: text.nullish(),
	system_type: text.nullish(),
});
const pageableListOfExpenseCategoryViewModelReply = z.looseObject({
	items: z.array(expenseCategoryViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const expenseCategoryPartialViewModelReply = z.looseObject({
	id: text.nullish(),
	is_system: flag.nullish(),
	name: text.nullish(),
});
const contactPartialViewModelReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const expenseViewModelReply = z.looseObject({
	id: text.nullish(),
	created_utc: text.nullish(),
	updated_utc: text.nullish(),
	amount: count.nullish(),
	attachments: z.array(fileViewModelReply).nullish(),
	booking_id: text.nullish(),
	category: expenseCategoryPartialViewModelReply.nullish(),
	category_id: text.nullish(),
	date: text.nullish(),
	deleted_utc: text.nullish(),
	description: text.nullish(),
	is_pm_statement_excluded: flag.nullish(),
	is_pre_deduct_pm: flag.nullish(),
	owner_id: text.nullish(),
	pm_statement_excluded_utc: text.nullish(),
	property_id: text.nullish(),
	refund_of_expense_id: text.nullish(),
	refund_percent: count.nullish(),
	vendor: contactPartialViewModelReply.nullish(),
	vendor_id: text.nullish(),
	voided_utc: text.nullish(),
});
const pageableEnumerableOfExpenseViewModelReply = z.looseObject({
	items: z.array(expenseViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const feeViewModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	booking_id: text.nullish(),
	category: expenseCategoryPartialViewModelReply.nullish(),
	description: text.nullish(),
	payment_id: text.nullish(),
	refund_id: text.nullish(),
	security_deposit_id: text.nullish(),
});
const pageableEnumerableOfFeeViewModelReply = z.looseObject({
	items: z.array(feeViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const fieldDefinitionModelReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	full_code: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
});
const pageableListOfFieldDefinitionModelReply = z.looseObject({
	items: z.array(fieldDefinitionModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const fieldModelReply = z.looseObject({
	id: text.nullish(),
	entity_id: text.nullish(),
	entity_type: text.nullish(),
	field_definition_id: text.nullish(),
	value: text.nullish(),
});
const pageableListOfFieldModelReply = z.looseObject({
	items: z.array(fieldModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const inquiryModelReply = z.looseObject({
	id: text.nullish(),
	tags: z.array(text).nullish(),
	adults: count.nullish(),
	arrival: text.nullish(),
	check_in: text.nullish(),
	check_out: text.nullish(),
	children: count.nullish(),
	comments: text.nullish(),
	created_utc: text.nullish(),
	departure: text.nullish(),
	guest: guestPartialModelReply.nullish(),
	guest_id: text.nullish(),
	guests: count.nullish(),
	infants: count.nullish(),
	listing_site: text.nullish(),
	listing_site_id: text.nullish(),
	pets: count.nullish(),
	platform_email_address: text.nullish(),
	property_id: text.nullish(),
	received_utc: text.nullish(),
	thread_ids: z.array(text).nullish(),
	type: text.nullish(),
	updated_utc: text.nullish(),
});
const pageableEnumerableOfInquiryModelReply = z.looseObject({
	items: z.array(inquiryModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const listingSiteViewModelReply = z.looseObject({
	id: text.nullish(),
	active: flag.nullish(),
	domain: text.nullish(),
	name: text.nullish(),
});
const pageableListOfListingSiteViewModelReply = z.looseObject({
	items: z.array(listingSiteViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const amenityCallOutModelReply = z.looseObject({
	icon: text.nullish(),
	text: text.nullish(),
	title: text.nullish(),
});
const amenityCategoryModelReply = z.looseObject({
	amenities: z.array(amenityCallOutModelReply).nullish(),
	caption: text.nullish(),
	type: text.nullish(),
});
const bathroomModelReply = z.looseObject({
	description: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
});
const descriptionsModelReply = z.looseObject({
	accommodations_detail: text.nullish(),
	accommodations_summary: text.nullish(),
	description: text.nullish(),
	features_description: text.nullish(),
	getting_around: text.nullish(),
	getting_there: text.nullish(),
	guest_access: text.nullish(),
	headline: text.nullish(),
	location_description: text.nullish(),
	location_other_activities: text.nullish(),
	owner_listing_story: text.nullish(),
	rate_notes: text.nullish(),
	short_description: text.nullish(),
	unique_benefits: text.nullish(),
	why_purchased: text.nullish(),
	year_purchased: text.nullish(),
});
const imageFileModelReply = z.looseObject({
	caption: text.nullish(),
	cropped_url: text.nullish(),
	large_url: text.nullish(),
	original_url: text.nullish(),
	video_url: text.nullish(),
});
const roomModelReply = z.looseObject({
	description: text.nullish(),
	name: text.nullish(),
	total_beds: count.nullish(),
	type: text.nullish(),
});
const listingViewModelReply = z.looseObject({
	amenity_call_outs: z.array(amenityCallOutModelReply).nullish(),
	amenity_categories: z.array(amenityCategoryModelReply).nullish(),
	bathroom_count: count.nullish(),
	bathroom_full_count: count.nullish(),
	bathroom_half_count: count.nullish(),
	bathrooms: z.array(bathroomModelReply).nullish(),
	bedroom_count: count.nullish(),
	cancellation_policy: text.nullish(),
	check_in_instructions: text.nullish(),
	descriptions: descriptionsModelReply.nullish(),
	directions: text.nullish(),
	house_manual: text.nullish(),
	internet_info: text.nullish(),
	location_types: z.array(text).nullish(),
	nightly_rate_max: count.nullish(),
	nightly_rate_min: count.nullish(),
	occupancy_max: count.nullish(),
	occupancy_min: count.nullish(),
	photos: z.array(imageFileModelReply).nullish(),
	property_id: text.nullish(),
	property_space_type: text.nullish(),
	registration_date: text.nullish(),
	registration_number: text.nullish(),
	review_average: count.nullish(),
	review_count: count.nullish(),
	rooms: z.array(roomModelReply).nullish(),
	sleeps_in_beds_count: count.nullish(),
	sleeps_max: count.nullish(),
	sleeps_min: count.nullish(),
	wifi_network: text.nullish(),
	wifi_password: text.nullish(),
});
const pageableEnumerableOfListingViewModelReply = z.looseObject({
	items: z.array(listingViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const threadPartialModelReply = z.looseObject({
	id: text.nullish(),
	booking_id: text.nullish(),
	channel: text.nullish(),
	inquiry_id: text.nullish(),
	property_id: text.nullish(),
	quote_id: text.nullish(),
	type: text.nullish(),
});
const threadMessageViewModelReply = z.looseObject({
	id: text.nullish(),
	attachments: z.array(fileViewModelReply).nullish(),
	body: text.nullish(),
	date_utc: text.nullish(),
	from_contact_id: text.nullish(),
	from_role: text.nullish(),
	is_draft: flag.nullish(),
	removed_utc: text.nullish(),
	thread: threadPartialModelReply.nullish(),
	thread_id: text.nullish(),
});
const threadPagedMessageModelReply = z.looseObject({
	items: z.array(threadMessageViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	guest: guestPartialModelReply.nullish(),
	thread: threadPartialModelReply.nullish(),
});
const noteViewModelReply = z.looseObject({
	id: text.nullish(),
	created_utc: text.nullish(),
	updated_utc: text.nullish(),
	attachments: z.array(fileViewModelReply).nullish(),
	body: text.nullish(),
	entity_id: text.nullish(),
	entity_type: text.nullish(),
	is_pinned: flag.nullish(),
});
const pageableListOfNoteViewModelReply = z.looseObject({
	items: z.array(noteViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const ownerModelReply = z.looseObject({
	id: text.nullish(),
	fields: z.array(fieldValueModelReply).nullish(),
	tags: z.array(text).nullish(),
	active: flag.nullish(),
	address: addressModelReply.nullish(),
	address_id: text.nullish(),
	contact_id: text.nullish(),
	email_address: text.nullish(),
	last_owner_statement_id: text.nullish(),
	name: text.nullish(),
	notes: text.nullish(),
	phone: phoneModelReply.nullish(),
	phone_id: text.nullish(),
});
const pageableListOfOwnerModelReply = z.looseObject({
	items: z.array(ownerModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const transactionDepositPartialViewModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	deposit_id: text.nullish(),
	deposited_utc: text.nullish(),
});
const paymentViewModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	booking_id: text.nullish(),
	collected_utc: text.nullish(),
	deposits: z.array(transactionDepositPartialViewModelReply).nullish(),
	description: text.nullish(),
	is_deposited: flag.nullish(),
	total_fees: count.nullish(),
	type: text.nullish(),
});
const pageableEnumerableOfPaymentViewModelReply = z.looseObject({
	items: z.array(paymentViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const propertySourceAgreementModelReply = z.looseObject({
	agreement_id: text.nullish(),
	listing_site_id: text.nullish(),
});
const propertyRulesModelReply = z.looseObject({
	agreement_id: text.nullish(),
	agreement_listing_site_ids: z.array(text).nullish(),
	agreement_rule: text.nullish(),
	allowed_payment_mode: text.nullish(),
	arrival_days: text.nullish(),
	cancellation_policy_id: text.nullish(),
	contact_information_listing_site_ids: z.array(text).nullish(),
	contact_information_rule: text.nullish(),
	days_before_arrival_for_check: count.nullish(),
	days_before_arrival_for_custom: count.nullish(),
	departure_days: text.nullish(),
	first_payment_amount: count.nullish(),
	first_payment_rule: text.nullish(),
	max_days_before_arrival: count.nullish(),
	max_days_before_arrival_is_departure_blocked: flag.nullish(),
	max_disallow_gap_nights: count.nullish(),
	max_nights: count.nullish(),
	min_disallow_gap_nights: count.nullish(),
	min_gap_nights: count.nullish(),
	min_gap_nights_is_override: flag.nullish(),
	min_holiday_nights: count.nullish(),
	min_hours_before_arrival: count.nullish(),
	min_nights: count.nullish(),
	min_weekend_nights: count.nullish(),
	pending_action: text.nullish(),
	pending_for: text.nullish(),
	pending_hours_for_check: count.nullish(),
	pending_hours_for_credit_card: count.nullish(),
	pending_hours_for_custom: count.nullish(),
	quote_expiration_days: count.nullish(),
	require_confirmation_for_online_bookings: flag.nullish(),
	require_gap_nights: count.nullish(),
	second_payment_days: count.nullish(),
	second_payment_rule: text.nullish(),
	security_deposit_amount: count.nullish(),
	security_deposit_days: count.nullish(),
	security_deposit_listing_site_ids: z.array(text).nullish(),
	security_deposit_release_days: count.nullish(),
	security_deposit_release_remind_me: flag.nullish(),
	security_deposit_rule: text.nullish(),
	security_deposit_type: text.nullish(),
	send_payment_reminder: flag.nullish(),
	send_security_deposit_reminder: flag.nullish(),
	source_agreements: z.array(propertySourceAgreementModelReply).nullish(),
	travel_insurance_rule: text.nullish(),
	weekend_type: text.nullish(),
});
const propertyViewModelReply = z.looseObject({
	id: text.nullish(),
	fields: z.array(fieldValueModelReply).nullish(),
	tags: z.array(text).nullish(),
	active: flag.nullish(),
	address: addressModelReply.nullish(),
	bathrooms: count.nullish(),
	bathrooms_full: count.nullish(),
	bathrooms_half: count.nullish(),
	bedrooms: count.nullish(),
	check_in: text.nullish(),
	check_in_end: text.nullish(),
	check_out: text.nullish(),
	created_utc: text.nullish(),
	currency_code: text.nullish(),
	default_description_locale: text.nullish(),
	display_culture: text.nullish(),
	display_order: count.nullish(),
	external_display_order: count.nullish(),
	external_name: text.nullish(),
	internal_code: text.nullish(),
	is_snoozed: flag.nullish(),
	key: text.nullish(),
	latitude: count.nullish(),
	listing_numbers: z.record(z.string(), text).nullish(),
	living_area: count.nullish(),
	living_area_type: text.nullish(),
	longitude: count.nullish(),
	max_adults: count.nullish(),
	max_children: count.nullish(),
	max_guests: count.nullish(),
	max_pets: count.nullish(),
	name: text.nullish(),
	owner_id: text.nullish(),
	property_type: text.nullish(),
	public_url: text.nullish(),
	rules: propertyRulesModelReply.nullish(),
	thumbnail_url: text.nullish(),
	thumbnail_url_large: text.nullish(),
	thumbnail_url_medium: text.nullish(),
	time_zone: text.nullish(),
	updated_utc: text.nullish(),
});
const pageableListOfPropertyViewModelReply = z.looseObject({
	items: z.array(propertyViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const propertySearchViewModelReply = z.looseObject({
	external_name: text.nullish(),
	id: text.nullish(),
	key: text.nullish(),
	name: text.nullish(),
	rule_violations: z.array(text).nullish(),
});
const pageableListOfPropertySearchViewModelReply = z.looseObject({
	items: z.array(propertySearchViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const quoteChargeModelReply = z.looseObject({
	amount: count.nullish(),
	description: text.nullish(),
	is_channel_managed: flag.nullish(),
	is_taxable: flag.nullish(),
	position: count.nullish(),
	rate: count.nullish(),
	rate_is_percent: flag.nullish(),
	surcharge_id: text.nullish(),
	tax_id: text.nullish(),
	type: text.nullish(),
});
const quoteViewModelReply = z.looseObject({
	id: text.nullish(),
	tags: z.array(text).nullish(),
	adults: count.nullish(),
	arrival: text.nullish(),
	charges: z.array(quoteChargeModelReply).nullish(),
	check_in: text.nullish(),
	check_in_end: text.nullish(),
	check_out: text.nullish(),
	children: count.nullish(),
	created_utc: text.nullish(),
	departure: text.nullish(),
	expires_utc: text.nullish(),
	guest: guestPartialModelReply.nullish(),
	guest_id: text.nullish(),
	hold_dates: flag.nullish(),
	infants: count.nullish(),
	key: text.nullish(),
	listing_site: text.nullish(),
	listing_site_id: text.nullish(),
	notes: text.nullish(),
	payment_form: text.nullish(),
	pets: count.nullish(),
	platform_email_address: text.nullish(),
	property_id: text.nullish(),
	quoted_utc: text.nullish(),
	redirect_after_booking_url: text.nullish(),
	thread_ids: z.array(text).nullish(),
	updated_utc: text.nullish(),
});
const pageableEnumerableOfQuoteViewModelReply = z.looseObject({
	items: z.array(quoteViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const refundViewModelReply = z.looseObject({
	id: text.nullish(),
	amount: count.nullish(),
	booking_id: text.nullish(),
	deposits: z.array(transactionDepositPartialViewModelReply).nullish(),
	description: text.nullish(),
	is_deposited: flag.nullish(),
	linked_payment_id: text.nullish(),
	paid_utc: text.nullish(),
	total_fees: count.nullish(),
	type: text.nullish(),
});
const pageableEnumerableOfRefundViewModelReply = z.looseObject({
	items: z.array(refundViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const reviewViewModelReply = z.looseObject({
	active: flag.nullish(),
	body: text.nullish(),
	booking_id: text.nullish(),
	created_utc: text.nullish(),
	date: text.nullish(),
	display_location: text.nullish(),
	display_name: text.nullish(),
	guest: guestPartialModelReply.nullish(),
	guest_id: text.nullish(),
	id: text.nullish(),
	is_response_submitted: flag.nullish(),
	is_submitted: flag.nullish(),
	listing_site: text.nullish(),
	listing_site_id: text.nullish(),
	month_of_stay: count.nullish(),
	property: propertyPartialModelReply.nullish(),
	property_id: text.nullish(),
	response: text.nullish(),
	reviewer: text.nullish(),
	stars: count.nullish(),
	title: text.nullish(),
	updated_utc: text.nullish(),
	visible: flag.nullish(),
	year_of_stay: count.nullish(),
});
const pageableEnumerableOfReviewViewModelReply = z.looseObject({
	items: z.array(reviewViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const spotRateModelReply = z.looseObject({
	amount: count.nullish(),
	currency: text.nullish(),
	date: text.nullish(),
	is_arrival_disallowed: flag.nullish(),
	is_departure_disallowed: flag.nullish(),
	is_gap_required: flag.nullish(),
	max_nights: count.nullish(),
	min_nights: count.nullish(),
	overrides_gap_arrival: flag.nullish(),
	overrides_gap_departure: flag.nullish(),
	overrides_gap_min_nights: flag.nullish(),
	property_id: text.nullish(),
});
const pageableEnumerableOfSpotRateModelReply = z.looseObject({
	items: z.array(spotRateModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const surchargeViewModelReply = z.looseObject({
	id: text.nullish(),
	criteria: z
		.array(
			z.looseObject({
				field: text.nullish(),
				friendly_summary: text.nullish(),
				operator: text.nullish(),
				value: text.nullish(),
				value_to: text.nullish(),
				values: z.array(text).nullish(),
			}),
		)
		.nullish(),
	active: flag.nullish(),
	amount: count.nullish(),
	amount_multiplier: text.nullish(),
	amounts: z.array(surchargeAmountModelReply).nullish(),
	auto_generate_description: flag.nullish(),
	category: text.nullish(),
	commission: surchargeCommissionModelReply.nullish(),
	created_utc: text.nullish(),
	description: text.nullish(),
	expense_amount: count.nullish(),
	expense_calculation: text.nullish(),
	expense_category_id: text.nullish(),
	expense_date_type: text.nullish(),
	expense_description: text.nullish(),
	expense_vendor_contact_id: text.nullish(),
	explanation: text.nullish(),
	increment: surchargeIncrementModelReply.nullish(),
	is_applicable_to_rent_only: flag.nullish(),
	is_expense_pre_deduct_pm: flag.nullish(),
	is_percent: flag.nullish(),
	is_taxable: flag.nullish(),
	listing_site_ids: z.array(text).nullish(),
	listing_site_scope: text.nullish(),
	mode: text.nullish(),
	place_under_tax: flag.nullish(),
	position: count.nullish(),
	property_ids: z.array(text).nullish(),
	property_scope: text.nullish(),
	season_ids: z.array(text).nullish(),
	season_scope: text.nullish(),
	show_as_rent: flag.nullish(),
	type: text.nullish(),
	updated_utc: text.nullish(),
});
const pageableEnumerableOfSurchargeViewModelReply = z.looseObject({
	items: z.array(surchargeViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const tagDefinitionModelReply = z.looseObject({
	id: text.nullish(),
	color: text.nullish(),
	description: text.nullish(),
	name: text.nullish(),
	title: text.nullish(),
});
const pageableListOfTagDefinitionModelReply = z.looseObject({
	items: z.array(tagDefinitionModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const tagModelReply = z.looseObject({
	id: text.nullish(),
	entity_id: text.nullish(),
	entity_type: text.nullish(),
	name: text.nullish(),
	tag_definition_id: text.nullish(),
});
const pageableListOfTagModelReply = z.looseObject({
	items: z.array(tagModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const taskViewModelReply = z.looseObject({
	id: text.nullish(),
	created_utc: text.nullish(),
	updated_utc: text.nullish(),
	assigned_by_user_id: text.nullish(),
	assigned_to_user_id: text.nullish(),
	attachments: z.array(fileViewModelReply).nullish(),
	booking_id: text.nullish(),
	category: text.nullish(),
	date_utc: text.nullish(),
	description: text.nullish(),
	due_utc: text.nullish(),
	finished_utc: text.nullish(),
	is_urgent: flag.nullish(),
	message_id: text.nullish(),
	name: text.nullish(),
	notes: z.array(noteViewModelReply).nullish(),
	property_id: text.nullish(),
	stage: text.nullish(),
	started_utc: text.nullish(),
	status: text.nullish(),
	status_user_id: text.nullish(),
	status_utc: text.nullish(),
	thread_id: text.nullish(),
});
const pageableEnumerableOfTaskViewModelReply = z.looseObject({
	items: z.array(taskViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const contactThreadViewModelReply = z.looseObject({
	id: text.nullish(),
	created_utc: text.nullish(),
	updated_utc: text.nullish(),
	archived_utc: text.nullish(),
	booking_id: text.nullish(),
	channel: text.nullish(),
	contact_id: text.nullish(),
	has_attachments: flag.nullish(),
	inquiry_id: text.nullish(),
	last_message_body_snippet: text.nullish(),
	last_message_date_utc: text.nullish(),
	last_message_id: text.nullish(),
	message_count: count.nullish(),
	property_id: text.nullish(),
	purpose: text.nullish(),
	quote_id: text.nullish(),
	starred_utc: text.nullish(),
	type: text.nullish(),
	unread_message_count: count.nullish(),
});
const pageableEnumerableOfContactThreadViewModelReply = z.looseObject({
	items: z.array(contactThreadViewModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
});
const teamUserModelReply = z.looseObject({
	id: text.nullish(),
	active: flag.nullish(),
	first_name: text.nullish(),
	is_account_owner: flag.nullish(),
	last_name: text.nullish(),
});
const pageableListOfTeamUserModelReply = z.looseObject({
	items: z.array(teamUserModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});
const webhookSubscriptionModelReply = z.looseObject({
	id: text.nullish(),
	action: text.nullish(),
	api_application_connection_id: text.nullish(),
	category: text.nullish(),
	type: text.nullish(),
	webhook_url: text.nullish(),
});
const pageableListOfWebhookSubscriptionModelReply = z.looseObject({
	items: z.array(webhookSubscriptionModelReply).nullish(),
	limit: count.nullish(),
	next_page_url: text.nullish(),
	offset: count.nullish(),
	count: count.nullish(),
});

export const ownerrezEndpointInputSchemas = {
	'agreements.list': z.strictObject({
		active: z
			.boolean()
			.optional()
			.describe('Filter by active status. Both when it is left out.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'attachments.list': z.strictObject({
		entity_type: z
			.enum(['task', 'note', 'expense', 'message'])
			.describe(
				'The kind of parent record: task, task note, expense, or message.',
			),
		entity_id: id.describe('The parent record Id.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'attachments.create': z.strictObject({
		entity_type: z
			.enum(['task', 'note', 'expense', 'message'])
			.describe(
				'The kind of parent record: task, task note, expense, or message. Message attachments are set when sending.',
			),
		entity_id: id.describe('The parent record Id.'),
		caption: z.string().nullable().optional().describe('An optional caption.'),
		file_id: id.describe(
			'The Id of a file uploaded through files.upload with a matching entity_type.',
		),
	}),
	'attachments.get': z.strictObject({
		id: segment.describe('The attachment unqiue Id.'),
	}),
	'attachments.update': z.strictObject({
		id: segment.describe('The Id of the attachment to update.'),
		caption: z
			.string()
			.nullable()
			.describe('An optional caption. Null clears it.'),
	}),
	'attachments.delete': z.strictObject({
		id: segment.describe("The attachment's file Id."),
	}),
	'bookings.list': z.strictObject({
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Filter bookings to only these properties.'),
		from: z.iso
			.date()
			.optional()
			.describe(
				'Filter for bookings that depart on or after the supplied calendar date (in property timezone).',
			),
		to: z.iso
			.date()
			.optional()
			.describe(
				'Filter for bookings that arrive on or before the supplied calendar date (in property timezone).',
			),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for bookings created or changed since a specific date (UTC).',
			),
		status: z
			.enum(['active', 'canceled', 'pending'])
			.optional()
			.describe('Filter bookings by status: Active, Pending, Canceled.'),
		include_door_codes: z
			.boolean()
			.optional()
			.describe('Include door codes collection on results.'),
		include_charges: z
			.boolean()
			.optional()
			.describe('Include charges collection on results.'),
		include_tags: z
			.boolean()
			.optional()
			.describe('Include tags collection on results.'),
		include_fields: z
			.boolean()
			.optional()
			.describe('Include fields collection on results.'),
		include_guest: z
			.boolean()
			.optional()
			.describe('Include guest names on results.'),
		include_cancellation_policy: z
			.boolean()
			.optional()
			.describe('Include cancellation policy description on results.'),
		include_agreements: z
			.boolean()
			.optional()
			.describe('Include booking agreements on results.'),
		include_cleaning: z
			.boolean()
			.optional()
			.describe(
				"Include each booking's cleaning on results, when the account and property have Cleaning turned on. With since_utc, also returns bookings whose cleaning changed since that time.",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'bookings.create': z
		.strictObject({
			adults: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of adults on this booking. At least 1 is required when generate_charges is true, because per-person rates, taxes, and guest-count surcharges are all calculated from the guest counts.',
				),
			arrival: z.iso
				.date()
				.describe(
					"Arrival date in property time zone in yyyy-MM-dd format, e.g. 2024-10-31. A quote_hold takes its dates from its quote, so change the quote's dates instead.",
				),
			check_in: clock
				.nullable()
				.optional()
				.describe(
					'Check-in time in property time zone in 24 hour HH:mm format, e.g. 16:00. Not supported for blocks.',
				),
			check_in_end: clock
				.nullable()
				.optional()
				.describe(
					'Check-in end time in property time zone in 24 hour HH:mm format, e.g. 21:00 (optional). Not supported for blocks.',
				),
			check_out: clock
				.nullable()
				.optional()
				.describe(
					'Check-out time in property time zone in 24 hour HH:mm format, e.g. 09:00. Not supported for blocks.',
				),
			children: z
				.number()
				.int()
				.optional()
				.describe('The number of children on this booking.'),
			cleaning_date: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional()
				.describe(
					"Cleaning date and time in property time zone, set by the host or by an API partner. When the account and property have Cleaning turned on, the booking's cleaning task is in cleaning instead, and Cleaning doesn't read or change this date.",
				),
			departure: z.iso
				.date()
				.describe(
					"Departure date in property time zone in yyyy-MM-dd format, e.g. 2024-10-31. A quote_hold takes its dates from its quote, so change the quote's dates instead.",
				),
			generate_charges: z
				.boolean()
				.optional()
				.describe(
					"Whether to calculate the property's default charges. On create they are added to the new booking; on update they replace the booking's existing charges. Default is false. Not supported for blocks, and requires adults to be at least 1, since the charges are calculated from the guest counts. On create it also enforces the property's rules (maximum occupancy, minimum and maximum nights).",
				),
			guest_id: id
				.nullable()
				.optional()
				.describe(
					"The contact related to this booking. Required for bookings, not allowed for blocked-off times. An owner booking's contact is set by OwnerRez and changes only with its owner, so creating one with guest_id, or changing guest_id afterwards, returns a validation error.",
				),
			infants: z
				.number()
				.int()
				.optional()
				.describe('The number of infants on this booking.'),
			listing_site_id: id
				.nullable()
				.optional()
				.describe(
					'The listing site this booking is attributed to. Use the Id from the listing sites endpoints.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Internal notes for this booking.'),
			pets: z
				.number()
				.int()
				.optional()
				.describe('The number of pets on this booking.'),
			property_id: id.describe(
				"The Id of the property for this booking. A quote_hold takes its property from its quote, so change the quote's property instead.",
			),
			title: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Title or label for this booking. Typically used for blocked-off times.',
				),
			type: z
				.enum(['booking', 'block', 'owner'])
				.describe(
					"The type of booking to create: booking (standard guest booking), block (blocked-off time), or owner (the property owner staying in their own property). An owner booking's contact is the owner assigned to the property for the arrival date or, when no owner is assigned for that date, the property's Owner Booking Contact, which is set on the property's General Info page in OwnerRez; when neither applies, the request returns a validation error. Send type alone; is_block is deprecated. Sending is_block true with a type other than block returns a validation error. quote_hold and linked_availability are system-managed and can't be created or changed via API.",
				),
		})
		.refine(
			(value) =>
				!value.arrival || !value.departure || value.arrival < value.departure,
			'departure has to come after arrival',
		)
		.refine(
			(value) => value.type !== 'booking' || value.guest_id,
			'A booking needs guest_id',
		),
	'bookings.cancel': z.strictObject({
		id: segment.describe('The booking or block Id.'),
	}),
	'bookings.get': z.strictObject({
		id: segment.describe('The booking unqiue Id.'),
	}),
	'bookings.update': z
		.strictObject({
			id: segment.describe('The Id of the booking to update.'),
			check_in: clock
				.nullable()
				.optional()
				.describe(
					'Check-in time in property time zone in 24 hour HH:mm format, e.g. 16:00. Not supported for blocks.',
				),
			check_in_end: clock
				.nullable()
				.optional()
				.describe(
					'Check-in end time in property time zone in 24 hour HH:mm format, e.g. 21:00 (optional). Not supported for blocks.',
				),
			check_out: clock
				.nullable()
				.optional()
				.describe(
					'Check-out time in property time zone in 24 hour HH:mm format, e.g. 09:00. Not supported for blocks.',
				),
			cleaning_date: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional()
				.describe(
					"Cleaning date and time in property time zone, set by the host or by an API partner. When the account and property have Cleaning turned on, the booking's cleaning task is in cleaning instead, and Cleaning doesn't read or change this date.",
				),
			listing_site_id: id
				.nullable()
				.optional()
				.describe(
					'The listing site this booking is attributed to. Use the Id from the listing sites endpoints.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Internal notes for this booking.'),
			title: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Title or label for this booking. Typically used for blocked-off times.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'bookings.changeStay': z
		.strictObject({
			id: segment.describe('The Id of the booking to update.'),
			adults: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of adults on this booking. At least 1 is required when generate_charges is true, because per-person rates, taxes, and guest-count surcharges are all calculated from the guest counts.',
				),
			arrival: z.iso
				.date()
				.optional()
				.describe(
					"Arrival date in property time zone in yyyy-MM-dd format, e.g. 2024-10-31. A quote_hold takes its dates from its quote, so change the quote's dates instead.",
				),
			children: z
				.number()
				.int()
				.optional()
				.describe('The number of children on this booking.'),
			departure: z.iso
				.date()
				.optional()
				.describe(
					"Departure date in property time zone in yyyy-MM-dd format, e.g. 2024-10-31. A quote_hold takes its dates from its quote, so change the quote's dates instead.",
				),
			generate_charges: z
				.boolean()
				.optional()
				.describe(
					"Whether to calculate the property's default charges. On create they are added to the new booking; on update they replace the booking's existing charges. Default is false. Not supported for blocks, and requires adults to be at least 1, since the charges are calculated from the guest counts. On create it also enforces the property's rules (maximum occupancy, minimum and maximum nights).",
				),
			guest_id: id
				.nullable()
				.optional()
				.describe(
					"The contact related to this booking. Required for bookings, not allowed for blocked-off times. An owner booking's contact is set by OwnerRez and changes only with its owner, so creating one with guest_id, or changing guest_id afterwards, returns a validation error.",
				),
			infants: z
				.number()
				.int()
				.optional()
				.describe('The number of infants on this booking.'),
			pets: z
				.number()
				.int()
				.optional()
				.describe('The number of pets on this booking.'),
			property_id: id
				.optional()
				.describe(
					"The Id of the property for this booking. A quote_hold takes its property from its quote, so change the quote's property instead.",
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.arrival || !value.departure || value.arrival < value.departure,
			'departure has to come after arrival',
		)
		.refine(
			(value) => !value.generate_charges || (value.adults ?? 1) > 0,
			'generate_charges needs at least one adult',
		),
	'bookings.delete': z.strictObject({
		id: segment.describe('The booking or block Id.'),
	}),
	'calendar.list': z
		.strictObject({
			from: z.iso
				.date()
				.describe(
					'Start of the date range (property-local calendar date, inclusive). The range may not exceed 90 days.',
				),
			to: z.iso
				.date()
				.describe(
					'End of the date range (property-local calendar date, inclusive). The range may not exceed 90 days.',
				),
			property_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'Property IDs to include. Unknown IDs are omitted from results.',
				),
			active: z
				.boolean()
				.optional()
				.describe(
					'When true (default), only active properties. When false, only inactive properties.',
				),
			since_utc: z.iso
				.datetime({ offset: true, local: true })
				.optional()
				.describe(
					'Return only nights written at or after one minute before this UTC time.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Maximum records to return. Default 20, maximum 100.'),
			cursor: z
				.string()
				.optional()
				.describe('The cursor value inside next_page_url of the reply before'),
		})
		.refine(
			(value) => !value.from || !value.to || value.from <= value.to,
			'to has to come after from',
		),
	'calendar.get': z
		.strictObject({
			property_id: segment.describe('The property ID.'),
			from: z.iso
				.date()
				.describe(
					'Start of the date range (property-local calendar date, inclusive). The range may not exceed 366 days.',
				),
			to: z.iso
				.date()
				.describe(
					'End of the date range (property-local calendar date, inclusive). The range may not exceed 366 days.',
				),
			since_utc: z.iso
				.datetime({ offset: true, local: true })
				.optional()
				.describe(
					'Return only nights written at or after one minute before this UTC time.',
				),
		})
		.refine(
			(value) => !value.from || !value.to || value.from <= value.to,
			'to has to come after from',
		),
	'contacts.get': z.strictObject({
		id: segment.describe('The contact unqiue Id.'),
	}),
	'contacts.update': z
		.strictObject({
			id: segment,
			company_name: z
				.string()
				.nullable()
				.optional()
				.describe("The contact's company name."),
			first_name: z.string().optional(),
			is_vendor: z
				.boolean()
				.optional()
				.describe(
					'Whether this contact can be used as an expense vendor. Clearing is refused while vendor dependencies remain.',
				),
			last_name: z.string().optional(),
			notes: z.string().optional(),
			preferred_language: z
				.string()
				.optional()
				.describe(
					'The guest\'s preferred language as a BCP 47 tag ("es" or "es-MX"). Values are normalized on save; unrecognized tags are rejected. Filled automatically from the booking channel when it shares one.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'contacts.setAddresses': z
		.strictObject({
			id: segment,
			addresses: z.array(addressModelInput).optional(),
			email_addresses: z.array(emailAddressModelInput).optional(),
			phones: z.array(phoneModelInput).optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'contacts.setConsent': z
		.strictObject({
			id: segment,
			is_banned: z.boolean().optional(),
			opt_out_marketing_email: z.boolean().optional(),
			opt_out_marketing_sms: z.boolean().optional(),
			opt_out_transactional_sms: z.boolean().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'contacts.delete': z.strictObject({
		id: segment.describe('The contact Id.'),
	}),
	'contacts.deleteEmail': z.strictObject({
		id: segment.describe('The contact Id.'),
		email_address_id: segment.describe(
			'The Id of an email address on the contact.',
		),
	}),
	'contacts.deletePhone': z.strictObject({
		id: segment.describe('The contact Id.'),
		phone_id: segment.describe('The Id of a phone number on the contact.'),
	}),
	'contacts.deleteAddress': z.strictObject({
		id: segment.describe('The contact Id.'),
		address_id: segment.describe('The Id of an address on the contact.'),
	}),
	'contacts.list': z.strictObject({
		q: z
			.string()
			.optional()
			.describe('Search names, company names and contact details.'),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only contacts created or updated at or after this instant (UTC).',
			),
		type: z
			.array(z.enum(['guest', 'owner', 'vendor', 'channel_identity']))
			.min(1)
			.optional()
			.describe(
				'A comma list of roles, matched as a union. Guest excludes channel identities and includes owners or vendors with booking, quote or inquiry activity.',
			),
		include_tags: z.boolean().optional().describe('Include contact tags.'),
		include_fields: z
			.boolean()
			.optional()
			.describe('Include contact custom fields.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'contacts.create': z.strictObject({
		addresses: z.array(addressModelInput).optional(),
		company_name: z
			.string()
			.nullable()
			.optional()
			.describe("The contact's company name."),
		email_addresses: z.array(emailAddressModelInput).optional(),
		first_name: z.string().optional(),
		is_vendor: z
			.boolean()
			.optional()
			.describe(
				'Whether this contact can be used as an expense vendor. Clearing is refused while vendor dependencies remain.',
			),
		last_name: z.string().optional(),
		notes: z.string().optional(),
		phones: z.array(phoneModelInput).optional(),
		preferred_language: z
			.string()
			.optional()
			.describe(
				'The guest\'s preferred language as a BCP 47 tag ("es" or "es-MX"). Values are normalized on save; unrecognized tags are rejected. Filled automatically from the booking channel when it shares one.',
			),
	}),
	'deposits.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for deposits created or changed since a specific date (UTC).',
			),
		booking_id: id
			.optional()
			.describe('Filter for deposits that reference a booking.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'deposits.get': z.strictObject({
		id: segment.describe('The deposit unqiue Id.'),
	}),
	'discounts.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for records created or changed since a specific date (UTC).',
			),
		active: z.boolean().optional().describe('Filter by active status.'),
		type: z
			.array(
				z.enum([
					'complex',
					'rate_adjustment',
					'guest_fee',
					'pet_fee',
					'cleaning_fee',
					'linen_fee',
					'other_fee',
					'length_of_stay_discount',
					'last_minute_discount',
					'early_bird_discount',
					'audience_promotion',
					'member_promotion',
					'new_listing_discount',
					'high_rated_guest_discount',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Filter by type (comma-separated, e.g. CleaningFee, LengthOfStayDiscount).',
			),
		category: z
			.enum([
				'additional_bed',
				'administrative',
				'air_conditioning',
				'arrival_early',
				'arrival_late',
				'association_property',
				'baby_bed',
				'booking',
				'booking_early',
				'booking_late',
				'city_tax',
				'class',
				'cleaning',
				'club',
				'concierge',
				'consumption',
				'daily_cleaning',
				'departure_early',
				'departure_late',
				'deposit_damage',
				'electricity',
				'energy',
				'equipment',
				'final_cleaning',
				'food',
				'gardening',
				'gas',
				'guest',
				'heating',
				'high_chair',
				'hot_tub',
				'internet',
				'labor',
				'laundry',
				'linens',
				'linens_bath',
				'linens_bed',
				'management',
				'oil',
				'on_site_payment_method',
				'parking',
				'pet',
				'phone',
				'pool',
				'pool_heating',
				'property_fee',
				'rent',
				'reservation',
				'resort',
				'service',
				'spa',
				'tax',
				'toiletries',
				'tour',
				'tourist_tax',
				'transportation',
				'utensils_cleaning',
				'utensils_food',
				'vehicle',
				'waiver_damage',
				'water',
				'water_craft',
				'water_craft_mooring',
				'water_drinking',
				'wood',
				'discount',
				'cancellation_fee',
				'other',
			])
			.optional()
			.describe('Filter by income category.'),
		mode: z
			.enum(['automatic', 'optional', 'manual', 'code', 'offline'])
			.optional()
			.describe('Filter by mode (Automatic, Optional, Manual, Code, Offline).'),
		property_id: id
			.optional()
			.describe('Filter to records applicable to a specific property.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'discounts.create': z
		.strictObject({
			criteria: z
				.array(
					z.strictObject({
						field: z
							.enum([
								'arrival_days_from_now',
								'departure_days_from_now',
								'nights',
								'guests',
								'adults',
								'children',
								'pets',
								'booked_date',
								'arrival_date',
								'departure_date',
								'arrival_day_of_week',
								'arrival_day_of_month',
								'arrival_month_of_year',
								'departure_day_of_week',
								'departure_day_of_month',
								'departure_month_of_year',
								'booked_day_of_week',
								'booked_day_of_month',
								'booked_month_of_year',
								'has_holiday',
								'season',
								'property',
								'listing_site',
								'tag',
								'arrival_gap',
								'departure_gap',
								'arrival_or_departure_gap',
								'email_address_status',
								'payment_status',
								'deposit_status',
								'security_deposit_status',
								'card_on_file_status',
								'payment_method_status',
								'renter_agreement_status',
								'travel_insurance_status',
								'pending_status',
								'inquiry_status',
								'has_comment',
								'inquiry_source',
								'has_phone_number',
								'received_time',
								'quote_status',
								'dates_held',
								'created_on_channel',
								'guest_review_status',
								'door_code_status',
								'is_early_check_in',
								'is_late_checkout',
								'surcharge',
								'discount',
								'is_repeat_guest',
								'booked_to_arrival_days',
								'booked_to_departure_days',
								'sentiment_status',
								'booking_type',
								'stay_date',
							])
							.optional()
							.describe(
								'The booking attribute the condition tests. Fields each surcharge type accepts: - complex: nights, guests, adults, children, pets, booked_date, arrival_date, departure_date, arrival_day_of_week, arrival_day_of_month, arrival_month_of_year, departure_day_of_week, departure_day_of_month, departure_month_of_year, booked_day_of_week, booked_day_of_month, booked_month_of_year, has_holiday, booked_to_arrival_days, booked_to_departure_days, booking_type. - rate_adjustment: arrival_date, arrival_month_of_year, booked_to_arrival_days, booking_type. - guest_fee, pet_fee, cleaning_fee, linen_fee, other_fee: booking_type. - length_of_stay_discount, last_minute_discount, early_bird_discount: arrival_date, arrival_month_of_year, booking_type. - audience_promotion: arrival_date, arrival_month_of_year, booked_to_arrival_days, booking_type, stay_date; with listing_site_ids [15] (Airbnb): stay_date.',
							),
						friendly_summary: z
							.string()
							.optional()
							.describe(
								'A readable summary of the condition. Ignored in changes.',
							),
						operator: z
							.enum([
								'equal_to',
								'greater_than',
								'greater_than_or_equal_to',
								'less_than',
								'less_than_or_equal_to',
								'not_equal_to',
								'on',
								'after',
								'on_or_after',
								'before',
								'on_or_before',
								'not_on',
								'yes',
								'no',
								'between',
								'in_list',
								'in_entity_list',
								'not_in_entity_list',
								'intersect_entity_list',
								'not_intersect_entity_list',
								'standard',
								'early',
								'late',
								'new_guest',
								'repeat_guest',
							])
							.optional()
							.describe(
								'How the field is compared, such as on_or_after, between or not_in_entity_list. Each field accepts its own operators, listed on field.',
							),
						value: z
							.string()
							.optional()
							.describe(
								'The value compared against, for fields that take one value.',
							),
						value_to: z
							.string()
							.optional()
							.describe('The upper bound when Operator is Between.'),
						values: z
							.array(z.string())
							.optional()
							.describe(
								"The condition's list of values, such as property IDs or status names like paid_in_full. A Stay Date entry carries its excluded nights here as yyyy-MM-dd dates. Creates and updates read this list for Stay Date and Booking Type. Booking Type takes guest or owner; a single selection can also be sent in value. Saved nights before today stay on the condition whether or not they are sent, and sent nights before today that it doesn't hold are dropped; the response lists the nights saved. A Stay Date entry needs at least one night. To remove the condition and all its nights, leave its entry out of criteria.",
							),
					}),
				)
				.optional()
				.describe(
					'Conditions that limit when the surcharge applies. The field and operator values each type accepts are listed on field. Property, listing site and season conditions use property_ids, listing_site_ids and season_ids instead.',
				),
			active: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is active.'),
			amount: z
				.number()
				.optional()
				.describe(
					'The base amount of the surcharge. Always a positive value, with at most 4 decimal places and less than 10000000000000. A write that sends amounts without amount sets it to the largest tier amount, or for a discount the smallest.',
				),
			amount_multiplier: z
				.enum([
					'per_night',
					'per_stay',
					'per_increment',
					'per_night_and_increment',
				])
				.optional()
				.describe(
					'The multiplier type for the surcharge amount (PerStay, PerNight, PerPerson, PerIncrement, etc.).',
				),
			amounts: z
				.array(surchargeAmountModelInput)
				.optional()
				.describe(
					'Tiered amount rules. In an update, replaces all existing tiers.',
				),
			auto_generate_description: z
				.boolean()
				.optional()
				.describe(
					'When true, a booking\'s charge line adds after the description, where they apply, the count it charges for, "based on" and the amount, and the nights it covers. It does not replace the description.',
				),
			category: z
				.enum([
					'additional_bed',
					'administrative',
					'air_conditioning',
					'arrival_early',
					'arrival_late',
					'association_property',
					'baby_bed',
					'booking',
					'booking_early',
					'booking_late',
					'city_tax',
					'class',
					'cleaning',
					'club',
					'concierge',
					'consumption',
					'daily_cleaning',
					'departure_early',
					'departure_late',
					'deposit_damage',
					'electricity',
					'energy',
					'equipment',
					'final_cleaning',
					'food',
					'gardening',
					'gas',
					'guest',
					'heating',
					'high_chair',
					'hot_tub',
					'internet',
					'labor',
					'laundry',
					'linens',
					'linens_bath',
					'linens_bed',
					'management',
					'oil',
					'on_site_payment_method',
					'parking',
					'pet',
					'phone',
					'pool',
					'pool_heating',
					'property_fee',
					'rent',
					'reservation',
					'resort',
					'service',
					'spa',
					'tax',
					'toiletries',
					'tour',
					'tourist_tax',
					'transportation',
					'utensils_cleaning',
					'utensils_food',
					'vehicle',
					'waiver_damage',
					'water',
					'water_craft',
					'water_craft_mooring',
					'water_drinking',
					'wood',
					'discount',
					'cancellation_fee',
					'other',
				])
				.optional()
				.describe(
					'The category of the surcharge (e.g., Cleaning, Pet, Administrative, etc.). Obsolete categories are refused on create and when an update sends them, except rent on a discount or rate adjustment; standard discounts are saved as rent.',
				),
			commission: surchargeCommissionModelInput
				.optional()
				.describe(
					'Commission settings controlling how this surcharge is split between owner and property manager.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'The description of the surcharge (maximum 256 characters). HTML content, such as a tag or the sequence &#, is rejected with a validation error. Required on create when type is complex, and never blank. A create of any other type that leaves it out takes the type\'s name, such as "Length of Stay".',
				),
			expense_amount: z
				.number()
				.optional()
				.describe(
					'The expense amount (minimum 0), with at most 2 decimal places and less than 10000000000000.',
				),
			expense_calculation: z
				.enum(['none', 'split', 'all'])
				.optional()
				.describe(
					'How the surcharge is allocated as an expense: none, split, or all. Sending a nonzero expense_amount requires split. On create, omitting this field with a nonzero expense_amount defaults to split. In an update, sending a nonzero expense_amount changes an omitted none calculation to split; other omitted calculations are preserved.',
				),
			expense_category_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense category.'),
			expense_date_type: z
				.enum([
					'arrival_date',
					'departure_date',
					'booked_date',
					'canceled_date',
					'transaction_date',
				])
				.nullable()
				.optional()
				.describe('The booking date type for the expense.'),
			expense_description: z
				.string()
				.optional()
				.describe('The description of the expense.'),
			expense_vendor_contact_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense vendor contact.'),
			explanation: z
				.string()
				.optional()
				.describe(
					'Additional explanation text displayed to guests, as HTML. A save keeps formatting tags such as bold, italic, lists, tables, images and links, removes any other tag with its content, and removes event attributes such as onclick and javascript: or vbscript: links; the response returns the saved text.',
				),
			increment: surchargeIncrementModelInput
				.optional()
				.describe(
					'Increment settings for multiplier-based surcharges (PerIncrement or PerNightAndIncrement).',
				),
			is_applicable_to_rent_only: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge is applicable to rent only (when IsPercent is true).',
				),
			is_expense_pre_deduct_pm: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the expense should be pre-deducted from the property manager.',
				),
			is_percent: z
				.boolean()
				.optional()
				.describe('Indicates whether the amount is a percentage of rent.'),
			is_taxable: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is taxable.'),
			listing_site_ids: z
				.array(id)
				.optional()
				.describe(
					'Listing site IDs this surcharge applies to. Used with listing_site_scope.',
				),
			listing_site_scope: z
				.enum(['exclude', 'include', 'all'])
				.nullable()
				.optional()
				.describe(
					'Whether the listing site list is an inclusion or exclusion list, or all.',
				),
			mode: z
				.enum(['automatic', 'optional', 'manual', 'code', 'offline'])
				.optional()
				.describe(
					'The mode of the surcharge (Automatic, Optional, Manual, Code, or Offline).',
				),
			place_under_tax: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge should be placed under tax line items. Cannot be true if IsTaxable is true.',
				),
			position: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The display position/order of the surcharge (minimum 0).'),
			property_ids: z
				.array(id)
				.optional()
				.describe(
					'Property IDs this surcharge applies to. Used with property_scope.',
				),
			property_scope: z
				.enum(['exclude', 'include', 'all'])
				.nullable()
				.optional()
				.describe(
					'Whether the property list is an inclusion or exclusion list, or all.',
				),
			season_ids: z
				.array(id)
				.optional()
				.describe(
					'Season IDs this surcharge applies to. Used with season_scope.',
				),
			season_scope: z
				.enum(['exclude', 'include', 'all'])
				.nullable()
				.optional()
				.describe(
					'Whether the season list is an inclusion or exclusion list, or all.',
				),
			show_as_rent: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge should be shown as rent.'),
			type: z
				.enum([
					'complex',
					'rate_adjustment',
					'guest_fee',
					'pet_fee',
					'cleaning_fee',
					'linen_fee',
					'other_fee',
					'length_of_stay_discount',
					'last_minute_discount',
					'early_bird_discount',
					'audience_promotion',
					'member_promotion',
					'new_listing_discount',
					'high_rated_guest_discount',
				])
				.optional()
				.describe(
					'The type of surcharge (e.g., Complex, RateAdjustment, GuestFee, CleaningFee, etc.). Required on create. An update accepts the stored type and refuses any other.',
				),
			discount_code: z
				.string()
				.optional()
				.describe(
					'The discount code for code-based discounts (maximum 64 characters). Required when Mode is Code.',
				),
			is_discount_code_exclusive: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this discount code should remove all other discounts when applied.',
				),
		})
		.refine(
			(value) =>
				(
					[
						['property_ids', 'property_scope'],
						['listing_site_ids', 'listing_site_scope'],
						['season_ids', 'season_scope'],
					] as const
				).every(([ids, scope]) =>
					value[scope] === 'include' || value[scope] === 'exclude'
						? Boolean(value[ids]?.length)
						: value[ids] === undefined,
				),
			'Give property_ids together with property_scope include or exclude, and the same for listing sites and seasons',
		),
	'discounts.get': z.strictObject({ id: segment }),
	'discounts.update': z
		.strictObject({
			id: segment,
			active: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is active.'),
			amount: z
				.number()
				.optional()
				.describe(
					'The base amount of the surcharge. Always a positive value, with at most 4 decimal places and less than 10000000000000. A write that sends amounts without amount sets it to the largest tier amount, or for a discount the smallest.',
				),
			amount_multiplier: z
				.enum([
					'per_night',
					'per_stay',
					'per_increment',
					'per_night_and_increment',
				])
				.optional()
				.describe(
					'The multiplier type for the surcharge amount (PerStay, PerNight, PerPerson, PerIncrement, etc.).',
				),
			amounts: z
				.array(surchargeAmountModelInput)
				.optional()
				.describe(
					'Tiered amount rules. In an update, replaces all existing tiers.',
				),
			auto_generate_description: z
				.boolean()
				.optional()
				.describe(
					'When true, a booking\'s charge line adds after the description, where they apply, the count it charges for, "based on" and the amount, and the nights it covers. It does not replace the description.',
				),
			category: z
				.enum([
					'additional_bed',
					'administrative',
					'air_conditioning',
					'arrival_early',
					'arrival_late',
					'association_property',
					'baby_bed',
					'booking',
					'booking_early',
					'booking_late',
					'city_tax',
					'class',
					'cleaning',
					'club',
					'concierge',
					'consumption',
					'daily_cleaning',
					'departure_early',
					'departure_late',
					'deposit_damage',
					'electricity',
					'energy',
					'equipment',
					'final_cleaning',
					'food',
					'gardening',
					'gas',
					'guest',
					'heating',
					'high_chair',
					'hot_tub',
					'internet',
					'labor',
					'laundry',
					'linens',
					'linens_bath',
					'linens_bed',
					'management',
					'oil',
					'on_site_payment_method',
					'parking',
					'pet',
					'phone',
					'pool',
					'pool_heating',
					'property_fee',
					'rent',
					'reservation',
					'resort',
					'service',
					'spa',
					'tax',
					'toiletries',
					'tour',
					'tourist_tax',
					'transportation',
					'utensils_cleaning',
					'utensils_food',
					'vehicle',
					'waiver_damage',
					'water',
					'water_craft',
					'water_craft_mooring',
					'water_drinking',
					'wood',
					'discount',
					'cancellation_fee',
					'other',
				])
				.optional()
				.describe(
					'The category of the surcharge (e.g., Cleaning, Pet, Administrative, etc.). Obsolete categories are refused on create and when an update sends them, except rent on a discount or rate adjustment; standard discounts are saved as rent.',
				),
			commission: surchargeCommissionModelInput
				.optional()
				.describe(
					'Commission settings controlling how this surcharge is split between owner and property manager.',
				),
			criteria: z
				.array(entityCriteriaViewModelInput)
				.optional()
				.describe(
					'Conditions that limit when the surcharge applies. The field and operator values each type accepts are listed on field. Property, listing site and season conditions use property_ids, listing_site_ids and season_ids instead.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'The description of the surcharge (maximum 256 characters). HTML content, such as a tag or the sequence &#, is rejected with a validation error. Required on create when type is complex, and never blank. A create of any other type that leaves it out takes the type\'s name, such as "Length of Stay".',
				),
			expense_amount: z
				.number()
				.optional()
				.describe(
					'The expense amount (minimum 0), with at most 2 decimal places and less than 10000000000000.',
				),
			expense_calculation: z
				.enum(['none', 'split', 'all'])
				.optional()
				.describe(
					'How the surcharge is allocated as an expense: none, split, or all. Sending a nonzero expense_amount requires split. On create, omitting this field with a nonzero expense_amount defaults to split. In an update, sending a nonzero expense_amount changes an omitted none calculation to split; other omitted calculations are preserved.',
				),
			expense_category_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense category.'),
			expense_date_type: z
				.enum([
					'arrival_date',
					'departure_date',
					'booked_date',
					'canceled_date',
					'transaction_date',
				])
				.optional()
				.describe('The booking date type for the expense.'),
			expense_description: z
				.string()
				.optional()
				.describe('The description of the expense.'),
			expense_vendor_contact_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense vendor contact.'),
			explanation: z
				.string()
				.optional()
				.describe(
					'Additional explanation text displayed to guests, as HTML. A save keeps formatting tags such as bold, italic, lists, tables, images and links, removes any other tag with its content, and removes event attributes such as onclick and javascript: or vbscript: links; the response returns the saved text.',
				),
			increment: surchargeIncrementModelInput
				.optional()
				.describe(
					'Increment settings for multiplier-based surcharges (PerIncrement or PerNightAndIncrement).',
				),
			is_applicable_to_rent_only: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge is applicable to rent only (when IsPercent is true).',
				),
			is_expense_pre_deduct_pm: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the expense should be pre-deducted from the property manager.',
				),
			is_percent: z
				.boolean()
				.optional()
				.describe('Indicates whether the amount is a percentage of rent.'),
			is_taxable: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is taxable.'),
			listing_site_ids: z
				.array(id)
				.optional()
				.describe(
					'Listing site IDs this surcharge applies to. Used with listing_site_scope.',
				),
			listing_site_scope: z
				.enum(['exclude', 'include', 'all'])
				.optional()
				.describe(
					'Whether the listing site list is an inclusion or exclusion list, or all.',
				),
			mode: z
				.enum(['automatic', 'optional', 'manual', 'code', 'offline'])
				.optional()
				.describe(
					'The mode of the surcharge (Automatic, Optional, Manual, Code, or Offline).',
				),
			place_under_tax: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge should be placed under tax line items. Cannot be true if IsTaxable is true.',
				),
			position: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The display position/order of the surcharge (minimum 0).'),
			property_ids: z
				.array(id)
				.optional()
				.describe(
					'Property IDs this surcharge applies to. Used with property_scope.',
				),
			property_scope: z
				.enum(['exclude', 'include', 'all'])
				.optional()
				.describe(
					'Whether the property list is an inclusion or exclusion list, or all.',
				),
			season_ids: z
				.array(id)
				.optional()
				.describe(
					'Season IDs this surcharge applies to. Used with season_scope.',
				),
			season_scope: z
				.enum(['exclude', 'include', 'all'])
				.optional()
				.describe(
					'Whether the season list is an inclusion or exclusion list, or all.',
				),
			show_as_rent: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge should be shown as rent.'),
			type: z
				.enum([
					'complex',
					'rate_adjustment',
					'guest_fee',
					'pet_fee',
					'cleaning_fee',
					'linen_fee',
					'other_fee',
					'length_of_stay_discount',
					'last_minute_discount',
					'early_bird_discount',
					'audience_promotion',
					'member_promotion',
					'new_listing_discount',
					'high_rated_guest_discount',
				])
				.optional()
				.describe(
					'The type of surcharge (e.g., Complex, RateAdjustment, GuestFee, CleaningFee, etc.). Required on create. An update accepts the stored type and refuses any other.',
				),
			discount_code: z
				.string()
				.optional()
				.describe(
					'The discount code for code-based discounts (maximum 64 characters). Required when Mode is Code.',
				),
			is_discount_code_exclusive: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this discount code should remove all other discounts when applied.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(
					[
						['property_ids', 'property_scope'],
						['listing_site_ids', 'listing_site_scope'],
						['season_ids', 'season_scope'],
					] as const
				).every(([ids, scope]) =>
					value[scope] === 'include' || value[scope] === 'exclude'
						? Boolean(value[ids]?.length)
						: value[ids] === undefined,
				),
			'Give property_ids together with property_scope include or exclude, and the same for listing sites and seasons',
		),
	'discounts.delete': z.strictObject({
		id: segment.describe('The Id of the discount to remove.'),
	}),
	'expenseCategories.list': z.strictObject({
		is_system: z
			.boolean()
			.optional()
			.describe(
				'True for built-in categories, false for custom categories; omitted includes both.',
			),
		used: z
			.boolean()
			.optional()
			.describe(
				'True for categories at least one non-deleted expense references, voided expenses included; false for categories no such expense references; omitted for both.',
			),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only categories created, updated or deleted on or after this date and time (UTC).',
			),
		active: z
			.boolean()
			.optional()
			.describe(
				'True for active categories (default), false for deleted categories.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'expenseCategories.create': z.strictObject({
		name: z
			.string()
			.describe(
				'The category name (maximum 64 characters). Must be unique across system and custom categories.',
			),
	}),
	'expenseCategories.get': z.strictObject({
		id: segment.describe('The expense category Id.'),
	}),
	'expenseCategories.update': z.strictObject({
		id: segment.describe('The Id of the expense category to update.'),
		name: z
			.string()
			.describe(
				'The category name (maximum 64 characters). Must be unique across system and custom categories.',
			),
	}),
	'expenseCategories.delete': z.strictObject({
		id: segment.describe('The expense category Id.'),
	}),
	'expenses.list': z.strictObject({
		booking_id: id.optional().describe('Only expenses for this booking.'),
		owner_id: id.optional().describe('Only expenses for this owner.'),
		category_id: id.optional().describe('Only expenses in this category.'),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only expenses created or updated on or after this date and time (UTC). A renamed category or vendor does not return its expenses; read expenseCategories.list and contacts.list for those changes.',
			),
		voided: z
			.boolean()
			.optional()
			.describe(
				'True for voided expenses only; false, the default, for non-voided expenses. With since_utc, false also includes expenses voided on or after that instant, so a sync sees each void.',
			),
		include_attachments: z
			.boolean()
			.optional()
			.describe('Include attachments on each expense.'),
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				"Only expenses for these properties, including a booking's property.",
			),
		from: z.iso
			.date()
			.optional()
			.describe('Only expenses dated on or after this calendar date.'),
		to: z.iso
			.date()
			.optional()
			.describe('Only expenses dated on or before this calendar date.'),
		vendor_id: id.optional().describe('Only expenses for this vendor contact.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'expenses.create': z.strictObject({
		amount: z.number().describe('The expense amount.'),
		attachments: z
			.array(attachmentEditModelInput)
			.nullable()
			.optional()
			.describe(
				'Files to attach on creation, previously uploaded with entity_type=expense. Manage later attachments through the attachment endpoints.',
			),
		booking_id: id
			.nullable()
			.optional()
			.describe(
				'The Id of the booking the expense relates to, if any. Takes precedence over property and owner.',
			),
		category_id: id
			.nullable()
			.optional()
			.describe('The Id of the expense category, if any.'),
		date: z.iso.date().describe('The date of the expense.'),
		description: z
			.string()
			.describe('The expense description (maximum 256 characters).'),
		is_pm_statement_excluded: z
			.boolean()
			.optional()
			.describe(
				'Whether the expense is excluded from PM statements. Setting true records the current UTC time; false clears the exclusion.',
			),
		is_pre_deduct_pm: z
			.boolean()
			.optional()
			.describe('Whether the expense is pre-deducted by the property manager.'),
		owner_id: id
			.nullable()
			.optional()
			.describe(
				'The Id of the owner the expense relates to, if any. Cleared when a property or booking is set.',
			),
		property_id: id
			.nullable()
			.optional()
			.describe(
				'The Id of the property the expense relates to, if any. Cleared when a booking is set.',
			),
		vendor_id: id
			.nullable()
			.optional()
			.describe('The Id of the vendor contact, if any.'),
	}),
	'expenses.get': z.strictObject({
		id: segment.describe('The expense unqiue Id.'),
	}),
	'expenses.update': z
		.strictObject({
			id: segment.describe('The Id of the expense to update.'),
			amount: z.number().optional().describe('The expense amount.'),
			booking_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of the booking the expense relates to, if any. Takes precedence over property and owner.',
				),
			category_id: id
				.nullable()
				.optional()
				.describe('The Id of the expense category, if any.'),
			date: z.iso.date().optional().describe('The date of the expense.'),
			description: z
				.string()
				.optional()
				.describe('The expense description (maximum 256 characters).'),
			is_pm_statement_excluded: z
				.boolean()
				.optional()
				.describe(
					'Whether the expense is excluded from PM statements. Setting true records the current UTC time; false clears the exclusion.',
				),
			is_pre_deduct_pm: z
				.boolean()
				.optional()
				.describe(
					'Whether the expense is pre-deducted by the property manager.',
				),
			owner_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of the owner the expense relates to, if any. Cleared when a property or booking is set.',
				),
			property_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of the property the expense relates to, if any. Cleared when a booking is set.',
				),
			vendor_id: id
				.nullable()
				.optional()
				.describe('The Id of the vendor contact, if any.'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'expenses.delete': z.strictObject({
		id: segment.describe('The Id of the expense to remove.'),
	}),
	'fees.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for fees created or changed since a specific date (UTC).',
			),
		booking_id: id
			.optional()
			.describe('Filter for fees attached to a booking.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'fees.get': z.strictObject({ id: segment.describe('The fee unqiue Id.') }),
	'fieldDefinitions.list': z.strictObject({
		type: z
			.enum(['booking', 'property', 'account', 'owner', 'contact'])
			.optional()
			.describe('Filter by the type of record a definition applies to.'),
		active: z.boolean().optional().describe('Filter by status.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'fieldDefinitions.create': z.strictObject({
		code: z.string().describe('The field code without any prefix. E.g. "F1".'),
		description: z.string().optional(),
		name: z.string(),
		type: z
			.enum(['booking', 'property', 'account', 'owner', 'contact'])
			.describe('The type of records to which this field applies.'),
	}),
	'fieldDefinitions.get': z.strictObject({
		id: segment.describe('The field definition unqiue Id.'),
	}),
	'fieldDefinitions.update': z
		.strictObject({
			id: segment,
			code: z
				.string()
				.optional()
				.describe('The field code without any prefix. E.g. "F1".'),
			description: z.string().optional(),
			name: z.string().optional(),
			type: z
				.enum(['booking', 'property', 'account', 'owner', 'contact'])
				.optional()
				.describe('The type of records to which this field applies.'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'fieldDefinitions.delete': z.strictObject({
		id: segment.describe('The Id of the field definition to remove.'),
	}),
	'fields.list': z.strictObject({
		entity_id: id.describe('The ID of the entity.'),
		entity_type: z
			.enum(['booking', 'property', 'quote', 'user', 'guest', 'owner'])
			.describe('The type of the entity.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'fields.create': z.strictObject({
		entity_id: id,
		entity_type: z
			.enum(['booking', 'property', 'quote', 'user', 'guest', 'owner'])
			.describe(
				'Entity types that support custom fields. This is a subset of EntityType enum values for entities that implement IFieldableEntity. Values must match the corresponding EntityType enum values to allow for translation.',
			),
		field_definition_id: id,
		value: z.string(),
	}),
	'fields.deleteByDefinition': z.strictObject({
		field_definition_id: id.describe(
			'The ID of the field definition to remove.',
		),
		entity_id: id.describe('The ID of the entity.'),
		entity_type: z
			.enum(['booking', 'property', 'quote', 'user', 'guest', 'owner'])
			.describe('The type of the entity.'),
	}),
	'fields.get': z.strictObject({
		id: segment.describe('The field unqiue Id.'),
	}),
	'fields.update': z.strictObject({ id: segment, value: z.string() }),
	'fields.delete': z.strictObject({
		id: segment.describe('The Id of the field to remove.'),
	}),
	'files.upload': z.strictObject({
		entity_type: z
			.enum(['task', 'note', 'expense', 'message'])
			.describe(
				'The kind of record the file will be attached to: task, note, expense, or message.',
			),
		file: FileInputSchema,
	}),
	'files.get': z.strictObject({ id: segment.describe('The file Id.') }),
	'files.discard': z.strictObject({ id: segment.describe('The file Id.') }),
	'files.download': z.strictObject({ id: segment.describe('The file Id.') }),
	'inquiries.list': z.strictObject({
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Filter to only these properties.'),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for inquiries created or changed since a specific date (UTC).',
			),
		include_tags: z
			.boolean()
			.optional()
			.describe('Include tags collection on results.'),
		include_guest: z
			.boolean()
			.optional()
			.describe('Include partial guest details on results.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'inquiries.get': z.strictObject({
		id: segment.describe('The inquiry unqiue Id.'),
	}),
	'listingSites.list': z.strictObject({
		active: z
			.boolean()
			.optional()
			.describe('Filter by active status. Default is true (active only).'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'listingSites.get': z.strictObject({
		id: segment.describe('The listing site unqiue Id.'),
	}),
	'listings.list': z.strictObject({
		include_amenities: z
			.boolean()
			.optional()
			.describe('Include amenities collections on results.'),
		include_rooms: z
			.boolean()
			.optional()
			.describe(
				'Include rooms collection on results. Omitted for amenities-only listing access.',
			),
		include_bathrooms: z
			.boolean()
			.optional()
			.describe(
				'Include bathrooms collection on results. Omitted for amenities-only listing access.',
			),
		include_images: z
			.boolean()
			.optional()
			.describe(
				'Include images collection on results. Omitted for amenities-only listing access.',
			),
		include_descriptions: z
			.enum(['html', 'text'])
			.optional()
			.describe(
				'Include descriptions on results. The specified format (HTML or Text) is applied to Short Description and Long Description. Omitted for amenities-only listing access.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'listings.get': z.strictObject({
		id: segment.describe('The Property ID of the listing to fetch.'),
		description_format: z
			.enum(['html', 'text'])
			.optional()
			.describe(
				'The format to return for short and long descriptions. Omitted for amenities-only listing access.',
			),
	}),
	'messages.get': z.strictObject({
		id: segment.describe('The message unqiue Id.'),
	}),
	'messages.list': z.strictObject({
		thread_id: id.describe(
			'The thread to read: an id from threads.list, or from thread_ids on a booking, inquiry or quote.',
		),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only messages after a specific date/time. All messages when it is left out.',
			),
		include_drafts: z
			.boolean()
			.optional()
			.describe('Include unsent drafts in results.'),
		include_attachments: z
			.boolean()
			.optional()
			.describe('Include attachments in the results.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'messages.send': z
		.strictObject({
			attachments: z
				.array(attachmentEditModelInput)
				.nullable()
				.optional()
				.describe(
					'Files to attach to the message, each previously uploaded via files.upload with entity_type=message.',
				),
			body: z.string().nullable().optional().describe('The message text.'),
			thread_id: id.describe(
				'The ID of the thread on which this message should be posted.',
			),
		})
		.refine(
			(value) => value.body || value.attachments?.length,
			'Give a body or an attachment',
		),
	'notes.list': z.strictObject({
		entity_type: z.enum(['task']).describe('The kind of parent record.'),
		entity_id: id.describe('The parent record Id.'),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Only notes created or updated at or after this instant.'),
		is_pinned: z
			.boolean()
			.optional()
			.describe('Only notes with this pinned state.'),
		include_attachments: z
			.boolean()
			.optional()
			.describe('Include the files attached to each note.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'notes.create': z
		.strictObject({
			entity_type: z.enum(['task']).describe('The kind of parent record.'),
			entity_id: id.describe('The parent record Id.'),
			attachments: z
				.array(attachmentEditModelInput)
				.nullable()
				.optional()
				.describe(
					'Files to attach on creation, previously uploaded with entity_type=note. Manage later attachments through the attachment endpoints.',
				),
			body: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The note body text. May be blank when the note has at least one attachment.',
				),
			is_pinned: z
				.boolean()
				.optional()
				.describe(
					"Whether the note is pinned to the top of its parent's note list.",
				),
		})
		.refine(
			(value) => value.body || value.attachments?.length,
			'Give a body or an attachment',
		),
	'notes.get': z.strictObject({ id: segment.describe('The note Id.') }),
	'notes.update': z
		.strictObject({
			id: segment.describe('The Id of the note to update.'),
			body: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The note body text. May be blank when the note has at least one attachment.',
				),
			is_pinned: z
				.boolean()
				.optional()
				.describe(
					"Whether the note is pinned to the top of its parent's note list.",
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'notes.delete': z.strictObject({
		id: segment.describe('The Id of the note to remove.'),
	}),
	'owners.list': z.strictObject({
		active: z.boolean().optional().describe('Filter by status.'),
		include_tags: z
			.boolean()
			.optional()
			.describe('Include tags collection on results.'),
		include_fields: z
			.boolean()
			.optional()
			.describe('Include fields collection on results.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'owners.get': z.strictObject({
		id: segment.describe('The owner unqiue Id.'),
	}),
	'payments.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for payments created or changed since a specific date (UTC).',
			),
		booking_id: id
			.optional()
			.describe('Filter for payments attached to a booking.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'payments.get': z.strictObject({
		id: segment.describe('The payment unqiue Id.'),
	}),
	'properties.list': z.strictObject({
		payment_method_id: id
			.optional()
			.describe('Filter by applicable payment method.'),
		availability_start_date: z.iso
			.date()
			.optional()
			.describe(
				'Filter by availability start date (calendar date in property timezone).',
			),
		availability_end_date: z.iso
			.date()
			.optional()
			.describe(
				'Filter by availability end date (calendar date in property timezone).',
			),
		active: z.boolean().optional().describe('Filter by status.'),
		include_tags: z
			.boolean()
			.optional()
			.describe('Include tags collection on results.'),
		include_fields: z
			.boolean()
			.optional()
			.describe('Include fields collection on results.'),
		include_listing_numbers: z
			.boolean()
			.optional()
			.describe('Include listing numbers collection on results.'),
		include_rules: z
			.boolean()
			.optional()
			.describe(
				'Include the stay, booking window, and payment rules on results.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'properties.get': z.strictObject({
		id: segment.describe('The property unqiue Id.'),
	}),
	'properties.search': z.strictObject({
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe("Property ID's to filter."),
		available_from: z.iso
			.date()
			.optional()
			.describe(
				'Start of availability range (calendar date in property timezone).',
			),
		available_to: z.iso
			.date()
			.optional()
			.describe(
				'End of availability range (calendar date in property timezone).',
			),
		guests_min: z
			.number()
			.int()
			.optional()
			.describe('Start of guest range to check.'),
		guests_max: z
			.number()
			.int()
			.optional()
			.describe('End of guest range to check.'),
		pets_allowed: z.boolean().optional().describe('Filter by pets allowed.'),
		children_allowed: z
			.boolean()
			.optional()
			.describe('Filter by children allowed.'),
		bedrooms_min: z
			.number()
			.int()
			.optional()
			.describe('Start of bedrooms range to check.'),
		bedrooms_max: z
			.number()
			.int()
			.optional()
			.describe('End of bedrooms range to check.'),
		rate_min: z.number().optional().describe('Start of rate range to check.'),
		rate_max: z.number().optional().describe('End of rate range to check.'),
		include_tag_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Tag IDs to include.'),
		exclude_tag_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Tag IDs to exclude.'),
		evaluate_rules: z
			.boolean()
			.optional()
			.describe(
				'If true, evaluate availability rules for otherwise matching properties and populate the RuleViolations list with any violations. Must also set available_from and available_to.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'quotes.list': z.strictObject({
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Filter to only these properties.'),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for quotes created or changed since a specific date (UTC).',
			),
		include_tags: z
			.boolean()
			.optional()
			.describe('Include tags collection on results.'),
		include_guest: z
			.boolean()
			.optional()
			.describe('Include partial guest details on results.'),
		include_charges: z
			.boolean()
			.optional()
			.describe('Include charges collection on results. Default is false.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'quotes.create': z
		.strictObject({
			adults: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of adults.'),
			arrival: z.iso
				.date()
				.describe(
					'The quoted date of arrival in property time zone in yyyy-MM-dd format, e.g. 2024-10-31.',
				),
			check_in: clock
				.nullable()
				.optional()
				.describe(
					'The quoted arrival checkin time in property time zone in 24 hour HH:mm format, e.g. 16:00. (NULL use property default)',
				),
			check_out: clock
				.nullable()
				.optional()
				.describe(
					'The quoted departure checkout time in property time zone in 24 hour HH:mm format, e.g. 09:00. (NULL use property default)',
				),
			children: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of children.'),
			departure: z.iso
				.date()
				.describe(
					'The quoted date of departure in property time zone in yyyy-MM-dd format, e.g. 2024-10-31.',
				),
			discount_code: z
				.string()
				.nullable()
				.optional()
				.describe('Optional discount code to apply to the quote.'),
			expires_utc: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional()
				.describe(
					'The date this quote expires (UTC). Omit to use property default (QuoteExpirationDays).',
				),
			generate_charges: z
				.boolean()
				.optional()
				.describe(
					'false leaves the quote without charges. Otherwise OwnerRez calculates them',
				),
			guest_id: id.describe(
				"The ID of the guest this quote was created for. Required unless test is true. An update can change the guest but not remove it. For a visitor whose details aren't known yet, create the guest first with contacts.create, which needs no fields.",
			),
			infants: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of infants.'),
			listing_site_id: id
				.nullable()
				.optional()
				.describe(
					'The listing site this quote is attributed to. Use the Id from the listing sites endpoints.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Notes about this quote.'),
			pets: z.number().int().optional().describe('The quoted number of pets.'),
			property_id: id.describe('The quoted property ID.'),
			redirect_after_booking_url: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Where to send the guest after they complete a booking from this quote, overriding the property's setting. Must be an http:// or https:// URL. A value with no scheme, such as example.com, gets https:// added. Omit, null, or blank to use the property's setting.",
				),
			validate_rules: z
				.boolean()
				.optional()
				.describe(
					'Whether to validate property rules (min/max nights, etc.). Default is true.',
				),
		})
		.refine(
			(value) =>
				!value.arrival || !value.departure || value.arrival < value.departure,
			'departure has to come after arrival',
		),
	'quotes.preview': z
		.strictObject({
			adults: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of adults.'),
			arrival: z.iso
				.date()
				.describe(
					'The quoted date of arrival in property time zone in yyyy-MM-dd format, e.g. 2024-10-31.',
				),
			check_in: clock
				.nullable()
				.optional()
				.describe(
					'The quoted arrival checkin time in property time zone in 24 hour HH:mm format, e.g. 16:00. (NULL use property default)',
				),
			check_out: clock
				.nullable()
				.optional()
				.describe(
					'The quoted departure checkout time in property time zone in 24 hour HH:mm format, e.g. 09:00. (NULL use property default)',
				),
			children: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of children.'),
			departure: z.iso
				.date()
				.describe(
					'The quoted date of departure in property time zone in yyyy-MM-dd format, e.g. 2024-10-31.',
				),
			discount_code: z
				.string()
				.nullable()
				.optional()
				.describe('Optional discount code to apply to the quote.'),
			generate_charges: z
				.boolean()
				.optional()
				.describe(
					'Whether to generate charges on the quote. Default is true. In an update, when true, charges will be regenerated (reset).',
				),
			infants: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of infants.'),
			listing_site_id: id
				.nullable()
				.optional()
				.describe(
					'The listing site this quote is attributed to. Use the Id from the listing sites endpoints.',
				),
			pets: z.number().int().optional().describe('The quoted number of pets.'),
			property_id: id.describe('The quoted property ID.'),
			validate_rules: z
				.boolean()
				.optional()
				.describe(
					'Whether to validate property rules (min/max nights, etc.). Default is true.',
				),
		})
		.refine(
			(value) =>
				!value.arrival || !value.departure || value.arrival < value.departure,
			'departure has to come after arrival',
		),
	'quotes.get': z.strictObject({
		id: segment.describe('The quote unqiue Id.'),
	}),
	'quotes.update': z
		.strictObject({
			id: segment.describe('The Id of the quote to update.'),
			adults: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of adults.'),
			arrival: z.iso
				.date()
				.optional()
				.describe(
					'The quoted date of arrival in property time zone in yyyy-MM-dd format, e.g. 2024-10-31.',
				),
			check_in: clock
				.nullable()
				.optional()
				.describe(
					'The quoted arrival checkin time in property time zone in 24 hour HH:mm format, e.g. 16:00. (NULL use property default)',
				),
			check_out: clock
				.nullable()
				.optional()
				.describe(
					'The quoted departure checkout time in property time zone in 24 hour HH:mm format, e.g. 09:00. (NULL use property default)',
				),
			children: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of children.'),
			departure: z.iso
				.date()
				.optional()
				.describe(
					'The quoted date of departure in property time zone in yyyy-MM-dd format, e.g. 2024-10-31.',
				),
			discount_code: z
				.string()
				.nullable()
				.optional()
				.describe('Optional discount code to apply to the quote.'),
			expires_utc: z.iso
				.datetime({ offset: true, local: true })
				.nullable()
				.optional()
				.describe(
					'The date this quote expires (UTC). Omit to use property default (QuoteExpirationDays).',
				),
			generate_charges: z
				.boolean()
				.optional()
				.describe(
					'true calculates the charges anew and replaces all of them, also prices set by hand. They stay as they are when it is left out',
				),
			guest_id: id
				.optional()
				.describe(
					"The ID of the guest this quote was created for. Required unless test is true. An update can change the guest but not remove it. For a visitor whose details aren't known yet, create the guest first with contacts.create, which needs no fields.",
				),
			infants: z
				.number()
				.int()
				.optional()
				.describe('The quoted number of infants.'),
			listing_site_id: id
				.nullable()
				.optional()
				.describe(
					'The listing site this quote is attributed to. Use the Id from the listing sites endpoints.',
				),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe('Notes about this quote.'),
			pets: z.number().int().optional().describe('The quoted number of pets.'),
			property_id: id.optional().describe('The quoted property ID.'),
			redirect_after_booking_url: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Where to send the guest after they complete a booking from this quote, overriding the property's setting. Must be an http:// or https:// URL. A value with no scheme, such as example.com, gets https:// added. Omit, null, or blank to use the property's setting.",
				),
			validate_rules: z
				.boolean()
				.optional()
				.describe(
					'Whether to validate property rules (min/max nights, etc.). Default is true.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!value.arrival || !value.departure || value.arrival < value.departure,
			'departure has to come after arrival',
		),
	'quotes.setHold': z.strictObject({
		id: segment.describe('The Id of the quote to update.'),
		expires_utc: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'When the quote expires, and its hold with it, in UTC. Needed to hold a quote that has expired',
			),
		hold_dates: z
			.boolean()
			.describe(
				'true closes the dates of the quote on the calendar, false opens them again',
			),
	}),
	'quotes.delete': z.strictObject({
		id: segment.describe('The Id of the quote to remove.'),
	}),
	'refunds.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for refunds created or changed since a specific date (UTC).',
			),
		booking_id: id
			.optional()
			.describe('Filter for refunds attached to a booking.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'refunds.get': z.strictObject({
		id: segment.describe('The refund unqiue Id.'),
	}),
	'reviews.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('The timestamp to filter reviews by.'),
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('One or more property ids to filter reviews by.'),
		property_id: id
			.optional()
			.describe(
				'A single property id to filter reviews by. Alias for property_ids; if both are supplied they are merged.',
			),
		active: z
			.boolean()
			.optional()
			.describe('Filter reviews by their active (visible) status.'),
		host_review: z
			.boolean()
			.optional()
			.describe('True to include host reviews of the guest.'),
		include_guest: z
			.boolean()
			.optional()
			.describe('True to include guest information.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'reviews.get': z.strictObject({ id: segment.describe('The review Id.') }),
	'spotRates.list': z.strictObject({
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Property IDs to include. All accessible properties when it is left out.',
			),
		from: z.iso
			.date()
			.optional()
			.describe(
				'Earliest override date (property-local calendar date, inclusive).',
			),
		to: z.iso
			.date()
			.optional()
			.describe(
				'Latest override date (property-local calendar date, inclusive).',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'spotRates.update': z
		.strictObject({
			rates: z
				.array(
					z.strictObject({
						amount: z
							.number()
							.nullable()
							.optional()
							.describe(
								'The nightly rate, from 1 to 9999999999999.99 with at most 2 decimal places. (NULL use seasonal default)',
							),
						currency: z
							.string()
							.optional()
							.describe(
								'The 3-character currency in which the amount is specified. This field is used only In an update. The currency supplied must match the currency configured for the property in OwnerRez. It is not included in responses.',
							),
						date: z.iso
							.date()
							.describe(
								'The date on which this spot rate is effective. Forms a unique key along with PropertyId.',
							),
						is_arrival_disallowed: z
							.boolean()
							.nullable()
							.optional()
							.describe('Disallow arrival. (NULL use season or property rule)'),
						is_departure_disallowed: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Disallow departure. (NULL use season or property rule)',
							),
						is_gap_required: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Only allow either arrival or departure on this day, not both. If this property is set to true, arrival and departure values will be ignored.',
							),
						max_nights: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe(
								'The maximum number of nights. (NULL use season or property rule)',
							),
						min_nights: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe(
								'The minimum number of nights. (NULL use season or property rule)',
							),
						overrides_gap_arrival: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Should the arrival rule apply even if there are gap rules.',
							),
						overrides_gap_departure: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Should the departure rule apply even if there are gap rules.',
							),
						overrides_gap_min_nights: z
							.boolean()
							.nullable()
							.optional()
							.describe(
								'Should the minimum number of nights apply even if there are gap rules.',
							),
						property_id: id.describe(
							'The ID of the property to which this spot rate applies. Forms a unique key along with Date.',
						),
					}),
				)
				.min(1)
				.max(1000)
				.describe(
					'Nights to change. Send only the values that change. null takes a value back to the season or property',
				),
		})
		.refine(
			(value) =>
				value.rates.every((night) =>
					Object.entries(night).some(
						([name, item]) =>
							item !== undefined &&
							!['property_id', 'date', 'currency'].includes(name),
					),
				),
			'Give at least one value for each night',
		),
	'surcharges.get': z.strictObject({ id: segment }),
	'surcharges.update': z
		.strictObject({
			id: segment,
			active: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is active.'),
			amount: z
				.number()
				.optional()
				.describe(
					'The base amount of the surcharge. Always a positive value, with at most 4 decimal places and less than 10000000000000. A write that sends amounts without amount sets it to the largest tier amount, or for a discount the smallest.',
				),
			amount_multiplier: z
				.enum([
					'per_night',
					'per_stay',
					'per_increment',
					'per_night_and_increment',
				])
				.optional()
				.describe(
					'The multiplier type for the surcharge amount (PerStay, PerNight, PerPerson, PerIncrement, etc.).',
				),
			amounts: z
				.array(surchargeAmountModelInput)
				.optional()
				.describe(
					'Tiered amount rules. In an update, replaces all existing tiers.',
				),
			auto_generate_description: z
				.boolean()
				.optional()
				.describe(
					'When true, a booking\'s charge line adds after the description, where they apply, the count it charges for, "based on" and the amount, and the nights it covers. It does not replace the description.',
				),
			category: z
				.enum([
					'additional_bed',
					'administrative',
					'air_conditioning',
					'arrival_early',
					'arrival_late',
					'association_property',
					'baby_bed',
					'booking',
					'booking_early',
					'booking_late',
					'city_tax',
					'class',
					'cleaning',
					'club',
					'concierge',
					'consumption',
					'daily_cleaning',
					'departure_early',
					'departure_late',
					'deposit_damage',
					'electricity',
					'energy',
					'equipment',
					'final_cleaning',
					'food',
					'gardening',
					'gas',
					'guest',
					'heating',
					'high_chair',
					'hot_tub',
					'internet',
					'labor',
					'laundry',
					'linens',
					'linens_bath',
					'linens_bed',
					'management',
					'oil',
					'on_site_payment_method',
					'parking',
					'pet',
					'phone',
					'pool',
					'pool_heating',
					'property_fee',
					'rent',
					'reservation',
					'resort',
					'service',
					'spa',
					'tax',
					'toiletries',
					'tour',
					'tourist_tax',
					'transportation',
					'utensils_cleaning',
					'utensils_food',
					'vehicle',
					'waiver_damage',
					'water',
					'water_craft',
					'water_craft_mooring',
					'water_drinking',
					'wood',
					'discount',
					'cancellation_fee',
					'other',
				])
				.optional()
				.describe(
					'The category of the surcharge (e.g., Cleaning, Pet, Administrative, etc.). Obsolete categories are refused on create and when an update sends them, except rent on a discount or rate adjustment; standard discounts are saved as rent.',
				),
			commission: surchargeCommissionModelInput
				.optional()
				.describe(
					'Commission settings controlling how this surcharge is split between owner and property manager.',
				),
			criteria: z
				.array(entityCriteriaViewModelInput)
				.optional()
				.describe(
					'Conditions that limit when the surcharge applies. The field and operator values each type accepts are listed on field. Property, listing site and season conditions use property_ids, listing_site_ids and season_ids instead.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'The description of the surcharge (maximum 256 characters). HTML content, such as a tag or the sequence &#, is rejected with a validation error. Required on create when type is complex, and never blank. A create of any other type that leaves it out takes the type\'s name, such as "Length of Stay".',
				),
			expense_amount: z
				.number()
				.optional()
				.describe(
					'The expense amount (minimum 0), with at most 2 decimal places and less than 10000000000000.',
				),
			expense_calculation: z
				.enum(['none', 'split', 'all'])
				.optional()
				.describe(
					'How the surcharge is allocated as an expense: none, split, or all. Sending a nonzero expense_amount requires split. On create, omitting this field with a nonzero expense_amount defaults to split. In an update, sending a nonzero expense_amount changes an omitted none calculation to split; other omitted calculations are preserved.',
				),
			expense_category_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense category.'),
			expense_date_type: z
				.enum([
					'arrival_date',
					'departure_date',
					'booked_date',
					'canceled_date',
					'transaction_date',
				])
				.optional()
				.describe('The booking date type for the expense.'),
			expense_description: z
				.string()
				.optional()
				.describe('The description of the expense.'),
			expense_vendor_contact_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense vendor contact.'),
			explanation: z
				.string()
				.optional()
				.describe(
					'Additional explanation text displayed to guests, as HTML. A save keeps formatting tags such as bold, italic, lists, tables, images and links, removes any other tag with its content, and removes event attributes such as onclick and javascript: or vbscript: links; the response returns the saved text.',
				),
			increment: surchargeIncrementModelInput
				.optional()
				.describe(
					'Increment settings for multiplier-based surcharges (PerIncrement or PerNightAndIncrement).',
				),
			is_applicable_to_rent_only: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge is applicable to rent only (when IsPercent is true).',
				),
			is_expense_pre_deduct_pm: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the expense should be pre-deducted from the property manager.',
				),
			is_percent: z
				.boolean()
				.optional()
				.describe('Indicates whether the amount is a percentage of rent.'),
			is_taxable: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is taxable.'),
			listing_site_ids: z
				.array(id)
				.optional()
				.describe(
					'Listing site IDs this surcharge applies to. Used with listing_site_scope.',
				),
			listing_site_scope: z
				.enum(['exclude', 'include', 'all'])
				.optional()
				.describe(
					'Whether the listing site list is an inclusion or exclusion list, or all.',
				),
			mode: z
				.enum(['automatic', 'optional', 'manual', 'code', 'offline'])
				.optional()
				.describe(
					'The mode of the surcharge (Automatic, Optional, Manual, Code, or Offline).',
				),
			place_under_tax: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge should be placed under tax line items. Cannot be true if IsTaxable is true.',
				),
			position: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The display position/order of the surcharge (minimum 0).'),
			property_ids: z
				.array(id)
				.optional()
				.describe(
					'Property IDs this surcharge applies to. Used with property_scope.',
				),
			property_scope: z
				.enum(['exclude', 'include', 'all'])
				.optional()
				.describe(
					'Whether the property list is an inclusion or exclusion list, or all.',
				),
			season_ids: z
				.array(id)
				.optional()
				.describe(
					'Season IDs this surcharge applies to. Used with season_scope.',
				),
			season_scope: z
				.enum(['exclude', 'include', 'all'])
				.optional()
				.describe(
					'Whether the season list is an inclusion or exclusion list, or all.',
				),
			show_as_rent: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge should be shown as rent.'),
			type: z
				.enum([
					'complex',
					'rate_adjustment',
					'guest_fee',
					'pet_fee',
					'cleaning_fee',
					'linen_fee',
					'other_fee',
					'length_of_stay_discount',
					'last_minute_discount',
					'early_bird_discount',
					'audience_promotion',
					'member_promotion',
					'new_listing_discount',
					'high_rated_guest_discount',
				])
				.optional()
				.describe(
					'The type of surcharge (e.g., Complex, RateAdjustment, GuestFee, CleaningFee, etc.). Required on create. An update accepts the stored type and refuses any other.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				(
					[
						['property_ids', 'property_scope'],
						['listing_site_ids', 'listing_site_scope'],
						['season_ids', 'season_scope'],
					] as const
				).every(([ids, scope]) =>
					value[scope] === 'include' || value[scope] === 'exclude'
						? Boolean(value[ids]?.length)
						: value[ids] === undefined,
				),
			'Give property_ids together with property_scope include or exclude, and the same for listing sites and seasons',
		),
	'surcharges.delete': z.strictObject({
		id: segment.describe('The Id of the surcharge to remove.'),
	}),
	'surcharges.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Filter for records created or changed since a specific date (UTC).',
			),
		active: z.boolean().optional().describe('Filter by active status.'),
		type: z
			.array(
				z.enum([
					'complex',
					'rate_adjustment',
					'guest_fee',
					'pet_fee',
					'cleaning_fee',
					'linen_fee',
					'other_fee',
					'length_of_stay_discount',
					'last_minute_discount',
					'early_bird_discount',
					'audience_promotion',
					'member_promotion',
					'new_listing_discount',
					'high_rated_guest_discount',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Filter by type (comma-separated, e.g. CleaningFee, LengthOfStayDiscount).',
			),
		category: z
			.enum([
				'additional_bed',
				'administrative',
				'air_conditioning',
				'arrival_early',
				'arrival_late',
				'association_property',
				'baby_bed',
				'booking',
				'booking_early',
				'booking_late',
				'city_tax',
				'class',
				'cleaning',
				'club',
				'concierge',
				'consumption',
				'daily_cleaning',
				'departure_early',
				'departure_late',
				'deposit_damage',
				'electricity',
				'energy',
				'equipment',
				'final_cleaning',
				'food',
				'gardening',
				'gas',
				'guest',
				'heating',
				'high_chair',
				'hot_tub',
				'internet',
				'labor',
				'laundry',
				'linens',
				'linens_bath',
				'linens_bed',
				'management',
				'oil',
				'on_site_payment_method',
				'parking',
				'pet',
				'phone',
				'pool',
				'pool_heating',
				'property_fee',
				'rent',
				'reservation',
				'resort',
				'service',
				'spa',
				'tax',
				'toiletries',
				'tour',
				'tourist_tax',
				'transportation',
				'utensils_cleaning',
				'utensils_food',
				'vehicle',
				'waiver_damage',
				'water',
				'water_craft',
				'water_craft_mooring',
				'water_drinking',
				'wood',
				'discount',
				'cancellation_fee',
				'other',
			])
			.optional()
			.describe('Filter by income category.'),
		mode: z
			.enum(['automatic', 'optional', 'manual', 'code', 'offline'])
			.optional()
			.describe('Filter by mode (Automatic, Optional, Manual, Code, Offline).'),
		property_id: id
			.optional()
			.describe('Filter to records applicable to a specific property.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'surcharges.create': z
		.strictObject({
			criteria: z
				.array(
					z.strictObject({
						field: z
							.enum([
								'arrival_days_from_now',
								'departure_days_from_now',
								'nights',
								'guests',
								'adults',
								'children',
								'pets',
								'booked_date',
								'arrival_date',
								'departure_date',
								'arrival_day_of_week',
								'arrival_day_of_month',
								'arrival_month_of_year',
								'departure_day_of_week',
								'departure_day_of_month',
								'departure_month_of_year',
								'booked_day_of_week',
								'booked_day_of_month',
								'booked_month_of_year',
								'has_holiday',
								'season',
								'property',
								'listing_site',
								'tag',
								'arrival_gap',
								'departure_gap',
								'arrival_or_departure_gap',
								'email_address_status',
								'payment_status',
								'deposit_status',
								'security_deposit_status',
								'card_on_file_status',
								'payment_method_status',
								'renter_agreement_status',
								'travel_insurance_status',
								'pending_status',
								'inquiry_status',
								'has_comment',
								'inquiry_source',
								'has_phone_number',
								'received_time',
								'quote_status',
								'dates_held',
								'created_on_channel',
								'guest_review_status',
								'door_code_status',
								'is_early_check_in',
								'is_late_checkout',
								'surcharge',
								'discount',
								'is_repeat_guest',
								'booked_to_arrival_days',
								'booked_to_departure_days',
								'sentiment_status',
								'booking_type',
								'stay_date',
							])
							.optional()
							.describe(
								'The booking attribute the condition tests. Fields each surcharge type accepts: - complex: nights, guests, adults, children, pets, booked_date, arrival_date, departure_date, arrival_day_of_week, arrival_day_of_month, arrival_month_of_year, departure_day_of_week, departure_day_of_month, departure_month_of_year, booked_day_of_week, booked_day_of_month, booked_month_of_year, has_holiday, booked_to_arrival_days, booked_to_departure_days, booking_type. - rate_adjustment: arrival_date, arrival_month_of_year, booked_to_arrival_days, booking_type. - guest_fee, pet_fee, cleaning_fee, linen_fee, other_fee: booking_type. - length_of_stay_discount, last_minute_discount, early_bird_discount: arrival_date, arrival_month_of_year, booking_type. - audience_promotion: arrival_date, arrival_month_of_year, booked_to_arrival_days, booking_type, stay_date; with listing_site_ids [15] (Airbnb): stay_date.',
							),
						friendly_summary: z
							.string()
							.optional()
							.describe(
								'A readable summary of the condition. Ignored in changes.',
							),
						operator: z
							.enum([
								'equal_to',
								'greater_than',
								'greater_than_or_equal_to',
								'less_than',
								'less_than_or_equal_to',
								'not_equal_to',
								'on',
								'after',
								'on_or_after',
								'before',
								'on_or_before',
								'not_on',
								'yes',
								'no',
								'between',
								'in_list',
								'in_entity_list',
								'not_in_entity_list',
								'intersect_entity_list',
								'not_intersect_entity_list',
								'standard',
								'early',
								'late',
								'new_guest',
								'repeat_guest',
							])
							.optional()
							.describe(
								'How the field is compared, such as on_or_after, between or not_in_entity_list. Each field accepts its own operators, listed on field.',
							),
						value: z
							.string()
							.optional()
							.describe(
								'The value compared against, for fields that take one value.',
							),
						value_to: z
							.string()
							.optional()
							.describe('The upper bound when Operator is Between.'),
						values: z
							.array(z.string())
							.optional()
							.describe(
								"The condition's list of values, such as property IDs or status names like paid_in_full. A Stay Date entry carries its excluded nights here as yyyy-MM-dd dates. Creates and updates read this list for Stay Date and Booking Type. Booking Type takes guest or owner; a single selection can also be sent in value. Saved nights before today stay on the condition whether or not they are sent, and sent nights before today that it doesn't hold are dropped; the response lists the nights saved. A Stay Date entry needs at least one night. To remove the condition and all its nights, leave its entry out of criteria.",
							),
					}),
				)
				.optional()
				.describe(
					'Conditions that limit when the surcharge applies. The field and operator values each type accepts are listed on field. Property, listing site and season conditions use property_ids, listing_site_ids and season_ids instead.',
				),
			active: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is active.'),
			amount: z
				.number()
				.optional()
				.describe(
					'The base amount of the surcharge. Always a positive value, with at most 4 decimal places and less than 10000000000000. A write that sends amounts without amount sets it to the largest tier amount, or for a discount the smallest.',
				),
			amount_multiplier: z
				.enum([
					'per_night',
					'per_stay',
					'per_increment',
					'per_night_and_increment',
				])
				.optional()
				.describe(
					'The multiplier type for the surcharge amount (PerStay, PerNight, PerPerson, PerIncrement, etc.).',
				),
			amounts: z
				.array(surchargeAmountModelInput)
				.optional()
				.describe(
					'Tiered amount rules. In an update, replaces all existing tiers.',
				),
			auto_generate_description: z
				.boolean()
				.optional()
				.describe(
					'When true, a booking\'s charge line adds after the description, where they apply, the count it charges for, "based on" and the amount, and the nights it covers. It does not replace the description.',
				),
			category: z
				.enum([
					'additional_bed',
					'administrative',
					'air_conditioning',
					'arrival_early',
					'arrival_late',
					'association_property',
					'baby_bed',
					'booking',
					'booking_early',
					'booking_late',
					'city_tax',
					'class',
					'cleaning',
					'club',
					'concierge',
					'consumption',
					'daily_cleaning',
					'departure_early',
					'departure_late',
					'deposit_damage',
					'electricity',
					'energy',
					'equipment',
					'final_cleaning',
					'food',
					'gardening',
					'gas',
					'guest',
					'heating',
					'high_chair',
					'hot_tub',
					'internet',
					'labor',
					'laundry',
					'linens',
					'linens_bath',
					'linens_bed',
					'management',
					'oil',
					'on_site_payment_method',
					'parking',
					'pet',
					'phone',
					'pool',
					'pool_heating',
					'property_fee',
					'rent',
					'reservation',
					'resort',
					'service',
					'spa',
					'tax',
					'toiletries',
					'tour',
					'tourist_tax',
					'transportation',
					'utensils_cleaning',
					'utensils_food',
					'vehicle',
					'waiver_damage',
					'water',
					'water_craft',
					'water_craft_mooring',
					'water_drinking',
					'wood',
					'discount',
					'cancellation_fee',
					'other',
				])
				.optional()
				.describe(
					'The category of the surcharge (e.g., Cleaning, Pet, Administrative, etc.). Obsolete categories are refused on create and when an update sends them, except rent on a discount or rate adjustment; standard discounts are saved as rent.',
				),
			commission: surchargeCommissionModelInput
				.optional()
				.describe(
					'Commission settings controlling how this surcharge is split between owner and property manager.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'The description of the surcharge (maximum 256 characters). HTML content, such as a tag or the sequence &#, is rejected with a validation error. Required on create when type is complex, and never blank. A create of any other type that leaves it out takes the type\'s name, such as "Length of Stay".',
				),
			expense_amount: z
				.number()
				.optional()
				.describe(
					'The expense amount (minimum 0), with at most 2 decimal places and less than 10000000000000.',
				),
			expense_calculation: z
				.enum(['none', 'split', 'all'])
				.optional()
				.describe(
					'How the surcharge is allocated as an expense: none, split, or all. Sending a nonzero expense_amount requires split. On create, omitting this field with a nonzero expense_amount defaults to split. In an update, sending a nonzero expense_amount changes an omitted none calculation to split; other omitted calculations are preserved.',
				),
			expense_category_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense category.'),
			expense_date_type: z
				.enum([
					'arrival_date',
					'departure_date',
					'booked_date',
					'canceled_date',
					'transaction_date',
				])
				.nullable()
				.optional()
				.describe('The booking date type for the expense.'),
			expense_description: z
				.string()
				.optional()
				.describe('The description of the expense.'),
			expense_vendor_contact_id: id
				.nullable()
				.optional()
				.describe('The ID of the expense vendor contact.'),
			explanation: z
				.string()
				.optional()
				.describe(
					'Additional explanation text displayed to guests, as HTML. A save keeps formatting tags such as bold, italic, lists, tables, images and links, removes any other tag with its content, and removes event attributes such as onclick and javascript: or vbscript: links; the response returns the saved text.',
				),
			increment: surchargeIncrementModelInput
				.optional()
				.describe(
					'Increment settings for multiplier-based surcharges (PerIncrement or PerNightAndIncrement).',
				),
			is_applicable_to_rent_only: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge is applicable to rent only (when IsPercent is true).',
				),
			is_expense_pre_deduct_pm: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the expense should be pre-deducted from the property manager.',
				),
			is_percent: z
				.boolean()
				.optional()
				.describe('Indicates whether the amount is a percentage of rent.'),
			is_taxable: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge is taxable.'),
			listing_site_ids: z
				.array(id)
				.optional()
				.describe(
					'Listing site IDs this surcharge applies to. Used with listing_site_scope.',
				),
			listing_site_scope: z
				.enum(['exclude', 'include', 'all'])
				.nullable()
				.optional()
				.describe(
					'Whether the listing site list is an inclusion or exclusion list, or all.',
				),
			mode: z
				.enum(['automatic', 'optional', 'manual', 'code', 'offline'])
				.optional()
				.describe(
					'The mode of the surcharge (Automatic, Optional, Manual, Code, or Offline).',
				),
			place_under_tax: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether this surcharge should be placed under tax line items. Cannot be true if IsTaxable is true.',
				),
			position: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The display position/order of the surcharge (minimum 0).'),
			property_ids: z
				.array(id)
				.optional()
				.describe(
					'Property IDs this surcharge applies to. Used with property_scope.',
				),
			property_scope: z
				.enum(['exclude', 'include', 'all'])
				.nullable()
				.optional()
				.describe(
					'Whether the property list is an inclusion or exclusion list, or all.',
				),
			season_ids: z
				.array(id)
				.optional()
				.describe(
					'Season IDs this surcharge applies to. Used with season_scope.',
				),
			season_scope: z
				.enum(['exclude', 'include', 'all'])
				.nullable()
				.optional()
				.describe(
					'Whether the season list is an inclusion or exclusion list, or all.',
				),
			show_as_rent: z
				.boolean()
				.optional()
				.describe('Indicates whether this surcharge should be shown as rent.'),
			type: z
				.enum([
					'complex',
					'rate_adjustment',
					'guest_fee',
					'pet_fee',
					'cleaning_fee',
					'linen_fee',
					'other_fee',
					'length_of_stay_discount',
					'last_minute_discount',
					'early_bird_discount',
					'audience_promotion',
					'member_promotion',
					'new_listing_discount',
					'high_rated_guest_discount',
				])
				.optional()
				.describe(
					'The type of surcharge (e.g., Complex, RateAdjustment, GuestFee, CleaningFee, etc.). Required on create. An update accepts the stored type and refuses any other.',
				),
		})
		.refine(
			(value) =>
				(
					[
						['property_ids', 'property_scope'],
						['listing_site_ids', 'listing_site_scope'],
						['season_ids', 'season_scope'],
					] as const
				).every(([ids, scope]) =>
					value[scope] === 'include' || value[scope] === 'exclude'
						? Boolean(value[ids]?.length)
						: value[ids] === undefined,
				),
			'Give property_ids together with property_scope include or exclude, and the same for listing sites and seasons',
		),
	'tagDefinitions.list': z.strictObject({
		active: z.boolean().optional().describe('Filter by active status.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'tagDefinitions.create': z.strictObject({
		color: z.string().optional(),
		description: z.string().optional(),
		name: z.string(),
		title: z.string().optional(),
	}),
	'tagDefinitions.get': z.strictObject({
		id: segment.describe('The tag definition unqiue Id.'),
	}),
	'tagDefinitions.update': z
		.strictObject({
			id: segment,
			color: z.string().optional(),
			description: z.string().optional(),
			name: z.string().optional(),
			title: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'tagDefinitions.delete': z.strictObject({
		id: segment.describe('The Id of the tag definition to remove.'),
	}),
	'tags.list': z.strictObject({
		entity_id: id.describe('The ID of the entity.'),
		entity_type: z
			.enum([
				'booking',
				'inquiry',
				'property',
				'quote',
				'guest',
				'blocked_off_time',
				'owner',
			])
			.describe('The type of the entity.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'tags.create': z
		.strictObject({
			entity_id: id.describe('The ID of the record to tag.'),
			entity_type: z
				.enum([
					'booking',
					'inquiry',
					'property',
					'quote',
					'guest',
					'blocked_off_time',
					'owner',
				])
				.describe(
					'The type of the record to tag. Not all types support tagging. Review tag support articles for supported types.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'The name of the tag. Only used if tag_definition_id is not specified.',
				),
			tag_definition_id: id
				.optional()
				.describe(
					'The ID of the tag definition. If not specified, name will be used to match or create a new tag definition.',
				),
		})
		.refine(
			(value) => value.name || value.tag_definition_id !== undefined,
			'Give a name or tag_definition_id',
		),
	'tags.removeByName': z.strictObject({
		name: z.string().describe('The name of the tag to remove.'),
		entity_id: id.describe('The ID of the entity.'),
		entity_type: z
			.enum([
				'booking',
				'inquiry',
				'property',
				'quote',
				'guest',
				'blocked_off_time',
				'owner',
			])
			.describe('The type of the entity.'),
	}),
	'tags.get': z.strictObject({ id: segment.describe('The tag unqiue Id.') }),
	'tags.remove': z.strictObject({
		id: segment.describe('The Id of the tag to remove.'),
	}),
	'tasks.list': z.strictObject({
		booking_id: id.optional().describe('Only tasks for this booking.'),
		assigned_to_user_id: id
			.optional()
			.describe('Only tasks assigned to this user.'),
		status: z
			.array(
				z.enum([
					'open',
					'completed',
					'already_handled',
					'no_action_needed',
					'outdated',
					'duplicate',
					'guest_resolved',
					'cancelled_by_guest',
					'reset',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Only tasks with any of these statuses (comma-separated, e.g. open,completed).',
			),
		category: z
			.array(
				z.enum([
					'unknown',
					'booking_new',
					'booking_change',
					'booking_cancel',
					'cleaning',
					'maintenance',
					'guest_request',
					'other',
					'info_suggestion',
					'message_review',
					'merge_suggestion',
					'wizard_property_review',
					'wizard_connect_pricing_tool',
					'wizard_customize_renter_agreement',
					'wizard_connect_payment_processor',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Only tasks in any of these categories (comma-separated, e.g. cleaning,maintenance).',
			),
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only tasks created, updated, or with note or attachment activity on or after this date and time (UTC). The latest of those times is returned as updated_utc.',
			),
		include_notes: z
			.boolean()
			.optional()
			.describe('Include notes on each task.'),
		include_attachments: z
			.boolean()
			.optional()
			.describe('Include task attachments and attachments on included notes.'),
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				"Only tasks for these properties, using the booking's property when the task has none.",
			),
		from_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only tasks due on or after this instant (UTC). A cleaning task with work stages is matched by its due_utc.',
			),
		to_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only tasks due before this instant (UTC, exclusive). A cleaning task with work stages is matched by its due_utc.',
			),
		thread_id: id.optional().describe('Only tasks linked to this thread.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'tasks.create': z
		.strictObject({
			assigned_to_user_id: id
				.nullable()
				.optional()
				.describe('The Id of the user the task is assigned to, if any.'),
			attachments: z
				.array(attachmentEditModelInput)
				.nullable()
				.optional()
				.describe(
					'Files to attach on creation, previously uploaded with entity_type=task. Manage later attachments through the attachment endpoints.',
				),
			booking_id: id
				.nullable()
				.optional()
				.describe('The Id of the booking the task relates to, if any.'),
			category: z
				.enum([
					'booking_new',
					'booking_change',
					'booking_cancel',
					'cleaning',
					'maintenance',
					'guest_request',
					'other',
					'info_suggestion',
					'message_review',
					'merge_suggestion',
				])
				.describe('The task category.'),
			date_utc: z.iso
				.datetime({ offset: true, local: true })
				.describe(
					'The date and time the task is due (UTC). A cleaning task with work stages refuses a change, because its due date is due_utc.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The task description.'),
			is_urgent: z.boolean().optional().describe('Whether the task is urgent.'),
			message_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of a thread message on this account, if any. Set null to clear the reference.',
				),
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The task name (maximum 256 characters). Required when description is empty.',
				),
			property_id: id
				.nullable()
				.optional()
				.describe('The Id of the property the task relates to, if any.'),
			status: z
				.enum([
					'open',
					'completed',
					'already_handled',
					'no_action_needed',
					'outdated',
					'duplicate',
					'guest_resolved',
					'cancelled_by_guest',
					'reset',
				])
				.optional()
				.describe(
					'The task status. Setting a non-open status requires resolve permission.',
				),
			thread_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of a conversation thread on this account, if any. Set null to clear the reference.',
				),
		})
		.refine(
			(value) => value.name || value.description,
			'Give a name or a description',
		),
	'tasks.get': z.strictObject({ id: segment.describe('The task unqiue Id.') }),
	'tasks.update': z
		.strictObject({
			id: segment.describe('The Id of the task to update.'),
			assigned_to_user_id: id
				.nullable()
				.optional()
				.describe('The Id of the user the task is assigned to, if any.'),
			booking_id: id
				.nullable()
				.optional()
				.describe('The Id of the booking the task relates to, if any.'),
			category: z
				.enum([
					'booking_new',
					'booking_change',
					'booking_cancel',
					'cleaning',
					'maintenance',
					'guest_request',
					'other',
					'info_suggestion',
					'message_review',
					'merge_suggestion',
				])
				.optional()
				.describe('The task category.'),
			date_utc: z.iso
				.datetime({ offset: true, local: true })
				.optional()
				.describe(
					'The date and time the task is due (UTC). A cleaning task with work stages refuses a change, because its due date is due_utc.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('The task description.'),
			is_urgent: z.boolean().optional().describe('Whether the task is urgent.'),
			message_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of a thread message on this account, if any. Set null to clear the reference.',
				),
			name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The task name (maximum 256 characters). Required when description is empty.',
				),
			property_id: id
				.nullable()
				.optional()
				.describe('The Id of the property the task relates to, if any.'),
			status: z
				.enum([
					'open',
					'completed',
					'already_handled',
					'no_action_needed',
					'outdated',
					'duplicate',
					'guest_resolved',
					'cancelled_by_guest',
					'reset',
				])
				.optional()
				.describe(
					'The task status. Setting a non-open status requires resolve permission.',
				),
			thread_id: id
				.nullable()
				.optional()
				.describe(
					'The Id of a conversation thread on this account, if any. Set null to clear the reference.',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, item]) => item !== undefined && !['id'].includes(name),
				),
			'Give at least one value to change',
		),
	'tasks.delete': z.strictObject({
		id: segment.describe('The Id of the task to remove.'),
	}),
	'threads.list': z.strictObject({
		since_utc: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe(
				'Only threads whose last_message_date_utc is on or after this date and time (UTC). Archiving and starring do not return a thread.',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'True for archived threads, false for non-archived threads, omitted for both.',
			),
		channel: z
			.enum([
				'unknown',
				'booking_com',
				'trip_advisor',
				'canada_stays',
				'vrbo',
				'airbnb',
				'florida_rentals',
				'houfy',
				'home_to_go',
				'smoky_mountains',
				'ha_xml_sandbox',
				'find_rentals',
				'guest_smiles',
				'getaway_go_go',
				'whimstay',
				'golightly',
				'ecbyo',
				'google_vacation_rentals',
				'rentalz',
				'savvy',
				'mrbo_and_american_snowbird',
				'ha_xml_sandbox_mo_r',
				'nofie',
				'hopper_homes',
				'book_direct_forgotten_coast',
				'florida_rental_by_owners',
				'got2_go',
				'glamping_hub',
				'local_ota',
				'avanti',
				'stay',
				'crewdogs',
				'lake',
				'wander',
				'vidle_housing',
				'foxhole',
				'travelstaytion',
				'marriott',
				'broken_bow',
				'branson_premier',
				'inhaven',
				'trip_skip',
				'pik_pak_go',
				'google_hotels',
				'broken_bow_stays',
				'nalren',
				'radius',
				'inndirectly',
				'rrg_deals',
				'home_away',
				'owner_rez_hosted_site',
			])
			.optional()
			.describe('Only threads for this channel.'),
		booking_id: id.optional().describe('Only threads linked to this booking.'),
		property_ids: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only threads linked to any of these properties.'),
		contact_id: id
			.optional()
			.describe(
				'Only threads where this contact is a current or former participant.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'threads.get': z.strictObject({ id: segment.describe('The thread Id.') }),
	'users.list': z.strictObject({
		active: z
			.boolean()
			.optional()
			.describe(
				'True for current members (default), false for removed members.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'users.get': z.strictObject({ id: segment.describe("The user's ID.") }),
	'account.get': z.strictObject({}),
	'webhookSubscriptions.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Maximum records to return. Default 20, maximum 100.'),
		cursor: z
			.string()
			.optional()
			.describe('The cursor value inside next_page_url of the reply before'),
	}),
	'webhookSubscriptions.create': z.strictObject({
		action: z
			.enum([
				'entity_create',
				'entity_update',
				'entity_delete',
				'application_authorization_revoked',
				'webhook_test',
			])
			.describe(
				"The action that sends a webhook to this URL: entity_create, entity_update or entity_delete for records of Type, or application_authorization_revoked when the account disconnects the application or closes, or the application revokes the connection's last token. Thread hooks are sent for entity_create and entity_update. Deleting the application sends no revoke. A revoke goes to the application's webhook URL and to each of the connection's application_authorization_revoked subscriptions, once per URL compared case-insensitively. Any other action is rejected.",
			),
		category: z
			.string()
			.optional()
			.describe(
				'Only changes of this category, from webhookSubscriptions.listCategories. All changes when it is left out. It works for the types booking, guest and property',
			),
		type: z
			.enum([
				'none',
				'booking',
				'guest',
				'property',
				'message',
				'quote',
				'inquiry',
				'surcharge',
				'discount',
				'task',
				'expense',
				'review',
				'note',
				'thread',
			])
			.describe(
				'Kind of record to send, one for each subscription. none goes with application_authorization_revoked',
			),
		webhook_url: address.describe(
			'The URL to which webhooks should be sent for this subscription.',
		),
	}),
	'webhookSubscriptions.get': z.strictObject({
		id: segment.describe('The webhook subscription unique Id.'),
	}),
	'webhookSubscriptions.delete': z.strictObject({
		id: segment.describe('The webhook subscription unique Id.'),
	}),
	'webhookSubscriptions.listCategories': z.strictObject({}),
};

export const ownerrezEndpointOutputSchemas = {
	'agreements.list': pageableListOfAgreementViewModelReply,
	'attachments.list': pageableListOfFileViewModelReply,
	'attachments.create': z.looseObject({
		id: text,
		caption: text.nullish(),
		content_type: text.nullish(),
		created_utc: text.nullish(),
		download_url: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		size_bytes: count.nullish(),
	}),
	'attachments.get': z.looseObject({
		id: text,
		caption: text.nullish(),
		content_type: text.nullish(),
		created_utc: text.nullish(),
		download_url: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		size_bytes: count.nullish(),
	}),
	'attachments.update': z.looseObject({
		id: text,
		caption: text.nullish(),
		content_type: text.nullish(),
		created_utc: text.nullish(),
		download_url: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		size_bytes: count.nullish(),
	}),
	'attachments.delete': z.null(),
	'bookings.list': pageableEnumerableOfBookingViewModelReply,
	'bookings.create': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		agreements: z.array(bookingLeaseModelReply).nullish(),
		arrival: text.nullish(),
		booked_utc: text.nullish(),
		canceled_utc: text.nullish(),
		cancellation_policy_description: text.nullish(),
		cancellation_policy_id: text.nullish(),
		charges: z.array(bookingChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		cleaning: bookingCleaningModelReply.nullish(),
		cleaning_date: text.nullish(),
		created_utc: text.nullish(),
		currency_code: text.nullish(),
		departure: text.nullish(),
		door_codes: z.array(bookingDoorCodeModelReply).nullish(),
		form_key: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		infants: count.nullish(),
		is_block: flag.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		owner_id: text.nullish(),
		pending_until_utc: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		platform_phone_number: text.nullish(),
		platform_reservation_number: text.nullish(),
		property: propertyPartialModelReply.nullish(),
		property_id: text.nullish(),
		quote_id: text.nullish(),
		status: text.nullish(),
		suggested_door_code: text.nullish(),
		thread_ids: z.array(text).nullish(),
		title: text.nullish(),
		total_amount: count.nullish(),
		total_host_fees: count.nullish(),
		total_owed: count.nullish(),
		total_paid: count.nullish(),
		total_refunded: count.nullish(),
		travel_insurance: bookingTravelInsuranceModelReply.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'bookings.cancel': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		agreements: z.array(bookingLeaseModelReply).nullish(),
		arrival: text.nullish(),
		booked_utc: text.nullish(),
		canceled_utc: text.nullish(),
		cancellation_policy_description: text.nullish(),
		cancellation_policy_id: text.nullish(),
		charges: z.array(bookingChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		cleaning: bookingCleaningModelReply.nullish(),
		cleaning_date: text.nullish(),
		created_utc: text.nullish(),
		currency_code: text.nullish(),
		departure: text.nullish(),
		door_codes: z.array(bookingDoorCodeModelReply).nullish(),
		form_key: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		infants: count.nullish(),
		is_block: flag.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		owner_id: text.nullish(),
		pending_until_utc: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		platform_phone_number: text.nullish(),
		platform_reservation_number: text.nullish(),
		property: propertyPartialModelReply.nullish(),
		property_id: text.nullish(),
		quote_id: text.nullish(),
		status: text.nullish(),
		suggested_door_code: text.nullish(),
		thread_ids: z.array(text).nullish(),
		title: text.nullish(),
		total_amount: count.nullish(),
		total_host_fees: count.nullish(),
		total_owed: count.nullish(),
		total_paid: count.nullish(),
		total_refunded: count.nullish(),
		travel_insurance: bookingTravelInsuranceModelReply.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'bookings.get': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		agreements: z.array(bookingLeaseModelReply).nullish(),
		arrival: text.nullish(),
		booked_utc: text.nullish(),
		canceled_utc: text.nullish(),
		cancellation_policy_description: text.nullish(),
		cancellation_policy_id: text.nullish(),
		charges: z.array(bookingChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		cleaning: bookingCleaningModelReply.nullish(),
		cleaning_date: text.nullish(),
		created_utc: text.nullish(),
		currency_code: text.nullish(),
		departure: text.nullish(),
		door_codes: z.array(bookingDoorCodeModelReply).nullish(),
		form_key: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		infants: count.nullish(),
		is_block: flag.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		owner_id: text.nullish(),
		pending_until_utc: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		platform_phone_number: text.nullish(),
		platform_reservation_number: text.nullish(),
		property: propertyPartialModelReply.nullish(),
		property_id: text.nullish(),
		quote_id: text.nullish(),
		status: text.nullish(),
		suggested_door_code: text.nullish(),
		thread_ids: z.array(text).nullish(),
		title: text.nullish(),
		total_amount: count.nullish(),
		total_host_fees: count.nullish(),
		total_owed: count.nullish(),
		total_paid: count.nullish(),
		total_refunded: count.nullish(),
		travel_insurance: bookingTravelInsuranceModelReply.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'bookings.update': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		agreements: z.array(bookingLeaseModelReply).nullish(),
		arrival: text.nullish(),
		booked_utc: text.nullish(),
		canceled_utc: text.nullish(),
		cancellation_policy_description: text.nullish(),
		cancellation_policy_id: text.nullish(),
		charges: z.array(bookingChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		cleaning: bookingCleaningModelReply.nullish(),
		cleaning_date: text.nullish(),
		created_utc: text.nullish(),
		currency_code: text.nullish(),
		departure: text.nullish(),
		door_codes: z.array(bookingDoorCodeModelReply).nullish(),
		form_key: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		infants: count.nullish(),
		is_block: flag.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		owner_id: text.nullish(),
		pending_until_utc: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		platform_phone_number: text.nullish(),
		platform_reservation_number: text.nullish(),
		property: propertyPartialModelReply.nullish(),
		property_id: text.nullish(),
		quote_id: text.nullish(),
		status: text.nullish(),
		suggested_door_code: text.nullish(),
		thread_ids: z.array(text).nullish(),
		title: text.nullish(),
		total_amount: count.nullish(),
		total_host_fees: count.nullish(),
		total_owed: count.nullish(),
		total_paid: count.nullish(),
		total_refunded: count.nullish(),
		travel_insurance: bookingTravelInsuranceModelReply.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'bookings.changeStay': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		agreements: z.array(bookingLeaseModelReply).nullish(),
		arrival: text.nullish(),
		booked_utc: text.nullish(),
		canceled_utc: text.nullish(),
		cancellation_policy_description: text.nullish(),
		cancellation_policy_id: text.nullish(),
		charges: z.array(bookingChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		cleaning: bookingCleaningModelReply.nullish(),
		cleaning_date: text.nullish(),
		created_utc: text.nullish(),
		currency_code: text.nullish(),
		departure: text.nullish(),
		door_codes: z.array(bookingDoorCodeModelReply).nullish(),
		form_key: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		infants: count.nullish(),
		is_block: flag.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		owner_id: text.nullish(),
		pending_until_utc: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		platform_phone_number: text.nullish(),
		platform_reservation_number: text.nullish(),
		property: propertyPartialModelReply.nullish(),
		property_id: text.nullish(),
		quote_id: text.nullish(),
		status: text.nullish(),
		suggested_door_code: text.nullish(),
		thread_ids: z.array(text).nullish(),
		title: text.nullish(),
		total_amount: count.nullish(),
		total_host_fees: count.nullish(),
		total_owed: count.nullish(),
		total_paid: count.nullish(),
		total_refunded: count.nullish(),
		travel_insurance: bookingTravelInsuranceModelReply.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'bookings.delete': z.null(),
	'calendar.list': pageableListOfCalendarPropertyModelReply,
	'calendar.get': calendarPropertyModelReply,
	'contacts.get': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		addresses: z.array(addressModelReply).nullish(),
		company_name: text.nullish(),
		created_utc: text.nullish(),
		email_addresses: z.array(emailAddressModelReply).nullish(),
		first_name: text.nullish(),
		is_banned: flag.nullish(),
		is_channel_identity: flag.nullish(),
		is_owner: flag.nullish(),
		is_vendor: flag.nullish(),
		last_name: text.nullish(),
		notes: text.nullish(),
		opt_out_marketing_email: flag.nullish(),
		opt_out_marketing_sms: flag.nullish(),
		opt_out_transactional_sms: flag.nullish(),
		phones: z.array(phoneModelReply).nullish(),
		preferred_language: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'contacts.update': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		addresses: z.array(addressModelReply).nullish(),
		company_name: text.nullish(),
		created_utc: text.nullish(),
		email_addresses: z.array(emailAddressModelReply).nullish(),
		first_name: text.nullish(),
		is_banned: flag.nullish(),
		is_channel_identity: flag.nullish(),
		is_owner: flag.nullish(),
		is_vendor: flag.nullish(),
		last_name: text.nullish(),
		notes: text.nullish(),
		opt_out_marketing_email: flag.nullish(),
		opt_out_marketing_sms: flag.nullish(),
		opt_out_transactional_sms: flag.nullish(),
		phones: z.array(phoneModelReply).nullish(),
		preferred_language: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'contacts.setAddresses': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		addresses: z.array(addressModelReply).nullish(),
		company_name: text.nullish(),
		created_utc: text.nullish(),
		email_addresses: z.array(emailAddressModelReply).nullish(),
		first_name: text.nullish(),
		is_banned: flag.nullish(),
		is_channel_identity: flag.nullish(),
		is_owner: flag.nullish(),
		is_vendor: flag.nullish(),
		last_name: text.nullish(),
		notes: text.nullish(),
		opt_out_marketing_email: flag.nullish(),
		opt_out_marketing_sms: flag.nullish(),
		opt_out_transactional_sms: flag.nullish(),
		phones: z.array(phoneModelReply).nullish(),
		preferred_language: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'contacts.setConsent': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		addresses: z.array(addressModelReply).nullish(),
		company_name: text.nullish(),
		created_utc: text.nullish(),
		email_addresses: z.array(emailAddressModelReply).nullish(),
		first_name: text.nullish(),
		is_banned: flag.nullish(),
		is_channel_identity: flag.nullish(),
		is_owner: flag.nullish(),
		is_vendor: flag.nullish(),
		last_name: text.nullish(),
		notes: text.nullish(),
		opt_out_marketing_email: flag.nullish(),
		opt_out_marketing_sms: flag.nullish(),
		opt_out_transactional_sms: flag.nullish(),
		phones: z.array(phoneModelReply).nullish(),
		preferred_language: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'contacts.delete': z.null(),
	'contacts.deleteEmail': z.null(),
	'contacts.deletePhone': z.null(),
	'contacts.deleteAddress': z.null(),
	'contacts.list': pageableEnumerableOfContactReply,
	'contacts.create': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		addresses: z.array(addressModelReply).nullish(),
		company_name: text.nullish(),
		created_utc: text.nullish(),
		email_addresses: z.array(emailAddressModelReply).nullish(),
		first_name: text.nullish(),
		is_banned: flag.nullish(),
		is_channel_identity: flag.nullish(),
		is_owner: flag.nullish(),
		is_vendor: flag.nullish(),
		last_name: text.nullish(),
		notes: text.nullish(),
		opt_out_marketing_email: flag.nullish(),
		opt_out_marketing_sms: flag.nullish(),
		opt_out_transactional_sms: flag.nullish(),
		phones: z.array(phoneModelReply).nullish(),
		preferred_language: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'deposits.list': pageableEnumerableOfDepositViewModelReply,
	'deposits.get': z.looseObject({
		id: text,
		adjustments: z.array(depositAdjustmentViewModelReply).nullish(),
		deposited_utc: text.nullish(),
		external_deposit_number: text.nullish(),
		external_status: text.nullish(),
		fees: z.array(feePartialViewModelReply).nullish(),
		processing_status: text.nullish(),
		processor: text.nullish(),
		total_adjustments: count.nullish(),
		total_deposited: count.nullish(),
		total_fees: count.nullish(),
		total_transactions: count.nullish(),
		transactions: z.array(depositTransactionPartialViewModelReply).nullish(),
	}),
	'discounts.list': pageableEnumerableOfDiscountViewModelReply,
	'discounts.create': z.looseObject({
		id: text,
		criteria: z
			.array(
				z.looseObject({
					field: text.nullish(),
					friendly_summary: text.nullish(),
					operator: text.nullish(),
					value: text.nullish(),
					value_to: text.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		active: flag.nullish(),
		amount: count.nullish(),
		amount_multiplier: text.nullish(),
		amounts: z.array(surchargeAmountModelReply).nullish(),
		auto_generate_description: flag.nullish(),
		category: text.nullish(),
		commission: surchargeCommissionModelReply.nullish(),
		created_utc: text.nullish(),
		description: text.nullish(),
		expense_amount: count.nullish(),
		expense_calculation: text.nullish(),
		expense_category_id: text.nullish(),
		expense_date_type: text.nullish(),
		expense_description: text.nullish(),
		expense_vendor_contact_id: text.nullish(),
		explanation: text.nullish(),
		increment: surchargeIncrementModelReply.nullish(),
		is_applicable_to_rent_only: flag.nullish(),
		is_expense_pre_deduct_pm: flag.nullish(),
		is_percent: flag.nullish(),
		is_taxable: flag.nullish(),
		listing_site_ids: z.array(text).nullish(),
		listing_site_scope: text.nullish(),
		mode: text.nullish(),
		place_under_tax: flag.nullish(),
		position: count.nullish(),
		property_ids: z.array(text).nullish(),
		property_scope: text.nullish(),
		season_ids: z.array(text).nullish(),
		season_scope: text.nullish(),
		show_as_rent: flag.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
		discount_code: text.nullish(),
		is_discount_code_exclusive: flag.nullish(),
	}),
	'discounts.get': z.looseObject({
		id: text,
		criteria: z
			.array(
				z.looseObject({
					field: text.nullish(),
					friendly_summary: text.nullish(),
					operator: text.nullish(),
					value: text.nullish(),
					value_to: text.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		active: flag.nullish(),
		amount: count.nullish(),
		amount_multiplier: text.nullish(),
		amounts: z.array(surchargeAmountModelReply).nullish(),
		auto_generate_description: flag.nullish(),
		category: text.nullish(),
		commission: surchargeCommissionModelReply.nullish(),
		created_utc: text.nullish(),
		description: text.nullish(),
		expense_amount: count.nullish(),
		expense_calculation: text.nullish(),
		expense_category_id: text.nullish(),
		expense_date_type: text.nullish(),
		expense_description: text.nullish(),
		expense_vendor_contact_id: text.nullish(),
		explanation: text.nullish(),
		increment: surchargeIncrementModelReply.nullish(),
		is_applicable_to_rent_only: flag.nullish(),
		is_expense_pre_deduct_pm: flag.nullish(),
		is_percent: flag.nullish(),
		is_taxable: flag.nullish(),
		listing_site_ids: z.array(text).nullish(),
		listing_site_scope: text.nullish(),
		mode: text.nullish(),
		place_under_tax: flag.nullish(),
		position: count.nullish(),
		property_ids: z.array(text).nullish(),
		property_scope: text.nullish(),
		season_ids: z.array(text).nullish(),
		season_scope: text.nullish(),
		show_as_rent: flag.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
		discount_code: text.nullish(),
		is_discount_code_exclusive: flag.nullish(),
	}),
	'discounts.update': z.looseObject({
		id: text,
		criteria: z
			.array(
				z.looseObject({
					field: text.nullish(),
					friendly_summary: text.nullish(),
					operator: text.nullish(),
					value: text.nullish(),
					value_to: text.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		active: flag.nullish(),
		amount: count.nullish(),
		amount_multiplier: text.nullish(),
		amounts: z.array(surchargeAmountModelReply).nullish(),
		auto_generate_description: flag.nullish(),
		category: text.nullish(),
		commission: surchargeCommissionModelReply.nullish(),
		created_utc: text.nullish(),
		description: text.nullish(),
		expense_amount: count.nullish(),
		expense_calculation: text.nullish(),
		expense_category_id: text.nullish(),
		expense_date_type: text.nullish(),
		expense_description: text.nullish(),
		expense_vendor_contact_id: text.nullish(),
		explanation: text.nullish(),
		increment: surchargeIncrementModelReply.nullish(),
		is_applicable_to_rent_only: flag.nullish(),
		is_expense_pre_deduct_pm: flag.nullish(),
		is_percent: flag.nullish(),
		is_taxable: flag.nullish(),
		listing_site_ids: z.array(text).nullish(),
		listing_site_scope: text.nullish(),
		mode: text.nullish(),
		place_under_tax: flag.nullish(),
		position: count.nullish(),
		property_ids: z.array(text).nullish(),
		property_scope: text.nullish(),
		season_ids: z.array(text).nullish(),
		season_scope: text.nullish(),
		show_as_rent: flag.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
		discount_code: text.nullish(),
		is_discount_code_exclusive: flag.nullish(),
	}),
	'discounts.delete': z.null(),
	'expenseCategories.list': pageableListOfExpenseCategoryViewModelReply,
	'expenseCategories.create': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		active: flag.nullish(),
		is_system: flag.nullish(),
		name: text.nullish(),
		system_type: text.nullish(),
	}),
	'expenseCategories.get': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		active: flag.nullish(),
		is_system: flag.nullish(),
		name: text.nullish(),
		system_type: text.nullish(),
	}),
	'expenseCategories.update': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		active: flag.nullish(),
		is_system: flag.nullish(),
		name: text.nullish(),
		system_type: text.nullish(),
	}),
	'expenseCategories.delete': z.null(),
	'expenses.list': pageableEnumerableOfExpenseViewModelReply,
	'expenses.create': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		amount: count.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: expenseCategoryPartialViewModelReply.nullish(),
		category_id: text.nullish(),
		date: text.nullish(),
		deleted_utc: text.nullish(),
		description: text.nullish(),
		is_pm_statement_excluded: flag.nullish(),
		is_pre_deduct_pm: flag.nullish(),
		owner_id: text.nullish(),
		pm_statement_excluded_utc: text.nullish(),
		property_id: text.nullish(),
		refund_of_expense_id: text.nullish(),
		refund_percent: count.nullish(),
		vendor: contactPartialViewModelReply.nullish(),
		vendor_id: text.nullish(),
		voided_utc: text.nullish(),
	}),
	'expenses.get': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		amount: count.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: expenseCategoryPartialViewModelReply.nullish(),
		category_id: text.nullish(),
		date: text.nullish(),
		deleted_utc: text.nullish(),
		description: text.nullish(),
		is_pm_statement_excluded: flag.nullish(),
		is_pre_deduct_pm: flag.nullish(),
		owner_id: text.nullish(),
		pm_statement_excluded_utc: text.nullish(),
		property_id: text.nullish(),
		refund_of_expense_id: text.nullish(),
		refund_percent: count.nullish(),
		vendor: contactPartialViewModelReply.nullish(),
		vendor_id: text.nullish(),
		voided_utc: text.nullish(),
	}),
	'expenses.update': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		amount: count.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: expenseCategoryPartialViewModelReply.nullish(),
		category_id: text.nullish(),
		date: text.nullish(),
		deleted_utc: text.nullish(),
		description: text.nullish(),
		is_pm_statement_excluded: flag.nullish(),
		is_pre_deduct_pm: flag.nullish(),
		owner_id: text.nullish(),
		pm_statement_excluded_utc: text.nullish(),
		property_id: text.nullish(),
		refund_of_expense_id: text.nullish(),
		refund_percent: count.nullish(),
		vendor: contactPartialViewModelReply.nullish(),
		vendor_id: text.nullish(),
		voided_utc: text.nullish(),
	}),
	'expenses.delete': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		amount: count.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: expenseCategoryPartialViewModelReply.nullish(),
		category_id: text.nullish(),
		date: text.nullish(),
		deleted_utc: text.nullish(),
		description: text.nullish(),
		is_pm_statement_excluded: flag.nullish(),
		is_pre_deduct_pm: flag.nullish(),
		owner_id: text.nullish(),
		pm_statement_excluded_utc: text.nullish(),
		property_id: text.nullish(),
		refund_of_expense_id: text.nullish(),
		refund_percent: count.nullish(),
		vendor: contactPartialViewModelReply.nullish(),
		vendor_id: text.nullish(),
		voided_utc: text.nullish(),
	}),
	'fees.list': pageableEnumerableOfFeeViewModelReply,
	'fees.get': z.looseObject({
		id: text,
		amount: count.nullish(),
		booking_id: text.nullish(),
		category: expenseCategoryPartialViewModelReply.nullish(),
		description: text.nullish(),
		payment_id: text.nullish(),
		refund_id: text.nullish(),
		security_deposit_id: text.nullish(),
	}),
	'fieldDefinitions.list': pageableListOfFieldDefinitionModelReply,
	'fieldDefinitions.create': z.looseObject({
		id: text,
		code: text.nullish(),
		description: text.nullish(),
		full_code: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
	}),
	'fieldDefinitions.get': z.looseObject({
		id: text,
		code: text.nullish(),
		description: text.nullish(),
		full_code: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
	}),
	'fieldDefinitions.update': z.looseObject({
		id: text,
		code: text.nullish(),
		description: text.nullish(),
		full_code: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
	}),
	'fieldDefinitions.delete': z.null(),
	'fields.list': pageableListOfFieldModelReply,
	'fields.create': z.looseObject({
		id: text,
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		field_definition_id: text.nullish(),
		value: text.nullish(),
	}),
	'fields.deleteByDefinition': z.null(),
	'fields.get': z.looseObject({
		id: text,
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		field_definition_id: text.nullish(),
		value: text.nullish(),
	}),
	'fields.update': z.looseObject({
		id: text,
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		field_definition_id: text.nullish(),
		value: text.nullish(),
	}),
	'fields.delete': z.null(),
	'files.upload': z.looseObject({
		id: text,
		caption: text.nullish(),
		content_type: text.nullish(),
		created_utc: text.nullish(),
		download_url: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		size_bytes: count.nullish(),
	}),
	'files.get': z.looseObject({
		id: text,
		caption: text.nullish(),
		content_type: text.nullish(),
		created_utc: text.nullish(),
		download_url: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		size_bytes: count.nullish(),
	}),
	'files.discard': z.null(),
	'files.download': FileOutputSchema,
	'inquiries.list': pageableEnumerableOfInquiryModelReply,
	'inquiries.get': z.looseObject({
		id: text,
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		arrival: text.nullish(),
		check_in: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		comments: text.nullish(),
		created_utc: text.nullish(),
		departure: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		guests: count.nullish(),
		infants: count.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		property_id: text.nullish(),
		received_utc: text.nullish(),
		thread_ids: z.array(text).nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'listingSites.list': pageableListOfListingSiteViewModelReply,
	'listingSites.get': z.looseObject({
		id: text,
		active: flag.nullish(),
		domain: text.nullish(),
		name: text.nullish(),
	}),
	'listings.list': pageableEnumerableOfListingViewModelReply,
	'listings.get': listingViewModelReply,
	'messages.get': z.looseObject({
		id: text,
		attachments: z.array(fileViewModelReply).nullish(),
		body: text.nullish(),
		date_utc: text.nullish(),
		from_contact_id: text.nullish(),
		from_role: text.nullish(),
		is_draft: flag.nullish(),
		removed_utc: text.nullish(),
		thread: threadPartialModelReply.nullish(),
		thread_id: text.nullish(),
	}),
	'messages.list': threadPagedMessageModelReply,
	'messages.send': z.looseObject({
		id: text,
		attachments: z.array(fileViewModelReply).nullish(),
		body: text.nullish(),
		date_utc: text.nullish(),
		from_contact_id: text.nullish(),
		from_role: text.nullish(),
		is_draft: flag.nullish(),
		removed_utc: text.nullish(),
		thread: threadPartialModelReply.nullish(),
		thread_id: text.nullish(),
	}),
	'notes.list': pageableListOfNoteViewModelReply,
	'notes.create': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		body: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		is_pinned: flag.nullish(),
	}),
	'notes.get': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		body: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		is_pinned: flag.nullish(),
	}),
	'notes.update': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		body: text.nullish(),
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		is_pinned: flag.nullish(),
	}),
	'notes.delete': z.null(),
	'owners.list': pageableListOfOwnerModelReply,
	'owners.get': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		active: flag.nullish(),
		address: addressModelReply.nullish(),
		address_id: text.nullish(),
		contact_id: text.nullish(),
		email_address: text.nullish(),
		last_owner_statement_id: text.nullish(),
		name: text.nullish(),
		notes: text.nullish(),
		phone: phoneModelReply.nullish(),
		phone_id: text.nullish(),
	}),
	'payments.list': pageableEnumerableOfPaymentViewModelReply,
	'payments.get': z.looseObject({
		id: text,
		amount: count.nullish(),
		booking_id: text.nullish(),
		collected_utc: text.nullish(),
		deposits: z.array(transactionDepositPartialViewModelReply).nullish(),
		description: text.nullish(),
		is_deposited: flag.nullish(),
		total_fees: count.nullish(),
		type: text.nullish(),
	}),
	'properties.list': pageableListOfPropertyViewModelReply,
	'properties.get': z.looseObject({
		id: text,
		fields: z.array(fieldValueModelReply).nullish(),
		tags: z.array(text).nullish(),
		active: flag.nullish(),
		address: addressModelReply.nullish(),
		bathrooms: count.nullish(),
		bathrooms_full: count.nullish(),
		bathrooms_half: count.nullish(),
		bedrooms: count.nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		created_utc: text.nullish(),
		currency_code: text.nullish(),
		default_description_locale: text.nullish(),
		display_culture: text.nullish(),
		display_order: count.nullish(),
		external_display_order: count.nullish(),
		external_name: text.nullish(),
		internal_code: text.nullish(),
		is_snoozed: flag.nullish(),
		key: text.nullish(),
		latitude: count.nullish(),
		listing_numbers: z.record(z.string(), text).nullish(),
		living_area: count.nullish(),
		living_area_type: text.nullish(),
		longitude: count.nullish(),
		max_adults: count.nullish(),
		max_children: count.nullish(),
		max_guests: count.nullish(),
		max_pets: count.nullish(),
		name: text.nullish(),
		owner_id: text.nullish(),
		property_type: text.nullish(),
		public_url: text.nullish(),
		rules: propertyRulesModelReply.nullish(),
		thumbnail_url: text.nullish(),
		thumbnail_url_large: text.nullish(),
		thumbnail_url_medium: text.nullish(),
		time_zone: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'properties.search': pageableListOfPropertySearchViewModelReply,
	'quotes.list': pageableEnumerableOfQuoteViewModelReply,
	'quotes.create': z.looseObject({
		id: text,
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		arrival: text.nullish(),
		charges: z.array(quoteChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		created_utc: text.nullish(),
		departure: text.nullish(),
		expires_utc: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		hold_dates: flag.nullish(),
		infants: count.nullish(),
		key: text.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		payment_form: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		property_id: text.nullish(),
		quoted_utc: text.nullish(),
		redirect_after_booking_url: text.nullish(),
		thread_ids: z.array(text).nullish(),
		updated_utc: text.nullish(),
	}),
	'quotes.preview': quoteViewModelReply,
	'quotes.get': z.looseObject({
		id: text,
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		arrival: text.nullish(),
		charges: z.array(quoteChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		created_utc: text.nullish(),
		departure: text.nullish(),
		expires_utc: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		hold_dates: flag.nullish(),
		infants: count.nullish(),
		key: text.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		payment_form: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		property_id: text.nullish(),
		quoted_utc: text.nullish(),
		redirect_after_booking_url: text.nullish(),
		thread_ids: z.array(text).nullish(),
		updated_utc: text.nullish(),
	}),
	'quotes.update': z.looseObject({
		id: text,
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		arrival: text.nullish(),
		charges: z.array(quoteChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		created_utc: text.nullish(),
		departure: text.nullish(),
		expires_utc: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		hold_dates: flag.nullish(),
		infants: count.nullish(),
		key: text.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		payment_form: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		property_id: text.nullish(),
		quoted_utc: text.nullish(),
		redirect_after_booking_url: text.nullish(),
		thread_ids: z.array(text).nullish(),
		updated_utc: text.nullish(),
	}),
	'quotes.setHold': z.looseObject({
		id: text,
		tags: z.array(text).nullish(),
		adults: count.nullish(),
		arrival: text.nullish(),
		charges: z.array(quoteChargeModelReply).nullish(),
		check_in: text.nullish(),
		check_in_end: text.nullish(),
		check_out: text.nullish(),
		children: count.nullish(),
		created_utc: text.nullish(),
		departure: text.nullish(),
		expires_utc: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		hold_dates: flag.nullish(),
		infants: count.nullish(),
		key: text.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		notes: text.nullish(),
		payment_form: text.nullish(),
		pets: count.nullish(),
		platform_email_address: text.nullish(),
		property_id: text.nullish(),
		quoted_utc: text.nullish(),
		redirect_after_booking_url: text.nullish(),
		thread_ids: z.array(text).nullish(),
		updated_utc: text.nullish(),
	}),
	'quotes.delete': z.null(),
	'refunds.list': pageableEnumerableOfRefundViewModelReply,
	'refunds.get': z.looseObject({
		id: text,
		amount: count.nullish(),
		booking_id: text.nullish(),
		deposits: z.array(transactionDepositPartialViewModelReply).nullish(),
		description: text.nullish(),
		is_deposited: flag.nullish(),
		linked_payment_id: text.nullish(),
		paid_utc: text.nullish(),
		total_fees: count.nullish(),
		type: text.nullish(),
	}),
	'reviews.list': pageableEnumerableOfReviewViewModelReply,
	'reviews.get': z.looseObject({
		active: flag.nullish(),
		body: text.nullish(),
		booking_id: text.nullish(),
		created_utc: text.nullish(),
		date: text.nullish(),
		display_location: text.nullish(),
		display_name: text.nullish(),
		guest: guestPartialModelReply.nullish(),
		guest_id: text.nullish(),
		id: text,
		is_response_submitted: flag.nullish(),
		is_submitted: flag.nullish(),
		listing_site: text.nullish(),
		listing_site_id: text.nullish(),
		month_of_stay: count.nullish(),
		property: propertyPartialModelReply.nullish(),
		property_id: text.nullish(),
		response: text.nullish(),
		reviewer: text.nullish(),
		stars: count.nullish(),
		title: text.nullish(),
		updated_utc: text.nullish(),
		visible: flag.nullish(),
		year_of_stay: count.nullish(),
	}),
	'spotRates.list': pageableEnumerableOfSpotRateModelReply,
	'spotRates.update': z.array(spotRateModelReply),
	'surcharges.get': z.looseObject({
		id: text,
		criteria: z
			.array(
				z.looseObject({
					field: text.nullish(),
					friendly_summary: text.nullish(),
					operator: text.nullish(),
					value: text.nullish(),
					value_to: text.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		active: flag.nullish(),
		amount: count.nullish(),
		amount_multiplier: text.nullish(),
		amounts: z.array(surchargeAmountModelReply).nullish(),
		auto_generate_description: flag.nullish(),
		category: text.nullish(),
		commission: surchargeCommissionModelReply.nullish(),
		created_utc: text.nullish(),
		description: text.nullish(),
		expense_amount: count.nullish(),
		expense_calculation: text.nullish(),
		expense_category_id: text.nullish(),
		expense_date_type: text.nullish(),
		expense_description: text.nullish(),
		expense_vendor_contact_id: text.nullish(),
		explanation: text.nullish(),
		increment: surchargeIncrementModelReply.nullish(),
		is_applicable_to_rent_only: flag.nullish(),
		is_expense_pre_deduct_pm: flag.nullish(),
		is_percent: flag.nullish(),
		is_taxable: flag.nullish(),
		listing_site_ids: z.array(text).nullish(),
		listing_site_scope: text.nullish(),
		mode: text.nullish(),
		place_under_tax: flag.nullish(),
		position: count.nullish(),
		property_ids: z.array(text).nullish(),
		property_scope: text.nullish(),
		season_ids: z.array(text).nullish(),
		season_scope: text.nullish(),
		show_as_rent: flag.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'surcharges.update': z.looseObject({
		id: text,
		criteria: z
			.array(
				z.looseObject({
					field: text.nullish(),
					friendly_summary: text.nullish(),
					operator: text.nullish(),
					value: text.nullish(),
					value_to: text.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		active: flag.nullish(),
		amount: count.nullish(),
		amount_multiplier: text.nullish(),
		amounts: z.array(surchargeAmountModelReply).nullish(),
		auto_generate_description: flag.nullish(),
		category: text.nullish(),
		commission: surchargeCommissionModelReply.nullish(),
		created_utc: text.nullish(),
		description: text.nullish(),
		expense_amount: count.nullish(),
		expense_calculation: text.nullish(),
		expense_category_id: text.nullish(),
		expense_date_type: text.nullish(),
		expense_description: text.nullish(),
		expense_vendor_contact_id: text.nullish(),
		explanation: text.nullish(),
		increment: surchargeIncrementModelReply.nullish(),
		is_applicable_to_rent_only: flag.nullish(),
		is_expense_pre_deduct_pm: flag.nullish(),
		is_percent: flag.nullish(),
		is_taxable: flag.nullish(),
		listing_site_ids: z.array(text).nullish(),
		listing_site_scope: text.nullish(),
		mode: text.nullish(),
		place_under_tax: flag.nullish(),
		position: count.nullish(),
		property_ids: z.array(text).nullish(),
		property_scope: text.nullish(),
		season_ids: z.array(text).nullish(),
		season_scope: text.nullish(),
		show_as_rent: flag.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'surcharges.delete': z.null(),
	'surcharges.list': pageableEnumerableOfSurchargeViewModelReply,
	'surcharges.create': z.looseObject({
		id: text,
		criteria: z
			.array(
				z.looseObject({
					field: text.nullish(),
					friendly_summary: text.nullish(),
					operator: text.nullish(),
					value: text.nullish(),
					value_to: text.nullish(),
					values: z.array(text).nullish(),
				}),
			)
			.nullish(),
		active: flag.nullish(),
		amount: count.nullish(),
		amount_multiplier: text.nullish(),
		amounts: z.array(surchargeAmountModelReply).nullish(),
		auto_generate_description: flag.nullish(),
		category: text.nullish(),
		commission: surchargeCommissionModelReply.nullish(),
		created_utc: text.nullish(),
		description: text.nullish(),
		expense_amount: count.nullish(),
		expense_calculation: text.nullish(),
		expense_category_id: text.nullish(),
		expense_date_type: text.nullish(),
		expense_description: text.nullish(),
		expense_vendor_contact_id: text.nullish(),
		explanation: text.nullish(),
		increment: surchargeIncrementModelReply.nullish(),
		is_applicable_to_rent_only: flag.nullish(),
		is_expense_pre_deduct_pm: flag.nullish(),
		is_percent: flag.nullish(),
		is_taxable: flag.nullish(),
		listing_site_ids: z.array(text).nullish(),
		listing_site_scope: text.nullish(),
		mode: text.nullish(),
		place_under_tax: flag.nullish(),
		position: count.nullish(),
		property_ids: z.array(text).nullish(),
		property_scope: text.nullish(),
		season_ids: z.array(text).nullish(),
		season_scope: text.nullish(),
		show_as_rent: flag.nullish(),
		type: text.nullish(),
		updated_utc: text.nullish(),
	}),
	'tagDefinitions.list': pageableListOfTagDefinitionModelReply,
	'tagDefinitions.create': z.looseObject({
		id: text,
		color: text.nullish(),
		description: text.nullish(),
		name: text.nullish(),
		title: text.nullish(),
	}),
	'tagDefinitions.get': z.looseObject({
		id: text,
		color: text.nullish(),
		description: text.nullish(),
		name: text.nullish(),
		title: text.nullish(),
	}),
	'tagDefinitions.update': z.looseObject({
		id: text,
		color: text.nullish(),
		description: text.nullish(),
		name: text.nullish(),
		title: text.nullish(),
	}),
	'tagDefinitions.delete': z.null(),
	'tags.list': pageableListOfTagModelReply,
	'tags.create': z.looseObject({
		id: text,
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		tag_definition_id: text.nullish(),
	}),
	'tags.removeByName': z.null(),
	'tags.get': z.looseObject({
		id: text,
		entity_id: text.nullish(),
		entity_type: text.nullish(),
		name: text.nullish(),
		tag_definition_id: text.nullish(),
	}),
	'tags.remove': z.null(),
	'tasks.list': pageableEnumerableOfTaskViewModelReply,
	'tasks.create': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		assigned_by_user_id: text.nullish(),
		assigned_to_user_id: text.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: text.nullish(),
		date_utc: text.nullish(),
		description: text.nullish(),
		due_utc: text.nullish(),
		finished_utc: text.nullish(),
		is_urgent: flag.nullish(),
		message_id: text.nullish(),
		name: text.nullish(),
		notes: z.array(noteViewModelReply).nullish(),
		property_id: text.nullish(),
		stage: text.nullish(),
		started_utc: text.nullish(),
		status: text.nullish(),
		status_user_id: text.nullish(),
		status_utc: text.nullish(),
		thread_id: text.nullish(),
	}),
	'tasks.get': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		assigned_by_user_id: text.nullish(),
		assigned_to_user_id: text.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: text.nullish(),
		date_utc: text.nullish(),
		description: text.nullish(),
		due_utc: text.nullish(),
		finished_utc: text.nullish(),
		is_urgent: flag.nullish(),
		message_id: text.nullish(),
		name: text.nullish(),
		notes: z.array(noteViewModelReply).nullish(),
		property_id: text.nullish(),
		stage: text.nullish(),
		started_utc: text.nullish(),
		status: text.nullish(),
		status_user_id: text.nullish(),
		status_utc: text.nullish(),
		thread_id: text.nullish(),
	}),
	'tasks.update': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		assigned_by_user_id: text.nullish(),
		assigned_to_user_id: text.nullish(),
		attachments: z.array(fileViewModelReply).nullish(),
		booking_id: text.nullish(),
		category: text.nullish(),
		date_utc: text.nullish(),
		description: text.nullish(),
		due_utc: text.nullish(),
		finished_utc: text.nullish(),
		is_urgent: flag.nullish(),
		message_id: text.nullish(),
		name: text.nullish(),
		notes: z.array(noteViewModelReply).nullish(),
		property_id: text.nullish(),
		stage: text.nullish(),
		started_utc: text.nullish(),
		status: text.nullish(),
		status_user_id: text.nullish(),
		status_utc: text.nullish(),
		thread_id: text.nullish(),
	}),
	'tasks.delete': z.null(),
	'threads.list': pageableEnumerableOfContactThreadViewModelReply,
	'threads.get': z.looseObject({
		id: text,
		created_utc: text.nullish(),
		updated_utc: text.nullish(),
		archived_utc: text.nullish(),
		booking_id: text.nullish(),
		channel: text.nullish(),
		contact_id: text.nullish(),
		has_attachments: flag.nullish(),
		inquiry_id: text.nullish(),
		last_message_body_snippet: text.nullish(),
		last_message_date_utc: text.nullish(),
		last_message_id: text.nullish(),
		message_count: count.nullish(),
		property_id: text.nullish(),
		purpose: text.nullish(),
		quote_id: text.nullish(),
		starred_utc: text.nullish(),
		type: text.nullish(),
		unread_message_count: count.nullish(),
	}),
	'users.list': pageableListOfTeamUserModelReply,
	'users.get': z.looseObject({
		id: text,
		active: flag.nullish(),
		first_name: text.nullish(),
		is_account_owner: flag.nullish(),
		last_name: text.nullish(),
	}),
	'account.get': z.looseObject({
		id: text.nullish(),
		fields: z.array(fieldValueModelReply).nullish(),
		company_name: text.nullish(),
		email_address: text,
		first_name: text.nullish(),
		last_name: text.nullish(),
		time_zone: text.nullish(),
	}),
	'webhookSubscriptions.list': pageableListOfWebhookSubscriptionModelReply,
	'webhookSubscriptions.create': z.looseObject({
		id: text,
		action: text.nullish(),
		api_application_connection_id: text.nullish(),
		category: text.nullish(),
		type: text.nullish(),
		webhook_url: text.nullish(),
	}),
	'webhookSubscriptions.get': z.looseObject({
		id: text,
		action: text.nullish(),
		api_application_connection_id: text.nullish(),
		category: text.nullish(),
		type: text.nullish(),
		webhook_url: text.nullish(),
	}),
	'webhookSubscriptions.delete': z.null(),
	'webhookSubscriptions.listCategories': z.record(z.string(), z.array(text)),
};
