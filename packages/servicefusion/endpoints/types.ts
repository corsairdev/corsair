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
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// The reference shows days such as 2015-01-08. A time needs its offset.
// Which emails Service Fusion may send there by itself, with commas between them.
const mailKinds = z
	.string()
	.regex(/^(CONF|STATUS|PMT|INV)(, ?(CONF|STATUS|PMT|INV))*$/)
	.describe(
		'Emails this address gets by itself, with commas: CONF, STATUS, PMT (receipts), INV (invoices).',
	);
// A number or text in, and always text out, as the reference has it.
const saved = z.union([z.number().int(), z.string().min(1)]).transform(String);
const when = z.union([day, moment]);
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

const accountGetInput = z.strictObject({
	fields: z
		.array(z.enum(['id', 'first_name', 'last_name', 'email']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const customersListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'customer_name',
				'fully_qualified_name',
				'account_number',
				'account_balance',
				'private_notes',
				'public_notes',
				'payment_terms',
				'discount',
				'discount_type',
				'credit_rating',
				'labor_charge_type',
				'labor_charge_default_rate',
				'qbo_sync_token',
				'qbo_currency',
				'qbo_id',
				'qbd_id',
				'created_at',
				'updated_at',
				'last_serviced_date',
				'is_bill_for_drive_time',
				'is_vip',
				'is_taxable',
				'parent_customer',
				'referral_source',
				'agent',
				'assigned_contract',
				'payment_type',
				'tax_item_name',
				'industry',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'contacts',
				'contacts.phones',
				'contacts.emails',
				'locations',
				'custom_fields',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'customer_name',
				'fully_qualified_name',
				'account_number',
				'private_notes',
				'public_notes',
				'payment_terms',
				'discount',
				'discount_type',
				'credit_rating',
				'labor_charge_type',
				'labor_charge_default_rate',
				'qbo_sync_token',
				'qbo_currency',
				'qbo_id',
				'qbd_id',
				'created_at',
				'updated_at',
				'last_serviced_date',
				'is_bill_for_drive_time',
				'is_vip',
				'is_taxable',
				'parent_customer',
				'referral_source',
				'agent',
				'assigned_contract',
				'payment_type',
				'tax_item_name',
				'industry',
				'-id',
				'-customer_name',
				'-fully_qualified_name',
				'-account_number',
				'-private_notes',
				'-public_notes',
				'-payment_terms',
				'-discount',
				'-discount_type',
				'-credit_rating',
				'-labor_charge_type',
				'-labor_charge_default_rate',
				'-qbo_sync_token',
				'-qbo_currency',
				'-qbo_id',
				'-qbd_id',
				'-created_at',
				'-updated_at',
				'-last_serviced_date',
				'-is_bill_for_drive_time',
				'-is_vip',
				'-is_taxable',
				'-parent_customer',
				'-referral_source',
				'-agent',
				'-assigned_contract',
				'-payment_type',
				'-tax_item_name',
				'-industry',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
	name: z.string().optional().describe('Name (partial match).'),
	contact_first_name: z
		.string()
		.optional()
		.describe('First name (partial match).'),
	contact_last_name: z
		.string()
		.optional()
		.describe('Last name (partial match).'),
	address: z.string().optional().describe('Address (partial match).'),
	city: z.string().optional().describe('City (full match).'),
	postal_code: z.string().optional().describe('Postal code (full match).'),
	phone: z.string().optional().describe('Phone (partial match).'),
	email: z.string().optional().describe('Email (full match).'),
	tags: z
		.string()
		.optional()
		.describe('Tags (full match). Accepted value is comma-separated string.'),
	last_serviced_date_lte: day.optional().describe('On or before.'),
	last_serviced_date_gte: day.optional().describe('On or after.'),
	agreement_date_effective_lte: moment.optional().describe('On or before.'),
	agreement_date_effective_gte: moment.optional().describe('On or after.'),
	agreement_date_expires_lte: moment.optional().describe('On or before.'),
	agreement_date_expires_gte: moment.optional().describe('On or after.'),
});
const customersGetInput = z.strictObject({
	customer_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'customer_name',
				'fully_qualified_name',
				'account_number',
				'account_balance',
				'private_notes',
				'public_notes',
				'payment_terms',
				'discount',
				'discount_type',
				'credit_rating',
				'labor_charge_type',
				'labor_charge_default_rate',
				'qbo_sync_token',
				'qbo_currency',
				'qbo_id',
				'qbd_id',
				'created_at',
				'updated_at',
				'last_serviced_date',
				'is_bill_for_drive_time',
				'is_vip',
				'is_taxable',
				'parent_customer',
				'referral_source',
				'agent',
				'assigned_contract',
				'payment_type',
				'tax_item_name',
				'industry',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'contacts',
				'contacts.phones',
				'contacts.emails',
				'locations',
				'custom_fields',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
});
const customersCreateInput = z.strictObject({
	fields: z
		.array(
			z.enum([
				'id',
				'customer_name',
				'fully_qualified_name',
				'account_number',
				'account_balance',
				'private_notes',
				'public_notes',
				'payment_terms',
				'discount',
				'discount_type',
				'credit_rating',
				'labor_charge_type',
				'labor_charge_default_rate',
				'qbo_sync_token',
				'qbo_currency',
				'qbo_id',
				'qbd_id',
				'created_at',
				'updated_at',
				'last_serviced_date',
				'is_bill_for_drive_time',
				'is_vip',
				'is_taxable',
				'parent_customer',
				'referral_source',
				'agent',
				'assigned_contract',
				'payment_type',
				'tax_item_name',
				'industry',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'contacts',
				'contacts.phones',
				'contacts.emails',
				'locations',
				'custom_fields',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	body: z.strictObject({
		customer_name: z.string().min(1).max(255),
		parent_customer: saved
			.optional()
			.describe('A saved parent customer: its ID or its name.'),
		account_number: z
			.string()
			.max(255)
			.optional()
			.describe('Left out, it takes generated new one.'),
		private_notes: z.string().optional(),
		public_notes: z.string().optional(),
		credit_rating: z
			.enum(['A+', 'A', 'B+', 'B', 'C+', 'C', 'U'])
			.optional()
			.describe(
				'Left out, it takes the value from parent customer (configurable into the company preferences).',
			),
		labor_charge_type: z
			.enum(['flat', 'hourly'])
			.optional()
			.describe(
				'Left out, it takes the value from parent customer (configurable into the company preferences).',
			),
		labor_charge_default_rate: z
			.union([z.number(), z.string()])
			.optional()
			.describe(
				'Left out, it takes the value from parent customer (configurable into the company preferences).',
			),
		last_serviced_date: when
			.optional()
			.describe('The day of the last service.'),
		is_bill_for_drive_time: z
			.boolean()
			.optional()
			.describe(
				'Left out, it takes the value from parent customer (configurable into the company preferences).',
			),
		is_vip: z
			.boolean()
			.optional()
			.describe('Marks a VIP customer. The default is false.'),
		referral_source: saved
			.optional()
			.describe('A saved referral source: its ID or its name.'),
		agent: saved.optional().describe('A saved agent: its ID or its name.'),
		discount: z
			.union([z.number(), z.string()])
			.optional()
			.describe(
				'An amount or a percentage, as discount_type says. Left out, it takes the value from parent customer (configurable into the company preferences).',
			),
		discount_type: z
			.enum(['$', '%'])
			.optional()
			.describe(
				'Left out, it takes the value from parent customer (configurable into the company preferences).',
			),
		payment_type: saved
			.optional()
			.describe(
				'A saved payment type: its ID or its name. Left out, it takes the value from the company preferences or from parent customer (configurable into the company preferences).',
			),
		payment_terms: z
			.string()
			.optional()
			.describe(
				'Left out, it takes the value from the company preferences or from parent customer (configurable into the company preferences).',
			),
		assigned_contract: saved
			.optional()
			.describe('A saved assigned contract: its ID or its name.'),
		industry: saved
			.optional()
			.describe('A saved industry: its ID or its name.'),
		is_taxable: z
			.boolean()
			.optional()
			.describe(
				'Left out, it takes the value `true` (configurable into the company preferences).',
			),
		tax_item_name: saved
			.optional()
			.describe(
				'A saved tax item: its ID or its name. Left out, it takes the value from the company preferences (configurable into the company preferences).',
			),
		qbo_sync_token: z
			.number()
			.int()
			.optional()
			.describe('The version of the record in QuickBooks Online.'),
		qbo_currency: z
			.enum(['USD', 'CAD', 'JMD', 'THB'])
			.optional()
			.describe(
				'Currency in QuickBooks Online. Left out, it takes the value from the company if it was configured, otherwise it takes the value `USD`.',
			),
		contacts: z
			.array(
				z.strictObject({
					prefix: z
						.enum([
							'Mr.',
							'Mrs.',
							'Ms.',
							'Dr.',
							'Atty.',
							'Prof.',
							'Hon.',
							'Gov.',
							'Ofc.',
							'Rep.',
							'Sen.',
							'Amb.',
							'Sec.',
							'Pvt.',
							'Cpl.',
							'Sgt.',
							'Adm.',
							'Gen.',
							'Maj.',
							'Capt.',
							'Cmdr.',
							'Lt.',
							'Lt Col.',
							'Col.',
						])
						.optional(),
					fname: z.string().min(1).max(255),
					lname: z.string().min(1).max(255),
					suffix: z.string().max(255).optional(),
					contact_type: z.string().max(255).optional(),
					dob: z.string().max(250).optional().describe('Date of birth.'),
					anniversary: z.string().max(250).optional(),
					job_title: z.string().max(200).optional(),
					department: z.string().max(200).optional(),
					is_primary: z
						.boolean()
						.optional()
						.describe(
							"When it is passed as `true`, then the customer's existing primary contact (if any) will become secondary, and this one will become the primary one. If not passed and the customer does not have primary contact, it takes the value `true`, else if the customer already have primary contact, it takes the value `false`.",
						),
					phones: z
						.array(
							z.strictObject({
								phone: z.string().min(1),
								ext: z.number().int().optional(),
								type: z.enum(['Mobile', 'Home', 'Work', 'Other']).optional(),
							}),
						)
						.optional(),
					emails: z
						.array(
							z.strictObject({
								email: z.string().min(1).max(255),
								class: z.enum(['Personal', 'Business', 'Other']).optional(),
								types_accepted: mailKinds.optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional()
			.describe('Left out, it creates the new one.'),
		locations: z
			.array(
				z.strictObject({
					street_1: z.string().min(1).max(255),
					street_2: z.string().max(255).optional(),
					city: z.string().max(255).optional(),
					state_prov: z.string().max(255).optional(),
					postal_code: z.string().max(255).optional(),
					country: z.string().max(255).optional(),
					nickname: z.string().max(255).optional(),
					gate_instructions: z.string().optional(),
					latitude: z.union([z.number(), z.string()]).optional(),
					longitude: z.union([z.number(), z.string()]).optional(),
					location_type: z.string().max(200).optional(),
					is_primary: z
						.boolean()
						.optional()
						.describe(
							"When it is passed as `true`, then the customer's existing primary location (if any) will become secondary, and this one will become the primary one. If not passed and the customer does not have primary location, it takes the value `true`, else if the customer already have primary location, it takes the value `false`.",
						),
					is_gated: z.boolean().optional().describe('The default is false.'),
					is_bill_to: z.boolean().optional().describe('The default is false.'),
					customer_contact: saved
						.optional()
						.describe('A saved customer contact: its ID or its name.'),
				}),
			)
			.optional(),
		custom_fields: z
			.array(z.strictObject({ name: z.string().min(1), value: z.json() }))
			.optional()
			.describe(
				'If some custom field (configured into the custom fields settings) not passed, it creates the new one with its default value.',
			),
	}),
});
const equipmentListInput = z.strictObject({
	customer_id: segment,
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'type',
				'make',
				'model',
				'sku',
				'serial_number',
				'location',
				'notes',
				'extended_warranty_provider',
				'is_extended_warranty',
				'extended_warranty_date',
				'warranty_date',
				'install_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer',
				'customer_location',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(z.enum(['custom_fields']))
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'type',
				'make',
				'model',
				'sku',
				'serial_number',
				'location',
				'notes',
				'extended_warranty_provider',
				'is_extended_warranty',
				'extended_warranty_date',
				'warranty_date',
				'install_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer',
				'customer_location',
				'-id',
				'-type',
				'-make',
				'-model',
				'-sku',
				'-serial_number',
				'-location',
				'-notes',
				'-extended_warranty_provider',
				'-is_extended_warranty',
				'-extended_warranty_date',
				'-warranty_date',
				'-install_date',
				'-created_at',
				'-updated_at',
				'-customer_id',
				'-customer',
				'-customer_location',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const equipmentGetInput = z.strictObject({
	customer_id: segment,
	equipment_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'type',
				'make',
				'model',
				'sku',
				'serial_number',
				'location',
				'notes',
				'extended_warranty_provider',
				'is_extended_warranty',
				'extended_warranty_date',
				'warranty_date',
				'install_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer',
				'customer_location',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(z.enum(['custom_fields']))
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
});
const jobsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'check_number',
				'priority',
				'description',
				'tech_notes',
				'completion_notes',
				'payment_status',
				'taxes_fees_total',
				'drive_labor_total',
				'billable_expenses_total',
				'total',
				'payments_deposits_total',
				'due_total',
				'cost_total',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'closed_at',
				'customer_id',
				'customer_name',
				'parent_customer',
				'status',
				'sub_status',
				'contact_first_name',
				'contact_last_name',
				'street_1',
				'street_2',
				'city',
				'state_prov',
				'postal_code',
				'location_name',
				'is_gated',
				'gate_instructions',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'project',
				'phase',
				'po_number',
				'contract',
				'note_to_customer',
				'called_in_by',
				'is_requires_follow_up',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'agents',
				'custom_fields',
				'pictures',
				'documents',
				'equipment',
				'equipment.custom_fields',
				'techs_assigned',
				'tasks',
				'notes',
				'products',
				'services',
				'other_charges',
				'labor_charges',
				'expenses',
				'payments',
				'invoices',
				'signatures',
				'printable_work_order',
				'visits',
				'visits.techs_assigned',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'number',
				'po_number',
				'check_number',
				'description',
				'tech_notes',
				'completion_notes',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'closed_at',
				'customer_id',
				'customer_name',
				'status',
				'sub_status',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'contract',
				'called_in_by',
				'-id',
				'-number',
				'-po_number',
				'-check_number',
				'-description',
				'-tech_notes',
				'-completion_notes',
				'-duration',
				'-time_frame_promised_start',
				'-time_frame_promised_end',
				'-start_date',
				'-end_date',
				'-created_at',
				'-updated_at',
				'-closed_at',
				'-customer_id',
				'-customer_name',
				'-status',
				'-sub_status',
				'-category',
				'-source',
				'-payment_type',
				'-customer_payment_terms',
				'-contract',
				'-called_in_by',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
	status: z
		.string()
		.optional()
		.describe(
			'Statuses (full match). Accepted value is comma-separated string.',
		),
	number: z.string().optional().describe('Number (partial match).'),
	po_number: z.string().optional().describe('Po number (partial match).'),
	invoice_number: z
		.string()
		.optional()
		.describe('Invoice number (partial match).'),
	customer_name: z.string().optional(),
	parent_customer_name: z.string().optional(),
	contact_first_name: z
		.string()
		.optional()
		.describe('First name (partial match).'),
	contact_last_name: z
		.string()
		.optional()
		.describe('Last name (partial match).'),
	address: z.string().optional().describe('Address (partial match).'),
	city: z.string().optional().describe('City (full match).'),
	zip_code: z.string().optional().describe('Zip code (full match).'),
	phone: z.string().optional().describe('Phone (partial match).'),
	email: z.string().optional().describe('Email (full match).'),
	category: z
		.string()
		.optional()
		.describe(
			'Categories (full match). Accepted value is comma-separated string.',
		),
	source: z
		.string()
		.optional()
		.describe(
			'Sources (full match). Accepted value is comma-separated string.',
		),
	start_date_lte: day.optional().describe('On or before.'),
	start_date_gte: day.optional().describe('On or after.'),
	end_date_lte: day.optional().describe('On or before.'),
	end_date_gte: day.optional().describe('On or after.'),
	updated_date_lte: moment.optional().describe('On or before.'),
	updated_date_gte: moment.optional().describe('On or after.'),
	closed_date_lte: moment.optional().describe('On or before.'),
	closed_date_gte: moment.optional().describe('On or after.'),
});
const jobsGetInput = z.strictObject({
	job_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'check_number',
				'priority',
				'description',
				'tech_notes',
				'completion_notes',
				'payment_status',
				'taxes_fees_total',
				'drive_labor_total',
				'billable_expenses_total',
				'total',
				'payments_deposits_total',
				'due_total',
				'cost_total',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'closed_at',
				'customer_id',
				'customer_name',
				'parent_customer',
				'status',
				'sub_status',
				'contact_first_name',
				'contact_last_name',
				'street_1',
				'street_2',
				'city',
				'state_prov',
				'postal_code',
				'location_name',
				'is_gated',
				'gate_instructions',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'project',
				'phase',
				'po_number',
				'contract',
				'note_to_customer',
				'called_in_by',
				'is_requires_follow_up',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'agents',
				'custom_fields',
				'pictures',
				'documents',
				'equipment',
				'equipment.custom_fields',
				'techs_assigned',
				'tasks',
				'notes',
				'products',
				'services',
				'other_charges',
				'labor_charges',
				'expenses',
				'payments',
				'invoices',
				'signatures',
				'printable_work_order',
				'visits',
				'visits.techs_assigned',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
});
const jobsRevealWorkOrderUrlsInput = z.strictObject({ job_id: segment });
const jobsCreateInput = z.strictObject({
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'check_number',
				'priority',
				'description',
				'tech_notes',
				'completion_notes',
				'payment_status',
				'taxes_fees_total',
				'drive_labor_total',
				'billable_expenses_total',
				'total',
				'payments_deposits_total',
				'due_total',
				'cost_total',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'closed_at',
				'customer_id',
				'customer_name',
				'parent_customer',
				'status',
				'sub_status',
				'contact_first_name',
				'contact_last_name',
				'street_1',
				'street_2',
				'city',
				'state_prov',
				'postal_code',
				'location_name',
				'is_gated',
				'gate_instructions',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'project',
				'phase',
				'po_number',
				'contract',
				'note_to_customer',
				'called_in_by',
				'is_requires_follow_up',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'agents',
				'custom_fields',
				'pictures',
				'documents',
				'equipment',
				'equipment.custom_fields',
				'techs_assigned',
				'tasks',
				'notes',
				'products',
				'services',
				'other_charges',
				'labor_charges',
				'expenses',
				'payments',
				'invoices',
				'signatures',
				'printable_work_order',
				'visits',
				'visits.techs_assigned',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	body: z.strictObject({
		check_number: z.string().optional(),
		priority: z
			.enum(['Low', 'Normal', 'High'])
			.optional()
			.describe('The default is Normal.'),
		description: z.string().optional(),
		tech_notes: z.string().optional(),
		completion_notes: z.string().optional(),
		duration: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.optional()
			.describe('In seconds. The default is 3600.'),
		time_frame_promised_start: clock
			.optional()
			.describe('Start of the time promised to the customer, such as 14:10.'),
		time_frame_promised_end: clock
			.optional()
			.describe('End of the time promised to the customer, such as 14:10.'),
		start_date: when
			.optional()
			.describe(
				'The day it starts. Reminders to the customer count from it. Service Fusion does not say in which time zone it reads a time, so give the day, put the hours for the customer in time_frame_promised_start, and look at the job after you created it.',
			),
		end_date: when
			.optional()
			.describe('The day it ends. The time zone of a time is not documented.'),
		customer_name: saved.describe(
			'The saved customer. Use the ID from customers.list whenever you have it: two customers can have the same name, and Service Fusion does not say which one it takes then.',
		),
		status: saved
			.optional()
			.describe(
				'A saved job status, by its ID or its name. A status can be set up to text, call or email the customer by itself, so take one that the user named. Left out, it is the default status for jobs, which can do the same. The company can have made it required.',
			),
		contact_first_name: z
			.string()
			.max(255)
			.optional()
			.describe(
				'If a contact with the passed name and surname already exists, then a new contact will not be created, but the existing one will be attached. Left out, it takes the first name from primary contact of the customer (if exists), otherwise a primary contact will be created for the customer.',
			),
		contact_last_name: z
			.string()
			.max(255)
			.optional()
			.describe(
				'If a contact with the passed name and surname already exists, then a new contact will not be created, but the existing one will be attached. Left out, it takes the last name from primary contact of the customer (if exists), otherwise a primary contact will be created for the customer.',
			),
		street_1: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		street_2: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		city: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		state_prov: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		postal_code: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		location_name: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		is_gated: z
			.boolean()
			.optional()
			.describe(
				'Location is gated flag. Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		gate_instructions: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		category: saved
			.optional()
			.describe(
				'A saved category: its ID or its name. The company can have made it required.',
			),
		source: saved
			.optional()
			.describe(
				'A saved source: its ID or its name. Left out, it takes the value from the customer.',
			),
		payment_type: saved
			.optional()
			.describe(
				'A saved payment type: its ID or its name. The company can have made it required. Left out, it takes the value from the customer.',
			),
		customer_payment_terms: saved
			.optional()
			.describe(
				'A saved customer payment term: its ID or its name. Left out, it takes the value from the customer.',
			),
		project: saved.optional().describe('A saved project: its ID or its name.'),
		phase: saved.optional().describe('A saved phase: its ID or its name.'),
		po_number: z.string().max(255).optional(),
		contract: saved
			.optional()
			.describe(
				'A saved contract: its ID or its name. Left out, it takes the value from the customer.',
			),
		note_to_customer: z
			.string()
			.optional()
			.describe('Left out, it takes the value from the company preferences.'),
		called_in_by: z.string().optional(),
		is_requires_follow_up: z
			.boolean()
			.optional()
			.describe('The default is false.'),
		agents: z
			.array(
				z.strictObject({
					id: identifier
						.optional()
						.describe(
							'If this field is set then the entry will be searched by it, otherwise the search will be performed by its full name. Left out, it takes the value from full name search entry.',
						),
					first_name: z
						.string()
						.optional()
						.describe(
							'Required field for full name search. If field `id` passed, it takes the value from search entry.',
						),
					last_name: z
						.string()
						.optional()
						.describe(
							'Required field for full name search. If field `id` passed, it takes the value from search entry.',
						),
				}),
			)
			.optional(),
		custom_fields: z
			.array(z.strictObject({ name: z.string().min(1), value: z.json() }))
			.optional()
			.describe(
				'If some custom field (configured into the custom fields settings) not passed, it creates the new one with its default value.',
			),
		equipment: z
			.array(
				z.strictObject({
					id: saved
						.optional()
						.describe(
							'A saved piece of equipment: its ID, or its type, make, model and serial number with colons between them. Left out, a new one is made.',
						),
					type: z.string().optional(),
					make: z.string().optional(),
					model: z.string().max(255).optional(),
					sku: z.string().max(50).optional(),
					serial_number: z.string().max(255).optional(),
					location: z.string().max(255).optional(),
					notes: z.string().max(250).optional(),
					extended_warranty_provider: z.string().max(255).optional(),
					is_extended_warranty: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					extended_warranty_date: when.optional(),
					warranty_date: when.optional(),
					install_date: when.optional(),
					customer_location: saved
						.optional()
						.describe(
							'ID of a saved location, or its nickname, street and city with spaces between them.',
						),
					custom_fields: z
						.array(z.strictObject({ name: z.string().min(1), value: z.json() }))
						.optional()
						.describe(
							'If some custom field (configured into the custom fields settings) not passed, it creates the new one with its default value.',
						),
				}),
			)
			.optional(),
		techs_assigned: z
			.array(
				z.strictObject({
					id: identifier
						.optional()
						.describe(
							'If this field is set then the entry will be searched by it, otherwise the search will be performed by its full name. Left out, it takes the value from full name search entry.',
						),
					first_name: z
						.string()
						.optional()
						.describe(
							'Required field for full name search. If field `id` passed, it takes the value from search entry.',
						),
					last_name: z
						.string()
						.optional()
						.describe(
							'Required field for full name search. If field `id` passed, it takes the value from search entry.',
						),
				}),
			)
			.optional(),
		tasks: z
			.array(
				z.strictObject({
					description: z.string().min(1).max(500),
					is_completed: z
						.boolean()
						.optional()
						.describe('The default is false.'),
				}),
			)
			.optional(),
		notes: z.array(z.strictObject({ notes: z.string().min(1) })).optional(),
		products: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(1024)
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					description: z
						.string()
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					multiplier: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Quantity. Left out, it takes the value of passed product.',
						),
					rate: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					cost: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					is_show_rate_items: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					tax: saved.optional().describe('A saved tax: its ID or its name.'),
					product: saved.describe('ID or make of a saved product.'),
				}),
			)
			.optional(),
		services: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(1024)
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					description: z
						.string()
						.nullable()
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					multiplier: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Quantity. Left out, it takes the value of passed service.',
						),
					rate: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					cost: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					is_show_rate_items: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					tax: saved.optional().describe('A saved tax: its ID or its name.'),
					service: saved.describe(
						'ID or short description of a saved service.',
					),
				}),
			)
			.optional(),
		other_charges: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(255)
						.optional()
						.describe('Left out, it takes the value of passed other charge.'),
					rate: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed other charge.'),
					is_percentage: z
						.boolean()
						.optional()
						.describe('Left out, it takes the value of passed other charge.'),
					other_charge: saved.describe(
						'A saved other charge: its ID or its name.',
					),
				}),
			)
			.optional()
			.describe(
				'Left out, it creates all entries with `auto added` option enabled. Also it creates all not passed other charges declared into `products` and `services`.',
			),
		labor_charges: z
			.array(
				z.strictObject({
					drive_time: z
						.number()
						.int()
						.optional()
						.describe(
							'In minutes. Worked out from its start and end when you send those.',
						),
					drive_time_rate: z.union([z.number(), z.string()]).optional(),
					drive_time_cost: z.union([z.number(), z.string()]).optional(),
					drive_time_start: z
						.string()
						.optional()
						.describe('Required if drive time end passed.'),
					drive_time_end: z
						.string()
						.optional()
						.describe(
							'Required if drive time start passed. Must be greater than drive time start.',
						),
					is_drive_time_billed: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					labor_time: z
						.number()
						.int()
						.optional()
						.describe(
							'In minutes. Worked out from its start and end when you send those.',
						),
					labor_time_rate: z.union([z.number(), z.string()]).optional(),
					labor_time_cost: z.union([z.number(), z.string()]).optional(),
					labor_time_start: z
						.string()
						.optional()
						.describe('Required if labor time end passed.'),
					labor_time_end: z
						.string()
						.optional()
						.describe(
							'Required if labor time start passed. Must be greater than labor time start.',
						),
					labor_date: when.optional(),
					is_labor_time_billed: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					user: saved.optional().describe('A saved user: its ID or its name.'),
				}),
			)
			.optional(),
		expenses: z
			.array(
				z.strictObject({
					purchased_from: z.string().max(255).optional(),
					notes: z.string().nullable().optional(),
					amount: z.union([z.number(), z.string()]).optional(),
					is_billable: z.boolean().optional().describe('The default is false.'),
					date: when.optional(),
					user: saved
						.nullable()
						.optional()
						.describe('A saved user: its ID or its name.'),
					category: saved
						.optional()
						.describe(
							'A saved category: its ID or its name. Left out, it takes the name of first existing category.',
						),
				}),
			)
			.optional(),
	}),
});
const jobCategoriesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(z.enum(['id', 'name']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	sort: z
		.array(z.enum(['id', 'name', '-id', '-name']))
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const jobCategoriesGetInput = z.strictObject({
	job_category_id: segment,
	fields: z
		.array(z.enum(['id', 'name']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const jobStatusesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(z.enum(['id', 'code', 'name', 'is_custom', 'category']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'code',
				'name',
				'is_custom',
				'category',
				'-id',
				'-code',
				'-name',
				'-is_custom',
				'-category',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const jobStatusesGetInput = z.strictObject({
	job_status_id: segment,
	fields: z
		.array(z.enum(['id', 'code', 'name', 'is_custom', 'category']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const estimatesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'description',
				'tech_notes',
				'payment_status',
				'taxes_fees_total',
				'total',
				'due_total',
				'cost_total',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer_name',
				'parent_customer',
				'status',
				'sub_status',
				'contact_first_name',
				'contact_last_name',
				'street_1',
				'street_2',
				'city',
				'state_prov',
				'postal_code',
				'location_name',
				'is_gated',
				'gate_instructions',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'project',
				'phase',
				'po_number',
				'contract',
				'note_to_customer',
				'opportunity_rating',
				'opportunity_owner',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'agents',
				'custom_fields',
				'pictures',
				'documents',
				'equipment',
				'equipment.custom_fields',
				'techs_assigned',
				'tasks',
				'notes',
				'products',
				'services',
				'other_charges',
				'payments',
				'signatures',
				'printable_work_order',
				'tags',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'number',
				'po_number',
				'description',
				'tech_notes',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer_name',
				'status',
				'sub_status',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'contract',
				'opportunity_rating',
				'-id',
				'-number',
				'-po_number',
				'-description',
				'-tech_notes',
				'-duration',
				'-time_frame_promised_start',
				'-time_frame_promised_end',
				'-start_date',
				'-created_at',
				'-updated_at',
				'-customer_id',
				'-customer_name',
				'-status',
				'-sub_status',
				'-category',
				'-source',
				'-payment_type',
				'-customer_payment_terms',
				'-contract',
				'-opportunity_rating',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
	status: z
		.string()
		.optional()
		.describe(
			'Statuses (full match). Accepted value is comma-separated string.',
		),
	number: z.string().optional().describe('Number (partial match).'),
	po_number: z.string().optional().describe('Po number (partial match).'),
	customer_name: z.string().optional(),
	parent_customer_name: z.string().optional(),
	contact_first_name: z
		.string()
		.optional()
		.describe('First name (partial match).'),
	contact_last_name: z
		.string()
		.optional()
		.describe('Last name (partial match).'),
	address: z.string().optional().describe('Address (partial match).'),
	city: z.string().optional().describe('City (full match).'),
	zip_code: z.string().optional().describe('Zip code (full match).'),
	phone: z.string().optional().describe('Phone (partial match).'),
	email: z.string().optional().describe('Email (full match).'),
	category: z
		.string()
		.optional()
		.describe(
			'Categories (full match). Accepted value is comma-separated string.',
		),
	source: z
		.string()
		.optional()
		.describe(
			'Sources (full match). Accepted value is comma-separated string.',
		),
	start_date_lte: day.optional().describe('On or before.'),
	start_date_gte: day.optional().describe('On or after.'),
	end_date_lte: day.optional().describe('On or before.'),
	end_date_gte: day.optional().describe('On or after.'),
	requested_date_lte: moment.optional().describe('On or before.'),
	requested_date_gte: moment.optional().describe('On or after.'),
});
const estimatesGetInput = z.strictObject({
	estimate_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'description',
				'tech_notes',
				'payment_status',
				'taxes_fees_total',
				'total',
				'due_total',
				'cost_total',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer_name',
				'parent_customer',
				'status',
				'sub_status',
				'contact_first_name',
				'contact_last_name',
				'street_1',
				'street_2',
				'city',
				'state_prov',
				'postal_code',
				'location_name',
				'is_gated',
				'gate_instructions',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'project',
				'phase',
				'po_number',
				'contract',
				'note_to_customer',
				'opportunity_rating',
				'opportunity_owner',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'agents',
				'custom_fields',
				'pictures',
				'documents',
				'equipment',
				'equipment.custom_fields',
				'techs_assigned',
				'tasks',
				'notes',
				'products',
				'services',
				'other_charges',
				'payments',
				'signatures',
				'printable_work_order',
				'tags',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
});
const estimatesCreateInput = z.strictObject({
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'description',
				'tech_notes',
				'payment_status',
				'taxes_fees_total',
				'total',
				'due_total',
				'cost_total',
				'duration',
				'time_frame_promised_start',
				'time_frame_promised_end',
				'start_date',
				'created_at',
				'updated_at',
				'customer_id',
				'customer_name',
				'parent_customer',
				'status',
				'sub_status',
				'contact_first_name',
				'contact_last_name',
				'street_1',
				'street_2',
				'city',
				'state_prov',
				'postal_code',
				'location_name',
				'is_gated',
				'gate_instructions',
				'category',
				'source',
				'payment_type',
				'customer_payment_terms',
				'project',
				'phase',
				'po_number',
				'contract',
				'note_to_customer',
				'opportunity_rating',
				'opportunity_owner',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(
			z.enum([
				'agents',
				'custom_fields',
				'pictures',
				'documents',
				'equipment',
				'equipment.custom_fields',
				'techs_assigned',
				'tasks',
				'notes',
				'products',
				'services',
				'other_charges',
				'payments',
				'signatures',
				'printable_work_order',
				'tags',
			]),
		)
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	body: z.strictObject({
		description: z.string().optional(),
		tech_notes: z.string().optional(),
		duration: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.optional()
			.describe('In seconds. The default is 3600.'),
		time_frame_promised_start: clock
			.optional()
			.describe('Start of the time promised to the customer, such as 14:10.'),
		time_frame_promised_end: clock
			.optional()
			.describe('End of the time promised to the customer, such as 14:10.'),
		start_date: when
			.optional()
			.describe(
				'The day it starts. Reminders to the customer count from it. Service Fusion does not say in which time zone it reads a time, so give the day, put the hours for the customer in time_frame_promised_start, and look at the estimate after you created it.',
			),
		created_at: when
			.optional()
			.describe('Left out, it takes the value as current date and time.'),
		customer_name: saved.describe(
			'The saved customer. Use the ID from customers.list whenever you have it: two customers can have the same name, and Service Fusion does not say which one it takes then.',
		),
		status: saved
			.optional()
			.describe(
				'A saved status: its ID or its name. Left out, it takes the default status for estimates.',
			),
		contact_first_name: z
			.string()
			.max(255)
			.optional()
			.describe(
				'If a contact with the passed name and surname already exists, then a new contact will not be created, but the existing one will be attached. Left out, it takes the first name from primary contact of the customer (if exists), otherwise a primary contact will be created for the customer.',
			),
		contact_last_name: z
			.string()
			.max(255)
			.optional()
			.describe(
				'If a contact with the passed name and surname already exists, then a new contact will not be created, but the existing one will be attached. Left out, it takes the last name from primary contact of the customer (if exists), otherwise a primary contact will be created for the customer.',
			),
		street_1: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		street_2: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		city: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		state_prov: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		postal_code: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		location_name: z
			.string()
			.max(255)
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		is_gated: z
			.boolean()
			.optional()
			.describe(
				'Location is gated flag. Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		gate_instructions: z
			.string()
			.optional()
			.describe(
				'Left out, it takes the value from a primary location (if any) of passed customer.',
			),
		category: saved
			.optional()
			.describe(
				'A saved category: its ID or its name. The company can have made it required.',
			),
		source: saved
			.optional()
			.describe(
				'A saved source: its ID or its name. Left out, it takes the value from the customer.',
			),
		project: saved.optional().describe('A saved project: its ID or its name.'),
		phase: saved.optional().describe('A saved phase: its ID or its name.'),
		po_number: z.string().max(255).optional(),
		contract: saved
			.optional()
			.describe(
				'A saved contract: its ID or its name. Left out, it takes the value from the customer.',
			),
		note_to_customer: z
			.string()
			.optional()
			.describe('Left out, it takes the value from the company preferences.'),
		opportunity_rating: z.number().int().min(0).max(5).optional(),
		opportunity_owner: saved
			.optional()
			.describe(
				'A saved opportunity owner: its ID or its name. Left out, it takes the value from the authenticated user.',
			),
		custom_fields: z
			.array(z.strictObject({ name: z.string().min(1), value: z.json() }))
			.optional()
			.describe(
				'If some custom field (configured into the custom fields settings) not passed, it creates the new one with its default value.',
			),
		equipment: z
			.array(
				z.strictObject({
					id: saved
						.optional()
						.describe(
							'A saved piece of equipment: its ID, or its type, make, model and serial number with colons between them. Left out, a new one is made.',
						),
					type: z.string().optional(),
					make: z.string().optional(),
					model: z.string().max(255).optional(),
					sku: z.string().max(50).optional(),
					serial_number: z.string().max(255).optional(),
					location: z.string().max(255).optional(),
					notes: z.string().max(250).optional(),
					extended_warranty_provider: z.string().max(255).optional(),
					is_extended_warranty: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					extended_warranty_date: when.optional(),
					warranty_date: when.optional(),
					install_date: when.optional(),
					customer_location: saved
						.optional()
						.describe(
							'ID of a saved location, or its nickname, street and city with spaces between them.',
						),
					custom_fields: z
						.array(z.strictObject({ name: z.string().min(1), value: z.json() }))
						.optional()
						.describe(
							'If some custom field (configured into the custom fields settings) not passed, it creates the new one with its default value.',
						),
				}),
			)
			.optional(),
		techs_assigned: z
			.array(
				z.strictObject({
					id: identifier
						.optional()
						.describe(
							'If this field is set then the entry will be searched by it, otherwise the search will be performed by its full name. Left out, it takes the value from full name search entry.',
						),
					first_name: z
						.string()
						.optional()
						.describe(
							'Required field for full name search. If field `id` passed, it takes the value from search entry.',
						),
					last_name: z
						.string()
						.optional()
						.describe(
							'Required field for full name search. If field `id` passed, it takes the value from search entry.',
						),
				}),
			)
			.optional(),
		tasks: z
			.array(
				z.strictObject({
					description: z.string().min(1).max(500),
					is_completed: z
						.boolean()
						.optional()
						.describe('The default is false.'),
				}),
			)
			.optional(),
		notes: z.array(z.strictObject({ notes: z.string().min(1) })).optional(),
		products: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(1024)
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					description: z
						.string()
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					multiplier: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Quantity. Left out, it takes the value of passed product.',
						),
					rate: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					cost: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed product.'),
					is_show_rate_items: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					tax: saved.optional().describe('A saved tax: its ID or its name.'),
					product: saved.describe('ID or make of a saved product.'),
				}),
			)
			.optional(),
		services: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(1024)
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					description: z
						.string()
						.nullable()
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					multiplier: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Quantity. Left out, it takes the value of passed service.',
						),
					rate: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					cost: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed service.'),
					is_show_rate_items: z
						.boolean()
						.optional()
						.describe('The default is false.'),
					tax: saved.optional().describe('A saved tax: its ID or its name.'),
					service: saved.describe(
						'ID or short description of a saved service.',
					),
				}),
			)
			.optional(),
		other_charges: z
			.array(
				z.strictObject({
					name: z
						.string()
						.max(255)
						.optional()
						.describe('Left out, it takes the value of passed other charge.'),
					rate: z
						.union([z.number(), z.string()])
						.optional()
						.describe('Left out, it takes the value of passed other charge.'),
					is_percentage: z
						.boolean()
						.optional()
						.describe('Left out, it takes the value of passed other charge.'),
					other_charge: saved.describe(
						'A saved other charge: its ID or its name.',
					),
				}),
			)
			.optional()
			.describe(
				'Left out, it creates all entries with `auto added` option enabled. Also it creates all not passed other charges declared into `products` and `services`.',
			),
		tags: z
			.array(z.strictObject({ tag: z.string().min(1).max(254) }))
			.optional(),
	}),
});
const invoicesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'currency',
				'po_number',
				'terms',
				'customer_message',
				'notes',
				'qbo_invoice_no',
				'qbo_sync_token',
				'qbo_synced_date',
				'qbo_id',
				'qbd_id',
				'total',
				'is_paid',
				'date',
				'mail_send_date',
				'created_at',
				'updated_at',
				'customer',
				'customer_contact',
				'payment_terms',
				'bill_to_customer_id',
				'bill_to_customer_location_id',
				'bill_to_customer_contact_id',
				'bill_to_email_id',
				'bill_to_phone_id',
			]),
		)
		.min(1)
		.describe(
			'Only these fields. All of them when left out. The page where the customer pays is in invoices.revealPayUrl.',
		)
		.optional(),
	sort: z
		.array(
			z.enum([
				'id',
				'number',
				'currency',
				'po_number',
				'terms',
				'customer_message',
				'notes',
				'qbo_invoice_no',
				'qbo_sync_token',
				'qbo_synced_date',
				'qbo_id',
				'qbd_id',
				'total',
				'is_paid',
				'date',
				'mail_send_date',
				'created_at',
				'updated_at',
				'customer',
				'customer_contact',
				'payment_terms',
				'bill_to_customer_id',
				'bill_to_customer_location_id',
				'bill_to_customer_contact_id',
				'bill_to_email_id',
				'bill_to_phone_id',
				'-id',
				'-number',
				'-currency',
				'-po_number',
				'-terms',
				'-customer_message',
				'-notes',
				'-qbo_invoice_no',
				'-qbo_sync_token',
				'-qbo_synced_date',
				'-qbo_id',
				'-qbd_id',
				'-total',
				'-is_paid',
				'-date',
				'-mail_send_date',
				'-created_at',
				'-updated_at',
				'-customer',
				'-customer_contact',
				'-payment_terms',
				'-bill_to_customer_id',
				'-bill_to_customer_location_id',
				'-bill_to_customer_contact_id',
				'-bill_to_email_id',
				'-bill_to_phone_id',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const invoicesGetInput = z.strictObject({
	invoice_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'currency',
				'po_number',
				'terms',
				'customer_message',
				'notes',
				'qbo_invoice_no',
				'qbo_sync_token',
				'qbo_synced_date',
				'qbo_id',
				'qbd_id',
				'total',
				'is_paid',
				'date',
				'mail_send_date',
				'created_at',
				'updated_at',
				'customer',
				'customer_contact',
				'payment_terms',
				'bill_to_customer_id',
				'bill_to_customer_location_id',
				'bill_to_customer_contact_id',
				'bill_to_email_id',
				'bill_to_phone_id',
			]),
		)
		.min(1)
		.describe(
			'Only these fields. All of them when left out. The page where the customer pays is in invoices.revealPayUrl.',
		)
		.optional(),
});
const invoicesRevealPayUrlInput = z.strictObject({
	invoice_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'number',
				'currency',
				'po_number',
				'terms',
				'customer_message',
				'notes',
				'pay_online_url',
				'qbo_invoice_no',
				'qbo_sync_token',
				'qbo_synced_date',
				'qbo_id',
				'qbd_id',
				'total',
				'is_paid',
				'date',
				'mail_send_date',
				'created_at',
				'updated_at',
				'customer',
				'customer_contact',
				'payment_terms',
				'bill_to_customer_id',
				'bill_to_customer_location_id',
				'bill_to_customer_contact_id',
				'bill_to_email_id',
				'bill_to_phone_id',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const paymentTypesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(z.enum(['id', 'code', 'short_name', 'type', 'is_custom']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'code',
				'short_name',
				'type',
				'is_custom',
				'-id',
				'-code',
				'-short_name',
				'-type',
				'-is_custom',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const paymentTypesGetInput = z.strictObject({
	payment_type_id: segment,
	fields: z
		.array(z.enum(['id', 'code', 'short_name', 'type', 'is_custom']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const sourcesListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(z.enum(['id', 'short_name', 'long_name']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'short_name',
				'long_name',
				'-id',
				'-short_name',
				'-long_name',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const sourcesGetInput = z.strictObject({
	source_id: segment,
	fields: z
		.array(z.enum(['id', 'short_name', 'long_name']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const techsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'first_name',
				'last_name',
				'nickname_on_workorder',
				'nickname_on_dispatch',
				'color_code',
				'email',
				'phone_1',
				'phone_2',
				'gender',
				'department',
				'title',
				'bio',
				'is_phone_1_mobile',
				'is_phone_1_visible_to_client',
				'is_phone_2_mobile',
				'is_phone_2_visible_to_client',
				'is_sales_rep',
				'is_field_worker',
				'created_at',
				'updated_at',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'first_name',
				'last_name',
				'nickname_on_workorder',
				'nickname_on_dispatch',
				'color_code',
				'email',
				'phone_1',
				'phone_2',
				'gender',
				'department',
				'title',
				'bio',
				'is_phone_1_mobile',
				'is_phone_1_visible_to_client',
				'is_phone_2_mobile',
				'is_phone_2_visible_to_client',
				'is_sales_rep',
				'is_field_worker',
				'created_at',
				'updated_at',
				'-id',
				'-first_name',
				'-last_name',
				'-nickname_on_workorder',
				'-nickname_on_dispatch',
				'-color_code',
				'-email',
				'-phone_1',
				'-phone_2',
				'-gender',
				'-department',
				'-title',
				'-bio',
				'-is_phone_1_mobile',
				'-is_phone_1_visible_to_client',
				'-is_phone_2_mobile',
				'-is_phone_2_visible_to_client',
				'-is_sales_rep',
				'-is_field_worker',
				'-created_at',
				'-updated_at',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
	first_name: z.string().optional().describe('First name (partial match).'),
	last_name: z.string().optional().describe('Last name (partial match).'),
	email: z.string().optional().describe('Email (partial match).'),
	nickname_on_workorder: z
		.string()
		.optional()
		.describe('Nickname on workorder (partial match).'),
	nickname_on_dispatch: z
		.string()
		.optional()
		.describe('Nickname on dispatch (partial match).'),
});
const techsGetInput = z.strictObject({
	tech_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'first_name',
				'last_name',
				'nickname_on_workorder',
				'nickname_on_dispatch',
				'color_code',
				'email',
				'phone_1',
				'phone_2',
				'gender',
				'department',
				'title',
				'bio',
				'is_phone_1_mobile',
				'is_phone_1_visible_to_client',
				'is_phone_2_mobile',
				'is_phone_2_visible_to_client',
				'is_sales_rep',
				'is_field_worker',
				'created_at',
				'updated_at',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
});
const techsListDepartmentsInput = z.strictObject({});
const crewsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(z.enum(['id', 'name', 'description']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(z.enum(['techs']))
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	sort: z
		.array(z.enum(['id', 'name', '-id', '-name']))
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
});
const crewsGetInput = z.strictObject({
	crew_id: segment,
	fields: z
		.array(z.enum(['id', 'name', 'description']))
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(z.enum(['techs']))
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
});
const calendarTasksListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(50)
		.optional()
		.describe('Records on a page, from 1 to 50. The default is 10.'),
	fields: z
		.array(
			z.enum([
				'id',
				'type',
				'description',
				'start_time',
				'end_time',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'is_public',
				'is_completed',
				'repeat_id',
				'users_id',
				'customers_id',
				'jobs_id',
				'estimates_id',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(z.enum(['repeat']))
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
	sort: z
		.array(
			z.enum([
				'id',
				'type',
				'description',
				'start_time',
				'end_time',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'is_public',
				'is_completed',
				'repeat_id',
				'-id',
				'-type',
				'-description',
				'-start_time',
				'-end_time',
				'-start_date',
				'-end_date',
				'-created_at',
				'-updated_at',
				'-is_public',
				'-is_completed',
				'-repeat_id',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is id.',
		),
	period_start_date: day
		.optional()
		.describe(
			'Tasks that overlap or start on/after this date. Works with period_end_date to define a date range. If only period_start_date is given, it filters for tasks on that specific date.',
		),
	period_end_date: day
		.optional()
		.describe(
			'Tasks that overlap or start on/before this date. Works with period_start_date to define a date range. If only period_end_date is given, it filters for tasks on that specific date.',
		),
	user_id: identifier
		.optional()
		.describe(
			'Tasks assigned to the specified user(s). Accepted value is a comma-separated list of user IDs.',
		),
});
const calendarTasksGetInput = z.strictObject({
	calendar_task_id: segment,
	fields: z
		.array(
			z.enum([
				'id',
				'type',
				'description',
				'start_time',
				'end_time',
				'start_date',
				'end_date',
				'created_at',
				'updated_at',
				'is_public',
				'is_completed',
				'repeat_id',
				'users_id',
				'customers_id',
				'jobs_id',
				'estimates_id',
			]),
		)
		.min(1)
		.optional()
		.describe('Only these fields. All of them when left out.'),
	expand: z
		.array(z.enum(['repeat']))
		.min(1)
		.optional()
		.describe('Related data to include. None of it when left out.'),
});
const availabilityListInput = z.strictObject({
	scope: z
		.enum(['techs', 'crews', 'all'])
		.optional()
		.describe(
			'Determines whether to return individual tech slots, crew slots, or both. The default is techs.',
		),
	period_start_date: day.describe(
		'Start of the date range (inclusive) in YYYY-MM-DD format. Required.',
	),
	period_end_date: day.describe(
		'End of the date range (inclusive) in YYYY-MM-DD format. Required. Must not be more than 7 days after period_start_date.',
	),
	time_window_start_time: z
		.string()
		.optional()
		.describe(
			'Restrict results to slots that start at or after this time-of-day (HH:MM), applied across all days in the range.',
		),
	time_window_end_time: z
		.string()
		.optional()
		.describe(
			'Restrict results to slots that end at or before this time-of-day (HH:MM), applied across all days in the range. Must be after time_window_start_time.',
		),
	tech_ids: identifier
		.optional()
		.describe(
			'Comma-separated list of technician IDs to include. Must contain positive integers only.',
		),
	crew_ids: identifier
		.optional()
		.describe(
			'Comma-separated list of crew IDs to include. Must contain positive integers only.',
		),
	departments: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Case-insensitive partial match against the tech `department` field. Any of them is enough. For `scope=crews`, a crew is eligible if at least one member matches; all members are still shown in the response.',
		),
	experience_level: z
		.string()
		.optional()
		.describe(
			"Comma-separated list of experience level integers (0–10). Multiple values are OR'd. For `scope=crews`, a crew is eligible if at least one member matches; all members are still shown in the response.",
		),
	min_duration: z
		.number()
		.int()
		.optional()
		.describe(
			'Minimum slot duration in minutes. Slots shorter than this value are excluded.',
		),
	max_duration: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum slot duration in minutes. Slots longer than this value are excluded.',
		),
	ignore_work_schedule: z
		.union([z.literal(0), z.literal(1)])
		.optional()
		.describe(
			'When set to `1`, bypasses the per-technician work schedule check. The available window is defined entirely by time_window_start_time and time_window_end_time.',
		),
	sort: z
		.array(z.enum(['date', 'duration', '-date', '-duration']))
		.min(1)
		.optional()
		.describe(
			'Fields to sort by. A minus in front sorts downwards. The default is date.',
		),
	page: z.number().int().min(1).optional().describe('The page, from 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Slots on a page, up to 100. The default is 50.'),
});
export const servicefusionEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'customers.list': typeof customersListInput;
	'customers.get': typeof customersGetInput;
	'customers.create': typeof customersCreateInput;
	'equipment.list': typeof equipmentListInput;
	'equipment.get': typeof equipmentGetInput;
	'jobs.list': typeof jobsListInput;
	'jobs.get': typeof jobsGetInput;
	'jobs.revealWorkOrderUrls': typeof jobsRevealWorkOrderUrlsInput;
	'jobs.create': typeof jobsCreateInput;
	'jobCategories.list': typeof jobCategoriesListInput;
	'jobCategories.get': typeof jobCategoriesGetInput;
	'jobStatuses.list': typeof jobStatusesListInput;
	'jobStatuses.get': typeof jobStatusesGetInput;
	'estimates.list': typeof estimatesListInput;
	'estimates.get': typeof estimatesGetInput;
	'estimates.create': typeof estimatesCreateInput;
	'invoices.list': typeof invoicesListInput;
	'invoices.get': typeof invoicesGetInput;
	'invoices.revealPayUrl': typeof invoicesRevealPayUrlInput;
	'paymentTypes.list': typeof paymentTypesListInput;
	'paymentTypes.get': typeof paymentTypesGetInput;
	'sources.list': typeof sourcesListInput;
	'sources.get': typeof sourcesGetInput;
	'techs.list': typeof techsListInput;
	'techs.get': typeof techsGetInput;
	'techs.listDepartments': typeof techsListDepartmentsInput;
	'crews.list': typeof crewsListInput;
	'crews.get': typeof crewsGetInput;
	'calendarTasks.list': typeof calendarTasksListInput;
	'calendarTasks.get': typeof calendarTasksGetInput;
	'availability.list': typeof availabilityListInput;
} = {
	'account.get': accountGetInput,
	'customers.list': customersListInput,
	'customers.get': customersGetInput,
	'customers.create': customersCreateInput,
	'equipment.list': equipmentListInput,
	'equipment.get': equipmentGetInput,
	'jobs.list': jobsListInput,
	'jobs.get': jobsGetInput,
	'jobs.revealWorkOrderUrls': jobsRevealWorkOrderUrlsInput,
	'jobs.create': jobsCreateInput,
	'jobCategories.list': jobCategoriesListInput,
	'jobCategories.get': jobCategoriesGetInput,
	'jobStatuses.list': jobStatusesListInput,
	'jobStatuses.get': jobStatusesGetInput,
	'estimates.list': estimatesListInput,
	'estimates.get': estimatesGetInput,
	'estimates.create': estimatesCreateInput,
	'invoices.list': invoicesListInput,
	'invoices.get': invoicesGetInput,
	'invoices.revealPayUrl': invoicesRevealPayUrlInput,
	'paymentTypes.list': paymentTypesListInput,
	'paymentTypes.get': paymentTypesGetInput,
	'sources.list': sourcesListInput,
	'sources.get': sourcesGetInput,
	'techs.list': techsListInput,
	'techs.get': techsGetInput,
	'techs.listDepartments': techsListDepartmentsInput,
	'crews.list': crewsListInput,
	'crews.get': crewsGetInput,
	'calendarTasks.list': calendarTasksListInput,
	'calendarTasks.get': calendarTasksGetInput,
	'availability.list': availabilityListInput,
};
const accountGetOutput = z.looseObject({
	id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const customersListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			customer_name: z.string().nullish(),
			fully_qualified_name: z.string().nullish(),
			parent_customer: z.string().nullish(),
			account_number: z.string().nullish(),
			account_balance: numeric.nullish(),
			private_notes: z.string().nullish(),
			public_notes: z.string().nullish(),
			credit_rating: z.string().nullish(),
			labor_charge_type: z.string().nullish(),
			labor_charge_default_rate: numeric.nullish(),
			last_serviced_date: z.string().nullish(),
			is_bill_for_drive_time: z.boolean().nullish(),
			is_vip: z.boolean().nullish(),
			referral_source: z.string().nullish(),
			agent: z.string().nullish(),
			discount: numeric.nullish(),
			discount_type: z.string().nullish(),
			payment_type: z.string().nullish(),
			payment_terms: z.string().nullish(),
			assigned_contract: z.string().nullish(),
			industry: z.string().nullish(),
			is_taxable: z.boolean().nullish(),
			tax_item_name: z.string().nullish(),
			qbo_sync_token: numeric.nullish(),
			qbo_currency: z.string().nullish(),
			qbo_id: reference.nullish(),
			qbd_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			contacts: z
				.array(
					z.looseObject({
						prefix: z.string().nullish(),
						fname: z.string().nullish(),
						lname: z.string().nullish(),
						suffix: z.string().nullish(),
						contact_type: z.string().nullish(),
						dob: z.string().nullish(),
						anniversary: z.string().nullish(),
						job_title: z.string().nullish(),
						department: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_primary: z.boolean().nullish(),
						phones: z
							.array(
								z.looseObject({
									phone: z.string().nullish(),
									ext: numeric.nullish(),
									type: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
									is_mobile: z.boolean().nullish(),
								}),
							)
							.nullish(),
						emails: z
							.array(
								z.looseObject({
									email: z.string().nullish(),
									class: z.string().nullish(),
									types_accepted: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			locations: z
				.array(
					z.looseObject({
						street_1: z.string().nullish(),
						street_2: z.string().nullish(),
						city: z.string().nullish(),
						state_prov: z.string().nullish(),
						postal_code: z.string().nullish(),
						country: z.string().nullish(),
						nickname: z.string().nullish(),
						gate_instructions: z.string().nullish(),
						latitude: numeric.nullish(),
						longitude: numeric.nullish(),
						location_type: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_primary: z.boolean().nullish(),
						is_gated: z.boolean().nullish(),
						is_bill_to: z.boolean().nullish(),
						customer_contact: z.string().nullish(),
					}),
				)
				.nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.json().nullish(),
						type: z.string().nullish(),
						group: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_required: z.boolean().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const customersGetOutput = z.looseObject({
	id: reference.nullish(),
	customer_name: z.string().nullish(),
	fully_qualified_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	account_number: z.string().nullish(),
	account_balance: numeric.nullish(),
	private_notes: z.string().nullish(),
	public_notes: z.string().nullish(),
	credit_rating: z.string().nullish(),
	labor_charge_type: z.string().nullish(),
	labor_charge_default_rate: numeric.nullish(),
	last_serviced_date: z.string().nullish(),
	is_bill_for_drive_time: z.boolean().nullish(),
	is_vip: z.boolean().nullish(),
	referral_source: z.string().nullish(),
	agent: z.string().nullish(),
	discount: numeric.nullish(),
	discount_type: z.string().nullish(),
	payment_type: z.string().nullish(),
	payment_terms: z.string().nullish(),
	assigned_contract: z.string().nullish(),
	industry: z.string().nullish(),
	is_taxable: z.boolean().nullish(),
	tax_item_name: z.string().nullish(),
	qbo_sync_token: numeric.nullish(),
	qbo_currency: z.string().nullish(),
	qbo_id: reference.nullish(),
	qbd_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	contacts: z
		.array(
			z.looseObject({
				prefix: z.string().nullish(),
				fname: z.string().nullish(),
				lname: z.string().nullish(),
				suffix: z.string().nullish(),
				contact_type: z.string().nullish(),
				dob: z.string().nullish(),
				anniversary: z.string().nullish(),
				job_title: z.string().nullish(),
				department: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_primary: z.boolean().nullish(),
				phones: z
					.array(
						z.looseObject({
							phone: z.string().nullish(),
							ext: numeric.nullish(),
							type: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_mobile: z.boolean().nullish(),
						}),
					)
					.nullish(),
				emails: z
					.array(
						z.looseObject({
							email: z.string().nullish(),
							class: z.string().nullish(),
							types_accepted: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	locations: z
		.array(
			z.looseObject({
				street_1: z.string().nullish(),
				street_2: z.string().nullish(),
				city: z.string().nullish(),
				state_prov: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
				nickname: z.string().nullish(),
				gate_instructions: z.string().nullish(),
				latitude: numeric.nullish(),
				longitude: numeric.nullish(),
				location_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_primary: z.boolean().nullish(),
				is_gated: z.boolean().nullish(),
				is_bill_to: z.boolean().nullish(),
				customer_contact: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const customersCreateOutput = z.looseObject({
	id: reference.nullish(),
	customer_name: z.string().nullish(),
	fully_qualified_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	account_number: z.string().nullish(),
	account_balance: numeric.nullish(),
	private_notes: z.string().nullish(),
	public_notes: z.string().nullish(),
	credit_rating: z.string().nullish(),
	labor_charge_type: z.string().nullish(),
	labor_charge_default_rate: numeric.nullish(),
	last_serviced_date: z.string().nullish(),
	is_bill_for_drive_time: z.boolean().nullish(),
	is_vip: z.boolean().nullish(),
	referral_source: z.string().nullish(),
	agent: z.string().nullish(),
	discount: numeric.nullish(),
	discount_type: z.string().nullish(),
	payment_type: z.string().nullish(),
	payment_terms: z.string().nullish(),
	assigned_contract: z.string().nullish(),
	industry: z.string().nullish(),
	is_taxable: z.boolean().nullish(),
	tax_item_name: z.string().nullish(),
	qbo_sync_token: numeric.nullish(),
	qbo_currency: z.string().nullish(),
	qbo_id: reference.nullish(),
	qbd_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	contacts: z
		.array(
			z.looseObject({
				prefix: z.string().nullish(),
				fname: z.string().nullish(),
				lname: z.string().nullish(),
				suffix: z.string().nullish(),
				contact_type: z.string().nullish(),
				dob: z.string().nullish(),
				anniversary: z.string().nullish(),
				job_title: z.string().nullish(),
				department: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_primary: z.boolean().nullish(),
				phones: z
					.array(
						z.looseObject({
							phone: z.string().nullish(),
							ext: numeric.nullish(),
							type: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_mobile: z.boolean().nullish(),
						}),
					)
					.nullish(),
				emails: z
					.array(
						z.looseObject({
							email: z.string().nullish(),
							class: z.string().nullish(),
							types_accepted: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	locations: z
		.array(
			z.looseObject({
				street_1: z.string().nullish(),
				street_2: z.string().nullish(),
				city: z.string().nullish(),
				state_prov: z.string().nullish(),
				postal_code: z.string().nullish(),
				country: z.string().nullish(),
				nickname: z.string().nullish(),
				gate_instructions: z.string().nullish(),
				latitude: numeric.nullish(),
				longitude: numeric.nullish(),
				location_type: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_primary: z.boolean().nullish(),
				is_gated: z.boolean().nullish(),
				is_bill_to: z.boolean().nullish(),
				customer_contact: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const equipmentListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			make: z.string().nullish(),
			model: z.string().nullish(),
			sku: z.string().nullish(),
			serial_number: z.string().nullish(),
			location: z.string().nullish(),
			notes: z.string().nullish(),
			extended_warranty_provider: z.string().nullish(),
			is_extended_warranty: z.boolean().nullish(),
			extended_warranty_date: z.string().nullish(),
			warranty_date: z.string().nullish(),
			install_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			customer_id: reference.nullish(),
			customer: z.string().nullish(),
			customer_location: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.json().nullish(),
						type: z.string().nullish(),
						group: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_required: z.boolean().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const equipmentGetOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	make: z.string().nullish(),
	model: z.string().nullish(),
	sku: z.string().nullish(),
	serial_number: z.string().nullish(),
	location: z.string().nullish(),
	notes: z.string().nullish(),
	extended_warranty_provider: z.string().nullish(),
	is_extended_warranty: z.boolean().nullish(),
	extended_warranty_date: z.string().nullish(),
	warranty_date: z.string().nullish(),
	install_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	customer_id: reference.nullish(),
	customer: z.string().nullish(),
	customer_location: z.string().nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const jobsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			number: z.string().nullish(),
			check_number: z.string().nullish(),
			priority: z.string().nullish(),
			description: z.string().nullish(),
			tech_notes: z.string().nullish(),
			completion_notes: z.string().nullish(),
			payment_status: z.string().nullish(),
			taxes_fees_total: numeric.nullish(),
			drive_labor_total: numeric.nullish(),
			billable_expenses_total: numeric.nullish(),
			total: numeric.nullish(),
			payments_deposits_total: numeric.nullish(),
			due_total: numeric.nullish(),
			cost_total: numeric.nullish(),
			duration: numeric.nullish(),
			time_frame_promised_start: z.string().nullish(),
			time_frame_promised_end: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			closed_at: z.string().nullish(),
			customer_id: reference.nullish(),
			customer_name: z.string().nullish(),
			parent_customer: z.string().nullish(),
			status: z.string().nullish(),
			sub_status: z.string().nullish(),
			contact_first_name: z.string().nullish(),
			contact_last_name: z.string().nullish(),
			street_1: z.string().nullish(),
			street_2: z.string().nullish(),
			city: z.string().nullish(),
			state_prov: z.string().nullish(),
			postal_code: z.string().nullish(),
			location_name: z.string().nullish(),
			is_gated: z.boolean().nullish(),
			gate_instructions: z.string().nullish(),
			category: z.string().nullish(),
			source: z.string().nullish(),
			payment_type: z.string().nullish(),
			customer_payment_terms: z.string().nullish(),
			project: z.string().nullish(),
			phase: z.string().nullish(),
			po_number: z.string().nullish(),
			contract: z.string().nullish(),
			note_to_customer: z.string().nullish(),
			called_in_by: z.string().nullish(),
			is_requires_follow_up: z.boolean().nullish(),
			agents: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					}),
				)
				.nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.json().nullish(),
						type: z.string().nullish(),
						group: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_required: z.boolean().nullish(),
					}),
				)
				.nullish(),
			pictures: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						file_location: z.string().nullish(),
						doc_type: z.string().nullish(),
						comment: z.string().nullish(),
						sort: numeric.nullish(),
						is_private: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer_doc_id: reference.nullish(),
					}),
				)
				.nullish(),
			documents: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						file_location: z.string().nullish(),
						doc_type: z.string().nullish(),
						comment: z.string().nullish(),
						sort: numeric.nullish(),
						is_private: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer_doc_id: reference.nullish(),
					}),
				)
				.nullish(),
			equipment: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						make: z.string().nullish(),
						model: z.string().nullish(),
						sku: z.string().nullish(),
						serial_number: z.string().nullish(),
						location: z.string().nullish(),
						notes: z.string().nullish(),
						extended_warranty_provider: z.string().nullish(),
						is_extended_warranty: z.boolean().nullish(),
						extended_warranty_date: z.string().nullish(),
						warranty_date: z.string().nullish(),
						install_date: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer_id: reference.nullish(),
						customer: z.string().nullish(),
						customer_location: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									value: z.json().nullish(),
									type: z.string().nullish(),
									group: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
									is_required: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			techs_assigned: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			tasks: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						description: z.string().nullish(),
						start_time: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						is_completed: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			notes: z
				.array(
					z.looseObject({
						notes: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			products: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
						multiplier: numeric.nullish(),
						rate: numeric.nullish(),
						total: numeric.nullish(),
						cost: numeric.nullish(),
						actual_cost: numeric.nullish(),
						item_index: numeric.nullish(),
						parent_index: numeric.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_show_rate_items: z.boolean().nullish(),
						tax: z.string().nullish(),
						product: z.string().nullish(),
						product_list_id: reference.nullish(),
						warehouse_id: reference.nullish(),
						pattern_row_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			services: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
						multiplier: numeric.nullish(),
						rate: numeric.nullish(),
						total: numeric.nullish(),
						cost: numeric.nullish(),
						actual_cost: numeric.nullish(),
						item_index: numeric.nullish(),
						parent_index: numeric.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_show_rate_items: z.boolean().nullish(),
						tax: z.string().nullish(),
						service: z.string().nullish(),
						service_list_id: reference.nullish(),
						service_rate_id: reference.nullish(),
						pattern_row_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			other_charges: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						rate: numeric.nullish(),
						total: numeric.nullish(),
						charge_index: numeric.nullish(),
						parent_index: numeric.nullish(),
						is_percentage: z.boolean().nullish(),
						is_discount: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						other_charge: z.string().nullish(),
						applies_to: z.string().nullish(),
						service_list_id: reference.nullish(),
						other_charge_id: reference.nullish(),
						pattern_row_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			labor_charges: z
				.array(
					z.looseObject({
						drive_time: numeric.nullish(),
						drive_time_rate: numeric.nullish(),
						drive_time_cost: numeric.nullish(),
						drive_time_start: z.string().nullish(),
						drive_time_end: z.string().nullish(),
						is_drive_time_billed: z.boolean().nullish(),
						labor_time: numeric.nullish(),
						labor_time_rate: numeric.nullish(),
						labor_time_cost: numeric.nullish(),
						labor_time_start: z.string().nullish(),
						labor_time_end: z.string().nullish(),
						labor_date: z.string().nullish(),
						is_labor_time_billed: z.boolean().nullish(),
						total: numeric.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_status_generated: z.boolean().nullish(),
						user: z.string().nullish(),
						visit_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			expenses: z
				.array(
					z.looseObject({
						purchased_from: z.string().nullish(),
						notes: z.string().nullish(),
						amount: numeric.nullish(),
						is_billable: z.boolean().nullish(),
						date: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						user: z.string().nullish(),
						category: z.string().nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						transaction_type: z.string().nullish(),
						transaction_token: z.string().nullish(),
						transaction_id: reference.nullish(),
						payment_transaction_id: reference.nullish(),
						original_transaction_id: reference.nullish(),
						apply_to: z.string().nullish(),
						amount: numeric.nullish(),
						memo: z.string().nullish(),
						authorization_code: z.string().nullish(),
						bill_to_street_address: z.string().nullish(),
						bill_to_postal_code: z.string().nullish(),
						bill_to_country: z.string().nullish(),
						reference_number: z.string().nullish(),
						is_resync_qbo: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						received_on: z.string().nullish(),
						qbo_synced_date: z.string().nullish(),
						qbo_id: reference.nullish(),
						qbd_id: reference.nullish(),
						customer: z.string().nullish(),
						type: z.string().nullish(),
						invoice_id: reference.nullish(),
						gateway_id: reference.nullish(),
						receipt_id: reference.nullish(),
					}),
				)
				.nullish(),
			invoices: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						number: numeric.nullish(),
						currency: z.string().nullish(),
						po_number: z.string().nullish(),
						terms: z.string().nullish(),
						customer_message: z.string().nullish(),
						notes: z.string().nullish(),
						pay_online_url: z.string().nullish(),
						qbo_invoice_no: numeric.nullish(),
						qbo_sync_token: numeric.nullish(),
						qbo_synced_date: z.string().nullish(),
						qbo_id: reference.nullish(),
						qbd_id: reference.nullish(),
						total: numeric.nullish(),
						is_paid: z.boolean().nullish(),
						date: z.string().nullish(),
						mail_send_date: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer: z.string().nullish(),
						customer_contact: z.string().nullish(),
						payment_terms: z.string().nullish(),
						bill_to_customer_id: reference.nullish(),
						bill_to_customer_location_id: reference.nullish(),
						bill_to_customer_contact_id: reference.nullish(),
						bill_to_email_id: reference.nullish(),
						bill_to_phone_id: reference.nullish(),
					}),
				)
				.nullish(),
			signatures: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						file_name: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			printable_work_order: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			visits: z
				.array(
					z.looseObject({
						notes_for_techs: z.string().nullish(),
						time_frame_promised_start: z.string().nullish(),
						time_frame_promised_end: z.string().nullish(),
						duration: numeric.nullish(),
						is_text_notified: z.boolean().nullish(),
						is_voice_notified: z.boolean().nullish(),
						start_date: z.string().nullish(),
						techs_assigned: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									status: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const jobsGetOutput = z.looseObject({
	id: reference.nullish(),
	number: z.string().nullish(),
	check_number: z.string().nullish(),
	priority: z.string().nullish(),
	description: z.string().nullish(),
	tech_notes: z.string().nullish(),
	completion_notes: z.string().nullish(),
	payment_status: z.string().nullish(),
	taxes_fees_total: numeric.nullish(),
	drive_labor_total: numeric.nullish(),
	billable_expenses_total: numeric.nullish(),
	total: numeric.nullish(),
	payments_deposits_total: numeric.nullish(),
	due_total: numeric.nullish(),
	cost_total: numeric.nullish(),
	duration: numeric.nullish(),
	time_frame_promised_start: z.string().nullish(),
	time_frame_promised_end: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	closed_at: z.string().nullish(),
	customer_id: reference.nullish(),
	customer_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	status: z.string().nullish(),
	sub_status: z.string().nullish(),
	contact_first_name: z.string().nullish(),
	contact_last_name: z.string().nullish(),
	street_1: z.string().nullish(),
	street_2: z.string().nullish(),
	city: z.string().nullish(),
	state_prov: z.string().nullish(),
	postal_code: z.string().nullish(),
	location_name: z.string().nullish(),
	is_gated: z.boolean().nullish(),
	gate_instructions: z.string().nullish(),
	category: z.string().nullish(),
	source: z.string().nullish(),
	payment_type: z.string().nullish(),
	customer_payment_terms: z.string().nullish(),
	project: z.string().nullish(),
	phase: z.string().nullish(),
	po_number: z.string().nullish(),
	contract: z.string().nullish(),
	note_to_customer: z.string().nullish(),
	called_in_by: z.string().nullish(),
	is_requires_follow_up: z.boolean().nullish(),
	agents: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	documents: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	equipment: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				make: z.string().nullish(),
				model: z.string().nullish(),
				sku: z.string().nullish(),
				serial_number: z.string().nullish(),
				location: z.string().nullish(),
				notes: z.string().nullish(),
				extended_warranty_provider: z.string().nullish(),
				is_extended_warranty: z.boolean().nullish(),
				extended_warranty_date: z.string().nullish(),
				warranty_date: z.string().nullish(),
				install_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_id: reference.nullish(),
				customer: z.string().nullish(),
				customer_location: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.json().nullish(),
							type: z.string().nullish(),
							group: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_required: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	techs_assigned: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	tasks: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				start_time: z.string().nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				is_completed: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z
		.array(
			z.looseObject({
				notes: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	products: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				product: z.string().nullish(),
				product_list_id: reference.nullish(),
				warehouse_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	services: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				service: z.string().nullish(),
				service_list_id: reference.nullish(),
				service_rate_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	other_charges: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				charge_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				is_percentage: z.boolean().nullish(),
				is_discount: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				other_charge: z.string().nullish(),
				applies_to: z.string().nullish(),
				service_list_id: reference.nullish(),
				other_charge_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	labor_charges: z
		.array(
			z.looseObject({
				drive_time: numeric.nullish(),
				drive_time_rate: numeric.nullish(),
				drive_time_cost: numeric.nullish(),
				drive_time_start: z.string().nullish(),
				drive_time_end: z.string().nullish(),
				is_drive_time_billed: z.boolean().nullish(),
				labor_time: numeric.nullish(),
				labor_time_rate: numeric.nullish(),
				labor_time_cost: numeric.nullish(),
				labor_time_start: z.string().nullish(),
				labor_time_end: z.string().nullish(),
				labor_date: z.string().nullish(),
				is_labor_time_billed: z.boolean().nullish(),
				total: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_status_generated: z.boolean().nullish(),
				user: z.string().nullish(),
				visit_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	expenses: z
		.array(
			z.looseObject({
				purchased_from: z.string().nullish(),
				notes: z.string().nullish(),
				amount: numeric.nullish(),
				is_billable: z.boolean().nullish(),
				date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z.string().nullish(),
				category: z.string().nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	payments: z
		.array(
			z.looseObject({
				transaction_type: z.string().nullish(),
				transaction_token: z.string().nullish(),
				transaction_id: reference.nullish(),
				payment_transaction_id: reference.nullish(),
				original_transaction_id: reference.nullish(),
				apply_to: z.string().nullish(),
				amount: numeric.nullish(),
				memo: z.string().nullish(),
				authorization_code: z.string().nullish(),
				bill_to_street_address: z.string().nullish(),
				bill_to_postal_code: z.string().nullish(),
				bill_to_country: z.string().nullish(),
				reference_number: z.string().nullish(),
				is_resync_qbo: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				received_on: z.string().nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				customer: z.string().nullish(),
				type: z.string().nullish(),
				invoice_id: reference.nullish(),
				gateway_id: reference.nullish(),
				receipt_id: reference.nullish(),
			}),
		)
		.nullish(),
	invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				number: numeric.nullish(),
				currency: z.string().nullish(),
				po_number: z.string().nullish(),
				terms: z.string().nullish(),
				customer_message: z.string().nullish(),
				notes: z.string().nullish(),
				pay_online_url: z.string().nullish(),
				qbo_invoice_no: numeric.nullish(),
				qbo_sync_token: numeric.nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				total: numeric.nullish(),
				is_paid: z.boolean().nullish(),
				date: z.string().nullish(),
				mail_send_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer: z.string().nullish(),
				customer_contact: z.string().nullish(),
				payment_terms: z.string().nullish(),
				bill_to_customer_id: reference.nullish(),
				bill_to_customer_location_id: reference.nullish(),
				bill_to_customer_contact_id: reference.nullish(),
				bill_to_email_id: reference.nullish(),
				bill_to_phone_id: reference.nullish(),
			}),
		)
		.nullish(),
	signatures: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				file_name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	printable_work_order: z
		.array(
			z.looseObject({ name: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	visits: z
		.array(
			z.looseObject({
				notes_for_techs: z.string().nullish(),
				time_frame_promised_start: z.string().nullish(),
				time_frame_promised_end: z.string().nullish(),
				duration: numeric.nullish(),
				is_text_notified: z.boolean().nullish(),
				is_voice_notified: z.boolean().nullish(),
				start_date: z.string().nullish(),
				techs_assigned: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const jobsRevealWorkOrderUrlsOutput = z.looseObject({
	id: reference.nullish(),
	number: z.string().nullish(),
	check_number: z.string().nullish(),
	priority: z.string().nullish(),
	description: z.string().nullish(),
	tech_notes: z.string().nullish(),
	completion_notes: z.string().nullish(),
	payment_status: z.string().nullish(),
	taxes_fees_total: numeric.nullish(),
	drive_labor_total: numeric.nullish(),
	billable_expenses_total: numeric.nullish(),
	total: numeric.nullish(),
	payments_deposits_total: numeric.nullish(),
	due_total: numeric.nullish(),
	cost_total: numeric.nullish(),
	duration: numeric.nullish(),
	time_frame_promised_start: z.string().nullish(),
	time_frame_promised_end: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	closed_at: z.string().nullish(),
	customer_id: reference.nullish(),
	customer_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	status: z.string().nullish(),
	sub_status: z.string().nullish(),
	contact_first_name: z.string().nullish(),
	contact_last_name: z.string().nullish(),
	street_1: z.string().nullish(),
	street_2: z.string().nullish(),
	city: z.string().nullish(),
	state_prov: z.string().nullish(),
	postal_code: z.string().nullish(),
	location_name: z.string().nullish(),
	is_gated: z.boolean().nullish(),
	gate_instructions: z.string().nullish(),
	category: z.string().nullish(),
	source: z.string().nullish(),
	payment_type: z.string().nullish(),
	customer_payment_terms: z.string().nullish(),
	project: z.string().nullish(),
	phase: z.string().nullish(),
	po_number: z.string().nullish(),
	contract: z.string().nullish(),
	note_to_customer: z.string().nullish(),
	called_in_by: z.string().nullish(),
	is_requires_follow_up: z.boolean().nullish(),
	agents: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	documents: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	equipment: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				make: z.string().nullish(),
				model: z.string().nullish(),
				sku: z.string().nullish(),
				serial_number: z.string().nullish(),
				location: z.string().nullish(),
				notes: z.string().nullish(),
				extended_warranty_provider: z.string().nullish(),
				is_extended_warranty: z.boolean().nullish(),
				extended_warranty_date: z.string().nullish(),
				warranty_date: z.string().nullish(),
				install_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_id: reference.nullish(),
				customer: z.string().nullish(),
				customer_location: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.json().nullish(),
							type: z.string().nullish(),
							group: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_required: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	techs_assigned: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	tasks: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				start_time: z.string().nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				is_completed: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z
		.array(
			z.looseObject({
				notes: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	products: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				product: z.string().nullish(),
				product_list_id: reference.nullish(),
				warehouse_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	services: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				service: z.string().nullish(),
				service_list_id: reference.nullish(),
				service_rate_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	other_charges: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				charge_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				is_percentage: z.boolean().nullish(),
				is_discount: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				other_charge: z.string().nullish(),
				applies_to: z.string().nullish(),
				service_list_id: reference.nullish(),
				other_charge_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	labor_charges: z
		.array(
			z.looseObject({
				drive_time: numeric.nullish(),
				drive_time_rate: numeric.nullish(),
				drive_time_cost: numeric.nullish(),
				drive_time_start: z.string().nullish(),
				drive_time_end: z.string().nullish(),
				is_drive_time_billed: z.boolean().nullish(),
				labor_time: numeric.nullish(),
				labor_time_rate: numeric.nullish(),
				labor_time_cost: numeric.nullish(),
				labor_time_start: z.string().nullish(),
				labor_time_end: z.string().nullish(),
				labor_date: z.string().nullish(),
				is_labor_time_billed: z.boolean().nullish(),
				total: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_status_generated: z.boolean().nullish(),
				user: z.string().nullish(),
				visit_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	expenses: z
		.array(
			z.looseObject({
				purchased_from: z.string().nullish(),
				notes: z.string().nullish(),
				amount: numeric.nullish(),
				is_billable: z.boolean().nullish(),
				date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z.string().nullish(),
				category: z.string().nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	payments: z
		.array(
			z.looseObject({
				transaction_type: z.string().nullish(),
				transaction_token: z.string().nullish(),
				transaction_id: reference.nullish(),
				payment_transaction_id: reference.nullish(),
				original_transaction_id: reference.nullish(),
				apply_to: z.string().nullish(),
				amount: numeric.nullish(),
				memo: z.string().nullish(),
				authorization_code: z.string().nullish(),
				bill_to_street_address: z.string().nullish(),
				bill_to_postal_code: z.string().nullish(),
				bill_to_country: z.string().nullish(),
				reference_number: z.string().nullish(),
				is_resync_qbo: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				received_on: z.string().nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				customer: z.string().nullish(),
				type: z.string().nullish(),
				invoice_id: reference.nullish(),
				gateway_id: reference.nullish(),
				receipt_id: reference.nullish(),
			}),
		)
		.nullish(),
	invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				number: numeric.nullish(),
				currency: z.string().nullish(),
				po_number: z.string().nullish(),
				terms: z.string().nullish(),
				customer_message: z.string().nullish(),
				notes: z.string().nullish(),
				pay_online_url: z.string().nullish(),
				qbo_invoice_no: numeric.nullish(),
				qbo_sync_token: numeric.nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				total: numeric.nullish(),
				is_paid: z.boolean().nullish(),
				date: z.string().nullish(),
				mail_send_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer: z.string().nullish(),
				customer_contact: z.string().nullish(),
				payment_terms: z.string().nullish(),
				bill_to_customer_id: reference.nullish(),
				bill_to_customer_location_id: reference.nullish(),
				bill_to_customer_contact_id: reference.nullish(),
				bill_to_email_id: reference.nullish(),
				bill_to_phone_id: reference.nullish(),
			}),
		)
		.nullish(),
	signatures: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				file_name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	printable_work_order: z
		.array(
			z.looseObject({ name: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	visits: z
		.array(
			z.looseObject({
				notes_for_techs: z.string().nullish(),
				time_frame_promised_start: z.string().nullish(),
				time_frame_promised_end: z.string().nullish(),
				duration: numeric.nullish(),
				is_text_notified: z.boolean().nullish(),
				is_voice_notified: z.boolean().nullish(),
				start_date: z.string().nullish(),
				techs_assigned: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const jobsCreateOutput = z.looseObject({
	id: reference.nullish(),
	number: z.string().nullish(),
	check_number: z.string().nullish(),
	priority: z.string().nullish(),
	description: z.string().nullish(),
	tech_notes: z.string().nullish(),
	completion_notes: z.string().nullish(),
	payment_status: z.string().nullish(),
	taxes_fees_total: numeric.nullish(),
	drive_labor_total: numeric.nullish(),
	billable_expenses_total: numeric.nullish(),
	total: numeric.nullish(),
	payments_deposits_total: numeric.nullish(),
	due_total: numeric.nullish(),
	cost_total: numeric.nullish(),
	duration: numeric.nullish(),
	time_frame_promised_start: z.string().nullish(),
	time_frame_promised_end: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	closed_at: z.string().nullish(),
	customer_id: reference.nullish(),
	customer_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	status: z.string().nullish(),
	sub_status: z.string().nullish(),
	contact_first_name: z.string().nullish(),
	contact_last_name: z.string().nullish(),
	street_1: z.string().nullish(),
	street_2: z.string().nullish(),
	city: z.string().nullish(),
	state_prov: z.string().nullish(),
	postal_code: z.string().nullish(),
	location_name: z.string().nullish(),
	is_gated: z.boolean().nullish(),
	gate_instructions: z.string().nullish(),
	category: z.string().nullish(),
	source: z.string().nullish(),
	payment_type: z.string().nullish(),
	customer_payment_terms: z.string().nullish(),
	project: z.string().nullish(),
	phase: z.string().nullish(),
	po_number: z.string().nullish(),
	contract: z.string().nullish(),
	note_to_customer: z.string().nullish(),
	called_in_by: z.string().nullish(),
	is_requires_follow_up: z.boolean().nullish(),
	agents: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	documents: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	equipment: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				make: z.string().nullish(),
				model: z.string().nullish(),
				sku: z.string().nullish(),
				serial_number: z.string().nullish(),
				location: z.string().nullish(),
				notes: z.string().nullish(),
				extended_warranty_provider: z.string().nullish(),
				is_extended_warranty: z.boolean().nullish(),
				extended_warranty_date: z.string().nullish(),
				warranty_date: z.string().nullish(),
				install_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_id: reference.nullish(),
				customer: z.string().nullish(),
				customer_location: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.json().nullish(),
							type: z.string().nullish(),
							group: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_required: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	techs_assigned: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	tasks: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				start_time: z.string().nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				is_completed: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z
		.array(
			z.looseObject({
				notes: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	products: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				product: z.string().nullish(),
				product_list_id: reference.nullish(),
				warehouse_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	services: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				service: z.string().nullish(),
				service_list_id: reference.nullish(),
				service_rate_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	other_charges: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				charge_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				is_percentage: z.boolean().nullish(),
				is_discount: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				other_charge: z.string().nullish(),
				applies_to: z.string().nullish(),
				service_list_id: reference.nullish(),
				other_charge_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	labor_charges: z
		.array(
			z.looseObject({
				drive_time: numeric.nullish(),
				drive_time_rate: numeric.nullish(),
				drive_time_cost: numeric.nullish(),
				drive_time_start: z.string().nullish(),
				drive_time_end: z.string().nullish(),
				is_drive_time_billed: z.boolean().nullish(),
				labor_time: numeric.nullish(),
				labor_time_rate: numeric.nullish(),
				labor_time_cost: numeric.nullish(),
				labor_time_start: z.string().nullish(),
				labor_time_end: z.string().nullish(),
				labor_date: z.string().nullish(),
				is_labor_time_billed: z.boolean().nullish(),
				total: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_status_generated: z.boolean().nullish(),
				user: z.string().nullish(),
				visit_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	expenses: z
		.array(
			z.looseObject({
				purchased_from: z.string().nullish(),
				notes: z.string().nullish(),
				amount: numeric.nullish(),
				is_billable: z.boolean().nullish(),
				date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				user: z.string().nullish(),
				category: z.string().nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	payments: z
		.array(
			z.looseObject({
				transaction_type: z.string().nullish(),
				transaction_token: z.string().nullish(),
				transaction_id: reference.nullish(),
				payment_transaction_id: reference.nullish(),
				original_transaction_id: reference.nullish(),
				apply_to: z.string().nullish(),
				amount: numeric.nullish(),
				memo: z.string().nullish(),
				authorization_code: z.string().nullish(),
				bill_to_street_address: z.string().nullish(),
				bill_to_postal_code: z.string().nullish(),
				bill_to_country: z.string().nullish(),
				reference_number: z.string().nullish(),
				is_resync_qbo: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				received_on: z.string().nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				customer: z.string().nullish(),
				type: z.string().nullish(),
				invoice_id: reference.nullish(),
				gateway_id: reference.nullish(),
				receipt_id: reference.nullish(),
			}),
		)
		.nullish(),
	invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				number: numeric.nullish(),
				currency: z.string().nullish(),
				po_number: z.string().nullish(),
				terms: z.string().nullish(),
				customer_message: z.string().nullish(),
				notes: z.string().nullish(),
				pay_online_url: z.string().nullish(),
				qbo_invoice_no: numeric.nullish(),
				qbo_sync_token: numeric.nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				total: numeric.nullish(),
				is_paid: z.boolean().nullish(),
				date: z.string().nullish(),
				mail_send_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer: z.string().nullish(),
				customer_contact: z.string().nullish(),
				payment_terms: z.string().nullish(),
				bill_to_customer_id: reference.nullish(),
				bill_to_customer_location_id: reference.nullish(),
				bill_to_customer_contact_id: reference.nullish(),
				bill_to_email_id: reference.nullish(),
				bill_to_phone_id: reference.nullish(),
			}),
		)
		.nullish(),
	signatures: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				file_name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	printable_work_order: z
		.array(
			z.looseObject({ name: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	visits: z
		.array(
			z.looseObject({
				notes_for_techs: z.string().nullish(),
				time_frame_promised_start: z.string().nullish(),
				time_frame_promised_end: z.string().nullish(),
				duration: numeric.nullish(),
				is_text_notified: z.boolean().nullish(),
				is_voice_notified: z.boolean().nullish(),
				start_date: z.string().nullish(),
				techs_assigned: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const jobCategoriesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const jobCategoriesGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const jobStatusesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			name: z.string().nullish(),
			is_custom: z.union([z.string(), z.boolean()]).nullish(),
			category: z.string().nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const jobStatusesGetOutput = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	is_custom: z.union([z.string(), z.boolean()]).nullish(),
	category: z.string().nullish(),
});
const estimatesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			number: z.string().nullish(),
			description: z.string().nullish(),
			tech_notes: z.string().nullish(),
			customer_payment_terms: z.string().nullish(),
			payment_status: z.string().nullish(),
			taxes_fees_total: numeric.nullish(),
			total: numeric.nullish(),
			due_total: numeric.nullish(),
			cost_total: numeric.nullish(),
			duration: numeric.nullish(),
			time_frame_promised_start: z.string().nullish(),
			time_frame_promised_end: z.string().nullish(),
			start_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			customer_id: reference.nullish(),
			customer_name: z.string().nullish(),
			parent_customer: z.string().nullish(),
			status: z.string().nullish(),
			sub_status: z.string().nullish(),
			contact_first_name: z.string().nullish(),
			contact_last_name: z.string().nullish(),
			street_1: z.string().nullish(),
			street_2: z.string().nullish(),
			city: z.string().nullish(),
			state_prov: z.string().nullish(),
			postal_code: z.string().nullish(),
			location_name: z.string().nullish(),
			is_gated: z.boolean().nullish(),
			gate_instructions: z.string().nullish(),
			category: z.string().nullish(),
			source: z.string().nullish(),
			payment_type: z.string().nullish(),
			project: z.string().nullish(),
			phase: z.string().nullish(),
			po_number: z.string().nullish(),
			contract: z.string().nullish(),
			note_to_customer: z.string().nullish(),
			opportunity_rating: numeric.nullish(),
			opportunity_owner: z.string().nullish(),
			agents: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					}),
				)
				.nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.json().nullish(),
						type: z.string().nullish(),
						group: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_required: z.boolean().nullish(),
					}),
				)
				.nullish(),
			pictures: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						file_location: z.string().nullish(),
						doc_type: z.string().nullish(),
						comment: z.string().nullish(),
						sort: numeric.nullish(),
						is_private: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer_doc_id: reference.nullish(),
					}),
				)
				.nullish(),
			documents: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						file_location: z.string().nullish(),
						doc_type: z.string().nullish(),
						comment: z.string().nullish(),
						sort: numeric.nullish(),
						is_private: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer_doc_id: reference.nullish(),
					}),
				)
				.nullish(),
			equipment: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						type: z.string().nullish(),
						make: z.string().nullish(),
						model: z.string().nullish(),
						sku: z.string().nullish(),
						serial_number: z.string().nullish(),
						location: z.string().nullish(),
						notes: z.string().nullish(),
						extended_warranty_provider: z.string().nullish(),
						is_extended_warranty: z.boolean().nullish(),
						extended_warranty_date: z.string().nullish(),
						warranty_date: z.string().nullish(),
						install_date: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						customer_id: reference.nullish(),
						customer: z.string().nullish(),
						customer_location: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									value: z.json().nullish(),
									type: z.string().nullish(),
									group: z.string().nullish(),
									created_at: z.string().nullish(),
									updated_at: z.string().nullish(),
									is_required: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			techs_assigned: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			tasks: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						description: z.string().nullish(),
						start_time: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						is_completed: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			notes: z
				.array(
					z.looseObject({
						notes: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			products: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
						multiplier: numeric.nullish(),
						rate: numeric.nullish(),
						total: numeric.nullish(),
						cost: numeric.nullish(),
						actual_cost: numeric.nullish(),
						item_index: numeric.nullish(),
						parent_index: numeric.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_show_rate_items: z.boolean().nullish(),
						tax: z.string().nullish(),
						product: z.string().nullish(),
						product_list_id: reference.nullish(),
						warehouse_id: reference.nullish(),
						pattern_row_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			services: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
						multiplier: numeric.nullish(),
						rate: numeric.nullish(),
						total: numeric.nullish(),
						cost: numeric.nullish(),
						actual_cost: numeric.nullish(),
						item_index: numeric.nullish(),
						parent_index: numeric.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						is_show_rate_items: z.boolean().nullish(),
						tax: z.string().nullish(),
						service: z.string().nullish(),
						service_list_id: reference.nullish(),
						service_rate_id: reference.nullish(),
						pattern_row_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			other_charges: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						rate: numeric.nullish(),
						total: numeric.nullish(),
						charge_index: numeric.nullish(),
						parent_index: numeric.nullish(),
						is_percentage: z.boolean().nullish(),
						is_discount: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						other_charge: z.string().nullish(),
						applies_to: z.string().nullish(),
						service_list_id: reference.nullish(),
						other_charge_id: reference.nullish(),
						pattern_row_id: reference.nullish(),
						qbo_class_id: reference.nullish(),
						qbd_class_id: reference.nullish(),
					}),
				)
				.nullish(),
			payments: z
				.array(
					z.looseObject({
						transaction_type: z.string().nullish(),
						transaction_token: z.string().nullish(),
						transaction_id: reference.nullish(),
						payment_transaction_id: reference.nullish(),
						original_transaction_id: reference.nullish(),
						apply_to: z.string().nullish(),
						amount: numeric.nullish(),
						memo: z.string().nullish(),
						authorization_code: z.string().nullish(),
						bill_to_street_address: z.string().nullish(),
						bill_to_postal_code: z.string().nullish(),
						bill_to_country: z.string().nullish(),
						reference_number: z.string().nullish(),
						is_resync_qbo: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						received_on: z.string().nullish(),
						qbo_synced_date: z.string().nullish(),
						qbo_id: reference.nullish(),
						qbd_id: reference.nullish(),
						customer: z.string().nullish(),
						type: z.string().nullish(),
						invoice_id: reference.nullish(),
						gateway_id: reference.nullish(),
						receipt_id: reference.nullish(),
					}),
				)
				.nullish(),
			signatures: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						file_name: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			printable_work_order: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			tags: z
				.array(
					z.looseObject({
						tag: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const estimatesGetOutput = z.looseObject({
	id: reference.nullish(),
	number: z.string().nullish(),
	description: z.string().nullish(),
	tech_notes: z.string().nullish(),
	customer_payment_terms: z.string().nullish(),
	payment_status: z.string().nullish(),
	taxes_fees_total: numeric.nullish(),
	total: numeric.nullish(),
	due_total: numeric.nullish(),
	cost_total: numeric.nullish(),
	duration: numeric.nullish(),
	time_frame_promised_start: z.string().nullish(),
	time_frame_promised_end: z.string().nullish(),
	start_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	customer_id: reference.nullish(),
	customer_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	status: z.string().nullish(),
	sub_status: z.string().nullish(),
	contact_first_name: z.string().nullish(),
	contact_last_name: z.string().nullish(),
	street_1: z.string().nullish(),
	street_2: z.string().nullish(),
	city: z.string().nullish(),
	state_prov: z.string().nullish(),
	postal_code: z.string().nullish(),
	location_name: z.string().nullish(),
	is_gated: z.boolean().nullish(),
	gate_instructions: z.string().nullish(),
	category: z.string().nullish(),
	source: z.string().nullish(),
	payment_type: z.string().nullish(),
	project: z.string().nullish(),
	phase: z.string().nullish(),
	po_number: z.string().nullish(),
	contract: z.string().nullish(),
	note_to_customer: z.string().nullish(),
	opportunity_rating: numeric.nullish(),
	opportunity_owner: z.string().nullish(),
	agents: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	documents: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	equipment: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				make: z.string().nullish(),
				model: z.string().nullish(),
				sku: z.string().nullish(),
				serial_number: z.string().nullish(),
				location: z.string().nullish(),
				notes: z.string().nullish(),
				extended_warranty_provider: z.string().nullish(),
				is_extended_warranty: z.boolean().nullish(),
				extended_warranty_date: z.string().nullish(),
				warranty_date: z.string().nullish(),
				install_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_id: reference.nullish(),
				customer: z.string().nullish(),
				customer_location: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.json().nullish(),
							type: z.string().nullish(),
							group: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_required: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	techs_assigned: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	tasks: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				start_time: z.string().nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				is_completed: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z
		.array(
			z.looseObject({
				notes: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	products: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				product: z.string().nullish(),
				product_list_id: reference.nullish(),
				warehouse_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	services: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				service: z.string().nullish(),
				service_list_id: reference.nullish(),
				service_rate_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	other_charges: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				charge_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				is_percentage: z.boolean().nullish(),
				is_discount: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				other_charge: z.string().nullish(),
				applies_to: z.string().nullish(),
				service_list_id: reference.nullish(),
				other_charge_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	payments: z
		.array(
			z.looseObject({
				transaction_type: z.string().nullish(),
				transaction_token: z.string().nullish(),
				transaction_id: reference.nullish(),
				payment_transaction_id: reference.nullish(),
				original_transaction_id: reference.nullish(),
				apply_to: z.string().nullish(),
				amount: numeric.nullish(),
				memo: z.string().nullish(),
				authorization_code: z.string().nullish(),
				bill_to_street_address: z.string().nullish(),
				bill_to_postal_code: z.string().nullish(),
				bill_to_country: z.string().nullish(),
				reference_number: z.string().nullish(),
				is_resync_qbo: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				received_on: z.string().nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				customer: z.string().nullish(),
				type: z.string().nullish(),
				invoice_id: reference.nullish(),
				gateway_id: reference.nullish(),
				receipt_id: reference.nullish(),
			}),
		)
		.nullish(),
	signatures: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				file_name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	printable_work_order: z
		.array(
			z.looseObject({ name: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	tags: z
		.array(
			z.looseObject({
				tag: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const estimatesCreateOutput = z.looseObject({
	id: reference.nullish(),
	number: z.string().nullish(),
	description: z.string().nullish(),
	tech_notes: z.string().nullish(),
	customer_payment_terms: z.string().nullish(),
	payment_status: z.string().nullish(),
	taxes_fees_total: numeric.nullish(),
	total: numeric.nullish(),
	due_total: numeric.nullish(),
	cost_total: numeric.nullish(),
	duration: numeric.nullish(),
	time_frame_promised_start: z.string().nullish(),
	time_frame_promised_end: z.string().nullish(),
	start_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	customer_id: reference.nullish(),
	customer_name: z.string().nullish(),
	parent_customer: z.string().nullish(),
	status: z.string().nullish(),
	sub_status: z.string().nullish(),
	contact_first_name: z.string().nullish(),
	contact_last_name: z.string().nullish(),
	street_1: z.string().nullish(),
	street_2: z.string().nullish(),
	city: z.string().nullish(),
	state_prov: z.string().nullish(),
	postal_code: z.string().nullish(),
	location_name: z.string().nullish(),
	is_gated: z.boolean().nullish(),
	gate_instructions: z.string().nullish(),
	category: z.string().nullish(),
	source: z.string().nullish(),
	payment_type: z.string().nullish(),
	project: z.string().nullish(),
	phase: z.string().nullish(),
	po_number: z.string().nullish(),
	contract: z.string().nullish(),
	note_to_customer: z.string().nullish(),
	opportunity_rating: numeric.nullish(),
	opportunity_owner: z.string().nullish(),
	agents: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_fields: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.json().nullish(),
				type: z.string().nullish(),
				group: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
		)
		.nullish(),
	pictures: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	documents: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				file_location: z.string().nullish(),
				doc_type: z.string().nullish(),
				comment: z.string().nullish(),
				sort: numeric.nullish(),
				is_private: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_doc_id: reference.nullish(),
			}),
		)
		.nullish(),
	equipment: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				type: z.string().nullish(),
				make: z.string().nullish(),
				model: z.string().nullish(),
				sku: z.string().nullish(),
				serial_number: z.string().nullish(),
				location: z.string().nullish(),
				notes: z.string().nullish(),
				extended_warranty_provider: z.string().nullish(),
				is_extended_warranty: z.boolean().nullish(),
				extended_warranty_date: z.string().nullish(),
				warranty_date: z.string().nullish(),
				install_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				customer_id: reference.nullish(),
				customer: z.string().nullish(),
				customer_location: z.string().nullish(),
				custom_fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							value: z.json().nullish(),
							type: z.string().nullish(),
							group: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							is_required: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	techs_assigned: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				status: z.string().nullish(),
			}),
		)
		.nullish(),
	tasks: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				description: z.string().nullish(),
				start_time: z.string().nullish(),
				start_date: z.string().nullish(),
				end_date: z.string().nullish(),
				is_completed: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	notes: z
		.array(
			z.looseObject({
				notes: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	products: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				product: z.string().nullish(),
				product_list_id: reference.nullish(),
				warehouse_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	services: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				multiplier: numeric.nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				cost: numeric.nullish(),
				actual_cost: numeric.nullish(),
				item_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				is_show_rate_items: z.boolean().nullish(),
				tax: z.string().nullish(),
				service: z.string().nullish(),
				service_list_id: reference.nullish(),
				service_rate_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	other_charges: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				rate: numeric.nullish(),
				total: numeric.nullish(),
				charge_index: numeric.nullish(),
				parent_index: numeric.nullish(),
				is_percentage: z.boolean().nullish(),
				is_discount: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				other_charge: z.string().nullish(),
				applies_to: z.string().nullish(),
				service_list_id: reference.nullish(),
				other_charge_id: reference.nullish(),
				pattern_row_id: reference.nullish(),
				qbo_class_id: reference.nullish(),
				qbd_class_id: reference.nullish(),
			}),
		)
		.nullish(),
	payments: z
		.array(
			z.looseObject({
				transaction_type: z.string().nullish(),
				transaction_token: z.string().nullish(),
				transaction_id: reference.nullish(),
				payment_transaction_id: reference.nullish(),
				original_transaction_id: reference.nullish(),
				apply_to: z.string().nullish(),
				amount: numeric.nullish(),
				memo: z.string().nullish(),
				authorization_code: z.string().nullish(),
				bill_to_street_address: z.string().nullish(),
				bill_to_postal_code: z.string().nullish(),
				bill_to_country: z.string().nullish(),
				reference_number: z.string().nullish(),
				is_resync_qbo: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				received_on: z.string().nullish(),
				qbo_synced_date: z.string().nullish(),
				qbo_id: reference.nullish(),
				qbd_id: reference.nullish(),
				customer: z.string().nullish(),
				type: z.string().nullish(),
				invoice_id: reference.nullish(),
				gateway_id: reference.nullish(),
				receipt_id: reference.nullish(),
			}),
		)
		.nullish(),
	signatures: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				file_name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	printable_work_order: z
		.array(
			z.looseObject({ name: z.string().nullish(), url: z.string().nullish() }),
		)
		.nullish(),
	tags: z
		.array(
			z.looseObject({
				tag: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const invoicesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			number: numeric.nullish(),
			currency: z.string().nullish(),
			po_number: z.string().nullish(),
			terms: z.string().nullish(),
			customer_message: z.string().nullish(),
			notes: z.string().nullish(),
			pay_online_url: z.string().nullish(),
			qbo_invoice_no: numeric.nullish(),
			qbo_sync_token: numeric.nullish(),
			qbo_synced_date: z.string().nullish(),
			qbo_id: reference.nullish(),
			qbd_id: reference.nullish(),
			total: numeric.nullish(),
			is_paid: z.boolean().nullish(),
			date: z.string().nullish(),
			mail_send_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			customer: z.string().nullish(),
			customer_contact: z.string().nullish(),
			payment_terms: z.string().nullish(),
			bill_to_customer_id: reference.nullish(),
			bill_to_customer_location_id: reference.nullish(),
			bill_to_customer_contact_id: reference.nullish(),
			bill_to_email_id: reference.nullish(),
			bill_to_phone_id: reference.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const invoicesGetOutput = z.looseObject({
	id: reference.nullish(),
	number: numeric.nullish(),
	currency: z.string().nullish(),
	po_number: z.string().nullish(),
	terms: z.string().nullish(),
	customer_message: z.string().nullish(),
	notes: z.string().nullish(),
	pay_online_url: z.string().nullish(),
	qbo_invoice_no: numeric.nullish(),
	qbo_sync_token: numeric.nullish(),
	qbo_synced_date: z.string().nullish(),
	qbo_id: reference.nullish(),
	qbd_id: reference.nullish(),
	total: numeric.nullish(),
	is_paid: z.boolean().nullish(),
	date: z.string().nullish(),
	mail_send_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	customer: z.string().nullish(),
	customer_contact: z.string().nullish(),
	payment_terms: z.string().nullish(),
	bill_to_customer_id: reference.nullish(),
	bill_to_customer_location_id: reference.nullish(),
	bill_to_customer_contact_id: reference.nullish(),
	bill_to_email_id: reference.nullish(),
	bill_to_phone_id: reference.nullish(),
});
const invoicesRevealPayUrlOutput = z.looseObject({
	id: reference.nullish(),
	number: numeric.nullish(),
	currency: z.string().nullish(),
	po_number: z.string().nullish(),
	terms: z.string().nullish(),
	customer_message: z.string().nullish(),
	notes: z.string().nullish(),
	pay_online_url: z.string().nullish(),
	qbo_invoice_no: numeric.nullish(),
	qbo_sync_token: numeric.nullish(),
	qbo_synced_date: z.string().nullish(),
	qbo_id: reference.nullish(),
	qbd_id: reference.nullish(),
	total: numeric.nullish(),
	is_paid: z.boolean().nullish(),
	date: z.string().nullish(),
	mail_send_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	customer: z.string().nullish(),
	customer_contact: z.string().nullish(),
	payment_terms: z.string().nullish(),
	bill_to_customer_id: reference.nullish(),
	bill_to_customer_location_id: reference.nullish(),
	bill_to_customer_contact_id: reference.nullish(),
	bill_to_email_id: reference.nullish(),
	bill_to_phone_id: reference.nullish(),
});
const paymentTypesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			code: z.string().nullish(),
			short_name: z.string().nullish(),
			type: z.string().nullish(),
			is_custom: z.boolean().nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const paymentTypesGetOutput = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	short_name: z.string().nullish(),
	type: z.string().nullish(),
	is_custom: z.boolean().nullish(),
});
const sourcesListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			short_name: z.string().nullish(),
			long_name: z.string().nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const sourcesGetOutput = z.looseObject({
	id: reference.nullish(),
	short_name: z.string().nullish(),
	long_name: z.string().nullish(),
});
const techsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			nickname_on_workorder: z.string().nullish(),
			nickname_on_dispatch: z.string().nullish(),
			color_code: z.string().nullish(),
			email: z.string().nullish(),
			phone_1: z.string().nullish(),
			phone_2: z.string().nullish(),
			gender: z.string().nullish(),
			department: z.string().nullish(),
			title: z.string().nullish(),
			bio: z.string().nullish(),
			is_phone_1_mobile: z.boolean().nullish(),
			is_phone_1_visible_to_client: z.boolean().nullish(),
			is_phone_2_mobile: z.boolean().nullish(),
			is_phone_2_visible_to_client: z.boolean().nullish(),
			is_sales_rep: z.boolean().nullish(),
			is_field_worker: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const techsGetOutput = z.looseObject({
	id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	nickname_on_workorder: z.string().nullish(),
	nickname_on_dispatch: z.string().nullish(),
	color_code: z.string().nullish(),
	email: z.string().nullish(),
	phone_1: z.string().nullish(),
	phone_2: z.string().nullish(),
	gender: z.string().nullish(),
	department: z.string().nullish(),
	title: z.string().nullish(),
	bio: z.string().nullish(),
	is_phone_1_mobile: z.boolean().nullish(),
	is_phone_1_visible_to_client: z.boolean().nullish(),
	is_phone_2_mobile: z.boolean().nullish(),
	is_phone_2_visible_to_client: z.boolean().nullish(),
	is_sales_rep: z.boolean().nullish(),
	is_field_worker: z.boolean().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const techsListDepartmentsOutput = z.looseObject({
	items: z.array(z.string()),
});
const crewsListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			techs: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						nickname_on_workorder: z.string().nullish(),
						nickname_on_dispatch: z.string().nullish(),
						color_code: z.string().nullish(),
						email: z.string().nullish(),
						phone_1: z.string().nullish(),
						phone_2: z.string().nullish(),
						gender: z.string().nullish(),
						department: z.string().nullish(),
						title: z.string().nullish(),
						bio: z.string().nullish(),
						is_phone_1_mobile: z.boolean().nullish(),
						is_phone_1_visible_to_client: z.boolean().nullish(),
						is_phone_2_mobile: z.boolean().nullish(),
						is_phone_2_visible_to_client: z.boolean().nullish(),
						is_sales_rep: z.boolean().nullish(),
						is_field_worker: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const crewsGetOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	techs: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				nickname_on_workorder: z.string().nullish(),
				nickname_on_dispatch: z.string().nullish(),
				color_code: z.string().nullish(),
				email: z.string().nullish(),
				phone_1: z.string().nullish(),
				phone_2: z.string().nullish(),
				gender: z.string().nullish(),
				department: z.string().nullish(),
				title: z.string().nullish(),
				bio: z.string().nullish(),
				is_phone_1_mobile: z.boolean().nullish(),
				is_phone_1_visible_to_client: z.boolean().nullish(),
				is_phone_2_mobile: z.boolean().nullish(),
				is_phone_2_visible_to_client: z.boolean().nullish(),
				is_sales_rep: z.boolean().nullish(),
				is_field_worker: z.boolean().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
});
const calendarTasksListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			id: reference.nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			is_public: z.boolean().nullish(),
			is_completed: z.boolean().nullish(),
			is_time_off: z.boolean().nullish(),
			time_off_type: z.string().nullish(),
			is_no_specific_start_time: z.boolean().nullish(),
			repeat_id: reference.nullish(),
			users_id: z.array(reference).nullish(),
			customers_id: z.array(reference).nullish(),
			jobs_id: z.array(reference).nullish(),
			estimates_id: z.array(reference).nullish(),
			repeat: z
				.looseObject({
					id: reference.nullish(),
					repeat_type: z.string().nullish(),
					repeat_frequency: numeric.nullish(),
					repeat_weekly_days: z.array(z.string()).nullish(),
					repeat_monthly_type: z.string().nullish(),
					stop_repeat_type: z.string().nullish(),
					stop_repeat_on_occurrence: numeric.nullish(),
					stop_repeat_on_date: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
		})
		.nullish(),
});
const calendarTasksGetOutput = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	start_time: z.string().nullish(),
	end_time: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	is_public: z.boolean().nullish(),
	is_completed: z.boolean().nullish(),
	is_time_off: z.boolean().nullish(),
	time_off_type: z.string().nullish(),
	is_no_specific_start_time: z.boolean().nullish(),
	repeat_id: reference.nullish(),
	users_id: z.array(reference).nullish(),
	customers_id: z.array(reference).nullish(),
	jobs_id: z.array(reference).nullish(),
	estimates_id: z.array(reference).nullish(),
	repeat: z
		.looseObject({
			id: reference.nullish(),
			repeat_type: z.string().nullish(),
			repeat_frequency: numeric.nullish(),
			repeat_weekly_days: z.array(z.string()).nullish(),
			repeat_monthly_type: z.string().nullish(),
			stop_repeat_type: z.string().nullish(),
			stop_repeat_on_occurrence: numeric.nullish(),
			stop_repeat_on_date: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
		})
		.nullish(),
});
const availabilityListOutput = z.looseObject({
	items: z.array(
		z.looseObject({
			date: z.string().nullish(),
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
			duration_minutes: numeric.nullish(),
			crew: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			techs: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						department: z.string().nullish(),
						experience_level: numeric.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	_meta: z
		.looseObject({
			totalCount: numeric.nullish(),
			pageCount: numeric.nullish(),
			currentPage: numeric.nullish(),
			perPage: numeric.nullish(),
			timezone: z.string().nullish(),
			filters_applied: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
});
export const servicefusionEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'customers.list': typeof customersListOutput;
	'customers.get': typeof customersGetOutput;
	'customers.create': typeof customersCreateOutput;
	'equipment.list': typeof equipmentListOutput;
	'equipment.get': typeof equipmentGetOutput;
	'jobs.list': typeof jobsListOutput;
	'jobs.get': typeof jobsGetOutput;
	'jobs.revealWorkOrderUrls': typeof jobsRevealWorkOrderUrlsOutput;
	'jobs.create': typeof jobsCreateOutput;
	'jobCategories.list': typeof jobCategoriesListOutput;
	'jobCategories.get': typeof jobCategoriesGetOutput;
	'jobStatuses.list': typeof jobStatusesListOutput;
	'jobStatuses.get': typeof jobStatusesGetOutput;
	'estimates.list': typeof estimatesListOutput;
	'estimates.get': typeof estimatesGetOutput;
	'estimates.create': typeof estimatesCreateOutput;
	'invoices.list': typeof invoicesListOutput;
	'invoices.get': typeof invoicesGetOutput;
	'invoices.revealPayUrl': typeof invoicesRevealPayUrlOutput;
	'paymentTypes.list': typeof paymentTypesListOutput;
	'paymentTypes.get': typeof paymentTypesGetOutput;
	'sources.list': typeof sourcesListOutput;
	'sources.get': typeof sourcesGetOutput;
	'techs.list': typeof techsListOutput;
	'techs.get': typeof techsGetOutput;
	'techs.listDepartments': typeof techsListDepartmentsOutput;
	'crews.list': typeof crewsListOutput;
	'crews.get': typeof crewsGetOutput;
	'calendarTasks.list': typeof calendarTasksListOutput;
	'calendarTasks.get': typeof calendarTasksGetOutput;
	'availability.list': typeof availabilityListOutput;
} = {
	'account.get': accountGetOutput,
	'customers.list': customersListOutput,
	'customers.get': customersGetOutput,
	'customers.create': customersCreateOutput,
	'equipment.list': equipmentListOutput,
	'equipment.get': equipmentGetOutput,
	'jobs.list': jobsListOutput,
	'jobs.get': jobsGetOutput,
	'jobs.revealWorkOrderUrls': jobsRevealWorkOrderUrlsOutput,
	'jobs.create': jobsCreateOutput,
	'jobCategories.list': jobCategoriesListOutput,
	'jobCategories.get': jobCategoriesGetOutput,
	'jobStatuses.list': jobStatusesListOutput,
	'jobStatuses.get': jobStatusesGetOutput,
	'estimates.list': estimatesListOutput,
	'estimates.get': estimatesGetOutput,
	'estimates.create': estimatesCreateOutput,
	'invoices.list': invoicesListOutput,
	'invoices.get': invoicesGetOutput,
	'invoices.revealPayUrl': invoicesRevealPayUrlOutput,
	'paymentTypes.list': paymentTypesListOutput,
	'paymentTypes.get': paymentTypesGetOutput,
	'sources.list': sourcesListOutput,
	'sources.get': sourcesGetOutput,
	'techs.list': techsListOutput,
	'techs.get': techsGetOutput,
	'techs.listDepartments': techsListDepartmentsOutput,
	'crews.list': crewsListOutput,
	'crews.get': crewsGetOutput,
	'calendarTasks.list': calendarTasksListOutput,
	'calendarTasks.get': calendarTasksGetOutput,
	'availability.list': availabilityListOutput,
};
