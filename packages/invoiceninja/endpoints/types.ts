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
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const matchInputInput = z.strictObject({
	id: id.describe('Bank transaction id'),
	invoice_ids: id
		.optional()
		.describe('Invoices paid by money in, comma separated'),
	payment_id: id.optional().describe('Payment it belongs to'),
	expense_id: id.optional().describe('Expenses it paid, comma separated'),
	ninja_category_id: id.optional().describe('Category of the new expense'),
	vendor_id: id.optional().describe('Vendor of the new expense'),
	client_id: id.optional().describe('Client of the new expense'),
	project_id: id.optional(),
	should_be_invoiced: z
		.boolean()
		.optional()
		.describe('Bill the new expense to the client later'),
});
const ruleInputInput = z.strictObject({
	search_key: z.enum([
		'description',
		'amount',
		'participant',
		'participant_name',
	]),
	operator: z
		.enum([
			'is',
			'contains',
			'starts_with',
			'is_empty',
			'=',
			'>',
			'>=',
			'<',
			'<=',
		])
		.describe(
			'Text takes is, contains, starts_with and is_empty. amount takes the signs',
		),
	value: z.string().optional(),
});
const designPartsInput = z.strictObject({
	includes: z.string().optional().describe('Styles'),
	header: z.string().optional(),
	body: z.string().optional(),
	footer: z.string().optional(),
	product: z.string().optional(),
	task: z.string().optional(),
});
const settingsInputInput = z.strictObject({
	currency_id: id.optional().describe('Currency id from statics.get'),
	language_id: id.optional().describe('Language id from statics.get'),
	payment_terms: z.string().optional().describe('Days'),
	valid_until: z.string().optional().describe('Days a quote is valid'),
	default_task_rate: z.number().optional().describe('Per hour'),
});
const scheduleParametersInput = z.strictObject({
	clients: z
		.array(z.string())
		.optional()
		.describe('Client ids. Every client without it'),
	date_range: z
		.enum([
			'last7_days',
			'last30_days',
			'last365_days',
			'this_month',
			'last_month',
			'this_quarter',
			'last_quarter',
			'this_year',
			'last_year',
			'all_time',
			'custom',
		])
		.optional()
		.describe('custom needs start_date and end_date'),
	start_date: z.string().optional(),
	end_date: z.string().optional(),
	entity: z
		.enum(['invoice', 'quote', 'credit', 'purchase_order'])
		.optional()
		.describe('For email_record'),
	entity_id: id.optional().describe('For email_record'),
	report_name: z
		.enum([
			'ar_detailed',
			'ar_summary',
			'client_balance',
			'tax_summary',
			'profitloss',
			'client_sales',
			'user_sales',
			'product_sales',
			'clients',
			'client_contacts',
			'credits',
			'documents',
			'expenses',
			'invoices',
			'invoice_items',
			'quotes',
			'quote_items',
			'recurring_invoices',
			'payments',
			'products',
			'tasks',
		])
		.optional()
		.describe('For email_report'),
	status: z.string().optional(),
	show_payments_table: z.boolean().optional(),
	show_credits_table: z.boolean().optional(),
	show_aging_table: z.boolean().optional(),
	report_keys: z.array(z.string()).optional(),
});
const lineItemInputInput = z.strictObject({
	product_key: z.string().optional().describe('Name of the product or service'),
	notes: z.string().optional().describe('Description shown to the client'),
	quantity: z.number().optional(),
	cost: z.number().optional().describe('Price per unit'),
	discount: z.number().optional(),
	is_amount_discount: z
		.boolean()
		.optional()
		.describe('The discount is an amount, not a percentage'),
	tax_name1: z.string().optional().describe('Name of tax 1'),
	tax_rate1: z.number().optional().describe('Percent'),
	tax_name2: z.string().optional(),
	tax_rate2: z.number().optional(),
	tax_name3: z.string().optional(),
	tax_rate3: z.number().optional(),
	type_id: z
		.enum(['1', '2', '3', '4', '5', '6'])
		.optional()
		.describe(
			'1 product, 2 service, 6 expense. 3, 4 and 5 are fees that Invoice Ninja added: only to keep such a line',
		),
	task_id: id.optional().describe('Task this line bills'),
	expense_id: id.optional().describe('Expense this line bills'),
	date: z.string().optional(),
	tax_id: id.optional(),
	is_optional: z
		.boolean()
		.optional()
		.describe('The client can leave it out of a quote'),
	product_cost: z.number().optional().describe('What it costs you'),
	unit_code: z
		.string()
		.optional()
		.describe('Unit for electronic invoices, such as C62'),
	custom_value1: z.string().optional(),
	custom_value2: z.string().optional(),
	custom_value3: z.string().optional(),
	custom_value4: z.string().optional(),
});
const clientInviteInput = z.strictObject({ client_contact_id: id });
const timeInputInput = z.strictObject({
	start: z.number().int().describe('Unix time in seconds'),
	end: z
		.number()
		.int()
		.optional()
		.describe('Unix time in seconds. 0 for a running timer'),
	description: z.string().optional(),
	billable: z.boolean().optional().describe('true without it'),
});
const installmentInput = z.strictObject({
	date: z.string().describe('When it is due. As 2026-12-31'),
	amount: z.number(),
	is_amount: z
		.boolean()
		.describe(
			'false: amount is a percentage. The same for all installments, which add up to the amount of the invoice or to 100',
		),
});
const contactInputInput = z.strictObject({
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	is_primary: z.boolean().optional(),
	send_email: z
		.boolean()
		.optional()
		.describe('This contact gets the documents by email'),
	cc_only: z.boolean().optional().describe('Only in copy'),
	custom_value1: z.string().optional(),
	custom_value2: z.string().optional(),
	custom_value3: z.string().optional(),
	custom_value4: z.string().optional(),
});
const contactKeptInput = z.strictObject({
	id: id
		.optional()
		.describe('Id of a contact to keep. A contact without id is new'),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().optional(),
	is_primary: z.boolean().optional(),
	send_email: z
		.boolean()
		.optional()
		.describe('This contact gets the documents by email'),
	cc_only: z.boolean().optional().describe('Only in copy'),
	custom_value1: z.string().optional(),
	custom_value2: z.string().optional(),
	custom_value3: z.string().optional(),
	custom_value4: z.string().optional(),
});
const invoicePartInput = z.strictObject({ invoice_id: id, amount: z.number() });
const creditPartInput = z.strictObject({ credit_id: id, amount: z.number() });
const vendorInviteInput = z.strictObject({ vendor_contact_id: id });
const activityReply = z.looseObject({
	id: id.nullish(),
	activity_type_id: id.nullish(),
	client_id: id.nullish(),
	recurring_invoice_id: id.nullish(),
	recurring_expense_id: id.nullish(),
	purchase_order_id: id.nullish(),
	vendor_id: id.nullish(),
	user_id: id.nullish(),
	invoice_id: id.nullish(),
	quote_id: id.nullish(),
	payment_id: id.nullish(),
	credit_id: id.nullish(),
	expense_id: id.nullish(),
	task_id: id.nullish(),
	contact_id: id.nullish(),
	is_system: flag.nullish(),
	notes: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
});
const paginationReply = z.looseObject({
	total: count.nullish(),
	count: count.nullish(),
	per_page: count.nullish(),
	current_page: count.nullish(),
	total_pages: count.nullish(),
});
const bankIntegrationReply = z.looseObject({
	id: id.nullish(),
	provider_name: text.nullish(),
	bank_account_name: text.nullish(),
	bank_account_status: text.nullish(),
	bank_account_type: text.nullish(),
	balance: count.nullish(),
	currency: text.nullish(),
	nickname: text.nullish(),
	from_date: text.nullish(),
	disabled_upstream: flag.nullish(),
	auto_sync: flag.nullish(),
	integration_type: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const tagRefReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
});
const bankTransactionReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	bank_integration_id: id.nullish(),
	transaction_id: id.nullish(),
	amount: count.nullish(),
	currency_id: id.nullish(),
	account_type: text.nullish(),
	category_id: id.nullish(),
	ninja_category_id: id.nullish(),
	category_type: text.nullish(),
	date: text.nullish(),
	status_id: id.nullish(),
	description: text.nullish(),
	participant: text.nullish(),
	participant_name: text.nullish(),
	base_type: text.nullish(),
	invoice_ids: id.nullish(),
	expense_id: id.nullish(),
	payment_id: id.nullish(),
	vendor_id: id.nullish(),
	bank_transaction_rule_id: id.nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const changedReply = z.looseObject({
	id: id.nullish(),
	number: text.nullish(),
	name: text.nullish(),
	status_id: id.nullish(),
	balance: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const bankRuleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	rules: z.array(open).nullish(),
	auto_convert: flag.nullish(),
	matches_on_all: flag.nullish(),
	applies_to: text.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	category_id: id.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const gatewayReply = z.looseObject({
	id: id.nullish(),
	gateway_key: text.nullish(),
	label: text.nullish(),
	accepted_credit_cards: count.nullish(),
	require_cvv: flag.nullish(),
	show_billing_address: flag.nullish(),
	show_shipping_address: flag.nullish(),
	update_details: flag.nullish(),
	fees_and_limits: open.nullish(),
	token_billing: text.nullish(),
	test_mode: flag.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const designReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	is_custom: flag.nullish(),
	is_active: flag.nullish(),
	design: open.nullish(),
	is_free: flag.nullish(),
	is_template: flag.nullish(),
	entities: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const documentReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	preview: text.nullish(),
	size: count.nullish(),
	width: count.nullish(),
	height: count.nullish(),
	is_default: flag.nullish(),
	is_public: flag.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	vendor_id: id.nullish(),
	project_id: id.nullish(),
	documentable_id: id.nullish(),
	documentable_type: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const expenseCategoryReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const attachmentReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	size: count.nullish(),
	is_public: flag.nullish(),
});
const expenseReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	vendor_id: id.nullish(),
	client_id: id.nullish(),
	invoice_id: id.nullish(),
	project_id: id.nullish(),
	category_id: id.nullish(),
	bank_id: id.nullish(),
	number: text.nullish(),
	amount: count.nullish(),
	foreign_amount: count.nullish(),
	exchange_rate: count.nullish(),
	currency_id: id.nullish(),
	invoice_currency_id: id.nullish(),
	date: text.nullish(),
	payment_date: text.nullish(),
	payment_type_id: id.nullish(),
	transaction_reference: text.nullish(),
	private_notes: text.nullish(),
	public_notes: text.nullish(),
	should_be_invoiced: flag.nullish(),
	invoice_documents: flag.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	calculate_tax_by_amount: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	tax_amount1: count.nullish(),
	tax_amount2: count.nullish(),
	tax_amount3: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	transaction_id: id.nullish(),
	recurring_expense_id: id.nullish(),
	client: open.nullish(),
	vendor: open.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const groupSettingReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	settings: open.nullish(),
	documents: z.array(attachmentReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const paymentTermReply = z.looseObject({
	id: id.nullish(),
	num_days: count.nullish(),
	name: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const recurringExpenseReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	vendor_id: id.nullish(),
	client_id: id.nullish(),
	invoice_id: id.nullish(),
	project_id: id.nullish(),
	category_id: id.nullish(),
	bank_id: id.nullish(),
	number: text.nullish(),
	amount: count.nullish(),
	foreign_amount: count.nullish(),
	exchange_rate: count.nullish(),
	currency_id: id.nullish(),
	invoice_currency_id: id.nullish(),
	date: text.nullish(),
	payment_date: text.nullish(),
	payment_type_id: id.nullish(),
	transaction_reference: text.nullish(),
	private_notes: text.nullish(),
	public_notes: text.nullish(),
	should_be_invoiced: flag.nullish(),
	invoice_documents: flag.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	calculate_tax_by_amount: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	tax_amount1: count.nullish(),
	tax_amount2: count.nullish(),
	tax_amount3: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	frequency_id: id.nullish(),
	remaining_cycles: count.nullish(),
	last_sent_date: text.nullish(),
	next_send_date: text.nullish(),
	recurring_dates: z.array(open).nullish(),
	client: open.nullish(),
	vendor: open.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const staticCountryReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	full_name: text.nullish(),
	iso_3166_2: text.nullish(),
	iso_3166_3: text.nullish(),
	currency_code: text.nullish(),
	eea: flag.nullish(),
});
const staticCurrencyReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	code: text.nullish(),
	symbol: text.nullish(),
	precision: count.nullish(),
	thousand_separator: text.nullish(),
	decimal_separator: text.nullish(),
	swap_currency_symbol: flag.nullish(),
	exchange_rate: count.nullish(),
});
const staticLanguageReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	locale: text.nullish(),
});
const staticPaymentTypeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	gateway_type_id: id.nullish(),
});
const staticEntryReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
});
const staticTimezoneReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	location: text.nullish(),
	utc_offset: count.nullish(),
});
const staticDateFormatReply = z.looseObject({
	id: id.nullish(),
	format: text.nullish(),
	format_moment: text.nullish(),
	format_dart: text.nullish(),
});
const subscriptionReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	group_id: id.nullish(),
	name: text.nullish(),
	product_ids: id.nullish(),
	recurring_product_ids: id.nullish(),
	optional_product_ids: id.nullish(),
	optional_recurring_product_ids: id.nullish(),
	price: count.nullish(),
	promo_price: count.nullish(),
	frequency_id: id.nullish(),
	auto_bill: text.nullish(),
	promo_code: text.nullish(),
	promo_discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	allow_cancellation: flag.nullish(),
	per_seat_enabled: flag.nullish(),
	max_seats_limit: count.nullish(),
	trial_enabled: flag.nullish(),
	trial_duration: count.nullish(),
	allow_query_overrides: flag.nullish(),
	allow_plan_changes: flag.nullish(),
	refund_period: count.nullish(),
	purchase_page: text.nullish(),
	currency_id: id.nullish(),
	use_inventory_management: flag.nullish(),
	registration_required: flag.nullish(),
	steps: text.nullish(),
	remaining_cycles: count.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const scheduleReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	frequency_id: id.nullish(),
	next_run: text.nullish(),
	template: text.nullish(),
	is_paused: flag.nullish(),
	parameters: open.nullish(),
	remaining_cycles: count.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const taskStatusReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	status_order: count.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const taxRateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	rate: count.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const userReply = z.looseObject({
	id: id.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	last_login: count.nullish(),
	email_verified_at: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	language_id: id.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const webhookReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	target_url: text.nullish(),
	event_id: id.nullish(),
	event: text.nullish(),
	format: text.nullish(),
	rest_method: text.nullish(),
	headers: open.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const lineItemReply = z.looseObject({
	quantity: count.nullish(),
	cost: count.nullish(),
	product_key: text.nullish(),
	notes: text.nullish(),
	discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	line_total: count.nullish(),
	gross_line_total: count.nullish(),
	tax_amount: count.nullish(),
	date: text.nullish(),
	type_id: id.nullish(),
	tax_id: id.nullish(),
	task_id: id.nullish(),
	expense_id: id.nullish(),
});
const invitationReply = z.looseObject({
	id: id.nullish(),
	client_contact_id: id.nullish(),
	vendor_contact_id: id.nullish(),
	link: text.nullish(),
	sent_date: text.nullish(),
	viewed_date: text.nullish(),
	opened_date: text.nullish(),
	email_status: text.nullish(),
	email_error: text.nullish(),
});
const creditReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	project_id: id.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	design_id: id.nullish(),
	location_id: id.nullish(),
	amount: count.nullish(),
	balance: count.nullish(),
	paid_to_date: count.nullish(),
	status_id: id.nullish(),
	number: text.nullish(),
	po_number: text.nullish(),
	date: text.nullish(),
	due_date: text.nullish(),
	last_sent_date: text.nullish(),
	terms: text.nullish(),
	public_notes: text.nullish(),
	private_notes: text.nullish(),
	footer: text.nullish(),
	discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	partial: count.nullish(),
	partial_due_date: text.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	total_taxes: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	custom_surcharge1: count.nullish(),
	custom_surcharge2: count.nullish(),
	custom_surcharge3: count.nullish(),
	custom_surcharge4: count.nullish(),
	exchange_rate: count.nullish(),
	line_items: z.array(lineItemReply).nullish(),
	invitations: z.array(invitationReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
	reminder1_sent: text.nullish(),
	reminder2_sent: text.nullish(),
	reminder3_sent: text.nullish(),
	reminder_last_sent: text.nullish(),
	invoice_id: id.nullish(),
	client: open.nullish(),
});
const tagReply = z.looseObject({
	id: id.nullish(),
	entity_type: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const locationReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	name: text.nullish(),
	phone: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	postal_code: text.nullish(),
	country_id: id.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	is_shipping_location: flag.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const recurringInvoiceReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	project_id: id.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	design_id: id.nullish(),
	location_id: id.nullish(),
	amount: count.nullish(),
	balance: count.nullish(),
	paid_to_date: count.nullish(),
	status_id: id.nullish(),
	number: text.nullish(),
	po_number: text.nullish(),
	date: text.nullish(),
	due_date: text.nullish(),
	last_sent_date: text.nullish(),
	terms: text.nullish(),
	public_notes: text.nullish(),
	private_notes: text.nullish(),
	footer: text.nullish(),
	discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	partial: count.nullish(),
	partial_due_date: text.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	total_taxes: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	custom_surcharge1: count.nullish(),
	custom_surcharge2: count.nullish(),
	custom_surcharge3: count.nullish(),
	custom_surcharge4: count.nullish(),
	exchange_rate: count.nullish(),
	line_items: z.array(lineItemReply).nullish(),
	invitations: z.array(invitationReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
	frequency_id: id.nullish(),
	remaining_cycles: count.nullish(),
	next_send_date: text.nullish(),
	next_send_datetime: text.nullish(),
	due_date_days: text.nullish(),
	auto_bill: text.nullish(),
	auto_bill_enabled: flag.nullish(),
	subscription_id: id.nullish(),
	client: open.nullish(),
});
const timeEntryReply = z.looseObject({
	start: count.nullish(),
	end: count.nullish(),
	description: text.nullish(),
	billable: flag.nullish(),
});
const taskReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	client_id: id.nullish(),
	project_id: id.nullish(),
	invoice_id: id.nullish(),
	status_id: id.nullish(),
	number: text.nullish(),
	description: text.nullish(),
	rate: count.nullish(),
	duration: count.nullish(),
	time_log: z.array(timeEntryReply).nullish(),
	is_running: flag.nullish(),
	is_date_based: flag.nullish(),
	status_order: count.nullish(),
	date: text.nullish(),
	due_date: text.nullish(),
	estimated_duration: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	project: open.nullish(),
	client: open.nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const quoteReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	project_id: id.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	design_id: id.nullish(),
	location_id: id.nullish(),
	amount: count.nullish(),
	balance: count.nullish(),
	paid_to_date: count.nullish(),
	status_id: id.nullish(),
	number: text.nullish(),
	po_number: text.nullish(),
	date: text.nullish(),
	due_date: text.nullish(),
	last_sent_date: text.nullish(),
	terms: text.nullish(),
	public_notes: text.nullish(),
	private_notes: text.nullish(),
	footer: text.nullish(),
	discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	partial: count.nullish(),
	partial_due_date: text.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	total_taxes: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	custom_surcharge1: count.nullish(),
	custom_surcharge2: count.nullish(),
	custom_surcharge3: count.nullish(),
	custom_surcharge4: count.nullish(),
	exchange_rate: count.nullish(),
	line_items: z.array(lineItemReply).nullish(),
	invitations: z.array(invitationReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
	reminder1_sent: text.nullish(),
	reminder2_sent: text.nullish(),
	reminder3_sent: text.nullish(),
	reminder_last_sent: text.nullish(),
	invoice_id: id.nullish(),
	client: open.nullish(),
});
const invoiceReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	project_id: id.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	design_id: id.nullish(),
	location_id: id.nullish(),
	amount: count.nullish(),
	balance: count.nullish(),
	paid_to_date: count.nullish(),
	status_id: id.nullish(),
	number: text.nullish(),
	po_number: text.nullish(),
	date: text.nullish(),
	due_date: text.nullish(),
	last_sent_date: text.nullish(),
	terms: text.nullish(),
	public_notes: text.nullish(),
	private_notes: text.nullish(),
	footer: text.nullish(),
	discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	partial: count.nullish(),
	partial_due_date: text.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	total_taxes: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	custom_surcharge1: count.nullish(),
	custom_surcharge2: count.nullish(),
	custom_surcharge3: count.nullish(),
	custom_surcharge4: count.nullish(),
	exchange_rate: count.nullish(),
	line_items: z.array(lineItemReply).nullish(),
	invitations: z.array(invitationReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
	reminder1_sent: text.nullish(),
	reminder2_sent: text.nullish(),
	reminder3_sent: text.nullish(),
	reminder_last_sent: text.nullish(),
	next_send_date: text.nullish(),
	recurring_id: id.nullish(),
	subscription_id: id.nullish(),
	auto_bill_enabled: flag.nullish(),
	has_tasks: flag.nullish(),
	has_expenses: flag.nullish(),
	client: open.nullish(),
});
const projectReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	client_id: id.nullish(),
	name: text.nullish(),
	number: text.nullish(),
	task_rate: count.nullish(),
	due_date: text.nullish(),
	private_notes: text.nullish(),
	public_notes: text.nullish(),
	budgeted_hours: count.nullish(),
	budgeted_amount: count.nullish(),
	current_hours: count.nullish(),
	color: text.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	documents: z.array(attachmentReply).nullish(),
	client: open.nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const contactReply = z.looseObject({
	id: id.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	is_primary: flag.nullish(),
	send_email: flag.nullish(),
	cc_only: flag.nullish(),
	is_locked: flag.nullish(),
	last_login: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
});
const vendorReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	name: text.nullish(),
	display_name: text.nullish(),
	number: text.nullish(),
	website: text.nullish(),
	phone: text.nullish(),
	private_notes: text.nullish(),
	public_notes: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	postal_code: text.nullish(),
	country_id: id.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	currency_id: id.nullish(),
	language_id: id.nullish(),
	vat_number: text.nullish(),
	id_number: text.nullish(),
	routing_id: id.nullish(),
	classification: text.nullish(),
	is_tax_exempt: flag.nullish(),
	last_login: count.nullish(),
	contacts: z.array(contactReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const paymentableReply = z.looseObject({
	id: id.nullish(),
	invoice_id: id.nullish(),
	credit_id: id.nullish(),
	amount: count.nullish(),
	refunded: count.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
});
const paymentReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	client_id: id.nullish(),
	client_contact_id: id.nullish(),
	vendor_id: id.nullish(),
	project_id: id.nullish(),
	invitation_id: id.nullish(),
	amount: count.nullish(),
	refunded: count.nullish(),
	applied: count.nullish(),
	number: text.nullish(),
	date: text.nullish(),
	type_id: id.nullish(),
	status_id: id.nullish(),
	transaction_reference: text.nullish(),
	transaction_id: id.nullish(),
	private_notes: text.nullish(),
	is_manual: flag.nullish(),
	company_gateway_id: id.nullish(),
	gateway_type_id: id.nullish(),
	currency_id: id.nullish(),
	exchange_rate: count.nullish(),
	exchange_currency_id: id.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	paymentables: z.array(paymentableReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	client: open.nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const clientReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	name: text.nullish(),
	display_name: text.nullish(),
	number: text.nullish(),
	website: text.nullish(),
	phone: text.nullish(),
	balance: count.nullish(),
	paid_to_date: count.nullish(),
	payment_balance: count.nullish(),
	credit_balance: count.nullish(),
	private_notes: text.nullish(),
	public_notes: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	postal_code: text.nullish(),
	country_id: id.nullish(),
	shipping_address1: text.nullish(),
	shipping_address2: text.nullish(),
	shipping_city: text.nullish(),
	shipping_state: text.nullish(),
	shipping_postal_code: text.nullish(),
	shipping_country_id: id.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	vat_number: text.nullish(),
	id_number: text.nullish(),
	has_valid_vat_number: flag.nullish(),
	is_tax_exempt: flag.nullish(),
	routing_id: id.nullish(),
	classification: text.nullish(),
	group_settings_id: id.nullish(),
	industry_id: id.nullish(),
	size_id: id.nullish(),
	last_login: count.nullish(),
	settings: open.nullish(),
	contacts: z.array(contactReply).nullish(),
	locations: z.array(locationReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});
const purchaseOrderReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	project_id: id.nullish(),
	client_id: id.nullish(),
	vendor_id: id.nullish(),
	design_id: id.nullish(),
	location_id: id.nullish(),
	amount: count.nullish(),
	balance: count.nullish(),
	paid_to_date: count.nullish(),
	status_id: id.nullish(),
	number: text.nullish(),
	po_number: text.nullish(),
	date: text.nullish(),
	due_date: text.nullish(),
	last_sent_date: text.nullish(),
	terms: text.nullish(),
	public_notes: text.nullish(),
	private_notes: text.nullish(),
	footer: text.nullish(),
	discount: count.nullish(),
	is_amount_discount: flag.nullish(),
	partial: count.nullish(),
	partial_due_date: text.nullish(),
	uses_inclusive_taxes: flag.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	total_taxes: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	custom_surcharge1: count.nullish(),
	custom_surcharge2: count.nullish(),
	custom_surcharge3: count.nullish(),
	custom_surcharge4: count.nullish(),
	exchange_rate: count.nullish(),
	line_items: z.array(lineItemReply).nullish(),
	invitations: z.array(invitationReply).nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
	invoice_id: id.nullish(),
	quote_id: id.nullish(),
	expense_id: id.nullish(),
	currency_id: id.nullish(),
	vendor: open.nullish(),
	client: open.nullish(),
});
const productReply = z.looseObject({
	id: id.nullish(),
	user_id: id.nullish(),
	assigned_user_id: id.nullish(),
	product_key: text.nullish(),
	notes: text.nullish(),
	cost: count.nullish(),
	price: count.nullish(),
	quantity: count.nullish(),
	tax_name1: text.nullish(),
	tax_rate1: count.nullish(),
	tax_name2: text.nullish(),
	tax_rate2: count.nullish(),
	tax_name3: text.nullish(),
	tax_rate3: count.nullish(),
	custom_value1: text.nullish(),
	custom_value2: text.nullish(),
	custom_value3: text.nullish(),
	custom_value4: text.nullish(),
	in_stock_quantity: count.nullish(),
	stock_notification: flag.nullish(),
	stock_notification_threshold: count.nullish(),
	max_quantity: count.nullish(),
	product_image: text.nullish(),
	tax_id: id.nullish(),
	income_account_id: id.nullish(),
	documents: z.array(attachmentReply).nullish(),
	tags: z.array(tagRefReply).nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	archived_at: count.nullish(),
	is_deleted: flag.nullish(),
});

export const invoiceninjaEndpointInputSchemas = {
	'activities.list': z.strictObject({
		rows: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('How many of the latest. 75 without it'),
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
	}),
	'activities.getDocument': z.strictObject({
		activity_id: segment.describe('Id'),
	}),
	'activities.listForRecord': z.strictObject({
		entity: z.enum([
			'invoice',
			'quote',
			'credit',
			'purchase_order',
			'payment',
			'client',
			'vendor',
			'expense',
			'task',
			'project',
			'subscription',
			'recurring_invoice',
			'recurring_expense',
		]),
		entity_id: id.describe('Id of the record'),
		rows: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('How many of the latest. 75 without it'),
	}),
	'activities.addNote': z.strictObject({
		entity: z.enum([
			'invoices',
			'quotes',
			'credits',
			'recurring_invoices',
			'clients',
			'vendors',
			'payments',
			'projects',
			'tasks',
			'expenses',
			'recurring_expenses',
			'purchase_orders',
		]),
		entity_id: id.describe('Id of the record'),
		notes: z.string(),
	}),
	'bankIntegrations.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
	}),
	'bankIntegrations.get': z.strictObject({ id: segment.describe('Id') }),
	'bankTransactions.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as date|desc'),
		client_status: z
			.array(
				z.enum([
					'unmatched',
					'matched',
					'converted',
					'deposits',
					'withdrawals',
				]),
			)
			.optional()
			.describe('By state'),
		bank_integration_ids: z.array(id).optional().describe('Bank account ids'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
	}),
	'bankTransactions.create': z.strictObject({
		bank_integration_id: id.describe(
			'Bank account id from bankIntegrations.list',
		),
		base_type: z
			.enum(['CREDIT', 'DEBIT'])
			.describe('CREDIT money in, DEBIT money out'),
		amount: z.number(),
		date: z
			.string()
			.optional()
			.describe('Day of the transaction. As 2026-12-31'),
		description: z.string().optional(),
		currency_id: id.optional(),
		participant: z.string().optional().describe('Account of the other side'),
		participant_name: z.string().optional(),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
	}),
	'bankTransactions.get': z.strictObject({ id: segment.describe('Id') }),
	'bankTransactions.update': z
		.strictObject({
			id: segment.describe('Id'),
			amount: z.number().optional(),
			date: z
				.string()
				.optional()
				.describe('Day of the transaction. As 2026-12-31'),
			description: z.string().optional(),
			currency_id: id.optional(),
			participant: z.string().optional().describe('Account of the other side'),
			participant_name: z.string().optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'bankTransactions.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactions.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactions.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactions.convertMatched': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactions.unlink': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactions.match': z.strictObject({
		transactions: z.array(matchInputInput).min(1).describe('What each one is'),
	}),
	'bankTransactionRules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
	}),
	'bankTransactionRules.create': z.strictObject({
		name: z.string(),
		rules: z.array(ruleInputInput).describe('Conditions'),
		matches_on_all: z
			.boolean()
			.optional()
			.describe('All conditions must fit, not one'),
		applies_to: z
			.enum(['DEBIT', 'CREDIT'])
			.optional()
			.describe('DEBIT money out, CREDIT money in'),
		auto_convert: z
			.boolean()
			.optional()
			.describe('Make the expense or payment without asking'),
		client_id: id.optional(),
		vendor_id: id.optional(),
		category_id: id.optional(),
	}),
	'bankTransactionRules.get': z.strictObject({ id: segment.describe('Id') }),
	'bankTransactionRules.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			rules: z
				.array(ruleInputInput)
				.optional()
				.describe('Conditions. Replaces all of them'),
			matches_on_all: z
				.boolean()
				.optional()
				.describe('All conditions must fit, not one'),
			applies_to: z
				.enum(['DEBIT', 'CREDIT'])
				.optional()
				.describe('DEBIT money out, CREDIT money in'),
			auto_convert: z
				.boolean()
				.optional()
				.describe('Make the expense or payment without asking'),
			client_id: id.optional(),
			vendor_id: id.optional(),
			category_id: id.optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'bankTransactionRules.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactionRules.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'bankTransactionRules.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'charts.getTotals': z
		.strictObject({
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			include_drafts: z.boolean().optional().describe('Count drafts too'),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'charts.getSummary': z
		.strictObject({
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			include_drafts: z.boolean().optional().describe('Count drafts too'),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'charts.getFigure': z
		.strictObject({
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			field: z.enum([
				'active_invoices',
				'outstanding_invoices',
				'completed_payments',
				'refunded_payments',
				'active_quotes',
				'unapproved_quotes',
				'logged_tasks',
				'invoiced_tasks',
				'paid_tasks',
				'task_estimated_duration',
				'task_remaining_estimated_duration',
				'unestimated_tasks',
				'tasks_over_estimate',
				'overdue_tasks',
				'tasks_due',
				'logged_expenses',
				'pending_expenses',
				'invoiced_expenses',
				'invoice_paid_expenses',
			]),
			calculation: z
				.enum(['sum', 'avg', 'count'])
				.describe(
					'The durations take sum or avg. overdue_tasks, tasks_due, unestimated_tasks and tasks_over_estimate take count',
				),
			period: z.enum(['current', 'previous', 'total']),
			format: z
				.enum(['time', 'money'])
				.optional()
				.describe(
					'Hours or money, for logged_tasks, invoiced_tasks, paid_tasks. The durations need time',
				),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'companies.getCurrent': z.strictObject({}),
	'companyGateways.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
	}),
	'companyGateways.get': z.strictObject({ id: segment.describe('Id') }),
	'designs.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
		entities: z
			.string()
			.optional()
			.describe('Only designs for this kind of document, such as invoice'),
		template: z.boolean().optional().describe('true: templates only'),
	}),
	'designs.create': z.strictObject({
		name: z.string(),
		design: designPartsInput.describe('HTML of each part'),
		is_template: z.boolean().optional(),
		entities: z
			.string()
			.optional()
			.describe('Kinds of documents for a template, comma separated'),
	}),
	'designs.get': z.strictObject({ id: segment.describe('Id') }),
	'designs.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			design: designPartsInput
				.optional()
				.describe('HTML of each part. A part you leave out stays'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'designs.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'designs.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'designs.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'documents.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z.string().optional().describe('Part of the name'),
		client_id: id.optional().describe('Only of this client'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as created_at|desc'),
	}),
	'emails.send': z.strictObject({
		entity: z.enum(['invoice', 'quote', 'credit', 'purchase_order']),
		entity_id: id.describe('Id of the document'),
		template: z
			.enum([
				'email_template_invoice',
				'email_template_quote',
				'email_template_credit',
				'email_template_purchase_order',
				'email_template_reminder1',
				'email_template_reminder2',
				'email_template_reminder3',
				'email_template_reminder_endless',
				'email_template_custom1',
				'email_template_custom2',
				'email_template_custom3',
				'email_quote_template_reminder1',
			])
			.describe('Text to start from'),
		subject: z
			.string()
			.optional()
			.describe('Replaces the subject of the template'),
		body: z
			.string()
			.optional()
			.describe('Replaces the text of the template. HTML is allowed'),
		cc_email: z
			.array(z.string())
			.max(4)
			.optional()
			.describe(
				'Addresses in copy. invoicing.co sends these only on some plans',
			),
	}),
	'expenseCategories.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
	}),
	'expenseCategories.create': z.strictObject({
		name: z.string(),
		color: z.string().optional().describe('Such as #2f80ed'),
	}),
	'expenseCategories.get': z.strictObject({ id: segment.describe('Id') }),
	'expenseCategories.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			color: z.string().optional().describe('Such as #2f80ed'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'expenseCategories.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'expenseCategories.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'expenseCategories.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'expenses.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as date|desc'),
		client_status: z
			.array(
				z.enum([
					'logged',
					'pending',
					'invoiced',
					'uninvoiced',
					'paid',
					'unpaid',
					'uncategorized',
				]),
			)
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		vendor_id: id.optional().describe('Only of this vendor'),
		categories: z.array(z.string()).optional().describe('Category ids'),
		project_id: id.optional().describe('Only of this project'),
		number: z.string().optional().describe('Exact number'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'vendor', 'category', 'invoice', 'project']))
			.optional()
			.describe('Records to send along'),
	}),
	'expenses.create': z.strictObject({
		amount: z.number(),
		date: z.string().optional().describe('Today without it. As 2026-12-31'),
		category_id: id
			.optional()
			.describe('Category id from expenseCategories.list'),
		vendor_id: id.optional(),
		client_id: id.optional(),
		project_id: id
			.optional()
			.describe('The expense takes the client of the project'),
		public_notes: z.string().optional(),
		private_notes: z.string().optional(),
		transaction_reference: z.string().optional(),
		payment_date: z
			.string()
			.optional()
			.describe(
				'When you paid it. A setting of the company emails the vendor about that. As 2026-12-31',
			),
		payment_type_id: id.optional().describe('Payment type id from statics.get'),
		currency_id: id.optional().describe('Currency id from statics.get'),
		invoice_currency_id: id.optional(),
		foreign_amount: z.number().optional(),
		exchange_rate: z
			.number()
			.optional()
			.describe(
				'Without it, or with 1, the rate of that day is used for another currency than that of the company',
			),
		should_be_invoiced: z
			.boolean()
			.optional()
			.describe('Bill it to the client later'),
		invoice_documents: z.boolean().optional(),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z.boolean().optional(),
		calculate_tax_by_amount: z.boolean().optional(),
		tax_amount1: z.number().optional(),
		tax_amount2: z.number().optional(),
		tax_amount3: z.number().optional(),
		number: z.string().optional(),
		assigned_user_id: id.optional(),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'expenses.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'vendor', 'category', 'invoice', 'project']))
			.optional()
			.describe('Records to send along'),
	}),
	'expenses.update': z
		.strictObject({
			id: segment.describe('Id'),
			amount: z.number().optional(),
			date: z.string().optional().describe('Day of the expense. As 2026-12-31'),
			category_id: id
				.optional()
				.describe('Category id from expenseCategories.list'),
			vendor_id: id.optional(),
			client_id: id.optional(),
			project_id: id
				.optional()
				.describe('The expense takes the client of the project'),
			public_notes: z.string().optional(),
			private_notes: z.string().optional(),
			transaction_reference: z.string().optional(),
			payment_date: z
				.string()
				.optional()
				.describe(
					'When you paid it. A setting of the company emails the vendor about that. As 2026-12-31',
				),
			payment_type_id: id
				.optional()
				.describe('Payment type id from statics.get'),
			currency_id: id.optional().describe('Currency id from statics.get'),
			invoice_currency_id: id.optional(),
			foreign_amount: z.number().optional(),
			exchange_rate: z.number().optional(),
			should_be_invoiced: z
				.boolean()
				.optional()
				.describe('Bill it to the client later'),
			invoice_documents: z.boolean().optional(),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z.boolean().optional(),
			calculate_tax_by_amount: z.boolean().optional(),
			tax_amount1: z.number().optional(),
			tax_amount2: z.number().optional(),
			tax_amount3: z.number().optional(),
			number: z.string().optional(),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'expenses.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'expenses.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'expenses.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'expenses.categorize': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		category_id: id.describe('Category id from expenseCategories.list'),
	}),
	'expenses.setField': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		column: z.enum([
			'client_id',
			'project_id',
			'public_notes',
			'private_notes',
			'should_be_invoiced',
			'uses_inclusive_taxes',
			'custom_value1',
			'custom_value2',
			'custom_value3',
			'custom_value4',
		]),
		new_value: z.string(),
	}),
	'groupSettings.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
	}),
	'groupSettings.create': z.strictObject({
		name: z.string(),
		settings: settingsInputInput
			.optional()
			.describe('Settings for the clients in the group'),
	}),
	'groupSettings.get': z.strictObject({ id: segment.describe('Id') }),
	'groupSettings.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			settings: settingsInputInput
				.optional()
				.describe('Settings for the clients in the group'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'groupSettings.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'groupSettings.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'groupSettings.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'paymentTerms.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as num_days|asc'),
	}),
	'paymentTerms.create': z.strictObject({
		num_days: z.number().int().min(0).describe('Days to pay'),
	}),
	'paymentTerms.get': z.strictObject({ id: segment.describe('Id') }),
	'paymentTerms.update': z.strictObject({
		id: segment.describe('Id'),
		num_days: z.number().int().min(0).describe('Days to pay'),
	}),
	'paymentTerms.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'paymentTerms.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'paymentTerms.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'account.get': z.strictObject({}),
	'recurringExpenses.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_id: id.optional().describe('Only of this client'),
		vendor_id: id.optional().describe('Only of this vendor'),
		number: z.string().optional().describe('Exact number'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'vendor']))
			.optional()
			.describe('Records to send along'),
	}),
	'recurringExpenses.create': z.strictObject({
		amount: z.number(),
		category_id: id
			.optional()
			.describe('Category id from expenseCategories.list'),
		vendor_id: id.optional(),
		client_id: id.optional(),
		project_id: id
			.optional()
			.describe('The expense takes the client of the project'),
		public_notes: z.string().optional(),
		private_notes: z.string().optional(),
		transaction_reference: z.string().optional(),
		payment_date: z
			.string()
			.optional()
			.describe('When you paid it. As 2026-12-31'),
		payment_type_id: id.optional().describe('Payment type id from statics.get'),
		currency_id: id.optional().describe('Currency id from statics.get'),
		invoice_currency_id: id.optional(),
		foreign_amount: z.number().optional(),
		exchange_rate: z.number().optional(),
		should_be_invoiced: z
			.boolean()
			.optional()
			.describe('Bill it to the client later'),
		invoice_documents: z.boolean().optional(),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z.boolean().optional(),
		calculate_tax_by_amount: z.boolean().optional(),
		tax_amount1: z.number().optional(),
		tax_amount2: z.number().optional(),
		tax_amount3: z.number().optional(),
		frequency_id: z
			.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
			.describe(
				'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
			),
		next_send_date: z
			.string()
			.optional()
			.describe('When the next expense is made. As 2026-12-31'),
		remaining_cycles: z
			.number()
			.int()
			.optional()
			.describe('How many more times. -1 has no end'),
		number: z.string().optional(),
		assigned_user_id: id.optional(),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'recurringExpenses.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'vendor']))
			.optional()
			.describe('Records to send along'),
	}),
	'recurringExpenses.update': z
		.strictObject({
			id: segment.describe('Id'),
			amount: z.number().optional(),
			category_id: id
				.optional()
				.describe('Category id from expenseCategories.list'),
			vendor_id: id.optional(),
			client_id: id.optional(),
			project_id: id
				.optional()
				.describe('The expense takes the client of the project'),
			public_notes: z.string().optional(),
			private_notes: z.string().optional(),
			transaction_reference: z.string().optional(),
			payment_date: z
				.string()
				.optional()
				.describe('When you paid it. As 2026-12-31'),
			payment_type_id: id
				.optional()
				.describe('Payment type id from statics.get'),
			currency_id: id.optional().describe('Currency id from statics.get'),
			invoice_currency_id: id.optional(),
			foreign_amount: z.number().optional(),
			exchange_rate: z.number().optional(),
			should_be_invoiced: z
				.boolean()
				.optional()
				.describe('Bill it to the client later'),
			invoice_documents: z.boolean().optional(),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z.boolean().optional(),
			calculate_tax_by_amount: z.boolean().optional(),
			tax_amount1: z.number().optional(),
			tax_amount2: z.number().optional(),
			tax_amount3: z.number().optional(),
			frequency_id: z
				.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
				.optional()
				.describe(
					'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
				),
			next_send_date: z
				.string()
				.optional()
				.describe('When the next expense is made. As 2026-12-31'),
			remaining_cycles: z
				.number()
				.int()
				.optional()
				.describe('How many more times. -1 has no end'),
			number: z.string().optional(),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'recurringExpenses.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringExpenses.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringExpenses.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringExpenses.start': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringExpenses.stop': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'reports.getRows': z.strictObject({
		hash: segment.describe('Id from reports.start'),
	}),
	'reports.getFile': z.strictObject({
		hash: segment.describe('Id from reports.start'),
	}),
	'statics.get': z.strictObject({
		sections: z
			.array(
				z.enum([
					'countries',
					'currencies',
					'languages',
					'payment_types',
					'industries',
					'sizes',
					'timezones',
					'date_formats',
				]),
			)
			.min(1)
			.describe('Which lists'),
		search: z
			.string()
			.optional()
			.describe('Only entries with this text in the name or code, such as EUR'),
	}),
	'subscriptions.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
	}),
	'subscriptions.create': z.strictObject({
		name: z.string(),
		product_ids: id.optional().describe('Product ids, comma separated'),
		recurring_product_ids: id
			.optional()
			.describe(
				'Products billed again and again, comma separated. Needs frequency_id',
			),
		optional_product_ids: id.optional(),
		optional_recurring_product_ids: id.optional(),
		frequency_id: z
			.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
			.optional()
			.describe(
				'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
			),
		remaining_cycles: z
			.number()
			.int()
			.optional()
			.describe('How many more times. -1 has no end'),
		steps: z
			.string()
			.describe(
				'Steps of the page, comma separated, from subscriptions.listSteps',
			),
		auto_bill: z.enum(['off', 'always', 'optin', 'optout']).optional(),
		promo_code: z.string().optional(),
		promo_discount: z.number().optional(),
		is_amount_discount: z.boolean().optional(),
		allow_cancellation: z.boolean().optional(),
		per_seat_enabled: z.boolean().optional(),
		max_seats_limit: z.number().int().optional(),
		trial_enabled: z.boolean().optional(),
		trial_duration: z.number().int().optional().describe('Seconds'),
		allow_query_overrides: z.boolean().optional(),
		allow_plan_changes: z.boolean().optional(),
		refund_period: z.number().int().optional().describe('Seconds'),
		registration_required: z.boolean().optional(),
		use_inventory_management: z.boolean().optional(),
		currency_id: id.optional(),
		group_id: id.optional(),
		assigned_user_id: id.optional(),
	}),
	'subscriptions.get': z.strictObject({ id: segment.describe('Id') }),
	'subscriptions.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			product_ids: id.optional().describe('Product ids, comma separated'),
			recurring_product_ids: id
				.optional()
				.describe(
					'Products billed again and again, comma separated. Needs frequency_id',
				),
			optional_product_ids: id.optional(),
			optional_recurring_product_ids: id.optional(),
			frequency_id: z
				.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
				.optional()
				.describe(
					'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
				),
			remaining_cycles: z
				.number()
				.int()
				.optional()
				.describe('How many more times. -1 has no end'),
			steps: z
				.string()
				.optional()
				.describe(
					'Steps of the page, comma separated, from subscriptions.listSteps',
				),
			auto_bill: z.enum(['off', 'always', 'optin', 'optout']).optional(),
			promo_code: z.string().optional(),
			promo_discount: z.number().optional(),
			is_amount_discount: z.boolean().optional(),
			allow_cancellation: z.boolean().optional(),
			per_seat_enabled: z.boolean().optional(),
			max_seats_limit: z.number().int().optional(),
			trial_enabled: z.boolean().optional(),
			trial_duration: z.number().int().optional().describe('Seconds'),
			allow_query_overrides: z.boolean().optional(),
			allow_plan_changes: z.boolean().optional(),
			refund_period: z.number().int().optional().describe('Seconds'),
			registration_required: z.boolean().optional(),
			use_inventory_management: z.boolean().optional(),
			currency_id: id.optional(),
			group_id: id.optional(),
			assigned_user_id: id.optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'subscriptions.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'subscriptions.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'subscriptions.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'schedules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as next_run|asc'),
	}),
	'schedules.create': z.strictObject({
		name: z.string().optional(),
		template: z
			.enum(['email_statement', 'email_report', 'email_record'])
			.describe(
				'email_statement sends clients their statement, email_report sends a report to your team, email_record sends one document',
			),
		next_run: z
			.string()
			.describe('First day it runs. Today or later. As 2026-12-31'),
		frequency_id: z
			.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
			.optional()
			.describe(
				'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
			),
		remaining_cycles: z
			.number()
			.int()
			.optional()
			.describe('How many more times. -1 has no end'),
		is_paused: z.boolean().optional(),
		parameters: scheduleParametersInput.optional().describe('What to send'),
	}),
	'schedules.get': z.strictObject({ id: segment.describe('Id') }),
	'schedules.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			template: z
				.enum(['email_statement', 'email_report', 'email_record'])
				.optional()
				.describe(
					'email_statement sends clients their statement, email_report sends a report to your team, email_record sends one document',
				),
			next_run: z
				.string()
				.optional()
				.describe('First day it runs. Today or later. As 2026-12-31'),
			frequency_id: z
				.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
				.optional()
				.describe(
					'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
				),
			remaining_cycles: z
				.number()
				.int()
				.optional()
				.describe('How many more times. -1 has no end'),
			is_paused: z.boolean().optional(),
			parameters: scheduleParametersInput
				.optional()
				.describe('What to send. Replaces all parameters'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'schedules.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'schedules.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'schedules.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'taskStatuses.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as status_order|asc'),
	}),
	'taskStatuses.create': z.strictObject({
		name: z.string(),
		color: z.string().optional().describe('Such as #2f80ed'),
	}),
	'taskStatuses.get': z.strictObject({ id: segment.describe('Id') }),
	'taskStatuses.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			color: z.string().optional().describe('Such as #2f80ed'),
			status_order: z.number().int().optional().describe('Place in the list'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'taskStatuses.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'taskStatuses.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'taskStatuses.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'taxRates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
	}),
	'taxRates.create': z.strictObject({
		name: z.string(),
		rate: z.number().describe('Percent'),
	}),
	'taxRates.get': z.strictObject({ id: segment.describe('Id') }),
	'taxRates.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			rate: z.number().optional().describe('Percent'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'taxRates.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'taxRates.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'taxRates.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'users.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as first_name|asc'),
	}),
	'webhooks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as id|desc'),
	}),
	'webhooks.create': z.strictObject({
		event: z
			.enum([
				'create_client',
				'create_invoice',
				'create_quote',
				'create_payment',
				'create_vendor',
				'update_quote',
				'delete_quote',
				'update_invoice',
				'delete_invoice',
				'update_client',
				'delete_client',
				'delete_payment',
				'update_vendor',
				'delete_vendor',
				'create_expense',
				'update_expense',
				'delete_expense',
				'create_task',
				'update_task',
				'delete_task',
				'approve_quote',
				'late_invoice',
				'expired_quote',
				'remind_invoice',
				'project_create',
				'project_update',
				'create_credit',
				'update_credit',
				'delete_credit',
				'project_delete',
				'update_payment',
				'archive_payment',
				'archive_invoice',
				'archive_quote',
				'archive_credit',
				'archive_task',
				'archive_client',
				'archive_project',
				'archive_expense',
				'restore_payment',
				'restore_invoice',
				'restore_quote',
				'restore_credit',
				'restore_task',
				'restore_client',
				'restore_project',
				'restore_expense',
				'archive_vendor',
				'restore_vendor',
				'create_product',
				'update_product',
				'delete_product',
				'restore_product',
				'archive_product',
				'create_purchase_order',
				'update_purchase_order',
				'delete_purchase_order',
				'restore_purchase_order',
				'archive_purchase_order',
				'sent_invoice',
				'sent_quote',
				'sent_credit',
				'sent_purchase_order',
				'remind_quote',
				'accepted_purchase_order',
			])
			.describe('What to send'),
		target_url: z.string().describe('Public https address'),
		rest_method: z
			.enum(['post', 'put'])
			.optional()
			.describe('How it is sent. post without it'),
		headers: z
			.record(z.string(), z.string())
			.optional()
			.describe('Headers to send along, such as one with a secret'),
	}),
	'webhooks.get': z.strictObject({ id: segment.describe('Id') }),
	'webhooks.update': z
		.strictObject({
			id: segment.describe('Id'),
			event: z
				.enum([
					'create_client',
					'create_invoice',
					'create_quote',
					'create_payment',
					'create_vendor',
					'update_quote',
					'delete_quote',
					'update_invoice',
					'delete_invoice',
					'update_client',
					'delete_client',
					'delete_payment',
					'update_vendor',
					'delete_vendor',
					'create_expense',
					'update_expense',
					'delete_expense',
					'create_task',
					'update_task',
					'delete_task',
					'approve_quote',
					'late_invoice',
					'expired_quote',
					'remind_invoice',
					'project_create',
					'project_update',
					'create_credit',
					'update_credit',
					'delete_credit',
					'project_delete',
					'update_payment',
					'archive_payment',
					'archive_invoice',
					'archive_quote',
					'archive_credit',
					'archive_task',
					'archive_client',
					'archive_project',
					'archive_expense',
					'restore_payment',
					'restore_invoice',
					'restore_quote',
					'restore_credit',
					'restore_task',
					'restore_client',
					'restore_project',
					'restore_expense',
					'archive_vendor',
					'restore_vendor',
					'create_product',
					'update_product',
					'delete_product',
					'restore_product',
					'archive_product',
					'create_purchase_order',
					'update_purchase_order',
					'delete_purchase_order',
					'restore_purchase_order',
					'archive_purchase_order',
					'sent_invoice',
					'sent_quote',
					'sent_credit',
					'sent_purchase_order',
					'remind_quote',
					'accepted_purchase_order',
				])
				.optional()
				.describe('What to send'),
			target_url: z.string().optional().describe('Public https address'),
			rest_method: z
				.enum(['post', 'put'])
				.optional()
				.describe('How it is sent.'),
			headers: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Headers to send along, such as one with a secret. Replaces the ones it has',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'webhooks.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'webhooks.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'webhooks.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'subscriptions.listSteps': z.strictObject({}),
	'webhooks.retry': z.strictObject({
		webhook: segment.describe('Id'),
		entity: z.enum([
			'client',
			'invoice',
			'quote',
			'credit',
			'payment',
			'product',
			'project',
			'task',
			'expense',
			'purchase_order',
			'vendor',
		]),
		entity_id: id.describe('Id of the record'),
	}),
	'documents.download': z.strictObject({ document: segment.describe('Id') }),
	'credits.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_status: z
			.array(z.enum(['draft', 'sent', 'partial', 'applied']))
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		number: z.string().optional().describe('Exact number'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'credits.create': z.strictObject({
		client_id: id.describe('Who it is for. It cannot be changed later'),
		date: z.string().optional().describe('Today without it. As 2026-12-31'),
		due_date: z
			.string()
			.optional()
			.describe('When it must be paid. As 2026-12-31'),
		line_items: z.array(lineItemInputInput).optional().describe('Lines.'),
		number: z
			.string()
			.optional()
			.describe('Must be new. Invoice Ninja numbers it by itself without one'),
		po_number: z.string().optional(),
		public_notes: z
			.string()
			.optional()
			.describe(
				'Shown to the client. The public notes of the client, when it has some, take their place',
			),
		private_notes: z.string().optional().describe('Only for your team'),
		terms: z.string().optional().describe('The usual ones without it'),
		footer: z.string().optional().describe('The usual one without it'),
		discount: z.number().optional(),
		is_amount_discount: z
			.boolean()
			.optional()
			.describe('The discount is an amount, not a percentage'),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z
			.boolean()
			.optional()
			.describe('Prices already hold the tax'),
		partial: z.number().optional().describe('Deposit to pay first'),
		partial_due_date: z
			.string()
			.optional()
			.describe(
				'When the deposit is due. Must be before due_date. As 2026-12-31',
			),
		custom_surcharge1: z.number().optional(),
		custom_surcharge2: z.number().optional(),
		custom_surcharge3: z.number().optional(),
		custom_surcharge4: z.number().optional(),
		design_id: id.optional().describe('Design id from designs.list'),
		project_id: id.optional(),
		location_id: id.optional().describe('Location of the client'),
		assigned_user_id: id.optional().describe('User id from users.list'),
		invitations: z
			.array(clientInviteInput)
			.optional()
			.describe(
				'Contacts who get it when it is emailed. All contacts that get email without it',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'credits.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'credits.update': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z
				.string()
				.optional()
				.describe('When it must be paid. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'credits.updateSent': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z
				.string()
				.optional()
				.describe('When it must be paid. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'credits.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'credits.restore': z.strictObject({
		ids: z.array(id).min(1).max(10).describe('Up to 10 ids'),
	}),
	'credits.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'credits.markSent': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'credits.email': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'credits.getPdf': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'documents.get': z.strictObject({ document: segment.describe('Id') }),
	'documents.update': z.strictObject({
		document: segment.describe('Id'),
		name: z.string(),
	}),
	'documents.setPublic': z.strictObject({
		document: segment.describe('Id'),
		is_public: z.boolean(),
	}),
	'documents.delete': z.strictObject({
		document: z.string().describe('Id of the file'),
	}),
	'tags.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
		entity_type: z
			.enum([
				'global',
				'bank_transaction',
				'client',
				'credit',
				'expense',
				'invoice',
				'payment',
				'product',
				'project',
				'purchase_order',
				'quote',
				'recurring_expense',
				'recurring_invoice',
				'task',
				'vendor',
			])
			.optional()
			.describe('Records it is for'),
	}),
	'tags.create': z.strictObject({
		entity_type: z
			.enum([
				'global',
				'bank_transaction',
				'client',
				'credit',
				'expense',
				'invoice',
				'payment',
				'product',
				'project',
				'purchase_order',
				'quote',
				'recurring_expense',
				'recurring_invoice',
				'task',
				'vendor',
			])
			.describe('Records it is for. global works on all'),
		name: z.string().describe('No commas'),
		color: z.string().optional().describe('Such as #2f80ed'),
	}),
	'tags.get': z.strictObject({ id: segment.describe('Id') }),
	'tags.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional().describe('No commas'),
			color: z.string().optional().describe('Such as #2f80ed'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'tags.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tags.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tags.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'locations.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
		client_id: id.optional().describe('Only of this client'),
		vendor_id: id.optional().describe('Only of this vendor'),
	}),
	'locations.create': z
		.strictObject({
			name: z.string(),
			client_id: id.optional().describe('Client it belongs to'),
			vendor_id: id
				.optional()
				.describe('Vendor it belongs to, when it is not a client'),
			phone: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			postal_code: z.string().optional(),
			country_id: id.optional().describe('Country id from statics.get'),
			is_shipping_location: z.boolean().optional(),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) => Boolean(value.client_id) !== Boolean(value.vendor_id),
			'Give client_id or vendor_id',
		),
	'locations.get': z.strictObject({ id: segment.describe('Id') }),
	'locations.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			phone: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			postal_code: z.string().optional(),
			country_id: id.optional().describe('Country id from statics.get'),
			is_shipping_location: z.boolean().optional(),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'locations.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'locations.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'locations.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringInvoices.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_status: z
			.array(z.enum(['active', 'paused', 'completed', 'draft']))
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		number: z.string().optional().describe('Exact number'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		next_send_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'recurringInvoices.create': z.strictObject({
		client_id: id.describe('Who it is for. It cannot be changed later'),
		frequency_id: z
			.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
			.describe(
				'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
			),
		next_send_date: z
			.string()
			.optional()
			.describe(
				'When the next invoice is made. Today without it. As 2026-12-31',
			),
		remaining_cycles: z
			.number()
			.int()
			.optional()
			.describe('How many more times. -1 has no end'),
		due_date_days: z
			.string()
			.optional()
			.describe(
				'Day of the month the invoices are due, or terms to use the payment terms',
			),
		line_items: z.array(lineItemInputInput).optional().describe('Lines.'),
		number: z
			.string()
			.optional()
			.describe('Must be new. Invoice Ninja numbers it by itself without one'),
		po_number: z.string().optional(),
		public_notes: z
			.string()
			.optional()
			.describe(
				'Shown to the client. The public notes of the client, when it has some, take their place',
			),
		private_notes: z.string().optional().describe('Only for your team'),
		terms: z.string().optional().describe('The usual ones without it'),
		footer: z.string().optional().describe('The usual one without it'),
		discount: z.number().optional(),
		is_amount_discount: z
			.boolean()
			.optional()
			.describe('The discount is an amount, not a percentage'),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z
			.boolean()
			.optional()
			.describe('Prices already hold the tax'),
		partial: z.number().optional().describe('Deposit to pay first'),
		custom_surcharge1: z.number().optional(),
		custom_surcharge2: z.number().optional(),
		custom_surcharge3: z.number().optional(),
		custom_surcharge4: z.number().optional(),
		design_id: id.optional().describe('Design id from designs.list'),
		project_id: id.optional(),
		location_id: id.optional().describe('Location of the client'),
		assigned_user_id: id.optional().describe('User id from users.list'),
		invitations: z
			.array(clientInviteInput)
			.optional()
			.describe(
				'Contacts who get it when it is emailed. All contacts that get email without it',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'recurringInvoices.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'recurringInvoices.update': z
		.strictObject({
			id: segment.describe('Id'),
			frequency_id: z
				.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
				.optional()
				.describe(
					'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
				),
			next_send_date: z
				.string()
				.optional()
				.describe(
					'When the next invoice is made. Not in the past. As 2026-12-31',
				),
			remaining_cycles: z
				.number()
				.int()
				.optional()
				.describe('How many more times. -1 has no end'),
			due_date_days: z
				.string()
				.optional()
				.describe(
					'Day of the month the invoices are due, or terms to use the payment terms',
				),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'recurringInvoices.setAutoBill': z.strictObject({
		id: segment.describe('Id'),
		auto_bill: z.enum(['always', 'off', 'optin', 'optout']),
	}),
	'recurringInvoices.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringInvoices.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringInvoices.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringInvoices.start': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringInvoices.stop': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'recurringInvoices.sendNow': z.strictObject({
		ids: z.array(id).min(1).max(10).describe('Up to 10 ids'),
	}),
	'recurringInvoices.setPaymentLink': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		subscription_id: id.describe('Id from subscriptions.list'),
	}),
	'recurringInvoices.increasePrices': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		percentage_increase: z.number().min(0).max(100),
	}),
	'recurringInvoices.updatePrices': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tasks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_status: z
			.array(z.enum(['invoiced', 'uninvoiced', 'is_running', 'overdue']))
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		project_tasks: z.string().optional().describe('Only of this project'),
		task_status: z
			.array(z.string())
			.optional()
			.describe('Task status ids. Invoiced tasks are left out'),
		assigned_user: z.string().optional().describe('User id'),
		number: z.string().optional().describe('Exact number'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'status', 'invoice', 'assigned_user']))
			.optional()
			.describe('Records to send along'),
	}),
	'tasks.create': z
		.strictObject({
			description: z.string().optional(),
			client_id: id.optional(),
			project_id: id
				.optional()
				.describe('The task takes the client of the project'),
			status_id: id.optional().describe('Status id from taskStatuses.list'),
			rate: z.number().optional().describe('Per hour'),
			time_log: z
				.array(timeInputInput)
				.optional()
				.describe('Times worked. They may not overlap.'),
			due_date: z.string().optional().describe('Deadline. As 2026-12-31'),
			estimated_duration: z.number().int().optional().describe('Seconds'),
			is_date_based: z.boolean().optional().describe('Track days, not hours'),
			number: z.string().optional(),
			assigned_user_id: id
				.optional()
				.describe('User id from users.list. A new assignee may get an email'),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Boolean(value.description || value.client_id || value.project_id),
			'Give a description, client_id or project_id',
		),
	'tasks.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'status', 'invoice', 'assigned_user']))
			.optional()
			.describe('Records to send along'),
	}),
	'tasks.update': z
		.strictObject({
			id: segment.describe('Id'),
			description: z.string().optional(),
			client_id: id.optional(),
			project_id: id
				.optional()
				.describe('The task takes the client of the project'),
			status_id: id.optional().describe('Status id from taskStatuses.list'),
			rate: z.number().optional().describe('Per hour'),
			time_log: z
				.array(timeInputInput)
				.optional()
				.describe(
					'Times worked. They may not overlap. Replaces all of them. tasks.addTime adds one',
				),
			due_date: z.string().optional().describe('Deadline. As 2026-12-31'),
			estimated_duration: z.number().int().optional().describe('Seconds'),
			is_date_based: z.boolean().optional().describe('Track days, not hours'),
			number: z.string().optional(),
			assigned_user_id: id
				.optional()
				.describe('User id from users.list. A new assignee may get an email'),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'tasks.addTime': z.strictObject({
		id: segment.describe('Id'),
		start: z.number().int().describe('Unix time in seconds'),
		end: z
			.number()
			.int()
			.describe('Unix time in seconds. 0 for a running timer'),
		description: z.string().optional(),
		billable: z.boolean().optional().describe('true without it'),
	}),
	'tasks.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tasks.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tasks.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tasks.start': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tasks.stop': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'tasks.setField': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		column: z.enum([
			'status_id',
			'client_id',
			'project_id',
			'assigned_user_id',
		]),
		new_value: z.string(),
	}),
	'tasks.reorder': z.strictObject({
		status_ids: z.array(id).min(1).describe('All statuses in their order'),
		task_ids: z
			.record(z.string(), z.array(z.string()))
			.describe('Task ids in their order, by status id'),
	}),
	'designs.setDefault': z
		.strictObject({
			design_id: id,
			entity: z
				.enum(['invoice', 'quote', 'credit', 'purchase_order'])
				.describe(
					'Kind of document. invoice includes recurring invoices for the company',
				),
			settings_level: z
				.enum(['company', 'group_settings', 'client'])
				.optional()
				.describe('company without it'),
			group_settings_id: id.optional(),
			client_id: id.optional(),
		})
		.refine(
			(value) =>
				(value.settings_level === 'client') === Boolean(value.client_id) &&
				(value.settings_level === 'group_settings') ===
					Boolean(value.group_settings_id),
			'client needs client_id, group_settings needs group_settings_id',
		),
	'quotes.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_status: z
			.array(
				z.enum([
					'draft',
					'sent',
					'expired',
					'upcoming',
					'approved',
					'converted',
					'rejected',
					'cancelled',
				]),
			)
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		project_id: id.optional().describe('Only of this project'),
		number: z.string().optional().describe('Exact number'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'quotes.create': z.strictObject({
		client_id: id.describe('Who it is for. It cannot be changed later'),
		date: z.string().optional().describe('Today without it. As 2026-12-31'),
		due_date: z
			.string()
			.optional()
			.describe('When it must be paid. As 2026-12-31'),
		line_items: z.array(lineItemInputInput).optional().describe('Lines.'),
		number: z
			.string()
			.optional()
			.describe('Must be new. Invoice Ninja numbers it by itself without one'),
		po_number: z.string().optional(),
		public_notes: z
			.string()
			.optional()
			.describe(
				'Shown to the client. The public notes of the client, when it has some, take their place',
			),
		private_notes: z.string().optional().describe('Only for your team'),
		terms: z.string().optional().describe('The usual ones without it'),
		footer: z.string().optional().describe('The usual one without it'),
		discount: z.number().optional(),
		is_amount_discount: z
			.boolean()
			.optional()
			.describe('The discount is an amount, not a percentage'),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z
			.boolean()
			.optional()
			.describe('Prices already hold the tax'),
		partial: z.number().optional().describe('Deposit to pay first'),
		partial_due_date: z
			.string()
			.optional()
			.describe(
				'When the deposit is due. Must be before due_date. As 2026-12-31',
			),
		custom_surcharge1: z.number().optional(),
		custom_surcharge2: z.number().optional(),
		custom_surcharge3: z.number().optional(),
		custom_surcharge4: z.number().optional(),
		design_id: id.optional().describe('Design id from designs.list'),
		project_id: id.optional(),
		location_id: id.optional().describe('Location of the client'),
		assigned_user_id: id.optional().describe('User id from users.list'),
		invitations: z
			.array(clientInviteInput)
			.optional()
			.describe(
				'Contacts who get it when it is emailed. All contacts that get email without it',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'quotes.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'quotes.update': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z
				.string()
				.optional()
				.describe('When it must be paid. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'quotes.updateSent': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z
				.string()
				.optional()
				.describe('When it must be paid. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'quotes.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.markSent': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.email': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.approve': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.convertToInvoice': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.convertToProject': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.cancel': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'quotes.getPdf': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in numbers, amounts, lines and the client'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as due_date|asc'),
		client_status: z
			.array(z.enum(['draft', 'unpaid', 'paid', 'overdue', 'cancelled']))
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		project_id: id.optional().describe('Only of this project'),
		number: z.string().optional().describe('Exact number'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'payments', 'activities', 'project', 'credits']))
			.optional()
			.describe('Records to send along'),
	}),
	'invoices.create': z.strictObject({
		client_id: id.describe('Who it is for. It cannot be changed later'),
		date: z.string().optional().describe('Today without it. As 2026-12-31'),
		due_date: z
			.string()
			.optional()
			.describe('When it must be paid. As 2026-12-31'),
		line_items: z.array(lineItemInputInput).optional().describe('Lines.'),
		number: z
			.string()
			.optional()
			.describe('Must be new. Invoice Ninja numbers it by itself without one'),
		po_number: z.string().optional(),
		public_notes: z
			.string()
			.optional()
			.describe(
				'Shown to the client. The public notes of the client, when it has some, take their place',
			),
		private_notes: z.string().optional().describe('Only for your team'),
		terms: z.string().optional().describe('The usual ones without it'),
		footer: z.string().optional().describe('The usual one without it'),
		discount: z.number().optional(),
		is_amount_discount: z
			.boolean()
			.optional()
			.describe('The discount is an amount, not a percentage'),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z
			.boolean()
			.optional()
			.describe('Prices already hold the tax'),
		partial: z.number().optional().describe('Deposit to pay first'),
		partial_due_date: z
			.string()
			.optional()
			.describe(
				'When the deposit is due. Must be before due_date. As 2026-12-31',
			),
		custom_surcharge1: z.number().optional(),
		custom_surcharge2: z.number().optional(),
		custom_surcharge3: z.number().optional(),
		custom_surcharge4: z.number().optional(),
		design_id: id.optional().describe('Design id from designs.list'),
		project_id: id.optional(),
		location_id: id.optional().describe('Location of the client'),
		assigned_user_id: id.optional().describe('User id from users.list'),
		invitations: z
			.array(clientInviteInput)
			.optional()
			.describe(
				'Contacts who get it when it is emailed. All contacts that get email without it',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'invoices.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'payments', 'activities', 'project', 'credits']))
			.optional()
			.describe('Records to send along'),
	}),
	'invoices.update': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z
				.string()
				.optional()
				.describe('When it must be paid. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'invoices.updateSent': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z
				.string()
				.optional()
				.describe('When it must be paid. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the client'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the client'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(clientInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'invoices.setAutoBill': z.strictObject({
		id: segment.describe('Id'),
		auto_bill_enabled: z.boolean(),
	}),
	'invoices.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.markSent': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.markPaid': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.email': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		email_type: z
			.enum([
				'invoice',
				'reminder1',
				'reminder2',
				'reminder3',
				'reminder_endless',
				'custom1',
				'custom2',
				'custom3',
			])
			.optional()
			.describe('Which email text. Invoice Ninja picks one without it'),
	}),
	'invoices.autoBill': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.cancel': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		reason: z.string().optional(),
	}),
	'invoices.setPaymentLink': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		subscription_id: id.describe('Id from subscriptions.list'),
	}),
	'invoices.getPdf': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'invoices.getDeliveryNote': z.strictObject({ id: segment.describe('Id') }),
	'invoices.createPaymentSchedule': z
		.strictObject({
			invoice: segment.describe('Id'),
			next_run: z.string().describe('First day. Today or later. As 2026-12-31'),
			schedule: z
				.array(installmentInput)
				.optional()
				.describe(
					'The installments. An alternative to frequency_id with remaining_cycles',
				),
			frequency_id: z
				.enum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])
				.optional()
				.describe(
					'1 daily, 2 weekly, 3 two weeks, 4 four weeks, 5 monthly, 6 two months, 7 three months, 8 four months, 9 six months, 10 yearly, 11 two years, 12 three years',
				),
			remaining_cycles: z
				.number()
				.int()
				.optional()
				.describe('Number of equal installments'),
			auto_bill: z
				.boolean()
				.optional()
				.describe('Charge the payment method on file on each date'),
		})
		.refine(
			(value) =>
				Boolean(value.schedule?.length) !==
				Boolean(value.frequency_id && value.remaining_cycles),
			'Give schedule, or frequency_id with remaining_cycles',
		)
		.refine(
			(value) =>
				new Set(value.schedule?.map(({ is_amount }) => is_amount)).size < 2,
			'is_amount must be the same for all installments',
		),
	'invoices.deletePaymentSchedule': z.strictObject({
		invoice: segment.describe('Id'),
	}),
	'projects.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
		client_id: id.optional().describe('Only of this client'),
		number: z.string().optional().describe('Exact number'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'tasks', 'invoices', 'expenses', 'quotes']))
			.optional()
			.describe('Records to send along'),
	}),
	'projects.create': z.strictObject({
		name: z.string(),
		client_id: id.describe('It cannot be changed later'),
		task_rate: z.number().optional().describe('Per hour'),
		due_date: z.string().optional().describe('Deadline. As 2026-12-31'),
		budgeted_hours: z.number().optional(),
		budgeted_amount: z.number().optional(),
		public_notes: z.string().optional(),
		private_notes: z.string().optional(),
		color: z.string().optional().describe('Such as #2f80ed'),
		number: z.string().optional(),
		assigned_user_id: id.optional(),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'projects.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'tasks', 'invoices', 'expenses', 'quotes']))
			.optional()
			.describe('Records to send along'),
	}),
	'projects.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			task_rate: z.number().optional().describe('Per hour'),
			due_date: z.string().optional().describe('Deadline. As 2026-12-31'),
			budgeted_hours: z.number().optional(),
			budgeted_amount: z.number().optional(),
			public_notes: z.string().optional(),
			private_notes: z.string().optional(),
			color: z.string().optional().describe('Such as #2f80ed'),
			number: z.string().optional(),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'projects.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'projects.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'projects.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'projects.draftInvoice': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'vendors.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
		number: z.string().optional().describe('Exact number'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['activities', 'locations']))
			.optional()
			.describe('Records to send along'),
	}),
	'vendors.create': z.strictObject({
		name: z.string(),
		contacts: z
			.array(contactInputInput)
			.optional()
			.describe('People at the vendor. The first one is the primary contact'),
		number: z.string().optional(),
		website: z.string().optional(),
		phone: z.string().optional(),
		address1: z.string().optional(),
		address2: z.string().optional(),
		city: z.string().optional(),
		state: z.string().optional(),
		postal_code: z.string().optional(),
		country_id: id.optional().describe('Country id from statics.get'),
		currency_id: id.optional().describe('Currency id from statics.get'),
		language_id: id.optional(),
		vat_number: z.string().optional(),
		id_number: z.string().optional(),
		classification: z
			.enum([
				'individual',
				'business',
				'company',
				'partnership',
				'trust',
				'charity',
				'government',
				'other',
			])
			.optional(),
		is_tax_exempt: z.boolean().optional(),
		public_notes: z.string().optional(),
		private_notes: z.string().optional(),
		assigned_user_id: id.optional(),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'vendors.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['activities', 'locations']))
			.optional()
			.describe('Records to send along'),
	}),
	'vendors.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			number: z.string().optional(),
			website: z.string().optional(),
			phone: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			postal_code: z.string().optional(),
			country_id: id.optional().describe('Country id from statics.get'),
			currency_id: id.optional().describe('Currency id from statics.get'),
			language_id: id.optional(),
			vat_number: z.string().optional(),
			id_number: z.string().optional(),
			classification: z
				.enum([
					'individual',
					'business',
					'company',
					'partnership',
					'trust',
					'charity',
					'government',
					'other',
				])
				.optional(),
			is_tax_exempt: z.boolean().optional(),
			public_notes: z.string().optional(),
			private_notes: z.string().optional(),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'vendors.setContacts': z.strictObject({
		id: segment.describe('Id'),
		contacts: z
			.array(contactKeptInput)
			.min(1)
			.describe(
				'All contacts. The one with is_primary becomes the primary contact',
			),
	}),
	'vendors.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'vendors.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'vendors.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'payments.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_status: z
			.array(
				z.enum([
					'pending',
					'completed',
					'failed',
					'cancelled',
					'partially_refunded',
					'refunded',
					'partially_unapplied',
				]),
			)
			.optional()
			.describe('By state'),
		client_id: id.optional().describe('Only of this client'),
		number: z.string().optional().describe('Exact number'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['client', 'invoices', 'credits', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'payments.create': z
		.strictObject({
			client_id: id.describe('Who paid'),
			amount: z
				.number()
				.optional()
				.describe(
					'What was paid. The sum of the invoices less the credits without it',
				),
			invoices: z
				.array(invoicePartInput)
				.optional()
				.describe('Invoices this pays, and how much of each'),
			credits: z
				.array(creditPartInput)
				.optional()
				.describe('Credit notes used up by this payment'),
			date: z.string().optional().describe('Today without it. As 2026-12-31'),
			type_id: id
				.optional()
				.describe(
					'Payment type id from statics.get, such as 1 bank transfer, 2 cash, 15 check',
				),
			transaction_reference: z.string().optional(),
			private_notes: z.string().optional(),
			number: z.string().optional(),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
			exchange_rate: z
				.number()
				.optional()
				.describe(
					'Without it, or with 1, the rate of that day is used when the client pays in another currency',
				),
			exchange_currency_id: id.optional(),
			idempotency_key: z
				.string()
				.min(1)
				.max(64)
				.optional()
				.describe(
					'Your own key. A second payment with the same key is refused',
				),
			email_receipt: z
				.boolean()
				.optional()
				.describe('Email the client a receipt. No email without it'),
		})
		.refine(
			(value) => value.amount !== undefined || Boolean(value.invoices?.length),
			'Give an amount or invoices',
		),
	'payments.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['client', 'invoices', 'credits', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'payments.update': z
		.strictObject({
			id: segment.describe('Id'),
			date: z.string().optional().describe('Day of the payment. As 2026-12-31'),
			type_id: id
				.optional()
				.describe(
					'Payment type id from statics.get, such as 1 bank transfer, 2 cash, 15 check',
				),
			transaction_reference: z.string().optional(),
			private_notes: z.string().optional(),
			number: z.string().optional(),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'payments.apply': z.strictObject({
		id: segment.describe('Id'),
		invoices: z
			.array(invoicePartInput)
			.describe('Invoices this pays, and how much of each'),
		credits: z
			.array(creditPartInput)
			.optional()
			.describe('Credit notes used up by this payment'),
	}),
	'payments.refund': z
		.strictObject({
			id: id.describe('Payment id'),
			amount: z.number().describe('How much in all'),
			date: z.string().describe('Day of the refund. As 2026-12-31'),
			invoices: z
				.array(invoicePartInput)
				.optional()
				.describe(
					'How much of it on each invoice, adding up to amount. Needed when the payment is on invoices',
				),
			gateway_refund: z
				.boolean()
				.optional()
				.describe(
					'Send the money back through the payment provider. Refused for a payment that did not come through one',
				),
			email_receipt: z
				.boolean()
				.optional()
				.describe('Email the client about the refund'),
		})
		.refine(
			({ amount, invoices }) =>
				!invoices?.length ||
				Math.abs(
					invoices.reduce((sum, part) => sum + part.amount, 0) - amount,
				) < 0.005,
			'The amounts on the invoices must add up to amount',
		),
	'payments.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'payments.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'payments.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'payments.email': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'emails.listForClient': z.strictObject({ client: segment.describe('Id') }),
	'emails.listForDocument': z.strictObject({
		entity: z.enum([
			'invoice',
			'quote',
			'credit',
			'recurring_invoice',
			'purchase_order',
		]),
		entity_id: id.describe('Id of the document'),
	}),
	'clients.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in names, numbers, notes and contacts'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as name|asc'),
		name: z.string().optional().describe('Part of the name'),
		email: z.string().optional().describe('Email of a contact'),
		number: z.string().optional().describe('Exact number'),
		group: z.string().optional().describe('Group id'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['activities', 'ledger', 'group_settings']))
			.optional()
			.describe('Records to send along'),
	}),
	'clients.create': z
		.strictObject({
			name: z.string().optional(),
			contacts: z
				.array(contactInputInput)
				.optional()
				.describe('People at the client. The first one is the primary contact'),
			number: z.string().optional(),
			website: z.string().optional(),
			phone: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			postal_code: z.string().optional(),
			country_id: id.optional().describe('Country id from statics.get'),
			shipping_address1: z.string().optional(),
			shipping_address2: z.string().optional(),
			shipping_city: z.string().optional(),
			shipping_state: z.string().optional(),
			shipping_postal_code: z.string().optional(),
			shipping_country_id: id
				.optional()
				.describe('Country id from statics.get'),
			country_code: z
				.string()
				.optional()
				.describe('ISO code. An alternative to country_id'),
			vat_number: z.string().optional(),
			id_number: z.string().optional(),
			classification: z
				.enum([
					'individual',
					'business',
					'company',
					'partnership',
					'trust',
					'charity',
					'government',
					'other',
				])
				.optional(),
			is_tax_exempt: z.boolean().optional(),
			public_notes: z.string().optional(),
			private_notes: z.string().optional(),
			group_settings_id: id
				.optional()
				.describe(
					'Group id from groupSettings.list. Its settings then apply, such as those for reminders',
				),
			industry_id: id.optional(),
			size_id: id.optional(),
			settings: settingsInputInput
				.optional()
				.describe(
					'Settings of this client only. Others come from its group or the company',
				),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) => Boolean(value.name || value.contacts?.length),
			'Give a name or a contact',
		),
	'clients.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['activities', 'ledger', 'group_settings']))
			.optional()
			.describe('Records to send along'),
	}),
	'clients.update': z
		.strictObject({
			id: segment.describe('Id'),
			name: z.string().optional(),
			number: z.string().optional(),
			website: z.string().optional(),
			phone: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			postal_code: z.string().optional(),
			country_id: id.optional().describe('Country id from statics.get'),
			shipping_address1: z.string().optional(),
			shipping_address2: z.string().optional(),
			shipping_city: z.string().optional(),
			shipping_state: z.string().optional(),
			shipping_postal_code: z.string().optional(),
			shipping_country_id: id
				.optional()
				.describe('Country id from statics.get'),
			country_code: z
				.string()
				.optional()
				.describe('ISO code. An alternative to country_id'),
			vat_number: z.string().optional(),
			id_number: z.string().optional(),
			classification: z
				.enum([
					'individual',
					'business',
					'company',
					'partnership',
					'trust',
					'charity',
					'government',
					'other',
				])
				.optional(),
			is_tax_exempt: z.boolean().optional(),
			public_notes: z.string().optional(),
			private_notes: z.string().optional(),
			industry_id: id.optional(),
			size_id: id.optional(),
			settings: settingsInputInput
				.optional()
				.describe(
					'Settings of this client only. Others come from its group or the company',
				),
			assigned_user_id: id.optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'clients.setContacts': z.strictObject({
		id: segment.describe('Id'),
		contacts: z
			.array(contactKeptInput)
			.min(1)
			.describe(
				'All contacts. The one with is_primary becomes the primary contact',
			),
	}),
	'clients.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'clients.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'clients.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'clients.assignGroup': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		group_settings_id: id.describe('Group id from groupSettings.list'),
	}),
	'clients.setField': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
		column: z.enum([
			'public_notes',
			'industry_id',
			'size_id',
			'country_id',
			'custom_value1',
			'custom_value2',
			'custom_value3',
			'custom_value4',
		]),
		new_value: z.string(),
	}),
	'clients.getStatement': z.strictObject({
		client_id: id.describe('Whose statement'),
		start_date: z.string().describe('First day. As 2026-12-31'),
		end_date: z.string().describe('Last day. As 2026-12-31'),
		status: z
			.enum(['all', 'paid', 'unpaid'])
			.optional()
			.describe('Which invoices'),
		show_payments_table: z.boolean().optional(),
		show_credits_table: z.boolean().optional(),
		show_aging_table: z.boolean().optional(),
	}),
	'clients.emailStatement': z.strictObject({
		client_id: id.describe('Whose statement'),
		start_date: z.string().describe('First day. As 2026-12-31'),
		end_date: z.string().describe('Last day. As 2026-12-31'),
		status: z
			.enum(['all', 'paid', 'unpaid'])
			.optional()
			.describe('Which invoices'),
		show_payments_table: z.boolean().optional(),
		show_credits_table: z.boolean().optional(),
		show_aging_table: z.boolean().optional(),
	}),
	'clients.listDocuments': z.strictObject({
		client: segment.describe('Id'),
		page: z.number().int().min(1).optional(),
		per_page: z.number().int().min(1).max(500).optional(),
		filter: z.string().optional().describe('Part of the name'),
	}),
	'purchaseOrders.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as number|desc'),
		client_status: z
			.array(z.enum(['draft', 'sent', 'accepted', 'cancelled']))
			.optional()
			.describe('By state'),
		vendor_id: id.optional().describe('Only of this vendor'),
		number: z.string().optional().describe('Exact number'),
		date_range: z
			.string()
			.optional()
			.describe(
				'By its date, or by another date column: due_date,2026-01-01,2026-01-31',
			),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
		include: z
			.array(z.enum(['vendor', 'expense', 'client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'purchaseOrders.create': z.strictObject({
		vendor_id: id.describe('Who it is for. It cannot be changed later'),
		date: z.string().optional().describe('Today without it. As 2026-12-31'),
		due_date: z.string().optional().describe('When it is due. As 2026-12-31'),
		line_items: z.array(lineItemInputInput).optional().describe('Lines.'),
		number: z
			.string()
			.optional()
			.describe('Must be new. Invoice Ninja numbers it by itself without one'),
		po_number: z.string().optional(),
		public_notes: z.string().optional().describe('Shown to the vendor'),
		private_notes: z.string().optional().describe('Only for your team'),
		terms: z.string().optional().describe('The usual ones without it'),
		footer: z.string().optional().describe('The usual one without it'),
		discount: z.number().optional(),
		is_amount_discount: z
			.boolean()
			.optional()
			.describe('The discount is an amount, not a percentage'),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		uses_inclusive_taxes: z
			.boolean()
			.optional()
			.describe('Prices already hold the tax'),
		partial: z.number().optional().describe('Deposit to pay first'),
		partial_due_date: z
			.string()
			.optional()
			.describe(
				'When the deposit is due. Must be before due_date. As 2026-12-31',
			),
		custom_surcharge1: z.number().optional(),
		custom_surcharge2: z.number().optional(),
		custom_surcharge3: z.number().optional(),
		custom_surcharge4: z.number().optional(),
		exchange_rate: z.number().optional(),
		design_id: id.optional().describe('Design id from designs.list'),
		project_id: id.optional(),
		location_id: id.optional().describe('Location of the vendor'),
		assigned_user_id: id.optional().describe('User id from users.list'),
		invitations: z
			.array(vendorInviteInput)
			.optional()
			.describe(
				'Contacts who get it when it is emailed. All contacts that get email without it',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'purchaseOrders.get': z.strictObject({
		id: segment.describe('Id'),
		include: z
			.array(z.enum(['vendor', 'expense', 'client', 'activities']))
			.optional()
			.describe('Records to send along'),
	}),
	'purchaseOrders.update': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z.string().optional().describe('When it is due. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the vendor'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the vendor'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(vendorInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'purchaseOrders.updateSent': z
		.strictObject({
			id: segment.describe('Id'),
			date: z
				.string()
				.optional()
				.describe('Date of the document. As 2026-12-31'),
			due_date: z.string().optional().describe('When it is due. As 2026-12-31'),
			line_items: z
				.array(lineItemInputInput)
				.optional()
				.describe(
					'Lines. Replaces all lines it has, so send every line, with its task_id or expense_id. A task or expense without a line can be billed again',
				),
			number: z.string().optional().describe('Must be new'),
			po_number: z.string().optional(),
			public_notes: z.string().optional().describe('Shown to the vendor'),
			private_notes: z.string().optional().describe('Only for your team'),
			terms: z.string().optional(),
			footer: z.string().optional(),
			discount: z.number().optional(),
			is_amount_discount: z
				.boolean()
				.optional()
				.describe('The discount is an amount, not a percentage'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			uses_inclusive_taxes: z
				.boolean()
				.optional()
				.describe('Prices already hold the tax'),
			partial: z.number().optional().describe('Deposit to pay first'),
			partial_due_date: z
				.string()
				.optional()
				.describe(
					'When the deposit is due. Must be before due_date. As 2026-12-31',
				),
			custom_surcharge1: z.number().optional(),
			custom_surcharge2: z.number().optional(),
			custom_surcharge3: z.number().optional(),
			custom_surcharge4: z.number().optional(),
			exchange_rate: z.number().optional(),
			design_id: id.optional().describe('Design id from designs.list'),
			project_id: id.optional(),
			location_id: id.optional().describe('Location of the vendor'),
			assigned_user_id: id.optional().describe('User id from users.list'),
			invitations: z
				.array(vendorInviteInput)
				.optional()
				.describe(
					'Contacts who get it when it is emailed. Replaces the list, and a contact you leave out loses the link they had',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'purchaseOrders.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.markSent': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.email': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.createExpense': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.addToInventory': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.cancel': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'purchaseOrders.getPdf': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'charts.getEntityTotals': z.strictObject({
		entity: z.enum([
			'clients',
			'invoices',
			'quotes',
			'credits',
			'payments',
			'recurring_invoices',
			'purchase_orders',
			'expenses',
			'recurring_expenses',
		]),
	}),
	'charts.getAnalytics': z
		.strictObject({
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'charts.getAnalyticsTotals': z
		.strictObject({
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'charts.getForecast': z
		.strictObject({
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			bucket_type: z
				.enum(['daily', 'weekly', 'monthly'])
				.optional()
				.describe('monthly without it'),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'charts.getPaymentHabits': z.strictObject({}),
	'charts.getProject': z
		.strictObject({
			project: segment.describe('Id'),
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.optional()
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			include_drafts: z.boolean().optional().describe('Count drafts too'),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'charts.getProjectBurnup': z
		.strictObject({
			project: segment.describe('Id'),
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.optional()
				.describe('custom needs start_date and end_date'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			bucket_type: z
				.enum(['daily', 'weekly', 'monthly'])
				.optional()
				.describe('daily without it'),
			include_drafts: z.boolean().optional().describe('Count drafts too'),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		),
	'products.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Starts at 1'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('20 without it'),
		filter: z
			.string()
			.optional()
			.describe('Text to look for in its main fields'),
		status: z
			.array(z.enum(['active', 'archived', 'deleted']))
			.optional()
			.describe('Only active ones without it'),
		sort: z
			.string()
			.optional()
			.describe('Column and direction, such as product_key|asc'),
		product_key: z.string().optional().describe('Exact name'),
		tag_ids: z.array(id).optional().describe('With one of these tags'),
		updated_at: z
			.number()
			.int()
			.optional()
			.describe('Changed since this Unix time in seconds'),
		created_between: z
			.string()
			.optional()
			.describe('Two days, such as 2026-01-01,2026-01-31'),
	}),
	'products.create': z.strictObject({
		product_key: z.string().describe('Name of the product'),
		notes: z.string().optional().describe('Description'),
		price: z.number().optional(),
		cost: z.number().optional().describe('What it costs you'),
		quantity: z.number().optional().describe('Quantity put on a new line'),
		tax_name1: z.string().optional().describe('Name of tax 1'),
		tax_rate1: z.number().optional().describe('Percent'),
		tax_name2: z.string().optional(),
		tax_rate2: z.number().optional(),
		tax_name3: z.string().optional(),
		tax_rate3: z.number().optional(),
		in_stock_quantity: z.number().optional(),
		stock_notification: z
			.boolean()
			.optional()
			.describe('Tell your team when stock runs low'),
		stock_notification_threshold: z.number().optional(),
		max_quantity: z.number().int().optional(),
		product_image: z.string().optional().describe('Address of an image'),
		tax_id: id
			.optional()
			.describe(
				'Tax category: 1 physical, 2 service, 3 digital, 4 shipping, 5 exempt, 6 reduced tax, 7 override tax, 8 zero rated, 9 reverse tax',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Tag ids from tags.list. Replaces the tags it has'),
		custom_value1: z.string().optional(),
		custom_value2: z.string().optional(),
		custom_value3: z.string().optional(),
		custom_value4: z.string().optional(),
	}),
	'products.get': z.strictObject({ id: segment.describe('Id') }),
	'products.update': z
		.strictObject({
			id: segment.describe('Id'),
			product_key: z.string().optional().describe('Name of the product'),
			notes: z.string().optional().describe('Description'),
			price: z.number().optional(),
			cost: z.number().optional().describe('What it costs you'),
			quantity: z.number().optional().describe('Quantity put on a new line'),
			tax_name1: z.string().optional().describe('Name of tax 1'),
			tax_rate1: z.number().optional().describe('Percent'),
			tax_name2: z.string().optional(),
			tax_rate2: z.number().optional(),
			tax_name3: z.string().optional(),
			tax_rate3: z.number().optional(),
			stock_notification: z
				.boolean()
				.optional()
				.describe('Tell your team when stock runs low'),
			stock_notification_threshold: z.number().optional(),
			max_quantity: z.number().int().optional(),
			product_image: z.string().optional().describe('Address of an image'),
			tax_id: id
				.optional()
				.describe(
					'Tax category: 1 physical, 2 service, 3 digital, 4 shipping, 5 exempt, 6 reduced tax, 7 override tax, 8 zero rated, 9 reverse tax',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tag ids from tags.list. Replaces the tags it has'),
			custom_value1: z.string().optional(),
			custom_value2: z.string().optional(),
			custom_value3: z.string().optional(),
			custom_value4: z.string().optional(),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) => name !== 'id' && v !== undefined,
				),
			'Give at least one value to change',
		),
	'products.setStock': z.strictObject({
		id: segment.describe('Id'),
		in_stock_quantity: z.number(),
	}),
	'products.archive': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'products.restore': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'products.delete': z.strictObject({
		ids: z.array(id).min(1).max(100).describe('Up to 100 ids'),
	}),
	'reports.start': z
		.strictObject({
			report: z
				.enum([
					'activities',
					'ar_detail_report',
					'ar_summary_report',
					'client_balance_report',
					'client_contacts',
					'client_sales_report',
					'clients',
					'credits',
					'documents',
					'expenses',
					'invoice_items',
					'invoices',
					'locations',
					'payments',
					'product_sales',
					'products',
					'profitloss',
					'projects',
					'purchase_order_items',
					'purchase_orders',
					'quote_items',
					'quotes',
					'recurring_invoice_items',
					'recurring_invoices',
					'tasks',
					'tax_period_report',
					'tax_summary_report',
					'user_sales_report',
					'vendors',
				])
				.describe(
					'Which report. ar_detail_report and ar_summary_report show who owes what',
				),
			output: z
				.enum(['file', 'rows'])
				.optional()
				.describe(
					'file without it: a CSV, PDF or XLSX. rows only works for lists of records, not for the profit, tax, sales and balance reports',
				),
			date_range: z
				.enum([
					'last7_days',
					'last30_days',
					'last365_days',
					'this_month',
					'last_month',
					'this_quarter',
					'last_quarter',
					'this_year',
					'last_year',
					'all_time',
					'custom',
				])
				.optional()
				.describe('all_time without it'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
			report_keys: z
				.array(z.string())
				.optional()
				.describe(
					'Columns, such as invoice.number, invoice.amount or client.name. The usual ones without it',
				),
			status: z
				.string()
				.optional()
				.describe('States, comma separated, such as paid,overdue'),
			client_id: id.optional().describe('Only this client, for product_sales'),
			product_key: z.string().optional().describe('Only this product'),
			include_deleted: z.boolean().optional(),
			is_income_billed: z
				.boolean()
				.optional()
				.describe(
					'profitloss: count what was billed, not what was paid. true without it',
				),
			is_expense_billed: z
				.boolean()
				.optional()
				.describe(
					'profitloss: count all expenses, not only paid ones. true without it',
				),
			include_tax: z.boolean().optional().describe('profitloss'),
		})
		.refine(
			(value) =>
				value.date_range !== 'custom' ||
				Boolean(value.start_date && value.end_date),
			'custom needs start_date and end_date',
		)
		.refine(
			(value) =>
				value.output !== 'rows' ||
				!/_report$|^(product_sales|profitloss|projects)$/.test(value.report),
			'This report only comes as a file',
		),
	'documents.upload': z.strictObject({
		entity: z
			.enum([
				'clients',
				'credits',
				'expenses',
				'group_settings',
				'invoices',
				'payments',
				'products',
				'projects',
				'purchase_orders',
				'quotes',
				'recurring_expenses',
				'recurring_invoices',
				'tasks',
				'vendors',
			])
			.describe('Kind of record'),
		id: segment.describe('Id of the record'),
		file: FileInputSchema.describe('The file'),
	}),
};

export const invoiceninjaEndpointOutputSchemas = {
	'activities.list': z.looseObject({
		data: z.array(activityReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'activities.getDocument': FileOutputSchema,
	'activities.listForRecord': z.looseObject({ data: z.array(map) }),
	'activities.addNote': z.looseObject({ data: activityReply }),
	'bankIntegrations.list': z.looseObject({
		data: z.array(bankIntegrationReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'bankIntegrations.get': z.looseObject({ data: bankIntegrationReply }),
	'bankTransactions.list': z.looseObject({
		data: z.array(bankTransactionReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'bankTransactions.create': z.looseObject({ data: bankTransactionReply }),
	'bankTransactions.get': z.looseObject({ data: bankTransactionReply }),
	'bankTransactions.update': z.looseObject({ data: bankTransactionReply }),
	'bankTransactions.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactions.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactions.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactions.convertMatched': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactions.unlink': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactions.match': z.looseObject({
		data: z.array(bankTransactionReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'bankTransactionRules.list': z.looseObject({
		data: z.array(bankRuleReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'bankTransactionRules.create': z.looseObject({ data: bankRuleReply }),
	'bankTransactionRules.get': z.looseObject({ data: bankRuleReply }),
	'bankTransactionRules.update': z.looseObject({ data: bankRuleReply }),
	'bankTransactionRules.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactionRules.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'bankTransactionRules.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'charts.getTotals': map,
	'charts.getSummary': map,
	'charts.getFigure': open,
	'companies.getCurrent': z.looseObject({
		data: z.looseObject({
			id,
			name: text.nullish(),
			custom_fields: open.nullish(),
			enabled_modules: count.nullish(),
			settings: map,
		}),
	}),
	'companyGateways.list': z.looseObject({
		data: z.array(gatewayReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'companyGateways.get': z.looseObject({ data: gatewayReply }),
	'designs.list': z.looseObject({
		data: z.array(designReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'designs.create': z.looseObject({ data: designReply }),
	'designs.get': z.looseObject({ data: designReply }),
	'designs.update': z.looseObject({ data: designReply }),
	'designs.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'designs.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'designs.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'documents.list': z.looseObject({
		data: z.array(documentReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'emails.send': z.looseObject({
		data: z.looseObject({
			id,
			status_id: id.nullish(),
			number: text.nullish(),
			last_sent_date: text.nullish(),
		}),
	}),
	'expenseCategories.list': z.looseObject({
		data: z.array(expenseCategoryReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'expenseCategories.create': z.looseObject({ data: expenseCategoryReply }),
	'expenseCategories.get': z.looseObject({ data: expenseCategoryReply }),
	'expenseCategories.update': z.looseObject({ data: expenseCategoryReply }),
	'expenseCategories.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenseCategories.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenseCategories.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenses.list': z.looseObject({
		data: z.array(expenseReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'expenses.create': z.looseObject({ data: expenseReply }),
	'expenses.get': z.looseObject({ data: expenseReply }),
	'expenses.update': z.looseObject({ data: expenseReply }),
	'expenses.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenses.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenses.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenses.categorize': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'expenses.setField': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'groupSettings.list': z.looseObject({
		data: z.array(groupSettingReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'groupSettings.create': z.looseObject({ data: groupSettingReply }),
	'groupSettings.get': z.looseObject({ data: groupSettingReply }),
	'groupSettings.update': z.looseObject({ data: groupSettingReply }),
	'groupSettings.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'groupSettings.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'groupSettings.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'paymentTerms.list': z.looseObject({
		data: z.array(paymentTermReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'paymentTerms.create': z.looseObject({ data: paymentTermReply }),
	'paymentTerms.get': z.looseObject({ data: paymentTermReply }),
	'paymentTerms.update': z.looseObject({ data: paymentTermReply }),
	'paymentTerms.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'paymentTerms.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'paymentTerms.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'account.get': z.looseObject({
		company_name: text,
		user_name: text.nullish(),
	}),
	'recurringExpenses.list': z.looseObject({
		data: z.array(recurringExpenseReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'recurringExpenses.create': z.looseObject({ data: recurringExpenseReply }),
	'recurringExpenses.get': z.looseObject({ data: recurringExpenseReply }),
	'recurringExpenses.update': z.looseObject({ data: recurringExpenseReply }),
	'recurringExpenses.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringExpenses.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringExpenses.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringExpenses.start': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringExpenses.stop': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'reports.getRows': z.looseObject({
		columns: z.array(
			z.looseObject({ identifier: text, display_value: text.nullish() }),
		),
		rows: z.array(z.array(open)),
	}),
	'reports.getFile': FileOutputSchema,
	'statics.get': z.looseObject({
		countries: z.array(staticCountryReply).nullish(),
		currencies: z.array(staticCurrencyReply).nullish(),
		languages: z.array(staticLanguageReply).nullish(),
		payment_types: z.array(staticPaymentTypeReply).nullish(),
		industries: z.array(staticEntryReply).nullish(),
		sizes: z.array(staticEntryReply).nullish(),
		timezones: z.array(staticTimezoneReply).nullish(),
		date_formats: z.array(staticDateFormatReply).nullish(),
	}),
	'subscriptions.list': z.looseObject({
		data: z.array(subscriptionReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'subscriptions.create': z.looseObject({ data: subscriptionReply }),
	'subscriptions.get': z.looseObject({ data: subscriptionReply }),
	'subscriptions.update': z.looseObject({ data: subscriptionReply }),
	'subscriptions.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'subscriptions.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'subscriptions.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'schedules.list': z.looseObject({
		data: z.array(scheduleReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'schedules.create': z.looseObject({ data: scheduleReply }),
	'schedules.get': z.looseObject({ data: scheduleReply }),
	'schedules.update': z.looseObject({ data: scheduleReply }),
	'schedules.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'schedules.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'schedules.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'taskStatuses.list': z.looseObject({
		data: z.array(taskStatusReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'taskStatuses.create': z.looseObject({ data: taskStatusReply }),
	'taskStatuses.get': z.looseObject({ data: taskStatusReply }),
	'taskStatuses.update': z.looseObject({ data: taskStatusReply }),
	'taskStatuses.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'taskStatuses.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'taskStatuses.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'taxRates.list': z.looseObject({
		data: z.array(taxRateReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'taxRates.create': z.looseObject({ data: taxRateReply }),
	'taxRates.get': z.looseObject({ data: taxRateReply }),
	'taxRates.update': z.looseObject({ data: taxRateReply }),
	'taxRates.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'taxRates.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'taxRates.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'users.list': z.looseObject({
		data: z.array(userReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'webhooks.list': z.looseObject({
		data: z.array(webhookReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'webhooks.create': z.looseObject({ data: webhookReply }),
	'webhooks.get': z.looseObject({ data: webhookReply }),
	'webhooks.update': z.looseObject({ data: webhookReply }),
	'webhooks.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'webhooks.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'webhooks.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'subscriptions.listSteps': z.array(
		z.looseObject({
			id: text.nullish(),
			label: text.nullish(),
			dependencies: open.nullish(),
		}),
	),
	'webhooks.retry': z.looseObject({ data: webhookReply }),
	'documents.download': FileOutputSchema,
	'credits.list': z.looseObject({
		data: z.array(creditReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'credits.create': z.looseObject({ data: creditReply }),
	'credits.get': z.looseObject({ data: creditReply }),
	'credits.update': z.looseObject({ data: creditReply }),
	'credits.updateSent': z.looseObject({ data: creditReply }),
	'credits.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'credits.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'credits.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'credits.markSent': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'credits.email': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'credits.getPdf': FileOutputSchema,
	'documents.get': z.looseObject({ data: documentReply }),
	'documents.update': z.looseObject({ data: documentReply }),
	'documents.setPublic': z.looseObject({ data: documentReply }),
	'documents.delete': z.looseObject({ id, deleted: z.boolean() }),
	'tags.list': z.looseObject({
		data: z.array(tagReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'tags.create': z.looseObject({ data: tagReply }),
	'tags.get': z.looseObject({ data: tagReply }),
	'tags.update': z.looseObject({ data: tagReply }),
	'tags.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tags.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tags.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'locations.list': z.looseObject({
		data: z.array(locationReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'locations.create': z.looseObject({ data: locationReply }),
	'locations.get': z.looseObject({ data: locationReply }),
	'locations.update': z.looseObject({ data: locationReply }),
	'locations.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'locations.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'locations.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.list': z.looseObject({
		data: z.array(recurringInvoiceReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'recurringInvoices.create': z.looseObject({ data: recurringInvoiceReply }),
	'recurringInvoices.get': z.looseObject({ data: recurringInvoiceReply }),
	'recurringInvoices.update': z.looseObject({ data: recurringInvoiceReply }),
	'recurringInvoices.setAutoBill': z.looseObject({
		data: recurringInvoiceReply,
	}),
	'recurringInvoices.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.start': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.stop': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.sendNow': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.setPaymentLink': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'recurringInvoices.increasePrices': z.looseObject({ message: text }),
	'recurringInvoices.updatePrices': z.looseObject({ message: text }),
	'tasks.list': z.looseObject({
		data: z.array(taskReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'tasks.create': z.looseObject({ data: taskReply }),
	'tasks.get': z.looseObject({ data: taskReply }),
	'tasks.update': z.looseObject({ data: taskReply }),
	'tasks.addTime': z.looseObject({ data: taskReply }),
	'tasks.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tasks.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tasks.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tasks.start': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tasks.stop': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tasks.setField': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'tasks.reorder': z.looseObject({ message: text }),
	'designs.setDefault': z.looseObject({ message: text }),
	'quotes.list': z.looseObject({
		data: z.array(quoteReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'quotes.create': z.looseObject({ data: quoteReply }),
	'quotes.get': z.looseObject({ data: quoteReply }),
	'quotes.update': z.looseObject({ data: quoteReply }),
	'quotes.updateSent': z.looseObject({ data: quoteReply }),
	'quotes.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.markSent': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.email': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.approve': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.convertToInvoice': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.convertToProject': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.cancel': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'quotes.getPdf': FileOutputSchema,
	'invoices.list': z.looseObject({
		data: z.array(invoiceReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'invoices.create': z.looseObject({ data: invoiceReply }),
	'invoices.get': z.looseObject({ data: invoiceReply }),
	'invoices.update': z.looseObject({ data: invoiceReply }),
	'invoices.updateSent': z.looseObject({ data: invoiceReply }),
	'invoices.setAutoBill': z.looseObject({ data: invoiceReply }),
	'invoices.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.markSent': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.markPaid': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.email': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.autoBill': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.cancel': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.setPaymentLink': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'invoices.getPdf': FileOutputSchema,
	'invoices.getDeliveryNote': FileOutputSchema,
	'invoices.createPaymentSchedule': z.looseObject({ data: invoiceReply }),
	'invoices.deletePaymentSchedule': z.looseObject({ data: invoiceReply }),
	'projects.list': z.looseObject({
		data: z.array(projectReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'projects.create': z.looseObject({ data: projectReply }),
	'projects.get': z.looseObject({ data: projectReply }),
	'projects.update': z.looseObject({ data: projectReply }),
	'projects.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'projects.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'projects.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'projects.draftInvoice': z.looseObject({ data: invoiceReply }),
	'vendors.list': z.looseObject({
		data: z.array(vendorReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'vendors.create': z.looseObject({ data: vendorReply }),
	'vendors.get': z.looseObject({ data: vendorReply }),
	'vendors.update': z.looseObject({ data: vendorReply }),
	'vendors.setContacts': z.looseObject({ data: vendorReply }),
	'vendors.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'vendors.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'vendors.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'payments.list': z.looseObject({
		data: z.array(paymentReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'payments.create': z.looseObject({ data: paymentReply }),
	'payments.get': z.looseObject({ data: paymentReply }),
	'payments.update': z.looseObject({ data: paymentReply }),
	'payments.apply': z.looseObject({ data: paymentReply }),
	'payments.refund': z.looseObject({ data: paymentReply }),
	'payments.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'payments.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'payments.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'payments.email': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'emails.listForClient': z.array(
		z.looseObject({
			recipients: open.nullish(),
			subject: text.nullish(),
			entity: text.nullish(),
			entity_id: id.nullish(),
			events: z.array(open).nullish(),
		}),
	),
	'emails.listForDocument': z.array(
		z.looseObject({
			recipients: open.nullish(),
			subject: text.nullish(),
			entity: text.nullish(),
			entity_id: id.nullish(),
			events: z.array(open).nullish(),
		}),
	),
	'clients.list': z.looseObject({
		data: z.array(clientReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'clients.create': z.looseObject({ data: clientReply }),
	'clients.get': z.looseObject({ data: clientReply }),
	'clients.update': z.looseObject({ data: clientReply }),
	'clients.setContacts': z.looseObject({ data: clientReply }),
	'clients.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'clients.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'clients.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'clients.assignGroup': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'clients.setField': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'clients.getStatement': FileOutputSchema,
	'clients.emailStatement': z.looseObject({ message: text }),
	'clients.listDocuments': z.looseObject({
		data: z.array(documentReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'purchaseOrders.list': z.looseObject({
		data: z.array(purchaseOrderReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'purchaseOrders.create': z.looseObject({ data: purchaseOrderReply }),
	'purchaseOrders.get': z.looseObject({ data: purchaseOrderReply }),
	'purchaseOrders.update': z.looseObject({ data: purchaseOrderReply }),
	'purchaseOrders.updateSent': z.looseObject({ data: purchaseOrderReply }),
	'purchaseOrders.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.markSent': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.email': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.createExpense': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.addToInventory': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.cancel': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'purchaseOrders.getPdf': FileOutputSchema,
	'charts.getEntityTotals': z.looseObject({
		data: z.record(z.string(), z.looseObject({ amount: count, count })),
	}),
	'charts.getAnalytics': map,
	'charts.getAnalyticsTotals': map,
	'charts.getForecast': map,
	'charts.getPaymentHabits': open,
	'charts.getProject': map,
	'charts.getProjectBurnup': open,
	'products.list': z.looseObject({
		data: z.array(productReply),
		meta: z.looseObject({ pagination: paginationReply.nullish() }).nullish(),
	}),
	'products.create': z.looseObject({ data: productReply }),
	'products.get': z.looseObject({ data: productReply }),
	'products.update': z.looseObject({ data: productReply }),
	'products.setStock': z.looseObject({ data: productReply }),
	'products.archive': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'products.restore': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'products.delete': z.looseObject({
		data: z.array(changedReply),
		notFound: z.array(text).nullish(),
		unchanged: z.array(text).nullish(),
	}),
	'reports.start': z.looseObject({ id }),
	'documents.upload': z.looseObject({
		data: z.looseObject({ id, documents: z.array(documentReply).nullish() }),
	}),
};
