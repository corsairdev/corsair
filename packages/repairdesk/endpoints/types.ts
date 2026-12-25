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
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: custom fields and settings that differ per store.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// The API reference leaves these open: custom fields and settings that differ per store.
const map = z.record(z.string(), z.json());

const day = z.iso.date();
/** An amount or count. Replies give many of them as text, such as 184.11, so both go in. */
const amount = z.union([
	z.number(),
	z.string().regex(/^-?\d+(\.\d+)?$/, 'Give a number'),
]);
/** A moment in Unix seconds. Milliseconds would be a date thousands of years away. */
const unix = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.refine(
		(value) => Number(value) >= 946_684_800 && Number(value) <= 4_102_444_800,
		'Give Unix seconds, not milliseconds',
	);

const purchaseOrderItemInputInput = z.strictObject({
	product_id: id.describe(
		'Product ID. Only accessories (product type 1) can be ordered.',
	),
	quantity: z.number().int().min(1).max(100000),
	price: z
		.number()
		.min(0)
		.optional()
		.describe(
			"Unit cost, up to 2 decimals. Defaults to the product's cost price in the store. Taken as tax-inclusive when tax_inclusive applies.",
		),
	tax_class: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			"An active tax class of the store. Defaults to the supplier's purchase order tax setting, then the default tax class in Purchase Order settings. 0 for no tax.",
		),
	tax_class_2: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Second tax class, only for suppliers with double tax (400 otherwise). Defaults like tax_class. 0 for none.',
		),
});
const variantAttributeInput = z.strictObject({
	variant_attribute_id: id,
	attribute_value: z.string(),
});
const createVariantInput = z.strictObject({
	upc: z.string(),
	upc_code: z.string().optional(),
	in_stock: z.number(),
	cost_price: z.number(),
	retail_price: z.number(),
	attributes: z.array(variantAttributeInput),
	retail_margin: z.number(),
	stock_warning: z.number().optional(),
	reorder_level: z.number().nullable().optional(),
});
const mapSerialToVariantInput = z.strictObject({
	serial_id: id,
	variant_product_id: id,
});
const varaintAttributeInput = z.strictObject({
	id: id,
	variant_attribute_id: id,
	attribute_name: z.string(),
	attribute_value: z.string(),
});
const serviceSaveDeviceInputInput = z.strictObject({
	id: id
		.optional()
		.describe(
			"Multi-device update only: the model's id from devices in the service detail, to change that model. Leave out to add a model.",
		),
	device_id: id.describe('Device (model) id of your business.'),
	manufacturer_id: id.describe('Manufacturer (brand) id of your business.'),
	category_id: id.describe('Repair category id of your business.'),
	retail_price: z
		.number()
		.min(0)
		.max(99999999.99)
		.optional()
		.describe('Retail price in the store, up to 2 decimals.'),
	cost_price: z
		.number()
		.min(0)
		.max(99999999.99)
		.optional()
		.describe('Cost price in the store, up to 2 decimals.'),
	tax_class: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Tax class id of your business.'),
	warranty: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Warranty length, in warranty_timeframe units. A number (the service detail returns it as a string).',
		),
	warranty_timeframe: z
		.literal([0, 1, 2, 3])
		.optional()
		.describe('0 no warranty, 1 days, 2 months, 3 years.'),
	part_ids: z
		.array(id)
		.max(100)
		.optional()
		.describe(
			'Parts (accessories available in the store) bundled with this model. Left out or empty: no bundled parts.',
		),
	customer_group_price: z
		.record(z.string(), z.number().min(0).max(99999999.99))
		.optional()
		.describe(
			'Prices per customer group, { " ": price }, up to 2 decimals. On update, groups left out lose their price.',
		),
});
const valueInput = z.strictObject({
	is_primary: z.boolean(),
	value: z.string(),
	label_id: id.nullable().optional(),
});
const purchaseOrderUpdateItemInputInput = z.strictObject({
	id: id
		.optional()
		.describe(
			'ID of a line of this purchase order (items[].id), to keep or change it.',
		),
	product_id: id
		.optional()
		.describe(
			'Product ID, to add a line. Only accessories (product type 1) can be ordered.',
		),
	quantity: z
		.number()
		.int()
		.min(1)
		.max(100000)
		.describe("Can't go below a line's received_qty."),
	price: z
		.number()
		.min(0)
		.optional()
		.describe(
			"Unit cost, up to 2 decimals. A new price is taken as tax-inclusive when the order's tax_inclusive is 1. Sending back the tax-exclusive price that GET returned is no change. Left out: an existing line keeps its price; a new line uses the product's cost price in the store.",
		),
	tax_class: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			"An active tax class of the store. 0 for no tax. A line's current tax class can be sent back even if it has been deactivated since. Left out: an existing line keeps its tax class; a new line uses the order's tax setting.",
		),
	tax_class_2: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Second tax class, only for suppliers with double tax (400 otherwise). 0 for none. Left out: an existing line keeps its second tax class.',
		),
});
const v1ProblemInput = z.strictObject({
	id: id.optional(),
	name: z.string().optional(),
});
const v1TradeInItemPayloadInput = z.strictObject({
	item_name: z.string().optional(),
	imei: z.string().optional(),
	serial: z.string().optional(),
	manufacturer: z.number().int().optional(),
	device: z.number().int().optional(),
	color: z.string().optional(),
	size: z.string().optional(),
	network: z.string().optional(),
	cond: z.string().optional(),
	sku: z.string().optional(),
	admin_notes: z.string().optional(),
	retail_price: z.number().optional(),
	cost_price: z.number().optional(),
	tax_inclusive: z.number().int().optional(),
	description: z.string().optional(),
	condition_on_sale: z.string().optional(),
});
const specialPartReply = z.looseObject({
	id: text.nullish(),
	cid: count.nullish(),
	ticket_id: text.nullish(),
	ticket_order_id: text.nullish(),
	invoice_id: text.nullish(),
	invoice_order_id: text.nullish(),
});
const purchaseOrderReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	order_date: text.nullish(),
	status: text.nullish(),
	payment_status: text.nullish(),
	total: text.nullish(),
	amount_paid: text.nullish(),
	due_amount: text.nullish(),
	vendor: count.nullish(),
	vendor_name: text.nullish(),
	creator_name: text.nullish(),
	notes: text.nullish(),
	tracking: text.nullish(),
	quantity: text.nullish(),
	received_qty: text.nullish(),
	pending_qty: text.nullish(),
	product_names: z.array(text).nullish(),
	grn_ids: z.array(text).nullish(),
	pb_order_id: z.array(text).nullish(),
	is_purchase_bill: count.nullish(),
	is_marketplace: count.nullish(),
	is_current_store: count.nullish(),
	store_name: text.nullish(),
	is_qbo: count.nullish(),
	qbo_id: text.nullish(),
	is_xero: count.nullish(),
	xero_id: text.nullish(),
	special_parts: z.array(specialPartReply).nullish(),
});
export interface PurchaseOrderReply
	extends z.infer<typeof purchaseOrderReplySchema> {}
const purchaseOrderReply: z.ZodType<PurchaseOrderReply> =
	purchaseOrderReplySchema;
const purchaseOrderListReply = z.looseObject({
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	lastPage: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	records: z.array(purchaseOrderReply).nullish(),
});
const purchaseOrderItemReplySchema = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	description: text.nullish(),
	quantity: count.nullish(),
	received_qty: count.nullish(),
	price: text.nullish(),
	tax_class: count.nullish(),
	tax: text.nullish(),
	tax_class_2: count.nullish(),
	tax_2: text.nullish(),
});
export interface PurchaseOrderItemReply
	extends z.infer<typeof purchaseOrderItemReplySchema> {}
const purchaseOrderItemReply: z.ZodType<PurchaseOrderItemReply> =
	purchaseOrderItemReplySchema;
const purchaseOrderDetailReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	order_date: text.nullish(),
	due_date: text.nullish(),
	status: text.nullish(),
	vendor: count.nullish(),
	vendor_name: text.nullish(),
	creator_name: text.nullish(),
	ticket_id: text.nullish(),
	notes: text.nullish(),
	tracking: text.nullish(),
	shipping_via: text.nullish(),
	dest_address: text.nullish(),
	subtotal: text.nullish(),
	total_tax: text.nullish(),
	shipping: text.nullish(),
	discount: text.nullish(),
	total: text.nullish(),
	tax_inclusive: count.nullish(),
	items: z.array(purchaseOrderItemReply).nullish(),
});
export interface PurchaseOrderDetailReply
	extends z.infer<typeof purchaseOrderDetailReplySchema> {}
const purchaseOrderDetailReply: z.ZodType<PurchaseOrderDetailReply> =
	purchaseOrderDetailReplySchema;
const purchaseOrderStatsReply = z.looseObject({
	total_values: text.nullish(),
	total_dues: text.nullish(),
});
const purchaseOrderStatusReply = z.looseObject({
	status_id: text.nullish(),
	status_name: text.nullish(),
	color: text.nullish(),
});
const purchaseOrderStatusListReply = z.looseObject({
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	lastPage: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	records: z.array(purchaseOrderStatusReply).nullish(),
});
const grnItemReply = z.looseObject({
	product_id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	received_quantity: count.nullish(),
	serialize: count.nullish(),
});
const grnReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	po_id: text.nullish(),
	po_order_id: text.nullish(),
	vendor: count.nullish(),
	received_by: count.nullish(),
	employee_id: text.nullish(),
	subtotal: text.nullish(),
	total_tax: text.nullish(),
	total: text.nullish(),
	shipping_cost: text.nullish(),
	notes: text.nullish(),
	received_date: text.nullish(),
	date: text.nullish(),
	pb_id: text.nullish(),
	pb_createdate: text.nullish(),
	pb_createdby: text.nullish(),
	is_qbo: count.nullish(),
	qbo_id: text.nullish(),
	is_xero: count.nullish(),
	xero_id: text.nullish(),
	names: text.nullish(),
	items: z.array(grnItemReply).nullish(),
});
export interface GrnReply extends z.infer<typeof grnReplySchema> {}
const grnReply: z.ZodType<GrnReply> = grnReplySchema;
const grnListReply = z.looseObject({
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	lastPage: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	records: z.array(grnReply).nullish(),
});
const supplierReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	vendor_code: text.nullish(),
	website: text.nullish(),
	marketplace_name: text.nullish(),
});
const grnMetadataReply = z.looseObject({
	vendors: z.array(supplierReply).nullish(),
});
const ticketListItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	device_id: text.nullish(),
	device_name: text.nullish(),
	imei: text.nullish(),
	serial: text.nullish(),
	price: text.nullish(),
	total: text.nullish(),
	due_on: text.nullish(),
});
const ticketReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	customer_id: text.nullish(),
	customer_name: text.nullish(),
	customer_email: text.nullish(),
	customer_mobile: text.nullish(),
	created_date: text.nullish(),
	due_date: text.nullish(),
	subtotal: text.nullish(),
	discount: text.nullish(),
	total_tax: text.nullish(),
	total: text.nullish(),
	amount_paid: text.nullish(),
	amount_due: text.nullish(),
	invoice_id: text.nullish(),
	rush_job: count.nullish(),
	status_list: z.array(text).nullish(),
	items: z.array(ticketListItemReply).nullish(),
});
export interface TicketReply extends z.infer<typeof ticketReplySchema> {}
const ticketReply: z.ZodType<TicketReply> = ticketReplySchema;
const ticketPageReply = z.looseObject({
	records: z.array(ticketReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const customerTicketReply = z.looseObject({
	ticket_id: text.nullish(),
	order_id: text.nullish(),
	item_id: text.nullish(),
	name: text.nullish(),
	device: text.nullish(),
	status: text.nullish(),
	imei: text.nullish(),
	serial: text.nullish(),
	total_price: text.nullish(),
	created_date: text.nullish(),
});
const ticketCustomerReply = z.looseObject({
	id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	mobile: text.nullish(),
	phone: text.nullish(),
});
const ticketItemReplySchema = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	name: text.nullish(),
	category_name: text.nullish(),
	manufacturer_name: text.nullish(),
	device_id: text.nullish(),
	device_name: text.nullish(),
	imei: text.nullish(),
	serial: text.nullish(),
	status: text.nullish(),
	quantity: count.nullish(),
	price: text.nullish(),
	line_discount: text.nullish(),
	gst: text.nullish(),
	due_on: text.nullish(),
	assigned_to: count.nullish(),
	timer_duration: count.nullish(),
});
export interface TicketItemReply
	extends z.infer<typeof ticketItemReplySchema> {}
const ticketItemReply: z.ZodType<TicketItemReply> = ticketItemReplySchema;
const ticketDetailReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	customer_id: text.nullish(),
	created_date: text.nullish(),
	received_date: text.nullish(),
	location: text.nullish(),
	how_did_u_find_us: text.nullish(),
	source: count.nullish(),
	rush_job: count.nullish(),
	estimate_id: text.nullish(),
	subtotal: text.nullish(),
	discount: text.nullish(),
	total_tax: text.nullish(),
	total: text.nullish(),
	paid: text.nullish(),
	customer: ticketCustomerReply.nullish(),
	items: z.array(ticketItemReply).nullish(),
});
export interface TicketDetailReply
	extends z.infer<typeof ticketDetailReplySchema> {}
const ticketDetailReply: z.ZodType<TicketDetailReply> = ticketDetailReplySchema;
const ticketInvoiceReferenceReply = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	created_date: text.nullish(),
	due_date: text.nullish(),
	total: text.nullish(),
	due_amount: text.nullish(),
	status: text.nullish(),
});
const ticketEstimateReferenceReply = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	created_date: text.nullish(),
	total: text.nullish(),
	status: text.nullish(),
});
const ticketReferencesReply = z.looseObject({
	invoices: z.array(ticketInvoiceReferenceReply).nullish(),
	estimates: z.array(ticketEstimateReferenceReply).nullish(),
});
const ticketNoteReply = z.looseObject({
	id: text.nullish(),
	item_id: text.nullish(),
	file_name: text.nullish(),
	notes: text.nullish(),
	on_customer_portal: count.nullish(),
	created_on: text.nullish(),
	source: text.nullish(),
});
const ticketMessageReply = z.looseObject({
	id: text.nullish(),
	via: text.nullish(),
	to: text.nullish(),
	subject: text.nullish(),
	message: text.nullish(),
	created_on: text.nullish(),
});
const generalResponseReply = z.looseObject({
	success: flag.nullish(),
	statusString: z.union([text, count]).nullish(),
	data: map.nullish(),
});
const ticketTimeLogReply = z.looseObject({
	id: text.nullish(),
	item_id: text.nullish(),
	date: text.nullish(),
	hours: count.nullish(),
	minutes: count.nullish(),
	seconds: count.nullish(),
	user_id: text.nullish(),
	created_at: text.nullish(),
});
const ticketTimerStartReply = z.looseObject({ started_at: count.nullish() });
const ticketTimerStopReply = z.looseObject({
	time_log: ticketTimeLogReply.nullish(),
});
const ticketMessageTemplateReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	content_type: text.nullish(),
	module: text.nullish(),
	language: text.nullish(),
	subject: text.nullish(),
	content_html: text.nullish(),
	content_text: text.nullish(),
	content_sms: text.nullish(),
});
const ticketPartClaimReply = z.looseObject({
	part_id: text.nullish(),
	claimed: flag.nullish(),
	status: text.nullish(),
	claim_reason: text.nullish(),
	rma_id: text.nullish(),
});
const productListItemReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	sku: text.nullish(),
	barcode: text.nullish(),
	condition: text.nullish(),
	category_path: text.nullish(),
	manufacturer_id: text.nullish(),
	manufacturer_name: text.nullish(),
	device_name: text.nullish(),
	supplier_id: text.nullish(),
	supplier_name: text.nullish(),
	image: text.nullish(),
	has_variants: flag.nullish(),
	is_low_stock: flag.nullish(),
	in_purchase_orders: count.nullish(),
	serial_count: count.nullish(),
	in_stock: count.nullish(),
	stock_warning: count.nullish(),
	reorder_level: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
	online_price: text.nullish(),
	minimum_price: text.nullish(),
	tax_inclusive: flag.nullish(),
	manage_inventory: flag.nullish(),
	is_serialized: flag.nullish(),
	valuation_method: count.nullish(),
	device_location: text.nullish(),
	deleted_at: text.nullish(),
});
export interface ProductListItemReply
	extends z.infer<typeof productListItemReplySchema> {}
const productListItemReply: z.ZodType<ProductListItemReply> =
	productListItemReplySchema;
const productListItemPageReply = z.looseObject({
	records: z.array(productListItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const productStatsReply = z.looseObject({
	retail_value: count.nullish(),
	cost_value: count.nullish(),
	in_purchase_orders: count.nullish(),
	low_stock_items: count.nullish(),
});
const productSearchItemReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	type: count.nullish(),
	type_name: text.nullish(),
	sku: text.nullish(),
	in_stock: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
	price: text.nullish(),
	has_variants: flag.nullish(),
	is_serialized: flag.nullish(),
	serial_count: count.nullish(),
	sku_count: count.nullish(),
	device_name: text.nullish(),
});
export interface ProductSearchItemReply
	extends z.infer<typeof productSearchItemReplySchema> {}
const productSearchItemReply: z.ZodType<ProductSearchItemReply> =
	productSearchItemReplySchema;
const productStockReplySchema = z.looseObject({
	in_stock: count.nullish(),
	stock_warning: count.nullish(),
	reorder_level: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
	online_price: text.nullish(),
	minimum_price: text.nullish(),
	tax_class: count.nullish(),
	tax_class_2: count.nullish(),
	tax_inclusive: flag.nullish(),
	valuation_method: count.nullish(),
	manage_inventory: flag.nullish(),
	is_serialized: flag.nullish(),
	device_location: text.nullish(),
});
export interface ProductStockReply
	extends z.infer<typeof productStockReplySchema> {}
const productStockReply: z.ZodType<ProductStockReply> = productStockReplySchema;
const productReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: count.nullish(),
	sku: text.nullish(),
	barcode: text.nullish(),
	condition: text.nullish(),
	category_id: text.nullish(),
	manufacturer_id: text.nullish(),
	device_id: text.nullish(),
	device_ids: z.array(text).nullish(),
	supplier_id: text.nullish(),
	color: text.nullish(),
	size: text.nullish(),
	network: text.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: count.nullish(),
	image: text.nullish(),
	has_variants: flag.nullish(),
	parent_id: text.nullish(),
	on_pos: flag.nullish(),
	created_on: text.nullish(),
	modified_on: text.nullish(),
	stock: productStockReply.nullish(),
});
export interface ProductReply extends z.infer<typeof productReplySchema> {}
const productReply: z.ZodType<ProductReply> = productReplySchema;
const productImageReply = z.looseObject({
	id: text.nullish(),
	file_name: text.nullish(),
	url: text.nullish(),
	thumbnail_url: text.nullish(),
});
const productGalleryReply = z.looseObject({
	default_image: text.nullish(),
	default_image_thumbnail: text.nullish(),
	images: z.array(productImageReply).nullish(),
});
const productHistoryReply = z.looseObject({
	action: text.nullish(),
	field: text.nullish(),
	description: text.nullish(),
	created_at: text.nullish(),
});
const productStockSummaryReply = z.looseObject({
	in_stock: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
});
const storeStockReply = z.looseObject({
	store_name: text.nullish(),
	in_stock: count.nullish(),
	stock_warning: count.nullish(),
	reorder_level: count.nullish(),
});
const productValuationReply = z.looseObject({ cost_price: text.nullish() });
const productSerialReplySchema = z.looseObject({
	id: text.nullish(),
	serial: text.nullish(),
	status: count.nullish(),
	supplier_id: text.nullish(),
	cost_price: text.nullish(),
	refurb_cost: text.nullish(),
	retail_price: text.nullish(),
	color: text.nullish(),
	size: text.nullish(),
	network: text.nullish(),
	condition: text.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: count.nullish(),
	notes: text.nullish(),
	is_faulty: flag.nullish(),
	variant_id: text.nullish(),
	purchase_order_id: text.nullish(),
	purchase_order_number: text.nullish(),
	modified_on: text.nullish(),
});
export interface ProductSerialReply
	extends z.infer<typeof productSerialReplySchema> {}
const productSerialReply: z.ZodType<ProductSerialReply> =
	productSerialReplySchema;
const productSerialPageReply = z.looseObject({
	records: z.array(productSerialReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const serialsCreatedReply = z.looseObject({
	created: count.nullish(),
	duplicates: z.array(text).nullish(),
});
const serialOptionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const serialMetadataReply = z.looseObject({
	statuses: z.array(serialOptionReply).nullish(),
	suppliers: z.array(serialOptionReply).nullish(),
	colors: z.array(serialOptionReply).nullish(),
	sizes: z.array(serialOptionReply).nullish(),
	networks: z.array(serialOptionReply).nullish(),
	conditions: z.array(serialOptionReply).nullish(),
});
const productSkuReply = z.looseObject({
	sku: text.nullish(),
	supplier_id: text.nullish(),
	supplier_name: text.nullish(),
	in_stock: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
});
const productAdjustmentReply = z.looseObject({
	in_stock: count.nullish(),
	cost_price: text.nullish(),
});
const tradeInReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	imei: text.nullish(),
	serial: text.nullish(),
	manufacturer_id: text.nullish(),
	device_id: text.nullish(),
	color: text.nullish(),
	network: text.nullish(),
	size: text.nullish(),
	condition_on_purchase: text.nullish(),
	condition_on_sale: text.nullish(),
	sale_status: text.nullish(),
	transaction_id: text.nullish(),
	transaction_status: text.nullish(),
	purchase_date: text.nullish(),
	sold_date: text.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	refurb_cost: text.nullish(),
	is_from_widget: flag.nullish(),
	additional_details: text.nullish(),
	last_status_update: text.nullish(),
});
export interface TradeInReply extends z.infer<typeof tradeInReplySchema> {}
const tradeInReply: z.ZodType<TradeInReply> = tradeInReplySchema;
const tradeInPageReply = z.looseObject({
	records: z.array(tradeInReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const tradeInProfitReply = z.looseObject({
	name: text.nullish(),
	profit: text.nullish(),
});
const tradeInStatsReply = z.looseObject({
	total_sold: count.nullish(),
	total_in_stock: count.nullish(),
	total_pending_refurb: count.nullish(),
	total_pending_purchase: count.nullish(),
	total_transferred: count.nullish(),
	total_leads: count.nullish(),
	total_active_leads: count.nullish(),
	total_won_leads: count.nullish(),
	total_lost_leads: count.nullish(),
	most_profitable: z.array(tradeInProfitReply).nullish(),
});
const tradeInStatusReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	is_active: flag.nullish(),
	is_default: flag.nullish(),
});
const tradeInMetadataReply = z.looseObject({
	statuses: z.array(tradeInStatusReply).nullish(),
	sizes: z.array(text).nullish(),
	colors: z.array(text).nullish(),
	networks: z.array(text).nullish(),
	conditions_on_purchase: z.array(text).nullish(),
	conditions_on_sale: z.array(text).nullish(),
});
const tradeInResetReply = z.looseObject({
	selected: count.nullish(),
	updated: count.nullish(),
});
const tradeInStatusPageReply = z.looseObject({
	records: z.array(tradeInStatusReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const tradeInUniquenessReply = z.looseObject({ is_unique: flag.nullish() });
const specialOrderCustomerReply = z.looseObject({
	id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	mobile: text.nullish(),
});
const specialOrderReplySchema = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	supplier_id: text.nullish(),
	status: count.nullish(),
	status_name: text.nullish(),
	type: count.nullish(),
	required_qty: count.nullish(),
	order_link: text.nullish(),
	tracking_id: text.nullish(),
	order_notes: text.nullish(),
	order_date: text.nullish(),
	expected_receive_date: text.nullish(),
	receive_date: text.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	purchase_order_id: text.nullish(),
	purchase_order_number: text.nullish(),
	ticket_id: text.nullish(),
	ticket_number: text.nullish(),
	estimate_id: text.nullish(),
	estimate_number: text.nullish(),
	invoice_id: text.nullish(),
	invoice_number: text.nullish(),
	customer: specialOrderCustomerReply.nullish(),
});
export interface SpecialOrderReply
	extends z.infer<typeof specialOrderReplySchema> {}
const specialOrderReply: z.ZodType<SpecialOrderReply> = specialOrderReplySchema;
const specialOrderPageReply = z.looseObject({
	records: z.array(specialOrderReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const specialOrderOptionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const specialOrderMetadataReply = z.looseObject({
	statuses: z.array(specialOrderOptionReply).nullish(),
	suppliers: z.array(specialOrderOptionReply).nullish(),
});
const specialOrdersArchivedReply = z.looseObject({ archived: count.nullish() });
const variantAttributeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	values: z.array(text).nullish(),
	is_system: flag.nullish(),
});
const variantAttributeUsageReply = z.looseObject({ in_use: flag.nullish() });
const variantAttributeValueReply = z.looseObject({
	id: text.nullish(),
	attribute_id: text.nullish(),
	name: text.nullish(),
	value: text.nullish(),
});
const variantReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	upc_code: text.nullish(),
	attributes: z.array(variantAttributeValueReply).nullish(),
	in_stock: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	retail_margin: text.nullish(),
	online_price: text.nullish(),
	sale_price: text.nullish(),
	minimum_price: text.nullish(),
	stock_warning: count.nullish(),
	reorder_level: count.nullish(),
	is_low_stock: flag.nullish(),
	is_serialized: flag.nullish(),
	serial_count: count.nullish(),
	serials_in_stock: count.nullish(),
	in_purchase_orders: count.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: count.nullish(),
	device_location: text.nullish(),
});
export interface VariantReply extends z.infer<typeof variantReplySchema> {}
const variantReply: z.ZodType<VariantReply> = variantReplySchema;
const variantPageReply = z.looseObject({
	records: z.array(variantReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const variantCreatedReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const variantSupplierReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const variantMetadataReply = z.looseObject({
	attributes: z.array(variantAttributeReply).nullish(),
	suppliers: z.array(variantSupplierReply).nullish(),
});
const variantAveragePricesReply = z.looseObject({
	average_retail_price: text.nullish(),
	average_cost_price: text.nullish(),
});
const serviceReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	description: text.nullish(),
	device_id: text.nullish(),
	manufacturer_id: text.nullish(),
	category_id: text.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
	tax_class: count.nullish(),
	tax_inclusive: flag.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: count.nullish(),
	is_general_service: flag.nullish(),
	is_bundle: flag.nullish(),
});
export interface ServiceReply extends z.infer<typeof serviceReplySchema> {}
const serviceReply: z.ZodType<ServiceReply> = serviceReplySchema;
const servicePageReply = z.looseObject({
	records: z.array(serviceReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const serviceDeviceReplySchema = z.looseObject({
	id: text.nullish(),
	device_id: text.nullish(),
	manufacturer_id: text.nullish(),
	category_id: text.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
	online_price: text.nullish(),
	tax_class: count.nullish(),
	tax_class_2: count.nullish(),
	tax_inclusive: flag.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: count.nullish(),
	average_job_time: count.nullish(),
	part_ids: z.array(text).nullish(),
	on_pos: flag.nullish(),
});
export interface ServiceDeviceReply
	extends z.infer<typeof serviceDeviceReplySchema> {}
const serviceDeviceReply: z.ZodType<ServiceDeviceReply> =
	serviceDeviceReplySchema;
const serviceDetailReply = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	is_general_service: flag.nullish(),
	is_multiple_devices: flag.nullish(),
	on_pos: flag.nullish(),
	on_widget: flag.nullish(),
	on_customer_portal: flag.nullish(),
	category_ids: z.array(text).nullish(),
	devices: z.array(serviceDeviceReply).nullish(),
});
const serviceCreatedReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const devicePartReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	supplier_id: text.nullish(),
	supplier_name: text.nullish(),
	in_stock: count.nullish(),
	retail_price: text.nullish(),
	sale_price: text.nullish(),
	is_serialized: flag.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: count.nullish(),
	device_location: text.nullish(),
});
export interface DevicePartReply
	extends z.infer<typeof devicePartReplySchema> {}
const devicePartReply: z.ZodType<DevicePartReply> = devicePartReplySchema;
const serviceBundleReply = z.looseObject({
	service_id: text.nullish(),
	part_ids: z.array(text).nullish(),
});
const devicePartsReply = z.looseObject({
	parts: z.array(devicePartReply).nullish(),
	service_bundles: z.array(serviceBundleReply).nullish(),
});
const ticketBundleItemReply = z.looseObject({
	product_id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	quantity: count.nullish(),
	price: text.nullish(),
	serial: text.nullish(),
});
const ticketBundleReply = z.looseObject({
	bundle_id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	price: text.nullish(),
	retail_price: text.nullish(),
	items: z.array(ticketBundleItemReply).nullish(),
});
const customerListItemReplySchema = z.looseObject({
	id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	mobile: text.nullish(),
	phone: text.nullish(),
	organization: text.nullish(),
	network: text.nullish(),
	group_id: text.nullish(),
	group_name: text.nullish(),
	total_tickets: count.nullish(),
	amount_receivable: text.nullish(),
	is_gdpr_compliant: flag.nullish(),
});
export interface CustomerListItemReply
	extends z.infer<typeof customerListItemReplySchema> {}
const customerListItemReply: z.ZodType<CustomerListItemReply> =
	customerListItemReplySchema;
const customerListItemPageReply = z.looseObject({
	records: z.array(customerListItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const customerContactReply = z.looseObject({
	value: text.nullish(),
	is_primary: flag.nullish(),
	label_id: text.nullish(),
});
const customerReplySchema = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	title: text.nullish(),
	email: text.nullish(),
	mobile: text.nullish(),
	mobile_label_id: text.nullish(),
	phone: text.nullish(),
	phone_label_id: text.nullish(),
	organization: text.nullish(),
	contact_person: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	postcode: text.nullish(),
	country: text.nullish(),
	network: text.nullish(),
	tax_number: text.nullish(),
	tax_class: count.nullish(),
	group_id: text.nullish(),
	referred_by: text.nullish(),
	email_opt_in: flag.nullish(),
	sms_opt_in: flag.nullish(),
	is_gdpr_compliant: flag.nullish(),
	custom_fields: map.nullish(),
	other_emails: z.array(customerContactReply).nullish(),
	other_mobiles: z.array(customerContactReply).nullish(),
	other_phones: z.array(customerContactReply).nullish(),
	created_on: text.nullish(),
});
export interface CustomerReply extends z.infer<typeof customerReplySchema> {}
const customerReply: z.ZodType<CustomerReply> = customerReplySchema;
const assetTicketReply = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	issue: text.nullish(),
	status: text.nullish(),
	created_on: text.nullish(),
});
const assetReplySchema = z.looseObject({
	id: text.nullish(),
	asset_number: text.nullish(),
	name: text.nullish(),
	customer_id: text.nullish(),
	device_id: text.nullish(),
	device_name: text.nullish(),
	manufacturer_name: text.nullish(),
	category_id: text.nullish(),
	category_name: text.nullish(),
	imei: text.nullish(),
	serial: text.nullish(),
	details: map.nullish(),
	custom_fields: map.nullish(),
	latest_ticket: assetTicketReply.nullish(),
	created_date: text.nullish(),
	updated_on: text.nullish(),
});
export interface AssetReply extends z.infer<typeof assetReplySchema> {}
const assetReply: z.ZodType<AssetReply> = assetReplySchema;
const assetPageReply = z.looseObject({
	records: z.array(assetReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const assetDuplicateReply = z.looseObject({
	exists: flag.nullish(),
	asset: assetReply.nullish(),
});
const customerGroupDiscountsReply = z.looseObject({
	repair: count.nullish(),
	unlocking: count.nullish(),
	accessories: count.nullish(),
	trade_in: count.nullish(),
	casual: count.nullish(),
});
const customerGroupReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: count.nullish(),
	discounts: customerGroupDiscountsReply.nullish(),
	payment_terms: text.nullish(),
	tax_class: count.nullish(),
});
const customerGroupPageReply = z.looseObject({
	records: z.array(customerGroupReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const customerGroupLoyaltyReply = z.looseObject({
	enabled: flag.nullish(),
	type: count.nullish(),
	amount: count.nullish(),
	base_amount: count.nullish(),
	per_dollar: count.nullish(),
});
const customerGroupDetailReply = z.looseObject({
	billing_customer_id: text.nullish(),
	loyalty: customerGroupLoyaltyReply.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	type: count.nullish(),
	discounts: customerGroupDiscountsReply.nullish(),
	payment_terms: text.nullish(),
	tax_class: count.nullish(),
});
const loyaltyBalanceReply = z.looseObject({
	balance: count.nullish(),
	is_enabled: flag.nullish(),
});
const storeCreditBalanceReply = z.looseObject({
	balance: text.nullish(),
	is_enabled: flag.nullish(),
});
const invoiceListItemReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	customer_id: text.nullish(),
	customer_name: text.nullish(),
	organization: text.nullish(),
	mobile: text.nullish(),
	customer_group: text.nullish(),
	store_name: text.nullish(),
	ticket_id: text.nullish(),
	ticket_order_id: text.nullish(),
	subtotal: text.nullish(),
	discount: text.nullish(),
	total_tax: text.nullish(),
	total: text.nullish(),
	amount_paid: text.nullish(),
	amount_due: text.nullish(),
	payment_status: text.nullish(),
	payment_count: count.nullish(),
	last_payment_date: text.nullish(),
	order_date: text.nullish(),
	due_date: text.nullish(),
	deleted_date: text.nullish(),
	po_so: text.nullish(),
	is_refunded: flag.nullish(),
	refund_for: count.nullish(),
	is_deposit_invoice: flag.nullish(),
	is_recurring: flag.nullish(),
	subscription_id: text.nullish(),
	transfer_order_id: text.nullish(),
});
export interface InvoiceListItemReply
	extends z.infer<typeof invoiceListItemReplySchema> {}
const invoiceListItemReply: z.ZodType<InvoiceListItemReply> =
	invoiceListItemReplySchema;
const invoiceListItemPageReply = z.looseObject({
	records: z.array(invoiceListItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const invoiceStatsReplySchema = z.looseObject({
	total_sales: count.nullish(),
	total_sales_without_tax: count.nullish(),
	total_invoices: count.nullish(),
	total_tax: count.nullish(),
	total_refunds: count.nullish(),
	total_number_of_refunds: count.nullish(),
	account_receivable: count.nullish(),
	total_account_receivable: count.nullish(),
	total_tips: count.nullish(),
	total_paid_invoices: count.nullish(),
	total_unpaid_invoices: count.nullish(),
	total_partial: count.nullish(),
	total_tax_payable_amount: count.nullish(),
	total_non_tax_payable_amount: count.nullish(),
});
export interface InvoiceStatsReply
	extends z.infer<typeof invoiceStatsReplySchema> {}
const invoiceStatsReply: z.ZodType<InvoiceStatsReply> = invoiceStatsReplySchema;
const invoiceNamedOptionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const invoiceOptionReply = z.looseObject({
	label: text.nullish(),
	value: z.union([text, count]).nullish(),
});
const invoiceMetadataReply = z.looseObject({
	stores: z.array(invoiceNamedOptionReply).nullish(),
	employees: z.array(invoiceNamedOptionReply).nullish(),
	customer_groups: z.array(invoiceNamedOptionReply).nullish(),
	ticket_statuses: z.array(invoiceNamedOptionReply).nullish(),
	bill_payment_networks: z.array(invoiceNamedOptionReply).nullish(),
	bill_payment_providers: z.array(invoiceNamedOptionReply).nullish(),
	subscription_plans: z.array(invoiceOptionReply).nullish(),
	coupon_codes: z.array(text).nullish(),
	payment_statuses: z.array(invoiceOptionReply).nullish(),
	product_types: z.array(invoiceOptionReply).nullish(),
	is_recurring_enabled: flag.nullish(),
});
const invoiceImportCountReply = z.looseObject({ count: count.nullish() });
const invoiceRestoreReply = z.looseObject({
	restored_ids: z.array(text).nullish(),
});
const invoiceCustomerReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	postcode: text.nullish(),
	country: text.nullish(),
});
const invoiceItemReplySchema = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	product_type: count.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	item_code: text.nullish(),
	imei: text.nullish(),
	serials: text.nullish(),
	quantity: count.nullish(),
	price: text.nullish(),
	original_price: text.nullish(),
	line_discount: text.nullish(),
	line_discount_reason: text.nullish(),
	tax_class: count.nullish(),
	tax_class_2: count.nullish(),
	tax: text.nullish(),
	tax_2: text.nullish(),
	tax_inclusive: flag.nullish(),
	warranty: text.nullish(),
	warranty_timeframe: text.nullish(),
	ticket_item_id: text.nullish(),
	is_refunded: flag.nullish(),
	notes: text.nullish(),
});
export interface InvoiceItemReply
	extends z.infer<typeof invoiceItemReplySchema> {}
const invoiceItemReply: z.ZodType<InvoiceItemReply> = invoiceItemReplySchema;
const invoicePaymentReplySchema = z.looseObject({
	id: text.nullish(),
	method: text.nullish(),
	method_id: text.nullish(),
	amount: text.nullish(),
	change: text.nullish(),
	tip: text.nullish(),
	surcharge: text.nullish(),
	reference: text.nullish(),
	card_brand: text.nullish(),
	notes: text.nullish(),
	employee_id: text.nullish(),
	payment_date: text.nullish(),
});
export interface InvoicePaymentReply
	extends z.infer<typeof invoicePaymentReplySchema> {}
const invoicePaymentReply: z.ZodType<InvoicePaymentReply> =
	invoicePaymentReplySchema;
const invoiceReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	customer: invoiceCustomerReply.nullish(),
	employee_id: text.nullish(),
	employee_name: text.nullish(),
	ticket_id: text.nullish(),
	subtotal: text.nullish(),
	discount: text.nullish(),
	discount_reason: text.nullish(),
	total_tax: text.nullish(),
	total: text.nullish(),
	amount_paid: text.nullish(),
	amount_due: text.nullish(),
	payment_status: text.nullish(),
	order_date: text.nullish(),
	due_date: text.nullish(),
	po_so: text.nullish(),
	notes: text.nullish(),
	footer: text.nullish(),
	is_refunded: flag.nullish(),
	refund_for: count.nullish(),
	is_deposit_invoice: flag.nullish(),
	is_recurring: flag.nullish(),
	subscription_id: text.nullish(),
	transfer_order_id: text.nullish(),
	items: z.array(invoiceItemReply).nullish(),
	payments: z.array(invoicePaymentReply).nullish(),
});
export interface InvoiceReply extends z.infer<typeof invoiceReplySchema> {}
const invoiceReply: z.ZodType<InvoiceReply> = invoiceReplySchema;
const subscriptionInvoiceReply = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	total: text.nullish(),
	amount_paid: text.nullish(),
});
const subscriptionReply = z.looseObject({
	id: text.nullish(),
	subscription_number: text.nullish(),
	status: count.nullish(),
	plan_name: text.nullish(),
	created_date: text.nullish(),
	devices: text.nullish(),
	description: z.array(text).nullish(),
	invoices: z.array(subscriptionInvoiceReply).nullish(),
});
const estimateListItemReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	status: count.nullish(),
	status_name: text.nullish(),
	customer_id: text.nullish(),
	customer_name: text.nullish(),
	customer_email: text.nullish(),
	mobile: text.nullish(),
	organization: text.nullish(),
	customer_group: text.nullish(),
	total: text.nullish(),
	created_date: text.nullish(),
	due_date: text.nullish(),
	is_closed: flag.nullish(),
	ticket_id: text.nullish(),
	ticket_order_id: text.nullish(),
	invoice_id: text.nullish(),
	invoice_order_id: text.nullish(),
	lead_id: text.nullish(),
	lead_order_id: text.nullish(),
	item_names: z.array(text).nullish(),
});
export interface EstimateListItemReply
	extends z.infer<typeof estimateListItemReplySchema> {}
const estimateListItemReply: z.ZodType<EstimateListItemReply> =
	estimateListItemReplySchema;
const estimateListItemPageReply = z.looseObject({
	records: z.array(estimateListItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const estimateStatusReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	type: count.nullish(),
});
const estimateItemReplySchema = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	product_type: count.nullish(),
	name: text.nullish(),
	device: text.nullish(),
	quantity: count.nullish(),
	price: text.nullish(),
	original_price: text.nullish(),
	line_discount: text.nullish(),
	line_discount_reason: text.nullish(),
	tax_class: count.nullish(),
	tax_class_2: count.nullish(),
	tax: text.nullish(),
	tax_2: text.nullish(),
	tax_inclusive: flag.nullish(),
	warranty: text.nullish(),
	notes: text.nullish(),
});
export interface EstimateItemReply
	extends z.infer<typeof estimateItemReplySchema> {}
const estimateItemReply: z.ZodType<EstimateItemReply> = estimateItemReplySchema;
const estimateReplySchema = z.looseObject({
	subtotal: text.nullish(),
	discount: text.nullish(),
	discount_reason: text.nullish(),
	total_tax: text.nullish(),
	notes: text.nullish(),
	items: z.array(estimateItemReply).nullish(),
	status: count.nullish(),
	id: text.nullish(),
	ticket_id: text.nullish(),
	mobile: text.nullish(),
	customer_id: text.nullish(),
	order_id: text.nullish(),
	status_name: text.nullish(),
	customer_name: text.nullish(),
	customer_email: text.nullish(),
	organization: text.nullish(),
	customer_group: text.nullish(),
	total: text.nullish(),
	created_date: text.nullish(),
	due_date: text.nullish(),
	is_closed: flag.nullish(),
	ticket_order_id: text.nullish(),
	invoice_id: text.nullish(),
	invoice_order_id: text.nullish(),
	lead_id: text.nullish(),
	lead_order_id: text.nullish(),
});
export interface EstimateReply extends z.infer<typeof estimateReplySchema> {}
const estimateReply: z.ZodType<EstimateReply> = estimateReplySchema;
const inventoryTransferListItemReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	status: text.nullish(),
	direction: text.nullish(),
	from_store_id: text.nullish(),
	from_store_name: text.nullish(),
	to_store_id: text.nullish(),
	to_store_name: text.nullish(),
	transaction_date: text.nullish(),
	shipped_date: text.nullish(),
	tracking_no: text.nullish(),
	shipping_cost: text.nullish(),
	inter_billing_enabled: flag.nullish(),
	item_names: text.nullish(),
});
export interface InventoryTransferListItemReply
	extends z.infer<typeof inventoryTransferListItemReplySchema> {}
const inventoryTransferListItemReply: z.ZodType<InventoryTransferListItemReply> =
	inventoryTransferListItemReplySchema;
const inventoryTransferListItemPageReply = z.looseObject({
	records: z.array(inventoryTransferListItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const inventoryTransferStatsReply = z.looseObject({
	total_products: count.nullish(),
	total_quantity: count.nullish(),
});
const inventoryTransferStatusReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	is_default: flag.nullish(),
});
const inventoryTransferItemReplySchema = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	product_type: count.nullish(),
	name: text.nullish(),
	item_no: text.nullish(),
	sku: text.nullish(),
	barcode: text.nullish(),
	manufacturer_name: text.nullish(),
	device_name: text.nullish(),
	required_qty: count.nullish(),
	shipped_qty: count.nullish(),
	received_qty: count.nullish(),
	remaining_qty: count.nullish(),
	retail_price: text.nullish(),
	original_retail_price: text.nullish(),
	tax: text.nullish(),
	discount: text.nullish(),
	tax_class: count.nullish(),
	tax_inclusive: flag.nullish(),
	is_serialized: flag.nullish(),
	status: text.nullish(),
	notes: text.nullish(),
});
export interface InventoryTransferItemReply
	extends z.infer<typeof inventoryTransferItemReplySchema> {}
const inventoryTransferItemReply: z.ZodType<InventoryTransferItemReply> =
	inventoryTransferItemReplySchema;
const inventoryTransferReplySchema = z.looseObject({
	created_by_name: text.nullish(),
	received_by_name: text.nullish(),
	sender_notes: text.nullish(),
	receiver_notes: text.nullish(),
	items: z.array(inventoryTransferItemReply).nullish(),
	status: text.nullish(),
	id: text.nullish(),
	order_id: text.nullish(),
	direction: text.nullish(),
	from_store_id: text.nullish(),
	from_store_name: text.nullish(),
	to_store_id: text.nullish(),
	to_store_name: text.nullish(),
	transaction_date: text.nullish(),
	shipped_date: text.nullish(),
	tracking_no: text.nullish(),
	shipping_cost: text.nullish(),
	inter_billing_enabled: flag.nullish(),
});
export interface InventoryTransferReply
	extends z.infer<typeof inventoryTransferReplySchema> {}
const inventoryTransferReply: z.ZodType<InventoryTransferReply> =
	inventoryTransferReplySchema;
const salesBreakdownReply = z.looseObject({
	total: text.nullish(),
	cost: text.nullish(),
	tax: text.nullish(),
	discount: text.nullish(),
	quantity: count.nullish(),
	payments: text.nullish(),
});
const salesSummaryReplySchema = z.looseObject({
	store_id: text.nullish(),
	store_name: text.nullish(),
	currency: text.nullish(),
	from_date: text.nullish(),
	to_date: text.nullish(),
	is_cash_basis: flag.nullish(),
	total_sales: text.nullish(),
	sub_total: text.nullish(),
	tax: text.nullish(),
	discount: text.nullish(),
	cost: text.nullish(),
	net_profit: text.nullish(),
	profit_margin_percentage: count.nullish(),
	payments: text.nullish(),
	quantity: count.nullish(),
	average_daily_sales: text.nullish(),
	repairs: salesBreakdownReply.nullish(),
	products: salesBreakdownReply.nullish(),
	parts: salesBreakdownReply.nullish(),
	unlocking: salesBreakdownReply.nullish(),
	trade_ins: salesBreakdownReply.nullish(),
	miscellaneous: salesBreakdownReply.nullish(),
	bundles: salesBreakdownReply.nullish(),
	bill_payments: salesBreakdownReply.nullish(),
	network_fees: salesBreakdownReply.nullish(),
	gift_cards: salesBreakdownReply.nullish(),
	membership_plans: salesBreakdownReply.nullish(),
	protection_plans: text.nullish(),
	protection_plans_cost: text.nullish(),
});
export interface SalesSummaryReply
	extends z.infer<typeof salesSummaryReplySchema> {}
const salesSummaryReply: z.ZodType<SalesSummaryReply> = salesSummaryReplySchema;
const salesInsightReplySchema = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	order_date: text.nullish(),
	status: text.nullish(),
	customer_name: text.nullish(),
	ticket_id: text.nullish(),
	ticket_order_id: text.nullish(),
	total: text.nullish(),
	total_paid: text.nullish(),
	due_amount: text.nullish(),
	tax: text.nullish(),
	discount: text.nullish(),
	total_cost: text.nullish(),
	profit: text.nullish(),
	line_items: count.nullish(),
});
export interface SalesInsightReply
	extends z.infer<typeof salesInsightReplySchema> {}
const salesInsightReply: z.ZodType<SalesInsightReply> = salesInsightReplySchema;
const salesInsightPageReply = z.looseObject({
	records: z.array(salesInsightReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const inventorySummaryItemReplySchema = z.looseObject({
	id: text.nullish(),
	item_no: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	imei: text.nullish(),
	manufacturer_id: text.nullish(),
	category_id: text.nullish(),
	device_names: text.nullish(),
	is_serialized: flag.nullish(),
	serial_count: count.nullish(),
	in_stock: count.nullish(),
	in_purchase_orders: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
});
export interface InventorySummaryItemReply
	extends z.infer<typeof inventorySummaryItemReplySchema> {}
const inventorySummaryItemReply: z.ZodType<InventorySummaryItemReply> =
	inventorySummaryItemReplySchema;
const inventorySummaryItemPageReply = z.looseObject({
	records: z.array(inventorySummaryItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const inventorySummaryStatsReply = z.looseObject({
	total_items: count.nullish(),
	total_cost_value: text.nullish(),
	total_retail_value: text.nullish(),
	products_in_purchase_orders: count.nullish(),
	low_stock_products: count.nullish(),
});
const inventoryAgingItemReplySchema = z.looseObject({
	last_sold_date: text.nullish(),
	days_since_last_sold: count.nullish(),
	imei: text.nullish(),
	name: text.nullish(),
	id: text.nullish(),
	in_stock: count.nullish(),
	cost_price: text.nullish(),
	retail_price: text.nullish(),
	item_no: text.nullish(),
	sku: text.nullish(),
	manufacturer_id: text.nullish(),
	category_id: text.nullish(),
	device_names: text.nullish(),
	is_serialized: flag.nullish(),
	serial_count: count.nullish(),
});
export interface InventoryAgingItemReply
	extends z.infer<typeof inventoryAgingItemReplySchema> {}
const inventoryAgingItemReply: z.ZodType<InventoryAgingItemReply> =
	inventoryAgingItemReplySchema;
const inventoryAgingItemPageReply = z.looseObject({
	records: z.array(inventoryAgingItemReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const inventoryAgingStatsReply = z.looseObject({
	total_items: count.nullish(),
	total_cost_value: text.nullish(),
	total_retail_value: text.nullish(),
	never_sold_items: count.nullish(),
});
const inventoryAdjustmentItemReply = z.looseObject({
	id: text.nullish(),
	product_id: text.nullish(),
	product_name: text.nullish(),
	imei: text.nullish(),
	category_id: text.nullish(),
	manufacturer_id: text.nullish(),
	device_id: text.nullish(),
	quantity: count.nullish(),
	cost_price: text.nullish(),
	type: count.nullish(),
});
const inventoryAdjustmentReply = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	employee_id: text.nullish(),
	employee_name: text.nullish(),
	notes: text.nullish(),
	created_on: text.nullish(),
	items: z.array(inventoryAdjustmentItemReply).nullish(),
});
const inventoryAdjustmentPageReply = z.looseObject({
	records: z.array(inventoryAdjustmentReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const customReportListItemReply = z.looseObject({
	reference: text.nullish(),
	source: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	owner_employee_id: text.nullish(),
	is_owner: flag.nullish(),
});
const customReportColumnReply = z.looseObject({
	key: text.nullish(),
	label: text.nullish(),
	data_type: text.nullish(),
	sortable: flag.nullish(),
});
const customReportTileReply = z.looseObject({
	key: text.nullish(),
	label: text.nullish(),
	data_type: text.nullish(),
});
const customReportPeriodReply = z.looseObject({
	from_date: text.nullish(),
	to_date: text.nullish(),
});
const customReportReplySchema = z.looseObject({
	columns: z.array(customReportColumnReply).nullish(),
	overview_tiles: z.array(customReportTileReply).nullish(),
	date_shortcut: text.nullish(),
	period: customReportPeriodReply.nullish(),
	filters: map.nullish(),
	sort_column: text.nullish(),
	sort_order: text.nullish(),
	reference: text.nullish(),
	source: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	owner_employee_id: text.nullish(),
	is_owner: flag.nullish(),
});
export interface CustomReportReply
	extends z.infer<typeof customReportReplySchema> {}
const customReportReply: z.ZodType<CustomReportReply> = customReportReplySchema;
const customReportResultsReplySchema = z.looseObject({
	reference: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	period: customReportPeriodReply.nullish(),
	columns: z.array(customReportColumnReply).nullish(),
	records: z
		.array(z.record(z.string(), z.union([text, count]).nullable()))
		.nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
export interface CustomReportResultsReply
	extends z.infer<typeof customReportResultsReplySchema> {}
const customReportResultsReply: z.ZodType<CustomReportResultsReply> =
	customReportResultsReplySchema;
const customReportTotalReply = z.looseObject({
	value: z.union([text, count]).nullish(),
	key: text.nullish(),
	label: text.nullish(),
	data_type: text.nullish(),
});
const customReportEmployeeCardReply = z.looseObject({
	employee_id: text.nullish(),
	name: text.nullish(),
	total_sales_incl_tax: text.nullish(),
	sold_qty: count.nullish(),
	profit_after_tax: text.nullish(),
});
const customReportTotalsReply = z.looseObject({
	reference: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	period: customReportPeriodReply.nullish(),
	totals: z.array(customReportTotalReply).nullish(),
	employee_cards: z.array(customReportEmployeeCardReply).nullish(),
});
const callLogCustomerReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const callLogReplySchema = z.looseObject({
	id: text.nullish(),
	created_on: text.nullish(),
	start_time: text.nullish(),
	end_time: text.nullish(),
	duration: text.nullish(),
	direction: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	is_missed_call: flag.nullish(),
	outcome: text.nullish(),
	sentiment: text.nullish(),
	summary: text.nullish(),
	customer: callLogCustomerReply.nullish(),
	lead_id: text.nullish(),
	ticket_id: text.nullish(),
	quote_amount: text.nullish(),
	source: text.nullish(),
});
export interface CallLogReply extends z.infer<typeof callLogReplySchema> {}
const callLogReply: z.ZodType<CallLogReply> = callLogReplySchema;
const callLogPageReply = z.looseObject({
	records: z.array(callLogReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const callLogStatsReply = z.looseObject({
	total_calls: count.nullish(),
	answered_calls: count.nullish(),
	missed_calls: count.nullish(),
	voice_mails: count.nullish(),
	appointment_booked_calls: count.nullish(),
	call_back_calls: count.nullish(),
});
const callLogNoteReply = z.looseObject({
	id: text.nullish(),
	message: text.nullish(),
	author_name: text.nullish(),
	date: text.nullish(),
});
const smsMediaReply = z.looseObject({ type: text.nullish() });
const smsLogReplySchema = z.looseObject({
	id: text.nullish(),
	date_time: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	message: text.nullish(),
	status: text.nullish(),
	direction: text.nullish(),
	queued_time: text.nullish(),
	sent_time: text.nullish(),
	delivered_time: text.nullish(),
	error: text.nullish(),
	credits_used: count.nullish(),
	receiver_name: text.nullish(),
	media: z.array(smsMediaReply).nullish(),
	module: text.nullish(),
	module_id: text.nullish(),
});
export interface SmsLogReply extends z.infer<typeof smsLogReplySchema> {}
const smsLogReply: z.ZodType<SmsLogReply> = smsLogReplySchema;
const smsLogPageReply = z.looseObject({
	records: z.array(smsLogReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const smsUnreadReply = z.looseObject({
	unread_messages: count.nullish(),
	unread_conversations: count.nullish(),
});
const smsConversationReply = z.looseObject({
	id: text.nullish(),
	phone: text.nullish(),
	contact_name: text.nullish(),
	customer_id: text.nullish(),
	status: text.nullish(),
	priority: text.nullish(),
	unread_count: count.nullish(),
	last_message_preview: text.nullish(),
	last_message_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const smsConversationPageReply = z.looseObject({
	records: z.array(smsConversationReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const smsAttachmentReply = z.looseObject({
	type: text.nullish(),
	filename: text.nullish(),
	size: count.nullish(),
});
const smsMessageReply = z.looseObject({
	id: text.nullish(),
	direction: text.nullish(),
	body: text.nullish(),
	created_at: text.nullish(),
	status: text.nullish(),
	attachments: z.array(smsAttachmentReply).nullish(),
});
const smsMessagePageReply = z.looseObject({
	records: z.array(smsMessageReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const employeeRoleReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const employeeStoreReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const employeeReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	status: text.nullish(),
	role: employeeRoleReply.nullish(),
	store: employeeStoreReply.nullish(),
	pay_type: count.nullish(),
	pay_schedule: count.nullish(),
	hour_rate: text.nullish(),
	salary: text.nullish(),
});
const employeePageReply = z.looseObject({
	records: z.array(employeeReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const employeeDetailReplySchema = z.looseObject({
	working_days: text.nullish(),
	method_of_payment: text.nullish(),
	sale_target: count.nullish(),
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	status: text.nullish(),
	role: employeeRoleReply.nullish(),
	store: employeeStoreReply.nullish(),
	pay_type: count.nullish(),
	pay_schedule: count.nullish(),
	hour_rate: text.nullish(),
	salary: text.nullish(),
});
export interface EmployeeDetailReply
	extends z.infer<typeof employeeDetailReplySchema> {}
const employeeDetailReply: z.ZodType<EmployeeDetailReply> =
	employeeDetailReplySchema;
const employeeHourlyRateReply = z.looseObject({
	id: text.nullish(),
	hour_rate: text.nullish(),
	created_on: text.nullish(),
});
const employeeHourlyRatePageReply = z.looseObject({
	records: z.array(employeeHourlyRateReply).nullish(),
	limit: count.nullish(),
	total_records: count.nullish(),
	page: count.nullish(),
	nextPage: count.nullish(),
	prevPage: count.nullish(),
	lastPage: count.nullish(),
});
const statusResultReply = z.looseObject({
	success: flag.nullish(),
	statusString: text.nullish(),
});
const supplierPurchaseOrderReply = z.looseObject({
	id: text.nullish(),
	order_id: text.nullish(),
	date: text.nullish(),
	supplier: text.nullish(),
	created_by: text.nullish(),
	ticket: z
		.looseObject({ id: text.nullish(), order_id: text.nullish() })
		.nullish(),
	payment_status: text.nullish(),
	po_status: text.nullish(),
});
const v1DeviceReply = z.looseObject({
	success: flag.nullish(),
	statusCode: count.nullish(),
	message: text.nullish(),
	data: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				manufacturer_id: text.nullish(),
				company: text.nullish(),
				sort: text.nullish(),
				image: text.nullish(),
				colors: z.array(text).nullish(),
			}),
		)
		.nullish(),
});
const v1TradeInItemResponseDataReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	sku: text.nullish(),
	transaction_id: text.nullish(),
	inv_id: text.nullish(),
	imei: text.nullish(),
	item_id: text.nullish(),
	price: text.nullish(),
	description: text.nullish(),
});
const v1TransactionLogItemReplySchema = z.looseObject({
	date: count.nullish(),
	transaction_datetime: text.nullish(),
	register_name: text.nullish(),
	employee: text.nullish(),
	customer: text.nullish(),
	id: text.nullish(),
	invoice_db_id: text.nullish(),
	type: text.nullish(),
	amount: text.nullish(),
	source: text.nullish(),
	report: text.nullish(),
	payment_method: text.nullish(),
	is_shift_started: flag.nullish(),
	shift_start_notes: text.nullish(),
	opening_balance: text.nullish(),
	start_difference: text.nullish(),
	shift_end_notes: text.nullish(),
	closing_balance: text.nullish(),
	end_difference: text.nullish(),
});
export interface V1TransactionLogItemReply
	extends z.infer<typeof v1TransactionLogItemReplySchema> {}
const v1TransactionLogItemReply: z.ZodType<V1TransactionLogItemReply> =
	v1TransactionLogItemReplySchema;
const v1TransactionLogPaymentMethodTotalReply = z.looseObject({
	name: text.nullish(),
	value: text.nullish(),
});
const v1TransactionLogsDataReply = z.looseObject({
	results: z.array(v1TransactionLogItemReply).nullish(),
	summary: z
		.looseObject({
			combined_total: text.nullish(),
			payment_method_totals: z
				.array(v1TransactionLogPaymentMethodTotalReply)
				.nullish(),
		})
		.nullish(),
	is_shift_started: flag.nullish(),
	shift_register: text.nullish(),
	shift_employee: text.nullish(),
});
const v1CashdrawerAvailableRegisterReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	device: text.nullish(),
	address: text.nullish(),
});
const v1CashdrawerInUseRegisterReply = z.looseObject({
	register_id: text.nullish(),
	name: text.nullish(),
	shift_id: text.nullish(),
	fullname: text.nullish(),
	start_time: text.nullish(),
	device: text.nullish(),
	address: text.nullish(),
	join_status: count.nullish(),
	without_shift_status: count.nullish(),
});
const v1CashdrawerShiftBalanceReply = z.looseObject({
	method_name: text.nullish(),
	method_key: text.nullish(),
	balance: text.nullish(),
	is_accumulative: count.nullish(),
});
const v1CashdrawerDataReplySchema = z.looseObject({
	shift_status: count.nullish(),
	module_status: count.nullish(),
	minimum_register_balance: text.nullish(),
	log_without_shift: count.nullish(),
	shiftalreadystarted: count.nullish(),
	shift_id: text.nullish(),
	is_shift_update: count.nullish(),
	available_registers: z.array(v1CashdrawerAvailableRegisterReply).nullish(),
	inuse_registers: z.array(v1CashdrawerInUseRegisterReply).nullish(),
	assigned_registers: z.array(open).nullish(),
	config: map.nullish(),
	store_name: text.nullish(),
	register_name: text.nullish(),
	user_name: text.nullish(),
	currency_setting: z.array(map).nullish(),
	old_shif_balance: z.array(v1CashdrawerShiftBalanceReply).nullish(),
});
export interface V1CashdrawerDataReply
	extends z.infer<typeof v1CashdrawerDataReplySchema> {}
const v1CashdrawerDataReply: z.ZodType<V1CashdrawerDataReply> =
	v1CashdrawerDataReplySchema;

export const repairdeskEndpointInputSchemas = {
	'purchaseOrders.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, starting at 1.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, at most 1000.'),
		sort_column: z
			.enum([
				'id',
				'order_id',
				'order_date',
				'status',
				'total',
				'amount_paid',
				'due_amount',
				'vendor_name',
				'creator_name',
			])
			.optional()
			.describe('Field to sort by.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		order_id: id.optional().describe('Partial match on the PO number.'),
		status: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'PO status name(s), e.g. Pending, Received. Repeat for several: status[]=Pending&status[]=Received.',
			),
		payment_status: z
			.enum(['paid', 'partial paid', 'unpaid'])
			.optional()
			.describe('Payment status.'),
		supplier: z.number().int().min(1).optional().describe('Supplier ID.'),
		manufacturer: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Manufacturer ID of the ordered items.'),
		product_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on an ordered item name.'),
		product_id: id.optional().describe('Only POs containing this product ID.'),
		order_dates: z
			.array(day)
			.min(1)
			.optional()
			.describe(
				'Order date range: two dates, YYYY-MM-DD, from then to: order_dates[]=2025-10-01&order_dates[]=2025-10-31.',
			),
	}),
	'purchaseOrders.create': z.strictObject({
		supplier_id: id,
		items: z
			.array(purchaseOrderItemInputInput)
			.min(1)
			.max(100)
			.describe('Each product once.'),
		order_date: z
			.string()
			.optional()
			.describe(
				'YYYY-MM-DD or YYYY-MM-DD HH:mm:ss, store time. Defaults to now.',
			),
		due_date: z
			.string()
			.optional()
			.describe(
				"Same format. Defaults to the order date plus the payment terms in Purchase Order settings. Can't be before the order date.",
			),
		status: z
			.string()
			.optional()
			.describe(
				"Waiting (default), Pending, In Progress, In RMA, Cancelled, or one of the business's own statuses (up to 20 characters). Received and Partially Received come from receiving stock (GRN).",
			),
		tax_inclusive: z
			.literal([0, 1])
			.optional()
			.describe(
				"Whether item prices include tax. Defaults to the supplier's purchase order tax setting; otherwise each product's own setting applies to its cost price when no price is sent.",
			),
		shipping: z.number().min(0).optional(),
		discount: z.number().min(0).optional(),
		notes: z
			.string()
			.max(5000)
			.optional()
			.describe('HTML is cleaned before saving.'),
		tracking: z.string().max(255).optional().describe('Up to 255 characters.'),
		shipping_via: z
			.string()
			.max(255)
			.optional()
			.describe('Up to 255 characters.'),
		dest_address: z
			.string()
			.max(255)
			.optional()
			.describe('Delivery address. Up to 255 characters.'),
	}),
	'purchaseOrders.getTotals': z.strictObject({
		order_id: id.optional().describe('Partial match on the PO number.'),
		status: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'PO status name(s), e.g. Pending, Received. Repeat for several: status[]=Pending&status[]=Received.',
			),
		payment_status: z
			.enum(['paid', 'partial paid', 'unpaid'])
			.optional()
			.describe('Payment status.'),
		supplier: z.number().int().min(1).optional().describe('Supplier ID.'),
		manufacturer: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Manufacturer ID of the ordered items.'),
		product_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on an ordered item name.'),
		product_id: id.optional().describe('Only POs containing this product ID.'),
		order_dates: z
			.array(day)
			.min(1)
			.optional()
			.describe(
				'Order date range: two dates, YYYY-MM-DD, from then to: order_dates[]=2025-10-01&order_dates[]=2025-10-31.',
			),
	}),
	'purchaseOrders.listStatuses': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, starting at 1.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, at most 1000.'),
		sort_column: z
			.enum(['status_id', 'status_name', 'color'])
			.optional()
			.describe("Field to sort the business's own statuses by."),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		search: z
			.string()
			.max(100)
			.optional()
			.describe('Partial match on the status name.'),
	}),
	'purchaseOrders.createStatus': z.strictObject({
		status_name: z.string().max(100),
		color: z.string().optional().describe('Hex colour'),
	}),
	'goodsReceived.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number, starting at 1.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, at most 1000.'),
		sort_column: z
			.enum(['grn_id', 'po_id', 'pb_id', 'created_date', 'amount'])
			.optional()
			.describe(
				'Field to sort by: GRN number, PO number, purchase bill number, received date or total.',
			),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		grn_id: id.optional().describe('Partial match on the GRN number.'),
		po_id: id
			.optional()
			.describe('Partial match on the PO number the GRN belongs to.'),
		pb_id: id.optional().describe('Partial match on the purchase bill number.'),
		supplier: z.number().int().min(1).optional().describe('Supplier ID.'),
		grn_created_dates: z
			.array(day)
			.min(1)
			.optional()
			.describe(
				'Received date range: two dates, YYYY-MM-DD, from then to: grn_created_dates[]=2025-10-01&grn_created_dates[]=2025-10-31.',
			),
	}),
	'goodsReceived.getFilters': z.strictObject({}),
	'goodsReceived.export': z.strictObject({
		grn_id: id.optional().describe('Partial match on the GRN number.'),
		po_id: id
			.optional()
			.describe('Partial match on the PO number the GRN belongs to.'),
		pb_id: id.optional().describe('Partial match on the purchase bill number.'),
		supplier: z.number().int().min(1).optional().describe('Supplier ID.'),
		grn_created_dates: z
			.array(day)
			.min(1)
			.optional()
			.describe(
				'Received date range: two dates, YYYY-MM-DD, from then to: grn_created_dates[]=2025-10-01&grn_created_dates[]=2025-10-31.',
			),
		selectedIds: z
			.array(id)
			.min(1)
			.optional()
			.describe('Export only these GRN IDs (up to 1000).'),
	}),
	'tickets.list': z.strictObject({
		sort_column: z
			.enum([
				'id',
				'order_id',
				'created_date',
				'due_date',
				'total',
				'customer_name',
			])
			.optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		order_id: id.optional().describe('Partial match on the ticket number.'),
		customer_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer name.'),
		customer_email: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer email.'),
		customer_mobile: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer mobile.'),
		imei: z
			.string()
			.max(255)
			.optional()
			.describe("Partial match on a line's IMEI."),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe("Partial match on a line's serial."),
		status: z
			.array(z.string().max(100))
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Tickets with a line in one of these statuses: status[]=Waiting&status[]=Repaired.',
			),
		customer_id: id.optional().describe('Customer ID.'),
		from_date: day
			.optional()
			.describe('Created on or after this date, YYYY-MM-DD.'),
		to_date: day
			.optional()
			.describe('Created on or before this date, YYYY-MM-DD.'),
		due_from_date: day.optional().describe('Due on or after this date.'),
		due_to_date: day.optional().describe('Due on or before this date.'),
	}),
	'tickets.listForCustomer': z.strictObject({ customer_id: segment }),
	'tickets.get': z.strictObject({ ticket_id: segment }),
	'tickets.getLinkedRecords': z.strictObject({ ticket_id: segment }),
	'tickets.listNotes': z.strictObject({ ticket_id: segment }),
	'tickets.listMessages': z.strictObject({ ticket_id: segment }),
	'tickets.setStatus': z.strictObject({
		ticket_id: segment,
		status: z
			.string()
			.max(100)
			.describe("One of the business's ticket statuses."),
		item_ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Lines of this ticket to move to the status.'),
	}),
	'tickets.listTimeLogs': z.strictObject({
		ticket_id: segment,
		item_id: segment,
	}),
	'tickets.logTime': z
		.strictObject({
			ticket_id: segment,
			item_id: segment,
			hours: z.number().int().min(0).max(24).optional(),
			minutes: z.number().int().min(0).max(59).optional(),
			seconds: z.number().int().min(0).max(59).optional(),
		})
		.refine(
			({ hours, minutes, seconds }) =>
				[hours, minutes, seconds].some((part) => part),
			'Give hours, minutes or seconds',
		),
	'tickets.deleteTimeLog': z.strictObject({
		ticket_id: segment,
		item_id: segment,
		time_log_id: segment,
	}),
	'tickets.startTimer': z.strictObject({
		ticket_id: segment,
		item_id: segment,
	}),
	'tickets.stopTimer': z.strictObject({ ticket_id: segment, item_id: segment }),
	'tickets.listMessageTemplates': z.strictObject({}),
	'tickets.deleteItem': z.strictObject({
		ticket_id: segment,
		item_id: segment,
	}),
	'tickets.claimPartWarranty': z.strictObject({
		ticket_id: segment,
		item_id: segment,
		part_id: segment,
		rma_part: z.number().optional(),
		claim_status: z.string().optional(),
		reason: z.string().optional(),
		vendor: z.number().optional(),
		rma_status: z.string().optional(),
		price: z.number().optional(),
		tax: z.number().optional(),
	}),
	'tickets.markMessagesRead': z.strictObject({ ticket_id: segment }),
	'tickets.deleteNote': z.strictObject({
		ticket_id: segment,
		note_id: segment,
	}),
	'products.list': z.strictObject({
		sort_column: z
			.enum([
				'name',
				'item_no',
				'sku',
				'in_stock',
				'cost_price',
				'retail_price',
				'stock_warning',
				'reorder_level',
			])
			.optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches name, item number, SKU or serial.'),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the item number.'),
		name: z.string().max(255).optional().describe('Partial match on the name.'),
		sku: z.string().max(255).optional().describe('Partial match on the SKU.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on a serial.'),
		manufacturer: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Manufacturer IDs: manufacturer[]=1&manufacturer[]=2.'),
		device: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Device IDs: device[]=1&device[]=2.'),
		hide_out_of_stock: z
			.literal([0, 1])
			.optional()
			.describe('1 hides products out of stock.'),
		has_variants: z
			.literal([0, 1])
			.optional()
			.describe('1 lists only products with variants.'),
		deleted: z
			.literal([0, 1])
			.optional()
			.describe('1 lists the products deleted from this store instead.'),
	}),
	'products.getTotals': z.strictObject({
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches name, item number, SKU or serial.'),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the item number.'),
		name: z.string().max(255).optional().describe('Partial match on the name.'),
		sku: z.string().max(255).optional().describe('Partial match on the SKU.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on a serial.'),
		manufacturer: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Manufacturer IDs: manufacturer[]=1&manufacturer[]=2.'),
		device: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Device IDs: device[]=1&device[]=2.'),
		hide_out_of_stock: z
			.literal([0, 1])
			.optional()
			.describe('1 hides products out of stock.'),
		has_variants: z
			.literal([0, 1])
			.optional()
			.describe('1 lists only products with variants.'),
		deleted: z
			.literal([0, 1])
			.optional()
			.describe('1 lists the products deleted from this store instead.'),
	}),
	'products.search': z.strictObject({
		customer_group_id: id.optional(),
		device_id: id.optional(),
		term: z.string().optional(),
		prod_types: z.string().optional(),
		is_part: z.number().optional(),
		sortDevice: z.number().optional(),
		onlyMatchSku: z.number().optional(),
		hideOutOfStock: z.number().optional(),
		product_id: id.optional(),
		isBaseProduct: z.number().optional(),
		hideSerialized: z.string().optional(),
	}),
	'products.get': z.strictObject({ product_id: segment }),
	'products.delete': z.strictObject({
		product_id: segment,
		all_stores: z
			.literal([0, 1])
			.optional()
			.describe('1 deletes the product from every store, not just this one.'),
	}),
	'products.listImages': z.strictObject({ product_id: segment }),
	'products.getHistory': z.strictObject({ product_id: segment }),
	'products.getStock': z.strictObject({ product_id: segment }),
	'products.getStockInStores': z.strictObject({ product_id: segment }),
	'products.getValuation': z.strictObject({ product_id: segment }),
	'serials.list': z.strictObject({
		product_id: segment,
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the serial.'),
		status: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Serial statuses (see the serial metadata): status[]=1&status[]=0.',
			),
		supplier_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Supplier IDs: supplier_id[]=1&supplier_id[]=2.'),
	}),
	'serials.add': z.strictObject({
		product_id: segment,
		notes: z.string().optional(),
		warranty: z.string().optional(),
		warranty_timeframe: z.number().optional(),
		network: z.string().optional(),
		color: z.string().optional(),
		cost_price: z.number().optional(),
		retail_price: z.number().optional(),
		vendor_id: id,
		serials: z.array(z.string()),
		size: z.string().optional(),
		cond: z.string().optional(),
		auto_end_value: z.number().nullable().optional(),
		format_type: z.number(),
		inv_custom_fields: map.optional(),
		parent_product_id: id.optional(),
	}),
	'serials.getFilters': z.strictObject({ product_id: segment }),
	'serials.deleteMany': z.strictObject({
		product_id: segment,
		ids: z.array(id).min(1).max(100),
	}),
	'serials.resetSold': z.strictObject({
		product_id: segment,
		ids: z.array(id).min(1).max(100),
	}),
	'serials.setRetailPrice': z.strictObject({
		product_id: segment,
		retail_price: z.number().min(0),
	}),
	'serials.delete': z.strictObject({ product_id: segment, serial_id: segment }),
	'serials.setField': z.strictObject({
		product_id: segment,
		serial_id: segment,
		field: z.enum([
			'vendor_id',
			'cost_price',
			'refurb_cost',
			'retail_price',
			'is_mark_faulty',
			'size',
			'color',
			'cond',
			'network',
			'warranty',
			'warranty_timeframe',
			'notes',
		]),
		value: z.union([z.string(), z.number()]),
	}),
	'serials.getHistory': z.strictObject({
		product_id: segment,
		serial_id: segment,
	}),
	'serials.returnLost': z.strictObject({
		product_id: segment,
		serial_id: segment,
	}),
	'products.listSupplierSkus': z.strictObject({ product_id: segment }),
	'products.restore': z.strictObject({ ids: z.array(id).min(1).max(100) }),
	'products.setField': z.strictObject({
		product_id: segment,
		model: z.enum(['inventory', 'inv_idx']),
		field: z.enum([
			'name',
			'description',
			'upc',
			'upc_code',
			'condition',
			'warranty',
			'warranty_timeframe',
			'taxable',
			'notes',
			'on_pos',
			'on_widget',
			'on_customer_portal',
			'is_barcode',
			'delivery_time',
			'sort',
			'flag_note',
			'vendor_sku',
			'location',
			'is_pinned',
			'type',
			'manufacturer',
			'vendor',
			'stock_warning',
			'reorder_level',
			'retail_price',
			'retail_margin',
			'cost_price',
			'sale_price',
			'refurb_cost',
			'online_price',
			'minimum_price',
			'is_tax',
			'tax_inclusive',
			'commission_percentage',
			'commission_amount',
			'is_line_commission',
			'manage_inventory',
			'device_location',
			'mark_as_upsell',
			'average_job_time',
		]),
		value: z
			.union([z.string(), z.number()])
			.nullable()
			.describe('null clears stock_warning or reorder_level (no trigger).'),
	}),
	'products.adjustStock': z.strictObject({
		product_id: segment,
		serialIds: z.array(id).max(100).optional(),
		type: z.number().describe('1 increase, 2 decrease, 3 revaluation.'),
		quantity: z.number().int().min(-1000000).max(1000000),
		in_stock: z.number().min(-1000000).max(1000000),
		cost_price: z.number().min(0).max(99999999.99),
		notes: z.string().nullable().optional(),
		created_on: day,
		source: z.string().optional(),
		adj_order_id: id.optional(),
	}),
	'tradeIns.list': z.strictObject({
		sort_column: z
			.enum(['id', 'name', 'retail_price', 'cost_price', 'last_status_update'])
			.optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the item number.'),
		name: z.string().max(255).optional().describe('Partial match on the name.'),
		transaction_id: id.optional().describe('The trade-in transaction ID.'),
		serial_no: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the serial.'),
		imei: z.string().max(255).optional().describe('Partial match on the IMEI.'),
		sku: z.string().max(255).optional().describe('Partial match on the SKU.'),
		size: z.string().max(255).optional(),
		color: z.string().max(255).optional(),
		network: z.string().max(255).optional(),
		condition_on_purchase: z.string().max(255).optional(),
		condition_on_sale: z.string().max(255).optional(),
		status: z
			.string()
			.max(255)
			.optional()
			.describe('A trade-in status name (see the trade-in metadata).'),
		manufacturer: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Manufacturer IDs: manufacturer[]=1&manufacturer[]=2.'),
		device: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Device IDs: device[]=1&device[]=2.'),
		employee: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Employee IDs who took the trade-in in.'),
		seller: z.number().int().optional().describe('Customer ID of the seller.'),
		buyer: z.number().int().optional().describe('Customer ID of the buyer.'),
		from_date: day.optional().describe('Purchased on or after (YYYY-MM-DD).'),
		to_date: day.optional().describe('Purchased on or before (YYYY-MM-DD).'),
		last_status_update_from: day
			.optional()
			.describe('Status last changed on or after (YYYY-MM-DD).'),
		last_status_update_to: day
			.optional()
			.describe('Status last changed on or before (YYYY-MM-DD).'),
		additional_fields: z
			.string()
			.max(255)
			.optional()
			.describe('Matches a custom field value.'),
		hide_sold: z.literal([0, 1]).optional().describe('1 hides sold trade-ins.'),
	}),
	'tradeIns.getTotals': z.strictObject({
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the item number.'),
		name: z.string().max(255).optional().describe('Partial match on the name.'),
		transaction_id: id.optional().describe('The trade-in transaction ID.'),
		serial_no: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the serial.'),
		imei: z.string().max(255).optional().describe('Partial match on the IMEI.'),
		sku: z.string().max(255).optional().describe('Partial match on the SKU.'),
		size: z.string().max(255).optional(),
		color: z.string().max(255).optional(),
		network: z.string().max(255).optional(),
		condition_on_purchase: z.string().max(255).optional(),
		condition_on_sale: z.string().max(255).optional(),
		status: z
			.string()
			.max(255)
			.optional()
			.describe('A trade-in status name (see the trade-in metadata).'),
		manufacturer: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Manufacturer IDs: manufacturer[]=1&manufacturer[]=2.'),
		device: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Device IDs: device[]=1&device[]=2.'),
		employee: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Employee IDs who took the trade-in in.'),
		seller: z.number().int().optional().describe('Customer ID of the seller.'),
		buyer: z.number().int().optional().describe('Customer ID of the buyer.'),
		from_date: day.optional().describe('Purchased on or after (YYYY-MM-DD).'),
		to_date: day.optional().describe('Purchased on or before (YYYY-MM-DD).'),
		last_status_update_from: day
			.optional()
			.describe('Status last changed on or after (YYYY-MM-DD).'),
		last_status_update_to: day
			.optional()
			.describe('Status last changed on or before (YYYY-MM-DD).'),
		additional_fields: z
			.string()
			.max(255)
			.optional()
			.describe('Matches a custom field value.'),
		hide_sold: z.literal([0, 1]).optional().describe('1 hides sold trade-ins.'),
	}),
	'tradeIns.getFilters': z.strictObject({}),
	'tradeIns.resetSoldMany': z.strictObject({
		ids: z.array(id).min(1).max(100),
	}),
	'tradeIns.listStatuses': z.strictObject({
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_column: z.string().optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		search: z.string().optional(),
	}),
	'tradeIns.createStatus': z.strictObject({
		ss_name: z.string(),
		ss_color: z.string().optional(),
	}),
	'tradeIns.updateStatus': z
		.strictObject({
			status_id: segment,
			is_active: z.number().optional(),
			ss_name: z.string().optional(),
			ss_color: z.string().optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'tradeIns.deleteStatus': z.strictObject({ status_id: segment }),
	'tradeIns.delete': z.strictObject({ trade_in_id: segment }),
	'tradeIns.markInStock': z.strictObject({ trade_in_id: segment }),
	'tradeIns.resetSold': z.strictObject({ trade_in_id: segment }),
	'tradeIns.setStatus': z.strictObject({
		trade_in_id: segment,
		sale_status: z.string().max(255).describe('A trade-in status name.'),
	}),
	'tradeIns.checkSerial': z.strictObject({
		trade_in_id: segment,
		type: z.enum(['imei', 'serial']),
		value: z.string().max(255),
	}),
	'specialOrders.list': z.strictObject({
		sort_column: z.enum(['id', 'name', 'status']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		item_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the item name.'),
		item_id: id.optional().describe('The item number.'),
		supplier: z.number().int().optional().describe('Supplier ID.'),
		tracking_id: id.optional().describe('Partial match on the tracking ID.'),
		with_po: z
			.literal([0, 1])
			.optional()
			.describe('1 lists only items on a purchase order.'),
		with_estimate: z
			.literal([0, 1])
			.optional()
			.describe('1 lists only items on an estimate.'),
		order_date: day.optional().describe('Ordered on (YYYY-MM-DD).'),
		status: z
			.number()
			.optional()
			.describe(
				'Status (see the special-order metadata). Archived items are listed only when asked for.',
			),
		type: z.number().int().optional().describe('Special-order type.'),
	}),
	'specialOrders.getFilters': z.strictObject({}),
	'specialOrders.archiveMany': z.strictObject({
		ids: z.array(id).min(1).max(100),
	}),
	'specialOrders.archive': z.strictObject({ special_order_id: segment }),
	'specialOrders.markReceived': z.strictObject({
		special_order_id: segment,
		receive_date: day.describe('Received on (YYYY-MM-DD).'),
	}),
	'specialOrders.delete': z.strictObject({ special_order_id: segment }),
	'variantAttributes.list': z.strictObject({}),
	'variantAttributes.create': z.strictObject({
		attribute_name: z.string(),
		attribute_values: z.array(z.string()),
	}),
	'variantAttributes.replace': z.strictObject({
		attribute_id: segment,
		attribute_name: z.string(),
		attribute_values: z.array(z.string()),
	}),
	'variantAttributes.delete': z.strictObject({ attribute_id: segment }),
	'variantAttributes.checkUse': z.strictObject({
		attribute_id: segment,
		value: z.string().max(255),
	}),
	'variants.list': z.strictObject({
		product_id: segment,
		sort_column: z.enum(['id', 'item_no']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Matches item number, name, SKU or an attribute name or value.',
			),
		suppliers: z
			.array(z.number().int())
			.max(50)
			.min(1)
			.optional()
			.describe('Supplier IDs: suppliers[]=1&suppliers[]=2.'),
	}),
	'variants.create': z.strictObject({
		product_id: segment,
		upc: z.string().optional(),
		upc_code: z.string().optional(),
		in_stock: z.number(),
		cost_price: z.number(),
		retail_price: z.number(),
		attributes: z.array(variantAttributeInput),
		retail_margin: z.number(),
		stock_warning: z.number().optional(),
		reorder_level: z.number().nullable().optional(),
	}),
	'variants.getFilters': z.strictObject({ product_id: segment }),
	'variants.getAveragePrices': z.strictObject({ product_id: segment }),
	'variants.createMany': z.strictObject({
		product_id: segment,
		variants: z.array(createVariantInput).min(1).max(50),
	}),
	'variants.moveSerials': z.strictObject({
		product_id: segment,
		serials: z.array(mapSerialToVariantInput).min(1).max(100),
	}),
	'variants.update': z.strictObject({
		product_id: segment,
		variant_id: segment,
		warranty: z.string().optional(),
		warranty_timeframe: z.number().optional(),
		device_location: z.string().optional(),
		name: z.string().optional(),
		in_stock: z.number(),
		cost_price: z.number(),
		retail_price: z.number(),
		attributes: z.array(varaintAttributeInput).min(1).optional(),
		retail_margin: z.number(),
		online_price: z.number(),
		sale_price: z.number(),
		minimum_price: z.number(),
	}),
	'services.list': z.strictObject({
		sort_column: z.enum(['name', 'item_no']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches name, item number or SKU.'),
		category: z.number().int().optional().describe('Repair category ID.'),
		manufacturer: z.number().int().optional().describe('Manufacturer ID.'),
		device: z.number().int().optional().describe('Device ID.'),
	}),
	'services.create': z.strictObject({
		name: z.string().max(255).describe("Can't be blank."),
		description: z.string().max(5000).optional(),
		is_multiple_devices: z
			.literal([0, 1])
			.optional()
			.describe(
				"1: one service offered for several models, listed in devices. 0 (default): a service for one model. Can't change on update.",
			),
		on_pos: z
			.literal([0, 1])
			.optional()
			.describe('Shown on POS. Defaults to 0.'),
		on_widget: z
			.literal([0, 1])
			.optional()
			.describe('Shown on the booking widget. Defaults to 0.'),
		devices: z
			.array(serviceSaveDeviceInputInput)
			.min(1)
			.max(100)
			.describe(
				'One entry, without id, for a one-model service; one entry per model for a multi-device service. Each device can be in the list once.',
			),
		suggestive_item_ids: z
			.array(id)
			.max(50)
			.optional()
			.describe(
				'Accessories (available in the store) suggested at POS with this service. On update, left out keeps the current ones.',
			),
	}),
	'services.findForDevice': z.strictObject({
		device_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Device IDs: device_id[]=1&device_id[]=2.'),
		manufacturer_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Manufacturer IDs: manufacturer_id[]=1&manufacturer_id[]=2.'),
		category_id: id.optional().describe('Repair category ID.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the service name.'),
		customer_group_id: id
			.optional()
			.describe('Customer group ID, for its prices.'),
		hide_bundles: z
			.literal([0, 1])
			.optional()
			.describe('1 leaves out repair bundles.'),
		service_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Service IDs to include: service_id[]=1&service_id[]=2.'),
	}),
	'services.get': z.strictObject({ service_id: segment }),
	'services.replace': z.strictObject({
		service_id: segment,
		name: z.string().max(255).describe("Can't be blank."),
		description: z.string().max(5000).optional(),
		is_multiple_devices: z
			.literal([0, 1])
			.optional()
			.describe(
				"1: one service offered for several models, listed in devices. 0 (default): a service for one model. Can't change on update.",
			),
		on_pos: z
			.literal([0, 1])
			.optional()
			.describe('Shown on POS. Defaults to 0.'),
		on_widget: z
			.literal([0, 1])
			.optional()
			.describe('Shown on the booking widget. Defaults to 0.'),
		devices: z
			.array(serviceSaveDeviceInputInput)
			.min(1)
			.max(100)
			.describe(
				'One entry, without id, for a one-model service; one entry per model for a multi-device service. Each device can be in the list once.',
			),
		suggestive_item_ids: z
			.array(id)
			.max(50)
			.optional()
			.describe(
				'Accessories (available in the store) suggested at POS with this service. On update, left out keeps the current ones.',
			),
	}),
	'services.addDevice': z.strictObject({
		service_id: segment,
		retail_price: z
			.number()
			.min(0)
			.max(99999999.99)
			.optional()
			.describe('Retail price of the service for this device.'),
		tax_class: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Tax class id of the business.'),
		warranty: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Warranty length, in warranty_timeframe units.'),
		warranty_timeframe: z
			.literal([0, 1, 2, 3])
			.optional()
			.describe('0 no warranty, 1 days, 2 months, 3 years.'),
		deviceId: id,
	}),
	'services.setParts': z.strictObject({
		service_id: segment,
		part_ids: z.array(id).max(100),
	}),
	'devices.listParts': z.strictObject({
		device_id: segment,
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the part name.'),
		service_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Repair service IDs whose bundled parts to return: service_id[]=1&service_id[]=2.',
			),
		customer_group_id: id
			.optional()
			.describe('Customer group ID, for its prices.'),
	}),
	'tickets.listBundles': z.strictObject({
		ticket_id: segment,
		item_id: segment,
	}),
	'customers.list': z.strictObject({
		sort_column: z
			.enum(['id', 'first_name', 'email', 'phone', 'organization'])
			.optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches name, email, phone or organisation.'),
		full_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the full name.'),
		email: z.string().max(255).optional(),
		mobile: z.string().max(255).optional(),
		cus_group_id: id.optional().describe('Customer group ID.'),
		organization: z.string().max(255).optional(),
		from_date: day.optional().describe('Created on or after (YYYY-MM-DD).'),
		to_date: day.optional().describe('Created on or before (YYYY-MM-DD).'),
	}),
	'customers.create': z
		.strictObject({
			network: z.string().max(100).optional(),
			cus_group_id: id.optional(),
			tax_class: z.number().optional(),
			first_name: z.string().max(50).optional(),
			last_name: z.string().max(50).optional(),
			email: z.string().max(225).optional(),
			mobile: z.string().max(100).optional(),
			mobile_label_id: id.nullable().optional(),
			phone: z.string().max(100).optional(),
			phone_label_id: id.nullable().optional(),
			other_emails: z.array(valueInput).optional(),
			other_mobiles: z.array(valueInput).optional(),
			other_phones: z.array(valueInput).optional(),
			refered_by: z.string().max(255).optional(),
			address1: z.string().max(255).optional(),
			address2: z.string().max(255).optional(),
			postcode: z.string().max(20).optional(),
			city: z.string().max(50).optional(),
			state: z.string().max(50).optional(),
			country: z.string().max(30).optional(),
			contact_person: z.string().max(50).optional(),
			is_qbo: z.number().optional(),
			is_xero: z.number().optional(),
			enable_loyalty: z.number().optional(),
			customer_custom_fields: map.optional(),
			orgonization: z.string().max(100).optional(),
			driving_licence: z.string().max(50).optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 0,
			'Give at least a name, email or phone',
		),
	'customers.search': z.strictObject({ term: z.string().max(255) }),
	'customers.findByEmail': z.strictObject({ email: z.string().max(255) }),
	'customers.findByPhone': z.strictObject({
		number: z.string().max(255).describe('Must contain at least one digit.'),
	}),
	'customers.get': z.strictObject({ customer_id: segment }),
	'customers.update': z
		.strictObject({
			customer_id: segment,
			marketing_call_consent: z.literal([0, 1]).optional(),
			network: z.string().max(100).optional(),
			cus_group_id: id.optional(),
			tax_class: z.number().optional(),
			first_name: z.string().max(50).optional(),
			last_name: z.string().max(50).optional(),
			email: z.string().max(225).optional(),
			mobile: z.string().max(100).optional(),
			mobile_label_id: id.nullable().optional(),
			phone: z.string().max(100).optional(),
			phone_label_id: id.nullable().optional(),
			other_emails: z.array(valueInput).optional(),
			other_mobiles: z.array(valueInput).optional(),
			other_phones: z.array(valueInput).optional(),
			refered_by: z.string().max(255).optional(),
			address1: z.string().max(255).optional(),
			address2: z.string().max(255).optional(),
			postcode: z.string().max(20).optional(),
			city: z.string().max(50).optional(),
			state: z.string().max(50).optional(),
			country: z.string().max(30).optional(),
			contact_person: z.string().max(50).optional(),
			is_qbo: z.number().optional(),
			is_xero: z.number().optional(),
			gdpr_complianced: z.number().optional(),
			email_opt_in: z.number().optional(),
			sms_opt_in: z.number().optional(),
			enable_loyalty: z.number().optional(),
			customer_custom_fields: map.optional(),
			orgonization: z.string().max(100).optional(),
			driving_licence: z.string().max(50).optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'customers.delete': z.strictObject({ customer_id: segment }),
	'customers.listAssets': z.strictObject({
		customer_id: segment,
		pagesize: z.number().optional().describe('Rows per page, at most 100.'),
		page: z.number().int().min(1).optional(),
		sort_column: z.string().optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'assets.create': z.strictObject({
		customer_id: segment,
		imei: z.string().optional(),
		serial: z.string().optional(),
		device_id: id.optional(),
		asset_name: z.string(),
		default_data: map.optional(),
		additional_data: map.optional(),
		cat_id: id.optional(),
		asset_number: z.string().optional(),
	}),
	'customers.findAsset': z.strictObject({
		customer_id: segment,
		imei: z.string().max(255).optional(),
		serial: z.string().max(255).optional(),
		exclude_asset_id: id.optional(),
	}),
	'assets.get': z.strictObject({ asset_id: segment }),
	'assets.update': z.strictObject({
		asset_id: segment,
		imei: z.string().optional(),
		serial: z.string().optional(),
		device_id: id.optional(),
		customer_id: id.optional(),
		asset_name: z.string(),
		default_data: map.optional(),
		additional_data: map.optional(),
		cat_id: id.optional(),
		asset_number: z.string().optional(),
	}),
	'customers.listGroups': z.strictObject({
		name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the group name.'),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_column: z.string().optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'customers.getGroup': z.strictObject({ group_id: segment }),
	'customers.getLoyalty': z.strictObject({ customer_id: segment }),
	'customers.adjustLoyalty': z.strictObject({
		customer_id: segment,
		type: z.literal([1, 7]).describe('1 adds the points, 7 removes them.'),
		amount: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.describe('Whole points, more than 0.'),
		description: z.string().max(255).optional(),
	}),
	'customers.getStoreCredit': z.strictObject({ customer_id: segment }),
	'customers.adjustStoreCredit': z.strictObject({
		customer_id: segment,
		type: z.literal([6, 7]).describe('6 adds the credit, 7 removes it.'),
		amount: z
			.number()
			.min(1)
			.max(1000000)
			.describe('Whole currency units, more than 0.'),
		description: z.string().max(255).optional(),
	}),
	'invoices.list': z.strictObject({
		sort_column: z.enum(['id', 'order_id', 'total', 'deleted_date']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		order_id: id.optional().describe('Partial match on the order id.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches order id, customer, item names and more.'),
		customer_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer name.'),
		customer_email: z.string().max(255).optional(),
		mobile: z.string().max(255).optional().describe('Customer mobile.'),
		organization: z
			.string()
			.max(255)
			.optional()
			.describe('Customer organisation.'),
		invoice_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Order date range, YYYY-MM-DD, from then to: invoice_dates[]=2025-10-01&invoice_dates[]=2025-10-31.',
			),
		date_preset: z
			.enum(['today', 'yesterday', 'seven', 'this', 'last', 'year'])
			.optional()
			.describe('Order date preset; ignored when invoice_dates is given.'),
		payment_status: z
			.array(z.literal([0, 1, 2, 3, 4]))
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Payment status: 0 paid, 1 unpaid, 2 partial, 3 overpaid, 4 refunded.',
			),
		customer_group_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Customer group ids.'),
		employee_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Ids of the employees who created the invoices.'),
		has_ticket: z
			.literal([0, 1])
			.optional()
			.describe('1 lists invoices with a ticket, 0 those without.'),
		subscription_id: id.optional().describe('Id of the subscription.'),
		is_deposit_invoice: z
			.literal([0, 1])
			.optional()
			.describe('1 lists deposit invoices only.'),
		is_unsaved: z
			.literal([0, 1])
			.optional()
			.describe('1 lists unsaved (draft) invoices instead of saved ones.'),
	}),
	'invoices.listDeleted': z.strictObject({
		deleted_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Deletion date range, YYYY-MM-DD, from then to: deleted_dates[]=2025-10-01&deleted_dates[]=2025-10-31.',
			),
		sort_column: z.enum(['id', 'order_id', 'total', 'deleted_date']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		order_id: id.optional().describe('Partial match on the order id.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches order id, customer, item names and more.'),
		customer_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer name.'),
		customer_email: z.string().max(255).optional(),
		mobile: z.string().max(255).optional().describe('Customer mobile.'),
		organization: z
			.string()
			.max(255)
			.optional()
			.describe('Customer organisation.'),
		invoice_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Order date range, YYYY-MM-DD, from then to: invoice_dates[]=2025-10-01&invoice_dates[]=2025-10-31.',
			),
		date_preset: z
			.enum(['today', 'yesterday', 'seven', 'this', 'last', 'year'])
			.optional()
			.describe('Order date preset; ignored when invoice_dates is given.'),
		payment_status: z
			.array(z.literal([0, 1, 2, 3, 4]))
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Payment status: 0 paid, 1 unpaid, 2 partial, 3 overpaid, 4 refunded.',
			),
		customer_group_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Customer group ids.'),
		employee_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Ids of the employees who created the invoices.'),
		has_ticket: z
			.literal([0, 1])
			.optional()
			.describe('1 lists invoices with a ticket, 0 those without.'),
		subscription_id: id.optional().describe('Id of the subscription.'),
		is_deposit_invoice: z
			.literal([0, 1])
			.optional()
			.describe('1 lists deposit invoices only.'),
		is_unsaved: z
			.literal([0, 1])
			.optional()
			.describe('1 lists unsaved (draft) invoices instead of saved ones.'),
	}),
	'invoices.getTotals': z.strictObject({
		order_id: id.optional().describe('Partial match on the order id.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Matches order id, customer, item names and more.'),
		customer_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer name.'),
		customer_email: z.string().max(255).optional(),
		mobile: z.string().max(255).optional().describe('Customer mobile.'),
		organization: z
			.string()
			.max(255)
			.optional()
			.describe('Customer organisation.'),
		invoice_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Order date range, YYYY-MM-DD, from then to: invoice_dates[]=2025-10-01&invoice_dates[]=2025-10-31.',
			),
		date_preset: z
			.enum(['today', 'yesterday', 'seven', 'this', 'last', 'year'])
			.optional()
			.describe('Order date preset; ignored when invoice_dates is given.'),
		payment_status: z
			.array(z.literal([0, 1, 2, 3, 4]))
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Payment status: 0 paid, 1 unpaid, 2 partial, 3 overpaid, 4 refunded.',
			),
		customer_group_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Customer group ids.'),
		employee_id: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Ids of the employees who created the invoices.'),
		has_ticket: z
			.literal([0, 1])
			.optional()
			.describe('1 lists invoices with a ticket, 0 those without.'),
		subscription_id: id.optional().describe('Id of the subscription.'),
		is_deposit_invoice: z
			.literal([0, 1])
			.optional()
			.describe('1 lists deposit invoices only.'),
		is_unsaved: z
			.literal([0, 1])
			.optional()
			.describe('1 lists unsaved (draft) invoices instead of saved ones.'),
	}),
	'invoices.getFilters': z.strictObject({}),
	'invoices.countImported': z.strictObject({
		order_ids: z.array(id).min(1).max(500),
	}),
	'invoices.restoreMany': z.strictObject({ ids: z.array(id).min(1).max(100) }),
	'invoices.get': z.strictObject({ invoice_id: segment }),
	'invoices.restore': z.strictObject({ invoice_id: segment }),
	'subscriptions.get': z.strictObject({ subscription_id: segment }),
	'estimates.list': z.strictObject({
		sort_column: z.enum(['order_id', 'created_date', 'total']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		order_id: id.optional().describe('Partial match on the estimate id.'),
		customer_name: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the customer name.'),
		customer_email: z.string().max(255).optional(),
		mobile: z
			.string()
			.max(255)
			.optional()
			.describe('Customer mobile, phone or extra contact number.'),
		organization: z
			.string()
			.max(255)
			.optional()
			.describe('Customer organisation.'),
		customer_group_id: id.optional().describe('Customer group id.'),
		ticket_order_id: id.optional().describe('Partial match on the ticket id.'),
		item_name: z
			.string()
			.max(255)
			.optional()
			.describe("Partial match on a line's name."),
		status: z
			.array(z.number().int().min(0))
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Status types (see GET .../estimates/statuses): status[]=0&status[]=1.',
			),
		created_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Creation date range, YYYY-MM-DD, from then to: created_dates[]=2025-10-01&created_dates[]=2025-10-31.',
			),
	}),
	'estimates.listStatuses': z.strictObject({}),
	'estimates.get': z.strictObject({ estimate_id: segment }),
	'transfers.list': z.strictObject({
		sort_column: z.enum(['id', 'order_id', 'date']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		order_id: id.optional().describe('Partial match on the transfer id.'),
		status: z
			.string()
			.max(20)
			.optional()
			.describe(
				'Status name (see GET .../inventory-transfers/statuses), exact match.',
			),
		direction: z
			.enum(['in', 'out'])
			.optional()
			.describe(
				"out: sent by the user's store; in: received by it. Both when omitted.",
			),
		transaction_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Transaction date range, YYYY-MM-DD, from then to, at most 366 days: transaction_dates[]=2025-10-01&transaction_dates[]=2025-10-31.',
			),
	}),
	'transfers.getTotals': z.strictObject({
		order_id: id.optional().describe('Partial match on the transfer id.'),
		status: z
			.string()
			.max(20)
			.optional()
			.describe(
				'Status name (see GET .../inventory-transfers/statuses), exact match.',
			),
		direction: z
			.enum(['in', 'out'])
			.optional()
			.describe(
				"out: sent by the user's store; in: received by it. Both when omitted.",
			),
		transaction_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				'Transaction date range, YYYY-MM-DD, from then to, at most 366 days: transaction_dates[]=2025-10-01&transaction_dates[]=2025-10-31.',
			),
	}),
	'transfers.listStatuses': z.strictObject({}),
	'transfers.get': z.strictObject({ transfer_id: segment }),
	'reports.getSalesSummary': z.strictObject({
		from_date: day.describe('First day of the period, YYYY-MM-DD.'),
		to_date: day.describe(
			'Last day of the period, YYYY-MM-DD, not before from_date and at most 366 days after it (both included).',
		),
	}),
	'reports.listSales': z.strictObject({
		product_types: z
			.array(z.number().int().min(1))
			.max(50)
			.min(1)
			.optional()
			.describe(
				'Only invoices with a line of these product types: product_types[]=1&product_types[]=3.',
			),
		sort_column: z.enum(['id', 'order_id', 'order_date', 'total']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		from_date: day.describe('First day of the period, YYYY-MM-DD.'),
		to_date: day.describe(
			'Last day of the period, YYYY-MM-DD, not before from_date and at most 366 days after it (both included).',
		),
	}),
	'reports.listInventory': z.strictObject({
		sort_column: z
			.enum([
				'id',
				'name',
				'in_stock',
				'stock_value',
				'cost_price',
				'retail_price',
			])
			.optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		category_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Category ids, with their subcategories.'),
		manufacturer_ids: z.array(id).max(50).min(1).optional(),
		device_ids: z.array(id).max(50).min(1).optional(),
		supplier_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Supplier ids, of the product or of a serial.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the product name.'),
		sku: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on SKU or barcode.'),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Product item number, exact match.'),
		imei: z.string().max(255).optional().describe('Product IMEI, exact match.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('A serial in stock, exact match.'),
	}),
	'reports.getInventoryTotals': z.strictObject({
		category_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Category ids, with their subcategories.'),
		manufacturer_ids: z.array(id).max(50).min(1).optional(),
		device_ids: z.array(id).max(50).min(1).optional(),
		supplier_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Supplier ids, of the product or of a serial.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the product name.'),
		sku: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on SKU or barcode.'),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Product item number, exact match.'),
		imei: z.string().max(255).optional().describe('Product IMEI, exact match.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('A serial in stock, exact match.'),
	}),
	'reports.listInventoryAging': z.strictObject({
		sort_column: z
			.enum([
				'id',
				'name',
				'in_stock',
				'stock_value',
				'cost_price',
				'retail_price',
				'last_sold_date',
				'days_since_last_sold',
			])
			.optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		dead_stock: z
			.enum(['all', 'show_only', 'hide'])
			.optional()
			.describe('Products never sold: with the rest, only them, or hidden.'),
		category_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Category ids, with their subcategories.'),
		manufacturer_ids: z.array(id).max(50).min(1).optional(),
		device_ids: z.array(id).max(50).min(1).optional(),
		supplier_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Supplier ids, of the product or of a serial.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the product name.'),
		sku: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on SKU or barcode.'),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Product item number, exact match.'),
		imei: z.string().max(255).optional().describe('Product IMEI, exact match.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('A serial in stock, exact match.'),
	}),
	'reports.getInventoryAgingTotals': z.strictObject({
		dead_stock: z
			.enum(['all', 'show_only', 'hide'])
			.optional()
			.describe('Products never sold: with the rest, only them, or hidden.'),
		category_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Category ids, with their subcategories.'),
		manufacturer_ids: z.array(id).max(50).min(1).optional(),
		device_ids: z.array(id).max(50).min(1).optional(),
		supplier_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Supplier ids, of the product or of a serial.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on the product name.'),
		sku: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on SKU or barcode.'),
		item_no: z
			.string()
			.max(255)
			.optional()
			.describe('Product item number, exact match.'),
		imei: z.string().max(255).optional().describe('Product IMEI, exact match.'),
		serial: z
			.string()
			.max(255)
			.optional()
			.describe('A serial in stock, exact match.'),
	}),
	'reports.listAdjustments': z.strictObject({
		employee_id: id.optional().describe('Employee who made the adjustment.'),
		type: z
			.literal([1, 2, 3])
			.optional()
			.describe('Line type: 1 increase, 2 decrease, 3 revaluation.'),
		imei: z.string().max(255).optional().describe('Product IMEI, exact match.'),
		keyword: z
			.string()
			.max(255)
			.optional()
			.describe('Partial match on product name, item number or SKU.'),
		category_ids: z
			.array(id)
			.max(50)
			.min(1)
			.optional()
			.describe('Product category ids.'),
		from_date: day.optional().describe('Created on or after, YYYY-MM-DD.'),
		to_date: day.optional().describe('Created on or before, YYYY-MM-DD.'),
		sort_column: z.enum(['id', 'order_id', 'created_on']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'reports.getAdjustment': z.strictObject({ adjustment_id: segment }),
	'reports.listCustom': z.strictObject({}),
	'reports.getCustom': z.strictObject({ reference: segment }),
	'reports.runCustom': z.strictObject({
		reference: segment,
		sort_column: z
			.string()
			.max(255)
			.optional()
			.describe(
				"Sort by this column (a sortable column key of the report, other than the customer, employee and product columns, which are null for another business's records). Without it the report's own sort is used.",
			),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		from_date: day
			.optional()
			.describe(
				"First day of the period, YYYY-MM-DD. Send with to_date to replace the report's own period.",
			),
		to_date: day
			.optional()
			.describe(
				'Last day of the period, YYYY-MM-DD, not before from_date and at most 366 days after it (both included).',
			),
	}),
	'reports.getCustomTotals': z.strictObject({
		reference: segment,
		from_date: day
			.optional()
			.describe(
				"First day of the period, YYYY-MM-DD. Send with to_date to replace the report's own period.",
			),
		to_date: day
			.optional()
			.describe(
				'Last day of the period, YYYY-MM-DD, not before from_date and at most 366 days after it (both included).',
			),
	}),
	'calls.list': z.strictObject({
		sort_column: z.enum(['id', 'created_on', 'duration']).optional(),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
		call_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				"Call date range in the store's time zone, YYYY-MM-DD, from then to, at most 366 days: call_dates[]=2025-10-01&call_dates[]=2025-10-31.",
			),
		direction: z.enum(['inbound', 'outbound', 'voicemail']).optional(),
		duration: z
			.enum(['under_1_min', '1_3_min', 'over_3_min', 'missed_call'])
			.optional()
			.describe('Duration bucket; missed_call lists missed calls only.'),
		outcome: z
			.string()
			.max(255)
			.optional()
			.describe('Outcome, exact match (No Outcome for calls without one).'),
		sentiment: z
			.string()
			.max(255)
			.optional()
			.describe('Sentiment, exact match (e.g. Positive, Neutral, Negative).'),
		phone: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Partial match on the from or to number; +, spaces, dashes and brackets are ignored.',
			),
		source: z
			.enum(['phone_pro', 'aria'])
			.optional()
			.describe('Handled by PHONE PRO staff or by the Aria AI receptionist.'),
	}),
	'calls.getTotals': z.strictObject({
		call_dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				"Call date range in the store's time zone, YYYY-MM-DD, from then to, at most 366 days: call_dates[]=2025-10-01&call_dates[]=2025-10-31.",
			),
		direction: z.enum(['inbound', 'outbound', 'voicemail']).optional(),
		duration: z
			.enum(['under_1_min', '1_3_min', 'over_3_min', 'missed_call'])
			.optional()
			.describe('Duration bucket; missed_call lists missed calls only.'),
		outcome: z
			.string()
			.max(255)
			.optional()
			.describe('Outcome, exact match (No Outcome for calls without one).'),
		sentiment: z
			.string()
			.max(255)
			.optional()
			.describe('Sentiment, exact match (e.g. Positive, Neutral, Negative).'),
		phone: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Partial match on the from or to number; +, spaces, dashes and brackets are ignored.',
			),
		source: z
			.enum(['phone_pro', 'aria'])
			.optional()
			.describe('Handled by PHONE PRO staff or by the Aria AI receptionist.'),
	}),
	'calls.get': z.strictObject({ call_id: segment }),
	'calls.listNotes': z.strictObject({ call_id: segment }),
	'sms.listLogs': z.strictObject({
		sort_column: z.enum(['id', 'date_time']).optional(),
		dates: z
			.array(day)
			.min(2)
			.max(2)
			.optional()
			.describe(
				"Date range in the store's time zone, YYYY-MM-DD, from then to, at most 90 days: dates[]=2025-10-01&dates[]=2025-10-31. Defaults to today.",
			),
		direction: z.enum(['inbound', 'outbound']).optional(),
		status: z
			.enum([
				'not_sent',
				'sent',
				'queued',
				'delivered',
				'received',
				'undelivered',
				'failed',
			])
			.optional(),
		number: z
			.string()
			.max(100)
			.optional()
			.describe(
				"Partial match on the customer's number (from for inbound, to for outbound, either otherwise).",
			),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'sms.getUnread': z.strictObject({}),
	'sms.listConversations': z.strictObject({
		status: z.enum(['open', 'closed', 'archived']).optional(),
		unread: z
			.boolean()
			.optional()
			.describe('true: only conversations with unread messages; false: none.'),
		search: z
			.string()
			.max(100)
			.optional()
			.describe(
				"Partial match on the contact name or subject, or on the customer's number (digits only are compared).",
			),
		date_from: day
			.optional()
			.describe('Latest message on or after this day, YYYY-MM-DD.'),
		date_to: day
			.optional()
			.describe('Latest message on or before this day, YYYY-MM-DD.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Rows per page, at most 50.'),
		page: z.number().int().min(1).optional(),
		sort_column: z.string().optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'sms.getConversation': z.strictObject({ conversation_id: segment }),
	'sms.listMessages': z.strictObject({
		conversation_id: segment,
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Rows per page, at most 50.'),
		page: z.number().int().min(1).optional(),
		sort_column: z.string().optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'employees.list': z.strictObject({
		sort_column: z.enum(['id', 'name', 'email']).optional(),
		status: z.enum(['active', 'inactive']).optional(),
		keyword: z
			.string()
			.max(100)
			.optional()
			.describe("Partial match on the employee's name or email."),
		role_id: id.optional().describe('Employees with this role.'),
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'employees.get': z.strictObject({ employee_id: segment }),
	'employees.listHourlyRates': z.strictObject({
		employee_id: segment,
		page: z.number().int().min(1).optional(),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, at most 100.'),
		sort_column: z.string().optional(),
		sort_order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'purchaseOrders.get': z.strictObject({
		po_id: segment.describe(
			'Purchase order ID (id from the listing, not the PO number).',
		),
	}),
	'purchaseOrders.update': z
		.strictObject({
			po_id: segment.describe(
				'Purchase order ID (id from the listing, not the PO number).',
			),
			supplier_id: id
				.optional()
				.describe(
					"Can't change once stock receiving has started. A new supplier sets the order's tax class and tax_inclusive from its purchase order tax setting (new lines use them). Existing lines keep their tax, but lose a second tax if the new supplier has single tax.",
				),
			order_date: z
				.string()
				.optional()
				.describe(
					'YYYY-MM-DD, YYYY-MM-DD HH:mm or YYYY-MM-DD HH:mm:ss, store time.',
				),
			due_date: z
				.string()
				.optional()
				.describe("Same format. Can't be before the order date."),
			status: z
				.string()
				.optional()
				.describe(
					"Waiting, Pending, In Progress, In RMA, Cancelled, or one of the business's own statuses (up to 20 characters). Received, Partially Received and Voided return 400, unless it is the order's current status sent back unchanged. Can't change once stock receiving has started.",
				),
			tax_inclusive: z
				.literal([0, 1])
				.optional()
				.describe(
					"Whether new prices sent in this request include tax. Saved as the order's setting (see tax_inclusive in the response).",
				),
			shipping: z.number().min(0).optional(),
			discount: z.number().min(0).optional(),
			notes: z
				.string()
				.max(5000)
				.optional()
				.describe('HTML is cleaned before saving.'),
			tracking: z
				.string()
				.max(255)
				.optional()
				.describe('Up to 255 characters.'),
			shipping_via: z
				.string()
				.max(255)
				.optional()
				.describe('Up to 255 characters.'),
			dest_address: z
				.string()
				.max(255)
				.optional()
				.describe('Delivery address. Up to 255 characters.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'purchaseOrders.setItems': z.strictObject({
		po_id: segment.describe(
			'Purchase order ID (id from the listing, not the PO number).',
		),
		items: z
			.array(purchaseOrderUpdateItemInputInput)
			.min(1)
			.max(100)
			.describe(
				"The whole list of line items. Lines left out are removed. A new line can't repeat a product already on the order.",
			),
	}),
	'purchaseOrders.delete': z.strictObject({
		po_id: segment.describe(
			'Purchase order ID (id from the listing, not the PO number).',
		),
	}),
	'purchaseOrders.listOpenForSupplier': z.strictObject({
		supplier_id: segment.describe('Supplier ID.'),
	}),
	'purchaseOrders.updateStatus': z
		.strictObject({
			status_id: segment.describe('Status ID (status_id from the listing).'),
			status_name: z.string().max(100).optional(),
			color: z.string().optional().describe('Hex colour'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'purchaseOrders.deleteStatus': z.strictObject({
		status_id: segment.describe('Status ID (status_id from the listing).'),
	}),
	'appointments.list': z.strictObject({
		page: z.number().int().optional().describe('The page number to fetch'),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe('Rows per page, at most 100.'),
		keyword: z
			.string()
			.optional()
			.describe(
				'Search term for filtering leads based on customer name, order ID, device name, serial, IMEI etc.',
			),
		from_date: z
			.number()
			.int()
			.optional()
			.describe('Start date for filtering leads (timestamp)'),
		to_date: z
			.number()
			.int()
			.optional()
			.describe('End date for filtering leads (timestamp)'),
		status: z
			.string()
			.optional()
			.describe('Filter by lead status (e.g., New, Pending)'),
		assigned_to: z
			.number()
			.int()
			.optional()
			.describe('Filter by user ID assigned to the lead'),
		created_by: z
			.number()
			.int()
			.optional()
			.describe('Filter by user ID who created the lead'),
		repairType: z
			.number()
			.int()
			.optional()
			.describe('Filter by repair type (0 => Repair, 1 => Claim Warranty)'),
		serviceType: z
			.number()
			.int()
			.optional()
			.describe(
				"Filter by service type (1 => 'Mail In', 2 => 'Walk In', 3 => 'On Site', 4 => 'Pick Up', 5 => 'Drop Off')",
			),
	}),
	'appointments.create': z.strictObject({
		summary: z
			.strictObject({
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				email: z.string().optional(),
				mobile: z.string().optional(),
				zipCode: z.string().optional(),
				address: z.string().optional(),
				referredBy: z.string().optional(),
			})
			.optional(),
		devices: z
			.array(
				z.strictObject({
					repairType: z.string().optional(),
					imei: z.string().optional(),
					serial: z.string().optional(),
					device: z.string().optional(),
					category_id: id
						.optional()
						.describe('Repair category ID to bind to the lead device line.'),
					price: z.string().optional(),
					serviceType: z.string().optional(),
					tax: z.string().optional(),
					repairProdItems: z.array(v1ProblemInput).optional(),
					additionalProblem: z.string().optional(),
					customerNotes: z.string().optional(),
					securityCode: z.string().optional(),
					startTime: z.string().optional(),
					endTime: z.string().optional(),
				}),
			)
			.optional(),
	}),
	'appointments.listDeviceOptions': z.strictObject({}),
	'appointments.listLocations': z.strictObject({}),
	'appointments.listRepairTypes': z.strictObject({}),
	'appointments.listServiceTypes': z.strictObject({}),
	'appointments.listTimeSlots': z.strictObject({
		date: z.string().optional().describe('Format is YYYY/MM/DD'),
	}),
	'devices.createBrand': z.strictObject({
		name: z.string().describe('Manufacturer/brand name'),
		category_id: id
			.optional()
			.describe(
				'Optional. Existing repair category ID. When set, maps this brand to the given repair category so it appears under that category tree.',
			),
	}),
	'devices.createModel': z.strictObject({
		manufacturerId: id.describe(
			'Manufacturer ID under which the device will be created',
		),
		name: z.string().describe('Device/model name'),
		category_id: id
			.optional()
			.describe(
				'Optional. Existing repair category ID. When set, maps this device under the manufacturer within that repair category tree. The manufacturer must already be linked to this category. Use GET /repaircategories to obtain valid category IDs.',
			),
	}),
	'devices.list': z.strictObject({
		brand: z
			.string()
			.optional()
			.describe('Brand/Manufacturer Name of the device'),
		device_name: z.string().optional().describe('Name of the device'),
	}),
	'employees.getShiftReport': z.strictObject({
		employee_id: id
			.optional()
			.describe('Employee ID. Omitted = all employees for the store.'),
		from_date: z
			.string()
			.optional()
			.describe(
				'Start of date range. Format: YYYY-MM-DD or Unix timestamp. Default: first day of current month.',
			),
		to_date: z
			.string()
			.optional()
			.describe(
				'End of date range. Format: YYYY-MM-DD or Unix timestamp. Default: today.',
			),
		page: z.number().int().optional().describe('Page number (default 1)'),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe('Rows per page, at most 100.'),
	}),
	'employees.getPayrollReport': z.strictObject({
		employee_id: id.optional().describe('Employee ID'),
		schedule: z
			.literal([1, 2, 3])
			.optional()
			.describe('Pay schedule filter. 1 = Daily, 2 = Weekly, 3 = Monthly'),
		status: z
			.literal([1, 2])
			.optional()
			.describe(
				'Payment status filter. 1 = Paid, 2 = UnPaid. Omitted = no status filter.',
			),
		month: z
			.number()
			.int()
			.min(1)
			.max(12)
			.optional()
			.describe('Month number (1-12). Omitted = no month filter.'),
		year: z
			.number()
			.int()
			.optional()
			.describe('Year. Omitted = no year filter.'),
		page: z.number().int().optional().describe('Page number (default 1)'),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe('Rows per page, at most 100.'),
	}),
	'inventory.getOptions': z.strictObject({}),
	'products.create': z.strictObject({
		name: z.string().optional(),
		item_type: z.string().optional(),
		manufacturer: z.number().int().optional(),
		device: z.string().optional(),
		in_stock: z.number().int().optional(),
		cost_price: amount.optional(),
		price: amount.optional(),
		tax_class: z.number().int().optional(),
		tax_inclusive: z.number().int().optional(),
		sku: z.string().optional(),
		supplier: z.number().int().optional(),
		upc_code: z.string().optional(),
		valuation_method: z.number().int().optional(),
		is_serialize: z.number().int().optional(),
		reorder_level: z.string().optional(),
		stock_warning: z.string().optional(),
		minimum_price: amount.optional(),
		description: z.string().optional().describe('Short description.'),
		notes: z
			.string()
			.optional()
			.describe(
				'Long description or rich text. This is the product Long Description in RepairDesk.',
			),
		condition: z
			.string()
			.optional()
			.describe(
				'Optional. Product condition. Must match an id or name from GET /inventory/additionalinfo (e.g. "New", "Used").',
			),
		physical_location: z
			.string()
			.optional()
			.describe(
				'The physical location or bin, by its name in inventory.getOptions.',
			),
	}),
	'products.uploadImages': z.strictObject({
		inventory_id: id.describe('The id of the product.'),
		images: z
			.array(FileInputSchema)
			.min(1)
			.describe('The images, up to 15 MB each.'),
	}),
	'tradeIns.create': z.strictObject({
		summary: z.strictObject({
			customer_id: id.optional().describe('Seller / customer ID'),
			subtotal: z
				.number()
				.optional()
				.describe(
					"Optional. Used for multi-item requests; if omitted, summed from each item's cost_price",
				),
		}),
		tradein: z
			.union([
				v1TradeInItemPayloadInput,
				z.array(v1TradeInItemPayloadInput).min(1),
			])
			.describe(
				'Single trade-in object, or an array of trade-in objects for multiple items under one transaction',
			),
	}),
	'tradeIns.update': z
		.strictObject({
			id: segment.describe(
				'Trade-in item ID. This is inv_id from the create trade-in response.',
			),
			item_name: z.string().optional().describe('The name of the item'),
			imei: z.string().optional(),
			serial: z.string().optional(),
			manufacturer: z.number().int().optional(),
			device: z.number().int().optional(),
			color: z.string().optional(),
			size: z.string().optional(),
			network: z.string().optional(),
			cond: z.string().optional(),
			sku: z.string().optional(),
			admin_notes: z.string().optional(),
			retail_price: amount.optional(),
			cost_price: amount.optional(),
			tax_inclusive: z.number().int().optional(),
			status: z.string().optional(),
			description: z.string().optional(),
			condition_on_sale: z.string().optional(),
			payment_method: z
				.string()
				.max(30)
				.optional()
				.describe(
					'Payment method of the trade-in purchase (plain text, max 30 characters). Shared by every item bought in the same transaction.',
				),
			employee_id: id
				.optional()
				.describe(
					'Employee who made the purchase; must be an active employee of the business, otherwise statusCode 400.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'tradeIns.convertToProduct': z
		.strictObject({
			type: z
				.literal([1, 2, 3, 4])
				.describe(
					'How to convert the trade-in: 1 = create a new serialized item, 2 = add to an existing serialized item, 3 = create a new non-serialized item, 4 = add to an existing non-serialized item',
				),
			tradein_id: id.describe('ID of the trade-in item to convert'),
			product_id: id
				.optional()
				.describe(
					'ID of the existing inventory item to add to. Required when type is 2 or 4.',
				),
		})
		.refine(
			({ type, product_id }) =>
				![2, 4].includes(type) || product_id !== undefined,
			'Give product_id, the product to add it to',
		),
	'invoices.create': z.strictObject({
		summary: z.strictObject({
			customer_id: id,
			due_on: unix
				.optional()
				.describe('When the invoice is due, in Unix seconds.'),
			created_date: unix
				.optional()
				.describe('The day of the invoice, in Unix seconds.'),
		}),
		items: z
			.array(
				z.strictObject({
					product_id: id.optional(),
					sku: z.string().optional(),
					name: z.string().optional(),
					quantity: amount.optional(),
					description: z.string().optional(),
					notes: z.string().optional(),
					line_discount: amount.optional(),
					price: amount.optional(),
					gst: amount.optional(),
					taxclass: id.optional(),
					serials: z.array(open).optional(),
				}),
			)
			.min(1),
	}),
	'invoices.getDueAmount': z.strictObject({ invoice_id: segment }),
	'invoices.addPayment': z.strictObject({
		invoice_id: segment,
		amount: z
			.number()
			.positive()
			.describe(
				'The amount that was received, more than 0. The example of RepairDesk is 45.0; it does not name the unit.',
			),
		method: z
			.string()
			.describe(
				'The name of a payment method, from invoices.listPaymentMethods.',
			),
		notes: z.string().optional(),
		payment_date: unix
			.optional()
			.describe(
				'When it was paid, in Unix seconds. Now when you leave it out.',
			),
		transaction_id: id.optional(),
		type: z
			.string()
			.optional()
			.describe('The brand of the card, such as Visa, for a card payment.'),
	}),
	'devices.listNetworks': z.strictObject({}),
	'invoices.listPaymentMethods': z.strictObject({}),
	'customers.listReferralSources': z.strictObject({}),
	'devices.listCategories': z.strictObject({}),
	'reports.listTransactions': z.strictObject({
		from: z
			.number()
			.int()
			.optional()
			.describe(
				'Start of the payment_date range as a Unix timestamp (UTC). Must be sent together with to. If omitted (or to is omitted), defaults to today.',
			),
		to: z
			.number()
			.int()
			.optional()
			.describe(
				'End of the payment_date range as a Unix timestamp (UTC). Must be sent together with from. If omitted (or from is omitted), defaults to today.',
			),
		Type_id: id
			.optional()
			.describe(
				'Transaction type filter. Comma-separated IDs or a single integer. 1=Payment, 2=Refund, 3=Trade In, 4=Manual In, 5=Manual Out, 6=Shift start, 7=Shift end, 8=Expense. Default: all types. Use 1,2 for cash-basis sales only. Parameter name is case-sensitive (Type_id).',
			),
		employee_id: id.optional().describe('Employee id.'),
		customer_id: id.optional().describe('Customer name search.'),
		shift_id: id.optional().describe('Shift id.'),
		register_id: id.optional().describe('Register id.'),
		page: z
			.number()
			.int()
			.optional()
			.describe(
				'Page number. Sending page or pagesize adds pagination; summary totals still cover every row. Rows are newest first; page through a closed date range so pages stay stable.',
			),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe('Rows per page, at most 100.'),
	}),
	'tickets.listStatuses': z.strictObject({}),
	'invoices.listTaxClasses': z.strictObject({}),
	'tickets.addNote': z.strictObject({
		id: id,
		type: z.number().int(),
		deviceId: id.optional(),
		note: z.string(),
		is_flag: z.number().int().optional(),
	}),
	'tickets.update': z.strictObject({
		summary: z.strictObject({
			id: id.describe('The id of the ticket.'),
			customer_id: id.optional(),
			discount: amount.optional(),
			subtotal: amount.optional(),
			total_tax: amount.optional(),
			total: amount.optional(),
			ticket_tag_id: id
				.nullable()
				.optional()
				.describe(
					'Selected Ticket Tag id from GET /ticket/tickettags. Pass null to clear.',
				),
		}),
		devices: z.array(
			z.strictObject({
				id: id.describe(
					'The id of the line, from tickets.getDetails. 0 adds a new line.',
				),
				name: z.string(),
				device: id.describe(
					'The id of the device model: device.id in tickets.getDetails.',
				),
				gst: amount.optional(),
				price: amount.optional(),
				status: z
					.string()
					.optional()
					.describe(
						'The status of the line, by its name: status.name in tickets.getDetails. A changed one can send the customer a message.',
					),
				due_on: unix
					.optional()
					.describe('When the line is due, in Unix seconds.'),
				imei: z.string().optional(),
				repair_prod_id: id.optional(),
				additional_notes: z.string().optional(),
				PreConditions: z
					.array(z.strictObject({ name: z.string(), result: amount }))
					.optional()
					.describe(
						'The checks before the repair, each with its name and result, such as 1. PreConditions in tickets.getDetails can hold only the names.',
					),
				PostConditions: z
					.array(z.strictObject({ name: z.string(), result: amount }))
					.optional()
					.describe(
						'The checks after the repair, each with its name and result, such as 1. PostConditions in tickets.getDetails can hold only the names.',
					),
				supplied: z
					.array(z.strictObject({ name: z.string(), result: amount }))
					.optional()
					.describe(
						'What the customer handed in, each with its name and result: suplied in tickets.getDetails, which can hold only the names.',
					),
				repairProdItems: z
					.array(
						z.strictObject({ id: id.optional(), name: z.string().optional() }),
					)
					.optional(),
				Parts: z
					.array(
						z.strictObject({
							id: id.nullable(),
							product_id: id.optional(),
							sku: z.string().optional(),
							name: z.string().optional(),
							price: amount.optional(),
							gst: amount.optional(),
							quantity: amount.optional(),
							is_special: amount.optional(),
							warranty: amount.optional(),
							status: z.string().optional(),
						}),
					)
					.optional(),
				pre_image_urls: z
					.array(z.string())
					.optional()
					.describe(
						'Public URLs of pre-condition images (http/https). Images will be fetched and uploaded automatically. Max 15 MB per image. Supported formats: JPEG, PNG, GIF.',
					),
				post_image_urls: z
					.array(z.string())
					.optional()
					.describe(
						'Public URLs of post-condition images (http/https). Images will be fetched and uploaded automatically. Max 15 MB per image. Supported formats: JPEG, PNG, GIF.',
					),
			}),
		),
	}),
	'tickets.create': z.strictObject({
		devices: z
			.array(
				z.strictObject({
					imei: z.string().optional(),
					public_comments: z.string().optional(),
					public_comment_flag: z.number().int().optional(),
					PreConditions: z.array(z.string()).optional(),
					status: z
						.string()
						.optional()
						.describe('The status of the line, from tickets.listStatuses.'),
					PostPreCategory: id
						.optional()
						.describe(
							'The id of the repair category, from devices.listCategories.',
						),
					task_type: z
						.number()
						.int()
						.optional()
						.describe('What is done: 0 repair, 1 claim warranty.'),
					gst: amount.optional(),
					device: id
						.optional()
						.describe('The id of the device model, from devices.list.'),
					staff_comments: z.string().optional(),
					warranty: z.string().optional(),
					lineItemId: id.optional(),
					repairProdItems: z
						.array(
							z.strictObject({
								id: id.optional(),
								name: z.string().optional(),
							}),
						)
						.optional()
						.describe('The repair services on this line, from services.list.'),
					line_discount: amount.optional(),
					taxclass: z.number().int().optional(),
					device_location: z.string().optional(),
					warranty_timeframe: z.string().optional(),
					Parts: z
						.array(
							z.strictObject({
								product_id: id.optional(),
								name: z.string().optional(),
								price: amount.optional(),
								quantity: amount.optional(),
								supplier: z.string().optional(),
								warranty_timeframe: z.string().optional(),
								warrenty: z.string().optional(),
								serials: z.record(z.string(), z.string()).optional(),
								sku: z.string().optional(),
							}),
						)
						.optional()
						.describe('The parts used for this line.'),
					supplied: z.array(z.string()).optional(),
					security_code: z.string().optional(),
					network: z.string().optional(),
					serial: z.string().optional(),
					price: amount.optional(),
					due_on: unix
						.optional()
						.describe('When the line is due, in Unix seconds.'),
					tax_inclusive: z.string().optional(),
					assigned_to: z
						.number()
						.int()
						.optional()
						.describe('The id of the employee who does it.'),
					repairCategId: id.optional(),
					images: z.array(z.string()).optional(),
					pre_image_urls: z
						.array(z.string())
						.optional()
						.describe(
							'Public URLs of pre-condition images (http/https). Images will be fetched and uploaded automatically. Max 15 MB per image. Supported formats: JPEG, PNG, GIF.',
						),
					post_image_urls: z
						.array(z.string())
						.optional()
						.describe(
							'Public URLs of post-condition images (http/https). Images will be fetched and uploaded automatically. Max 15 MB per image. Supported formats: JPEG, PNG, GIF.',
						),
				}),
			)
			.min(1),
		customFields: z
			.array(
				z.record(
					z.string(),
					z.strictObject({
						label: z.string().optional(),
						value: z.string().optional(),
					}),
				),
			)
			.optional()
			.describe(
				'Custom repair fields of the store, each by its own name, such as racknumber.',
			),
		summary: z.strictObject({
			signature: z.string().optional(),
			how_did_u_find_us: z.string().optional(),
			customer_id: id,
			estimate_id: id.optional(),
			employee_id: id.optional(),
			ticket_tag_id: id
				.nullable()
				.optional()
				.describe('Selected Ticket Tag id from GET /ticket/tickettags.'),
		}),
	}),
	'tickets.getDetails': z.strictObject({ ticket_id: segment }),
	'tickets.listTags': z.strictObject({}),
	'tickets.convertToInvoice': z.strictObject({ ticket_id: segment }),
	'reports.getCashDrawer': z.strictObject({
		filter: z
			.literal([1])
			.optional()
			.describe('Set to 1 to enable register name search with key.'),
		key: z
			.string()
			.optional()
			.describe('Register name search term (used when filter=1).'),
		register_id: id
			.optional()
			.describe(
				'When set, include balance and currency details for this register.',
			),
	}),
	'tickets.sendEmail': z.strictObject({
		ticketId: id.describe('Ticket ID (must belong to your account)'),
		subject: z.string().describe('Email subject. Required for custom emails.'),
		body: z
			.string()
			.describe('Email body (HTML allowed). Required for custom emails.'),
		recipient: z
			.string()
			.optional()
			.describe("Override recipient. Default: ticket customer's email."),
	}),
	'tickets.sendSms': z.strictObject({
		ticketId: id.describe('Ticket ID (must belong to your account)'),
		content: z.string().describe('SMS message text'),
		mobile: z.string().describe('Recipient phone number (e.g. +1234567890)'),
	}),
	'tickets.uploadAttachment': z.strictObject({
		ticket_id: id.describe('The id of the ticket.'),
		file: FileInputSchema.describe('The file, up to 15 MB.'),
		notes: z
			.string()
			.optional()
			.describe('Optional note stored on each attachment row.'),
		ticket_inv_id: id
			.optional()
			.describe(
				'Optional ticket device / line item ID; must belong to the same ticket.',
			),
	}),
	'tickets.getHistory': z.strictObject({
		id: segment.describe('Ticket id (summary.id).'),
		page: z.number().int().optional().describe('Page number, default 1.'),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe('Rows per page, at most 100.'),
	}),
	'tickets.listChanges': z
		.strictObject({
			updated_since: z
				.string()
				.optional()
				.describe(
					"Entries since this time. Unix timestamp, YYYY-MM-DD or YYYYMMDD (also YYYY-MM-DD HH:MM[:SS]), in the store's timezone. Invalid values return statusCode 400.",
				),
			since_id: id
				.optional()
				.describe(
					'Entries with an id greater than this; pass the last id you received to resume. One of updated_since or since_id is required.',
				),
			page: z.number().int().optional().describe('Page number, default 1.'),
			pagesize: z
				.number()
				.int()
				.optional()
				.describe('Rows per page, at most 100.'),
		})
		.refine(
			(value) =>
				value.updated_since !== undefined || value.since_id !== undefined,
			'Give updated_since or since_id',
		),
	'inventory.listChanges': z
		.strictObject({
			updated_since: z
				.string()
				.optional()
				.describe(
					"Entries since this time. Unix timestamp, YYYY-MM-DD or YYYYMMDD (also YYYY-MM-DD HH:MM[:SS]), in the store's timezone. Invalid values return statusCode 400.",
				),
			since_id: id
				.optional()
				.describe(
					'Entries with an id greater than this; pass the last id you received to resume. One of updated_since or since_id is required.',
				),
			page: z.number().int().optional().describe('Page number, default 1.'),
			pagesize: z
				.number()
				.int()
				.optional()
				.describe('Rows per page, at most 100.'),
		})
		.refine(
			(value) =>
				value.updated_since !== undefined || value.since_id !== undefined,
			'Give updated_since or since_id',
		),
	'inventory.listSuppliers': z.strictObject({}),
};

export const repairdeskEndpointOutputSchemas = {
	'purchaseOrders.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderListReply,
	}),
	'purchaseOrders.create': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderDetailReply,
	}),
	'purchaseOrders.getTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderStatsReply,
	}),
	'purchaseOrders.listStatuses': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderStatusListReply,
	}),
	'purchaseOrders.createStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderStatusReply,
	}),
	'goodsReceived.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: grnListReply,
	}),
	'goodsReceived.getFilters': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: grnMetadataReply,
	}),
	'goodsReceived.export': FileOutputSchema,
	'tickets.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketPageReply,
	}),
	'tickets.listForCustomer': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(customerTicketReply),
	}),
	'tickets.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketDetailReply,
	}),
	'tickets.getLinkedRecords': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketReferencesReply,
	}),
	'tickets.listNotes': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(ticketNoteReply),
	}),
	'tickets.listMessages': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(ticketMessageReply),
	}),
	'tickets.setStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tickets.listTimeLogs': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(ticketTimeLogReply),
	}),
	'tickets.logTime': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketTimeLogReply,
	}),
	'tickets.deleteTimeLog': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tickets.startTimer': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketTimerStartReply,
	}),
	'tickets.stopTimer': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketTimerStopReply,
	}),
	'tickets.listMessageTemplates': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(ticketMessageTemplateReply),
	}),
	'tickets.deleteItem': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tickets.claimPartWarranty': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: ticketPartClaimReply,
	}),
	'tickets.markMessagesRead': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tickets.deleteNote': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'products.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productListItemPageReply,
	}),
	'products.getTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productStatsReply,
	}),
	'products.search': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(productSearchItemReply),
	}),
	'products.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productReply,
	}),
	'products.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'products.listImages': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productGalleryReply,
	}),
	'products.getHistory': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(productHistoryReply),
	}),
	'products.getStock': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productStockSummaryReply,
	}),
	'products.getStockInStores': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(storeStockReply),
	}),
	'products.getValuation': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productValuationReply,
	}),
	'serials.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productSerialPageReply,
	}),
	'serials.add': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: serialsCreatedReply,
	}),
	'serials.getFilters': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: serialMetadataReply,
	}),
	'serials.deleteMany': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'serials.resetSold': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'serials.setRetailPrice': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'serials.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'serials.setField': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'serials.getHistory': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(productHistoryReply),
	}),
	'serials.returnLost': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'products.listSupplierSkus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(productSkuReply),
	}),
	'products.restore': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'products.setField': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productReply,
	}),
	'products.adjustStock': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: productAdjustmentReply,
	}),
	'tradeIns.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInPageReply,
	}),
	'tradeIns.getTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInStatsReply,
	}),
	'tradeIns.getFilters': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInMetadataReply,
	}),
	'tradeIns.resetSoldMany': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInResetReply,
	}),
	'tradeIns.listStatuses': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInStatusPageReply,
	}),
	'tradeIns.createStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInStatusReply,
	}),
	'tradeIns.updateStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tradeIns.deleteStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tradeIns.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tradeIns.markInStock': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tradeIns.resetSold': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInResetReply,
	}),
	'tradeIns.setStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'tradeIns.checkSerial': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: tradeInUniquenessReply,
	}),
	'specialOrders.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: specialOrderPageReply,
	}),
	'specialOrders.getFilters': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: specialOrderMetadataReply,
	}),
	'specialOrders.archiveMany': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: specialOrdersArchivedReply,
	}),
	'specialOrders.archive': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'specialOrders.markReceived': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'specialOrders.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'variantAttributes.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(variantAttributeReply),
	}),
	'variantAttributes.create': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantAttributeReply,
	}),
	'variantAttributes.replace': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantAttributeReply,
	}),
	'variantAttributes.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'variantAttributes.checkUse': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantAttributeUsageReply,
	}),
	'variants.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantPageReply,
	}),
	'variants.create': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantCreatedReply,
	}),
	'variants.getFilters': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantMetadataReply,
	}),
	'variants.getAveragePrices': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: variantAveragePricesReply,
	}),
	'variants.createMany': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(variantCreatedReply),
	}),
	'variants.moveSerials': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'variants.update': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'services.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: servicePageReply,
	}),
	'services.create': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: serviceDetailReply,
	}),
	'services.findForDevice': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(serviceReply),
	}),
	'services.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: serviceDetailReply,
	}),
	'services.replace': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: serviceDetailReply,
	}),
	'services.addDevice': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: serviceCreatedReply,
	}),
	'services.setParts': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'devices.listParts': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: devicePartsReply,
	}),
	'tickets.listBundles': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(ticketBundleReply),
	}),
	'customers.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerListItemPageReply,
	}),
	'customers.create': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerReply,
	}),
	'customers.search': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(customerListItemReply),
	}),
	'customers.findByEmail': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerReply,
	}),
	'customers.findByPhone': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerReply,
	}),
	'customers.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerReply,
	}),
	'customers.update': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerReply,
	}),
	'customers.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: generalResponseReply,
	}),
	'customers.listAssets': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: assetPageReply,
	}),
	'assets.create': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: assetReply,
	}),
	'customers.findAsset': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: assetDuplicateReply,
	}),
	'assets.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: assetReply,
	}),
	'assets.update': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: assetReply,
	}),
	'customers.listGroups': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerGroupPageReply,
	}),
	'customers.getGroup': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customerGroupDetailReply,
	}),
	'customers.getLoyalty': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: loyaltyBalanceReply,
	}),
	'customers.adjustLoyalty': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: loyaltyBalanceReply,
	}),
	'customers.getStoreCredit': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: storeCreditBalanceReply,
	}),
	'customers.adjustStoreCredit': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: storeCreditBalanceReply,
	}),
	'invoices.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceListItemPageReply,
	}),
	'invoices.listDeleted': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceListItemPageReply,
	}),
	'invoices.getTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceStatsReply,
	}),
	'invoices.getFilters': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceMetadataReply,
	}),
	'invoices.countImported': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceImportCountReply,
	}),
	'invoices.restoreMany': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceRestoreReply,
	}),
	'invoices.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceReply,
	}),
	'invoices.restore': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: invoiceRestoreReply,
	}),
	'subscriptions.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: subscriptionReply,
	}),
	'estimates.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: estimateListItemPageReply,
	}),
	'estimates.listStatuses': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(estimateStatusReply),
	}),
	'estimates.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: estimateReply,
	}),
	'transfers.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryTransferListItemPageReply,
	}),
	'transfers.getTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryTransferStatsReply,
	}),
	'transfers.listStatuses': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(inventoryTransferStatusReply),
	}),
	'transfers.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryTransferReply,
	}),
	'reports.getSalesSummary': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: salesSummaryReply,
	}),
	'reports.listSales': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: salesInsightPageReply,
	}),
	'reports.listInventory': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventorySummaryItemPageReply,
	}),
	'reports.getInventoryTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventorySummaryStatsReply,
	}),
	'reports.listInventoryAging': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryAgingItemPageReply,
	}),
	'reports.getInventoryAgingTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryAgingStatsReply,
	}),
	'reports.listAdjustments': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryAdjustmentPageReply,
	}),
	'reports.getAdjustment': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: inventoryAdjustmentReply,
	}),
	'reports.listCustom': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(customReportListItemReply),
	}),
	'reports.getCustom': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customReportReply,
	}),
	'reports.runCustom': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customReportResultsReply,
	}),
	'reports.getCustomTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: customReportTotalsReply,
	}),
	'calls.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: callLogPageReply,
	}),
	'calls.getTotals': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: callLogStatsReply,
	}),
	'calls.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: callLogReply,
	}),
	'calls.listNotes': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(callLogNoteReply),
	}),
	'sms.listLogs': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: smsLogPageReply,
	}),
	'sms.getUnread': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: smsUnreadReply,
	}),
	'sms.listConversations': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: smsConversationPageReply,
	}),
	'sms.getConversation': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: smsConversationReply,
	}),
	'sms.listMessages': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: smsMessagePageReply,
	}),
	'employees.list': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: employeePageReply,
	}),
	'employees.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: employeeDetailReply,
	}),
	'employees.listHourlyRates': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: employeeHourlyRatePageReply,
	}),
	'purchaseOrders.get': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderDetailReply,
	}),
	'purchaseOrders.update': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderDetailReply,
	}),
	'purchaseOrders.setItems': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: purchaseOrderDetailReply,
	}),
	'purchaseOrders.delete': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: statusResultReply,
	}),
	'purchaseOrders.listOpenForSupplier': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(supplierPurchaseOrderReply),
	}),
	'purchaseOrders.updateStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: statusResultReply,
	}),
	'purchaseOrders.deleteStatus': z.looseObject({
		statusCode: count.nullish(),
		message: text.nullish(),
		data: statusResultReply,
	}),
	'appointments.list': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			LeadsData: z
				.array(
					z.looseObject({
						summary: z
							.looseObject({
								id: text.nullish(),
								order_id: text.nullish(),
								admin_id: text.nullish(),
								created_by: z
									.looseObject({ id: text.nullish(), fullname: text.nullish() })
									.nullish(),
								total: text.nullish(),
								how_did_u_find_us: text.nullish(),
								status: text.nullish(),
								assigned_to: z
									.looseObject({ id: text.nullish(), fullname: text.nullish() })
									.nullish(),
								created_date: text.nullish(),
								customer: z
									.looseObject({
										fullName: text.nullish(),
										id: text.nullish(),
										mobile: text.nullish(),
										address1: text.nullish(),
										fullname: text.nullish(),
										address2: text.nullish(),
										orgonization: text.nullish(),
										email: text.nullish(),
										phone: text.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						devices: z
							.array(
								z.looseObject({
									repairProdItems: z.array(open).nullish(),
									id: text.nullish(),
									price: text.nullish(),
									gst: text.nullish(),
									total: count.nullish(),
									device: z
										.looseObject({ id: open.nullish(), name: open.nullish() })
										.nullish(),
									imei: text.nullish(),
									serial: text.nullish(),
									serviceType: z
										.looseObject({ id: open.nullish(), name: open.nullish() })
										.nullish(),
									repairType: z
										.looseObject({ id: open.nullish(), name: open.nullish() })
										.nullish(),
									startTime: text.nullish(),
									endTime: text.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'appointments.create': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			body: text.nullish(),
			id: text.nullish(),
			order_id: text.nullish(),
			customer_id: text.nullish(),
		}),
	}),
	'appointments.listDeviceOptions': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				devices: z
					.array(
						z.looseObject({
							name: text.nullish(),
							id: text.nullish(),
							problems: z
								.array(
									z.looseObject({
										id: open.nullish(),
										name: open.nullish(),
										retail_price: open.nullish(),
										sale_price: open.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'appointments.listLocations': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				alternateName: text.nullish(),
			}),
		),
	}),
	'appointments.listRepairTypes': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(z.looseObject({ id: text.nullish(), name: text.nullish() })),
	}),
	'appointments.listServiceTypes': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				enable: count.nullish(),
				Calendar: count.nullish(),
			}),
		),
	}),
	'appointments.listTimeSlots': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({ start: text.nullish(), end: text.nullish() }),
		),
	}),
	'devices.createBrand': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({ id: text.nullish(), name: text.nullish() }),
	}),
	'devices.createModel': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			manufacturer_id: text.nullish(),
		}),
	}),
	'devices.list': z.array(v1DeviceReply),
	'employees.getShiftReport': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			data: z
				.array(
					z.looseObject({
						Employee: text.nullish(),
						Store: text.nullish(),
						Date: text.nullish(),
						ClockIn: text.nullish(),
						ClockOut: text.nullish(),
						BreakHours: text.nullish(),
						Notes: text.nullish(),
						WorkingHours: text.nullish(),
						HourRate: text.nullish(),
						Pay: text.nullish(),
					}),
				)
				.nullish(),
			total: z
				.looseObject({ working_hours: text.nullish(), pay: text.nullish() })
				.nullish(),
			paginate: z
				.looseObject({
					page: count.nullish(),
					per_page: count.nullish(),
					total_records: count.nullish(),
					total_pages: count.nullish(),
				})
				.nullish(),
		}),
	}),
	'employees.getPayrollReport': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			data: z
				.array(
					z.looseObject({
						Employee: text.nullish(),
						Status: text.nullish(),
						Store: text.nullish(),
						PayPeriod: text.nullish(),
						PaySchedule: text.nullish(),
						WorkingDays: count.nullish(),
						TotalHoursWorked: text.nullish(),
						CalculationBase: text.nullish(),
						HourRate: text.nullish(),
						Commissions: text.nullish(),
						'Net Pay': text.nullish(),
					}),
				)
				.nullish(),
			paginate: z
				.looseObject({
					page: count.nullish(),
					per_page: count.nullish(),
					total_records: count.nullish(),
					total_pages: count.nullish(),
				})
				.nullish(),
		}),
	}),
	'inventory.getOptions': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			conditions: z
				.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
				.nullish(),
			physical_locations: z
				.array(z.looseObject({ name: text.nullish() }))
				.nullish(),
		}),
	}),
	'products.create': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			sku: text.nullish(),
			price: text.nullish(),
			gst: text.nullish(),
			in_stock: text.nullish(),
			warranty: text.nullish(),
			warranty_timeframe: count.nullish(),
			supplier: text.nullish(),
			description: text.nullish(),
			notes: text.nullish(),
			condition: text.nullish(),
			physical_location: text.nullish(),
			symbol_total: text.nullish(),
			tax_class: z
				.looseObject({
					tax_class: text.nullish(),
					id: text.nullish(),
					tax_percent: text.nullish(),
					tax_inclusive: count.nullish(),
				})
				.nullish(),
			reorder_level: text.nullish(),
			stock_warning: text.nullish(),
		}),
	}),
	'products.uploadImages': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		count: count.nullish(),
	}),
	'tradeIns.create': z.union([
		z.looseObject({
			success: flag.nullish(),
			statusCode: count.nullish(),
			message: text.nullish(),
			data: v1TradeInItemResponseDataReply.nullish(),
		}),
		z.looseObject({
			success: flag.nullish(),
			statusCode: count.nullish(),
			message: text.nullish(),
			data: z
				.looseObject({
					id: text.nullish(),
					transaction_id: text.nullish(),
					items: z
						.record(
							z.string(),
							z.looseObject({
								errors: open.nullish(),
								data: z
									.union([v1TradeInItemResponseDataReply, z.array(open)])
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	]),
	'tradeIns.update': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			sku: text.nullish(),
			price: text.nullish(),
			description: text.nullish(),
			symbol_total: text.nullish(),
		}),
	}),
	'tradeIns.convertToProduct': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			item_no: text.nullish(),
			tradein_id: text.nullish(),
			type: count.nullish(),
			is_serialize: count.nullish(),
			serial: text.nullish(),
			sale_status: text.nullish(),
		}),
	}),
	'invoices.create': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			order_id: text.nullish(),
			customer_id: text.nullish(),
			GiftCardList: z.array(text).nullish(),
		}),
	}),
	'invoices.getDueAmount': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			amount_due: text.nullish(),
			is_paid: flag.nullish(),
		}),
	}),
	'invoices.addPayment': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(open),
	}),
	'devices.listNetworks': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(z.looseObject({ name: text.nullish() })),
	}),
	'invoices.listPaymentMethods': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				type: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
				payment_type: text.nullish(),
				Currency: text.nullish(),
				environment: text.nullish(),
				is_show_on_checkout: count.nullish(),
				TerminalName: text.nullish(),
			}),
		),
	}),
	'customers.listReferralSources': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(z.looseObject({ name: text.nullish() })),
	}),
	'devices.listCategories': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				image: text.nullish(),
				manufacturers: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							image: text.nullish(),
							devices: z
								.array(
									z.looseObject({
										id: open.nullish(),
										name: open.nullish(),
										on_site_price: open.nullish(),
										pickup_price: open.nullish(),
										colors: open.nullish(),
										image: open.nullish(),
										problems: open.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.listTransactions': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: v1TransactionLogsDataReply,
	}),
	'tickets.listStatuses': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				color: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'invoices.listTaxClasses': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				tax_class: text.nullish(),
				tax_percent: text.nullish(),
			}),
		),
	}),
	'tickets.addNote': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(
			z.looseObject({
				tittle: text.nullish(),
				deviceId: text.nullish(),
				id: text.nullish(),
				type: count.nullish(),
				user: text.nullish(),
				msg_text: text.nullish(),
				image: text.nullish(),
				created_on: count.nullish(),
				devicename: text.nullish(),
				parent: text.nullish(),
			}),
		),
	}),
	'tickets.update': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: map,
	}),
	'tickets.create': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			order_id: text.nullish(),
			customer_id: text.nullish(),
			ticketLabels: z
				.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
				.nullish(),
			devicesRepairItems: z
				.array(
					z.looseObject({
						id: text.nullish(),
						ticketId: text.nullish(),
						lineItemId: text.nullish(),
					}),
				)
				.nullish(),
			notification_message: text.nullish(),
		}),
	}),
	'tickets.getDetails': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			summary: z
				.looseObject({
					id: text.nullish(),
					order_id: text.nullish(),
					subtotal: text.nullish(),
					discount: text.nullish(),
					discount_reason: text.nullish(),
					discount_without_symbol: text.nullish(),
					total_tax: text.nullish(),
					total: text.nullish(),
					total_without_symbol: text.nullish(),
					subtotal_without_symbol: text.nullish(),
					total_tax_without_symbol: text.nullish(),
					created_date: count.nullish(),
					modified_on: count.nullish(),
					how_did_u_find_us: text.nullish(),
					source: count.nullish(),
					invoice: z
						.looseObject({
							isInvoice: flag.nullish(),
							id: text.nullish(),
							amount_due: text.nullish(),
							amount_paid: text.nullish(),
							payments: z.array(text).nullish(),
						})
						.nullish(),
					customer: z
						.looseObject({
							fullName: text.nullish(),
							cid: count.nullish(),
							postcode: text.nullish(),
							city: text.nullish(),
							state: text.nullish(),
							country: text.nullish(),
							phone: text.nullish(),
							mobile: text.nullish(),
							orgonization: text.nullish(),
							email: text.nullish(),
							address1: text.nullish(),
							address2: text.nullish(),
							cus_group_id: text.nullish(),
							first_name: text.nullish(),
							last_name: text.nullish(),
							custom_fields: z.array(text).nullish(),
							refered_by: text.nullish(),
							tax_class: text.nullish(),
							customer_id_type: text.nullish(),
							contact_person_relation: text.nullish(),
							mobiles: z
								.array(
									z.looseObject({
										value: text.nullish(),
										isPrimary: count.nullish(),
									}),
								)
								.nullish(),
							phones: z
								.array(
									z.looseObject({
										value: text.nullish(),
										isPrimary: count.nullish(),
									}),
								)
								.nullish(),
							emails: z
								.array(
									z.looseObject({
										value: text.nullish(),
										isPrimary: count.nullish(),
									}),
								)
								.nullish(),
							customer_group_name: text.nullish(),
							third_party_enabled: text.nullish(),
							customerGroupPricing: z
								.looseObject({
									repair: text.nullish(),
									unlocking: text.nullish(),
									accessories: text.nullish(),
									trade_in: text.nullish(),
									casual: text.nullish(),
								})
								.nullish(),
							priority_tax_class: text.nullish(),
						})
						.nullish(),
					created_by: z
						.looseObject({
							id: text.nullish(),
							fullname: text.nullish(),
							image: text.nullish(),
						})
						.nullish(),
					ticketLabels: z
						.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
						.nullish(),
					overall_discount_applied: count.nullish(),
					payments: z
						.looseObject({ estimate_profit: text.nullish() })
						.nullish(),
					ticketTag: z
						.looseObject({ id: text.nullish(), value: text.nullish() })
						.nullish(),
				})
				.nullish(),
			devices: z
				.array(
					z.looseObject({
						item_type: count.nullish(),
						repairProdItems: z
							.array(
								z.looseObject({ name: text.nullish(), id: text.nullish() }),
							)
							.nullish(),
						id: text.nullish(),
						imei: text.nullish(),
						device: z
							.looseObject({ id: text.nullish(), name: text.nullish() })
							.nullish(),
						warranty: text.nullish(),
						warranty_timeframe: count.nullish(),
						status: z.looseObject({ name: text.nullish() }).nullish(),
						due_on: count.nullish(),
						collected_date: flag.nullish(),
						PostPreCategory: count.nullish(),
						PostPreCategoryName: text.nullish(),
						deviceCategory: count.nullish(),
						deviceCategoryName: text.nullish(),
						price: text.nullish(),
						line_discount: text.nullish(),
						line_discount_reason: text.nullish(),
						gst: text.nullish(),
						tax_inclusive: count.nullish(),
						symbol_price: text.nullish(),
						symbol_gst: text.nullish(),
						symbol_line_discount: text.nullish(),
						total: text.nullish(),
						assigned_to: z
							.looseObject({
								id: text.nullish(),
								fullname: text.nullish(),
								image: text.nullish(),
							})
							.nullish(),
						created_on: count.nullish(),
						taxclass: z
							.looseObject({ id: text.nullish(), name: text.nullish() })
							.nullish(),
						device_location: z.looseObject({ name: text.nullish() }).nullish(),
						serial: text.nullish(),
						task_type: z
							.looseObject({ id: text.nullish(), name: text.nullish() })
							.nullish(),
						suplied: z
							.array(
								z.union([
									text,
									z.looseObject({
										name: open.nullish(),
										result: open.nullish(),
									}),
								]),
							)
							.nullish(),
						name: text.nullish(),
						manufacturer_id: text.nullish(),
						is_labor_category: count.nullish(),
						additional_notes: text.nullish(),
						quantity: text.nullish(),
						name_with_device_and_manufacturer: text.nullish(),
						manufacturer_name: text.nullish(),
						device_name: text.nullish(),
						PreConditions: z
							.array(
								z.union([
									text,
									z.looseObject({
										name: open.nullish(),
										result: open.nullish(),
									}),
								]),
							)
							.nullish(),
						PostConditions: z
							.array(
								z.union([
									text,
									z.looseObject({
										name: open.nullish(),
										result: open.nullish(),
									}),
								]),
							)
							.nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									name: text.nullish(),
									label: text.nullish(),
									value: text.nullish(),
								}),
							)
							.nullish(),
						PreConditions_images: z.array(text).nullish(),
						PostConditions_images: z.array(text).nullish(),
						parts: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									sku: text.nullish(),
									crossId: text.nullish(),
									quantity: count.nullish(),
									status: text.nullish(),
									retail_price: text.nullish(),
									price: text.nullish(),
									gst: text.nullish(),
									in_stock: text.nullish(),
									item_serials: text.nullish(),
									tax_class: z
										.looseObject({
											tax_class: open.nullish(),
											id: open.nullish(),
											tax_percent: open.nullish(),
											tax_inclusive: open.nullish(),
										})
										.nullish(),
									warranty: text.nullish(),
									warranty_timeframe: count.nullish(),
									supplier: text.nullish(),
									is_special: text.nullish(),
									special_status: text.nullish(),
									manufacturer_id: text.nullish(),
									manufacturer_name: text.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			hostory: z
				.array(
					z.looseObject({
						description: text.nullish(),
						creationdate: count.nullish(),
					}),
				)
				.nullish(),
			notes: z
				.array(
					z.looseObject({
						tittle: text.nullish(),
						is_flag: text.nullish(),
						id: text.nullish(),
						type: count.nullish(),
						user: text.nullish(),
						msg_text: text.nullish(),
						image: text.nullish(),
						created_on: count.nullish(),
						devicename: text.nullish(),
						deviceId: text.nullish(),
						parent: text.nullish(),
					}),
				)
				.nullish(),
			unlocks: z.array(text).nullish(),
			accessory: z.array(text).nullish(),
		}),
	}),
	'tickets.listTags': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(z.looseObject({ id: text.nullish(), name: text.nullish() })),
	}),
	'tickets.convertToInvoice': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			invoice: z
				.looseObject({ id: text.nullish(), order_id: text.nullish() })
				.nullish(),
		}),
	}),
	'reports.getCashDrawer': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: v1CashdrawerDataReply,
	}),
	'tickets.sendEmail': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(map),
	}),
	'tickets.sendSms': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(map),
	}),
	'tickets.uploadAttachment': z.looseObject({
		success: flag.nullish(),
		count: count.nullish(),
		message: text.nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: text.nullish(),
					ticket_id: text.nullish(),
					ticket_inv: count.nullish(),
					filename: text.nullish(),
					notes: text.nullish(),
					created_on: text.nullish(),
					url: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tickets.getHistory': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			history: z
				.array(
					z.looseObject({
						id: text.nullish(),
						date: count.nullish(),
						entity: text.nullish(),
						entity_id: text.nullish(),
						action: text.nullish(),
						field: text.nullish(),
						employee_id: text.nullish(),
						employee_name: text.nullish(),
						description: text.nullish(),
						ticket_id: text.nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: count.nullish(),
					per_page: count.nullish(),
					total_records: count.nullish(),
					total_pages: count.nullish(),
					next_page_exist: count.nullish(),
					next_page: count.nullish(),
					previous_page_exist: count.nullish(),
					previous_page: count.nullish(),
				})
				.nullish(),
		}),
	}),
	'tickets.listChanges': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			changes: z
				.array(
					z.looseObject({
						id: text.nullish(),
						date: count.nullish(),
						entity: text.nullish(),
						entity_id: text.nullish(),
						action: text.nullish(),
						field: text.nullish(),
						employee_id: text.nullish(),
						employee_name: text.nullish(),
						description: text.nullish(),
						ticket_id: text.nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: count.nullish(),
					per_page: count.nullish(),
					total_records: count.nullish(),
					total_pages: count.nullish(),
					next_page_exist: count.nullish(),
					next_page: count.nullish(),
					previous_page_exist: count.nullish(),
					previous_page: count.nullish(),
				})
				.nullish(),
		}),
	}),
	'inventory.listChanges': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.looseObject({
			changes: z
				.array(
					z.looseObject({
						id: text.nullish(),
						date: count.nullish(),
						entity: text.nullish(),
						entity_id: text.nullish(),
						action: text.nullish(),
						field: text.nullish(),
						employee_id: text.nullish(),
						employee_name: text.nullish(),
						description: text.nullish(),
						inventory_id: text.nullish(),
						is_tradein: count.nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					page: count.nullish(),
					per_page: count.nullish(),
					total_records: count.nullish(),
					total_pages: count.nullish(),
					next_page_exist: count.nullish(),
					next_page: count.nullish(),
					previous_page_exist: count.nullish(),
					previous_page: count.nullish(),
				})
				.nullish(),
		}),
	}),
	'inventory.listSuppliers': z.looseObject({
		success: flag.nullish(),
		statusCode: count.nullish(),
		message: text.nullish(),
		data: z.array(z.looseObject({ id: text.nullish(), name: text.nullish() })),
	}),
};
