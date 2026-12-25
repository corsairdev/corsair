import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: the log of a history entry, and times that differ per kind of product.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z
	.union([z.record(z.string(), z.json()), z.array(z.json()), z.literal(true)])
	.refine(
		(reply) =>
			!/^(reject|refus|den(y|ied)|invalid)/i.test(String(Object(reply).status)),
		'Its status says no',
	);
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A calendar day, such as 2027-06-01. */
const day = z.iso.date();
/** Whether a text for the store holds something that runs in the browser of its visitors. */
function runs(value: string) {
	const plain = value
		.replace(
			/&#(?:x([0-9a-f]{1,6})|(\d{1,7}));?/gi,
			(_, hex?: string, decimal?: string) =>
				String.fromCharCode(hex ? Number.parseInt(hex, 16) : Number(decimal)),
		)
		.replace(/&(tab|newline);/gi, ' ')
		.replace(/&colon;/gi, ':');
	const tag = plain.search(/<[a-z!/]/i);
	return (
		/<\s*(script|iframe|frame|object|embed|applet|svg|math|base|meta|link|form)\b/i.test(
			plain,
		) ||
		// Anywhere after the first tag, because quotes, comments and styles can hide where a tag ends.
		(tag >= 0 && /[\s/"']on[a-z]+\s*=/i.test(plain.slice(tag))) ||
		/=["']?(java|vb)script:|=["']?data:text\/html/i.test(
			plain.replace(/[\s\u0000-\u001f]/g, ''),
		)
	);
}
/** Text the store shows. Scripts, frames and the like need an operation with approval. */
const markup = z
	.string()
	.refine(
		(value) => !runs(value),
		'Scripts, frames, forms and event handlers are not accepted here',
	);
/** What Jumpseller answers to a change without a record of its own. Any other words do not say that it is done. */
const finished = z.looseObject({
	message: z
		.string()
		.regex(/^(OK|JsApp deleted|Stock location updated successfully\.?)$/i),
});
export interface MenuChild {
	id?: string | number;
	name: string;
	type:
		| 'home'
		| 'contact'
		| 'cart'
		| 'categories'
		| 'products'
		| 'pages'
		| 'external_url'
		| 'legal_pages'
		| 'no_url'
		| 'page_categories';
	url?: string | null;
	name_lock?: boolean | null;
	target_blank?: boolean | null;
	children?: MenuChild[];
}
/** 16 random bytes as text. The masked token of a reply does not fit, so it cannot be saved back. */
const signing = z.string().regex(/^[0-9a-f]{32}$/);

const appointmentWeeklyTimeslotInput = z.strictObject({
	start_time: z
		.string()
		.optional()
		.describe('Timeslot start time in the store timezone (HH:MM).'),
	end_time: z
		.string()
		.optional()
		.describe('Timeslot end time in the store timezone (HH:MM).'),
});
const appointmentWeeklyTimeslotsInput = z.strictObject({
	monday: z.array(appointmentWeeklyTimeslotInput).optional(),
	tuesday: z.array(appointmentWeeklyTimeslotInput).optional(),
	wednesday: z.array(appointmentWeeklyTimeslotInput).optional(),
	thursday: z.array(appointmentWeeklyTimeslotInput).optional(),
	friday: z.array(appointmentWeeklyTimeslotInput).optional(),
	saturday: z.array(appointmentWeeklyTimeslotInput).optional(),
	sunday: z.array(appointmentWeeklyTimeslotInput).optional(),
});
const appointmentSpecificDateTimeslotInput = z.strictObject({
	start_date: day
		.optional()
		.describe('Timeslot start date in the store timezone.'),
	start_time: z
		.string()
		.optional()
		.describe('Timeslot start time in the store timezone (HH:MM).'),
	end_date: day.optional().describe('Timeslot end date in the store timezone.'),
	end_time: z
		.string()
		.optional()
		.describe('Timeslot end time in the store timezone (HH:MM).'),
});
const productCategoryRefInput = z.strictObject({
	id: id.describe('Unique identifier of an existing Category'),
});
const productOptionVariantEditInput = z.strictObject({
	name: z
		.string()
		.describe('Name of the product option. Created if it does not exist.'),
	option_type: z
		.enum(['option', 'color'])
		.optional()
		.describe(
			'Type of the product option that generates variants. Left out, Jumpseller uses option.',
		),
	value: z
		.string()
		.describe(
			'Value of the product option. Required; created if it does not exist.',
		),
	custom: z
		.string()
		.optional()
		.describe(
			"Hexadecimal value of color (e.g. #FF0000). Required for product option type 'color'",
		),
});
const variantEditFieldsInput = z.strictObject({
	price: z
		.number()
		.min(0)
		.optional()
		.describe("Price of the Product's Variant"),
	sku: z
		.string()
		.optional()
		.describe("Stock Keeping Unit of the Product's Variant"),
	barcode: z.string().optional().describe("Barcode of the Product's Variant"),
	stock: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe("Quantity in stock for the Product's Variant"),
	stock_unlimited: z
		.boolean()
		.optional()
		.describe("True if the Product's Variant has unlimited stock"),
	stock_threshold: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Low stock threshold quantity. Left out, Jumpseller uses 0.'),
	stock_notification: z
		.boolean()
		.optional()
		.describe(
			'True if the low stock threshold notification is enabled. Only applied when updating a variant.',
		),
	cost_per_item: z
		.number()
		.min(0)
		.optional()
		.describe(
			"Cost per item for the Product's Variant (only you can see this)",
		),
	compare_at_price: z
		.number()
		.min(0)
		.optional()
		.describe('Used to show a sale price. Value must be higher than the price'),
	image_id: id
		.optional()
		.describe(
			'Unique identifier of the product image to associate with this variant',
		),
	options: z
		.array(productOptionVariantEditInput)
		.optional()
		.describe(
			'Option values that identify the variant. Required when creating a variant; ignored when updating one.',
		),
	weight: z
		.number()
		.min(0)
		.optional()
		.describe("Weight of the Product's Variant"),
});
const variantEditInput = z.strictObject({
	variant: variantEditFieldsInput.optional(),
});
const productEditVariantFieldsInput = z.strictObject({
	id: id.describe('Unique identifier of the Product Variant to update'),
	price: z
		.number()
		.min(0)
		.optional()
		.describe("Price of the Product's Variant"),
	sku: z
		.string()
		.optional()
		.describe("Stock Keeping Unit of the Product's Variant"),
	barcode: z.string().optional().describe("Barcode of the Product's Variant"),
	stock: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe("Quantity in stock for the Product's Variant"),
	stock_unlimited: z
		.boolean()
		.optional()
		.describe("True if the Product's Variant has unlimited stock"),
	stock_threshold: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Low stock threshold quantity.'),
	stock_notification: z
		.boolean()
		.optional()
		.describe('True if the low stock threshold notification is enabled'),
	weight: z
		.number()
		.min(0)
		.optional()
		.describe("Weight of the Product's Variant"),
	cost_per_item: z
		.number()
		.min(0)
		.optional()
		.describe(
			"Cost per item for the Product's Variant (only you can see this)",
		),
	compare_at_price: z
		.number()
		.min(0)
		.optional()
		.describe('Used to show a sale price. Value must be higher than the price'),
	image_id: id
		.optional()
		.describe(
			'Unique identifier of the product image to associate with this variant',
		),
});
const orderAdditionalFieldsInput = z.strictObject({
	label: z.string().optional().describe('Label of the additional field'),
	value: z.string().optional().describe('Value of the additional field'),
	id: id
		.nullable()
		.optional()
		.describe(
			'Id of the checkout custom field, if any. Ignored on create and update.',
		),
	area: z
		.enum(['contact', 'shipping', 'billing', 'other'])
		.optional()
		.describe('Area of the additional field'),
});
const shippingAddressInput = z.strictObject({
	name: z
		.string()
		.optional()
		.describe("Name of the Customer's Shipping Address"),
	surname: z
		.string()
		.optional()
		.describe("Surname of the Customer's Shipping Address"),
	address: z
		.string()
		.optional()
		.describe("Address of the Customer's Shipping Address"),
	city: z
		.string()
		.optional()
		.describe("City of the Customer's Shipping Address"),
	postal: z
		.string()
		.optional()
		.describe("Postal code of the Customer's Shipping Address"),
	municipality: z
		.string()
		.optional()
		.describe("Municipality of the Customer's Shipping Address"),
	neighbourhood: z
		.string()
		.optional()
		.describe(
			"Third level of administrative subdivision of the Customer's Shipping Address used only for some countries (e.g. Mexico)",
		),
	region: z
		.string()
		.optional()
		.describe(
			"FIPS region code of the Customer's Shipping Address (see http://www.geonames.org/countries/). Deprecated: send region_iso. Ignored when region_iso is sent.",
		),
	region_iso: z
		.string()
		.optional()
		.describe(
			"ISO 3166-2 region code of the Customer's Shipping Address, without the country prefix (e.g. 11 for Lisbon in Portugal).",
		),
	country: z
		.string()
		.optional()
		.describe(
			"Country code of the Customer's Shipping Address (ISO 3166-1 alpha-2)",
		),
});
const billingAddressInput = z.strictObject({
	name: z
		.string()
		.optional()
		.describe("Name of the Customer's Billing Address"),
	surname: z
		.string()
		.optional()
		.describe("Surname of the Customer's Billing Address"),
	taxid: z
		.string()
		.optional()
		.describe("Tax id of the Customer's Billing Address"),
	address: z
		.string()
		.optional()
		.describe("Address of the Customer's Billing Address"),
	city: z
		.string()
		.optional()
		.describe("City of the Customer's Billing Address"),
	postal: z
		.string()
		.optional()
		.describe("Postal code of the Customer's Billing Address"),
	municipality: z
		.string()
		.optional()
		.describe("Municipality of the Customer's Billing Address"),
	neighbourhood: z
		.string()
		.optional()
		.describe(
			"Third level of administrative subdivision of the Customer's Billing Address used only for some countries (e.g. Mexico)",
		),
	region: z
		.string()
		.optional()
		.describe(
			"FIPS region code of the Customer's Billing Address (see http://www.geonames.org/countries/). Deprecated: send region_iso. Ignored when region_iso is sent.",
		),
	region_iso: z
		.string()
		.optional()
		.describe(
			"ISO 3166-2 region code of the Customer's Billing Address, without the country prefix (e.g. 11 for Lisbon in Portugal).",
		),
	country: z
		.string()
		.optional()
		.describe(
			"Country code of the Customer's Billing Address (ISO 3166-1 alpha-2)",
		),
});
const customerFieldsWithBillingAddressAndShippingAddressFieldsInput =
	z.strictObject({
		id: id.describe('Unique identifier of an existing Customer of the store'),
		shipping_address: shippingAddressInput.optional(),
		billing_address: billingAddressInput.optional(),
	});
const orderProductOrderCreateInput = z.strictObject({
	id: id.describe('Unique identifier of the original Product'),
	variant_id: id
		.optional()
		.describe(
			'Unique identifier of the Product Variant. Required for products with variants.',
		),
	qty: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Quantity of the Order Product. Left out, Jumpseller uses 1.'),
	price: z
		.number()
		.min(0)
		.optional()
		.describe('Price of the Order Product. Defaults to the product price.'),
	discount: z
		.number()
		.min(0)
		.optional()
		.describe('Discount of the Order Product'),
	start_time: z
		.string()
		.optional()
		.describe('Appointment start date and time in the store timezone.'),
	end_time: z
		.string()
		.optional()
		.describe('Appointment end date and time in the store timezone.'),
});
const billingInformationFieldsInput = z.strictObject({
	business_activity: z.string().optional().describe('Giro'),
	company_name: z.string().optional().describe('Razon Social'),
	taxpayer_type: z.string().optional().describe('Tipo de Contribuinte'),
});
const packagesDimensionsInput = z.strictObject({
	length: z.number().min(0).optional().describe('Length of the package'),
	width: z.number().min(0).optional().describe('Width of the package'),
	height: z.number().min(0).optional().describe('Height of the package'),
	weight: z.number().min(0).optional().describe('Weight of the package'),
});
const menuItemInput = z.strictObject({
	id: id.optional().describe('Id of the Menu Item'),
	name: z.string().describe('Name of the menu item'),
	type: z.enum([
		'home',
		'contact',
		'cart',
		'categories',
		'products',
		'pages',
		'external_url',
		'legal_pages',
		'no_url',
		'page_categories',
	]),
	url: z.string().nullable().optional().describe('URL of the menu item'),
	name_lock: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Only for categories, products, pages and page_categories. Defaults to true. False allows a custom name. For other types, omit it or send null.',
		),
	target_blank: z
		.boolean()
		.nullable()
		.optional()
		.describe('Open an external URL in a new tab. Defaults to false.'),
	children: z
		.array(z.lazy((): z.ZodType<MenuChild, MenuChild> => menuItemInput))
		.optional()
		.describe(
			'Child items, in order. Omit it for a leaf. It must be an array when supplied.',
		),
});
const customerToCustomerCategoryInput = z.strictObject({
	id: id.optional().describe('Unique identifier of the Customer'),
	email: z.string().optional().describe('Email of the Customer'),
});
const idInput = z.strictObject({ id: id.optional() });
const couponEditFieldsInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'On update, identifies an existing coupon to keep or change. Coupons not sent are removed.',
		),
	code: z
		.string()
		.optional()
		.describe('Unique code that can be used to activate the promotion.'),
	usage_limit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Maximum number of times the coupon can be used. Zero when there is no limit.',
		),
	customer_limit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Maximum number of times each customer can use the coupon. Zero when there is no limit. Only applied on update.',
		),
});
const storeAddressReply = z.looseObject({
	address: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	region: text.nullish(),
	country: text.nullish(),
	region_code: text.nullish(),
	region_iso: text.nullish(),
	country_code: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
const storeReplySchema = z.looseObject({
	hooks_token: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	currency: text.nullish(),
	country: text.nullish(),
	timezone: text.nullish(),
	email: text.nullish(),
	url: text.nullish(),
	subscription_plan: text.nullish(),
	logo: text.nullish(),
	weight_unit: text.nullish(),
	fb_pixel_id: text.nullish(),
	whatsapp_phone: text.nullish(),
	mobile_app_version: text.nullish(),
	subscription_status: text.nullish(),
	checkout_version: text.nullish(),
	address: storeAddressReply.nullish(),
});
export interface StoreReply extends z.infer<typeof storeReplySchema> {}
const storeReply: z.ZodType<StoreReply> = storeReplySchema;
const languageReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
});
const hookFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	event: text.nullish(),
	url: text.nullish(),
	token: text.nullish(),
	created_at: text.nullish(),
	application_id: text.nullish(),
});
const hookReply = z.looseObject({ hook: hookFieldsReply.nullish() });
const jsAppReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
	template: text.nullish(),
	element: text.nullish(),
	application_id: text.nullish(),
});
const jsAppResponseReply = z.looseObject({ js_app: jsAppReply.nullish() });
const productCategoryFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	parent_id: text.nullish(),
});
const imageFieldsReply = z.looseObject({
	id: text.nullish(),
	position: count.nullish(),
	url: text.nullish(),
});
const productVariantOptionFieldsReply = z.looseObject({
	product_option_id: text.nullish(),
	product_option_value_id: text.nullish(),
	option_type: text.nullish(),
	name: text.nullish(),
	value: text.nullish(),
	custom: text.nullish(),
	product_option_position: count.nullish(),
	product_value_position: count.nullish(),
});
const variantFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	position: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	price: count.nullish(),
	sku: text.nullish(),
	barcode: text.nullish(),
	stock: count.nullish(),
	stock_unlimited: flag.nullish(),
	stock_threshold: count.nullish(),
	stock_notification: flag.nullish(),
	cost_per_item: count.nullish(),
	compare_at_price: count.nullish(),
	options: z.array(productVariantOptionFieldsReply).nullish(),
	image: imageFieldsReply.nullish(),
	weight: count.nullish(),
	discount: count.nullish(),
});
export interface VariantFieldsReply
	extends z.infer<typeof variantFieldsReplySchema> {}
const variantFieldsReply: z.ZodType<VariantFieldsReply> =
	variantFieldsReplySchema;
const bundleComponentFieldsReply = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	variant_id: text.nullish(),
	quantity: count.nullish(),
});
const productCustomFieldFieldsReply = z.looseObject({
	id: text.nullish(),
	custom_field_id: text.nullish(),
	type: text.nullish(),
	label: text.nullish(),
	value: text.nullish(),
	value_id: text.nullish(),
	variant_id: text.nullish(),
	google_attribute_id: text.nullish(),
});
const productFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	page_title: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	days_to_expire: count.nullish(),
	price: count.nullish(),
	discount: count.nullish(),
	weight: count.nullish(),
	stock: count.nullish(),
	stock_unlimited: flag.nullish(),
	stock_threshold: count.nullish(),
	stock_notification: flag.nullish(),
	back_in_stock_enabled: flag.nullish(),
	cost_per_item: count.nullish(),
	compare_at_price: count.nullish(),
	sku: text.nullish(),
	brand: text.nullish(),
	barcode: text.nullish(),
	google_product_category_text: text.nullish(),
	quotable: flag.nullish(),
	featured: flag.nullish(),
	reviews_enabled: flag.nullish(),
	status: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	package_format: text.nullish(),
	length: count.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	diameter: count.nullish(),
	permalink: text.nullish(),
	categories: z.array(productCategoryFieldsReply).nullish(),
	images: z.array(imageFieldsReply).nullish(),
	variants: z.array(variantFieldsReply).nullish(),
	bundle_components: z.array(bundleComponentFieldsReply).nullish(),
	meta_description: text.nullish(),
	shipping_required: flag.nullish(),
	google_product_category: text.nullish(),
	fields: z.array(productCustomFieldFieldsReply).nullish(),
	currency: text.nullish(),
	appointment_settings: map.nullish(),
	appointment_location_id: text.nullish(),
});
export interface ProductFieldsReply
	extends z.infer<typeof productFieldsReplySchema> {}
const productFieldsReply: z.ZodType<ProductFieldsReply> =
	productFieldsReplySchema;
const productReply = z.looseObject({ product: productFieldsReply.nullish() });
const productReviewFieldsReply = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	rating: count.nullish(),
	review: text.nullish(),
	date: text.nullish(),
	product_id: text.nullish(),
	product_name: text.nullish(),
	order_id: text.nullish(),
	customer_email: text.nullish(),
});
const productReviewReply = z.looseObject({
	review: productReviewFieldsReply.nullish(),
});
const productOptionFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	position: count.nullish(),
	option_type: text.nullish(),
	addon_price: count.nullish(),
	values: z
		.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
		.nullish(),
});
const productOptionReply = z.looseObject({
	option: productOptionFieldsReply.nullish(),
});
const productOptionValueFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	custom: text.nullish(),
	position: count.nullish(),
	product_option: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			option_type: text.nullish(),
		})
		.nullish(),
	variants: z.array(variantFieldsReply).nullish(),
});
const productOptionValueReply = z.looseObject({
	value: productOptionValueFieldsReply.nullish(),
});
const variantReply = z.looseObject({ variant: variantFieldsReply.nullish() });
const imageReply = z.looseObject({ image: imageFieldsReply.nullish() });
const attachmentFieldsReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
});
const attachmentReply = z.looseObject({
	attachment: attachmentFieldsReply.nullish(),
});
const digitalProductFieldsReply = z.looseObject({
	id: text.nullish(),
	private_url: text.nullish(),
	expiration_seconds: count.nullish(),
	external: flag.nullish(),
});
const digitalProductReply = z.looseObject({
	digital_product: digitalProductFieldsReply.nullish(),
});
const productCustomFieldReply = z.looseObject({
	field: productCustomFieldFieldsReply.nullish(),
});
const categoryFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	parent_id: text.nullish(),
	permalink: text.nullish(),
	images: z
		.array(z.looseObject({ id: text.nullish(), url: text.nullish() }))
		.nullish(),
	products: z.array(z.looseObject({ id: text.nullish() })).nullish(),
});
const categoryReply = z.looseObject({
	category: categoryFieldsReply.nullish(),
});
const trafficSourceReplySchema = z.looseObject({
	created_from: text.nullish(),
	created_from_app_code: text.nullish(),
	source_name: text.nullish(),
	medium: text.nullish(),
	campaign: text.nullish(),
	term: text.nullish(),
	content: text.nullish(),
	referral_url: text.nullish(),
	referral_code: text.nullish(),
	user_agent: text.nullish(),
	first_page_visited: text.nullish(),
	first_page_visited_at: text.nullish(),
	referral_source: text.nullish(),
});
export interface TrafficSourceReply
	extends z.infer<typeof trafficSourceReplySchema> {}
const trafficSourceReply: z.ZodType<TrafficSourceReply> =
	trafficSourceReplySchema;
const customerSimpleFieldsReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	phone_prefix: text.nullish(),
	ip: text.nullish(),
	fullname: text.nullish(),
});
const orderShippingBranchReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const orderShippingAddressReplySchema = z.looseObject({
	name: text.nullish(),
	surname: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	region: text.nullish(),
	country: text.nullish(),
	country_code: text.nullish(),
	region_code: text.nullish(),
	region_iso: text.nullish(),
	street_number: text.nullish(),
	complement: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
	municipality: text.nullish(),
	neighbourhood: text.nullish(),
});
export interface OrderShippingAddressReply
	extends z.infer<typeof orderShippingAddressReplySchema> {}
const orderShippingAddressReply: z.ZodType<OrderShippingAddressReply> =
	orderShippingAddressReplySchema;
const orderBillingAddressReplySchema = z.looseObject({
	name: text.nullish(),
	surname: text.nullish(),
	taxid: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	region: text.nullish(),
	country: text.nullish(),
	country_code: text.nullish(),
	region_code: text.nullish(),
	region_iso: text.nullish(),
	street_number: text.nullish(),
	complement: text.nullish(),
	municipality: text.nullish(),
	neighbourhood: text.nullish(),
});
export interface OrderBillingAddressReply
	extends z.infer<typeof orderBillingAddressReplySchema> {}
const orderBillingAddressReply: z.ZodType<OrderBillingAddressReply> =
	orderBillingAddressReplySchema;
const orderPickupAddressReplySchema = z.looseObject({
	name: text.nullish(),
	surname: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	region: text.nullish(),
	country: text.nullish(),
	country_code: text.nullish(),
	region_code: text.nullish(),
	region_iso: text.nullish(),
	street_number: text.nullish(),
	complement: text.nullish(),
	municipality: text.nullish(),
	pickup_place_name: text.nullish(),
	taxid: text.nullish(),
	neighbourhood: text.nullish(),
});
export interface OrderPickupAddressReply
	extends z.infer<typeof orderPickupAddressReplySchema> {}
const orderPickupAddressReply: z.ZodType<OrderPickupAddressReply> =
	orderPickupAddressReplySchema;
const orderProductTaxReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	rate: count.nullish(),
	fixed: flag.nullish(),
	tax_on_product_price: flag.nullish(),
	amount: count.nullish(),
});
const orderProductStockLocationsReply = z.looseObject({
	location_id: text.nullish(),
	stock: count.nullish(),
});
const orderProductReplySchema = z.looseObject({
	id: text.nullish(),
	order_product_id: text.nullish(),
	bundle_order_product_id: text.nullish(),
	variant_id: text.nullish(),
	sku: text.nullish(),
	name: text.nullish(),
	qty: count.nullish(),
	price: count.nullish(),
	tax: count.nullish(),
	discount: count.nullish(),
	weight: count.nullish(),
	image: text.nullish(),
	type: text.nullish(),
	taxes: z.array(orderProductTaxReply).nullish(),
	options: z
		.array(
			z.looseObject({
				name: text.nullish(),
				value: text.nullish(),
				addon_price: count.nullish(),
			}),
		)
		.nullish(),
	stock_locations: z.array(orderProductStockLocationsReply).nullish(),
	files: z
		.array(z.looseObject({ option: text.nullish(), url: text.nullish() }))
		.nullish(),
});
export interface OrderProductReply
	extends z.infer<typeof orderProductReplySchema> {}
const orderProductReply: z.ZodType<OrderProductReply> = orderProductReplySchema;
const orderAdditionalFieldsReply = z.looseObject({
	label: text.nullish(),
	value: text.nullish(),
	id: text.nullish(),
	area: text.nullish(),
});
const orderShippingTaxReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	rate: count.nullish(),
	fixed: flag.nullish(),
	amount: count.nullish(),
	tax_on_shipping_price: flag.nullish(),
});
const orderFeeReply = z.looseObject({
	id: text.nullish(),
	kind: text.nullish(),
	name: text.nullish(),
	order_product_id: text.nullish(),
	rate: count.nullish(),
	fixed: flag.nullish(),
	quantity: count.nullish(),
	amount: count.nullish(),
	tax_amount: count.nullish(),
});
const billingInformationFieldsReply = z.looseObject({
	business_activity: text.nullish(),
	company_name: text.nullish(),
	taxpayer_type: text.nullish(),
});
const orderFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	source: trafficSourceReply.nullish(),
	created_at: text.nullish(),
	completed_at: text.nullish(),
	currency: text.nullish(),
	subtotal: count.nullish(),
	tax: count.nullish(),
	shipping_tax: count.nullish(),
	shipping: count.nullish(),
	shipping_required: flag.nullish(),
	total: count.nullish(),
	discount: count.nullish(),
	shipping_discount: count.nullish(),
	gift_cards_discount: count.nullish(),
	fulfillment_status: text.nullish(),
	shipping_method_id: text.nullish(),
	shipping_service_id: text.nullish(),
	shipping_method_name: text.nullish(),
	payment_method_name: text.nullish(),
	payment_method_type: text.nullish(),
	payment_information: text.nullish(),
	payment_notification_id: text.nullish(),
	additional_information: text.nullish(),
	duplicate_url: text.nullish(),
	recovery_url: text.nullish(),
	review_url: text.nullish(),
	checkout_url: text.nullish(),
	coupons: text.nullish(),
	promotions: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				code: text.nullish(),
			}),
		)
		.nullish(),
	customer: customerSimpleFieldsReply.nullish(),
	shipping_branch: orderShippingBranchReply.nullish(),
	shipping_address: orderShippingAddressReply.nullish(),
	billing_address: orderBillingAddressReply.nullish(),
	pickup_address: orderPickupAddressReply.nullish(),
	products: z.array(orderProductReply).nullish(),
	additional_fields: z.array(orderAdditionalFieldsReply).nullish(),
	shipping_taxes: z.array(orderShippingTaxReply).nullish(),
	fees: z.array(orderFeeReply).nullish(),
	status: text.nullish(),
	status_name: text.nullish(),
	tracking_url: text.nullish(),
	tracking_company: text.nullish(),
	tracking_number: text.nullish(),
	shipping_option: text.nullish(),
	same_day_delivery: flag.nullish(),
	shipment_status: text.nullish(),
	shipment_status_enum: text.nullish(),
	recovered_from: count.nullish(),
	external_shipping_rate_id: text.nullish(),
	external_shipping_rate_description: text.nullish(),
	billing_information: billingInformationFieldsReply.nullish(),
	cart_id: text.nullish(),
});
export interface OrderFieldsReply
	extends z.infer<typeof orderFieldsReplySchema> {}
const orderFieldsReply: z.ZodType<OrderFieldsReply> = orderFieldsReplySchema;
const orderReply = z.looseObject({ order: orderFieldsReply.nullish() });
const appointmentTimeslotReply = z.looseObject({
	start_date: text.nullish(),
	start_time: text.nullish(),
	end_date: text.nullish(),
	end_time: text.nullish(),
	duration: count.nullish(),
	timezone: text.nullish(),
});
const appointmentReplySchema = z.looseObject({
	id: text.nullish(),
	status: text.nullish(),
	status_name: text.nullish(),
	name: text.nullish(),
	duration: count.nullish(),
	store_timezone: text.nullish(),
	timeslot: appointmentTimeslotReply.nullish(),
	product_id: text.nullish(),
	product_name: text.nullish(),
	customer_id: text.nullish(),
	customer_name: text.nullish(),
	customer_email: text.nullish(),
	order_product_id: text.nullish(),
	order_id: text.nullish(),
	order_number: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
export interface AppointmentReply
	extends z.infer<typeof appointmentReplySchema> {}
const appointmentReply: z.ZodType<AppointmentReply> = appointmentReplySchema;
const appointmentResponseReply = z.looseObject({
	appointment: appointmentReply.nullish(),
});
const orderHistoryFieldsReply = z.looseObject({
	id: text.nullish(),
	message: text.nullish(),
	created_at: text.nullish(),
});
const orderHistoryReply = z.looseObject({
	order_history: orderHistoryFieldsReply.nullish(),
});
const documentFieldsReply = z.looseObject({
	document_type: text.nullish(),
	external_id: text.nullish(),
	public_id: text.nullish(),
	url: text.nullish(),
	order_id: text.nullish(),
});
const rateReply = z.looseObject({
	fulfillment_company: text.nullish(),
	service_label: text.nullish(),
	service_code: text.nullish(),
	amount: text.nullish(),
	public_amount: text.nullish(),
});
const fulfillmentAddressReplySchema = z.looseObject({
	name: text.nullish(),
	surname: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	municipality: text.nullish(),
	region: text.nullish(),
	region_iso: text.nullish(),
	country: text.nullish(),
	taxid: text.nullish(),
	neighbourhood: text.nullish(),
	default: flag.nullish(),
});
export interface FulfillmentAddressReply
	extends z.infer<typeof fulfillmentAddressReplySchema> {}
const fulfillmentAddressReply: z.ZodType<FulfillmentAddressReply> =
	fulfillmentAddressReplySchema;
const fulfillmentFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	tracking_number: text.nullish(),
	tracking_company: text.nullish(),
	type: text.nullish(),
	shipment_status: text.nullish(),
	expected_arrival_from: text.nullish(),
	expected_arrival_to: text.nullish(),
	order_id: text.nullish(),
	order: orderFieldsReply.nullish(),
	fulfillment_address: fulfillmentAddressReply.nullish(),
	label_url: text.nullish(),
});
export interface FulfillmentFieldsReply
	extends z.infer<typeof fulfillmentFieldsReplySchema> {}
const fulfillmentFieldsReply: z.ZodType<FulfillmentFieldsReply> =
	fulfillmentFieldsReplySchema;
const fulfillmentReply = z.looseObject({
	order_fulfillment: fulfillmentFieldsReply.nullish(),
});
const fulfillmentLabelResponseReply = z.looseObject({
	url: text.nullish(),
	expires_at: text.nullish(),
});
const menuItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	name_lock: flag.nullish(),
	target_blank: flag.nullish(),
	images: z.array(text).nullish(),
	children: z.array(open).nullish(),
});
const menuFieldsReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
	items: z.array(menuItemReply).nullish(),
});
const menuReply = z.looseObject({ menu: menuFieldsReply.nullish() });
const pageCategoryReply = z.looseObject({
	position: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
});
const pageTemplateReply = z.looseObject({ name: text.nullish() });
const pageFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	title: text.nullish(),
	body: text.nullish(),
	status: text.nullish(),
	legal: flag.nullish(),
	page_title: text.nullish(),
	meta_description: text.nullish(),
	categories: z.array(pageCategoryReply).nullish(),
	template: pageTemplateReply.nullish(),
	permalink: text.nullish(),
	image: z.looseObject({ id: text.nullish(), url: text.nullish() }).nullish(),
});
export interface PageFieldsReply
	extends z.infer<typeof pageFieldsReplySchema> {}
const pageFieldsReply: z.ZodType<PageFieldsReply> = pageFieldsReplySchema;
const pageReply = z.looseObject({ page: pageFieldsReply.nullish() });
const pageImageFieldsReply = z.looseObject({
	id: text.nullish(),
	url: text.nullish(),
});
const pageImageReply = z.looseObject({ image: pageImageFieldsReply.nullish() });
const customerAddressReplySchema = z.looseObject({
	name: text.nullish(),
	surname: text.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	municipality: text.nullish(),
	neighbourhood: text.nullish(),
	region: text.nullish(),
	region_iso: text.nullish(),
	country: text.nullish(),
	taxid: text.nullish(),
	default: flag.nullish(),
});
export interface CustomerAddressReply
	extends z.infer<typeof customerAddressReplySchema> {}
const customerAddressReply: z.ZodType<CustomerAddressReply> =
	customerAddressReplySchema;
const customerCategoryFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	code: text.nullish(),
});
const customerAdditionalFieldFieldsReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	value: text.nullish(),
	area: text.nullish(),
	customer_id: text.nullish(),
	checkout_custom_field_id: text.nullish(),
});
const customerFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	phone_prefix: text.nullish(),
	fullname: text.nullish(),
	status: text.nullish(),
	accepts_marketing: flag.nullish(),
	accepted_marketing_at: text.nullish(),
	cancelled_marketing_at: text.nullish(),
	unconfirmed_email: text.nullish(),
	shipping_addresses: z.array(customerAddressReply).nullish(),
	billing_addresses: z.array(customerAddressReply).nullish(),
	customer_categories: z.array(customerCategoryFieldsReply).nullish(),
	customer_additional_fields: z
		.array(customerAdditionalFieldFieldsReply)
		.nullish(),
});
export interface CustomerFieldsReply
	extends z.infer<typeof customerFieldsReplySchema> {}
const customerFieldsReply: z.ZodType<CustomerFieldsReply> =
	customerFieldsReplySchema;
const customerReply = z.looseObject({
	customer: customerFieldsReply.nullish(),
});
const customerCategoryReply = z.looseObject({
	customer_category: customerCategoryFieldsReply.nullish(),
});
const priceListFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	customer_category_id: text.nullish(),
	active: flag.nullish(),
});
const priceListReply = z.looseObject({
	price_list: priceListFieldsReply.nullish(),
});
const productPriceReply = z.looseObject({
	product_price: z
		.looseObject({
			product_id: text.nullish(),
			variant_id: text.nullish(),
			price: count.nullish(),
		})
		.nullish(),
});
const customerAdditionalFieldReply = z.looseObject({
	customer_additional_field: customerAdditionalFieldFieldsReply.nullish(),
});
const couponReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	usage_limit: count.nullish(),
	times_used: count.nullish(),
});
const idReply = z.looseObject({ id: text.nullish() });
const promotionFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	enabled: flag.nullish(),
	discount_target: text.nullish(),
	type: text.nullish(),
	buys_at_least: text.nullish(),
	condition_price: count.nullish(),
	condition_qty: count.nullish(),
	quantity_x: count.nullish(),
	discount_amount_fix: count.nullish(),
	discount_amount_percent: count.nullish(),
	begins_at: text.nullish(),
	expires_at: text.nullish(),
	times_used: count.nullish(),
	max_times_used: count.nullish(),
	cumulative: flag.nullish(),
	customers: text.nullish(),
	code: text.nullish(),
	coupons: z.array(couponReply).nullish(),
	categories: z.array(idReply).nullish(),
	categories_x: z.array(idReply).nullish(),
	customer_categories: z.array(idReply).nullish(),
	products: z.array(idReply).nullish(),
	products_x: z.array(idReply).nullish(),
	countries: z.array(text).nullish(),
	regions: z.array(text).nullish(),
	municipalities: z.array(text).nullish(),
	locations: z
		.array(
			z.looseObject({
				country: text.nullish(),
				region: text.nullish(),
				municipality: text.nullish(),
			}),
		)
		.nullish(),
});
export interface PromotionFieldsReply
	extends z.infer<typeof promotionFieldsReplySchema> {}
const promotionFieldsReply: z.ZodType<PromotionFieldsReply> =
	promotionFieldsReplySchema;
const promotionReply = z.looseObject({
	promotion: promotionFieldsReply.nullish(),
});
const paymentMethodFieldsReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
});
const paymentMethodReply = z.looseObject({
	payment_method: paymentMethodFieldsReply.nullish(),
});
const shippingFeeReply = z.looseObject({
	type: text.nullish(),
	value: count.nullish(),
});
const shippingServiceReply = z.looseObject({
	id: text.nullish(),
	service_name: text.nullish(),
	service_code: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	original_service_name: text.nullish(),
});
const shippingTablesValueReply = z.looseObject({
	amount: count.nullish(),
	price: count.nullish(),
});
const shippingTablesLocationReply = z.looseObject({
	country: text.nullish(),
	region: text.nullish(),
	region_iso: text.nullish(),
	municipality: text.nullish(),
	postal_code_range_start: text.nullish(),
	postal_code_range_end: text.nullish(),
});
const shippingTablesReply = z.looseObject({
	basedon: text.nullish(),
	values: z.array(shippingTablesValueReply).nullish(),
	locations: z.array(shippingTablesLocationReply).nullish(),
});
const shippingMethodFieldsReplySchema = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	enabled: flag.nullish(),
	free_shipping: flag.nullish(),
	free_shipping_minimum_purchase: count.nullish(),
	fee: shippingFeeReply.nullish(),
	callback_url: text.nullish(),
	fetch_services_url: text.nullish(),
	token: text.nullish(),
	state: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	services: z.array(shippingServiceReply).nullish(),
	tables: z.array(shippingTablesReply).nullish(),
});
export interface ShippingMethodFieldsReply
	extends z.infer<typeof shippingMethodFieldsReplySchema> {}
const shippingMethodFieldsReply: z.ZodType<ShippingMethodFieldsReply> =
	shippingMethodFieldsReplySchema;
const shippingMethodReply = z.looseObject({
	shipping_method: shippingMethodFieldsReply.nullish(),
});
const pickupLocationAddressReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	surname: text.nullish(),
	address: text.nullish(),
	street_number: text.nullish(),
	complement: text.nullish(),
	city: text.nullish(),
	postal: text.nullish(),
	country: text.nullish(),
	region: text.nullish(),
	region_iso: text.nullish(),
	type: text.nullish(),
	taxid: text.nullish(),
	taxid_type: text.nullish(),
	default: flag.nullish(),
	municipality: text.nullish(),
	latitude: count.nullish(),
	longitude: count.nullish(),
});
export interface PickupLocationAddressReply
	extends z.infer<typeof pickupLocationAddressReplySchema> {}
const pickupLocationAddressReply: z.ZodType<PickupLocationAddressReply> =
	pickupLocationAddressReplySchema;
const pickupLocationFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	active: flag.nullish(),
	main: flag.nullish(),
	pickup_point: flag.nullish(),
	is_stock_origin: flag.nullish(),
	location_address: pickupLocationAddressReply.nullish(),
});
const pickupLocationReply = z.looseObject({
	location: pickupLocationFieldsReply.nullish(),
});
const customFieldFieldsReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	type: text.nullish(),
	values: z.array(text).nullish(),
	product_visibility: flag.nullish(),
});
const customFieldSelectOptionFieldsReply = z.looseObject({
	id: text.nullish(),
	value: text.nullish(),
});
const checkoutCustomFieldFieldsReply = z.looseObject({
	id: text.nullish(),
	label: text.nullish(),
	type: text.nullish(),
	area: text.nullish(),
	required: flag.nullish(),
	position: count.nullish(),
	deletable: flag.nullish(),
	app_id: text.nullish(),
	checkout_custom_field_select_options: z
		.array(z.looseObject({ value: text.nullish() }))
		.nullish(),
});
const checkoutCustomFieldReply = z.looseObject({
	checkout_custom_field: checkoutCustomFieldFieldsReply.nullish(),
});
const countryReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
});
const regionReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
	iso: text.nullish(),
});
const municipalityReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
});
const taxFieldsReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	country: text.nullish(),
	region: text.nullish(),
	category_id: text.nullish(),
	tax_amount: count.nullish(),
	fixed: flag.nullish(),
	shipping: flag.nullish(),
	product_type: text.nullish(),
	kind: text.nullish(),
});
const taxReply = z.looseObject({ tax: taxFieldsReply.nullish() });
const productsLocationsWithoutStockUnlimitedReply = z.looseObject({
	location_id: text.nullish(),
	product_id: text.nullish(),
	variant_id: text.nullish(),
	stock: count.nullish(),
});
const taxSettingsReply = z.looseObject({
	based_on: text.nullish(),
	tax_on_product_price: flag.nullish(),
	tax_on_shipping_price: flag.nullish(),
	tax_exempt_eu_vat: flag.nullish(),
});

export const jumpsellerEndpointInputSchemas = {
	'store.getInfo': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated list of the fields to return. Allowed values: name, code, currency, country, timezone, email, hooks_token (needs the read_hooks or write_hooks scope), url, subscription_plan, logo, weight_unit, fb_pixel_id, whatsapp_phone, mobile_app_version, subscription_status, checkout_version, address. Unknown values are ignored; if none is valid, all fields are returned.',
			),
	}),
	'store.listLanguages': z.strictObject({}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		name: z.string().optional().describe('Hook name'),
		event: z
			.enum([
				'order_updated',
				'order_pending_payment',
				'order_paid',
				'order_shipped',
				'order_canceled',
				'order_abandoned',
				'order_pickup_available',
				'order_in_preparation',
				'product_created',
				'product_updated',
				'product_deleted',
				'product_stock_updated',
				'customer_created',
				'customer_updated',
				'customer_deleted',
				'contact',
				'subscription_created',
				'subscription_updated',
				'subscription_canceled',
			])
			.describe('Event associated with Hook'),
		url: z
			.string()
			.describe(
				'Hook URL to be notified. It must use https and be reachable when the Hook is saved.',
			),
		token: signing
			.optional()
			.describe(
				'The key that signs deliveries, for OAuth apps made after 14 December 2026: 32 random characters from 0-9 and a-f. Keep it, because it is never shown again. Every other connection signs with the token of the store.',
			),
	}),
	'webhooks.get': z.strictObject({ id: segment.describe('Id of the Hook') }),
	'webhooks.update': z.strictObject({
		id: segment.describe('Id of the Hook'),
		name: z.string().optional().describe('Hook name'),
		event: z
			.enum([
				'order_updated',
				'order_pending_payment',
				'order_paid',
				'order_shipped',
				'order_canceled',
				'order_abandoned',
				'order_pickup_available',
				'order_in_preparation',
				'product_created',
				'product_updated',
				'product_deleted',
				'product_stock_updated',
				'customer_created',
				'customer_updated',
				'customer_deleted',
				'contact',
				'subscription_created',
				'subscription_updated',
				'subscription_canceled',
			])
			.describe(
				'Event associated with Hook. Always required, even when not changing it.',
			),
		url: z
			.string()
			.optional()
			.describe('Hook URL to be notified. It must use https.'),
		enabled: z.boolean().optional().describe('Set to false to pause the Hook'),
		token: signing
			.optional()
			.describe(
				'The key that signs deliveries, for OAuth apps made after 14 December 2026: 32 random characters from 0-9 and a-f. Keep it, because it is never shown again. Every other connection signs with the token of the store.',
			),
	}),
	'webhooks.delete': z.strictObject({ id: segment.describe('Id of the Hook') }),
	'scripts.list': z.strictObject({}),
	'scripts.create': z.strictObject({
		url: z.string().describe('Url of the HTML to inject'),
		template: z
			.enum([
				'layout',
				'home',
				'product',
				'page',
				'category',
				'cart',
				'checkout',
			])
			.describe('Template of Store Theme to inject HTML'),
		element: z
			.enum(['body', 'head'])
			.describe('Element of Template to inject HTML'),
	}),
	'scripts.listByApp': z.strictObject({
		id: segment.describe('Code of the app (e.g. my-app), not a JsApp id.'),
	}),
	'scripts.delete': z.strictObject({ id: segment.describe('Id of the JsApp') }),
	'products.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		ids: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of up to 100 product IDs. Only products in the authenticated store are returned.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product.',
			),
	}),
	'products.create': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		name: z.string().describe('Name of the product'),
		description: z.string().optional().describe('Description of the product'),
		page_title: z.string().optional().describe('SEO title of the product'),
		meta_description: z
			.string()
			.optional()
			.describe('SEO meta description of the product'),
		type: z
			.string()
			.optional()
			.describe(
				'Type of the product: physical, digital, gift_card or appointment. Sets shipping_required accordingly; gift_card requires a Premium plan or higher.',
			),
		days_to_expire: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of days after the purchase date that the gift card will remain valid. Only used when type is gift_card. Left out, Jumpseller uses 365.',
			),
		price: z.number().min(0).describe('Price of the product'),
		appointment_settings: z
			.strictObject({
				duration: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe(
						'Duration of each appointment in minutes when availability type is weekly_recurring.',
					),
				availability_type: z
					.enum(['weekly_recurring', 'specific_dates'])
					.optional()
					.describe(
						'Defines how appointment availability is scheduled. Optional.',
					),
				event_type: z
					.enum(['online', 'in_person'])
					.optional()
					.describe('Type of appointment.'),
				timeslots: z
					.union([
						appointmentWeeklyTimeslotsInput,
						z.array(appointmentSpecificDateTimeslotInput),
					])
					.optional()
					.describe(
						'Available appointment times. For weekly_recurring, timeslots are grouped by day of the week. For specific_dates, timeslots are provided as a list of specific dates.',
					),
				enabled_shared_calendar: z
					.boolean()
					.optional()
					.describe(
						"Whether this product shares its appointment calendar with the products listed in shared_calendars, so booking capacity is checked across all of them together. Only applies when availability_type is weekly_recurring. Sending shared_calendars or enabled_shared_calendar replaces the product's full set of shared calendars; omitting both leaves existing shared calendars unchanged.",
					),
				shared_calendars: z
					.array(z.number().int())
					.optional()
					.describe(
						'Ids of other weekly_recurring appointment products whose calendar is shared with this one. Only applied when enabled_shared_calendar is true.',
					),
				enabled_blocked_dates: z
					.boolean()
					.optional()
					.describe(
						"Whether the dates listed in blocked_dates are excluded from booking. Only applies when availability_type is weekly_recurring. Sending blocked_dates or enabled_blocked_dates replaces the product's full set of blocked dates; omitting both leaves existing blocked dates unchanged.",
					),
				blocked_dates: z
					.array(day)
					.optional()
					.describe(
						'Dates on which this product cannot be booked, in YYYY-MM-DD format. Only applied when enabled_blocked_dates is true.',
					),
				requires_approval: z
					.boolean()
					.optional()
					.describe(
						'Whether bookings need your approval before the customer pays. The customer sends a booking request at checkout without paying; once you accept it (PUT /appointments/{id}.json with status accepted) they receive a link to pay. Requires the new checkout, and the product must be booked on its own (not with other products in the same cart).',
					),
				payment_window_hours: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Hours the customer has to pay after you accept a booking request, between 1 and 720 (never later than the appointment start). Only applies when requires_approval is true. Defaults to 24 when empty.',
					),
			})
			.optional()
			.describe(
				'Appointment scheduling settings. Used when the product type is appointment.',
			),
		appointment_location_id: id
			.optional()
			.describe(
				"Id of the appointment location. Required when appointment_settings.event_type is in_person; ignored and cleared when event_type is online. Omitting it leaves the product's existing location unchanged.",
			),
		weight: z
			.number()
			.min(0)
			.optional()
			.describe('Weight of the product. Left out, Jumpseller uses 1.'),
		stock: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Quantity in stock for the product. Left out, Jumpseller uses 100.',
			),
		stock_unlimited: z
			.boolean()
			.optional()
			.describe('True if the Product has unlimited stock'),
		stock_threshold: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Low stock threshold quantity. Ignored when the product has variants. Left out, Jumpseller uses 0.',
			),
		stock_notification: z
			.boolean()
			.optional()
			.describe('True if the Product has low stock threshold quantity enabled'),
		back_in_stock_enabled: z
			.boolean()
			.optional()
			.describe(
				'True if email alerts for customers when this product is restocked are enabled',
			),
		cost_per_item: z
			.number()
			.min(0)
			.optional()
			.describe('Cost per item of the product (only you can see this).'),
		compare_at_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Used to show a sale price. Value must be higher than the price.',
			),
		minimum_quantity: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Minimum amount of units required to proceed with the purchase. If present, must be bigger than 0.',
			),
		maximum_quantity: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Maximum amount of units that can be purchased per order. If present, must be bigger or equal to minimum_quantity.',
			),
		sku: z.string().optional().describe('Stock Keeping Unit of the product'),
		barcode: z.string().optional().describe('Barcode of the product'),
		google_product_category_text: z
			.string()
			.optional()
			.describe(
				'Human-readable label for the Google product taxonomy category',
			),
		quotable: z
			.boolean()
			.optional()
			.describe(
				'True if the product can be quoted. Left out, Jumpseller uses false.',
			),
		featured: z
			.boolean()
			.optional()
			.describe(
				'True if the product is featured. Left out, Jumpseller uses false.',
			),
		shipping_required: z
			.boolean()
			.optional()
			.describe(
				'False if the product is digital. Left out, Jumpseller uses true.',
			),
		status: z
			.enum(['available', 'not-available', 'disabled'])
			.optional()
			.describe(
				'available is for sale, not-available is not, and disabled is hidden. Left out, Jumpseller uses available.',
			),
		package_format: z
			.enum(['box', 'cylinder'])
			.optional()
			.describe('Format the product package. Left out, Jumpseller uses box.'),
		length: z.number().min(0).optional().describe('Length of the product'),
		width: z.number().min(0).optional().describe('Width of the product'),
		height: z.number().min(0).optional().describe('Height of the product'),
		diameter: z.number().min(0).optional().describe('Diameter of the product'),
		categories: z
			.array(productCategoryRefInput)
			.optional()
			.describe('Categories of the product. Replaces the current categories.'),
		variants: z.array(variantEditInput).optional(),
		brand: z.string().optional().describe('Brand of the product'),
		reviews_enabled: z
			.boolean()
			.optional()
			.describe(
				'True if the customer reviews are enabled for this product. Ignored when product reviews are disabled in the store.',
			),
		google_product_category: z
			.string()
			.optional()
			.describe(
				'Google product taxonomy category id. Overridden by google_product_category_text when that one matches a category.',
			),
	}),
	'products.createHidden': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		name: markup.describe('Name of the product'),
		description: markup.optional().describe('Description of the product'),
		page_title: markup.optional().describe('SEO title of the product'),
		meta_description: markup
			.optional()
			.describe('SEO meta description of the product'),
		type: z
			.string()
			.optional()
			.describe(
				'Type of the product: physical, digital, gift_card or appointment. Sets shipping_required accordingly; gift_card requires a Premium plan or higher.',
			),
		days_to_expire: z
			.number()
			.int()
			.optional()
			.describe(
				'Number of days after the purchase date that the gift card will remain valid. Only used when type is gift_card. Left out, Jumpseller uses 365.',
			),
		price: z.number().min(0).describe('Price of the product'),
		appointment_settings: z
			.strictObject({
				duration: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe(
						'Duration of each appointment in minutes when availability type is weekly_recurring.',
					),
				availability_type: z
					.enum(['weekly_recurring', 'specific_dates'])
					.optional()
					.describe(
						'Defines how appointment availability is scheduled. Optional.',
					),
				event_type: z
					.enum(['online', 'in_person'])
					.optional()
					.describe('Type of appointment.'),
				timeslots: z
					.union([
						appointmentWeeklyTimeslotsInput,
						z.array(appointmentSpecificDateTimeslotInput),
					])
					.optional()
					.describe(
						'Available appointment times. For weekly_recurring, timeslots are grouped by day of the week. For specific_dates, timeslots are provided as a list of specific dates.',
					),
				enabled_shared_calendar: z
					.boolean()
					.optional()
					.describe(
						"Whether this product shares its appointment calendar with the products listed in shared_calendars, so booking capacity is checked across all of them together. Only applies when availability_type is weekly_recurring. Sending shared_calendars or enabled_shared_calendar replaces the product's full set of shared calendars; omitting both leaves existing shared calendars unchanged.",
					),
				shared_calendars: z
					.array(z.number().int())
					.optional()
					.describe(
						'Ids of other weekly_recurring appointment products whose calendar is shared with this one. Only applied when enabled_shared_calendar is true.',
					),
				enabled_blocked_dates: z
					.boolean()
					.optional()
					.describe(
						"Whether the dates listed in blocked_dates are excluded from booking. Only applies when availability_type is weekly_recurring. Sending blocked_dates or enabled_blocked_dates replaces the product's full set of blocked dates; omitting both leaves existing blocked dates unchanged.",
					),
				blocked_dates: z
					.array(day)
					.optional()
					.describe(
						'Dates on which this product cannot be booked, in YYYY-MM-DD format. Only applied when enabled_blocked_dates is true.',
					),
				requires_approval: z
					.boolean()
					.optional()
					.describe(
						'Whether bookings need your approval before the customer pays. The customer sends a booking request at checkout without paying; once you accept it (PUT /appointments/{id}.json with status accepted) they receive a link to pay. Requires the new checkout, and the product must be booked on its own (not with other products in the same cart).',
					),
				payment_window_hours: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Hours the customer has to pay after you accept a booking request, between 1 and 720 (never later than the appointment start). Only applies when requires_approval is true. Defaults to 24 when empty.',
					),
			})
			.optional()
			.describe(
				'Appointment scheduling settings. Used when the product type is appointment.',
			),
		appointment_location_id: id
			.optional()
			.describe(
				"Id of the appointment location. Required when appointment_settings.event_type is in_person; ignored and cleared when event_type is online. Omitting it leaves the product's existing location unchanged.",
			),
		weight: z
			.number()
			.min(0)
			.optional()
			.describe('Weight of the product. Left out, Jumpseller uses 1.'),
		stock: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Quantity in stock for the product. Left out, Jumpseller uses 100.',
			),
		stock_unlimited: z
			.boolean()
			.optional()
			.describe('True if the Product has unlimited stock'),
		stock_threshold: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'Low stock threshold quantity. Ignored when the product has variants. Left out, Jumpseller uses 0.',
			),
		stock_notification: z
			.boolean()
			.optional()
			.describe('True if the Product has low stock threshold quantity enabled'),
		back_in_stock_enabled: z
			.boolean()
			.optional()
			.describe(
				'True if email alerts for customers when this product is restocked are enabled',
			),
		cost_per_item: z
			.number()
			.min(0)
			.optional()
			.describe('Cost per item of the product (only you can see this).'),
		compare_at_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Used to show a sale price. Value must be higher than the price.',
			),
		minimum_quantity: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Minimum amount of units required to proceed with the purchase. If present, must be bigger than 0.',
			),
		maximum_quantity: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Maximum amount of units that can be purchased per order. If present, must be bigger or equal to minimum_quantity.',
			),
		sku: z.string().optional().describe('Stock Keeping Unit of the product'),
		barcode: z.string().optional().describe('Barcode of the product'),
		google_product_category_text: z
			.string()
			.optional()
			.describe(
				'Human-readable label for the Google product taxonomy category',
			),
		quotable: z
			.boolean()
			.optional()
			.describe(
				'True if the product can be quoted. Left out, Jumpseller uses false.',
			),
		featured: z
			.boolean()
			.optional()
			.describe(
				'True if the product is featured. Left out, Jumpseller uses false.',
			),
		shipping_required: z
			.boolean()
			.optional()
			.describe(
				'False if the product is digital. Left out, Jumpseller uses true.',
			),
		package_format: z
			.enum(['box', 'cylinder'])
			.optional()
			.describe('Format the product package. Left out, Jumpseller uses box.'),
		length: z.number().min(0).optional().describe('Length of the product'),
		width: z.number().min(0).optional().describe('Width of the product'),
		height: z.number().min(0).optional().describe('Height of the product'),
		diameter: z.number().min(0).optional().describe('Diameter of the product'),
		categories: z
			.array(productCategoryRefInput)
			.optional()
			.describe('Categories of the product. Replaces the current categories.'),
		variants: z.array(variantEditInput).optional(),
		brand: z.string().optional().describe('Brand of the product'),
		reviews_enabled: z
			.boolean()
			.optional()
			.describe(
				'True if the customer reviews are enabled for this product. Ignored when product reviews are disabled in the store.',
			),
		google_product_category: z
			.string()
			.optional()
			.describe(
				'Google product taxonomy category id. Overridden by google_product_category_text when that one matches a category.',
			),
	}),
	'products.count': z.strictObject({}),
	'products.listAfter': z.strictObject({
		id: segment.describe(
			'Only Products with an id greater than this one are returned',
		),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'products.listByStatus': z.strictObject({
		status: z
			.enum(['available', 'not-available', 'disabled', 'featured'])
			.describe('Status of the Product used as filter'),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'products.listByCategory': z.strictObject({
		category_id: segment.describe('Category ID of the Product used as filter'),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'products.countByStatus': z.strictObject({
		status: z
			.enum(['available', 'not-available', 'disabled', 'featured'])
			.describe('Status of the Product used as filter'),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
	}),
	'products.countByCategory': z.strictObject({
		category_id: segment.describe('Category ID of the Product used as filter'),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
	}),
	'reviews.listByProduct': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'products.listTimeslots': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		start_date: day.describe(
			'Inclusive lower boundary of the date range to check.',
		),
		end_date: day.describe(
			'Inclusive upper boundary of the date range to check. Limited to 31 days after start_date.',
		),
	}),
	'reviews.get': z.strictObject({ review_id: segment }),
	'reviews.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'products.get': z.strictObject({
		id: segment.describe('Id of the Product'),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product.',
			),
	}),
	'products.update': z
		.strictObject({
			id: segment.describe('Id of the Product'),
			locale: z
				.string()
				.optional()
				.describe(
					"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
				),
			name: markup.optional().describe('Name of the product'),
			description: markup.optional().describe('Description of the product'),
			page_title: markup.optional().describe('SEO title of the product'),
			meta_description: markup
				.optional()
				.describe('SEO meta description of the product'),
			weight: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Weight of the product. The reference names 1 as the default, but does not say whether a change uses it.',
				),
			stock_threshold: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Low stock threshold quantity. Ignored when the product has variants. The reference names 0 as the default, but does not say whether a change uses it.',
				),
			stock_notification: z
				.boolean()
				.optional()
				.describe(
					'True if the Product has low stock threshold quantity enabled',
				),
			cost_per_item: z
				.number()
				.min(0)
				.optional()
				.describe('Cost per item of the product (only you can see this).'),
			sku: z.string().optional().describe('Stock Keeping Unit of the product'),
			barcode: z.string().optional().describe('Barcode of the product'),
			google_product_category_text: z
				.string()
				.optional()
				.describe(
					'Human-readable label for the Google product taxonomy category',
				),
			package_format: z
				.enum(['box', 'cylinder'])
				.optional()
				.describe(
					'Format the product package. The reference names box as the default, but does not say whether a change uses it.',
				),
			length: z.number().min(0).optional().describe('Length of the product'),
			width: z.number().min(0).optional().describe('Width of the product'),
			height: z.number().min(0).optional().describe('Height of the product'),
			diameter: z
				.number()
				.min(0)
				.optional()
				.describe('Diameter of the product'),
			brand: z.string().optional().describe('Brand of the product'),
			google_product_category: z
				.string()
				.optional()
				.describe(
					'Google product taxonomy category id. Overridden by google_product_category_text when that one matches a category.',
				),
		})
		.refine(
			({ id: _id, locale: _locale, ...value }) =>
				Object.values(value).some((item) => item !== undefined),
			'Give at least one value to change',
		),
	'products.setSelling': z
		.strictObject({
			id: segment.describe('Id of the Product'),
			type: z
				.string()
				.optional()
				.describe(
					'Type of the product: physical, digital, gift_card or appointment. Sets shipping_required accordingly; gift_card requires a Premium plan or higher.',
				),
			days_to_expire: z
				.number()
				.int()
				.optional()
				.describe(
					'Number of days after the purchase date that the gift card will remain valid. Only used when type is gift_card. The reference names 365 as the default, but does not say whether a change uses it.',
				),
			price: z.number().min(0).optional().describe('Price of the product'),
			appointment_settings: z
				.strictObject({
					duration: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Duration of each appointment in minutes when availability type is weekly_recurring.',
						),
					availability_type: z
						.enum(['weekly_recurring', 'specific_dates'])
						.optional()
						.describe(
							'Defines how appointment availability is scheduled. Optional.',
						),
					event_type: z
						.enum(['online', 'in_person'])
						.optional()
						.describe('Type of appointment.'),
					timeslots: z
						.union([
							appointmentWeeklyTimeslotsInput,
							z.array(appointmentSpecificDateTimeslotInput),
						])
						.optional()
						.describe(
							'Available appointment times. For weekly_recurring, timeslots are grouped by day of the week. For specific_dates, timeslots are provided as a list of specific dates.',
						),
					enabled_shared_calendar: z
						.boolean()
						.optional()
						.describe(
							"Whether this product shares its appointment calendar with the products listed in shared_calendars, so booking capacity is checked across all of them together. Only applies when availability_type is weekly_recurring. Sending shared_calendars or enabled_shared_calendar replaces the product's full set of shared calendars; omitting both leaves existing shared calendars unchanged.",
						),
					shared_calendars: z
						.array(z.number().int())
						.optional()
						.describe(
							'Ids of other weekly_recurring appointment products whose calendar is shared with this one. Only applied when enabled_shared_calendar is true.',
						),
					enabled_blocked_dates: z
						.boolean()
						.optional()
						.describe(
							"Whether the dates listed in blocked_dates are excluded from booking. Only applies when availability_type is weekly_recurring. Sending blocked_dates or enabled_blocked_dates replaces the product's full set of blocked dates; omitting both leaves existing blocked dates unchanged.",
						),
					blocked_dates: z
						.array(day)
						.optional()
						.describe(
							'Dates on which this product cannot be booked, in YYYY-MM-DD format. Only applied when enabled_blocked_dates is true.',
						),
					requires_approval: z
						.boolean()
						.optional()
						.describe(
							'Whether bookings need your approval before the customer pays. The customer sends a booking request at checkout without paying; once you accept it (PUT /appointments/{id}.json with status accepted) they receive a link to pay. Requires the new checkout, and the product must be booked on its own (not with other products in the same cart).',
						),
					payment_window_hours: z
						.number()
						.int()
						.nullable()
						.optional()
						.describe(
							'Hours the customer has to pay after you accept a booking request, between 1 and 720 (never later than the appointment start). Only applies when requires_approval is true. Defaults to 24 when empty.',
						),
				})
				.optional()
				.describe(
					'Appointment scheduling settings. Used when the product type is appointment.',
				),
			appointment_location_id: id
				.optional()
				.describe(
					"Id of the appointment location. Required when appointment_settings.event_type is in_person; ignored and cleared when event_type is online. Omitting it leaves the product's existing location unchanged.",
				),
			stock: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Quantity in stock for the product. The reference names 100 as the default, but does not say whether a change uses it.',
				),
			stock_unlimited: z
				.boolean()
				.optional()
				.describe('True if the Product has unlimited stock'),
			back_in_stock_enabled: z
				.boolean()
				.optional()
				.describe(
					'True if email alerts for customers when this product is restocked are enabled',
				),
			compare_at_price: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Used to show a sale price. Value must be higher than the price.',
				),
			minimum_quantity: z
				.number()
				.min(1)
				.optional()
				.describe(
					'Minimum amount of units required to proceed with the purchase. If present, must be bigger than 0.',
				),
			maximum_quantity: z
				.number()
				.min(1)
				.optional()
				.describe(
					'Maximum amount of units that can be purchased per order. If present, must be bigger or equal to minimum_quantity.',
				),
			quotable: z
				.boolean()
				.optional()
				.describe(
					'True if the product can be quoted. The reference names false as the default, but does not say whether a change uses it.',
				),
			featured: z
				.boolean()
				.optional()
				.describe(
					'True if the product is featured. The reference names false as the default, but does not say whether a change uses it.',
				),
			shipping_required: z
				.boolean()
				.optional()
				.describe(
					'False if the product is digital. The reference names true as the default, but does not say whether a change uses it.',
				),
			status: z
				.enum(['available', 'not-available', 'disabled'])
				.optional()
				.describe(
					'available is for sale, not-available is not, and disabled is hidden. Left out, it stays as it is.',
				),
			permalink: z.string().optional().describe('Product unique URL path'),
			categories: z
				.array(productCategoryRefInput)
				.optional()
				.describe(
					'The whole new list of categories. An empty list takes the product out of all of them.',
				),
			variants: z
				.array(productEditVariantFieldsInput)
				.optional()
				.describe(
					'Existing variants to update. New variants cannot be created here; use Create a new Product Variant.',
				),
			reviews_enabled: z
				.boolean()
				.optional()
				.describe(
					'True if the customer reviews are enabled for this product. Ignored when product reviews are disabled in the store.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'products.delete': z.strictObject({
		id: segment.describe('Id of the Product'),
	}),
	'products.search': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		query: z
			.string()
			.optional()
			.describe(
				'Text to query for the Product. When omitted, all Products matching the other filters are returned.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to search in. Allowed values: name, brand, description, sku, barcode, variants_sku, variants_barcode, option_name, categories, custom_fields, custom_field_selects. Defaults to all of them. The same list also restricts the Product fields returned in the response (e.g. fields=name,sku returns only name and sku).',
			),
		status: z
			.enum(['available', 'not-available', 'disabled', 'featured'])
			.optional()
			.describe('Product Status to query for the Product'),
		categories: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the Category IDs to query for the Product',
			),
		order: z
			.enum([
				'price-asc',
				'price-desc',
				'position-asc',
				'position-desc',
				'date-asc',
				'date-desc',
			])
			.optional()
			.describe('Sorting order of the results'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'options.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'options.create': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		name: z.string().describe('Name of the product option'),
		option_type: z
			.enum(['option', 'input', 'text', 'file', 'color', 'checklist'])
			.optional()
			.describe('Type of the product option'),
		addon_price: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'Optional addon price added to the product base price when this option is selected by the customer. Currently used with checklist options.',
			),
	}),
	'options.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'options.get': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('Id of the Product Option'),
	}),
	'options.update': z
		.strictObject({
			product_id: segment.describe('Id of the Product'),
			option_id: segment.describe('Id of the Product Option'),
			name: z.string().optional().describe('Name of the product option'),
			position: z
				.number()
				.int()
				.optional()
				.describe('Position of the product option'),
			option_type: z
				.enum(['option', 'input', 'text', 'file', 'color', 'checklist'])
				.optional()
				.describe('Type of the product option'),
			addon_price: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Optional addon price added to the product base price when this option is selected by the customer. Currently used with checklist options.',
				),
			filters_visibility: z
				.boolean()
				.optional()
				.describe('Indicates if the option is shown in the storefront filters'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 2,
			'Give at least one value to change',
		),
	'options.delete': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('Id of the Product Option'),
	}),
	'optionValues.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('ID of the Product Option'),
	}),
	'optionValues.create': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('Id of the Product Option'),
		name: z
			.string()
			.describe(
				'Name of the product option value. Required when creating a value.',
			),
		position: z
			.number()
			.int()
			.optional()
			.describe('Position of the product option value'),
		custom: z
			.string()
			.optional()
			.describe(
				"Hexadecimal value of color (e.g. #FF0000). Required for product option type 'color'; ignored otherwise",
			),
	}),
	'optionValues.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('ID of the Product Option'),
	}),
	'optionValues.get': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('Id of the Product Option'),
		value_id: segment.describe('ID of the Product Option Value'),
	}),
	'optionValues.update': z
		.strictObject({
			product_id: segment.describe('Id of the Product'),
			option_id: segment.describe('Id of the Product Option'),
			value_id: segment.describe('Id of the Product Option Value'),
			name: z
				.string()
				.optional()
				.describe(
					'Name of the product option value. Required when creating a value.',
				),
			position: z
				.number()
				.int()
				.optional()
				.describe('Position of the product option value'),
			custom: z
				.string()
				.optional()
				.describe(
					"Hexadecimal value of color (e.g. #FF0000). Required for product option type 'color'; ignored otherwise",
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 3,
			'Give at least one value to change',
		),
	'optionValues.delete': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		option_id: segment.describe('Id of the Product Option'),
		value_id: segment.describe('ID of the Product Option Value'),
	}),
	'variants.get': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		variant_id: segment.describe('Id of the Product Variant'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product Variant. Allowed values: id, position, price, cost_per_item, compare_at_price, sku, barcode, stock, stock_unlimited, stock_threshold, stock_notification, weight, options, image, discount.',
			),
	}),
	'variants.update': z
		.strictObject({
			product_id: segment.describe('Id of the Product'),
			variant_id: segment.describe('Id of the Product Variant'),
			price: z
				.number()
				.min(0)
				.optional()
				.describe("Price of the Product's Variant"),
			sku: z
				.string()
				.optional()
				.describe("Stock Keeping Unit of the Product's Variant"),
			barcode: z
				.string()
				.optional()
				.describe("Barcode of the Product's Variant"),
			stock: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe("Quantity in stock for the Product's Variant"),
			stock_unlimited: z
				.boolean()
				.optional()
				.describe("True if the Product's Variant has unlimited stock"),
			stock_threshold: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Low stock threshold quantity. The reference names 0 as the default, but does not say whether a change uses it.',
				),
			stock_notification: z
				.boolean()
				.optional()
				.describe(
					'True if the low stock threshold notification is enabled. Only applied when updating a variant.',
				),
			cost_per_item: z
				.number()
				.min(0)
				.optional()
				.describe(
					"Cost per item for the Product's Variant (only you can see this)",
				),
			compare_at_price: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Used to show a sale price. Value must be higher than the price',
				),
			image_id: id
				.optional()
				.describe(
					'Unique identifier of the product image to associate with this variant',
				),
			options: z
				.array(productOptionVariantEditInput)
				.optional()
				.describe(
					'Option values that identify the variant. Required when creating a variant; ignored when updating one.',
				),
			weight: z
				.number()
				.min(0)
				.optional()
				.describe("Weight of the Product's Variant"),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 2,
			'Give at least one value to change',
		),
	'variants.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to return for the Product Variant. Allowed values: id, position, price, cost_per_item, compare_at_price, sku, barcode, stock, stock_unlimited, stock_threshold, stock_notification, weight, options, image, discount.',
			),
	}),
	'variants.create': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		price: z
			.number()
			.min(0)
			.optional()
			.describe("Price of the Product's Variant"),
		sku: z
			.string()
			.optional()
			.describe("Stock Keeping Unit of the Product's Variant"),
		barcode: z.string().optional().describe("Barcode of the Product's Variant"),
		stock: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe("Quantity in stock for the Product's Variant"),
		stock_unlimited: z
			.boolean()
			.optional()
			.describe("True if the Product's Variant has unlimited stock"),
		stock_threshold: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Low stock threshold quantity. Left out, Jumpseller uses 0.'),
		stock_notification: z
			.boolean()
			.optional()
			.describe(
				'True if the low stock threshold notification is enabled. Only applied when updating a variant.',
			),
		cost_per_item: z
			.number()
			.min(0)
			.optional()
			.describe(
				"Cost per item for the Product's Variant (only you can see this)",
			),
		compare_at_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Used to show a sale price. Value must be higher than the price',
			),
		image_id: id
			.optional()
			.describe(
				'Unique identifier of the product image to associate with this variant',
			),
		options: z
			.array(productOptionVariantEditInput)
			.describe(
				'Option values that identify the variant. Required when creating a variant; ignored when updating one.',
			),
		weight: z
			.number()
			.min(0)
			.optional()
			.describe("Weight of the Product's Variant"),
	}),
	'variants.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'images.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'images.create': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		url: z.string().describe('Public URL of the image to upload'),
		position: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Position of the image. Omit or send null to append.'),
	}),
	'images.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'images.get': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		image_id: segment.describe('Id of the Product Image'),
	}),
	'images.setPosition': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		image_id: segment.describe('Id of the Product Image'),
		position: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.describe('Desired position of the Product image.'),
	}),
	'images.delete': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		image_id: segment.describe('Id of the Product Image'),
	}),
	'attachments.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'attachments.create': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		filename: z
			.string()
			.describe('Filename of the attachment (with file extension)'),
		url: z
			.string()
			.describe(
				'Public accessible URL with the desired file contents. (LIMIT: 100MB)',
			),
	}),
	'attachments.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'attachments.get': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		attachment_id: segment.describe('Id of the Product Attachment'),
	}),
	'attachments.delete': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		attachment_id: segment.describe('Id of the Product Attachment'),
	}),
	'digitalFiles.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'digitalFiles.create': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		filename: z
			.string()
			.optional()
			.describe(
				'Filename of the digital product (with file extension). Required unless it is an external link',
			),
		url: z
			.string()
			.describe(
				'Public accessible URL with the desired file contents (LIMIT: 100MB), or the link itself when external is true',
			),
		external: z
			.boolean()
			.optional()
			.describe(
				"true if it's an external link. If not present or false, it's a file. Left out, Jumpseller uses false.",
			),
	}),
	'digitalFiles.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'digitalFiles.get': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		digital_product_id: segment.describe('Id of the Product DigitalProduct'),
		external: z.string().describe('true if searching for an external link'),
	}),
	'digitalFiles.delete': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		digital_product_id: segment.describe('Id of the Product DigitalProduct'),
		external: z
			.boolean()
			.describe(
				"true if it's an external link. If not present or false, it's a file",
			),
	}),
	'productFields.list': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'productFields.add': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		id: id.describe(
			'Unique identifier of the ProductCustomField (custom_field_id)',
		),
		value: z
			.string()
			.describe(
				'The value for the ProductCustomField. For custom fields of type selection, the value of an existing select option',
			),
		variants: z
			.array(z.number().int())
			.optional()
			.describe(
				'Array of unique identifiers of the Product Variants. Only for custom fields of type selection',
			),
	}),
	'productFields.count': z.strictObject({
		product_id: segment.describe('Id of the Product'),
	}),
	'categories.list': z.strictObject({
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to query for the Category. Allowed values: id, name, description, parent_id, permalink, images, products.',
			),
	}),
	'categories.create': z.strictObject({
		name: z.string().describe('Name of the Category'),
		parent_id: id
			.optional()
			.describe(
				'Unique identifier of the Parent Category. Omit to create a top-level category.',
			),
	}),
	'categories.count': z.strictObject({}),
	'categories.get': z.strictObject({
		id: segment.describe('Id of the Category'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated values of the fields to query for the Category. Allowed values: id, name, description, parent_id, permalink, images, products.',
			),
	}),
	'categories.update': z
		.strictObject({
			id: segment.describe('Id of the Category'),
			name: markup.optional().describe('Name of the Category'),
			description: markup.optional().describe('Description of the Category'),
			page_title: markup
				.optional()
				.describe(
					'SEO Page title for the category page. If not set, category name will be used as page title.',
				),
			meta_description: markup
				.optional()
				.describe(
					'SEO Meta description for the category page. If not set, category description will be used as meta description.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'categories.setDisplay': z
		.strictObject({
			id: segment.describe('Id of the Category'),
			default_order: z
				.enum([
					'position-asc',
					'name-asc',
					'name-desc',
					'price-asc',
					'price-desc',
					'date-desc',
				])
				.optional()
				.describe('Default order of the products in the category'),
			filters_visibility: z
				.boolean()
				.optional()
				.describe(
					'Indicates if the filters are visible in the category page. The reference names true as the default, but does not say whether a change uses it.',
				),
			not_recommendable: z
				.boolean()
				.optional()
				.describe(
					'Indicates if the category is recommendable or not. The reference names false as the default, but does not say whether a change uses it.',
				),
			parent_id: id
				.optional()
				.describe('Unique identifier of the Parent Category'),
			permalink: z.string().optional().describe('Category unique URL path.'),
			template: z
				.string()
				.optional()
				.describe(
					'Name of one of the published theme\'s category templates, or "Default" for the default one.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'categories.delete': z.strictObject({
		id: segment.describe('Id of the Category'),
	}),
	'orders.list': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		status_filters: z
			.string()
			.optional()
			.describe(
				'Order statuses to filter by. With commas between them. or repeat the parameter as an array (status_filters[]=paid&status_filters[]=canceled).',
			),
		fulfillment_filters: z
			.string()
			.optional()
			.describe(
				'Comma-separated fulfillment filters. Accepted values: unfulfilled, partial, fulfilled, not applicable (orders without shipping), or a shipment status of the latest fulfillment: requested, in_transit, delivered, failed, pickup_available, in_preparation.',
			),
		dateFilter: z
			.enum([
				'today',
				'yesterday',
				'last7days',
				'last30days',
				'last90days',
				'quarterToDate',
				'yearToDate',
				'blackFridayToCyberMonday',
				'customDate',
			])
			.optional()
			.describe(
				'Filter by completion date, in the store timezone. With customDate, use initialDate and finalDate; customDate without both dates returns the last 30 days.',
			),
		initialDate: day
			.optional()
			.describe(
				'Start date (inclusive) in the format YYYY-MM-DD. Only used with dateFilter=customDate and finalDate.',
			),
		finalDate: day
			.optional()
			.describe(
				'End date (inclusive) in the format YYYY-MM-DD. Only used with dateFilter=customDate and initialDate.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to include in each Order. All fields except cart_id are returned when omitted.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'orders.create': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		status: z
			.enum(['Created', 'Abandoned', 'Canceled', 'Pending Payment', 'Paid'])
			.describe(
				'Created is an open cart: it goes out as no status, the way Jumpseller asks for it, and the customer gets a link to pay. Paid counts as money received. Pending Payment waits for the payment.',
			),
		source: z
			.enum(['api', 'pos'])
			.optional()
			.describe('Where the Order was created. Left out, Jumpseller uses api.'),
		coupons: z.string().optional().describe('Coupon code to apply.'),
		shipping_method_id: id.optional().describe('Shipping method id'),
		shipping_method_name: z
			.string()
			.optional()
			.describe('Shipping method name e.g. Royal Mail'),
		shipping_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				"Shipping method's price (applicable if shipping_method_name is provided instead of a shipping_method_id)",
			),
		shipping_required: z
			.boolean()
			.optional()
			.describe(
				'Whether the Order requires shipping. Defaults to whether its products require shipping.',
			),
		allow_missing_products: z
			.boolean()
			.optional()
			.describe(
				'Allows adding products whose status is not available. Left out, Jumpseller uses false.',
			),
		payment_method_id: id
			.optional()
			.describe(
				'Id of a Payment Method of the store. When missing, the Order uses an external payment method named payment_method_name.',
			),
		payment_method_name: z
			.string()
			.optional()
			.describe(
				'Payment method name, used when payment_method_id is not given.',
			),
		payment_notification_id: id
			.optional()
			.describe(
				'Payment notification identifier, e.g. the payment provider transaction id.',
			),
		additional_information: z
			.string()
			.optional()
			.describe('Additional information for the Order'),
		additional_fields: z
			.array(orderAdditionalFieldsInput)
			.optional()
			.describe(
				'Additional fields for the Order (up to 10). label, value and area are required.',
			),
		customer: customerFieldsWithBillingAddressAndShippingAddressFieldsInput,
		products: z.array(orderProductOrderCreateInput).min(1),
		billing_information: billingInformationFieldsInput.optional(),
	}),
	'orders.count': z.strictObject({}),
	'orders.listByStatus': z.strictObject({
		status: z
			.enum(['abandoned', 'canceled', 'pending_payment', 'paid'])
			.describe('The status, in small letters and with underscores.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to include in each Order. All fields except cart_id are returned when omitted.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'orders.get': z.strictObject({
		id: segment.describe('Id of the Order'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to include in each Order. All fields except cart_id are returned when omitted.',
			),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
	}),
	'orders.getLinks': z.strictObject({
		id: segment.describe('Id of the Order'),
	}),
	'orders.update': z
		.strictObject({
			id: segment.describe('Id of the Order'),
			additional_information: z
				.string()
				.optional()
				.describe('Additional information for the given Order'),
			additional_fields: z
				.array(orderAdditionalFieldsInput)
				.optional()
				.describe(
					'Additional fields to create or update, matched by label and area. label, value and area are required.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'orders.setStatus': z.strictObject({
		id: segment.describe('Id of the Order'),
		status: z
			.enum(['Abandoned', 'Canceled', 'Pending Payment', 'Paid'])
			.describe(
				'Paid counts as money received. Canceled cancels the order and puts its stock back. No money goes back.',
			),
		customer: z
			.strictObject({
				email: z
					.string()
					.optional()
					.describe('Customer email. Only set when the Order has no email.'),
			})
			.optional()
			.describe(
				'Email address for an order that has none. An address that is there is kept.',
			),
	}),
	'orders.setShipment': z.strictObject({
		id: segment.describe('Id of the Order'),
		shipment_status: z
			.enum([
				'requested',
				'in_transit',
				'delivered',
				'failed',
				'pickup_available',
				'in_preparation',
			])
			.describe(
				'Each of them can email the customer. delivered can send a request for a review.',
			),
		tracking_number: z
			.string()
			.optional()
			.describe('Shipping Tracking Number used for the given Order'),
		tracking_company: z
			.string()
			.optional()
			.describe('Shipping Company used for the given Order'),
		tracking_url: z
			.string()
			.optional()
			.describe('URL to check delivery information for the given Order'),
		expected_arrival_from: day
			.optional()
			.describe('First date expected for the shipment to arrive (YYYY-MM-DD)'),
		expected_arrival_to: day
			.optional()
			.describe('Last date expected for the shipment to arrive (YYYY-MM-DD)'),
	}),
	'appointments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated appointment fields to include in each response.',
			),
		status: z
			.enum([
				'created',
				'voided',
				'canceled',
				'pending',
				'booked',
				'completed',
				'requested',
				'accepted',
				'rejected',
				'expired',
			])
			.optional()
			.describe(
				'Filter by appointment status. Use requested to list the booking requests waiting for your approval.',
			),
		product_id: id.optional().describe('Filter by appointment product id.'),
		customer_id: id.optional().describe('Filter by customer id.'),
		start_date: day
			.optional()
			.describe('Inclusive lower boundary for the appointment start date.'),
		end_date: day
			.optional()
			.describe('Inclusive upper boundary for the appointment start date.'),
	}),
	'appointments.get': z.strictObject({
		id: segment.describe('Id of the appointment.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated appointment fields to include in the response.',
			),
	}),
	'appointments.update': z
		.strictObject({
			id: segment.describe('Id of the appointment.'),
			status: z
				.enum(['booked', 'canceled', 'completed', 'accepted', 'rejected'])
				.optional()
				.describe(
					'Appointment status. accepted and rejected decide a booking request (status requested) for the whole order: accepting emails the customer a link to pay, rejecting cancels the order.',
				),
			start_time: z
				.string()
				.optional()
				.describe('Appointment start date and time in the store timezone.'),
			end_time: z
				.string()
				.optional()
				.describe('Appointment end date and time in the store timezone.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'orders.search': z.strictObject({
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
		query: z
			.string()
			.optional()
			.describe(
				'Text to search for: an Order id, a customer email, or words matched against customer names, addresses and tax ids. Queries shorter than 3 characters are ignored.',
			),
		status_filters: z
			.string()
			.optional()
			.describe(
				'Order statuses to filter by. With commas between them. or repeat the parameter as an array (status_filters[]=paid&status_filters[]=canceled).',
			),
		fulfillment_filters: z
			.string()
			.optional()
			.describe(
				'Comma-separated fulfillment filters. Accepted values: unfulfilled, partial, fulfilled, not applicable (orders without shipping), or a shipment status of the latest fulfillment: requested, in_transit, delivered, failed, pickup_available, in_preparation.',
			),
		dateFilter: z
			.enum([
				'today',
				'yesterday',
				'last7days',
				'last30days',
				'last90days',
				'quarterToDate',
				'yearToDate',
				'blackFridayToCyberMonday',
				'customDate',
			])
			.optional()
			.describe(
				'Filter by completion date, in the store timezone. With customDate, use initialDate and finalDate; customDate without both dates returns the last 30 days.',
			),
		initialDate: day
			.optional()
			.describe(
				'Start date (inclusive) in the format YYYY-MM-DD. Only used with dateFilter=customDate and finalDate.',
			),
		finalDate: day
			.optional()
			.describe(
				'End date (inclusive) in the format YYYY-MM-DD. Only used with dateFilter=customDate and initialDate.',
			),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to include in each Order. All fields except cart_id are returned when omitted.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'orders.listAfter': z.strictObject({
		id: segment.describe('Id of the Order'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to include in each Order. All fields except cart_id are returned when omitted.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'orders.listHistory': z.strictObject({
		order_id: segment.describe('Id of the Order'),
	}),
	'orders.addHistory': z.strictObject({
		order_id: segment.describe('Id of the Order'),
		message: z
			.string()
			.describe('Message of the Order History (HTML is escaped)'),
		log: map.optional().describe('Optional log of the Order History'),
	}),
	'documents.listByOrder': z.strictObject({
		order_id: segment.describe('Id of the Order'),
	}),
	'documents.create': z.strictObject({
		order_id: segment.describe('Id of the Order'),
		document_type: z
			.union([
				z.enum(['credit_note', 'invoice', 'document', 'receipt']),
				z.literal([0, 1, 2, 3]),
			])
			.describe(
				'credit_note, invoice, document or receipt, or their numbers 0 to 3.',
			),
		external_id: id.describe('Document ID on the external service'),
		public_id: id.describe('Human recognizable document ID'),
		url: z.string().describe('Document url (http or https)'),
		app_code: z
			.string()
			.optional()
			.describe(
				'Code of an app installed in the store to link the Document to',
			),
	}),
	'documents.update': z
		.strictObject({
			order_id: segment.describe('Id of the Order'),
			document_public_id: segment.describe(
				'The public_id the document has now.',
			),
			document_type: z
				.union([
					z.enum(['credit_note', 'invoice', 'document', 'receipt']),
					z.literal([0, 1, 2, 3]),
				])
				.optional()
				.describe(
					'credit_note, invoice, document or receipt, or their numbers 0 to 3.',
				),
			external_id: id
				.optional()
				.describe('Document ID on the external service'),
			public_id: id.optional().describe('Human recognizable document ID'),
			url: z.string().optional().describe('Document url (http or https)'),
			app_code: z
				.string()
				.optional()
				.describe(
					'Code of an app installed in the store to link the Document to',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 2,
			'Give at least one value to change',
		),
	'documents.delete': z.strictObject({
		order_id: segment.describe('Id of the Order'),
		document_public_id: segment.describe('The public_id the document has now.'),
	}),
	'fulfillments.count': z.strictObject({}),
	'fulfillments.getRates': z.strictObject({
		include_errors: z
			.boolean()
			.optional()
			.describe(
				'Send true to also get the carriers that gave no rate, and why. The response is then an object with rates and errors instead of the list of rates.',
			),
		order_id: id
			.optional()
			.describe(
				'Id of the Order to ship (optional). Its shipping address and products are used.',
			),
		location_id: id
			.optional()
			.describe(
				'Id of the origin Location from where the shipment is being made. Use origin_address instead when not given.',
			),
		origin_address: z
			.strictObject({
				country: z
					.string()
					.optional()
					.describe('Country code (ISO 3166-1 alpha-2)'),
				region: z
					.string()
					.optional()
					.describe(
						'FIPS region code (see http://www.geonames.org/countries/). Deprecated: send region_iso. Ignored when region_iso is sent.',
					),
				region_iso: z
					.string()
					.optional()
					.describe(
						'ISO 3166-2 region code, without the country prefix (e.g. 11 for Lisbon in Portugal).',
					),
				municipality: z.string().optional().describe('Municipality code'),
				postal: z.string().optional().describe('Postal code'),
			})
			.optional()
			.describe('Origin address, used when location_id is not given'),
		shipping_address: shippingAddressInput.optional(),
		receiver_email: z
			.string()
			.optional()
			.describe('Email of the receiver, used when no order_id is given'),
		packages_dimensions: z
			.array(packagesDimensionsInput)
			.optional()
			.describe(
				'Array of packages dimensions to be fulfilled (if empty, products from order will be used in a single package)',
			),
	}),
	'fulfillments.getRateSettings': z.strictObject({
		order_id: id
			.optional()
			.describe(
				'Id of the Order to ship (optional). Its shipping address and products are used.',
			),
		location_id: id
			.optional()
			.describe(
				'Id of the origin Location from where the shipment is being made. Use origin_address instead when not given.',
			),
		origin_address: z
			.strictObject({
				country: z
					.string()
					.optional()
					.describe('Country code (ISO 3166-1 alpha-2)'),
				region: z
					.string()
					.optional()
					.describe(
						'FIPS region code (see http://www.geonames.org/countries/). Deprecated: send region_iso. Ignored when region_iso is sent.',
					),
				region_iso: z
					.string()
					.optional()
					.describe(
						'ISO 3166-2 region code, without the country prefix (e.g. 11 for Lisbon in Portugal).',
					),
				municipality: z.string().optional().describe('Municipality code'),
				postal: z.string().optional().describe('Postal code'),
			})
			.optional()
			.describe('Origin address, used when location_id is not given'),
		shipping_address: shippingAddressInput.optional(),
		receiver_email: z
			.string()
			.optional()
			.describe('Email of the receiver, used when no order_id is given'),
		packages_dimensions: z
			.array(packagesDimensionsInput)
			.optional()
			.describe(
				'Array of packages dimensions to be fulfilled (if empty, products from order will be used in a single package)',
			),
	}),
	'fulfillments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'fulfillments.create': z.strictObject({
		order_id: id
			.optional()
			.describe('Order associated with the fulfillment (optional)'),
		type: z
			.enum([
				'manual',
				'shipit',
				'chilexpress',
				'ctt',
				'dpd',
				'mrw',
				'correos_chile',
				'dhl',
				'servientrega',
				'starken',
				'bluexpress',
				'correos_express',
				'coordinadora',
			])
			.describe('Type of fulfillment Service used'),
		shipping_address: shippingAddressInput
			.optional()
			.describe(
				'Shipping Address of the fulfillment (Order shipping address will be used if empty)',
			),
		receiver_email: z
			.string()
			.optional()
			.describe('Email of the Customer (Optional if no order id is specified)'),
		packages_dimensions: z
			.array(packagesDimensionsInput)
			.optional()
			.describe(
				'Array of packages dimensions to be fulfilled (if empty dimensions from order products will be used in a single package)',
			),
		location_id: id.describe(
			'Origin location from where the fulfillment is being shipped',
		),
		phone_number: z.string().optional().describe('Phone of the Customer'),
		phone_prefix: z
			.string()
			.optional()
			.describe('Phone prefix of the Customer'),
		tracking_number: z
			.string()
			.optional()
			.describe(
				'Tracking Number associated with the fulfillment (only needed for type manual)',
			),
		tracking_company: z
			.string()
			.optional()
			.describe(
				'Tracking company responsible for the fulfillment (only needed for type manual)',
			),
		tracking_url: z
			.string()
			.optional()
			.describe(
				"Tracking URL, used only if type manual and tracking_company is set to 'other'",
			),
		external_id: id
			.optional()
			.describe(
				'Unique identifier of the Fulfillment used by the tracking company (only needed for type manual)',
			),
		service_type: z
			.string()
			.optional()
			.describe('Type of Service requested to the tracking company'),
		message: z
			.string()
			.optional()
			.describe('Message to be sent with the order shipped email'),
		observations: z
			.string()
			.optional()
			.describe('Observations pertaining to the delivery process'),
		expected_arrival_from: day
			.optional()
			.describe(
				'First date expected for the fulfillment to arrive at customer place',
			),
		expected_arrival_to: day
			.optional()
			.describe(
				'Last date expected for the fulfillment to arrive at customer place',
			),
		send_email: z
			.boolean()
			.describe('Whether the customer gets the shipping email.'),
	}),
	'fulfillments.getLabel': z.strictObject({
		fulfillment_id: segment.describe('ID of the Fulfillment'),
	}),
	'fulfillments.get': z.strictObject({
		id: segment.describe('Id of the Fulfillment'),
	}),
	'fulfillments.update': z
		.strictObject({
			id: segment.describe('Id of the Fulfillment'),
			shipment_status: z
				.enum([
					'requested',
					'in_transit',
					'delivered',
					'failed',
					'pickup_available',
					'in_preparation',
				])
				.optional()
				.describe('Status of the Fulfillment'),
			type: z
				.enum([
					'manual',
					'shipit',
					'chilexpress',
					'ctt',
					'correos_chile',
					'dhl',
					'servientrega',
					'starken',
					'bluexpress',
					'starken_valorado',
					'external',
					'courier',
					'dpd',
					'pedidos_ya',
					'mrw',
					'correos_express',
					'fedex',
					'coordinadora',
				])
				.optional()
				.describe('Type of fulfillment Service used'),
			tracking_number: z
				.string()
				.optional()
				.describe('Tracking Number associated with the fulfillment'),
			tracking_company: z
				.string()
				.optional()
				.describe('Tracking company responsible for the fulfillment'),
			tracking_url: z
				.string()
				.optional()
				.describe(
					"Tracking URL, used only if tracking_company is set to 'other'",
				),
			external_id: id
				.optional()
				.describe(
					'Unique identifier of the Fulfillment used by the tracking company',
				),
			service_type: z
				.string()
				.optional()
				.describe('Type of Service requested to the tracking company'),
			message: z
				.string()
				.optional()
				.describe('Message to be sent with the order shipped email'),
			observations: z
				.string()
				.optional()
				.describe('Observations pertaining to the delivery process'),
			expected_arrival_from: day
				.optional()
				.describe(
					'First date expected for the fulfillment to arrive at customer place (YYYY-MM-DD)',
				),
			expected_arrival_to: day
				.optional()
				.describe(
					'Last date expected for the fulfillment to arrive at customer place (YYYY-MM-DD)',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'fulfillments.listByOrder': z.strictObject({
		order_id: segment.describe('Id of the Order'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'menus.list': z.strictObject({}),
	'menus.get': z.strictObject({
		code: segment.describe('Menu code from the menu list.'),
	}),
	'menus.update': z
		.strictObject({
			code: segment.describe('Menu code from the menu list.'),
			name: z
				.string()
				.optional()
				.describe(
					'Menu name. Saving the theme configuration can reset this name.',
				),
			items: z
				.array(menuItemInput)
				.optional()
				.describe(
					'The complete item tree, in order. Omit this field to keep the existing items. Include the IDs of items to keep. Omitted items are deleted. An empty array clears the menu.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'pages.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'pages.create': z.strictObject({
		title: z
			.string()
			.max(255)
			.describe('Title of the Page. Required when creating a Page.'),
		body: z.string().optional().describe('Body of the Page'),
		status: z
			.enum(['public', 'draft', 'hidden'])
			.describe('public is in the store at once.'),
		page_title: z
			.string()
			.optional()
			.describe('Meta title of the Page. Defaults to the title.'),
		meta_description: z
			.string()
			.optional()
			.describe('Meta description of the Page. Defaults to the body.'),
		categories: z
			.array(z.number().int())
			.optional()
			.describe('Ids of the Page Categories the Page belongs to'),
		template: z
			.union([z.string(), z.number().int()])
			.nullable()
			.optional()
			.describe(
				'Name of the page template. Use null for the blank layout. Supports a template integer id for backward compatibility. Uses the default template if omitted.',
			),
		permalink: z.string().optional().describe('URL of the Page'),
	}),
	'pages.createDraft': z.strictObject({
		title: markup.describe('Title of the Page. Required when creating a Page.'),
		body: markup.optional().describe('Body of the Page'),
		page_title: markup
			.optional()
			.describe('Meta title of the Page. Defaults to the title.'),
		meta_description: markup
			.optional()
			.describe('Meta description of the Page. Defaults to the body.'),
		categories: z
			.array(z.number().int())
			.optional()
			.describe('Ids of the Page Categories the Page belongs to'),
		template: z
			.union([z.string(), z.number().int()])
			.nullable()
			.optional()
			.describe(
				'Name of the page template. Use null for the blank layout. Supports a template integer id for backward compatibility. Uses the default template if omitted.',
			),
		permalink: z.string().optional().describe('URL of the Page'),
	}),
	'pages.count': z.strictObject({}),
	'pages.get': z.strictObject({ id: segment.describe('Id of the Page') }),
	'pages.update': z
		.strictObject({
			id: segment.describe('Id of the Page'),
			title: z
				.string()
				.max(255)
				.optional()
				.describe('Title of the Page. Required when creating a Page.'),
			body: z.string().optional().describe('Body of the Page'),
			page_title: z
				.string()
				.optional()
				.describe('Meta title of the Page. Defaults to the title.'),
			meta_description: z
				.string()
				.optional()
				.describe('Meta description of the Page. Defaults to the body.'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'pages.setDisplay': z
		.strictObject({
			id: segment.describe('Id of the Page'),
			status: z
				.enum(['public', 'draft', 'hidden'])
				.optional()
				.describe(
					'public is in the store at once, draft and hidden are not. Left out, it stays as it is.',
				),
			categories: z
				.array(z.number().int())
				.optional()
				.describe('Ids of the Page Categories the Page belongs to'),
			template: z
				.union([z.string(), z.number().int()])
				.nullable()
				.optional()
				.describe(
					'Name of the page template. Use null for the blank layout. Supports a template integer id for backward compatibility. Uses the default template if omitted.',
				),
			permalink: z.string().optional().describe('URL of the Page'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'pages.delete': z.strictObject({ id: segment.describe('Id of the Page') }),
	'pageImages.list': z.strictObject({
		page_id: segment.describe('Id of the Page'),
	}),
	'pageImages.create': z.strictObject({
		page_id: segment.describe('Id of the Page'),
		url: z.string().describe('Complete URL of the image'),
	}),
	'pageImages.count': z.strictObject({
		page_id: segment.describe('Id of the Page'),
	}),
	'pageImages.get': z.strictObject({
		page_id: segment.describe('Id of the Page'),
		image_id: segment.describe('Id of the Page Image'),
	}),
	'pageImages.update': z.strictObject({
		page_id: segment.describe('Id of the Page'),
		image_id: segment.describe('Id of the Page Image'),
		url: z.string().describe('Complete URL of the image'),
	}),
	'pageImages.delete': z.strictObject({
		page_id: segment.describe('Id of the Page'),
		image_id: segment.describe('Id of the Page Image'),
	}),
	'customers.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'customers.create': z.strictObject({
		email: z.string().describe('Email of the Customer.'),
		phone: z
			.string()
			.optional()
			.describe(
				'Phone of the Customer. On create, a number starting with + is split into phone_prefix and the local number.',
			),
		phone_prefix: z
			.string()
			.optional()
			.describe('International prefix of the phone (e.g. +56)'),
		status: z
			.enum(['approved', 'pending', 'disabled'])
			.optional()
			.describe('Status of the Customer'),
		accepts_marketing: z
			.boolean()
			.optional()
			.describe(
				'Whether the Customer accepts marketing. Changing it records accepted_marketing_at / cancelled_marketing_at.',
			),
		locale: z
			.string()
			.optional()
			.describe('Language code of the Customer (e.g. en)'),
		shipping_address: shippingAddressInput.optional(),
		billing_address: billingAddressInput.optional(),
		customer_category: z
			.array(z.number().int())
			.optional()
			.describe(
				'IDs of the Customer Categories of the Customer. When present, replaces the current categories.',
			),
		registered: z
			.boolean()
			.optional()
			.describe(
				'Whether the Customer has a store account. Defaults to true when a password is sent.',
			),
		password: z.string().optional().describe('Password'),
	}),
	'customers.count': z.strictObject({}),
	'customers.getByEmail': z.strictObject({
		email: segment.describe('Email of the Customer'),
	}),
	'orders.listByCustomer': z.strictObject({
		customer_id: segment.describe('ID of the Customer'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated list of Order fields to include in the response (e.g. id,status,total). All fields are returned when omitted.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'orders.listByCustomerAndStatus': z.strictObject({
		customer_id: segment.describe('ID of the Customer'),
		status: z
			.enum(['Abandoned', 'Canceled', 'Pending Payment', 'Paid'])
			.describe('The status, such as Paid or Pending Payment.'),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma separated list of Order fields to include in the response (e.g. id,status,total). All fields are returned when omitted.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'customers.get': z.strictObject({
		id: segment.describe('Id of the Customer'),
	}),
	'customers.update': z
		.strictObject({
			id: segment.describe('Id of the Customer'),
			phone: z
				.string()
				.optional()
				.describe(
					'Phone of the Customer. On create, a number starting with + is split into phone_prefix and the local number.',
				),
			phone_prefix: z
				.string()
				.optional()
				.describe('International prefix of the phone (e.g. +56)'),
			locale: z
				.string()
				.optional()
				.describe('Language code of the Customer (e.g. en)'),
			shipping_address: shippingAddressInput.optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'customers.setAccount': z
		.strictObject({
			id: segment.describe('Id of the Customer'),
			email: z.string().optional().describe('Email of the Customer.'),
			status: z
				.enum(['approved', 'pending', 'disabled'])
				.optional()
				.describe('Status of the Customer'),
			accepts_marketing: z
				.boolean()
				.optional()
				.describe(
					'Whether the Customer accepts marketing. Changing it records accepted_marketing_at / cancelled_marketing_at.',
				),
			billing_address: billingAddressInput.optional(),
			customer_category: z
				.array(z.number().int())
				.optional()
				.describe(
					'IDs of the Customer Categories of the Customer. When present, replaces the current categories.',
				),
			registered: z
				.boolean()
				.optional()
				.describe(
					'Whether the Customer has a store account. When it changes from false to true, the Customer sets a new password through "forgot password" in the store.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'customers.delete': z.strictObject({
		id: segment.describe('Id of the Customer'),
	}),
	'customers.search': z.strictObject({
		query: z
			.string()
			.describe(
				'Text to query for the Customer. If empty, returns all Customers.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				"Sort Customers by id: 'asc' for ascending order or 'desc' for descending order. Left out, Jumpseller uses asc.",
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'customerCategories.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'customerCategories.create': z.strictObject({
		name: z.string().describe('Name of the CustomerCategory'),
	}),
	'customerCategories.get': z.strictObject({
		id: segment.describe('Id of the CustomerCategory'),
	}),
	'customerCategories.rename': z.strictObject({
		id: segment.describe('Id of the CustomerCategory'),
		name: z.string().describe('Name of the CustomerCategory'),
	}),
	'customerCategories.delete': z.strictObject({
		id: segment.describe('Id of the CustomerCategory'),
	}),
	'customerCategories.listCustomers': z.strictObject({
		customer_category_id: segment.describe('Id of the CustomerCategory'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'customerCategories.addCustomers': z
		.strictObject({
			customer_category_id: segment.describe('Id of the CustomerCategory'),
			customers: z.array(customerToCustomerCategoryInput).min(1),
		})
		.refine(
			(value) =>
				value.customers.every(
					(customer) => customer.id !== undefined || Boolean(customer.email),
				),
			'Give the id or the email address of each customer',
		),
	'customerCategories.removeCustomer': z.strictObject({
		customer_category_id: segment.describe('Id of the CustomerCategory'),
		customer_id: segment.describe('Id of the Customer'),
	}),
	'priceLists.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'priceLists.create': z.strictObject({
		name: z.string().describe('Name of the Price List. Required on create.'),
		status: z
			.enum(['public', 'hidden'])
			.describe('public lists apply on the storefront, hidden ones do not.'),
		customer_category_id: id
			.nullable()
			.optional()
			.describe(
				'Customer Category whose customers get these prices. null applies the list to everyone.',
			),
	}),
	'priceLists.get': z.strictObject({
		id: segment.describe('Id of the Price List'),
	}),
	'priceLists.update': z
		.strictObject({
			id: segment.describe('Id of the Price List'),
			name: z
				.string()
				.optional()
				.describe('Name of the Price List. Required on create.'),
			status: z
				.enum(['public', 'hidden'])
				.optional()
				.describe(
					'A public list applies in the store, a hidden one does not. Left out, it stays as it is.',
				),
			customer_category_id: id
				.nullable()
				.optional()
				.describe(
					'Customer Category whose customers get these prices. null applies the list to everyone.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'priceLists.delete': z.strictObject({
		id: segment.describe('Id of the Price List'),
	}),
	'priceLists.listPrices': z.strictObject({
		price_list_id: segment.describe('Id of the Price List'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'customerFields.list': z.strictObject({
		customer_id: segment.describe('Id of the Customer'),
	}),
	'customerFields.add': z.strictObject({
		customer_id: segment.describe('Id of the Customer'),
		value: z.string().describe('Value of the Customer Additional Field'),
		checkout_custom_field_id: id.describe(
			'Unique identifier of the Checkout Custom Field',
		),
	}),
	'customerFields.get': z.strictObject({
		customer_id: segment.describe('Id of the Customer'),
		field_id: segment.describe('Id of the Customer Additional Field'),
	}),
	'customerFields.update': z.strictObject({
		customer_id: segment.describe('Id of the Customer'),
		field_id: segment.describe('Id of the Customer Additional Field'),
		value: z.string().describe('New value of the Customer Additional Field'),
	}),
	'customerFields.delete': z.strictObject({
		customer_id: segment.describe('Id of the Customer'),
		field_id: segment.describe('Id of the Customer Additional Field'),
	}),
	'promotions.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'promotions.create': z.strictObject({
		name: z.string().describe('Name of the Promotion'),
		enabled: z.boolean().describe('Whether the promotion is on at once.'),
		discount_target: z
			.enum(['order', 'shipping', 'categories', 'buy_x_get_y'])
			.describe('Where the promotion will be applied'),
		buys_at_least: z
			.enum([
				'none',
				'price',
				'subtotal',
				'subtotal_exclude_selected',
				'qty',
				'single_item',
			])
			.optional()
			.describe(
				"Controls the promotion's condition: price (amount of the order, or of each selected product in 'categories' promotions), subtotal (cart subtotal), subtotal_exclude_selected (cart subtotal without the selected products), qty (number of items, or of selected products in 'categories' promotions) or single_item (units of each selected product, 'categories' promotions)",
			),
		condition_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				"Minimum amount to validate the promotion (requires buys_at_least 'price', 'subtotal' or 'subtotal_exclude_selected')",
			),
		condition_qty: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Minimum quantity to validate the promotion (requires buys_at_least 'qty' or 'single_item')",
			),
		quantity_x: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Number of sets of products_x needed to apply the promotion ('buy_x_get_y' promotions), or the maximum units of each product discounted (buys_at_least 'single_item', 0 for no maximum)",
			),
		type: z
			.enum(['fix', 'percentage'])
			.optional()
			.describe(
				'Whether the discount is a fixed amount or a percentage. Any value other than fix is treated as percentage.',
			),
		discount_amount_fix: z
			.number()
			.min(0)
			.optional()
			.describe("Fixed discount amount (requires type 'fix')"),
		discount_amount_percent: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe("Percentage discount, 0 to 100 (requires type 'percentage')"),
		lasts: z
			.enum(['none', 'date', 'max_times_used', 'both'])
			.optional()
			.describe('Controls when the promotion expires'),
		begins_at: day
			.optional()
			.describe(
				"Start date, in the store's timezone (requires lasts 'date' or 'both', together with expires_at)",
			),
		expires_at: day
			.optional()
			.describe(
				"Expiration date, in the store's timezone (requires lasts 'date' or 'both', together with begins_at)",
			),
		max_times_used: z
			.number()
			.int()
			.optional()
			.describe(
				"Maximum amount of times the promotion can be used (requires lasts 'max_times_used' or 'both'; ignored when coupons are sent, use the coupon usage_limit)",
			),
		cumulative: z
			.boolean()
			.optional()
			.describe(
				'True if the promotion can be combined with others. Left out, Jumpseller uses false.',
			),
		customers: z
			.enum([
				'all',
				'loggedin',
				'categories',
				'nopurchases',
				'guests',
				'not_in_categories',
			])
			.optional()
			.describe('Customers the promotion applies to. Defaults to all.'),
		categories: z
			.array(idInput)
			.optional()
			.describe(
				"Product Categories where the promotion will be applied ('categories' promotions)",
			),
		categories_x: z
			.array(idInput)
			.optional()
			.describe(
				"Categories required to apply the promotion ('buy_x_get_y' promotions)",
			),
		customer_categories: z
			.array(idInput)
			.optional()
			.describe(
				"Customer Categories the promotion applies to (requires customers 'categories' or 'not_in_categories')",
			),
		products: z
			.array(idInput)
			.optional()
			.describe(
				"Products where the promotion will be applied ('categories' or 'buy_x_get_y' promotions)",
			),
		products_x: z
			.array(idInput)
			.optional()
			.describe(
				"Products required to apply the promotion ('buy_x_get_y' promotions)",
			),
		coupons: z
			.array(couponEditFieldsInput)
			.optional()
			.describe('Coupons associated to the promotion.'),
		locations: z
			.array(
				z.strictObject({
					country: z
						.string()
						.describe(
							'ISO 3166-1 alpha-2 country code, or `*` for all countries (then region and municipality are `*` too).',
						),
					region: z
						.string()
						.optional()
						.describe(
							"ISO 3166-2 region code without the country prefix (e.g. RM for Chile's Región Metropolitana), or `*` for all regions of the country. Left out, empty or null is `*`.",
						),
					municipality: z
						.string()
						.optional()
						.describe(
							'Code of a municipality of the region, or `*` for all of them. Left out, empty or null is `*`. Countries without municipalities only take `*`.',
						),
				}),
			)
			.optional()
			.describe(
				'Places the promotion applies in (requires discount_target param - shipping). Leave it out, or send an empty list, for a promotion without location restriction. It replaces the countries, regions and municipalities lists: those are deprecated, still accepted in requests that do not send locations, and still returned for now.',
			),
	}),
	'promotions.get': z.strictObject({
		id: segment.describe('Id of the Promotion'),
	}),
	'promotions.replace': z.strictObject({
		id: segment.describe('Id of the Promotion'),
		name: z.string().describe('Name of the Promotion'),
		enabled: z
			.boolean()
			.optional()
			.describe(
				'Set to false to temporarily disable the promotion. The reference names true as the default, but does not say whether a change uses it.',
			),
		discount_target: z
			.enum(['order', 'shipping', 'categories', 'buy_x_get_y'])
			.describe('Where the promotion will be applied'),
		buys_at_least: z
			.enum([
				'none',
				'price',
				'subtotal',
				'subtotal_exclude_selected',
				'qty',
				'single_item',
			])
			.describe(
				"Controls the promotion's condition: price (amount of the order, or of each selected product in 'categories' promotions), subtotal (cart subtotal), subtotal_exclude_selected (cart subtotal without the selected products), qty (number of items, or of selected products in 'categories' promotions) or single_item (units of each selected product, 'categories' promotions) Give the one the promotion has: without it the…",
			),
		condition_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				"Minimum amount to validate the promotion (requires buys_at_least 'price', 'subtotal' or 'subtotal_exclude_selected')",
			),
		condition_qty: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Minimum quantity to validate the promotion (requires buys_at_least 'qty' or 'single_item')",
			),
		quantity_x: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				"Number of sets of products_x needed to apply the promotion ('buy_x_get_y' promotions), or the maximum units of each product discounted (buys_at_least 'single_item', 0 for no maximum)",
			),
		type: z
			.enum(['fix', 'percentage'])
			.optional()
			.describe(
				'Whether the discount is a fixed amount or a percentage. Any value other than fix is treated as percentage.',
			),
		discount_amount_fix: z
			.number()
			.min(0)
			.optional()
			.describe("Fixed discount amount (requires type 'fix')"),
		discount_amount_percent: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe("Percentage discount, 0 to 100 (requires type 'percentage')"),
		lasts: z
			.enum(['none', 'date', 'max_times_used', 'both'])
			.describe('Controls when the promotion expires'),
		begins_at: day
			.optional()
			.describe(
				"Start date, in the store's timezone (requires lasts 'date' or 'both', together with expires_at)",
			),
		expires_at: day
			.optional()
			.describe(
				"Expiration date, in the store's timezone (requires lasts 'date' or 'both', together with begins_at)",
			),
		max_times_used: z
			.number()
			.int()
			.optional()
			.describe(
				"Maximum amount of times the promotion can be used (requires lasts 'max_times_used' or 'both'; ignored when coupons are sent, use the coupon usage_limit)",
			),
		cumulative: z
			.boolean()
			.optional()
			.describe(
				'True if the promotion can be combined with others. The reference names false as the default, but does not say whether a change uses it.',
			),
		customers: z
			.enum([
				'all',
				'loggedin',
				'categories',
				'nopurchases',
				'guests',
				'not_in_categories',
			])
			.optional()
			.describe('Customers the promotion applies to. Defaults to all.'),
		categories: z
			.array(idInput)
			.describe('The whole new list of categories, or an empty list.'),
		categories_x: z
			.array(idInput)
			.describe(
				'The whole new list of categories to buy from, or an empty list.',
			),
		customer_categories: z
			.array(idInput)
			.describe('The whole new list of customer categories, or an empty list.'),
		products: z
			.array(idInput)
			.describe('The whole new list of products, or an empty list.'),
		products_x: z
			.array(idInput)
			.describe('The whole new list of products to buy, or an empty list.'),
		coupons: z
			.array(couponEditFieldsInput)
			.describe(
				'The whole new list of coupons, or an empty list. Give the id of each coupon that stays: the others are removed.',
			),
		locations: z
			.array(
				z.strictObject({
					country: z
						.string()
						.describe(
							'ISO 3166-1 alpha-2 country code, or `*` for all countries (then region and municipality are `*` too).',
						),
					region: z
						.string()
						.optional()
						.describe(
							"ISO 3166-2 region code without the country prefix (e.g. RM for Chile's Región Metropolitana), or `*` for all regions of the country. Left out, empty or null is `*`.",
						),
					municipality: z
						.string()
						.optional()
						.describe(
							'Code of a municipality of the region, or `*` for all of them. Left out, empty or null is `*`. Countries without municipalities only take `*`.',
						),
				}),
			)
			.optional()
			.describe(
				'Places the promotion applies in (requires discount_target param - shipping). Leave it out, or send an empty list, for a promotion without location restriction. It replaces the countries, regions and municipalities lists: those are deprecated, still accepted in requests that do not send locations, and still returned for now.',
			),
	}),
	'promotions.delete': z.strictObject({
		id: segment.describe('Id of the Promotion'),
	}),
	'paymentMethods.list': z.strictObject({}),
	'paymentMethods.create': z.strictObject({
		name: z.string().describe('Name of the Payment Method'),
		description: z
			.string()
			.optional()
			.describe('Payment information (optional) of the Method'),
		payment_method_url: z
			.string()
			.describe(
				'The URL where we will provide information about your orders to your merchant account. Required on create.',
			),
		key: z
			.string()
			.optional()
			.describe('The credential identifier of your merchant account.'),
		secret: z
			.string()
			.optional()
			.describe(
				'The credential secret from your merchant account issued by your provider.',
			),
		show_review: z
			.boolean()
			.optional()
			.describe(
				'Show the Checkout Review Order page when a customer selects this payment method.',
			),
		use_new_version: z
			.boolean()
			.optional()
			.describe(
				'(Optional, create only) Use new version of external payment gateway (x_tax, x_discount, x_shipping now included in params)',
			),
	}),
	'paymentMethods.get': z.strictObject({
		id: segment.describe('Id of the Payment Method'),
	}),
	'paymentMethods.update': z
		.strictObject({
			id: segment.describe('Id of the Payment Method'),
			name: z.string().optional().describe('Name of the Payment Method'),
			description: z
				.string()
				.optional()
				.describe('Payment information (optional) of the Method'),
			payment_method_url: z
				.string()
				.optional()
				.describe(
					'The URL where we will provide information about your orders to your merchant account. Required on create.',
				),
			key: z
				.string()
				.optional()
				.describe('The credential identifier of your merchant account.'),
			secret: z
				.string()
				.optional()
				.describe(
					'The credential secret from your merchant account issued by your provider.',
				),
			show_review: z
				.boolean()
				.optional()
				.describe(
					'Show the Checkout Review Order page when a customer selects this payment method.',
				),
			use_new_version: z
				.boolean()
				.optional()
				.describe(
					'(Optional, create only) Use new version of external payment gateway (x_tax, x_discount, x_shipping now included in params)',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'shippingMethods.list': z.strictObject({
		enabled: z
			.boolean()
			.optional()
			.describe(
				'Only return enabled (true) or disabled (false) Shipping Methods',
			),
	}),
	'shippingMethods.create': z
		.strictObject({
			type: z
				.enum(['external', 'tables'])
				.describe('Only used on create. Defaults to external.'),
			name: z.string().describe('Name of the Shipping Method'),
			callback_url: z
				.string()
				.optional()
				.describe('URL that receives shipping data and returns rates'),
			fetch_services_url: z
				.string()
				.optional()
				.describe('URL that returns available shipping services'),
			token: z
				.string()
				.optional()
				.describe('Token sent to your URLs to authenticate the requests'),
			state: z.string().optional().describe('Origin state/region code'),
			city: z.string().optional().describe('Origin city or municipality'),
			postal: z
				.string()
				.optional()
				.describe(
					'Origin postal/zip code (required for countries that use postal codes)',
				),
			services: z
				.array(
					z.strictObject({
						service_code: z.string().optional(),
						name: z.string().optional(),
						enabled: z.boolean().optional(),
					}),
				)
				.optional()
				.describe('Update only: services to enable, as returned in services'),
			enabled: z
				.boolean()
				.optional()
				.describe('Update only: enable or disable the Shipping Method'),
			tables: z
				.array(
					z.strictObject({
						basedon: z
							.enum(['weight', 'price', 'items', 'radius'])
							.optional()
							.describe(
								'What the table rates are based on. Defaults to weight.',
							),
						address: z
							.number()
							.int()
							.optional()
							.describe(
								'For radius tables: id of the store location address the distance is measured from. Defaults to the first pickup address.',
							),
						values: z
							.array(
								z.strictObject({
									amount: z
										.number()
										.min(0)
										.optional()
										.describe(
											'Upper bound of the range (weight, price, items or distance)',
										),
									price: z
										.number()
										.min(0)
										.optional()
										.describe('Shipping price for this range'),
								}),
							)
							.optional()
							.describe(
								'Pricing rules for each range. When empty, a single free rule is created.',
							),
						locations: z
							.array(
								z.strictObject({
									country: z
										.string()
										.optional()
										.describe('Country code (ISO 3166-1 alpha-2)'),
									region: z
										.string()
										.optional()
										.describe(
											'FIPS region code (`*` for all). Deprecated: send region_iso. A FIPS code is converted and stored as its ISO code, so FIPS regions that share an ISO code become the same region, and a region of a country without ISO codes becomes the whole country (`*`). Ignored when region_iso is sent.',
										),
									region_iso: z
										.string()
										.optional()
										.describe(
											'ISO 3166-2 region code, without the country prefix (`*` for all).',
										),
									municipality: z
										.string()
										.optional()
										.describe('Municipality code (`*` for all)'),
									postal_code_range_start: z
										.string()
										.optional()
										.describe('Start of a postal code range (Portugal only)'),
									postal_code_range_end: z
										.string()
										.optional()
										.describe('End of a postal code range (Portugal only)'),
								}),
							)
							.optional()
							.describe('Geographic zones where this table applies'),
					}),
				)
				.optional()
				.describe('The rates. Needed when type is tables.'),
		})
		.refine(
			(value) =>
				value.type === 'tables'
					? value.tables !== undefined
					: Boolean(
							value.callback_url &&
								value.fetch_services_url &&
								value.state &&
								value.city,
						),
			'tables needs tables; external needs callback_url, fetch_services_url, state and city',
		),
	'shippingMethods.get': z.strictObject({
		id: segment.describe('Id of the Shipping Method'),
	}),
	'shippingMethods.update': z
		.strictObject({
			id: segment.describe('Id of the Shipping Method'),
			name: z.string().optional().describe('Name of the Shipping Method'),
			callback_url: z
				.string()
				.optional()
				.describe('URL that receives shipping data and returns rates'),
			fetch_services_url: z
				.string()
				.optional()
				.describe('URL that returns available shipping services'),
			token: z
				.string()
				.optional()
				.describe('Token sent to your URLs to authenticate the requests'),
			state: z.string().optional().describe('Origin state/region code'),
			city: z.string().optional().describe('Origin city or municipality'),
			postal: z
				.string()
				.optional()
				.describe(
					'Origin postal/zip code (required for countries that use postal codes)',
				),
			services: z
				.array(
					z.strictObject({
						service_code: z.string().optional(),
						name: z.string().optional(),
						enabled: z.boolean().optional(),
					}),
				)
				.optional()
				.describe('Update only: services to enable, as returned in services'),
			enabled: z
				.boolean()
				.optional()
				.describe('Update only: enable or disable the Shipping Method'),
			tables: z
				.array(
					z.strictObject({
						basedon: z
							.enum(['weight', 'price', 'items', 'radius'])
							.optional()
							.describe(
								'What the table rates are based on. Defaults to weight.',
							),
						address: z
							.number()
							.int()
							.optional()
							.describe(
								'For radius tables: id of the store location address the distance is measured from. Defaults to the first pickup address.',
							),
						values: z
							.array(
								z.strictObject({
									amount: z
										.number()
										.min(0)
										.optional()
										.describe(
											'Upper bound of the range (weight, price, items or distance)',
										),
									price: z
										.number()
										.min(0)
										.optional()
										.describe('Shipping price for this range'),
								}),
							)
							.optional()
							.describe(
								'Pricing rules for each range. When empty, a single free rule is created.',
							),
						locations: z
							.array(
								z.strictObject({
									country: z
										.string()
										.optional()
										.describe('Country code (ISO 3166-1 alpha-2)'),
									region: z
										.string()
										.optional()
										.describe(
											'FIPS region code (`*` for all). Deprecated: send region_iso. A FIPS code is converted and stored as its ISO code, so FIPS regions that share an ISO code become the same region, and a region of a country without ISO codes becomes the whole country (`*`). Ignored when region_iso is sent.',
										),
									region_iso: z
										.string()
										.optional()
										.describe(
											'ISO 3166-2 region code, without the country prefix (`*` for all).',
										),
									municipality: z
										.string()
										.optional()
										.describe('Municipality code (`*` for all)'),
									postal_code_range_start: z
										.string()
										.optional()
										.describe('Start of a postal code range (Portugal only)'),
									postal_code_range_end: z
										.string()
										.optional()
										.describe('End of a postal code range (Portugal only)'),
								}),
							)
							.optional()
							.describe('Geographic zones where this table applies'),
					}),
				)
				.optional()
				.describe(
					'The whole new list of rates, for a method of the type tables.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'shippingMethods.delete': z.strictObject({
		id: segment.describe('Id of the Shipping Method'),
	}),
	'locations.list': z.strictObject({}),
	'locations.create': z.strictObject({
		name: z.string().describe('Name of the location'),
		email: z.string().describe('Email for the location'),
		main: z.boolean().describe('Is the main location'),
		pickup_point: z.boolean().describe('Is a pickup point'),
		is_stock_origin: z.boolean().optional().describe('Is a stock origin'),
		address: z.string().describe('Street address of the Location'),
		complement: z.string().optional().describe('Address complement'),
		city: z.string().describe('City of the Location'),
		postal: z.string().optional().describe('Postal code of the Location'),
		country: z
			.string()
			.describe('Country code of the Location (ISO 3166-1 alpha-2)'),
		region: z
			.string()
			.optional()
			.describe(
				'FIPS region code of the Location (see http://www.geonames.org/countries/). Deprecated: send region_iso. Ignored when region_iso is sent.',
			),
		region_iso: z
			.string()
			.optional()
			.describe(
				'ISO 3166-2 region code of the Location, without the country prefix (e.g. 11 for Lisbon in Portugal).',
			),
		municipality: z
			.string()
			.optional()
			.describe('Municipality code of the Location'),
		latitude: z.number().optional().describe('Latitude of the Location'),
		longitude: z.number().optional().describe('Longitude of the Location'),
	}),
	'locations.get': z.strictObject({
		id: segment.describe('Id of the location'),
	}),
	'locations.replace': z.strictObject({
		id: segment.describe('Id of the location'),
		name: z.string().describe('Name of the location'),
		email: z.string().describe('Email for the location'),
		description: z
			.string()
			.describe('Text about the location. An empty text clears it.'),
		instructions: z
			.string()
			.describe(
				'Instructions for the location, such as for pickup. An empty text clears them.',
			),
		pickup_point: z.boolean().describe('Is a pickup point'),
		is_stock_origin: z
			.boolean()
			.optional()
			.describe('Is a stock origin. Kept as is when omitted.'),
		address: z.string().describe('Street address of the Location'),
		complement: z.string().optional().describe('Address complement'),
		city: z.string().describe('City of the Location'),
		postal: z.string().optional().describe('Postal code of the Location'),
		country: z
			.string()
			.describe('Country code of the Location (ISO 3166-1 alpha-2)'),
		region: z
			.string()
			.optional()
			.describe(
				'FIPS region code of the Location (see http://www.geonames.org/countries/). Deprecated: send region_iso. Ignored when region_iso is sent.',
			),
		region_iso: z
			.string()
			.optional()
			.describe(
				'ISO 3166-2 region code of the Location, without the country prefix (e.g. 11 for Lisbon in Portugal).',
			),
		municipality: z
			.string()
			.optional()
			.describe('Municipality code of the Location'),
		latitude: z.number().optional().describe('Latitude of the Location'),
		longitude: z.number().optional().describe('Longitude of the Location'),
	}),
	'locations.delete': z.strictObject({
		id: segment.describe('Id of the location'),
	}),
	'customFields.list': z.strictObject({}),
	'customFields.create': z.strictObject({
		label: z.string().describe('Label given to the Custom Field'),
		type: z
			.enum(['text', 'selection', 'input'])
			.describe('Type of the Custom Field'),
		values: z
			.array(z.string())
			.optional()
			.describe(
				"All the possible Values of the Custom Field (for type 'selection'). On update, replaces the current options.",
			),
		product_visibility: z
			.boolean()
			.optional()
			.describe("Visibility of the Custom Field in product's page"),
	}),
	'customFields.get': z.strictObject({
		id: segment.describe('Id of the CustomField'),
	}),
	'customFields.replace': z
		.strictObject({
			id: segment.describe('Id of the CustomField'),
			label: z.string().describe('Label given to the Custom Field'),
			type: z
				.enum(['text', 'selection', 'input'])
				.describe('Type of the Custom Field'),
			values: z
				.array(z.string())
				.optional()
				.describe(
					'The whole new list of options. Needed when type is selection.',
				),
			product_visibility: z
				.boolean()
				.describe("Visibility of the Custom Field in product's page"),
		})
		.refine(
			(value) => value.type !== 'selection' || value.values !== undefined,
			'Give values, the options of the selection',
		),
	'customFields.delete': z.strictObject({
		id: segment.describe('Id of the CustomField'),
	}),
	'customFieldOptions.list': z.strictObject({
		custom_field_id: segment.describe('Id of the CustomField'),
	}),
	'customFieldOptions.create': z.strictObject({
		custom_field_id: segment.describe('Id of the CustomField'),
		value: z.string().describe('Value given to the Custom Field Select Option'),
	}),
	'customFieldOptions.get': z.strictObject({
		custom_field_id: segment.describe('Id of the CustomField'),
		custom_field_select_option_id: segment.describe(
			'Id of the CustomFieldSelectOption',
		),
	}),
	'customFieldOptions.rename': z.strictObject({
		custom_field_id: segment.describe('Id of the CustomField'),
		custom_field_select_option_id: segment.describe(
			'Id of the CustomFieldSelectOption',
		),
		value: z.string().describe('Value given to the Custom Field Select Option'),
	}),
	'customFieldOptions.delete': z.strictObject({
		custom_field_id: segment.describe('Id of the CustomField'),
		custom_field_select_option_id: segment.describe(
			'Id of the CustomFieldSelectOption',
		),
	}),
	'checkoutFields.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'checkoutFields.create': z.strictObject({
		label: z
			.string()
			.describe('Label given to the CheckoutCustomField. Required on create.'),
		type: z
			.enum(['text', 'selection', 'input', 'checkbox', 'date'])
			.describe('Type of the CheckoutCustomField. Required on create.'),
		area: z
			.enum(['contact', 'billing_shipping', 'other'])
			.describe('Area of the CheckoutCustomField. Required on create.'),
		required: z.boolean().describe('Whether customers have to fill it in.'),
		position: z
			.number()
			.int()
			.optional()
			.describe(
				'Position of the CheckoutCustomField. Left out, Jumpseller uses 1.',
			),
		deletable: z
			.boolean()
			.optional()
			.describe(
				'True if the CheckoutCustomField can be removed from the store. Left out, Jumpseller uses true.',
			),
		is_date_restricted: z
			.boolean()
			.optional()
			.describe(
				"For 'date' fields: only allow today or future dates. Left out, Jumpseller uses false.",
			),
		custom_field_select_options: z
			.array(z.string())
			.optional()
			.describe("The options of a 'selection' CheckoutCustomField"),
	}),
	'checkoutFields.get': z.strictObject({
		id: segment.describe('Id of the CheckoutCustomField'),
	}),
	'checkoutFields.update': z
		.strictObject({
			id: segment.describe('Id of the CheckoutCustomField'),
			label: z
				.string()
				.optional()
				.describe(
					'Label given to the CheckoutCustomField. Required on create.',
				),
			type: z
				.enum(['text', 'selection', 'input', 'checkbox', 'date'])
				.optional()
				.describe('Type of the CheckoutCustomField. Required on create.'),
			area: z
				.enum(['contact', 'billing_shipping', 'other'])
				.optional()
				.describe('Area of the CheckoutCustomField. Required on create.'),
			required: z
				.boolean()
				.optional()
				.describe(
					'True if the CheckoutCustomField is mandatory. The reference names true as the default, but does not say whether a change uses it.',
				),
			position: z
				.number()
				.int()
				.optional()
				.describe(
					'Position of the CheckoutCustomField. The reference names 1 as the default, but does not say whether a change uses it.',
				),
			deletable: z
				.boolean()
				.optional()
				.describe(
					'True if the CheckoutCustomField can be removed from the store. The reference names true as the default, but does not say whether a change uses it.',
				),
			is_date_restricted: z
				.boolean()
				.optional()
				.describe(
					"For 'date' fields: only allow today or future dates. The reference names false as the default, but does not say whether a change uses it.",
				),
			custom_field_select_options: z
				.array(z.string())
				.optional()
				.describe("The options of a 'selection' CheckoutCustomField"),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'checkoutFields.delete': z.strictObject({
		id: segment.describe('Id of the CheckoutCustomField'),
	}),
	'countries.list': z.strictObject({}),
	'countries.get': z.strictObject({
		country_code: segment.describe('ISO3166 Country Code'),
	}),
	'countries.listRegions': z.strictObject({
		country_code: segment.describe('ISO3166 Country Code'),
	}),
	'countries.listMunicipalities': z.strictObject({
		country_code: segment.describe('ISO3166 Country Code'),
		region_code: segment.describe('Region Code'),
	}),
	'countries.getRegion': z.strictObject({
		country_code: segment.describe('ISO3166 Country Code'),
		region_code: segment.describe('Region Code'),
	}),
	'taxes.list': z.strictObject({}),
	'taxes.create': z
		.strictObject({
			country: z
				.string()
				.describe('Country code (ISO 3166-1 alpha-2) where the Tax applies'),
			name: z.string().optional().describe('Name that identifies tax'),
			region: z
				.string()
				.optional()
				.describe(
					'FIPS region code where the Tax applies, or `*` for every region. Deprecated: send region_iso. A FIPS code is converted and stored as its ISO code, so FIPS regions that share an ISO code become the same region, and a region of a country without ISO codes becomes the whole country (`*`). Ignored when region_iso is sent. A new tax needs region_iso or region.',
				),
			region_iso: z
				.string()
				.optional()
				.describe(
					'ISO 3166-2 region code where the Tax applies, without the country prefix, or `*` for every region. A new tax needs region_iso or region.',
				),
			category_id: id
				.optional()
				.describe('Unique identifier of the category of the Tax'),
			tax: z
				.number()
				.min(0)
				.describe('Tax value: a percentage, or an amount when fixed is true'),
			fixed: z
				.boolean()
				.optional()
				.describe(
					'True if the tax has a fixed valued amount. Left out, Jumpseller uses false.',
				),
			shipping: z
				.boolean()
				.optional()
				.describe(
					'True if the tax should be applied to shipping costs. Left out, Jumpseller uses false.',
				),
			product_type: z
				.enum(['physical', 'digital', 'gift_card'])
				.nullable()
				.optional()
				.describe('Product type the Tax applies to'),
			kind: z
				.enum(['tax', 'deposit'])
				.optional()
				.describe(
					'tax, or a fee kind: fees are charged on their own order line apart from the order tax and added to the total. Fees require a name. Left out, Jumpseller uses tax.',
				),
			municipality: z
				.string()
				.optional()
				.describe(
					'Municipality code where the Tax applies, or `*` for every municipality. Left out, Jumpseller uses *.',
				),
		})
		.refine(
			(value) => value.region_iso !== undefined || value.region !== undefined,
			'Give region_iso, or * for every region',
		),
	'taxes.get': z.strictObject({ id: segment.describe('Id of the Tax') }),
	'taxes.update': z
		.strictObject({
			id: segment.describe('Id of the Tax'),
			country: z
				.string()
				.optional()
				.describe('Country code (ISO 3166-1 alpha-2) where the Tax applies'),
			name: z.string().optional().describe('Name that identifies tax'),
			region: z
				.string()
				.optional()
				.describe(
					'FIPS region code where the Tax applies, or `*` for every region. Deprecated: send region_iso. A FIPS code is converted and stored as its ISO code, so FIPS regions that share an ISO code become the same region, and a region of a country without ISO codes becomes the whole country (`*`). Ignored when region_iso is sent.',
				),
			region_iso: z
				.string()
				.optional()
				.describe(
					'ISO 3166-2 region code where the Tax applies, without the country prefix, or `*` for every region.',
				),
			category_id: id
				.optional()
				.describe('Unique identifier of the category of the Tax'),
			tax: z
				.number()
				.min(0)
				.optional()
				.describe('Tax value: a percentage, or an amount when fixed is true'),
			fixed: z
				.boolean()
				.optional()
				.describe(
					'True if the tax has a fixed valued amount. The reference names false as the default, but does not say whether a change uses it.',
				),
			shipping: z
				.boolean()
				.optional()
				.describe(
					'True if the tax should be applied to shipping costs. The reference names false as the default, but does not say whether a change uses it.',
				),
			product_type: z
				.enum(['physical', 'digital', 'gift_card'])
				.nullable()
				.optional()
				.describe('Product type the Tax applies to'),
			kind: z
				.enum(['tax', 'deposit'])
				.optional()
				.describe(
					'tax, or a fee kind: fees are charged on their own order line apart from the order tax and added to the total. Fees require a name. The reference names tax as the default, but does not say whether a change uses it.',
				),
			municipality: z
				.string()
				.optional()
				.describe(
					'Municipality code where the Tax applies, or `*` for every municipality. The reference names * as the default, but does not say whether a change uses it.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'taxes.delete': z.strictObject({ id: segment.describe('Id of the Tax') }),
	'carts.get': z.strictObject({
		id: segment.describe('Id of the cart'),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
	}),
	'documents.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'stock.list': z.strictObject({
		location_ids: z
			.array(id)
			.min(1)
			.max(50)
			.describe('List of location IDs (comma separated)'),
		product_ids: z
			.array(id)
			.min(1)
			.max(50)
			.describe('List of product IDs (comma separated)'),
		variant_ids: z
			.array(id)
			.min(1)
			.max(50)
			.optional()
			.describe('List of variant IDs (comma separated)'),
	}),
	'stock.set': z.strictObject({
		location_id: id,
		product_id: id,
		variant_id: id.optional(),
		stock_unlimited: z.boolean(),
		stock: z.number().int().min(0),
	}),
	'orders.getByPaymentNotification': z.strictObject({
		payment_notification_id: segment.describe(
			'Payment notification identifier of the Order',
		),
		fields: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of fields to include in each Order. All fields except cart_id are returned when omitted.',
			),
		locale: z
			.string()
			.optional()
			.describe(
				"Language of the translatable fields, one of the store's languages (e.g. es). Defaults to the store's default language.",
			),
	}),
	'fulfillments.search': z.strictObject({
		query: z
			.string()
			.optional()
			.describe('Tracking number, Order id or manifest id to search for.'),
		status_filters: z
			.string()
			.optional()
			.describe(
				'Comma-separated shipment statuses: requested, in_transit, delivered, failed, pickup_available, in_preparation. requested also matches manual fulfillments without a status.',
			),
		fulfillment_type_filter: z
			.string()
			.optional()
			.describe(
				'Comma-separated fulfillment types (see type in the Fulfillment).',
			),
		tracking_company_filter: z
			.string()
			.optional()
			.describe(
				'Comma-separated tracking companies. manual matches every company that is not a fulfillment service.',
			),
		dateFilter: z
			.enum([
				'today',
				'yesterday',
				'last7days',
				'last30days',
				'last90days',
				'quarterToDate',
				'yearToDate',
				'blackFridayToCyberMonday',
				'customDate',
			])
			.optional()
			.describe(
				'Filter by creation date, in the store timezone. With customDate, use initialDate and finalDate.',
			),
		initialDate: day
			.optional()
			.describe(
				'Start date (inclusive) in the format YYYY-MM-DD. Only used with dateFilter=customDate and finalDate.',
			),
		finalDate: day
			.optional()
			.describe(
				'End date (inclusive) in the format YYYY-MM-DD. Only used with dateFilter=customDate and initialDate.',
			),
		lat: z
			.number()
			.optional()
			.describe(
				'Latitude of the center point. Used with lon and radius to keep fulfillments whose Order shipping address is within the radius.',
			),
		lon: z.number().optional().describe('Longitude of the center point.'),
		radius: z.number().int().optional().describe('Radius in kilometers.'),
		filter_empty_addresses: z
			.boolean()
			.optional()
			.describe(
				'When true, only fulfillments whose Order has a shipping address are returned. Left out, Jumpseller uses false.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 50.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. A page with fewer records than limit is the last one. Left out, Jumpseller uses 1.',
			),
	}),
	'taxes.getSettings': z.strictObject({}),
	'productFields.update': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		field_id: segment.describe('Id of the Custom Field Value.'),
		value: z.string().describe('The value for the ProductCustomField'),
	}),
	'productFields.delete': z.strictObject({
		product_id: segment.describe('Id of the Product'),
		field_id: segment.describe('Id of the Custom Field Value.'),
	}),
	'customerFields.count': z.strictObject({
		customer_id: segment.describe('Id of the Customer'),
	}),
	'orders.listShippingRates': z.strictObject({
		id: id.describe(
			'Id of the Order (the id returned by the Orders endpoints), or the id of a Cart',
		),
		type: z
			.string()
			.describe(
				'Shipping Method type to calculate rates for (e.g. tables, external, flat)',
			),
	}),
};

export const jumpsellerEndpointOutputSchemas = {
	'store.getInfo': z.looseObject({ store: storeReply }),
	'store.listLanguages': z.looseObject({ languages: z.array(languageReply) }),
	'webhooks.list': z.array(hookReply),
	'webhooks.create': z.looseObject({ hook: hookFieldsReply }),
	'webhooks.get': z.looseObject({ hook: hookFieldsReply }),
	'webhooks.update': z.looseObject({ hook: hookFieldsReply }),
	'webhooks.delete': finished,
	'scripts.list': z.array(jsAppResponseReply),
	'scripts.create': z.looseObject({ js_app: jsAppReply }),
	'scripts.listByApp': z.array(jsAppResponseReply),
	'scripts.delete': finished,
	'products.list': z.array(productReply),
	'products.create': z.looseObject({ product: productFieldsReply }),
	'products.createHidden': z.looseObject({ product: productFieldsReply }),
	'products.count': z.looseObject({ count: count }),
	'products.listAfter': z.array(productReply),
	'products.listByStatus': z.array(productReply),
	'products.listByCategory': z.array(productReply),
	'products.countByStatus': z.looseObject({ count: count }),
	'products.countByCategory': z.looseObject({ count: count }),
	'reviews.listByProduct': z.array(productReviewReply),
	'products.listTimeslots': z.record(
		z.string(),
		z.array(
			z.looseObject({
				start_time: text.nullish(),
				end_date: text.nullish(),
				end_time: text.nullish(),
				capacity: count.nullish(),
				remaining: count.nullish(),
				existing_count: count.nullish(),
			}),
		),
	),
	'reviews.get': z.looseObject({ review: productReviewFieldsReply }),
	'reviews.list': z.array(productReviewReply),
	'products.get': z.looseObject({ product: productFieldsReply }),
	'products.update': z.looseObject({ product: productFieldsReply }),
	'products.setSelling': z.looseObject({ product: productFieldsReply }),
	'products.delete': finished,
	'products.search': z.array(productReply),
	'options.list': z.array(productOptionReply),
	'options.create': z.looseObject({ option: productOptionFieldsReply }),
	'options.count': z.looseObject({ count: count }),
	'options.get': z.looseObject({ option: productOptionFieldsReply }),
	'options.update': z.looseObject({ option: productOptionFieldsReply }),
	'options.delete': finished,
	'optionValues.list': z.array(productOptionValueReply),
	'optionValues.create': z.looseObject({
		value: productOptionValueFieldsReply,
	}),
	'optionValues.count': z.looseObject({ count: count }),
	'optionValues.get': z.looseObject({ value: productOptionValueFieldsReply }),
	'optionValues.update': z.looseObject({
		value: productOptionValueFieldsReply,
	}),
	'optionValues.delete': finished,
	'variants.get': z.looseObject({ variant: variantFieldsReply }),
	'variants.update': z.looseObject({ variant: variantFieldsReply }),
	'variants.list': z.array(variantReply),
	'variants.create': z.looseObject({ variant: variantFieldsReply }),
	'variants.count': z.looseObject({ count: count }),
	'images.list': z.array(imageReply),
	'images.create': z.looseObject({ image: imageFieldsReply }),
	'images.count': z.looseObject({ count: count }),
	'images.get': z.looseObject({ image: imageFieldsReply }),
	'images.setPosition': finished,
	'images.delete': finished,
	'attachments.list': z.array(attachmentReply),
	'attachments.create': z.looseObject({ attachment: attachmentFieldsReply }),
	'attachments.count': z.looseObject({ count: count }),
	'attachments.get': z.looseObject({ attachment: attachmentFieldsReply }),
	'attachments.delete': finished,
	'digitalFiles.list': z.array(digitalProductReply),
	'digitalFiles.create': z.looseObject({
		digital_product: digitalProductFieldsReply,
	}),
	'digitalFiles.count': z.looseObject({ count: count }),
	'digitalFiles.get': z.looseObject({
		digital_product: digitalProductFieldsReply,
	}),
	'digitalFiles.delete': finished,
	'productFields.list': z.looseObject({
		fields: z.array(productCustomFieldReply),
	}),
	'productFields.add': z.looseObject({ product: productFieldsReply }),
	'productFields.count': z.looseObject({ count: count }),
	'categories.list': z.array(categoryReply),
	'categories.create': z.looseObject({ category: categoryFieldsReply }),
	'categories.count': z.looseObject({ count: count }),
	'categories.get': z.looseObject({ category: categoryFieldsReply }),
	'categories.update': z.looseObject({ category: categoryFieldsReply }),
	'categories.setDisplay': z.looseObject({ category: categoryFieldsReply }),
	'categories.delete': finished,
	'orders.list': z.array(orderReply),
	'orders.create': z.looseObject({ order: orderFieldsReply }),
	'orders.count': z.looseObject({ count: count }),
	'orders.listByStatus': z.array(orderReply),
	'orders.get': z.looseObject({ order: orderFieldsReply }),
	'orders.getLinks': z.looseObject({ order: orderFieldsReply }),
	'orders.update': z.looseObject({ order: orderFieldsReply }),
	'orders.setStatus': z.looseObject({ order: orderFieldsReply }),
	'orders.setShipment': z.looseObject({ order: orderFieldsReply }),
	'appointments.list': z.array(appointmentResponseReply),
	'appointments.get': z.looseObject({ appointment: appointmentReply }),
	'appointments.update': z.looseObject({ appointment: appointmentReply }),
	'orders.search': z.looseObject({
		count: count.nullish(),
		orders: z.array(orderFieldsReply),
	}),
	'orders.listAfter': z.array(orderReply),
	'orders.listHistory': z.array(orderHistoryReply),
	'orders.addHistory': z.looseObject({
		order_history: orderHistoryFieldsReply,
	}),
	'documents.listByOrder': z.array(documentFieldsReply),
	'documents.create': z.looseObject({ order_document: documentFieldsReply }),
	'documents.update': z.looseObject({ order_document: documentFieldsReply }),
	'documents.delete': finished,
	'fulfillments.count': z.looseObject({ count: count }),
	'fulfillments.getRates': z.union([
		z.array(rateReply),
		z.looseObject({
			rates: z.array(rateReply).nullish(),
			errors: z
				.array(
					z.looseObject({
						fulfillment_company: text.nullish(),
						message: text.nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'fulfillments.getRateSettings': map,
	'fulfillments.list': z.array(fulfillmentReply),
	'fulfillments.create': z.looseObject({
		order_fulfillment: fulfillmentFieldsReply,
	}),
	'fulfillments.getLabel': fulfillmentLabelResponseReply,
	'fulfillments.get': z.looseObject({
		order_fulfillment: fulfillmentFieldsReply,
	}),
	'fulfillments.update': z.looseObject({
		order_fulfillment: fulfillmentFieldsReply,
	}),
	'fulfillments.listByOrder': z.array(fulfillmentReply),
	'menus.list': z.array(menuReply),
	'menus.get': z.looseObject({ menu: menuFieldsReply }),
	'menus.update': z.looseObject({ menu: menuFieldsReply }),
	'pages.list': z.array(pageReply),
	'pages.create': z.looseObject({ page: pageFieldsReply }),
	'pages.createDraft': z.looseObject({ page: pageFieldsReply }),
	'pages.count': z.looseObject({ count: count }),
	'pages.get': z.looseObject({ page: pageFieldsReply }),
	'pages.update': z.looseObject({ page: pageFieldsReply }),
	'pages.setDisplay': z.looseObject({ page: pageFieldsReply }),
	'pages.delete': finished,
	'pageImages.list': z.array(pageImageReply),
	'pageImages.create': z.looseObject({ image: pageImageFieldsReply }),
	'pageImages.count': z.looseObject({ count: count }),
	'pageImages.get': z.looseObject({ image: pageImageFieldsReply }),
	'pageImages.update': z.looseObject({ image: pageImageFieldsReply }),
	'pageImages.delete': finished,
	'customers.list': z.array(customerReply),
	'customers.create': z.looseObject({ customer: customerFieldsReply }),
	'customers.count': z.looseObject({ count: count }),
	'customers.getByEmail': z.looseObject({ customer: customerFieldsReply }),
	'orders.listByCustomer': z.array(orderReply),
	'orders.listByCustomerAndStatus': z.array(orderReply),
	'customers.get': z.looseObject({ customer: customerFieldsReply }),
	'customers.update': z.looseObject({ customer: customerFieldsReply }),
	'customers.setAccount': z.looseObject({ customer: customerFieldsReply }),
	'customers.delete': finished,
	'customers.search': z.looseObject({
		count: count.nullish(),
		customers: z.array(customerFieldsReply),
	}),
	'customerCategories.list': z.array(customerCategoryReply),
	'customerCategories.create': z.looseObject({
		customer_category: customerCategoryFieldsReply,
	}),
	'customerCategories.get': z.looseObject({
		customer_category: customerCategoryFieldsReply,
	}),
	'customerCategories.rename': z.looseObject({
		customer_category: customerCategoryFieldsReply,
	}),
	'customerCategories.delete': finished,
	'customerCategories.listCustomers': z.array(customerReply),
	'customerCategories.addCustomers': finished,
	'customerCategories.removeCustomer': finished,
	'priceLists.list': z.array(priceListReply),
	'priceLists.create': z.looseObject({ price_list: priceListFieldsReply }),
	'priceLists.get': z.looseObject({ price_list: priceListFieldsReply }),
	'priceLists.update': z.looseObject({ price_list: priceListFieldsReply }),
	'priceLists.delete': finished,
	'priceLists.listPrices': z.array(productPriceReply),
	'customerFields.list': z.array(customerAdditionalFieldReply),
	'customerFields.add': z.looseObject({
		customer_additional_field: customerAdditionalFieldFieldsReply,
	}),
	'customerFields.get': z.looseObject({
		customer_additional_field: customerAdditionalFieldFieldsReply,
	}),
	'customerFields.update': z.looseObject({
		customer_additional_field: customerAdditionalFieldFieldsReply,
	}),
	'customerFields.delete': finished,
	'promotions.list': z.array(promotionReply),
	'promotions.create': z.looseObject({ promotion: promotionFieldsReply }),
	'promotions.get': z.looseObject({ promotion: promotionFieldsReply }),
	'promotions.replace': z.looseObject({ promotion: promotionFieldsReply }),
	'promotions.delete': finished,
	'paymentMethods.list': z.array(paymentMethodReply),
	'paymentMethods.create': z.looseObject({
		payment_method: paymentMethodFieldsReply,
	}),
	'paymentMethods.get': z.looseObject({
		payment_method: paymentMethodFieldsReply,
	}),
	'paymentMethods.update': z.looseObject({
		payment_method: paymentMethodFieldsReply,
	}),
	'shippingMethods.list': z.array(shippingMethodReply),
	'shippingMethods.create': z.looseObject({
		shipping_method: shippingMethodFieldsReply,
	}),
	'shippingMethods.get': z.looseObject({
		shipping_method: shippingMethodFieldsReply,
	}),
	'shippingMethods.update': z.looseObject({
		shipping_method: shippingMethodFieldsReply,
	}),
	'shippingMethods.delete': finished,
	'locations.list': z.array(pickupLocationReply),
	'locations.create': z.looseObject({ location: pickupLocationFieldsReply }),
	'locations.get': z.looseObject({ location: pickupLocationFieldsReply }),
	'locations.replace': z.looseObject({ location: pickupLocationFieldsReply }),
	'locations.delete': finished,
	'customFields.list': z.looseObject({
		custom_fields: z.array(customFieldFieldsReply),
	}),
	'customFields.create': z.looseObject({
		custom_field: customFieldFieldsReply,
	}),
	'customFields.get': z.looseObject({ custom_field: customFieldFieldsReply }),
	'customFields.replace': z.looseObject({
		custom_field: customFieldFieldsReply,
	}),
	'customFields.delete': finished,
	'customFieldOptions.list': z.looseObject({
		custom_field_select_options: z.array(customFieldSelectOptionFieldsReply),
	}),
	'customFieldOptions.create': z.looseObject({
		custom_field_select_option: customFieldSelectOptionFieldsReply,
	}),
	'customFieldOptions.get': z.looseObject({
		custom_field_select_option: customFieldSelectOptionFieldsReply,
	}),
	'customFieldOptions.rename': z.looseObject({
		custom_field_select_option: customFieldSelectOptionFieldsReply,
	}),
	'customFieldOptions.delete': finished,
	'checkoutFields.list': z.array(checkoutCustomFieldReply),
	'checkoutFields.create': z.looseObject({
		checkout_custom_field: checkoutCustomFieldFieldsReply,
	}),
	'checkoutFields.get': z.looseObject({
		checkout_custom_field: checkoutCustomFieldFieldsReply,
	}),
	'checkoutFields.update': z.looseObject({
		checkout_custom_field: checkoutCustomFieldFieldsReply,
	}),
	'checkoutFields.delete': finished,
	'countries.list': z.array(countryReply),
	'countries.get': countryReply,
	'countries.listRegions': z.array(regionReply),
	'countries.listMunicipalities': z.array(municipalityReply),
	'countries.getRegion': countryReply,
	'taxes.list': z.array(taxReply),
	'taxes.create': z.looseObject({ tax: taxFieldsReply }),
	'taxes.get': z.looseObject({ tax: taxFieldsReply }),
	'taxes.update': z.looseObject({ tax: taxFieldsReply }),
	'taxes.delete': finished,
	'carts.get': z.looseObject({ order: orderFieldsReply }),
	'documents.list': z.array(documentFieldsReply),
	'stock.list': z.array(productsLocationsWithoutStockUnlimitedReply),
	'stock.set': finished,
	'orders.getByPaymentNotification': z.looseObject({ order: orderFieldsReply }),
	'fulfillments.search': z.looseObject({
		count: count.nullish(),
		order_fulfillments: z.array(fulfillmentFieldsReply),
	}),
	'taxes.getSettings': taxSettingsReply,
	'productFields.update': z.looseObject({
		field: productCustomFieldFieldsReply,
	}),
	'productFields.delete': finished,
	'customerFields.count': z.looseObject({ count: count }),
	'orders.listShippingRates': z.looseObject({
		rates: z.array(
			z.looseObject({
				shipping_method_id: text.nullish(),
				name: text.nullish(),
				price: text.nullish(),
				price_unformatted: count.nullish(),
				position: count.nullish(),
				shipping_method_type: text.nullish(),
				delivery_time: text.nullish(),
				enabled: flag.nullish(),
			}),
		),
	}),
};
