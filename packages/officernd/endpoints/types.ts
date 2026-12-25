import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: custom properties and parts of a record that depend on its type.
const open = z.json();
// Custom properties, by their key.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true });

const membershipRequestInput = z.strictObject({
	plan: id.describe(
		'The _id of the plan that defines the membership type, pricing, and benefits.',
	),
	startDate: z
		.string()
		.describe('The date the membership becomes active. Format: YYYY-MM-DD.'),
	location: id
		.optional()
		.describe(
			"The _id of the location for this membership. If omitted, resolved from the member's assigned location or the first open location.",
		),
	name: z
		.string()
		.optional()
		.describe(
			"A custom display name that overrides the plan's default name for this membership.",
		),
	price: z
		.number()
		.optional()
		.describe(
			"A custom price that overrides the plan's default price for this membership.",
		),
	addOns: z
		.array(z.string())
		.optional()
		.describe(
			'Plan _ids of add-on plans to include with this membership. Add-ons provide supplementary benefits on top of the base plan.',
		),
});
const feeRequestInput = z.strictObject({
	plan: id
		.optional()
		.describe('The _id of the plan that defines the fee type and pricing.'),
	date: z
		.string()
		.optional()
		.describe('The effective date of the fee. Format: YYYY-MM-DD.'),
	location: id
		.optional()
		.describe('The _id of the location associated with this fee.'),
});
const bookingExtraInput = z.strictObject({
	_id: id.describe(
		'The _id of the extra resource to add to the booking (e.g., additional equipment, catering).',
	),
	count: z.number().describe('The quantity of this extra resource to include.'),
});
const bookingRequestInput = z.strictObject({
	start: instant.describe(
		'The booking start date and time in ISO 8601 format.',
	),
	end: instant.describe(
		'The booking end date and time in ISO 8601 format. Must be after start.',
	),
	resource: id.describe(
		'The _id of the resource (e.g., meeting room, desk) to book.',
	),
	member: id
		.optional()
		.describe(
			'The _id of the member making the booking. At least one of member or company must be provided.',
		),
	company: id
		.optional()
		.describe(
			'The _id of the company making the booking. At least one of member or company must be provided.',
		),
	price: z
		.number()
		.optional()
		.describe(
			"Overrides the resource's default price for this booking. When omitted, the resource's plan-based pricing applies.",
		),
	isFree: z
		.boolean()
		.optional()
		.describe(
			'When true, the booking is created without generating any fees or charges.',
		),
	isTentative: z
		.boolean()
		.optional()
		.describe(
			'When true, the booking is created as a tentative/unconfirmed reservation.',
		),
	extras: z
		.array(bookingExtraInput)
		.optional()
		.describe(
			'Additional resources or services (e.g., catering, AV equipment) to include with the booking. Each extra generates additional fees.',
		),
	description: z
		.string()
		.optional()
		.describe(
			'A free-text description for the booking, visible to the member and admins.',
		),
	title: z
		.string()
		.optional()
		.describe(
			'A display title for the booking, shown on calendars and booking lists.',
		),
});
const checkoutOptionsInput = z.strictObject({
	shouldSendInvoice: z
		.boolean()
		.describe(
			'Controls whether the generated invoice email is sent to the member after checkout.',
		),
	shouldInvoiceImmediately: z
		.boolean()
		.describe(
			'When true, an invoice is generated immediately upon checkout rather than at the next billing cycle.',
		),
	shouldChargeImmediately: z
		.boolean()
		.describe(
			'When true, the member is charged at checkout time. Requires paymentProvider with a valid paymentIntent or setupIntent.',
		),
	shouldRequireCreditCard: z
		.boolean()
		.describe(
			'When true, requires a saved credit card or a payment setup intent before completing checkout.',
		),
});
const paymentProviderDetailsInput = z.strictObject({
	providerType: z
		.enum(['stripe'])
		.describe('The payment provider type. Currently only Stripe is supported.'),
	cardType: z
		.string()
		.optional()
		.describe(
			'The card brand (e.g., "visa", "mastercard"). Used for processing fee calculation.',
		),
	setupIntent: z
		.string()
		.optional()
		.describe(
			'The Stripe setup intent ID. Required when shouldChargeImmediatelly is true with iDEAL, or when shouldRequireCreditCard is true without immediate charge.',
		),
	paymentIntent: z
		.string()
		.optional()
		.describe(
			'The Stripe payment intent ID. Required when shouldChargeImmediatelly is true with Stripe Card payment method.',
		),
	method: z
		.enum([
			'card',
			'ach',
			'sepa',
			'sepa_debit',
			'bacs',
			'becs',
			'pad',
			'cashapp',
			'ideal',
		])
		.optional()
		.describe(
			'The Stripe payment method type (e.g., card, ideal). Determines which intent field (paymentIntent or setupIntent) is required.',
		),
	shouldSavePaymentDetails: z
		.boolean()
		.optional()
		.describe(
			"When true, persists the payment method on the member's account for future recurring charges.",
		),
});
const notificationSettingsInput = z.strictObject({
	member: z
		.boolean()
		.describe(
			'Controls whether the checkout confirmation or approval request email is sent to the member.',
		),
	admin: z
		.boolean()
		.describe(
			'Controls whether the checkout notification email is sent to organization administrators.',
		),
});
const bookingRequestBaseInput = z.strictObject({
	start: instant.describe(
		'The booking start date and time in ISO 8601 format.',
	),
	end: instant.describe(
		'The booking end date and time in ISO 8601 format. Must be after start.',
	),
	resource: id.describe(
		'The _id of the resource (e.g., meeting room, desk) to book.',
	),
	member: id
		.optional()
		.describe(
			'The _id of the member making the booking. At least one of member or company must be provided.',
		),
	company: id
		.optional()
		.describe(
			'The _id of the company making the booking. At least one of member or company must be provided.',
		),
	price: z
		.number()
		.optional()
		.describe(
			"Overrides the resource's default price for this booking. When omitted, the resource's plan-based pricing applies.",
		),
	isFree: z
		.boolean()
		.optional()
		.describe(
			'When true, the booking is created without generating any fees or charges.',
		),
	isTentative: z
		.boolean()
		.optional()
		.describe(
			'When true, the booking is created as a tentative/unconfirmed reservation.',
		),
	extras: z
		.array(bookingExtraInput)
		.optional()
		.describe(
			'Additional resources or services (e.g., catering, AV equipment) to include with the booking. Each extra generates additional fees.',
		),
});
const addressRequestInput = z.strictObject({
	country: z.string().optional().describe('The country of the address.'),
	state: z.string().optional().describe('The state of the address.'),
	city: z.string().optional().describe('The city of the address.'),
	street: z.string().optional().describe('The street of the address.'),
	zip: z.string().optional().describe('The zip of the address.'),
});
const companyBillingDetailsRequestInput = z.strictObject({
	billingName: z
		.string()
		.optional()
		.describe(
			'The billing name of the company that will appear on transactions and invoices.',
		),
	date: z
		.number()
		.min(1)
		.max(31)
		.optional()
		.describe('Day of month (1–31) for the billing cycle.'),
	shouldSendOverdueReminders: z
		.boolean()
		.optional()
		.describe(
			'Whether overdue invoice reminders should be sent for this company.',
		),
	vatNumber: z.string().optional().describe('The VAT number of the company.'),
	registrationNumber: z
		.string()
		.optional()
		.describe('The registration number of the company.'),
	paymentMethod: z
		.string()
		.optional()
		.describe('The payment method of the company.'),
	billingAddress: addressRequestInput
		.optional()
		.describe('The billing address of the company.'),
});
const portalPrivacyRequestInput = z.strictObject({
	isVisible: z
		.boolean()
		.optional()
		.describe(
			"Determines whether the member's profile is visible in the members portal.",
		),
	showContactDetails: z
		.boolean()
		.optional()
		.describe(
			"Determines whether the member's contact details are visible in the members portal.",
		),
	showSocialProfiles: z
		.boolean()
		.optional()
		.describe(
			"Determines whether the member's (Twitter, LinkedIn, Facebook, Instragram) socials are visible in the members portal.",
		),
});
const noticeMonthsInput = z.strictObject({
	months: z
		.number()
		.optional()
		.describe('The number of months notice period for the contract.'),
});
const addDealInput = z.strictObject({
	dealId: id.describe('The external CRM deal id associated with the contract.'),
	dealName: z
		.string()
		.optional()
		.describe('The external CRM deal name associated with the contract.'),
	crmLink: z.string().optional().describe('A link to the external CRM deal.'),
});
const addStepInput = z.strictObject({
	startDate: z.string().describe('The start date of the step.'),
	price: z.number().describe('The price of the step.'),
	discount: z
		.string()
		.optional()
		.describe('The _id of the discount associated to the step.'),
	endDate: z.string().optional().describe('The end date of the step.'),
});
const addPlanInput = z.strictObject({
	id: id.describe('The _id of the plan used to create the membership.'),
	steps: z
		.array(addStepInput)
		.describe(
			'The steps for the plan in the contract. Each step will result in a separate membership once the contract is signed.',
		),
	count: z.number().describe('The quantity of plans that will be purchased.'),
	deposit: z.number().optional().describe('The deposit required for the plan.'),
	increasePriceInRolling: z
		.boolean()
		.optional()
		.describe(
			'Shows if the price is increased for this plan when the contract is rolling.',
		),
});
const addOneOffStepInput = z.strictObject({
	startDate: z.string().describe('The start date of the step.'),
	price: z.number().describe('The price of the step.'),
	discount: z
		.string()
		.optional()
		.describe('The _id of the discount associated to the step.'),
});
const addOneOffInput = z.strictObject({
	id: id.describe('The _id of the one-off plan used to create the membership.'),
	steps: z
		.array(addOneOffStepInput)
		.describe('The step for the plan in the contract.'),
	count: z
		.number()
		.describe('The quantity of one-off plans that will be purchased.'),
	deposit: z.number().optional().describe('The deposit required for the plan.'),
	increasePriceInRolling: z
		.boolean()
		.optional()
		.describe(
			'Shows if the price is increased for this plan when the contract is rolling.',
		),
});
const addResourceInput = z.strictObject({
	id: id.describe('The _id of the resource.'),
	steps: z
		.array(addStepInput)
		.describe(
			'The steps for the resource in the contract. Each step will result in a separate membership once the contract is signed.',
		),
	size: z
		.number()
		.describe(
			'The number of people that can inhabit the resource. If left empty the default size of the office will be used.',
		),
	deposit: z
		.number()
		.optional()
		.describe('The deposit required for the resource.'),
	increasePriceInRolling: z
		.boolean()
		.optional()
		.describe(
			'Shows if the price is increased for this resource when the contract is rolling.',
		),
});
const socialProfilesRequestInput = z.strictObject({
	linkedin: z.string().optional().describe('LinkedIn profile URL or handle'),
	twitter: z.string().optional().describe('Twitter/X profile URL or handle'),
	instagram: z.string().optional().describe('Instagram profile URL or handle'),
	facebook: z.string().optional().describe('Facebook profile URL'),
});
const memberBillingDetailsRequestInput = z.strictObject({
	billingName: z
		.string()
		.optional()
		.describe(
			'The billing name of the member that will appear on transactions and invoices.',
		),
	vatNumber: z.string().optional().describe('The VAT number of the member.'),
	registrationNumber: z
		.string()
		.optional()
		.describe('The registration number of the member.'),
	paymentMethod: z
		.string()
		.optional()
		.describe('The payment method of the member.'),
	shouldSendOverdueReminders: z
		.boolean()
		.optional()
		.describe(
			'Whether overdue invoice reminders should be sent for this member.',
		),
	date: z
		.number()
		.min(1)
		.max(31)
		.optional()
		.describe('Day of month (1–31) for the billing cycle.'),
	billingAddress: addressRequestInput
		.optional()
		.describe('The billing address of the member.'),
	taxRate: z
		.string()
		.optional()
		.describe(
			'The id of the tax rate for the member, from accounting.listTaxRates. Send the one members.get shows, because it may be cleared without it.',
		),
});
const accountingResultInput = z.strictObject({
	provider: z
		.string()
		.optional()
		.describe('The name of the accounting provider.'),
	providerId: id
		.optional()
		.describe('The id of the payment in the accounting provider.'),
	externalOrgId: id
		.optional()
		.describe('The organization id in the accounting provider.'),
	deepLink: z
		.string()
		.optional()
		.describe('A deep link to the payment in the accounting provider.'),
	lastSync: z
		.string()
		.optional()
		.describe(
			'The date of the last sync of the payment with the accounting integration.',
		),
	error: z
		.string()
		.optional()
		.describe(
			'An error message with more details about the reason of the failure.',
		),
});
const addOverpaymentLineInput = z.strictObject({
	unitPrice: z
		.number()
		.describe('The unit price of a single item in the line.'),
	quantity: z.number().describe('The quantity of the line item.'),
	description: z.string().describe('The description of the line item.'),
	location: id.optional().describe('The location of the line item.'),
});
const accountingRequestInput = z.strictObject({
	provider: z
		.string()
		.optional()
		.describe('The name of the accounting provider.'),
	providerId: id
		.optional()
		.describe('The id of the payment in the accounting provider.'),
	externalOrgId: id
		.optional()
		.describe('The organization id in the accounting provider.'),
	deepLink: z
		.string()
		.optional()
		.describe('A deep link to the payment in the accounting provider.'),
	lastSync: z
		.string()
		.optional()
		.describe(
			'The date of the last sync of the payment with the accounting integration.',
		),
	error: z
		.string()
		.optional()
		.describe(
			'An error message with more details about the reason of the failure.',
		),
});
const amenityResultReply = z.looseObject({
	_id: text.nullish(),
	title: text.nullish(),
	icon: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
});
const assignmentResultReply = z.looseObject({
	_id: text.nullish(),
	resource: text.nullish(),
	membership: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
});
const groupReply = z.looseObject({
	key: text.nullish(),
	count: count.nullish(),
});
const countResultReply = z.looseObject({
	total: count.nullish(),
	groups: z.array(groupReply).nullish(),
});
const benefitResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	content: text.nullish(),
	url: text.nullish(),
	image: text.nullish(),
	coverImage: text.nullish(),
	category: text.nullish(),
	locations: z.array(text).nullish(),
});
const billingSettingsResultReply = z.looseObject({
	currency: text.nullish(),
	isMultiCurrencyEnabled: flag.nullish(),
	shouldGenerateInvoiceNumbers: flag.nullish(),
	isPersonalPaymentsEnabled: flag.nullish(),
});
const bookingRecurrenceResultReply = z.looseObject({
	rrule: text.nullish(),
	exdates: z.array(text).nullish(),
});
const bookingCreditsResultReply = z.looseObject({
	count: count.nullish(),
	credit: text.nullish(),
});
const bookingCoinResultReply = z.looseObject({
	_id: text.nullish(),
	count: count.nullish(),
});
const bookingFeeResultReply = z.looseObject({
	date: text.nullish(),
	fee: text.nullish(),
	extraFees: z.array(text).nullish(),
	passes: z.array(text).nullish(),
	credits: z.array(bookingCreditsResultReply).nullish(),
	coins: z.array(bookingCoinResultReply).nullish(),
	customPrice: count.nullish(),
});
const bookingServiceSlotResultReply = z.looseObject({
	before: count.nullish(),
	after: count.nullish(),
});
const bookingResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	timezone: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	recurrence: bookingRecurrenceResultReply.nullish(),
	seriesStart: text.nullish(),
	seriesEnd: text.nullish(),
	location: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	resource: text.nullish(),
	fees: z.array(bookingFeeResultReply).nullish(),
	reference: text.nullish(),
	isCancelled: flag.nullish(),
	title: text.nullish(),
	rate: text.nullish(),
	description: text.nullish(),
	isTentative: flag.nullish(),
	isFree: flag.nullish(),
	isAccounted: flag.nullish(),
	extras: z.array(map).nullish(),
	visitors: z.array(text).nullish(),
	members: z.array(text).nullish(),
	serviceSlots: bookingServiceSlotResultReply.nullish(),
	source: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface BookingResultReply
	extends z.infer<typeof bookingResultReplySchema> {}
const bookingResultReply: z.ZodType<BookingResultReply> =
	bookingResultReplySchema;
const bookingOccurrenceResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	timezone: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	recurrence: bookingRecurrenceResultReply.nullish(),
	seriesStart: text.nullish(),
	seriesEnd: text.nullish(),
	location: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	resource: text.nullish(),
	fees: z.array(bookingFeeResultReply).nullish(),
	reference: text.nullish(),
	isCancelled: flag.nullish(),
	title: text.nullish(),
	rate: text.nullish(),
	description: text.nullish(),
	isTentative: flag.nullish(),
	isFree: flag.nullish(),
	isAccounted: flag.nullish(),
	extras: z.array(map).nullish(),
	visitors: z.array(text).nullish(),
	members: z.array(text).nullish(),
	serviceSlots: bookingServiceSlotResultReply.nullish(),
	source: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
	booking: text.nullish(),
});
export interface BookingOccurrenceResultReply
	extends z.infer<typeof bookingOccurrenceResultReplySchema> {}
const bookingOccurrenceResultReply: z.ZodType<BookingOccurrenceResultReply> =
	bookingOccurrenceResultReplySchema;
const businessHoursResultReply = z.looseObject({
	workDays: z.array(count).nullish(),
	openingTime: count.nullish(),
	closingTime: count.nullish(),
	closedDays: z
		.array(
			z.looseObject({
				from: text.nullish(),
				to: text.nullish(),
				description: text.nullish(),
				occurrence: text.nullish(),
			}),
		)
		.nullish(),
	location: text.nullish(),
});
const accountingResultReply = z.looseObject({
	provider: text.nullish(),
	providerId: text.nullish(),
	externalOrgId: text.nullish(),
	deepLink: text.nullish(),
	lastSync: text.nullish(),
	error: text.nullish(),
});
const chargeResultReplySchema = z.looseObject({
	_id: text.nullish(),
	amount: count.nullish(),
	currency: text.nullish(),
	account: text.nullish(),
	reference: text.nullish(),
	date: text.nullish(),
	accounting: accountingResultReply.nullish(),
	source: text.nullish(),
	status: text.nullish(),
	payment: text.nullish(),
	providerChargeReference: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface ChargeResultReply
	extends z.infer<typeof chargeResultReplySchema> {}
const chargeResultReply: z.ZodType<ChargeResultReply> = chargeResultReplySchema;
const checkinResultReply = z.looseObject({
	_id: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	location: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	booking: text.nullish(),
	pass: text.nullish(),
	resourceType: text.nullish(),
	source: text.nullish(),
	createdBy: text.nullish(),
	modifiedBy: text.nullish(),
});
const visitorCheckinResultReply = z.looseObject({
	_id: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	location: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	booking: text.nullish(),
	pass: text.nullish(),
	resourceType: text.nullish(),
	source: text.nullish(),
	createdBy: text.nullish(),
	modifiedBy: text.nullish(),
	visitor: text.nullish(),
});
const membershipResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	isPersonal: flag.nullish(),
	status: text.nullish(),
	calculatedStatus: text.nullish(),
	type: text.nullish(),
	location: text.nullish(),
	plan: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	intervalLength: text.nullish(),
	intervalCount: count.nullish(),
	isLocked: flag.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	discount: text.nullish(),
	discountAmount: count.nullish(),
	calculatedDiscountAmount: count.nullish(),
	discountedPrice: count.nullish(),
	contract: text.nullish(),
	source: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface MembershipResultReply
	extends z.infer<typeof membershipResultReplySchema> {}
const membershipResultReply: z.ZodType<MembershipResultReply> =
	membershipResultReplySchema;
const feeCoinResultReply = z.looseObject({
	_id: text.nullish(),
	count: count.nullish(),
});
const feePaymentReply = z.looseObject({
	_id: text.nullish(),
	status: text.nullish(),
	creditNote: text.nullish(),
});
const feeResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	price: count.nullish(),
	quantity: count.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	location: text.nullish(),
	plan: text.nullish(),
	planType: text.nullish(),
	issueDate: text.nullish(),
	status: text.nullish(),
	discount: text.nullish(),
	discountAmount: count.nullish(),
	calculatedDiscountAmount: count.nullish(),
	discountedPrice: count.nullish(),
	isRefundable: flag.nullish(),
	isPersonal: flag.nullish(),
	shouldBillInAdvance: flag.nullish(),
	shouldUseCoins: flag.nullish(),
	coins: z.array(feeCoinResultReply).nullish(),
	payment: feePaymentReply.nullish(),
	source: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface FeeResultReply extends z.infer<typeof feeResultReplySchema> {}
const feeResultReply: z.ZodType<FeeResultReply> = feeResultReplySchema;
const creditAllocationResultReply = z.looseObject({
	_id: text.nullish(),
	target: text.nullish(),
	amount: count.nullish(),
	documentType: text.nullish(),
	accounting: accountingResultReply.nullish(),
});
const calculatedLineStatsReply = z.looseObject({
	taxPercent: count.nullish(),
	taxAmount: count.nullish(),
	price: count.nullish(),
	discountAmount: count.nullish(),
	unitPrice: count.nullish(),
	baseUnitPrice: count.nullish(),
	subTotal: count.nullish(),
	baseTotal: count.nullish(),
	total: count.nullish(),
});
const lineItemAddonReply = z.looseObject({
	name: text.nullish(),
	unitPrice: count.nullish(),
	description: text.nullish(),
});
const lineItemReplySchema = z.looseObject({
	taxPercent: count.nullish(),
	taxAmount: count.nullish(),
	price: count.nullish(),
	discountAmount: count.nullish(),
	unitPrice: count.nullish(),
	baseUnitPrice: count.nullish(),
	subTotal: count.nullish(),
	baseTotal: count.nullish(),
	total: count.nullish(),
	convertedAmounts: calculatedLineStatsReply.nullish(),
	description: text.nullish(),
	account: text.nullish(),
	plan: text.nullish(),
	fee: text.nullish(),
	location: text.nullish(),
	membership: text.nullish(),
	taxRate: text.nullish(),
	discount: count.nullish(),
	unitDiscount: count.nullish(),
	quantity: count.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	addOns: lineItemAddonReply.nullish(),
	fees: z.array(text).nullish(),
	memberships: z.array(text).nullish(),
});
export interface LineItemReply extends z.infer<typeof lineItemReplySchema> {}
const lineItemReply: z.ZodType<LineItemReply> = lineItemReplySchema;
const taxAmountReply = z.looseObject({
	percent: count.nullish(),
	total: count.nullish(),
	taxRate: text.nullish(),
});
const paymentResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	number: text.nullish(),
	documentType: text.nullish(),
	date: text.nullish(),
	dueDate: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	location: text.nullish(),
	reference: text.nullish(),
	taxType: text.nullish(),
	allocations: z.array(creditAllocationResultReply).nullish(),
	lines: z.array(lineItemReply).nullish(),
	processingFeeLine: lineItemReply.nullish(),
	taxAmounts: z.array(taxAmountReply).nullish(),
	subTotal: count.nullish(),
	amount: count.nullish(),
	payableAmount: count.nullish(),
	accounting: accountingResultReply.nullish(),
	baseTotal: count.nullish(),
	total: count.nullish(),
	paidAmount: count.nullish(),
	pendingAmount: count.nullish(),
	allocatedAmount: count.nullish(),
	currency: text.nullish(),
	currencyConversionRate: count.nullish(),
	isFailed: flag.nullish(),
	isPaid: flag.nullish(),
	isSent: flag.nullish(),
	status: text.nullish(),
	chargeMethod: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface PaymentResultReply
	extends z.infer<typeof paymentResultReplySchema> {}
const paymentResultReply: z.ZodType<PaymentResultReply> =
	paymentResultReplySchema;
const checkoutResponseReply = z.looseObject({
	memberships: z.array(membershipResultReply).nullish(),
	fees: z.array(feeResultReply).nullish(),
	booking: bookingResultReply.nullish(),
	invoice: paymentResultReply.nullish(),
});
const membershipsCheckoutSummaryStatsReply = z.looseObject({
	lines: z.array(lineItemReply).nullish(),
	subtotal: count.nullish(),
	total: count.nullish(),
	processingFeeLine: lineItemReply.nullish(),
	taxType: text.nullish(),
	taxAmounts: z.array(taxAmountReply).nullish(),
	discountPercent: count.nullish(),
	totalDiscount: count.nullish(),
	paymentMethod: text.nullish(),
	location: text.nullish(),
	baseTotal: count.nullish(),
});
const bookingFeeDetailReply = z.looseObject({
	date: text.nullish(),
	price: count.nullish(),
	quantity: count.nullish(),
	name: text.nullish(),
	formattedPrice: text.nullish(),
});
const bookingCoinReply = z.looseObject({
	_id: text.nullish(),
	count: count.nullish(),
});
const bookingFeeSummaryReply = z.looseObject({
	date: text.nullish(),
	fee: bookingFeeDetailReply.nullish(),
	extraFees: z.array(text).nullish(),
	credits: z.array(bookingCreditsResultReply).nullish(),
	coins: z.array(bookingCoinReply).nullish(),
});
const cancellationConditionReply = z.looseObject({
	hours: count.nullish(),
	cancellationFeePercent: count.nullish(),
});
const cancellationPolicyReply = z.looseObject({
	conditions: z.array(cancellationConditionReply).nullish(),
});
const bookingCheckoutSummaryStatsReply = z.looseObject({
	lines: z.array(lineItemReply).nullish(),
	subtotal: count.nullish(),
	total: count.nullish(),
	timezone: text.nullish(),
	plan: text.nullish(),
	location: text.nullish(),
	currentPrice: count.nullish(),
	fees: z.array(bookingFeeSummaryReply).nullish(),
	cancellation: cancellationPolicyReply.nullish(),
});
const coinSummaryReply = z.looseObject({
	total: count.nullish(),
	used: count.nullish(),
	remaining: count.nullish(),
});
const coinStatsResultReply = z.looseObject({
	creditAccount: text.nullish(),
	resourceRates: z.array(text).nullish(),
	resourceTypes: z.array(text).nullish(),
	oneOffPlans: z.array(text).nullish(),
	validFor: text.nullish(),
	member: text.nullish(),
	company: text.nullish(),
	monthly: coinSummaryReply.nullish(),
	once: coinSummaryReply.nullish(),
});
const commentResultReply = z.looseObject({
	_id: text.nullish(),
	text: text.nullish(),
	target: text.nullish(),
	targetType: text.nullish(),
	member: text.nullish(),
	isResolved: flag.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
const addressResultReply = z.looseObject({
	country: text.nullish(),
	state: text.nullish(),
	city: text.nullish(),
	street: text.nullish(),
	zip: text.nullish(),
});
const companyBillingDetailsResultReply = z.looseObject({
	billingName: text.nullish(),
	date: count.nullish(),
	vatNumber: text.nullish(),
	registrationNumber: text.nullish(),
	paymentMethod: text.nullish(),
	taxRate: text.nullish(),
	shouldSendOverdueReminders: flag.nullish(),
	billingAddress: addressResultReply.nullish(),
});
const portalPrivacyResultReply = z.looseObject({
	isVisible: flag.nullish(),
	showContactDetails: flag.nullish(),
	showSocialProfiles: flag.nullish(),
});
const companyResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	startDate: text.nullish(),
	location: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	email: text.nullish(),
	image: text.nullish(),
	url: text.nullish(),
	address: addressResultReply.nullish(),
	status: text.nullish(),
	billingDetails: companyBillingDetailsResultReply.nullish(),
	portalPrivacy: portalPrivacyResultReply.nullish(),
	hasActiveMembersAllowance: flag.nullish(),
	activeMembersAllowanceLimit: count.nullish(),
	tags: z.array(text).nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface CompanyResultReply
	extends z.infer<typeof companyResultReplySchema> {}
const companyResultReply: z.ZodType<CompanyResultReply> =
	companyResultReplySchema;
const noticeMonthsReply = z.looseObject({ months: count.nullish() });
const dealResultReply = z.looseObject({
	dealId: text.nullish(),
	dealName: text.nullish(),
	crmLink: text.nullish(),
});
const stepResultReply = z.looseObject({
	price: count.nullish(),
	discount: text.nullish(),
	discountedAmount: count.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
});
const planResultReply = z.looseObject({
	id: text.nullish(),
	steps: z.array(stepResultReply).nullish(),
	count: count.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	increasePriceInRolling: flag.nullish(),
});
const oneOffResultReply = z.looseObject({
	id: text.nullish(),
	steps: z.array(stepResultReply).nullish(),
	count: count.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	increasePriceInRolling: flag.nullish(),
});
const resourceResultReply = z.looseObject({
	id: text.nullish(),
	steps: z.array(stepResultReply).nullish(),
	size: count.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	increasePriceInRolling: flag.nullish(),
});
const signedByResultReply = z.looseObject({
	_id: text.nullish(),
	displayName: text.nullish(),
});
const terminationResultReply = z.looseObject({
	date: text.nullish(),
	reasonKey: text.nullish(),
	comments: text.nullish(),
});
const contractResultReplySchema = z.looseObject({
	notice: noticeMonthsReply.nullish(),
	properties: map.nullish(),
	_id: text.nullish(),
	number: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	location: text.nullish(),
	deal: dealResultReply.nullish(),
	documentType: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	plans: z.array(planResultReply).nullish(),
	oneOffPlans: z.array(oneOffResultReply).nullish(),
	resources: z.array(resourceResultReply).nullish(),
	legalDocuments: z.array(text).nullish(),
	addendum: text.nullish(),
	isRolling: flag.nullish(),
	stage: text.nullish(),
	status: text.nullish(),
	signatureStatus: text.nullish(),
	signDate: text.nullish(),
	signedBy: signedByResultReply.nullish(),
	activationErrors: z.array(map).nullish(),
	termination: terminationResultReply.nullish(),
	total: count.nullish(),
	baseTotal: count.nullish(),
	plansTotal: count.nullish(),
	oneOffsTotal: count.nullish(),
	resourcesTotal: count.nullish(),
	percentagePriceIncrease: count.nullish(),
	previousDepositHeld: count.nullish(),
	type: text.nullish(),
	renewedContract: text.nullish(),
	renewalContract: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface ContractResultReply
	extends z.infer<typeof contractResultReplySchema> {}
const contractResultReply: z.ZodType<ContractResultReply> =
	contractResultReplySchema;
const creditBookingsResultReply = z.looseObject({
	count: count.nullish(),
	booking: text.nullish(),
	occurrenceDate: text.nullish(),
});
const creditsResultReplySchema = z.looseObject({
	_id: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	fee: text.nullish(),
	membership: text.nullish(),
	intervalLength: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	validFor: text.nullish(),
	resourceTypes: z.array(text).nullish(),
	bookings: z.array(creditBookingsResultReply).nullish(),
	parent: text.nullish(),
	resourceRates: z.array(text).nullish(),
	count: count.nullish(),
	usedCount: count.nullish(),
});
export interface CreditsResultReply
	extends z.infer<typeof creditsResultReplySchema> {}
const creditsResultReply: z.ZodType<CreditsResultReply> =
	creditsResultReplySchema;
const customPropertyResultReply = z.looseObject({
	_id: text.nullish(),
	key: text.nullish(),
	title: text.nullish(),
	placeholder: text.nullish(),
	type: text.nullish(),
	privacy: text.nullish(),
	targets: z.array(text).nullish(),
	values: z.array(text).nullish(),
	rates: z.array(text).nullish(),
});
const eventResultReply = z.looseObject({
	_id: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	timezone: text.nullish(),
	title: text.nullish(),
	location: text.nullish(),
	locations: z.array(text).nullish(),
	description: text.nullish(),
	where: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	limit: count.nullish(),
	links: z.array(text).nullish(),
	image: text.nullish(),
});
const floorResultReply = z.looseObject({
	_id: text.nullish(),
	floor: text.nullish(),
	name: text.nullish(),
	location: text.nullish(),
	area: count.nullish(),
	isOpen: flag.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
});
const integrationSettingsReply = z.looseObject({
	appClientId: text.nullish(),
	isExternal: flag.nullish(),
});
const integrationResultReply = z.looseObject({
	_id: text.nullish(),
	type: text.nullish(),
	user: text.nullish(),
	settings: integrationSettingsReply.nullish(),
	locations: z.array(text).nullish(),
});
const addressReply = z.looseObject({
	formattedAddress: text.nullish(),
	country: text.nullish(),
	state: text.nullish(),
	city: text.nullish(),
	street: text.nullish(),
	zip: text.nullish(),
	latitude: text.nullish(),
	longitude: text.nullish(),
});
const targetRevenuePerPeriodReply = z.looseObject({
	startDate: text.nullish(),
	endDate: text.nullish(),
	target: count.nullish(),
});
const locationResultReply = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	address: z.union([addressReply, text]).nullish(),
	timezone: text.nullish(),
	isOpen: flag.nullish(),
	isPublic: flag.nullish(),
	image: text.nullish(),
	code: text.nullish(),
	targetRevenuePerPeriod: z.array(targetRevenuePerPeriodReply).nullish(),
});
const memberBillingDetailsResultReply = z.looseObject({
	billingName: text.nullish(),
	vatNumber: text.nullish(),
	registrationNumber: text.nullish(),
	paymentMethod: text.nullish(),
	taxRate: text.nullish(),
	shouldSendOverdueReminders: flag.nullish(),
	date: count.nullish(),
	billingAddress: addressResultReply.nullish(),
});
const socialProfilesResultReply = z.looseObject({
	linkedin: text.nullish(),
	twitter: text.nullish(),
	instagram: text.nullish(),
	facebook: text.nullish(),
});
const memberResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	image: text.nullish(),
	description: text.nullish(),
	location: text.nullish(),
	company: text.nullish(),
	status: text.nullish(),
	startDate: text.nullish(),
	isBillingPerson: flag.nullish(),
	isContactPerson: flag.nullish(),
	address: addressResultReply.nullish(),
	billingDetails: memberBillingDetailsResultReply.nullish(),
	portalPrivacy: portalPrivacyResultReply.nullish(),
	socialProfiles: socialProfilesResultReply.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
	tags: z.array(text).nullish(),
});
export interface MemberResultReply
	extends z.infer<typeof memberResultReplySchema> {}
const memberResultReply: z.ZodType<MemberResultReply> = memberResultReplySchema;
const opportunityResultReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	status: text.nullish(),
	probability: count.nullish(),
	startDate: text.nullish(),
	dealSize: count.nullish(),
	membersCount: count.nullish(),
	resources: z.array(text).nullish(),
	requestedPlans: z.array(text).nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface OpportunityResultReply
	extends z.infer<typeof opportunityResultReplySchema> {}
const opportunityResultReply: z.ZodType<OpportunityResultReply> =
	opportunityResultReplySchema;
const opportunityStatusResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	probability: count.nullish(),
	isSystem: flag.nullish(),
});
const organizationsResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	imageUrl: text.nullish(),
	description: text.nullish(),
	region: text.nullish(),
});
const passesResultReplySchema = z.looseObject({
	_id: text.nullish(),
	count: count.nullish(),
	usedCount: count.nullish(),
	intervalLength: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	renewDate: text.nullish(),
	validFrom: text.nullish(),
	validTo: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	isPersonal: flag.nullish(),
	membership: text.nullish(),
	fee: text.nullish(),
	shouldGrantActiveStatus: flag.nullish(),
	resourceType: text.nullish(),
	status: text.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface PassesResultReply
	extends z.infer<typeof passesResultReplySchema> {}
const passesResultReply: z.ZodType<PassesResultReply> = passesResultReplySchema;
const stripeDetailsResultReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	brand: text.nullish(),
	funding: text.nullish(),
	expirationMonth: count.nullish(),
	expirationYear: count.nullish(),
	country: text.nullish(),
	cvcCheck: text.nullish(),
	last4: text.nullish(),
});
const achDetailsResultReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	last4: text.nullish(),
	bankName: text.nullish(),
	accountHolderType: text.nullish(),
	accountType: text.nullish(),
	status: text.nullish(),
});
const paymentDetailsAuthorizationResultReply = z.looseObject({
	authProvider: text.nullish(),
	status: text.nullish(),
});
const paymentDetailsResultReply = z.looseObject({
	_id: text.nullish(),
	details: z.union([stripeDetailsResultReply, achDetailsResultReply]).nullish(),
	authorization: paymentDetailsAuthorizationResultReply.nullish(),
	type: text.nullish(),
	method: text.nullish(),
	paymentCustomer: text.nullish(),
	paymentSource: text.nullish(),
	locations: z.array(text).nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
});
const einvoiceArchiveEntryReply = z.looseObject({
	payment: text.nullish(),
	fileName: text.nullish(),
});
const paymentDocumentsResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	type: text.nullish(),
	templateName: text.nullish(),
});
const planResultDto2ReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	depositPercent: count.nullish(),
	useDepositPercent: flag.nullish(),
	locations: z.array(text).nullish(),
	image: text.nullish(),
	link: text.nullish(),
	intervalLength: text.nullish(),
	intervalCount: count.nullish(),
	revenueAccount: text.nullish(),
	setupFees: z.array(text).nullish(),
	discounts: z.array(text).nullish(),
	legalDocuments: z.array(text).nullish(),
	shouldProrate: flag.nullish(),
	credits: z.array(map).nullish(),
	useCoins: flag.nullish(),
	passesForLocations: z.union([z.array(count), count]).nullish(),
	extras: z.array(map).nullish(),
	requiresApproval: flag.nullish(),
	allowsCancellation: flag.nullish(),
	forMembers: flag.nullish(),
	forTeamMembers: flag.nullish(),
	forNonMembers: flag.nullish(),
	markupPercent: z.union([count, flag]).nullish(),
	shouldPassesGrantActiveStatus: flag.nullish(),
	amenities: z.array(text).nullish(),
});
export interface PlanResultDto2Reply
	extends z.infer<typeof planResultDto2ReplySchema> {}
const planResultDto2Reply: z.ZodType<PlanResultDto2Reply> =
	planResultDto2ReplySchema;
const postResultReply = z.looseObject({
	_id: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	locations: z.array(text).nullish(),
	isPinned: flag.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	image: text.nullish(),
	member: text.nullish(),
	company: text.nullish(),
	createdBy: text.nullish(),
	createdAt: text.nullish(),
});
const proposalItemReply = z.looseObject({
	type: text.nullish(),
	referenceId: text.nullish(),
	referenceName: text.nullish(),
	quantity: count.nullish(),
	pricePerMonth: count.nullish(),
	deposit: count.nullish(),
	listPrice: count.nullish(),
	unitPrice: count.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	price: count.nullish(),
});
const proposalOptionReply = z.looseObject({
	name: text.nullish(),
	featured: flag.nullish(),
	contractType: text.nullish(),
	term: count.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	noticePeriod: count.nullish(),
	items: z.array(proposalItemReply).nullish(),
});
const proposalReplySchema = z.looseObject({
	_id: text.nullish(),
	organization: text.nullish(),
	externalReference: text.nullish(),
	metadata: z.record(z.string(), text).nullish(),
	status: text.nullish(),
	draftReasonKind: text.nullish(),
	member: text.nullish(),
	company: text.nullish(),
	location: text.nullish(),
	template: text.nullish(),
	name: text.nullish(),
	note: text.nullish(),
	validUntil: text.nullish(),
	revision: count.nullish(),
	options: z.array(proposalOptionReply).nullish(),
	owner: text.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
	sentAt: text.nullish(),
	approvedAt: text.nullish(),
	archived: flag.nullish(),
	adminUrl: text.nullish(),
	publicUrl: text.nullish(),
	acceptedAt: text.nullish(),
	acceptedOption: proposalOptionReply.nullish(),
});
export interface ProposalReply extends z.infer<typeof proposalReplySchema> {}
const proposalReply: z.ZodType<ProposalReply> = proposalReplySchema;
const receptionFlowResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	location: text.nullish(),
});
const rateComponentReply = z.looseObject({
	_id: text.nullish(),
	price: count.nullish(),
	intervalLength: text.nullish(),
	intervalCount: count.nullish(),
	isOffRate: flag.nullish(),
	isWeekendRate: flag.nullish(),
	isHalfDayRate: flag.nullish(),
});
const resourceRateResultReplySchema = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	intervalLength: text.nullish(),
	intervalCount: count.nullish(),
	price: count.nullish(),
	shouldProrate: flag.nullish(),
	useCoins: flag.nullish(),
	rates: z.array(rateComponentReply).nullish(),
	extras: z.array(text).nullish(),
	revenueAccount: text.nullish(),
	locations: z.array(text).nullish(),
	amenities: z.array(text).nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
});
export interface ResourceRateResultReply
	extends z.infer<typeof resourceRateResultReplySchema> {}
const resourceRateResultReply: z.ZodType<ResourceRateResultReply> =
	resourceRateResultReplySchema;
const resourceResultDto2ReplySchema = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	rate: text.nullish(),
	location: text.nullish(),
	floor: text.nullish(),
	price: count.nullish(),
	deposit: count.nullish(),
	size: count.nullish(),
	area: count.nullish(),
	childrenCount: count.nullish(),
	desksCount: count.nullish(),
	parents: z.array(text).nullish(),
	availability: map.nullish(),
	targetPlan: text.nullish(),
	images: z.array(text).nullish(),
	amenities: z.array(text).nullish(),
	privacy: text.nullish(),
	limitedTo: map.nullish(),
	createdAt: text.nullish(),
	createdBy: text.nullish(),
	modifiedAt: text.nullish(),
	modifiedBy: text.nullish(),
});
export interface ResourceResultDto2Reply
	extends z.infer<typeof resourceResultDto2ReplySchema> {}
const resourceResultDto2Reply: z.ZodType<ResourceResultDto2Reply> =
	resourceResultDto2ReplySchema;
const resourceStatusResultReply = z.looseObject({
	_id: text.nullish(),
	status: text.nullish(),
	ownStatus: text.nullish(),
});
const resourceTypeResultReply = z.looseObject({
	_id: text.nullish(),
	title: text.nullish(),
	type: text.nullish(),
	bookingMode: text.nullish(),
	checkinMode: text.nullish(),
	icon: text.nullish(),
	canBook: flag.nullish(),
	canAssign: flag.nullish(),
	isPrimary: flag.nullish(),
	isHierarchical: flag.nullish(),
});
const revenueAccountResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	code: text.nullish(),
	defaultFor: text.nullish(),
	taxRate: text.nullish(),
});
const secondaryCurrencyResultReply = z.looseObject({
	_id: text.nullish(),
	code: text.nullish(),
	exchangeRate: count.nullish(),
});
const taxRateComponentReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	rate: count.nullish(),
});
const taxRateResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	rate: count.nullish(),
	components: z.array(taxRateComponentReply).nullish(),
});
const ticketCommentResultReply = z.looseObject({
	_id: text.nullish(),
	text: text.nullish(),
	target: text.nullish(),
	targetType: text.nullish(),
	member: text.nullish(),
	isPublic: flag.nullish(),
});
const ticketOptionResultReply = z.looseObject({
	_id: text.nullish(),
	category: text.nullish(),
	label: text.nullish(),
});
const ticketResultReplySchema = z.looseObject({
	_id: text.nullish(),
	type: text.nullish(),
	severity: text.nullish(),
	priority: text.nullish(),
	company: text.nullish(),
	member: text.nullish(),
	location: text.nullish(),
	status: text.nullish(),
	assignedTo: text.nullish(),
	resolvedDate: text.nullish(),
	attachments: z.array(text).nullish(),
	subject: text.nullish(),
	message: text.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
});
export interface TicketResultReply
	extends z.infer<typeof ticketResultReplySchema> {}
const ticketResultReply: z.ZodType<TicketResultReply> = ticketResultReplySchema;
const userRoleResultReply = z.looseObject({
	_id: text.nullish(),
	user: text.nullish(),
	member: text.nullish(),
	role: text.nullish(),
	locations: z.array(text).nullish(),
});
const userResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	member: text.nullish(),
});
const visitorResultReply = z.looseObject({
	_id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	description: text.nullish(),
	member: text.nullish(),
	company: text.nullish(),
	type: text.nullish(),
});
const visitResultReply = z.looseObject({
	properties: map.nullish(),
	_id: text.nullish(),
	member: text.nullish(),
	visitor: text.nullish(),
	location: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	receptionFlow: text.nullish(),
});
const webhookResultReply = z.looseObject({
	_id: text.nullish(),
	url: text.nullish(),
	description: text.nullish(),
	eventTypes: z.array(text).nullish(),
	secret: text.nullish(),
	isEnabled: flag.nullish(),
});

export const officerndEndpointInputSchemas = {
	'amenities.get': z.strictObject({
		amenityId: segment.describe('The id of the corresponding amenity'),
	}),
	'amenities.list': z.strictObject({
		id: id.optional().describe('Filter by the _id of the amenity.'),
		title: z
			.string()
			.optional()
			.describe('Filter by the title of the amenity.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'assignments.list': z.strictObject({
		resource: id.optional().describe('Filter by resource id.'),
		resourceIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		membership: id.optional().describe('Filter by membership id.'),
		membershipIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'assignments.create': z.strictObject({
		resource: id.describe('The _id of the resource to assign.'),
		membership: id.describe(
			'The _id of the membership to assign the resource to.',
		),
		startDate: z
			.string()
			.describe('The start date of the assignment (ISO 8601).'),
		endDate: z
			.string()
			.optional()
			.describe(
				'The end date of the assignment (ISO 8601). Optional for open-ended assignments.',
			),
	}),
	'assignments.delete': z.strictObject({
		assignmentId: segment.describe('The _id of the assignment to delete'),
	}),
	'benefits.count': z.strictObject({}),
	'benefits.get': z.strictObject({ benefitId: segment.describe('benefit id') }),
	'benefits.list': z.strictObject({
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'organization.getBillingSettings': z.strictObject({}),
	'bookings.list': z.strictObject({
		id: id.optional().describe('Filter by the _id of the booking.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		company: id.optional().describe('Filter by company id.'),
		member: id.optional().describe('Filter by member id.'),
		location: id.optional().describe('Filter by location id.'),
		resource: id
			.optional()
			.describe('Filter by single or multiple resource ids.'),
		seriesStartFrom: instant.optional().describe('At or after this.'),
		seriesStartBefore: instant.optional().describe('Before this.'),
		seriesEndFrom: instant.optional().describe('At or after this.'),
		seriesEndBefore: instant.optional().describe('Before this.'),
		reference: z
			.string()
			.optional()
			.describe('Filter by single or multiple reference numbers.'),
		isCancelled: z
			.boolean()
			.optional()
			.describe('Determines whether the whole booking is canceled or not.'),
		isTentative: z
			.boolean()
			.optional()
			.describe(
				'Determines whether the booking is tentative (not confirmed) or not.',
			),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'bookings.create': z
		.strictObject({
			isSilent: z
				.boolean()
				.optional()
				.describe(
					'Whether to send notifications to the member. If true, a notification will not be sent. If false or not passed at all, the notification will be sent as normal.',
				),
			enforceBookingPolicy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enforce the booking policy and member validation rules for this request. If true, member validations (business hours, min/max duration, future-booking limits, credits-only rule, recurrence span) and booking-policy-driven tentative/approval flagging are applied. If false or not passed at all, the request behaves as it does today, with no additional validation or policy-driven flagging.',
				),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			start: z.string().describe('The start date of the booking.'),
			end: z.string().describe('The end date of the booking.'),
			resource: id.describe(
				'The _id of the resource associated with the booking.',
			),
			description: z
				.string()
				.optional()
				.describe('The description of the booking.'),
			title: z.string().optional().describe('The title of the booking.'),
			isTentative: z
				.boolean()
				.optional()
				.describe('Determines whether the booking is confirmed or not.'),
			serviceSlots: map
				.optional()
				.describe(
					'Determines whether the booking has buffer slots before and after.',
				),
			extras: z
				.array(map)
				.optional()
				.describe(
					'Contains all the extra fees associated with the booking. You can enter the id of the one-off that will be used as an extra and its quantity.',
				),
			isFree: z
				.boolean()
				.optional()
				.describe('Determines whether the booking is free or not.'),
			member: id
				.optional()
				.describe('The _id of the member associated with the booking.'),
			company: id
				.optional()
				.describe('The _id of the company associated with the booking.'),
			members: z
				.array(id)
				.optional()
				.describe(
					'An array containing a list of all the _ids of teammates associated with the booking. This is possible if the member associated with the booking is part of a company - these company members can be added here.',
				),
			visitors: z
				.array(id)
				.optional()
				.describe(
					'An array containg a list of all the _ids of external visitors associated with the booking.',
				),
			recurrence: map
				.optional()
				.describe('Determines the recurrence rules for the booking.'),
			source: z
				.string()
				.optional()
				.describe('Shows where the booking was created'),
		})
		.refine(
			(value) => value.member !== undefined || value.company !== undefined,
			'Give the member or company it is for',
		),
	'bookings.cancel': z.strictObject({
		bookingId: segment.describe('booking id'),
		isSilent: z
			.boolean()
			.optional()
			.describe(
				'Whether to send notifications to the member. If true, a notification will not be sent. If false or not passed at all, the notification will be sent as normal.',
			),
		skipCancellationPolicy: z
			.boolean()
			.optional()
			.describe(
				'Whether to calculate a cancellation fee. If true, the cancellation fee will be skipped. If false or not passed at all, a cancellation fee will be generated based on the cancellation policy for the resource.',
			),
	}),
	'bookings.count': z.strictObject({}),
	'bookings.get': z.strictObject({ bookingId: segment.describe('booking id') }),
	'bookings.update': z.strictObject({
		bookingId: segment.describe('booking id'),
		isSilent: z
			.boolean()
			.optional()
			.describe(
				'Whether to send notifications to the member. If true, a notification will not be sent. If false or not passed at all, the notification will be sent as normal.',
			),
		enforceBookingPolicy: z
			.boolean()
			.optional()
			.describe(
				'Whether to enforce the booking policy and member validation rules for this request. If true, member validations (business hours, min/max duration, future-booking limits, credits-only rule, recurrence span) and booking-policy-driven tentative/approval flagging are applied. If false or not passed at all, the request behaves as it does today, with no additional validation or policy-driven flagging.',
			),
		properties: map
			.optional()
			.describe(
				'An object that contains all custom properties that can be applied to the item.',
			),
		start: z.string().describe('The start date of the booking.'),
		end: z.string().describe('The end date of the booking.'),
		resource: id.describe(
			'The _id of the resource associated with the booking.',
		),
		description: z
			.string()
			.optional()
			.describe('The description of the booking.'),
		title: z.string().optional().describe('The title of the booking.'),
		isTentative: z
			.boolean()
			.optional()
			.describe('Determines whether the booking is confirmed or not.'),
		serviceSlots: map
			.optional()
			.describe(
				'Determines whether the booking has buffer slots before and after.',
			),
		extras: z
			.array(map)
			.optional()
			.describe(
				'Contains all the extra fees associated with the booking. You can enter the id of the one-off that will be used as an extra and its quantity.',
			),
		isFree: z
			.boolean()
			.optional()
			.describe('Determines whether the booking is free or not.'),
		recurrence: map
			.optional()
			.describe('Determines the recurrence rules for the booking.'),
		member: id
			.optional()
			.describe('The _id of the member associated with the booking.'),
		company: id
			.optional()
			.describe('The _id of the company associated with the booking.'),
		members: z
			.array(id)
			.optional()
			.describe(
				'An array containing a list of all the _ids of teammates associated with the booking. This is possible if the member associated with the booking is part of a company - these company members can be added here.',
			),
		visitors: z
			.array(id)
			.optional()
			.describe(
				'An array containg a list of all the _ids of external visitors associated with the booking.',
			),
		customPrice: z
			.number()
			.optional()
			.describe(
				'Used if you want to set a custom price for the booking and ignore the standard rate.',
			),
	}),
	'bookings.delete': z.strictObject({
		bookingId: segment.describe('booking id'),
		isSilent: z
			.boolean()
			.optional()
			.describe(
				'Whether to send notifications to the member. If true, a notification will not be sent. If false or not passed at all, the notification will be sent as normal.',
			),
	}),
	'bookings.listOccurrences': z.strictObject({
		id: id.optional().describe('Filter by the _id of the booking.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		company: id.optional().describe('Filter by company id.'),
		member: id.optional().describe('Filter by member id.'),
		location: id.optional().describe('Filter by location id.'),
		locationIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		resource: id.optional().describe('Filter by the resource id.'),
		resourceIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Filter occurrences by whether the underlying booking is canceled or not.',
			),
		isTentative: z
			.boolean()
			.optional()
			.describe(
				"Filter occurrences by the underlying booking's tentative (not confirmed) status. This matches the static tentative field set at booking creation time (e.g. via a booking policy that requires approval); it does not evaluate the dynamic per-occurrence tentative state that is computed at read time from the booking's accounted period.",
			),
		seriesStart: instant.describe(
			'Filter bookings based on the start date of the series or standalone booking. For recurring bookings, this refers to the start of the entire series (i.e., the first occurrence). For one-off bookings, it refers to the booking’s own start time. Date comparison filters ($gt, $gte, $lt, $lte) are accepted, but operators are ignored: only the date value is used.',
		),
		seriesEnd: instant.describe(
			'Filter bookings based on the end date of the series or standalone booking. For recurring bookings, this refers to the end of the first occurrence (as returned by /bookings) or the end of each instance (in /bookings/occurrences). For one-off bookings, it refers to the booking’s own end time. Date comparison filters ($gt, $gte, $lt, $lte) are accepted, but operators are ignored: only the date value is used.',
		),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as createdAt:desc.'),
	}),
	'bookings.check': z.strictObject({
		_id: id
			.optional()
			.describe(
				"The _id of the existing booking which you'd like to edit. This parameter is used only when validating changes to existing bookings.",
			),
		resource: id.describe(
			'The _id of the resource for which the booking is going to be created.',
		),
		start: z.string().describe('Contains the start date of the booking.'),
		end: z.string().describe('Contains the end date of the booking.'),
		member: id
			.optional()
			.describe(
				'Contains the _id of the member associated with the booking summary request.',
			),
		company: id
			.optional()
			.describe(
				'Contains the _id of the team associated with the booking summary request.',
			),
		editFrom: z
			.string()
			.optional()
			.describe(
				'The date from which the booking occurrences are going to be edited. If no value is provided, fees are calculated from the start date of the booking, and the credits and reaccounting checks use the current date.',
			),
	}),
	'organization.listBusinessHours': z.strictObject({
		location: id.optional().describe('Filter by location id.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'charges.list': z.strictObject({
		id: id.optional().describe('Filter by the _id of the charge.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		status: z
			.string()
			.optional()
			.describe(
				'Filter by status of the invoice, credit note, or overpayment.',
			),
		statusIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		payment: id
			.optional()
			.describe(
				'Filter by reference to the invoice, to which the charge belongs to.',
			),
		source: z
			.string()
			.optional()
			.describe(
				'Filter by the source of the charge. The source will be an accounting integration if the charge is synced from an integration.',
			),
		dateFrom: instant.optional().describe('At or after this.'),
		dateBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as createdAt:desc.'),
	}),
	'charges.create': z.strictObject({
		payment: id.describe('The payment for which the charge should be created'),
		date: z.string().describe('The date of the charge'),
		amount: z.number().positive().describe('The amount of the charge.'),
		account: z
			.string()
			.describe('The account with which the charge will be associated.'),
		reference: z
			.string()
			.optional()
			.describe('A short description of the charge'),
		providerChargeReference: z
			.string()
			.optional()
			.describe(
				'Provider payment gateway charge reference used for reconciliation and operational tooling.',
			),
		status: z
			.enum(['pending', 'fail', 'success', 'refund'])
			.optional()
			.describe(
				'success counts as money received, and is what OfficeRnD sets when you give none.',
			),
		source: z
			.string()
			.optional()
			.describe(
				'The origin of the charge, you should denote entries created from the API accordingly.',
			),
	}),
	'charges.update': z.strictObject({
		chargeId: segment.describe('Id of the charge.'),
		payment: id.describe(
			'The id of the payment for which the charge should be updated',
		),
		date: z.string().optional().describe('The date of the charge'),
		amount: z
			.number()
			.positive()
			.optional()
			.describe('The amount of the charge.'),
		reference: z
			.string()
			.optional()
			.describe('A short description of the charge'),
		providerChargeReference: z
			.string()
			.optional()
			.describe(
				'Provider payment gateway charge reference used for reconciliation and operational tooling.',
			),
		status: z
			.enum(['pending', 'fail', 'success', 'refund'])
			.describe(
				'Send the status the charge has, as charges.list shows it, unless you want to change it. success counts as money received.',
			),
	}),
	'charges.delete': z.strictObject({
		chargeId: segment.describe('Id of the charge.'),
	}),
	'checkins.checkIn': z.strictObject({
		memberId: segment.describe('member id'),
		location: id.describe(
			'The _id of the location associated with the check-in.',
		),
		start: instant.describe('Contains the start date of the check-in.'),
		end: instant.optional().describe('Contains the end date of the check-in.'),
	}),
	'checkins.checkOut': z.strictObject({
		memberId: segment.describe('member id'),
	}),
	'checkins.get': z.strictObject({
		checkinId: segment.describe('check-in id'),
	}),
	'checkins.list': z.strictObject({
		id: id.optional().describe('Filter by the _id of the check-in.'),
		company: id
			.optional()
			.describe('Filter by the company associated with the check-in.'),
		member: id.optional().describe('Filter by the member of the check-in.'),
		location: id
			.optional()
			.describe('Filter by the location associated with the check-in.'),
		source: z
			.string()
			.optional()
			.describe('Filter by the source associated with the check-in.'),
		startFrom: instant.optional().describe('At or after this.'),
		startBefore: instant.optional().describe('Before this.'),
		endFrom: instant.optional().describe('At or after this.'),
		endBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'checkins.listVisitors': z.strictObject({
		id: id.optional().describe('Filter by the _id of the check-in.'),
		company: id
			.optional()
			.describe('Filter by the company associated with the check-in.'),
		member: id.optional().describe('Filter by the member of the check-in.'),
		location: id
			.optional()
			.describe('Filter by the location associated with the check-in.'),
		source: z
			.string()
			.optional()
			.describe('Filter by the source associated with the check-in.'),
		startFrom: instant.optional().describe('At or after this.'),
		startBefore: instant.optional().describe('Before this.'),
		endFrom: instant.optional().describe('At or after this.'),
		endBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		visitor: id
			.optional()
			.describe('Filter by the visitor associated with the check-in.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'checkout.execute': z
		.strictObject({
			enforceBookingPolicy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enforce the booking policy and member validation rules when the request contains a booking. If true, member validations and booking-policy-driven tentative/approval flagging are applied to the booking checkout, and reflected in the checkout summary preview (note: policy-violation rejection is only applied at checkout, not in the summary preview).',
				),
			member: id.describe(
				"The _id of the member who is purchasing. Used to resolve the member's billing context, location, and company.",
			),
			location: id
				.optional()
				.describe(
					"Overrides the location for the order. If omitted, resolved from the member's assigned location.",
				),
			memberships: z
				.array(membershipRequestInput)
				.optional()
				.describe('Memberships to check out. Mutually exclusive with booking.'),
			fees: z
				.array(feeRequestInput)
				.optional()
				.describe(
					'One-time fees to check out. Mutually exclusive with booking.',
				),
			booking: bookingRequestInput
				.optional()
				.describe(
					'Booking to check out. Mutually exclusive with memberships/fees.',
				),
			discountCode: z
				.string()
				.optional()
				.describe(
					'A plan-level discount code. Applies the discount to all eligible plans in the order. Only one discount code is supported per checkout.',
				),
			documents: z
				.array(z.string())
				.optional()
				.describe(
					'Legal document _ids to sign during checkout. Must be provided together with signatureMeta for document signing to occur.',
				),
			options: checkoutOptionsInput.describe(
				"Controls the billing behavior for this checkout, including invoice generation, payment charging, and credit card requirements. These settings override the organization's default billing flow.",
			),
			paymentProvider: paymentProviderDetailsInput
				.optional()
				.describe(
					'Payment provider configuration for processing charges. Required when shouldChargeImmediatelly is true. Currently only Stripe is supported.',
				),
			notifications: notificationSettingsInput.describe(
				'Controls which email notifications are sent after the checkout completes.',
			),
			signatureMeta: z
				.string()
				.optional()
				.describe(
					'Base64-encoded signature data used when signing the legal documents specified in documents. Both fields must be provided together for document signing to occur.',
				),
			shouldRequestApproval: z
				.boolean()
				.optional()
				.describe(
					'When true, the checkout creates the order but does not process payment. An approval request email is sent instead of the standard checkout confirmation. Payment validation is skipped in this mode.',
				),
		})
		.refine(
			(value) =>
				(value.booking !== undefined) !==
				Boolean(value.memberships?.length || value.fees?.length),
			'Give a booking, or memberships and fees',
		),
	'checkout.preview': z
		.strictObject({
			enforceBookingPolicy: z
				.boolean()
				.optional()
				.describe(
					'Whether to enforce the booking policy and member validation rules when the request contains a booking. If true, member validations and booking-policy-driven tentative/approval flagging are applied to the booking checkout, and reflected in the checkout summary preview (note: policy-violation rejection is only applied at checkout, not in the summary preview).',
				),
			member: id.describe(
				"The _id of the member. Used to resolve the member's billing context including billing flow, currency, and company. Required for memberships/fees summaries.",
			),
			location: id
				.optional()
				.describe(
					"Overrides the location for the order. If omitted, resolved from the member's assigned location.",
				),
			memberships: z
				.array(membershipRequestInput)
				.optional()
				.describe(
					'Memberships to include in the checkout summary. Mutually exclusive with booking.',
				),
			fees: z
				.array(feeRequestInput)
				.optional()
				.describe(
					'Fees to include in the checkout summary. Mutually exclusive with booking.',
				),
			booking: bookingRequestBaseInput
				.optional()
				.describe(
					'Booking details for the checkout summary. Mutually exclusive with memberships/fees.',
				),
			discountCode: z
				.string()
				.optional()
				.describe('A discount code to apply to see its effect on pricing.'),
			cardType: z
				.string()
				.optional()
				.describe(
					'The card brand (e.g., "visa", "mastercard"). Used to calculate any card-specific processing fees in the summary.',
				),
			paymentMethod: z
				.enum(['card', 'ach'])
				.optional()
				.describe(
					'The payment method type. Used to calculate any method-specific processing fees in the summary.',
				),
		})
		.refine(
			(value) =>
				(value.booking !== undefined) !==
				Boolean(value.memberships?.length || value.fees?.length),
			'Give a booking, or memberships and fees',
		),
	'credits.getCoinBalance': z.strictObject({
		month: z.string().describe('Filter by month in the format YYYY-MM.'),
		company: id.optional().describe('Filter by company id.'),
		member: id.optional().describe('Filter by member id.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'comments.list': z.strictObject({
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		targetType: z
			.enum(['payment', 'member', 'company'])
			.describe(
				'The type of the entity the comments are on. Invoices, credit notes and overpayments are all payment.',
			),
	}),
	'companies.list': z.strictObject({
		id: id
			.optional()
			.describe('The exact id of the company you are looking for.'),
		name: z
			.string()
			.optional()
			.describe('The exact name of the company you are looking for.'),
		email: z
			.string()
			.optional()
			.describe(
				'Filter by the email of the company. This returns a result only if the email is an exact match (case-insensitive).',
			),
		location: id.optional().describe('Filter by location id.'),
		status: z
			.enum([
				'active',
				'former',
				'pending',
				'inactive',
				'not_approved',
				'drop-in',
				'lead',
			])
			.optional()
			.describe('Filter by the status of the company.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		properties: z
			.record(z.string(), z.string())
			.optional()
			.describe('Values of custom properties, by key.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as createdAt:desc.'),
	}),
	'companies.create': z.strictObject({
		properties: map
			.optional()
			.describe(
				'An object that contains all custom properties that can be applied to the item.',
			),
		startDate: instant.describe('The start date of the company.'),
		location: id.describe('The location of the company.'),
		name: z.string().describe('The name of the company.'),
		description: z
			.string()
			.optional()
			.describe('The description of the company.'),
		email: z.string().optional().describe('The email of the company.'),
		image: z.string().optional().describe('The logo/image URL of the company.'),
		url: z.string().optional().describe('The website URL of the company.'),
		address: addressRequestInput
			.optional()
			.describe('The address of the company.'),
		hasActiveMembersAllowance: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether the "Active members allowance" setting is enabled.',
			),
		activeMembersAllowanceLimit: z
			.number()
			.optional()
			.describe(
				'The limit of active member seats that can be added to the company.',
			),
	}),
	'companies.get': z.strictObject({
		companyId: segment.describe('company id'),
	}),
	'companies.update': z
		.strictObject({
			companyId: segment.describe('company id'),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			startDate: instant.optional().describe('The start date of the company.'),
			location: id.optional().describe('The location of the company.'),
			name: z.string().optional().describe('The name of the company.'),
			description: z
				.string()
				.optional()
				.describe('The description of the company.'),
			image: z
				.string()
				.optional()
				.describe('The logo/image URL of the company.'),
			url: z.string().optional().describe('The website URL of the company.'),
			address: addressRequestInput
				.optional()
				.describe('The address of the company.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'companies.setBilling': z
		.strictObject({
			companyId: segment.describe('company id'),
			email: z.string().optional().describe('The email of the company.'),
			billingDetails: companyBillingDetailsRequestInput
				.optional()
				.describe('The billing details of the company.'),
			portalPrivacy: portalPrivacyRequestInput
				.optional()
				.describe('The portal privacy settings of the company.'),
			hasActiveMembersAllowance: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the "Active members allowance" setting is enabled.',
				),
			activeMembersAllowanceLimit: z
				.number()
				.optional()
				.describe(
					'The limit of active member seats that can be added to the company.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'companies.delete': z.strictObject({
		companyId: segment.describe('company id'),
	}),
	'contracts.list': z.strictObject({
		id: id.optional().describe('Filter by the exact id of the contract.'),
		company: id
			.optional()
			.describe('Filter by the id of the company associated with the contract'),
		location: id
			.optional()
			.describe(
				'Filter by the id of the location associated with the contract.',
			),
		status: z
			.enum(['signed', 'draft', 'terminated', 'not_signed', 'canceled'])
			.optional()
			.describe('Filter by the status of the contract.'),
		stage: z
			.enum([
				'terminated',
				'served_notice',
				'active',
				'up_for_renewal',
				'not_renewed',
				'expired',
				'rolling',
			])
			.optional()
			.describe('Filter by the stage of the contract.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as createdAt:desc.'),
	}),
	'contracts.create': z.strictObject({
		notice: noticeMonthsInput
			.optional()
			.describe('The number of months notice period for the contract.'),
		properties: map
			.optional()
			.describe(
				'An object that contains all custom properties that can be applied to the item.',
			),
		documentType: z
			.string()
			.describe(
				'The type of the contract. Check "Settings"->"Platform"->"Contracts" to see what types are available.',
			),
		company: id.describe(
			'The _id of the company associated with the contract.',
		),
		member: id.describe('The _id of the member associated with the contract.'),
		location: id
			.optional()
			.describe('The _id of the location associated with the contract.'),
		deal: addDealInput
			.optional()
			.describe('External CRM deal information associated with the contract.'),
		startDate: z.string().describe('The start date of the contract.'),
		endDate: z.string().optional().describe('The end date of the contract.'),
		plans: z
			.array(addPlanInput)
			.describe(
				'An array containing all recurring plans that will be associated with the contract.',
			),
		oneOffPlans: z
			.array(addOneOffInput)
			.describe(
				'An array containing all one-off plans that will be associated with the contract.',
			),
		resources: z
			.array(addResourceInput)
			.describe(
				'An array containing all resources that will be associated with the contract.',
			),
		legalDocuments: z
			.array(z.string())
			.optional()
			.describe(
				'An array with the ids of the legal documents attached to the contract.',
			),
		addendum: z.string().optional().describe('An addendum to the contract.'),
		number: z
			.string()
			.optional()
			.describe(
				"The number/name of the contract. If not written it will be automatically generated using organization's settings",
			),
		isRolling: z
			.boolean()
			.optional()
			.describe(
				'A true/false value that decides if the contract is rolling or not',
			),
		percentagePriceIncrease: z
			.number()
			.optional()
			.describe('Percentage price increase of the contract.'),
		type: z
			.enum(['renewal', 'expansion', 'new'])
			.optional()
			.describe('The type of the contract.'),
	}),
	'contracts.count': z.strictObject({
		id: id.optional().describe('Filter by the exact id of the contract.'),
		company: id
			.optional()
			.describe('Filter by the id of the company associated with the contract'),
		location: id
			.optional()
			.describe(
				'Filter by the id of the location associated with the contract.',
			),
		status: z
			.enum(['signed', 'draft', 'terminated', 'not_signed', 'canceled'])
			.optional()
			.describe('Filter by the status of the contract.'),
		stage: z
			.enum([
				'terminated',
				'served_notice',
				'active',
				'up_for_renewal',
				'not_renewed',
				'expired',
				'rolling',
			])
			.optional()
			.describe('Filter by the stage of the contract.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		countBy: z
			.enum(['status', 'company', 'location'])
			.optional()
			.describe('The field to count by'),
	}),
	'contracts.get': z.strictObject({
		contractId: segment.describe('contract id'),
	}),
	'contracts.update': z.strictObject({
		contractId: segment.describe('contract id'),
		properties: map.describe(
			'Custom properties to add or update on the contract. Keys not included in this object are preserved.',
		),
	}),
	'contracts.delete': z.strictObject({
		contractId: segment.describe('contract id'),
	}),
	'contracts.sign': z.strictObject({
		contractId: segment.describe('contract id'),
	}),
	'contracts.terminate': z.strictObject({
		contractId: segment.describe('contract id'),
		date: instant.optional().describe('The date of the termination.'),
		reasonKey: z
			.string()
			.optional()
			.describe('The reason for the termination.'),
		comments: z.string().optional().describe('Comments about the termination.'),
	}),
	'credits.list': z.strictObject({
		company: id.optional().describe('Filter by company id.'),
		member: id.optional().describe('Filter by member id.'),
		validFromFrom: instant.optional().describe('At or after this.'),
		validFromBefore: instant.optional().describe('Before this.'),
		validToFrom: instant.optional().describe('At or after this.'),
		validToBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'credits.create': z
		.strictObject({
			count: z.number().positive().describe('The number of credits granted.'),
			validFor: z
				.enum(['rates', 'resourceTypes', 'all'])
				.optional()
				.describe('The valid for of the credits.'),
			resourceTypes: z
				.array(z.string())
				.optional()
				.describe('The resource types for which the credits are applied.'),
			company: id
				.optional()
				.describe(
					'The _id of the company with which the credits are associated.',
				),
			member: id
				.optional()
				.describe(
					'The _id of the member with which the credits are associated.',
				),
			resourceRates: z
				.array(z.string())
				.optional()
				.describe(
					'An array that contains the _ids of the resource rates for which the credits will be valid. If left empty the credits will be valid for all rates.',
				),
			intervalLength: z
				.enum(['month', 'once'])
				.optional()
				.describe(
					'Determines the recurrence of the credits. Can be either "month" or "once". If unspecified the credits issued will be set as "once".',
				),
			startDate: z
				.string()
				.optional()
				.describe(
					'The start date of the monthly recurring credits. Should be used only for credits with "intervalLength" set to "month".',
				),
			endDate: z
				.string()
				.optional()
				.describe(
					'The end date of the monthly recurring credits. Should be used only for credits with "intervalLength" set to "month".',
				),
			validFrom: z
				.string()
				.optional()
				.describe('From when the credits can be used.'),
			validTo: z
				.string()
				.optional()
				.describe(
					'Until when the credits can be used, for monthly credits and for those given once.',
				),
		})
		.refine(
			(value) => value.member !== undefined || value.company !== undefined,
			'Give the member or company it is for',
		),
	'credits.get': z.strictObject({ creditsId: segment.describe('credits id') }),
	'credits.update': z
		.strictObject({
			creditsId: segment.describe('Id of the credits.'),
			count: z
				.number()
				.min(0)
				.optional()
				.describe('The number of credits granted.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'credits.delete': z.strictObject({
		creditsId: segment.describe('Id of the credits.'),
	}),
	'organization.listCustomProperties': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'events.list': z.strictObject({
		location: id.optional().describe('Filter by event location id.'),
		startFrom: instant.optional().describe('At or after this.'),
		startBefore: instant.optional().describe('Before this.'),
		endFrom: instant.optional().describe('At or after this.'),
		endBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'events.create': z.strictObject({
		title: z.string().describe('The title of the event.'),
		location: id.describe('The location of the event.'),
		start: z.string().describe('The start date of the event.'),
		end: z.string().describe('The end date of the event.'),
		links: z
			.array(z.string())
			.optional()
			.describe(
				'An array containing all the links associated with the events.',
			),
		description: z
			.string()
			.optional()
			.describe('The description of the event.'),
		where: z
			.string()
			.optional()
			.describe('A description of where the event will be taking place.'),
		limit: z
			.number()
			.optional()
			.describe('The number of participants that this event will host.'),
		company: id
			.optional()
			.describe(
				'The _id of the company that will be associated with the event.',
			),
		image: z
			.string()
			.optional()
			.describe('The image link associated with the event.'),
		timezone: z.string().optional().describe('The timezone of the event.'),
		member: id
			.optional()
			.describe('The _id of the member associated with the event.'),
		locations: z
			.array(id)
			.optional()
			.describe(
				'An array of location ids describing where the event is visible.',
			),
	}),
	'events.count': z.strictObject({}),
	'events.get': z.strictObject({ eventId: segment.describe('event id') }),
	'events.update': z
		.strictObject({
			eventId: segment.describe('Id of the event.'),
			title: z.string().optional().describe('The title of the event.'),
			where: z
				.string()
				.optional()
				.describe('A description of where the event will be taking place.'),
			member: id
				.optional()
				.describe('The _id of the member associated with the event.'),
			locations: z
				.array(id)
				.optional()
				.describe(
					'An array of location ids describing where the event is visible.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'events.delete': z.strictObject({
		eventId: segment.describe('Id of the event.'),
	}),
	'fees.list': z.strictObject({
		id: id.optional().describe('Filter by fee id.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		company: id.optional().describe('Filter by company id.'),
		member: id.optional().describe('Filter by member id.'),
		location: id.optional().describe('Filter by location id.'),
		plan: id.optional().describe('Filter by plan id.'),
		issueDateFrom: instant.optional().describe('At or after this.'),
		issueDateBefore: instant.optional().describe('Before this.'),
		isRefundable: z
			.boolean()
			.optional()
			.describe('Filter by whether the fee is refundable (e.g. deposit).'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'fees.create': z
		.strictObject({
			shouldUseCoins: z
				.boolean()
				.optional()
				.describe(
					"Used to determine whether the fee you want to add should use coins valid for one-off fees. In order for this to work the fee you're adding must have a plan selected.",
				),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			name: z.string().describe('The name of the fee.'),
			issueDate: z.string().describe('The issue date of the fee.'),
			location: id.describe('The _id of the location of the fee.'),
			plan: id.describe('The _id of the plan of the fee.'),
			price: z.number().describe('The price of the fee.'),
			member: id
				.optional()
				.describe('The _id of the member associated with the fee.'),
			company: id
				.optional()
				.describe('The _id of the company associated with the fee.'),
			quantity: z
				.number()
				.optional()
				.describe(
					'The quantity of the fee. If ommited, the quantity will be set to 1.',
				),
			shouldBillInAdvance: z
				.boolean()
				.optional()
				.describe(
					'If true, the one-off charge is billed in advance (respecting its date). By default one-off charges are not billed in advance.',
				),
			isPersonal: z
				.boolean()
				.optional()
				.describe(
					'If true, the one-off charge is billed to the assigned member and not to the company.',
				),
		})
		.refine(
			(value) => value.member !== undefined || value.company !== undefined,
			'Give the member or company it is for',
		),
	'fees.count': z.strictObject({}),
	'fees.get': z.strictObject({ feeId: segment.describe('fee id') }),
	'fees.update': z
		.strictObject({
			feeId: segment.describe('fee id'),
			shouldUseCoins: z
				.boolean()
				.optional()
				.describe(
					"Used to determine whether the fee you want to add should use coins valid for one-off fees. In order for this to work the fee you're adding must have a plan selected.",
				),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			name: z.string().optional().describe('The updated name of the fee.'),
			price: z.number().optional().describe('The updated price of the fee.'),
			billToMember: z
				.boolean()
				.optional()
				.describe(
					'Alias of isPersonal. If true, the one-off charge is billed to the assigned member.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'fees.delete': z.strictObject({ feeId: segment.describe('fee id') }),
	'floors.get': z.strictObject({
		floorId: segment.describe('The id of the corresponding floor'),
	}),
	'floors.list': z.strictObject({
		id: id
			.optional()
			.describe('The exact _id of the item you are looking for.'),
		name: z
			.string()
			.optional()
			.describe('The exact name of the item you are looking for.'),
		location: id.optional().describe('Filter by location id.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'integrations.get': z.strictObject({
		integrationId: segment.describe('integration id'),
	}),
	'locations.get': z.strictObject({
		locationId: segment.describe('location id'),
	}),
	'locations.list': z.strictObject({
		id: id.optional().describe('Filter by location id.'),
		name: z
			.string()
			.optional()
			.describe('Filter by exact name of the location.'),
		isOpen: z
			.boolean()
			.optional()
			.describe(
				'Filter by the open status of the location. If true, the location is operational; if false or omitted the location is not working - either not open yet, or suspended for some other reason.',
			),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Filter by the public status of the location. If true, the location is shown in the members portal; if false or omitted the location is not displayed in the members portal.',
			),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'members.list': z.strictObject({
		id: id.optional().describe('Filter by the member id.'),
		name: z
			.string()
			.optional()
			.describe(
				'Filter by the name of the member. This returns a result only if the name is an exact match.',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Filter by the email of the member. This returns a result only if the email is an exact match.',
			),
		location: id
			.optional()
			.describe('Filter by the location id of the member.'),
		company: id.optional().describe('Filter by the company id of the member.'),
		status: z
			.enum([
				'active',
				'former',
				'pending',
				'contact',
				'not_approved',
				'drop-in',
				'lead',
			])
			.optional()
			.describe('Filter by the status of the member.'),
		statusIn: z
			.array(
				z.enum([
					'active',
					'former',
					'pending',
					'contact',
					'not_approved',
					'drop-in',
					'lead',
				]),
			)
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		isBillingPerson: z
			.boolean()
			.optional()
			.describe(
				'Filter by whether the member is the billing person for their company.',
			),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		properties: z
			.record(z.string(), z.string())
			.optional()
			.describe('Values of custom properties, by key.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as createdAt:desc.'),
	}),
	'members.create': z.strictObject({
		properties: map
			.optional()
			.describe(
				'An object that contains all custom properties that can be applied to the item.',
			),
		name: z.string().describe('The name of the member.'),
		location: id.describe('Reference to the location of the member.'),
		startDate: instant.describe('The starting date of the member.'),
		email: z
			.string()
			.optional()
			.describe('The email the member will be associated with.'),
		phone: z
			.string()
			.optional()
			.describe('The primary phone number of the member.'),
		image: z.string().optional().describe('The logo/image URL of the member.'),
		company: id
			.optional()
			.describe(
				'Reference to the company the member belongs to. If not provided, the member will not be associated with a company.',
			),
		description: z
			.string()
			.optional()
			.describe('The description/bio of the member.'),
		address: addressRequestInput
			.optional()
			.describe('The address of the member.'),
		socialProfiles: socialProfilesRequestInput
			.optional()
			.describe('Social media profiles of the member.'),
		tags: z
			.array(z.string())
			.optional()
			.describe('An array of tags associated with the member.'),
	}),
	'members.count': z.strictObject({
		id: id.optional().describe('Filter by the member id.'),
		name: z
			.string()
			.optional()
			.describe(
				'Filter by the name of the member. This returns a result only if the name is an exact match.',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Filter by the email of the member. This returns a result only if the email is an exact match.',
			),
		location: id
			.optional()
			.describe('Filter by the location id of the member.'),
		company: id.optional().describe('Filter by the company id of the member.'),
		status: z
			.enum([
				'active',
				'former',
				'pending',
				'contact',
				'not_approved',
				'drop-in',
				'lead',
			])
			.optional()
			.describe('Filter by the status of the member.'),
		statusIn: z
			.array(
				z.enum([
					'active',
					'former',
					'pending',
					'contact',
					'not_approved',
					'drop-in',
					'lead',
				]),
			)
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		isBillingPerson: z
			.boolean()
			.optional()
			.describe(
				'Filter by whether the member is the billing person for their company.',
			),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		properties: z
			.record(z.string(), z.string())
			.optional()
			.describe('Values of custom properties, by key.'),
		countBy: z
			.enum(['status', 'company', 'location'])
			.optional()
			.describe('The field to count by'),
	}),
	'members.get': z.strictObject({ memberId: segment.describe('member id') }),
	'members.update': z
		.strictObject({
			memberId: segment.describe('member id'),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'The new name of the member. If not provided, the name will not be updated.',
				),
			startDate: instant
				.optional()
				.describe('The starting date of the member.'),
			phone: z
				.string()
				.optional()
				.describe('The primary phone number of the member.'),
			address: addressRequestInput
				.optional()
				.describe('The address of the member.'),
			socialProfiles: socialProfilesRequestInput
				.optional()
				.describe('Social media profiles of the member.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'members.setBilling': z
		.strictObject({
			memberId: segment.describe('member id'),
			email: z
				.string()
				.optional()
				.describe('The email the member will be associated with.'),
			isBillingPerson: z
				.boolean()
				.optional()
				.describe(
					'True if the member is the billing person of his company and receives all the invoices.',
				),
			isContactPerson: z
				.boolean()
				.optional()
				.describe('True if the member is a contact person in his company.'),
			billingDetails: memberBillingDetailsRequestInput
				.optional()
				.describe('The billing details of the member.'),
			portalPrivacy: portalPrivacyRequestInput
				.optional()
				.describe('The portal privacy settings of the member.'),
			tags: z
				.array(z.string())
				.optional()
				.describe(
					'An array of tags associated with the member. Replaces the stored array entirely.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'members.delete': z.strictObject({ memberId: segment.describe('member id') }),
	'members.setPortalAccess': z.strictObject({
		memberId: segment.describe('member id'),
		isPortalAccessEnabled: z
			.boolean()
			.describe(
				'Determines whether the member has access to the members portal.',
			),
		shouldSendInvitation: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Controls the invitation email. If omitted, the default behavior applies: a welcome email is sent when the member gets portal access for the first time, and nothing is sent when the member already has access. When false, this request does not send an email, even when the member gets portal access for the first time.',
			),
	}),
	'members.setCompany': z.strictObject({
		memberId: segment.describe('member id'),
		company: id.describe(
			'Reference to the company the member should belong to.',
		),
	}),
	'members.setStatus': z.strictObject({
		memberId: segment.describe('member id'),
		status: z
			.enum(['former', 'contact', 'auto'])
			.describe(
				'New member lifecycle status. Use "auto" to clear explicit status and let the system recalculate it.',
			),
	}),
	'memberships.list': z.strictObject({
		id: id.optional().describe('Filter by membership id.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		company: id.optional().describe('Filter by company id.'),
		companyIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		member: id.optional().describe('Filter by member id.'),
		memberIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		calculatedStatus: z
			.enum(['not_started', 'active', 'expired', 'not_approved'])
			.optional()
			.describe(
				'Filter by the calculated status of the membership (e.g. active, expired, not_started, not_approved).',
			),
		location: id.optional().describe('Filter by location id.'),
		plan: id.optional().describe('Filter by plan id.'),
		planIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		properties: z
			.record(z.string(), z.string())
			.optional()
			.describe('Values of custom properties, by key.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'memberships.create': z
		.strictObject({
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			name: z.string().describe('The name of the membership.'),
			startDate: z.string().describe('The start date of the membership.'),
			location: id.describe('The location of the membership.'),
			plan: id.describe('The _id of the plan associated with the membership.'),
			endDate: z
				.string()
				.optional()
				.describe('The end date of the membership.'),
			member: id
				.optional()
				.describe('The _id of the member associated with the membership.'),
			company: id
				.optional()
				.describe('The _id of the company associated with the membership.'),
			isPersonal: z
				.boolean()
				.optional()
				.describe('If enabled, the membership will be charged to the member.'),
			type: z
				.enum(['month_to_month', 'fixed'])
				.optional()
				.describe(
					'The type of the membership. If "fixed", the membership will be charged for a fixed period of time and the end date is required.',
				),
			intervalLength: z
				.enum(['once', 'hour', 'day', 'month'])
				.optional()
				.describe(
					'The membership interval. It could be "once", "hour", "day", or "month".',
				),
			price: z.number().optional().describe('The price of the membership.'),
			deposit: z
				.number()
				.optional()
				.describe('The deposit amount for the membership.'),
		})
		.refine(
			(value) => value.member !== undefined || value.company !== undefined,
			'Give the member or company it is for',
		),
	'memberships.count': z.strictObject({}),
	'memberships.get': z.strictObject({
		membershipId: segment.describe('membership id'),
	}),
	'memberships.update': z
		.strictObject({
			membershipId: segment.describe('membership id'),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			price: z.number().optional().describe('The price of the membership.'),
			startDate: z
				.string()
				.optional()
				.describe('The start date of the membership.'),
			endDate: z
				.string()
				.optional()
				.describe('The end date of the membership.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'memberships.delete': z.strictObject({
		membershipId: segment.describe('membership id'),
	}),
	'opportunities.list': z.strictObject({
		id: id.optional().describe('Filter by the id of the opportunity'),
		company: id.optional().describe('Filter by company id.'),
		member: id.optional().describe('Filter by member id.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'opportunities.create': z.strictObject({
		properties: map
			.optional()
			.describe(
				'An object that contains all custom properties that can be applied to the item.',
			),
		name: z.string().describe('The full name of the opportunity.'),
		company: id
			.optional()
			.describe(
				'The _id of the contact company associated with the opportunity. Either a member or a company is necessary to create an opportunity.',
			),
		member: id
			.optional()
			.describe(
				'The _id of the contact member associated with the opportunity. Either a member or a company is necessary to create an opportunity.',
			),
		status: z
			.string()
			.optional()
			.describe('The _id of the status associated with the opportunity.'),
		probability: z
			.number()
			.optional()
			.describe(
				'The probability of the deal, it should match the percentage associated with the status of the opportunity.',
			),
		startDate: instant
			.optional()
			.describe('The start date of the opportunity.'),
		dealSize: z
			.number()
			.optional()
			.describe('The size of the deal in currency.'),
		membersCount: z
			.number()
			.optional()
			.describe('The number of members that come with the opportunity.'),
		resources: z
			.array(id)
			.optional()
			.describe(
				'Array containing all the _ids of resources associated with the opportunity.',
			),
		requestedPlans: z
			.array(z.string())
			.optional()
			.describe(
				'Array containing all the _ids of plans that were requested for the opportunity.',
			),
	}),
	'opportunities.count': z.strictObject({}),
	'opportunities.get': z.strictObject({
		opportunityId: segment.describe('opportunity id'),
	}),
	'opportunities.update': z
		.strictObject({
			opportunityId: segment.describe('opportunity id'),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			name: z.string().optional().describe('The full name of the opportunity.'),
			startDate: instant
				.optional()
				.describe('The start date of the opportunity.'),
			status: z
				.string()
				.optional()
				.describe('The _id of the status of the opportunity.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'opportunities.delete': z.strictObject({
		opportunityId: segment.describe('opportunity id'),
	}),
	'opportunities.listStatuses': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'organization.get': z.strictObject({}),
	'dayPasses.list': z.strictObject({
		id: id.optional().describe('Filter by the _id of the set of passes.'),
		company: id
			.optional()
			.describe(
				'Filter by the _id of the company with which the passes are associated.',
			),
		member: id
			.optional()
			.describe(
				'Filter by the _id of the member with which the passes are associated.',
			),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'dayPasses.create': z
		.strictObject({
			startDate: instant.describe(
				'The start date of the monthly recurring passes. Should be used only for credits with "intervalLength" set to "month".',
			),
			count: z.number().positive().describe('The number of passes granted.'),
			intervalLength: z
				.enum(['month', 'once'])
				.describe(
					'month gives the passes again each month, once gives them one time.',
				),
			endDate: instant
				.optional()
				.describe(
					'The end date of the monthly recurring passes. Should be used only for credits with "intervalLength" set to "month".',
				),
			company: id
				.optional()
				.describe(
					'The _id of the company with which the passes are associated.',
				),
			member: id
				.optional()
				.describe(
					'The _id of the member with which the passes are associated.',
				),
			isPersonal: z
				.boolean()
				.describe(
					'Shows if the set of passes is for a single member or if its shared for a company.',
				),
			resourceType: z
				.string()
				.describe('The type of the resource associated to the set of passes.'),
		})
		.refine(
			(value) => value.member !== undefined || value.company !== undefined,
			'Give the member or company it is for',
		),
	'dayPasses.get': z.strictObject({ passesId: segment.describe('passes id') }),
	'dayPasses.update': z
		.strictObject({
			passesId: segment.describe('passes id'),
			count: z
				.number()
				.min(0)
				.optional()
				.describe('The updated number of passes granted.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'dayPasses.delete': z.strictObject({
		passesId: segment.describe('passes id'),
	}),
	'paymentDetails.list': z.strictObject({
		member: id.optional().describe('Filter by member.'),
		company: id.optional().describe('Filter by company.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'paymentDetails.delete': z.strictObject({
		paymentDetailsId: segment.describe('payment details id'),
		member: id
			.optional()
			.describe('The member for which the card is recorded.'),
		company: id
			.optional()
			.describe('The company for which the card is recorded.'),
	}),
	'invoices.allocateCredit': z.strictObject({
		paymentId: segment.describe('overpayment/credit note id'),
		target: z
			.string()
			.describe(
				'If payment is an invoice, a reference to the credit note, sourcing the credit. If payment is a credit note, a reference to the invoice the credit is allocated to.',
			),
		amount: z.number().positive().describe('The allocated amount.'),
		accounting: accountingResultInput
			.optional()
			.describe('The accounting data for the allocation.'),
	}),
	'invoices.list': z.strictObject({
		id: id.optional().describe('Filter by a list of payment ids'),
		member: id.optional().describe('Filter by member id of the payment.'),
		company: id.optional().describe('Filter by company id of the payment.'),
		dateFrom: instant.optional().describe('At or after this.'),
		dateBefore: instant.optional().describe('Before this.'),
		dueDateFrom: instant.optional().describe('At or after this.'),
		dueDateBefore: instant.optional().describe('Before this.'),
		number: z
			.string()
			.optional()
			.describe('Filter by the document number for the payment.'),
		location: id.optional().describe('Filter by location id of the payment.'),
		documentType: z
			.enum(['creditNote', 'invoice', 'overpayment', 'paymentCharge'])
			.optional()
			.describe(
				'Filter by the type of the document. It could be either invoice, creditNote, or overpayment. If omitted, invoice is assumed.',
			),
		status: z
			.string()
			.optional()
			.describe(
				'Filter by status of the invoice, credit note, or overpayment.',
			),
		statusIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as createdAt:desc.'),
	}),
	'invoices.createOverpayment': z
		.strictObject({
			date: z.string().describe('The issue date of the overpayment.'),
			location: id.describe(
				'A reference to the location the overpayment is issued for.',
			),
			lines: z
				.array(addOverpaymentLineInput)
				.min(1)
				.describe('The line items of the overpayment.'),
			member: id
				.optional()
				.describe('A reference to the member the payment is issued for.'),
			company: id
				.optional()
				.describe('A reference to the company the overpayment is issued for.'),
			currency: z
				.string()
				.optional()
				.describe('The currency of the overpayment.'),
			currencyConversionRate: z
				.number()
				.optional()
				.describe(
					"The conversion rate for the currency of the payment. If the payment's currency is different from the default currency, this rate will be used to convert the payment amount to the default currency.",
				),
			chargeMethod: z
				.string()
				.optional()
				.describe('The charge method of the overpayment.'),
			number: z
				.string()
				.optional()
				.describe('The payment number of the overpayment.'),
			accounting: accountingRequestInput
				.optional()
				.describe('The accounting data of the overpayment.'),
		})
		.refine(
			(value) => value.member !== undefined || value.company !== undefined,
			'Give the member or company it is for',
		),
	'invoices.count': z.strictObject({}),
	'invoices.listEInvoices': z
		.strictObject({
			payment: id
				.optional()
				.describe(
					'The id of the invoice or credit note. Use paymentIn for several.',
				),
			paymentIn: z
				.array(z.string())
				.min(1)
				.max(10)
				.optional()
				.describe('One or more of these.'),
		})
		.refine(
			(value) =>
				(value.payment !== undefined) !== (value.paymentIn !== undefined),
			'Give payment or paymentIn, not both',
		),
	'invoices.get': z.strictObject({
		paymentId: segment.describe('invoice/overpayment/credit note id'),
	}),
	'invoices.update': z
		.strictObject({
			paymentId: segment.describe('invoice/overpayment/credit note id'),
			properties: map
				.optional()
				.describe(
					'An object that contains all custom properties that can be applied to the item.',
				),
			number: z
				.string()
				.optional()
				.describe('The new document number of the payment.'),
			accounting: accountingRequestInput
				.nullable()
				.optional()
				.describe(
					'The new accounting details, all of them. null disconnects the record from the accounting app.',
				),
			isSent: z
				.boolean()
				.optional()
				.describe(
					'Indicates whether the payment has been sent to the customer.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'invoices.listDocuments': z.strictObject({
		paymentId: segment.describe('invoice/overpayment/credit note id'),
	}),
	'invoices.listPaymentMethods': z.strictObject({
		locations: z.array(id).min(1).optional().describe('Filter by location ids'),
	}),
	'invoices.setAllocationAccounting': z.strictObject({
		allocationId: segment.describe('Id of the allocated payment'),
		paymentId: segment.describe('invoice/overpayment/credit note id'),
		provider: z.string().describe('The name of the accounting provider.'),
		providerId: id
			.optional()
			.describe('The id of the payment in the accounting provider.'),
		externalOrgId: id.describe(
			'The organization id in the accounting provider.',
		),
		deepLink: z
			.string()
			.optional()
			.describe('A deep link to the payment in the accounting provider.'),
		lastSync: z
			.string()
			.optional()
			.describe(
				'The date of the last sync of the payment with the accounting integration.',
			),
		error: z
			.string()
			.optional()
			.describe(
				'An error message with more details about the reason of the failure.',
			),
	}),
	'plans.count': z.strictObject({}),
	'plans.get': z.strictObject({ planId: segment.describe('plan id') }),
	'plans.list': z.strictObject({
		id: id.optional().describe('Filter by plan id.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		name: z
			.string()
			.optional()
			.describe('Filter by the exact name of the plan.'),
		code: z.string().optional().describe('Filter by the code of the plan.'),
		location: id.optional().describe('Filter by location'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'posts.list': z.strictObject({
		id: z.array(id).min(1).optional().describe('Filter by post id.'),
		locations: z.array(id).min(1).optional().describe('Filter by location id.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'posts.create': z.strictObject({
		title: z.string().describe('The title of the post.'),
		description: z.string().describe('The content of the post.'),
		locations: z
			.array(id)
			.describe(
				'An array with the ids of all locations in which the post is visible.',
			),
		isPinned: z
			.boolean()
			.optional()
			.describe('Shows if the post is pinned to the top.'),
		type: z
			.enum(['info', 'important', 'event'])
			.optional()
			.describe('The type of the post.'),
		url: z
			.string()
			.optional()
			.describe('An additional url that is shown in the post.'),
		image: z.string().optional().describe('The url of the image of the post.'),
		member: id
			.optional()
			.describe('The _id of the member that created the post.'),
		company: id
			.optional()
			.describe('The _id of the company that created the post.'),
	}),
	'posts.get': z.strictObject({
		postId: segment.describe('The id of the corresponding post'),
	}),
	'posts.delete': z.strictObject({
		postId: segment.describe('The id of the post'),
	}),
	'proposals.list': z.strictObject({
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
		externalReference: z
			.string()
			.max(255)
			.optional()
			.describe('Exact, case-sensitive match on externalReference.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
	}),
	'proposals.createDraft': z.strictObject({
		owner: id.describe(
			'A Flex user id of a staff user of the organization, one holding a role other than member or none (custom roles count); becomes the creator of the proposal.',
		),
		member: id.describe('A Flex member of the organization.'),
		location: id.describe('A Flex location id.'),
		template: id
			.optional()
			.describe(
				"A template id from the operator. Omitted, the location's only live template is used.",
			),
		validUntil: instant.describe(
			'Calendar date; only the day matters. Send midnight UTC of that day.',
		),
		name: z.string().max(255).optional(),
		note: z.string().max(5000).optional(),
		externalReference: z
			.string()
			.max(255)
			.optional()
			.describe("The integration's own reference. Opaque and not unique."),
		metadata: z
			.record(z.string(), z.string().max(500))
			.optional()
			.describe(
				"The integration's own key-value data: at most 20 keys; keys are 1 to 40 characters of [A-Za-z0-9_-], other than prototype and the property names of JavaScript's Object.prototype (__proto__, constructor, hasOwnProperty, isPrototypeOf, propertyIsEnumerable, toLocaleString, toString, valueOf, __defineGetter__, __defineSetter__, __lookupGetter__, __lookupSetter__), which are refused with 400; values are strings of at…",
			),
	}),
	'proposals.get': z.strictObject({
		id: segment.describe('The Flex id of the proposal.'),
	}),
	'proposals.setMetadata': z.strictObject({
		id: segment.describe('The Flex id of the proposal.'),
		externalReference: z
			.string()
			.max(255)
			.optional()
			.describe(
				"The integration's own reference. Opaque and not unique. Omitted, it is cleared.",
			),
		metadata: z
			.record(z.string(), z.string().max(500))
			.optional()
			.describe(
				"The integration's own key-value data: at most 20 keys; keys are 1 to 40 characters of [A-Za-z0-9_-], other than prototype and the property names of JavaScript's Object.prototype (__proto__, constructor, hasOwnProperty, isPrototypeOf, propertyIsEnumerable, toLocaleString, toString, valueOf, __defineGetter__, __defineSetter__, __lookupGetter__, __lookupSetter__), which are refused with 400; values are strings of at…",
			),
	}),
	'visits.listReceptionFlows': z.strictObject({
		id: id.optional().describe('Filter by reception flow id.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional().describe('Filter by reception flow name.'),
		type: z.string().optional().describe('Filter by reception flow type.'),
		location: id.optional().describe('Filter by reception flow location.'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter by reception flow enabled status.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'resourceRates.count': z.strictObject({}),
	'resourceRates.getCancellationPolicy': z.strictObject({
		resourceRateId: segment.describe('resource rate id'),
	}),
	'resourceRates.get': z.strictObject({
		resourceRateId: segment.describe('resource rate id'),
	}),
	'resourceRates.list': z.strictObject({
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'resources.count': z.strictObject({}),
	'resources.get': z.strictObject({
		resourceId: segment.describe('resource id'),
	}),
	'resources.list': z.strictObject({
		id: id.optional().describe('Filter by unique resource identifier.'),
		name: z
			.string()
			.optional()
			.describe('Filter by exact name of the resource.'),
		location: id
			.optional()
			.describe('Filter by the location the resource is assigned to.'),
		type: z
			.string()
			.optional()
			.describe(
				'Filter by the type of the resource. Resource types can be extended and customized, but the default system types are: "meeting_room" (bookable meeting rooms), "team_room" (assignable private offices), "desk" (assignable dedicated desks), "desk_tr" (assignable office desks within private offices), "hotdesk" (bookable hot desks), and "desk_na" (not available desks).',
			),
		typeIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'resources.getStatus': z.strictObject({
		resourceId: segment.describe('resource id'),
	}),
	'resources.listTypes': z.strictObject({
		id: z
			.array(id)
			.min(1)
			.optional()
			.describe('Filter by the _id of the resource type.'),
		type: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Filter by the type of the resource type(s).'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'accounting.getRevenueAccount': z.strictObject({
		accountId: segment.describe('revenue account id'),
	}),
	'accounting.listRevenueAccounts': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'accounting.getCurrency': z.strictObject({
		secondaryCurrencyId: segment.describe(
			'The id of the corresponding secondary currency',
		),
	}),
	'accounting.setExchangeRate': z
		.strictObject({
			secondaryCurrencyId: segment.describe(
				'The id of the corresponding secondary currency',
			),
			exchangeRate: z
				.number()
				.positive()
				.optional()
				.describe('The exchange rate of the secondary currency.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'accounting.listCurrencies': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'accounting.getTaxRate': z.strictObject({
		taxRateId: segment.describe('tax rate id'),
	}),
	'accounting.listTaxRates': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'tickets.listComments': z.strictObject({
		ticketId: segment.describe('ticket id'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'tickets.addComment': z.strictObject({
		ticketId: segment.describe('ticket id'),
		text: z.string().describe('The text of the comment.'),
		member: id.describe('The member that posts the comment.'),
		isPublic: z
			.boolean()
			.describe(
				'Boolean that shows whether the comment is public. Comments coming from members can only have public set to "true".',
			),
	}),
	'tickets.listOptions': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'tickets.list': z.strictObject({
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'tickets.create': z.strictObject({
		type: z.string().describe('The _id of the ticket options.'),
		severity: z.string().describe('The _id of the ticket severity.'),
		priority: z.string().describe('The _id of the ticket priority'),
		member: id.describe('The _id of the member who has created the ticket.'),
		subject: z.string().describe('The ticket description.'),
		attachments: z
			.array(z.string())
			.optional()
			.describe(
				'An array of strings containing the URLs of all images attachments',
			),
		message: z.string().optional().describe('The ticket message.'),
	}),
	'tickets.count': z.strictObject({
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		modifiedAtFrom: instant.optional().describe('At or after this.'),
		modifiedAtBefore: instant.optional().describe('Before this.'),
	}),
	'tickets.get': z.strictObject({ ticketId: segment.describe('ticket id') }),
	'tickets.update': z
		.strictObject({
			ticketId: segment.describe('ticket id'),
			subject: z.string().optional().describe('The ticket description.'),
			message: z.string().optional().describe('The ticket message.'),
			severity: z
				.string()
				.optional()
				.describe('The _id of the ticket severity.'),
			priority: z
				.string()
				.optional()
				.describe('The _id of the ticket priority'),
			status: z
				.enum(['open', 'new', 'pending', 'resolved'])
				.optional()
				.describe('The status of the ticket'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'users.listRoles': z.strictObject({
		user: z.string().optional().describe('Filter by user id.'),
		userIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		member: id.optional().describe('Filter by member id.'),
		memberIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'users.get': z.strictObject({
		userId: segment.describe(
			'The user id, as found in createdBy / modifiedBy.',
		),
	}),
	'visitors.list': z.strictObject({
		id: id.optional().describe('Filter by visitor id.'),
		idIn: z
			.array(z.string())
			.min(1)
			.max(50)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional().describe('Filter by exact visitor name.'),
		email: z.string().optional().describe('Filter by exact visitor email.'),
		type: z
			.enum(['preregistration', 'reception'])
			.optional()
			.describe('Filter by the type of the visitor.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'visitors.create': z.strictObject({
		name: z.string().describe('The full name of the visitor.'),
		type: z
			.enum(['preregistration', 'reception'])
			.describe(
				'The type of the visitor. Can be one of the following - reception, preregistration.',
			),
		email: z.string().optional().describe('The email address of the visitor.'),
		member: id
			.optional()
			.describe('Reference to the member that the visitor is visiting.'),
		phone: z.string().optional().describe('The phone number of the visitor.'),
		company: id.optional().describe('The company of the visitor.'),
	}),
	'visitors.get': z.strictObject({ visitorId: segment.describe('visitor id') }),
	'visitors.delete': z.strictObject({
		visitorId: segment.describe('visitor id'),
	}),
	'visits.list': z.strictObject({
		id: id.optional().describe('Filter by visit id.'),
		visitor: id.optional().describe('Filter by visitor id.'),
		member: id.optional().describe('Filter by member id.'),
		location: id.optional().describe('Filter by location id.'),
		startFrom: instant.optional().describe('At or after this.'),
		startBefore: instant.optional().describe('Before this.'),
		endFrom: instant.optional().describe('At or after this.'),
		endBefore: instant.optional().describe('Before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtBefore: instant.optional().describe('Before this.'),
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'visits.create': z.strictObject({
		visitor: id.describe(
			'The _id of the visitor for which the visit is being recorded.',
		),
		location: id.describe(
			'The _id of the location for which the visit is being recorded.',
		),
		start: instant.describe('The start date and time of the visit.'),
		end: instant.describe('The end date and time of the visit.'),
		flowId: id
			.optional()
			.describe(
				'The _id of the reception flow for which the visit is being recorded.',
			),
		member: id
			.optional()
			.describe('The _id of the member for which the visit is being recorded.'),
	}),
	'visits.get': z.strictObject({
		visitId: segment.describe('The _id of the visit'),
	}),
	'visits.delete': z.strictObject({
		visitId: segment.describe('The _id of the visit'),
	}),
	'webhooks.list': z.strictObject({
		select: z
			.string()
			.optional()
			.describe('Fields to return, with commas between them.'),
		cursorNext: z
			.string()
			.optional()
			.describe('cursorNext of the page before.'),
		cursorPrev: z
			.string()
			.optional()
			.describe('cursorPrev of this page, to go one page back.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Records per page, at most 50. Default: 50.'),
	}),
	'webhooks.create': z.strictObject({
		eventTypes: z
			.array(z.string())
			.min(1)
			.describe(
				'An array containg the type of events associated with the webhook.',
			),
		url: z
			.string()
			.describe(
				'The URL of the endpoint of your server where POST requests will be made.',
			),
		description: z
			.string()
			.optional()
			.describe('A description of the webhook.'),
		isEnabled: z
			.boolean()
			.optional()
			.describe(
				'Determines whether the webhook is enabled. If left empty the webhook will be turned on by default.',
			),
	}),
	'webhooks.get': z.strictObject({ webhookId: segment.describe('webhook id') }),
	'webhooks.update': z
		.strictObject({
			webhookId: segment.describe('webhook id'),
			isEnabled: z
				.boolean()
				.optional()
				.describe(
					'Determines whether the webhook is enabled. If left empty the webhook will be turned on by default.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'webhooks.delete': z.strictObject({
		webhookId: segment.describe('webhook id'),
	}),
};

export const officerndEndpointOutputSchemas = {
	'amenities.get': amenityResultReply,
	'amenities.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(amenityResultReply),
	}),
	'assignments.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(assignmentResultReply),
	}),
	'assignments.create': assignmentResultReply,
	'assignments.delete': assignmentResultReply,
	'benefits.count': countResultReply,
	'benefits.get': benefitResultReply,
	'benefits.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(benefitResultReply),
	}),
	'organization.getBillingSettings': billingSettingsResultReply,
	'bookings.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(bookingResultReply),
	}),
	'bookings.create': bookingResultReply,
	'bookings.cancel': bookingResultReply,
	'bookings.count': countResultReply,
	'bookings.get': bookingResultReply,
	'bookings.update': bookingResultReply,
	'bookings.delete': bookingResultReply,
	'bookings.listOccurrences': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(bookingOccurrenceResultReply),
	}),
	'bookings.check': bookingResultReply,
	'organization.listBusinessHours': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(businessHoursResultReply),
	}),
	'charges.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(chargeResultReply),
	}),
	'charges.create': chargeResultReply,
	'charges.update': chargeResultReply,
	'charges.delete': chargeResultReply,
	'checkins.checkIn': checkinResultReply,
	'checkins.checkOut': checkinResultReply,
	'checkins.get': checkinResultReply,
	'checkins.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(checkinResultReply),
	}),
	'checkins.listVisitors': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(visitorCheckinResultReply),
	}),
	'checkout.execute': checkoutResponseReply,
	'checkout.preview': z.looseObject({
		stats: z.union([
			membershipsCheckoutSummaryStatsReply,
			bookingCheckoutSummaryStatsReply,
		]),
	}),
	'credits.getCoinBalance': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(coinStatsResultReply).nullish(),
	}),
	'comments.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(commentResultReply),
	}),
	'companies.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(companyResultReply),
	}),
	'companies.create': companyResultReply,
	'companies.get': companyResultReply,
	'companies.update': companyResultReply,
	'companies.setBilling': companyResultReply,
	'companies.delete': companyResultReply,
	'contracts.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(contractResultReply),
	}),
	'contracts.create': contractResultReply,
	'contracts.count': countResultReply,
	'contracts.get': contractResultReply,
	'contracts.update': contractResultReply,
	'contracts.delete': z.null(),
	'contracts.sign': z.null(),
	'contracts.terminate': z.null(),
	'credits.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(creditsResultReply),
	}),
	'credits.create': creditsResultReply,
	'credits.get': creditsResultReply,
	'credits.update': creditsResultReply,
	'credits.delete': creditsResultReply,
	'organization.listCustomProperties': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(customPropertyResultReply),
	}),
	'events.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(eventResultReply),
	}),
	'events.create': eventResultReply,
	'events.count': countResultReply,
	'events.get': eventResultReply,
	'events.update': eventResultReply,
	'events.delete': eventResultReply,
	'fees.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(feeResultReply),
	}),
	'fees.create': feeResultReply,
	'fees.count': countResultReply,
	'fees.get': feeResultReply,
	'fees.update': feeResultReply,
	'fees.delete': feeResultReply,
	'floors.get': floorResultReply,
	'floors.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(floorResultReply),
	}),
	'integrations.get': integrationResultReply,
	'locations.get': locationResultReply,
	'locations.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(locationResultReply),
	}),
	'members.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(memberResultReply),
	}),
	'members.create': memberResultReply,
	'members.count': countResultReply,
	'members.get': memberResultReply,
	'members.update': memberResultReply,
	'members.setBilling': memberResultReply,
	'members.delete': memberResultReply,
	'members.setPortalAccess': z.null(),
	'members.setCompany': memberResultReply,
	'members.setStatus': z.null(),
	'memberships.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(membershipResultReply),
	}),
	'memberships.create': membershipResultReply,
	'memberships.count': countResultReply,
	'memberships.get': membershipResultReply,
	'memberships.update': membershipResultReply,
	'memberships.delete': membershipResultReply,
	'opportunities.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(opportunityResultReply),
	}),
	'opportunities.create': opportunityResultReply,
	'opportunities.count': countResultReply,
	'opportunities.get': opportunityResultReply,
	'opportunities.update': opportunityResultReply,
	'opportunities.delete': opportunityResultReply,
	'opportunities.listStatuses': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(opportunityStatusResultReply),
	}),
	'organization.get': organizationsResultReply,
	'dayPasses.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(passesResultReply),
	}),
	'dayPasses.create': passesResultReply,
	'dayPasses.get': passesResultReply,
	'dayPasses.update': passesResultReply,
	'dayPasses.delete': passesResultReply,
	'paymentDetails.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(paymentDetailsResultReply),
	}),
	'paymentDetails.delete': paymentDetailsResultReply,
	'invoices.allocateCredit': paymentResultReply,
	'invoices.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(paymentResultReply),
	}),
	'invoices.createOverpayment': paymentResultReply,
	'invoices.count': countResultReply,
	'invoices.listEInvoices': z.looseObject({
		url: text.nullish(),
		expiresAt: text.nullish(),
		included: z.array(einvoiceArchiveEntryReply),
	}),
	'invoices.get': paymentResultReply,
	'invoices.update': paymentResultReply,
	'invoices.listDocuments': paymentDocumentsResultReply,
	'invoices.listPaymentMethods': z.looseObject({
		paymentMethods: z.array(text),
	}),
	'invoices.setAllocationAccounting': paymentResultReply,
	'plans.count': countResultReply,
	'plans.get': planResultDto2Reply,
	'plans.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(planResultDto2Reply),
	}),
	'posts.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(postResultReply),
	}),
	'posts.create': postResultReply,
	'posts.get': postResultReply,
	'posts.delete': postResultReply,
	'proposals.list': z.looseObject({
		results: z.array(proposalReply),
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
	}),
	'proposals.createDraft': z.looseObject({
		_id: text.nullish(),
		organization: text.nullish(),
		externalReference: text.nullish(),
		metadata: z.record(z.string(), text).nullish(),
		status: text.nullish(),
		draftReasonKind: text.nullish(),
		member: text.nullish(),
		company: text.nullish(),
		location: text.nullish(),
		template: text.nullish(),
		name: text.nullish(),
		note: text.nullish(),
		validUntil: text.nullish(),
		revision: count.nullish(),
		options: z.array(proposalOptionReply),
		owner: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		sentAt: text.nullish(),
		approvedAt: text.nullish(),
		archived: flag.nullish(),
		adminUrl: text.nullish(),
		publicUrl: text.nullish(),
		acceptedAt: text.nullish(),
		acceptedOption: proposalOptionReply.nullish(),
	}),
	'proposals.get': z.looseObject({
		_id: text.nullish(),
		organization: text.nullish(),
		externalReference: text.nullish(),
		metadata: z.record(z.string(), text).nullish(),
		status: text.nullish(),
		draftReasonKind: text.nullish(),
		member: text.nullish(),
		company: text.nullish(),
		location: text.nullish(),
		template: text.nullish(),
		name: text.nullish(),
		note: text.nullish(),
		validUntil: text.nullish(),
		revision: count.nullish(),
		options: z.array(proposalOptionReply),
		owner: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		sentAt: text.nullish(),
		approvedAt: text.nullish(),
		archived: flag.nullish(),
		adminUrl: text.nullish(),
		publicUrl: text.nullish(),
		acceptedAt: text.nullish(),
		acceptedOption: proposalOptionReply.nullish(),
	}),
	'proposals.setMetadata': z.looseObject({
		_id: text.nullish(),
		organization: text.nullish(),
		externalReference: text.nullish(),
		metadata: z.record(z.string(), text).nullish(),
		status: text.nullish(),
		draftReasonKind: text.nullish(),
		member: text.nullish(),
		company: text.nullish(),
		location: text.nullish(),
		template: text.nullish(),
		name: text.nullish(),
		note: text.nullish(),
		validUntil: text.nullish(),
		revision: count.nullish(),
		options: z.array(proposalOptionReply),
		owner: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		sentAt: text.nullish(),
		approvedAt: text.nullish(),
		archived: flag.nullish(),
		adminUrl: text.nullish(),
		publicUrl: text.nullish(),
		acceptedAt: text.nullish(),
		acceptedOption: proposalOptionReply.nullish(),
	}),
	'visits.listReceptionFlows': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(receptionFlowResultReply),
	}),
	'resourceRates.count': countResultReply,
	'resourceRates.getCancellationPolicy': z.looseObject({
		activeMemberConditions: z.array(cancellationConditionReply),
		nonActiveMemberConditions: z.array(cancellationConditionReply),
	}),
	'resourceRates.get': resourceRateResultReply,
	'resourceRates.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(resourceRateResultReply),
	}),
	'resources.count': countResultReply,
	'resources.get': resourceResultDto2Reply,
	'resources.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(resourceResultDto2Reply),
	}),
	'resources.getStatus': resourceStatusResultReply,
	'resources.listTypes': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(resourceTypeResultReply),
	}),
	'accounting.getRevenueAccount': revenueAccountResultReply,
	'accounting.listRevenueAccounts': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(revenueAccountResultReply),
	}),
	'accounting.getCurrency': secondaryCurrencyResultReply,
	'accounting.setExchangeRate': secondaryCurrencyResultReply,
	'accounting.listCurrencies': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(secondaryCurrencyResultReply),
	}),
	'accounting.getTaxRate': taxRateResultReply,
	'accounting.listTaxRates': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(taxRateResultReply),
	}),
	'tickets.listComments': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(ticketCommentResultReply),
	}),
	'tickets.addComment': ticketCommentResultReply,
	'tickets.listOptions': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(ticketOptionResultReply),
	}),
	'tickets.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(ticketResultReply),
	}),
	'tickets.create': ticketResultReply,
	'tickets.count': countResultReply,
	'tickets.get': ticketResultReply,
	'tickets.update': ticketResultReply,
	'users.listRoles': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(userRoleResultReply),
	}),
	'users.get': userResultReply,
	'visitors.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(visitorResultReply),
	}),
	'visitors.create': visitorResultReply,
	'visitors.get': visitorResultReply,
	'visitors.delete': visitorResultReply,
	'visits.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(visitResultReply),
	}),
	'visits.create': visitResultReply,
	'visits.get': visitResultReply,
	'visits.delete': visitResultReply,
	'webhooks.list': z.looseObject({
		rangeStart: count.nullish(),
		rangeEnd: count.nullish(),
		cursorNext: text.nullish(),
		cursorPrev: text.nullish(),
		results: z.array(webhookResultReply),
	}),
	'webhooks.create': webhookResultReply,
	'webhooks.get': webhookResultReply,
	'webhooks.update': webhookResultReply,
	'webhooks.delete': webhookResultReply,
};
