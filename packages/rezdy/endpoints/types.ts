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

/** A real date and time in the time zone of the supplier, such as 2027-02-28 14:30:00. */
const local = z
	.string()
	.refine(
		(value) =>
			/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(value) &&
			z.iso.datetime({ local: true }).safeParse(value.replace(' ', 'T'))
				.success,
		'Use YYYY-MM-DD HH:MM:SS, in the time zone of the supplier',
	);
/** A real point in time with its zone, such as 2027-02-28T14:30:00Z. */
const instant = z.iso.datetime({ offset: true });
/** A card that a payment provider has turned into a token. Card numbers are not accepted. */
const card = z.strictObject({
	cardToken: z
		.string()
		.min(1)
		.describe(
			'Token from the payment provider of the supplier, such as tok_123',
		),
});
/** Parts that are typed as the read gives them, and checked here, since Rezdy deletes what is missing. */
const wholeBooking = z
	.looseObject({
		customer: z
			.looseObject({})
			.nullish()
			.describe(
				'The whole customer, as it was read. Rezdy deletes the details you leave out',
			),
		items: z
			.array(
				z
					.looseObject({
						productCode: text.nullish().describe('Product code of the item'),
						quantities: z
							.array(
								z.looseObject({
									value: count.nullish(),
								}),
							)
							.nullish()
							.describe('Quantities by price option, as they were read'),
						participants: z
							.array(z.looseObject({}))
							.nullish()
							.describe(
								'Every participant, in the order they were read. Rezdy deletes the ones you leave out. An empty list or null removes them on purpose',
							),
						pickupLocation: z
							.looseObject({ locationName: text.nullish() })
							.nullish()
							.describe('Rezdy deletes the pickup when it is left out'),
					})
					.superRefine((item, issue) => {
						const need = (name: string, there: boolean) =>
							there ||
							issue.addIssue({
								code: 'custom',
								path: [name],
								message: `Give the ${name} as they were read`,
							});
						need('productCode', Boolean(item.productCode));
						need(
							'quantities',
							item.quantities === null ||
								Boolean(
									item.quantities?.every(
										({ value }) => value != null && value !== '',
									),
								),
						);
						need('participants', item.participants !== undefined);
					}),
			)
			.nullish()
			.describe('Every item, in the order they were read'),
		fields: z
			.array(z.looseObject({ label: text.nullish(), value: text.nullish() }))
			.nullish()
			.describe(
				'Answers for the whole booking, such as Special Requirements. Rezdy deletes them when they are left out',
			),
		resellerComments: text
			.nullish()
			.describe(
				'Comments of the agent. Rezdy deletes them when they are left out',
			),
		resellerReference: text
			.nullish()
			.describe('Reference of the agent. Rezdy deletes it when it is left out'),
	})
	.superRefine((booking, issue) => {
		if (!Object.keys(booking.customer ?? {}).length)
			issue.addIssue({
				code: 'custom',
				path: ['customer'],
				message: 'Give the whole customer',
			});
		if (!booking.items?.length)
			issue.addIssue({
				code: 'custom',
				path: ['items'],
				message: 'Give every item',
			});
	});
/** Price options and booking fields the way products.get gives them. */
const productPriceOptions = z.array(
	z.looseObject({
		id: id
			.nullish()
			.describe('Accepted as products.get gives it, and not sent'),
		label: text.nullish().describe('Label such as Adult or Child'),
		price: count.nullish().describe('Price, such as 200.00'),
		seatsUsed: count.nullish().describe('Seats one of this option takes'),
		minQuantity: count
			.nullish()
			.describe('Smallest quantity, for a fixed or group price'),
		maxQuantity: count
			.nullish()
			.describe('Largest quantity, for a fixed or group price'),
		priceGroupType: text.nullish().describe('EACH or TOTAL, for a group price'),
		productCode: text.nullish().describe('Product code'),
	}),
);
const productBookingFields = z.array(
	z.looseObject({
		label: text.nullish().describe('Label that customers see'),
		requiredPerParticipant: flag.nullish(),
		requiredPerBooking: flag.nullish(),
		visiblePerParticipant: flag.nullish(),
		visiblePerBooking: flag.nullish(),
		fieldType: text
			.nullish()
			.describe(
				'Type such as String, List, Boolean, Hidden, or another one products.get gives',
			),
		listOptions: text.nullish().describe('Choices of a List'),
	}),
);

const priceOptionInput = z.strictObject({
	price: z.number().optional().describe('Price amount (I.e. "200.00")'),
	label: z
		.string()
		.optional()
		.describe('Label for this price (I.e. "Adult", "Child")'),
	id: id.optional(),
	seatsUsed: z
		.number()
		.int()
		.optional()
		.describe(
			'How many seats one quantity of this price willuse. Used for availability calculations. For example 1 quantity of "Family of 4" will use 4 seats.',
		),
	minQuantity: z
		.number()
		.int()
		.optional()
		.describe(
			'Min booking quantity for the product price option. Can be specified, if the price option is fixed or a group type. For a successful booking of the product, the number of participants for this price option have to be greater or equal than this value.',
		),
	maxQuantity: z
		.number()
		.int()
		.optional()
		.describe(
			'Max booking quantity for the product price option. Can be specified, if the price option is fixed or a grouptype. For a successful booking of the product, the number of participants for this price option have to be lesser or equal than this value.',
		),
	priceGroupType: z
		.enum(['EACH', 'TOTAL'])
		.optional()
		.describe(
			'If this price is for a group, is the price for the whole group (TOTAL) or per quantity (EACH)',
		),
	productCode: z
		.string()
		.optional()
		.describe(
			'Product code to which the price options belongs to. Since Rezdy introduced shared availability option for products, the product sessions can contain price overrides for all of the products, which share the sessions. Therefore it is necessary to filer only the price options matching the chosen product code on the client side, when processing /availability service responses.',
		),
});
const userInput = z.strictObject({
	code: z.string().optional().describe('Unique Rezdy user code'),
	firstName: z.string().optional().describe('First name'),
	lastName: z.string().optional().describe('Last name'),
	email: z.string().optional().describe('Email'),
});
const customerInput = z.strictObject({
	id: id.optional().describe('Rezdy internal ID of the customer'),
	firstName: z.string().optional().describe('First name'),
	middleName: z.string().optional().describe('Middle name'),
	lastName: z.string().optional().describe('Last Name'),
	name: z
		.string()
		.optional()
		.describe('Full name - generated from first/middle/last names'),
	email: z.string().optional().describe('Email'),
	companyName: z.string().optional().describe('Company name'),
	phone: z.string().optional().describe('Preferred Phone number'),
	mobile: z.string().optional().describe('Mobile phone number'),
	fax: z.string().optional().describe('Fax number'),
	skype: z.string().optional().describe('Skype alias'),
	dob: z.string().optional().describe('Date of birth'),
	preferredLanguage: z
		.string()
		.optional()
		.describe('Preferred language. Should be a 2 letter ISO country code'),
	newsletter: z.boolean().optional().describe('Subscribe to the newsletter'),
	marketing: z
		.boolean()
		.optional()
		.describe('Agree to receive marketing emails'),
	aboutUs: z.string().optional().describe('How did you hear about us?'),
	title: z.enum(['MR', 'MS', 'MRS', 'MISS']).optional().describe('Title'),
	gender: z
		.enum(['MALE', 'FEMALE'])
		.optional()
		.describe('Gender: MALE or FEMALE'),
	addressLine: z.string().optional().describe('Address'),
	addressLine2: z.string().optional().describe('Extended Address'),
	postCode: z.string().optional().describe('Postcode / ZIP'),
	city: z.string().optional().describe('City/Town/Suburb'),
	state: z.string().optional().describe('State/County/Region'),
	countryCode: z.string().optional().describe('2 letter ISO country code'),
});
const quantityInput = z.strictObject({
	optionLabel: z.string().optional().describe('Price option label'),
	optionPrice: z
		.number()
		.optional()
		.describe('Price option price for a single quantity'),
	value: z.number().int().describe('Quantity actually booked'),
	priceGroupType: z
		.enum(['EACH', 'TOTAL'])
		.optional()
		.describe(
			'If this price is for a group, is the price for the whole group (TOTAL) or per quantity (EACH)',
		),
	commissionType: z
		.enum(['NET', 'COMMISSION'])
		.optional()
		.describe('Commission type used for this booking item quantity'),
	commissionValue: z
		.number()
		.optional()
		.describe(
			'If commissionType is NET, commissionValue is net amount, if commissionType is COMMISSION, commissionValue is percentage commission',
		),
});
const imageInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'Id of the image. Can be used for DELETE /{productCode}/image/{mediaId} service',
		),
	itemUrl: z.string().optional().describe('Full size image link'),
	thumbnailUrl: z.string().optional().describe('Thumbnail image link (240px)'),
	mediumSizeUrl: z
		.string()
		.optional()
		.describe('Medium size image link (480px)'),
	largeSizeUrl: z
		.string()
		.optional()
		.describe('Large size image link (1280px)'),
});
const extraInput = z.strictObject({
	id: id.optional().describe('ID of the extra'),
	name: z.string().optional().describe('Name of the extra'),
	description: z.string().optional().describe('Description of the extra'),
	price: z
		.number()
		.optional()
		.describe('Price for a single quantity of this extra'),
	extraPriceType: z
		.enum(['ANY', 'FIXED', 'QUANTITY'])
		.optional()
		.describe(
			'Price type for this extra. Defines what quantities are allowed and how their price is calculated',
		),
	quantity: z.number().int().optional().describe('Quantity booked'),
	image: imageInput.optional().describe('Image links.'),
});
const bookingFieldInput = z.strictObject({
	label: z
		.string()
		.optional()
		.describe('Field label that can be shown to customers'),
	value: z
		.string()
		.optional()
		.describe('Value entered by the customer for this field'),
	requiredPerParticipant: z
		.boolean()
		.optional()
		.describe(
			"true if this field must be populated for each participant. It should be in Booking.BookingItem.Participant.fields. Currently, required fields are not validated when a booking is created through public API, however, it's a good practice to support them in your client code. However, soon the required fields will be enforced for public API booking.",
		),
	requiredPerBooking: z
		.boolean()
		.optional()
		.describe(
			"true if this field must be populated once per booking, regardless of the number of items or participants. It should be in Booking.fields Currently, required fields are not validated when a booking is created though public API, however, it's a good practice to support them in your client code However, soon the required fields will be enforced for public API booking. .",
		),
	visiblePerParticipant: z
		.boolean()
		.optional()
		.describe(
			'true if this field should be asked for each participant when doing a booking. It should be in Booking.BookingItem.Participant.fields.',
		),
	visiblePerBooking: z
		.boolean()
		.optional()
		.describe(
			'true if this field should be asked once per booking, regardless of the number of items or participants. It should be in Booking.fields',
		),
	listOptions: z
		.string()
		.optional()
		.describe(
			"If this field only allows limited values to be selected from a list, they'll be included in this string, separated by \\r\\n",
		),
	fieldType: z
		.enum(['String', 'List', 'Boolean', 'Phone', 'Date', 'Hidden'])
		.optional()
		.describe(
			'Booking field type which determines its format. See Booking Fields Format',
		),
});
const participantInput = z.strictObject({
	fields: z
		.array(bookingFieldInput)
		.optional()
		.describe('List of BookingField for this participant'),
});
const pickupLocationInput = z.strictObject({
	locationName: z
		.string()
		.optional()
		.describe(
			"Pickup location name - free text name for the location. In a booking item object, it represents customer's pickup location name (if configured on product). It can be one name from pickup locations list of the booked product, or free text in case of the other pickup location option.",
		),
	address: z
		.string()
		.optional()
		.describe(
			'Address of the pickup location In a booking item object, it represents a chosen pickup address for the booked item.',
		),
	latitude: z
		.number()
		.optional()
		.describe('google maps calculated latitude of the pickup address'),
	longitude: z
		.number()
		.optional()
		.describe('google maps calculated latitude of the pickup address'),
	minutesPrior: z
		.number()
		.int()
		.optional()
		.describe('Pickup time in minutes, prior to the tour start time.'),
	additionalInstructions: z
		.string()
		.optional()
		.describe('Additional instructions for the pickup location.'),
	pickupTime: z
		.string()
		.optional()
		.describe(
			"Present only in booking service response In a booking item object, it represents a calculated pickup time, in supplier's local timezone. Shown when the pickup was chosen for the booked item and pickup location contains duration.",
		),
	pickupInstructions: z
		.string()
		.optional()
		.describe(
			'Present only in booking service response Chosen pickup instructions (general and location specific). Shown when the pickup was chosen for the booked item.',
		),
});
const bookingItemCreateInput = z.strictObject({
	productCode: z
		.string()
		.describe('Unique Rezdy code of the product in this BookingItem'),
	startTime: instant
		.optional()
		.describe('Start time of the session for this BookingItem'),
	endTime: instant
		.optional()
		.describe('End time of the session for this BookingItem'),
	startTimeLocal: local
		.optional()
		.describe(
			"Start time of the session for this BookingItem in supplier's local timezone.",
		),
	endTimeLocal: local
		.optional()
		.describe(
			"End time of the session for this BookingItem in supplier's local timezone.",
		),
	quantities: z
		.array(quantityInput)
		.describe(
			"List of quantities booked by this item. Each Quantity must be linked to a Product price option via its label or ID.If the product only has one price option, only 'Quantity.value' is required.",
		),
	amount: z
		.number()
		.optional()
		.describe(
			'Amount charged for this BookingItem. This is automatically generated based on quantities, but you can override the amount by entering a value. If automated payment method is used for the booked product, the Amount of the booked item has to be grater than Net Rate sum of the booked quantities and Rezdy processing fee.',
		),
	extras: z
		.array(extraInput)
		.optional()
		.describe('List of Extras booked with this product'),
	participants: z
		.array(participantInput)
		.optional()
		.describe(
			'List of participants. Each participant object contains all the booking fields for a single participant.',
		),
	subtotal: z
		.number()
		.optional()
		.describe(
			'Subtotal is the BookingItem.amount plus extras costs plus taxes and fees',
		),
	pickupLocation: pickupLocationInput
		.optional()
		.describe(
			'PickupLocation object. Holds information about the a pickup location from the pickup list configured for the product.',
		),
});
const bookingPaymentInput = z.strictObject({
	type: z
		.enum([
			'PAYPAL',
			'PAYPAL_COMMERCE',
			'CASH',
			'CREDITCARD',
			'BANKTRANSFER',
			'BANKCHEQUE',
			'REFUND',
			'VOUCHER',
			'PROMO_CODE',
			'FREE',
			'OTHER',
			'INVOICE',
			'REZDY_PAYOUTS',
			'ALIPAY',
		])
		.optional()
		.describe('Type of payment'),
	amount: z.number().optional().describe('Payment amount'),
	currency: z
		.enum([
			'AED',
			'ANG',
			'ARS',
			'AUD',
			'AWG',
			'AZN',
			'BGN',
			'BHD',
			'BOB',
			'BRL',
			'BYR',
			'CAD',
			'CHF',
			'CLP',
			'CNY',
			'COP',
			'CZK',
			'DKK',
			'EGP',
			'EUR',
			'FJD',
			'GBP',
			'GEL',
			'HKD',
			'HRK',
			'HUF',
			'IDR',
			'ILS',
			'INR',
			'ISK',
			'JOD',
			'JPY',
			'KES',
			'KRW',
			'KWD',
			'KZT',
			'LTL',
			'LVL',
			'MAD',
			'MKD',
			'MUR',
			'MXN',
			'MYR',
			'NGN',
			'NOK',
			'NZD',
			'PGK',
			'PHP',
			'OMR',
			'PEN',
			'PLN',
			'PYG',
			'QAR',
			'RON',
			'RSD',
			'RUB',
			'SAR',
			'SBD',
			'SEK',
			'SGD',
			'SRD',
			'SYP',
			'THB',
			'TOP',
			'TRY',
			'TWD',
			'UAH',
			'USD',
			'UYU',
			'VEF',
			'VUV',
			'WST',
			'XAF',
			'XOF',
			'XPF',
			'YER',
			'ZAR',
			'AFA',
			'ALL',
			'DZD',
			'AMD',
			'BSD',
			'BDT',
			'BBD',
			'BZD',
			'BMD',
			'BWP',
			'BND',
			'BIF',
			'KHR',
			'CVE',
			'KYD',
			'KMF',
			'BAM',
			'CRC',
			'CUP',
			'CYP',
			'DJF',
			'DOP',
			'XCD',
			'ECS',
			'SVC',
			'ERN',
			'EEK',
			'ETB',
			'FKP',
			'CDF',
			'GMD',
			'GHS',
			'GIP',
			'GTQ',
			'GNF',
			'GWP',
			'GYD',
			'HTG',
			'HNL',
			'IRR',
			'IQD',
			'JMD',
			'AOA',
			'KGS',
			'KIP',
			'LAK',
			'LBP',
			'LRD',
			'LYD',
			'LSL',
			'MOP',
			'MGF',
			'MGA',
			'MWK',
			'MVR',
			'MTL',
			'MRO',
			'MDL',
			'MNT',
			'MZM',
			'MMK',
			'NAD',
			'NPR',
			'NIO',
			'KPW',
			'PKR',
			'PAB',
			'RWF',
			'STD',
			'SCR',
			'SLL',
			'SKK',
			'SIT',
			'SOS',
			'LKR',
			'SHP',
			'SDD',
			'SZL',
			'TJS',
			'TZS',
			'TTD',
			'TND',
			'TMM',
			'UGX',
			'UZS',
			'VND',
			'YUM',
			'ZMK',
			'ZWD',
			'AFN',
			'MZN',
			'UYI',
			'ZMW',
			'GHC',
			'GGP',
			'IMP',
			'JEP',
			'TRL',
			'TVD',
			'BTC',
			'BTN',
			'BYN',
			'CLF',
			'CNH',
			'CUC',
			'MRU',
			'SDG',
			'SSP',
			'STN',
			'TMT',
			'XAG',
			'XAU',
			'XDR',
			'XPD',
			'XPT',
			'ZWL',
		])
		.optional()
		.describe(
			"Currency for this payment Payments must be in the same currency than the order's totalCurrency.",
		),
	date: z.string().optional().describe('Date this payment was processed'),
	label: z.string().optional().describe('Reference or transaction code'),
	recipient: z
		.enum(['SUPPLIER', 'RESELLER', 'REZDY'])
		.optional()
		.describe('Payment recipient.'),
});
const bookingFieldCreateInput = z.strictObject({
	label: z
		.string()
		.optional()
		.describe('Field label that can be shown to customers'),
	requiredPerParticipant: z
		.boolean()
		.optional()
		.describe(
			"true if this field must be populated for each participant. It should be in Booking.BookingItem.Participant.fields. Currently, required fields are not validated when a booking is created though public API, however it's a good practice to support them on in your client code. However, soon the required fields will be enforced for public API booking.",
		),
	requiredPerBooking: z
		.boolean()
		.optional()
		.describe(
			"true if this field must be populated once per booking, regardless of the number of items or participants. It should be in Booking.fields Currently, required fields are not validated when a booking is created though public API, however it's a good practice to support them on in your client code However, soon the required fields will be enforced for public API booking. .",
		),
	visiblePerParticipant: z
		.boolean()
		.optional()
		.describe(
			'true if this field should be asked for each participant when doing a booking. It should be in Booking.BookingItem.Participant.fields.',
		),
	visiblePerBooking: z
		.boolean()
		.optional()
		.describe(
			'true if this field should be asked once per booking, regardless of the number of items or participants. It should be in Booking.fields',
		),
	fieldType: z
		.enum(['String', 'List', 'Boolean', 'Hidden'])
		.optional()
		.describe(
			'Type of a custom booking field. This type does not apply on the Rezdy build-in booking fields. See the section Product booking fields',
		),
	listOptions: z
		.string()
		.optional()
		.describe(
			"If this field only allows limited values to be selected from a list, they'll be included in this string, separated by \\r\\n",
		),
});
const priceOptionCreateInput = z.strictObject({
	price: z.number().optional().describe('Price amount (I.e. "200.00")'),
	label: z
		.string()
		.optional()
		.describe('Label for this price (I.e. "Adult", "Child")'),
	seatsUsed: z
		.number()
		.int()
		.optional()
		.describe(
			'How many seats one quantity of this price willuse. Used for availability calculations. For example 1 quantity of "Family of 4" will use 4 seats.',
		),
	minQuantity: z
		.number()
		.int()
		.optional()
		.describe(
			'Min booking quantity for the product price option. Can be specified, if the price option is fixed or a group type. For a successful booking of the product, the number of participants for this price option have to be greater or equal than this value.',
		),
	maxQuantity: z
		.number()
		.int()
		.optional()
		.describe(
			'Max booking quantity for the product price option. Can be specified, if the price option is fixed or a grouptype. For a successful booking of the product, the number of participants for this price option have to be lesser or equal than this value.',
		),
	priceGroupType: z
		.enum(['EACH', 'TOTAL'])
		.optional()
		.describe(
			'If this price is for a group, is the price for the whole group (TOTAL) or per quantity (EACH)',
		),
	productCode: z
		.string()
		.optional()
		.describe(
			'Product code to which the price options belongs to. Since Rezdy introduced shared availability option for products, the product sessions can contain price overrides for all of the products, which share the sessions. Therefore it is necessary to filer only the price options matching the chosen product code on the client side, when processing /availability service responses.',
		),
});
const addressInput = z.strictObject({
	addressLine: z.string().optional().describe('Address line'),
	addressLine2: z.string().optional().describe('Address line 2'),
	postCode: z.string().optional().describe('Post Code'),
	city: z.string().optional().describe('City name'),
	state: z.string().optional().describe('State name'),
	countryCode: z.string().optional().describe('Country code'),
	latitude: z.number().optional().describe('Geolocation - latitude'),
	longitude: z.number().optional().describe('Geolocation - longitude'),
});
const netRateInput = z.strictObject({
	priceOptionLabel: z
		.string()
		.optional()
		.describe('Label of the price option e.g. Adult, Child etc'),
	netPrice: z
		.number()
		.optional()
		.describe('Value of the rate for the given price option label'),
});
const srcErrFieldsParameterReply = z.looseObject({
	label: text.nullish(),
	reason: text.nullish(),
});
const srcErrPriceOptionsParameterReply = z.looseObject({
	label: text.nullish(),
	min: count.nullish(),
	max: count.nullish(),
});
const errorReply = z.looseObject({
	errorCode: text.nullish(),
	errorMessage: text.nullish(),
	seatsAvailable: count.nullish(),
	fields: z.array(srcErrFieldsParameterReply).nullish(),
	quantityRequiredMin: count.nullish(),
	quantityRequiredMax: count.nullish(),
	priceOptions: z.array(srcErrPriceOptionsParameterReply).nullish(),
});
const warningReply = z.looseObject({ warningMessage: text.nullish() });
const requestStatusReply = z.looseObject({
	success: flag.nullish(),
	error: errorReply.nullish(),
	warning: warningReply.nullish(),
	version: text.nullish(),
});
const priceOptionReply = z.looseObject({
	price: count.nullish(),
	label: text.nullish(),
	id: text.nullish(),
	seatsUsed: count.nullish(),
	minQuantity: count.nullish(),
	maxQuantity: count.nullish(),
	priceGroupType: text.nullish(),
	productCode: text.nullish(),
});
const sessionReply = z.looseObject({
	id: text.nullish(),
	productCode: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	startTimeLocal: text.nullish(),
	endTimeLocal: text.nullish(),
	allDay: flag.nullish(),
	seats: count.nullish(),
	seatsAvailable: count.nullish(),
	priceOptions: z.array(priceOptionReply).nullish(),
});
const responseSessionReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	session: sessionReply.nullish(),
});
const responseSessionListReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	sessions: z.array(sessionReply).nullish(),
});
const userReply = z.looseObject({
	code: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
});
const customerReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	middleName: text.nullish(),
	lastName: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	companyName: text.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	skype: text.nullish(),
	dob: text.nullish(),
	preferredLanguage: text.nullish(),
	newsletter: flag.nullish(),
	marketing: flag.nullish(),
	aboutUs: text.nullish(),
	title: text.nullish(),
	gender: text.nullish(),
	addressLine: text.nullish(),
	addressLine2: text.nullish(),
	postCode: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	countryCode: text.nullish(),
});
const quantityReply = z.looseObject({
	optionLabel: text.nullish(),
	optionPrice: count.nullish(),
	value: count.nullish(),
	priceGroupType: text.nullish(),
	commissionType: text.nullish(),
	commissionValue: count.nullish(),
});
const imageReply = z.looseObject({
	id: text.nullish(),
	itemUrl: text.nullish(),
	thumbnailUrl: text.nullish(),
	mediumSizeUrl: text.nullish(),
	largeSizeUrl: text.nullish(),
});
const extraReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	price: count.nullish(),
	extraPriceType: text.nullish(),
	quantity: count.nullish(),
	image: imageReply.nullish(),
});
const bookingFieldReply = z.looseObject({
	label: text.nullish(),
	value: text.nullish(),
	requiredPerParticipant: flag.nullish(),
	requiredPerBooking: flag.nullish(),
	visiblePerParticipant: flag.nullish(),
	visiblePerBooking: flag.nullish(),
	listOptions: text.nullish(),
	fieldType: text.nullish(),
});
const participantReply = z.looseObject({
	fields: z.array(bookingFieldReply).nullish(),
});
const pickupLocationReply = z.looseObject({
	locationName: text.nullish(),
	address: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	minutesPrior: count.nullish(),
	additionalInstructions: text.nullish(),
	pickupTime: text.nullish(),
	pickupInstructions: text.nullish(),
});
const voucherReply = z.looseObject({
	code: text.nullish(),
	status: text.nullish(),
	internalReference: text.nullish(),
	internalNotes: text.nullish(),
	issueDate: text.nullish(),
	expiryDate: text.nullish(),
	value: count.nullish(),
	valueType: text.nullish(),
	sourceOrder: text.nullish(),
});
const bookingItemReply = z.looseObject({
	productName: text.nullish(),
	productCode: text.nullish(),
	externalProductCode: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	startTimeLocal: text.nullish(),
	endTimeLocal: text.nullish(),
	quantities: z.array(quantityReply).nullish(),
	totalQuantity: count.nullish(),
	amount: count.nullish(),
	extras: z.array(extraReply).nullish(),
	participants: z.array(participantReply).nullish(),
	transferFrom: text.nullish(),
	transferTo: text.nullish(),
	transferReturn: flag.nullish(),
	subtotal: count.nullish(),
	pickupLocation: pickupLocationReply.nullish(),
	vouchers: z.array(voucherReply).nullish(),
	totalItemTax: count.nullish(),
});
const bookingPaymentReply = z.looseObject({
	type: text.nullish(),
	amount: count.nullish(),
	currency: text.nullish(),
	date: text.nullish(),
	label: text.nullish(),
	recipient: text.nullish(),
});
const creditCardReply = z.looseObject({
	cardName: text.nullish(),
	cardType: text.nullish(),
	expiryMonth: text.nullish(),
	expiryYear: text.nullish(),
	cardNumber: text.nullish(),
	cardSecurityNumber: text.nullish(),
	cardToken: text.nullish(),
	cardCountry: text.nullish(),
});
const bookingReply = z.looseObject({
	orderNumber: text.nullish(),
	status: text.nullish(),
	supplierId: text.nullish(),
	supplierName: text.nullish(),
	supplierAlias: text.nullish(),
	createdBy: userReply.nullish(),
	resellerId: text.nullish(),
	resellerName: text.nullish(),
	resellerAlias: text.nullish(),
	resellerUser: userReply.nullish(),
	customer: customerReply.nullish(),
	items: z.array(bookingItemReply).nullish(),
	totalAmount: count.nullish(),
	totalCurrency: text.nullish(),
	totalPaid: count.nullish(),
	totalDue: count.nullish(),
	dateCreated: text.nullish(),
	dateUpdated: text.nullish(),
	dateConfirmed: text.nullish(),
	datePaid: text.nullish(),
	dateReconciled: text.nullish(),
	comments: text.nullish(),
	internalNotes: text.nullish(),
	payments: z.array(bookingPaymentReply).nullish(),
	creditCard: creditCardReply.nullish(),
	fields: z.array(bookingFieldReply).nullish(),
	source: text.nullish(),
	sourceReferrer: text.nullish(),
	resellerSource: text.nullish(),
	sourceChannel: text.nullish(),
	resellerComments: text.nullish(),
	surcharge: count.nullish(),
	commission: count.nullish(),
	vouchers: z.array(text).nullish(),
	coupon: text.nullish(),
	paymentOption: text.nullish(),
	sendNotifications: flag.nullish(),
	resellerReference: text.nullish(),
	barcodeType: text.nullish(),
});
const responseBookingReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	booking: bookingReply.nullish(),
});
const categorySeoTagReply = z.looseObject({
	id: text.nullish(),
	metaType: text.nullish(),
	attrKey: text.nullish(),
	attrValue: text.nullish(),
	categoryId: text.nullish(),
});
const categoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	visible: flag.nullish(),
	image: imageReply.nullish(),
	categorySeoTags: z.array(categorySeoTagReply).nullish(),
});
const videoReply = z.looseObject({
	id: text.nullish(),
	platform: text.nullish(),
	url: text.nullish(),
});
const addressReply = z.looseObject({
	addressLine: text.nullish(),
	addressLine2: text.nullish(),
	postCode: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	countryCode: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const taxReply = z.looseObject({
	supplierId: text.nullish(),
	label: text.nullish(),
	taxFeeType: text.nullish(),
	taxType: text.nullish(),
	taxPercent: count.nullish(),
	taxAmount: count.nullish(),
	priceInclusive: flag.nullish(),
	compound: flag.nullish(),
});
const productSeoTagReply = z.looseObject({
	id: text.nullish(),
	metaType: text.nullish(),
	attrKey: text.nullish(),
	attrValue: text.nullish(),
	productCode: text.nullish(),
});
const productReply = z.looseObject({
	productType: text.nullish(),
	name: text.nullish(),
	shortDescription: text.nullish(),
	description: text.nullish(),
	productCode: text.nullish(),
	internalCode: text.nullish(),
	supplierId: text.nullish(),
	supplierAlias: text.nullish(),
	supplierName: text.nullish(),
	timezone: text.nullish(),
	advertisedPrice: count.nullish(),
	priceOptions: z.array(priceOptionReply).nullish(),
	currency: text.nullish(),
	unitLabel: text.nullish(),
	unitLabelPlural: text.nullish(),
	quantityRequired: flag.nullish(),
	quantityRequiredMin: count.nullish(),
	quantityRequiredMax: count.nullish(),
	images: z.array(imageReply).nullish(),
	videos: z.array(videoReply).nullish(),
	bookingMode: text.nullish(),
	charter: flag.nullish(),
	terms: text.nullish(),
	generalTerms: text.nullish(),
	extras: z.array(extraReply).nullish(),
	bookingFields: z.array(bookingFieldReply).nullish(),
	xeroAccount: text.nullish(),
	confirmMode: text.nullish(),
	confirmModeMinParticipants: count.nullish(),
	agentPaymentType: text.nullish(),
	maxCommissionPercent: count.nullish(),
	maxCommissionNetRate: count.nullish(),
	commissionIncludesExtras: flag.nullish(),
	cancellationPolicyDays: count.nullish(),
	dateCreated: text.nullish(),
	minimumNoticeMinutes: count.nullish(),
	durationMinutes: count.nullish(),
	dateUpdated: text.nullish(),
	pickupId: text.nullish(),
	locationAddress: addressReply.nullish(),
	additionalInformation: text.nullish(),
	languages: z.array(text).nullish(),
	tags: z.array(text).nullish(),
	taxes: z.array(taxReply).nullish(),
	productSeoTags: z.array(productSeoTagReply).nullish(),
	waitListingEnabled: flag.nullish(),
	qrCodeType: text.nullish(),
	barcodeOutputType: text.nullish(),
	bookingUrl: text.nullish(),
	apiBookingSupported: flag.nullish(),
	multiProductBookingSupported: flag.nullish(),
});
const netRateReply = z.looseObject({
	priceOptionLabel: text.nullish(),
	netPrice: count.nullish(),
});
const productRateReply = z.looseObject({
	productCode: text.nullish(),
	commissionType: text.nullish(),
	percentageCommission: count.nullish(),
	percentageIncludeExtras: flag.nullish(),
	netRates: z.array(netRateReply).nullish(),
});
const rateReply = z.looseObject({
	rateId: text.nullish(),
	name: text.nullish(),
	productRates: z.array(productRateReply).nullish(),
});
const responseRateReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	rate: rateReply.nullish(),
});
const companyReply = z.looseObject({
	alias: text.nullish(),
	companyName: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	address: addressReply.nullish(),
	destinationName: text.nullish(),
	destinationCountryCode: text.nullish(),
	destinationPath: text.nullish(),
	companyLogoUrl: text.nullish(),
	currency: text.nullish(),
	locale: text.nullish(),
	timezone: text.nullish(),
	category: text.nullish(),
	companyDescription: text.nullish(),
	agentDescription: text.nullish(),
	agentRegistrationLink: text.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	skype: text.nullish(),
	terms: text.nullish(),
	privacyPolicy: text.nullish(),
	openingHours: text.nullish(),
	facebookPage: text.nullish(),
	googlePlus: text.nullish(),
	yelp: text.nullish(),
	instagram: text.nullish(),
	pinterest: text.nullish(),
	youtubeChannel: text.nullish(),
	tripAdvisor: text.nullish(),
	fbPageId: text.nullish(),
	twitter: text.nullish(),
	website: text.nullish(),
	bookingSystem: text.nullish(),
	video: videoReply.nullish(),
});
const responseCustomerReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	customer: customerReply.nullish(),
});
const extraRequestReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	price: count.nullish(),
	extraPriceType: text.nullish(),
});
const responseExtraReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	extra: extraRequestReply.nullish(),
});
const checkinReply = z.looseObject({ isCheckedIn: flag.nullish() });
const pickupListReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	additionalNotes: text.nullish(),
	otherLocationInstructions: text.nullish(),
	pickupLocations: z.array(pickupLocationReply).nullish(),
});
const responsePickupListReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	pickupList: pickupListReply.nullish(),
});
const responseProductReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	product: productReply.nullish(),
});
const responseImageReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	img: imageReply.nullish(),
});
const resourceReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	seats: count.nullish(),
});
const responseResourceReply = z.looseObject({
	requestStatus: requestStatusReply.nullish(),
	resource: resourceReply.nullish(),
});

export const rezdyEndpointInputSchemas = {
	'availability.list': z
		.strictObject({
			productCode: z
				.array(z.string().min(1))
				.min(1)
				.describe(
					'Product code in format P12345. You can request multiple products productCode=P11111&productCode=P22222&productCode=P33333, which belong to a single supplier.',
				),
			startTime: instant
				.optional()
				.describe(
					'Start time in ISO 8601 format. It is required to have either startTime or startTimeLocal to define the start of the time window.',
				),
			endTime: instant
				.optional()
				.describe(
					'End time in ISO 8601 format. It is required to have either endTime or endTimeLocal to define the end of the time window.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, for example 2014-03-01 00:00:00. Local times are not supported when querying multiple products from different suppliers. It is required to have either startTime or startTimeLocal to define the start of the time window.",
				),
			endTimeLocal: local
				.optional()
				.describe(
					"End time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, for example 2014-04-01 00:00:00. Local times are not supported when querying multiple products from different suppliers. It is required to have either endTime or endTimeLocal to define the end of the time window.",
				),
			minAvailability: z
				.number()
				.int()
				.optional()
				.describe('only load availability for that quantity'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
				),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Offset of the first result to return. Default to 0.'),
		})
		.refine(
			(value) =>
				(value.startTime !== undefined || value.startTimeLocal !== undefined) &&
				(value.endTime !== undefined || value.endTimeLocal !== undefined),
			'Give a start and an end, local or with a zone',
		),
	'availability.create': z
		.strictObject({
			productCode: z
				.string()
				.describe('Rezdy unique productCode linked to this session'),
			startTime: instant
				.optional()
				.describe(
					'Start Time of this session. This time should be used when showing customers the booking date/time. It should be sent in BookingItem.startTime when making new bookings',
				),
			endTime: instant
				.optional()
				.describe(
					'End time of this session. Used to show the customer how long that tour will last',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Start Time of this session in supplier's local timezone. This time should be used when showing customers the booking date/time. It should be sent in BookingItem.startTimeLocal when making new bookings",
				),
			endTimeLocal: local
				.optional()
				.describe(
					"End time of this session in supplier's local timezone. Used to show the customer how long that tour will last",
				),
			seats: z
				.number()
				.int()
				.describe(
					'Total number of seats for this session. Does not change after a booking is made',
				),
			priceOptions: z
				.array(priceOptionInput)
				.optional()
				.describe(
					"List of price options attached to this session. Most of the time they'll match the product's price options, but they can be used to change the price of specific dates/times (I.e. high/low season, weekday/weekend, etc.)",
				),
			allDay: z
				.boolean()
				.optional()
				.describe(
					'If true, this session lasts all day and no time should be shown to customers. Technically the session will be from midnight to midnight.',
				),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'availability.updateRange': z
		.strictObject({
			seats: z
				.number()
				.int()
				.optional()
				.describe(
					'Update the total number of seats for this session. The total seats does not change after a booking is made. The total number of seats can not be less than 0.',
				),
			priceOptions: z
				.array(priceOptionInput)
				.optional()
				.describe(
					'List of price options, which will override the product level price. Price options have to be a subset of the product price options, thus you can not create new price options, use product update service to do so.',
				),
			seatsAvailable: z
				.number()
				.int()
				.optional()
				.describe(
					'Update the current availability for this session. The session total number of seats after updating the seats available can not be less than 0.',
				),
			allDay: z
				.boolean()
				.optional()
				.describe(
					'If true, this session lasts all day and no time should be shown to customers. Technically the session will be from midnight to midnight.',
				),
			productCode: z
				.string()
				.min(1)
				.describe('Rezdy unique productCode linked to this session'),
			startTime: instant.optional().describe('Batch update start interval'),
			endTime: instant.optional().describe('Batch update end interval'),
			startTimeLocal: local
				.optional()
				.describe("Batch update start interval in supplier's local timezone."),
			endTimeLocal: local
				.optional()
				.describe("Batch update end interval in supplier's local timezone."),
		})
		.refine(
			(value) =>
				(value.startTime !== undefined || value.startTimeLocal !== undefined) &&
				(value.endTime !== undefined || value.endTimeLocal !== undefined),
			'Give a start and an end, local or with a zone',
		)
		.refine(
			(value) =>
				value.seats !== undefined ||
				value.seatsAvailable !== undefined ||
				value.priceOptions !== undefined ||
				value.allDay !== undefined,
			'Give seats, seatsAvailable, priceOptions or allDay',
		),
	'availability.update': z
		.strictObject({
			startTimeLocal: local.describe('Session to update local start time'),
			productCode: segment.describe('Product code'),
			seats: z
				.number()
				.int()
				.optional()
				.describe(
					'Update the total number of seats for this session. The total seats does not change after a booking is made. The total number of seats can not be less than 0.',
				),
			priceOptions: z
				.array(priceOptionInput)
				.optional()
				.describe(
					'List of price options, which will override the product level price. Price options have to be a subset of the product price options, thus you can not create new price options, use product update service to do so.',
				),
			seatsAvailable: z
				.number()
				.int()
				.optional()
				.describe(
					'Update the current availability for this session. The session total number of seats after updating the seats available can not be less than 0.',
				),
			allDay: z
				.boolean()
				.optional()
				.describe(
					'If true, this session lasts all day and no time should be shown to customers. Technically the session will be from midnight to midnight.',
				),
		})
		.refine(
			(value) =>
				value.seats !== undefined ||
				value.seatsAvailable !== undefined ||
				value.priceOptions !== undefined ||
				value.allDay !== undefined,
			'Give seats, seatsAvailable, priceOptions or allDay',
		),
	'availability.delete': z.strictObject({
		startTimeLocal: local.describe('Session to delete local start time'),
		productCode: segment.describe('Product code'),
	}),
	'bookings.list': z.strictObject({
		orderStatus: z
			.enum([
				'PROCESSING',
				'NEW',
				'ON_HOLD',
				'PENDING_SUPPLIER',
				'PENDING_CUSTOMER',
				'CONFIRMED',
				'CANCELLED',
				'ABANDONED_CART',
			])
			.optional()
			.describe('Order status to filter results'),
		search: z
			.string()
			.optional()
			.describe(
				'String to search for. It is a prefixed LIKE ([search]%), case insensitive search in a customer first name, a last name and a full name ([first name] [last name]), and payment transaction codes (i.e. voucher code). Be aware, using the search parameter can be very slow and its usage should be limited for rare use cases, use other direct search parameters if possible.',
			),
		productCode: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Product code, to only load bookings for a specific product. Multiple values allowed: &productCode=P11111&productCode=P22222',
			),
		minTourStartTime: instant
			.optional()
			.describe(
				'Only load bookings with a booked time that starts on or after this time. This is not the booking creation date, it is the booked date. ISO 8601 format',
			),
		maxTourStartTime: instant
			.optional()
			.describe(
				'Only load bookings with a booked time that starts before or on this time. This is not the booking creation date, it is the booked date. ISO 8601 format',
			),
		updatedSince: instant
			.optional()
			.describe(
				'Only load bookings updated after this time. ISO 8601 format. When an order is created, the dateCreated field is set to the current date and the dateUpdated field is empty. Thus using updatedSince will return results of orders that have been updated since the specified date/time, but will not include orders that have been created and not updated.',
			),
		minDateCreated: instant
			.optional()
			.describe(
				'Only load bookings created on or after this date, whether they have been updated or not. If the value is not specified or null, defaults to one year before the current date. ISO 8601 format',
			),
		maxDateCreated: instant
			.optional()
			.describe(
				'Only load bookings created on or before this date, whether they have been updated or not. ISO 8601 format.',
			),
		resellerReference: z
			.string()
			.optional()
			.describe('Only load bookings with specified resellerReference'),
		sourceChannel: z
			.string()
			.optional()
			.describe(
				'Only load bookings created by the specified sourceChannel - that is the Agent Code set in the agents screen',
			),
		role: z
			.enum(['RESELLER', 'SUPPLIER', 'ALL'])
			.optional()
			.describe(
				"Only load bookings associated with the current company in the specified role from RESELLER|SUPPLIER|ALL. If the value is not specified or null, defaults to the company's role according to the company plan.",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many results are returned per request. Maximum is 100, which also a default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return.'),
	}),
	'bookings.create': z.strictObject({
		status: z
			.enum([
				'PROCESSING',
				'NEW',
				'ON_HOLD',
				'PENDING_SUPPLIER',
				'PENDING_CUSTOMER',
				'CONFIRMED',
				'CANCELLED',
				'ABANDONED_CART',
			])
			.optional()
			.describe('Status of this booking'),
		resellerId: id
			.optional()
			.describe(
				'Rezdy internal ID of the agent company attached to this booking',
			),
		resellerUser: userInput
			.optional()
			.describe(
				'Internal Rezdy user details. This is a Rezdy application user who belongs to a Rezdy agent or supplier company.',
			),
		customer: customerInput
			.optional()
			.describe(
				'The customer is the person making the booking, and most of the time paying for it. It differs from Participants, who are the people attending a tour',
			),
		items: z
			.array(bookingItemCreateInput)
			.describe(
				'List of items in this booking. A booking can contain multiple products. Each BookingItem is a separate product with its own set of quantities and participant details.',
			),
		totalAmount: z.number().optional().describe('Total booking amount'),
		datePaid: instant.optional().describe('Date this booking was fully paid'),
		dateReconciled: instant
			.optional()
			.describe('Date this booking was reconciled with the agent'),
		comments: z
			.string()
			.optional()
			.describe(
				'Special requirements entered by the customer. Visible to both customer and supplier.',
			),
		internalNotes: z
			.string()
			.optional()
			.describe('Comments only visible internally by the supplier'),
		payments: z
			.array(bookingPaymentInput)
			.optional()
			.describe('List of payments recorded for this booking'),
		creditCard: card
			.optional()
			.describe(
				'Credit card details. Used to send payment details for a booking',
			),
		fields: z
			.array(bookingFieldInput)
			.optional()
			.describe(
				'List of custom fields that are required "once per booking" by all the products in this booking',
			),
		sourceReferrer: z.string().optional().describe('Referrer code'),
		sourceChannel: z
			.string()
			.optional()
			.describe('Agent code defined by the supplier'),
		resellerComments: z
			.string()
			.optional()
			.describe(
				'Comments only visible by the agent and the supplier. This should be used by the agent to send voucher numbers/redemption codes to suppliers.',
			),
		surcharge: z
			.number()
			.optional()
			.describe('Credit card surcharge calculated for this booking'),
		vouchers: z
			.array(z.string())
			.optional()
			.describe(
				'List of vouchers (Gift cards) that have been redeemed to pay for this booking',
			),
		coupon: z
			.string()
			.optional()
			.describe('Promo code that has been applied to this booking'),
		paymentOption: z
			.enum([
				'CREDITCARD',
				'PAYPAL',
				'PAYPAL_COMMERCE',
				'BANKTRANSFER',
				'CASH',
				'INVOICE',
				'EXTERNAL',
				'ALIPAY',
			])
			.optional()
			.describe(
				'Payment option selected by the customer when making an online booking',
			),
		sendNotifications: z
			.boolean()
			.describe(
				'Flag to control if a booking confirmation email should be send to the customer after this booking is created. This will also send other types of customer notifications when setup by the supplier (I.e. SMS, Gift cards)',
			),
		resellerReference: z
			.string()
			.optional()
			.describe(
				'External reseller reference, can be used to pass internal booking number. This reference will be shown to a supplier, also it will appear on reports and can be used to filter orders. Maxiumum number of characters is 30',
			),
		barcodeType: z
			.enum([
				'TEXT',
				'CODE_39',
				'CODE_128',
				'QR_CODE',
				'EAN_8',
				'EAN_13',
				'ITF',
			])
			.optional()
			.describe(
				'Declares the redemption code format customers will receive if the booking was created with barcodes.',
			),
	}),
	'bookings.quote': z.strictObject({
		resellerId: id
			.optional()
			.describe(
				'Rezdy internal ID of the agent company attached to this booking',
			),
		resellerUser: userInput
			.optional()
			.describe(
				'Internal Rezdy user details. This is a Rezdy application user who belongs to a Rezdy agent or supplier company.',
			),
		customer: customerInput
			.optional()
			.describe(
				'The customer is the person making the booking, and most of the time paying for it. It differs from Participants, who are the people attending a tour',
			),
		items: z
			.array(bookingItemCreateInput)
			.describe(
				'List of items in this booking. A booking can contain multiple products. Each BookingItem is a separate product with its own set of quantities and participant details.',
			),
		internalNotes: z
			.string()
			.optional()
			.describe('Comments only visible internally by the supplier'),
		fields: z
			.array(bookingFieldInput)
			.optional()
			.describe(
				'List of custom fields that are required "once per booking" by all the products in this booking',
			),
		resellerReference: z
			.string()
			.optional()
			.describe(
				'External reseller reference, can be used to pass internal booking number. This reference will be shown to a supplier, also it will appear on reports and can be used to filter orders. Maxiumum number of characters is 30',
			),
		resellerComments: z
			.string()
			.optional()
			.describe(
				'Comments only visible by the agent and the supplier. This should be used by the agent to send voucher numbers/redemption codes to suppliers.',
			),
		payments: z
			.array(bookingPaymentInput)
			.optional()
			.describe('List of payments recorded for this booking'),
		pickupLocation: pickupLocationInput
			.optional()
			.describe(
				'PickupLocation object. Holds information about the a pickup location from the pickup list configured for the product.',
			),
	}),
	'bookings.get': z.strictObject({
		orderNumber: segment.describe('Order number to search'),
	}),
	'bookings.update': z.strictObject({
		orderNumber: segment.describe('order number of the booking'),
		body: wholeBooking,
	}),
	'bookings.cancel': z.strictObject({
		orderNumber: segment.describe('Order number to cancel'),
		sendNotifications: z
			.boolean()
			.describe(
				'Flag to control if a booking confirmation email should be send to the customer after this booking is canceled. Default (if not specified) is true.',
			),
	}),
	'categories.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe('String to search for. It will be searched in category name'),
		visible: z
			.boolean()
			.optional()
			.describe(
				'Return only public categories if it is set to true, only private if it is set to false, or both if it not set.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'categories.get': z.strictObject({
		categoryId: segment.describe('Category ID'),
	}),
	'categories.listProducts': z.strictObject({
		categoryId: segment.describe('The category id.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'categories.addProduct': z.strictObject({
		categoryId: segment.describe('Category id'),
		productCode: segment.describe('Product code'),
	}),
	'categories.removeProduct': z.strictObject({
		categoryId: segment.describe('Category id'),
		productCode: segment.describe('Product code'),
	}),
	'companies.getByAlias': z.strictObject({
		companyAlias: segment.describe('Company alias to search for'),
	}),
	'companies.getByName': z.strictObject({
		companyName: segment.describe('Company name to search for'),
	}),
	'customers.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe(
				'String to search for. It will be searched in First & Last name, company name and email.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many results are returned per request. Maximum is 100, which also a default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'customers.create': z.strictObject({
		firstName: z.string().optional().describe('First name'),
		middleName: z.string().optional().describe('Middle name'),
		lastName: z.string().optional().describe('Last Name'),
		email: z.string().optional().describe('Email'),
		companyName: z.string().optional().describe('Company name'),
		phone: z.string().optional().describe('Preferred Phone number'),
		mobile: z.string().optional().describe('Mobile phone number'),
		fax: z.string().optional().describe('Fax number'),
		skype: z.string().optional().describe('Skype alias'),
		dob: z.string().optional().describe('Date of birth'),
		preferredLanguage: z
			.string()
			.optional()
			.describe('Preferred language. Should be a 2 letter ISO country code'),
		aboutUs: z.string().optional().describe('How did you hear about us?'),
		title: z.enum(['MR', 'MS', 'MRS', 'MISS']).optional().describe('Title'),
		gender: z
			.enum(['MALE', 'FEMALE'])
			.optional()
			.describe('Gender: MALE or FEMALE'),
		addressLine: z.string().optional().describe('Address'),
		addressLine2: z.string().optional().describe('Extended Address'),
		postCode: z.string().optional().describe('Postcode / ZIP'),
		city: z.string().optional().describe('City/Town/Suburb'),
		state: z.string().optional().describe('State/County/Region'),
		countryCode: z.string().optional().describe('2 letter ISO country code'),
	}),
	'customers.get': z.strictObject({
		customerId: segment.describe('Id to search for'),
	}),
	'customers.delete': z.strictObject({
		customerId: segment.describe('Customer Id to delete'),
	}),
	'extras.list': z.strictObject({
		searchString: z.string().optional().describe('Search string of extra name'),
	}),
	'extras.create': z.strictObject({
		name: z.string().describe('Name of the extra'),
		description: z.string().optional().describe('Description of the extra.'),
		price: z
			.number()
			.optional()
			.describe('Price for a single quantity of this extra'),
		extraPriceType: z
			.enum(['ANY', 'FIXED', 'QUANTITY'])
			.optional()
			.describe(
				'Price type for this extra. Defines what quantities are allowed and how their price is calculated',
			),
	}),
	'extras.get': z.strictObject({ extraId: segment.describe('Extra ID') }),
	'extras.update': z.strictObject({
		extraId: segment.describe('Extra ID'),
		name: z.string().nullish().describe('Name of the extra'),
		description: z.string().nullish().describe('Description of the extra'),
		price: z
			.number()
			.nullish()
			.describe('Price for a single quantity of this extra'),
		extraPriceType: z
			.enum(['ANY', 'FIXED', 'QUANTITY'])
			.nullish()
			.describe(
				'Price type for this extra. Defines what quantities are allowed and how their price is calculated',
			),
		id: readOnly.describe('Read only: it is not sent'),
	}),
	'extras.delete': z.strictObject({ extraId: segment.describe('Extra ID') }),
	'checkins.getItem': z
		.strictObject({
			orderNumber: z
				.string()
				.describe(
					'Order number : optional, is specified, only the status of the order item session from the specified order will be retrieved.',
				),
			productCode: z.string().describe('Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z. It is required to have either startTime or startTimeLocal defined.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00. It is required to have either startTime or startTimeLocal defined.",
				),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'checkins.setItem': z
		.strictObject({
			orderNumber: z.string().describe('Order number'),
			productCode: z.string().describe('Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z. It is required to have either startTime or startTimeLocal defined.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00. It is required to have either startTime or startTimeLocal defined.",
				),
			checkin: z
				.boolean()
				.describe('Specifies a Check-in (true) or No show (false) flag to use'),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'checkins.clearItem': z
		.strictObject({
			orderNumber: z.string().describe('Order number'),
			productCode: z.string().describe('Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z. It is required to have either startTime or startTimeLocal defined.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00. It is required to have either startTime or startTimeLocal defined.",
				),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'checkins.getSession': z
		.strictObject({
			productCode: z.string().describe('Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z. It is required to have either startTime or startTimeLocal defined.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00. It is required to have either startTime or startTimeLocal defined.",
				),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'checkins.setSession': z
		.strictObject({
			productCode: z
				.string()
				.describe('productCode Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z. It is required to have either startTime or startTimeLocal defined.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00. It is required to have either startTime or startTimeLocal defined.",
				),
			checkin: z
				.boolean()
				.describe('Specifies a Check-in (true) or No show (false) flag to use'),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'checkins.clearSession': z
		.strictObject({
			productCode: z.string().describe('Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z. It is required to have either startTime or startTimeLocal defined.',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00. It is required to have either startTime or startTimeLocal defined.",
				),
		})
		.refine(
			(value) =>
				value.startTime !== undefined || value.startTimeLocal !== undefined,
			'Give startTimeLocal or startTime',
		),
	'pickups.list': z.strictObject({
		searchString: z
			.string()
			.optional()
			.describe('Search string of pickup list name or location name'),
	}),
	'pickups.create': z.strictObject({
		name: z.string().describe('Name of the pickup location list'),
		additionalNotes: z
			.string()
			.optional()
			.describe('Global additional instructions for this pick up list'),
		otherLocationInstructions: z
			.string()
			.optional()
			.describe(
				"Instructions for other locations that are not available in the pickupLocations list. E.g. For customer pick up location requests, a sample instruction for this field would be: 'We will contact you to confirm your pickup location'",
			),
		pickupLocations: z
			.array(pickupLocationInput)
			.optional()
			.describe('List of all associated pickup locations for this list'),
	}),
	'pickups.get': z.strictObject({
		pickupListId: segment.describe('Pickup list ID'),
	}),
	'pickups.update': z.strictObject({
		pickupListId: segment.describe('Pickup list ID'),
		name: z.string().describe('Name of the pickup location list'),
		additionalNotes: z
			.string()
			.nullish()
			.describe('Global additional instructions for this pick up list'),
		otherLocationInstructions: z
			.string()
			.nullish()
			.describe(
				"Instructions for other locations that are not available in the pickupLocations list. E.g. For customer pick up location requests, a sample instruction for this field would be: 'We will contact you to confirm your pickup location'",
			),
		pickupLocations: z
			.array(pickupLocationInput)
			.describe('List of all associated pickup locations for this list'),
		id: readOnly.describe('Read only: it is not sent'),
	}),
	'pickups.delete': z.strictObject({
		pickupListId: segment.describe('Pickup ID'),
	}),
	'products.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe(
				'search String to search for. It will be searched in product name, product code and internal code.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'products.create': z.strictObject({
		name: z.string().describe('Product name'),
		shortDescription: z
			.string()
			.describe('Product description is between 15 and 240 characters.'),
		description: z
			.string()
			.describe(
				'Long product description, is between 100 and 15000 characters.',
			),
		advertisedPrice: z
			.number()
			.optional()
			.describe(
				'General price indication for this product. It represents a display price only, therefore it does not affect a real booking price, which is calculated based on the price options.',
			),
		terms: z
			.string()
			.optional()
			.describe('Specific terms and conditions for this product.'),
		bookingFields: z
			.array(bookingFieldCreateInput)
			.describe('List of booking fields required for this product.'),
		productType: z
			.enum([
				'ACTIVITY',
				'DAYTOUR',
				'MULTIDAYTOUR',
				'PRIVATE_TOUR',
				'TICKET',
				'RENTAL',
				'CHARTER',
				'EVENT',
				'GIFT_CARD',
				'TRANSFER',
				'LESSON',
				'MERCHANDISE',
				'CUSTOM',
			])
			.describe('Type of this product.'),
		internalCode: z
			.string()
			.optional()
			.describe(
				'Supplier-defined product code, used internally by the supplier.',
			),
		priceOptions: z
			.array(priceOptionCreateInput)
			.describe('List of price options belonging to this product.'),
		unitLabel: z
			.string()
			.describe(
				'What a quantity for this product is. It can be people (I.e. participant, passenger, diver) or objects (Kayak, Helicopter, etc.)',
			),
		unitLabelPlural: z.string().describe('Plural version of unitLabel.'),
		quantityRequired: z
			.boolean()
			.optional()
			.describe(
				'Does this product require a quantity to be booked? True for most products. Can be false if the supplier can only provide one quantity at any single time (I.e. private charters) or a price of a booking is fixed regardless of quantity',
			),
		quantityRequiredMin: z
			.number()
			.int()
			.optional()
			.describe(
				'Represent the min booking quantity for the product. It can be setup for a supplier product. For a successful booking of the product, the total number of participants (regardless of pricing options), per booking item in the booking request, have to be greater or equal than this value.',
			),
		quantityRequiredMax: z
			.number()
			.int()
			.optional()
			.describe(
				'Represent the max booking quantity for the product. It can be setup for a supplier product. For a successful booking of the product, the total number of participants (regardless of pricing options), per booking item in the booking request, have to be lesser or equal than this value.',
			),
		bookingMode: z
			.enum(['NO_DATE', 'DATE_ENQUIRY', 'INVENTORY'])
			.describe(
				'Booking mode. Determines if this product needs availability or can be booked for any date.',
			),
		charter: z
			.boolean()
			.optional()
			.describe(
				'A charter product means each session can only have a single booking, whatever the number of seats booked.',
			),
		xeroAccount: z
			.string()
			.optional()
			.describe('Supplier Xero account for this product.'),
		confirmMode: z
			.enum(['MANUAL', 'AUTOCONFIRM', 'MANUAL_THEN_AUTO', 'AUTO_THEN_MANUAL'])
			.describe(
				'Confirmation mode. Determines if bookings are automatically confirmed or it they are pending.',
			),
		confirmModeMinParticipants: z
			.number()
			.int()
			.optional()
			.describe(
				'If confirmMode is MANUAL_THEN_AUTO or AUTO_THEN_MANUAL, determines the minimum number of participants per booking to trigger the change.',
			),
		minimumNoticeMinutes: z
			.number()
			.int()
			.optional()
			.describe('Minimum book ahead interval for he product in minutes.'),
		durationMinutes: z
			.number()
			.int()
			.describe('Duration of the product in minutes.'),
		pickupId: id
			.optional()
			.describe(
				'If pickups are configured for this product, the field will contain the id of the pickup location list created by the supplier.',
			),
		locationAddress: addressInput
			.optional()
			.describe('Address of a company, customer or product location.'),
		additionalInformation: z
			.string()
			.optional()
			.describe(
				'Additional information for the product, that should be sent after a booking is completed (i.e. by email) to the customer. Useful for integration, when manual control of the entire customer booking experience is wanted, and the automatic confirmation e-mail from Rezdy had been suppressed.',
			),
		languages: z
			.array(z.string())
			.optional()
			.describe(
				'List of product languages. The format of the language is ISO 639 two-letter code with BCP 47 language variants, separated by underscore e.g. en_au.',
			),
		extras: z.array(extraInput).optional().describe('List of extras IDs.'),
		barcodeOutputType: z
			.enum(['PARTICIPANT', 'ORDER'])
			.optional()
			.describe(
				'Specifies how to output the barcodes when this product is booked. Valid types are: PARTICIPANT: Barcodes will be generated by rezdy for each participant when an booking is created for this product ORDER: Barcodes will be generated by rezdy per booking',
			),
	}),
	'products.listMarketplace': z.strictObject({
		marketplaceRates: z
			.boolean()
			.optional()
			.describe('set to true to only return products with a marketplace rate.'),
		negotiatedRates: z
			.boolean()
			.optional()
			.describe(
				'set to true to only return products with a negotiated rate. If both marketplaceRates and negotiatedRates are true, all products with a rate will be returned',
			),
		category: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe(
				"category ids of categories you'd like to get products from. Multiple values allowed &category=1&category=2",
			),
		language: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'if set filters only products suitable for the specified languages. Multiple values are allowed &language=en_au&language=sk. Format of the language is ISO 639 two-letter code with BCP 47 language variants, separated by underscore e.g. en_au. use only 2 letters code in order to search all language variants, e.g. en, will retrieve all variants en_au, en_us, ...',
			),
		latitude: z
			.number()
			.optional()
			.describe(
				'Latitude to sort results from. When sending a center point lat/lng, we will return products up to 500km away, ordered by distance from that point.',
			),
		longitude: z
			.number()
			.optional()
			.describe('Longitude to sort results from.'),
		minQuantity: z
			.number()
			.int()
			.optional()
			.describe(
				'Minimum availability for the returned products, this will only return INVENTORY bookingMode products, which have any available session with the specified minimum quantity.',
			),
		startDate: instant
			.optional()
			.describe(
				'Optional date in ISO 8601 format, If a date is sent, this will only return INVENTORY bookingMode products, which have any session available at or after the specified startDate.',
			),
		startDateLocal: local
			.optional()
			.describe(
				"startDate time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, for example 2014-03-01 00:00:00. Please note if startDate is provided, this local time value will be ignored",
			),
		automatedPayment: z
			.boolean()
			.optional()
			.describe(
				'If true, this will only return products with an automated commission payment; if false, return products of non automated commission payment',
			),
		updatedSince: instant
			.optional()
			.describe(
				'date in ISO 8601 format, If a date is sent, this will only return products that were updated since the specified date. Note that when a product is created, it will be created in a number of steps, so the dateUpdated field is ALWAYS set. Therefore using the updatedSince will include all products that have been updated and/or created since the specified date/time.',
			),
		updatedSinceLocal: local
			.optional()
			.describe(
				"updatedSince time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, for example 2014-03-01 00:00:00. Please note if updatedSince is provided, this local time value will be ignored",
			),
		search: z
			.string()
			.optional()
			.describe(
				'String to search for. It will be searched in product name, product code and supplier company name.',
			),
		supplierId: id
			.optional()
			.describe(
				"supplier id to limit results to a single supplier's products.",
			),
		supplierAlias: z
			.string()
			.optional()
			.describe(
				'supplier alias to limit results to a single supplier\'s products. The Alias is part of the supplier\'s booking form URL, for example alias is "demo" in https://demo.rezdy.com. Alias is unique across Rezdy companies, but it is updatable, thus it can change over time.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many results are returned per request. Maximum is 100, which also a default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
		tag: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Tags belonging to a product. Each specified tag should be in the form TAGTYPE:TAGVALUE. Valid TAGTYPES are TYPE CATEGORY INTEREST INTENSITY SKILL_LEVEL AGE ACCESSIBILITY SUITABILITY',
			),
	}),
	'products.get': z.strictObject({
		productCode: segment.describe('Product code'),
	}),
	'products.update': z.strictObject({
		productCode: segment.describe('Product code'),
		sessionUpdateMode: z
			.enum(['PRODUCT_ONLY', 'PRODUCT_AND_SESSIONS'])
			.describe(
				"Controls how the update is applied to the product's existing sessions (availability).",
			),
		name: z.string().nullish().describe('Product name'),
		shortDescription: z
			.string()
			.describe('Product description is between 15 and 240 characters.'),
		description: z
			.string()
			.describe(
				'Long product description, is between 100 and 15000 characters.',
			),
		advertisedPrice: z
			.number()
			.nullish()
			.describe(
				'General price indication for this product. It represents a display price only, therefore it does not affect a real booking price, which is calculated based on the price options.',
			),
		terms: z
			.string()
			.nullish()
			.describe('Specific terms and conditions for this product.'),
		confirmMode: z
			.enum(['MANUAL', 'AUTOCONFIRM', 'MANUAL_THEN_AUTO', 'AUTO_THEN_MANUAL'])
			.describe(
				'Confirmation mode. Determines if bookings are automatically confirmed or it they are pending.',
			),
		confirmModeMinParticipants: z
			.number()
			.int()
			.nullish()
			.describe(
				'If confirmMode is MANUAL_THEN_AUTO or AUTO_THEN_MANUAL, determines the minimum number of participants per booking to trigger the change.',
			),
		minimumNoticeMinutes: z
			.number()
			.int()
			.nullish()
			.describe('Minimum book ahead interval for he product in minutes.'),
		durationMinutes: z
			.number()
			.int()
			.nullish()
			.describe('Duration of the product in minutes.'),
		pickupId: id.nullish().describe('Pickup ID for this product.'),
		bookingFields: productBookingFields.describe(
			'List of booking fields required for this product.',
		),
		priceOptions: productPriceOptions
			.nullish()
			.describe('List of price options for this product.'),
		internalCode: z
			.string()
			.nullish()
			.describe(
				'Supplier-defined product code, used internally by the supplier.',
			),
		barcodeOutputType: z
			.enum(['PARTICIPANT', 'ORDER'])
			.nullish()
			.describe(
				'Specifies how to output the barcodes when this product is booked. Valid types are: PARTICIPANT: Barcodes will be generated by rezdy for each participant when an booking is created for this product ORDER: Barcodes will be generated by rezdy per booking',
			),
		productType: readOnly.describe('Read only: it is not sent'),
		supplierId: readOnly.describe('Read only: it is not sent'),
		supplierAlias: readOnly.describe('Read only: it is not sent'),
		supplierName: readOnly.describe('Read only: it is not sent'),
		timezone: readOnly.describe('Read only: it is not sent'),
		currency: readOnly.describe('Read only: it is not sent'),
		unitLabel: readOnly.describe('Read only: it is not sent'),
		unitLabelPlural: readOnly.describe('Read only: it is not sent'),
		quantityRequired: readOnly.describe('Read only: it is not sent'),
		quantityRequiredMin: readOnly.describe('Read only: it is not sent'),
		quantityRequiredMax: readOnly.describe('Read only: it is not sent'),
		images: readOnly.describe('Read only: it is not sent'),
		videos: readOnly.describe('Read only: it is not sent'),
		bookingMode: readOnly.describe('Read only: it is not sent'),
		charter: readOnly.describe('Read only: it is not sent'),
		generalTerms: readOnly.describe('Read only: it is not sent'),
		extras: readOnly.describe('Read only: it is not sent'),
		xeroAccount: readOnly.describe('Read only: it is not sent'),
		agentPaymentType: readOnly.describe('Read only: it is not sent'),
		maxCommissionPercent: readOnly.describe('Read only: it is not sent'),
		maxCommissionNetRate: readOnly.describe('Read only: it is not sent'),
		commissionIncludesExtras: readOnly.describe('Read only: it is not sent'),
		cancellationPolicyDays: readOnly.describe('Read only: it is not sent'),
		dateCreated: readOnly.describe('Read only: it is not sent'),
		dateUpdated: readOnly.describe('Read only: it is not sent'),
		locationAddress: readOnly.describe('Read only: it is not sent'),
		additionalInformation: readOnly.describe('Read only: it is not sent'),
		languages: readOnly.describe('Read only: it is not sent'),
		tags: readOnly.describe('Read only: it is not sent'),
		taxes: readOnly.describe('Read only: it is not sent'),
		productSeoTags: readOnly.describe('Read only: it is not sent'),
		waitListingEnabled: readOnly.describe('Read only: it is not sent'),
		qrCodeType: readOnly.describe('Read only: it is not sent'),
		bookingUrl: readOnly.describe('Read only: it is not sent'),
		apiBookingSupported: readOnly.describe('Read only: it is not sent'),
		multiProductBookingSupported: readOnly.describe(
			'Read only: it is not sent',
		),
		latitude: readOnly.describe('Read only: it is not sent'),
		longitude: readOnly.describe('Read only: it is not sent'),
		isApiBookingSupported: readOnly.describe('Read only: it is not sent'),
	}),
	'products.delete': z.strictObject({
		productCode: segment.describe('Product code'),
	}),
	'products.addImage': z.strictObject({
		productCode: segment.describe('Product code'),
		file: FileInputSchema.describe('The image'),
		filename: z.string().optional().describe('Another name for the image'),
	}),
	'products.deleteImage': z.strictObject({
		productCode: segment.describe('Product code'),
		mediaId: segment.describe('Image id, from the images of products.get'),
	}),
	'products.listPickups': z.strictObject({
		productCode: segment.describe('Product code'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'rates.list': z.strictObject({
		rateName: z.string().optional().describe('Rate name'),
		productCode: z.string().optional().describe("Product's product code"),
	}),
	'rates.get': z.strictObject({ rateId: segment.describe('Rate ID') }),
	'rates.setProduct': z.strictObject({
		rateId: segment.describe('Rate ID'),
		productCode: segment.describe('Product code'),
		commissionType: z
			.enum(['NET_RATE', 'PERCENT'])
			.optional()
			.describe('Commission type: PERCENT, NET_RATE'),
		percentageCommission: z
			.number()
			.optional()
			.describe(
				'Percentage value of the commission. This should be mandatory if Commission Type is PERCENT',
			),
		percentageIncludeExtras: z
			.boolean()
			.optional()
			.describe(
				"Includes extras, This is mandatory if Commission Type is PERCENT. If true, the product's extras will be included in the agent commission, otherwise the commission will be calculated based on the product price only.",
			),
		netRates: z
			.array(netRateInput)
			.optional()
			.describe(
				'List of Net rates with its associated price option label e.g. Adult $20, Child $10 etc. This is mandatory if Commission Type is NET_RATE',
			),
	}),
	'rates.removeProduct': z.strictObject({
		rateId: segment.describe('Rate ID'),
		productCode: segment.describe('Product code'),
	}),
	'resources.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'resources.listForSession': z
		.strictObject({
			sessionId: id.optional().describe('Session ID'),
			productCode: z
				.string()
				.optional()
				.describe('Product code in format P12345.'),
			startTime: instant
				.optional()
				.describe(
					'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z',
				),
			startTimeLocal: local
				.optional()
				.describe(
					"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00",
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'How many results are returned per request. Maximum is 100, which also a default, when not specified.',
				),
			offset: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Offset of the first result to return. Default to 0.'),
		})
		.refine(
			(value) =>
				value.sessionId !== undefined ||
				(value.productCode !== undefined &&
					(value.startTime !== undefined ||
						value.startTimeLocal !== undefined)),
			'Give sessionId, or productCode with startTimeLocal or startTime',
		),
	'resources.assign': z.strictObject({
		resourceId: segment.describe('Resource ID'),
		sessionId: segment.describe('Session ID'),
		resourceOrder: z
			.number()
			.int()
			.optional()
			.describe(
				'Order of the resource in the session. Optional, if not specified, will by calculated by the system to fill the first gap if gap is found, or the highest number among existing resources.',
			),
	}),
	'resources.unassign': z.strictObject({
		resourceId: segment.describe('Resource ID'),
		sessionId: segment.describe('Session ID'),
	}),
	'resources.listSessions': z.strictObject({
		resourceId: segment.describe('Resource ID'),
		startTime: instant
			.optional()
			.describe(
				'Session start time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z',
			),
		endTime: instant
			.optional()
			.describe(
				'Session end time in ISO 8601 format, e.g. 2014-03-01T00:00:00Z',
			),
		startTimeLocal: local
			.optional()
			.describe(
				"Session start time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00",
			),
		endTimeLocal: local
			.optional()
			.describe(
				"Session end time in supplier's local timezone, format is yyyy-MM-dd HH:mm:ss, e.g. 2014-03-01 00:00:00",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'vouchers.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe('String to search for. It will be searched in voucher codes'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'limit how many results are returned per request. Maximum is 100, which is also the default, when not specified.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Offset of the first result to return. Default to 0.'),
	}),
	'vouchers.get': z.strictObject({
		voucherCode: segment.describe('Voucher code to search for.'),
	}),
};

export const rezdyEndpointOutputSchemas = {
	'availability.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		sessions: z.array(sessionReply),
	}),
	'availability.create': responseSessionReply,
	'availability.updateRange': responseSessionListReply,
	'availability.update': responseSessionReply,
	'availability.delete': z.looseObject({ requestStatus: requestStatusReply }),
	'bookings.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		bookings: z.array(bookingReply),
	}),
	'bookings.create': responseBookingReply,
	'bookings.quote': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		booking: bookingReply,
	}),
	'bookings.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		booking: bookingReply,
	}),
	'bookings.update': responseBookingReply,
	'bookings.cancel': responseBookingReply,
	'categories.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		categories: z.array(categoryReply),
	}),
	'categories.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		category: categoryReply,
	}),
	'categories.listProducts': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		products: z.array(productReply),
	}),
	'categories.addProduct': responseRateReply,
	'categories.removeProduct': responseRateReply,
	'companies.getByAlias': z
		.looseObject({
			requestStatus: requestStatusReply,
			company: companyReply.nullish(),
			companies: z.array(companyReply).nullish(),
		})
		.refine(
			(value) => value.companies?.length || value.company,
			'There is no company in it',
		),
	'companies.getByName': z
		.looseObject({
			requestStatus: requestStatusReply,
			company: companyReply.nullish(),
			companies: z.array(companyReply).nullish(),
		})
		.refine(
			(value) => value.companies?.length || value.company,
			'There is no company in it',
		),
	'customers.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		customers: z.array(customerReply),
	}),
	'customers.create': responseCustomerReply,
	'customers.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		customer: customerReply,
	}),
	'customers.delete': z.looseObject({ requestStatus: requestStatusReply }),
	'extras.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		extras: z.array(extraRequestReply),
	}),
	'extras.create': responseExtraReply,
	'extras.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		extra: extraRequestReply,
	}),
	'extras.update': responseExtraReply,
	'extras.delete': z.looseObject({ requestStatus: requestStatusReply }),
	'checkins.getItem': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		checkin: checkinReply,
	}),
	'checkins.setItem': z.looseObject({ requestStatus: requestStatusReply }),
	'checkins.clearItem': z.looseObject({ requestStatus: requestStatusReply }),
	'checkins.getSession': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		checkin: checkinReply,
	}),
	'checkins.setSession': z.looseObject({ requestStatus: requestStatusReply }),
	'checkins.clearSession': z.looseObject({ requestStatus: requestStatusReply }),
	'pickups.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		pickupListList: z.array(pickupListReply),
	}),
	'pickups.create': responsePickupListReply,
	'pickups.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		pickupList: pickupListReply,
	}),
	'pickups.update': responsePickupListReply,
	'pickups.delete': z.looseObject({ requestStatus: requestStatusReply }),
	'products.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		products: z.array(productReply),
	}),
	'products.create': responseProductReply,
	'products.listMarketplace': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		products: z.array(productReply),
	}),
	'products.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		product: productReply,
	}),
	'products.update': responseProductReply,
	'products.delete': z.looseObject({ requestStatus: requestStatusReply }),
	'products.addImage': responseImageReply,
	'products.deleteImage': z.looseObject({ requestStatus: requestStatusReply }),
	'products.listPickups': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		pickupLocations: z.array(pickupLocationReply),
	}),
	'rates.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		rates: z.array(rateReply),
	}),
	'rates.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		rate: rateReply,
	}),
	'rates.setProduct': responseRateReply,
	'rates.removeProduct': responseRateReply,
	'resources.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		resources: z.array(resourceReply),
	}),
	'resources.listForSession': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		resources: z.array(resourceReply),
	}),
	'resources.assign': responseResourceReply,
	'resources.unassign': responseResourceReply,
	'resources.listSessions': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		sessions: z.array(sessionReply),
	}),
	'vouchers.list': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		vouchers: z.array(voucherReply),
	}),
	'vouchers.get': z.looseObject({
		requestStatus: requestStatusReply.nullish(),
		voucher: voucherReply,
	}),
};
