import { FileInputSchema } from 'corsair/http';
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
// Content whose fields differ by its type: itinerary sections and library entries.
const open = z.json();
// Content whose fields differ by its type.
const map = z.record(z.string(), z.json());

/** A real calendar date, such as 2027-02-28. */
const day = z.iso.date();
/** One part of an itinerary. Its fields differ by type, and itineraries.get shows them. */
const section = z.looseObject({
	id: z.string().min(1),
	type: z.enum([
		'general',
		'inclusions_exclusions',
		'map',
		'organizer_details',
		'overview',
		'trip_options',
	]),
});

const createImageInput = z.strictObject({
	url: z.string().describe('URL of the image'),
});
const createDestinationInput = z.strictObject({
	google_id: id.optional().describe('Google Places ID of the destination'),
	title: z.string().describe('Title of the destination'),
	country: z
		.string()
		.optional()
		.describe('2-letter country code of the destination (ISO 3166-1)'),
	longitude: z
		.number()
		.min(-180)
		.max(180)
		.optional()
		.describe('Longitude (-180 to 180)'),
	latitude: z
		.number()
		.min(-90)
		.max(90)
		.optional()
		.describe('Latitude (-90 to 90)'),
});
const createInstallmentInput = z.strictObject({
	amount: z
		.number()
		.int()
		.min(1)
		.max(1000000000)
		.describe(
			'Amount of the installment. In the smallest unit, such as cents.',
		),
	days_before_departure: z
		.number()
		.int()
		.min(-545)
		.max(900)
		.describe(
			'Defines the date on which the installment is due. The due date is defined in relation to the trip start date. E.g. if this setting is set to “5” and the trip starts on January 15, then the installment due date will be January 10.',
		),
});
const createPaymentPlanInput = z.strictObject({
	allow_auto_payment: z
		.boolean()
		.optional()
		.describe(
			'Participants will automatically be auto-billed when each payment is due.',
		),
	allow_partial_payment: z
		.boolean()
		.optional()
		.describe('Allow participants to make partial payments.'),
	auto_adjust_late_payments: z
		.boolean()
		.optional()
		.describe(
			'If a traveler books after an installment date has passed, the missed amounts are spread across the remaining installments',
		),
	installments: z
		.array(createInstallmentInput)
		.max(24)
		.optional()
		.describe(
			'List of installments. Total installment amounts must equal (price - deposit). Adjacent installments must be at least 7 days apart when updated.',
		),
});
const createTripOptionInput = z.strictObject({
	name: z.string().describe('Name of the trip option'),
	description: z.string().optional().describe('Description of the trip option'),
	price: z
		.number()
		.int()
		.min(0)
		.max(1000000000)
		.optional()
		.describe('Price of the trip option. In the smallest unit, such as cents.'),
	deposit: z
		.number()
		.int()
		.min(0)
		.max(1000000000)
		.optional()
		.describe(
			'Required deposit amount. Only applied when payment_plan is provided; if payment_plan is omitted, deposit is ignored and not persisted. In the smallest unit, such as cents.',
		),
	quantity: z
		.number()
		.int()
		.min(0)
		.max(9999)
		.optional()
		.describe('Available quantity of this option'),
	participants_per_package: z
		.number()
		.int()
		.min(1)
		.max(9999)
		.optional()
		.describe('Number of participants per package'),
	days_before_departure: z
		.number()
		.int()
		.min(-545)
		.max(900)
		.optional()
		.describe(
			'Whether this trip has a booking deadline. The deadline is defined in relation to the trip start date. E.g. if this setting is set to “5” and the trip starts on January 15, then the booking deadline will be January 10.',
		),
	type: z
		.enum(['package', 'option', 'personal_option'])
		.describe(
			'Classification of the trip option: - package: Main trip package that sets the base price. Use one package for a single price, or multiple packages for different price tiers (e.g., room types or trip lengths). - option: Add-on priced per booking; purchased once per booking. - personal_option: Add-on priced per participant; purchased per participant. The organizer can see which participant selected which add-on.',
		),
	payment_plan: createPaymentPlanInput
		.optional()
		.describe('Payment plan configuration'),
	images: z
		.array(createImageInput)
		.max(20)
		.optional()
		.describe('Images of the trip option. The first image is the main one.'),
});
const createCarbonOffsetInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Indicates if carbon offset is enabled'),
	percentage: z
		.number()
		.min(0)
		.max(5)
		.optional()
		.describe(
			'Percentage of carbon offset (validated only when enabled, default is 1.0). Must be > 0.0 and ≤ 5.0.',
		),
	participant_pays: z
		.boolean()
		.optional()
		.describe('Indicates if participants pay for carbon offset'),
});
const createContributionInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether the contribution is enabled'),
});
const createWaitListInput = z.strictObject({
	enabled: z.boolean().optional().describe('Whether the waitlist is enabled'),
});
const createCustomBrochureInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether the custom brochure is enabled'),
});
const createEsignatureInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether the electronic signatures are enabled'),
	mandatory: z
		.boolean()
		.optional()
		.describe(
			'Whether the electronic signatures are mandatory (relevant only when enabled)',
		),
	provider: z
		.enum(['wt_esign'])
		.optional()
		.describe('Electronic signature provider (required only when enabled)'),
	signer_type: z
		.enum(['everyone', 'buyer_only'])
		.optional()
		.describe('Type of signer required (required only when enabled)'),
	template_id: id
		.optional()
		.describe('ID of the e-signature template (required only when enabled)'),
});
const createParagraphInput = z.strictObject({
	title: z
		.string()
		.optional()
		.describe(
			'Title of the paragraph (optional, but either title or description must be provided)',
		),
	description: z
		.string()
		.optional()
		.describe(
			'Content of the paragraph (optional, but either title or description must be provided)',
		),
});
const createIncludedItemInput = z.strictObject({
	title: z
		.string()
		.optional()
		.describe(
			'Title of the included item (optional, but either title or description must be provided)',
		),
	description: z
		.string()
		.optional()
		.describe(
			'Description of the included item (optional, but either title or description must be provided)',
		),
});
const createExcludedItemInput = z.strictObject({
	title: z
		.string()
		.optional()
		.describe(
			'Title of the excluded item (optional, but either title or description must be provided)',
		),
	description: z
		.string()
		.optional()
		.describe(
			'Description of the excluded item (optional, but either title or description must be provided)',
		),
});
const createOverviewInput = z.strictObject({
	title: z
		.string()
		.optional()
		.describe(
			'Title of the overview event (optional, but either title or name must be provided)',
		),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the overview event (optional, but either title or name must be provided)',
		),
	image_url: z.string().describe('URL of the overview image'),
	description: z
		.string()
		.optional()
		.describe('Description of the overview event'),
});
const createDiscountInput = z.strictObject({
	name: z.string().describe('Name of the discount'),
	amount: z
		.number()
		.int()
		.min(1)
		.max(1000000000)
		.describe(
			'Amount of the discount. For type: amount, use minor units (cents). For type: percentage, send the percent value.',
		),
	type: z.enum(['percentage', 'amount']).describe('Type of the discount'),
	quantity: z
		.number()
		.int()
		.min(0)
		.max(99)
		.nullable()
		.optional()
		.describe('Quantity limit for the discount. Set to null for unlimited.'),
	duration_reference: z
		.enum(['always', 'absolute', 'trip_start_date'])
		.optional()
		.describe('Reference for how the discount duration is determined'),
	start_date: day
		.optional()
		.describe(
			'Start date when the discount applies. Used when duration_reference is absolute. For absolute, at least one of start_date or end_date must be provided. (ISO 8601 YYYY-MM-DD).',
		),
	end_date: day
		.optional()
		.describe(
			'End date when the discount applies. Used when duration_reference is absolute. For absolute, at least one of start_date or end_date must be provided. (ISO 8601 YYYY-MM-DD).',
		),
	start_offset_days: z
		.number()
		.int()
		.optional()
		.describe(
			'Offset in days relative to the trip start date. Used when duration_reference is trip_start_date. At least one of start_offset_days or end_offset_days must be provided when using trip_start_date.',
		),
	end_offset_days: z
		.number()
		.int()
		.optional()
		.describe(
			'Offset in days relative to the trip start date. Used when duration_reference is trip_start_date. At least one of start_offset_days or end_offset_days must be provided when using trip_start_date.',
		),
});
const createPriceAdjustmentInput = z.strictObject({
	title: z.string().describe('Title of the price adjustment'),
	amount: z
		.number()
		.int()
		.min(1)
		.max(1000000000)
		.describe(
			'Amount of the price adjustment. For type: amount, use minor units (cents). For type: percentage, send the percent value.',
		),
	type: z.enum(['percentage', 'amount']).describe('Type of price adjustment'),
	price_change: z
		.enum(['increase', 'decrease'])
		.describe('Whether the price increases or decreases'),
	start_date: day.describe(
		'Start date when the adjustment applies (must be on or before end_date). (ISO 8601 YYYY-MM-DD).',
	),
	end_date: day.describe(
		'End date when the adjustment applies (must be on or after start_date). (ISO 8601 YYYY-MM-DD).',
	),
});
const createQuestionInput = z.strictObject({
	type: z
		.enum([
			'text',
			'checkbox',
			'radio',
			'date',
			'file',
			'dropdown',
			'phone',
			'country',
		])
		.describe('Type of the question'),
	options: z
		.array(z.string())
		.optional()
		.describe(
			'Answer options for the question. Required for checkbox, radio, and dropdown questions. Must be empty for other question types. Each option must be at most 1000 characters.',
		),
	question: z.string().describe('The question text'),
	required: z
		.boolean()
		.optional()
		.describe('Whether answering this question is required'),
	has_other: z
		.boolean()
		.optional()
		.describe(
			'Whether the question has an “Other” option. Only applicable to multiple-choice questions.',
		),
});
const createSurveyInput = z.strictObject({
	title: z.string().optional().describe('Survey title'),
	type: z.enum(['checkout', 'post_checkout']).describe('Survey type'),
	due_at_reference: z
		.enum(['checkout', 'trip_start_date', 'trip_end_date', 'booking_date'])
		.optional()
		.describe('Reference point for due date (optional)'),
	due_at_relation: z
		.enum(['before', 'after'])
		.optional()
		.describe('Relation to the due date reference point (optional)'),
	due_at_days: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of days for due date calculation'),
	lock_at_reference: z
		.enum(['due_date', 'trip_start_date', 'trip_end_date', 'booking_date'])
		.optional()
		.describe('Reference point for lock date (optional)'),
	lock_at_relation: z
		.enum(['before', 'after'])
		.optional()
		.describe('Relation to the lock date reference point (optional)'),
	lock_at_days: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of days for lock date calculation'),
	reminders_enabled: z
		.boolean()
		.optional()
		.describe('Indicates if reminders are enabled'),
	questions: z
		.array(createQuestionInput)
		.optional()
		.describe(
			'Questions in the survey. For type=checkout, upstream services accept an empty list. For other survey types, at least one question is expected.',
		),
});
const updateImageInput = z.strictObject({
	id: id.optional().describe('ID of the image'),
	url: z.string().optional().describe('URL of the image'),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder images. This field is not persisted. When omitted, the image order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this image. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateDestinationInput = z.strictObject({
	google_id: id.optional().describe('Google Places ID of the destination'),
	title: z.string().optional().describe('Title of the destination'),
	country: z
		.string()
		.optional()
		.describe('2-letter country code of the destination (ISO 3166-1)'),
	longitude: z
		.number()
		.min(-180)
		.max(180)
		.optional()
		.describe('Longitude (-180 to 180)'),
	latitude: z
		.number()
		.min(-90)
		.max(90)
		.optional()
		.describe('Latitude (-90 to 90)'),
});
const updateInstallmentInput = z.strictObject({
	amount: z
		.number()
		.int()
		.min(1)
		.max(1000000000)
		.optional()
		.describe(
			'Amount of the installment. In the smallest unit, such as cents.',
		),
	days_before_departure: z
		.number()
		.int()
		.min(-545)
		.max(900)
		.optional()
		.describe(
			'Defines the date on which the installment is due. The due date is defined in relation to the trip start date. E.g. if this setting is set to “5” and the trip starts on January 15, then the installment due date will be January 10.',
		),
});
const updatePaymentPlanInput = z.strictObject({
	allow_auto_payment: z
		.boolean()
		.optional()
		.describe(
			'Participants will automatically be auto-billed when each payment is due.',
		),
	allow_partial_payment: z
		.boolean()
		.optional()
		.describe('Allow participants to make partial payments.'),
	auto_adjust_late_payments: z
		.boolean()
		.optional()
		.describe(
			'If a traveler books after an installment date has passed, the missed amounts are spread across the remaining installments',
		),
	installments: z
		.array(updateInstallmentInput)
		.max(24)
		.optional()
		.describe(
			'List of installments. Total installment amounts must equal (price - deposit). Adjacent installments must be at least 7 days apart when updated.',
		),
});
const updateTripOptionInput = z.strictObject({
	id: id.optional().describe('ID of the trip option'),
	name: z.string().optional().describe('Name of the trip option'),
	description: z.string().optional().describe('Description of the trip option'),
	price: z
		.number()
		.int()
		.min(0)
		.max(1000000000)
		.optional()
		.describe('Price of the trip option. In the smallest unit, such as cents.'),
	deposit: z
		.number()
		.int()
		.min(0)
		.max(1000000000)
		.optional()
		.describe(
			'Required deposit amount. Only applied when payment_plan is provided; if payment_plan is omitted, deposit is ignored and not persisted. In the smallest unit, such as cents.',
		),
	quantity: z
		.number()
		.int()
		.min(0)
		.max(9999)
		.optional()
		.describe('Available quantity of this option'),
	participants_per_package: z
		.number()
		.int()
		.min(1)
		.max(9999)
		.optional()
		.describe('Number of participants per package'),
	days_before_departure: z
		.number()
		.int()
		.min(-545)
		.max(900)
		.optional()
		.describe(
			'Whether this trip has a booking deadline. The deadline is defined in relation to the trip start date. E.g. if this setting is set to “5” and the trip starts on January 15, then the booking deadline will be January 10.',
		),
	type: z
		.enum(['package', 'option', 'personal_option'])
		.optional()
		.describe(
			'Classification of the trip option: - package: Main trip package that sets the base price. Use one package for a single price, or multiple packages for different price tiers (e.g., room types or trip lengths). - option: Add-on priced per booking; purchased once per booking. - personal_option: Add-on priced per participant; purchased per participant. The organizer can see which participant selected which add-on.',
		),
	payment_plan: updatePaymentPlanInput
		.optional()
		.describe('Payment plan configuration'),
	images: z
		.array(updateImageInput)
		.max(20)
		.optional()
		.describe('Images of the trip option. The first image is the main one.'),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder trip options. This field is not persisted. When omitted, the trip option order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this trip option. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateCarbonOffsetInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Indicates if carbon offset is enabled'),
	percentage: z
		.number()
		.min(0)
		.max(5)
		.optional()
		.describe(
			'Percentage of carbon offset (validated only when enabled). Must be > 0.0 and ≤ 5.0.',
		),
	participant_pays: z
		.boolean()
		.optional()
		.describe('Indicates if participants pay for carbon offset'),
});
const updateContributionInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether the contribution is enabled'),
});
const updateWaitListInput = z.strictObject({
	enabled: z.boolean().optional().describe('Whether the waitlist is enabled'),
});
const updateCustomBrochureInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether the custom brochure is enabled'),
});
const updateEsignatureInput = z.strictObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Whether the electronic signatures are enabled'),
	mandatory: z
		.boolean()
		.optional()
		.describe(
			'Whether the electronic signatures are mandatory (relevant only when enabled)',
		),
	provider: z
		.enum(['wt_esign'])
		.optional()
		.describe('Electronic signature provider (required only when enabled)'),
	signer_type: z
		.enum(['everyone', 'buyer_only'])
		.optional()
		.describe('Type of signer required (required only when enabled)'),
	template_id: id
		.optional()
		.describe('ID of the e-signature template (required only when enabled)'),
});
const updateParagraphInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'Unique identifier of the paragraph. If omitted, a new paragraph is created and appended to the end of the list. Required when updating or deleting an existing paragraph.',
		),
	title: z.string().optional().describe('Title of the paragraph.'),
	description: z.string().optional().describe('Content of the paragraph.'),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder paragraphs. This field is not persisted. When omitted, the paragraph order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this paragraph. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateIncludedItemInput = z.strictObject({
	id: id.optional().describe('ID of the included item'),
	title: z.string().optional().describe('Title of the included item'),
	description: z
		.string()
		.optional()
		.describe('Description of the included item'),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder included items. This field is not persisted. When omitted, the included item order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this included item. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateExcludedItemInput = z.strictObject({
	id: id.optional().describe('ID of the excluded item'),
	title: z.string().optional().describe('Title of the excluded item'),
	description: z
		.string()
		.optional()
		.describe('Description of the excluded item'),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder excluded items. This field is not persisted. When omitted, the excluded item order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this excluded item. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateOverviewInput = z.strictObject({
	id: id.optional().describe('ID of the overview'),
	image_url: z.string().optional().describe('URL of the overview image'),
	title: z
		.string()
		.optional()
		.describe(
			'Title of the overview event (optional, but either title or name must be provided)',
		),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the overview event (optional, but either title or name must be provided)',
		),
	description: z
		.string()
		.optional()
		.describe('Description of the overview event'),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder overviews. This field is not persisted. When omitted, the overview order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this overview. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateDiscountInput = z.strictObject({
	id: id.optional().describe('ID of the discount'),
	name: z.string().optional().describe('Name of the discount'),
	amount: z
		.number()
		.int()
		.min(1)
		.max(1000000000)
		.optional()
		.describe(
			'Amount of the discount. For type: amount, use minor units (cents). For type: percentage, send the percent value.',
		),
	type: z
		.enum(['percentage', 'amount'])
		.optional()
		.describe('Type of the discount'),
	quantity: z
		.number()
		.int()
		.min(0)
		.max(99)
		.nullable()
		.optional()
		.describe('Quantity limit for the discount. Set to null for unlimited.'),
	duration_reference: z
		.enum(['always', 'absolute', 'trip_start_date'])
		.optional()
		.describe('Reference for how the discount duration is determined'),
	start_date: day
		.optional()
		.describe(
			'Start date when the discount applies. Used when duration_reference is absolute. For absolute, at least one of start_date or end_date must be provided. (ISO 8601 YYYY-MM-DD).',
		),
	end_date: day
		.optional()
		.describe(
			'End date when the discount applies. Used when duration_reference is absolute. For absolute, at least one of start_date or end_date must be provided. (ISO 8601 YYYY-MM-DD).',
		),
	start_offset_days: z
		.number()
		.int()
		.optional()
		.describe(
			'Offset in days relative to the trip start date. Used when duration_reference is trip_start_date. At least one of start_offset_days or end_offset_days must be provided when using trip_start_date.',
		),
	end_offset_days: z
		.number()
		.int()
		.optional()
		.describe(
			'Offset in days relative to the trip start date. Used when duration_reference is trip_start_date. At least one of start_offset_days or end_offset_days must be provided when using trip_start_date.',
		),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder discounts. This field is not persisted. When omitted, the discount order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this discount. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updatePriceAdjustmentInput = z.strictObject({
	id: id.optional().describe('ID of the price adjustment'),
	title: z.string().optional().describe('Title of the price adjustment'),
	amount: z
		.number()
		.int()
		.min(1)
		.max(1000000000)
		.optional()
		.describe(
			'Amount of the price adjustment. For type: amount, use minor units (cents). For type: percentage, send the percent value.',
		),
	type: z
		.enum(['percentage', 'amount'])
		.optional()
		.describe('Type of price adjustment'),
	price_change: z
		.enum(['increase', 'decrease'])
		.optional()
		.describe('Whether the price increases or decreases'),
	start_date: day
		.optional()
		.describe(
			'Start date when the adjustment applies (must be on or before end_date). (ISO 8601 YYYY-MM-DD).',
		),
	end_date: day
		.optional()
		.describe(
			'End date when the adjustment applies (must be on or after start_date). (ISO 8601 YYYY-MM-DD).',
		),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder price adjustments. This field is not persisted. When omitted, the price adjustment order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this price adjustment. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateQuestionInput = z.strictObject({
	id: id.optional().describe('Unique identifier for the question'),
	type: z
		.enum([
			'text',
			'checkbox',
			'radio',
			'date',
			'file',
			'dropdown',
			'phone',
			'country',
		])
		.optional()
		.describe('Type of the question'),
	options: z
		.array(z.string())
		.optional()
		.describe(
			'Answer options for the question. Required for checkbox, radio, and dropdown questions. Must be empty for other question types. Each option must be at most 1000 characters.',
		),
	question: z.string().optional().describe('The question text'),
	required: z
		.boolean()
		.optional()
		.describe('Whether answering this question is required'),
	has_other: z
		.boolean()
		.optional()
		.describe(
			'Whether the question has an “Other” option. Only applicable to multiple-choice questions.',
		),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder questions. This field is not persisted. When omitted, the question order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this question. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const updateSurveyInput = z.strictObject({
	id: id.optional().describe('Survey ID'),
	title: z.string().optional().describe('Survey title'),
	type: z
		.enum(['checkout', 'post_checkout'])
		.optional()
		.describe('Survey type'),
	due_at_reference: z
		.enum(['checkout', 'trip_start_date', 'trip_end_date', 'booking_date'])
		.optional()
		.describe('Reference point for due date (optional)'),
	due_at_relation: z
		.enum(['before', 'after'])
		.optional()
		.describe('Relation to the due date reference point (optional)'),
	due_at_days: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of days for due date calculation'),
	lock_at_reference: z
		.enum(['due_date', 'trip_start_date', 'trip_end_date', 'booking_date'])
		.optional()
		.describe('Reference point for lock date (optional)'),
	lock_at_relation: z
		.enum(['before', 'after'])
		.optional()
		.describe('Relation to the lock date reference point (optional)'),
	lock_at_days: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Number of days for lock date calculation'),
	reminders_enabled: z
		.boolean()
		.optional()
		.describe('Indicates if reminders are enabled'),
	questions: z
		.array(updateQuestionInput)
		.optional()
		.describe(
			'Questions in the survey. For type=checkout, upstream services accept an empty list. For other survey types, at least one question is expected.',
		),
	_order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Temporary ordering index used only in update requests to reorder surveys. This field is not persisted. When omitted, the survey order is unchanged.',
		),
	_delete: z
		.boolean()
		.optional()
		.describe(
			'Set to true to delete this survey. When true, id is required and other fields are ignored. When false or omitted, this field has no effect.',
		),
});
const imagePositionObjectInput = z.strictObject({
	x: z.number().min(0).max(100).describe('X-axis offset in percentage'),
	y: z.number().min(0).max(100).describe('Y-axis offset in percentage'),
});
const imageLayoutConfigInput = z.strictObject({
	scale: z
		.enum(['cover', 'contain'])
		.optional()
		.describe('Specifies how the image should be resized to fit its container'),
	position: imagePositionObjectInput
		.optional()
		.describe('Specifies the position of the image inside its content box'),
});
const fileRefMetadataInput = z.strictObject({
	scale: z
		.enum(['cover', 'contain'])
		.optional()
		.describe(
			'Specifies how the image should be resized to fit its container (legacy)',
		),
	position: imagePositionObjectInput
		.optional()
		.describe(
			'Specifies the position of the image inside its content box (legacy)',
		),
	portrait_layout: imageLayoutConfigInput
		.optional()
		.describe('Image configuration for portrait layout'),
	landscape_layout: imageLayoutConfigInput
		.optional()
		.describe('Image configuration for landscape layout'),
});
const fileRefInput = z.strictObject({
	id: id.optional().describe('File ID'),
	metadata: fileRefMetadataInput.optional().describe('Metadata'),
	provider: z.enum(['filestack']).describe('Provider'),
	handle: z.string().describe('File stack handler'),
});
const itineraryCustomBrochureInput = z.strictObject({
	enabled: z
		.boolean()
		.describe(
			'Whether a downloadable PDF brochure is offered for this itinerary.',
		),
	handle: z
		.string()
		.nullable()
		.optional()
		.describe('Filestack handle of the uploaded brochure PDF.'),
	filename: z
		.string()
		.nullable()
		.optional()
		.describe('Original filename of the uploaded brochure PDF.'),
});
const bannerInput = z.strictObject({
	title: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Title override for the banner. Falls back to the trip's own title when unset.",
		),
	image: fileRefInput
		.nullable()
		.optional()
		.describe(
			"Image override for the banner. Falls back to the trip's own image when unset.",
		),
});
const sectionLibraryEntryListItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	section_type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	last_used_at: text.nullish(),
});
const itemLibraryEntryListItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	item_type: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	last_used_at: text.nullish(),
});
const paginationReply = z.looseObject({
	total_count: count.nullish(),
	page: count.nullish(),
	per_page: count.nullish(),
	total_pages: count.nullish(),
	has_previous: flag.nullish(),
	has_next: flag.nullish(),
});
const imagePositionObjectReply = z.looseObject({
	x: count.nullish(),
	y: count.nullish(),
});
const imageLayoutConfigReply = z.looseObject({
	scale: text.nullish(),
	position: imagePositionObjectReply.nullish(),
});
const fileRefMetadataReply = z.looseObject({
	scale: text.nullish(),
	position: imagePositionObjectReply.nullish(),
	portrait_layout: imageLayoutConfigReply.nullish(),
	landscape_layout: imageLayoutConfigReply.nullish(),
});
const fileRefReply = z.looseObject({
	id: text.nullish(),
	metadata: fileRefMetadataReply.nullish(),
	provider: text.nullish(),
	handle: text.nullish(),
});
const videoObjectReply = z.looseObject({
	id: text.nullish(),
	provider: text.nullish(),
});
const videoContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	video: videoObjectReply.nullish(),
});
const textContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	text: text.nullish(),
});
const mapPinLocationObjectReply = z.looseObject({
	address: text.nullish(),
	long: count.nullish(),
	lat: count.nullish(),
});
const mapPinReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	source: text.nullish(),
	location: mapPinLocationObjectReply.nullish(),
});
const mapContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	pins: z.array(mapPinReply).nullish(),
});
const linkObjectReply = z.looseObject({
	id: text.nullish(),
	text: text.nullish(),
	url: text.nullish(),
});
const linksContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	links: z.array(linkObjectReply).nullish(),
});
const imagesContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	images: z.array(fileRefReply).nullish(),
});
const highlightObjectReply = z.looseObject({
	color: text.nullish(),
	icon: text.nullish(),
	text: text.nullish(),
});
const highlightContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	highlight: highlightObjectReply.nullish(),
});
const bookNowButtonObjectReply = z.looseObject({ label: text.nullish() });
const bookNowButtonContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	book_now_button: bookNowButtonObjectReply.nullish(),
});
const attachmentObjectReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	mimetype: text.nullish(),
	file: fileRefReply.nullish(),
});
const attachmentsContentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attachments: z.array(attachmentObjectReply).nullish(),
});
const locationObjectReply = z.looseObject({
	address: text.nullish(),
	google_place_id: text.nullish(),
	long: count.nullish(),
	lat: count.nullish(),
});
const libraryAccommodationItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	check_in_date: text.nullish(),
	check_in_time: text.nullish(),
	check_out_date: text.nullish(),
	check_out_time: text.nullish(),
	show_check_in_date: flag.nullish(),
	show_check_out_date: flag.nullish(),
	duration: count.nullish(),
	room_type: text.nullish(),
	website_url: text.nullish(),
	phone_number: text.nullish(),
	location: locationObjectReply.nullish(),
});
const libraryActivityItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	date: text.nullish(),
	time: text.nullish(),
	show_dates: flag.nullish(),
	location: locationObjectReply.nullish(),
	duration: text.nullish(),
	website_url: text.nullish(),
	phone_number: text.nullish(),
});
const libraryBookNowButtonItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	book_now_button: bookNowButtonObjectReply.nullish(),
});
const flightLegUpdateReply = z.looseObject({
	type: text.nullish(),
	arrival_date: text.nullish(),
	arrival_time: text.nullish(),
	departure_date: text.nullish(),
	departure_time: text.nullish(),
	arrival_airport_code: text.nullish(),
	arrival_airport_name: text.nullish(),
});
const flightLegReply = z.looseObject({
	id: text.nullish(),
	flight_number: text.nullish(),
	airline_name: text.nullish(),
	airline_code: text.nullish(),
	departure_airport_name: text.nullish(),
	departure_airport_code: text.nullish(),
	departure_date: text.nullish(),
	departure_time: text.nullish(),
	arrival_airport_name: text.nullish(),
	arrival_airport_code: text.nullish(),
	arrival_date: text.nullish(),
	arrival_time: text.nullish(),
	update: flightLegUpdateReply.nullish(),
});
const libraryFlightItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	is_manually_entered: flag.nullish(),
	enable_flight_alerts: flag.nullish(),
	show_departure_date: flag.nullish(),
	show_arrival_date: flag.nullish(),
	legs: z.array(flightLegReply).nullish(),
});
const libraryGeneralItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
});
const libraryHighlightItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	highlight: highlightObjectReply.nullish(),
});
const libraryImageItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
});
const libraryMealItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	date: text.nullish(),
	time: text.nullish(),
	show_dates: flag.nullish(),
	website_url: text.nullish(),
	phone_number: text.nullish(),
	location: locationObjectReply.nullish(),
});
const libraryTextItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	description: text.nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
});
const libraryTransportItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	departure_location: locationObjectReply.nullish(),
	departure_date: text.nullish(),
	departure_time: text.nullish(),
	destination_location: locationObjectReply.nullish(),
	arrival_date: text.nullish(),
	arrival_time: text.nullish(),
	show_departure_date: flag.nullish(),
	show_arrival_date: flag.nullish(),
});
const libraryGeneralSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	subtitle: text.nullish(),
	headline: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	dated: flag.nullish(),
	image: fileRefReply.nullish(),
	items: z
		.array(
			z.union([
				libraryAccommodationItemReply,
				libraryActivityItemReply,
				libraryBookNowButtonItemReply,
				libraryFlightItemReply,
				libraryGeneralItemReply,
				libraryHighlightItemReply,
				libraryImageItemReply,
				libraryMealItemReply,
				libraryTextItemReply,
				libraryTransportItemReply,
			]),
		)
		.nullish(),
});
const overviewSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	subtitle: text.nullish(),
	headline: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	image: fileRefReply.nullish(),
});
const mapSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	headline: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	pins: z.array(mapPinReply).nullish(),
});
const inclusionExclusionListItemReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
});
const inclusionsExclusionsListReply = z.looseObject({
	items: z.array(inclusionExclusionListItemReply).nullish(),
});
const inclusionsExclusionsSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	subtitle: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	image: fileRefReply.nullish(),
	inclusions: inclusionsExclusionsListReply.nullish(),
	exclusions: inclusionsExclusionsListReply.nullish(),
});
const organizerDetailsSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	subtitle: text.nullish(),
	headline: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	image: fileRefReply.nullish(),
	show_about_organizer: flag.nullish(),
	show_customer_reviews: flag.nullish(),
});
const tripOptionsSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	subtitle: text.nullish(),
	headline: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	image: fileRefReply.nullish(),
});
const sectionLibraryEntryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	last_used_at: text.nullish(),
	data: z
		.union([
			libraryGeneralSectionReply,
			overviewSectionReply,
			mapSectionReply,
			inclusionsExclusionsSectionReply,
			organizerDetailsSectionReply,
			tripOptionsSectionReply,
		])
		.nullish(),
});
const itemLibraryEntryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	last_used_at: text.nullish(),
	data: z
		.union([
			libraryAccommodationItemReply,
			libraryActivityItemReply,
			libraryBookNowButtonItemReply,
			libraryFlightItemReply,
			libraryGeneralItemReply,
			libraryHighlightItemReply,
			libraryImageItemReply,
			libraryMealItemReply,
			libraryTextItemReply,
			libraryTransportItemReply,
		])
		.nullish(),
});
const paymentLinkSummaryReply = z.looseObject({
	uuid: text.nullish(),
	title: text.nullish(),
	external_id: text.nullish(),
	organizer_id: text.nullish(),
	creator_id: text.nullish(),
	owner_id: text.nullish(),
	checkout_url: text.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	currency: text.nullish(),
	participant_fees: text.nullish(),
	archived_at: text.nullish(),
	deactivated_at: text.nullish(),
	published_at: text.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const installmentReply = z.looseObject({
	amount: count.nullish(),
	days_before_departure: count.nullish(),
});
const destinationReply = z.looseObject({
	google_id: text.nullish(),
	title: text.nullish(),
	country: text.nullish(),
	longitude: count.nullish(),
	latitude: count.nullish(),
});
const tripSummaryReply = z.looseObject({
	uuid: text.nullish(),
	title: text.nullish(),
	url: text.nullish(),
	checkout_url: text.nullish(),
	editor: text.nullish(),
	external_id: text.nullish(),
	organizer_id: text.nullish(),
	creator_id: text.nullish(),
	owner_id: text.nullish(),
	currency: text.nullish(),
	min_people: count.nullish(),
	max_people: count.nullish(),
	visibility: text.nullish(),
	recurring: flag.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	length: count.nullish(),
	departures: z.array(text).nullish(),
	next_departure_date: text.nullish(),
	deactivated_at: text.nullish(),
	archived_at: text.nullish(),
	published_at: text.nullish(),
	destination: destinationReply.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const imageReply = z.looseObject({ id: text.nullish(), url: text.nullish() });
const installment2Reply = z.looseObject({
	amount: count.nullish(),
	days_before_departure: count.nullish(),
});
const paymentPlanReply = z.looseObject({
	allow_auto_payment: flag.nullish(),
	allow_partial_payment: flag.nullish(),
	auto_adjust_late_payments: flag.nullish(),
	installments: z.array(installment2Reply).nullish(),
});
const tripOptionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	quantity: count.nullish(),
	participants_per_package: count.nullish(),
	days_before_departure: count.nullish(),
	type: text.nullish(),
	payment_plan: paymentPlanReply.nullish(),
	images: z.array(imageReply).nullish(),
	library_trip_option: z.looseObject({ id: text.nullish() }).nullish(),
});
const carbonOffsetReply = z.looseObject({
	enabled: flag.nullish(),
	percentage: count.nullish(),
	participant_pays: flag.nullish(),
});
const contributionReply = z.looseObject({ enabled: flag.nullish() });
const waitListReply = z.looseObject({ enabled: flag.nullish() });
const customBrochureReply = z.looseObject({ enabled: flag.nullish() });
const esignatureReply = z.looseObject({
	enabled: flag.nullish(),
	mandatory: flag.nullish(),
	provider: text.nullish(),
	signer_type: text.nullish(),
	template_id: text.nullish(),
});
const paragraphReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
});
const includedItemReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
});
const excludedItemReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
});
const overviewReply = z.looseObject({
	id: text.nullish(),
	image_url: text.nullish(),
	title: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
});
const discountReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	amount: count.nullish(),
	type: text.nullish(),
	quantity: count.nullish(),
	duration_reference: text.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	start_offset_days: count.nullish(),
	end_offset_days: count.nullish(),
});
const priceAdjustmentReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	amount: count.nullish(),
	type: text.nullish(),
	price_change: text.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
});
const questionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	options: z.array(text).nullish(),
	question: text.nullish(),
	required: flag.nullish(),
	has_other: flag.nullish(),
});
const surveyReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	type: text.nullish(),
	due_at_reference: text.nullish(),
	due_at_relation: text.nullish(),
	due_at_days: count.nullish(),
	lock_at_reference: text.nullish(),
	lock_at_relation: text.nullish(),
	lock_at_days: count.nullish(),
	reminders_enabled: flag.nullish(),
	questions: z.array(questionReply).nullish(),
});
const imageReferenceReply = z.looseObject({
	provider: text.nullish(),
	handle: text.nullish(),
});
const transportItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	departure_location: locationObjectReply.nullish(),
	departure_date: text.nullish(),
	departure_time: text.nullish(),
	destination_location: locationObjectReply.nullish(),
	arrival_date: text.nullish(),
	arrival_time: text.nullish(),
	show_departure_date: flag.nullish(),
	show_arrival_date: flag.nullish(),
});
const textItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	description: text.nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
});
const mealItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	date: text.nullish(),
	time: text.nullish(),
	show_dates: flag.nullish(),
	website_url: text.nullish(),
	phone_number: text.nullish(),
	location: locationObjectReply.nullish(),
});
const imageItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
});
const highlightItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	highlight: highlightObjectReply.nullish(),
});
const generalItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
});
const flightItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	is_manually_entered: flag.nullish(),
	enable_flight_alerts: flag.nullish(),
	show_departure_date: flag.nullish(),
	show_arrival_date: flag.nullish(),
	legs: z.array(flightLegReply).nullish(),
});
const bookNowButtonItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	book_now_button: bookNowButtonObjectReply.nullish(),
});
const activityItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	date: text.nullish(),
	time: text.nullish(),
	show_dates: flag.nullish(),
	location: locationObjectReply.nullish(),
	duration: text.nullish(),
	website_url: text.nullish(),
	phone_number: text.nullish(),
});
const accommodationItemReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	description: text.nullish(),
	images: z.array(fileRefReply).nullish(),
	contents: z
		.array(
			z.union([
				videoContentReply,
				textContentReply,
				mapContentReply,
				linksContentReply,
				imagesContentReply,
				highlightContentReply,
				bookNowButtonContentReply,
				attachmentsContentReply,
			]),
		)
		.nullish(),
	hidden_from_traveler: flag.nullish(),
	check_in_date: text.nullish(),
	check_in_time: text.nullish(),
	check_out_date: text.nullish(),
	check_out_time: text.nullish(),
	show_check_in_date: flag.nullish(),
	show_check_out_date: flag.nullish(),
	duration: count.nullish(),
	room_type: text.nullish(),
	website_url: text.nullish(),
	phone_number: text.nullish(),
	location: locationObjectReply.nullish(),
});
const generalSectionReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	subtitle: text.nullish(),
	headline: text.nullish(),
	hidden_from_traveler: flag.nullish(),
	start_date: text.nullish(),
	end_date: text.nullish(),
	dated: flag.nullish(),
	image: fileRefReply.nullish(),
	items: z
		.array(
			z.union([
				transportItemReply,
				textItemReply,
				mealItemReply,
				imageItemReply,
				highlightItemReply,
				generalItemReply,
				flightItemReply,
				bookNowButtonItemReply,
				activityItemReply,
				accommodationItemReply,
			]),
		)
		.nullish(),
});
const itineraryCustomBrochureReply = z.looseObject({
	enabled: flag.nullish(),
	handle: text.nullish(),
	filename: text.nullish(),
});
const bannerReply = z.looseObject({
	title: text.nullish(),
	image: fileRefReply.nullish(),
});
const optionSummaryReply = z.looseObject({
	type: text.nullish(),
	option_id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
});
const quantityRulesReply = z.looseObject({
	min: count.nullish(),
	max: count.nullish(),
	increment: count.nullish(),
});
const optionAvailabilityReply = z.looseObject({
	type: text.nullish(),
	option_id: text.nullish(),
	name: text.nullish(),
	quantity_rules: quantityRulesReply.nullish(),
	status: text.nullish(),
	deadline_date: text.nullish(),
	available_count: count.nullish(),
});
const departureAvailabilityReply = z.looseObject({
	departure_date: text.nullish(),
	status: text.nullish(),
	available_count: count.nullish(),
	options: z.array(optionAvailabilityReply).nullish(),
});
const productAvailabilityReply = z.looseObject({
	product_id: text.nullish(),
	status: text.nullish(),
	waitlist_enabled: flag.nullish(),
	first_available_departure_date: text.nullish(),
	last_available_departure_date: text.nullish(),
	options: z.array(optionSummaryReply).nullish(),
	departures: z.array(departureAvailabilityReply).nullish(),
});
const pagination2Reply = z.looseObject({
	total_count: count.nullish(),
	page: count.nullish(),
	per_page: count.nullish(),
	has_next: flag.nullish(),
});
const v2EsignDocumentSummaryReply = z.looseObject({
	document_id: text.nullish(),
	signed_at: text.nullish(),
});
const v2Survey2Reply = z.looseObject({
	question_id: text.nullish(),
	question: text.nullish(),
	type: text.nullish(),
	answers: z.array(open).nullish(),
	files: z.array(open).nullish(),
});
const v2ParticipantReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	cancelled: flag.nullish(),
	survey: z.array(v2Survey2Reply).nullish(),
});
const v2Option2Reply = z.looseObject({
	id: text.nullish(),
	trip_option_id: text.nullish(),
	price: count.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	active_count: count.nullish(),
	cancelled_count: count.nullish(),
	discounted_amount: count.nullish(),
	deposit_amount: count.nullish(),
	has_deposit: flag.nullish(),
	participants: z.array(v2ParticipantReply).nullish(),
});
const v2DonationReply = z.looseObject({
	id: text.nullish(),
	price: count.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	active_count: count.nullish(),
	amount: count.nullish(),
});
const v2Installment2Reply = z.looseObject({
	type: text.nullish(),
	total: count.nullish(),
	previous_payment: count.nullish(),
	due: count.nullish(),
	paid: flag.nullish(),
	date: text.nullish(),
});
const v2OrderReply = z.looseObject({
	pending_amount: count.nullish(),
	paid_amount: count.nullish(),
	failed_amount: count.nullish(),
	disputed_amount: count.nullish(),
	cash_amount: count.nullish(),
	refunded_amount: count.nullish(),
	cash_refunded_amount: count.nullish(),
	adjusted_amount: count.nullish(),
	due_amount: count.nullish(),
	past_due_amount: count.nullish(),
	due_later_amount: count.nullish(),
	total_due_amount: count.nullish(),
	total_amount: count.nullish(),
	total_next_installment: count.nullish(),
	id: text.nullish(),
	rebooked_from_order_id: text.nullish(),
	trip_uuid: text.nullish(),
	buyer_id: text.nullish(),
	trip_length: count.nullish(),
	departure_date: text.nullish(),
	currency: text.nullish(),
	total_deposit_due: count.nullish(),
	overpaid_amount: count.nullish(),
	already_paid: count.nullish(),
	has_payment_plan: flag.nullish(),
	allow_auto_payment: flag.nullish(),
	allow_partial_payment: flag.nullish(),
	active_participants_count: count.nullish(),
	cancelled_participants_count: count.nullish(),
	created_at: text.nullish(),
	esign_document: v2EsignDocumentSummaryReply.nullish(),
	options: z.array(v2Option2Reply).nullish(),
	donations: z.array(v2DonationReply).nullish(),
	installments: z.array(v2Installment2Reply).nullish(),
});
const v2QuestionReply = z.looseObject({
	content: text.nullish(),
	created_at: text.nullish(),
});
const v2Trip2Reply = z.looseObject({ title: text.nullish() });
const v2LeadReply = z.looseObject({
	id: text.nullish(),
	trip_uuid: text.nullish(),
	email: text.nullish(),
	name: text.nullish(),
	phone: text.nullish(),
	organizer_id: text.nullish(),
	is_booked: flag.nullish(),
	questions: z.array(v2QuestionReply).nullish(),
	recent_requested_at: text.nullish(),
	lead_type: text.nullish(),
	trip: v2Trip2Reply.nullish(),
});
const v2PaginationReply = z.looseObject({
	total_count: count.nullish(),
	page: count.nullish(),
	per_page: count.nullish(),
	total_pages: count.nullish(),
	has_previous: flag.nullish(),
	has_next: flag.nullish(),
});
const v2BuyerReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	full_name: text.nullish(),
});
const v2OrderSummaryReply = z.looseObject({
	pending_amount: count.nullish(),
	paid_amount: count.nullish(),
	failed_amount: count.nullish(),
	disputed_amount: count.nullish(),
	cash_amount: count.nullish(),
	refunded_amount: count.nullish(),
	cash_refunded_amount: count.nullish(),
	adjusted_amount: count.nullish(),
	due_amount: count.nullish(),
	past_due_amount: count.nullish(),
	due_later_amount: count.nullish(),
	total_due_amount: count.nullish(),
	total_amount: count.nullish(),
	buyer_id: text.nullish(),
	departure_date: text.nullish(),
	active_count: count.nullish(),
	cancelled_count: count.nullish(),
	has_bookings_with_plan: flag.nullish(),
	has_bookings_without_plan: flag.nullish(),
	created_at: text.nullish(),
	trip_package_ids: z.array(text).nullish(),
	buyer: v2BuyerReply.nullish(),
});
const v2Pagination2Reply = z.looseObject({
	total_count: count.nullish(),
	page: count.nullish(),
	per_page: count.nullish(),
	total_pages: count.nullish(),
	has_previous: flag.nullish(),
	has_next: flag.nullish(),
});
const v2SupplierReply = z.looseObject({
	uuid: text.nullish(),
	supplier_id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	verified: flag.nullish(),
});
const v2Pagination4Reply = z.looseObject({
	total_count: count.nullish(),
	page: count.nullish(),
	per_page: count.nullish(),
	total_pages: count.nullish(),
	has_previous: flag.nullish(),
	has_next: flag.nullish(),
});
const v2Trip3Reply = z.looseObject({
	title: text.nullish(),
	all_year: flag.nullish(),
	recurring: flag.nullish(),
	end_date: text.nullish(),
	location: text.nullish(),
	start_date: text.nullish(),
	uuid: text.nullish(),
	trip_id: text.nullish(),
});
const v2Participant2Reply = z.looseObject({
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
});
const v2Package2Reply = z.looseObject({
	name: text.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	participants: z.array(v2Participant2Reply).nullish(),
});
const v2Buyer2Reply = z.looseObject({
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
});
const v2TransactionReply = z.looseObject({
	uuid: text.nullish(),
	user_id: text.nullish(),
	organizer_id: text.nullish(),
	vendor_id: text.nullish(),
	amount: count.nullish(),
	customer_facing_amount: count.nullish(),
	refunded_amount: count.nullish(),
	disputed_amount: count.nullish(),
	net_amount: count.nullish(),
	currency: text.nullish(),
	transfer_id: text.nullish(),
	bank_name: text.nullish(),
	brand: text.nullish(),
	last4: text.nullish(),
	beneficiary_name: text.nullish(),
	beneficiary_email: text.nullish(),
	payout_account_type: text.nullish(),
	status: text.nullish(),
	note: text.nullish(),
	description: text.nullish(),
	payment_method: text.nullish(),
	payment_id: text.nullish(),
	order_id: text.nullish(),
	rebooked_from_order_id: text.nullish(),
	trip: v2Trip3Reply.nullish(),
	rebooked_from_trip: v2Trip3Reply.nullish(),
	participants: z.array(v2Participant2Reply).nullish(),
	packages: z.array(v2Package2Reply).nullish(),
	discount_code: text.nullish(),
	buyer: v2Buyer2Reply.nullish(),
	type: text.nullish(),
	parent_uuid: text.nullish(),
	wetravel_fee: count.nullish(),
	organizer_card_fee: count.nullish(),
	customer_card_fee: count.nullish(),
	organizer_payout_fee: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	running_balance: count.nullish(),
	reference: text.nullish(),
});
const v2Pagination5Reply = z.looseObject({
	total_count: count.nullish(),
	page: count.nullish(),
	per_page: count.nullish(),
	total_pages: count.nullish(),
	has_previous: flag.nullish(),
	has_next: flag.nullish(),
});

export const wetravelEndpointInputSchemas = {
	'library.list': z.strictObject({
		query: z
			.string()
			.optional()
			.describe(
				'Full-text search. When present, entries are ordered by relevance and order_by is ignored.',
			),
		type: z
			.enum(['item', 'section'])
			.optional()
			.describe('Filter by entry type'),
		order_by: z
			.enum(['last_used_at', 'updated_at'])
			.optional()
			.describe('Sort order. Applied only when query is absent.'),
		page: z.number().int().optional().describe('Page number'),
		per_page: z
			.number()
			.int()
			.max(1000)
			.optional()
			.describe('Number of entries per page'),
	}),
	'library.create': z.strictObject({
		type: z.enum(['item', 'section']).describe('Entry type'),
		name: z
			.string()
			.describe('Entry name. Must be unique within your library.'),
		data: map.describe(
			'Content of the entry. Its fields depend on what it is: library.get shows them',
		),
	}),
	'paymentLinks.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of payment links per page'),
		page: z.number().int().min(1).optional().describe('Page number'),
		query: z
			.string()
			.optional()
			.describe('Query to search for payment links by title or external_id'),
		owner_id: id.optional().describe('Filter by owner ID'),
		archived: z.boolean().optional().describe('Filter by archived status'),
		deactivated: z
			.boolean()
			.optional()
			.describe('Filter by deactivated status'),
		currency: z.string().optional().describe('Filter by currency'),
		departure_date_gte: day
			.optional()
			.describe('Trips that start on or after this date'),
		departure_date_lte: day
			.optional()
			.describe('Trips that start on or before this date'),
		sort_by: z
			.enum(['date_created', 'departure_date', 'title'])
			.optional()
			.describe('Field to sort by'),
		sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Direction of sorting'),
	}),
	'paymentLinks.create': z.strictObject({
		title: z.string().describe('Title of the payment link'),
		external_id: id
			.optional()
			.describe(
				'This optional Trip Reference is set by you. It is not visible to your clients. It is only visible to you in your WeTravel dashboard and reporting. In v2, this field was named trip_id.',
			),
		owner_id: id
			.optional()
			.describe(
				'User ID of the team member account you want to assign ownership to.',
			),
		start_date: day.describe(
			'Start date of the payment link (ISO 8601 YYYY-MM-DD), e.g. “2026-05-07”',
		),
		end_date: day.describe(
			'End date of the payment link (ISO 8601 YYYY-MM-DD), e.g. “2026-05-14”',
		),
		currency: z
			.string()
			.describe('Currency code for the payment link (ISO 4217).'),
		participant_fees: z
			.enum(['none', 'credit_card', 'service', 'all'])
			.describe(
				'Allows you to choose how the payment fees are handled. The available options are: “credit_card” - Bank account payments are free for the participant, but if they choose to pay by credit card, a card fee is added to the price “service” - Service fees are paid by the participant. Payment method fees are covered by the organizer. “all” - all fees are paid by the participant “none” - all fees are paid by the organizer',
			),
		package: z
			.strictObject({
				price: z
					.number()
					.int()
					.min(1)
					.max(1000000000)
					.describe(
						'Price of the package. In the smallest unit, such as cents.',
					),
				deposit: z
					.number()
					.int()
					.min(0)
					.max(1000000000)
					.optional()
					.describe(
						'Deposit amount for the package. Only applied when payment_plan is provided; if payment_plan is omitted, deposit is ignored and not persisted. In the smallest unit, such as cents.',
					),
				days_before_departure: z
					.number()
					.int()
					.min(-545)
					.max(900)
					.optional()
					.describe(
						'Whether this trip has a booking deadline. The deadline is defined in relation to the trip start date. E.g. if this setting is set to “5” and the trip starts on January 15, then the booking deadline will be January 10.',
					),
				payment_plan: z
					.strictObject({
						allow_auto_payment: z.boolean().optional(),
						allow_partial_payment: z.boolean().optional(),
						auto_adjust_late_payments: z.boolean().optional(),
						installments: z
							.array(
								z.strictObject({
									amount: z.number().int().min(1).max(1000000000),
									days_before_departure: z.number().int().min(-545).max(900),
								}),
							)
							.max(24),
					})
					.optional()
					.describe('Payment plan for the package'),
			})
			.describe('Package information'),
	}),
	'trips.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of trips per page'),
		page: z.number().int().min(1).optional().describe('Page number'),
		query: z
			.string()
			.optional()
			.describe('Query to search for trips by title or external_id'),
		owner_id: id.optional().describe('Filter by owner ID'),
		archived: z.boolean().optional().describe('Filter by archived status'),
		deactivated: z
			.boolean()
			.optional()
			.describe('Filter by deactivated status'),
		currency: z.string().optional().describe('Filter by currency'),
		departure_date_gte: day
			.optional()
			.describe('Trips that start on or after this date'),
		departure_date_lte: day
			.optional()
			.describe('Trips that start on or before this date'),
		recurring: z.boolean().optional().describe('Filter by recurring status'),
		visibility: z
			.enum(['public', 'private'])
			.optional()
			.describe('Filter by visibility'),
		sort_by: z
			.enum(['date_created', 'departure_date', 'title'])
			.optional()
			.describe('Field to sort by'),
		sort_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Direction of sorting'),
	}),
	'trips.create': z
		.strictObject({
			title: z.string().describe('Title of the trip'),
			description: z
				.string()
				.describe(
					'Description of the trip. In v2, publishing required a first paragraph; in v3, this requirement is replaced by the description field.',
				),
			editor: z
				.enum(['basic', 'advanced'])
				.optional()
				.describe(
					'Set to advanced to author this trip in the itinerary editor. Only valid on multiday trips. Omit to create the trip with the classic (basic) editor.',
				),
			external_id: id
				.optional()
				.describe(
					'Optional trip reference set by you. Not visible to participants; only visible in your WeTravel dashboard and reporting. In v2, this field was named trip_id.',
				),
			owner_id: id
				.optional()
				.describe(
					'User ID of the team member account you want to assign ownership to.',
				),
			currency: z.string().describe('Currency code for the trip (ISO 4217).'),
			start_date: day
				.optional()
				.describe(
					'Trip start date (ISO 8601 YYYY-MM-DD). Required when recurring is false.',
				),
			end_date: day
				.optional()
				.describe(
					'Trip end date (ISO 8601 YYYY-MM-DD). Required when recurring is false.',
				),
			length: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Trip duration in days. Required when recurring is true.'),
			min_people: z
				.number()
				.int()
				.min(1)
				.max(9999)
				.describe('Minimum number of participants required'),
			max_people: z
				.number()
				.int()
				.min(1)
				.max(9999)
				.describe('Maximum number of participants allowed'),
			visibility: z
				.enum(['public', 'private'])
				.describe(
					'Controls whether the trip is publicly accessible or only visible to the organizer.',
				),
			participants_visibility: z
				.enum(['me', 'everyone', 'participants'])
				.optional()
				.describe(
					'Controls who can see the list of booked participants on the trip page.',
				),
			welcome_message: z
				.string()
				.optional()
				.describe(
					'Optional message that appears in both the booking confirmation email and the payment confirmation page shown to participants.',
				),
			participant_fees: z
				.enum(['none', 'credit_card', 'service', 'all'])
				.describe(
					'This setting allows you to choose how the payment fees are handled. The options are: "credit_card" - Bank account payments are free to the participant, but if they choose to pay by credit card, a card fee is added to the price "all" - all fees are paid by the participant "service" - Service fees are paid by the participant. Payment method fees are covered by the organizer. "none" - all fees are paid by the organizer',
				),
			recurring: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the trip repeats on multiple dates instead of fixed start/end dates.',
				),
			images: z
				.array(createImageInput)
				.describe('Publicly accessible images displayed on the trip page.'),
			destination: createDestinationInput.describe(
				'Trip destination information (e.g., city, country, coordinates).',
			),
			trip_options: z
				.array(createTripOptionInput)
				.describe(
					'List of bookable trip packages or add-ons. Must include at least one package.',
				),
			carbon_offset: createCarbonOffsetInput
				.optional()
				.describe(
					'Configuration for offering a carbon offset contribution on a trip.',
				),
			contribution: createContributionInput
				.optional()
				.describe(
					'Whether the participant is allowed to create a contribution / fundraising page after booking this trip.',
				),
			waitlist: createWaitListInput
				.optional()
				.describe(
					'Whether the trip has a waitlist or not in case it’s sold out.',
				),
			custom_brochure: createCustomBrochureInput
				.optional()
				.describe(
					'Controls whether the trip displays a custom brochure and which brochure asset should be used.',
				),
			esignature: createEsignatureInput
				.optional()
				.describe(
					'Configuration for electronic signatures on a trip, including provider, signer requirements, and template settings.',
				),
			paragraphs: z
				.array(createParagraphInput)
				.optional()
				.describe('List of paragraphs displayed on the trip page.'),
			included_items: z
				.array(createIncludedItemInput)
				.optional()
				.describe(
					'Items or services included in the trip price (e.g., meals, activities).',
				),
			excluded_items: z
				.array(createExcludedItemInput)
				.optional()
				.describe(
					'Items or services excluded from the trip price (e.g., flights, insurance).',
				),
			overviews: z
				.array(createOverviewInput)
				.optional()
				.describe(
					'High-level daily or sectional itinerary elements (e.g., Day 1, Day 2).',
				),
			discounts: z
				.array(createDiscountInput)
				.optional()
				.describe(
					'Discount rules applied to the trip, such as early-bird or volume discounts.',
				),
			departures: z
				.array(day)
				.optional()
				.describe(
					'List of trip start dates (ISO 8601 YYYY-MM-DD) for recurring trips. Required when recurring is true. Ignored when recurring is false.',
				),
			price_adjustments: z
				.array(createPriceAdjustmentInput)
				.optional()
				.describe(
					'Price changes applied to the trip within a specific date range (increase or decrease).',
				),
			surveys: z
				.array(createSurveyInput)
				.optional()
				.describe(
					'Surveys participants may be required to complete (at checkout or after booking), with due/lock scheduling.',
				),
		})
		.refine(
			(value) =>
				value.recurring
					? value.length !== undefined && value.departures?.length
					: value.start_date !== undefined && value.end_date !== undefined,
			'Give start_date and end_date, or for a recurring trip length and departures',
		),
	'library.get': z.strictObject({ id: segment.describe('Library entry id') }),
	'library.update': z
		.strictObject({
			id: segment.describe('Library entry id'),
			name: z
				.string()
				.optional()
				.describe('New entry name. Must be unique within your library.'),
			data: map
				.optional()
				.describe(
					'Content of the entry. Its fields depend on what it is: library.get shows them. It replaces the whole content',
				),
		})
		.refine(
			(value) => value.name !== undefined || value.data !== undefined,
			'Give name, data or both',
		),
	'library.delete': z.strictObject({
		id: segment.describe('Library entry id'),
	}),
	'paymentLinks.get': z.strictObject({
		uuid: segment.describe('Payment link uuid'),
	}),
	'paymentLinks.update': z.strictObject({
		uuid: segment.describe('Payment link uuid'),
		owner_id: id
			.optional()
			.describe(
				'User ID of the team member account you want to assign ownership to.',
			),
		title: z.string().optional().describe('Title of the payment link'),
		external_id: id
			.optional()
			.describe(
				'This optional Trip Reference is set by you. It is not visible to your clients. It is only visible to you in your WeTravel dashboard and reporting. In v2, this field was named trip_id.',
			),
		start_date: day
			.optional()
			.describe(
				'Start date of the payment link (ISO 8601 YYYY-MM-DD), e.g. “2026-05-07”',
			),
		end_date: day
			.optional()
			.describe(
				'End date of the payment link (ISO 8601 YYYY-MM-DD), e.g. “2026-05-14”',
			),
		currency: z
			.string()
			.optional()
			.describe('Currency code for the payment link (ISO 4217).'),
		participant_fees: z
			.enum(['none', 'credit_card', 'service', 'all'])
			.optional()
			.describe(
				'Allows you to choose how the payment fees are handled. The available options are: “credit_card” - Bank account payments are free for the participant, but if they choose to pay by credit card, a card fee is added to the price “service” - Service fees are paid by the participant. Payment method fees are covered by the organizer. “all” - all fees are paid by the participant “none” - all fees are paid by the organizer',
			),
		package: z
			.strictObject({
				price: z
					.number()
					.int()
					.min(1)
					.max(1000000000)
					.optional()
					.describe(
						'Price of the package. In the smallest unit, such as cents.',
					),
				deposit: z
					.number()
					.int()
					.min(0)
					.max(1000000000)
					.optional()
					.describe(
						'Deposit amount for the package. Only applied when payment_plan is provided; if payment_plan is omitted, deposit is ignored and not persisted. In the smallest unit, such as cents.',
					),
				days_before_departure: z
					.number()
					.int()
					.min(-545)
					.max(900)
					.optional()
					.describe(
						'Whether this trip has a booking deadline. The deadline is defined in relation to the trip start date. E.g. if this setting is set to “5” and the trip starts on January 15, then the booking deadline will be January 10.',
					),
				payment_plan: z
					.strictObject({
						allow_auto_payment: z.boolean().optional(),
						allow_partial_payment: z.boolean().optional(),
						auto_adjust_late_payments: z.boolean().optional(),
						installments: z
							.array(
								z.strictObject({
									amount: z.number().int().min(1).max(1000000000),
									days_before_departure: z.number().int().min(-545).max(900),
								}),
							)
							.max(24),
					})
					.optional()
					.describe('Payment plan for the package'),
			})
			.optional()
			.describe('Package information'),
	}),
	'paymentLinks.delete': z.strictObject({
		uuid: segment.describe('Payment link uuid'),
	}),
	'trips.get': z.strictObject({ uuid: segment.describe('Trip uuid') }),
	'trips.update': z.strictObject({
		uuid: segment.describe('Trip uuid'),
		owner_id: id
			.optional()
			.describe(
				'User ID of the team member account you want to assign ownership to.',
			),
		title: z.string().optional().describe('Title of the trip'),
		description: z
			.string()
			.optional()
			.describe(
				'Description of the trip. In v2, publishing required a first paragraph; in v3, this requirement is replaced by the description field.',
			),
		editor: z
			.enum(['basic', 'advanced'])
			.optional()
			.describe(
				'Set to advanced to author this trip in the itinerary editor. basic is accepted only while the trip still uses the classic editor, because the advanced editor cannot be switched off once enabled. Omit to leave the current editor unchanged.',
			),
		external_id: id
			.optional()
			.describe(
				'Optional trip reference set by you. Not visible to participants; only visible in your WeTravel dashboard and reporting. In v2, this field was named trip_id.',
			),
		currency: z
			.string()
			.optional()
			.describe('Currency code for the trip (ISO 4217).'),
		start_date: day
			.optional()
			.describe(
				'Trip start date (ISO 8601 YYYY-MM-DD). Required when recurring is false.',
			),
		end_date: day
			.optional()
			.describe(
				'Trip end date (ISO 8601 YYYY-MM-DD). Required when recurring is false.',
			),
		length: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Trip duration in days. Required when recurring is true.'),
		min_people: z
			.number()
			.int()
			.min(1)
			.max(9999)
			.optional()
			.describe('Minimum number of participants required'),
		max_people: z
			.number()
			.int()
			.min(1)
			.max(9999)
			.optional()
			.describe('Maximum number of participants allowed'),
		visibility: z
			.enum(['public', 'private'])
			.optional()
			.describe(
				'Controls whether the trip is publicly accessible or only visible to the organizer.',
			),
		participants_visibility: z
			.enum(['me', 'everyone', 'participants'])
			.optional()
			.describe(
				'Controls who can see the list of booked participants on the trip page.',
			),
		welcome_message: z
			.string()
			.optional()
			.describe(
				'Optional message that appears in both the booking confirmation email and the payment confirmation page shown to participants.',
			),
		participant_fees: z
			.enum(['none', 'credit_card', 'service', 'all'])
			.optional()
			.describe(
				'This setting allows you to choose how the payment fees are handled. The options are: "credit_card" - Bank account payments are free to the participant, but if they choose to pay by credit card, a card fee is added to the price "all" - all fees are paid by the participant "service" - Service fees are paid by the participant. Payment method fees are covered by the organizer. "none" - all fees are paid by the organizer',
			),
		recurring: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether the trip repeats on multiple dates instead of fixed start/end dates.',
			),
		images: z
			.array(updateImageInput)
			.optional()
			.describe('Publicly accessible images displayed on the trip page.'),
		destination: updateDestinationInput
			.optional()
			.describe(
				'Trip destination information (e.g., city, country, coordinates).',
			),
		trip_options: z
			.array(updateTripOptionInput)
			.optional()
			.describe('List of bookable trip packages or add-ons.'),
		carbon_offset: updateCarbonOffsetInput
			.optional()
			.describe(
				'Configuration for offering a carbon offset contribution on a trip.',
			),
		contribution: updateContributionInput
			.optional()
			.describe(
				'Whether the participant is allowed to create a contribution / fundraising page after booking this trip.',
			),
		waitlist: updateWaitListInput
			.optional()
			.describe(
				'Whether the trip has a waitlist or not in case it’s sold out.',
			),
		custom_brochure: updateCustomBrochureInput
			.optional()
			.describe(
				'Controls whether the trip displays a custom brochure and which brochure asset should be used.',
			),
		esignature: updateEsignatureInput
			.optional()
			.describe(
				'Configuration for electronic signatures on a trip, including provider, signer requirements, and template settings.',
			),
		paragraphs: z
			.array(updateParagraphInput)
			.optional()
			.describe('List of paragraphs displayed on the trip page.'),
		included_items: z
			.array(updateIncludedItemInput)
			.optional()
			.describe(
				'Items or services included in the trip price (e.g., meals, activities).',
			),
		excluded_items: z
			.array(updateExcludedItemInput)
			.optional()
			.describe(
				'Items or services excluded from the trip price (e.g., flights, insurance).',
			),
		overviews: z
			.array(updateOverviewInput)
			.optional()
			.describe(
				'High-level daily or sectional itinerary elements (e.g., Day 1, Day 2).',
			),
		discounts: z
			.array(updateDiscountInput)
			.optional()
			.describe(
				'Discount rules applied to the trip, such as early-bird or volume discounts.',
			),
		departures: z
			.array(day)
			.optional()
			.describe(
				'List of trip start dates (ISO 8601 YYYY-MM-DD) for recurring trips. Ignored when recurring is false.',
			),
		price_adjustments: z
			.array(updatePriceAdjustmentInput)
			.optional()
			.describe(
				'Price changes applied to the trip within a specific date range (increase or decrease).',
			),
		surveys: z
			.array(updateSurveyInput)
			.optional()
			.describe(
				'Surveys participants may be required to complete (at checkout or after booking), with due/lock scheduling.',
			),
	}),
	'trips.delete': z.strictObject({ uuid: segment.describe('Trip uuid') }),
	'images.getUpload': z.strictObject({
		job_id: segment.describe('Image upload job id'),
	}),
	'itineraries.get': z.strictObject({ uuid: segment.describe('Trip uuid') }),
	'itineraries.update': z.strictObject({
		uuid: segment.describe('Trip uuid'),
		sections: z
			.array(section)
			.nullish()
			.describe('All sections. They replace the ones that are there'),
		logo: fileRefInput
			.nullable()
			.optional()
			.describe("Logo shown in the itinerary's header."),
		custom_brochure: itineraryCustomBrochureInput
			.nullish()
			.describe('Custom PDF brochure for this itinerary.'),
		hide_dated_sections: z
			.boolean()
			.nullish()
			.describe(
				"Whether Smart Dates' auto-generated dated sections are hidden from display. false enables Smart Dates for this itinerary.",
			),
		pdf_download_mode: z
			.enum(['direct', 'disabled', 'email_required'])
			.nullish()
			.describe(
				'Whether and how participants can download a PDF of the itinerary.',
			),
		banner: bannerInput
			.nullable()
			.optional()
			.describe('Portrait-layout banner overrides.'),
		id: readOnly.describe('Read only: it is not sent'),
		title: readOnly.describe('Read only: it is not sent'),
		updated_at: readOnly.describe('Read only: it is not sent'),
		organizer_id: readOnly.describe('Read only: it is not sent'),
		allow_search_engine_indexing: readOnly.describe(
			'Read only: it is not sent',
		),
	}),
	'availability.list': z
		.strictObject({
			product_ids: z
				.array(id)
				.min(1)
				.max(100)
				.describe(
					"The products to check, 1 to 100. A product id is the trip's or payment link's uuid. Repeat the parameter once for each id: product_ids[]=4255559840&product_ids[]=4255559911.",
				),
			departure_date_gte: day.describe(
				'The first day of your range, as YYYY-MM-DD. Dates that are over still come back, with status past.',
			),
			departure_date_lte: day.describe(
				'The last day of your range, as YYYY-MM-DD. On or after departure_date[gte], and at most 99 days after it. For one day, send the same date in both.',
			),
			page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Which page of products to return, 1 to 100.'),
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('How many products to put on each page, 1 to 100.'),
		})
		.refine(
			(value) => value.departure_date_gte <= value.departure_date_lte,
			'departure_date_lte is before departure_date_gte',
		)
		.refine(
			(value) =>
				Date.parse(value.departure_date_lte) -
					Date.parse(value.departure_date_gte) <=
				99 * 86_400_000,
			'Give at most 100 days',
		),
	'images.upload': z.strictObject({
		file: FileInputSchema.describe(
			'Image file to upload. Allowed types: image/jpeg, image/png, image/gif, image/webp, image/heic, image/heif, image/avif (SVG is not allowed). Maximum size 10 MB.',
		),
	}),
	'images.uploadFromUrl': z.strictObject({
		url: z
			.string()
			.describe(
				'Publicly reachable http(s) URL that Filestack will fetch the image from. The fetch happens in the background, so make sure the URL stays valid and accessible for at least 1 hour after you submit it: a link that expires or requires authentication before then will cause the upload to fail.',
			),
	}),
	'bookings.setPaymentPlan': z.strictObject({
		order_id: segment.describe('Order id'),
		payment_plan: z.strictObject({
			installments: z
				.array(
					z.strictObject({
						amount: z.number().int(),
						type: z.enum(['deposit', 'due_at_booking', 'installment']),
						days_before_departure: z.number().int(),
					}),
				)
				.min(1)
				.describe('Every installment of the plan'),
			allow_partial_payment: z
				.boolean()
				.describe('Allow participants to make partial payments'),
			enable_auto_payment: z
				.boolean()
				.describe(
					'true charges the default payment method of the participant by itself when an installment is due',
				),
		}),
		notification_message: z
			.string()
			.optional()
			.describe('Message to be sent to the participant'),
	}),
	'bookings.setPaymentPlans': z.strictObject({
		batches: z
			.array(
				z.strictObject({
					order_id: id,
					payment_plan: z.strictObject({
						installments: z
							.array(
								z.strictObject({
									amount: z.number().int(),
									type: z.enum(['deposit', 'due_at_booking', 'installment']),
									days_before_departure: z.number().int(),
								}),
							)
							.min(1),
						allow_partial_payment: z.boolean(),
						enable_auto_payment: z.boolean(),
					}),
					notification_message: z.string().optional(),
				}),
			)
			.min(1),
	}),
	'leads.get': z.strictObject({
		id: segment.describe('The unique global ID of the lead'),
	}),
	'leads.list': z.strictObject({
		trip_uuids: z.array(z.string()).min(1).optional().describe('Trip UUIDs'),
		is_booked: z.boolean().optional().describe('Whether lead is booked or not'),
		sort_by: z
			.enum(['email', 'recent_requested_at'])
			.optional()
			.describe('Field name to sort by'),
		sort_dir: z
			.enum(['desc', 'asc'])
			.optional()
			.describe('Direction of sorting'),
		lead_type: z.string().optional().describe('Type of the leads'),
		before: day.optional().describe('Recent request before date'),
		after: day.optional().describe('Recent request after date'),
		page: z.number().int().optional().describe('Page number'),
		per_page: z
			.literal([25, 50, 100])
			.optional()
			.describe('Leads on a page: 25, 50 or 100'),
	}),
	'bookings.get': z.strictObject({
		trip_uuid: segment.describe('Trip uuid'),
		order_id: segment.describe('Order id'),
	}),
	'bookings.list': z.strictObject({
		trip_uuid: segment.describe('Trip uuid'),
		page: z.number().int().optional().describe('Page Number'),
	}),
	'bookings.listByBuyer': z.strictObject({
		trip_uuid: segment.describe('Trip uuid'),
		buyer_id: segment.describe('Id of the buyer'),
		departure_date: day.optional().describe('Departure date'),
	}),
	'suppliers.get': z.strictObject({
		supplier_id: segment.describe('Supplier ID'),
	}),
	'suppliers.list': z.strictObject({
		page: z.number().int().optional().describe('Page Number'),
		per_page: z.number().int().optional().describe('Suppliers per page'),
	}),
	'transactions.get': z.strictObject({
		uuid: segment.describe('Transaction uuid'),
	}),
	'transactions.list': z.strictObject({
		page: z.number().int().optional().describe('Page number'),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Transactions per page, max. 1000'),
		filters: z
			.strictObject({
				trip_uuids: z.array(z.string()).min(1).optional(),
				order_id: id.optional().describe('The order ID'),
				currency: z
					.enum([
						'usd',
						'eur',
						'cad',
						'zar',
						'gbp',
						'aud',
						'nzd',
						'chf',
						'sek',
						'nok',
						'dkk',
						'pln',
						'hkd',
						'mxn',
					])
					.optional()
					.describe('The currency of the transaction'),
				transaction_type: z
					.enum([
						'payment',
						'refund',
						'dispute',
						'transfer',
						'payout',
						'instant_payout',
						'wire',
						'card_transfer',
						'adjustment',
						'top_up',
					])
					.optional()
					.describe('The type of the transaction'),
			})
			.optional()
			.describe('Filters out transactions'),
	}),
	'bookings.setCustomPrice': z.strictObject({
		order_id: segment.describe('Order id'),
		option_id: id.describe(
			'Id of the option: options[].id in bookings.get, not trip_option_id',
		),
		price: z
			.number()
			.int()
			.describe(
				'New price of the option. WeTravel does not say which unit it has: use the unit of the prices in bookings.get',
			),
		notification_message: z
			.string()
			.optional()
			.describe('Message to be sent to the participant'),
	}),
	'bookings.setCustomPrices': z.strictObject({
		batches: z
			.array(
				z.strictObject({
					order_id: id,
					option_id: id,
					price: z.number().int(),
					notification_message: z.string().optional(),
				}),
			)
			.min(1),
	}),
};

export const wetravelEndpointOutputSchemas = {
	'library.list': z.looseObject({
		data: z.array(
			z.union([
				sectionLibraryEntryListItemReply,
				itemLibraryEntryListItemReply,
			]),
		),
		pagination: paginationReply.nullish(),
	}),
	'library.create': z.union([sectionLibraryEntryReply, itemLibraryEntryReply]),
	'paymentLinks.list': z.looseObject({
		data: z.array(paymentLinkSummaryReply),
		pagination: paginationReply.nullish(),
	}),
	'paymentLinks.create': z.looseObject({
		uuid: text,
		title: text.nullish(),
		external_id: text.nullish(),
		organizer_id: text.nullish(),
		creator_id: text.nullish(),
		owner_id: text.nullish(),
		checkout_url: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		currency: text.nullish(),
		participant_fees: text.nullish(),
		archived_at: text.nullish(),
		deactivated_at: text.nullish(),
		published_at: text.nullish(),
		package: z
			.looseObject({
				price: count.nullish(),
				deposit: count.nullish(),
				days_before_departure: count.nullish(),
				payment_plan: z
					.looseObject({
						allow_auto_payment: flag.nullish(),
						allow_partial_payment: flag.nullish(),
						auto_adjust_late_payments: flag.nullish(),
						installments: z.array(installmentReply).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		owner: z
			.looseObject({
				id: text.nullish(),
				full_name: text.nullish(),
				avatar_url: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'trips.list': z.looseObject({
		data: z.array(tripSummaryReply),
		pagination: paginationReply.nullish(),
	}),
	'trips.create': z.looseObject({
		uuid: text,
		title: text.nullish(),
		url: text.nullish(),
		checkout_url: text.nullish(),
		description: text.nullish(),
		editor: text.nullish(),
		external_id: text.nullish(),
		currency: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		length: count.nullish(),
		min_people: count.nullish(),
		max_people: count.nullish(),
		visibility: text.nullish(),
		participants_visibility: text.nullish(),
		welcome_message: text.nullish(),
		participant_fees: text.nullish(),
		recurring: flag.nullish(),
		images: z.array(imageReply).nullish(),
		destination: destinationReply.nullish(),
		trip_options: z.array(tripOptionReply).nullish(),
		carbon_offset: carbonOffsetReply.nullish(),
		contribution: contributionReply.nullish(),
		waitlist: waitListReply.nullish(),
		custom_brochure: customBrochureReply.nullish(),
		esignature: esignatureReply.nullish(),
		paragraphs: z.array(paragraphReply).nullish(),
		included_items: z.array(includedItemReply).nullish(),
		excluded_items: z.array(excludedItemReply).nullish(),
		overviews: z.array(overviewReply).nullish(),
		discounts: z.array(discountReply).nullish(),
		departures: z.array(text).nullish(),
		next_departure_date: text.nullish(),
		overall_end_date: text.nullish(),
		price_adjustments: z.array(priceAdjustmentReply).nullish(),
		surveys: z.array(surveyReply).nullish(),
		organizer_id: text.nullish(),
		creator_id: text.nullish(),
		owner_id: text.nullish(),
		deactivated_at: text.nullish(),
		archived_at: text.nullish(),
		published_at: text.nullish(),
		overviews_enabled: flag.nullish(),
		discounts_enabled: flag.nullish(),
		options_enabled: flag.nullish(),
		status: text.nullish(),
		owner: z
			.looseObject({
				id: text.nullish(),
				full_name: text.nullish(),
				avatar_url: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'library.get': z.union([sectionLibraryEntryReply, itemLibraryEntryReply]),
	'library.update': z.union([sectionLibraryEntryReply, itemLibraryEntryReply]),
	'library.delete': z.null(),
	'paymentLinks.get': z.looseObject({
		uuid: text,
		title: text.nullish(),
		external_id: text.nullish(),
		organizer_id: text.nullish(),
		creator_id: text.nullish(),
		owner_id: text.nullish(),
		checkout_url: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		currency: text.nullish(),
		participant_fees: text.nullish(),
		archived_at: text.nullish(),
		deactivated_at: text.nullish(),
		published_at: text.nullish(),
		package: z
			.looseObject({
				price: count.nullish(),
				deposit: count.nullish(),
				days_before_departure: count.nullish(),
				payment_plan: z
					.looseObject({
						allow_auto_payment: flag.nullish(),
						allow_partial_payment: flag.nullish(),
						auto_adjust_late_payments: flag.nullish(),
						installments: z.array(installmentReply).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		owner: z
			.looseObject({
				id: text.nullish(),
				full_name: text.nullish(),
				avatar_url: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'paymentLinks.update': z.looseObject({
		uuid: text,
		title: text.nullish(),
		external_id: text.nullish(),
		organizer_id: text.nullish(),
		creator_id: text.nullish(),
		owner_id: text.nullish(),
		checkout_url: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		currency: text.nullish(),
		participant_fees: text.nullish(),
		archived_at: text.nullish(),
		deactivated_at: text.nullish(),
		published_at: text.nullish(),
		package: z
			.looseObject({
				price: count.nullish(),
				deposit: count.nullish(),
				days_before_departure: count.nullish(),
				payment_plan: z
					.looseObject({
						allow_auto_payment: flag.nullish(),
						allow_partial_payment: flag.nullish(),
						auto_adjust_late_payments: flag.nullish(),
						installments: z.array(installmentReply).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		owner: z
			.looseObject({
				id: text.nullish(),
				full_name: text.nullish(),
				avatar_url: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'paymentLinks.delete': z.null(),
	'trips.get': z.looseObject({
		uuid: text,
		title: text.nullish(),
		url: text.nullish(),
		checkout_url: text.nullish(),
		description: text.nullish(),
		editor: text.nullish(),
		external_id: text.nullish(),
		currency: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		length: count.nullish(),
		min_people: count.nullish(),
		max_people: count.nullish(),
		visibility: text.nullish(),
		participants_visibility: text.nullish(),
		welcome_message: text.nullish(),
		participant_fees: text.nullish(),
		recurring: flag.nullish(),
		images: z.array(imageReply).nullish(),
		destination: destinationReply.nullish(),
		trip_options: z.array(tripOptionReply).nullish(),
		carbon_offset: carbonOffsetReply.nullish(),
		contribution: contributionReply.nullish(),
		waitlist: waitListReply.nullish(),
		custom_brochure: customBrochureReply.nullish(),
		esignature: esignatureReply.nullish(),
		paragraphs: z.array(paragraphReply).nullish(),
		included_items: z.array(includedItemReply).nullish(),
		excluded_items: z.array(excludedItemReply).nullish(),
		overviews: z.array(overviewReply).nullish(),
		discounts: z.array(discountReply).nullish(),
		departures: z.array(text).nullish(),
		next_departure_date: text.nullish(),
		overall_end_date: text.nullish(),
		price_adjustments: z.array(priceAdjustmentReply).nullish(),
		surveys: z.array(surveyReply).nullish(),
		organizer_id: text.nullish(),
		creator_id: text.nullish(),
		owner_id: text.nullish(),
		deactivated_at: text.nullish(),
		archived_at: text.nullish(),
		published_at: text.nullish(),
		overviews_enabled: flag.nullish(),
		discounts_enabled: flag.nullish(),
		options_enabled: flag.nullish(),
		status: text.nullish(),
		owner: z
			.looseObject({
				id: text.nullish(),
				full_name: text.nullish(),
				avatar_url: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'trips.update': z.looseObject({
		uuid: text,
		title: text.nullish(),
		url: text.nullish(),
		checkout_url: text.nullish(),
		description: text.nullish(),
		editor: text.nullish(),
		external_id: text.nullish(),
		currency: text.nullish(),
		start_date: text.nullish(),
		end_date: text.nullish(),
		length: count.nullish(),
		min_people: count.nullish(),
		max_people: count.nullish(),
		visibility: text.nullish(),
		participants_visibility: text.nullish(),
		welcome_message: text.nullish(),
		participant_fees: text.nullish(),
		recurring: flag.nullish(),
		images: z.array(imageReply).nullish(),
		destination: destinationReply.nullish(),
		trip_options: z.array(tripOptionReply).nullish(),
		carbon_offset: carbonOffsetReply.nullish(),
		contribution: contributionReply.nullish(),
		waitlist: waitListReply.nullish(),
		custom_brochure: customBrochureReply.nullish(),
		esignature: esignatureReply.nullish(),
		paragraphs: z.array(paragraphReply).nullish(),
		included_items: z.array(includedItemReply).nullish(),
		excluded_items: z.array(excludedItemReply).nullish(),
		overviews: z.array(overviewReply).nullish(),
		discounts: z.array(discountReply).nullish(),
		departures: z.array(text).nullish(),
		next_departure_date: text.nullish(),
		overall_end_date: text.nullish(),
		price_adjustments: z.array(priceAdjustmentReply).nullish(),
		surveys: z.array(surveyReply).nullish(),
		organizer_id: text.nullish(),
		creator_id: text.nullish(),
		owner_id: text.nullish(),
		deactivated_at: text.nullish(),
		archived_at: text.nullish(),
		published_at: text.nullish(),
		overviews_enabled: flag.nullish(),
		discounts_enabled: flag.nullish(),
		options_enabled: flag.nullish(),
		status: text.nullish(),
		owner: z
			.looseObject({
				id: text.nullish(),
				full_name: text.nullish(),
				avatar_url: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'trips.delete': z.null(),
	'images.getUpload': z.looseObject({
		job_id: text,
		status: text.nullish(),
		image: imageReferenceReply.nullish(),
		error: text.nullish(),
	}),
	'itineraries.get': z.looseObject({
		id: text,
		title: text.nullish(),
		updated_at: text.nullish(),
		sections: z
			.array(
				z.union([
					generalSectionReply,
					overviewSectionReply,
					mapSectionReply,
					inclusionsExclusionsSectionReply,
					organizerDetailsSectionReply,
					tripOptionsSectionReply,
				]),
			)
			.nullish(),
		logo: fileRefReply.nullish(),
		custom_brochure: itineraryCustomBrochureReply.nullish(),
		organizer_id: text.nullish(),
		allow_search_engine_indexing: flag.nullish(),
		hide_dated_sections: flag.nullish(),
		pdf_download_mode: text.nullish(),
		banner: bannerReply.nullish(),
	}),
	'itineraries.update': z.looseObject({
		id: text,
		title: text.nullish(),
		updated_at: text.nullish(),
		sections: z
			.array(
				z.union([
					generalSectionReply,
					overviewSectionReply,
					mapSectionReply,
					inclusionsExclusionsSectionReply,
					organizerDetailsSectionReply,
					tripOptionsSectionReply,
				]),
			)
			.nullish(),
		logo: fileRefReply.nullish(),
		custom_brochure: itineraryCustomBrochureReply.nullish(),
		organizer_id: text.nullish(),
		allow_search_engine_indexing: flag.nullish(),
		hide_dated_sections: flag.nullish(),
		pdf_download_mode: text.nullish(),
		banner: bannerReply.nullish(),
	}),
	'availability.list': z.looseObject({
		availabilities: z.array(productAvailabilityReply),
		pagination: pagination2Reply.nullish(),
	}),
	'images.upload': z.looseObject({
		job_id: text,
		status: text.nullish(),
		image: imageReferenceReply.nullish(),
		error: text.nullish(),
	}),
	'images.uploadFromUrl': z.looseObject({
		job_id: text,
		status: text.nullish(),
		image: imageReferenceReply.nullish(),
		error: text.nullish(),
	}),
	'bookings.setPaymentPlan': v2OrderReply,
	'bookings.setPaymentPlans': z.looseObject({
		successful_count: count.nullish(),
		failed_count: count.nullish(),
		data: z.array(v2OrderReply).nullish(),
		errors: z.array(z.looseObject({ message: text.nullish() })).nullish(),
	}),
	'leads.get': z.looseObject({
		id: text,
		trip_uuid: text.nullish(),
		email: text.nullish(),
		name: text.nullish(),
		phone: text.nullish(),
		organizer_id: text.nullish(),
		is_booked: flag.nullish(),
		questions: z.array(v2QuestionReply).nullish(),
		recent_requested_at: text.nullish(),
		lead_type: text.nullish(),
		trip: v2Trip2Reply.nullish(),
	}),
	'leads.list': z.looseObject({
		data: z.array(v2LeadReply),
		pagination: v2PaginationReply.nullish(),
	}),
	'bookings.get': z.looseObject({
		pending_amount: count.nullish(),
		paid_amount: count.nullish(),
		failed_amount: count.nullish(),
		disputed_amount: count.nullish(),
		cash_amount: count.nullish(),
		refunded_amount: count.nullish(),
		cash_refunded_amount: count.nullish(),
		adjusted_amount: count.nullish(),
		due_amount: count.nullish(),
		past_due_amount: count.nullish(),
		due_later_amount: count.nullish(),
		total_due_amount: count.nullish(),
		total_amount: count.nullish(),
		total_next_installment: count.nullish(),
		id: text,
		rebooked_from_order_id: text.nullish(),
		trip_uuid: text.nullish(),
		buyer_id: text.nullish(),
		trip_length: count.nullish(),
		departure_date: text.nullish(),
		currency: text.nullish(),
		total_deposit_due: count.nullish(),
		overpaid_amount: count.nullish(),
		already_paid: count.nullish(),
		has_payment_plan: flag.nullish(),
		allow_auto_payment: flag.nullish(),
		allow_partial_payment: flag.nullish(),
		active_participants_count: count.nullish(),
		cancelled_participants_count: count.nullish(),
		created_at: text.nullish(),
		esign_document: v2EsignDocumentSummaryReply.nullish(),
		options: z.array(v2Option2Reply).nullish(),
		donations: z.array(v2DonationReply).nullish(),
		installments: z.array(v2Installment2Reply).nullish(),
	}),
	'bookings.list': z.looseObject({
		data: z.array(v2OrderSummaryReply),
		pagination: v2Pagination2Reply.nullish(),
	}),
	'bookings.listByBuyer': z.looseObject({
		buyer_id: text.nullish(),
		buyer: v2BuyerReply.nullish(),
		orders: z.array(v2OrderReply),
	}),
	'suppliers.get': z.looseObject({
		uuid: text.nullish(),
		supplier_id: text,
		name: text.nullish(),
		email: text.nullish(),
		verified: flag.nullish(),
	}),
	'suppliers.list': z.looseObject({
		data: z.array(v2SupplierReply),
		pagination: v2Pagination4Reply.nullish(),
	}),
	'transactions.get': z.looseObject({
		uuid: text,
		user_id: text.nullish(),
		organizer_id: text.nullish(),
		vendor_id: text.nullish(),
		amount: count.nullish(),
		customer_facing_amount: count.nullish(),
		refunded_amount: count.nullish(),
		disputed_amount: count.nullish(),
		net_amount: count.nullish(),
		currency: text.nullish(),
		transfer_id: text.nullish(),
		bank_name: text.nullish(),
		brand: text.nullish(),
		last4: text.nullish(),
		beneficiary_name: text.nullish(),
		beneficiary_email: text.nullish(),
		payout_account_type: text.nullish(),
		status: text.nullish(),
		note: text.nullish(),
		description: text.nullish(),
		payment_method: text.nullish(),
		payment_id: text.nullish(),
		order_id: text.nullish(),
		rebooked_from_order_id: text.nullish(),
		trip: v2Trip3Reply.nullish(),
		rebooked_from_trip: v2Trip3Reply.nullish(),
		participants: z.array(v2Participant2Reply).nullish(),
		packages: z.array(v2Package2Reply).nullish(),
		discount_code: text.nullish(),
		buyer: v2Buyer2Reply.nullish(),
		type: text.nullish(),
		parent_uuid: text.nullish(),
		wetravel_fee: count.nullish(),
		organizer_card_fee: count.nullish(),
		customer_card_fee: count.nullish(),
		organizer_payout_fee: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		running_balance: count.nullish(),
		reference: text.nullish(),
	}),
	'transactions.list': z.looseObject({
		data: z.array(v2TransactionReply),
		pagination: v2Pagination5Reply.nullish(),
	}),
	'bookings.setCustomPrice': v2OrderReply,
	'bookings.setCustomPrices': z.looseObject({
		successful_count: count.nullish(),
		failed_count: count.nullish(),
		data: z.array(v2OrderReply).nullish(),
		errors: z.array(open).nullish(),
	}),
};
