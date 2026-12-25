import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

/** Saleor ids are base64 text, such as T3JkZXI6MTIz. */
const gid = z.string().regex(/^[\w+/=-]+$/, 'Not a Saleor id');
const uuid = z.guid();
/** A date that is on the calendar: 31 February is refused. */
const day = z.iso.date();
const moment = z.iso.datetime({ offset: true });
const jsonText = z.string().refine((value) => {
	try {
		JSON.parse(value);
		return true;
	} catch {
		return false;
	}
}, 'Not JSON');
/** A bare number counts in the weight unit of the shop. */
const weight = z.union([
	z.number().min(0),
	z.strictObject({
		unit: z.enum(['G', 'LB', 'OZ', 'KG', 'TONNE']),
		value: z.number().min(0),
	}),
]);
const language = z
	.string()
	.regex(/^[A-Z]{2,3}(_[A-Z0-9]+)*$/, 'Such as EN or PT_BR');
const country = z.string().regex(/^[A-Z]{2}$/, 'Two capital letters');
const eventName = z.string().regex(/^[A-Z_]+$/, 'Such as ORDER_CREATED');
/** Saleor empties the parts of an address that are left out, and a parcel needs a name. */
const named = (address?: {
	streetAddress1?: string;
	firstName?: string;
	lastName?: string;
	companyName?: string;
}) =>
	!address?.streetAddress1 ||
	Boolean(address.firstName || address.lastName || address.companyName);
/** Saleor reads one of these and ignores or refuses the others. */
const one =
	(...names: string[]) =>
	(value: object) =>
		Object.entries(value).filter(
			([name, given]) => names.includes(name) && given !== undefined,
		).length === 1;

const countryFilterInputInput = z.strictObject({
	attachedToShippingZones: z
		.boolean()
		.optional()
		.describe(
			"Boolean for filtering countries by having shipping zone assigned.If 'true', return countries with shipping zone assigned.If 'false', return countries without any shipping zone assigned.If the argument is not provided (null), return all countries.",
		),
});
const metadataInputInput = z.strictObject({
	key: z.string().describe('Key of a metadata item.'),
	value: z.string().describe('Value of a metadata item.'),
});
const shopSettingsInputInput = z.strictObject({
	name: z
		.string()
		.optional()
		.describe("Shop's name. Needs Saleor 3.23 or newer."),
	headerText: z.string().optional().describe('Header text.'),
	description: z.string().optional().describe('SEO description.'),
	trackInventoryByDefault: z
		.boolean()
		.optional()
		.describe(
			'This field is used as a default value for ProductVariant.trackInventory.',
		),
	defaultWeightUnit: z
		.enum(['G', 'LB', 'OZ', 'KG', 'TONNE'])
		.optional()
		.describe('Default weight unit.'),
	fulfillmentAutoApprove: z
		.boolean()
		.optional()
		.describe('Enable automatic approval of all new fulfillments.'),
	fulfillmentAllowUnpaid: z
		.boolean()
		.optional()
		.describe('Enable ability to approve fulfillments which are unpaid.'),
	defaultMailSenderName: z
		.string()
		.optional()
		.describe("Default email sender's name."),
	defaultMailSenderAddress: z
		.string()
		.optional()
		.describe("Default email sender's address."),
	customerSetPasswordUrl: z
		.string()
		.optional()
		.describe('URL of a view where customers can set their password.'),
	reserveStockDurationAnonymousUser: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Default number of minutes stock will be reserved for anonymous checkout. Enter 0 or null to disable.',
		),
	reserveStockDurationAuthenticatedUser: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Default number of minutes stock will be reserved for authenticated checkout. Enter 0 or null to disable.',
		),
	limitQuantityPerCheckout: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Default number of maximum line quantity in single checkout. Minimum possible value is 1, default value is 50.',
		),
	enableAccountConfirmationByEmail: z
		.boolean()
		.optional()
		.describe('Enable automatic account confirmation by email.'),
	allowLoginWithoutConfirmation: z
		.boolean()
		.optional()
		.describe('Enable possibility to login without account confirmation.'),
	allowStorefrontTraffic: z
		.boolean()
		.optional()
		.describe(
			'Determines whether the GraphQL API accepts storefront requests (anonymous requests and authenticated non-staff customers). When disabled, only apps and staff users may call the API directly; all other requests are rejected with an HTTP 401 and the STOREFRONT_TRAFFIC_NOT_ALLOWED error code. Needs Saleor 3.23 or newer.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	preserveAllAddressFields: z
		.boolean()
		.optional()
		.describe(
			"When enabled, address fields that are not valid for a given country (according to Google's i18n address data) will be preserved instead of being removed during validation. Validation errors are still returned.",
		),
	passwordLoginMode: z
		.enum(['ENABLED', 'CUSTOMERS_ONLY', 'DISABLED'])
		.optional()
		.describe(
			'Controls whether password-based authentication is allowed. Needs Saleor 3.23 or newer.',
		),
	useLegacyShippingZoneStockAvailability: z
		.boolean()
		.optional()
		.describe(
			'When enabled, stock availability is filtered by shipping zones and the destination address (legacy behavior). When disabled, stock availability is determined only by the direct warehouse-channel link, ignoring shipping zones. Needs Saleor 3.23 or newer.',
		),
	accountConfirmMergeMode: z
		.enum(['MERGE_DISABLED', 'REQUIRE_PASSWORD'])
		.optional()
		.describe(
			'Controls the method used for merging existing orders and giftcards when password-based authentication is used. Learn more at https://docs.saleor.io/upgrade-guides/core/migrate-account-merging.',
		),
});
const addressInputInput = z.strictObject({
	firstName: z.string().optional().describe('Given name.'),
	lastName: z.string().optional().describe('Family name.'),
	companyName: z.string().optional().describe('Company or organization.'),
	streetAddress1: z.string().optional().describe('Address.'),
	streetAddress2: z.string().optional().describe('Address.'),
	city: z.string().optional().describe('City.'),
	cityArea: z.string().optional().describe('District.'),
	postalCode: z.string().optional().describe('Postal code.'),
	country: country.describe('Country.'),
	countryArea: z.string().optional().describe('State or province.'),
	phone: z
		.string()
		.optional()
		.describe(
			"Phone number. Phone numbers are validated with Google's libphonenumber library.",
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
});
const timePeriodInputTypeInput = z.strictObject({
	amount: z.number().int().describe('The length of the period.'),
	type: z
		.enum(['DAY', 'WEEK', 'MONTH', 'YEAR'])
		.describe('The type of the period.'),
});
const giftCardSettingsUpdateInputInput = z.strictObject({
	expiryType: z
		.enum(['NEVER_EXPIRE', 'EXPIRY_PERIOD'])
		.optional()
		.describe('Defines gift card default expiry settings.'),
	expiryPeriod: timePeriodInputTypeInput
		.optional()
		.describe('Defines gift card expiry period.'),
});
const refundSettingsUpdateInputInput = z.strictObject({
	refundReasonReferenceType: gid.describe(
		'The ID of a model type, that will be used to reference refund reasons. All models with of this type will be accepted as refund reasons.',
	),
});
const returnSettingsUpdateInputInput = z.strictObject({
	returnReasonReferenceType: gid.describe(
		'The ID of a model type, that will be used to reference return reasons. All models of this type will be accepted as return reasons. Needs Saleor 3.23 or newer.',
	),
});
const stockSettingsInputInput = z.strictObject({
	allocationStrategy: z
		.enum(['PRIORITIZE_SORTING_ORDER', 'PRIORITIZE_HIGH_STOCK'])
		.describe(
			'Allocation strategy options. Strategy defines the preference of warehouses for allocations and reservations.',
		),
});
const orderSettingsInputInput = z.strictObject({
	automaticallyConfirmAllNewOrders: z
		.boolean()
		.optional()
		.describe(
			'When disabled, all new orders from checkout will be marked as unconfirmed. When enabled orders from checkout will become unfulfilled immediately. By default set to True.',
		),
	automaticallyFulfillNonShippableGiftCard: z
		.boolean()
		.optional()
		.describe(
			'When enabled, all non-shippable gift card orders will be fulfilled automatically. By default set to True.',
		),
	expireOrdersAfter: z
		.number()
		.int()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'Expiration time in minutes. Default null - means do not expire any orders. Enter 0 or null to disable.',
		),
	deleteExpiredOrdersAfter: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The time in days after expired orders will be deleted.Allowed range is from 1 to 120.',
		),
	markAsPaidStrategy: z
		.enum(['TRANSACTION_FLOW', 'PAYMENT_FLOW'])
		.optional()
		.describe(
			"Determine what strategy will be used to mark the order as paid. Based on the chosen option, the proper object will be created and attached to the order when it's manually marked as paid. PAYMENT_FLOW - [default option] creates the Payment object. TRANSACTION_FLOW - creates the TransactionItem object.",
		),
	allowUnpaidOrders: z
		.boolean()
		.optional()
		.describe(
			'Determine if it is possible to place unpaid order by calling checkoutComplete mutation.',
		),
	includeDraftOrderInVoucherUsage: z
		.boolean()
		.optional()
		.describe(
			'Specify whether a coupon applied to draft orders will count toward voucher usage. Warning: when switching this setting from false to true, the vouchers will be disconnected from all draft orders.',
		),
	draftOrderLinePriceFreezePeriod: z
		.number()
		.int()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'Time in hours after which the draft order line price will be refreshed. Default value is 24 hours. Enter 0 or null to disable.',
		),
	useLegacyLineDiscountPropagation: z
		.boolean()
		.optional()
		.describe(
			'This flag only affects orders created from checkout and applies specifically to vouchers of the types: SPECIFIC_PRODUCT and ENTIRE_ORDER with applyOncePerOrder enabled. - When legacy propagation is enabled, discounts from these vouchers are represented as OrderDiscount objects, attached to the order and returned in the Order.discounts field.',
		),
});
const checkoutAutoCompleteInputInput = z.strictObject({
	enabled: z
		.boolean()
		.describe(
			"Default false. Determines if the paid checkouts should be automatically completed. This setting applies only to checkouts where payment was processed through transactions.When enabled, the checkout will be automatically completed once the checkout charge_status reaches FULL. This occurs when the total sum of charged and authorized transaction amounts equals or exceeds the checkout's total amount.",
		),
	delay: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The time in minutes after which the fully paid checkout will be automatically completed. Default is 30. Set to 0 for immediate completion. Should be less than the threshold for the oldest modified checkout eligible for automatic completion.',
		),
	cutOffDate: moment
		.optional()
		.describe(
			'Specifies the earliest date on which fully paid checkouts can begin to be automatically completed. Fully paid checkouts dated before this cut-off will not be automatically completed. Must be less than the threshold of the oldest modified checkout eligible for automatic completion. Default is current date time.',
		),
});
const checkoutSettingsInputInput = z.strictObject({
	automaticCompletion: checkoutAutoCompleteInputInput
		.optional()
		.describe('Settings for automatic completion of fully paid checkouts.'),
	allowLegacyGiftCardUse: z
		.boolean()
		.optional()
		.describe(
			'Default to true. Determines whether gift cards can be attached to a Checkout via addPromoCode mutation. Usage of this mutation with gift cards is deprecated. Needs Saleor 3.23 or newer.',
		),
});
const paymentSettingsInputInput = z.strictObject({
	defaultTransactionFlowStrategy: z
		.enum(['AUTHORIZATION', 'CHARGE'])
		.optional()
		.describe(
			'Determine the transaction flow strategy to be used. Include the selected option in the payload sent to the payment app, as a requested action for the transaction.',
		),
	releaseFundsForExpiredCheckouts: z
		.boolean()
		.optional()
		.describe(
			'Determine if the funds for expired checkouts should be released automatically.',
		),
	checkoutTtlBeforeReleasingFunds: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The time in hours after which funds for expired checkouts will be released.',
		),
	checkoutReleaseFundsCutOffDate: moment
		.optional()
		.describe(
			'Specifies the earliest date on which funds for expired checkouts can begin to be released. Expired checkouts dated before this cut-off will not have their funds released. Additionally, no funds will be released for checkouts that are more than one year old, regardless of the cut-off date.',
		),
});
const channelCreateInputInput = z.strictObject({
	isActive: z
		.boolean()
		.optional()
		.describe('Determine if channel will be set active or not.'),
	stockSettings: stockSettingsInputInput
		.optional()
		.describe('The channel stock settings.'),
	addShippingZones: z
		.array(gid)
		.optional()
		.describe('List of shipping zones to assign to the channel.'),
	addWarehouses: z
		.array(gid)
		.optional()
		.describe('List of warehouses to assign to the channel.'),
	orderSettings: orderSettingsInputInput
		.optional()
		.describe('The channel order settings.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	checkoutSettings: checkoutSettingsInputInput
		.optional()
		.describe('The channel checkout settings.'),
	paymentSettings: paymentSettingsInputInput
		.optional()
		.describe('The channel payment settings.'),
	name: z.string().describe('Name of the channel.'),
	slug: z.string().describe('Slug of the channel.'),
	currencyCode: z.string().describe('Currency of the channel.'),
	defaultCountry: country.describe(
		'Default country for the channel. Default country can be used in checkout to determine the stock quantities or calculate taxes when the country was not explicitly provided.',
	),
});
const channelUpdateInputInput = z.strictObject({
	isActive: z
		.boolean()
		.optional()
		.describe('Determine if channel will be set active or not.'),
	stockSettings: stockSettingsInputInput
		.optional()
		.describe('The channel stock settings.'),
	addShippingZones: z
		.array(gid)
		.optional()
		.describe('List of shipping zones to assign to the channel.'),
	addWarehouses: z
		.array(gid)
		.optional()
		.describe('List of warehouses to assign to the channel.'),
	orderSettings: orderSettingsInputInput
		.optional()
		.describe('The channel order settings.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	checkoutSettings: checkoutSettingsInputInput
		.optional()
		.describe('The channel checkout settings.'),
	paymentSettings: paymentSettingsInputInput
		.optional()
		.describe('The channel payment settings.'),
	name: z.string().optional().describe('Name of the channel.'),
	slug: z.string().optional().describe('Slug of the channel.'),
	defaultCountry: country
		.optional()
		.describe(
			'Default country for the channel. Default country can be used in checkout to determine the stock quantities or calculate taxes when the country was not explicitly provided.',
		),
	removeShippingZones: z
		.array(gid)
		.optional()
		.describe('List of shipping zones to unassign from the channel.'),
	removeWarehouses: z
		.array(gid)
		.optional()
		.describe('List of warehouses to unassign from the channel.'),
});
const reorderInputInput = z.strictObject({
	id: gid.describe('The ID of the item to move.'),
	sortOrder: z
		.number()
		.int()
		.optional()
		.describe(
			'How many places to move it: 1 is one down, -1 is one up. Left out moves it to the end.',
		),
});
const channelDeleteInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
});
const metadataFilterInput = z.strictObject({
	key: z.string().describe('Key of a metadata item.'),
	value: z.string().optional().describe('Value of a metadata item.'),
});
const stringFilterInputInput = z.strictObject({
	eq: z.string().optional().describe('The value equal to.'),
	oneOf: z.array(z.string()).optional().describe('The value included in.'),
});
const globalIdfilterInputInput = z.strictObject({
	eq: gid.optional().describe('The value equal to.'),
	oneOf: z.array(gid).optional().describe('The value included in.'),
});
const decimalRangeInputInput = z.strictObject({
	gte: z
		.number()
		.optional()
		.describe('Decimal value greater than or equal to.'),
	lte: z.number().optional().describe('Decimal value less than or equal to.'),
});
const decimalFilterInputInput = z.strictObject({
	eq: z.number().optional().describe('The value equal to.'),
	oneOf: z.array(z.number()).optional().describe('The value included in.'),
	range: decimalRangeInputInput.optional().describe('The value in range.'),
});
const dateRangeInputInput = z.strictObject({
	gte: day.optional().describe('Start date.'),
	lte: day.optional().describe('End date.'),
});
const dateTimeRangeInputInput = z.strictObject({
	gte: moment.optional().describe('Start date.'),
	lte: moment.optional().describe('End date.'),
});
const containsFilterInputInput = z.strictObject({
	containsAny: z
		.array(z.string())
		.optional()
		.describe('The field contains at least one of the specified values.'),
	containsAll: z
		.array(z.string())
		.optional()
		.describe('The field contains all of the specified values.'),
});
const assignedAttributeReferenceInputInput = z.strictObject({
	referencedIds: containsFilterInputInput
		.optional()
		.describe(
			'Returns objects with a reference pointing to an object identified by the given ID.',
		),
	pageSlugs: containsFilterInputInput
		.optional()
		.describe(
			'Returns objects with a reference pointing to a page identified by the given slug.',
		),
	productSlugs: containsFilterInputInput
		.optional()
		.describe(
			'Returns objects with a reference pointing to a product identified by the given slug.',
		),
	productVariantSkus: containsFilterInputInput
		.optional()
		.describe(
			'Returns objects with a reference pointing to a product variant identified by the given sku.',
		),
	categorySlugs: containsFilterInputInput
		.optional()
		.describe(
			'Returns objects with a reference pointing to a category identified by the given slug.',
		),
	collectionSlugs: containsFilterInputInput
		.optional()
		.describe(
			'Returns objects with a reference pointing to a collection identified by the given slug.',
		),
});
const assignedAttributeValueInputInput = z.strictObject({
	slug: stringFilterInputInput
		.optional()
		.describe('Filter by slug assigned to AttributeValue.'),
	name: stringFilterInputInput
		.optional()
		.describe('Filter by name assigned to AttributeValue.'),
	numeric: decimalFilterInputInput
		.optional()
		.describe('Filter by numeric value for attributes of numeric type.'),
	date: dateRangeInputInput
		.optional()
		.describe('Filter by date value for attributes of date type.'),
	dateTime: dateTimeRangeInputInput
		.optional()
		.describe('Filter by date time value for attributes of date time type.'),
	boolean: z
		.boolean()
		.optional()
		.describe('Filter by boolean value for attributes of boolean type.'),
	reference: assignedAttributeReferenceInputInput
		.optional()
		.describe('Filter by reference attribute value.'),
});
const attributeInputInput = z.strictObject({
	slug: z
		.string()
		.optional()
		.describe('Internal representation of an attribute name.'),
	value: assignedAttributeValueInputInput
		.optional()
		.describe(
			'Filter by value of the attribute. Only one value input field is allowed. If provided more than one, the error will be raised. Cannot be combined with deprecated fields of AttributeInput.',
		),
});
const intRangeInputInput = z.strictObject({
	gte: z.number().int().optional().describe('Value greater than or equal to.'),
	lte: z.number().int().optional().describe('Value less than or equal to.'),
});
const productStockFilterInputInput = z.strictObject({
	warehouseIds: z.array(gid).min(1).optional(),
	quantity: intRangeInputInput.optional(),
});
const dateTimeFilterInputInput = z.strictObject({
	eq: moment.optional().describe('The value equal to.'),
	oneOf: z.array(moment).optional().describe('The value included in.'),
	range: dateTimeRangeInputInput.optional().describe('The value in range.'),
});
const productWhereInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	name: stringFilterInputInput.optional().describe('Filter by product name.'),
	slug: stringFilterInputInput.optional().describe('Filter by product slug.'),
	externalReference: stringFilterInputInput
		.optional()
		.describe('Filter by external reference. Needs Saleor 3.23 or newer.'),
	productType: globalIdfilterInputInput
		.optional()
		.describe('Filter by product type.'),
	category: globalIdfilterInputInput
		.optional()
		.describe('Filter by product category.'),
	collection: globalIdfilterInputInput
		.optional()
		.describe('Filter by collection.'),
	isAvailable: z
		.boolean()
		.optional()
		.describe('Filter by availability for purchase.'),
	isPublished: z.boolean().optional().describe('Filter by public visibility.'),
	isVisibleInListing: z
		.boolean()
		.optional()
		.describe('Filter by visibility on the channel.'),
	publishedFrom: moment.optional().describe('Filter by the publication date.'),
	availableFrom: moment
		.optional()
		.describe('Filter by the date of availability for purchase.'),
	hasCategory: z
		.boolean()
		.optional()
		.describe('Filter by product with category assigned.'),
	price: decimalFilterInputInput
		.optional()
		.describe('Filter by product variant price.'),
	minimalPrice: decimalFilterInputInput
		.optional()
		.describe('Filter by the lowest variant price after discounts.'),
	attributes: z
		.array(attributeInputInput)
		.optional()
		.describe('Filter by attributes associated with the product.'),
	stockAvailability: z
		.enum(['IN_STOCK', 'OUT_OF_STOCK'])
		.optional()
		.describe('Filter by variants having specific stock status.'),
	stocks: productStockFilterInputInput
		.optional()
		.describe('Filter by stock of the product variant.'),
	giftCard: z
		.boolean()
		.optional()
		.describe('Filter on whether product is a gift card or not.'),
	updatedAt: dateTimeFilterInputInput
		.optional()
		.describe('Filter by when was the most recent update.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const productOrderInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort products.'),
	attributeId: gid
		.optional()
		.describe(
			"Sort product by the selected attribute's values. Note: this doesn't take translations into account yet.",
		),
	field: z
		.enum([
			'NAME',
			'RANK',
			'PRICE',
			'MINIMAL_PRICE',
			'LAST_MODIFIED',
			'DATE',
			'TYPE',
			'PUBLISHED',
			'PUBLICATION_DATE',
			'PUBLISHED_AT',
			'LAST_MODIFIED_AT',
			'COLLECTION',
			'RATING',
			'CREATED_AT',
		])
		.optional()
		.describe('Sort products by the selected field.'),
});
const assignedAttributeWhereInputInput = z.strictObject({
	slug: z.string().optional().describe('Filter by attribute slug.'),
	value: assignedAttributeValueInputInput
		.optional()
		.describe(
			'Filter by value of the attribute. Only one value input field is allowed. If provided more than one, the error will be raised.',
		),
});
const productVariantWhereInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	sku: stringFilterInputInput.optional().describe('Filter by product SKU.'),
	externalReference: stringFilterInputInput
		.optional()
		.describe('Filter by external reference. Needs Saleor 3.23 or newer.'),
	updatedAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter by when was the most recent update.'),
	attributes: z
		.array(assignedAttributeWhereInputInput)
		.optional()
		.describe('Filter by attributes associated with the variant.'),
	stockAvailability: z
		.enum(['IN_STOCK', 'OUT_OF_STOCK'])
		.optional()
		.describe(
			'Filter by variants having a specific stock status in the given channel. Needs Saleor 3.24 or newer.',
		),
	stocks: productStockFilterInputInput
		.optional()
		.describe('Filter by stock of the variant. Needs Saleor 3.24 or newer.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const productVariantSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort productVariants.'),
	field: z
		.enum(['LAST_MODIFIED_AT', 'ID'])
		.describe('Sort productVariants by the selected field.'),
});
const attributeValueSelectableTypeInputInput = z.strictObject({
	id: gid.optional().describe('ID of an attribute value.'),
	externalReference: z
		.string()
		.optional()
		.describe('External reference of an attribute value.'),
	value: z
		.string()
		.optional()
		.describe(
			'The value or slug of an attribute to resolve. If the passed value is non-existent, it will be created.',
		),
});
const attributeValueInputInput = z.strictObject({
	id: gid.optional().describe('ID of the selected attribute.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this attribute.'),
	dropdown: attributeValueSelectableTypeInputInput
		.optional()
		.describe('Attribute value ID or external reference.'),
	swatch: attributeValueSelectableTypeInputInput
		.optional()
		.describe('Attribute value ID or external reference.'),
	multiselect: z
		.array(attributeValueSelectableTypeInputInput)
		.optional()
		.describe('List of attribute value IDs or external references.'),
	numeric: z.string().optional().describe('Numeric value of an attribute.'),
	file: z
		.string()
		.optional()
		.describe('URL of the file attribute. Every time, a new value is created.'),
	contentType: z.string().optional().describe('File content type.'),
	reference: gid
		.optional()
		.describe('ID of the referenced entity for single reference attribute.'),
	references: z
		.array(gid)
		.optional()
		.describe('List of entity IDs that will be used as references.'),
	richText: jsonText.optional().describe('Text content in JSON format.'),
	plainText: z.string().optional().describe('Plain text content.'),
	boolean: z
		.boolean()
		.optional()
		.describe('Represents the boolean value of the attribute value.'),
	date: day
		.optional()
		.describe('Represents the date value of the attribute value.'),
	dateTime: moment
		.optional()
		.describe('Represents the date/time value of the attribute value.'),
});
const seoInputInput = z.strictObject({
	title: z.string().optional().describe('SEO title.'),
	description: z.string().optional().describe('SEO description.'),
});
const productCreateInputInput = z.strictObject({
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe('List of attributes.'),
	category: gid.optional().describe("ID of the product's category."),
	collections: z
		.array(gid)
		.optional()
		.describe('List of IDs of collections that the product belongs to.'),
	description: jsonText
		.optional()
		.describe(
			'The description as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	name: z.string().describe('Product name.'),
	slug: z.string().optional().describe('Product slug.'),
	taxClass: gid
		.nullable()
		.optional()
		.describe(
			'ID of a tax class to assign to this product. If not provided, product will use the tax class which is assigned to the product type.',
		),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	weight: weight.nullable().optional().describe('Weight of the Product.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product.'),
	productType: gid.describe('ID of the type that product belongs to.'),
});
const productInputInput = z.strictObject({
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe('List of attributes.'),
	category: gid
		.nullable()
		.optional()
		.describe(
			"The id of the category. A product without one can't be published.",
		),
	collections: z
		.array(gid)
		.optional()
		.describe(
			'The ids of all collections the product is in. This replaces the list, and an empty list takes it out of all.',
		),
	description: jsonText
		.optional()
		.describe(
			'The description as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	name: z.string().optional().describe('Product name.'),
	slug: z.string().optional().describe('Product slug.'),
	taxClass: gid
		.nullable()
		.optional()
		.describe(
			'ID of a tax class to assign to this product. If not provided, product will use the tax class which is assigned to the product type.',
		),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	weight: weight.nullable().optional().describe('Weight of the Product.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product.'),
});
const productChannelListingAddInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	isPublished: z
		.boolean()
		.optional()
		.describe('Determines if object is visible to customers.'),
	publishedAt: moment
		.nullable()
		.optional()
		.describe('Publication date time. ISO 8601 standard.'),
	visibleInListings: z
		.boolean()
		.optional()
		.describe(
			"Determines if product is visible in product listings (doesn't apply to product collections).",
		),
	isAvailableForPurchase: z
		.boolean()
		.optional()
		.describe(
			'Determines if product should be available for purchase in this channel. This does not guarantee the availability of stock. When set to False, this product is still visible to customers, but it cannot be purchased.',
		),
	availableForPurchaseAt: moment
		.nullable()
		.optional()
		.describe(
			'A start date time from which a product will be available for purchase. When not set and isAvailable is set to True, the current day is assumed.',
		),
	addVariants: z
		.array(gid)
		.optional()
		.describe('List of variants to which the channel should be assigned.'),
	removeVariants: z
		.array(gid)
		.optional()
		.describe('List of variants from which the channel should be unassigned.'),
});
const productChannelListingUpdateInputInput = z.strictObject({
	updateChannels: z
		.array(productChannelListingAddInputInput)
		.optional()
		.describe(
			'List of channels to which the product should be assigned or updated.',
		),
	removeChannels: z
		.array(gid)
		.optional()
		.describe('List of channels from which the product should be unassigned.'),
});
const mediaInputInput = z.strictObject({
	alt: z.string().optional().describe('Alt text for a product media.'),
	mediaUrl: z
		.string()
		.optional()
		.describe('Represents an URL to an external media.'),
});
const productChannelListingCreateInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	isPublished: z
		.boolean()
		.optional()
		.describe('Determines if object is visible to customers.'),
	publishedAt: moment
		.nullable()
		.optional()
		.describe('Publication date time. ISO 8601 standard.'),
	visibleInListings: z
		.boolean()
		.optional()
		.describe(
			"Determines if product is visible in product listings (doesn't apply to product collections).",
		),
	isAvailableForPurchase: z
		.boolean()
		.optional()
		.describe(
			'Determines if product should be available for purchase in this channel. This does not guarantee the availability of stock. When set to False, this product is still visible to customers, but it cannot be purchased.',
		),
	availableForPurchaseAt: moment
		.nullable()
		.optional()
		.describe(
			'A start date time from which a product will be available for purchase. When not set and isAvailable is set to True, the current day is assumed.',
		),
});
const bulkAttributeValueInputInput = z.strictObject({
	id: gid.optional().describe('ID of the selected attribute.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this attribute.'),
	dropdown: attributeValueSelectableTypeInputInput
		.optional()
		.describe('Attribute value ID.'),
	swatch: attributeValueSelectableTypeInputInput
		.optional()
		.describe('Attribute value ID.'),
	multiselect: z
		.array(attributeValueSelectableTypeInputInput)
		.optional()
		.describe('List of attribute value IDs.'),
	numeric: z.string().optional().describe('Numeric value of an attribute.'),
	file: z
		.string()
		.optional()
		.describe('URL of the file attribute. Every time, a new value is created.'),
	contentType: z.string().optional().describe('File content type.'),
	reference: gid
		.optional()
		.describe('ID of the referenced entity for single reference attribute.'),
	references: z
		.array(gid)
		.optional()
		.describe('List of entity IDs that will be used as references.'),
	richText: jsonText.optional().describe('Text content in JSON format.'),
	plainText: z.string().optional().describe('Plain text content.'),
	boolean: z
		.boolean()
		.optional()
		.describe(
			'The boolean value of an attribute to resolve. If the passed value is non-existent, it will be created.',
		),
	date: day
		.optional()
		.describe('Represents the date value of the attribute value.'),
	dateTime: moment
		.optional()
		.describe('Represents the date/time value of the attribute value.'),
});
const stockInputInput = z.strictObject({
	warehouse: gid.describe('Warehouse in which stock is located.'),
	quantity: z
		.number()
		.int()
		.describe('The number of pieces the warehouse has.'),
});
const productVariantChannelListingAddInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	price: z
		.number()
		.min(0)
		.describe('Price of the particular variant in channel.'),
	costPrice: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe('Cost price of the variant in channel.'),
	priorPrice: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe(
			'Previous price of the variant in channel. Useful for providing promotion information required by customer protection laws such as EU Omnibus directive.',
		),
	isAvailableForPurchase: z
		.boolean()
		.optional()
		.describe(
			'Determines whether the variant can be bought in this channel. When omitted on an existing listing, the current value is kept. Needs Saleor 3.23 or newer.',
		),
});
const productVariantBulkCreateInputInput = z.strictObject({
	attributes: z
		.array(bulkAttributeValueInputInput)
		.describe('List of attributes specific to this variant.'),
	sku: z.string().optional().describe('Stock keeping unit.'),
	name: z.string().optional().describe('Variant name.'),
	trackInventory: z
		.boolean()
		.optional()
		.describe(
			"Determines if the inventory of this variant should be tracked. If false, the quantity won't change when customers buy this item. If the field is not provided, Shop.trackInventoryByDefault will be used.",
		),
	weight: weight
		.nullable()
		.optional()
		.describe('Weight of the Product Variant.'),
	quantityLimitPerCustomer: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Determines maximum quantity of ProductVariant,that can be bought in a single checkout.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product variant.'),
	stocks: z
		.array(stockInputInput)
		.optional()
		.describe('Stocks of a product available for sale.'),
	channelListings: z
		.array(productVariantChannelListingAddInputInput)
		.optional()
		.describe('List of prices assigned to channels.'),
});
const productBulkCreateInputInput = z.strictObject({
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe('List of attributes.'),
	category: gid.optional().describe("ID of the product's category."),
	collections: z
		.array(gid)
		.optional()
		.describe('List of IDs of collections that the product belongs to.'),
	description: jsonText
		.optional()
		.describe(
			'The description as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	name: z.string().optional().describe('Product name.'),
	slug: z.string().optional().describe('Product slug.'),
	taxClass: gid
		.nullable()
		.optional()
		.describe(
			'ID of a tax class to assign to this product. If not provided, product will use the tax class which is assigned to the product type.',
		),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	weight: weight.nullable().optional().describe('Weight of the Product.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product.'),
	productType: gid.describe('ID of the type that product belongs to.'),
	media: z
		.array(mediaInputInput)
		.optional()
		.describe('List of media inputs associated with the product.'),
	channelListings: z
		.array(productChannelListingCreateInputInput)
		.optional()
		.describe('List of channels in which the product is available.'),
	variants: z
		.array(productVariantBulkCreateInputInput)
		.optional()
		.describe('Input list of product variants to create.'),
});
const productVariantCreateInputInput = z.strictObject({
	attributes: z
		.array(attributeValueInputInput)
		.describe('List of attributes specific to this variant.'),
	sku: z.string().optional().describe('Stock keeping unit.'),
	name: z.string().optional().describe('Variant name.'),
	trackInventory: z
		.boolean()
		.optional()
		.describe(
			"Determines if the inventory of this variant should be tracked. If false, the quantity won't change when customers buy this item. If the field is not provided, Shop.trackInventoryByDefault will be used.",
		),
	weight: weight
		.nullable()
		.optional()
		.describe('Weight of the Product Variant.'),
	quantityLimitPerCustomer: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Determines maximum quantity of ProductVariant,that can be bought in a single checkout.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product variant.'),
	product: gid.describe('Product ID of which type is the variant.'),
	stocks: z
		.array(stockInputInput)
		.optional()
		.describe('Stocks of a product available for sale.'),
});
const productVariantUpdateInput = z.strictObject({
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe('List of attributes specific to this variant.'),
	sku: z.string().optional().describe('Stock keeping unit.'),
	name: z.string().optional().describe('Variant name.'),
	weight: weight
		.nullable()
		.optional()
		.describe('Weight of the Product Variant.'),
	quantityLimitPerCustomer: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Determines maximum quantity of ProductVariant,that can be bought in a single checkout.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product variant.'),
});
const productVariantSetTrackInventoryInput = z.strictObject({
	trackInventory: z
		.boolean()
		.describe(
			'Whether stock is counted. false lets customers order without limit.',
		),
});
const productVariantChannelListingAvailabilityInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	isAvailableForPurchase: z
		.boolean()
		.describe('Determines whether the variant can be bought in this channel.'),
});
const stockUpdateInputInput = z.strictObject({
	stock: gid.describe('Stock.'),
	quantity: z
		.number()
		.int()
		.describe('The number of pieces, in place of the old one.'),
});
const productVariantStocksUpdateInputInput = z.strictObject({
	create: z
		.array(stockInputInput)
		.optional()
		.describe('List of warehouses to create stocks.'),
	update: z
		.array(stockUpdateInputInput)
		.optional()
		.describe('List of stocks to update.'),
	remove: z.array(gid).optional().describe('List of stocks to remove.'),
});
const channelListingUpdateInputInput = z.strictObject({
	channelListing: gid.describe('ID of a channel listing.'),
	price: z
		.number()
		.min(0)
		.optional()
		.describe('Price of the particular variant in channel.'),
	costPrice: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe('Cost price of the variant in channel.'),
	priorPrice: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe('Price of the variant before discount.'),
	isAvailableForPurchase: z
		.boolean()
		.optional()
		.describe(
			'Determines whether the variant can be bought in this channel. When omitted, the current value is kept. Needs Saleor 3.23 or newer.',
		),
});
const productVariantChannelListingUpdateInputInput = z.strictObject({
	create: z
		.array(productVariantChannelListingAddInputInput)
		.optional()
		.describe('List of channels to create variant channel listings.'),
	update: z
		.array(channelListingUpdateInputInput)
		.optional()
		.describe('List of channel listings to update.'),
	remove: z
		.array(gid)
		.optional()
		.describe('List of channel listings to remove.'),
});
const productVariantBulkUpdateInputInput = z.strictObject({
	attributes: z
		.array(bulkAttributeValueInputInput)
		.optional()
		.describe('List of attributes specific to this variant.'),
	sku: z.string().optional().describe('Stock keeping unit.'),
	name: z.string().optional().describe('Variant name.'),
	trackInventory: z
		.boolean()
		.optional()
		.describe(
			"Determines if the inventory of this variant should be tracked. If false, the quantity won't change when customers buy this item. If the field is not provided, Shop.trackInventoryByDefault will be used.",
		),
	weight: weight
		.nullable()
		.optional()
		.describe('Weight of the Product Variant.'),
	quantityLimitPerCustomer: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'Determines maximum quantity of ProductVariant,that can be bought in a single checkout.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product variant.'),
	stocks: productVariantStocksUpdateInputInput
		.optional()
		.describe('Stocks input.'),
	channelListings: productVariantChannelListingUpdateInputInput
		.optional()
		.describe('Channel listings input.'),
	id: gid.describe('ID of the product variant to update.'),
});
const stockFilterInputInput = z.strictObject({
	quantity: z.number().optional(),
	search: z.string().optional(),
});
const stockBulkUpdateInputInput = z.strictObject({
	variantId: gid.optional().describe('Variant ID.'),
	variantExternalReference: z
		.string()
		.optional()
		.describe('Variant external reference.'),
	warehouseId: gid.optional().describe('Warehouse ID.'),
	warehouseExternalReference: z
		.string()
		.optional()
		.describe('Warehouse external reference.'),
	quantity: z
		.number()
		.int()
		.describe('The number of pieces, in place of the old one.'),
});
const productMediaCreateInputInput = z.strictObject({
	alt: z.string().optional().describe('Alt text for a product media.'),
	image: FileInputSchema.optional().describe(
		'Represents an image file in a multipart request.',
	),
	product: gid.describe('ID of an product.'),
	mediaUrl: z
		.string()
		.optional()
		.describe('Represents an URL to an external media.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product media. Needs Saleor 3.23 or newer.'),
});
const productMediaUpdateInputInput = z.strictObject({
	alt: z.string().optional().describe('Alt text for a product media.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product media. Needs Saleor 3.23 or newer.'),
});
const productTypeFilterInputInput = z.strictObject({
	search: z.string().optional(),
	productType: z.enum(['SHIPPABLE']).optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	kind: z.enum(['NORMAL', 'GIFT_CARD']).optional(),
	ids: z.array(gid).min(1).optional(),
	slugs: z.array(z.string()).optional(),
});
const productTypeSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort product types.'),
	field: z
		.enum(['NAME', 'SHIPPING_REQUIRED'])
		.describe('Sort product types by the selected field.'),
});
const attributeInputTypeEnumFilterInputInput = z.strictObject({
	eq: z
		.enum([
			'DROPDOWN',
			'MULTISELECT',
			'FILE',
			'REFERENCE',
			'SINGLE_REFERENCE',
			'NUMERIC',
			'RICH_TEXT',
			'PLAIN_TEXT',
			'SWATCH',
			'BOOLEAN',
			'DATE',
			'DATE_TIME',
		])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(
			z.enum([
				'DROPDOWN',
				'MULTISELECT',
				'FILE',
				'REFERENCE',
				'SINGLE_REFERENCE',
				'NUMERIC',
				'RICH_TEXT',
				'PLAIN_TEXT',
				'SWATCH',
				'BOOLEAN',
				'DATE',
				'DATE_TIME',
			]),
		)
		.optional()
		.describe('The value included in.'),
});
const attributeEntityTypeEnumFilterInputInput = z.strictObject({
	eq: z
		.enum(['PAGE', 'PRODUCT', 'PRODUCT_VARIANT', 'CATEGORY', 'COLLECTION'])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(
			z.enum(['PAGE', 'PRODUCT', 'PRODUCT_VARIANT', 'CATEGORY', 'COLLECTION']),
		)
		.optional()
		.describe('The value included in.'),
});
const attributeTypeEnumFilterInputInput = z.strictObject({
	eq: z
		.enum(['PRODUCT_TYPE', 'PAGE_TYPE', 'CUSTOMER_TYPE'])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(z.enum(['PRODUCT_TYPE', 'PAGE_TYPE', 'CUSTOMER_TYPE']))
		.optional()
		.describe('The value included in.'),
});
const measurementUnitsEnumFilterInputInput = z.strictObject({
	eq: z
		.enum([
			'MM',
			'CM',
			'DM',
			'M',
			'KM',
			'FT',
			'YD',
			'INCH',
			'SQ_MM',
			'SQ_CM',
			'SQ_DM',
			'SQ_M',
			'SQ_KM',
			'SQ_FT',
			'SQ_YD',
			'SQ_INCH',
			'CUBIC_MILLIMETER',
			'CUBIC_CENTIMETER',
			'CUBIC_DECIMETER',
			'CUBIC_METER',
			'LITER',
			'CUBIC_FOOT',
			'CUBIC_INCH',
			'CUBIC_YARD',
			'QT',
			'PINT',
			'FL_OZ',
			'ACRE_IN',
			'ACRE_FT',
			'G',
			'LB',
			'OZ',
			'KG',
			'TONNE',
		])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(
			z.enum([
				'MM',
				'CM',
				'DM',
				'M',
				'KM',
				'FT',
				'YD',
				'INCH',
				'SQ_MM',
				'SQ_CM',
				'SQ_DM',
				'SQ_M',
				'SQ_KM',
				'SQ_FT',
				'SQ_YD',
				'SQ_INCH',
				'CUBIC_MILLIMETER',
				'CUBIC_CENTIMETER',
				'CUBIC_DECIMETER',
				'CUBIC_METER',
				'LITER',
				'CUBIC_FOOT',
				'CUBIC_INCH',
				'CUBIC_YARD',
				'QT',
				'PINT',
				'FL_OZ',
				'ACRE_IN',
				'ACRE_FT',
				'G',
				'LB',
				'OZ',
				'KG',
				'TONNE',
			]),
		)
		.optional()
		.describe('The value included in.'),
});
const attributeWhereInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	name: stringFilterInputInput.optional(),
	slug: stringFilterInputInput.optional(),
	externalReference: stringFilterInputInput
		.optional()
		.describe('Filter by external reference. Needs Saleor 3.23 or newer.'),
	withChoices: z.boolean().optional(),
	inputType: attributeInputTypeEnumFilterInputInput.optional(),
	entityType: attributeEntityTypeEnumFilterInputInput.optional(),
	type: attributeTypeEnumFilterInputInput.optional(),
	unit: measurementUnitsEnumFilterInputInput.optional(),
	inCollection: gid.optional(),
	inCategory: gid.optional(),
	valueRequired: z.boolean().optional(),
	visibleInStorefront: z.boolean().optional(),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const productTypeInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the product type.'),
	slug: z.string().optional().describe('Product type slug.'),
	kind: z
		.enum(['NORMAL', 'GIFT_CARD'])
		.optional()
		.describe('The product type kind.'),
	productAttributes: z
		.array(gid)
		.optional()
		.describe(
			'The ids of all attributes of the products. This replaces the list.',
		),
	variantAttributes: z
		.array(gid)
		.optional()
		.describe(
			'The ids of all attributes of the variants. This replaces the list.',
		),
	isShippingRequired: z
		.boolean()
		.optional()
		.describe(
			'Determines if shipping is required for products of this variant.',
		),
	weight: weight
		.nullable()
		.optional()
		.describe('Weight of the ProductType items.'),
	taxClass: gid
		.nullable()
		.optional()
		.describe(
			"ID of a tax class to assign to this product type. All products of this product type would use this tax class, unless it's overridden in the Product type.",
		),
});
const productAttributeAssignInputInput = z.strictObject({
	id: gid.describe('The ID of the attribute to assign.'),
	type: z
		.enum(['PRODUCT', 'VARIANT'])
		.describe('The attribute type to be assigned as.'),
	variantSelection: z
		.boolean()
		.optional()
		.describe(
			"Whether attribute is allowed in variant selection. Allowed types are: ['dropdown', 'boolean', 'swatch', 'numeric'].",
		),
});
const productAttributeAssignmentUpdateInputInput = z.strictObject({
	id: gid.describe('The ID of the attribute to assign.'),
	variantSelection: z
		.boolean()
		.describe(
			"Whether attribute is allowed in variant selection. Allowed types are: ['dropdown', 'boolean', 'swatch', 'numeric'].",
		),
});
const categoryFilterInputInput = z.strictObject({
	search: z.string().optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	slugs: z.array(z.string()).optional(),
	updatedAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter by when was the most recent update.'),
});
const categoryWhereInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const categorySortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort categories.'),
	field: z
		.enum(['NAME', 'PRODUCT_COUNT', 'SUBCATEGORY_COUNT'])
		.describe('Sort categories by the selected field.'),
});
const categoryInputInput = z.strictObject({
	description: jsonText
		.optional()
		.describe(
			'The description as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	name: z.string().optional().describe('Category name.'),
	slug: z.string().optional().describe('Category slug.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this category. Needs Saleor 3.23 or newer.'),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	fullDescription: jsonText
		.optional()
		.describe(
			'Full description of the category. Pass null to clear it. Omit to preserve the current value on update. Rich text format. For reference see https://editorjs.io/. Needs Saleor 3.23 or newer.',
		),
	backgroundImage: FileInputSchema.nullable()
		.optional()
		.describe('The image. null removes it.'),
	backgroundImageAlt: z
		.string()
		.optional()
		.describe('Alt text for a product media.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const collectionFilterInputInput = z.strictObject({
	published: z.enum(['PUBLISHED', 'HIDDEN']).optional(),
	search: z.string().optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	slugs: z.array(z.string()).optional(),
});
const collectionWhereInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const collectionSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort collections.'),
	field: z
		.enum([
			'NAME',
			'AVAILABILITY',
			'PRODUCT_COUNT',
			'PUBLICATION_DATE',
			'PUBLISHED_AT',
		])
		.describe('Sort collections by the selected field.'),
});
const collectionCreateInputInput = z.strictObject({
	name: z.string().describe('Name of the collection.'),
	slug: z.string().optional().describe('Slug of the collection.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this collection. Needs Saleor 3.23 or newer.'),
	description: jsonText
		.optional()
		.describe(
			'The description as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	fullDescription: jsonText
		.optional()
		.describe(
			'Full description of the collection. Pass null to clear it. Omit to preserve the current value on update. Rich text format. For reference see https://editorjs.io/. Needs Saleor 3.23 or newer.',
		),
	backgroundImage: FileInputSchema.nullable()
		.optional()
		.describe('Background image file.'),
	backgroundImageAlt: z.string().optional().describe('Alt text for an image.'),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	products: z
		.array(gid)
		.optional()
		.describe('List of products to be added to the collection.'),
});
const collectionInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the collection.'),
	slug: z.string().optional().describe('Slug of the collection.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this collection. Needs Saleor 3.23 or newer.'),
	description: jsonText
		.optional()
		.describe(
			'The description as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	fullDescription: jsonText
		.optional()
		.describe(
			'Full description of the collection. Pass null to clear it. Omit to preserve the current value on update. Rich text format. For reference see https://editorjs.io/. Needs Saleor 3.23 or newer.',
		),
	backgroundImage: FileInputSchema.nullable()
		.optional()
		.describe('The image. null removes it.'),
	backgroundImageAlt: z.string().optional().describe('Alt text for an image.'),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const publishableChannelListingInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	isPublished: z
		.boolean()
		.optional()
		.describe('Determines if object is visible to customers.'),
	publishedAt: moment
		.nullable()
		.optional()
		.describe('Publication date time. ISO 8601 standard.'),
});
const collectionChannelListingUpdateInputInput = z.strictObject({
	addChannels: z
		.array(publishableChannelListingInputInput)
		.optional()
		.describe('List of channels to which the collection should be assigned.'),
	removeChannels: z
		.array(gid)
		.optional()
		.describe(
			'List of channels from which the collection should be unassigned.',
		),
});
const moveProductInputInput = z.strictObject({
	productId: gid.describe('The ID of the product to move.'),
	sortOrder: z
		.number()
		.int()
		.optional()
		.describe('How many places to move it: 1 is one down, -1 is one up.'),
});
const attributeSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort attributes.'),
	field: z
		.enum([
			'NAME',
			'SLUG',
			'VALUE_REQUIRED',
			'IS_VARIANT_ONLY',
			'VISIBLE_IN_STOREFRONT',
		])
		.describe('Sort attributes by the selected field.'),
});
const attributeChoicesSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort attribute choices.'),
	field: z
		.enum(['NAME', 'SLUG'])
		.describe('Sort attribute choices by the selected field.'),
});
const attributeValueWhereInputInput = z.strictObject({
	ids: z.array(gid).min(1).optional(),
	name: stringFilterInputInput.optional(),
	slug: stringFilterInputInput.optional(),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const attributeValueCreateInputInput = z.strictObject({
	value: z
		.string()
		.optional()
		.describe(
			'Represent value of the attribute value (e.g. color values for swatch attributes).',
		),
	fileUrl: z
		.string()
		.optional()
		.describe('URL of the file attribute. Every time, a new value is created.'),
	contentType: z.string().optional().describe('File content type.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this attribute value.'),
	name: z.string().describe('Name of a value displayed in the interface.'),
});
const attributeCreateInputInput = z.strictObject({
	inputType: z
		.enum([
			'DROPDOWN',
			'MULTISELECT',
			'FILE',
			'REFERENCE',
			'SINGLE_REFERENCE',
			'NUMERIC',
			'RICH_TEXT',
			'PLAIN_TEXT',
			'SWATCH',
			'BOOLEAN',
			'DATE',
			'DATE_TIME',
		])
		.optional()
		.describe(
			'The input type to use for entering attribute values in the dashboard.',
		),
	entityType: z
		.enum(['PAGE', 'PRODUCT', 'PRODUCT_VARIANT', 'CATEGORY', 'COLLECTION'])
		.optional()
		.describe('The entity type which can be used as a reference.'),
	name: z.string().describe('Name of an attribute displayed in the interface.'),
	slug: z
		.string()
		.optional()
		.describe('Internal representation of an attribute name.'),
	type: z
		.enum(['PRODUCT_TYPE', 'PAGE_TYPE', 'CUSTOMER_TYPE'])
		.describe('The attribute type.'),
	unit: z
		.enum([
			'MM',
			'CM',
			'DM',
			'M',
			'KM',
			'FT',
			'YD',
			'INCH',
			'SQ_MM',
			'SQ_CM',
			'SQ_DM',
			'SQ_M',
			'SQ_KM',
			'SQ_FT',
			'SQ_YD',
			'SQ_INCH',
			'CUBIC_MILLIMETER',
			'CUBIC_CENTIMETER',
			'CUBIC_DECIMETER',
			'CUBIC_METER',
			'LITER',
			'CUBIC_FOOT',
			'CUBIC_INCH',
			'CUBIC_YARD',
			'QT',
			'PINT',
			'FL_OZ',
			'ACRE_IN',
			'ACRE_FT',
			'G',
			'LB',
			'OZ',
			'KG',
			'TONNE',
		])
		.optional()
		.describe('The unit of attribute values.'),
	values: z
		.array(attributeValueCreateInputInput)
		.optional()
		.describe("List of attribute's values."),
	valueRequired: z
		.boolean()
		.optional()
		.describe('Whether the attribute requires values to be passed or not.'),
	isVariantOnly: z
		.boolean()
		.optional()
		.describe('Whether the attribute is for variants only.'),
	visibleInStorefront: z
		.boolean()
		.optional()
		.describe('Whether the attribute should be visible or not in storefront.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this attribute.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	referenceTypes: z
		.array(gid)
		.optional()
		.describe(
			'Specifies reference types to narrow down the choices of reference objects. Applicable only for REFERENCE and SINGLE_REFERENCE attributes with PRODUCT, PRODUCT_VARIANT and PAGE entity types. Accepts ProductType IDs for PRODUCT and PRODUCT_VARIANT entity types, and PageType IDs for PAGE entity type. If omitted, all objects of the selected entity type are available as attribute values.',
		),
});
const attributeValueUpdateInputInput = z.strictObject({
	value: z
		.string()
		.optional()
		.describe(
			'Represent value of the attribute value (e.g. color values for swatch attributes).',
		),
	fileUrl: z
		.string()
		.optional()
		.describe('URL of the file attribute. Every time, a new value is created.'),
	contentType: z.string().optional().describe('File content type.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this attribute value.'),
	name: z
		.string()
		.optional()
		.describe('Name of a value displayed in the interface.'),
});
const attributeUpdateInputInput = z.strictObject({
	name: z
		.string()
		.optional()
		.describe('Name of an attribute displayed in the interface.'),
	slug: z
		.string()
		.optional()
		.describe('Internal representation of an attribute name.'),
	unit: z
		.enum([
			'MM',
			'CM',
			'DM',
			'M',
			'KM',
			'FT',
			'YD',
			'INCH',
			'SQ_MM',
			'SQ_CM',
			'SQ_DM',
			'SQ_M',
			'SQ_KM',
			'SQ_FT',
			'SQ_YD',
			'SQ_INCH',
			'CUBIC_MILLIMETER',
			'CUBIC_CENTIMETER',
			'CUBIC_DECIMETER',
			'CUBIC_METER',
			'LITER',
			'CUBIC_FOOT',
			'CUBIC_INCH',
			'CUBIC_YARD',
			'QT',
			'PINT',
			'FL_OZ',
			'ACRE_IN',
			'ACRE_FT',
			'G',
			'LB',
			'OZ',
			'KG',
			'TONNE',
		])
		.optional()
		.describe('The unit of attribute values.'),
	removeValues: z
		.array(gid)
		.optional()
		.describe('The ids of values to delete, from everything that has them.'),
	addValues: z
		.array(attributeValueUpdateInputInput)
		.optional()
		.describe('New values to be created for this attribute.'),
	valueRequired: z
		.boolean()
		.optional()
		.describe('Whether the attribute requires values to be passed or not.'),
	isVariantOnly: z
		.boolean()
		.optional()
		.describe('Whether the attribute is for variants only.'),
	visibleInStorefront: z
		.boolean()
		.optional()
		.describe('Whether the attribute should be visible or not in storefront.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this product.'),
	referenceTypes: z
		.array(gid)
		.optional()
		.describe(
			'The ids of all product types or page types it can refer to. This replaces the list.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const attributeBulkUpdateInputInput = z.strictObject({
	id: gid.optional().describe('ID of an attribute to update.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this attribute.'),
	fields: attributeUpdateInputInput.describe('Fields to update.'),
});
const warehouseFilterInputInput = z.strictObject({
	clickAndCollectOption: z.enum(['DISABLED', 'LOCAL', 'ALL']).optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	search: z.string().optional(),
	ids: z.array(gid).min(1).optional(),
	isPrivate: z.boolean().optional(),
	channels: z.array(gid).optional(),
	slugs: z.array(z.string()).optional(),
});
const warehouseSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort warehouses.'),
	field: z.enum(['NAME']).describe('Sort warehouses by the selected field.'),
});
const warehouseCreateInputInput = z.strictObject({
	slug: z.string().optional().describe('Warehouse slug.'),
	email: z.string().optional().describe('The email address of the warehouse.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the warehouse.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	name: z.string().describe('Warehouse name.'),
	address: addressInputInput.describe('Address of the warehouse.'),
});
const warehouseUpdateUpdateInput = z.strictObject({
	slug: z.string().optional().describe('Warehouse slug.'),
	email: z.string().optional().describe('The email address of the warehouse.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the warehouse.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	name: z.string().optional().describe('Warehouse name.'),
	address: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
});
const warehouseUpdateSetPickupInput = z.strictObject({
	clickAndCollectOption: z
		.enum(['DISABLED', 'LOCAL', 'ALL'])
		.optional()
		.describe(
			'DISABLED for no pickup, LOCAL for items in stock there, ALL for items of every warehouse.',
		),
	isPrivate: z.boolean().optional().describe('Visibility of warehouse stocks.'),
});
const orderSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort orders.'),
	field: z
		.enum([
			'NUMBER',
			'RANK',
			'CREATION_DATE',
			'CREATED_AT',
			'LAST_MODIFIED_AT',
			'CUSTOMER',
			'PAYMENT',
			'FULFILLMENT_STATUS',
			'STATUS',
		])
		.describe('Sort orders by the selected field.'),
});
const metadataValueFilterInputInput = z.strictObject({
	eq: z.string().optional().describe('The value equal to.'),
	oneOf: z.array(z.string()).optional().describe('The value included in.'),
});
const metadataFilterInputInput = z.strictObject({
	key: z
		.string()
		.describe(
			'Key to filter by. If not other fields provided - checking the existence of the key in metadata.',
		),
	value: metadataValueFilterInputInput
		.optional()
		.describe('Value to filter by.'),
});
const intFilterInputInput = z.strictObject({
	eq: z.number().int().optional().describe('The value equal to.'),
	oneOf: z
		.array(z.number().int())
		.optional()
		.describe('The value included in.'),
	range: intRangeInputInput.optional().describe('The value in range.'),
});
const orderAuthorizeStatusEnumFilterInputInput = z.strictObject({
	eq: z
		.enum(['NONE', 'PARTIAL', 'FULL'])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(z.enum(['NONE', 'PARTIAL', 'FULL']))
		.optional()
		.describe('The value included in.'),
});
const orderChargeStatusEnumFilterInputInput = z.strictObject({
	eq: z
		.enum(['NONE', 'PARTIAL', 'FULL', 'OVERCHARGED'])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(z.enum(['NONE', 'PARTIAL', 'FULL', 'OVERCHARGED']))
		.optional()
		.describe('The value included in.'),
});
const orderStatusEnumFilterInputInput = z.strictObject({
	eq: z
		.enum([
			'DRAFT',
			'UNCONFIRMED',
			'UNFULFILLED',
			'PARTIALLY_FULFILLED',
			'PARTIALLY_RETURNED',
			'RETURNED',
			'FULFILLED',
			'CANCELED',
			'EXPIRED',
		])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(
			z.enum([
				'DRAFT',
				'UNCONFIRMED',
				'UNFULFILLED',
				'PARTIALLY_FULFILLED',
				'PARTIALLY_RETURNED',
				'RETURNED',
				'FULFILLED',
				'CANCELED',
				'EXPIRED',
			]),
		)
		.optional()
		.describe('The value included in.'),
});
const uuidfilterInputInput = z.strictObject({
	eq: uuid.optional().describe('The value equal to.'),
	oneOf: z.array(uuid).optional().describe('The value included in.'),
});
const invoiceFilterInputInput = z.strictObject({
	createdAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter invoices by creation date.'),
});
const fulfillmentStatusEnumFilterInputInput = z.strictObject({
	eq: z
		.enum([
			'FULFILLED',
			'REFUNDED',
			'RETURNED',
			'REPLACED',
			'REFUNDED_AND_RETURNED',
			'CANCELED',
			'WAITING_FOR_APPROVAL',
		])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(
			z.enum([
				'FULFILLED',
				'REFUNDED',
				'RETURNED',
				'REPLACED',
				'REFUNDED_AND_RETURNED',
				'CANCELED',
				'WAITING_FOR_APPROVAL',
			]),
		)
		.optional()
		.describe('The value included in.'),
});
const fulfillmentWarehouseFilterInputInput = z.strictObject({
	id: globalIdfilterInputInput
		.optional()
		.describe('Filter fulfillments by warehouse ID.'),
	slug: stringFilterInputInput
		.optional()
		.describe('Filter fulfillments by warehouse slug.'),
	externalReference: stringFilterInputInput
		.optional()
		.describe('Filter fulfillments by warehouse external reference.'),
});
const fulfillmentFilterInputInput = z.strictObject({
	status: fulfillmentStatusEnumFilterInputInput
		.optional()
		.describe('Filter by fulfillment status.'),
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	warehouse: fulfillmentWarehouseFilterInputInput
		.optional()
		.describe('Filter by fulfillment warehouse.'),
});
const linesFilterInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
});
const paymentMethodTypeEnumFilterInputInput = z.strictObject({
	eq: z
		.enum(['CARD', 'OTHER', 'GIFT_CARD'])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(z.enum(['CARD', 'OTHER', 'GIFT_CARD']))
		.optional()
		.describe('The value included in.'),
});
const paymentMethodDetailsCardFilterInputInput = z.strictObject({
	brand: stringFilterInputInput
		.optional()
		.describe('Filter by payment method brand used to pay for the order.'),
});
const paymentMethodDetailsFilterInputInput = z.strictObject({
	type: paymentMethodTypeEnumFilterInputInput
		.optional()
		.describe('Filter by payment method type used to pay for the order.'),
	card: paymentMethodDetailsCardFilterInputInput
		.optional()
		.describe(
			'Filter by card details used to pay for the order. Skips type filter if provided.',
		),
});
const transactionFilterInputInput = z.strictObject({
	paymentMethodDetails: paymentMethodDetailsFilterInputInput
		.optional()
		.describe('Filter by payment method details used to pay for the order.'),
	pspReference: stringFilterInputInput
		.optional()
		.describe('Filter by PSP reference of transactions.'),
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
});
const priceFilterInputInput = z.strictObject({
	currency: z
		.string()
		.optional()
		.describe('The currency of the price to filter by.'),
	amount: decimalFilterInputInput.describe(
		'The amount of the price to filter by.',
	),
});
const orderEventTypeEnumFilterInputInput = z.strictObject({
	eq: eventName.optional().describe('The value equal to.'),
	oneOf: z.array(eventName).optional().describe('The value included in.'),
});
const orderEventFilterInputInput = z.strictObject({
	date: dateTimeRangeInputInput
		.optional()
		.describe('Filter order events by date.'),
	type: orderEventTypeEnumFilterInputInput
		.optional()
		.describe('Filter order events by type.'),
});
const countryCodeEnumFilterInputInput = z.strictObject({
	eq: country.optional().describe('The value equal to.'),
	oneOf: z.array(country).optional().describe('The value included in.'),
	notOneOf: z.array(country).optional().describe('The value not included in.'),
});
const addressFilterInputInput = z.strictObject({
	phoneNumber: stringFilterInputInput.optional(),
	country: countryCodeEnumFilterInputInput.optional(),
});
const orderWhereInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	number: intFilterInputInput.optional().describe('Filter by order number.'),
	channelId: globalIdfilterInputInput
		.optional()
		.describe('The id of the channel, from channels.list.'),
	createdAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter order by created at date.'),
	updatedAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter order by updated at date.'),
	user: globalIdfilterInputInput.optional().describe('Filter by user.'),
	userEmail: stringFilterInputInput
		.optional()
		.describe('Filter by user email.'),
	authorizeStatus: orderAuthorizeStatusEnumFilterInputInput
		.optional()
		.describe('Filter by authorize status.'),
	chargeStatus: orderChargeStatusEnumFilterInputInput
		.optional()
		.describe('Filter by charge status.'),
	status: orderStatusEnumFilterInputInput
		.optional()
		.describe('Filter by order status.'),
	checkoutToken: uuidfilterInputInput
		.optional()
		.describe('Filter by checkout token.'),
	checkoutId: globalIdfilterInputInput
		.optional()
		.describe('Filter by checkout id.'),
	isClickAndCollect: z
		.boolean()
		.optional()
		.describe(
			'Filter by whether the order uses the click and collect delivery method.',
		),
	isGiftCardUsed: z
		.boolean()
		.optional()
		.describe('Filter based on whether a gift card was used in the order.'),
	isGiftCardBought: z
		.boolean()
		.optional()
		.describe(
			'Filter based on whether the order includes a gift card purchase.',
		),
	voucherCode: stringFilterInputInput
		.optional()
		.describe('Filter by voucher code used in the order.'),
	hasInvoices: z
		.boolean()
		.optional()
		.describe('Filter by whether the order has any invoices.'),
	invoices: z
		.array(invoiceFilterInputInput)
		.optional()
		.describe(
			'Filter by invoice data associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	hasFulfillments: z
		.boolean()
		.optional()
		.describe('Filter by whether the order has any fulfillments.'),
	fulfillments: z
		.array(fulfillmentFilterInputInput)
		.optional()
		.describe(
			'Filter by fulfillment data associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	lines: z
		.array(linesFilterInputInput)
		.optional()
		.describe(
			'Filter by line items associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	linesCount: intFilterInputInput
		.optional()
		.describe('Filter by number of lines in the order.'),
	transactions: z
		.array(transactionFilterInputInput)
		.optional()
		.describe(
			'Filter by transaction data associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	totalGross: priceFilterInputInput
		.optional()
		.describe('Filter by total gross amount of the order.'),
	totalNet: priceFilterInputInput
		.optional()
		.describe('Filter by total net amount of the order.'),
	productTypeId: globalIdfilterInputInput
		.optional()
		.describe('Filter by the product type of related order lines.'),
	events: z
		.array(orderEventFilterInputInput)
		.optional()
		.describe(
			'Filter by order events. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	billingAddress: addressFilterInputInput
		.optional()
		.describe('Filter by billing address of the order.'),
	shippingAddress: addressFilterInputInput
		.optional()
		.describe('Filter by shipping address of the order.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const orderUpdateInputInput = z.strictObject({
	billingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	userEmail: z
		.string()
		.optional()
		.describe(
			'The email of the order. Orders move to the account with that email, or leave their account when there is none.',
		),
	shippingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this order.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
});
const orderNoteInputInput = z.strictObject({
	message: z.string().describe('Note message.'),
});
const orderUpdateShippingInputInput = z.strictObject({
	shippingMethod: gid
		.nullable()
		.describe(
			'The id of the shipping method, from orders.get or shippingZones.get. null takes it off.',
		),
});
const orderLineCreateInputInput = z.strictObject({
	quantity: z.number().int().describe('Number of variant items ordered.'),
	variantId: gid.describe('Product variant ID.'),
	forceNewLine: z
		.boolean()
		.optional()
		.describe(
			'Flag that allow force splitting the same variant into multiple lines by skipping the matching logic.',
		),
	price: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Custom price of the item.When the line with the same variant will be provided multiple times, the last price will be used.',
		),
});
const orderLineInputInput = z.strictObject({
	quantity: z.number().int().describe('Number of variant items ordered.'),
});
const orderDiscountCommonInputInput = z.strictObject({
	valueType: z
		.enum(['FIXED', 'PERCENTAGE'])
		.describe('Type of the discount: fixed or percent.'),
	value: z
		.number()
		.min(0)
		.describe('Value of the discount. Can store fixed value or percent value.'),
	reason: z
		.string()
		.optional()
		.describe('Explanation for the applied discount.'),
});
const orderBulkCreateUserInputInput = z.strictObject({
	id: gid.optional().describe('Customer ID associated with the order.'),
	email: z
		.string()
		.optional()
		.describe('Customer email associated with the order.'),
	externalReference: z
		.string()
		.optional()
		.describe('Customer external ID associated with the order.'),
});
const orderBulkCreateNoteInputInput = z.strictObject({
	message: z.string().describe('Note message. Max characters: 255.'),
	date: moment.optional().describe('The date associated with the message.'),
	userId: gid.optional().describe('The user ID associated with the message.'),
	userEmail: z
		.string()
		.optional()
		.describe('The user email associated with the message.'),
	userExternalReference: z
		.string()
		.optional()
		.describe('The user external ID associated with the message.'),
	appId: gid.optional().describe('The app ID associated with the message.'),
});
const taxedMoneyInputInput = z.strictObject({
	gross: z.number().min(0).describe('Gross value of an item.'),
	net: z.number().min(0).describe('Net value of an item.'),
});
const orderBulkCreateOrderLineInputInput = z.strictObject({
	variantId: gid.optional().describe('The ID of the product variant.'),
	variantSku: z.string().optional().describe('The SKU of the product variant.'),
	variantExternalReference: z
		.string()
		.optional()
		.describe('The external ID of the product variant.'),
	variantName: z
		.string()
		.optional()
		.describe('The name of the product variant.'),
	productName: z.string().optional().describe('The name of the product.'),
	productSku: z.string().optional().describe('The SKU of the product.'),
	translatedVariantName: z
		.string()
		.optional()
		.describe('Translation of the product variant name.'),
	translatedProductName: z
		.string()
		.optional()
		.describe('Translation of the product name.'),
	createdAt: moment.describe('The date, when the order line was created.'),
	isShippingRequired: z
		.boolean()
		.describe(
			'Determines whether shipping of the order line items is required.',
		),
	isGiftCard: z.boolean().describe('Gift card flag.'),
	quantity: z.number().int().describe('Number of items in the order line.'),
	totalPrice: taxedMoneyInputInput.describe('Price of the order line.'),
	undiscountedTotalPrice: taxedMoneyInputInput.describe(
		'Price of the order line excluding applied discount.',
	),
	unitDiscountReason: z
		.string()
		.optional()
		.describe('Reason of the discount on order line.'),
	unitDiscountType: z
		.enum(['FIXED', 'PERCENTAGE'])
		.optional()
		.describe('Type of the discount: fixed or percent.'),
	unitDiscountValue: z
		.number()
		.min(0)
		.optional()
		.describe('Value of the discount. Can store fixed value or percent value.'),
	warehouse: gid.describe(
		'The ID of the warehouse, where the line will be allocated.',
	),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	taxRate: z.number().min(0).optional().describe('Tax rate of the order line.'),
	taxClassId: gid.optional().describe('The ID of the tax class.'),
	taxClassName: z.string().optional().describe('The name of the tax class.'),
	taxClassMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			"Metadata of the tax class. Can be read by any API client authorized to read the object it's attached to. Warning: never store sensitive information, including financial data such as credit card details.",
		),
	taxClassPrivateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			"Private metadata of the tax class. Requires permissions to modify and to read the metadata of the object it's attached to. Warning: never store sensitive information, including financial data such as credit card details.",
		),
});
const orderBulkCreateDeliveryMethodInputInput = z.strictObject({
	warehouseId: gid.optional().describe('The ID of the warehouse.'),
	warehouseName: z.string().optional().describe('The name of the warehouse.'),
	shippingMethodId: gid.optional().describe('The ID of the shipping method.'),
	shippingMethodName: z
		.string()
		.optional()
		.describe('The name of the shipping method.'),
	shippingPrice: taxedMoneyInputInput
		.optional()
		.describe('The price of the shipping.'),
	shippingTaxRate: z
		.number()
		.min(0)
		.optional()
		.describe('Tax rate of the shipping.'),
	shippingTaxClassId: gid.optional().describe('The ID of the tax class.'),
	shippingTaxClassName: z
		.string()
		.optional()
		.describe('The name of the tax class.'),
	shippingTaxClassMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			"Metadata of the tax class. Can be read by any API client authorized to read the object it's attached to. Warning: never store sensitive information, including financial data such as credit card details.",
		),
	shippingTaxClassPrivateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			"Private metadata of the tax class. Requires permissions to modify and to read the metadata of the object it's attached to. Warning: never store sensitive information, including financial data such as credit card details.",
		),
});
const orderBulkCreateFulfillmentLineInputInput = z.strictObject({
	variantId: gid.optional().describe('The ID of the product variant.'),
	variantSku: z.string().optional().describe('The SKU of the product variant.'),
	variantExternalReference: z
		.string()
		.optional()
		.describe('The external ID of the product variant.'),
	quantity: z
		.number()
		.int()
		.describe('The number of line items to be fulfilled from given warehouse.'),
	warehouse: gid.describe(
		'ID of the warehouse from which the item will be fulfilled.',
	),
	orderLineIndex: z
		.number()
		.int()
		.describe(
			'0-based index of order line, which the fulfillment line refers to.',
		),
});
const orderBulkCreateFulfillmentInputInput = z.strictObject({
	trackingCode: z.string().optional().describe("Fulfillment's tracking code."),
	lines: z
		.array(orderBulkCreateFulfillmentLineInputInput)
		.optional()
		.describe('List of items informing how to fulfill the order.'),
});
const moneyInputInput = z.strictObject({
	currency: z.string().describe('Currency code.'),
	amount: z.number().min(0).describe('Amount of money.'),
});
const cardPaymentMethodDetailsInputInput = z.strictObject({
	name: z
		.string()
		.describe(
			'Name of the payment method used for the transaction. Max length is 256 characters.',
		),
	brand: z
		.string()
		.optional()
		.describe(
			'Brand of the payment method used for the transaction. Max length is 40 characters.',
		),
	firstDigits: z
		.string()
		.optional()
		.describe(
			'First digits of the card used for the transaction. Max length is 4 characters.',
		),
	lastDigits: z
		.string()
		.optional()
		.describe(
			'Last digits of the card used for the transaction. Max length is 4 characters.',
		),
	expMonth: z
		.number()
		.int()
		.optional()
		.describe(
			'Expiration month of the card used for the transaction. Value must be between 1 and 12.',
		),
	expYear: z
		.number()
		.int()
		.optional()
		.describe(
			'Expiration year of the card used for the transaction. Value must be between 2000 and 9999.',
		),
});
const otherPaymentMethodDetailsInputInput = z.strictObject({
	name: z
		.string()
		.describe('Name of the payment method used for the transaction.'),
});
const giftCardPaymentMethodDetailsInputInput = z.strictObject({
	name: z
		.string()
		.describe(
			'Name of the payment method used for the transaction. Max length is 256 characters. Needs Saleor 3.23 or newer.',
		),
	brand: z
		.string()
		.optional()
		.describe(
			'Brand of the gift card used for the transaction. Max length is 40 characters. Needs Saleor 3.23 or newer.',
		),
	lastChars: z
		.string()
		.optional()
		.describe(
			'Last characters of the gift card used for the transaction. Max length is 4 characters. Needs Saleor 3.23 or newer.',
		),
});
const paymentMethodDetailsInputInput = z.strictObject({
	card: cardPaymentMethodDetailsInputInput
		.optional()
		.describe('Details of the card payment method used for the transaction.'),
	other: otherPaymentMethodDetailsInputInput
		.optional()
		.describe(
			'Details of the non-card payment method used for this transaction.',
		),
	giftCard: giftCardPaymentMethodDetailsInputInput
		.optional()
		.describe(
			'Details of the gift card payment method used for the transaction. Needs Saleor 3.23 or newer.',
		),
});
const transactionCreateInputInput = z.strictObject({
	name: z.string().optional().describe('Payment name of the transaction.'),
	message: z.string().optional().describe('The message of the transaction.'),
	pspReference: z
		.string()
		.optional()
		.describe('PSP Reference of the transaction.'),
	availableActions: z
		.array(z.enum(['CHARGE', 'REFUND', 'CANCEL']))
		.optional()
		.describe('List of all possible actions for the transaction.'),
	amountAuthorized: moneyInputInput
		.optional()
		.describe('Amount authorized by this transaction.'),
	amountCharged: moneyInputInput
		.optional()
		.describe('Amount charged by this transaction.'),
	amountRefunded: moneyInputInput
		.optional()
		.describe('Amount refunded by this transaction.'),
	amountCanceled: moneyInputInput
		.optional()
		.describe('Amount canceled by this transaction.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalUrl: z
		.string()
		.optional()
		.describe(
			'The url that will allow to redirect user to payment provider page with transaction event details.',
		),
	paymentMethodDetails: paymentMethodDetailsInputInput
		.optional()
		.describe('Details of the payment method used for the transaction.'),
});
const orderBulkCreateInvoiceInputInput = z.strictObject({
	createdAt: moment.describe('The date, when the invoice was created.'),
	number: z.string().optional().describe('Invoice number.'),
	url: z.string().optional().describe('URL of the invoice to download.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const orderBulkCreateInputInput = z.strictObject({
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the order.'),
	channel: z
		.string()
		.describe('Slug of the channel associated with the order.'),
	createdAt: moment.describe(
		'The date, when the order was inserted to Saleor database.',
	),
	status: z
		.enum([
			'DRAFT',
			'UNCONFIRMED',
			'UNFULFILLED',
			'PARTIALLY_FULFILLED',
			'PARTIALLY_RETURNED',
			'RETURNED',
			'FULFILLED',
			'CANCELED',
			'EXPIRED',
		])
		.optional()
		.describe('The status of the order.'),
	user: orderBulkCreateUserInputInput.describe(
		'Customer associated with the order.',
	),
	billingAddress: addressInputInput.describe(
		'Billing address of the customer.',
	),
	shippingAddress: addressInputInput
		.optional()
		.describe('Shipping address of the customer.'),
	currency: z.string().describe('Currency code.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	customerNote: z.string().optional().describe('Note about customer.'),
	notes: z
		.array(orderBulkCreateNoteInputInput)
		.optional()
		.describe('Notes related to the order.'),
	languageCode: language.describe(
		'The language code of Saleor, such as NL, EN_US or PT_BR.',
	),
	displayGrossPrices: z
		.boolean()
		.optional()
		.describe('Determines whether displayed prices should include taxes.'),
	weight: weight.nullable().optional().describe('Weight of the order in kg.'),
	redirectUrl: z
		.string()
		.optional()
		.describe(
			'URL of a view, where users should be redirected to see the order details.',
		),
	lines: z
		.array(orderBulkCreateOrderLineInputInput)
		.describe('List of order lines.'),
	deliveryMethod: orderBulkCreateDeliveryMethodInputInput
		.optional()
		.describe('The delivery method selected for this order.'),
	giftCards: z
		.array(z.string())
		.optional()
		.describe('List of gift card codes associated with the order.'),
	voucherCode: z
		.string()
		.optional()
		.describe('Code of a voucher associated with the order.'),
	discounts: z
		.array(orderDiscountCommonInputInput)
		.optional()
		.describe('List of discounts.'),
	fulfillments: z
		.array(orderBulkCreateFulfillmentInputInput)
		.optional()
		.describe('Fulfillments of the order.'),
	transactions: z
		.array(transactionCreateInputInput)
		.optional()
		.describe('Transactions related to the order.'),
	invoices: z
		.array(orderBulkCreateInvoiceInputInput)
		.optional()
		.describe('Invoices related to the order.'),
});
const draftOrderWhereInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	number: intFilterInputInput.optional().describe('Filter by order number.'),
	channelId: globalIdfilterInputInput
		.optional()
		.describe('The id of the channel, from channels.list.'),
	createdAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter order by created at date.'),
	updatedAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter order by updated at date.'),
	user: globalIdfilterInputInput.optional().describe('Filter by user.'),
	userEmail: stringFilterInputInput
		.optional()
		.describe('Filter by user email.'),
	authorizeStatus: orderAuthorizeStatusEnumFilterInputInput
		.optional()
		.describe('Filter by authorize status.'),
	chargeStatus: orderChargeStatusEnumFilterInputInput
		.optional()
		.describe('Filter by charge status.'),
	isClickAndCollect: z
		.boolean()
		.optional()
		.describe(
			'Filter by whether the order uses the click and collect delivery method.',
		),
	voucherCode: stringFilterInputInput
		.optional()
		.describe('Filter by voucher code used in the order.'),
	lines: z
		.array(linesFilterInputInput)
		.optional()
		.describe(
			'Filter by line items associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	linesCount: intFilterInputInput
		.optional()
		.describe('Filter by number of lines in the order.'),
	transactions: z
		.array(transactionFilterInputInput)
		.optional()
		.describe(
			'Filter by transaction data associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	totalGross: priceFilterInputInput
		.optional()
		.describe('Filter by total gross amount of the order.'),
	totalNet: priceFilterInputInput
		.optional()
		.describe('Filter by total net amount of the order.'),
	productTypeId: globalIdfilterInputInput
		.optional()
		.describe('Filter by the product type of related order lines.'),
	events: z
		.array(orderEventFilterInputInput)
		.optional()
		.describe(
			'Filter by order events. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	billingAddress: addressFilterInputInput
		.optional()
		.describe('Filter by billing address of the order.'),
	shippingAddress: addressFilterInputInput
		.optional()
		.describe('Filter by shipping address of the order.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const draftOrderCreateInputInput = z.strictObject({
	billingAddress: addressInputInput
		.optional()
		.describe('Billing address of the customer.'),
	saveBillingAddress: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the billing address should be saved to the user’s address book upon draft order completion. Can only be set when a billing address is provided. If not specified along with the address, the default behavior is to not save the address.',
		),
	user: gid.optional().describe('Customer associated with the draft order.'),
	userEmail: z.string().optional().describe('Email address of the customer.'),
	shippingAddress: addressInputInput
		.optional()
		.describe('Shipping address of the customer.'),
	saveShippingAddress: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the shipping address should be saved to the user’s address book upon draft order completion.Can only be set when a shipping address is provided. If not specified along with the address, the default behavior is to not save the address.',
		),
	shippingMethod: gid.optional().describe('ID of a selected shipping method.'),
	voucherCode: z
		.string()
		.optional()
		.describe('A code of the voucher associated with the order.'),
	customerNote: z
		.string()
		.optional()
		.describe(
			'A note from a customer. Visible by customers in the order summary.',
		),
	channelId: gid.describe('The id of the channel, from channels.list.'),
	redirectUrl: z
		.string()
		.optional()
		.describe(
			'URL of a view where users should be redirected to see the order details. URL in RFC 1808 format.',
		),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this order.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
	lines: z
		.array(orderLineCreateInputInput)
		.optional()
		.describe(
			'Variant line input consisting of variant ID and quantity of products.',
		),
});
const draftOrderInputInput = z.strictObject({
	billingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	saveBillingAddress: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the billing address should be saved to the user’s address book upon draft order completion. Can only be set when a billing address is provided. If not specified along with the address, the default behavior is to not save the address.',
		),
	user: gid.optional().describe('Customer associated with the draft order.'),
	userEmail: z.string().optional().describe('The email of the customer.'),
	shippingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	saveShippingAddress: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the shipping address should be saved to the user’s address book upon draft order completion.Can only be set when a shipping address is provided. If not specified along with the address, the default behavior is to not save the address.',
		),
	shippingMethod: gid
		.nullable()
		.optional()
		.describe('ID of a selected shipping method.'),
	voucherCode: z
		.string()
		.nullable()
		.optional()
		.describe('A code of the voucher associated with the order.'),
	customerNote: z
		.string()
		.optional()
		.describe(
			'A note from a customer. Visible by customers in the order summary.',
		),
	channelId: gid
		.optional()
		.describe('The id of the channel, from channels.list.'),
	redirectUrl: z
		.string()
		.optional()
		.describe(
			'URL of a view where users should be redirected to see the order details. URL in RFC 1808 format.',
		),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this order.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
});
const orderFulfillStockInputInput = z.strictObject({
	quantity: z
		.number()
		.int()
		.describe('The number of line items to be fulfilled from given warehouse.'),
	warehouse: gid.describe(
		'ID of the warehouse from which the item will be fulfilled.',
	),
});
const orderFulfillLineInputInput = z.strictObject({
	orderLineId: gid.describe('The ID of the order line.'),
	stocks: z
		.array(orderFulfillStockInputInput)
		.describe('List of stock items to create.'),
});
const orderFulfillInputInput = z.strictObject({
	lines: z
		.array(orderFulfillLineInputInput)
		.min(1)
		.describe('List of items informing how to fulfill the order.'),
	notifyCustomer: z
		.boolean()
		.describe(
			'Whether the customer gets an email about the shipment. Codes of digital gift cards are mailed either way.',
		),
	allowStockToBeExceeded: z
		.boolean()
		.optional()
		.describe(
			'If true, then allow proceed fulfillment when stock is exceeded.',
		),
	trackingNumber: z
		.string()
		.optional()
		.describe('Fulfillment tracking number.'),
});
const fulfillmentUpdateTrackingInputInput = z.strictObject({
	trackingNumber: z
		.string()
		.describe('The tracking number. An empty text clears it.'),
	notifyCustomer: z
		.boolean()
		.describe('Whether the customer gets an email about it.'),
});
const fulfillmentCancelInputInput = z.strictObject({
	warehouseId: gid.describe(
		'The id of the warehouse that gets the items back.',
	),
});
const orderReturnLineInputInput = z.strictObject({
	orderLineId: gid.describe('The ID of the order line to return.'),
	quantity: z.number().int().describe('The number of items to be returned.'),
	replace: z
		.boolean()
		.optional()
		.describe('Determines, if the line should be added to replace order.'),
	reason: z
		.string()
		.optional()
		.describe('Reason for returning this line. Needs Saleor 3.23 or newer.'),
	reasonReference: gid
		.optional()
		.describe(
			'ID of a Page (Model) to reference in reason for this line. Needs Saleor 3.23 or newer.',
		),
});
const orderReturnFulfillmentLineInputInput = z.strictObject({
	fulfillmentLineId: gid.describe('The ID of the fulfillment line to return.'),
	quantity: z.number().int().describe('The number of items to be returned.'),
	replace: z
		.boolean()
		.optional()
		.describe('Determines, if the line should be added to replace order.'),
	reason: z
		.string()
		.optional()
		.describe(
			'Reason for returning this fulfillment line. Needs Saleor 3.23 or newer.',
		),
	reasonReference: gid
		.optional()
		.describe(
			'ID of a Page (Model) to reference in reason for this fulfillment line. Needs Saleor 3.23 or newer.',
		),
});
const orderReturnProductsInputInput = z.strictObject({
	orderLines: z
		.array(orderReturnLineInputInput)
		.optional()
		.describe('List of unfulfilled lines to return.'),
	fulfillmentLines: z
		.array(orderReturnFulfillmentLineInputInput)
		.optional()
		.describe('List of fulfilled lines to return.'),
	reason: z
		.string()
		.optional()
		.describe('Reason for returning this order. Needs Saleor 3.23 or newer.'),
	reasonReference: gid
		.optional()
		.describe(
			'ID of a Page (Model) to reference in reason for this return. Needs Saleor 3.23 or newer.',
		),
});
const orderGrantRefundCreateLineInputInput = z.strictObject({
	id: gid.describe('The ID of the order line.'),
	quantity: z
		.number()
		.int()
		.min(1)
		.describe('The quantity of line items to be marked to refund.'),
	reason: z
		.string()
		.optional()
		.describe('Reason of the granted refund for the line.'),
	reasonReference: gid
		.optional()
		.describe(
			'ID of a Page (Model) to reference in reason for the line. Needs Saleor 3.23 or newer.',
		),
});
const orderGrantRefundCreateInputInput = z.strictObject({
	amount: z
		.number()
		.min(0.01)
		.optional()
		.describe(
			'The amount to refund. Left out, it is the sum of the lines and the shipping costs.',
		),
	reason: z.string().optional().describe('Reason of the granted refund.'),
	reasonReference: gid
		.optional()
		.describe('ID of a Page (Model) to reference in reason.'),
	lines: z
		.array(orderGrantRefundCreateLineInputInput)
		.optional()
		.describe('Lines to assign to granted refund.'),
	grantRefundForShipping: z
		.boolean()
		.optional()
		.describe('Determine if granted refund should include shipping costs.'),
	transactionId: gid.describe(
		'The ID of the transaction item related to the granted refund. If amount provided in the input, the transaction.chargedAmount needs to be equal or greater than provided amount.If amount is not provided in the input and calculated automatically by Saleor, the min(calculatedAmount, transaction.chargedAmount) will be used. Field required starting from Saleor 3.21.',
	),
});
const orderGrantRefundUpdateLineAddInputInput = z.strictObject({
	id: gid.describe('The ID of the order line.'),
	quantity: z
		.number()
		.int()
		.min(1)
		.describe('The quantity of line items to be marked to refund.'),
	reason: z
		.string()
		.optional()
		.describe('Reason of the granted refund for the line.'),
	reasonReference: gid
		.optional()
		.describe(
			'ID of a Page (Model) to reference in reason for the line. Needs Saleor 3.23 or newer.',
		),
});
const orderGrantRefundUpdateInputInput = z.strictObject({
	amount: z
		.number()
		.min(0.01)
		.optional()
		.describe(
			'The new amount to refund. Left out, Saleor counts it again when lines or shipping change.',
		),
	reason: z.string().optional().describe('Reason of the granted refund.'),
	reasonReference: gid
		.optional()
		.describe('ID of a Page (Model) to reference in reason.'),
	addLines: z
		.array(orderGrantRefundUpdateLineAddInputInput)
		.optional()
		.describe('Lines to assign to granted refund.'),
	removeLines: z
		.array(gid)
		.optional()
		.describe('Lines to remove from granted refund.'),
	grantRefundForShipping: z
		.boolean()
		.optional()
		.describe('Determine if granted refund should include shipping costs.'),
	transactionId: gid
		.optional()
		.describe(
			'The ID of the transaction item related to the granted refund. If amount provided in the input, the transaction.chargedAmount needs to be equal or greater than provided amount.If amount is not provided in the input and calculated automatically by Saleor, the min(calculatedAmount, transaction.chargedAmount) will be used.Field will be required starting from Saleor 3.21.',
		),
});
const invoiceCreateInputInput = z.strictObject({
	number: z.string().describe('Invoice number.'),
	url: z.string().describe('URL of an invoice to download.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const updateInvoiceInputInput = z.strictObject({
	number: z.string().optional().describe('Invoice number.'),
	url: z.string().optional().describe('URL of an invoice to download.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const transactionEventTypeEnumFilterInputInput = z.strictObject({
	eq: z
		.enum([
			'AUTHORIZATION_SUCCESS',
			'AUTHORIZATION_FAILURE',
			'AUTHORIZATION_ADJUSTMENT',
			'AUTHORIZATION_REQUEST',
			'AUTHORIZATION_ACTION_REQUIRED',
			'CHARGE_ACTION_REQUIRED',
			'CHARGE_SUCCESS',
			'CHARGE_FAILURE',
			'CHARGE_BACK',
			'CHARGE_REQUEST',
			'REFUND_SUCCESS',
			'REFUND_FAILURE',
			'REFUND_REVERSE',
			'REFUND_REQUEST',
			'CANCEL_SUCCESS',
			'CANCEL_FAILURE',
			'CANCEL_REQUEST',
			'INFO',
		])
		.optional()
		.describe('The value equal to.'),
	oneOf: z
		.array(
			z.enum([
				'AUTHORIZATION_SUCCESS',
				'AUTHORIZATION_FAILURE',
				'AUTHORIZATION_ADJUSTMENT',
				'AUTHORIZATION_REQUEST',
				'AUTHORIZATION_ACTION_REQUIRED',
				'CHARGE_ACTION_REQUIRED',
				'CHARGE_SUCCESS',
				'CHARGE_FAILURE',
				'CHARGE_BACK',
				'CHARGE_REQUEST',
				'REFUND_SUCCESS',
				'REFUND_FAILURE',
				'REFUND_REVERSE',
				'REFUND_REQUEST',
				'CANCEL_SUCCESS',
				'CANCEL_FAILURE',
				'CANCEL_REQUEST',
				'INFO',
			]),
		)
		.optional()
		.describe('The value included in.'),
});
const transactionEventFilterInputInput = z.strictObject({
	createdAt: dateTimeRangeInputInput
		.optional()
		.describe(
			'Filter transaction events by created at date. Needs Saleor 3.23 or newer.',
		),
	type: transactionEventTypeEnumFilterInputInput
		.optional()
		.describe('Filter transaction events by type. Needs Saleor 3.23 or newer.'),
});
const transactionWhereInputInput = z.strictObject({
	ids: z.array(gid).min(1).optional(),
	pspReference: stringFilterInputInput
		.optional()
		.describe('Filter by PSP reference.'),
	appIdentifier: stringFilterInputInput
		.optional()
		.describe('Filter by app identifier.'),
	createdAt: dateTimeRangeInputInput
		.optional()
		.describe(
			'Filter transactions by created at date. Needs Saleor 3.23 or newer.',
		),
	modifiedAt: dateTimeRangeInputInput
		.optional()
		.describe(
			'Filter transactions by modified at date. Needs Saleor 3.23 or newer.',
		),
	events: z
		.array(transactionEventFilterInputInput)
		.optional()
		.describe(
			'Filter by transaction events. Each list item represents conditions that must be satisfied by a single event. The filter matches transactions that have related events meeting all specified groups of conditions. Needs Saleor 3.23 or newer.',
		),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const transactionSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort transactions.'),
	field: z
		.enum(['CREATED_AT', 'MODIFIED_AT'])
		.describe('Sort transactions by the selected field.'),
});
const transactionEventInputInput = z.strictObject({
	pspReference: z
		.string()
		.optional()
		.describe('PSP Reference related to this action.'),
	message: z.string().optional().describe('The message related to the event.'),
});
const transactionUpdateInputInput = z.strictObject({
	name: z.string().optional().describe('Payment name of the transaction.'),
	message: z.string().optional().describe('The message of the transaction.'),
	pspReference: z
		.string()
		.optional()
		.describe('PSP Reference of the transaction.'),
	availableActions: z
		.array(z.enum(['CHARGE', 'REFUND', 'CANCEL']))
		.optional()
		.describe('List of all possible actions for the transaction.'),
	amountAuthorized: moneyInputInput
		.optional()
		.describe('Amount authorized by this transaction.'),
	amountCharged: moneyInputInput
		.optional()
		.describe('Amount charged by this transaction.'),
	amountRefunded: moneyInputInput
		.optional()
		.describe('Amount refunded by this transaction.'),
	amountCanceled: moneyInputInput
		.optional()
		.describe('Amount canceled by this transaction.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	externalUrl: z
		.string()
		.optional()
		.describe(
			'The url that will allow to redirect user to payment provider page with transaction event details.',
		),
	paymentMethodDetails: paymentMethodDetailsInputInput
		.optional()
		.describe('Details of the payment method used for the transaction.'),
});
const checkoutSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort checkouts.'),
	field: z
		.enum(['CREATION_DATE', 'CUSTOMER', 'PAYMENT', 'RANK'])
		.describe('Sort checkouts by the selected field.'),
});
const checkoutFilterInputInput = z.strictObject({
	customer: z.string().optional(),
	created: dateRangeInputInput.optional(),
	search: z.string().optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	channels: z.array(gid).optional(),
	updatedAt: dateRangeInputInput.optional(),
	authorizeStatus: z.array(z.enum(['NONE', 'PARTIAL', 'FULL'])).optional(),
	chargeStatus: z
		.array(z.enum(['NONE', 'PARTIAL', 'FULL', 'OVERCHARGED']))
		.optional(),
});
const checkoutLineInputInput = z.strictObject({
	quantity: z.number().int().describe('The number of items purchased.'),
	variantId: gid.describe('ID of the product variant.'),
	price: z
		.number()
		.min(0)
		.optional()
		.describe('Another price for this checkout only. Needs HANDLE_CHECKOUTS.'),
	priceOverrideReason: z
		.string()
		.optional()
		.describe(
			'Reason explaining why a custom price was set on the line, for debugging and auditing. Can be set only by apps with HANDLE_CHECKOUTS permission and only when the line has a price override. Setting a new price without a reason clears the previous reason. Blank values are stored as no reason. Limited to 255 characters; longer values are truncated. Needs Saleor 3.23 or newer.',
		),
	forceNewLine: z
		.boolean()
		.optional()
		.describe(
			'Flag that allow force splitting the same variant into multiple lines by skipping the matching logic.',
		),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
});
const checkoutAddressValidationRulesInput = z.strictObject({
	checkRequiredFields: z
		.boolean()
		.optional()
		.describe('Whether the address needs every field its country asks for.'),
	checkFieldsFormat: z
		.boolean()
		.optional()
		.describe(
			"Determines if an error should be raised when the provided address doesn't match the expected format. Example: using letters for postal code when the numbers are expected.",
		),
	enableFieldsNormalization: z
		.boolean()
		.optional()
		.describe(
			'Determines if Saleor should apply normalization on address fields. Example: converting city field to uppercase letters.',
		),
});
const checkoutValidationRulesInput = z.strictObject({
	shippingAddress: checkoutAddressValidationRulesInput
		.optional()
		.describe(
			'The validation rules that can be applied to provided shipping address data.',
		),
	billingAddress: checkoutAddressValidationRulesInput
		.optional()
		.describe(
			'The validation rules that can be applied to provided billing address data.',
		),
});
const checkoutCreateInputInput = z.strictObject({
	channel: z
		.string()
		.describe('Slug of a channel in which to create a checkout.'),
	lines: z
		.array(checkoutLineInputInput)
		.min(1)
		.describe(
			'A list of checkout lines, each containing information about an item in the checkout. When omitted, a checkout with no lines is created.',
		),
	email: z.string().optional().describe("The customer's email address."),
	saveShippingAddress: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the shipping address should be saved to the user’s address book upon checkout completion.Can only be set when a shipping address is provided. If not specified along with the address, the default behavior is to save the address.',
		),
	shippingAddress: addressInputInput
		.optional()
		.describe(
			"The mailing address to where the checkout will be shipped. Note: the address will be ignored if the checkout doesn't contain shippable items. skipValidation requires HANDLE_CHECKOUTS and AUTHENTICATED_APP permissions.",
		),
	saveBillingAddress: z
		.boolean()
		.optional()
		.describe(
			'Indicates whether the billing address should be saved to the user’s address book upon checkout completion. Can only be set when a billing address is provided. If not specified along with the address, the default behavior is to save the address.',
		),
	billingAddress: addressInputInput
		.optional()
		.describe(
			'Billing address of the customer. skipValidation requires HANDLE_CHECKOUTS and AUTHENTICATED_APP permissions.',
		),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
	validationRules: checkoutValidationRulesInput
		.optional()
		.describe('The checkout validation rules that can be changed.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const checkoutLineUpdateInputInput = z.strictObject({
	quantity: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of pieces, in place of the old one. 0 removes the line.',
		),
	price: z
		.number()
		.min(0)
		.optional()
		.describe('Another price for this checkout only. Needs HANDLE_CHECKOUTS.'),
	priceOverrideReason: z
		.string()
		.optional()
		.describe(
			'Reason explaining why a custom price was set on the line, for debugging and auditing. Can be set only by apps with HANDLE_CHECKOUTS permission and only when the line has a price override. Setting a new price without a reason clears the previous reason. Blank values are stored as no reason. Limited to 255 characters; longer values are truncated. Needs Saleor 3.23 or newer.',
		),
	lineId: gid.optional().describe('ID of the line.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
});
const customerWhereInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	email: stringFilterInputInput.optional().describe('Filter by email address.'),
	firstName: stringFilterInputInput
		.optional()
		.describe('Filter by first name.'),
	lastName: stringFilterInputInput.optional().describe('Filter by last name.'),
	isActive: z
		.boolean()
		.optional()
		.describe('Filter by whether the user is active.'),
	dateJoined: dateTimeRangeInputInput
		.optional()
		.describe('Filter by date joined.'),
	updatedAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter by last updated date.'),
	placedOrdersAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter by date when orders were placed.'),
	addresses: addressFilterInputInput
		.optional()
		.describe('Filter by addresses data associated with user.'),
	numberOfOrders: intFilterInputInput
		.optional()
		.describe('Filter by number of orders placed by the user.'),
	customerType: globalIdfilterInputInput
		.optional()
		.describe(
			'Filter by customer type. Filtering by the default customer type also matches users without an explicitly assigned customer type. Needs Saleor 3.23 or newer.',
		),
	attributes: z
		.array(assignedAttributeWhereInputInput)
		.optional()
		.describe(
			'Filter by attributes associated with the customer. Needs Saleor 3.23 or newer.',
		),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const userSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort users.'),
	field: z
		.enum([
			'FIRST_NAME',
			'LAST_NAME',
			'EMAIL',
			'ORDER_COUNT',
			'CREATED_AT',
			'LAST_MODIFIED_AT',
			'RANK',
		])
		.describe('Sort users by the selected field.'),
});
const customerOrderWhereInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	number: intFilterInputInput.optional().describe('Filter by order number.'),
	channelId: globalIdfilterInputInput
		.optional()
		.describe('The id of the channel, from channels.list.'),
	createdAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter order by created at date.'),
	updatedAt: dateTimeRangeInputInput
		.optional()
		.describe('Filter order by updated at date.'),
	userEmail: stringFilterInputInput
		.optional()
		.describe('Filter by user email.'),
	authorizeStatus: orderAuthorizeStatusEnumFilterInputInput
		.optional()
		.describe('Filter by authorize status.'),
	chargeStatus: orderChargeStatusEnumFilterInputInput
		.optional()
		.describe('Filter by charge status.'),
	status: orderStatusEnumFilterInputInput
		.optional()
		.describe('Filter by order status.'),
	checkoutToken: uuidfilterInputInput
		.optional()
		.describe('Filter by checkout token.'),
	checkoutId: globalIdfilterInputInput
		.optional()
		.describe('Filter by checkout id.'),
	isClickAndCollect: z
		.boolean()
		.optional()
		.describe(
			'Filter by whether the order uses the click and collect delivery method.',
		),
	isGiftCardUsed: z
		.boolean()
		.optional()
		.describe('Filter based on whether a gift card was used in the order.'),
	isGiftCardBought: z
		.boolean()
		.optional()
		.describe(
			'Filter based on whether the order includes a gift card purchase.',
		),
	voucherCode: stringFilterInputInput
		.optional()
		.describe('Filter by voucher code used in the order.'),
	hasInvoices: z
		.boolean()
		.optional()
		.describe('Filter by whether the order has any invoices.'),
	invoices: z
		.array(invoiceFilterInputInput)
		.optional()
		.describe(
			'Filter by invoice data associated with the order. Each list item represents conditions that must be satisfied by a single object. The filter matches orders that have related objects meeting all specified groups of conditions.',
		),
	hasFulfillments: z
		.boolean()
		.optional()
		.describe('Filter by whether the order has any fulfillments.'),
	linesCount: intFilterInputInput
		.optional()
		.describe('Filter by number of lines in the order.'),
	totalGross: priceFilterInputInput
		.optional()
		.describe('Filter by total gross amount of the order.'),
	totalNet: priceFilterInputInput
		.optional()
		.describe('Filter by total net amount of the order.'),
	productTypeId: globalIdfilterInputInput
		.optional()
		.describe('Filter by the product type of related order lines.'),
	billingAddress: addressFilterInputInput
		.optional()
		.describe('Filter by billing address of the order.'),
	shippingAddress: addressFilterInputInput
		.optional()
		.describe('Filter by shipping address of the order.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const userCreateCreateInput = z.strictObject({
	defaultBillingAddress: addressInputInput
		.optional()
		.describe('Billing address of the customer.'),
	defaultShippingAddress: addressInputInput
		.optional()
		.describe('Shipping address of the customer.'),
	firstName: z.string().optional().describe('Given name.'),
	lastName: z.string().optional().describe('Family name.'),
	email: z.string().describe('The unique email address of the user.'),
	isActive: z.boolean().optional().describe('User account is active.'),
	note: z.string().optional().describe('A note about the user.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the customer.'),
	customerType: gid
		.optional()
		.describe(
			'ID of the customer type to assign to the user. If not provided when creating a customer, the default customer type is assigned. Needs Saleor 3.23 or newer.',
		),
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe(
			'List of attribute values to assign to the user. The attributes must belong to the customer type the user ends up with. Needs Saleor 3.23 or newer.',
		),
});
const userCreateCreateAndInviteInput = z.strictObject({
	defaultBillingAddress: addressInputInput
		.optional()
		.describe('Billing address of the customer.'),
	defaultShippingAddress: addressInputInput
		.optional()
		.describe('Shipping address of the customer.'),
	firstName: z.string().optional().describe('Given name.'),
	lastName: z.string().optional().describe('Family name.'),
	email: z.string().describe('The unique email address of the user.'),
	isActive: z.boolean().optional().describe('User account is active.'),
	note: z.string().optional().describe('A note about the user.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the customer.'),
	customerType: gid
		.optional()
		.describe(
			'ID of the customer type to assign to the user. If not provided when creating a customer, the default customer type is assigned. Needs Saleor 3.23 or newer.',
		),
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe(
			'List of attribute values to assign to the user. The attributes must belong to the customer type the user ends up with. Needs Saleor 3.23 or newer.',
		),
	redirectUrl: z
		.string()
		.describe(
			'URL of a view where users should be redirected to set the password. URL in RFC 1808 format.',
		),
	channel: z
		.string()
		.describe(
			'Slug of a channel which will be used for notify user. Optional when only one channel exists.',
		),
});
const customerUpdateInput = z.strictObject({
	defaultBillingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	defaultShippingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	firstName: z.string().optional().describe('Given name.'),
	lastName: z.string().optional().describe('Family name.'),
	note: z.string().optional().describe('A note about the user.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the customer.'),
	customerType: gid
		.optional()
		.describe('The id of the customer type. Needs Saleor 3.23 or newer.'),
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe(
			'List of attribute values to assign to the user. The attributes must belong to the customer type the user ends up with. Needs Saleor 3.23 or newer.',
		),
});
const customerUpdateAccessInput = z.strictObject({
	email: z
		.string()
		.optional()
		.describe('The unique email address of the user.'),
	isActive: z.boolean().optional().describe('User account is active.'),
	isConfirmed: z.boolean().optional().describe('User account is confirmed.'),
});
const customerInputInput = z.strictObject({
	defaultBillingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	defaultShippingAddress: addressInputInput
		.optional()
		.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	firstName: z.string().optional().describe('Given name.'),
	lastName: z.string().optional().describe('Family name.'),
	email: z
		.string()
		.optional()
		.describe('The unique email address of the user.'),
	isActive: z.boolean().optional().describe('User account is active.'),
	note: z.string().optional().describe('A note about the user.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	languageCode: language
		.optional()
		.describe('The language code of Saleor, such as NL, EN_US or PT_BR.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of the customer.'),
	isConfirmed: z.boolean().optional().describe('User account is confirmed.'),
	customerType: gid
		.optional()
		.describe('The id of the customer type. Needs Saleor 3.23 or newer.'),
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe(
			'List of attribute values to assign to the user. The attributes must belong to the customer type the user ends up with. Needs Saleor 3.23 or newer.',
		),
});
const customerBulkUpdateInputInput = z.strictObject({
	id: gid.optional().describe('ID of a customer to update.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of a customer to update.'),
	input: customerInputInput.describe('What to change.'),
});
const customerTypeWhereInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	name: stringFilterInputInput
		.optional()
		.describe('Filter by customer type name.'),
	slug: stringFilterInputInput
		.optional()
		.describe('Filter by customer type slug.'),
	isDefault: z
		.boolean()
		.optional()
		.describe('Filter by whether the customer type is the default one.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const customerTypeSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort customer types.'),
	field: z
		.enum(['NAME', 'SLUG'])
		.describe('Sort customer types by the selected field.'),
});
const customerTypeCreateInputInput = z.strictObject({
	name: z.string().describe('Name of the customer type.'),
	slug: z
		.string()
		.optional()
		.describe(
			'Slug of the customer type. If not provided, it will be generated from the name.',
		),
	isDefault: z
		.boolean()
		.optional()
		.describe(
			'Determines if the customer type should become the default one, assigned to every newly created user. Passing true clears the flag on the current default customer type - exactly one default customer type always exists.',
		),
});
const customerTypeUpdateInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the customer type.'),
	slug: z
		.string()
		.optional()
		.describe(
			'Slug of the customer type. If not provided, it will be generated from the name.',
		),
	isDefault: z
		.boolean()
		.optional()
		.describe(
			'Determines if the customer type should become the default one, assigned to every newly created user. Passing true clears the flag on the current default customer type - exactly one default customer type always exists.',
		),
});
const giftCardSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort gift cards.'),
	field: z
		.enum(['PRODUCT', 'USED_BY', 'CURRENT_BALANCE', 'CREATED_AT', 'RANK'])
		.describe('Sort gift cards by the selected field.'),
});
const priceRangeInputInput = z.strictObject({
	gte: z.number().optional().describe('Price greater than or equal to.'),
	lte: z.number().optional().describe('Price less than or equal to.'),
});
const giftCardFilterInputInput = z.strictObject({
	isActive: z.boolean().optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	tags: z.array(z.string()).optional(),
	products: z.array(gid).optional(),
	assignedTo: z
		.array(gid)
		.optional()
		.describe(
			'Filter by the customer the gift card usage is restricted to. Needs Saleor 3.23 or newer.',
		),
	used: z.boolean().optional(),
	currency: z.string().optional(),
	currentBalance: priceRangeInputInput.optional(),
	initialBalance: priceRangeInputInput.optional(),
	code: z.string().optional(),
	createdByEmail: z.string().optional(),
});
const giftCardTagFilterInputInput = z.strictObject({
	search: z.string().optional(),
});
const priceInputInput = z.strictObject({
	currency: z.string().describe('Currency code.'),
	amount: z.number().min(0).describe('Amount of money.'),
});
const giftCardCreateInputInput = z.strictObject({
	addTags: z
		.array(z.string())
		.optional()
		.describe('The gift card tags to add.'),
	expiryDate: day.nullable().optional().describe('The gift card expiry date.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	balance: priceInputInput.describe('Balance of the gift card.'),
	userEmail: z
		.string()
		.optional()
		.describe('The email address the gift card is sent to.'),
	channel: z
		.string()
		.optional()
		.describe('Slug of a channel from which the email should be sent.'),
	isActive: z.boolean().describe('Whether it can be spent.'),
	note: z
		.string()
		.optional()
		.describe('The gift card note from the staff member.'),
	assignedTo: gid
		.optional()
		.describe(
			'ID of the customer the gift card is restricted to. Needs Saleor 3.23 or newer.',
		),
});
const giftCardBulkCreateInputInput = z.strictObject({
	count: z.number().int().describe('The number of cards to issue.'),
	balance: priceInputInput.describe('Balance of the gift card.'),
	tags: z.array(z.string()).optional().describe('The gift card tags.'),
	expiryDate: day.nullable().optional().describe('The gift card expiry date.'),
	isActive: z.boolean().describe('Determine if gift card is active.'),
});
const giftCardUpdateInputInput = z.strictObject({
	addTags: z
		.array(z.string())
		.optional()
		.describe('The gift card tags to add.'),
	expiryDate: day.nullable().optional().describe('The gift card expiry date.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	removeTags: z
		.array(z.string())
		.optional()
		.describe('The gift card tags to remove.'),
	balanceAmount: z
		.number()
		.min(0)
		.optional()
		.describe(
			'The new value. It becomes both the first and the current balance.',
		),
});
const giftCardResendInputInput = z.strictObject({
	id: gid.describe('ID of a gift card to resend.'),
	email: z
		.string()
		.optional()
		.describe('Email to which gift card should be send.'),
	channel: z
		.string()
		.describe('Slug of a channel from which the email should be sent.'),
});
const giftCardAddNoteInputInput = z.strictObject({
	message: z.string().describe('Note message.'),
});
const voucherFilterInputInput = z.strictObject({
	status: z.array(z.enum(['ACTIVE', 'EXPIRED', 'SCHEDULED'])).optional(),
	timesUsed: intRangeInputInput.optional(),
	discountType: z.array(z.enum(['FIXED', 'PERCENTAGE', 'SHIPPING'])).optional(),
	started: dateTimeRangeInputInput.optional(),
	search: z.string().optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
});
const voucherSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort vouchers.'),
	field: z
		.enum([
			'CODE',
			'NAME',
			'START_DATE',
			'END_DATE',
			'VALUE',
			'TYPE',
			'USAGE_LIMIT',
			'MINIMUM_SPENT_AMOUNT',
		])
		.describe('Sort vouchers by the selected field.'),
});
const voucherInputInput = z.strictObject({
	type: z
		.enum(['SHIPPING', 'ENTIRE_ORDER', 'SPECIFIC_PRODUCT'])
		.optional()
		.describe('Voucher type: PRODUCT, CATEGORY SHIPPING or ENTIRE_ORDER.'),
	name: z.string().optional().describe('Voucher name.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this voucher. Needs Saleor 3.23 or newer.'),
	addCodes: z
		.array(z.string())
		.optional()
		.describe('The codes to add. An empty text makes a random code.'),
	startDate: moment
		.optional()
		.describe('Start date of the voucher in ISO 8601 format.'),
	endDate: moment
		.nullable()
		.optional()
		.describe('End date of the voucher in ISO 8601 format.'),
	discountValueType: z
		.enum(['FIXED', 'PERCENTAGE'])
		.optional()
		.describe('Choices: fixed or percentage.'),
	products: z
		.array(gid)
		.optional()
		.describe('The ids of all products it is for. This replaces the list.'),
	variants: z
		.array(gid)
		.optional()
		.describe('The ids of all variants it is for. This replaces the list.'),
	collections: z
		.array(gid)
		.optional()
		.describe('The ids of all collections it is for. This replaces the list.'),
	categories: z
		.array(gid)
		.optional()
		.describe('The ids of all categories it is for. This replaces the list.'),
	minCheckoutItemsQuantity: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Minimal quantity of checkout items required to apply the voucher.',
		),
	countries: z
		.array(country)
		.optional()
		.describe(
			'The codes of all countries it is for, such as NL. This replaces the list.',
		),
	applyOncePerOrder: z
		.boolean()
		.optional()
		.describe(
			'Voucher should be applied to the cheapest item or entire order.',
		),
	applyOncePerCustomer: z
		.boolean()
		.optional()
		.describe('Voucher should be applied once per customer.'),
	onlyForStaff: z
		.boolean()
		.optional()
		.describe('Voucher can be used only by staff user.'),
	singleUse: z
		.boolean()
		.optional()
		.describe(
			"When set to 'True', each voucher code can be used only once; otherwise, codes can be used multiple times depending on usageLimit. The option can only be changed if none of the voucher codes have been used.",
		),
	usageLimit: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe('How often each code can be used in total. null for no limit.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
});
const voucherChannelListingAddInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	discountValue: z.number().min(0).describe('Value of the voucher.'),
	minAmountSpent: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe('Min purchase amount required to apply the voucher.'),
});
const voucherChannelListingInputInput = z.strictObject({
	addChannels: z
		.array(voucherChannelListingAddInputInput)
		.optional()
		.describe('List of channels to which the voucher should be assigned.'),
	removeChannels: z
		.array(gid)
		.optional()
		.describe('List of channels from which the voucher should be unassigned.'),
});
const catalogueInputInput = z.strictObject({
	products: z
		.array(gid)
		.optional()
		.describe('Products related to the discount.'),
	categories: z
		.array(gid)
		.optional()
		.describe('Categories related to the discount.'),
	collections: z
		.array(gid)
		.optional()
		.describe('Collections related to the discount.'),
	variants: z
		.array(gid)
		.optional()
		.describe('Product variant related to the discount.'),
});
const promotionTypeEnumFilterInputInput = z.strictObject({
	eq: z.enum(['CATALOGUE', 'ORDER']).optional().describe('The value equal to.'),
	oneOf: z
		.array(z.enum(['CATALOGUE', 'ORDER']))
		.optional()
		.describe('The value included in.'),
});
const promotionWhereInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	name: stringFilterInputInput.optional().describe('Filter by promotion name.'),
	endDate: dateTimeFilterInputInput
		.nullable()
		.optional()
		.describe('Filter promotions by end date.'),
	startDate: dateTimeFilterInputInput
		.optional()
		.describe('Filter promotions by start date.'),
	isOldSale: z.boolean().optional(),
	type: promotionTypeEnumFilterInputInput.optional(),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const promotionSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort promotions.'),
	field: z
		.enum(['NAME', 'START_DATE', 'END_DATE', 'CREATED_AT'])
		.describe('Sort promotions by the selected field.'),
});
const cataloguePredicateInputInput = z.strictObject({
	variantPredicate: productVariantWhereInputInput
		.optional()
		.describe('Defines the product variant conditions to be met.'),
	productPredicate: productWhereInputInput
		.optional()
		.describe('Defines the product conditions to be met.'),
	categoryPredicate: categoryWhereInputInput
		.optional()
		.describe('Defines the category conditions to be met.'),
	collectionPredicate: collectionWhereInputInput
		.optional()
		.describe('Defines the collection conditions to be met.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const discountedObjectWhereInputInput = z.strictObject({
	baseSubtotalPrice: decimalFilterInputInput
		.optional()
		.describe('Filter by the base subtotal price.'),
	baseTotalPrice: decimalFilterInputInput
		.optional()
		.describe('Filter by the base total price.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const orderPredicateInputInput = z.strictObject({
	discountedObjectPredicate: discountedObjectWhereInputInput
		.optional()
		.describe('Defines the conditions related to checkout and order objects.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const promotionRuleInputInput = z.strictObject({
	name: z.string().optional().describe('Promotion rule name.'),
	description: open.optional().describe('Promotion rule description.'),
	cataloguePredicate: cataloguePredicateInputInput
		.optional()
		.describe(
			'Defines the conditions on the catalogue level that must be met for the reward to be applied.',
		),
	orderPredicate: orderPredicateInputInput
		.optional()
		.describe(
			'Defines the conditions on the checkout/draft order level that must be met for the reward to be applied.',
		),
	rewardValueType: z
		.enum(['FIXED', 'PERCENTAGE'])
		.optional()
		.describe(
			'Defines the promotion rule reward value type. Must be provided together with reward value.',
		),
	rewardValue: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Defines the discount value. Required when catalogue predicate is provided.',
		),
	rewardType: z
		.enum(['SUBTOTAL_DISCOUNT', 'GIFT'])
		.optional()
		.describe('Defines the reward type of the promotion rule.'),
	channels: z
		.array(gid)
		.optional()
		.describe('List of channel ids to which the rule should apply to.'),
	gifts: z
		.array(gid)
		.optional()
		.describe('Product variant IDs available as a gift to choose.'),
});
const promotionCreateInputInput = z.strictObject({
	description: open.optional().describe('Promotion description.'),
	startDate: moment
		.optional()
		.describe('The start date of the promotion in ISO 8601 format.'),
	endDate: moment
		.nullable()
		.optional()
		.describe('The end date of the promotion in ISO 8601 format.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this promotion. Needs Saleor 3.23 or newer.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	name: z.string().describe('Promotion name.'),
	type: z
		.enum(['CATALOGUE', 'ORDER'])
		.describe(
			'Defines the promotion type. Implicate the required promotion rules predicate type and whether the promotion rules will give the catalogue or order discount.',
		),
	rules: z
		.array(promotionRuleInputInput)
		.optional()
		.describe('List of promotion rules.'),
});
const promotionUpdateInputInput = z.strictObject({
	description: open.optional().describe('Promotion description.'),
	startDate: moment
		.optional()
		.describe('The start date of the promotion in ISO 8601 format.'),
	endDate: moment
		.nullable()
		.optional()
		.describe('The end date of the promotion in ISO 8601 format.'),
	externalReference: z
		.string()
		.optional()
		.describe('External ID of this promotion. Needs Saleor 3.23 or newer.'),
	metadata: z
		.array(metadataInputInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	privateMetadata: z
		.array(metadataInputInput)
		.optional()
		.describe('Private metadata. The keys given are set, the others stay.'),
	name: z.string().optional().describe('Promotion name.'),
});
const promotionRuleCreateInputInput = z.strictObject({
	name: z.string().optional().describe('Promotion rule name.'),
	description: open.optional().describe('Promotion rule description.'),
	cataloguePredicate: cataloguePredicateInputInput
		.optional()
		.describe(
			'Which products it is for, as conditions such as {"productPredicate":{"ids":["UHJvZHVjdDo3Mg=="]}}.',
		),
	orderPredicate: orderPredicateInputInput
		.optional()
		.describe(
			'Defines the conditions on the checkout/draft order level that must be met for the reward to be applied.',
		),
	rewardValueType: z
		.enum(['FIXED', 'PERCENTAGE'])
		.optional()
		.describe(
			'Defines the promotion rule reward value type. Must be provided together with reward value.',
		),
	rewardValue: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Defines the discount value. Required when catalogue predicate is provided.',
		),
	rewardType: z
		.enum(['SUBTOTAL_DISCOUNT', 'GIFT'])
		.optional()
		.describe('Defines the reward type of the promotion rule.'),
	channels: z
		.array(gid)
		.optional()
		.describe('List of channel ids to which the rule should apply to.'),
	gifts: z
		.array(gid)
		.optional()
		.describe('Product variant IDs available as a gift to choose.'),
	promotion: gid
		.optional()
		.describe(
			'The ID of the promotion that rule belongs to. Required unless promotionExternalReference is provided.',
		),
	promotionExternalReference: z
		.string()
		.optional()
		.describe(
			'External ID of the promotion that rule belongs to. Needs Saleor 3.23 or newer.',
		),
});
const promotionRuleUpdateInputInput = z.strictObject({
	name: z.string().optional().describe('Promotion rule name.'),
	description: open.optional().describe('Promotion rule description.'),
	cataloguePredicate: cataloguePredicateInputInput
		.optional()
		.describe(
			'Which products it is for, as conditions such as {"productPredicate":{"ids":["UHJvZHVjdDo3Mg=="]}}. This replaces the whole condition.',
		),
	orderPredicate: orderPredicateInputInput
		.optional()
		.describe(
			'Defines the conditions on the checkout/draft order level that must be met for the reward to be applied.',
		),
	rewardValueType: z
		.enum(['FIXED', 'PERCENTAGE'])
		.optional()
		.describe(
			'Defines the promotion rule reward value type. Must be provided together with reward value.',
		),
	rewardValue: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Defines the discount value. Required when catalogue predicate is provided.',
		),
	rewardType: z
		.enum(['SUBTOTAL_DISCOUNT', 'GIFT'])
		.optional()
		.describe('Defines the reward type of the promotion rule.'),
	addChannels: z.array(gid).optional().describe('List of channel ids to add.'),
	removeChannels: z
		.array(gid)
		.optional()
		.describe('List of channel ids to remove.'),
	addGifts: z
		.array(gid)
		.optional()
		.describe('List of variant IDs available as a gift to add.'),
	removeGifts: z
		.array(gid)
		.optional()
		.describe('List of variant IDs available as a gift to remove.'),
});
const shippingZoneFilterInputInput = z.strictObject({
	search: z.string().optional(),
	channels: z.array(gid).optional(),
});
const shippingZoneCreateInputInput = z.strictObject({
	name: z.string().describe("Shipping zone's name. Visible only to the staff."),
	description: z
		.string()
		.optional()
		.describe('Description of the shipping zone.'),
	countries: z
		.array(country)
		.describe('The codes of the countries, such as NL.'),
	default: z
		.boolean()
		.optional()
		.describe(
			'Default shipping zone will be used for countries not covered by other zones.',
		),
	addWarehouses: z
		.array(gid)
		.optional()
		.describe('List of warehouses to assign to a shipping zone.'),
	addChannels: z
		.array(gid)
		.optional()
		.describe('List of channels to assign to the shipping zone.'),
});
const shippingZoneUpdateInputInput = z.strictObject({
	name: z
		.string()
		.optional()
		.describe("Shipping zone's name. Visible only to the staff."),
	description: z
		.string()
		.optional()
		.describe('Description of the shipping zone.'),
	countries: z
		.array(country)
		.optional()
		.describe(
			'The codes of all countries of the zone, such as NL. This replaces the list.',
		),
	default: z
		.boolean()
		.describe(
			'Whether this is the zone for all countries no other zone has. Give what shippingZones.get shows to keep it.',
		),
	addWarehouses: z
		.array(gid)
		.optional()
		.describe('List of warehouses to assign to a shipping zone.'),
	addChannels: z
		.array(gid)
		.optional()
		.describe('List of channels to assign to the shipping zone.'),
	removeWarehouses: z
		.array(gid)
		.optional()
		.describe('List of warehouses to unassign from a shipping zone.'),
	removeChannels: z
		.array(gid)
		.optional()
		.describe('List of channels to unassign from the shipping zone.'),
});
const shippingPostalCodeRulesCreateInputRangeInput = z.strictObject({
	start: z.string().describe('Start range of the postal code.'),
	end: z.string().optional().describe('End range of the postal code.'),
});
const shippingPriceInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the shipping method.'),
	description: jsonText.optional().describe('Shipping method description.'),
	minimumOrderWeight: weight
		.nullable()
		.optional()
		.describe('Minimum order weight to use this shipping method.'),
	maximumOrderWeight: weight
		.nullable()
		.optional()
		.describe('Maximum order weight to use this shipping method.'),
	maximumDeliveryDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Maximum number of days for delivery.'),
	minimumDeliveryDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Minimal number of days for delivery.'),
	type: z
		.enum(['PRICE', 'WEIGHT'])
		.optional()
		.describe('Shipping type: price or weight based.'),
	shippingZone: gid
		.optional()
		.describe('Shipping zone this method belongs to.'),
	addPostalCodeRules: z
		.array(shippingPostalCodeRulesCreateInputRangeInput)
		.optional()
		.describe('Postal code rules to add.'),
	deletePostalCodeRules: z
		.array(gid)
		.optional()
		.describe('Postal code rules to delete.'),
	inclusionType: z
		.enum(['INCLUDE', 'EXCLUDE'])
		.optional()
		.describe('Inclusion type for currently assigned postal code rules.'),
	taxClass: gid
		.nullable()
		.optional()
		.describe(
			'ID of a tax class to assign to this shipping method. If not provided, the default tax class will be used.',
		),
});
const shippingMethodChannelListingAddInputInput = z.strictObject({
	channelId: gid.describe('The id of the channel, from channels.list.'),
	price: z
		.number()
		.min(0)
		.optional()
		.describe('Shipping price of the shipping method in this channel.'),
	minimumOrderPrice: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe('Minimum order price to use this shipping method.'),
	maximumOrderPrice: z
		.number()
		.min(0)
		.nullable()
		.optional()
		.describe('Maximum order price to use this shipping method.'),
});
const shippingMethodChannelListingInputInput = z.strictObject({
	addChannels: z
		.array(shippingMethodChannelListingAddInputInput)
		.optional()
		.describe(
			'List of channels to which the shipping method should be assigned.',
		),
	removeChannels: z
		.array(gid)
		.optional()
		.describe(
			'List of channels from which the shipping method should be unassigned.',
		),
});
const shippingPriceExcludeProductsInputInput = z.strictObject({
	products: z.array(gid).describe('List of products which will be excluded.'),
});
const taxClassSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort tax classes.'),
	field: z.enum(['NAME']).describe('Sort tax classes by the selected field.'),
});
const taxClassFilterInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	countries: z.array(country).optional(),
});
const countryRateInputInput = z.strictObject({
	countryCode: country.describe('Country in which this rate applies.'),
	rate: z.number().describe('The rate in percent, such as 21.'),
});
const taxClassCreateInputInput = z.strictObject({
	name: z.string().describe('Name of the tax class.'),
	createCountryRates: z
		.array(countryRateInputInput)
		.optional()
		.describe(
			'List of country-specific tax rates to create for this tax class.',
		),
});
const countryRateUpdateInputInput = z.strictObject({
	countryCode: country.describe('Country in which this rate applies.'),
	rate: z
		.number()
		.nullable()
		.describe('The rate in percent, such as 21. null removes it.'),
});
const taxClassUpdateInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the tax class.'),
	updateCountryRates: z
		.array(countryRateUpdateInputInput)
		.optional()
		.describe(
			'List of country-specific tax rates to create or update for this tax class.',
		),
});
const taxClassRateInputInput = z.strictObject({
	taxClassId: gid
		.optional()
		.describe(
			'The id of the tax class. Leave it out for the default rate of the country.',
		),
	rate: z
		.number()
		.nullable()
		.describe('The rate in percent, such as 21. null removes it.'),
});
const taxConfigurationFilterInputInput = z.strictObject({
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
});
const taxConfigurationPerCountryInputInput = z.strictObject({
	countryCode: country.describe('Country in which this configuration applies.'),
	chargeTaxes: z
		.boolean()
		.describe('Determines whether taxes are charged in this country.'),
	taxCalculationStrategy: z
		.enum(['FLAT_RATES', 'TAX_APP'])
		.optional()
		.describe(
			"A country-specific strategy to use for tax calculation. Taxes can be calculated either using user-defined flat rates or with a tax app. If not provided, use the value from the channel's tax configuration.",
		),
	displayGrossPrices: z
		.boolean()
		.describe(
			'Determines whether displayed prices should include taxes for this country.',
		),
	taxAppId: z
		.string()
		.optional()
		.describe(
			"The tax app App.identifier that will be used to calculate the taxes for the given channel and country. If not provided, use the value from the channel's tax configuration.",
		),
	useWeightedTaxForShipping: z
		.boolean()
		.optional()
		.describe(
			'Determines whether to use weighted tax for shipping. When set to true, the tax rate for shipping will be calculated based on the weighted average of tax rates from the order or checkout lines. Default value is False.Can be used only with taxCalculationStrategy set to FLAT_RATES.',
		),
});
const taxConfigurationUpdateInputInput = z.strictObject({
	chargeTaxes: z
		.boolean()
		.optional()
		.describe('Determines whether taxes are charged in the given channel.'),
	taxCalculationStrategy: z
		.enum(['FLAT_RATES', 'TAX_APP'])
		.optional()
		.describe(
			'The default strategy to use for tax calculation in the given channel. Taxes can be calculated either using user-defined flat rates or with a tax app. Empty value means that no method is selected and taxes are not calculated.',
		),
	displayGrossPrices: z
		.boolean()
		.optional()
		.describe('Determines whether displayed prices should include taxes.'),
	pricesEnteredWithTax: z
		.boolean()
		.optional()
		.describe('Determines whether prices are entered with the tax included.'),
	updateCountriesConfiguration: z
		.array(taxConfigurationPerCountryInputInput)
		.optional()
		.describe(
			'List of tax country configurations to create or update (identified by a country code).',
		),
	useWeightedTaxForShipping: z
		.boolean()
		.optional()
		.describe(
			'Determines whether to use weighted tax for shipping. When set to true, the tax rate for shipping will be calculated based on the weighted average of tax rates from the order or checkout lines. Default value is False.Can be used only with taxCalculationStrategy set to FLAT_RATES.',
		),
	taxAppId: z
		.string()
		.optional()
		.describe(
			"The tax app App.identifier that will be used to calculate the taxes for the given channel. Empty value for TAX_APP set as taxCalculationStrategy means that Saleor will iterate over all installed tax apps. If multiple tax apps exist with provided tax app id use the App with newest created date. It's possible to set plugin by using prefix plugin: with PLUGIN_ID e.g.",
		),
});
const pageSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort pages.'),
	field: z
		.enum([
			'TITLE',
			'SLUG',
			'VISIBILITY',
			'CREATION_DATE',
			'PUBLICATION_DATE',
			'PUBLISHED_AT',
			'CREATED_AT',
			'RANK',
		])
		.describe('Sort pages by the selected field.'),
});
const pageWhereInputInput = z.strictObject({
	metadata: metadataFilterInputInput
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	ids: z.array(gid).min(1).optional(),
	slug: stringFilterInputInput.optional().describe('Filter by page slug.'),
	pageType: globalIdfilterInputInput
		.optional()
		.describe('Filter by page type.'),
	attributes: z
		.array(assignedAttributeWhereInputInput)
		.optional()
		.describe('Filter by attributes associated with the page.'),
	AND: z
		.array(open)
		.optional()
		.describe('List of conditions that must be met.'),
	OR: z
		.array(open)
		.optional()
		.describe('A list of conditions of which at least one must be met.'),
});
const pageCreateInputInput = z.strictObject({
	slug: z.string().optional().describe('Page internal name.'),
	title: z.string().describe('Page title.'),
	content: jsonText
		.optional()
		.describe(
			'The content as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe('List of attributes.'),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
	pageType: gid.describe('ID of the page type that page belongs to.'),
});
const pageInputInput = z.strictObject({
	slug: z.string().optional().describe('Page internal name.'),
	title: z.string().optional().describe('Page title.'),
	content: jsonText
		.optional()
		.describe(
			'The content as EditorJS JSON text, such as {"blocks":[{"type":"paragraph","data":{"text":"Soft linen."}}]}.',
		),
	attributes: z
		.array(attributeValueInputInput)
		.optional()
		.describe('List of attributes.'),
	seo: seoInputInput
		.optional()
		.describe('The title and description for search engines.'),
});
const pageTypeSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort page types.'),
	field: z
		.enum(['NAME', 'SLUG'])
		.describe('Sort page types by the selected field.'),
});
const pageTypeFilterInputInput = z.strictObject({
	search: z.string().optional(),
	slugs: z.array(z.string()).optional(),
});
const pageTypeCreateInputInput = z.strictObject({
	name: z.string().describe('Name of the page type.'),
	slug: z.string().optional().describe('Page type slug.'),
	addAttributes: z
		.array(gid)
		.optional()
		.describe('List of attribute IDs to be assigned to the page type.'),
});
const pageTypeUpdateInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the page type.'),
	slug: z.string().optional().describe('Page type slug.'),
	addAttributes: z
		.array(gid)
		.optional()
		.describe('List of attribute IDs to be assigned to the page type.'),
	removeAttributes: z
		.array(gid)
		.optional()
		.describe('List of attribute IDs to be unassigned from the page type.'),
});
const menuSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort menus.'),
	field: z
		.enum(['NAME', 'ITEMS_COUNT'])
		.describe('Sort menus by the selected field.'),
});
const menuFilterInputInput = z.strictObject({
	search: z.string().optional(),
	slug: z.array(z.string()).optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
	slugs: z.array(z.string()).optional(),
});
const menuItemInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the menu item.'),
	url: z
		.string()
		.nullable()
		.optional()
		.describe('The address it links to. null leaves it without a link.'),
	category: gid.optional().describe('Category to which item points.'),
	collection: gid.optional().describe('Collection to which item points.'),
	page: gid.optional().describe('Page to which item points.'),
});
const menuCreateInputInput = z.strictObject({
	name: z.string().describe('Name of the menu.'),
	slug: z
		.string()
		.optional()
		.describe('Slug of the menu. Will be generated if not provided.'),
	items: z.array(menuItemInputInput).optional().describe('List of menu items.'),
});
const menuInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the menu.'),
	slug: z.string().optional().describe('Slug of the menu.'),
});
const menuItemSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort menu items.'),
	field: z.enum(['NAME']).describe('Sort menu items by the selected field.'),
});
const menuItemFilterInputInput = z.strictObject({
	search: z.string().optional(),
	metadata: z
		.array(metadataFilterInput)
		.optional()
		.describe(
			'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
		),
});
const menuItemCreateInputInput = z.strictObject({
	name: z.string().describe('Name of the menu item.'),
	url: z.string().optional().describe('URL of the pointed item.'),
	category: gid.optional().describe('Category to which item points.'),
	collection: gid.optional().describe('Collection to which item points.'),
	page: gid.optional().describe('Page to which item points.'),
	menu: gid.describe('Menu to which item belongs.'),
	parent: gid
		.optional()
		.describe('ID of the parent menu. If empty, menu will be top level menu.'),
});
const menuItemMoveInputInput = z.strictObject({
	itemId: gid.describe('The menu item ID to move.'),
	parentId: gid
		.optional()
		.describe('ID of the parent menu. If empty, menu will be top level menu.'),
	sortOrder: z
		.number()
		.int()
		.optional()
		.describe('How many places to move it: 1 is one down, -1 is one up.'),
});
const translationInputInput = z.strictObject({
	slug: z.string().nullable().optional(),
	seoTitle: z.string().nullable().optional(),
	seoDescription: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	description: jsonText
		.nullable()
		.optional()
		.describe(
			'Translated description. Rich text format. For reference see https://editorjs.io/.',
		),
	fullDescription: jsonText
		.nullable()
		.optional()
		.describe(
			'Translated full description. Only supported for categories and collections; product translation mutations reject this field. Pass null to clear it. Omit to preserve the current value on update. Rich text format. For reference see https://editorjs.io/. Needs Saleor 3.23 or newer.',
		),
});
const nameTranslationInputInput = z.strictObject({
	name: z.string().nullable().optional(),
});
const productMediaTranslationInputInput = z.strictObject({
	alt: z
		.string()
		.nullable()
		.optional()
		.describe('Translated product media alt text.'),
});
const attributeValueTranslationInputInput = z.strictObject({
	name: z.string().nullable().optional(),
	richText: jsonText
		.nullable()
		.optional()
		.describe(
			'Translated text. Rich text format. For reference see https://editorjs.io/.',
		),
	plainText: z.string().nullable().optional().describe('Translated text.'),
});
const pageTranslationInputInput = z.strictObject({
	slug: z.string().nullable().optional(),
	seoTitle: z.string().nullable().optional(),
	seoDescription: z.string().nullable().optional(),
	title: z.string().nullable().optional(),
	content: jsonText
		.nullable()
		.optional()
		.describe(
			'Translated page content. Rich text format. For reference see https://editorjs.io/.',
		),
});
const shippingPriceTranslationInputInput = z.strictObject({
	name: z.string().nullable().optional(),
	description: jsonText
		.nullable()
		.optional()
		.describe(
			'Translated shipping method description. Rich text format. For reference see https://editorjs.io/.',
		),
});
const promotionTranslationInputInput = z.strictObject({
	name: z.string().nullable().optional(),
	description: open
		.nullable()
		.optional()
		.describe(
			'Translated promotion description. Rich text format. For reference see https://editorjs.io/.',
		),
});
const promotionRuleTranslationInputInput = z.strictObject({
	name: z.string().nullable().optional(),
	description: open
		.nullable()
		.optional()
		.describe(
			'Translated promotion description. Rich text format. For reference see https://editorjs.io/.',
		),
});
const shopSettingsTranslationInputInput = z.strictObject({
	headerText: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
});
const productBulkTranslateInputInput = z.strictObject({
	id: gid.optional().describe('Product ID.'),
	externalReference: z
		.string()
		.optional()
		.describe('External reference of an product.'),
	languageCode: language.describe(
		'The language code of Saleor, such as NL, EN_US or PT_BR.',
	),
	translationFields: translationInputInput.describe('Translation fields.'),
});
const productVariantBulkTranslateInputInput = z.strictObject({
	id: gid.optional().describe('Product variant ID.'),
	externalReference: z
		.string()
		.optional()
		.describe('External reference of a product variant.'),
	languageCode: language.describe(
		'The language code of Saleor, such as NL, EN_US or PT_BR.',
	),
	translationFields: nameTranslationInputInput.describe('Translation fields.'),
});
const attributeBulkTranslateInputInput = z.strictObject({
	id: gid.optional().describe('Attribute ID.'),
	externalReference: z
		.string()
		.optional()
		.describe('External reference of an attribute.'),
	languageCode: language.describe(
		'The language code of Saleor, such as NL, EN_US or PT_BR.',
	),
	translationFields: nameTranslationInputInput.describe('Translation fields.'),
});
const attributeValueBulkTranslateInputInput = z.strictObject({
	id: gid.optional().describe('Attribute value ID.'),
	externalReference: z
		.string()
		.optional()
		.describe('External reference of an attribute value.'),
	languageCode: language.describe(
		'The language code of Saleor, such as NL, EN_US or PT_BR.',
	),
	translationFields: attributeValueTranslationInputInput.describe(
		'Translation fields.',
	),
});
const eventDeliverySortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort deliveries.'),
	field: z
		.enum(['CREATED_AT'])
		.describe('Sort deliveries by the selected field.'),
});
const eventDeliveryFilterInputInput = z.strictObject({
	status: z.enum(['PENDING', 'SUCCESS', 'FAILED']).optional(),
	eventType: z
		.enum([
			'ANY_EVENTS',
			'ACCOUNT_CONFIRMATION_REQUESTED',
			'ACCOUNT_CHANGE_EMAIL_REQUESTED',
			'ACCOUNT_EMAIL_CHANGED',
			'ACCOUNT_SET_PASSWORD_REQUESTED',
			'ACCOUNT_CONFIRMED',
			'ACCOUNT_DELETE_REQUESTED',
			'ACCOUNT_DELETED',
			'ADDRESS_CREATED',
			'ADDRESS_UPDATED',
			'ADDRESS_DELETED',
			'APP_INSTALLED',
			'APP_UPDATED',
			'APP_DELETED',
			'APP_STATUS_CHANGED',
			'ATTRIBUTE_CREATED',
			'ATTRIBUTE_UPDATED',
			'ATTRIBUTE_DELETED',
			'ATTRIBUTE_VALUE_CREATED',
			'ATTRIBUTE_VALUE_UPDATED',
			'ATTRIBUTE_VALUE_DELETED',
			'CATEGORY_CREATED',
			'CATEGORY_UPDATED',
			'CATEGORY_DELETED',
			'CHANNEL_CREATED',
			'CHANNEL_UPDATED',
			'CHANNEL_DELETED',
			'CHANNEL_STATUS_CHANGED',
			'CHANNEL_METADATA_UPDATED',
			'GIFT_CARD_CREATED',
			'GIFT_CARD_UPDATED',
			'GIFT_CARD_DELETED',
			'GIFT_CARD_SENT',
			'GIFT_CARD_STATUS_CHANGED',
			'GIFT_CARD_METADATA_UPDATED',
			'MENU_CREATED',
			'MENU_UPDATED',
			'MENU_DELETED',
			'MENU_ITEM_CREATED',
			'MENU_ITEM_UPDATED',
			'MENU_ITEM_DELETED',
			'ORDER_CREATED',
			'ORDER_CONFIRMED',
			'ORDER_PAID',
			'ORDER_FULLY_PAID',
			'ORDER_REFUNDED',
			'ORDER_FULLY_REFUNDED',
			'ORDER_UPDATED',
			'ORDER_CANCELLED',
			'ORDER_EXPIRED',
			'ORDER_FULFILLED',
			'ORDER_METADATA_UPDATED',
			'ORDER_BULK_CREATED',
			'FULFILLMENT_CREATED',
			'FULFILLMENT_CANCELED',
			'FULFILLMENT_APPROVED',
			'FULFILLMENT_METADATA_UPDATED',
			'FULFILLMENT_TRACKING_NUMBER_UPDATED',
			'DRAFT_ORDER_CREATED',
			'DRAFT_ORDER_UPDATED',
			'DRAFT_ORDER_DELETED',
			'SALE_CREATED',
			'SALE_UPDATED',
			'SALE_DELETED',
			'SALE_TOGGLE',
			'PROMOTION_CREATED',
			'PROMOTION_UPDATED',
			'PROMOTION_DELETED',
			'PROMOTION_STARTED',
			'PROMOTION_ENDED',
			'PROMOTION_RULE_CREATED',
			'PROMOTION_RULE_UPDATED',
			'PROMOTION_RULE_DELETED',
			'INVOICE_REQUESTED',
			'INVOICE_DELETED',
			'INVOICE_SENT',
			'CUSTOMER_CREATED',
			'CUSTOMER_UPDATED',
			'CUSTOMER_DELETED',
			'CUSTOMER_METADATA_UPDATED',
			'CUSTOMER_TYPE_CREATED',
			'CUSTOMER_TYPE_UPDATED',
			'CUSTOMER_TYPE_DELETED',
			'COLLECTION_CREATED',
			'COLLECTION_UPDATED',
			'COLLECTION_DELETED',
			'COLLECTION_METADATA_UPDATED',
			'PRODUCT_CREATED',
			'PRODUCT_UPDATED',
			'PRODUCT_DELETED',
			'PRODUCT_METADATA_UPDATED',
			'PRODUCT_EXPORT_COMPLETED',
			'PRODUCT_TYPE_CREATED',
			'PRODUCT_TYPE_UPDATED',
			'PRODUCT_TYPE_DELETED',
			'PRODUCT_MEDIA_CREATED',
			'PRODUCT_MEDIA_UPDATED',
			'PRODUCT_MEDIA_DELETED',
			'PRODUCT_VARIANT_CREATED',
			'PRODUCT_VARIANT_UPDATED',
			'PRODUCT_VARIANT_DELETED',
			'PRODUCT_VARIANT_METADATA_UPDATED',
			'PRODUCT_VARIANT_OUT_OF_STOCK',
			'PRODUCT_VARIANT_BACK_IN_STOCK',
			'PRODUCT_VARIANT_STOCK_UPDATED',
			'PRODUCT_VARIANT_OUT_OF_STOCK_IN_CHANNEL',
			'PRODUCT_VARIANT_BACK_IN_STOCK_IN_CHANNEL',
			'PRODUCT_VARIANT_OUT_OF_STOCK_FOR_CLICK_AND_COLLECT',
			'PRODUCT_VARIANT_BACK_IN_STOCK_FOR_CLICK_AND_COLLECT',
			'PRODUCT_VARIANT_DISCOUNTED_PRICE_UPDATED',
			'CHECKOUT_CREATED',
			'CHECKOUT_UPDATED',
			'CHECKOUT_FULLY_AUTHORIZED',
			'CHECKOUT_FULLY_PAID',
			'CHECKOUT_METADATA_UPDATED',
			'NOTIFY_USER',
			'PAGE_CREATED',
			'PAGE_UPDATED',
			'PAGE_DELETED',
			'PAGE_TYPE_CREATED',
			'PAGE_TYPE_UPDATED',
			'PAGE_TYPE_DELETED',
			'PERMISSION_GROUP_CREATED',
			'PERMISSION_GROUP_UPDATED',
			'PERMISSION_GROUP_DELETED',
			'SHIPPING_PRICE_CREATED',
			'SHIPPING_PRICE_UPDATED',
			'SHIPPING_PRICE_DELETED',
			'SHIPPING_ZONE_CREATED',
			'SHIPPING_ZONE_UPDATED',
			'SHIPPING_ZONE_DELETED',
			'SHIPPING_ZONE_METADATA_UPDATED',
			'STAFF_CREATED',
			'STAFF_UPDATED',
			'STAFF_DELETED',
			'STAFF_SET_PASSWORD_REQUESTED',
			'TRANSACTION_ITEM_METADATA_UPDATED',
			'TRANSLATION_CREATED',
			'TRANSLATION_UPDATED',
			'WAREHOUSE_CREATED',
			'WAREHOUSE_UPDATED',
			'WAREHOUSE_DELETED',
			'WAREHOUSE_METADATA_UPDATED',
			'VOUCHER_CREATED',
			'VOUCHER_UPDATED',
			'VOUCHER_DELETED',
			'VOUCHER_CODES_CREATED',
			'VOUCHER_CODES_DELETED',
			'VOUCHER_METADATA_UPDATED',
			'OBSERVABILITY',
			'THUMBNAIL_CREATED',
			'SHOP_METADATA_UPDATED',
			'PAYMENT_LIST_GATEWAYS',
			'PAYMENT_AUTHORIZE',
			'PAYMENT_CAPTURE',
			'PAYMENT_REFUND',
			'PAYMENT_VOID',
			'PAYMENT_CONFIRM',
			'PAYMENT_PROCESS',
			'CHECKOUT_CALCULATE_TAXES',
			'ORDER_CALCULATE_TAXES',
			'TRANSACTION_CHARGE_REQUESTED',
			'TRANSACTION_REFUND_REQUESTED',
			'TRANSACTION_CANCELATION_REQUESTED',
			'SHIPPING_LIST_METHODS_FOR_CHECKOUT',
			'CHECKOUT_FILTER_SHIPPING_METHODS',
			'ORDER_FILTER_SHIPPING_METHODS',
			'PAYMENT_GATEWAY_INITIALIZE_SESSION',
			'TRANSACTION_INITIALIZE_SESSION',
			'TRANSACTION_PROCESS_SESSION',
			'LIST_STORED_PAYMENT_METHODS',
			'STORED_PAYMENT_METHOD_DELETE_REQUESTED',
			'PAYMENT_GATEWAY_INITIALIZE_TOKENIZATION_SESSION',
			'PAYMENT_METHOD_INITIALIZE_TOKENIZATION_SESSION',
			'PAYMENT_METHOD_PROCESS_TOKENIZATION_SESSION',
		])
		.optional(),
});
const webhookCreateInputInput = z.strictObject({
	name: z.string().describe('The name of the webhook.'),
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier of the webhook, set by the app. Unique per app. Maximum length is 256 characters. Needs Saleor 3.23 or newer.',
		),
	targetUrl: z.string().describe('The url to receive the payload.'),
	asyncEvents: z
		.array(eventName)
		.optional()
		.describe('The events to send, such as ORDER_CREATED.'),
	syncEvents: z
		.array(eventName)
		.optional()
		.describe(
			'Events where Saleor waits for the answer, such as ORDER_CALCULATE_TAXES. Checkouts wait for it too.',
		),
	app: gid
		.optional()
		.describe('The id of the app it belongs to. This app when left out.'),
	isActive: z
		.boolean()
		.optional()
		.describe('Determine if webhook will be set active or not.'),
	secretKey: z
		.string()
		.optional()
		.describe(
			'The secret Saleor signs deliveries with. This plugin needs it to receive them: save the same value as webhook_signature. Saleor calls this way of signing deprecated.',
		),
	query: z
		.string()
		.optional()
		.describe(
			'The GraphQL subscription that says what Saleor sends, such as subscription { event { ... on OrderCreated { order { id } } } }.',
		),
	customHeaders: jsonText
		.optional()
		.describe(
			'Headers to send along, as JSON text such as {"X-Shop":"main"}. The names start with X- or are Authorization.',
		),
	payloadGeneration: z
		.enum(['DEFERRED', 'IMMEDIATE'])
		.optional()
		.describe(
			'Determines when the subscription payload is built for asynchronous events that defer payload generation. Defaults to DEFERRED. Ignored for webhooks without a subscription query, for synchronous events and for events that do not defer their payload. Needs Saleor 3.23 or newer.',
		),
});
const webhookUpdateInputInput = z.strictObject({
	name: z.string().optional().describe('The new name of the webhook.'),
	identifier: z
		.string()
		.optional()
		.describe(
			'The unique identifier of the webhook, set by the app. Unique per app. Maximum length is 256 characters. Pass a blank value to clear it. Needs Saleor 3.23 or newer.',
		),
	targetUrl: z.string().optional().describe('The url to receive the payload.'),
	asyncEvents: z
		.array(eventName)
		.optional()
		.describe(
			'All events to send, such as ORDER_CREATED. Give syncEvents too when it has any.',
		),
	syncEvents: z
		.array(eventName)
		.optional()
		.describe(
			'Events where Saleor waits for the answer. Give asyncEvents too when it has any.',
		),
	app: gid.optional().describe('ID of the app to which webhook belongs.'),
	isActive: z
		.boolean()
		.optional()
		.describe('Determine if webhook will be set active or not.'),
	secretKey: z
		.string()
		.optional()
		.describe(
			'A new secret to sign deliveries with. Save the same value as webhook_signature.',
		),
	query: z
		.string()
		.optional()
		.describe('The GraphQL subscription that says what Saleor sends.'),
	customHeaders: jsonText
		.optional()
		.describe(
			'Headers to send along, as JSON text such as {"X-Shop":"main"}. This replaces all of them.',
		),
	payloadGeneration: z
		.enum(['DEFERRED', 'IMMEDIATE'])
		.optional()
		.describe(
			'Determines when the subscription payload is built for asynchronous events that defer payload generation. Omit to keep the current value, null resets it to DEFERRED. Ignored for webhooks without a subscription query, for synchronous events and for events that do not defer their payload. A change applies to events triggered after the update.',
		),
});
const appFilterInputInput = z.strictObject({
	search: z.string().optional(),
	isActive: z.boolean().optional(),
	type: z.enum(['LOCAL', 'THIRDPARTY']).optional(),
});
const appSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort apps.'),
	field: z
		.enum(['NAME', 'CREATION_DATE'])
		.describe('Sort apps by the selected field.'),
});
const appExtensionFilterInputInput = z.strictObject({
	mountName: z
		.array(z.string())
		.optional()
		.describe('Plain-text mount name (case insensitive).'),
	targetName: z
		.string()
		.optional()
		.describe('Plain-text target name (case insensitive).'),
});
const appInputInput = z.strictObject({
	name: z.string().optional().describe('Name of the app.'),
	permissions: z
		.array(
			z.enum([
				'MANAGE_USERS',
				'MANAGE_STAFF',
				'IMPERSONATE_USER',
				'MANAGE_APPS',
				'MANAGE_OBSERVABILITY',
				'MANAGE_CHECKOUTS',
				'HANDLE_CHECKOUTS',
				'HANDLE_TAXES',
				'MANAGE_TAXES',
				'MANAGE_CHANNELS',
				'MANAGE_CUSTOMER_TYPES_AND_ATTRIBUTES',
				'MANAGE_DISCOUNTS',
				'MANAGE_GIFT_CARD',
				'MANAGE_MENUS',
				'MANAGE_ORDERS',
				'MANAGE_ORDERS_IMPORT',
				'MANAGE_PAGES',
				'MANAGE_PAGE_TYPES_AND_ATTRIBUTES',
				'HANDLE_PAYMENTS',
				'MANAGE_PLUGINS',
				'MANAGE_PRODUCTS',
				'MANAGE_PRODUCT_TYPES_AND_ATTRIBUTES',
				'MANAGE_SHIPPING',
				'MANAGE_SETTINGS',
				'MANAGE_TRANSLATIONS',
			]),
		)
		.optional()
		.describe('All permissions the app has. This replaces the list.'),
});
const appProblemCreateInputInput = z.strictObject({
	message: z
		.string()
		.describe(
			"The problem message to display. Must be at least 3 characters. Messages longer than 2048 characters will be truncated to 2048 characters with '...' suffix.",
		),
	key: z
		.string()
		.describe(
			'Key identifying the type of problem. App can add multiple problems under the same key, to merge them together or delete them in batch. Must be between 3 and 128 characters.',
		),
	criticalThreshold: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'If set, the problem becomes critical when count reaches this value. If sent again with higher value than already counted, problem can be de-escalated.',
		),
	aggregationPeriod: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Time window in minutes for aggregating problems with the same key. Defaults to 60. If 0, a new problem is always created.',
		),
});
const appProblemDismissByAppInputInput = z.strictObject({
	ids: z
		.array(gid)
		.min(1)
		.optional()
		.describe(
			'List of problem IDs to dismiss. Cannot be combined with keys. Max 100.',
		),
	keys: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'List of problem keys to dismiss. Cannot be combined with ids. Max 100.',
		),
});
const appProblemDismissInputInput = z.strictObject({
	byApp: appProblemDismissByAppInputInput
		.optional()
		.describe('For app callers only - dismiss own problems.'),
});
const pluginStatusInChannelsInputInput = z.strictObject({
	active: z.boolean(),
	channels: z.array(gid),
});
const pluginFilterInputInput = z.strictObject({
	statusInChannels: pluginStatusInChannelsInputInput.optional(),
	search: z.string().optional(),
	type: z.enum(['PER_CHANNEL', 'GLOBAL']).optional(),
});
const pluginSortingInputInput = z.strictObject({
	direction: z
		.enum(['ASC', 'DESC'])
		.describe('Specifies the direction in which to sort plugins.'),
	field: z
		.enum(['NAME', 'IS_ACTIVE'])
		.describe('Sort plugins by the selected field.'),
});
const configurationItemInputInput = z.strictObject({
	name: z.string().describe('Name of the field to update.'),
	value: z.string().optional().describe('Value of the given field to update.'),
});
const pluginUpdateInputInput = z.strictObject({
	active: z
		.boolean()
		.optional()
		.describe('Indicates whether the plugin should be enabled.'),
	configuration: z
		.array(configurationItemInputInput)
		.optional()
		.describe(
			'The settings to change, by the names plugins.get shows. A value is text, also for yes and no: "true" or "false".',
		),
});
const staffNotificationRecipientInputInput = z.strictObject({
	user: gid
		.optional()
		.describe('The ID of the user subscribed to email notifications..'),
	email: z
		.string()
		.optional()
		.describe('Email address of a user subscribed to email notifications.'),
	active: z
		.boolean()
		.optional()
		.describe('Determines if a notification active.'),
});
const hookReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	isActive: flag.nullish(),
	targetUrl: text.nullish(),
	customHeaders: text.nullish(),
	subscriptionQuery: text.nullish(),
	asyncEvents: z
		.array(z.looseObject({ eventType: text.nullish(), name: text.nullish() }))
		.nullish(),
	syncEvents: z
		.array(z.looseObject({ eventType: text.nullish(), name: text.nullish() }))
		.nullish(),
	app: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
});
const metaReply = z.looseObject({ key: text.nullish(), value: text.nullish() });
const countryReply = z.looseObject({
	code: text.nullish(),
	country: text.nullish(),
});
const addrReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	companyName: text.nullish(),
	streetAddress1: text.nullish(),
	streetAddress2: text.nullish(),
	city: text.nullish(),
	cityArea: text.nullish(),
	postalCode: text.nullish(),
	country: countryReply.nullish(),
	countryArea: text.nullish(),
	phone: text.nullish(),
});
const channelReply = z.looseObject({
	id: text.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	isActive: flag.nullish(),
	currencyCode: text.nullish(),
	defaultCountry: countryReply.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const pageReply = z.looseObject({
	hasNextPage: flag.nullish(),
	endCursor: text.nullish(),
});
const plistingReply = z.looseObject({
	id: text.nullish(),
	channel: z
		.looseObject({ id: text.nullish(), slug: text.nullish() })
		.nullish(),
	isPublished: flag.nullish(),
	publishedAt: text.nullish(),
	visibleInListings: flag.nullish(),
	isAvailableForPurchase: flag.nullish(),
	availableForPurchaseAt: text.nullish(),
});
const productRowReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	externalReference: text.nullish(),
	created: text.nullish(),
	updatedAt: text.nullish(),
	category: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	productType: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	thumbnail: z.looseObject({ url: text.nullish() }).nullish(),
	channelListings: z.array(plistingReply).nullish(),
});
const weightReply = z.looseObject({
	unit: text.nullish(),
	value: count.nullish(),
});
const attrReply = z.looseObject({
	attribute: z
		.looseObject({
			id: text.nullish(),
			slug: text.nullish(),
			name: text.nullish(),
			inputType: text.nullish(),
		})
		.nullish(),
	values: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				value: text.nullish(),
				reference: text.nullish(),
				plainText: text.nullish(),
				boolean: flag.nullish(),
				date: text.nullish(),
				dateTime: text.nullish(),
				file: z
					.looseObject({ url: text.nullish(), contentType: text.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
});
const mediaReply = z.looseObject({
	id: text.nullish(),
	alt: text.nullish(),
	type: text.nullish(),
	sortOrder: count.nullish(),
	url: text.nullish(),
});
const moneyReply = z.looseObject({
	currency: text.nullish(),
	amount: count.nullish(),
});
const vlistingReply = z.looseObject({
	id: text.nullish(),
	channel: z
		.looseObject({
			id: text.nullish(),
			slug: text.nullish(),
			currencyCode: text.nullish(),
		})
		.nullish(),
	price: moneyReply.nullish(),
	costPrice: moneyReply.nullish(),
	priorPrice: moneyReply.nullish(),
	margin: count.nullish(),
});
const stockReply = z.looseObject({
	id: text.nullish(),
	quantity: count.nullish(),
	quantityAllocated: count.nullish(),
	quantityReserved: count.nullish(),
	warehouse: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
});
const variantLineReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	externalReference: text.nullish(),
	updatedAt: text.nullish(),
	trackInventory: flag.nullish(),
	product: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	channelListings: z.array(vlistingReply).nullish(),
	stocks: z.array(stockReply).nullish(),
});
const variantRowReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	externalReference: text.nullish(),
});
const ptypeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	kind: text.nullish(),
	isShippingRequired: flag.nullish(),
	weight: weightReply.nullish(),
	taxClass: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	productAttributes: z
		.array(
			z.looseObject({
				id: text.nullish(),
				slug: text.nullish(),
				name: text.nullish(),
				inputType: text.nullish(),
			}),
		)
		.nullish(),
	assignedVariantAttributes: z
		.array(
			z.looseObject({
				variantSelection: flag.nullish(),
				attribute: z
					.looseObject({
						id: text.nullish(),
						slug: text.nullish(),
						name: text.nullish(),
						inputType: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const attrRowReply = z.looseObject({
	id: text.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	inputType: text.nullish(),
	entityType: text.nullish(),
	unit: text.nullish(),
	externalReference: text.nullish(),
	withChoices: flag.nullish(),
});
const categoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	description: text.nullish(),
	seoTitle: text.nullish(),
	seoDescription: text.nullish(),
	level: count.nullish(),
	updatedAt: text.nullish(),
	parent: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
	backgroundImage: z
		.looseObject({ url: text.nullish(), alt: text.nullish() })
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const collectionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	description: text.nullish(),
	seoTitle: text.nullish(),
	seoDescription: text.nullish(),
	backgroundImage: z
		.looseObject({ url: text.nullish(), alt: text.nullish() })
		.nullish(),
	channelListings: z
		.array(
			z.looseObject({
				id: text.nullish(),
				isPublished: flag.nullish(),
				publishedAt: text.nullish(),
				channel: z
					.looseObject({ id: text.nullish(), slug: text.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const valueReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	value: text.nullish(),
	externalReference: text.nullish(),
	inputType: text.nullish(),
	reference: text.nullish(),
	plainText: text.nullish(),
	richText: text.nullish(),
	boolean: flag.nullish(),
	date: text.nullish(),
	dateTime: text.nullish(),
	file: z
		.looseObject({ url: text.nullish(), contentType: text.nullish() })
		.nullish(),
});
const warehouseReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	email: text.nullish(),
	externalReference: text.nullish(),
	isPrivate: flag.nullish(),
	clickAndCollectOption: text.nullish(),
	address: addrReply.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const taxedReply = z.looseObject({
	currency: text.nullish(),
	gross: z.looseObject({ amount: count.nullish() }).nullish(),
	net: z.looseObject({ amount: count.nullish() }).nullish(),
	tax: z.looseObject({ amount: count.nullish() }).nullish(),
});
const orderRowReply = z.looseObject({
	id: text.nullish(),
	number: text.nullish(),
	created: text.nullish(),
	updatedAt: text.nullish(),
	status: text.nullish(),
	paymentStatus: text.nullish(),
	chargeStatus: text.nullish(),
	authorizeStatus: text.nullish(),
	origin: text.nullish(),
	userEmail: text.nullish(),
	user: z.looseObject({ id: text.nullish() }).nullish(),
	channel: z
		.looseObject({ id: text.nullish(), slug: text.nullish() })
		.nullish(),
	total: taxedReply.nullish(),
	totalCharged: moneyReply.nullish(),
	totalBalance: moneyReply.nullish(),
	externalReference: text.nullish(),
});
const channelRefReply = z.looseObject({
	id: text.nullish(),
	slug: text.nullish(),
	name: text.nullish(),
	currencyCode: text.nullish(),
});
const lineReply = z.looseObject({
	id: text.nullish(),
	productName: text.nullish(),
	variantName: text.nullish(),
	productSku: text.nullish(),
	productVariantId: text.nullish(),
	quantity: count.nullish(),
	quantityFulfilled: count.nullish(),
	quantityToFulfill: count.nullish(),
	isShippingRequired: flag.nullish(),
	isGift: flag.nullish(),
	taxRate: count.nullish(),
	unitPrice: taxedReply.nullish(),
	undiscountedUnitPrice: taxedReply.nullish(),
	unitDiscount: moneyReply.nullish(),
	unitDiscountReason: text.nullish(),
	unitDiscountType: text.nullish(),
	unitDiscountValue: count.nullish(),
	totalPrice: taxedReply.nullish(),
	variant: z.looseObject({ id: text.nullish(), sku: text.nullish() }).nullish(),
});
const fulfillmentReply = z.looseObject({
	id: text.nullish(),
	fulfillmentOrder: count.nullish(),
	status: text.nullish(),
	trackingNumber: text.nullish(),
	created: text.nullish(),
	warehouse: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	lines: z
		.array(
			z.looseObject({
				id: text.nullish(),
				quantity: count.nullish(),
				orderLine: z
					.looseObject({
						id: text.nullish(),
						productName: text.nullish(),
						variantName: text.nullish(),
						productSku: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const discountReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	valueType: text.nullish(),
	value: count.nullish(),
	reason: text.nullish(),
});
const grantReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	amount: moneyReply.nullish(),
	reason: text.nullish(),
	shippingCostsIncluded: flag.nullish(),
	status: text.nullish(),
	lines: z
		.array(
			z.looseObject({
				id: text.nullish(),
				quantity: count.nullish(),
				reason: text.nullish(),
				orderLine: z
					.looseObject({ id: text.nullish(), productName: text.nullish() })
					.nullish(),
			}),
		)
		.nullish(),
	transaction: z.looseObject({ id: text.nullish() }).nullish(),
});
const invoiceReply = z.looseObject({
	id: text.nullish(),
	number: text.nullish(),
	status: text.nullish(),
	url: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	message: text.nullish(),
});
const txReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	message: text.nullish(),
	pspReference: text.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
	actions: z.array(text).nullish(),
	externalUrl: text.nullish(),
	authorizedAmount: moneyReply.nullish(),
	authorizePendingAmount: moneyReply.nullish(),
	chargedAmount: moneyReply.nullish(),
	chargePendingAmount: moneyReply.nullish(),
	refundedAmount: moneyReply.nullish(),
	refundPendingAmount: moneyReply.nullish(),
	canceledAmount: moneyReply.nullish(),
	cancelPendingAmount: moneyReply.nullish(),
});
const orderEventReply = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	type: text.nullish(),
	message: text.nullish(),
	email: text.nullish(),
	emailType: text.nullish(),
	amount: count.nullish(),
	quantity: count.nullish(),
	orderNumber: text.nullish(),
	invoiceNumber: text.nullish(),
	transactionReference: text.nullish(),
	user: z.looseObject({ id: text.nullish(), email: text.nullish() }).nullish(),
	app: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
});
const orderRefReply = z.looseObject({
	id: text.nullish(),
	number: text.nullish(),
	status: text.nullish(),
	paymentStatus: text.nullish(),
	total: taxedReply.nullish(),
	totalBalance: moneyReply.nullish(),
});
const txEventReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	type: text.nullish(),
	pspReference: text.nullish(),
	message: text.nullish(),
	externalUrl: text.nullish(),
	amount: moneyReply.nullish(),
});
const checkoutRowReply = z.looseObject({
	id: text.nullish(),
	created: text.nullish(),
	updatedAt: text.nullish(),
	email: text.nullish(),
	user: z.looseObject({ id: text.nullish() }).nullish(),
	channel: z
		.looseObject({ id: text.nullish(), slug: text.nullish() })
		.nullish(),
	quantity: count.nullish(),
});
const clineReply = z.looseObject({
	id: text.nullish(),
	quantity: count.nullish(),
	isGift: flag.nullish(),
	requiresShipping: flag.nullish(),
	unitPrice: taxedReply.nullish(),
	undiscountedUnitPrice: moneyReply.nullish(),
	totalPrice: taxedReply.nullish(),
	variant: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			sku: text.nullish(),
			product: z
				.looseObject({ id: text.nullish(), name: text.nullish() })
				.nullish(),
		})
		.nullish(),
});
const checkoutRefReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	quantity: count.nullish(),
	voucherCode: text.nullish(),
	updatedAt: text.nullish(),
	lines: z
		.array(
			z.looseObject({
				id: text.nullish(),
				quantity: count.nullish(),
				variant: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						sku: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const customerRowReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	isActive: flag.nullish(),
	isConfirmed: flag.nullish(),
	isStaff: flag.nullish(),
	dateJoined: text.nullish(),
	lastLogin: text.nullish(),
	externalReference: text.nullish(),
});
const giftReply = z.looseObject({
	id: text.nullish(),
	last4CodeChars: text.nullish(),
	isActive: flag.nullish(),
	created: text.nullish(),
	lastUsedOn: text.nullish(),
	expiryDate: text.nullish(),
	createdByEmail: text.nullish(),
	initialBalance: moneyReply.nullish(),
	currentBalance: moneyReply.nullish(),
	boughtInChannel: text.nullish(),
	tags: z
		.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
		.nullish(),
	product: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const ctypeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	isDefault: flag.nullish(),
	attributes: z
		.array(
			z.looseObject({
				id: text.nullish(),
				slug: text.nullish(),
				name: text.nullish(),
				inputType: text.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const giftEventReply = z.looseObject({
	id: text.nullish(),
	date: text.nullish(),
	type: text.nullish(),
	message: text.nullish(),
	email: text.nullish(),
	orderId: text.nullish(),
	orderNumber: text.nullish(),
	tags: z.array(text).nullish(),
	oldTags: z.array(text).nullish(),
	expiryDate: text.nullish(),
	oldExpiryDate: text.nullish(),
	balance: z
		.looseObject({
			initialBalance: moneyReply.nullish(),
			currentBalance: moneyReply.nullish(),
			oldInitialBalance: moneyReply.nullish(),
			oldCurrentBalance: moneyReply.nullish(),
		})
		.nullish(),
	user: z.looseObject({ id: text.nullish(), email: text.nullish() }).nullish(),
	app: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
});
const voucherReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	type: text.nullish(),
	discountValueType: text.nullish(),
	usageLimit: count.nullish(),
	used: count.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	applyOncePerOrder: flag.nullish(),
	applyOncePerCustomer: flag.nullish(),
	singleUse: flag.nullish(),
	onlyForStaff: flag.nullish(),
	minCheckoutItemsQuantity: count.nullish(),
	countries: z.array(countryReply).nullish(),
	channelListings: z
		.array(
			z.looseObject({
				id: text.nullish(),
				channel: z
					.looseObject({ id: text.nullish(), slug: text.nullish() })
					.nullish(),
				discountValue: count.nullish(),
				currency: text.nullish(),
				minSpent: moneyReply.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const ruleReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: open.nullish(),
	channels: z
		.array(z.looseObject({ id: text.nullish(), slug: text.nullish() }))
		.nullish(),
	rewardType: text.nullish(),
	rewardValueType: text.nullish(),
	rewardValue: count.nullish(),
	predicateType: text.nullish(),
	cataloguePredicate: open.nullish(),
	orderPredicate: open.nullish(),
	giftIds: z.array(text).nullish(),
	giftsLimit: count.nullish(),
});
const promotionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	description: open.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	rules: z.array(ruleReply).nullish(),
	metadata: z.array(metaReply).nullish(),
});
const shipReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	minimumDeliveryDays: count.nullish(),
	maximumDeliveryDays: count.nullish(),
	minimumOrderWeight: weightReply.nullish(),
	maximumOrderWeight: weightReply.nullish(),
	taxClass: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
	postalCodeRules: z
		.array(
			z.looseObject({
				id: text.nullish(),
				start: text.nullish(),
				end: text.nullish(),
				inclusionType: text.nullish(),
			}),
		)
		.nullish(),
	channelListings: z
		.array(
			z.looseObject({
				id: text.nullish(),
				channel: z
					.looseObject({ id: text.nullish(), slug: text.nullish() })
					.nullish(),
				price: moneyReply.nullish(),
				minimumOrderPrice: moneyReply.nullish(),
				maximumOrderPrice: moneyReply.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const zoneReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	default: flag.nullish(),
	countries: z.array(countryReply).nullish(),
	channels: z
		.array(z.looseObject({ id: text.nullish(), slug: text.nullish() }))
		.nullish(),
	warehouses: z
		.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
		.nullish(),
	shippingMethods: z.array(shipReply).nullish(),
	metadata: z.array(metaReply).nullish(),
});
const ratesReply = z.looseObject({
	country: countryReply.nullish(),
	rate: count.nullish(),
	taxClass: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
});
const taxClassReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	countries: z.array(ratesReply).nullish(),
	metadata: z.array(metaReply).nullish(),
});
const taxConfReply = z.looseObject({
	id: text.nullish(),
	channel: z
		.looseObject({ id: text.nullish(), slug: text.nullish() })
		.nullish(),
	chargeTaxes: flag.nullish(),
	taxCalculationStrategy: text.nullish(),
	taxAppId: text.nullish(),
	displayGrossPrices: flag.nullish(),
	pricesEnteredWithTax: flag.nullish(),
	countries: z
		.array(
			z.looseObject({
				country: countryReply.nullish(),
				chargeTaxes: flag.nullish(),
				taxCalculationStrategy: text.nullish(),
				taxAppId: text.nullish(),
				displayGrossPrices: flag.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const pageRowReply = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	slug: text.nullish(),
	isPublished: flag.nullish(),
	publishedAt: text.nullish(),
	created: text.nullish(),
	pageType: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
});
const pageTypeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	attributes: z
		.array(
			z.looseObject({
				id: text.nullish(),
				slug: text.nullish(),
				name: text.nullish(),
				inputType: text.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const itemRefReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	level: count.nullish(),
	url: text.nullish(),
	category: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
	collection: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
	page: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
});
const menuReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	slug: text.nullish(),
	items: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				level: count.nullish(),
				url: text.nullish(),
				category: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				collection: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				page: z
					.looseObject({
						id: text.nullish(),
						title: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				children: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							level: count.nullish(),
							url: text.nullish(),
							category: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								})
								.nullish(),
							collection: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								})
								.nullish(),
							page: z
								.looseObject({
									id: text.nullish(),
									title: text.nullish(),
									slug: text.nullish(),
								})
								.nullish(),
							children: z.array(itemRefReply).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	metadata: z.array(metaReply).nullish(),
});
const itemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	level: count.nullish(),
	url: text.nullish(),
	category: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
	collection: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
	page: z
		.looseObject({
			id: text.nullish(),
			title: text.nullish(),
			slug: text.nullish(),
		})
		.nullish(),
	menu: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
	parent: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
	children: z.array(itemRefReply).nullish(),
	metadata: z.array(metaReply).nullish(),
});
const appRowReply = z.looseObject({
	id: text.nullish(),
	identifier: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	isActive: flag.nullish(),
	created: text.nullish(),
	version: text.nullish(),
	author: text.nullish(),
	homepageUrl: text.nullish(),
});
const problemReply = z.looseObject({
	id: text.nullish(),
	key: text.nullish(),
	message: text.nullish(),
	count: count.nullish(),
	isCritical: flag.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const appReply = z.looseObject({
	id: text.nullish(),
	identifier: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	isActive: flag.nullish(),
	created: text.nullish(),
	version: text.nullish(),
	author: text.nullish(),
	homepageUrl: text.nullish(),
	aboutApp: text.nullish(),
	supportUrl: text.nullish(),
	appUrl: text.nullish(),
	manifestUrl: text.nullish(),
	permissions: z
		.array(z.looseObject({ code: text.nullish(), name: text.nullish() }))
		.nullish(),
	webhooks: z.array(hookReply).nullish(),
	metadata: z.array(metaReply).nullish(),
});
const configReply = z.looseObject({
	active: flag.nullish(),
	channel: z
		.looseObject({ id: text.nullish(), slug: text.nullish() })
		.nullish(),
	configuration: z
		.array(
			z.looseObject({
				name: text.nullish(),
				value: text.nullish(),
				type: text.nullish(),
				label: text.nullish(),
				helpText: text.nullish(),
			}),
		)
		.nullish(),
});
const pluginReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	globalConfiguration: configReply.nullish(),
	channelConfigurations: z.array(configReply).nullish(),
});

export const saleorEndpointInputSchemas = {
	'apps.getCurrent': z.strictObject({}),
	'shop.get': z.strictObject({}),
	'shop.getSettings': z.strictObject({}),
	'shop.listCountries': z.strictObject({
		filter: countryFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
	}),
	'shop.updateSettings': z.strictObject({
		input: shopSettingsInputInput.describe(
			'Fields required to update shop settings.',
		),
	}),
	'shop.setAddress': z.strictObject({
		input: addressInputInput.describe(
			'Fields required to update shop address.',
		),
	}),
	'shop.getGiftCardSettings': z.strictObject({}),
	'shop.updateGiftCardSettings': z.strictObject({
		input: giftCardSettingsUpdateInputInput.describe(
			'Fields required to update gift card settings.',
		),
	}),
	'shop.getRefundSettings': z.strictObject({}),
	'shop.setRefundReasonType': z.strictObject({
		input: refundSettingsUpdateInputInput.describe(
			'Fields required to update refund settings.',
		),
	}),
	'shop.clearRefundReasonType': z.strictObject({}),
	'shop.getReturnSettings': z.strictObject({}),
	'shop.setReturnReasonType': z.strictObject({
		input: returnSettingsUpdateInputInput.describe(
			'Fields required to update return settings.',
		),
	}),
	'shop.clearReturnReasonType': z.strictObject({}),
	'shop.getAddressRules': z.strictObject({
		countryCode: country.describe('Two-letter ISO 3166-1 country code.'),
		countryArea: z
			.string()
			.optional()
			.describe('Designation of a region, province or state.'),
		city: z.string().optional().describe('City or a town name.'),
		cityArea: z.string().optional().describe('Sublocality like a district.'),
	}),
	'channels.list': z.strictObject({}),
	'channels.get': z
		.strictObject({
			id: gid.optional().describe('ID of the channel.'),
			slug: z.string().optional().describe('Slug of the channel.'),
		})
		.refine(one('id', 'slug'), 'Give exactly one of id, slug'),
	'channels.getSettings': z
		.strictObject({
			id: gid.optional().describe('ID of the channel.'),
			slug: z.string().optional().describe('Slug of the channel.'),
		})
		.refine(one('id', 'slug'), 'Give exactly one of id, slug'),
	'channels.create': z.strictObject({
		input: channelCreateInputInput.describe(
			'Fields required to create channel.',
		),
	}),
	'channels.update': z.strictObject({
		id: gid.describe('ID of a channel to update.'),
		input: channelUpdateInputInput.describe(
			'Fields required to update a channel.',
		),
	}),
	'channels.activate': z.strictObject({
		id: gid.describe('ID of the channel to activate.'),
	}),
	'channels.deactivate': z.strictObject({
		id: gid.describe('ID of the channel to deactivate.'),
	}),
	'channels.reorderWarehouses': z.strictObject({
		channelId: gid.describe('The id of the channel, from channels.list.'),
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe(
				'The list of reordering operations for the given channel warehouses.',
			),
	}),
	'channels.delete': z.strictObject({
		id: gid.describe('ID of a channel to delete.'),
		input: channelDeleteInputInput
			.optional()
			.describe('Fields required to delete a channel.'),
	}),
	'products.list': z.strictObject({
		where: productWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: productOrderInput.optional().describe('The order.'),
		search: z.string().optional().describe('Words to look for.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'products.get': z
		.strictObject({
			id: gid.optional().describe('ID of the product.'),
			slug: z.string().optional().describe('Slug of the product.'),
			slugLanguageCode: language
				.optional()
				.describe('The language the slug is in, such as NL.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(
			one('id', 'slug', 'externalReference'),
			'Give exactly one of id, slug, externalReference',
		),
	'products.listVariants': z.strictObject({
		id: gid.optional().describe('ID of the product.'),
		slug: z.string().optional().describe('Slug of the product.'),
		slugLanguageCode: language
			.optional()
			.describe('The language the slug is in, such as NL.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		where: productVariantWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: productVariantSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'products.create': z.strictObject({
		input: productCreateInputInput.describe(
			'Fields required to create a product.',
		),
	}),
	'products.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product to update.'),
			input: productInputInput.describe('Fields required to update a product.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'products.updateChannels': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product to update.'),
			input: productChannelListingUpdateInputInput.describe(
				'Fields required to create or update product channel listings.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'products.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'products.bulkCreate': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		products: z
			.array(productBulkCreateInputInput)
			.min(1)
			.describe('Input list of products to create.'),
	}),
	'products.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of product IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'products.reorderVariants': z.strictObject({
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe('The list of variant reordering operations.'),
		productId: gid.describe(
			'Id of product that variants order will be altered.',
		),
	}),
	'products.setDefaultVariant': z.strictObject({
		productId: gid.describe(
			'Id of a product that will have the default variant set.',
		),
		variantId: gid.describe('Id of a variant that will be set as default.'),
	}),
	'products.reorderAttributeValues': z.strictObject({
		attributeId: gid.describe('ID of an attribute.'),
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe(
				'The list of reordering operations for given attribute values.',
			),
		productId: gid.describe('ID of a product.'),
	}),
	'products.getPrivateMetadata': z
		.strictObject({
			id: gid.optional().describe('ID of the product.'),
			slug: z.string().optional().describe('Slug of the product.'),
			slugLanguageCode: language
				.optional()
				.describe('The language the slug is in, such as NL.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(
			one('id', 'slug', 'externalReference'),
			'Give exactly one of id, slug, externalReference',
		),
	'variants.list': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.optional()
			.describe('Filter product variants by given IDs.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		where: productVariantWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		sortBy: productVariantSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'variants.get': z
		.strictObject({
			id: gid.optional().describe('ID of the product variant.'),
			sku: z.string().optional().describe('SKU of the product variant.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'variants.create': z.strictObject({
		input: productVariantCreateInputInput.describe(
			'Fields required to create a product variant.',
		),
	}),
	'variants.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('The id of the product variant to change.'),
			input: productVariantUpdateInput.describe(
				'Fields required to update a product variant.',
			),
			sku: z
				.string()
				.optional()
				.describe('SKU of a product variant to update.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'variants.setTrackInventory': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('The id of the product variant to change.'),
			input: productVariantSetTrackInventoryInput.describe(
				'Fields required to update a product variant.',
			),
			sku: z
				.string()
				.optional()
				.describe('SKU of a product variant to update.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'variants.updateChannels': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product variant to update.'),
			input: z
				.array(productVariantChannelListingAddInputInput)
				.min(1)
				.describe(
					'List of fields required to create or upgrade product variant channel listings.',
				),
			sku: z
				.string()
				.optional()
				.describe('SKU of a product variant to update.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'variants.setAvailability': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product variant to update.'),
			input: z
				.array(productVariantChannelListingAvailabilityInputInput)
				.min(1)
				.describe(
					"List of channels to toggle the variant's availability in. Max 100 items.",
				),
			sku: z
				.string()
				.optional()
				.describe('SKU of a product variant to update.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'variants.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product variant to delete.'),
			sku: z
				.string()
				.optional()
				.describe('SKU of a product variant to delete.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'variants.bulkCreate': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		product: gid.describe('ID of the product to create the variants for.'),
		variants: z
			.array(productVariantBulkCreateInputInput)
			.min(1)
			.describe('Input list of product variants to create.'),
	}),
	'variants.bulkUpdate': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		product: gid.describe('ID of the product to update the variants for.'),
		variants: z
			.array(productVariantBulkUpdateInputInput)
			.min(1)
			.describe('Input list of product variants to update.'),
	}),
	'variants.bulkDelete': z
		.strictObject({
			ids: z
				.array(gid)
				.min(1)
				.optional()
				.describe(
					'List of product variant IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
				),
			skus: z
				.array(z.string())
				.min(1)
				.optional()
				.describe(
					'List of product variant SKUs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
				),
		})
		.refine(one('ids', 'skus'), 'Give ids or skus'),
	'variants.reorderAttributeValues': z.strictObject({
		attributeId: gid.describe('ID of an attribute.'),
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe(
				'The list of reordering operations for given attribute values.',
			),
		variantId: gid.describe('ID of a product variant.'),
	}),
	'variants.addMedia': z.strictObject({
		mediaId: gid.describe('ID of a product media to assign to a variant.'),
		variantId: gid.describe('ID of a product variant.'),
	}),
	'variants.removeMedia': z.strictObject({
		mediaId: gid.describe('ID of a product media to unassign from a variant.'),
		variantId: gid.describe('ID of a product variant.'),
	}),
	'variants.getPrivateMetadata': z
		.strictObject({
			id: gid.optional().describe('ID of the product variant.'),
			sku: z.string().optional().describe('SKU of the product variant.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(
			one('id', 'sku', 'externalReference'),
			'Give exactly one of id, sku, externalReference',
		),
	'stocks.list': z.strictObject({
		filter: stockFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'stocks.get': z.strictObject({ id: gid.describe('ID of a stock.') }),
	'stocks.create': z
		.strictObject({
			stocks: z
				.array(stockInputInput)
				.min(1)
				.describe('Input list of stocks to create.'),
			variantExternalReference: z
				.string()
				.optional()
				.describe(
					'External ID of a product variant for which stocks will be created. Needs Saleor 3.23 or newer.',
				),
			variantId: gid
				.optional()
				.describe('ID of a product variant for which stocks will be created.'),
		})
		.refine(
			one('variantId', 'variantExternalReference'),
			'Give exactly one of variantId, variantExternalReference',
		),
	'stocks.set': z
		.strictObject({
			sku: z
				.string()
				.optional()
				.describe('SKU of product variant for which stocks will be updated.'),
			stocks: z
				.array(stockInputInput)
				.min(1)
				.describe('Input list of stocks to create or update.'),
			variantExternalReference: z
				.string()
				.optional()
				.describe(
					'External ID of a product variant for which stocks will be updated. Needs Saleor 3.23 or newer.',
				),
			variantId: gid
				.optional()
				.describe('ID of a product variant for which stocks will be updated.'),
		})
		.refine(
			one('sku', 'variantId', 'variantExternalReference'),
			'Give exactly one of sku, variantId, variantExternalReference',
		),
	'stocks.bulkSet': z
		.strictObject({
			errorPolicy: z
				.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
				.optional()
				.describe(
					'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
				),
			stocks: z
				.array(stockBulkUpdateInputInput)
				.min(1)
				.describe('Input list of stocks to update.'),
		})
		.refine(
			({ stocks }) =>
				stocks.every(
					(stock) =>
						one('variantId', 'variantExternalReference')(stock) &&
						one('warehouseId', 'warehouseExternalReference')(stock),
				),
			'Give one variant and one warehouse for every stock',
		),
	'stocks.delete': z
		.strictObject({
			sku: z
				.string()
				.optional()
				.describe('SKU of product variant for which stocks will be deleted.'),
			variantExternalReference: z
				.string()
				.optional()
				.describe(
					'External ID of a product variant for which stocks will be deleted. Needs Saleor 3.23 or newer.',
				),
			variantId: gid
				.optional()
				.describe('ID of product variant for which stocks will be deleted.'),
			warehouseIds: z
				.array(gid)
				.min(1)
				.describe('Input list of warehouse IDs.'),
		})
		.refine(
			one('sku', 'variantId', 'variantExternalReference'),
			'Give exactly one of sku, variantId, variantExternalReference',
		),
	'media.create': z
		.strictObject({
			input: productMediaCreateInputInput.describe(
				'Fields required to create a product media.',
			),
		})
		.refine(
			({ input }) => one('image', 'mediaUrl')(input),
			'Give image or mediaUrl',
		),
	'media.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product media to update.'),
			input: productMediaUpdateInputInput.describe(
				'Fields required to update a product media.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'media.reorder': z.strictObject({
		mediaIds: z
			.array(gid)
			.min(1)
			.describe('IDs of a product media in the desired order.'),
		productId: gid.describe('ID of product that media order will be altered.'),
	}),
	'media.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a product media to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'media.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of product media IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'productTypes.list': z.strictObject({
		filter: productTypeFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		sortBy: productTypeSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'productTypes.get': z.strictObject({
		id: gid.describe('ID of the product type.'),
	}),
	'productTypes.listAvailableAttributes': z.strictObject({
		id: gid.describe('ID of the product type.'),
		where: attributeWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'productTypes.create': z.strictObject({
		input: productTypeInputInput.describe(
			'Fields required to create a product type.',
		),
	}),
	'productTypes.update': z.strictObject({
		id: gid.describe('ID of a product type to update.'),
		input: productTypeInputInput.describe(
			'Fields required to update a product type.',
		),
	}),
	'productTypes.assignAttributes': z.strictObject({
		operations: z
			.array(productAttributeAssignInputInput)
			.min(1)
			.describe('The operations to perform.'),
		productTypeId: gid.describe(
			'ID of the product type to assign the attributes into.',
		),
	}),
	'productTypes.updateAttributes': z.strictObject({
		operations: z
			.array(productAttributeAssignmentUpdateInputInput)
			.min(1)
			.describe('The operations to perform.'),
		productTypeId: gid.describe(
			'ID of the product type to assign the attributes into.',
		),
	}),
	'productTypes.unassignAttributes': z.strictObject({
		attributeIds: z
			.array(gid)
			.min(1)
			.describe('The IDs of the attributes to unassign.'),
		productTypeId: gid.describe(
			'ID of the product type from which the attributes should be unassigned.',
		),
	}),
	'productTypes.reorderAttributes': z.strictObject({
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe('The list of attribute reordering operations.'),
		productTypeId: gid.describe('ID of a product type.'),
		type: z
			.enum(['PRODUCT', 'VARIANT'])
			.describe('The kind of record externalReference is for.'),
	}),
	'productTypes.delete': z.strictObject({
		id: gid.describe('ID of a product type to delete.'),
	}),
	'productTypes.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of product type IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'categories.list': z.strictObject({
		filter: categoryFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		where: categoryWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: categorySortingInputInput.optional().describe('The order.'),
		level: z
			.number()
			.int()
			.optional()
			.describe('Filter categories by the nesting level in the category tree.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'categories.get': z
		.strictObject({
			id: gid.optional().describe('ID of the category.'),
			slug: z.string().optional().describe('Slug of the category.'),
			slugLanguageCode: language
				.optional()
				.describe('The language the slug is in, such as NL.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'slug', 'externalReference'),
			'Give exactly one of id, slug, externalReference',
		),
	'categories.listChildren': z.strictObject({
		id: gid.optional().describe('ID of the category.'),
		slug: z.string().optional().describe('Slug of the category.'),
		slugLanguageCode: language
			.optional()
			.describe('The language the slug is in, such as NL.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'categories.create': z.strictObject({
		input: categoryInputInput.describe('Fields required to create a category.'),
		parent: gid
			.optional()
			.describe(
				'ID of the parent category. If empty, category will be top level category.',
			),
	}),
	'categories.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a category to update.'),
			input: categoryInputInput.describe(
				'Fields required to update a category.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'categories.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a category to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'categories.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of category IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'collections.list': z.strictObject({
		filter: collectionFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		where: collectionWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: collectionSortingInputInput.optional().describe('The order.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'collections.get': z
		.strictObject({
			id: gid.optional().describe('ID of the collection.'),
			slug: z.string().optional().describe('Slug of the collection.'),
			slugLanguageCode: language
				.optional()
				.describe('The language the slug is in, such as NL.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(
			one('id', 'slug', 'externalReference'),
			'Give exactly one of id, slug, externalReference',
		),
	'collections.listProducts': z.strictObject({
		id: gid.optional().describe('ID of the collection.'),
		slug: z.string().optional().describe('Slug of the collection.'),
		slugLanguageCode: language
			.optional()
			.describe('The language the slug is in, such as NL.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		where: productWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		sortBy: productOrderInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'collections.create': z.strictObject({
		input: collectionCreateInputInput.describe(
			'Fields required to create a collection.',
		),
	}),
	'collections.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a collection to update.'),
			input: collectionInputInput.describe(
				'Fields required to update a collection.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'collections.updateChannels': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a collection to update.'),
			input: collectionChannelListingUpdateInputInput.describe(
				'Fields required to create or update collection channel listings.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'collections.addProducts': z
		.strictObject({
			collectionExternalReference: z
				.string()
				.optional()
				.describe('External ID of a collection. Needs Saleor 3.23 or newer.'),
			collectionId: gid.optional().describe('ID of a collection.'),
			products: z.array(gid).min(1).describe('List of product IDs.'),
		})
		.refine(
			one('collectionId', 'collectionExternalReference'),
			'Give exactly one of collectionId, collectionExternalReference',
		),
	'collections.removeProducts': z
		.strictObject({
			collectionExternalReference: z
				.string()
				.optional()
				.describe('External ID of a collection. Needs Saleor 3.23 or newer.'),
			collectionId: gid.optional().describe('ID of a collection.'),
			products: z.array(gid).min(1).describe('List of product IDs.'),
		})
		.refine(
			one('collectionId', 'collectionExternalReference'),
			'Give exactly one of collectionId, collectionExternalReference',
		),
	'collections.reorderProducts': z
		.strictObject({
			collectionExternalReference: z
				.string()
				.optional()
				.describe('External ID of a collection. Needs Saleor 3.23 or newer.'),
			collectionId: gid.optional().describe('ID of a collection.'),
			moves: z
				.array(moveProductInputInput)
				.min(1)
				.describe('The collection products position operations.'),
		})
		.refine(
			one('collectionId', 'collectionExternalReference'),
			'Give exactly one of collectionId, collectionExternalReference',
		),
	'collections.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a collection to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'collections.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of collection IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'attributes.list': z.strictObject({
		where: attributeWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		sortBy: attributeSortingInputInput.optional().describe('The order.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'attributes.get': z
		.strictObject({
			id: gid.optional().describe('ID of the attribute.'),
			slug: z.string().optional().describe('Slug of the attribute.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'slug', 'externalReference'),
			'Give exactly one of id, slug, externalReference',
		),
	'attributes.listValues': z.strictObject({
		id: gid.optional().describe('ID of the attribute.'),
		slug: z.string().optional().describe('Slug of the attribute.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		sortBy: attributeChoicesSortingInputInput.optional().describe('The order.'),
		where: attributeValueWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'attributes.create': z.strictObject({
		input: attributeCreateInputInput.describe(
			'Fields required to create an attribute.',
		),
	}),
	'attributes.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of an attribute to update.'),
			input: attributeUpdateInputInput.describe(
				'Fields required to update an attribute.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'attributes.reorderValues': z.strictObject({
		attributeId: gid.describe('ID of an attribute.'),
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe(
				'The list of reordering operations for given attribute values.',
			),
	}),
	'attributes.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of an attribute to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'attributes.bulkCreate': z.strictObject({
		attributes: z
			.array(attributeCreateInputInput)
			.min(1)
			.describe('Input list of attributes to create.'),
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
	}),
	'attributes.bulkUpdate': z.strictObject({
		attributes: z
			.array(attributeBulkUpdateInputInput)
			.min(1)
			.describe('Input list of attributes to update.'),
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
	}),
	'attributes.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of attribute IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'attributeValues.create': z.strictObject({
		attribute: gid.describe('Attribute to which value will be assigned.'),
		input: attributeValueCreateInputInput.describe(
			'Fields required to create an AttributeValue.',
		),
	}),
	'attributeValues.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of an AttributeValue to update.'),
			input: attributeValueUpdateInputInput.describe(
				'Fields required to update an AttributeValue.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'attributeValues.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a value to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'attributeValues.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of attribute value IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'warehouses.list': z.strictObject({
		filter: warehouseFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		sortBy: warehouseSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'warehouses.get': z
		.strictObject({
			id: gid.optional().describe('ID of a warehouse.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'warehouses.listStocks': z.strictObject({
		id: gid.optional().describe('ID of a warehouse.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'warehouses.create': z.strictObject({
		input: warehouseCreateInputInput.describe(
			'Fields required to create warehouse.',
		),
	}),
	'warehouses.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a warehouse to update.'),
			input: warehouseUpdateUpdateInput.describe(
				'Fields required to update warehouse.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'warehouses.setPickup': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a warehouse to update.'),
			input: warehouseUpdateSetPickupInput.describe(
				'Fields required to update warehouse.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		)
		.refine(
			({ input }) => Object.values(input).some((value) => value !== undefined),
			'Give clickAndCollectOption or isPrivate',
		),
	'warehouses.assignShippingZones': z.strictObject({
		id: gid.describe('ID of a warehouse to update.'),
		shippingZoneIds: z.array(gid).min(1).describe('List of shipping zone IDs.'),
	}),
	'warehouses.unassignShippingZones': z.strictObject({
		id: gid.describe('ID of a warehouse to update.'),
		shippingZoneIds: z.array(gid).min(1).describe('List of shipping zone IDs.'),
	}),
	'warehouses.delete': z.strictObject({
		id: gid.describe('ID of a warehouse to delete.'),
	}),
	'orders.list': z.strictObject({
		sortBy: orderSortingInputInput.optional().describe('The order.'),
		where: orderWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'orders.get': z
		.strictObject({
			id: gid.optional().describe('ID of an order.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'orders.listEvents': z
		.strictObject({
			id: gid.optional().describe('ID of an order.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'orders.getPrivateMetadata': z
		.strictObject({
			id: gid.optional().describe('ID of an order.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'orders.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of an order to update.'),
			input: orderUpdateInputInput.describe(
				'Fields required to update an order.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		)
		.refine(
			({ input }) =>
				named(input.shippingAddress) && named(input.billingAddress),
			'Give the name of a person or company with the street, as Saleor empties the parts of an address that are left out',
		),
	'orders.confirm': z.strictObject({
		id: gid.describe('ID of an order to confirm.'),
	}),
	'orders.cancel': z.strictObject({
		id: gid.describe('ID of the order to cancel.'),
	}),
	'orders.bulkCancel': z.strictObject({
		ids: z.array(gid).min(1).describe('List of orders IDs to cancel.'),
	}),
	'orders.markAsPaid': z.strictObject({
		id: gid.describe('ID of the order to mark paid.'),
		transactionReference: z
			.string()
			.optional()
			.describe('The external transaction reference.'),
	}),
	'orders.addNote': z.strictObject({
		order: gid.describe('ID of the order to add a note for.'),
		input: orderNoteInputInput.describe(
			'Fields required to create a note for the order.',
		),
	}),
	'orders.updateNote': z.strictObject({
		note: gid.describe('ID of the note.'),
		input: orderNoteInputInput.describe(
			'Fields required to create a note for the order.',
		),
	}),
	'orders.setShipping': z.strictObject({
		order: gid.describe('ID of the order to update a shipping method.'),
		input: orderUpdateShippingInputInput.describe(
			'Fields required to change shipping method of the order.',
		),
	}),
	'orders.addLines': z.strictObject({
		id: gid.describe('ID of the order to add the lines to.'),
		input: z
			.array(orderLineCreateInputInput)
			.min(1)
			.describe('Fields required to add order lines.'),
	}),
	'orders.updateLine': z.strictObject({
		id: gid.describe('ID of the order line to update.'),
		input: orderLineInputInput.describe(
			'Fields required to update an order line.',
		),
	}),
	'orders.deleteLine': z.strictObject({
		id: gid.describe('ID of the order line to delete.'),
	}),
	'orders.addDiscount': z.strictObject({
		input: orderDiscountCommonInputInput.describe(
			'Fields required to create a discount for the order.',
		),
		orderId: gid.describe('ID of an order to discount.'),
	}),
	'orders.updateDiscount': z.strictObject({
		discountId: gid.describe('ID of a discount to update.'),
		input: orderDiscountCommonInputInput.describe(
			'Fields required to update a discount for the order.',
		),
	}),
	'orders.deleteDiscount': z.strictObject({
		discountId: gid.describe('ID of a discount to remove.'),
	}),
	'orders.setLineDiscount': z.strictObject({
		input: orderDiscountCommonInputInput.describe(
			'Fields required to update price for the order line.',
		),
		orderLineId: gid.describe('ID of a order line to update price.'),
	}),
	'orders.deleteLineDiscount': z.strictObject({
		orderLineId: gid.describe('ID of a order line to remove its discount.'),
	}),
	'orders.bulkCreate': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		orders: z
			.array(orderBulkCreateInputInput)
			.min(1)
			.describe('Input list of orders to create. Orders limit: 50.'),
		stockUpdatePolicy: z
			.enum(['SKIP', 'UPDATE', 'FORCE'])
			.optional()
			.describe(
				'UPDATE, used when left out, lowers the stock and refuses an order without enough of it. FORCE lowers it anyway, and SKIP leaves it.',
			),
	}),
	'draftOrders.list': z.strictObject({
		sortBy: orderSortingInputInput.optional().describe('The order.'),
		where: draftOrderWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'draftOrders.create': z.strictObject({
		input: draftOrderCreateInputInput.describe(
			'Fields required to create an order.',
		),
	}),
	'draftOrders.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a draft order to update.'),
			input: draftOrderInputInput.describe(
				'Fields required to update an order.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		)
		.refine(
			({ input }) =>
				named(input.shippingAddress) && named(input.billingAddress),
			'Give the name of a person or company with the street, as Saleor empties the parts of an address that are left out',
		),
	'draftOrders.complete': z.strictObject({
		id: gid.describe('ID of the order that will be completed.'),
	}),
	'draftOrders.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('The id of the draft order to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'draftOrders.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of draft order IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'fulfillments.create': z.strictObject({
		input: orderFulfillInputInput.describe(
			'Fields required to create a fulfillment.',
		),
		order: gid.describe('ID of the order to be fulfilled.'),
	}),
	'fulfillments.approve': z.strictObject({
		allowStockToBeExceeded: z
			.boolean()
			.optional()
			.describe('True if stock could be exceeded.'),
		id: gid.describe('ID of a fulfillment to approve.'),
		notifyCustomer: z
			.boolean()
			.describe(
				'Whether the customer gets an email about the shipment. Codes of digital gift cards are mailed either way.',
			),
	}),
	'fulfillments.setTracking': z.strictObject({
		id: gid.describe('ID of a fulfillment to update.'),
		input: fulfillmentUpdateTrackingInputInput.describe(
			'Fields required to update a fulfillment.',
		),
	}),
	'fulfillments.cancel': z.strictObject({
		id: gid.describe('ID of a fulfillment to cancel.'),
		input: fulfillmentCancelInputInput.describe(
			'Fields required to cancel a fulfillment.',
		),
	}),
	'fulfillments.returnProducts': z
		.strictObject({
			input: orderReturnProductsInputInput.describe(
				'Fields required to return products.',
			),
			order: gid.describe('ID of the order to be returned.'),
		})
		.refine(
			({ input }) =>
				Boolean(input.orderLines?.length || input.fulfillmentLines?.length),
			'Give orderLines or fulfillmentLines',
		),
	'refunds.create': z
		.strictObject({
			id: gid.describe('ID of the order.'),
			input: orderGrantRefundCreateInputInput.describe(
				'Fields required to create a granted refund for the order.',
			),
		})
		.refine(
			({ input }) =>
				input.amount !== undefined ||
				Boolean(input.lines?.length) ||
				input.grantRefundForShipping === true,
			'Give an amount, lines or grantRefundForShipping',
		),
	'refunds.update': z.strictObject({
		id: gid.describe('ID of the granted refund.'),
		input: orderGrantRefundUpdateInputInput.describe(
			'Fields required to update a granted refund.',
		),
	}),
	'refunds.send': z.strictObject({
		grantedRefundId: gid.describe('The ID of the granted refund.'),
		id: gid
			.optional()
			.describe(
				'The ID of the transaction. One of field id or token is required, if transactionItem is not already assigned to the orderGrantedRefund. If transactionItem is already assigned to the grantedRefund the field will be ignored.',
			),
		token: uuid
			.optional()
			.describe(
				'The token of the transaction. One of field id or token is required, if transactionItem is not already assigned to the orderGrantedRefund. If transactionItem is already assigned to the grantedRefund the field will be ignored.',
			),
		orderId: gid.describe(
			'The id of the order the refund is on. The refund is looked up there first.',
		),
	}),
	'invoices.create': z.strictObject({
		input: invoiceCreateInputInput.describe(
			'Fields required when creating an invoice.',
		),
		orderId: gid.describe('ID of the order related to invoice.'),
	}),
	'invoices.request': z.strictObject({
		number: z.string().optional().describe('The number for the invoice.'),
		orderId: gid.describe('ID of the order related to invoice.'),
	}),
	'invoices.update': z.strictObject({
		id: gid.describe('ID of an invoice to update.'),
		input: updateInvoiceInputInput.describe(
			'Fields to use when updating an invoice.',
		),
	}),
	'invoices.send': z.strictObject({
		id: gid.describe('ID of an invoice to be sent.'),
	}),
	'invoices.requestDeletion': z.strictObject({
		id: gid.describe('ID of an invoice to request the deletion.'),
	}),
	'invoices.delete': z.strictObject({
		id: gid.describe('ID of an invoice to delete.'),
	}),
	'transactions.list': z.strictObject({
		where: transactionWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: transactionSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'transactions.get': z.strictObject({
		id: gid
			.optional()
			.describe(
				'ID of a transaction. Either it or token is required to fetch the transaction data.',
			),
		token: uuid
			.optional()
			.describe(
				'Token of a transaction. Either it or ID is required to fetch the transaction data.',
			),
	}),
	'transactions.create': z.strictObject({
		id: gid.describe('The id of the order or checkout.'),
		transaction: transactionCreateInputInput.describe(
			'Input data required to create a new transaction object.',
		),
		transactionEvent: transactionEventInputInput
			.optional()
			.describe('Data that defines a transaction event.'),
	}),
	'transactions.update': z
		.strictObject({
			id: gid
				.optional()
				.describe(
					'The ID of the transaction. One of field id or token is required.',
				),
			token: uuid
				.optional()
				.describe(
					'The token of the transaction. One of field id or token is required.',
				),
			transaction: transactionUpdateInputInput
				.optional()
				.describe('Input data required to create a new transaction object.'),
			transactionEvent: transactionEventInputInput
				.optional()
				.describe('Data that defines a transaction transaction.'),
		})
		.refine(
			({ transaction, transactionEvent }) =>
				Boolean(transaction || transactionEvent),
			'Give transaction or transactionEvent',
		),
	'transactions.reportEvent': z.strictObject({
		amount: z
			.number()
			.min(0)
			.optional()
			.describe(
				'The amount of the event to report. Required for all REQUEST, SUCCESS, ACTION_REQUIRED, and ADJUSTMENT events. For other events, the amount will be calculated based on the previous events with the same pspReference. If not possible to calculate, the mutation will return an error.',
			),
		availableActions: z
			.array(z.enum(['CHARGE', 'REFUND', 'CANCEL']))
			.optional()
			.describe('List of all possible actions for the transaction.'),
		externalUrl: z
			.string()
			.optional()
			.describe(
				'The url that will allow to redirect user to payment provider page with event details.',
			),
		id: gid
			.optional()
			.describe(
				'The ID of the transaction. One of field id or token is required.',
			),
		message: z
			.string()
			.optional()
			.describe(
				'The message related to the event. The maximum length is 512 characters; any text exceeding this limit will be truncated.',
			),
		paymentMethodDetails: paymentMethodDetailsInputInput
			.optional()
			.describe('Details of the payment method used for the transaction.'),
		pspReference: z.string().describe('PSP Reference of the event to report.'),
		time: moment
			.optional()
			.describe(
				'The time of the event to report. If not provide, the current time will be used.',
			),
		token: uuid
			.optional()
			.describe(
				'The token of the transaction. One of field id or token is required.',
			),
		transactionMetadata: z
			.array(metadataInputInput)
			.optional()
			.describe(
				"Fields required to update the transaction metadata. Can be read by any API client authorized to read the object it's attached to. Warning: never store sensitive information, including financial data such as credit card details.",
			),
		transactionPrivateMetadata: z
			.array(metadataInputInput)
			.optional()
			.describe(
				"Fields required to update the transaction private metadata. Requires permissions to modify and to read the metadata of the object it's attached to. Warning: never store sensitive information, including financial data such as credit card details.",
			),
		type: z
			.enum([
				'AUTHORIZATION_SUCCESS',
				'AUTHORIZATION_FAILURE',
				'AUTHORIZATION_ADJUSTMENT',
				'AUTHORIZATION_REQUEST',
				'AUTHORIZATION_ACTION_REQUIRED',
				'CHARGE_ACTION_REQUIRED',
				'CHARGE_SUCCESS',
				'CHARGE_FAILURE',
				'CHARGE_BACK',
				'CHARGE_REQUEST',
				'REFUND_SUCCESS',
				'REFUND_FAILURE',
				'REFUND_REVERSE',
				'REFUND_REQUEST',
				'CANCEL_SUCCESS',
				'CANCEL_FAILURE',
				'CANCEL_REQUEST',
				'INFO',
			])
			.describe('The kind of record externalReference is for.'),
	}),
	'transactions.requestAction': z.strictObject({
		actionType: z
			.enum(['CHARGE', 'REFUND', 'CANCEL'])
			.describe(
				'CHARGE collects an authorized amount, REFUND pays back a charged amount, and CANCEL lets go of an authorized amount.',
			),
		amount: z
			.number()
			.min(0.01)
			.describe(
				'The amount, in the currency of the transaction. Saleor lowers it to what is open.',
			),
		id: gid
			.optional()
			.describe(
				'The ID of the transaction. One of field id or token is required.',
			),
		refundReason: z.string().optional().describe('Reason of the refund.'),
		refundReasonReference: gid
			.optional()
			.describe('ID of a Page (Model) to reference in reason.'),
		token: uuid
			.optional()
			.describe(
				'The token of the transaction. One of field id or token is required.',
			),
	}),
	'checkouts.list': z.strictObject({
		sortBy: checkoutSortingInputInput.optional().describe('The order.'),
		filter: checkoutFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'checkouts.get': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.getTotals': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.listShippingMethods': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.getPrivateMetadata': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.create': z.strictObject({
		input: checkoutCreateInputInput.describe(
			'Fields required to create checkout.',
		),
	}),
	'checkouts.createFromOrder': z.strictObject({
		id: gid.describe('ID of a order that will be used to create the checkout.'),
	}),
	'checkouts.addLines': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
		lines: z
			.array(checkoutLineInputInput)
			.min(1)
			.describe(
				'A list of checkout lines, each containing information about an item in the checkout.',
			),
	}),
	'checkouts.updateLines': z
		.strictObject({
			id: gid.optional().describe("The checkout's ID."),
			lines: z
				.array(checkoutLineUpdateInputInput)
				.min(1)
				.describe(
					'A list of checkout lines, each containing information about an item in the checkout.',
				),
		})
		.refine(
			({ lines }) => lines.every(({ lineId }) => lineId !== undefined),
			'Give the lineId of every line',
		),
	'checkouts.deleteLines': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
		linesIds: z.array(gid).min(1).describe('A list of checkout lines.'),
	}),
	'checkouts.setEmail': z.strictObject({
		email: z.string().describe('email.'),
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.setShippingAddress': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
		saveAddress: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether the shipping address should be saved to the user’s address book upon checkout completion. If not provided, the default behavior is to save the address.',
			),
		shippingAddress: addressInputInput.describe(
			'The mailing address to where the checkout will be shipped.',
		),
		validationRules: checkoutAddressValidationRulesInput
			.optional()
			.describe(
				'The rules for changing validation for received shipping address data.',
			),
	}),
	'checkouts.setBillingAddress': z.strictObject({
		billingAddress: addressInputInput.describe(
			'The billing address of the checkout.',
		),
		id: gid.optional().describe("The checkout's ID."),
		saveAddress: z
			.boolean()
			.optional()
			.describe(
				'Indicates whether the billing address should be saved to the user’s address book upon checkout completion. If not provided, the default behavior is to save the address.',
			),
		validationRules: checkoutAddressValidationRulesInput
			.optional()
			.describe(
				'The rules for changing validation for received billing address data.',
			),
	}),
	'checkouts.setDeliveryMethod': z.strictObject({
		deliveryMethodId: gid
			.nullable()
			.describe(
				'The id of a shipping method or collection point. null clears the choice.',
			),
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.setLanguage': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'checkouts.setNote': z.strictObject({
		customerNote: z.string().describe('New customer note content.'),
		id: gid.describe("The checkout's ID."),
	}),
	'checkouts.attachCustomer': z.strictObject({
		customerId: gid.describe(
			'ID of customer to attach to checkout. Requires IMPERSONATE_USER permission when customerId is different than the logged-in user.',
		),
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.detachCustomer': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
	}),
	'checkouts.addPromoCode': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
		promoCode: z.string().describe('Gift card code or voucher code.'),
	}),
	'checkouts.removePromoCode': z
		.strictObject({
			id: gid.optional().describe("The checkout's ID."),
			promoCode: z
				.string()
				.optional()
				.describe('Gift card code or voucher code.'),
			promoCodeId: gid.optional().describe('Gift card or voucher ID.'),
		})
		.refine(one('promoCode', 'promoCodeId'), 'Give promoCode or promoCodeId'),
	'checkouts.complete': z.strictObject({
		id: gid.optional().describe("The checkout's ID."),
		metadata: z
			.array(metadataInputInput)
			.optional()
			.describe(
				'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
			),
		redirectUrl: z
			.string()
			.optional()
			.describe(
				'URL of a view where users should be redirected to see the order details. URL in RFC 1808 format.',
			),
	}),
	'checkouts.createOrder': z.strictObject({
		id: gid.describe('ID of a checkout that will be converted to an order.'),
		metadata: z
			.array(metadataInputInput)
			.optional()
			.describe(
				'Public metadata. The keys given are set, the others stay. Anyone who can read the record in the store can read it.',
			),
		privateMetadata: z
			.array(metadataInputInput)
			.optional()
			.describe('Private metadata. The keys given are set, the others stay.'),
		removeCheckout: z
			.boolean()
			.optional()
			.describe(
				'Determines if checkout should be removed after creating an order. Default true.',
			),
	}),
	'checkouts.delete': z.strictObject({
		id: gid.describe("The checkout's ID. Needs Saleor 3.23 or newer."),
	}),
	'customers.list': z.strictObject({
		where: customerWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: userSortingInputInput.optional().describe('The order.'),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'customers.get': z
		.strictObject({
			id: gid.optional().describe('ID of the user.'),
			email: z.string().optional().describe('Email address of the user.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'email', 'externalReference'),
			'Give exactly one of id, email, externalReference',
		),
	'customers.listOrders': z.strictObject({
		id: gid.optional().describe('ID of the user.'),
		email: z.string().optional().describe('Email address of the user.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		where: customerOrderWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'customers.listGiftCards': z.strictObject({
		id: gid.optional().describe('ID of the user.'),
		email: z.string().optional().describe('Email address of the user.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'customers.listEvents': z
		.strictObject({
			id: gid.optional().describe('ID of the user.'),
			email: z.string().optional().describe('Email address of the user.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'email', 'externalReference'),
			'Give exactly one of id, email, externalReference',
		),
	'customers.getPrivateMetadata': z
		.strictObject({
			id: gid.optional().describe('ID of the user.'),
			email: z.string().optional().describe('Email address of the user.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'email', 'externalReference'),
			'Give exactly one of id, email, externalReference',
		),
	'customers.create': z.strictObject({
		input: userCreateCreateInput.describe(
			'Fields required to create a customer.',
		),
	}),
	'customers.createAndInvite': z.strictObject({
		input: userCreateCreateAndInviteInput.describe(
			'Fields required to create a customer.',
		),
	}),
	'customers.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a customer to update.'),
			input: customerUpdateInput.describe(
				'Fields required to update a customer.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'customers.updateAccess': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a customer to update.'),
			input: customerUpdateAccessInput.describe(
				'Fields required to update a customer.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		)
		.refine(
			({ input }) => Object.values(input).some((value) => value !== undefined),
			'Give email, isActive or isConfirmed',
		),
	'customers.bulkUpdate': z.strictObject({
		customers: z
			.array(customerBulkUpdateInputInput)
			.min(1)
			.describe('Input list of customers to update.'),
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
	}),
	'customers.setActive': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe('List of user IDs to activate/deactivate.'),
		isActive: z
			.boolean()
			.describe('Determine if users will be set active or not.'),
	}),
	'customers.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a customer to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'customers.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of user IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'addresses.get': z.strictObject({ id: gid.describe('ID of an address.') }),
	'addresses.create': z.strictObject({
		input: addressInputInput.describe('Fields required to create address.'),
		userId: gid.describe('ID of a user to create address for.'),
	}),
	'addresses.update': z.strictObject({
		id: gid.describe('ID of the address to update.'),
		input: addressInputInput.describe(
			'The whole address. It replaces the old one, and parts left out are emptied.',
		),
	}),
	'addresses.setDefault': z.strictObject({
		addressId: gid.describe('ID of the address.'),
		type: z
			.enum(['BILLING', 'SHIPPING'])
			.describe('The kind of record externalReference is for.'),
		userId: gid.describe('ID of the user to change the address for.'),
	}),
	'addresses.delete': z.strictObject({
		id: gid.describe('ID of the address to delete.'),
	}),
	'customerTypes.list': z.strictObject({
		where: customerTypeWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		sortBy: customerTypeSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'customerTypes.get': z.strictObject({
		id: gid.describe('ID of the customer type.'),
	}),
	'customerTypes.create': z.strictObject({
		input: customerTypeCreateInputInput.describe(
			'Fields required to create a customer type.',
		),
	}),
	'customerTypes.update': z.strictObject({
		id: gid.describe('ID of the customer type to update.'),
		input: customerTypeUpdateInputInput.describe(
			'Fields required to update a customer type.',
		),
	}),
	'customerTypes.assignAttributes': z.strictObject({
		attributeIds: z
			.array(gid)
			.min(1)
			.describe('The IDs of the attributes to assign. Maximum of 100 items.'),
		customerTypeId: gid.describe(
			'ID of the customer type to assign the attributes to.',
		),
	}),
	'customerTypes.unassignAttributes': z.strictObject({
		attributeIds: z
			.array(gid)
			.min(1)
			.describe('The IDs of the attributes to unassign. Maximum of 100 items.'),
		customerTypeId: gid.describe(
			'ID of the customer type from which the attributes should be unassigned.',
		),
	}),
	'customerTypes.reorderAttributes': z.strictObject({
		customerTypeId: gid.describe('ID of a customer type.'),
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe('The list of attribute reordering operations.'),
	}),
	'customerTypes.delete': z.strictObject({
		id: gid.describe('ID of the customer type to delete.'),
	}),
	'giftCards.list': z.strictObject({
		sortBy: giftCardSortingInputInput.optional().describe('The order.'),
		filter: giftCardFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'giftCards.get': z.strictObject({ id: gid.describe('ID of the gift card.') }),
	'giftCards.listCurrencies': z.strictObject({}),
	'giftCards.listTags': z.strictObject({
		filter: giftCardTagFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'giftCards.create': z.strictObject({
		input: giftCardCreateInputInput.describe(
			'Fields required to create a gift card.',
		),
	}),
	'giftCards.bulkCreate': z.strictObject({
		input: giftCardBulkCreateInputInput.describe(
			'Fields required to create gift cards.',
		),
	}),
	'giftCards.update': z.strictObject({
		id: gid.describe('ID of a gift card to update.'),
		input: giftCardUpdateInputInput.describe(
			'Fields required to update a gift card.',
		),
	}),
	'giftCards.adjustBalance': z.strictObject({
		amount: z
			.number()
			.describe('How much to add. A negative number takes from the balance.'),
		id: gid.describe('ID of the gift card to adjust.'),
	}),
	'giftCards.activate': z.strictObject({
		id: gid.describe('ID of a gift card to activate.'),
	}),
	'giftCards.deactivate': z.strictObject({
		id: gid.describe('ID of a gift card to deactivate.'),
	}),
	'giftCards.bulkActivate': z.strictObject({
		ids: z.array(gid).min(1).describe('List of gift card IDs to activate.'),
	}),
	'giftCards.bulkDeactivate': z.strictObject({
		ids: z.array(gid).min(1).describe('List of gift card IDs to deactivate.'),
	}),
	'giftCards.resend': z.strictObject({
		input: giftCardResendInputInput.describe(
			'Fields required to resend a gift card.',
		),
	}),
	'giftCards.assignCustomer': z.strictObject({
		id: gid.describe('ID of the gift card.'),
		userId: gid.describe('ID of the customer to restrict the card to.'),
	}),
	'giftCards.unassignCustomer': z.strictObject({
		id: gid.describe('ID of the gift card.'),
	}),
	'giftCards.addNote': z.strictObject({
		id: gid.describe('ID of the gift card to add a note for.'),
		input: giftCardAddNoteInputInput.describe(
			'Fields required to create a note for the gift card.',
		),
	}),
	'giftCards.delete': z.strictObject({
		id: gid.describe('ID of the gift card to delete.'),
	}),
	'giftCards.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of gift card IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'vouchers.list': z.strictObject({
		filter: voucherFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		sortBy: voucherSortingInputInput.optional().describe('The order.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'vouchers.get': z
		.strictObject({
			id: gid.optional().describe('ID of the voucher.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'vouchers.listCodes': z.strictObject({
		id: gid.optional().describe('ID of the voucher.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'vouchers.listProducts': z.strictObject({
		id: gid.optional().describe('ID of the voucher.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'vouchers.listVariants': z.strictObject({
		id: gid.optional().describe('ID of the voucher.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'vouchers.listCategories': z.strictObject({
		id: gid.optional().describe('ID of the voucher.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'vouchers.listCollections': z.strictObject({
		id: gid.optional().describe('ID of the voucher.'),
		externalReference: z
			.string()
			.optional()
			.describe('The id of the record in another system, as saved in Saleor.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'vouchers.create': z
		.strictObject({
			input: voucherInputInput.describe('Fields required to create a voucher.'),
		})
		.refine(
			({ input }) => (input.addCodes?.length ?? 0) > 0,
			'Give at least one code in addCodes',
		),
	'vouchers.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a voucher to update.'),
			input: voucherInputInput.describe('Fields required to update a voucher.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'vouchers.updateChannels': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a voucher to update.'),
			input: voucherChannelListingInputInput.describe(
				'Fields required to update voucher channel listings.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'vouchers.addItems': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a voucher.'),
			input: catalogueInputInput.describe(
				'Fields required to modify catalogue IDs of voucher.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'vouchers.removeItems': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a voucher.'),
			input: catalogueInputInput.describe(
				'Fields required to modify catalogue IDs of voucher.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'vouchers.deleteCodes': z.strictObject({
		ids: z.array(gid).min(1).describe('List of voucher codes IDs to delete.'),
	}),
	'vouchers.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of a voucher to delete.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'vouchers.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of voucher IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'promotions.list': z.strictObject({
		where: promotionWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		sortBy: promotionSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'promotions.get': z
		.strictObject({
			id: gid.optional().describe('ID of the promotion.'),
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'promotions.create': z.strictObject({
		input: promotionCreateInputInput.describe(
			'Fields requires to create a promotion.',
		),
	}),
	'promotions.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('ID of the promotion to update.'),
			input: promotionUpdateInputInput.describe(
				'Fields required to update a promotion.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'promotions.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('The ID of the promotion to remove.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'promotions.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of promotion IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'promotionRules.create': z.strictObject({
		input: promotionRuleCreateInputInput.describe(
			'Fields required to create a promotion rule.',
		),
	}),
	'promotionRules.update': z.strictObject({
		id: gid.describe('ID of the promotion rule to update.'),
		input: promotionRuleUpdateInputInput.describe(
			'Fields required to create a promotion rule.',
		),
	}),
	'promotionRules.delete': z.strictObject({
		id: gid.describe('The id of the promotion rule to delete.'),
	}),
	'shippingZones.list': z.strictObject({
		filter: shippingZoneFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'shippingZones.get': z.strictObject({
		id: gid.describe('ID of the shipping zone.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
	}),
	'shippingZones.create': z.strictObject({
		input: shippingZoneCreateInputInput.describe(
			'Fields required to create a shipping zone.',
		),
	}),
	'shippingZones.update': z.strictObject({
		id: gid.describe('ID of a shipping zone to update.'),
		input: shippingZoneUpdateInputInput.describe(
			'Fields required to update a shipping zone.',
		),
	}),
	'shippingZones.delete': z.strictObject({
		id: gid.describe('ID of a shipping zone to delete.'),
	}),
	'shippingZones.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of shipping zone IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'shippingMethods.create': z.strictObject({
		input: shippingPriceInputInput.describe(
			'Fields required to create a shipping price.',
		),
	}),
	'shippingMethods.update': z.strictObject({
		id: gid.describe('ID of a shipping price to update.'),
		input: shippingPriceInputInput.describe(
			'Fields required to update a shipping price.',
		),
	}),
	'shippingMethods.updateChannels': z.strictObject({
		id: gid.describe('ID of a shipping method to update.'),
		input: shippingMethodChannelListingInputInput.describe(
			'Fields required to update shipping method channel listings.',
		),
	}),
	'shippingMethods.excludeProducts': z.strictObject({
		id: gid.describe('ID of a shipping price.'),
		input: shippingPriceExcludeProductsInputInput.describe(
			'Exclude products input.',
		),
	}),
	'shippingMethods.includeProducts': z.strictObject({
		id: gid.describe('ID of a shipping price.'),
		products: z
			.array(gid)
			.min(1)
			.describe('List of products which will be removed from excluded list.'),
	}),
	'shippingMethods.delete': z.strictObject({
		id: gid.describe('ID of a shipping price to delete.'),
	}),
	'shippingMethods.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of shipping price IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'taxes.listClasses': z.strictObject({
		sortBy: taxClassSortingInputInput.optional().describe('The order.'),
		filter: taxClassFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'taxes.getClass': z.strictObject({ id: gid.describe('ID of a tax class.') }),
	'taxes.createClass': z.strictObject({
		input: taxClassCreateInputInput.describe(
			'Fields required to create a tax class.',
		),
	}),
	'taxes.updateClass': z.strictObject({
		id: gid.describe('ID of the tax class.'),
		input: taxClassUpdateInputInput.describe(
			'Fields required to update a tax class.',
		),
	}),
	'taxes.deleteClass': z.strictObject({
		id: gid.describe('ID of a tax class to delete.'),
	}),
	'taxes.listCountries': z.strictObject({}),
	'taxes.getCountry': z.strictObject({
		countryCode: country.describe(
			'Country for which to return tax class rates.',
		),
	}),
	'taxes.setCountryRates': z.strictObject({
		countryCode: country.describe(
			'Country in which to update the tax class rates.',
		),
		updateTaxClassRates: z
			.array(taxClassRateInputInput)
			.min(1)
			.describe(
				'The rates, such as {"taxClassId":"VGF4Q2xhc3M6NzI=","rate":21}. A rate of null removes it.',
			),
	}),
	'taxes.deleteCountry': z.strictObject({
		countryCode: country.describe(
			'Country in which to update the tax class rates.',
		),
	}),
	'taxes.listConfigurations': z.strictObject({
		filter: taxConfigurationFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'taxes.getConfiguration': z.strictObject({
		id: gid.describe('ID of a tax configuration.'),
	}),
	'taxes.updateConfiguration': z.strictObject({
		id: gid.describe('ID of the tax configuration.'),
		input: taxConfigurationUpdateInputInput.describe(
			'Fields required to update the tax configuration.',
		),
	}),
	'taxes.setExemption': z.strictObject({
		id: gid.describe('ID of the Checkout or Order object.'),
		taxExemption: z
			.boolean()
			.describe('Determines if a taxes should be exempt.'),
	}),
	'pages.list': z.strictObject({
		sortBy: pageSortingInputInput.optional().describe('The order.'),
		search: z.string().optional().describe('Words to look for.'),
		where: pageWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'pages.get': z
		.strictObject({
			id: gid.optional().describe('ID of the page.'),
			slug: z.string().optional().describe('The slug of the page.'),
			slugLanguageCode: language
				.optional()
				.describe('The language the slug is in, such as NL.'),
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
		})
		.refine(one('id', 'slug'), 'Give exactly one of id, slug'),
	'pages.create': z.strictObject({
		input: pageCreateInputInput.describe('Fields required to create a page.'),
	}),
	'pages.update': z.strictObject({
		id: gid.describe('ID of a page to update.'),
		input: pageInputInput.describe('Fields required to update a page.'),
	}),
	'pages.reorderAttributeValues': z.strictObject({
		attributeId: gid.describe('ID of an attribute.'),
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe(
				'The list of reordering operations for given attribute values.',
			),
		pageId: gid.describe('ID of a page.'),
	}),
	'pages.setPublished': z.strictObject({
		ids: z.array(gid).min(1).describe('List of page IDs to (un)publish.'),
		isPublished: z
			.boolean()
			.describe('Determine if pages will be published or not.'),
	}),
	'pages.delete': z.strictObject({
		id: gid.describe('ID of a page to delete.'),
	}),
	'pages.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of page IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'pageTypes.list': z.strictObject({
		sortBy: pageTypeSortingInputInput.optional().describe('The order.'),
		filter: pageTypeFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'pageTypes.get': z.strictObject({ id: gid.describe('ID of the page type.') }),
	'pageTypes.listAvailableAttributes': z.strictObject({
		id: gid.describe('ID of the page type.'),
		where: attributeWhereInputInput
			.optional()
			.describe(
				'Conditions that must all hold. AND and OR hold lists of more.',
			),
		search: z.string().optional().describe('Words to look for.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'pageTypes.create': z.strictObject({
		input: pageTypeCreateInputInput.describe(
			'Fields required to create page type.',
		),
	}),
	'pageTypes.update': z.strictObject({
		id: gid.describe('ID of the page type to update.'),
		input: pageTypeUpdateInputInput.describe(
			'Fields required to update page type.',
		),
	}),
	'pageTypes.assignAttributes': z.strictObject({
		attributeIds: z
			.array(gid)
			.min(1)
			.describe('The IDs of the attributes to assign.'),
		pageTypeId: gid.describe(
			'ID of the page type to assign the attributes into.',
		),
	}),
	'pageTypes.unassignAttributes': z.strictObject({
		attributeIds: z
			.array(gid)
			.min(1)
			.describe('The IDs of the attributes to unassign.'),
		pageTypeId: gid.describe(
			'ID of the page type from which the attributes should be unassign.',
		),
	}),
	'pageTypes.reorderAttributes': z.strictObject({
		moves: z
			.array(reorderInputInput)
			.min(1)
			.describe('The list of attribute reordering operations.'),
		pageTypeId: gid.describe('ID of a page type.'),
	}),
	'pageTypes.delete': z.strictObject({
		id: gid.describe('ID of the page type to delete.'),
	}),
	'pageTypes.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of page type IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'menus.list': z.strictObject({
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		sortBy: menuSortingInputInput.optional().describe('The order.'),
		filter: menuFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'menus.get': z
		.strictObject({
			channel: z
				.string()
				.optional()
				.describe('The slug of a channel, from channels.list.'),
			id: gid.optional().describe('ID of the menu.'),
			name: z.string().optional().describe("The menu's name."),
			slug: z.string().optional().describe("The menu's slug."),
		})
		.refine(one('id', 'slug', 'name'), 'Give exactly one of id, slug, name'),
	'menus.create': z.strictObject({
		input: menuCreateInputInput.describe('Fields required to create a menu.'),
	}),
	'menus.update': z.strictObject({
		id: gid.describe('ID of a menu to update.'),
		input: menuInputInput.describe('Fields required to update a menu.'),
	}),
	'menus.assign': z.strictObject({
		menu: gid
			.nullable()
			.describe('The id of the menu. null leaves the place empty.'),
		navigationType: z
			.enum(['MAIN', 'SECONDARY'])
			.describe('Type of the navigation bar to assign the menu to.'),
	}),
	'menus.delete': z.strictObject({
		id: gid.describe('ID of a menu to delete.'),
	}),
	'menus.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of menu IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'menuItems.list': z.strictObject({
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
		sortBy: menuItemSortingInputInput.optional().describe('The order.'),
		filter: menuItemFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'menuItems.get': z.strictObject({
		id: gid.describe('ID of the menu item.'),
		channel: z
			.string()
			.optional()
			.describe('The slug of a channel, from channels.list.'),
	}),
	'menuItems.create': z.strictObject({
		input: menuItemCreateInputInput.describe(
			'Fields required to update a menu item. Only one of url, category, page, collection is allowed per item.',
		),
	}),
	'menuItems.update': z
		.strictObject({
			id: gid.describe('ID of a menu item to update.'),
			input: menuItemInputInput.describe(
				'Fields required to update a menu item. Only one of url, category, page, collection is allowed per item.',
			),
		})
		.refine(
			({ input }) => one('category', 'collection', 'page', 'url')(input),
			'Give exactly one of category, collection, page and url, as the others are cleared',
		),
	'menuItems.move': z.strictObject({
		menu: gid.describe('ID of the menu.'),
		moves: z
			.array(menuItemMoveInputInput)
			.min(1)
			.describe('The menu position data.'),
	}),
	'menuItems.delete': z.strictObject({
		id: gid.describe('ID of a menu item to delete.'),
	}),
	'menuItems.bulkDelete': z.strictObject({
		ids: z
			.array(gid)
			.min(1)
			.describe(
				'List of menu item IDs to delete. The number of items is limited to 100 by default. Exceeding the limit returns an INVALID error.',
			),
	}),
	'translations.list': z.strictObject({
		kind: z
			.enum([
				'ATTRIBUTE',
				'ATTRIBUTE_VALUE',
				'CATEGORY',
				'COLLECTION',
				'MENU_ITEM',
				'PAGE',
				'PRODUCT',
				'PRODUCT_MEDIA',
				'PROMOTION',
				'PROMOTION_RULE',
				'SALE',
				'SHIPPING_METHOD',
				'VARIANT',
				'VOUCHER',
			])
			.describe('Kind of objects to retrieve.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.get': z.strictObject({
		id: gid.describe('ID of the object to retrieve.'),
		kind: z
			.enum([
				'ATTRIBUTE',
				'ATTRIBUTE_VALUE',
				'CATEGORY',
				'COLLECTION',
				'MENU_ITEM',
				'PAGE',
				'PRODUCT',
				'PRODUCT_MEDIA',
				'PROMOTION',
				'PROMOTION_RULE',
				'SALE',
				'SHIPPING_METHOD',
				'VARIANT',
				'VOUCHER',
			])
			.describe('Kind of the object to retrieve.'),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.updateProduct': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('Product ID or ProductTranslatableContent ID.'),
			input: translationInputInput.describe(
				'Fields required to update product translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updateVariant': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('ProductVariant ID or ProductVariantTranslatableContent ID.'),
			input: nameTranslationInputInput.describe(
				'Fields required to update product variant translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updateMedia': z.strictObject({
		id: gid.describe('ProductMedia ID or ProductMediaTranslatableContent ID.'),
		input: productMediaTranslationInputInput.describe(
			'Fields required to update product media translations.',
		),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.updateCategory': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('Category ID or CategoryTranslatableContent ID.'),
			input: translationInputInput.describe(
				'Fields required to update category translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updateCollection': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('Collection ID or CollectionTranslatableContent ID.'),
			input: translationInputInput.describe(
				'Fields required to update collection translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updateAttribute': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('Attribute ID or AttributeTranslatableContent ID.'),
			input: nameTranslationInputInput.describe(
				'Fields required to update attribute translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updateAttributeValue': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('AttributeValue ID or AttributeValueTranslatableContent ID.'),
			input: attributeValueTranslationInputInput.describe(
				'Fields required to update attribute value translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updatePage': z.strictObject({
		id: gid.describe('Page ID or PageTranslatableContent ID.'),
		input: pageTranslationInputInput.describe(
			'Fields required to update page translations.',
		),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.updateMenuItem': z.strictObject({
		id: gid.describe('MenuItem ID or MenuItemTranslatableContent ID.'),
		input: nameTranslationInputInput.describe(
			'Fields required to update menu item translations.',
		),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.updateShippingMethod': z.strictObject({
		id: gid.describe(
			'ShippingMethodType ID or ShippingMethodTranslatableContent ID.',
		),
		input: shippingPriceTranslationInputInput.describe(
			'Fields required to update shipping price translations.',
		),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.updateVoucher': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('Voucher ID or VoucherTranslatableContent ID.'),
			input: nameTranslationInputInput.describe(
				'Fields required to update voucher translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updatePromotion': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe('Promotion ID or PromotionTranslatableContent ID.'),
			input: promotionTranslationInputInput.describe(
				'Fields required to update promotion translations.',
			),
			languageCode: language.describe(
				'The language code of Saleor, such as NL, EN_US or PT_BR.',
			),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'translations.updatePromotionRule': z.strictObject({
		id: gid.describe(
			'PromotionRule ID or PromotionRuleTranslatableContent ID.',
		),
		input: promotionRuleTranslationInputInput.describe(
			'Fields required to update promotion rule translations.',
		),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.updateShop': z.strictObject({
		input: shopSettingsTranslationInputInput.describe(
			'Fields required to update shop settings translations.',
		),
		languageCode: language.describe(
			'The language code of Saleor, such as NL, EN_US or PT_BR.',
		),
	}),
	'translations.bulkUpdateProducts': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		translations: z
			.array(productBulkTranslateInputInput)
			.min(1)
			.describe('List of product translations.'),
	}),
	'translations.bulkUpdateVariants': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		translations: z
			.array(productVariantBulkTranslateInputInput)
			.min(1)
			.describe('List of product variant translations.'),
	}),
	'translations.bulkUpdateAttributes': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		translations: z
			.array(attributeBulkTranslateInputInput)
			.min(1)
			.describe('List of attributes translations.'),
	}),
	'translations.bulkUpdateAttributeValues': z.strictObject({
		errorPolicy: z
			.enum(['IGNORE_FAILED', 'REJECT_EVERYTHING', 'REJECT_FAILED_ROWS'])
			.optional()
			.describe(
				'What a faulty row does. REJECT_EVERYTHING, used when left out, changes nothing. REJECT_FAILED_ROWS leaves out faulty rows, and IGNORE_FAILED only the faulty parts of them.',
			),
		translations: z
			.array(attributeValueBulkTranslateInputInput)
			.min(1)
			.describe('List of attribute values translations.'),
	}),
	'metadata.update': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe(
					'The id of any record that has metadata, such as a product, order or customer.',
				),
			input: z
				.array(metadataInputInput)
				.min(1)
				.describe("Fields required to update the object's metadata."),
			type: z
				.enum([
					'ATTRIBUTE',
					'CATEGORY',
					'COLLECTION',
					'ORDER',
					'PRODUCT',
					'PRODUCT_VARIANT',
					'PROMOTION',
					'VOUCHER',
					'WAREHOUSE',
				])
				.optional()
				.describe('The kind of record externalReference is for.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'metadata.delete': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid.optional().describe('The id of the record.'),
			keys: z.array(z.string()).min(1).describe('Metadata keys to delete.'),
			type: z
				.enum([
					'ATTRIBUTE',
					'CATEGORY',
					'COLLECTION',
					'ORDER',
					'PRODUCT',
					'PRODUCT_VARIANT',
					'PROMOTION',
					'VOUCHER',
					'WAREHOUSE',
				])
				.optional()
				.describe('The kind of record externalReference is for.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'metadata.updatePrivate': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe(
					'ID or token (for Order and Checkout) of an object to update. Required unless externalReference is provided.',
				),
			input: z
				.array(metadataInputInput)
				.min(1)
				.describe("Fields required to update the object's metadata."),
			type: z
				.enum([
					'ATTRIBUTE',
					'CATEGORY',
					'COLLECTION',
					'ORDER',
					'PRODUCT',
					'PRODUCT_VARIANT',
					'PROMOTION',
					'VOUCHER',
					'WAREHOUSE',
				])
				.optional()
				.describe('The kind of record externalReference is for.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'metadata.deletePrivate': z
		.strictObject({
			externalReference: z
				.string()
				.optional()
				.describe(
					'The id of the record in another system, as saved in Saleor.',
				),
			id: gid
				.optional()
				.describe(
					'ID or token (for Order and Checkout) of an object to update. Required unless externalReference is provided.',
				),
			keys: z.array(z.string()).min(1).describe('Metadata keys to delete.'),
			type: z
				.enum([
					'ATTRIBUTE',
					'CATEGORY',
					'COLLECTION',
					'ORDER',
					'PRODUCT',
					'PRODUCT_VARIANT',
					'PROMOTION',
					'VOUCHER',
					'WAREHOUSE',
				])
				.optional()
				.describe('The kind of record externalReference is for.'),
		})
		.refine(
			one('id', 'externalReference'),
			'Give exactly one of id, externalReference',
		),
	'files.upload': z.strictObject({
		file: FileInputSchema.describe('The file.'),
	}),
	'webhooks.get': z.strictObject({ id: gid.describe('ID of the webhook.') }),
	'webhooks.listDeliveries': z.strictObject({
		id: gid.describe('ID of the webhook.'),
		sortBy: eventDeliverySortingInputInput.optional().describe('The order.'),
		filter: eventDeliveryFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'webhooks.getSamplePayload': z.strictObject({
		eventType: eventName.describe('The event, such as ORDER_CREATED.'),
	}),
	'webhooks.create': z.strictObject({
		input: webhookCreateInputInput.describe(
			'Fields required to create a webhook.',
		),
	}),
	'webhooks.update': z
		.strictObject({
			id: gid
				.optional()
				.describe(
					'ID of a webhook to update. Cannot be used together with identifier.',
				),
			identifier: z
				.string()
				.optional()
				.describe(
					'App-provided identifier of a webhook to update. Identifiers are unique per app only, so this argument is available exclusively to an app referencing its own webhook; staff users must use id. Cannot be used together with id. Needs Saleor 3.23 or newer.',
				),
			input: webhookUpdateInputInput.describe(
				'Fields required to update a webhook.',
			),
		})
		.refine(one('id', 'identifier'), 'Give exactly one of id, identifier')
		.refine(
			({ input }) =>
				(!input.asyncEvents && !input.syncEvents) ||
				Boolean(input.asyncEvents?.length || input.syncEvents?.length) ||
				input.isActive === false,
			'Empty lists change nothing. Set isActive to false to stop deliveries',
		),
	'webhooks.retryDelivery': z.strictObject({
		id: gid.describe('ID of the event delivery to retry.'),
	}),
	'webhooks.delete': z
		.strictObject({
			id: gid
				.optional()
				.describe(
					'ID of a webhook to delete. Cannot be used together with identifier.',
				),
			identifier: z
				.string()
				.optional()
				.describe(
					'App-provided identifier of a webhook to delete. Identifiers are unique per app only, so this argument is available exclusively to an app referencing its own webhook; staff users must use id. Cannot be used together with id. Needs Saleor 3.23 or newer.',
				),
		})
		.refine(one('id', 'identifier'), 'Give exactly one of id, identifier'),
	'apps.list': z.strictObject({
		filter: appFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		sortBy: appSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'apps.get': z.strictObject({ id: gid.describe('ID of the app.') }),
	'apps.listProblems': z.strictObject({
		id: gid.optional().describe('ID of the app.'),
	}),
	'apps.listExtensions': z.strictObject({
		filter: appExtensionFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'apps.listInstallations': z.strictObject({}),
	'apps.retryInstallation': z.strictObject({
		activateAfterInstallation: z
			.boolean()
			.optional()
			.describe('Determine if app will be set active or not.'),
		id: gid.describe('ID of failed installation.'),
	}),
	'apps.deleteFailedInstallation': z.strictObject({
		id: gid.describe('ID of failed installation to delete.'),
	}),
	'apps.update': z.strictObject({
		id: gid.describe('ID of an app to update.'),
		input: appInputInput.describe('Fields required to update an existing app.'),
	}),
	'apps.activate': z.strictObject({
		id: gid.describe('ID of app to activate.'),
	}),
	'apps.deactivate': z.strictObject({
		id: gid.describe('ID of app to deactivate.'),
	}),
	'apps.reenableSyncWebhooks': z.strictObject({
		appId: gid.describe('The app ID to re-enable sync webhooks for.'),
	}),
	'apps.reportProblem': z.strictObject({
		input: appProblemCreateInputInput.describe(
			'Fields required to create an app problem.',
		),
	}),
	'apps.dismissProblems': z
		.strictObject({
			input: appProblemDismissInputInput.describe(
				'Input for dismissing app problems.',
			),
		})
		.refine(
			({ input }) =>
				Boolean(input.byApp?.ids?.length) !==
				Boolean(input.byApp?.keys?.length),
			'Give ids or keys in byApp',
		),
	'apps.deleteToken': z.strictObject({
		id: gid.describe('ID of an auth token to delete.'),
	}),
	'apps.delete': z.strictObject({
		id: gid.describe('ID of an app to delete.'),
	}),
	'plugins.list': z.strictObject({
		filter: pluginFilterInputInput
			.optional()
			.describe('Conditions that must all hold.'),
		sortBy: pluginSortingInputInput.optional().describe('The order.'),
		after: z
			.string()
			.optional()
			.describe('pageInfo.endCursor of the previous part.'),
		first: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 20 when left out and 100 at most.'),
	}),
	'plugins.get': z.strictObject({ id: gid.describe('ID of the plugin.') }),
	'plugins.update': z.strictObject({
		channelId: gid
			.optional()
			.describe('The id of the channel, from channels.list.'),
		id: gid.describe('ID of plugin to update.'),
		input: pluginUpdateInputInput.describe(
			'Fields required to update a plugin configuration.',
		),
	}),
	'staffRecipients.create': z.strictObject({
		input: staffNotificationRecipientInputInput.describe(
			'Fields required to create a staff notification recipient.',
		),
	}),
	'staffRecipients.update': z.strictObject({
		id: gid.describe('ID of a staff notification recipient to update.'),
		input: staffNotificationRecipientInputInput.describe(
			'Fields required to update a staff notification recipient.',
		),
	}),
	'staffRecipients.delete': z.strictObject({
		id: gid.describe('ID of a staff notification recipient to delete.'),
	}),
	'staffRecipients.list': z.strictObject({}),
};

export const saleorEndpointOutputSchemas = {
	'apps.getCurrent': z.looseObject({
		id: text,
		identifier: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		isActive: flag.nullish(),
		created: text.nullish(),
		version: text.nullish(),
		author: text.nullish(),
		homepageUrl: text.nullish(),
		aboutApp: text.nullish(),
		supportUrl: text.nullish(),
		appUrl: text.nullish(),
		manifestUrl: text.nullish(),
		permissions: z
			.array(z.looseObject({ code: text.nullish(), name: text.nullish() }))
			.nullish(),
		webhooks: z.array(hookReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		headerText: text.nullish(),
		domain: z
			.looseObject({ host: text.nullish(), url: text.nullish() })
			.nullish(),
		defaultCountry: countryReply.nullish(),
		defaultWeightUnit: text.nullish(),
		channelCurrencies: z.array(text).nullish(),
		languages: z
			.array(z.looseObject({ code: text.nullish(), language: text.nullish() }))
			.nullish(),
		fulfillmentAutoApprove: flag.nullish(),
		fulfillmentAllowUnpaid: flag.nullish(),
		trackInventoryByDefault: flag.nullish(),
		version: text.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.getSettings': z.looseObject({
		companyAddress: addrReply.nullish(),
		defaultMailSenderName: text.nullish(),
		defaultMailSenderAddress: text.nullish(),
		customerSetPasswordUrl: text.nullish(),
		enableAccountConfirmationByEmail: flag.nullish(),
		allowLoginWithoutConfirmation: flag.nullish(),
		reserveStockDurationAnonymousUser: count.nullish(),
		reserveStockDurationAuthenticatedUser: count.nullish(),
		limitQuantityPerCheckout: count.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.listCountries': z.looseObject({
		items: z.array(countryReply),
		unreadable: z.array(text).nullish(),
	}),
	'shop.updateSettings': z.looseObject({
		shop: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				headerText: text.nullish(),
				defaultWeightUnit: text.nullish(),
				fulfillmentAutoApprove: flag.nullish(),
				fulfillmentAllowUnpaid: flag.nullish(),
				trackInventoryByDefault: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.setAddress': z.looseObject({
		shop: z.looseObject({ companyAddress: addrReply.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.getGiftCardSettings': z.looseObject({
		expiryType: text.nullish(),
		expiryPeriod: z
			.looseObject({ type: text.nullish(), amount: count.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.updateGiftCardSettings': z.looseObject({
		giftCardSettings: z
			.looseObject({
				expiryType: text.nullish(),
				expiryPeriod: z
					.looseObject({ type: text.nullish(), amount: count.nullish() })
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.getRefundSettings': z.looseObject({
		reasonReferenceType: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.setRefundReasonType': z.looseObject({
		refundSettings: z
			.looseObject({
				reasonReferenceType: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.clearRefundReasonType': z.looseObject({
		refundSettings: z
			.looseObject({
				reasonReferenceType: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.getReturnSettings': z.looseObject({
		reasonReferenceType: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.setReturnReasonType': z.looseObject({
		returnSettings: z
			.looseObject({
				reasonReferenceType: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.clearReturnReasonType': z.looseObject({
		returnSettings: z
			.looseObject({
				reasonReferenceType: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shop.getAddressRules': z.looseObject({
		countryCode: text.nullish(),
		countryName: text.nullish(),
		addressFormat: text.nullish(),
		allowedFields: z.array(text).nullish(),
		requiredFields: z.array(text).nullish(),
		countryAreaType: text.nullish(),
		countryAreaChoices: z
			.array(z.looseObject({ raw: text.nullish(), verbose: text.nullish() }))
			.nullish(),
		cityType: text.nullish(),
		cityChoices: z
			.array(z.looseObject({ raw: text.nullish(), verbose: text.nullish() }))
			.nullish(),
		cityAreaType: text.nullish(),
		cityAreaChoices: z
			.array(z.looseObject({ raw: text.nullish(), verbose: text.nullish() }))
			.nullish(),
		postalCodeType: text.nullish(),
		postalCodeExamples: z.array(text).nullish(),
		postalCodePrefix: text.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.list': z.looseObject({
		items: z.array(channelReply),
		unreadable: z.array(text).nullish(),
	}),
	'channels.get': z.looseObject({
		id: text,
		slug: text.nullish(),
		name: text.nullish(),
		isActive: flag.nullish(),
		currencyCode: text.nullish(),
		defaultCountry: countryReply.nullish(),
		metadata: z.array(metaReply).nullish(),
		countries: z.array(countryReply).nullish(),
		warehouses: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.getSettings': z.looseObject({
		id: text,
		slug: text.nullish(),
		hasOrders: flag.nullish(),
		stockSettings: z
			.looseObject({ allocationStrategy: text.nullish() })
			.nullish(),
		orderSettings: z
			.looseObject({
				automaticallyConfirmAllNewOrders: flag.nullish(),
				automaticallyFulfillNonShippableGiftCard: flag.nullish(),
				expireOrdersAfter: count.nullish(),
				markAsPaidStrategy: text.nullish(),
				deleteExpiredOrdersAfter: count.nullish(),
				allowUnpaidOrders: flag.nullish(),
				includeDraftOrderInVoucherUsage: flag.nullish(),
			})
			.nullish(),
		checkoutSettings: z
			.looseObject({
				useLegacyErrorFlow: flag.nullish(),
				automaticallyCompleteFullyPaidCheckouts: flag.nullish(),
			})
			.nullish(),
		paymentSettings: z
			.looseObject({ defaultTransactionFlowStrategy: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.create': z.looseObject({
		channel: channelReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.update': z.looseObject({
		channel: channelReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.activate': z.looseObject({
		channel: z
			.looseObject({
				id: text.nullish(),
				slug: text.nullish(),
				isActive: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.deactivate': z.looseObject({
		channel: z
			.looseObject({
				id: text.nullish(),
				slug: text.nullish(),
				isActive: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.reorderWarehouses': z.looseObject({
		channel: z
			.looseObject({
				id: text.nullish(),
				slug: text.nullish(),
				warehouses: z
					.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'channels.delete': z.looseObject({
		channel: z
			.looseObject({ id: text.nullish(), slug: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(productRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'products.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		externalReference: text.nullish(),
		description: text.nullish(),
		seoTitle: text.nullish(),
		seoDescription: text.nullish(),
		created: text.nullish(),
		updatedAt: text.nullish(),
		weight: weightReply.nullish(),
		category: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		productType: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		collections: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		defaultVariant: z.looseObject({ id: text.nullish() }).nullish(),
		taxClass: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		attributes: z.array(attrReply).nullish(),
		media: z.array(mediaReply).nullish(),
		channelListings: z.array(plistingReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.listVariants': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(variantLineReply),
		unreadable: z.array(text).nullish(),
	}),
	'products.create': z.looseObject({
		product: productRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.update': z.looseObject({
		product: productRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.updateChannels': z.looseObject({
		product: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				channelListings: z.array(plistingReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.delete': z.looseObject({
		product: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.bulkCreate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					product: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'products.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'products.reorderVariants': z.looseObject({
		product: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.setDefaultVariant': z.looseObject({
		product: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				defaultVariant: z.looseObject({ id: text.nullish() }).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.reorderAttributeValues': z.looseObject({
		product: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'products.getPrivateMetadata': z.looseObject({
		id: text,
		privateMetadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(variantLineReply),
		unreadable: z.array(text).nullish(),
	}),
	'variants.get': z.looseObject({
		id: text,
		name: text.nullish(),
		sku: text.nullish(),
		externalReference: text.nullish(),
		created: text.nullish(),
		updatedAt: text.nullish(),
		trackInventory: flag.nullish(),
		quantityLimitPerCustomer: count.nullish(),
		weight: weightReply.nullish(),
		product: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		attributes: z.array(attrReply).nullish(),
		media: z.array(mediaReply).nullish(),
		channelListings: z.array(vlistingReply).nullish(),
		stocks: z.array(stockReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.create': z.looseObject({
		productVariant: variantRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.update': z.looseObject({
		productVariant: variantRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.setTrackInventory': z.looseObject({
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
				externalReference: text.nullish(),
				trackInventory: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.updateChannels': z.looseObject({
		variant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				channelListings: z.array(vlistingReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.setAvailability': z.looseObject({
		variant: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.delete': z.looseObject({
		productVariant: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.bulkCreate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					productVariant: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							sku: text.nullish(),
						})
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								field: text.nullish(),
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'variants.bulkUpdate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					productVariant: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							sku: text.nullish(),
						})
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								field: text.nullish(),
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'variants.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'variants.reorderAttributeValues': z.looseObject({
		productVariant: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.addMedia': z.looseObject({
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				media: z.array(mediaReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.removeMedia': z.looseObject({
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				media: z.array(mediaReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'variants.getPrivateMetadata': z.looseObject({
		id: text,
		privateMetadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'stocks.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				quantity: count.nullish(),
				quantityAllocated: count.nullish(),
				quantityReserved: count.nullish(),
				warehouse: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				productVariant: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						sku: text.nullish(),
						product: z
							.looseObject({ id: text.nullish(), name: text.nullish() })
							.nullish(),
					})
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'stocks.get': z.looseObject({
		id: text,
		quantity: count.nullish(),
		quantityAllocated: count.nullish(),
		quantityReserved: count.nullish(),
		warehouse: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
				product: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'stocks.create': z.looseObject({
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
				stocks: z.array(stockReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'stocks.set': z.looseObject({
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
				stocks: z.array(stockReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'stocks.bulkSet': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					stock: z
						.looseObject({ id: text.nullish(), quantity: count.nullish() })
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								field: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'stocks.delete': z.looseObject({
		productVariant: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
				stocks: z.array(stockReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'media.create': z.looseObject({
		media: mediaReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'media.update': z.looseObject({
		media: mediaReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'media.reorder': z.looseObject({
		media: z.array(mediaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'media.delete': z.looseObject({
		media: z.looseObject({ id: text.nullish() }).nullish(),
		product: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'media.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'productTypes.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(ptypeReply),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		kind: text.nullish(),
		isShippingRequired: flag.nullish(),
		weight: weightReply.nullish(),
		taxClass: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		productAttributes: z
			.array(
				z.looseObject({
					id: text.nullish(),
					slug: text.nullish(),
					name: text.nullish(),
					inputType: text.nullish(),
				}),
			)
			.nullish(),
		assignedVariantAttributes: z
			.array(
				z.looseObject({
					variantSelection: flag.nullish(),
					attribute: z
						.looseObject({
							id: text.nullish(),
							slug: text.nullish(),
							name: text.nullish(),
							inputType: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.listAvailableAttributes': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(attrRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.create': z.looseObject({
		productType: ptypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.update': z.looseObject({
		productType: ptypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.assignAttributes': z.looseObject({
		productType: ptypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.updateAttributes': z.looseObject({
		productType: ptypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.unassignAttributes': z.looseObject({
		productType: ptypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.reorderAttributes': z.looseObject({
		productType: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.delete': z.looseObject({
		productType: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'productTypes.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'categories.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(categoryReply),
		unreadable: z.array(text).nullish(),
	}),
	'categories.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		description: text.nullish(),
		seoTitle: text.nullish(),
		seoDescription: text.nullish(),
		level: count.nullish(),
		updatedAt: text.nullish(),
		parent: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		backgroundImage: z
			.looseObject({ url: text.nullish(), alt: text.nullish() })
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'categories.listChildren': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(categoryReply),
		unreadable: z.array(text).nullish(),
	}),
	'categories.create': z.looseObject({
		category: categoryReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'categories.update': z.looseObject({
		category: categoryReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'categories.delete': z.looseObject({
		category: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'categories.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'collections.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(collectionReply),
		unreadable: z.array(text).nullish(),
	}),
	'collections.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		description: text.nullish(),
		seoTitle: text.nullish(),
		seoDescription: text.nullish(),
		backgroundImage: z
			.looseObject({ url: text.nullish(), alt: text.nullish() })
			.nullish(),
		channelListings: z
			.array(
				z.looseObject({
					id: text.nullish(),
					isPublished: flag.nullish(),
					publishedAt: text.nullish(),
					channel: z
						.looseObject({ id: text.nullish(), slug: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.listProducts': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(productRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'collections.create': z.looseObject({
		collection: collectionReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.update': z.looseObject({
		collection: collectionReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.updateChannels': z.looseObject({
		collection: collectionReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.addProducts': z.looseObject({
		collection: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.removeProducts': z.looseObject({
		collection: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.reorderProducts': z.looseObject({
		collection: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.delete': z.looseObject({
		collection: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'collections.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'attributes.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(attrRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.get': z.looseObject({
		id: text,
		slug: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		inputType: text.nullish(),
		entityType: text.nullish(),
		unit: text.nullish(),
		externalReference: text.nullish(),
		withChoices: flag.nullish(),
		valueRequired: flag.nullish(),
		visibleInStorefront: flag.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.listValues': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(valueReply),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.create': z.looseObject({
		attribute: attrRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.update': z.looseObject({
		attribute: attrRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.reorderValues': z.looseObject({
		attribute: attrRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.delete': z.looseObject({
		attribute: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributes.bulkCreate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					attribute: z
						.looseObject({
							id: text.nullish(),
							slug: text.nullish(),
							name: text.nullish(),
						})
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'attributes.bulkUpdate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					attribute: z
						.looseObject({
							id: text.nullish(),
							slug: text.nullish(),
							name: text.nullish(),
						})
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'attributes.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'attributeValues.create': z.looseObject({
		attributeValue: valueReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributeValues.update': z.looseObject({
		attributeValue: valueReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributeValues.delete': z.looseObject({
		attributeValue: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'attributeValues.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'warehouses.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(warehouseReply),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		email: text.nullish(),
		externalReference: text.nullish(),
		isPrivate: flag.nullish(),
		clickAndCollectOption: text.nullish(),
		address: addrReply.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.listStocks': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				quantity: count.nullish(),
				quantityAllocated: count.nullish(),
				quantityReserved: count.nullish(),
				productVariant: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						sku: text.nullish(),
						product: z
							.looseObject({ id: text.nullish(), name: text.nullish() })
							.nullish(),
					})
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.create': z.looseObject({
		warehouse: warehouseReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.update': z.looseObject({
		warehouse: warehouseReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.setPickup': z.looseObject({
		warehouse: warehouseReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.assignShippingZones': z.looseObject({
		warehouse: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.unassignShippingZones': z.looseObject({
		warehouse: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'warehouses.delete': z.looseObject({
		warehouse: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(orderRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'orders.get': z.looseObject({
		id: text,
		number: text.nullish(),
		created: text.nullish(),
		updatedAt: text.nullish(),
		status: text.nullish(),
		statusDisplay: text.nullish(),
		origin: text.nullish(),
		original: text.nullish(),
		externalReference: text.nullish(),
		checkoutId: text.nullish(),
		paymentStatus: text.nullish(),
		chargeStatus: text.nullish(),
		authorizeStatus: text.nullish(),
		isPaid: flag.nullish(),
		userEmail: text.nullish(),
		user: z
			.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
			})
			.nullish(),
		channel: channelRefReply.nullish(),
		languageCodeEnum: text.nullish(),
		customerNote: text.nullish(),
		billingAddress: addrReply.nullish(),
		shippingAddress: addrReply.nullish(),
		shippingMethodName: text.nullish(),
		collectionPointName: text.nullish(),
		isShippingRequired: flag.nullish(),
		weight: weightReply.nullish(),
		lines: z.array(lineReply).nullish(),
		fulfillments: z.array(fulfillmentReply).nullish(),
		discounts: z.array(discountReply).nullish(),
		voucherCode: text.nullish(),
		giftCards: z
			.array(
				z.looseObject({ id: text.nullish(), last4CodeChars: text.nullish() }),
			)
			.nullish(),
		subtotal: taxedReply.nullish(),
		shippingPrice: taxedReply.nullish(),
		total: taxedReply.nullish(),
		undiscountedTotal: taxedReply.nullish(),
		totalAuthorized: moneyReply.nullish(),
		totalCharged: moneyReply.nullish(),
		totalCanceled: moneyReply.nullish(),
		totalBalance: moneyReply.nullish(),
		totalGrantedRefund: moneyReply.nullish(),
		totalRefunded: moneyReply.nullish(),
		grantedRefunds: z.array(grantReply).nullish(),
		invoices: z.array(invoiceReply).nullish(),
		transactions: z.array(txReply).nullish(),
		actions: z.array(text).nullish(),
		canFinalize: flag.nullish(),
		taxExemption: flag.nullish(),
		displayGrossPrices: flag.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.listEvents': z.looseObject({
		id: text,
		events: z.array(orderEventReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.getPrivateMetadata': z.looseObject({
		id: text,
		privateMetadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.update': z.looseObject({
		order: orderRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.confirm': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.cancel': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.bulkCancel': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'orders.markAsPaid': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.addNote': z.looseObject({
		event: orderEventReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.updateNote': z.looseObject({
		event: orderEventReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.setShipping': z.looseObject({
		order: z
			.looseObject({
				id: text.nullish(),
				number: text.nullish(),
				status: text.nullish(),
				paymentStatus: text.nullish(),
				total: taxedReply.nullish(),
				totalBalance: moneyReply.nullish(),
				shippingMethodName: text.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.addLines': z.looseObject({
		order: orderRefReply.nullish(),
		orderLines: z.array(lineReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.updateLine': z.looseObject({
		order: orderRefReply.nullish(),
		orderLine: lineReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.deleteLine': z.looseObject({
		order: orderRefReply.nullish(),
		orderLine: z.looseObject({ id: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.addDiscount': z.looseObject({
		order: z
			.looseObject({
				id: text.nullish(),
				number: text.nullish(),
				status: text.nullish(),
				paymentStatus: text.nullish(),
				total: taxedReply.nullish(),
				totalBalance: moneyReply.nullish(),
				discounts: z.array(discountReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.updateDiscount': z.looseObject({
		order: z
			.looseObject({
				id: text.nullish(),
				number: text.nullish(),
				status: text.nullish(),
				paymentStatus: text.nullish(),
				total: taxedReply.nullish(),
				totalBalance: moneyReply.nullish(),
				discounts: z.array(discountReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.deleteDiscount': z.looseObject({
		order: z
			.looseObject({
				id: text.nullish(),
				number: text.nullish(),
				status: text.nullish(),
				paymentStatus: text.nullish(),
				total: taxedReply.nullish(),
				totalBalance: moneyReply.nullish(),
				discounts: z.array(discountReply).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.setLineDiscount': z.looseObject({
		order: orderRefReply.nullish(),
		orderLine: lineReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.deleteLineDiscount': z.looseObject({
		order: orderRefReply.nullish(),
		orderLine: lineReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'orders.bulkCreate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					order: z
						.looseObject({
							id: text.nullish(),
							number: text.nullish(),
							externalReference: text.nullish(),
						})
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'draftOrders.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(orderRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'draftOrders.create': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'draftOrders.update': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'draftOrders.complete': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'draftOrders.delete': z.looseObject({
		order: z
			.looseObject({ id: text.nullish(), number: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'draftOrders.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'fulfillments.create': z.looseObject({
		fulfillments: z.array(fulfillmentReply).nullish(),
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'fulfillments.approve': z.looseObject({
		fulfillment: fulfillmentReply.nullish(),
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'fulfillments.setTracking': z.looseObject({
		fulfillment: fulfillmentReply.nullish(),
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'fulfillments.cancel': z.looseObject({
		fulfillment: fulfillmentReply.nullish(),
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'fulfillments.returnProducts': z.looseObject({
		returnFulfillment: fulfillmentReply.nullish(),
		replaceFulfillment: fulfillmentReply.nullish(),
		order: orderRefReply.nullish(),
		replaceOrder: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'refunds.create': z.looseObject({
		grantedRefund: grantReply.nullish(),
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'refunds.update': z.looseObject({
		grantedRefund: grantReply.nullish(),
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'refunds.send': z.looseObject({
		transaction: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				message: text.nullish(),
				pspReference: text.nullish(),
				createdAt: text.nullish(),
				modifiedAt: text.nullish(),
				actions: z.array(text).nullish(),
				externalUrl: text.nullish(),
				authorizedAmount: moneyReply.nullish(),
				authorizePendingAmount: moneyReply.nullish(),
				chargedAmount: moneyReply.nullish(),
				chargePendingAmount: moneyReply.nullish(),
				refundedAmount: moneyReply.nullish(),
				refundPendingAmount: moneyReply.nullish(),
				canceledAmount: moneyReply.nullish(),
				cancelPendingAmount: moneyReply.nullish(),
				events: z
					.array(
						z.looseObject({
							type: text.nullish(),
							createdAt: text.nullish(),
							amount: z
								.looseObject({
									amount: count.nullish(),
									currency: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'invoices.create': z.looseObject({
		invoice: invoiceReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'invoices.request': z.looseObject({
		invoice: invoiceReply.nullish(),
		order: z
			.looseObject({ id: text.nullish(), number: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'invoices.update': z.looseObject({
		invoice: invoiceReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'invoices.send': z.looseObject({
		invoice: invoiceReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'invoices.requestDeletion': z.looseObject({
		invoice: z
			.looseObject({
				id: text.nullish(),
				number: text.nullish(),
				status: text.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'invoices.delete': z.looseObject({
		invoice: z
			.looseObject({ id: text.nullish(), number: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'transactions.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				message: text.nullish(),
				pspReference: text.nullish(),
				createdAt: text.nullish(),
				modifiedAt: text.nullish(),
				actions: z.array(text).nullish(),
				externalUrl: text.nullish(),
				authorizedAmount: moneyReply.nullish(),
				authorizePendingAmount: moneyReply.nullish(),
				chargedAmount: moneyReply.nullish(),
				chargePendingAmount: moneyReply.nullish(),
				refundedAmount: moneyReply.nullish(),
				refundPendingAmount: moneyReply.nullish(),
				canceledAmount: moneyReply.nullish(),
				cancelPendingAmount: moneyReply.nullish(),
				order: z
					.looseObject({ id: text.nullish(), number: text.nullish() })
					.nullish(),
				checkout: z.looseObject({ id: text.nullish() }).nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'transactions.get': z.looseObject({
		id: text,
		name: text.nullish(),
		message: text.nullish(),
		pspReference: text.nullish(),
		createdAt: text.nullish(),
		modifiedAt: text.nullish(),
		actions: z.array(text).nullish(),
		externalUrl: text.nullish(),
		authorizedAmount: moneyReply.nullish(),
		authorizePendingAmount: moneyReply.nullish(),
		chargedAmount: moneyReply.nullish(),
		chargePendingAmount: moneyReply.nullish(),
		refundedAmount: moneyReply.nullish(),
		refundPendingAmount: moneyReply.nullish(),
		canceledAmount: moneyReply.nullish(),
		cancelPendingAmount: moneyReply.nullish(),
		order: z
			.looseObject({ id: text.nullish(), number: text.nullish() })
			.nullish(),
		checkout: z.looseObject({ id: text.nullish() }).nullish(),
		events: z.array(txEventReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'transactions.create': z.looseObject({
		transaction: txReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'transactions.update': z.looseObject({
		transaction: txReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'transactions.reportEvent': z.looseObject({
		alreadyProcessed: flag.nullish(),
		transaction: txReply.nullish(),
		transactionEvent: txEventReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'transactions.requestAction': z.looseObject({
		transaction: txReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(checkoutRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.get': z.looseObject({
		id: text,
		created: text.nullish(),
		updatedAt: text.nullish(),
		email: text.nullish(),
		user: z
			.looseObject({ id: text.nullish(), email: text.nullish() })
			.nullish(),
		channel: channelRefReply.nullish(),
		languageCode: text.nullish(),
		quantity: count.nullish(),
		isShippingRequired: flag.nullish(),
		customerNote: text.nullish(),
		billingAddress: addrReply.nullish(),
		shippingAddress: addrReply.nullish(),
		lines: z.array(clineReply).nullish(),
		voucherCode: text.nullish(),
		discount: moneyReply.nullish(),
		discountName: text.nullish(),
		giftCards: z
			.array(
				z.looseObject({ id: text.nullish(), last4CodeChars: text.nullish() }),
			)
			.nullish(),
		chargeStatus: text.nullish(),
		authorizeStatus: text.nullish(),
		stockReservationExpires: text.nullish(),
		taxExemption: flag.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.getTotals': z.looseObject({
		id: text,
		subtotalPrice: taxedReply.nullish(),
		shippingPrice: taxedReply.nullish(),
		totalPrice: taxedReply.nullish(),
		totalBalance: moneyReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.listShippingMethods': z.looseObject({
		id: text,
		shippingMethods: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					price: moneyReply.nullish(),
					minimumDeliveryDays: count.nullish(),
					maximumDeliveryDays: count.nullish(),
				}),
			)
			.nullish(),
		availableCollectionPoints: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					address: addrReply.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.getPrivateMetadata': z.looseObject({
		id: text,
		privateMetadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.create': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.createFromOrder': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unavailableVariants: z
			.array(
				z.looseObject({
					message: text.nullish(),
					code: text.nullish(),
					variantId: text.nullish(),
					lineId: text.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.addLines': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.updateLines': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.deleteLines': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.setEmail': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.setShippingAddress': z.looseObject({
		checkout: z
			.looseObject({ id: text.nullish(), shippingAddress: addrReply.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.setBillingAddress': z.looseObject({
		checkout: z
			.looseObject({ id: text.nullish(), billingAddress: addrReply.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.setDeliveryMethod': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.setLanguage': z.looseObject({
		checkout: z
			.looseObject({ id: text.nullish(), languageCode: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.setNote': z.looseObject({
		checkout: z
			.looseObject({ id: text.nullish(), customerNote: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.attachCustomer': z.looseObject({
		checkout: z
			.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				user: z.looseObject({ id: text.nullish() }).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.detachCustomer': z.looseObject({
		checkout: z
			.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				user: z.looseObject({ id: text.nullish() }).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.addPromoCode': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.removePromoCode': z.looseObject({
		checkout: checkoutRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.complete': z.looseObject({
		order: orderRefReply.nullish(),
		confirmationNeeded: flag.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.createOrder': z.looseObject({
		order: orderRefReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'checkouts.delete': z.looseObject({
		done: flag.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(customerRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'customers.get': z.looseObject({
		id: text,
		email: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		isActive: flag.nullish(),
		isConfirmed: flag.nullish(),
		isStaff: flag.nullish(),
		dateJoined: text.nullish(),
		updatedAt: text.nullish(),
		lastLogin: text.nullish(),
		externalReference: text.nullish(),
		languageCode: text.nullish(),
		note: text.nullish(),
		defaultShippingAddress: z.looseObject({ id: text.nullish() }).nullish(),
		defaultBillingAddress: z.looseObject({ id: text.nullish() }).nullish(),
		addresses: z
			.array(
				z.looseObject({
					id: text.nullish(),
					firstName: text.nullish(),
					lastName: text.nullish(),
					companyName: text.nullish(),
					streetAddress1: text.nullish(),
					streetAddress2: text.nullish(),
					city: text.nullish(),
					cityArea: text.nullish(),
					postalCode: text.nullish(),
					country: countryReply.nullish(),
					countryArea: text.nullish(),
					phone: text.nullish(),
					isDefaultShippingAddress: flag.nullish(),
					isDefaultBillingAddress: flag.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.listOrders': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(orderRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'customers.listGiftCards': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(giftReply),
		unreadable: z.array(text).nullish(),
	}),
	'customers.listEvents': z.looseObject({
		id: text,
		events: z
			.array(
				z.looseObject({
					id: text.nullish(),
					date: text.nullish(),
					type: text.nullish(),
					message: text.nullish(),
					count: count.nullish(),
					order: z
						.looseObject({ id: text.nullish(), number: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.getPrivateMetadata': z.looseObject({
		id: text,
		privateMetadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.create': z.looseObject({
		user: customerRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.createAndInvite': z.looseObject({
		user: customerRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.update': z.looseObject({
		user: customerRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.updateAccess': z.looseObject({
		user: customerRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.bulkUpdate': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					customer: z
						.looseObject({ id: text.nullish(), email: text.nullish() })
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'customers.setActive': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'customers.delete': z.looseObject({
		user: z
			.looseObject({ id: text.nullish(), email: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customers.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'addresses.get': z.looseObject({
		id: text,
		firstName: text.nullish(),
		lastName: text.nullish(),
		companyName: text.nullish(),
		streetAddress1: text.nullish(),
		streetAddress2: text.nullish(),
		city: text.nullish(),
		cityArea: text.nullish(),
		postalCode: text.nullish(),
		country: countryReply.nullish(),
		countryArea: text.nullish(),
		phone: text.nullish(),
		isDefaultShippingAddress: flag.nullish(),
		isDefaultBillingAddress: flag.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'addresses.create': z.looseObject({
		address: addrReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'addresses.update': z.looseObject({
		address: addrReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'addresses.setDefault': z.looseObject({
		user: z
			.looseObject({
				id: text.nullish(),
				defaultShippingAddress: z.looseObject({ id: text.nullish() }).nullish(),
				defaultBillingAddress: z.looseObject({ id: text.nullish() }).nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'addresses.delete': z.looseObject({
		address: z.looseObject({ id: text.nullish() }).nullish(),
		user: z.looseObject({ id: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(ctypeReply),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		isDefault: flag.nullish(),
		attributes: z
			.array(
				z.looseObject({
					id: text.nullish(),
					slug: text.nullish(),
					name: text.nullish(),
					inputType: text.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.create': z.looseObject({
		customerType: ctypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.update': z.looseObject({
		customerType: ctypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.assignAttributes': z.looseObject({
		customerType: ctypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.unassignAttributes': z.looseObject({
		customerType: ctypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.reorderAttributes': z.looseObject({
		customerType: ctypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'customerTypes.delete': z.looseObject({
		customerType: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(giftReply),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.get': z.looseObject({
		id: text,
		last4CodeChars: text.nullish(),
		isActive: flag.nullish(),
		created: text.nullish(),
		lastUsedOn: text.nullish(),
		expiryDate: text.nullish(),
		createdByEmail: text.nullish(),
		initialBalance: moneyReply.nullish(),
		currentBalance: moneyReply.nullish(),
		boughtInChannel: text.nullish(),
		tags: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		product: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		events: z.array(giftEventReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.listCurrencies': z.looseObject({ items: z.array(text) }),
	'giftCards.listTags': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(z.looseObject({ id: text.nullish(), name: text.nullish() })),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.create': z.looseObject({
		giftCard: giftReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.bulkCreate': z.looseObject({
		count: count.nullish(),
		giftCards: z
			.array(
				z.looseObject({
					id: text.nullish(),
					last4CodeChars: text.nullish(),
					isActive: flag.nullish(),
					initialBalance: moneyReply.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftCards.update': z.looseObject({
		giftCard: giftReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.adjustBalance': z.looseObject({
		giftCard: giftReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.activate': z.looseObject({
		giftCard: z
			.looseObject({ id: text.nullish(), isActive: flag.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.deactivate': z.looseObject({
		giftCard: z
			.looseObject({ id: text.nullish(), isActive: flag.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.bulkActivate': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftCards.bulkDeactivate': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'giftCards.resend': z.looseObject({
		giftCard: z.looseObject({ id: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.assignCustomer': z.looseObject({
		giftCard: z.looseObject({ id: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.unassignCustomer': z.looseObject({
		giftCard: z.looseObject({ id: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.addNote': z.looseObject({
		event: giftEventReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.delete': z.looseObject({
		giftCard: z.looseObject({ id: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'giftCards.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'vouchers.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(voucherReply),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.get': z.looseObject({
		id: text,
		name: text.nullish(),
		code: text.nullish(),
		type: text.nullish(),
		discountValueType: text.nullish(),
		usageLimit: count.nullish(),
		used: count.nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		applyOncePerOrder: flag.nullish(),
		applyOncePerCustomer: flag.nullish(),
		singleUse: flag.nullish(),
		onlyForStaff: flag.nullish(),
		minCheckoutItemsQuantity: count.nullish(),
		countries: z.array(countryReply).nullish(),
		channelListings: z
			.array(
				z.looseObject({
					id: text.nullish(),
					channel: z
						.looseObject({ id: text.nullish(), slug: text.nullish() })
						.nullish(),
					discountValue: count.nullish(),
					currency: text.nullish(),
					minSpent: moneyReply.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.listCodes': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				code: text.nullish(),
				used: count.nullish(),
				isActive: flag.nullish(),
				createdAt: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.listProducts': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.listVariants': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				sku: text.nullish(),
				product: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.listCategories': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.listCollections': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.create': z.looseObject({
		voucher: voucherReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.update': z.looseObject({
		voucher: voucherReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.updateChannels': z.looseObject({
		voucher: voucherReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.addItems': z.looseObject({
		voucher: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.removeItems': z.looseObject({
		voucher: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.deleteCodes': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'vouchers.delete': z.looseObject({
		voucher: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'vouchers.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'promotions.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(promotionReply),
		unreadable: z.array(text).nullish(),
	}),
	'promotions.get': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		description: open.nullish(),
		startDate: text.nullish(),
		endDate: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		rules: z.array(ruleReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'promotions.create': z.looseObject({
		promotion: promotionReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'promotions.update': z.looseObject({
		promotion: promotionReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'promotions.delete': z.looseObject({
		promotion: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'promotions.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'promotionRules.create': z.looseObject({
		promotionRule: ruleReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'promotionRules.update': z.looseObject({
		promotionRule: ruleReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'promotionRules.delete': z.looseObject({
		promotionRule: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingZones.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(zoneReply),
		unreadable: z.array(text).nullish(),
	}),
	'shippingZones.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		default: flag.nullish(),
		countries: z.array(countryReply).nullish(),
		channels: z
			.array(z.looseObject({ id: text.nullish(), slug: text.nullish() }))
			.nullish(),
		warehouses: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
		shippingMethods: z.array(shipReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingZones.create': z.looseObject({
		shippingZone: zoneReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingZones.update': z.looseObject({
		shippingZone: zoneReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingZones.delete': z.looseObject({
		shippingZone: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingZones.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'shippingMethods.create': z.looseObject({
		shippingMethod: shipReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingMethods.update': z.looseObject({
		shippingMethod: shipReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingMethods.updateChannels': z.looseObject({
		shippingMethod: shipReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingMethods.excludeProducts': z.looseObject({
		shippingMethod: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingMethods.includeProducts': z.looseObject({
		shippingMethod: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingMethods.delete': z.looseObject({
		shippingMethod: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'shippingMethods.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'taxes.listClasses': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(taxClassReply),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.getClass': z.looseObject({
		id: text,
		name: text.nullish(),
		countries: z.array(ratesReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.createClass': z.looseObject({
		taxClass: taxClassReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.updateClass': z.looseObject({
		taxClass: taxClassReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.deleteClass': z.looseObject({
		taxClass: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.listCountries': z.looseObject({
		items: z.array(
			z.looseObject({
				country: countryReply.nullish(),
				taxClassCountryRates: z
					.array(
						z.looseObject({
							rate: count.nullish(),
							taxClass: z
								.looseObject({ id: text.nullish(), name: text.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.getCountry': z.looseObject({
		country: countryReply.nullish(),
		taxClassCountryRates: z
			.array(
				z.looseObject({
					rate: count.nullish(),
					taxClass: z
						.looseObject({ id: text.nullish(), name: text.nullish() })
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.setCountryRates': z.looseObject({
		taxCountryConfiguration: z
			.looseObject({
				country: countryReply.nullish(),
				taxClassCountryRates: z
					.array(
						z.looseObject({
							rate: count.nullish(),
							taxClass: z
								.looseObject({ id: text.nullish(), name: text.nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.deleteCountry': z.looseObject({
		taxCountryConfiguration: z
			.looseObject({ country: countryReply.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.listConfigurations': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(taxConfReply),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.getConfiguration': z.looseObject({
		id: text,
		channel: z
			.looseObject({ id: text.nullish(), slug: text.nullish() })
			.nullish(),
		chargeTaxes: flag.nullish(),
		taxCalculationStrategy: text.nullish(),
		taxAppId: text.nullish(),
		displayGrossPrices: flag.nullish(),
		pricesEnteredWithTax: flag.nullish(),
		countries: z
			.array(
				z.looseObject({
					country: countryReply.nullish(),
					chargeTaxes: flag.nullish(),
					taxCalculationStrategy: text.nullish(),
					taxAppId: text.nullish(),
					displayGrossPrices: flag.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.updateConfiguration': z.looseObject({
		taxConfiguration: taxConfReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'taxes.setExemption': z.looseObject({
		taxableObject: z
			.looseObject({ id: text.nullish(), total: taxedReply.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pages.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(pageRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'pages.get': z.looseObject({
		id: text,
		title: text.nullish(),
		slug: text.nullish(),
		isPublished: flag.nullish(),
		publishedAt: text.nullish(),
		created: text.nullish(),
		seoTitle: text.nullish(),
		seoDescription: text.nullish(),
		content: text.nullish(),
		pageType: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		attributes: z.array(attrReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pages.create': z.looseObject({
		page: pageRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pages.update': z.looseObject({
		page: pageRowReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pages.reorderAttributeValues': z.looseObject({
		page: z
			.looseObject({ id: text.nullish(), title: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pages.setPublished': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pages.delete': z.looseObject({
		page: z
			.looseObject({ id: text.nullish(), title: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pages.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'pageTypes.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(pageTypeReply),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		attributes: z
			.array(
				z.looseObject({
					id: text.nullish(),
					slug: text.nullish(),
					name: text.nullish(),
					inputType: text.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		hasPages: flag.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.listAvailableAttributes': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(attrRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.create': z.looseObject({
		pageType: pageTypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.update': z.looseObject({
		pageType: pageTypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.assignAttributes': z.looseObject({
		pageType: pageTypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.unassignAttributes': z.looseObject({
		pageType: pageTypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.reorderAttributes': z.looseObject({
		pageType: pageTypeReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.delete': z.looseObject({
		pageType: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'pageTypes.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'menus.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'menus.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		items: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					level: count.nullish(),
					url: text.nullish(),
					category: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
					collection: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
					page: z
						.looseObject({
							id: text.nullish(),
							title: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
					children: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								level: count.nullish(),
								url: text.nullish(),
								category: z
									.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									})
									.nullish(),
								collection: z
									.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									})
									.nullish(),
								page: z
									.looseObject({
										id: text.nullish(),
										title: text.nullish(),
										slug: text.nullish(),
									})
									.nullish(),
								children: z.array(itemRefReply).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menus.create': z.looseObject({
		menu: menuReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menus.update': z.looseObject({
		menu: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menus.assign': z.looseObject({
		menu: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menus.delete': z.looseObject({
		menu: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menus.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'menuItems.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				level: count.nullish(),
				url: text.nullish(),
				category: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				collection: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				page: z
					.looseObject({
						id: text.nullish(),
						title: text.nullish(),
						slug: text.nullish(),
					})
					.nullish(),
				menu: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'menuItems.get': z.looseObject({
		id: text,
		name: text.nullish(),
		level: count.nullish(),
		url: text.nullish(),
		category: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		collection: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		page: z
			.looseObject({
				id: text.nullish(),
				title: text.nullish(),
				slug: text.nullish(),
			})
			.nullish(),
		menu: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
		parent: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		children: z.array(itemRefReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menuItems.create': z.looseObject({
		menuItem: itemReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menuItems.update': z.looseObject({
		menuItem: itemReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menuItems.move': z.looseObject({
		menu: menuReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menuItems.delete': z.looseObject({
		menuItem: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'menuItems.bulkDelete': z.looseObject({
		count: count.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'translations.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				productId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				seoTitle: text.nullish(),
				seoDescription: text.nullish(),
				description: text.nullish(),
				translation: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
						seoTitle: text.nullish(),
						seoDescription: text.nullish(),
						description: text.nullish(),
					})
					.nullish(),
				collectionId: text.nullish(),
				categoryId: text.nullish(),
				attributeId: text.nullish(),
				attributeValueId: text.nullish(),
				richText: text.nullish(),
				plainText: text.nullish(),
				productVariantId: text.nullish(),
				pageId: text.nullish(),
				title: text.nullish(),
				content: text.nullish(),
				shippingMethodId: text.nullish(),
				voucherId: text.nullish(),
				voucherName: text.nullish(),
				menuItemId: text.nullish(),
				promotionId: text.nullish(),
				promotionRuleId: text.nullish(),
				ruleName: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'translations.get': z.looseObject({
		id: text,
		productId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		seoTitle: text.nullish(),
		seoDescription: text.nullish(),
		description: text.nullish(),
		translation: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				seoTitle: text.nullish(),
				seoDescription: text.nullish(),
				description: text.nullish(),
			})
			.nullish(),
		collectionId: text.nullish(),
		categoryId: text.nullish(),
		attributeId: text.nullish(),
		attributeValueId: text.nullish(),
		richText: text.nullish(),
		plainText: text.nullish(),
		productVariantId: text.nullish(),
		pageId: text.nullish(),
		title: text.nullish(),
		content: text.nullish(),
		shippingMethodId: text.nullish(),
		voucherId: text.nullish(),
		voucherName: text.nullish(),
		menuItemId: text.nullish(),
		promotionId: text.nullish(),
		promotionRuleId: text.nullish(),
		ruleName: text.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateProduct': z.looseObject({
		product: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateVariant': z.looseObject({
		productVariant: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateMedia': z.looseObject({
		productMedia: z
			.looseObject({ id: text.nullish(), alt: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateCategory': z.looseObject({
		category: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateCollection': z.looseObject({
		collection: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateAttribute': z.looseObject({
		attribute: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateAttributeValue': z.looseObject({
		attributeValue: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updatePage': z.looseObject({
		page: z
			.looseObject({ id: text.nullish(), title: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateMenuItem': z.looseObject({
		menuItem: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateShippingMethod': z.looseObject({
		shippingMethod: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateVoucher': z.looseObject({
		voucher: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updatePromotion': z.looseObject({
		promotion: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updatePromotionRule': z.looseObject({
		promotionRule: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.updateShop': z.looseObject({
		shop: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'translations.bulkUpdateProducts': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					translation: z
						.looseObject({ id: text.nullish(), name: text.nullish() })
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'translations.bulkUpdateVariants': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					translation: z
						.looseObject({ id: text.nullish(), name: text.nullish() })
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'translations.bulkUpdateAttributes': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					translation: z
						.looseObject({ id: text.nullish(), name: text.nullish() })
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'translations.bulkUpdateAttributeValues': z.looseObject({
		count: count.nullish(),
		results: z
			.array(
				z.looseObject({
					translation: z
						.looseObject({ id: text.nullish(), name: text.nullish() })
						.nullish(),
					errors: z
						.array(
							z.looseObject({
								path: text.nullish(),
								message: text.nullish(),
								code: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		unreadable: z.array(text).nullish(),
		errors: z
			.array(
				z.looseObject({
					field: text.nullish(),
					path: text.nullish(),
					message: text.nullish(),
					code: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'metadata.update': z.looseObject({
		item: z.looseObject({ metadata: z.array(metaReply).nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'metadata.delete': z.looseObject({
		item: z.looseObject({ metadata: z.array(metaReply).nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'metadata.updatePrivate': z.looseObject({
		item: z
			.looseObject({ privateMetadata: z.array(metaReply).nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'metadata.deletePrivate': z.looseObject({
		item: z
			.looseObject({ privateMetadata: z.array(metaReply).nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'files.upload': z.looseObject({
		uploadedFile: z
			.looseObject({ url: text.nullish(), contentType: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: text,
		name: text.nullish(),
		isActive: flag.nullish(),
		targetUrl: text.nullish(),
		customHeaders: text.nullish(),
		subscriptionQuery: text.nullish(),
		asyncEvents: z
			.array(z.looseObject({ eventType: text.nullish(), name: text.nullish() }))
			.nullish(),
		syncEvents: z
			.array(z.looseObject({ eventType: text.nullish(), name: text.nullish() }))
			.nullish(),
		app: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'webhooks.listDeliveries': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				createdAt: text.nullish(),
				status: text.nullish(),
				eventType: text.nullish(),
				attempts: z
					.looseObject({
						nodes: z
							.array(
								z.looseObject({
									id: text.nullish(),
									createdAt: text.nullish(),
									status: text.nullish(),
									responseStatusCode: count.nullish(),
									duration: count.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'webhooks.getSamplePayload': text,
	'webhooks.create': z.looseObject({
		webhook: hookReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'webhooks.update': z.looseObject({
		webhook: hookReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'webhooks.retryDelivery': z.looseObject({
		delivery: z
			.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				eventType: text.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'webhooks.delete': z.looseObject({
		webhook: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(appRowReply),
		unreadable: z.array(text).nullish(),
	}),
	'apps.get': z.looseObject({
		id: text,
		identifier: text.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		isActive: flag.nullish(),
		created: text.nullish(),
		version: text.nullish(),
		author: text.nullish(),
		homepageUrl: text.nullish(),
		aboutApp: text.nullish(),
		supportUrl: text.nullish(),
		appUrl: text.nullish(),
		manifestUrl: text.nullish(),
		permissions: z
			.array(z.looseObject({ code: text.nullish(), name: text.nullish() }))
			.nullish(),
		webhooks: z.array(hookReply).nullish(),
		metadata: z.array(metaReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.listProblems': z.looseObject({
		id: text,
		problems: z.array(problemReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.listExtensions': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(
			z.looseObject({
				id: text.nullish(),
				label: text.nullish(),
				url: text.nullish(),
				mountName: text.nullish(),
				targetName: text.nullish(),
				app: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'apps.listInstallations': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				appName: text.nullish(),
				message: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
	'apps.retryInstallation': z.looseObject({
		appInstallation: z
			.looseObject({
				id: text.nullish(),
				status: text.nullish(),
				appName: text.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.deleteFailedInstallation': z.looseObject({
		appInstallation: z
			.looseObject({ id: text.nullish(), appName: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.update': z.looseObject({
		app: appReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.activate': z.looseObject({
		app: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				isActive: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.deactivate': z.looseObject({
		app: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				isActive: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.reenableSyncWebhooks': z.looseObject({
		app: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				isActive: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.reportProblem': z.looseObject({
		appProblem: problemReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.dismissProblems': z.looseObject({
		done: flag.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.deleteToken': z.looseObject({
		appToken: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'apps.delete': z.looseObject({
		app: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'plugins.list': z.looseObject({
		totalCount: count.nullish(),
		pageInfo: pageReply.nullish(),
		nodes: z.array(pluginReply),
		unreadable: z.array(text).nullish(),
	}),
	'plugins.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		globalConfiguration: configReply.nullish(),
		channelConfigurations: z.array(configReply).nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'plugins.update': z.looseObject({
		plugin: pluginReply.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'staffRecipients.create': z.looseObject({
		staffNotificationRecipient: z
			.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				active: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'staffRecipients.update': z.looseObject({
		staffNotificationRecipient: z
			.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				active: flag.nullish(),
			})
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'staffRecipients.delete': z.looseObject({
		staffNotificationRecipient: z
			.looseObject({ id: text.nullish(), email: text.nullish() })
			.nullish(),
		unreadable: z.array(text).nullish(),
	}),
	'staffRecipients.list': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				active: flag.nullish(),
				user: z
					.looseObject({ id: text.nullish(), email: text.nullish() })
					.nullish(),
			}),
		),
		unreadable: z.array(text).nullish(),
	}),
};
