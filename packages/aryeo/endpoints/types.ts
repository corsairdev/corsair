import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// Aryeo wants this one without a zone.
const refundTime = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)
	.refine(exists, 'Use a date that exists')
	.describe(
		'When to record the refund, such as 2027-01-04T17:03:26. Aryeo does not name the time zone.',
	);
// A record inside a record inside a record. Its own operation has all of it.
const linked = z.looseObject({ id: reference.nullish() });
const cents = z.number().int().min(0);
// These changes answer with their status alone.
const openReply = z
	.union([
		z.array(z.json()),
		z.looseObject({ status: z.string().nullish() }),
		z.string(),
		z.literal(true),
	])
	.nullable();
const idList = z.array(z.string().min(1)).min(1);
const outAddress = z.looseObject({
	id: reference.nullish(),
	latitude: numeric.nullish(),
	longitude: numeric.nullish(),
	street_number: z.string().nullish(),
	street_name: z.string().nullish(),
	unit_number: z.string().nullish(),
	postal_code: z.string().nullish(),
	city: z.string().nullish(),
	city_region: z.string().nullish(),
	county_or_parish: z.string().nullish(),
	state_or_province: z.string().nullish(),
	state_or_province_region: z.string().nullish(),
	country: z.string().nullish(),
	country_region: z.string().nullish(),
	timezone: z.string().nullish(),
	unparsed_address: z.string().nullish(),
	unparsed_address_part_one: z.string().nullish(),
	unparsed_address_part_two: z.string().nullish(),
	is_map_dirty: z.boolean().nullish(),
});
const outSocialProfiles = z
	.looseObject({
		facebook_profile_url: z.string().nullish(),
		instagram_profile_url: z.string().nullish(),
		twitter_profile_url: z.string().nullish(),
		linkedin_profile_url: z.string().nullish(),
		zillow_profile_url: z.string().nullish(),
	})
	.nullable();
const outGroup = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	website_url: z.string().nullish(),
	logo_url: z.string().nullish(),
	office_name: z.string().nullish(),
	license_number: z.string().nullish(),
	timezone: z.string().nullish(),
	currency: z.string().nullish(),
	slug: z.string().nullish(),
	order_page_url: z.string().nullish(),
	feature_flags: z.array(z.string()).nullish(),
	order_page_background_color: z.string().nullish(),
	social_profiles: outSocialProfiles.nullish(),
	default_order_form: linked.nullish(),
	use_territory_awareness: z.boolean().nullish(),
	availability_style: z.string().nullish(),
	slot_interval_minutes: numeric.nullish(),
	use_automated_user_assignment: z.boolean().nullish(),
	automated_user_assignment_strategy: z.string().nullish(),
	show_user_names: z.boolean().nullish(),
	use_instant_appointment_scheduling: z.boolean().nullish(),
	allow_order_cancellation: z.boolean().nullish(),
	order_forms: z.array(linked).nullish(),
	owner: linked.nullish(),
	users: z.array(linked).nullish(),
	is_brokerage_or_brokerage_agent: z.boolean().nullish(),
	avatar_url: z.string().nullish(),
	internal_notes: z.string().nullish(),
	team_members: z.array(linked).nullish(),
	customer_group: z.string().nullish(),
	custom_field_entries: z.array(z.record(z.string(), z.json())).nullish(),
	created_at: z.string().nullish(),
	has_restricted_photographers: z.boolean().nullish(),
	is_payroll_enabled: z.boolean().nullish(),
	is_visible: z.boolean().nullish(),
	order_index: numeric.nullish(),
});
const outCustomerGroup = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	company_id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	internal_notes: z.string().nullish(),
	logo_url: z.string().nullish(),
	brokerage_name: z.string().nullish(),
	brokerage_website: z.string().nullish(),
	affiliate_id: reference.nullish(),
	should_display_original_price: z.boolean().nullish(),
	should_disable_automated_payment_reminder_email: z.boolean().nullish(),
	should_lock_downloads_before_payment: z.boolean().nullish(),
	order_form_id: reference.nullish(),
	created_at: z.string().nullish(),
	is_showingtimeplus_team: z.boolean().nullish(),
	billing_customer: linked.nullish(),
	billing_customer_pays_externally: z.boolean().nullish(),
	status: z.string().nullish(),
	is_archived: z.boolean().nullish(),
	website: z.string().nullish(),
	is_default: z.boolean().nullish(),
	company: linked.nullish(),
	tags: z.array(linked).nullish(),
});
const outListingLot = z.looseObject({
	size_acres: numeric.nullish(),
	open_parking_spaces: numeric.nullish(),
});
const outListingBuilding = z.looseObject({
	bedrooms: numeric.nullish(),
	bathrooms: numeric.nullish(),
	square_feet: numeric.nullish(),
	year_built: numeric.nullish(),
	bedrooms_number: numeric.nullish(),
});
const outListingPrice = z.looseObject({
	list_price: numeric.nullish(),
	list_price_formatted: z.string().nullish(),
});
const outListing = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	address: linked.nullish(),
	mls_number: z.string().nullish(),
	type: z.string().nullish(),
	sub_type: z.string().nullish(),
	status: z.string().nullish(),
	standard_status: z.string().nullish(),
	thumbnail_url: z.string().nullish(),
	large_thumbnail_url: z.string().nullish(),
	description: z.string().nullish(),
	lot: outListingLot.nullish(),
	building: outListingBuilding.nullish(),
	price: outListingPrice.nullish(),
	list_agent: linked.nullish(),
	co_list_agent: linked.nullish(),
	customer_team_memberships: z.array(linked).nullish(),
	images: z.array(linked).nullish(),
	files: z.array(linked).nullish(),
	videos: z.array(linked).nullish(),
	floor_plans: z.array(linked).nullish(),
	interactive_content: z.array(linked).nullish(),
	property_website: linked.nullish(),
	marketing_materials: z.array(linked).nullish(),
	esoft_order_lines: z.array(linked).nullish(),
	orders: z.array(linked).nullish(),
	appointments: z.array(linked).nullish(),
	unconfirmed_appointments: z.array(linked).nullish(),
	downloads_enabled: z.boolean().nullish(),
	downloads_enabled_setting: z.boolean().nullish(),
	allows_access_to_marketing_material: z.boolean().nullish(),
	is_showcase: z.boolean().nullish(),
	is_showcasable: z.boolean().nullish(),
	has_high_resolution_images: z.boolean().nullish(),
	has_zillow_imx_tour: z.boolean().nullish(),
	delivery_status: z.string().nullish(),
});
const outOrderForm = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
	is_public: z.boolean().nullish(),
	thumbnail_url: z.string().nullish(),
	use_territory_awareness: z.boolean().nullish(),
	availability_style: z.string().nullish(),
	slot_interval_minutes: numeric.nullish(),
	use_automated_user_assignment: z.boolean().nullish(),
	automated_user_assignment_strategy: z.string().nullish(),
	show_user_names: z.boolean().nullish(),
	require_upfront_payment: z.boolean().nullish(),
	upfront_payment_percentage: numeric.nullish(),
	use_instant_appointment_scheduling: z.boolean().nullish(),
	form_settings: z.record(z.string(), z.json()).nullish(),
	owner: linked.nullish(),
	company: linked.nullish(),
});
const outDiscount = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	total_discount_amount: numeric.nullish(),
	coupon: linked.nullish(),
});
const outTag = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	color: z.string().nullish(),
	font_color: z.string().nullish(),
	type: z.string().nullish(),
});
const outOrderItem = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	subtitle: z.string().nullish(),
	sub_title: z.string().nullish(),
	description: z.string().nullish(),
	purchasable_type: z.string().nullish(),
	amount: numeric.nullish(),
	unit_price_amount: numeric.nullish(),
	quantity: numeric.nullish(),
	duration: numeric.nullish(),
	gross_total_amount: numeric.nullish(),
	appointment: linked.nullish(),
	discounts: z.array(linked).nullish(),
	order: linked.nullish(),
	product: linked.nullish(),
	product_variant: linked.nullish(),
	taxes: z.array(linked).nullish(),
	is_serviceable: z.boolean().nullish(),
	tasks: z.array(linked).nullish(),
	is_canceled: z.boolean().nullish(),
});
const outAppointment = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	rescheduled_at: z.string().nullish(),
	postponed_at: z.string().nullish(),
	previous_start_at: z.string().nullish(),
	preference_type: z.string().nullish(),
	preferred_start_at: z.string().nullish(),
	preferred_start_at_day: z.string().nullish(),
	preferred_start_at_time_of_day: z.string().nullish(),
	duration: numeric.nullish(),
	duration_adjustment: numeric.nullish(),
	user_has_appointments_manage_permission: z.boolean().nullish(),
	order: linked.nullish(),
	users: z.array(linked).nullish(),
	items: z.array(linked).nullish(),
	can_cancel: z.boolean().nullish(),
	can_reschedule: z.boolean().nullish(),
	is_within_cancellation_lock_period: z.boolean().nullish(),
	is_within_rescheduling_lock_period: z.boolean().nullish(),
	deleted_at: z.string().nullish(),
	requires_confirmation: z.boolean().nullish(),
	customer_choice_enabled: z.boolean().nullish(),
	initial_requested_company_team_member_ids: z.array(reference).nullish(),
	assignment_type: z.string().nullish(),
	initial_assigned_company_team_member_id: reference.nullish(),
	late_cancellation_fee: z.array(z.record(z.string(), z.json())).nullish(),
	updated_at: z.string().nullish(),
	company_team_members: z.array(linked).nullish(),
	appointment_attendances: z.array(linked).nullish(),
});
const outTax = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	total_tax_amount: numeric.nullish(),
	applied_rate: numeric.nullish(),
	tax_rate: linked.nullish(),
});
const outBookingLimits = z.looseObject({
	object: z.string().nullish(),
	use_territory_awareness: z.boolean().nullish(),
	availability_style: z.string().nullish(),
	slot_interval_minutes: numeric.nullish(),
	use_automated_user_assignment: z.boolean().nullish(),
	automated_user_assignment_strategy: z.string().nullish(),
	show_user_names: z.boolean().nullish(),
	use_instant_appointment_scheduling: z.boolean().nullish(),
	is_twilight_visible: z.boolean().nullish(),
});
const outPayment = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	type: z.string().nullish(),
	collection_source: z.string().nullish(),
	completed_at: z.string().nullish(),
	applicable_amount: numeric.nullish(),
	tip_amount: numeric.nullish(),
	total_amount: numeric.nullish(),
	collected_amount: numeric.nullish(),
	order: linked.nullish(),
});
const outOrder = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	identifier: z.string().nullish(),
	number: numeric.nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	order_status: z.string().nullish(),
	is_ghost: z.boolean().nullish(),
	fulfilled_at: z.string().nullish(),
	fulfillment_status: z.string().nullish(),
	payment_status: z.string().nullish(),
	internal_notes: z.string().nullish(),
	currency: z.string().nullish(),
	total_amount: numeric.nullish(),
	payment_url: z.string().nullish(),
	status_url: z.string().nullish(),
	invoice_url: z.string().nullish(),
	downloads_allowed: z.boolean().nullish(),
	payments_allowed: z.boolean().nullish(),
	address: outAddress.nullish(),
	customer: outGroup.nullish(),
	customer_group: outCustomerGroup.nullish(),
	listing: outListing.nullish(),
	order_form: outOrderForm.nullish(),
	discounts: z.array(outDiscount).nullish(),
	tags: z.array(outTag).nullish(),
	items: z.array(outOrderItem).nullish(),
	custom_items: z.array(outOrderItem).nullish(),
	appointments: z.array(outAppointment).nullish(),
	unconfirmed_appointments: z.array(outAppointment).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	custom_fields: z.array(z.record(z.string(), z.json())).nullish(),
	taxes: z.array(outTax).nullish(),
	booking_limits: outBookingLimits.nullish(),
	filter_by_square_feet: z.boolean().nullish(),
	filter_by_list_price: z.boolean().nullish(),
	scheduling_assignment_strategy: z.string().nullish(),
	balance_amount: numeric.nullish(),
	total_tax_amount: numeric.nullish(),
	total_discount_amount: numeric.nullish(),
	payments: z.array(outPayment).nullish(),
});
const outPaginationLink = z.looseObject({
	url: z.string().nullish(),
	label: z.string().nullish(),
	active: z.boolean().nullish(),
	page: numeric.nullish(),
});
const outPaginationMeta = z.looseObject({
	total: numeric.nullish(),
	per_page: numeric.nullish(),
	current_page: numeric.nullish(),
	last_page: numeric.nullish(),
	from: numeric.nullish(),
	to: numeric.nullish(),
	path: z.string().nullish(),
	links: z.array(outPaginationLink).nullish(),
});
const outPaginationLinks = z.looseObject({
	first: z.string().nullish(),
	last: z.string().nullish(),
	prev: z.string().nullish(),
	next: z.string().nullish(),
});
const outOrderCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outOrder).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outOrderResource = z.looseObject({
	status: z.string().nullish(),
	data: outOrder.nullish(),
	timestamp: z.string().nullish(),
});
const outPaymentResource = z.looseObject({
	status: z.string().nullish(),
	data: outPayment.nullish(),
	timestamp: z.string().nullish(),
});
const outCompanyTeamMemberPermission = z.looseObject({
	object: z.string().nullish(),
	name: z.string().nullish(),
});
const outCompanyTeamMember = z
	.looseObject({
		object: z.string().nullish(),
		id: reference.nullish(),
		display_name: z.string().nullish(),
		customer_display_name: z.string().nullish(),
		calendar_color: z.string().nullish(),
		permissions: z.array(outCompanyTeamMemberPermission).nullish(),
		restrictions: z.array(z.record(z.string(), z.json())).nullish(),
		is_service_provider: z.boolean().nullish(),
		external_id: reference.nullish(),
		company_user: linked.nullish(),
		has_owner_role: z.boolean().nullish(),
		is_owner: z.boolean().nullish(),
		invitation_accepted_at: z.string().nullish(),
		role: z.string().nullish(),
		status: z.string().nullish(),
		is_active: z.boolean().nullish(),
		is_invited: z.boolean().nullish(),
		is_revoked: z.boolean().nullish(),
		scheduling_priority: numeric.nullish(),
		created_at: z.string().nullish(),
		require_appointment_confirmation: z.boolean().nullish(),
		fees: z.array(linked).nullish(),
		travel_fee_amount: numeric.nullish(),
		travel_fee_is_estimated: z.boolean().nullish(),
		restricted_customers: z.array(linked).nullish(),
	})
	.nullable();
const outOrderPayment = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	type: z.string().nullish(),
	collection_source: z.string().nullish(),
	completed_at: z.string().nullish(),
	applicable_amount: numeric.nullish(),
	tip_amount: numeric.nullish(),
	total_amount: numeric.nullish(),
	collected_amount: numeric.nullish(),
	order: linked.nullish(),
});
const outPaymentGateway = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	provider: z.string().nullish(),
	metadata: z.array(z.record(z.string(), z.json())).nullish(),
});
const outOrderRefund = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	amount: numeric.nullish(),
	tip_amount: numeric.nullish(),
	total_amount: numeric.nullish(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	reason: z.string().nullish(),
	completed_at: z.string().nullish(),
	company_team_member: outCompanyTeamMember.nullish(),
	order_payment: outOrderPayment.nullish(),
	payment_integration: outPaymentGateway.nullish(),
});
const outOrderRefundResource = z.looseObject({
	status: z.string().nullish(),
	data: outOrderRefund.nullish(),
	timestamp: z.string().nullish(),
});
const outPaymentMethod = z.looseObject({
	id: reference.nullish(),
	brand: z.string().nullish(),
	last_4: z.string().nullish(),
	exp_month: numeric.nullish(),
	exp_year: numeric.nullish(),
	is_expired: z.boolean().nullish(),
	stripe_external_id: reference.nullish(),
	square_external_id: reference.nullish(),
});
const outPaymentInfoConfig = z.looseObject({
	vgs_vault_id: reference.nullish(),
	vgs_environment: z.string().nullish(),
	square_client_id: reference.nullish(),
});
const outPaymentInfo = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	is_authenticated: z.boolean().nullish(),
	amount: numeric.nullish(),
	upfront_percentage: numeric.nullish(),
	currency: z.string().nullish(),
	is_tipping_enabled: z.boolean().nullish(),
	show_tipping_ui_expanded: z.boolean().nullish(),
	payment_gateway_is_available: z.boolean().nullish(),
	payment_methods: z.array(outPaymentMethod).nullish(),
	default_payment_method_id: reference.nullish(),
	default_payment_gateway: outPaymentGateway.nullish(),
	can_save_card: z.boolean().nullish(),
	config: outPaymentInfoConfig.nullish(),
	requires_billing_address_during_order_form_submission: z.boolean().nullish(),
});
const outPaymentInfoResource = z.looseObject({
	status: z.string().nullish(),
	data: outPaymentInfo.nullish(),
	timestamp: z.string().nullish(),
});
const outDiscountResource = z.looseObject({
	status: z.string().nullish(),
	data: outDiscount.nullish(),
	timestamp: z.string().nullish(),
});
const outTaxResource = z.looseObject({
	status: z.string().nullish(),
	data: outTax.nullish(),
	timestamp: z.string().nullish(),
});
const outOrderItemResource = z.looseObject({
	status: z.string().nullish(),
	data: outOrderItem.nullish(),
	timestamp: z.string().nullish(),
});
const outOrderItemPayRunItemDefaults = z.looseObject({
	order_item_id: reference.nullish(),
	title: z.string().nullish(),
	company_team_member: outCompanyTeamMember.nullish(),
	amount: numeric.nullish(),
});
const outAppointmentCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outAppointment).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outAppointmentResource = z.looseObject({
	status: z.string().nullish(),
	data: outAppointment.nullish(),
	timestamp: z.string().nullish(),
});
const outAvailabilityResponse = z.looseObject({
	has_conflicts: z.boolean().nullish(),
});
const outAppointment3dhTourLinkResponse = z.looseObject({
	url: z.string().nullish(),
	last_tour_started_at: z.string().nullish(),
	last_tour_started_by: z.string().nullish(),
});
const outCalendarDay = z.looseObject({
	date: z.string().nullish(),
	is_available: z.boolean().nullish(),
});
const outCalendarDayCollectionMeta = z.looseObject({
	group_id: reference.nullish(),
	company_id: reference.nullish(),
	company_team_member_ids: z.array(reference).nullish(),
	user_ids: z.array(reference).nullish(),
	appointment_id: reference.nullish(),
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	timezone: z.string().nullish(),
	is_twilight: z.boolean().nullish(),
	interval: numeric.nullish(),
	duration: numeric.nullish(),
	current_page: numeric.nullish(),
	timeframe: z.string().nullish(),
	timeframe_period: z
		.looseObject({
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			startDateIncluded: z.boolean().nullish(),
			endDateIncluded: z.boolean().nullish(),
		})
		.nullish(),
	from: numeric.nullish(),
	last_page: numeric.nullish(),
	links: z.array(outPaginationLink).nullish(),
	path: z.string().nullish(),
	per_page: numeric.nullish(),
	to: numeric.nullish(),
	total: numeric.nullish(),
});
const outCalendarDayCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outCalendarDay).nullish(),
	meta: outCalendarDayCollectionMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outSsoProvider = z.looseObject({
	name: z.string().nullish(),
	provider: z.string().nullish(),
});
const outSsoUser = z.looseObject({
	sso_id: reference.nullish(),
	sso_provider: outSsoProvider.nullish(),
});
const outUser = z
	.looseObject({
		object: z.string().nullish(),
		id: reference.nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		full_name: z.string().nullish(),
		internal_notes: z.string().nullish(),
		status: z.string().nullish(),
		phone: z.string().nullish(),
		avatar_url: z.string().nullish(),
		relationship: z.string().nullish(),
		sso_users: z.array(outSsoUser).nullish(),
		is_super: z.boolean().nullish(),
		verification_status: z.string().nullish(),
		password_expiration_days: numeric.nullish(),
		timezone: z.string().nullish(),
		created_at: z.string().nullish(),
	})
	.nullable();
const outTimeslot = z.looseObject({
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	users: z.array(outUser).nullish(),
});
const outTimeslotCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outTimeslot).nullish(),
	meta: outCalendarDayCollectionMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outCompanyTeamMemberResource = z.looseObject({
	status: z.string().nullish(),
	data: outCompanyTeamMember.nullish(),
	timestamp: z.string().nullish(),
	strategy_type: z.string().nullish(),
});
const outProduct = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	active: z.boolean().nullish(),
	type: z.string().nullish(),
	is_twilight: z.boolean().nullish(),
	image_url: z.string().nullish(),
	is_serviceable: z.boolean().nullish(),
	requires_separate_booking: z.boolean().nullish(),
	always_display_addons: z.boolean().nullish(),
	variant_filter_type: z.string().nullish(),
	avalara_tax_code: z.string().nullish(),
	limit_quantity_amount: numeric.nullish(),
	limit_quantity: z.boolean().nullish(),
	is_filterable: z.boolean().nullish(),
	is_esoft_adjustment: z.boolean().nullish(),
	variants: z.array(linked).nullish(),
	categories: z.array(linked).nullish(),
	tags: z.array(linked).nullish(),
});
const outOrderItemGrouping = z.looseObject({
	object: z.string().nullish(),
	users: z.array(outUser).nullish(),
	company_team_members: z.array(outCompanyTeamMember).nullish(),
	products: z.array(outProduct).nullish(),
	items: z.array(outOrderItem).nullish(),
	duration: numeric.nullish(),
});
const outOrderItemGroupingCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outOrderItemGrouping).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outCalendarEvent = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	is_all_day: z.boolean().nullish(),
	duration: numeric.nullish(),
	is_busy: z.boolean().nullish(),
	requires_confirmation: z.boolean().nullish(),
});
const outCalendarEventResource = z.looseObject({
	status: z.string().nullish(),
	data: outCalendarEvent.nullish(),
	timestamp: z.string().nullish(),
});
const outCalendarBlock = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	is_all_day: z.boolean().nullish(),
	duration: numeric.nullish(),
	is_busy: z.boolean().nullish(),
	users: z.array(outUser).nullish(),
	company_team_members: z.array(outCompanyTeamMember).nullish(),
});
const outCalendarBlockResource = z.looseObject({
	status: z.string().nullish(),
	data: outCalendarBlock.nullish(),
	timestamp: z.string().nullish(),
});
const outListingCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outListing).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outListingResource = z.looseObject({
	status: z.string().nullish(),
	data: outListing.nullish(),
	timestamp: z.string().nullish(),
});
const outListingDetailSearch = z.looseObject({
	bedrooms: numeric.nullish(),
	bathrooms: numeric.nullish(),
	square_feet: numeric.nullish(),
	year_built: numeric.nullish(),
	lot_size_acres: numeric.nullish(),
});
const outListingDetailSearchResource = z.looseObject({
	status: z.string().nullish(),
	data: outListingDetailSearch.nullish(),
	timestamp: z.string().nullish(),
});
const outListingStats = z.looseObject({
	totalViews: z.union([z.string(), numeric]).nullish(),
	totalUsers: z.union([z.string(), numeric]).nullish(),
	avgTimeOnPage: z.union([z.string(), numeric]).nullish(),
	topReferrer: z.string().nullish(),
	allReferrers: z.array(z.string()).nullish(),
});
const outListingStatsResource = z.looseObject({
	main_listing_stats: outListingStats.nullish(),
});
const outCubiCasaFloorplanResult = z.looseObject({
	full_address: z.string().nullish(),
	city: z.string().nullish(),
	county: z.string().nullish(),
	latitude: numeric.nullish(),
	longitude: numeric.nullish(),
	number: z.string().nullish(),
	postalCode: z.string().nullish(),
	state: z.string().nullish(),
	street: z.string().nullish(),
	suite: z.string().nullish(),
	public_id: reference.nullish(),
	status: z.string().nullish(),
	jpg_urls: z.array(z.string()).nullish(),
});
const outCubiCasaFloorplan = z.looseObject({
	current_sync: z.string().nullish(),
	results: z.array(outCubiCasaFloorplanResult).nullish(),
	show_all: z.boolean().nullish(),
	suggested: z.record(z.string(), z.json()).nullish(),
});
const outCubiCasaFloorplanResource = z.looseObject({
	status: z.string().nullish(),
	data: outCubiCasaFloorplan.nullish(),
	timestamp: z.string().nullish(),
});
const outVideo = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	duration: numeric.nullish(),
	display_type: z.string().nullish(),
	source_type: z.string().nullish(),
	thumbnail_url: z.string().nullish(),
	playback_url: z.string().nullish(),
	download_url: z.string().nullish(),
	share_url: z.string().nullish(),
});
const outVideoResource = z.looseObject({
	status: z.string().nullish(),
	data: outVideo.nullish(),
	timestamp: z.string().nullish(),
});
const outAddressResource = z.looseObject({
	status: z.string().nullish(),
	data: outAddress.nullish(),
	timestamp: z.string().nullish(),
});
const outCustomerTeamMembership = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	role: z.string().nullish(),
	invitation_accepted_at: z.string().nullish(),
	status: z.string().nullish(),
	customer_team: linked.nullish(),
	is_active: z.boolean().nullish(),
	is_archived: z.boolean().nullish(),
	is_deleted: z.boolean().nullish(),
	is_invited: z.boolean().nullish(),
	is_default: z.boolean().nullish(),
	created_at: z.string().nullish(),
	customer_user: linked.nullish(),
	listing_delivery_notification_enabled: z.boolean().nullish(),
	is_showingtimeplus_workspace_membership: z.boolean().nullish(),
	is_visible: z.boolean().nullish(),
	order_index: numeric.nullish(),
});
const outGroupCustomer = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	website_url: z.string().nullish(),
	logo_url: z.string().nullish(),
	office_name: z.string().nullish(),
	license_number: z.string().nullish(),
	timezone: z.string().nullish(),
	currency: z.string().nullish(),
	slug: z.string().nullish(),
	order_page_url: z.string().nullish(),
	feature_flags: z.array(z.string()).nullish(),
	order_page_background_color: z.string().nullish(),
	default_order_form: outOrderForm.nullish(),
	use_territory_awareness: z.boolean().nullish(),
	availability_style: z.string().nullish(),
	slot_interval_minutes: numeric.nullish(),
	use_automated_user_assignment: z.boolean().nullish(),
	automated_user_assignment_strategy: z.string().nullish(),
	show_user_names: z.boolean().nullish(),
	use_instant_appointment_scheduling: z.boolean().nullish(),
	order_forms: z.array(outOrderForm).nullish(),
	users: z.array(outUser).nullish(),
	is_brokerage_or_brokerage_agent: z.boolean().nullish(),
	avatar_url: z.string().nullish(),
	internal_notes: z.string().nullish(),
	team_members: z.array(outUser).nullish(),
	owner: outUser.nullish(),
	social_profiles: outSocialProfiles.nullish(),
	customer_group: z.string().nullish(),
	has_restricted_photographers: z.boolean().nullish(),
	custom_field_entries: z.array(z.record(z.string(), z.json())).nullish(),
	billing_address: z.string().nullish(),
	created_at: z.string().nullish(),
	restricted_photographers: z.array(z.record(z.string(), z.json())).nullish(),
	customer_team_memberships: z.array(outCustomerTeamMembership).nullish(),
	is_visible: z.boolean().nullish(),
	order_index: numeric.nullish(),
	verification_status: z.string().nullish(),
	credit_balance_amount: numeric.nullish(),
	total_balance_amount: numeric.nullish(),
	is_showingtimeplus_user: z.boolean().nullish(),
	full_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	phone_number: z.string().nullish(),
	profile_link: z.string().nullish(),
	agent_company_name: z.string().nullish(),
	agent_license_number: z.string().nullish(),
	is_blocked_from_ordering: z.boolean().nullish(),
	default_lock_downloads_before_payment: z.boolean().nullish(),
	default_allows_access_to_marketing_material: z.boolean().nullish(),
	avalara_customer_code: z.string().nullish(),
	quickbooks_customer_id: reference.nullish(),
});
const outGroupCustomerCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outGroupCustomer).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outGroupCustomerResource = z.looseObject({
	status: z.string().nullish(),
	data: outGroupCustomer.nullish(),
	timestamp: z.string().nullish(),
});
const outCustomerUser = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	avatar_url: z.string().nullish(),
	phone: z.string().nullish(),
	logo_url: z.string().nullish(),
	timezone: z.string().nullish(),
	license_number: z.string().nullish(),
	customer_team_memberships: z.array(outCustomerTeamMembership).nullish(),
	created_at: z.string().nullish(),
	is_visible: z.boolean().nullish(),
	order_index: numeric.nullish(),
	verification_status: z.string().nullish(),
	credit_balance_amount: numeric.nullish(),
	total_balance_amount: numeric.nullish(),
	is_showingtimeplus_user: z.boolean().nullish(),
	full_name: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	phone_number: z.string().nullish(),
	profile_link: z.string().nullish(),
	internal_notes: z.string().nullish(),
	agent_company_name: z.string().nullish(),
	agent_license_number: z.string().nullish(),
	is_blocked_from_ordering: z.boolean().nullish(),
	has_restricted_photographers: z.boolean().nullish(),
	default_lock_downloads_before_payment: z.boolean().nullish(),
	default_allows_access_to_marketing_material: z.boolean().nullish(),
	avalara_customer_code: z.string().nullish(),
	quickbooks_customer_id: reference.nullish(),
	is_super: z.boolean().nullish(),
	status: z.string().nullish(),
});
const outCustomerUserCollection = z.looseObject({
	data: z.array(outCustomerUser).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outCreditTransaction = z.looseObject({
	type: z.string().nullish(),
	amount: numeric.nullish(),
	description: z.string().nullish(),
	user_id: reference.nullish(),
	posting_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outCreditTransactionResource = z.looseObject({
	data: outCreditTransaction.nullish(),
});
const outCustomerTeamMembershipResource = z.looseObject({
	status: z.string().nullish(),
	data: outCustomerTeamMembership.nullish(),
	timestamp: z.string().nullish(),
});
const outCustomerTeamMembershipCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outCustomerTeamMembership).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outCustomerTeamResource = z.looseObject({
	status: z.string().nullish(),
	data: outCustomerGroup.nullish(),
	timestamp: z.string().nullish(),
});
const outCompanyTeamMemberCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outCompanyTeamMember).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outCalendarEventCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outCalendarEvent).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outProductCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outProduct).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outProductCategory = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	color: z.string().nullish(),
	type: z.string().nullish(),
});
const outProductCategoryCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outProductCategory).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outProductResource = z.looseObject({
	status: z.string().nullish(),
	data: outProduct.nullish(),
	timestamp: z.string().nullish(),
});
const outPromotionCode = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	times_redeemed: numeric.nullish(),
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	max_redemptions: numeric.nullish(),
	max_redemptions_per_customer: numeric.nullish(),
	first_time_only: z.boolean().nullish(),
	minimum_amount: numeric.nullish(),
	is_portal_mobile_app_only: z.boolean().nullish(),
});
const outDiscountable = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	discountable: linked.nullish(),
});
const outCoupon = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	is_active: z.boolean().nullish(),
	is_percent_off: z.boolean().nullish(),
	percent_off: numeric.nullish(),
	amount_off: numeric.nullish(),
	amount_off_formatted: z.string().nullish(),
	promotion_codes: z.array(outPromotionCode).nullish(),
	discountables: z.array(outDiscountable).nullish(),
	times_redeemed: numeric.nullish(),
	created_at: z.string().nullish(),
});
const outCouponCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outCoupon).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outOrderFormCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outOrderForm).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outOrderFormSession = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	order_form: outOrderForm.nullish(),
	address: outAddress.nullish(),
	customer: outGroup.nullish(),
	coupons: z.array(outCoupon).nullish(),
	show_header: z.boolean().nullish(),
	step_visibility: z
		.looseObject({
			show_address_step: z.boolean().nullish(),
			show_customer_step: z.boolean().nullish(),
		})
		.nullish(),
	product_filters: z
		.looseObject({
			filter_by_square_feet: z.boolean().nullish(),
			filter_by_list_price: z.boolean().nullish(),
		})
		.nullish(),
	success_url: z.string().nullish(),
	url: z.string().nullish(),
});
const outOrderFormSessionResource = z.looseObject({
	status: z.string().nullish(),
	data: outOrderFormSession.nullish(),
	timestamp: z.string().nullish(),
});
const outTagResource = z.looseObject({
	status: z.string().nullish(),
	data: outTag.nullish(),
	timestamp: z.string().nullish(),
});
const outTaskTemplate = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	product_variant: linked.nullish(),
	default_pay_run_item_amount: numeric.nullish(),
	default_pay_run_item_amount_type: z.string().nullish(),
	pay_run_item_amount_overrides: z.array(linked).nullish(),
});
const outTask = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	quantity: numeric.nullish(),
	pay_run_item_amount: numeric.nullish(),
	due_at: z.string().nullish(),
	completed_at: z.string().nullish(),
	is_completed: z.boolean().nullish(),
	completed_by: outCompanyTeamMember.nullish(),
	assignee: outCompanyTeamMember.nullish(),
	task_template: outTaskTemplate.nullish(),
});
const outTaskCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outTask).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outTaskResource = z.looseObject({
	status: z.string().nullish(),
	data: outTask.nullish(),
	timestamp: z.string().nullish(),
});
const outRegion = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	slug: z.string().nullish(),
	code: z.string().nullish(),
	country_code: z.string().nullish(),
	state_code: z.string().nullish(),
});
const outRegionCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outRegion).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});
const outTerritory = z.looseObject({
	object: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outTerritoryCollection = z.looseObject({
	status: z.string().nullish(),
	data: z.array(outTerritory).nullish(),
	meta: outPaginationMeta.nullish(),
	links: outPaginationLinks.nullish(),
	timestamp: z.string().nullish(),
});

const ordersListInput = z.strictObject({
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: items, listing, customer, appointments, appointments.users, unconfirmed_appointments, order_form, discounts, discounts.coupon.',
		),
	search: z
		.string()
		.max(255)
		.optional()
		.describe(
			'Return orders with addresses or customers that match on this string.',
		),
	payment_status: z
		.enum(['PAID', 'PARTIALLY_PAID', 'UNPAID'])
		.optional()
		.describe(
			'Return orders with the specified payment status. Available payment statuses are PAID, PARTIALLY_PAID, and UNPAID.',
		),
	fulfillment_status: z
		.enum(['FULFILLED', 'PARTIALLY_FULFILLED', 'UNFULFILLED'])
		.optional()
		.describe(
			'Return orders with the specified fulfillment status. Available fulfillment statuses are FULFILLED, PARTIALLY_FULFILLED, and UNFULFILLED.',
		),
	appointment_start_at_gte: moment
		.optional()
		.describe('Return orders with an appointment starting after this date.'),
	appointment_start_at_lte: moment
		.optional()
		.describe('Return orders with an appointment starting before this date.'),
	creator_group_id: identifier
		.optional()
		.describe(
			'Creator group ID used to list orders owned by a specific creator.',
		),
	tag_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Set to include orders with tags that match any of the tags provided.',
		),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Set to include orders that have appointments with the given users.',
		),
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `-created_at`.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const ordersGetInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: items, listing, customer, appointments, appointments.users, unconfirmed_appointments, order_form, discounts, discounts.coupon.',
		),
});
const ordersRevealLinksInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: items, listing, customer, appointments, appointments.users, unconfirmed_appointments, order_form, discounts, discounts.coupon.',
		),
});
const ordersCreateInput = z.strictObject({
	body: z.strictObject({
		fulfillment_status: z
			.enum(['FULFILLED', 'UNFULFILLED'])
			.nullable()
			.optional()
			.describe(
				"The fulfillment status of the order. Defaults to 'UNFULFILLED'.",
			),
		internal_notes: z
			.string()
			.max(2550)
			.nullable()
			.optional()
			.describe(
				'Internal notes that will be attached to the order. Viewable only by the team.',
			),
		address_id: identifier
			.optional()
			.describe(
				'ID of the address to associate with the order. UUID Version 4.',
			),
		customer_id: identifier.describe(
			'ID of the customer to associate with the order. UUID Version 4.',
		),
		customer_team_membership_id: identifier
			.optional()
			.describe(
				'ID of the customer team membership to associate with the order. UUID Version 4.',
			),
		listing_id: identifier
			.optional()
			.describe(
				'ID of the listing to associate with the order. UUID Version 4.',
			),
		notify: z
			.boolean()
			.describe('true tells the customer and the team, false tells nobody.'),
		lock_download_for_payment: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Indicates if the downloads for the attached listing should be locked while there is an outstanding balance on the order.',
			),
		allow_payments_before_fulfillment: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Indicates if the order will allow payments from the customer before the order is marked as fulfilled.',
			),
		product_items: z
			.array(
				z.strictObject({
					variant_id: identifier.describe(
						'ID of the product variant to associate with the order item. UUID Version 4.',
					),
					quantity: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'A positive integer representing the number of instances of this item that was or will be serviced.',
						),
				}),
			)
			.optional()
			.describe('An array of product items.'),
		custom_items: z
			.array(
				z.strictObject({
					title: z.string().min(1).max(255).describe('The title of the item.'),
					description: z
						.string()
						.max(2000)
						.nullable()
						.optional()
						.describe('The description of the item.'),
					amount: z
						.number()
						.int()
						.describe(
							'An integer in the smallest currency unit (that is, 100 cents for $1.00) representing the cost of a single instance of this item.',
						),
					quantity: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'A positive integer representing the number of instances of this item that was or will be serviced.',
						),
					duration: z
						.number()
						.int()
						.min(0)
						.max(1440)
						.nullable()
						.optional()
						.describe(
							"The number of minutes a single instance of this item takes to service. This is multiplied by the quantity to calculate the item's contribution to its appointment's duration.",
						),
				}),
			)
			.optional()
			.describe('An array of custom items.'),
	}),
});
const ordersSetNotesInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	body: z.strictObject({
		internal_notes: z
			.string()
			.max(2550)
			.nullable()
			.describe('Internal notes for the order.'),
	}),
});
const ordersSetBillingAddressInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	body: some(
		z.strictObject({
			city: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The city of the order's billing address."),
			city_region: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The region of the order's billing address."),
			county_or_parish: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The county or parish of the order's billing address."),
			latitude: z
				.number()
				.min(-180)
				.max(180)
				.nullable()
				.optional()
				.describe("The latitude of the order's billing address."),
			longitude: z
				.number()
				.min(-180)
				.max(180)
				.nullable()
				.optional()
				.describe("The longitude of the order's billing address."),
			postal_code: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The postal code of the order's billing address."),
			state_or_province: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The state or province of the order's billing address."),
			state_or_province_region: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					"The region of the state or province of the order's billing address.",
				),
			street_name: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The street name of the order's billing address."),
			street_number: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The street number of the order's billing address."),
			unit_number: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The unit number of the order's billing address."),
		}),
	),
});
const ordersRecordPaymentInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	body: z.strictObject({
		amount: z.number().int().min(1).describe('The amount in cents'),
		tip_amount: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The tip amount in cents'),
		collection_source: z
			.enum([
				'PAYPAL',
				'VENMO',
				'ZELLE',
				'STRIPE',
				'SQUARE',
				'QUICKBOOKS',
				'CONCIERGE',
				'CASH',
				'CHECK',
				'OTHER',
				'EXTERNAL_INVOICE',
			])
			.describe(
				'The source of the payment collection. EXTERNAL_INVOICE marks a payment for an order invoiced and tax-reported outside Aryeo; the order is never committed to the tax provider.',
			),
		date: day.describe('The date for the payment in UTC (YYYY-MM-DD)'),
		notes: z
			.string()
			.max(10000)
			.optional()
			.describe('Optional description of the payment'),
		currency: z
			.string()
			.regex(/^[A-Za-z]{3}$/)
			.describe(
				'Currency of the order, such as usd. orders.getPaymentInfo has it. Aryeo requires it but does not describe it.',
			),
	}),
});
const ordersRefundPaymentInput = z.strictObject({
	payment_id: segment.describe('The ID of an order payment. UUID Version 4.'),
	body: z
		.strictObject({
			date: refundTime.describe(
				'The date and time to record the refund. ISO 8601.',
			),
			reason: z
				.enum(['duplicate', 'requested_by_customer', 'fraudulent', 'external'])
				.describe('The reason for the refund.'),
			description: z
				.string()
				.max(255)
				.optional()
				.describe('The description of the refund.'),
			amount: cents.describe('The amount of the refund.'),
			tip_amount: cents.describe('Part of the tip to give back, 0 for none.'),
		})
		.refine((v) => v.amount + v.tip_amount > 0, {
			path: ['amount'],
			message: 'Refund more than 0',
		}),
});
const ordersGetPaymentInfoInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
});
const ordersAddDiscountInput = z.strictObject({
	body: z
		.strictObject({
			order_id: identifier.describe(
				'ID of the order apply this coupon to. UUID Version 4.',
			),
			coupon_id: identifier
				.optional()
				.describe('ID of the coupon to apply. UUID Version 4.'),
			coupon_data: z
				.strictObject({
					name: z.string().min(1).max(255).optional(),
					percent_off: z
						.number()
						.gt(0)
						.max(1)
						.optional()
						.describe(
							'Part of the subtotal: 0.5 takes off half, 1 takes off all of it.',
						),
					amount_off: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Amount in cents.'),
				})
				.refine(
					(v) => (v.percent_off === undefined) !== (v.amount_off === undefined),
					{ message: 'Give percent_off or amount_off' },
				)
				.describe('A discount for this order only.')
				.optional(),
		})
		.refine(
			(v) => (v.coupon_id === undefined) !== (v.coupon_data === undefined),
			{ path: ['coupon_id'], message: 'Give coupon_id or coupon_data' },
		),
});
const ordersRemoveDiscountInput = z.strictObject({
	discount_id: segment.describe('The ID of a discount. UUID Version 4.'),
});
const ordersRedeemPromotionCodeInput = z.strictObject({
	discounted_type: z
		.enum(['product', 'fee', 'order'])
		.describe('The type of discountable.'),
	discounted_id: segment.describe('The ID of a discountable. UUID Version 4.'),
	body: z.strictObject({
		code: z
			.string()
			.min(1)
			.max(255)
			.describe('The code of the promotion code to redeem.'),
	}),
});
const ordersAddTaxInput = z.strictObject({
	body: z.strictObject({
		order_id: identifier.describe(
			'ID of the order apply this tax to. UUID Version 4.',
		),
		tax_rate_data: z
			.strictObject({
				name: z.string().max(255).describe('The name of the tax.'),
				description: z
					.string()
					.max(65536)
					.optional()
					.describe('The description of the tax rate.'),
				applied_rate: z
					.number()
					.min(0)
					.max(1)
					.describe(
						'A decimal value representing the rate that should be applied to a taxed entity. For example, 0.075 would represent an applied tax percentage of 7.5%.',
					),
			})
			.describe(
				'Data to construct an ad hoc tax rate inline to apply to this order.',
			),
	}),
});
const ordersRemoveTaxInput = z.strictObject({
	tax_id: segment.describe('The ID of a tax. UUID Version 4.'),
});
const ordersAddTagInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	body: z
		.strictObject({
			tag_id: identifier
				.optional()
				.describe('The ID of the tag to add to the order.'),
			tag: z
				.strictObject({
					name: z.string().min(1).max(65536).describe('The name of the tag.'),
					color: z.string().min(1).max(7).describe('The color of the tag.'),
				})
				.optional()
				.describe('The tag to add to the order.'),
		})
		.refine((v) => (v.tag_id != null) !== (v.tag != null), {
			path: ['tag_id'],
			message: 'Give tag_id or tag',
		}),
});
const ordersSetTagsInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	body: z.strictObject({
		tag_ids: z
			.array(identifier)
			.describe('The IDs of the tags to update for the given resource.'),
	}),
});
const ordersRemoveTagInput = z.strictObject({
	order_id: segment.describe('The ID of an order. UUID Version 4.'),
	tag_id: segment.describe('The ID of a tag. UUID Version 4.'),
});
const orderItemsGetInput = z.strictObject({
	order_item_id: segment.describe('The ID of an order item. UUID Version 4.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: resource.',
		),
});
const orderItemsCreateInput = z.strictObject({
	body: z
		.strictObject({
			order_id: identifier.describe(
				'ID of the order to associate this order item to. UUID Version 4.',
			),
			product_variant_id: identifier
				.optional()
				.describe(
					'ID of the product variant to create this order item from. UUID Version 4.',
				),
			quantity: z
				.number()
				.int()
				.min(1)
				.describe(
					'A positive integer representing the number of instances of this item that was or will be serviced.',
				),
			unit_price_amount: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'A positive integer in the smallest currency unit (that is, 100 cents for $1.00) representing the cost of a single instance of this item. This is multiplied by the quantity to calculate what was or will be charged. Required when a product variant ID is not specified.',
				),
			title: z
				.string()
				.max(255)
				.optional()
				.describe(
					'The title of the item. Required when a product variant ID is not specified.',
				),
			subtitle: z
				.string()
				.max(255)
				.optional()
				.describe(
					'The subtitle of the item. Required when a product variant ID is not specified.',
				),
			description: z
				.string()
				.max(255)
				.optional()
				.describe(
					'The description of the item. Required when a product variant ID is not specified.',
				),
			duration: z
				.number()
				.int()
				.min(0)
				.max(1440)
				.nullable()
				.optional()
				.describe(
					"The number of minutes a single instance of this item takes to service. This is multiplied by the quantity to calculate the item's contribution to its appointment's duration. Only applies to custom items; product items use the product variant's duration.",
				),
			appointment_id: identifier
				.optional()
				.describe(
					'ID of the appointment that is scheduled to service this order item. UUID Version 4.',
				),
			assigned_company_team_member_id: identifier
				.optional()
				.describe(
					'ID of the company team member assigned to this order item. UUID Version 4.',
				),
		})
		.refine(
			(v) =>
				v.product_variant_id !== undefined ||
				(v.title !== undefined &&
					v.subtitle !== undefined &&
					v.description !== undefined &&
					v.unit_price_amount !== undefined),
			{
				path: ['product_variant_id'],
				message:
					'Give product_variant_id, or title, subtitle, description and unit_price_amount',
			},
		),
});
const orderItemsUpdateInput = z.strictObject({
	order_item_id: segment.describe('The ID of an order item. UUID Version 4.'),
	body: some(
		z.strictObject({
			product_variant_id: identifier
				.optional()
				.describe(
					'ID of the product variant to switch this order item to. Only applies to product items. UUID Version 4.',
				),
			quantity: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'A positive integer representing the number of instances of this item that was or will be serviced.',
				),
			unit_price_amount: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'A positive integer in the smallest currency unit (that is, 100 cents for $1.00) representing the cost of a single instance of this item. This is multiplied by the quantity to calculate what was or will be charged.',
				),
			title: z.string().max(255).optional().describe('The title of the item.'),
			subtitle: z
				.string()
				.max(255)
				.optional()
				.describe('The subtitle of the item.'),
			description: z
				.string()
				.max(255)
				.optional()
				.describe('The description of the item.'),
			duration: z
				.number()
				.int()
				.min(0)
				.max(1440)
				.nullable()
				.optional()
				.describe(
					"The number of minutes a single instance of this item takes to service. This is multiplied by the quantity to calculate the item's contribution to its appointment's duration. Only applies to custom items; product items keep their duration. Omit to keep the current duration.",
				),
			appointment_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of the appointment that is scheduled to service this order item. Omit to keep the current appointment, or pass null to unassign it. UUID Version 4.',
				),
			assigned_company_team_member_id: identifier
				.nullable()
				.optional()
				.describe(
					'ID of the company team member assigned to this order item. UUID Version 4.',
				),
		}),
	),
});
const orderItemsDeleteInput = z.strictObject({
	order_item_id: segment.describe('The ID of an order item. UUID Version 4.'),
});
const orderItemsListPayDefaultsInput = z.strictObject({
	order_item_id: segment.describe('The ID of an order item. UUID Version 4.'),
});
const appointmentsListInput = z.strictObject({
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: owner, items, users, order, order.address, order.customer, order.customerGroup, order.listing, order.items, order.items.appointment, items.product_variant.',
		),
	tense: z
		.enum(['PAST', 'UPCOMING'])
		.optional()
		.describe('Return appointments that are upcoming or in the past.'),
	statuses: z
		.array(z.enum(['SCHEDULED', 'UNSCHEDULED', 'CANCELED']))
		.min(1)
		.optional()
		.describe('Filters appointment by status, defaults to SCHEDULED.'),
	start_at_gte: moment
		.optional()
		.describe(
			'Return appointments where the start_at field is greater than or equal to this value. Effectively, appointments that start after this date.',
		),
	start_at_lte: moment
		.optional()
		.describe(
			'Return appointments where the start_at field is less than or equal to this value. Effectively, appointments that start before this date.',
		),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'The IDs of users whose appointments will be listed. UUID Version 4.',
		),
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `-start_at`.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const appointmentsGetInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: owner, items, users, order, order.address, order.customer, order.listing, order.items, order.items.appointment, items.product_variant.',
		),
});
const appointmentsCreateInput = z.strictObject({
	body: z
		.strictObject({
			order_id: identifier.describe(
				'The ID of the order to attach to the appointment.',
			),
			address_id: identifier
				.optional()
				.describe(
					'The ID of the address to attach to the appointment. If the order already has an address, this field is ignored.',
				),
			start_at: moment.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to start.',
			),
			end_at: moment.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to end.',
			),
			company_team_member_ids: idList
				.describe('Team members, from team.list.')
				.optional(),
			item_ids: idList
				.describe('Order items to do at this appointment.')
				.optional(),
			notifyCompany: z
				.boolean()
				.describe('true tells the team members of the appointment.'),
			notifyCustomer: z.boolean().describe('true tells the customer.'),
			notify: z
				.boolean()
				.describe(
					'true sends a message to the customer about it, false sends none.',
				)
				.optional(),
			waive_fee: z
				.boolean()
				.describe(
					'true waives the late postponement fee, false lets Aryeo charge it.',
				)
				.optional(),
		})
		.refine((v) => Date.parse(v.start_at) < Date.parse(v.end_at), {
			path: ['end_at'],
			message: 'The end has to be after the start',
		}),
});
const appointmentsScheduleInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	body: z
		.strictObject({
			auto_confirm: z
				.boolean()
				.describe('true books it without asking the customer to confirm.'),
			waive_fee: z
				.boolean()
				.describe(
					'true waives the late postponement fee, false lets Aryeo charge it.',
				),
			start_at: moment.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to start.',
			),
			end_at: moment.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to end.',
			),
			notify: z
				.boolean()
				.describe(
					'true sends a message to the customer about it, false sends none.',
				),
			company_team_member_ids: idList
				.describe('Team members, from team.list.')
				.optional(),
		})
		.refine((v) => Date.parse(v.start_at) < Date.parse(v.end_at), {
			path: ['end_at'],
			message: 'The end has to be after the start',
		}),
});
const appointmentsRescheduleInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	body: z
		.strictObject({
			start_at: moment.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to start.',
			),
			end_at: moment.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to end.',
			),
			notify: z
				.boolean()
				.describe(
					'true sends a message to the customer about it, false sends none.',
				),
			waive_fee: z
				.boolean()
				.describe(
					'true waives the late postponement fee, false lets Aryeo charge it.',
				)
				.optional(),
		})
		.refine((v) => Date.parse(v.start_at) < Date.parse(v.end_at), {
			path: ['end_at'],
			message: 'The end has to be after the start',
		}),
});
const appointmentsUpdateInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment.'),
	body: z.strictObject({
		start_at: moment
			.optional()
			.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to start.',
			),
		end_at: moment
			.optional()
			.describe(
				'The new date and time (ISO 8601 format) when the appointment is set to end.',
			),
		item_ids: idList
			.describe('Order items to do at this appointment.')
			.optional(),
		company_team_member_ids: idList
			.describe('Team members, from team.list.')
			.optional(),
		duration_minutes: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('The duration of the appointment in minutes.'),
		notify: z
			.boolean()
			.describe(
				'true sends a message to the customer about it, false sends none.',
			),
		waive_fee: z
			.boolean()
			.describe(
				'true waives the late postponement fee, false lets Aryeo charge it.',
			)
			.optional(),
	}),
});
const appointmentsSetItemsInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	body: z.strictObject({
		item_ids: idList.describe('Order items to do at this appointment.'),
	}),
});
const appointmentsPostponeInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	body: z.strictObject({
		notify: z
			.boolean()
			.describe(
				'true sends a message to the customer about it, false sends none.',
			),
		waive_fee: z
			.boolean()
			.describe(
				'true waives the late postponement fee, false lets Aryeo charge it.',
			),
		start_at: moment.optional(),
		end_at: moment.optional(),
	}),
});
const appointmentsCancelInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	body: z.strictObject({
		notify: z
			.boolean()
			.describe(
				'true sends a message to the customer about it, false sends none.',
			),
		start_at: moment.optional(),
		end_at: moment.optional(),
		waive_fee: z
			.boolean()
			.describe(
				'true waives the late postponement fee, false lets Aryeo charge it.',
			)
			.optional(),
	}),
});
const appointmentsAcceptInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
});
const appointmentsDeclineInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	body: some(
		z.strictObject({
			reason: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'The reason for declining the appointment. This reason must match one of the options provided by the company.',
				),
		}),
	),
});
const appointmentsDeleteDraftInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment.'),
});
const appointmentsCheckAvailabilityInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
	assignee_id: identifier.describe(
		'The ID of a company team member. UUID Version 4.',
	),
	duration: z
		.number()
		.int()
		.min(1)
		.max(360)
		.describe('The duration of the event to schedule.'),
});
const appointmentsGet3dHomeLinkInput = z.strictObject({
	appointment_id: segment.describe('The ID of an appointment. UUID Version 4.'),
});
const schedulingListDatesInput = z.strictObject({
	order_id: identifier
		.optional()
		.describe(
			'UUID of the order to calculate availability for. When filter[appointment_id] is provided, the order can be derived from that appointment.',
		),
	order_item_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			"Selected order item UUIDs for the proposed appointment. Used with order_id to include product processing time in maximum weekly hours when enabled. Items outside that company's order are ignored. Existing appointments use their attached items instead.",
		),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'The IDs of users whose availability will be listed. UUID Version 4.',
		),
	appointment_id: identifier
		.optional()
		.describe('Appointment ID used to list availability for an existing order'),
	start_at: moment.optional().describe('Returns availability after start_at'),
	end_at: moment.optional().describe('Returns availability before end_at'),
	timeframe: z
		.enum(['DAY', 'WEEK', 'MONTH', 'YEAR'])
		.optional()
		.describe(
			'Returns availability for a specific timeframe. Used instead of start_at & end_at',
		),
	duration: z
		.number()
		.int()
		.min(1)
		.max(360)
		.optional()
		.describe(
			"Duration of the event to schedule. Required if appointment_id isn't specified",
		),
	interval: z
		.number()
		.int()
		.min(1)
		.max(360)
		.optional()
		.describe(
			"Interval of bookable timeslots starting at x minutes on the hour . Required if appointment_id isn't specified",
		),
	timezone: z
		.string()
		.min(3)
		.max(50)
		.describe(
			'The timezone of the client. Available dates results will be localized to this timezone',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
});
const schedulingListTimeslotsInput = z.strictObject({
	order_id: identifier
		.optional()
		.describe(
			'UUID of the order to calculate availability for. When filter[appointment_id] is provided, the order can be derived from that appointment.',
		),
	order_item_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			"Selected order item UUIDs for the proposed appointment. Used with order_id to include product processing time in maximum weekly hours when enabled. Items outside that company's order are ignored. Existing appointments use their attached items instead.",
		),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'The IDs of users whose appointments will be listed. UUID Version 4.',
		),
	appointment_id: identifier
		.optional()
		.describe('Appointment ID used to list availability for an existing order'),
	duration: z
		.number()
		.int()
		.min(1)
		.max(360)
		.optional()
		.describe(
			"Duration of the event to schedule. Required if appointment_id isn't specified",
		),
	interval: z
		.number()
		.int()
		.min(1)
		.max(360)
		.optional()
		.describe(
			"Interval of bookable timeslots starting at x minutes on the hour . Required if appointment_id isn't specified",
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
	date: day.describe('The date to list available timeslots'),
	timezone: z
		.string()
		.min(3)
		.max(50)
		.describe(
			'The timezone is used to determine the start and end time of the specified date to list a full day of results.',
		),
});
const schedulingGetAssignmentInput = z.strictObject({
	order_id: identifier.describe('The ID of an order. UUID Version 4.'),
	company_team_member_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('The IDs of company team members. UUID Version 4.'),
	strategy_type: z
		.enum([
			'DISTANCE',
			'HOURS_PRIORITY',
			'ROUND_ROBIN',
			'RECOMMENDED',
			'PRIORITY_LIST',
		])
		.optional()
		.describe('The strategy type to use for the scheduling assignment.'),
	appointment_date: moment.optional().describe('The date of the appointment.'),
	appointment_duration: z
		.number()
		.int()
		.min(1)
		.max(1440)
		.optional()
		.describe('The duration of the appointment in minutes.'),
});
const schedulingListItemGroupingsInput = z.strictObject({
	item_ids: z
		.array(identifier)
		.min(1)
		.describe('The IDs of the items to group.'),
	appointment_id: identifier
		.optional()
		.describe('The ID of the appointment to group.'),
});
const schedulingCreateBlockInput = z.strictObject({
	body: z
		.strictObject({
			company_team_member_ids: idList.describe('Team members, from team.list.'),
			start_at: moment.describe(
				'The start time of the block (ISO 8601 format).',
			),
			end_at: moment.describe('The end time of the block (ISO 8601 format).'),
			title: z.string().min(1).max(255).describe('The title of the block.'),
			description: z
				.string()
				.max(2000)
				.nullable()
				.optional()
				.describe('The description of the block.'),
		})
		.refine((v) => Date.parse(v.start_at) < Date.parse(v.end_at), {
			path: ['end_at'],
			message: 'The end has to be after the start',
		}),
});
const schedulingGetBlockInput = z.strictObject({
	block_id: segment.describe('The ID of a block. UUID Version 4.'),
});
const schedulingDeleteBlockInput = z.strictObject({
	block_id: segment.describe('The ID of a block. UUID Version 4.'),
});
const listingsListInput = z.strictObject({
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: list_agent, list_agent.social_profiles, list_agent.owner, co_list_agent, co_list_agent.social_profiles, co_list_agent.owner, images, files, videos, floor_plans, interactive_content, property_website.',
		),
	search: z
		.string()
		.min(1)
		.max(255)
		.optional()
		.describe('Return listings that have fields matching this term.'),
	address: z
		.string()
		.min(1)
		.max(255)
		.optional()
		.describe('Return listings that have an address matching this term.'),
	list_agent: z
		.string()
		.min(1)
		.max(255)
		.optional()
		.describe(
			'Return listings that have a listing agent or co-listing agent matching this term.',
		),
	status: z
		.enum([
			'DRAFT',
			'COMING_SOON',
			'FOR_LEASE',
			'FOR_SALE',
			'PENDING_SALE',
			'PENDING_LEASE',
			'FOR_RENT',
			'SOLD',
			'LEASED',
			'OFF_MARKET',
		])
		.optional()
		.describe('Return listings that have a certain status.'),
	active: z
		.boolean()
		.optional()
		.describe(
			'Set as true to return listings that have an active status (e.g. active statuses include `COMING_SOON`, `FOR_SALE`, `FOR_LEASE`, `PENDING_SALE`, `PENDING_LEASE`, `SOLD`, `LEASED`).',
		),
	price_gte: z
		.number()
		.optional()
		.describe(
			'Return listings where the price field is greater than or equal to this value.',
		),
	price_lte: z
		.number()
		.optional()
		.describe(
			'Return listings where the price field is less than or equal to this value.',
		),
	square_feet_gte: z
		.number()
		.optional()
		.describe(
			'Return listings where the square feet field is greater than or equal to this value.',
		),
	square_feet_lte: z
		.number()
		.optional()
		.describe(
			'Return listings where the square feet field is less than or equal to this value.',
		),
	bedrooms_gte: z
		.number()
		.int()
		.optional()
		.describe(
			'Return listings where the bedrooms field is greater than or equal to this value.',
		),
	bedrooms_lte: z
		.number()
		.int()
		.optional()
		.describe(
			'Return listings where the bedrooms field is less than or equal to this value.',
		),
	bathrooms_gte: z
		.number()
		.optional()
		.describe(
			'Return listings where the bathrooms field is greater than or equal to this value.',
		),
	bathrooms_lte: z
		.number()
		.optional()
		.describe(
			'Return listings where the bathrooms field is less than or equal to this value.',
		),
	delivery_status: z
		.enum(['DELIVERED', 'UNDELIVERED', 'SCHEDULED'])
		.optional()
		.describe(
			'Return listings where the delivery status is equal to this value.',
		),
	showcase: z
		.boolean()
		.optional()
		.describe('Return listings associated with a Showcase media request.'),
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `-created_at`.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const listingsGetInput = z.strictObject({
	listing_id: segment.describe('The ID of a listing. UUID Version 4.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: list_agent, list_agent.social_profiles, list_agent.owner, co_list_agent, co_list_agent.social_profiles, co_list_agent.owner, images, files, videos, floor_plans, interactive_content, property_website, orders.appointments.',
		),
});
const listingsCreateInput = z.strictObject({
	body: z.strictObject({
		address_id: identifier.describe(
			'ID of the address to associate with the listing. UUID Version 4.',
		),
		list_agent_id: identifier
			.optional()
			.describe(
				'ID of the customer to associate as the listing agent on the listing. UUID Versio',
			),
		co_list_agent_id: identifier
			.optional()
			.describe(
				'ID of the customer to associate as the co-listing agent on the listing. UUID Version 4.',
			),
		order_ids: z
			.array(identifier)
			.optional()
			.describe('IDs of the orders to associate with this listing.'),
		sections: z
			.strictObject({
				images: z
					.boolean()
					.optional()
					.describe(
						'Include the images section when creating this listing. The default is false.',
					),
				videos: z
					.boolean()
					.optional()
					.describe(
						'Include the videos section when creating this listing. The default is false.',
					),
				floor_plans: z
					.boolean()
					.optional()
					.describe(
						'Include the floor plans section when creating this listing. The default is false.',
					),
				interactive_content: z
					.boolean()
					.optional()
					.describe(
						'Include the interactive content section when creating this listing. The default is false.',
					),
			})
			.optional()
			.describe('Media sections to include for this listing.'),
	}),
});
const listingsUpdateInput = z.strictObject({
	listing_id: segment.describe('The ID of a listing. UUID Version 4.'),
	body: some(
		z.strictObject({
			title: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('The title of the listing.'),
			description: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('The description of the listing.'),
			mls_live_date: day
				.nullable()
				.optional()
				.describe('The date the MLS listing will go live.'),
			mls_number: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('The MLS number of the listing.'),
			bedrooms: z
				.number()
				.min(0)
				.max(99)
				.nullable()
				.optional()
				.describe(
					'A decimal value representing the number of bedrooms for the listing.',
				),
			bathrooms: z
				.number()
				.min(0)
				.max(99)
				.nullable()
				.optional()
				.describe(
					'A decimal value representing the number of bathrooms for the listing.',
				),
			home_squarefootage: z
				.number()
				.min(0)
				.max(999999)
				.nullable()
				.optional()
				.describe(
					'A decimal value representing the square footage the listing.',
				),
			lot_acres: z
				.number()
				.min(0)
				.max(9999)
				.nullable()
				.optional()
				.describe('A decimal value representing the acreage the listing.'),
			parking_spots: z
				.number()
				.min(0)
				.max(999)
				.nullable()
				.optional()
				.describe(
					'A decimal value representing the number of parking spots for the listing.',
				),
			year_built: z
				.number()
				.int()
				.min(1500)
				.nullable()
				.optional()
				.describe('The year the house for the listing was built.'),
			property_type: z
				.enum([
					'Single Family',
					'Single Family Attached',
					'Single Family Detached',
					'Colonial',
					'Condo',
					'Townhome',
					'Twinhome',
					'Duplex',
					'Lot',
					'Land',
					'Manufactured Home',
					'Semi-Detached',
					'Multi Family',
					'Rental',
					'Row House',
					'Horse Farm',
					'Other',
				])
				.nullable()
				.optional()
				.describe('The type of the listing.'),
		}),
	),
});
const listingsUpdateStatusInput = z.strictObject({
	listing_id: segment.describe('The ID of a listing. UUID Version 4.'),
	body: some(
		z.strictObject({
			status: z
				.enum([
					'DRAFT',
					'COMING_SOON',
					'FOR_SALE',
					'FOR_LEASE',
					'PENDING_SALE',
					'PENDING_LEASE',
					'FOR_RENT',
					'SOLD',
					'LEASED',
					'OFF_MARKET',
				])
				.optional()
				.describe('The status of the listing.'),
			price: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The price of the listing property.'),
			is_showcase: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if this is a Showcase listing'),
			address_id: identifier
				.nullable()
				.optional()
				.describe(
					'The ID of the address associated with the listing. UUID Version 4.',
				),
			is_draft: z
				.boolean()
				.nullable()
				.optional()
				.describe('Indicates if the listing is in the creation/draft process'),
		}),
	),
});
const listingsSearchDetailsInput = z.strictObject({
	listing_id: segment.describe('The ID of a listing. UUID Version 4.'),
});
const listingsGetStatsInput = z.strictObject({
	listing_id: segment.describe('The ID of a listing. UUID Version 4.'),
});
const listingsGetFloorPlanInput = z.strictObject({
	listing_id: segment.describe('The ID of a listing. UUID Version 4.'),
});
const videosGetInput = z.strictObject({
	video_id: segment.describe('The ID of a video. UUID Version 4.'),
});
const videosRenameInput = z.strictObject({
	video_id: segment.describe('The ID of a video. UUID Version 4.'),
	body: z.strictObject({
		title: z.string().min(1).max(100).describe('The name of the video.'),
	}),
});
const videosDeleteInput = z.strictObject({
	video_id: segment.describe('The ID of a video. UUID Version 4.'),
});
const addressesCreateInput = z.strictObject({
	body: z.strictObject({
		latitude: z
			.number()
			.min(-180)
			.max(180)
			.nullable()
			.describe(
				'The geographic latitude of some reference point of the location, specified in degrees and decimal parts. Positive numbers must not include the plus symbol.',
			),
		longitude: z
			.number()
			.min(-180)
			.max(180)
			.nullable()
			.describe(
				'The geographic longitude of some reference point of the location, specified in degrees and decimal parts. Positive numbers must not include the plus symbol.',
			),
		street_number: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				"The street number portion of a location's address. In some areas, the street number may contain non-numeric characters. This field can also contain extensions and modifiers to the street number, such as '1/2' or '-B'.",
			),
		street_name: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe("The street name portion of a location's address."),
		unit_number: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				"The number or portion of a larger building or complex. Examples are: 'APT G', '55', etc.",
			),
		postal_code: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe("The postal code portion of a location's address."),
		city: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe("The city of a location's address."),
		city_region: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'A sub-section or area of a defined city. Examples would be SoHo in New York, NY, Ironbound in Newark, NJ or Inside the Beltway.',
			),
		county_or_parish: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The County, Parish or other regional authority of the location.',
			),
		state_or_province: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The ISO 3166-2 subdivision code for the state or province of the location. For example, “MA” for Massachusetts, United States.',
			),
		state_or_province_region: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'A sub-section or area of a defined state or province. Examples would be the Keys in FL or Hudson Valley in NY.',
			),
		country: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The ISO 3166-1 country code for this for the country of the location.',
			),
		country_region: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'A sub-section or area of a defined country. Examples would be Napa Valley in the US, or the Amalfi Coast in Italy.',
			),
	}),
});
const addressesGetInput = z.strictObject({
	address_id: segment.describe('The ID of an address. UUID Version 4.'),
});
const addressesUpdateInput = z.strictObject({
	address_id: segment.describe('The ID of an address. UUID Version 4.'),
	body: some(
		z.strictObject({
			latitude: z
				.number()
				.min(-180)
				.max(180)
				.nullable()
				.optional()
				.describe(
					'The geographic latitude of some reference point of the location, specified in degrees and decimal parts. Positive numbers must not include the plus symbol.',
				),
			longitude: z
				.number()
				.min(-180)
				.max(180)
				.nullable()
				.optional()
				.describe(
					'The geographic longitude of some reference point of the location, specified in degrees and decimal parts. Positive numbers must not include the plus symbol.',
				),
			street_number: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					"The street number portion of a location's address. In some areas, the street number may contain non-numeric characters. This field can also contain extensions and modifiers to the street number, such as '1/2' or '-B'.",
				),
			street_name: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The street name portion of a location's address."),
			unit_number: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					"The number or portion of a larger building or complex. Examples are: 'APT G', '55', etc.",
				),
			postal_code: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The postal code portion of a location's address."),
			city: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe("The city of a location's address."),
			city_region: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'A sub-section or area of a defined city. Examples would be SoHo in New York, NY, Ironbound in Newark, NJ or Inside the Beltway.',
				),
			county_or_parish: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'The County, Parish or other regional authority of the location.',
				),
			state_or_province: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'The ISO 3166-2 subdivision code for the state or province of the location. For example, “MA” for Massachusetts, United States.',
				),
			state_or_province_region: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'A sub-section or area of a defined state or province. Examples would be the Keys in FL or Hudson Valley in NY.',
				),
			country: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'The ISO 3166-1 country code for this for the country of the location.',
				),
			country_region: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'A sub-section or area of a defined country. Examples would be Napa Valley in the US, or the Amalfi Coast in Italy.',
				),
			external_type: z
				.enum(['GOOGLE'])
				.nullable()
				.optional()
				.describe('The type of external ID for the address.'),
			external_id: identifier
				.nullable()
				.optional()
				.describe('The external ID for the address.'),
			external_url: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('The URL for the address.'),
			is_map_dirty: z
				.boolean()
				.nullable()
				.optional()
				.describe('Does this address need to be geocoded?'),
		}),
	),
});
const customersListInput = z.strictObject({
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: users.',
		),
	exclude_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Customer user IDs to exclude from the response.'),
	email_domain: z
		.string()
		.max(255)
		.optional()
		.describe('Filter customers by email domain.'),
	search: z
		.string()
		.max(255)
		.optional()
		.describe('Filter customers by search.'),
	email: z.string().max(255).optional().describe('Filter customers by email.'),
	phone: z.string().max(255).optional().describe('Filter customers by phone.'),
	customer_team_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Filter customers by customer team IDs.'),
	name: z.string().max(255).optional().describe('Filter customers by name.'),
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `-created_at`.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
});
const customersCreateInput = z.strictObject({
	body: z.strictObject({
		owner_first_name: z
			.string()
			.min(1)
			.max(255)
			.describe('First name of the customer owner.'),
		owner_last_name: z
			.string()
			.min(1)
			.max(255)
			.describe('Last name of the customer owner.'),
		email: z
			.string()
			.min(1)
			.max(255)
			.describe('Email address of the customer owner.'),
		phone: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'A phone number represented in whichever standards specified by the user, typically ###-###-#### (separated by hyphens).',
			),
		avatar_url: z
			.url()
			.nullable()
			.optional()
			.describe('The avatar image URL of the customer.'),
		logo_url: z
			.url()
			.nullable()
			.optional()
			.describe('The logo image URL of the customer.'),
		website_url: z
			.url()
			.nullable()
			.optional()
			.describe('The website URL of the customer.'),
		team_name: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The name of the customer team.'),
		description: z
			.string()
			.max(2550)
			.nullable()
			.optional()
			.describe('The description of the customer.'),
		office_name: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The name of the office.'),
		customer_team_id: identifier
			.nullable()
			.optional()
			.describe('The ID of the customer team.'),
		license_number: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The license number of a real estate agent.'),
		timezone: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default timezone for the customer.'),
	}),
});
const customersListUsersInput = z.strictObject({
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: users.',
		),
	exclude_customers_in_team: z
		.string()
		.max(255)
		.optional()
		.describe('Filter customers by customer team ID.'),
	exclude_customers_in_pricing_plan: z
		.string()
		.max(255)
		.optional()
		.describe('Filter customers by pricing plan ID.'),
	exclude_customers_with_individual_pricing_plan: z
		.boolean()
		.optional()
		.describe('Filter customers that do not have an individual pricing plan.'),
	exclude_customers_with_team_pricing_plan: z
		.boolean()
		.optional()
		.describe('Filter customers that do not have a team pricing plan.'),
	customer_team_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Customer team IDs.'),
	has_active_team_memberships: z
		.boolean()
		.optional()
		.describe('Filter customers that have active team memberships.'),
	search: z
		.string()
		.max(255)
		.optional()
		.describe('Filter customers by search.'),
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `-created_at`.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
});
const customersCreateUserInput = z.strictObject({
	body: z
		.strictObject({
			first_name: z.string().min(1).max(255).describe('First name.'),
			last_name: z.string().min(1).max(255).describe('Last name.'),
			email: z.string().min(1).max(255).describe('Email address of the user.'),
			phone: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'A phone number represented in whichever standards specified by the user, typically ###-###-#### (separated by hyphens).',
				),
			license_number: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('The license number of a real estate agent.'),
			avatar_url: z
				.url()
				.nullable()
				.optional()
				.describe('The avatar image URL of a user.'),
			add_to_customer_team: z
				.boolean()
				.describe('Whether to add the user to a customer team.'),
			customer_team_id: identifier
				.optional()
				.describe(
					'The ID of the customer team to add the user to. Required if `add_to_customer_team` is `true`.',
				),
			role: z
				.enum(['admin', 'member'])
				.describe('admin can manage the team, member can order.')
				.optional(),
			defines_new_team: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether to define a new team for the user. Required if `add_to_customer_team` is `false`.',
				),
			name: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'The name of the new team. Required if `defines_new_team` is `true`.',
				),
			description: z
				.string()
				.max(2550)
				.nullable()
				.optional()
				.describe(
					'The description of the new team. Used if `defines_new_team` is `true`.',
				),
			brokerage_name: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'The name of the brokerage. Used if `defines_new_team` is `true`.',
				),
			timezone: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('The default timezone for the customer.'),
		})
		.refine(
			(v) =>
				v.add_to_customer_team
					? v.customer_team_id !== undefined && v.role !== undefined
					: v.defines_new_team != null,
			{
				path: ['add_to_customer_team'],
				message:
					'With true give customer_team_id and role, with false give defines_new_team',
			},
		)
		.refine((v) => !v.defines_new_team || Boolean(v.name), {
			path: ['name'],
			message: 'A new team needs a name',
		}),
});
const customersAddCreditInput = z.strictObject({
	customer_user_id: segment.describe('The ID of a user. UUID Version 4.'),
	body: z.strictObject({
		type: z.enum(['credit', 'debit']).describe('The type of transaction'),
		amount: z.number().int().min(1).describe('The amount in cents'),
		description: z
			.string()
			.max(255)
			.optional()
			.describe('Optional description of the transaction'),
		date: day
			.optional()
			.describe('The date for the transaction in UTC (YYYY-MM-DD)'),
	}),
});
const customerTeamsGetMemberInput = z.strictObject({
	customer_team_member_id: segment.describe(
		'The ID of a customer team member. UUID Version 4.',
	),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: customer.',
		),
});
const customerTeamsListMembersInput = z.strictObject({
	customer_team_id: segment.describe(
		'The ID of a customer team. UUID Version 4.',
	),
	search: z
		.string()
		.max(255)
		.optional()
		.describe('The search query to filter the customer team memberships.'),
	email_domains: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Only these email domains, such as google.com.'),
	sort: z
		.string()
		.max(255)
		.optional()
		.describe('The field to sort the customer team memberships by.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const customerTeamsAddAffiliateMemberInput = z.strictObject({
	body: z.strictObject({
		affiliate_id: identifier.describe(
			'The ID of the affiliate to add to the customer team.',
		),
		customer_user_id: identifier.describe(
			'The ID of the customer user to add to the customer team.',
		),
	}),
});
const customerTeamsAddTagInput = z.strictObject({
	customer_team_id: segment.describe(
		'The ID of a customer team. UUID Version 4.',
	),
	body: z
		.strictObject({
			tag_id: identifier
				.nullable()
				.optional()
				.describe('The ID of the tag to add to the customer team.'),
			tag: z
				.strictObject({
					name: z.string().min(1).max(65536).describe('The name of the tag.'),
					color: z.string().min(1).max(7).describe('The color of the tag.'),
					type: z
						.enum([
							'order',
							'customer_team',
							'product',
							'order_form',
							'virtual_staging_ai',
						])
						.optional()
						.describe('The type of the tag.'),
				})
				.nullable()
				.optional()
				.describe('The tag to add to the customer team.'),
		})
		.refine((v) => (v.tag_id != null) !== (v.tag != null), {
			path: ['tag_id'],
			message: 'Give tag_id or tag',
		}),
});
const customerTeamsSetTagsInput = z.strictObject({
	customer_team_id: segment.describe(
		'The ID of a customer team. UUID Version 4.',
	),
	body: z.strictObject({
		tag_ids: z
			.array(identifier)
			.describe('The IDs of the tags to update for the given resource.'),
	}),
});
const customerTeamsRemoveTagInput = z.strictObject({
	customer_team_id: segment.describe(
		'The ID of a customer team. UUID Version 4.',
	),
	tag_id: segment.describe('The ID of a tag. UUID Version 4.'),
});
const teamListInput = z.strictObject({
	search: z
		.string()
		.min(1)
		.max(255)
		.optional()
		.describe('Return company team members with a match on the search term.'),
	ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Return company team members with a match on the search term.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: company.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const teamGetInput = z.strictObject({
	company_team_member_id: segment.describe(
		'The ID of a company team member. UUID Version 4.',
	),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: company.',
		),
});
const teamListEventsInput = z.strictObject({
	company_team_member_id: segment.describe(
		'The ID of a company team member. UUID Version 4.',
	),
	start: moment.describe(
		'The start date and time of the calendar events. ISO 8601 format.',
	),
	end: moment.describe(
		'The end date and time of the calendar events. ISO 8601 format.',
	),
	type: z
		.enum([
			'APPOINTMENT',
			'CALENDAR_BLOCK',
			'EXTERNAL',
			'BUFFER',
			'DECLINED_APPOINTMENT',
			'UNSCHEDULED_APPOINTMENT',
		])
		.optional()
		.describe('The type of the calendar events.'),
	include_unscheduled: z
		.boolean()
		.optional()
		.describe('Include unscheduled appointments.'),
});
const productsListInput = z.strictObject({
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `title`.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	search: z
		.string()
		.max(255)
		.optional()
		.describe('Return products that have fields matching this term.'),
	include_inactive: z
		.boolean()
		.optional()
		.describe(
			'Include inactive products (in addition to active products) when returning products.',
		),
	category_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Return products in the given categories.'),
	type: z
		.string()
		.max(255)
		.optional()
		.describe(
			'Return products matching the given type. Allowed values are: MAIN, ADDON.',
		),
	always_display_addons: z
		.boolean()
		.optional()
		.describe('Return products that always display addons.'),
	main_product_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Return products that are associated with the given main products.',
		),
});
const productsListCategoriesInput = z.strictObject({
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `title`.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	search: z
		.string()
		.max(255)
		.optional()
		.describe('Return product categories that have fields matching this term.'),
});
const productsAddTagInput = z.strictObject({
	product_id: segment.describe('The ID of a product. UUID Version 4.'),
	body: z
		.strictObject({
			tag_id: identifier
				.nullable()
				.optional()
				.describe('The ID of the tag to add to the customer team.'),
			tag: z
				.strictObject({
					name: z.string().min(1).max(65536).describe('The name of the tag.'),
					color: z.string().min(1).max(7).describe('The color of the tag.'),
					type: z
						.enum([
							'order',
							'customer_team',
							'product',
							'order_form',
							'virtual_staging_ai',
						])
						.optional()
						.describe('The type of the tag.'),
				})
				.nullable()
				.optional()
				.describe('The tag to add to the customer team.'),
		})
		.refine((v) => (v.tag_id != null) !== (v.tag != null), {
			path: ['tag_id'],
			message: 'Give tag_id or tag',
		}),
});
const productsSetTagsInput = z.strictObject({
	product_id: segment.describe('The ID of a product. UUID Version 4.'),
	body: z.strictObject({
		tag_ids: z
			.array(identifier)
			.describe('The IDs of the tags to update for the given resource.'),
	}),
});
const productsRemoveTagInput = z.strictObject({
	product_id: segment.describe('The ID of a product. UUID Version 4.'),
	tag_id: segment.describe('The ID of a tag.'),
});
const couponsListInput = z.strictObject({
	search: z.string().min(1).optional().describe('Part of the name.'),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records to add to the reply. The reference names: promotion_codes.',
		),
	sort: z
		.string()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Comma separated list of fields used for sorting. Placing a minus symbol in front of a field name sorts in descending order. Defaults to `-created_at`.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const orderFormsListInput = z.strictObject({
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'How many on a page. Aryeo takes 50 when you leave it out, and 100 at most.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const orderFormsCreateSessionInput = z.strictObject({
	body: z.strictObject({
		order_form_id: identifier.describe(
			'ID of an order form to associate with the order form session. UUID Version 4.',
		),
		address_id: identifier
			.optional()
			.describe(
				'ID of an address to associate with the order form session. UUID Version 4.',
			),
		address_data: z
			.strictObject({
				latitude: z
					.number()
					.min(-180)
					.max(180)
					.nullable()
					.optional()
					.describe(
						'The geographic latitude of some reference point of the location, specified in degrees and decimal parts. Positive numbers must not include the plus symbol.',
					),
				longitude: z
					.number()
					.min(-180)
					.max(180)
					.nullable()
					.optional()
					.describe(
						'The geographic longitude of some reference point of the location, specified in degrees and decimal parts. Positive numbers must not include the plus symbol.',
					),
				street_number: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						"The street number portion of a location's address. In some areas, the street number may contain non-numeric characters. This field can also contain extensions and modifiers to the street number, such as '1/2' or '-B'.",
					),
				street_name: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe("The street name portion of a location's address."),
				unit_number: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						"The number or portion of a larger building or complex. Examples are: 'APT G', '55', etc.",
					),
				postal_code: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe("The postal code portion of a location's address."),
				city: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe("The city of a location's address."),
				city_region: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'A sub-section or area of a defined city. Examples would be SoHo in New York, NY, Ironbound in Newark, NJ or Inside the Beltway.',
					),
				county_or_parish: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'The County, Parish or other regional authority of the location.',
					),
				state_or_province: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'The ISO 3166-2 subdivision code for the state or province of the location. For example, “MA” for Massachusetts, United States.',
					),
				state_or_province_region: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'A sub-section or area of a defined state or province. Examples would be the Keys in FL or Hudson Valley in NY.',
					),
				country: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'The ISO 3166-1 country code for this for the country of the location.',
					),
				country_region: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'A sub-section or area of a defined country. Examples would be Napa Valley in the US, or the Amalfi Coast in Italy.',
					),
			})
			.optional()
			.describe(
				'Data used to generate a new Address object inline. If you create an address upfront, pass the address_id parameter. Otherwise, this address_data will be used to scaffold a new Address object, if present.',
			),
		customer_id: identifier
			.optional()
			.describe(
				'ID of the customer to associate with the order form session. UUID Version 4.',
			),
		customer_group_id: identifier
			.nullable()
			.optional()
			.describe(
				'Current customer team ID to associate with the order form session. The team must belong to the authenticated company.',
			),
		customer_data: z
			.strictObject({
				email: email.optional().describe('Email address of the user.'),
				first_name: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe('First name of the user.'),
				last_name: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe('Last name of the user.'),
				phone: z
					.string()
					.max(255)
					.nullable()
					.optional()
					.describe(
						'A phone number represented in whichever standards specified by the user, typically ###-###-#### (separated by hyphens).',
					),
			})
			.optional()
			.describe(
				'Data used to generate or retrieve a Customer object inline. If you create an customer upfront, pass the customer_id parameter. Otherwise, this customer_data will be used to scaffold a new Customer (Group) object, if present.',
			),
		coupon_ids: z
			.array(identifier)
			.optional()
			.describe('IDs of the coupons to associate with this order.'),
		step_visibility: z
			.strictObject({
				show_address_step: z
					.boolean()
					.optional()
					.describe(
						'If the address step is hidden or shown during the booking process. Only applicable if address_id or address_data parameters are set.',
					),
				show_customer_step: z
					.boolean()
					.optional()
					.describe(
						'If the customer step is hidden or shown during the booking process. Only applicable if customer_id or customer_data parameters are set.',
					),
			})
			.optional()
			.describe(
				'Settings for hidding or showing certain steps of the order form during the booking process. Note, steps can only be hidden if all required information is supplied in the OrderFormSession. By default, all steps are shown.',
			),
		success_url: z
			.url()
			.optional()
			.describe(
				'The URL the customer will be directed to after the payment or order placement is successful. By default, customers are directed to the Aryeo order confirmation page.',
			),
	}),
});
const tagsCreateInput = z.strictObject({
	body: z.strictObject({
		type: z
			.enum([
				'order',
				'customer_team',
				'product',
				'order_form',
				'virtual_staging_ai',
			])
			.describe('The type of the tag.'),
		name: z.string().min(1).max(65536).describe('The name of the tag.'),
		color: z.string().min(1).max(7).describe('The color of the tag.'),
	}),
});
const tagsUpdateInput = z.strictObject({
	tag_id: segment.describe('The ID of a tag.'),
	body: some(
		z.strictObject({
			name: z.string().max(65536).optional().describe('The name of the tag.'),
			color: z.string().max(7).optional().describe('The color of the tag.'),
		}),
	),
});
const tasksListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
});
const tasksGetInput = z.strictObject({
	task_id: segment.describe('The ID of a task. UUID Version 4.'),
});
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).max(255).describe('The name of the task.'),
		description: z
			.string()
			.max(65536)
			.nullable()
			.optional()
			.describe('The description of the task.'),
		due_at: moment.nullable().optional().describe('The due date of the task.'),
		completed_at: moment
			.nullable()
			.optional()
			.describe('The completed date of the task.'),
		company_team_member_id: identifier
			.nullable()
			.optional()
			.describe('The ID of the company team member assigned to the task.'),
	}),
});
const tasksUpdateInput = z.strictObject({
	task_id: segment.describe('The ID of a task. UUID Version 4.'),
	body: z.strictObject({
		name: z.string().min(1).max(255).describe('The name of the task.'),
		description: z
			.string()
			.max(65536)
			.nullable()
			.optional()
			.describe('The description of the task.'),
		due_at: moment.nullable().optional().describe('The due date of the task.'),
		completed_at: moment
			.nullable()
			.optional()
			.describe('The completed date of the task.'),
		company_team_member_id: identifier
			.nullable()
			.optional()
			.describe('The ID of the company team member assigned to the task.'),
	}),
});
const tasksCompleteInput = z.strictObject({
	task_id: segment.describe('The ID of a task. UUID Version 4.'),
	body: z.strictObject({
		completed_at: moment.nullable().describe('The completed date of the task.'),
	}),
});
const tasksReopenInput = z.strictObject({
	task_id: segment.describe('The ID of a task. UUID Version 4.'),
});
const tasksDeleteInput = z.strictObject({
	task_id: segment.describe('The ID of a task. UUID Version 4.'),
});
const regionsListInput = z.strictObject({
	type: z
		.enum(['COUNTRY', 'STATE', 'COUNTY'])
		.optional()
		.describe('The type of the region.'),
	country_code: z
		.string()
		.min(2)
		.max(2)
		.optional()
		.describe('The country code of the region.'),
	state_code: z
		.string()
		.min(2)
		.max(2)
		.optional()
		.describe('The state code of the region.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('How many on a page. Aryeo takes 25 when you leave it out.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const territoriesListInput = z.strictObject({
	address_id: identifier
		.optional()
		.describe(
			'An address ID. When set, only territories that contain this address within their bounds are returned.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	per_page: z.number().int().min(1).optional().describe('How many on a page.'),
});
export const aryeoEndpointInputSchemas: {
	'orders.list': typeof ordersListInput;
	'orders.get': typeof ordersGetInput;
	'orders.revealLinks': typeof ordersRevealLinksInput;
	'orders.create': typeof ordersCreateInput;
	'orders.setNotes': typeof ordersSetNotesInput;
	'orders.setBillingAddress': typeof ordersSetBillingAddressInput;
	'orders.recordPayment': typeof ordersRecordPaymentInput;
	'orders.refundPayment': typeof ordersRefundPaymentInput;
	'orders.getPaymentInfo': typeof ordersGetPaymentInfoInput;
	'orders.addDiscount': typeof ordersAddDiscountInput;
	'orders.removeDiscount': typeof ordersRemoveDiscountInput;
	'orders.redeemPromotionCode': typeof ordersRedeemPromotionCodeInput;
	'orders.addTax': typeof ordersAddTaxInput;
	'orders.removeTax': typeof ordersRemoveTaxInput;
	'orders.addTag': typeof ordersAddTagInput;
	'orders.setTags': typeof ordersSetTagsInput;
	'orders.removeTag': typeof ordersRemoveTagInput;
	'orderItems.get': typeof orderItemsGetInput;
	'orderItems.create': typeof orderItemsCreateInput;
	'orderItems.update': typeof orderItemsUpdateInput;
	'orderItems.delete': typeof orderItemsDeleteInput;
	'orderItems.listPayDefaults': typeof orderItemsListPayDefaultsInput;
	'appointments.list': typeof appointmentsListInput;
	'appointments.get': typeof appointmentsGetInput;
	'appointments.create': typeof appointmentsCreateInput;
	'appointments.schedule': typeof appointmentsScheduleInput;
	'appointments.reschedule': typeof appointmentsRescheduleInput;
	'appointments.update': typeof appointmentsUpdateInput;
	'appointments.setItems': typeof appointmentsSetItemsInput;
	'appointments.postpone': typeof appointmentsPostponeInput;
	'appointments.cancel': typeof appointmentsCancelInput;
	'appointments.accept': typeof appointmentsAcceptInput;
	'appointments.decline': typeof appointmentsDeclineInput;
	'appointments.deleteDraft': typeof appointmentsDeleteDraftInput;
	'appointments.checkAvailability': typeof appointmentsCheckAvailabilityInput;
	'appointments.get3dHomeLink': typeof appointmentsGet3dHomeLinkInput;
	'scheduling.listDates': typeof schedulingListDatesInput;
	'scheduling.listTimeslots': typeof schedulingListTimeslotsInput;
	'scheduling.getAssignment': typeof schedulingGetAssignmentInput;
	'scheduling.listItemGroupings': typeof schedulingListItemGroupingsInput;
	'scheduling.createBlock': typeof schedulingCreateBlockInput;
	'scheduling.getBlock': typeof schedulingGetBlockInput;
	'scheduling.deleteBlock': typeof schedulingDeleteBlockInput;
	'listings.list': typeof listingsListInput;
	'listings.get': typeof listingsGetInput;
	'listings.create': typeof listingsCreateInput;
	'listings.update': typeof listingsUpdateInput;
	'listings.updateStatus': typeof listingsUpdateStatusInput;
	'listings.searchDetails': typeof listingsSearchDetailsInput;
	'listings.getStats': typeof listingsGetStatsInput;
	'listings.getFloorPlan': typeof listingsGetFloorPlanInput;
	'videos.get': typeof videosGetInput;
	'videos.rename': typeof videosRenameInput;
	'videos.delete': typeof videosDeleteInput;
	'addresses.create': typeof addressesCreateInput;
	'addresses.get': typeof addressesGetInput;
	'addresses.update': typeof addressesUpdateInput;
	'customers.list': typeof customersListInput;
	'customers.create': typeof customersCreateInput;
	'customers.listUsers': typeof customersListUsersInput;
	'customers.createUser': typeof customersCreateUserInput;
	'customers.addCredit': typeof customersAddCreditInput;
	'customerTeams.getMember': typeof customerTeamsGetMemberInput;
	'customerTeams.listMembers': typeof customerTeamsListMembersInput;
	'customerTeams.addAffiliateMember': typeof customerTeamsAddAffiliateMemberInput;
	'customerTeams.addTag': typeof customerTeamsAddTagInput;
	'customerTeams.setTags': typeof customerTeamsSetTagsInput;
	'customerTeams.removeTag': typeof customerTeamsRemoveTagInput;
	'team.list': typeof teamListInput;
	'team.get': typeof teamGetInput;
	'team.listEvents': typeof teamListEventsInput;
	'products.list': typeof productsListInput;
	'products.listCategories': typeof productsListCategoriesInput;
	'products.addTag': typeof productsAddTagInput;
	'products.setTags': typeof productsSetTagsInput;
	'products.removeTag': typeof productsRemoveTagInput;
	'coupons.list': typeof couponsListInput;
	'orderForms.list': typeof orderFormsListInput;
	'orderForms.createSession': typeof orderFormsCreateSessionInput;
	'tags.create': typeof tagsCreateInput;
	'tags.update': typeof tagsUpdateInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.complete': typeof tasksCompleteInput;
	'tasks.reopen': typeof tasksReopenInput;
	'tasks.delete': typeof tasksDeleteInput;
	'regions.list': typeof regionsListInput;
	'territories.list': typeof territoriesListInput;
} = {
	'orders.list': ordersListInput,
	'orders.get': ordersGetInput,
	'orders.revealLinks': ordersRevealLinksInput,
	'orders.create': ordersCreateInput,
	'orders.setNotes': ordersSetNotesInput,
	'orders.setBillingAddress': ordersSetBillingAddressInput,
	'orders.recordPayment': ordersRecordPaymentInput,
	'orders.refundPayment': ordersRefundPaymentInput,
	'orders.getPaymentInfo': ordersGetPaymentInfoInput,
	'orders.addDiscount': ordersAddDiscountInput,
	'orders.removeDiscount': ordersRemoveDiscountInput,
	'orders.redeemPromotionCode': ordersRedeemPromotionCodeInput,
	'orders.addTax': ordersAddTaxInput,
	'orders.removeTax': ordersRemoveTaxInput,
	'orders.addTag': ordersAddTagInput,
	'orders.setTags': ordersSetTagsInput,
	'orders.removeTag': ordersRemoveTagInput,
	'orderItems.get': orderItemsGetInput,
	'orderItems.create': orderItemsCreateInput,
	'orderItems.update': orderItemsUpdateInput,
	'orderItems.delete': orderItemsDeleteInput,
	'orderItems.listPayDefaults': orderItemsListPayDefaultsInput,
	'appointments.list': appointmentsListInput,
	'appointments.get': appointmentsGetInput,
	'appointments.create': appointmentsCreateInput,
	'appointments.schedule': appointmentsScheduleInput,
	'appointments.reschedule': appointmentsRescheduleInput,
	'appointments.update': appointmentsUpdateInput,
	'appointments.setItems': appointmentsSetItemsInput,
	'appointments.postpone': appointmentsPostponeInput,
	'appointments.cancel': appointmentsCancelInput,
	'appointments.accept': appointmentsAcceptInput,
	'appointments.decline': appointmentsDeclineInput,
	'appointments.deleteDraft': appointmentsDeleteDraftInput,
	'appointments.checkAvailability': appointmentsCheckAvailabilityInput,
	'appointments.get3dHomeLink': appointmentsGet3dHomeLinkInput,
	'scheduling.listDates': schedulingListDatesInput,
	'scheduling.listTimeslots': schedulingListTimeslotsInput,
	'scheduling.getAssignment': schedulingGetAssignmentInput,
	'scheduling.listItemGroupings': schedulingListItemGroupingsInput,
	'scheduling.createBlock': schedulingCreateBlockInput,
	'scheduling.getBlock': schedulingGetBlockInput,
	'scheduling.deleteBlock': schedulingDeleteBlockInput,
	'listings.list': listingsListInput,
	'listings.get': listingsGetInput,
	'listings.create': listingsCreateInput,
	'listings.update': listingsUpdateInput,
	'listings.updateStatus': listingsUpdateStatusInput,
	'listings.searchDetails': listingsSearchDetailsInput,
	'listings.getStats': listingsGetStatsInput,
	'listings.getFloorPlan': listingsGetFloorPlanInput,
	'videos.get': videosGetInput,
	'videos.rename': videosRenameInput,
	'videos.delete': videosDeleteInput,
	'addresses.create': addressesCreateInput,
	'addresses.get': addressesGetInput,
	'addresses.update': addressesUpdateInput,
	'customers.list': customersListInput,
	'customers.create': customersCreateInput,
	'customers.listUsers': customersListUsersInput,
	'customers.createUser': customersCreateUserInput,
	'customers.addCredit': customersAddCreditInput,
	'customerTeams.getMember': customerTeamsGetMemberInput,
	'customerTeams.listMembers': customerTeamsListMembersInput,
	'customerTeams.addAffiliateMember': customerTeamsAddAffiliateMemberInput,
	'customerTeams.addTag': customerTeamsAddTagInput,
	'customerTeams.setTags': customerTeamsSetTagsInput,
	'customerTeams.removeTag': customerTeamsRemoveTagInput,
	'team.list': teamListInput,
	'team.get': teamGetInput,
	'team.listEvents': teamListEventsInput,
	'products.list': productsListInput,
	'products.listCategories': productsListCategoriesInput,
	'products.addTag': productsAddTagInput,
	'products.setTags': productsSetTagsInput,
	'products.removeTag': productsRemoveTagInput,
	'coupons.list': couponsListInput,
	'orderForms.list': orderFormsListInput,
	'orderForms.createSession': orderFormsCreateSessionInput,
	'tags.create': tagsCreateInput,
	'tags.update': tagsUpdateInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.create': tasksCreateInput,
	'tasks.update': tasksUpdateInput,
	'tasks.complete': tasksCompleteInput,
	'tasks.reopen': tasksReopenInput,
	'tasks.delete': tasksDeleteInput,
	'regions.list': regionsListInput,
	'territories.list': territoriesListInput,
};
const ordersListOutput = outOrderCollection;
const ordersGetOutput = outOrderResource;
const ordersRevealLinksOutput = outOrderResource;
const ordersCreateOutput = outOrderResource;
const ordersSetNotesOutput = outOrderResource;
const ordersSetBillingAddressOutput = outOrderResource;
const ordersRecordPaymentOutput = outPaymentResource;
const ordersRefundPaymentOutput = outOrderRefundResource;
const ordersGetPaymentInfoOutput = outPaymentInfoResource;
const ordersAddDiscountOutput = outDiscountResource;
const ordersRemoveDiscountOutput = z.null();
const ordersRedeemPromotionCodeOutput = openReply;
const ordersAddTaxOutput = outTaxResource;
const ordersRemoveTaxOutput = z.null();
const ordersAddTagOutput = outOrderResource;
const ordersSetTagsOutput = outOrderResource;
const ordersRemoveTagOutput = z.null();
const orderItemsGetOutput = outOrderItemResource;
const orderItemsCreateOutput = outOrderItemResource;
const orderItemsUpdateOutput = outOrderItemResource;
const orderItemsDeleteOutput = z.null();
const orderItemsListPayDefaultsOutput = outOrderItemPayRunItemDefaults;
const appointmentsListOutput = outAppointmentCollection;
const appointmentsGetOutput = outAppointmentResource;
const appointmentsCreateOutput = outAppointmentResource;
const appointmentsScheduleOutput = outAppointmentResource;
const appointmentsRescheduleOutput = outAppointmentResource;
const appointmentsUpdateOutput = outAppointmentResource;
const appointmentsSetItemsOutput = outAppointmentResource;
const appointmentsPostponeOutput = outAppointmentResource;
const appointmentsCancelOutput = outAppointmentResource;
const appointmentsAcceptOutput = outAppointmentResource;
const appointmentsDeclineOutput = outAppointmentResource;
const appointmentsDeleteDraftOutput = z.null();
const appointmentsCheckAvailabilityOutput = outAvailabilityResponse;
const appointmentsGet3dHomeLinkOutput = outAppointment3dhTourLinkResponse;
const schedulingListDatesOutput = outCalendarDayCollection;
const schedulingListTimeslotsOutput = outTimeslotCollection;
const schedulingGetAssignmentOutput = outCompanyTeamMemberResource;
const schedulingListItemGroupingsOutput = outOrderItemGroupingCollection;
const schedulingCreateBlockOutput = outCalendarEventResource;
const schedulingGetBlockOutput = outCalendarBlockResource;
const schedulingDeleteBlockOutput = z.null();
const listingsListOutput = outListingCollection;
const listingsGetOutput = outListingResource;
const listingsCreateOutput = outListingResource;
const listingsUpdateOutput = outListingResource;
const listingsUpdateStatusOutput = outListingResource;
const listingsSearchDetailsOutput = outListingDetailSearchResource;
const listingsGetStatsOutput = outListingStatsResource;
const listingsGetFloorPlanOutput = outCubiCasaFloorplanResource;
const videosGetOutput = outVideoResource;
const videosRenameOutput = outVideoResource;
const videosDeleteOutput = z.null();
const addressesCreateOutput = outAddressResource;
const addressesGetOutput = outAddressResource;
const addressesUpdateOutput = outAddressResource;
const customersListOutput = outGroupCustomerCollection;
const customersCreateOutput = outGroupCustomerResource;
const customersListUsersOutput = outCustomerUserCollection;
const customersCreateUserOutput = outGroupCustomer;
const customersAddCreditOutput = outCreditTransactionResource;
const customerTeamsGetMemberOutput = outCustomerTeamMembershipResource;
const customerTeamsListMembersOutput = outCustomerTeamMembershipCollection;
const customerTeamsAddAffiliateMemberOutput = outCustomerTeamMembershipResource;
const customerTeamsAddTagOutput = outCustomerTeamResource;
const customerTeamsSetTagsOutput = openReply;
const customerTeamsRemoveTagOutput = z.null();
const teamListOutput = outCompanyTeamMemberCollection;
const teamGetOutput = outCompanyTeamMemberResource;
const teamListEventsOutput = outCalendarEventCollection;
const productsListOutput = outProductCollection;
const productsListCategoriesOutput = outProductCategoryCollection;
const productsAddTagOutput = outProductResource;
const productsSetTagsOutput = outProductResource;
const productsRemoveTagOutput = z.null();
const couponsListOutput = outCouponCollection;
const orderFormsListOutput = outOrderFormCollection;
const orderFormsCreateSessionOutput = outOrderFormSessionResource;
const tagsCreateOutput = outTagResource;
const tagsUpdateOutput = z.null();
const tasksListOutput = outTaskCollection;
const tasksGetOutput = outTaskResource;
const tasksCreateOutput = outTaskResource;
const tasksUpdateOutput = outTaskResource;
const tasksCompleteOutput = outTaskResource;
const tasksReopenOutput = outTaskResource;
const tasksDeleteOutput = z.null();
const regionsListOutput = outRegionCollection;
const territoriesListOutput = outTerritoryCollection;
export const aryeoEndpointOutputSchemas: {
	'orders.list': typeof ordersListOutput;
	'orders.get': typeof ordersGetOutput;
	'orders.revealLinks': typeof ordersRevealLinksOutput;
	'orders.create': typeof ordersCreateOutput;
	'orders.setNotes': typeof ordersSetNotesOutput;
	'orders.setBillingAddress': typeof ordersSetBillingAddressOutput;
	'orders.recordPayment': typeof ordersRecordPaymentOutput;
	'orders.refundPayment': typeof ordersRefundPaymentOutput;
	'orders.getPaymentInfo': typeof ordersGetPaymentInfoOutput;
	'orders.addDiscount': typeof ordersAddDiscountOutput;
	'orders.removeDiscount': typeof ordersRemoveDiscountOutput;
	'orders.redeemPromotionCode': typeof ordersRedeemPromotionCodeOutput;
	'orders.addTax': typeof ordersAddTaxOutput;
	'orders.removeTax': typeof ordersRemoveTaxOutput;
	'orders.addTag': typeof ordersAddTagOutput;
	'orders.setTags': typeof ordersSetTagsOutput;
	'orders.removeTag': typeof ordersRemoveTagOutput;
	'orderItems.get': typeof orderItemsGetOutput;
	'orderItems.create': typeof orderItemsCreateOutput;
	'orderItems.update': typeof orderItemsUpdateOutput;
	'orderItems.delete': typeof orderItemsDeleteOutput;
	'orderItems.listPayDefaults': typeof orderItemsListPayDefaultsOutput;
	'appointments.list': typeof appointmentsListOutput;
	'appointments.get': typeof appointmentsGetOutput;
	'appointments.create': typeof appointmentsCreateOutput;
	'appointments.schedule': typeof appointmentsScheduleOutput;
	'appointments.reschedule': typeof appointmentsRescheduleOutput;
	'appointments.update': typeof appointmentsUpdateOutput;
	'appointments.setItems': typeof appointmentsSetItemsOutput;
	'appointments.postpone': typeof appointmentsPostponeOutput;
	'appointments.cancel': typeof appointmentsCancelOutput;
	'appointments.accept': typeof appointmentsAcceptOutput;
	'appointments.decline': typeof appointmentsDeclineOutput;
	'appointments.deleteDraft': typeof appointmentsDeleteDraftOutput;
	'appointments.checkAvailability': typeof appointmentsCheckAvailabilityOutput;
	'appointments.get3dHomeLink': typeof appointmentsGet3dHomeLinkOutput;
	'scheduling.listDates': typeof schedulingListDatesOutput;
	'scheduling.listTimeslots': typeof schedulingListTimeslotsOutput;
	'scheduling.getAssignment': typeof schedulingGetAssignmentOutput;
	'scheduling.listItemGroupings': typeof schedulingListItemGroupingsOutput;
	'scheduling.createBlock': typeof schedulingCreateBlockOutput;
	'scheduling.getBlock': typeof schedulingGetBlockOutput;
	'scheduling.deleteBlock': typeof schedulingDeleteBlockOutput;
	'listings.list': typeof listingsListOutput;
	'listings.get': typeof listingsGetOutput;
	'listings.create': typeof listingsCreateOutput;
	'listings.update': typeof listingsUpdateOutput;
	'listings.updateStatus': typeof listingsUpdateStatusOutput;
	'listings.searchDetails': typeof listingsSearchDetailsOutput;
	'listings.getStats': typeof listingsGetStatsOutput;
	'listings.getFloorPlan': typeof listingsGetFloorPlanOutput;
	'videos.get': typeof videosGetOutput;
	'videos.rename': typeof videosRenameOutput;
	'videos.delete': typeof videosDeleteOutput;
	'addresses.create': typeof addressesCreateOutput;
	'addresses.get': typeof addressesGetOutput;
	'addresses.update': typeof addressesUpdateOutput;
	'customers.list': typeof customersListOutput;
	'customers.create': typeof customersCreateOutput;
	'customers.listUsers': typeof customersListUsersOutput;
	'customers.createUser': typeof customersCreateUserOutput;
	'customers.addCredit': typeof customersAddCreditOutput;
	'customerTeams.getMember': typeof customerTeamsGetMemberOutput;
	'customerTeams.listMembers': typeof customerTeamsListMembersOutput;
	'customerTeams.addAffiliateMember': typeof customerTeamsAddAffiliateMemberOutput;
	'customerTeams.addTag': typeof customerTeamsAddTagOutput;
	'customerTeams.setTags': typeof customerTeamsSetTagsOutput;
	'customerTeams.removeTag': typeof customerTeamsRemoveTagOutput;
	'team.list': typeof teamListOutput;
	'team.get': typeof teamGetOutput;
	'team.listEvents': typeof teamListEventsOutput;
	'products.list': typeof productsListOutput;
	'products.listCategories': typeof productsListCategoriesOutput;
	'products.addTag': typeof productsAddTagOutput;
	'products.setTags': typeof productsSetTagsOutput;
	'products.removeTag': typeof productsRemoveTagOutput;
	'coupons.list': typeof couponsListOutput;
	'orderForms.list': typeof orderFormsListOutput;
	'orderForms.createSession': typeof orderFormsCreateSessionOutput;
	'tags.create': typeof tagsCreateOutput;
	'tags.update': typeof tagsUpdateOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.complete': typeof tasksCompleteOutput;
	'tasks.reopen': typeof tasksReopenOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'regions.list': typeof regionsListOutput;
	'territories.list': typeof territoriesListOutput;
} = {
	'orders.list': ordersListOutput,
	'orders.get': ordersGetOutput,
	'orders.revealLinks': ordersRevealLinksOutput,
	'orders.create': ordersCreateOutput,
	'orders.setNotes': ordersSetNotesOutput,
	'orders.setBillingAddress': ordersSetBillingAddressOutput,
	'orders.recordPayment': ordersRecordPaymentOutput,
	'orders.refundPayment': ordersRefundPaymentOutput,
	'orders.getPaymentInfo': ordersGetPaymentInfoOutput,
	'orders.addDiscount': ordersAddDiscountOutput,
	'orders.removeDiscount': ordersRemoveDiscountOutput,
	'orders.redeemPromotionCode': ordersRedeemPromotionCodeOutput,
	'orders.addTax': ordersAddTaxOutput,
	'orders.removeTax': ordersRemoveTaxOutput,
	'orders.addTag': ordersAddTagOutput,
	'orders.setTags': ordersSetTagsOutput,
	'orders.removeTag': ordersRemoveTagOutput,
	'orderItems.get': orderItemsGetOutput,
	'orderItems.create': orderItemsCreateOutput,
	'orderItems.update': orderItemsUpdateOutput,
	'orderItems.delete': orderItemsDeleteOutput,
	'orderItems.listPayDefaults': orderItemsListPayDefaultsOutput,
	'appointments.list': appointmentsListOutput,
	'appointments.get': appointmentsGetOutput,
	'appointments.create': appointmentsCreateOutput,
	'appointments.schedule': appointmentsScheduleOutput,
	'appointments.reschedule': appointmentsRescheduleOutput,
	'appointments.update': appointmentsUpdateOutput,
	'appointments.setItems': appointmentsSetItemsOutput,
	'appointments.postpone': appointmentsPostponeOutput,
	'appointments.cancel': appointmentsCancelOutput,
	'appointments.accept': appointmentsAcceptOutput,
	'appointments.decline': appointmentsDeclineOutput,
	'appointments.deleteDraft': appointmentsDeleteDraftOutput,
	'appointments.checkAvailability': appointmentsCheckAvailabilityOutput,
	'appointments.get3dHomeLink': appointmentsGet3dHomeLinkOutput,
	'scheduling.listDates': schedulingListDatesOutput,
	'scheduling.listTimeslots': schedulingListTimeslotsOutput,
	'scheduling.getAssignment': schedulingGetAssignmentOutput,
	'scheduling.listItemGroupings': schedulingListItemGroupingsOutput,
	'scheduling.createBlock': schedulingCreateBlockOutput,
	'scheduling.getBlock': schedulingGetBlockOutput,
	'scheduling.deleteBlock': schedulingDeleteBlockOutput,
	'listings.list': listingsListOutput,
	'listings.get': listingsGetOutput,
	'listings.create': listingsCreateOutput,
	'listings.update': listingsUpdateOutput,
	'listings.updateStatus': listingsUpdateStatusOutput,
	'listings.searchDetails': listingsSearchDetailsOutput,
	'listings.getStats': listingsGetStatsOutput,
	'listings.getFloorPlan': listingsGetFloorPlanOutput,
	'videos.get': videosGetOutput,
	'videos.rename': videosRenameOutput,
	'videos.delete': videosDeleteOutput,
	'addresses.create': addressesCreateOutput,
	'addresses.get': addressesGetOutput,
	'addresses.update': addressesUpdateOutput,
	'customers.list': customersListOutput,
	'customers.create': customersCreateOutput,
	'customers.listUsers': customersListUsersOutput,
	'customers.createUser': customersCreateUserOutput,
	'customers.addCredit': customersAddCreditOutput,
	'customerTeams.getMember': customerTeamsGetMemberOutput,
	'customerTeams.listMembers': customerTeamsListMembersOutput,
	'customerTeams.addAffiliateMember': customerTeamsAddAffiliateMemberOutput,
	'customerTeams.addTag': customerTeamsAddTagOutput,
	'customerTeams.setTags': customerTeamsSetTagsOutput,
	'customerTeams.removeTag': customerTeamsRemoveTagOutput,
	'team.list': teamListOutput,
	'team.get': teamGetOutput,
	'team.listEvents': teamListEventsOutput,
	'products.list': productsListOutput,
	'products.listCategories': productsListCategoriesOutput,
	'products.addTag': productsAddTagOutput,
	'products.setTags': productsSetTagsOutput,
	'products.removeTag': productsRemoveTagOutput,
	'coupons.list': couponsListOutput,
	'orderForms.list': orderFormsListOutput,
	'orderForms.createSession': orderFormsCreateSessionOutput,
	'tags.create': tagsCreateOutput,
	'tags.update': tagsUpdateOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.complete': tasksCompleteOutput,
	'tasks.reopen': tasksReopenOutput,
	'tasks.delete': tasksDeleteOutput,
	'regions.list': regionsListOutput,
	'territories.list': territoriesListOutput,
};
