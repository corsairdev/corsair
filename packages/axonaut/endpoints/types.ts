import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
// An ID in a reply can be empty.
const replyId = z.union([z.string(), z.number()]);
const real = (y: string, m: string, d: string) =>
	new Date(y + '-' + m + '-' + d + 'T00:00:00Z').toJSON()?.slice(0, 10) ===
	y + '-' + m + '-' + d;
const wrong = 'Not a date on the calendar';
// Axonaut wants a time and a time zone in new records.
const stamp = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)$/,
		'Use a date, time and time zone, such as 2026-05-28T18:05:35+02:00',
	)
	.refine(
		(v) =>
			real(v.slice(0, 4), v.slice(5, 7), v.slice(8, 10)) &&
			!Number.isNaN(Date.parse(v)),
		wrong,
	);
const isoDay = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/, 'Use YYYY-MM-DD')
	.refine((v) => real(v.slice(0, 4), v.slice(5, 7), v.slice(8)), wrong);
const frDay = z
	.string()
	.regex(/^\d\d\/\d\d\/\d{4}$/, 'Use DD/MM/YYYY')
	.refine((v) => real(v.slice(6), v.slice(3, 5), v.slice(0, 2)), wrong);
const frTime = z
	.string()
	.regex(
		/^\d\d\/\d\d\/\d{4} ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/,
		'Use DD/MM/YYYY HH:MM:SS',
	)
	.refine((v) => real(v.slice(6, 10), v.slice(3, 5), v.slice(0, 2)), wrong);
// The account names these fields, and their values can be text, numbers or lists.
const customFields = z
	.record(z.string().min(1), z.json())
	.describe(
		'Names exactly as customFields.list returns them, with their values.',
	);
const orderFields = customFields.describe(
	'Names exactly as customFields.list returns them, with their values. A name that does not exist makes a new field for the whole account.',
);
export const axonautEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'companies.list': z.strictObject({
		search: z
			.string()
			.optional()
			.describe(
				'Filters Companies whose name contains the specified character string',
			),
		internal_id: identifier
			.optional()
			.describe(
				'Search for the Company whose internal id is the specified character string',
			),
		type: z
			.enum(['customer', 'prospect', 'supplier', 'all'])
			.optional()
			.describe('Filters the Company type'),
		siret: z
			.string()
			.optional()
			.describe('Filters the SIRET identifier of the Company'),
		address_city: z
			.string()
			.optional()
			.describe('Filters the city of the Company'),
		address_zipcode: z
			.string()
			.optional()
			.describe('Filters the zip code of the Company'),
		is_prospect: z
			.boolean()
			.optional()
			.describe('Filters all prospects (true or false)'),
		is_customer: z
			.boolean()
			.optional()
			.describe('Filters all customers (true or false)'),
		is_supplier: z
			.boolean()
			.optional()
			.describe('Filters all suppliers (true or false)'),
		is_disabled: z
			.boolean()
			.optional()
			.describe(
				'Filters disabled (archived) companies. Defaults to false (only active companies)',
			),
		custom_fields: customFields
			.optional()
			.describe(
				'Filter by custom fields. Key: custom field name exactly as returned in "custom_fields" (case and accents included). Value: exact value (multiple choice field: contains the value). Example: custom_fields[field_name]=value',
			),
		sort: z
			.enum(['id', 'name', 'address_city'])
			.optional()
			.describe('Order of the returned data'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'companies.get': z.strictObject({ companyId: segment }),
	'companies.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			address_contact_name: z.string().optional(),
			address_street: z.string().optional(),
			address_zip_code: z.union([z.string(), z.number()]).optional(),
			address_city: z.string().optional(),
			address_country: z.string().optional(),
			is_prospect: z.boolean().optional(),
			is_customer: z.boolean().optional(),
			isB2C: z.boolean().optional(),
			employees: z
				.array(
					z.strictObject({
						firstname: z.string().optional(),
						lastname: z.string().optional(),
						email: z.string().optional(),
						phoneNumber: z.string().optional(),
						cellphoneNumber: z.string().optional(),
						job: z.string().optional(),
						custom_fields: customFields.optional(),
					}),
				)
				.optional(),
			currency: z.string().optional(),
			language: z.string().optional(),
			thirdparty_code: z.union([z.string(), z.number()]).optional(),
			intracommunity_number: z.string().optional(),
			siret: z.union([z.string(), z.number()]).optional(),
			comments: z.string().optional(),
			custom_fields: customFields.optional(),
			categories: z.array(z.string()).optional(),
			internal_id: identifier.optional(),
			business_manager: z.string().optional(),
		}),
	}),
	'companies.update': z.strictObject({
		companyId: segment,
		body: z
			.strictObject({
				language: z.string().optional(),
				comments: z.string().optional(),
				custom_fields: customFields.optional(),
				categories: z
					.array(z.string())
					.optional()
					.describe(
						'Category names. Unknown names are created. By default they are added to the existing categories of the company (see categories_mode).',
					),
				internal_id: identifier.optional(),
				business_manager: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'companies.updateBilling': z.strictObject({
		companyId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				address_contact_name: z.string().optional(),
				address_street: z.string().optional(),
				address_zip_code: z.union([z.string(), z.number()]).optional(),
				address_city: z.string().optional(),
				address_country: z.string().optional(),
				currency: z.string().optional(),
				thirdparty_code: z.union([z.string(), z.number()]).optional(),
				intracommunity_number: z.string().optional(),
				iban: z.string().optional(),
				bic: z.string().optional(),
				siret: z.union([z.string(), z.number()]).optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'companies.replaceCategories': z.strictObject({
		companyId: segment,
		body: z.strictObject({ categories: z.array(z.string().min(1)) }),
	}),
	'companies.remove': z.strictObject({ companyId: segment }),
	'companies.getMandateLink': z.strictObject({ companyId: segment }),
	'companies.listMandates': z.strictObject({ companyId: segment }),
	'companyCategories.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'companyCategories.create': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'addresses.list': z.strictObject({
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'addresses.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			company_id: identifier.optional().describe('use existing company id'),
			contact_name: z.string().optional(),
			company_name: z.string().optional(),
			address_street: z.string().optional(),
			address_zip_code: z.union([z.string(), z.number()]).optional(),
			address_city: z.string().optional(),
			address_country: z.string().optional(),
			is_for_invoice: z.boolean().optional(),
			is_for_delivery: z.boolean().optional(),
			is_for_quotation: z.boolean().optional(),
		}),
	}),
	'addresses.update': z.strictObject({
		addressId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				contact_name: z.string().optional(),
				company_name: z.string().optional(),
				address_street: z.string().optional(),
				address_zip_code: z.union([z.string(), z.number()]).optional(),
				address_city: z.string().optional(),
				address_country: z.string().optional(),
				is_for_invoice: z.boolean().optional(),
				is_for_delivery: z.boolean().optional(),
				is_for_quotation: z.boolean().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'addresses.remove': z.strictObject({ addressId: segment }),
	'contacts.list': z.strictObject({
		email: z.string().optional().describe('Filters the email of the Employee'),
		firstname: z
			.string()
			.optional()
			.describe('Filters the firstname of the Employee'),
		lastname: z
			.string()
			.optional()
			.describe('Filters the lastname of the Employee'),
		phone: z
			.string()
			.optional()
			.describe(
				'Filters the phone/cellphone of the Employee containing the given character string',
			),
		custom_fields: customFields
			.optional()
			.describe(
				'Filter by custom fields. Key: custom field name exactly as returned in "custom_fields" (case and accents included). Value: exact value (multiple choice field: contains the value). Example: custom_fields[field_name]=value',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'contacts.listByCompany': z.strictObject({
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'contacts.get': z.strictObject({ employeeId: segment }),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			company_id: identifier.optional(),
			gender: z
				.union([z.literal(1), z.literal(2)])
				.optional()
				.describe('1 for Men 2 for Women'),
			firstname: z.string().optional(),
			lastname: z.string().optional(),
			email: z.string().optional(),
			phone_number: z.string().optional(),
			cellphone_number: z.string().optional(),
			custom_fields: customFields.optional(),
		}),
	}),
	'contacts.update': z.strictObject({
		employeeId: segment,
		body: z
			.strictObject({
				gender: z
					.union([z.literal(1), z.literal(2)])
					.optional()
					.describe('1 for Men 2 for Women'),
				firstname: z.string().optional(),
				lastname: z.string().optional(),
				phone_number: z.string().optional(),
				cellphone_number: z.string().optional(),
				custom_fields: customFields.optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'contacts.setEmail': z.strictObject({
		employeeId: segment,
		body: z.strictObject({ email: z.string().min(1) }),
	}),
	'contacts.setBillingContact': z.strictObject({
		employeeId: segment,
		body: z.strictObject({ is_billing_contact: z.boolean() }),
	}),
	'contacts.remove': z.strictObject({ employeeId: segment }),
	'suppliers.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'suppliers.get': z.strictObject({ supplierId: segment }),
	'suppliers.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			address_contact_name: z.string().optional(),
			address_street: z.string().optional(),
			address_zip_code: z.union([z.string(), z.number()]).optional(),
			address_city: z.string().optional(),
			address_country: z.string().optional(),
			intracommunity_number: z.string().optional(),
			siret: z.union([z.string(), z.number()]).optional(),
			comments: z.string().optional(),
			custom_fields: customFields.optional(),
			categories: z.array(z.string()).optional(),
		}),
	}),
	'documents.list': z.strictObject({
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'documents.get': z.strictObject({ documentId: segment }),
	'documents.download': z.strictObject({ documentId: segment }),
	'documents.create': z.strictObject({
		body: z.strictObject({
			company_id: identifier,
			name: z.string(),
			external_url: z.string(),
		}),
	}),
	'documents.update': z.strictObject({
		documentId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				external_url: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'bankTransactions.list': z.strictObject({
		created_before: frDay
			.optional()
			.describe(
				"Transactions' creation date prior to the given date (format DD/MM/YYYY)",
			),
		created_after: frDay
			.optional()
			.describe(
				"Transactions' creation date after the given date (format DD/MM/YYYY)",
			),
		operation_date_before: frDay
			.optional()
			.describe(
				"Transactions' operation date prior to the given date (format DD/MM/YYYY)",
			),
		operation_date_after: frDay
			.optional()
			.describe(
				"Transactions' operation date after the given date (format DD/MM/YYYY)",
			),
		processed_before: frDay
			.optional()
			.describe(
				"Transactions' processed date before the given date (format DD/MM/YYYY)",
			),
		processed_after: frDay
			.optional()
			.describe(
				"Transactions' processed date after the given date (format DD/MM/YYYY)",
			),
		bank_account_id: identifier
			.optional()
			.describe('Filter by bank account ID'),
		is_processed: z
			.boolean()
			.optional()
			.describe(
				'Filters all processed or unprocessed transactions (true or false)',
			),
		include_hidden: z
			.boolean()
			.optional()
			.describe(
				'Also returns transactions of hidden or deleted bank accounts, excluded by default (true or false)',
			),
	}),
	'bankAccounts.list': z.strictObject({}),
	'quotes.list': z.strictObject({
		sort: z
			.enum(['id', 'updatetime'])
			.optional()
			.describe('Order of the returned data'),
		status: z
			.enum(['accepted', 'refused', 'pending', 'all'])
			.optional()
			.describe('Filters the Quotations status'),
		company_id: identifier
			.optional()
			.describe('Filters the Quotations by Company id'),
		search: z
			.string()
			.optional()
			.describe(
				'Partial, case-insensitive match on the Quotation number or title',
			),
		date_before: isoDay
			.optional()
			.describe(
				'Quotation date on or before the given date (format YYYY-MM-DD). An invalid date returns a 400 error.',
			),
		date_after: isoDay
			.optional()
			.describe(
				'Quotation date on or after the given date (format YYYY-MM-DD). An invalid date returns a 400 error.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'quotes.listByCompany': z.strictObject({
		sort: z
			.enum(['id', 'updatetime'])
			.optional()
			.describe('Order of the returned data'),
		status: z
			.enum(['accepted', 'refused', 'pending', 'all'])
			.optional()
			.describe('Filters the Quotations status'),
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'quotes.get': z.strictObject({ quotationId: segment }),
	'quotes.create': z.strictObject({
		body: z.strictObject({
			company_id: identifier.nullable(),
			company_address_id: identifier.nullable().optional(),
			business_manager: z.string().nullable().optional(),
			project_id: identifier.nullable().optional(),
			opportunity_id: identifier.nullable().optional(),
			theme_id: identifier.nullable().optional(),
			comments: z.string().nullable().optional(),
			mandatory_mentions: z.string().nullable().optional(),
			payment_terms: z.string().nullable().optional(),
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			expiry_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			global_discount_amount: z.number().nullable().optional(),
			global_discount_unit_is_percent: z.boolean().nullable().optional(),
			global_discount_comments: z.string().nullable().optional(),
			deposit_percent: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"Deposit percentage requested on order (0 to 100). Overrides the theme's deposit, 0 removes it. Empty or missing = theme's deposit.",
				),
			products: z
				.array(
					z.strictObject({
						id: identifier.nullable().optional(),
						internal_id: identifier.nullable().optional(),
						product_code: z.string().nullable().optional(),
						name: z.string().nullable().optional(),
						price: z.number().nullable().optional(),
						tax_rate: z
							.number()
							.nullable()
							.optional()
							.describe(
								'Tax rate value. When several tax rates share this value, use tax_rate_ids',
							),
						tax_rate_ids: z
							.array(z.number().int())
							.nullable()
							.optional()
							.describe(
								'Ids of active sales tax rates of the account (taxRates.list), several for cumulative taxes. Has priority over tax_rate',
							),
						quantity: z.number().nullable().optional(),
						unit: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						unit_job_costing: z.number().nullable().optional(),
						chapter: z.string().nullable().optional(),
						discount_percent: z.number().nullable().optional(),
						discount_flat: z.number().nullable().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'quotes.update': z.strictObject({
		quotationId: segment,
		body: z
			.strictObject({
				company_address_id: identifier.nullable().optional(),
				business_manager: z.string().nullable().optional(),
				project_id: identifier.nullable().optional(),
				opportunity_id: identifier.nullable().optional(),
				theme_id: identifier.nullable().optional(),
				online_payment: z.boolean().nullable().optional(),
				comments: z.string().nullable().optional(),
				mandatory_mentions: z
					.string()
					.nullable()
					.optional()
					.describe('Empty or null brings back the text of the theme.'),
				payment_terms: z
					.string()
					.nullable()
					.optional()
					.describe('Empty or null brings back the text of the theme.'),
				date: z
					.union([stamp, isoDay])
					.optional()
					.describe('Day such as 2026-12-31, or a time with its zone.'),
				expiry_date: z
					.union([stamp, isoDay])
					.optional()
					.describe('Day such as 2026-12-31, or a time with its zone.'),
				global_discount_amount: z.number().nullable().optional(),
				global_discount_unit_is_percent: z.boolean().nullable().optional(),
				global_discount_comments: z.string().nullable().optional(),
				deposit_percent: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Deposit percentage requested on order (0 to 100), 0 removes it. Empty or missing = unchanged.',
					),
				transfer_payment: z.boolean().nullable().optional(),
				products: z
					.array(
						z.strictObject({
							id: identifier.nullable().optional(),
							internal_id: identifier.nullable().optional(),
							product_code: z.string().nullable().optional(),
							name: z.string().nullable().optional(),
							price: z.number().nullable().optional(),
							tax_rate: z
								.number()
								.nullable()
								.optional()
								.describe(
									'Tax rate value. When several tax rates share this value, use tax_rate_ids',
								),
							tax_rate_ids: z
								.array(z.number().int())
								.nullable()
								.optional()
								.describe(
									'Ids of active sales tax rates of the account (taxRates.list), several for cumulative taxes. Has priority over tax_rate',
								),
							quantity: z.number().nullable().optional(),
							unit: z.string().nullable().optional(),
							description: z.string().nullable().optional(),
							unit_job_costing: z.number().nullable().optional(),
							chapter: z.string().nullable().optional(),
							discount_percent: z.number().nullable().optional(),
							discount_flat: z.number().nullable().optional(),
						}),
					)
					.optional()
					.describe(
						'Replaces all the lines and chapters of the quotation (same format as POST).',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'quotes.accept': z.strictObject({ quotationId: segment }),
	'quotes.refuse': z.strictObject({ quotationId: segment }),
	'orders.list': z.strictObject({
		id: identifier
			.optional()
			.describe('A list of comma-separated contract IDs'),
		updated_before: frDay
			.optional()
			.describe('Order update date after the given date (format DD/MM/YYYY)'),
		updated_after: frDay
			.optional()
			.describe(
				'Order update date prior to the given date (format DD/MM/YYYY)',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'orders.listByCompany': z.strictObject({
		updated_before: frDay
			.optional()
			.describe('Order update date after the given date (format DD/MM/YYYY)'),
		updated_after: frDay
			.optional()
			.describe(
				'Order update date prior to the given date (format DD/MM/YYYY)',
			),
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'orders.get': z.strictObject({ contractId: segment }),
	'orders.create': z.strictObject({
		body: z.strictObject({
			company_id: identifier.nullable(),
			name: z.string().optional(),
			start_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			end_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			expected_delivery_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			actual_delivery_date: z
				.union([stamp, isoDay])
				.nullable()
				.optional()
				.describe('Day such as 2026-12-31, or a time with its zone.'),
			comments: z.string().optional(),
			project_id: identifier
				.optional()
				.describe(
					'Project to link the order to. The project must have no company or the same company as the order.',
				),
			user_id: identifier
				.optional()
				.describe(
					'If user_id is not provided, the account manager of the company is used',
				),
			theme_id: identifier
				.optional()
				.describe(
					'Theme used for the invoices of this order (see themes.list)',
				),
			invoice_address_id: identifier
				.optional()
				.describe(
					'Invoice address (address of the company or shared address of the account). Default as in Axonaut.',
				),
			delivery_address_id: identifier
				.optional()
				.describe(
					'Delivery address (address of the company or shared address of the account). Default as in Axonaut.',
				),
			reference: z.string().optional(),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						internal_id: identifier.optional(),
						name: z.string().optional(),
						price: z.number().optional(),
						tax_rate: z.number().optional(),
						quantity: z.number().optional(),
						description: z.string().optional(),
						chapter: z.string().optional(),
						discount_percent: z.number().optional(),
						discount_flat: z.number().optional(),
					}),
				)
				.optional(),
			custom_fields: orderFields.optional(),
		}),
	}),
	'orders.createRecurring': z.strictObject({
		body: z.strictObject({
			company_id: identifier.nullable(),
			name: z.string().optional(),
			start_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			end_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			expected_delivery_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			actual_delivery_date: z
				.union([stamp, isoDay])
				.nullable()
				.optional()
				.describe('Day such as 2026-12-31, or a time with its zone.'),
			first_invoice_planned_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			comments: z.string().optional(),
			project_id: identifier
				.optional()
				.describe(
					'Project to link the order to. The project must have no company or the same company as the order.',
				),
			user_id: identifier
				.optional()
				.describe(
					'If user_id is not provided, the account manager of the company is used',
				),
			generate_and_send_recurring_invoices: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.describe(
					'0 Do not generate and send invoices 1 Generate and sending 2 Generate without sending',
				),
			invoice_frequency_in_months: z.number().int().optional(),
			preauthorized_debit: z
				.boolean()
				.optional()
				.describe(
					'Recurring invoices of this order are paid by direct debit (Axonaut Pro Account or GoCardless) when the customer has an active mandate. If not sent, enabled when the first theme of the account allows direct debit (as in Axonaut).',
				),
			theme_id: identifier
				.optional()
				.describe(
					'Theme used for the invoices of this order (see themes.list)',
				),
			invoice_address_id: identifier
				.optional()
				.describe(
					'Invoice address (address of the company or shared address of the account). Default as in Axonaut.',
				),
			delivery_address_id: identifier
				.optional()
				.describe(
					'Delivery address (address of the company or shared address of the account). Default as in Axonaut.',
				),
			reference: z.string().optional(),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						internal_id: identifier.optional(),
						name: z.string().optional(),
						price: z.number().optional(),
						tax_rate: z.number().optional(),
						quantity: z.number().optional(),
						description: z.string().optional(),
						chapter: z.string().optional(),
						discount_percent: z.number().optional(),
						discount_flat: z.number().optional(),
					}),
				)
				.optional(),
			custom_fields: orderFields.optional(),
		}),
	}),
	'orders.update': z.strictObject({
		contractId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				expected_delivery_date: stamp
					.optional()
					.describe(
						'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
					),
				actual_delivery_date: z
					.union([stamp, isoDay])
					.nullable()
					.optional()
					.describe(
						'Day such as 2026-12-31, or a time with its zone. null means not delivered.',
					),
				comments: z.string().optional(),
				project_id: identifier
					.nullable()
					.optional()
					.describe(
						'Project to link the order to (no company or same company as the order). Send null or 0 to unlink the project. If not sent, the project is unchanged.',
					),
				custom_fields: orderFields.optional(),
				reference: z.string().nullable().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'orders.updateBilling': z.strictObject({
		contractId: segment,
		body: z
			.strictObject({
				start_date: stamp
					.optional()
					.describe(
						'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
					),
				end_date: stamp
					.nullable()
					.optional()
					.describe(
						'Send null to clear the end date. Must be after start_date.',
					),
				user_id: identifier
					.optional()
					.describe(
						'Sales representative (active user of the account). If not sent, unchanged.',
					),
				preauthorized_debit: z
					.boolean()
					.optional()
					.describe(
						'Recurring invoices of this order are paid by direct debit (Axonaut Pro Account or GoCardless) when the customer has an active mandate. If not sent, unchanged.',
					),
				theme_id: identifier
					.optional()
					.describe(
						'Theme used for the invoices of this order (see themes.list). If not sent, unchanged.',
					),
				invoice_address_id: identifier
					.optional()
					.describe(
						'Invoice address (address of the company or shared address of the account). If not sent, unchanged.',
					),
				delivery_address_id: identifier
					.optional()
					.describe(
						'Delivery address (address of the company or shared address of the account). If not sent, unchanged.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'orders.remove': z.strictObject({ contractId: segment }),
	'orderForecasts.list': z.strictObject({ contractId: segment }),
	'orderForecasts.get': z.strictObject({
		contractId: segment,
		forecastId: segment,
	}),
	'orderForecasts.create': z.strictObject({
		contractId: segment,
		body: z.strictObject({
			title: z.string().optional().describe('Default to the name of the order'),
			first_invoice_planned_date: stamp.describe(
				'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
			),
			first_invoice_planned_date_ts: z
				.number()
				.int()
				.optional()
				.describe(
					'The same moment as Unix time in seconds. Send first_invoice_planned_date too, because Axonaut lists it as required.',
				),
			end_date: stamp
				.nullable()
				.optional()
				.describe('Recurring forecasts only. Send null to clear.'),
			invoice_frequency_in_months: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('null = one-off invoice'),
			generate_and_send_recurring_invoices: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.describe(
					'0 Do not generate and send invoices 1 Generate and send automatically 2 Generate without sending',
				),
			products: z
				.array(
					z.strictObject({
						id: identifier
							.optional()
							.describe(
								'Product of the account (or internal_id, or product_code)',
							),
						internal_id: identifier.optional(),
						product_code: z.string().optional(),
						name: z
							.string()
							.optional()
							.describe(
								'Line name. With no product reference, a new product is created with this name.',
							),
						description: z.string().optional(),
						price: z
							.number()
							.optional()
							.describe('Unit price excl. tax (or price_with_tax)'),
						price_with_tax: z.number().optional(),
						quantity: z.number().optional(),
						tax_rate: z
							.number()
							.optional()
							.describe('Tax rate value (or tax_rate_ids)'),
						tax_rate_ids: z.array(z.number().int()).optional(),
						discount_percent: z.number().optional(),
						discount_flat: z
							.number()
							.optional()
							.describe(
								'Expressed like the price (excl. tax with price, incl. tax with price_with_tax)',
							),
						unit_job_costing: z.number().optional(),
						chapter: z
							.string()
							.optional()
							.describe('Title of the chapter of the line'),
					}),
				)
				.optional(),
			chapters: z
				.array(
					z.strictObject({
						title: z.string().optional(),
						page_break_before: z.boolean().optional(),
					}),
				)
				.optional()
				.describe(
					'Optional. Without it, chapters are created from the chapter of the lines.',
				),
			global_discount_amount: z
				.number()
				.optional()
				.describe(
					'Excl. tax, or a percent if global_discount_unit_is_percent. 0 or null removes the discount.',
				),
			global_discount_unit_is_percent: z.boolean().optional(),
			global_discount_comments: z.string().optional(),
			advance_type: z
				.enum(['', 'deposit', 'intermediate_deposit', 'balance'])
				.optional(),
			advance_amount: z
				.number()
				.optional()
				.describe('Empty removes the deposit'),
			advance_unit_is_percent: z
				.boolean()
				.optional()
				.describe('true = percent (default), false = amount incl. tax'),
			quotation_template_id: identifier
				.optional()
				.describe(
					'Without products, only when the order has no quotation - lines of this quotation template are used',
				),
		}),
	}),
	'orderForecasts.update': z.strictObject({
		contractId: segment,
		forecastId: segment,
		body: z
			.strictObject({
				title: z
					.string()
					.optional()
					.describe('Default to the name of the order'),
				first_invoice_planned_date: stamp
					.optional()
					.describe(
						'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
					),
				first_invoice_planned_date_ts: z
					.number()
					.int()
					.optional()
					.describe(
						'Unix time in seconds, in place of first_invoice_planned_date.',
					),
				end_date: stamp
					.nullable()
					.optional()
					.describe('Recurring forecasts only. Send null to clear.'),
				invoice_frequency_in_months: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('null = one-off invoice'),
				generate_and_send_recurring_invoices: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional()
					.describe(
						'0 Do not generate and send invoices 1 Generate and send automatically 2 Generate without sending',
					),
				products: z
					.array(
						z.strictObject({
							id: identifier
								.optional()
								.describe(
									'Product of the account (or internal_id, or product_code)',
								),
							internal_id: identifier.optional(),
							product_code: z.string().optional(),
							name: z
								.string()
								.optional()
								.describe(
									'Line name. With no product reference, a new product is created with this name.',
								),
							description: z.string().optional(),
							price: z
								.number()
								.optional()
								.describe('Unit price excl. tax (or price_with_tax)'),
							price_with_tax: z.number().optional(),
							quantity: z.number().optional(),
							tax_rate: z
								.number()
								.optional()
								.describe('Tax rate value (or tax_rate_ids)'),
							tax_rate_ids: z.array(z.number().int()).optional(),
							discount_percent: z.number().optional(),
							discount_flat: z
								.number()
								.optional()
								.describe(
									'Expressed like the price (excl. tax with price, incl. tax with price_with_tax)',
								),
							unit_job_costing: z.number().optional(),
							chapter: z
								.string()
								.optional()
								.describe('Title of the chapter of the line'),
						}),
					)
					.optional(),
				chapters: z
					.array(
						z.strictObject({
							title: z.string().optional(),
							page_break_before: z.boolean().optional(),
						}),
					)
					.optional()
					.describe(
						'Optional. Without it, chapters are created from the chapter of the lines. Only used with products.',
					),
				global_discount_amount: z
					.number()
					.optional()
					.describe(
						'Excl. tax, or a percent if global_discount_unit_is_percent. 0 or null removes the discount.',
					),
				global_discount_unit_is_percent: z.boolean().optional(),
				global_discount_comments: z.string().optional(),
				advance_type: z
					.enum(['', 'deposit', 'intermediate_deposit', 'balance'])
					.optional(),
				advance_amount: z
					.number()
					.optional()
					.describe('Empty removes the deposit'),
				advance_unit_is_percent: z
					.boolean()
					.optional()
					.describe('true = percent (default), false = amount incl. tax'),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'orderForecasts.remove': z.strictObject({
		contractId: segment,
		forecastId: segment,
	}),
	'invoices.list': z.strictObject({
		number: z
			.string()
			.optional()
			.describe(
				'Search for the Invoice which number is the specified character string',
			),
		internal_ref: z
			.string()
			.optional()
			.describe(
				'Search for the Invoice which internal reference is the specified character string',
			),
		date_before: frDay
			.optional()
			.describe('Invoice date prior to the given date (format DD/MM/YYYY)'),
		date_after: frDay
			.optional()
			.describe('Invoice date after the given date (format DD/MM/YYYY)'),
		paid_date: frDay
			.optional()
			.describe('Invoice date of payment (format DD/MM/YYYY)'),
		is_paid: z
			.boolean()
			.optional()
			.describe('Filters all paid or unpaid invoices (true or false)'),
		is_imported: z
			.boolean()
			.optional()
			.describe('Filters all manually imported invoices (true or false)'),
		updated_before: frDay
			.optional()
			.describe(
				'Invoice last updated date prior to the given date (format DD/MM/YYYY)',
			),
		updated_after: frDay
			.optional()
			.describe(
				'Invoice last updated date after the given date(format DD/MM/YYYY)',
			),
		creation_date_before: frDay
			.optional()
			.describe(
				'Invoice creation date prior to the given date (format DD/MM/YYYY)',
			),
		creation_date_after: frDay
			.optional()
			.describe('Invoice creation date after given date (format DD/MM/YYYY)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'invoices.listByCompany': z.strictObject({
		number: z
			.string()
			.optional()
			.describe(
				'Search for the Invoice which number is the specified character string',
			),
		internal_ref: z
			.string()
			.optional()
			.describe(
				'Search for the Invoice which internal reference is the specified character string',
			),
		date_before: frDay
			.optional()
			.describe('Invoice date prior to the given date (format DD/MM/YYYY)'),
		date_after: frDay
			.optional()
			.describe('Invoice date after the given date (format DD/MM/YYYY)'),
		paid_date: frDay
			.optional()
			.describe('Invoice date of payment (format DD/MM/YYYY)'),
		is_paid: z
			.boolean()
			.optional()
			.describe('Filters all paid or unpaid invoices (true or false)'),
		is_imported: z
			.boolean()
			.optional()
			.describe('Filters all manually imported invoices (true or false)'),
		updated_before: frDay
			.optional()
			.describe(
				'Invoice last updated date prior to the given date (format DD/MM/YYYY)',
			),
		updated_after: frDay
			.optional()
			.describe(
				'Invoice last updated date after the given date(format DD/MM/YYYY)',
			),
		creation_date_before: frDay
			.optional()
			.describe(
				'Invoice creation date prior to the given date (format DD/MM/YYYY)',
			),
		creation_date_after: frDay
			.optional()
			.describe('Invoice creation date after given date (format DD/MM/YYYY)'),
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'invoices.get': z.strictObject({ invoiceId: segment }),
	'invoices.download': z.strictObject({ invoiceId: segment }),
	'invoices.create': z.strictObject({
		body: z
			.strictObject({
				company_id: identifier.nullable().optional(),
				employee_email: z.string().optional(),
				company_address_id: identifier.nullable().optional(),
				contract_id: identifier.optional(),
				project_id: identifier.nullable().optional(),
				origin_invoice_id: identifier
					.nullable()
					.optional()
					.describe(
						'For a credit note: the invoice it corrects. It goes to the e-invoicing platform.',
					),
				date: stamp
					.optional()
					.describe('Not before the date of the last invoice. Now without it.'),
				due_date: stamp
					.optional()
					.describe(
						'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
					),
				service_start_date: stamp
					.optional()
					.describe(
						'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
					),
				service_end_date: stamp
					.optional()
					.describe(
						'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
					),
				business_manager: z.string().nullable().optional(),
				order_number: z.string().optional(),
				global_discount_flat: z.number().optional(),
				global_discount_percent: z.number().optional(),
				global_discount_comments: z.string().optional(),
				deposit_type: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.describe(
						'For a deposit only: 1 first deposit, 2 further deposit, 3 balance.',
					),
				deposit_percent: z
					.number()
					.optional()
					.describe('Wins over deposit_flat.'),
				deposit_flat: z
					.number()
					.optional()
					.describe('Used without deposit_percent.'),
				mandatory_mentions: z.string().optional(),
				payment_terms: z.string().optional(),
				theme_id: identifier.optional(),
				allow_gocardless_payment: z.boolean().optional(),
				allow_stripe_payment: z.boolean().optional(),
				allow_paypal_payment: z.boolean().optional(),
				allow_transfer_payment: z.boolean().optional(),
				products: z
					.array(
						z.strictObject({
							id: identifier.optional(),
							internal_id: identifier.optional(),
							product_code: z.string().optional(),
							name: z.string().optional(),
							price: z.number().optional(),
							tax_rate: z
								.number()
								.optional()
								.describe(
									'Tax rate value. When several tax rates share this value, use tax_rate_ids',
								),
							tax_rate_ids: z
								.array(z.number().int())
								.optional()
								.describe(
									'Ids of active sales tax rates of the account (taxRates.list), several for cumulative taxes. Has priority over tax_rate',
								),
							quantity: z.number().optional(),
							unit: z.string().optional(),
							description: z.string().optional(),
							chapter: z.string().optional(),
							discount_percent: z.number().optional(),
							discount_flat: z.number().optional(),
							unit_job_costing: z.number().optional(),
						}),
					)
					.min(1),
				delivery_address: z
					.strictObject({
						company_name: z.string().nullable().optional(),
						contact_name: z.string().nullable().optional(),
						street: z.string().nullable().optional(),
						zip_code: z.union([z.string(), z.number()]).nullable().optional(),
						city: z.string().nullable().optional(),
						region: z.string().nullable().optional(),
						country: z.string().nullable().optional(),
					})
					.optional(),
			})
			.refine(
				(v) => v.company_id != null || v.employee_email !== undefined,
				'Send company_id or employee_email',
			),
	}),
	'themes.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'invoicePayments.list': z.strictObject({
		company_id: identifier
			.optional()
			.describe('Filters payments by Company id'),
		invoice_id: identifier
			.optional()
			.describe('Filters payments by Invoice id'),
		invoice_number: z
			.string()
			.optional()
			.describe('Filters payments by Invoice number'),
		date_before: frDay
			.optional()
			.describe(
				'Invoice payment date prior to the given date (format DD/MM/YYYY)',
			),
		date_after: frDay
			.optional()
			.describe(
				'Invoice payment date after the given date (format DD/MM/YYYY)',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'invoicePayments.create': z.strictObject({
		body: z.strictObject({
			invoice_id: identifier,
			nature: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
				])
				.describe(
					'1 debit, 2 transfer, 3 check, 4 credit card, 5 cash, 6 other.',
				),
			amount: z.number(),
			reference: z.string().optional(),
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
		}),
	}),
	'deliveryNotes.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'deliveryNotes.get': z.strictObject({ deliveryFormId: segment }),
	'deliveryNotes.download': z.strictObject({ deliveryFormId: segment }),
	'deliveryNotes.create': z.strictObject({
		body: z.strictObject({
			invoice_id: identifier.optional(),
			quotation_id: identifier.optional(),
			contract_id: identifier.optional(),
			title: z.string().optional(),
			comments: z.string().optional(),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional(),
						internal_id: identifier.optional(),
						product_code: z.string().optional(),
						name: z.string().optional(),
						description: z.string().optional(),
						quantity: z.number().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'expenses.list': z.strictObject({
		sort: z
			.enum(['last_update_date', 'id'])
			.optional()
			.describe('Order of the returned data'),
		creation_date_before: frDay
			.optional()
			.describe(
				'Expense creation date prior to the given date (format DD/MM/YYYY)',
			),
		creation_date_after: frDay
			.optional()
			.describe('Expense creation date after given date (format DD/MM/YYYY)'),
		updated_before: frDay
			.optional()
			.describe(
				'Expense last updated date prior to the given date (format DD/MM/YYYY)',
			),
		updated_after: frDay
			.optional()
			.describe(
				'Expense last updated date after the given date(format DD/MM/YYYY)',
			),
		date_before: frDay
			.optional()
			.describe('Expense date prior to the given date (format DD/MM/YYYY)'),
		date_after: frDay
			.optional()
			.describe('Expense date after the given date(format DD/MM/YYYY)'),
		is_paid: z
			.boolean()
			.optional()
			.describe('Filters all paid or unpaid expenses (true or false)'),
		include_refused: z
			.boolean()
			.optional()
			.describe(
				'Also returns refused electronic invoices (excluded by default), identified by electronic_invoice_status = REFUSED (true or false)',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'expenses.get': z.strictObject({ expenseId: segment }),
	'expenses.create': z.strictObject({
		body: z.strictObject({
			supplier_id: identifier.optional(),
			workforce_id: identifier.optional(),
			supplier_thirdparty_code: z.string().optional(),
			title: z.string(),
			project_id: identifier.optional(),
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			pre_tax_amount: z.number(),
			taxes: z
				.array(
					z.strictObject({
						tax_rate: z.number().optional(),
						accounting_code: z.union([z.string(), z.number()]).optional(),
						amount: z.number().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'expenses.update': z.strictObject({
		expenseId: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				project_id: identifier
					.nullable()
					.optional()
					.describe(
						'Send null or 0 to unlink the project. If not sent, the project is unchanged.',
					),
				workforce_id: identifier
					.nullable()
					.optional()
					.describe(
						'Send null or 0 to unlink the workforce. If not sent, the workforce is unchanged.',
					),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'expensePayments.list': z.strictObject({
		date_before: frDay
			.optional()
			.describe(
				'Expense payment date prior to the given date (format DD/MM/YYYY)',
			),
		date_after: frDay
			.optional()
			.describe(
				'Expense payment date after the given date (format DD/MM/YYYY)',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'expensePayments.create': z.strictObject({
		body: z.strictObject({
			expense_id: identifier,
			nature: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
				])
				.describe(
					'1 debit, 2 transfer, 3 check, 4 credit card, 5 cash, 6 other.',
				),
			amount: z.number(),
			date_ts: z.number().int().optional().describe('Unix time in seconds.'),
			reference: z.string().optional(),
		}),
	}),
	'supplierOrders.list': z.strictObject({
		start_date_after: isoDay
			.optional()
			.describe(
				'Supplier contract start date after the given date (format YYYY-MM-DD)',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'supplierOrders.get': z.strictObject({ supplierContractId: segment }),
	'supplierOrders.create': z.strictObject({
		body: z.strictObject({
			title: z.string(),
			supplier_id: identifier,
			start_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			end_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			frequency_in_months: z
				.number()
				.int()
				.optional()
				.describe('0 for a one-off supplier order. Default 1 (monthly)'),
			comments: z.string().optional(),
			project_id: identifier
				.optional()
				.describe('Project of the supplier order'),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional().describe('Product id'),
						internal_id: identifier
							.optional()
							.describe('Product internal id (if no id)'),
						name: z
							.string()
							.optional()
							.describe('Required for a line without product'),
						price: z
							.number()
							.describe(
								'Unit price excluding taxes, in the currency of the supplier',
							),
						quantity: z.number().optional().describe('Default 1'),
						tax_rate: z
							.number()
							.optional()
							.describe(
								'Default the default tax rate of the supplier. 0 = no VAT',
							),
						accounting_code: z
							.string()
							.optional()
							.describe('Expense accounting code of the account'),
					}),
				)
				.optional()
				.describe(
					'Lines of the supplier order. VAT is computed from tax_rate and grouped by tax rate on the supplier order',
				),
			expenses: z
				.array(
					z.strictObject({
						supplier_id: identifier.optional(),
						workforce_id: identifier.optional(),
						supplier_thirdparty_code: z.string().optional(),
						title: z.string().optional(),
						project_id: identifier.optional(),
						date: stamp
							.optional()
							.describe(
								'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
							),
						pre_tax_amount: z.number().optional(),
						taxes: z
							.array(
								z.strictObject({
									tax_rate: z.number().optional(),
									accounting_code: z.union([z.string(), z.number()]).optional(),
									amount: z.number().optional(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'orderForms.list': z.strictObject({
		supplier_contract_id: identifier
			.optional()
			.describe('Order forms of this supplier order'),
		supplier_id: identifier.optional().describe('Order forms of this supplier'),
		project_id: identifier
			.optional()
			.describe('Order forms whose supplier order is linked to this project'),
		date_after: isoDay
			.optional()
			.describe('Order form date after the given date (format YYYY-MM-DD)'),
		date_before: isoDay
			.optional()
			.describe('Order form date before the given date (format YYYY-MM-DD)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'orderForms.get': z.strictObject({ orderFormId: segment }),
	'orderForms.create': z.strictObject({
		body: z.strictObject({
			supplier_contract_id: identifier.describe(
				'Supplier order (see Supplier contract) of the order form',
			),
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			title: z
				.string()
				.optional()
				.describe(
					'Default "Bon de commande", translated in the language of the supplier',
				),
			comments: z
				.string()
				.optional()
				.describe('Default the comments of the supplier order'),
			delivery_address_id: identifier
				.optional()
				.describe('Delivery address of the account'),
			document_parameters_id: identifier
				.optional()
				.describe(
					'Document parameters (theme, mentions...) of the account. Default the document parameters matching the language of the supplier',
				),
			products: z
				.array(
					z.strictObject({
						id: identifier.optional().describe('Product id'),
						internal_id: identifier
							.optional()
							.describe('Product internal id (if no id)'),
						name: z
							.string()
							.optional()
							.describe('Required for a line without product'),
						price: z
							.number()
							.describe(
								'Unit price excluding taxes, in the currency of the supplier',
							),
						quantity: z.number().optional().describe('Default 1'),
					}),
				)
				.optional()
				.describe(
					'Lines of the order form. If not sent, the lines of the supplier order are copied',
				),
		}),
	}),
	'orderForms.download': z.strictObject({ orderFormId: segment }),
	'orderForms.markSent': z.strictObject({ orderFormId: segment }),
	'supplierDeliveries.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'supplierDeliveries.get': z.strictObject({ supplierDeliveryId: segment }),
	'supplierDeliveries.receive': z.strictObject({
		supplierDeliveryId: segment,
		body: z.strictObject({
			receipt_date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			products: z
				.array(
					z.strictObject({
						product_id: identifier.optional(),
						quantity: z.number().optional(),
					}),
				)
				.min(1)
				.optional(),
		}),
	}),
	'supplierDeliveries.removeReceipt': z.strictObject({
		supplierDeliveryId: segment,
		supplierDeliveryReceiptId: segment,
	}),
	'journalEntries.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'journalEntries.get': z.strictObject({ diverseOperationId: segment }),
	'accountingCodes.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'accountingCodes.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			code: z.union([z.string(), z.number()]),
			for_purchases: z.boolean().optional(),
			for_sales: z.boolean().optional(),
		}),
	}),
	'taxRates.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'products.list': z.strictObject({
		internal_id: identifier
			.optional()
			.describe(
				'Search for the Product which internal id is the specified character string',
			),
		product_code: z
			.string()
			.optional()
			.describe(
				'Filters Products which product code contains the specified character string',
			),
		with_disabled: z
			.boolean()
			.optional()
			.describe('Filters disabled products (true or false)'),
		name: z
			.string()
			.optional()
			.describe('Search for the Product which name contains the string'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'products.get': z.strictObject({ productId: segment }),
	'products.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			price: z.number().optional(),
			tax_rate: z.number().optional(),
			accounting_code: z
				.string()
				.optional()
				.describe(
					"Code of an existing active sales accounting code of the account (see accountingCodes.list). Applied to the product's tax rate for domestic sales. Used by the sales accounting export when the account uses product-specific accounting codes; otherwise the accounting codes by product type apply.",
				),
			description: z.string().optional(),
			internal_id: identifier.optional(),
			product_code: z.string().optional(),
			supplier_product_code: z.string().optional(),
			job_costing: z.number().optional(),
			tax_deee: z.number().optional(),
			eco_participation: z.number().optional(),
			location: z.string().optional(),
			unit: z.string().optional(),
			product_type: z.number().int().optional(),
			category: z.string().optional(),
			stock: z.number().optional(),
			stock_threshold: z.number().optional(),
			custom_fields: customFields.optional(),
		}),
	}),
	'products.update': z.strictObject({
		productId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				product_code: z.string().optional(),
				internal_id: identifier.optional(),
				supplier_product_code: z.string().optional(),
				location: z.string().optional(),
				unit: z.string().optional(),
				product_type: z.number().int().optional(),
				category: z.string().optional(),
				custom_fields: customFields.optional(),
				stock_threshold: z.number().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'products.updatePricing': z.strictObject({
		productId: segment,
		body: z
			.strictObject({
				price: z.number().optional(),
				tax_rate: z.number().optional(),
				accounting_code: z
					.string()
					.optional()
					.describe(
						"Code of an existing active sales accounting code of the account (see accountingCodes.list). Applied to the product's tax rate for domestic sales. Used by the sales accounting export when the account uses product-specific accounting codes; otherwise the accounting codes by product type apply.",
					),
				job_costing: z.number().optional(),
				eco_participation: z.number().optional(),
				tax_deee: z.number().optional(),
				disabled: z.boolean().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'products.getStock': z.strictObject({ productId: segment }),
	'products.setStock': z.strictObject({
		productId: segment,
		body: z.strictObject({
			stock: z.number().optional(),
			update_reason: z.string().optional(),
		}),
	}),
	'projects.list': z.strictObject({
		name: z.string().optional().describe('Filters the Name of the Project'),
		number: z.string().optional().describe('Filters the Number of the Project'),
		estimated_end_before: isoDay
			.optional()
			.describe(
				'Project estimated end date prior to the given date (format YYYY-MM-DD)',
			),
		estimated_end_after: isoDay
			.optional()
			.describe(
				'Project estimated end date after the given date (format YYYY-MM-DD)',
			),
		actual_end_before: isoDay
			.optional()
			.describe(
				'Project actual end date prior to the given date (format YYYY-MM-DD)',
			),
		actual_end_after: isoDay
			.optional()
			.describe('Project actual end date after given date (format YYYY-MM-DD)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'projects.get': z.strictObject({ projectId: segment }),
	'projects.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			number: z.string().optional(),
			comments: z.string().optional(),
			workforces_ids: z.array(z.number().int()).optional(),
			company_id: identifier.optional(),
			parent_project_id: identifier.optional(),
			estimated_start_ts: z
				.number()
				.int()
				.optional()
				.describe('Unix time in seconds.'),
			estimated_end_ts: z
				.number()
				.int()
				.optional()
				.describe('Unix time in seconds.'),
			expected_workload_hours: z.number().optional(),
			expected_cost: z.number().optional(),
			expected_revenue: z.number().optional(),
			project_nature_id: identifier.optional(),
			custom_fields: customFields.optional(),
		}),
	}),
	'projects.update': z.strictObject({
		projectId: segment,
		body: z
			.strictObject({
				name: z.string().optional(),
				number: z.string().optional(),
				comments: z.string().optional(),
				company_id: identifier.optional(),
				estimated_start_ts: z
					.number()
					.int()
					.optional()
					.describe('Unix time in seconds.'),
				estimated_end_ts: z
					.number()
					.int()
					.optional()
					.describe('Unix time in seconds.'),
				expected_workload_hours: z.number().optional(),
				expected_cost: z.number().optional(),
				expected_revenue: z.number().optional(),
				project_status_id: identifier.optional(),
				project_nature_id: identifier.optional(),
				custom_fields: customFields.optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'projects.remove': z.strictObject({ projectId: segment }),
	'projects.listTypes': z.strictObject({}),
	'tasks.list': z.strictObject({
		project_id: identifier
			.optional()
			.describe('Only tasks of the given project.'),
		company_id: identifier
			.optional()
			.describe('Only tasks of the given company.'),
		search: z
			.string()
			.optional()
			.describe('Only tasks whose title contains the given text.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'tasks.get': z.strictObject({ taskId: segment }),
	'tasks.create': z.strictObject({
		body: z.strictObject({
			title: z.string(),
			description: z.string().optional(),
			priority: z.union([z.string(), z.number()]).optional(),
			estimated_workload: z.number().optional(),
			task_nature_id: identifier.optional(),
			company_id: identifier.optional(),
			project_id: identifier.optional(),
			start_date: frDay.optional().describe('DD/MM/YYYY.'),
			end_date: frDay.optional().describe('DD/MM/YYYY.'),
			estimated_end_date: frDay.optional().describe('DD/MM/YYYY.'),
			workforces_id: z.array(identifier).optional(),
		}),
	}),
	'tasks.update': z.strictObject({
		taskId: segment.describe('Task ID'),
		body: z
			.strictObject({
				title: z.string().optional(),
				description: z.string().optional(),
				priority: z.enum(['basse', 'normale', 'haute', 'urgente']).optional(),
				estimated_workload: z.number().optional(),
				task_nature_id: identifier.optional(),
				task_status_id: identifier.optional(),
				company_id: identifier.optional(),
				project_id: identifier.optional(),
				start_date: frDay.optional().describe('DD/MM/YYYY.'),
				end_date: frDay.optional().describe('DD/MM/YYYY.'),
				estimated_end_date: frDay.optional().describe('DD/MM/YYYY.'),
				workforces_id: z.array(identifier).optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'tasks.remove': z.strictObject({ taskId: segment }),
	'tasks.listTypes': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'tasks.listStatuses': z.strictObject({}),
	'timeEntries.list': z.strictObject({
		tickets: z
			.string()
			.optional()
			.describe('A comma-separated list of ticket identifiers.'),
		tasks: z
			.string()
			.optional()
			.describe('A comma-separated list of task identifiers.'),
		workforce: z.number().int().optional().describe('A workforce identifier.'),
		ended_before: frTime
			.optional()
			.describe(
				'Timetracking ended before the given date. (format DD/MM/YYYY HH:MM:SS)',
			),
		started_after: frTime
			.optional()
			.describe(
				'Timetracking started after the given date. (format DD/MM/YYYY HH:MM:SS)',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'timeEntries.listByTask': z.strictObject({
		workforce: z.number().int().optional().describe('A workforce identifier.'),
		ended_before: frTime
			.optional()
			.describe(
				'Timetracking ended before the given date. (format DD/MM/YYYY HH:MM:SS)',
			),
		started_after: frTime
			.optional()
			.describe(
				'Timetracking started after the given date. (format DD/MM/YYYY HH:MM:SS)',
			),
		weekDate: frDay.optional().describe('Week date (format DD/MM/YYYY)'),
		taskId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'timeEntries.listByTicket': z.strictObject({
		workforce: z.number().int().optional().describe('A workforce identifier.'),
		ended_before: frTime
			.optional()
			.describe(
				'Timetracking ended before the given date. (format DD/MM/YYYY HH:MM:SS)',
			),
		started_after: frTime
			.optional()
			.describe(
				'Timetracking started after the given date. (format DD/MM/YYYY HH:MM:SS)',
			),
		weekDate: frDay.optional().describe('Week date (format DD/MM/YYYY)'),
		ticketId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'timeEntries.create': z.strictObject({
		body: z.strictObject({
			workforce_id: identifier,
			project_id: identifier.optional(),
			task_id: identifier.optional(),
			ticket_id: identifier.optional(),
			startDate: frTime.describe('DD/MM/YYYY HH:MM:SS.'),
			endDate: frTime.describe('DD/MM/YYYY HH:MM:SS.'),
			hours: z.number(),
			comment: z.string().optional(),
		}),
	}),
	'timeEntries.update': z.strictObject({
		timetrackingId: segment,
		body: z
			.strictObject({
				workforce_id: identifier.optional(),
				project_id: identifier.optional(),
				task_id: identifier.optional(),
				ticket_id: identifier.optional(),
				startDate: frTime.optional().describe('DD/MM/YYYY HH:MM:SS.'),
				endDate: frTime.optional().describe('DD/MM/YYYY HH:MM:SS.'),
				hours: z.number().optional(),
				comment: z.string().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'timeEntries.remove': z.strictObject({ timetrackingId: segment }),
	'opportunities.list': z.strictObject({
		status: z
			.enum(['ongoing', 'archived', 'all'])
			.optional()
			.describe('Filters the Opportunities status'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'opportunities.listByCompany': z.strictObject({
		status: z
			.enum(['ongoing', 'archived', 'all'])
			.optional()
			.describe('Filters the Opportunities status'),
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'opportunities.get': z.strictObject({ opportunityId: segment }),
	'opportunities.create': z.strictObject({
		body: z.strictObject({
			company_id: identifier,
			amount: z.number().optional(),
			probability: z.number().optional(),
			name: z.string(),
			comments: z.string().optional(),
			pipe_name: z.string().optional(),
			pipe_step_name: z.string().optional(),
			due_date_ts: z
				.number()
				.int()
				.optional()
				.describe('Unix time in seconds.'),
			pipe_step_date_ts: z
				.number()
				.int()
				.optional()
				.describe('Unix time in seconds.'),
			employees: z
				.array(
					z.strictObject({
						employee_firstname: z.string().optional(),
						employee_lastname: z.string().optional(),
						employee_email: z.string().optional(),
						employee_phone: z.string().optional(),
						employee_cellphone: z.string().optional(),
					}),
				)
				.optional(),
			business_manager_email: z.string().optional(),
			custom_fields: customFields.optional(),
		}),
	}),
	'opportunities.update': z.strictObject({
		opportunityId: segment,
		body: z
			.strictObject({
				amount: z.number().optional(),
				probability: z.number().optional(),
				name: z.string().optional(),
				comments: z.string().optional(),
				pipe_step_name: z.string().optional(),
				due_date_ts: z
					.number()
					.int()
					.optional()
					.describe('Unix time in seconds.'),
				business_manager_email: z.string().optional(),
				custom_fields: customFields.optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'opportunities.markWon': z.strictObject({
		opportunityId: segment,
		body: z.strictObject({
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
		}),
	}),
	'opportunities.markLost': z.strictObject({
		opportunityId: segment,
		body: z.strictObject({
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
		}),
	}),
	'opportunities.remove': z.strictObject({ opportunityId: segment }),
	'pipelines.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'pipelines.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			pipe_steps: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						order_number: z.number().int(),
					}),
				)
				.min(1),
		}),
	}),
	'events.list': z.strictObject({
		date: z
			.strictObject({
				inf: z.string().optional().describe('get event before date'),
				sup: z.string().optional().describe('get event after date'),
				eq: z.string().optional().describe('get event with date'),
				neq: z.string().optional().describe('get event with date different'),
			})
			.optional()
			.describe('Date or value range. Send at least one bound.'),
		ticket_id: identifier
			.optional()
			.describe('Filters the Events (ticket exchanges) by Ticket id'),
		nature: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
			])
			.optional()
			.describe(
				'Filters the Events by nature: 1 = Meeting, 2 = Email, 3 = Phone Call, 4 = Mail, 5 = Text Message, 6 = Note',
			),
		user_id: identifier
			.optional()
			.describe('Filters the Events having this User among their users'),
		orders: z
			.strictObject({
				date: z
					.string()
					.optional()
					.describe("order by event date. Allow 'asc' and 'desc' values"),
				creationDate: z
					.string()
					.optional()
					.describe("order by creation date. Allow 'asc' and 'desc' values"),
			})
			.optional()
			.describe('Sort order. Send asc or desc for date or creationDate.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'events.listByCompany': z.strictObject({
		companyId: segment,
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'events.create': z.strictObject({
		body: z.strictObject({
			company_id: identifier.optional(),
			employee_email: z.string().optional(),
			date: stamp
				.optional()
				.describe(
					'Date and time with the time zone, such as 2026-05-28T18:05:35+02:00.',
				),
			content: z.string().optional(),
			nature: z
				.number()
				.int()
				.optional()
				.describe(
					'1 = Meeting 2 = Email 3 = Phone Call 4 = Mail 5 = Text Message 6 = Note',
				),
			title: z.string().optional(),
			duration: z.number().int().optional().describe('duration in minutes'),
			is_done: z.boolean().optional(),
			opportunity_id: identifier.optional(),
			users: z.array(z.string()).optional(),
			attachments: z
				.strictObject({
					invoices_ids: z.array(z.number().int()).optional(),
					quotations_ids: z.array(z.number().int()).optional(),
					documents_ids: z.array(z.number().int()).optional(),
				})
				.optional(),
		}),
	}),
	'events.send': z.strictObject({ eventId: segment }),
	'tickets.list': z.strictObject({
		company_id: identifier.optional().describe('Filters tickets by Company id'),
		is_closed: z
			.boolean()
			.optional()
			.describe('Filters closed tickets (true or false)'),
		sort: z
			.enum(['id', 'last_update_date'])
			.optional()
			.describe('Order of the returned data'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'tickets.get': z.strictObject({ ticketId: segment }),
	'tickets.create': z.strictObject({
		body: z.strictObject({
			title: z.string(),
			description: z.string().optional(),
			priority: z.string().optional(),
			company_id: identifier.optional(),
			employees_ids: z.array(z.number().int()).optional(),
			project_id: identifier.optional(),
			workforce_id: identifier.optional(),
			custom_fields: customFields.optional(),
		}),
	}),
	'tickets.update': z.strictObject({
		ticketId: segment,
		body: z
			.strictObject({
				title: z.string().optional(),
				priority: z.string().optional(),
				company_id: identifier.optional(),
				project_id: identifier.optional(),
				workforce_id: identifier.optional(),
				is_closed: z.boolean().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'tickets.replaceTags': z.strictObject({
		ticketId: segment,
		body: z.strictObject({ tags: z.array(z.string().min(1)) }),
	}),
	'tickets.addComment': z.strictObject({
		ticketId: segment,
		body: z.strictObject({
			text: z.string().describe('Plain text, line breaks are kept'),
		}),
	}),
	'customFields.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'users.list': z.strictObject({}),
	'credits.getHistory': z.strictObject({
		start: frDay
			.optional()
			.describe('Filters by start date (after) (Format DD/MM/YYYY)'),
		end: frDay
			.optional()
			.describe('Filters by end date (prior) (Format DD/MM/YYYY)'),
	}),
	'languages.list': z.strictObject({}),
	'staff.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'staff.get': z.strictObject({ workforceId: segment }),
	'staff.setHourlyCost': z.strictObject({
		workforceId: segment,
		body: z.strictObject({
			average_hourly_cost: z
				.number()
				.nullable()
				.describe(
					'Average hourly cost of the workforce, used to compute the cost of the time spent on projects. Send null to clear it.',
				),
		}),
	}),
	'absences.list': z.strictObject({
		date_from: frDay
			.optional()
			.describe(
				'Start of the period (format DD/MM/YYYY) : absences ending on or after this date. Default : today.',
			),
		date_to: frDay
			.optional()
			.describe(
				'End of the period (format DD/MM/YYYY) : absences starting on or before this date. Default : no limit.',
			),
		workforce_id: identifier.optional().describe('A workforce identifier.'),
		status: z
			.enum(['pending', 'approved', 'rejected', 'all'])
			.optional()
			.describe(
				'Status of the absences. Default : pending and approved (rejected requests are excluded).',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
	'payslips.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, from 1. An empty page means the last one was before it.',
			),
	}),
};
export const axonautEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: identifier,
		email: z.string(),
		fullname: z.string().nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		phone_number: z.string().nullish(),
		cellphone_number: z.string().nullish(),
		company_natures: z.string().nullish(),
		roles: z.string().nullish(),
		api_time_consumed: z.union([z.number(), z.string()]).nullish(),
		account: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					company_name: z.string().nullish(),
					company_address_street: z.string().nullish(),
					company_address_zipcode: z.string().nullish(),
					company_address_city: z.string().nullish(),
					company_address_country: z.string().nullish(),
					company_phone: z.string().nullish(),
					company_siret: z.string().nullish(),
					currency: z.string().nullish(),
					account_status: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'companies.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			creation_date: z.string().nullish(),
			address_street: z.string().nullish(),
			address_zip_code: z.union([z.number(), z.string()]).nullish(),
			address_city: z.string().nullish(),
			address_country: z.string().nullish(),
			comments: z.string().nullish(),
			is_prospect: z.boolean().nullish(),
			is_customer: z.boolean().nullish(),
			currency: z.string().nullish(),
			language: z.string().nullish(),
			thirdparty_code: z.union([z.number(), z.string()]).nullish(),
			supplier_thirdparty_code: z.union([z.number(), z.string()]).nullish(),
			supplier_expense_accounting_code: z
				.union([z.number(), z.string()])
				.nullish(),
			intracommunity_number: z.string().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			siret: z.union([z.number(), z.string()]).nullish(),
			internal_id: replyId.nullish(),
			isB2C: z.boolean().nullish(),
			is_disabled: z.boolean().nullish(),
			business_manager: z
				.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			categories: z
				.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
				.nullish(),
			employees: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						gender: z.union([z.number(), z.string()]).nullish(),
						firstname: z.string().nullish(),
						lastname: z.string().nullish(),
						email: z.string().nullish(),
						phone_number: z.string().nullish(),
						cellphone_number: z.string().nullish(),
						job: z.string().nullish(),
						is_billing_contact: z.boolean().nullish(),
						company_id: replyId.nullish(),
						custom_fields: z
							.looseObject({
								customFieldName: z.json().nullish(),
								myCustomField: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			documents: z
				.array(z.union([z.number(), z.string()]).nullable())
				.nullish(),
		}),
	),
	'companies.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		creation_date: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		comments: z.string().nullish(),
		is_prospect: z.boolean().nullish(),
		is_customer: z.boolean().nullish(),
		currency: z.string().nullish(),
		language: z.string().nullish(),
		thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_expense_accounting_code: z
			.union([z.number(), z.string()])
			.nullish(),
		intracommunity_number: z.string().nullish(),
		iban: z.string().nullish(),
		bic: z.string().nullish(),
		siret: z.union([z.number(), z.string()]).nullish(),
		internal_id: replyId.nullish(),
		isB2C: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		business_manager: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		categories: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					gender: z.union([z.number(), z.string()]).nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
					job: z.string().nullish(),
					is_billing_contact: z.boolean().nullish(),
					company_id: replyId.nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		documents: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	'companies.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		creation_date: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		comments: z.string().nullish(),
		is_prospect: z.boolean().nullish(),
		is_customer: z.boolean().nullish(),
		currency: z.string().nullish(),
		language: z.string().nullish(),
		thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_expense_accounting_code: z
			.union([z.number(), z.string()])
			.nullish(),
		intracommunity_number: z.string().nullish(),
		iban: z.string().nullish(),
		bic: z.string().nullish(),
		siret: z.union([z.number(), z.string()]).nullish(),
		internal_id: replyId.nullish(),
		isB2C: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		business_manager: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		categories: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					gender: z.union([z.number(), z.string()]).nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
					job: z.string().nullish(),
					is_billing_contact: z.boolean().nullish(),
					company_id: replyId.nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		documents: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	'companies.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		creation_date: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		comments: z.string().nullish(),
		is_prospect: z.boolean().nullish(),
		is_customer: z.boolean().nullish(),
		currency: z.string().nullish(),
		language: z.string().nullish(),
		thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_expense_accounting_code: z
			.union([z.number(), z.string()])
			.nullish(),
		intracommunity_number: z.string().nullish(),
		iban: z.string().nullish(),
		bic: z.string().nullish(),
		siret: z.union([z.number(), z.string()]).nullish(),
		internal_id: replyId.nullish(),
		isB2C: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		business_manager: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		categories: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					gender: z.union([z.number(), z.string()]).nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
					job: z.string().nullish(),
					is_billing_contact: z.boolean().nullish(),
					company_id: replyId.nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		documents: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	'companies.updateBilling': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		creation_date: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		comments: z.string().nullish(),
		is_prospect: z.boolean().nullish(),
		is_customer: z.boolean().nullish(),
		currency: z.string().nullish(),
		language: z.string().nullish(),
		thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_expense_accounting_code: z
			.union([z.number(), z.string()])
			.nullish(),
		intracommunity_number: z.string().nullish(),
		iban: z.string().nullish(),
		bic: z.string().nullish(),
		siret: z.union([z.number(), z.string()]).nullish(),
		internal_id: replyId.nullish(),
		isB2C: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		business_manager: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		categories: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					gender: z.union([z.number(), z.string()]).nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
					job: z.string().nullish(),
					is_billing_contact: z.boolean().nullish(),
					company_id: replyId.nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		documents: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	'companies.replaceCategories': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		creation_date: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		comments: z.string().nullish(),
		is_prospect: z.boolean().nullish(),
		is_customer: z.boolean().nullish(),
		currency: z.string().nullish(),
		language: z.string().nullish(),
		thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		supplier_expense_accounting_code: z
			.union([z.number(), z.string()])
			.nullish(),
		intracommunity_number: z.string().nullish(),
		iban: z.string().nullish(),
		bic: z.string().nullish(),
		siret: z.union([z.number(), z.string()]).nullish(),
		internal_id: replyId.nullish(),
		isB2C: z.boolean().nullish(),
		is_disabled: z.boolean().nullish(),
		business_manager: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		categories: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					gender: z.union([z.number(), z.string()]).nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
					job: z.string().nullish(),
					is_billing_contact: z.boolean().nullish(),
					company_id: replyId.nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		documents: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	}),
	'companies.remove': z.null(),
	'companies.getMandateLink': z.looseObject({
		company_id: replyId.nullish(),
		mandate_signature_url: z.string().nullish(),
		has_active_mandate: z.boolean().nullish(),
	}),
	'companies.listMandates': z.array(
		z.looseObject({
			provider: z.string().nullish(),
			id: replyId.nullish(),
			provider_id: replyId.nullish(),
			status: z.string().nullish(),
			provider_status: z.string().nullish(),
			creation_date: z.string().nullish(),
			activation_date: z.string().nullish(),
			iban_last4: z.string().nullish(),
			debtor_name: z.string().nullish(),
			document_url: z.string().nullish(),
			last_direct_debit_date: z.string().nullish(),
			next_direct_debit_date: z.string().nullish(),
		}),
	),
	'companyCategories.list': z.array(
		z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
	),
	'companyCategories.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
	}),
	'addresses.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			contact_name: z.string().nullish(),
			company_name: z.string().nullish(),
			address_street: z.string().nullish(),
			address_zip_code: z.union([z.number(), z.string()]).nullish(),
			address_city: z.string().nullish(),
			address_country: z.string().nullish(),
			is_for_invoice: z.boolean().nullish(),
			is_for_delivery: z.boolean().nullish(),
			is_for_quotation: z.boolean().nullish(),
			company: z
				.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
				.nullish(),
		}),
	),
	'addresses.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		contact_name: z.string().nullish(),
		company_name: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		is_for_invoice: z.boolean().nullish(),
		is_for_delivery: z.boolean().nullish(),
		is_for_quotation: z.boolean().nullish(),
		company: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
	}),
	'addresses.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		contact_name: z.string().nullish(),
		company_name: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		address_country: z.string().nullish(),
		is_for_invoice: z.boolean().nullish(),
		is_for_delivery: z.boolean().nullish(),
		is_for_quotation: z.boolean().nullish(),
		company: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
	}),
	'addresses.remove': z.null(),
	'contacts.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			gender: z.union([z.number(), z.string()]).nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			email: z.string().nullish(),
			phone_number: z.string().nullish(),
			cellphone_number: z.string().nullish(),
			job: z.string().nullish(),
			is_billing_contact: z.boolean().nullish(),
			company_id: replyId.nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
	),
	'contacts.listByCompany': z.array(
		z.looseObject({
			id: replyId.nullish(),
			gender: z.union([z.number(), z.string()]).nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			email: z.string().nullish(),
			phone_number: z.string().nullish(),
			cellphone_number: z.string().nullish(),
			job: z.string().nullish(),
			is_billing_contact: z.boolean().nullish(),
			company_id: replyId.nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
	),
	'contacts.get': z.looseObject({
		id: identifier,
		gender: z.union([z.number(), z.string()]).nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		phone_number: z.string().nullish(),
		cellphone_number: z.string().nullish(),
		job: z.string().nullish(),
		is_billing_contact: z.boolean().nullish(),
		company_id: replyId.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'contacts.create': z.looseObject({
		id: identifier,
		gender: z.union([z.number(), z.string()]).nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		phone_number: z.string().nullish(),
		cellphone_number: z.string().nullish(),
		job: z.string().nullish(),
		is_billing_contact: z.boolean().nullish(),
		company_id: replyId.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'contacts.update': z.looseObject({
		id: identifier,
		gender: z.union([z.number(), z.string()]).nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		phone_number: z.string().nullish(),
		cellphone_number: z.string().nullish(),
		job: z.string().nullish(),
		is_billing_contact: z.boolean().nullish(),
		company_id: replyId.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'contacts.setEmail': z.looseObject({
		id: identifier,
		gender: z.union([z.number(), z.string()]).nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		phone_number: z.string().nullish(),
		cellphone_number: z.string().nullish(),
		job: z.string().nullish(),
		is_billing_contact: z.boolean().nullish(),
		company_id: replyId.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'contacts.setBillingContact': z.looseObject({
		id: identifier,
		gender: z.union([z.number(), z.string()]).nullish(),
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		phone_number: z.string().nullish(),
		cellphone_number: z.string().nullish(),
		job: z.string().nullish(),
		is_billing_contact: z.boolean().nullish(),
		company_id: replyId.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'contacts.remove': z.null(),
	'suppliers.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			company_id: replyId.nullish(),
			name: z.string().nullish(),
			prefered_tax_rate: z.string().nullish(),
			thirdparty_code: z.union([z.number(), z.string()]).nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			categories: z.array(z.string().nullable()).nullish(),
		}),
	),
	'suppliers.get': z.looseObject({
		id: identifier,
		company_id: replyId.nullish(),
		name: z.string().nullish(),
		prefered_tax_rate: z.string().nullish(),
		thirdparty_code: z.union([z.number(), z.string()]).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		categories: z.array(z.string().nullable()).nullish(),
	}),
	'suppliers.create': z.looseObject({
		id: identifier,
		company_id: replyId.nullish(),
		name: z.string().nullish(),
	}),
	'documents.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			company_id: replyId.nullish(),
			name: z.string().nullish(),
			external_url: z.string().nullish(),
			customer_portal_url: z.string().nullish(),
			creation_date: z.string().nullish(),
			send_date: z.string().nullish(),
			date_customer_answer: z.string().nullish(),
			electronic_signature_date: z.string().nullish(),
		}),
	),
	'documents.get': z.looseObject({
		id: identifier,
		company_id: replyId.nullish(),
		name: z.string().nullish(),
		external_url: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		creation_date: z.string().nullish(),
		send_date: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		electronic_signature_date: z.string().nullish(),
	}),
	'documents.download': FileOutputSchema,
	'documents.create': z.looseObject({
		id: identifier,
		company_id: replyId.nullish(),
		name: z.string().nullish(),
		external_url: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		creation_date: z.string().nullish(),
		send_date: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		electronic_signature_date: z.string().nullish(),
	}),
	'documents.update': z.looseObject({
		id: identifier,
		company_id: replyId.nullish(),
		name: z.string().nullish(),
		external_url: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		creation_date: z.string().nullish(),
		send_date: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		electronic_signature_date: z.string().nullish(),
	}),
	'bankTransactions.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			bank_account_id: replyId.nullish(),
			operation_date: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			counterparty_name: z.string().nullish(),
			currency_code: z.string().nullish(),
			description: z.string().nullish(),
			comments: z.string().nullish(),
			payment_nature_id: replyId.nullish(),
			payment_nature_name: z.string().nullish(),
			is_processed: z.boolean().nullish(),
			processed_date: z.string().nullish(),
			created_at: z.string().nullish(),
			invoices: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						payment_amount: z.union([z.number(), z.string()]).nullish(),
						payment_amount_main_currency: z
							.union([z.number(), z.string()])
							.nullish(),
					}),
				)
				.nullish(),
			expenses: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						payment_amount: z.union([z.number(), z.string()]).nullish(),
						payment_amount_main_currency: z
							.union([z.number(), z.string()])
							.nullish(),
					}),
				)
				.nullish(),
			diverse_operations: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						payment_amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			accounting_code: z
				.looseObject({
					code: z.union([z.number(), z.string()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'bankAccounts.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			currency_code: z.string().nullish(),
			balance: z.union([z.number(), z.string()]).nullish(),
			iban: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	'quotes.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			number: z.string().nullish(),
			title: z.string().nullish(),
			date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			sent_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			status: z.string().nullish(),
			date_customer_answer: z.string().nullish(),
			user_id: replyId.nullish(),
			company_id: replyId.nullish(),
			company_name: z.string().nullish(),
			project_id: replyId.nullish(),
			contract_id: replyId.nullish(),
			global_discount_amount: z.union([z.number(), z.string()]).nullish(),
			global_discount_amount_with_tax: z
				.union([z.number(), z.string()])
				.nullish(),
			global_discount_unit_is_percent: z.boolean().nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			tax_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			margin: z.union([z.number(), z.string()]).nullish(),
			payments_to_display_in_pdf: z
				.array(
					z.looseObject({
						amount: z.union([z.number(), z.string()]).nullish(),
						payment_nature_id: replyId.nullish(),
						payment_nature_name: z.string().nullish(),
						reference: z.string().nullish(),
					}),
				)
				.nullish(),
			electronic_signature_date: z.string().nullish(),
			global_discount_comments: z.string().nullish(),
			public_path: z.string().nullish(),
			customer_portal_url: z.string().nullish(),
			quotation_lines: z
				.array(
					z.looseObject({
						product_id: replyId.nullish(),
						product_internal_id: replyId.nullish(),
						product_code: z.string().nullish(),
						product_name: z.string().nullish(),
						title: z.string().nullish(),
						details: z.string().nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						unit: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						tax_rates: z
							.array(
								z.looseObject({
									rate: z.union([z.number(), z.string()]).nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						chapter: z.string().nullish(),
						line_discount_amount: z.union([z.number(), z.string()]).nullish(),
						line_discount_amount_with_tax: z
							.union([z.number(), z.string()])
							.nullish(),
						line_discount_unit_is_percent: z.boolean().nullish(),
						tax_amount: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
						margin: z.union([z.number(), z.string()]).nullish(),
						unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'quotes.listByCompany': z.array(
		z.looseObject({
			id: replyId.nullish(),
			number: z.string().nullish(),
			title: z.string().nullish(),
			date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			sent_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			status: z.string().nullish(),
			date_customer_answer: z.string().nullish(),
			user_id: replyId.nullish(),
			company_id: replyId.nullish(),
			company_name: z.string().nullish(),
			project_id: replyId.nullish(),
			contract_id: replyId.nullish(),
			global_discount_amount: z.union([z.number(), z.string()]).nullish(),
			global_discount_amount_with_tax: z
				.union([z.number(), z.string()])
				.nullish(),
			global_discount_unit_is_percent: z.boolean().nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			tax_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			margin: z.union([z.number(), z.string()]).nullish(),
			payments_to_display_in_pdf: z
				.array(
					z.looseObject({
						amount: z.union([z.number(), z.string()]).nullish(),
						payment_nature_id: replyId.nullish(),
						payment_nature_name: z.string().nullish(),
						reference: z.string().nullish(),
					}),
				)
				.nullish(),
			electronic_signature_date: z.string().nullish(),
			global_discount_comments: z.string().nullish(),
			public_path: z.string().nullish(),
			customer_portal_url: z.string().nullish(),
			quotation_lines: z
				.array(
					z.looseObject({
						product_id: replyId.nullish(),
						product_internal_id: replyId.nullish(),
						product_code: z.string().nullish(),
						product_name: z.string().nullish(),
						title: z.string().nullish(),
						details: z.string().nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						unit: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						tax_rates: z
							.array(
								z.looseObject({
									rate: z.union([z.number(), z.string()]).nullish(),
									name: z.string().nullish(),
								}),
							)
							.nullish(),
						chapter: z.string().nullish(),
						line_discount_amount: z.union([z.number(), z.string()]).nullish(),
						line_discount_amount_with_tax: z
							.union([z.number(), z.string()])
							.nullish(),
						line_discount_unit_is_percent: z.boolean().nullish(),
						tax_amount: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
						margin: z.union([z.number(), z.string()]).nullish(),
						unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'quotes.get': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		expiry_date: z.string().nullish(),
		sent_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		status: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		user_id: replyId.nullish(),
		company_id: replyId.nullish(),
		company_name: z.string().nullish(),
		project_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		payments_to_display_in_pdf: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					payment_nature_id: replyId.nullish(),
					payment_nature_name: z.string().nullish(),
					reference: z.string().nullish(),
				}),
			)
			.nullish(),
		electronic_signature_date: z.string().nullish(),
		global_discount_comments: z.string().nullish(),
		public_path: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		quotation_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
					product_name: z.string().nullish(),
					title: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					tax_rates: z
						.array(
							z.looseObject({
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					chapter: z.string().nullish(),
					line_discount_amount: z.union([z.number(), z.string()]).nullish(),
					line_discount_amount_with_tax: z
						.union([z.number(), z.string()])
						.nullish(),
					line_discount_unit_is_percent: z.boolean().nullish(),
					tax_amount: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					margin: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'quotes.create': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		expiry_date: z.string().nullish(),
		sent_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		status: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		user_id: replyId.nullish(),
		company_id: replyId.nullish(),
		company_name: z.string().nullish(),
		project_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		payments_to_display_in_pdf: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					payment_nature_id: replyId.nullish(),
					payment_nature_name: z.string().nullish(),
					reference: z.string().nullish(),
				}),
			)
			.nullish(),
		electronic_signature_date: z.string().nullish(),
		global_discount_comments: z.string().nullish(),
		public_path: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		quotation_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
					product_name: z.string().nullish(),
					title: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					tax_rates: z
						.array(
							z.looseObject({
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					chapter: z.string().nullish(),
					line_discount_amount: z.union([z.number(), z.string()]).nullish(),
					line_discount_amount_with_tax: z
						.union([z.number(), z.string()])
						.nullish(),
					line_discount_unit_is_percent: z.boolean().nullish(),
					tax_amount: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					margin: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'quotes.update': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		expiry_date: z.string().nullish(),
		sent_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		status: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		user_id: replyId.nullish(),
		company_id: replyId.nullish(),
		company_name: z.string().nullish(),
		project_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		payments_to_display_in_pdf: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					payment_nature_id: replyId.nullish(),
					payment_nature_name: z.string().nullish(),
					reference: z.string().nullish(),
				}),
			)
			.nullish(),
		electronic_signature_date: z.string().nullish(),
		global_discount_comments: z.string().nullish(),
		public_path: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		quotation_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
					product_name: z.string().nullish(),
					title: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					tax_rates: z
						.array(
							z.looseObject({
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					chapter: z.string().nullish(),
					line_discount_amount: z.union([z.number(), z.string()]).nullish(),
					line_discount_amount_with_tax: z
						.union([z.number(), z.string()])
						.nullish(),
					line_discount_unit_is_percent: z.boolean().nullish(),
					tax_amount: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					margin: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'quotes.accept': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		expiry_date: z.string().nullish(),
		sent_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		status: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		user_id: replyId.nullish(),
		company_id: replyId.nullish(),
		company_name: z.string().nullish(),
		project_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		payments_to_display_in_pdf: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					payment_nature_id: replyId.nullish(),
					payment_nature_name: z.string().nullish(),
					reference: z.string().nullish(),
				}),
			)
			.nullish(),
		electronic_signature_date: z.string().nullish(),
		global_discount_comments: z.string().nullish(),
		public_path: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		quotation_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
					product_name: z.string().nullish(),
					title: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					tax_rates: z
						.array(
							z.looseObject({
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					chapter: z.string().nullish(),
					line_discount_amount: z.union([z.number(), z.string()]).nullish(),
					line_discount_amount_with_tax: z
						.union([z.number(), z.string()])
						.nullish(),
					line_discount_unit_is_percent: z.boolean().nullish(),
					tax_amount: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					margin: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'quotes.refuse': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		expiry_date: z.string().nullish(),
		sent_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		status: z.string().nullish(),
		date_customer_answer: z.string().nullish(),
		user_id: replyId.nullish(),
		company_id: replyId.nullish(),
		company_name: z.string().nullish(),
		project_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		payments_to_display_in_pdf: z
			.array(
				z.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					payment_nature_id: replyId.nullish(),
					payment_nature_name: z.string().nullish(),
					reference: z.string().nullish(),
				}),
			)
			.nullish(),
		electronic_signature_date: z.string().nullish(),
		global_discount_comments: z.string().nullish(),
		public_path: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		quotation_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
					product_name: z.string().nullish(),
					title: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					tax_rates: z
						.array(
							z.looseObject({
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					chapter: z.string().nullish(),
					line_discount_amount: z.union([z.number(), z.string()]).nullish(),
					line_discount_amount_with_tax: z
						.union([z.number(), z.string()])
						.nullish(),
					line_discount_unit_is_percent: z.boolean().nullish(),
					tax_amount: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					margin: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'orders.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			expected_delivery_date: z.string().nullish(),
			actual_delivery_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			first_invoice_planned_date: z.string().nullish(),
			theme_id: replyId.nullish(),
			invoice_address_id: replyId.nullish(),
			delivery_address_id: replyId.nullish(),
			reference: z.string().nullish(),
			generate_and_send_recurring_invoices: z
				.union([z.number(), z.string()])
				.nullish(),
			invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			preauthorized_debit: z.boolean().nullish(),
			project: z
				.looseObject({
					id: replyId.nullish(),
					number: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			quotation: z
				.looseObject({
					id: replyId.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					chapters: z
						.array(
							z.looseObject({
								order_number: z.union([z.number(), z.string()]).nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			invoices_id: z.array(replyId.nullable()).nullish(),
			contract_forecasts: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						title: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						frequency_in_months: z.union([z.number(), z.string()]).nullish(),
						generate_and_send_recurring_invoices: z
							.union([z.number(), z.string()])
							.nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			products: z.array(z.json()).nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			company: z
				.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					thirdparty_code: z.string().nullish(),
					comments: z.string().nullish(),
					is_supplier: z.boolean().nullish(),
					is_prospect: z.boolean().nullish(),
					is_customer: z.boolean().nullish(),
					address_street: z.string().nullish(),
					address_zip_code: z.union([z.number(), z.string()]).nullish(),
					address_city: z.string().nullish(),
					address_region: z.string().nullish(),
					address_country: z.string().nullish(),
				})
				.nullish(),
			delivery_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					street: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			invoice_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					street: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'orders.listByCompany': z.array(
		z.looseObject({
			id: replyId.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			expected_delivery_date: z.string().nullish(),
			actual_delivery_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			first_invoice_planned_date: z.string().nullish(),
			theme_id: replyId.nullish(),
			invoice_address_id: replyId.nullish(),
			delivery_address_id: replyId.nullish(),
			reference: z.string().nullish(),
			generate_and_send_recurring_invoices: z
				.union([z.number(), z.string()])
				.nullish(),
			invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			preauthorized_debit: z.boolean().nullish(),
			project: z
				.looseObject({
					id: replyId.nullish(),
					number: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			quotation: z
				.looseObject({
					id: replyId.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					chapters: z
						.array(
							z.looseObject({
								order_number: z.union([z.number(), z.string()]).nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			invoices_id: z.array(replyId.nullable()).nullish(),
			contract_forecasts: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						title: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						frequency_in_months: z.union([z.number(), z.string()]).nullish(),
						generate_and_send_recurring_invoices: z
							.union([z.number(), z.string()])
							.nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			products: z.array(z.json()).nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			company: z
				.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					thirdparty_code: z.string().nullish(),
					comments: z.string().nullish(),
					is_supplier: z.boolean().nullish(),
					is_prospect: z.boolean().nullish(),
					is_customer: z.boolean().nullish(),
					address_street: z.string().nullish(),
					address_zip_code: z.union([z.number(), z.string()]).nullish(),
					address_city: z.string().nullish(),
					address_region: z.string().nullish(),
					address_country: z.string().nullish(),
				})
				.nullish(),
			delivery_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					street: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			invoice_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					street: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'orders.get': z.looseObject({
		id: identifier,
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		expected_delivery_date: z.string().nullish(),
		actual_delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		theme_id: replyId.nullish(),
		invoice_address_id: replyId.nullish(),
		delivery_address_id: replyId.nullish(),
		reference: z.string().nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		preauthorized_debit: z.boolean().nullish(),
		project: z
			.looseObject({
				id: replyId.nullish(),
				number: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		quotation: z
			.looseObject({
				id: replyId.nullish(),
				pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
				chapters: z
					.array(
						z.looseObject({
							order_number: z.union([z.number(), z.string()]).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		contract_forecasts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					title: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					frequency_in_months: z.union([z.number(), z.string()]).nullish(),
					generate_and_send_recurring_invoices: z
						.union([z.number(), z.string()])
						.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		products: z.array(z.json()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				thirdparty_code: z.string().nullish(),
				comments: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
				address_street: z.string().nullish(),
				address_zip_code: z.union([z.number(), z.string()]).nullish(),
				address_city: z.string().nullish(),
				address_region: z.string().nullish(),
				address_country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'orders.create': z.looseObject({
		id: identifier,
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		expected_delivery_date: z.string().nullish(),
		actual_delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		theme_id: replyId.nullish(),
		invoice_address_id: replyId.nullish(),
		delivery_address_id: replyId.nullish(),
		reference: z.string().nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		preauthorized_debit: z.boolean().nullish(),
		project: z
			.looseObject({
				id: replyId.nullish(),
				number: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		quotation: z
			.looseObject({
				id: replyId.nullish(),
				pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
				chapters: z
					.array(
						z.looseObject({
							order_number: z.union([z.number(), z.string()]).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		contract_forecasts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					title: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					frequency_in_months: z.union([z.number(), z.string()]).nullish(),
					generate_and_send_recurring_invoices: z
						.union([z.number(), z.string()])
						.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		products: z.array(z.json()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				thirdparty_code: z.string().nullish(),
				comments: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
				address_street: z.string().nullish(),
				address_zip_code: z.union([z.number(), z.string()]).nullish(),
				address_city: z.string().nullish(),
				address_region: z.string().nullish(),
				address_country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'orders.createRecurring': z.looseObject({
		id: identifier,
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		expected_delivery_date: z.string().nullish(),
		actual_delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		theme_id: replyId.nullish(),
		invoice_address_id: replyId.nullish(),
		delivery_address_id: replyId.nullish(),
		reference: z.string().nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		preauthorized_debit: z.boolean().nullish(),
		project: z
			.looseObject({
				id: replyId.nullish(),
				number: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		quotation: z
			.looseObject({
				id: replyId.nullish(),
				pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
				chapters: z
					.array(
						z.looseObject({
							order_number: z.union([z.number(), z.string()]).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		contract_forecasts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					title: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					frequency_in_months: z.union([z.number(), z.string()]).nullish(),
					generate_and_send_recurring_invoices: z
						.union([z.number(), z.string()])
						.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		products: z.array(z.json()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				thirdparty_code: z.string().nullish(),
				comments: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
				address_street: z.string().nullish(),
				address_zip_code: z.union([z.number(), z.string()]).nullish(),
				address_city: z.string().nullish(),
				address_region: z.string().nullish(),
				address_country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'orders.update': z.looseObject({
		id: identifier,
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		expected_delivery_date: z.string().nullish(),
		actual_delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		theme_id: replyId.nullish(),
		invoice_address_id: replyId.nullish(),
		delivery_address_id: replyId.nullish(),
		reference: z.string().nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		preauthorized_debit: z.boolean().nullish(),
		project: z
			.looseObject({
				id: replyId.nullish(),
				number: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		quotation: z
			.looseObject({
				id: replyId.nullish(),
				pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
				chapters: z
					.array(
						z.looseObject({
							order_number: z.union([z.number(), z.string()]).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		contract_forecasts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					title: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					frequency_in_months: z.union([z.number(), z.string()]).nullish(),
					generate_and_send_recurring_invoices: z
						.union([z.number(), z.string()])
						.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		products: z.array(z.json()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				thirdparty_code: z.string().nullish(),
				comments: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
				address_street: z.string().nullish(),
				address_zip_code: z.union([z.number(), z.string()]).nullish(),
				address_city: z.string().nullish(),
				address_region: z.string().nullish(),
				address_country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'orders.updateBilling': z.looseObject({
		id: identifier,
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		expected_delivery_date: z.string().nullish(),
		actual_delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		theme_id: replyId.nullish(),
		invoice_address_id: replyId.nullish(),
		delivery_address_id: replyId.nullish(),
		reference: z.string().nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		preauthorized_debit: z.boolean().nullish(),
		project: z
			.looseObject({
				id: replyId.nullish(),
				number: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		quotation: z
			.looseObject({
				id: replyId.nullish(),
				pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
				chapters: z
					.array(
						z.looseObject({
							order_number: z.union([z.number(), z.string()]).nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		contract_forecasts: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					title: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					frequency_in_months: z.union([z.number(), z.string()]).nullish(),
					generate_and_send_recurring_invoices: z
						.union([z.number(), z.string()])
						.nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		products: z.array(z.json()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				thirdparty_code: z.string().nullish(),
				comments: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
				address_street: z.string().nullish(),
				address_zip_code: z.union([z.number(), z.string()]).nullish(),
				address_city: z.string().nullish(),
				address_region: z.string().nullish(),
				address_country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'orders.remove': z.null(),
	'orderForecasts.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			contract_id: replyId.nullish(),
			title: z.string().nullish(),
			first_invoice_planned_date: z.string().nullish(),
			end_date: z.string().nullish(),
			invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			generate_and_send_recurring_invoices: z
				.union([z.number(), z.string()])
				.nullish(),
			next_invoice_date: z.string().nullish(),
			products: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						product_code: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						price_with_tax: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						tax_rate_ids: z
							.array(z.union([z.number(), z.string()]).nullable())
							.nullish(),
						tax_rates: z
							.array(z.union([z.number(), z.string()]).nullable())
							.nullish(),
						discount_percent: z.union([z.number(), z.string()]).nullish(),
						discount_flat: z.union([z.number(), z.string()]).nullish(),
						unit_job_costing: z.union([z.number(), z.string()]).nullish(),
						chapter: z.string().nullish(),
					}),
				)
				.nullish(),
			chapters: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						page_break_before: z.boolean().nullish(),
					}),
				)
				.nullish(),
			global_discount_amount: z.union([z.number(), z.string()]).nullish(),
			global_discount_amount_with_tax: z
				.union([z.number(), z.string()])
				.nullish(),
			global_discount_unit_is_percent: z.boolean().nullish(),
			global_discount_comments: z.string().nullish(),
			advance_type: z.string().nullish(),
			advance_amount: z.union([z.number(), z.string()]).nullish(),
			advance_unit_is_percent: z.boolean().nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			invoices_id: z.array(replyId.nullable()).nullish(),
			is_totally_billed: z.boolean().nullish(),
		}),
	),
	'orderForecasts.get': z.looseObject({
		id: identifier,
		contract_id: replyId.nullish(),
		title: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		end_date: z.string().nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		next_invoice_date: z.string().nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_code: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					price_with_tax: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					tax_rate_ids: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					tax_rates: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					discount_percent: z.union([z.number(), z.string()]).nullish(),
					discount_flat: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					chapter: z.string().nullish(),
				}),
			)
			.nullish(),
		chapters: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					page_break_before: z.boolean().nullish(),
				}),
			)
			.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		global_discount_comments: z.string().nullish(),
		advance_type: z.string().nullish(),
		advance_amount: z.union([z.number(), z.string()]).nullish(),
		advance_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		is_totally_billed: z.boolean().nullish(),
	}),
	'orderForecasts.create': z.looseObject({
		id: identifier,
		contract_id: replyId.nullish(),
		title: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		end_date: z.string().nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		next_invoice_date: z.string().nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_code: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					price_with_tax: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					tax_rate_ids: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					tax_rates: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					discount_percent: z.union([z.number(), z.string()]).nullish(),
					discount_flat: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					chapter: z.string().nullish(),
				}),
			)
			.nullish(),
		chapters: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					page_break_before: z.boolean().nullish(),
				}),
			)
			.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		global_discount_comments: z.string().nullish(),
		advance_type: z.string().nullish(),
		advance_amount: z.union([z.number(), z.string()]).nullish(),
		advance_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		is_totally_billed: z.boolean().nullish(),
	}),
	'orderForecasts.update': z.looseObject({
		id: identifier,
		contract_id: replyId.nullish(),
		title: z.string().nullish(),
		first_invoice_planned_date: z.string().nullish(),
		end_date: z.string().nullish(),
		invoice_frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		generate_and_send_recurring_invoices: z
			.union([z.number(), z.string()])
			.nullish(),
		next_invoice_date: z.string().nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_code: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					price_with_tax: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					tax_rate_ids: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					tax_rates: z
						.array(z.union([z.number(), z.string()]).nullable())
						.nullish(),
					discount_percent: z.union([z.number(), z.string()]).nullish(),
					discount_flat: z.union([z.number(), z.string()]).nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					chapter: z.string().nullish(),
				}),
			)
			.nullish(),
		chapters: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					page_break_before: z.boolean().nullish(),
				}),
			)
			.nullish(),
		global_discount_amount: z.union([z.number(), z.string()]).nullish(),
		global_discount_amount_with_tax: z
			.union([z.number(), z.string()])
			.nullish(),
		global_discount_unit_is_percent: z.boolean().nullish(),
		global_discount_comments: z.string().nullish(),
		advance_type: z.string().nullish(),
		advance_amount: z.union([z.number(), z.string()]).nullish(),
		advance_unit_is_percent: z.boolean().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		invoices_id: z.array(replyId.nullable()).nullish(),
		is_totally_billed: z.boolean().nullish(),
	}),
	'orderForecasts.remove': z.null(),
	'invoices.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			number: z.string().nullish(),
			date: z.string().nullish(),
			sent_date: z.string().nullish(),
			due_date: z.string().nullish(),
			paid_date: z.string().nullish(),
			delivery_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			tax_amount: z.union([z.number(), z.string()]).nullish(),
			total: z.union([z.number(), z.string()]).nullish(),
			deposits: z
				.looseObject({
					deposit_percent: z.union([z.number(), z.string()]).nullish(),
					deposit_flat: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			advance_type: z.string().nullish(),
			discounts: z
				.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					amount_with_tax: z.union([z.number(), z.string()]).nullish(),
					comments: z.string().nullish(),
				})
				.nullish(),
			taxes: z
				.array(
					z.looseObject({
						rate: z.union([z.number(), z.string()]).nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			currency: z.string().nullish(),
			margin: z.union([z.number(), z.string()]).nullish(),
			mandatory_mentions: z.string().nullish(),
			payment_terms: z.string().nullish(),
			theme_id: replyId.nullish(),
			outstanding_amount: z.union([z.number(), z.string()]).nullish(),
			frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			business_user: z.string().nullish(),
			public_path: z.string().nullish(),
			paid_invoice_pdf: z.string().nullish(),
			customer_portal_url: z.string().nullish(),
			contract_id: replyId.nullish(),
			project_id: replyId.nullish(),
			is_imported: z.boolean().nullish(),
			invoice_lines: z
				.array(
					z.looseObject({
						product_id: replyId.nullish(),
						product_name: z.string().nullish(),
						product_code: z.string().nullish(),
						name: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						unit: z.string().nullish(),
						details: z.string().nullish(),
						total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
						chapter: z.string().nullish(),
						accounting_code: z.string().nullish(),
						unit_job_costing: z.union([z.number(), z.string()]).nullish(),
						taxes: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									rate: z.union([z.number(), z.string()]).nullish(),
									name: z.string().nullish(),
									accounting_code: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
						discounts: z
							.array(
								z.looseObject({
									amount: z.union([z.number(), z.string()]).nullish(),
									amount_with_tax: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			company: z
				.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					is_supplier: z.boolean().nullish(),
					is_prospect: z.boolean().nullish(),
					is_customer: z.boolean().nullish(),
				})
				.nullish(),
			billing_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			delivery_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'invoices.listByCompany': z.array(
		z.looseObject({
			id: replyId.nullish(),
			number: z.string().nullish(),
			date: z.string().nullish(),
			sent_date: z.string().nullish(),
			due_date: z.string().nullish(),
			paid_date: z.string().nullish(),
			delivery_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			tax_amount: z.union([z.number(), z.string()]).nullish(),
			total: z.union([z.number(), z.string()]).nullish(),
			deposits: z
				.looseObject({
					deposit_percent: z.union([z.number(), z.string()]).nullish(),
					deposit_flat: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			advance_type: z.string().nullish(),
			discounts: z
				.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					amount_with_tax: z.union([z.number(), z.string()]).nullish(),
					comments: z.string().nullish(),
				})
				.nullish(),
			taxes: z
				.array(
					z.looseObject({
						rate: z.union([z.number(), z.string()]).nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			currency: z.string().nullish(),
			margin: z.union([z.number(), z.string()]).nullish(),
			mandatory_mentions: z.string().nullish(),
			payment_terms: z.string().nullish(),
			theme_id: replyId.nullish(),
			outstanding_amount: z.union([z.number(), z.string()]).nullish(),
			frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			business_user: z.string().nullish(),
			public_path: z.string().nullish(),
			paid_invoice_pdf: z.string().nullish(),
			customer_portal_url: z.string().nullish(),
			contract_id: replyId.nullish(),
			project_id: replyId.nullish(),
			is_imported: z.boolean().nullish(),
			invoice_lines: z
				.array(
					z.looseObject({
						product_id: replyId.nullish(),
						product_name: z.string().nullish(),
						product_code: z.string().nullish(),
						name: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						unit: z.string().nullish(),
						details: z.string().nullish(),
						total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
						chapter: z.string().nullish(),
						accounting_code: z.string().nullish(),
						unit_job_costing: z.union([z.number(), z.string()]).nullish(),
						taxes: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									rate: z.union([z.number(), z.string()]).nullish(),
									name: z.string().nullish(),
									accounting_code: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
						discounts: z
							.array(
								z.looseObject({
									amount: z.union([z.number(), z.string()]).nullish(),
									amount_with_tax: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			company: z
				.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					is_supplier: z.boolean().nullish(),
					is_prospect: z.boolean().nullish(),
					is_customer: z.boolean().nullish(),
				})
				.nullish(),
			billing_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			delivery_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					zip_code: z.union([z.number(), z.string()]).nullish(),
					city: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'invoices.get': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		date: z.string().nullish(),
		sent_date: z.string().nullish(),
		due_date: z.string().nullish(),
		paid_date: z.string().nullish(),
		delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		deposits: z
			.looseObject({
				deposit_percent: z.union([z.number(), z.string()]).nullish(),
				deposit_flat: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		advance_type: z.string().nullish(),
		discounts: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				amount_with_tax: z.union([z.number(), z.string()]).nullish(),
				comments: z.string().nullish(),
			})
			.nullish(),
		taxes: z
			.array(
				z.looseObject({
					rate: z.union([z.number(), z.string()]).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		mandatory_mentions: z.string().nullish(),
		payment_terms: z.string().nullish(),
		theme_id: replyId.nullish(),
		outstanding_amount: z.union([z.number(), z.string()]).nullish(),
		frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		business_user: z.string().nullish(),
		public_path: z.string().nullish(),
		paid_invoice_pdf: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		contract_id: replyId.nullish(),
		project_id: replyId.nullish(),
		is_imported: z.boolean().nullish(),
		invoice_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_name: z.string().nullish(),
					product_code: z.string().nullish(),
					name: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					details: z.string().nullish(),
					total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					chapter: z.string().nullish(),
					accounting_code: z.string().nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					taxes: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
								accounting_code: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					discounts: z
						.array(
							z.looseObject({
								amount: z.union([z.number(), z.string()]).nullish(),
								amount_with_tax: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		billing_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'invoices.download': FileOutputSchema,
	'invoices.create': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		date: z.string().nullish(),
		sent_date: z.string().nullish(),
		due_date: z.string().nullish(),
		paid_date: z.string().nullish(),
		delivery_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total: z.union([z.number(), z.string()]).nullish(),
		deposits: z
			.looseObject({
				deposit_percent: z.union([z.number(), z.string()]).nullish(),
				deposit_flat: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		advance_type: z.string().nullish(),
		discounts: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				amount_with_tax: z.union([z.number(), z.string()]).nullish(),
				comments: z.string().nullish(),
			})
			.nullish(),
		taxes: z
			.array(
				z.looseObject({
					rate: z.union([z.number(), z.string()]).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		currency: z.string().nullish(),
		margin: z.union([z.number(), z.string()]).nullish(),
		mandatory_mentions: z.string().nullish(),
		payment_terms: z.string().nullish(),
		theme_id: replyId.nullish(),
		outstanding_amount: z.union([z.number(), z.string()]).nullish(),
		frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		business_user: z.string().nullish(),
		public_path: z.string().nullish(),
		paid_invoice_pdf: z.string().nullish(),
		customer_portal_url: z.string().nullish(),
		contract_id: replyId.nullish(),
		project_id: replyId.nullish(),
		is_imported: z.boolean().nullish(),
		invoice_lines: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					product_name: z.string().nullish(),
					product_code: z.string().nullish(),
					name: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					unit: z.string().nullish(),
					details: z.string().nullish(),
					total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					chapter: z.string().nullish(),
					accounting_code: z.string().nullish(),
					unit_job_costing: z.union([z.number(), z.string()]).nullish(),
					taxes: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								rate: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
								accounting_code: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					discounts: z
						.array(
							z.looseObject({
								amount: z.union([z.number(), z.string()]).nullish(),
								amount_with_tax: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		billing_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				zip_code: z.union([z.number(), z.string()]).nullish(),
				city: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
	}),
	'themes.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			payment_terms: z.string().nullish(),
			mandatory_mentions: z.string().nullish(),
		}),
	),
	'invoicePayments.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			invoice_id: replyId.nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			date: z.string().nullish(),
			reference: z.string().nullish(),
			nature: z.string().nullish(),
			bank_transactions: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						operation_date: z.string().nullish(),
						amount: z.string().nullish(),
						description: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'invoicePayments.create': z.looseObject({
		id: identifier,
		invoice_id: replyId.nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		date: z.string().nullish(),
		reference: z.string().nullish(),
		nature: z.string().nullish(),
		bank_transactions: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					operation_date: z.string().nullish(),
					amount: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'deliveryNotes.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			delivery_form_date: z.string().nullish(),
			title: z.string().nullish(),
			file_name: z.string().nullish(),
			comment: z.string().nullish(),
			address: z
				.array(
					z.looseObject({
						delivery_address_company_name: z.string().nullish(),
						delivery_address_contact_name: z.string().nullish(),
						delivery_address_street: z.string().nullish(),
						delivery_address_town: z.string().nullish(),
						delivery_address_zip_code: z.string().nullish(),
						delivery_address_country: z.string().nullish(),
					}),
				)
				.nullish(),
			products: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						name: z.string().nullish(),
						product_code: z.string().nullish(),
						description: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						price_with_tax: z.union([z.number(), z.string()]).nullish(),
						tax_rate: z.union([z.number(), z.string()]).nullish(),
						accounting_code: z.string().nullish(),
						type: z.string().nullish(),
						category: z.string().nullish(),
						job_costing: z.union([z.number(), z.string()]).nullish(),
						tax_deee: z.union([z.number(), z.string()]).nullish(),
						eco_participation: z.union([z.number(), z.string()]).nullish(),
						location: z.string().nullish(),
						unit: z.string().nullish(),
						disabled: z.boolean().nullish(),
						internal_id: replyId.nullish(),
						stock: z.union([z.number(), z.string()]).nullish(),
						stock_threshold: z.union([z.number(), z.string()]).nullish(),
						weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
						custom_fields: z
							.looseObject({
								customFieldName: z.json().nullish(),
								myCustomField: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			delivery_form_lines: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						product_id: replyId.nullish(),
						name: z.string().nullish(),
						details: z.string().nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			company_id: replyId.nullish(),
			contract_id: replyId.nullish(),
			invoice_id: replyId.nullish(),
			project_id: replyId.nullish(),
		}),
	),
	'deliveryNotes.get': z.looseObject({
		id: identifier,
		delivery_form_date: z.string().nullish(),
		title: z.string().nullish(),
		file_name: z.string().nullish(),
		comment: z.string().nullish(),
		address: z
			.array(
				z.looseObject({
					delivery_address_company_name: z.string().nullish(),
					delivery_address_contact_name: z.string().nullish(),
					delivery_address_street: z.string().nullish(),
					delivery_address_town: z.string().nullish(),
					delivery_address_zip_code: z.string().nullish(),
					delivery_address_country: z.string().nullish(),
				}),
			)
			.nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					product_code: z.string().nullish(),
					description: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					price_with_tax: z.union([z.number(), z.string()]).nullish(),
					tax_rate: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
					type: z.string().nullish(),
					category: z.string().nullish(),
					job_costing: z.union([z.number(), z.string()]).nullish(),
					tax_deee: z.union([z.number(), z.string()]).nullish(),
					eco_participation: z.union([z.number(), z.string()]).nullish(),
					location: z.string().nullish(),
					unit: z.string().nullish(),
					disabled: z.boolean().nullish(),
					internal_id: replyId.nullish(),
					stock: z.union([z.number(), z.string()]).nullish(),
					stock_threshold: z.union([z.number(), z.string()]).nullish(),
					weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		delivery_form_lines: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_id: replyId.nullish(),
					name: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		company_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		invoice_id: replyId.nullish(),
		project_id: replyId.nullish(),
	}),
	'deliveryNotes.download': FileOutputSchema,
	'deliveryNotes.create': z.looseObject({
		id: identifier,
		delivery_form_date: z.string().nullish(),
		title: z.string().nullish(),
		file_name: z.string().nullish(),
		comment: z.string().nullish(),
		address: z
			.array(
				z.looseObject({
					delivery_address_company_name: z.string().nullish(),
					delivery_address_contact_name: z.string().nullish(),
					delivery_address_street: z.string().nullish(),
					delivery_address_town: z.string().nullish(),
					delivery_address_zip_code: z.string().nullish(),
					delivery_address_country: z.string().nullish(),
				}),
			)
			.nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					product_code: z.string().nullish(),
					description: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					price_with_tax: z.union([z.number(), z.string()]).nullish(),
					tax_rate: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
					type: z.string().nullish(),
					category: z.string().nullish(),
					job_costing: z.union([z.number(), z.string()]).nullish(),
					tax_deee: z.union([z.number(), z.string()]).nullish(),
					eco_participation: z.union([z.number(), z.string()]).nullish(),
					location: z.string().nullish(),
					unit: z.string().nullish(),
					disabled: z.boolean().nullish(),
					internal_id: replyId.nullish(),
					stock: z.union([z.number(), z.string()]).nullish(),
					stock_threshold: z.union([z.number(), z.string()]).nullish(),
					weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		delivery_form_lines: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_id: replyId.nullish(),
					name: z.string().nullish(),
					details: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		company_id: replyId.nullish(),
		contract_id: replyId.nullish(),
		invoice_id: replyId.nullish(),
		project_id: replyId.nullish(),
	}),
	'expenses.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			title: z.string().nullish(),
			date: z.string().nullish(),
			number: z.string().nullish(),
			creation_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			paid_date: z.string().nullish(),
			expected_payment_date: z.string().nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			pre_tax_amount_main_currency: z.union([z.number(), z.string()]).nullish(),
			tax_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			left_to_pay: z.union([z.number(), z.string()]).nullish(),
			to_process: z.boolean().nullish(),
			is_electronic_invoice: z.boolean().nullish(),
			is_refused: z.boolean().nullish(),
			refused_date: z.string().nullish(),
			rejection_reason: z.string().nullish(),
			electronic_invoice_status: z.string().nullish(),
			currency: z.string().nullish(),
			accounting_code: z.string().nullish(),
			accounting_code_name: z.string().nullish(),
			supplier_contract_id: replyId.nullish(),
			supplier_id: replyId.nullish(),
			supplier_name: z.string().nullish(),
			company_id: replyId.nullish(),
			project_id: replyId.nullish(),
			projects: z
				.array(
					z.looseObject({
						project_id: replyId.nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			workforce_id: replyId.nullish(),
			payslip_id: replyId.nullish(),
			public_path: z.string().nullish(),
			expense_lines: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						accounting_code: z.string().nullish(),
						product_id: replyId.nullish(),
					}),
				)
				.nullish(),
			tax_rates: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						name: z.string().nullish(),
						tax_rate: z.union([z.number(), z.string()]).nullish(),
						accounting_code: z.union([z.number(), z.string()]).nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'expenses.get': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		date: z.string().nullish(),
		number: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		paid_date: z.string().nullish(),
		expected_payment_date: z.string().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		pre_tax_amount_main_currency: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		left_to_pay: z.union([z.number(), z.string()]).nullish(),
		to_process: z.boolean().nullish(),
		is_electronic_invoice: z.boolean().nullish(),
		is_refused: z.boolean().nullish(),
		refused_date: z.string().nullish(),
		rejection_reason: z.string().nullish(),
		electronic_invoice_status: z.string().nullish(),
		currency: z.string().nullish(),
		accounting_code: z.string().nullish(),
		accounting_code_name: z.string().nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier_id: replyId.nullish(),
		supplier_name: z.string().nullish(),
		company_id: replyId.nullish(),
		project_id: replyId.nullish(),
		projects: z
			.array(
				z.looseObject({
					project_id: replyId.nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		workforce_id: replyId.nullish(),
		payslip_id: replyId.nullish(),
		public_path: z.string().nullish(),
		expense_lines: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
					product_id: replyId.nullish(),
				}),
			)
			.nullish(),
		tax_rates: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					tax_rate: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.union([z.number(), z.string()]).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'expenses.create': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		date: z.string().nullish(),
		number: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		paid_date: z.string().nullish(),
		expected_payment_date: z.string().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		pre_tax_amount_main_currency: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		left_to_pay: z.union([z.number(), z.string()]).nullish(),
		to_process: z.boolean().nullish(),
		is_electronic_invoice: z.boolean().nullish(),
		is_refused: z.boolean().nullish(),
		refused_date: z.string().nullish(),
		rejection_reason: z.string().nullish(),
		electronic_invoice_status: z.string().nullish(),
		currency: z.string().nullish(),
		accounting_code: z.string().nullish(),
		accounting_code_name: z.string().nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier_id: replyId.nullish(),
		supplier_name: z.string().nullish(),
		company_id: replyId.nullish(),
		project_id: replyId.nullish(),
		projects: z
			.array(
				z.looseObject({
					project_id: replyId.nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		workforce_id: replyId.nullish(),
		payslip_id: replyId.nullish(),
		public_path: z.string().nullish(),
		expense_lines: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
					product_id: replyId.nullish(),
				}),
			)
			.nullish(),
		tax_rates: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					tax_rate: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.union([z.number(), z.string()]).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'expenses.update': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		date: z.string().nullish(),
		number: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		paid_date: z.string().nullish(),
		expected_payment_date: z.string().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		pre_tax_amount_main_currency: z.union([z.number(), z.string()]).nullish(),
		tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		left_to_pay: z.union([z.number(), z.string()]).nullish(),
		to_process: z.boolean().nullish(),
		is_electronic_invoice: z.boolean().nullish(),
		is_refused: z.boolean().nullish(),
		refused_date: z.string().nullish(),
		rejection_reason: z.string().nullish(),
		electronic_invoice_status: z.string().nullish(),
		currency: z.string().nullish(),
		accounting_code: z.string().nullish(),
		accounting_code_name: z.string().nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier_id: replyId.nullish(),
		supplier_name: z.string().nullish(),
		company_id: replyId.nullish(),
		project_id: replyId.nullish(),
		projects: z
			.array(
				z.looseObject({
					project_id: replyId.nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		workforce_id: replyId.nullish(),
		payslip_id: replyId.nullish(),
		public_path: z.string().nullish(),
		expense_lines: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					total_pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
					product_id: replyId.nullish(),
				}),
			)
			.nullish(),
		tax_rates: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					tax_rate: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.union([z.number(), z.string()]).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'expensePayments.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			date: z.string().nullish(),
			reference: z.string().nullish(),
			expense_id: replyId.nullish(),
		}),
	),
	'expensePayments.create': z.looseObject({
		id: identifier,
		amount: z.union([z.number(), z.string()]).nullish(),
		date: z.string().nullish(),
		reference: z.string().nullish(),
		expense_id: replyId.nullish(),
	}),
	'supplierOrders.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			title: z.string().nullish(),
			supplier: z
				.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					name: z.string().nullish(),
					prefered_tax_rate: z.string().nullish(),
					thirdparty_code: z.union([z.number(), z.string()]).nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					categories: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			comments: z.string().nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			project_id: replyId.nullish(),
			products: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						product_id: replyId.nullish(),
						name: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						accounting_code: z.string().nullish(),
					}),
				)
				.nullish(),
			taxes: z
				.array(
					z.looseObject({
						tax_rate: z.union([z.number(), z.string()]).nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			order_forms: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						number: z.string().nullish(),
					}),
				)
				.nullish(),
			supplier_delivery_id: replyId.nullish(),
			expenses: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						title: z.string().nullish(),
						date: z.string().nullish(),
						number: z.string().nullish(),
						creation_date: z.string().nullish(),
						last_update_date: z.string().nullish(),
						paid_date: z.string().nullish(),
						expected_payment_date: z.string().nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount_main_currency: z
							.union([z.number(), z.string()])
							.nullish(),
						tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
						left_to_pay: z.union([z.number(), z.string()]).nullish(),
						to_process: z.boolean().nullish(),
						is_electronic_invoice: z.boolean().nullish(),
						is_refused: z.boolean().nullish(),
						refused_date: z.string().nullish(),
						rejection_reason: z.string().nullish(),
						electronic_invoice_status: z.string().nullish(),
						currency: z.string().nullish(),
						accounting_code: z.string().nullish(),
						accounting_code_name: z.string().nullish(),
						supplier_contract_id: replyId.nullish(),
						supplier_id: replyId.nullish(),
						supplier_name: z.string().nullish(),
						company_id: replyId.nullish(),
						project_id: replyId.nullish(),
						projects: z
							.array(
								z.looseObject({
									project_id: replyId.nullish(),
									amount: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
						workforce_id: replyId.nullish(),
						payslip_id: replyId.nullish(),
						public_path: z.string().nullish(),
						expense_lines: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									quantity: z.union([z.number(), z.string()]).nullish(),
									total_pre_tax_amount: z
										.union([z.number(), z.string()])
										.nullish(),
									accounting_code: z.string().nullish(),
									product_id: replyId.nullish(),
								}),
							)
							.nullish(),
						tax_rates: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									name: z.string().nullish(),
									tax_rate: z.union([z.number(), z.string()]).nullish(),
									accounting_code: z.union([z.number(), z.string()]).nullish(),
									amount: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
	),
	'supplierOrders.get': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		supplier: z
			.looseObject({
				id: replyId.nullish(),
				company_id: replyId.nullish(),
				name: z.string().nullish(),
				prefered_tax_rate: z.string().nullish(),
				thirdparty_code: z.union([z.number(), z.string()]).nullish(),
				custom_fields: z
					.looseObject({
						customFieldName: z.json().nullish(),
						myCustomField: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				categories: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		start_date: z.string().nullish(),
		end_date: z.string().nullish(),
		frequency_in_months: z.union([z.number(), z.string()]).nullish(),
		comments: z.string().nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		total_amount: z.union([z.number(), z.string()]).nullish(),
		project_id: replyId.nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_id: replyId.nullish(),
					name: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
				}),
			)
			.nullish(),
		taxes: z
			.array(
				z.looseObject({
					tax_rate: z.union([z.number(), z.string()]).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		order_forms: z
			.array(
				z.looseObject({ id: replyId.nullish(), number: z.string().nullish() }),
			)
			.nullish(),
		supplier_delivery_id: replyId.nullish(),
		expenses: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					title: z.string().nullish(),
					date: z.string().nullish(),
					number: z.string().nullish(),
					creation_date: z.string().nullish(),
					last_update_date: z.string().nullish(),
					paid_date: z.string().nullish(),
					expected_payment_date: z.string().nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount_main_currency: z
						.union([z.number(), z.string()])
						.nullish(),
					tax_amount: z.union([z.number(), z.string()]).nullish(),
					total_amount: z.union([z.number(), z.string()]).nullish(),
					left_to_pay: z.union([z.number(), z.string()]).nullish(),
					to_process: z.boolean().nullish(),
					is_electronic_invoice: z.boolean().nullish(),
					is_refused: z.boolean().nullish(),
					refused_date: z.string().nullish(),
					rejection_reason: z.string().nullish(),
					electronic_invoice_status: z.string().nullish(),
					currency: z.string().nullish(),
					accounting_code: z.string().nullish(),
					accounting_code_name: z.string().nullish(),
					supplier_contract_id: replyId.nullish(),
					supplier_id: replyId.nullish(),
					supplier_name: z.string().nullish(),
					company_id: replyId.nullish(),
					project_id: replyId.nullish(),
					projects: z
						.array(
							z.looseObject({
								project_id: replyId.nullish(),
								amount: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					workforce_id: replyId.nullish(),
					payslip_id: replyId.nullish(),
					public_path: z.string().nullish(),
					expense_lines: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								quantity: z.union([z.number(), z.string()]).nullish(),
								total_pre_tax_amount: z
									.union([z.number(), z.string()])
									.nullish(),
								accounting_code: z.string().nullish(),
								product_id: replyId.nullish(),
							}),
						)
						.nullish(),
					tax_rates: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								name: z.string().nullish(),
								tax_rate: z.union([z.number(), z.string()]).nullish(),
								accounting_code: z.union([z.number(), z.string()]).nullish(),
								amount: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'supplierOrders.create': z
		.looseObject({
			id: identifier,
			title: z.string().nullish(),
			supplier: z
				.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					name: z.string().nullish(),
					prefered_tax_rate: z.string().nullish(),
					thirdparty_code: z.union([z.number(), z.string()]).nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					categories: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			frequency_in_months: z.union([z.number(), z.string()]).nullish(),
			comments: z.string().nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			total_amount: z.union([z.number(), z.string()]).nullish(),
			project_id: replyId.nullish(),
			products: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						product_id: replyId.nullish(),
						name: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						accounting_code: z.string().nullish(),
					}),
				)
				.nullish(),
			taxes: z
				.array(
					z.looseObject({
						tax_rate: z.union([z.number(), z.string()]).nullish(),
						amount: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			order_forms: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						number: z.string().nullish(),
					}),
				)
				.nullish(),
			supplier_delivery_id: replyId.nullish(),
			expenses: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						title: z.string().nullish(),
						date: z.string().nullish(),
						number: z.string().nullish(),
						creation_date: z.string().nullish(),
						last_update_date: z.string().nullish(),
						paid_date: z.string().nullish(),
						expected_payment_date: z.string().nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount_main_currency: z
							.union([z.number(), z.string()])
							.nullish(),
						tax_amount: z.union([z.number(), z.string()]).nullish(),
						total_amount: z.union([z.number(), z.string()]).nullish(),
						left_to_pay: z.union([z.number(), z.string()]).nullish(),
						to_process: z.boolean().nullish(),
						is_electronic_invoice: z.boolean().nullish(),
						is_refused: z.boolean().nullish(),
						refused_date: z.string().nullish(),
						rejection_reason: z.string().nullish(),
						electronic_invoice_status: z.string().nullish(),
						currency: z.string().nullish(),
						accounting_code: z.string().nullish(),
						accounting_code_name: z.string().nullish(),
						supplier_contract_id: replyId.nullish(),
						supplier_id: replyId.nullish(),
						supplier_name: z.string().nullish(),
						company_id: replyId.nullish(),
						project_id: replyId.nullish(),
						projects: z
							.array(
								z.looseObject({
									project_id: replyId.nullish(),
									amount: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
						workforce_id: replyId.nullish(),
						payslip_id: replyId.nullish(),
						public_path: z.string().nullish(),
						expense_lines: z
							.array(
								z.looseObject({
									title: z.string().nullish(),
									quantity: z.union([z.number(), z.string()]).nullish(),
									total_pre_tax_amount: z
										.union([z.number(), z.string()])
										.nullish(),
									accounting_code: z.string().nullish(),
									product_id: replyId.nullish(),
								}),
							)
							.nullish(),
						tax_rates: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									name: z.string().nullish(),
									tax_rate: z.union([z.number(), z.string()]).nullish(),
									accounting_code: z.union([z.number(), z.string()]).nullish(),
									amount: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		})
		.nullable(),
	'orderForms.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			number: z.string().nullish(),
			title: z.string().nullish(),
			date: z.string().nullish(),
			sent_date: z.string().nullish(),
			supplier_contract_id: replyId.nullish(),
			supplier: z
				.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					name: z.string().nullish(),
					prefered_tax_rate: z.string().nullish(),
					thirdparty_code: z.union([z.number(), z.string()]).nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					categories: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			project_id: replyId.nullish(),
			comments: z.string().nullish(),
			currency: z.string().nullish(),
			invoice_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					street: z.string().nullish(),
					zip_code: z.string().nullish(),
					town: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			delivery_address: z
				.looseObject({
					company_name: z.string().nullish(),
					contact_name: z.string().nullish(),
					street: z.string().nullish(),
					zip_code: z.string().nullish(),
					town: z.string().nullish(),
					region: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
			products: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						product_id: replyId.nullish(),
						name: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
						accounting_code: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'orderForms.get': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		sent_date: z.string().nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier: z
			.looseObject({
				id: replyId.nullish(),
				company_id: replyId.nullish(),
				name: z.string().nullish(),
				prefered_tax_rate: z.string().nullish(),
				thirdparty_code: z.union([z.number(), z.string()]).nullish(),
				custom_fields: z
					.looseObject({
						customFieldName: z.json().nullish(),
						myCustomField: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				categories: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		project_id: replyId.nullish(),
		comments: z.string().nullish(),
		currency: z.string().nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.string().nullish(),
				town: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.string().nullish(),
				town: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_id: replyId.nullish(),
					name: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'orderForms.create': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		sent_date: z.string().nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier: z
			.looseObject({
				id: replyId.nullish(),
				company_id: replyId.nullish(),
				name: z.string().nullish(),
				prefered_tax_rate: z.string().nullish(),
				thirdparty_code: z.union([z.number(), z.string()]).nullish(),
				custom_fields: z
					.looseObject({
						customFieldName: z.json().nullish(),
						myCustomField: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				categories: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		project_id: replyId.nullish(),
		comments: z.string().nullish(),
		currency: z.string().nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.string().nullish(),
				town: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.string().nullish(),
				town: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_id: replyId.nullish(),
					name: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'orderForms.download': FileOutputSchema,
	'orderForms.markSent': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		sent_date: z.string().nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier: z
			.looseObject({
				id: replyId.nullish(),
				company_id: replyId.nullish(),
				name: z.string().nullish(),
				prefered_tax_rate: z.string().nullish(),
				thirdparty_code: z.union([z.number(), z.string()]).nullish(),
				custom_fields: z
					.looseObject({
						customFieldName: z.json().nullish(),
						myCustomField: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				categories: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		project_id: replyId.nullish(),
		comments: z.string().nullish(),
		currency: z.string().nullish(),
		invoice_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.string().nullish(),
				town: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		delivery_address: z
			.looseObject({
				company_name: z.string().nullish(),
				contact_name: z.string().nullish(),
				street: z.string().nullish(),
				zip_code: z.string().nullish(),
				town: z.string().nullish(),
				region: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
		products: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					product_id: replyId.nullish(),
					name: z.string().nullish(),
					price: z.union([z.number(), z.string()]).nullish(),
					quantity: z.union([z.number(), z.string()]).nullish(),
					pre_tax_amount: z.union([z.number(), z.string()]).nullish(),
					accounting_code: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'supplierDeliveries.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			supplier: z
				.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					name: z.string().nullish(),
					prefered_tax_rate: z.string().nullish(),
					thirdparty_code: z.union([z.number(), z.string()]).nullish(),
					custom_fields: z
						.looseObject({
							customFieldName: z.json().nullish(),
							myCustomField: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					categories: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			expense_id: replyId.nullish(),
			supplier_contract_id: replyId.nullish(),
			supplier_delivery_receipts: z
				.array(
					z.looseObject({
						receipt_id: replyId.nullish(),
						receipt_date: z.string().nullish(),
						received_products: z
							.array(
								z.looseObject({
									product_id: replyId.nullish(),
									quantity_received: z
										.union([z.number(), z.string()])
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			products_remaining_to_receive: z
				.array(
					z.looseObject({
						product_id: replyId.nullish(),
						remaining_quantity: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			order_date: z.string().nullish(),
			actual_delivery_date: z.string().nullish(),
		}),
	),
	'supplierDeliveries.get': z.looseObject({
		id: identifier,
		supplier: z
			.looseObject({
				id: replyId.nullish(),
				company_id: replyId.nullish(),
				name: z.string().nullish(),
				prefered_tax_rate: z.string().nullish(),
				thirdparty_code: z.union([z.number(), z.string()]).nullish(),
				custom_fields: z
					.looseObject({
						customFieldName: z.json().nullish(),
						myCustomField: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				categories: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		expense_id: replyId.nullish(),
		supplier_contract_id: replyId.nullish(),
		supplier_delivery_receipts: z
			.array(
				z.looseObject({
					receipt_id: replyId.nullish(),
					receipt_date: z.string().nullish(),
					received_products: z
						.array(
							z.looseObject({
								product_id: replyId.nullish(),
								quantity_received: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		products_remaining_to_receive: z
			.array(
				z.looseObject({
					product_id: replyId.nullish(),
					remaining_quantity: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		order_date: z.string().nullish(),
		actual_delivery_date: z.string().nullish(),
	}),
	'supplierDeliveries.receive': z
		.array(
			z.looseObject({
				id: replyId.nullish(),
				supplier: z
					.looseObject({
						id: replyId.nullish(),
						company_id: replyId.nullish(),
						name: z.string().nullish(),
						prefered_tax_rate: z.string().nullish(),
						thirdparty_code: z.union([z.number(), z.string()]).nullish(),
						custom_fields: z
							.looseObject({
								customFieldName: z.json().nullish(),
								myCustomField: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						categories: z.array(z.string().nullable()).nullish(),
					})
					.nullish(),
				expense_id: replyId.nullish(),
				supplier_contract_id: replyId.nullish(),
				supplier_delivery_receipts: z
					.array(
						z.looseObject({
							receipt_id: replyId.nullish(),
							receipt_date: z.string().nullish(),
							received_products: z
								.array(
									z.looseObject({
										product_id: replyId.nullish(),
										quantity_received: z
											.union([z.number(), z.string()])
											.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				products_remaining_to_receive: z
					.array(
						z.looseObject({
							product_id: replyId.nullish(),
							remaining_quantity: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				order_date: z.string().nullish(),
				actual_delivery_date: z.string().nullish(),
			}),
		)
		.nullable(),
	'supplierDeliveries.removeReceipt': z.null(),
	'journalEntries.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			title: z.string().nullish(),
			operation_date: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			left_to_pay: z.union([z.number(), z.string()]).nullish(),
			accounting_code: z
				.looseObject({
					id: replyId.nullish(),
					code: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			paid_date: z.string().nullish(),
		}),
	),
	'journalEntries.get': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		operation_date: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		left_to_pay: z.union([z.number(), z.string()]).nullish(),
		accounting_code: z
			.looseObject({
				id: replyId.nullish(),
				code: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		paid_date: z.string().nullish(),
	}),
	'accountingCodes.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			code: z.union([z.number(), z.string()]).nullish(),
			for_purchases: z.boolean().nullish(),
			for_sales: z.boolean().nullish(),
		}),
	),
	'accountingCodes.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		code: z.union([z.number(), z.string()]).nullish(),
		for_purchases: z.boolean().nullish(),
		for_sales: z.boolean().nullish(),
	}),
	'taxRates.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			rate: z.union([z.number(), z.string()]).nullish(),
			for_sales: z.boolean().nullish(),
			for_purchases: z.boolean().nullish(),
			accounting_code_collected: z.union([z.number(), z.string()]).nullish(),
			accounting_code_deductible: z.union([z.number(), z.string()]).nullish(),
			is_expenses_intracommunity_tax_rate: z.boolean().nullish(),
			is_expenses_extracommunity_tax_rate: z.boolean().nullish(),
			last_used: z.string().nullish(),
			disabled: z.boolean().nullish(),
		}),
	),
	'products.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			product_code: z.string().nullish(),
			description: z.string().nullish(),
			price: z.union([z.number(), z.string()]).nullish(),
			price_with_tax: z.union([z.number(), z.string()]).nullish(),
			tax_rate: z.union([z.number(), z.string()]).nullish(),
			accounting_code: z.string().nullish(),
			type: z.string().nullish(),
			category: z.string().nullish(),
			job_costing: z.union([z.number(), z.string()]).nullish(),
			tax_deee: z.union([z.number(), z.string()]).nullish(),
			eco_participation: z.union([z.number(), z.string()]).nullish(),
			location: z.string().nullish(),
			unit: z.string().nullish(),
			disabled: z.boolean().nullish(),
			internal_id: replyId.nullish(),
			stock: z.union([z.number(), z.string()]).nullish(),
			stock_threshold: z.union([z.number(), z.string()]).nullish(),
			weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
	),
	'products.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		product_code: z.string().nullish(),
		description: z.string().nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		price_with_tax: z.union([z.number(), z.string()]).nullish(),
		tax_rate: z.union([z.number(), z.string()]).nullish(),
		accounting_code: z.string().nullish(),
		type: z.string().nullish(),
		category: z.string().nullish(),
		job_costing: z.union([z.number(), z.string()]).nullish(),
		tax_deee: z.union([z.number(), z.string()]).nullish(),
		eco_participation: z.union([z.number(), z.string()]).nullish(),
		location: z.string().nullish(),
		unit: z.string().nullish(),
		disabled: z.boolean().nullish(),
		internal_id: replyId.nullish(),
		stock: z.union([z.number(), z.string()]).nullish(),
		stock_threshold: z.union([z.number(), z.string()]).nullish(),
		weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'products.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		product_code: z.string().nullish(),
		description: z.string().nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		price_with_tax: z.union([z.number(), z.string()]).nullish(),
		tax_rate: z.union([z.number(), z.string()]).nullish(),
		accounting_code: z.string().nullish(),
		type: z.string().nullish(),
		category: z.string().nullish(),
		job_costing: z.union([z.number(), z.string()]).nullish(),
		tax_deee: z.union([z.number(), z.string()]).nullish(),
		eco_participation: z.union([z.number(), z.string()]).nullish(),
		location: z.string().nullish(),
		unit: z.string().nullish(),
		disabled: z.boolean().nullish(),
		internal_id: replyId.nullish(),
		stock: z.union([z.number(), z.string()]).nullish(),
		stock_threshold: z.union([z.number(), z.string()]).nullish(),
		weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'products.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		product_code: z.string().nullish(),
		description: z.string().nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		price_with_tax: z.union([z.number(), z.string()]).nullish(),
		tax_rate: z.union([z.number(), z.string()]).nullish(),
		accounting_code: z.string().nullish(),
		type: z.string().nullish(),
		category: z.string().nullish(),
		job_costing: z.union([z.number(), z.string()]).nullish(),
		tax_deee: z.union([z.number(), z.string()]).nullish(),
		eco_participation: z.union([z.number(), z.string()]).nullish(),
		location: z.string().nullish(),
		unit: z.string().nullish(),
		disabled: z.boolean().nullish(),
		internal_id: replyId.nullish(),
		stock: z.union([z.number(), z.string()]).nullish(),
		stock_threshold: z.union([z.number(), z.string()]).nullish(),
		weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'products.updatePricing': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		product_code: z.string().nullish(),
		description: z.string().nullish(),
		price: z.union([z.number(), z.string()]).nullish(),
		price_with_tax: z.union([z.number(), z.string()]).nullish(),
		tax_rate: z.union([z.number(), z.string()]).nullish(),
		accounting_code: z.string().nullish(),
		type: z.string().nullish(),
		category: z.string().nullish(),
		job_costing: z.union([z.number(), z.string()]).nullish(),
		tax_deee: z.union([z.number(), z.string()]).nullish(),
		eco_participation: z.union([z.number(), z.string()]).nullish(),
		location: z.string().nullish(),
		unit: z.string().nullish(),
		disabled: z.boolean().nullish(),
		internal_id: replyId.nullish(),
		stock: z.union([z.number(), z.string()]).nullish(),
		stock_threshold: z.union([z.number(), z.string()]).nullish(),
		weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'products.getStock': z.looseObject({
		product_id: replyId.nullish(),
		current_stock: z.union([z.number(), z.string()]).nullish(),
		weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
		raw_material: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					stock: z.union([z.number(), z.string()]).nullish(),
					quantity_needed: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		product: z
			.array(
				z.looseObject({
					internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'products.setStock': z.looseObject({
		product_id: replyId.nullish(),
		current_stock: z.union([z.number(), z.string()]).nullish(),
		weighted_average_cost: z.union([z.number(), z.string()]).nullish(),
		raw_material: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					stock: z.union([z.number(), z.string()]).nullish(),
					quantity_needed: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		product: z
			.array(
				z.looseObject({
					internal_id: replyId.nullish(),
					product_code: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'projects.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			number: z.string().nullish(),
			company_id: replyId.nullish(),
			comments: z.string().nullish(),
			estimated_hours: z.union([z.number(), z.string()]).nullish(),
			estimated_cost: z.union([z.number(), z.string()]).nullish(),
			estimated_revenue: z.union([z.number(), z.string()]).nullish(),
			actual_hours: z.union([z.number(), z.string()]).nullish(),
			actual_expenses_cost: z.union([z.number(), z.string()]).nullish(),
			actual_timetrackings_cost: z.union([z.number(), z.string()]).nullish(),
			actual_consume_products_cost: z.union([z.number(), z.string()]).nullish(),
			actual_revenue: z.union([z.number(), z.string()]).nullish(),
			estimated_start: z.string().nullish(),
			actual_start: z.string().nullish(),
			estimated_end: z.string().nullish(),
			actual_end: z.string().nullish(),
			project_nature: z
				.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
				.nullish(),
			workforces: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						fullname: z.string().nullish(),
						idUser: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			statuses: z
				.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					date: z.string().nullish(),
				})
				.nullish(),
			parent_project: z
				.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
				.nullish(),
			son_projects: z
				.array(
					z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
				)
				.nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
	),
	'projects.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		number: z.string().nullish(),
		company_id: replyId.nullish(),
		comments: z.string().nullish(),
		estimated_hours: z.union([z.number(), z.string()]).nullish(),
		estimated_cost: z.union([z.number(), z.string()]).nullish(),
		estimated_revenue: z.union([z.number(), z.string()]).nullish(),
		actual_hours: z.union([z.number(), z.string()]).nullish(),
		actual_expenses_cost: z.union([z.number(), z.string()]).nullish(),
		actual_timetrackings_cost: z.union([z.number(), z.string()]).nullish(),
		actual_consume_products_cost: z.union([z.number(), z.string()]).nullish(),
		actual_revenue: z.union([z.number(), z.string()]).nullish(),
		estimated_start: z.string().nullish(),
		actual_start: z.string().nullish(),
		estimated_end: z.string().nullish(),
		actual_end: z.string().nullish(),
		project_nature: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		workforces: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					fullname: z.string().nullish(),
					idUser: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		statuses: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		parent_project: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		son_projects: z
			.array(
				z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'projects.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		number: z.string().nullish(),
		company_id: replyId.nullish(),
		comments: z.string().nullish(),
		estimated_hours: z.union([z.number(), z.string()]).nullish(),
		estimated_cost: z.union([z.number(), z.string()]).nullish(),
		estimated_revenue: z.union([z.number(), z.string()]).nullish(),
		actual_hours: z.union([z.number(), z.string()]).nullish(),
		actual_expenses_cost: z.union([z.number(), z.string()]).nullish(),
		actual_timetrackings_cost: z.union([z.number(), z.string()]).nullish(),
		actual_consume_products_cost: z.union([z.number(), z.string()]).nullish(),
		actual_revenue: z.union([z.number(), z.string()]).nullish(),
		estimated_start: z.string().nullish(),
		actual_start: z.string().nullish(),
		estimated_end: z.string().nullish(),
		actual_end: z.string().nullish(),
		project_nature: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		workforces: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					fullname: z.string().nullish(),
					idUser: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		statuses: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		parent_project: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		son_projects: z
			.array(
				z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'projects.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		number: z.string().nullish(),
		company_id: replyId.nullish(),
		comments: z.string().nullish(),
		estimated_hours: z.union([z.number(), z.string()]).nullish(),
		estimated_cost: z.union([z.number(), z.string()]).nullish(),
		estimated_revenue: z.union([z.number(), z.string()]).nullish(),
		actual_hours: z.union([z.number(), z.string()]).nullish(),
		actual_expenses_cost: z.union([z.number(), z.string()]).nullish(),
		actual_timetrackings_cost: z.union([z.number(), z.string()]).nullish(),
		actual_consume_products_cost: z.union([z.number(), z.string()]).nullish(),
		actual_revenue: z.union([z.number(), z.string()]).nullish(),
		estimated_start: z.string().nullish(),
		actual_start: z.string().nullish(),
		estimated_end: z.string().nullish(),
		actual_end: z.string().nullish(),
		project_nature: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		workforces: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					fullname: z.string().nullish(),
					idUser: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		statuses: z
			.looseObject({
				id: replyId.nullish(),
				name: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		parent_project: z
			.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
			.nullish(),
		son_projects: z
			.array(
				z.looseObject({ id: replyId.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'projects.remove': z.null(),
	'projects.listTypes': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			isDisabled: z.boolean().nullish(),
		}),
	),
	'tasks.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			number: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			priority: z.string().nullish(),
			type: z.string().nullish(),
			creation_date: z.string().nullish(),
			start_date: z.string().nullish(),
			estimated_end_date: z.string().nullish(),
			end_date: z.string().nullish(),
			estimated_workload: z.union([z.number(), z.string()]).nullish(),
			tracked_workload: z.union([z.number(), z.string()]).nullish(),
			project_id: replyId.nullish(),
			company_id: replyId.nullish(),
			user_author_id: replyId.nullish(),
			task_status_id: replyId.nullish(),
			task_status_name: z.union([z.number(), z.string()]).nullish(),
			workforces: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						firstname: z.string().nullish(),
						lastname: z.string().nullish(),
						email: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'tasks.get': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		priority: z.string().nullish(),
		type: z.string().nullish(),
		creation_date: z.string().nullish(),
		start_date: z.string().nullish(),
		estimated_end_date: z.string().nullish(),
		end_date: z.string().nullish(),
		estimated_workload: z.union([z.number(), z.string()]).nullish(),
		tracked_workload: z.union([z.number(), z.string()]).nullish(),
		project_id: replyId.nullish(),
		company_id: replyId.nullish(),
		user_author_id: replyId.nullish(),
		task_status_id: replyId.nullish(),
		task_status_name: z.union([z.number(), z.string()]).nullish(),
		workforces: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'tasks.create': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		priority: z.string().nullish(),
		type: z.string().nullish(),
		creation_date: z.string().nullish(),
		start_date: z.string().nullish(),
		estimated_end_date: z.string().nullish(),
		end_date: z.string().nullish(),
		estimated_workload: z.union([z.number(), z.string()]).nullish(),
		tracked_workload: z.union([z.number(), z.string()]).nullish(),
		project_id: replyId.nullish(),
		company_id: replyId.nullish(),
		user_author_id: replyId.nullish(),
		task_status_id: replyId.nullish(),
		task_status_name: z.union([z.number(), z.string()]).nullish(),
		workforces: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'tasks.update': z.looseObject({
		id: identifier,
		number: z.string().nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		priority: z.string().nullish(),
		type: z.string().nullish(),
		creation_date: z.string().nullish(),
		start_date: z.string().nullish(),
		estimated_end_date: z.string().nullish(),
		end_date: z.string().nullish(),
		estimated_workload: z.union([z.number(), z.string()]).nullish(),
		tracked_workload: z.union([z.number(), z.string()]).nullish(),
		project_id: replyId.nullish(),
		company_id: replyId.nullish(),
		user_author_id: replyId.nullish(),
		task_status_id: replyId.nullish(),
		task_status_name: z.union([z.number(), z.string()]).nullish(),
		workforces: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'tasks.remove': z.null(),
	'tasks.listTypes': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			backgroundColor: z.string().nullish(),
		}),
	),
	'tasks.listStatuses': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			is_start_status: z.boolean().nullish(),
			is_close_status: z.boolean().nullish(),
			disabled: z.boolean().nullish(),
		}),
	),
	'timeEntries.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			task_id: replyId.nullish(),
			ticket_id: replyId.nullish(),
			project_id: replyId.nullish(),
			comment: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			hours: z.string().nullish(),
			workforce: z
				.looseObject({
					id: replyId.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'timeEntries.listByTask': z.array(
		z.looseObject({
			id: replyId.nullish(),
			task_id: replyId.nullish(),
			ticket_id: replyId.nullish(),
			project_id: replyId.nullish(),
			comment: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			hours: z.string().nullish(),
			workforce: z
				.looseObject({
					id: replyId.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'timeEntries.listByTicket': z.array(
		z.looseObject({
			id: replyId.nullish(),
			task_id: replyId.nullish(),
			ticket_id: replyId.nullish(),
			project_id: replyId.nullish(),
			comment: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			hours: z.string().nullish(),
			workforce: z
				.looseObject({
					id: replyId.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'timeEntries.create': z.looseObject({
		id: identifier,
		task_id: replyId.nullish(),
		ticket_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comment: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		hours: z.string().nullish(),
		workforce: z
			.looseObject({
				id: replyId.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			})
			.nullish(),
	}),
	'timeEntries.update': z.looseObject({
		id: identifier,
		task_id: replyId.nullish(),
		ticket_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comment: z.string().nullish(),
		startDate: z.string().nullish(),
		endDate: z.string().nullish(),
		hours: z.string().nullish(),
		workforce: z
			.looseObject({
				id: replyId.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
			})
			.nullish(),
	}),
	'timeEntries.remove': z.array(
		z.looseObject({
			id: replyId.nullish(),
			task_id: replyId.nullish(),
			ticket_id: replyId.nullish(),
			project_id: replyId.nullish(),
			comment: z.string().nullish(),
			startDate: z.string().nullish(),
			endDate: z.string().nullish(),
			hours: z.string().nullish(),
			workforce: z
				.looseObject({
					id: replyId.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'opportunities.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			comments: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			probability: z.union([z.number(), z.string()]).nullish(),
			creation_date: z.string().nullish(),
			due_date: z.string().nullish(),
			end_date: z.string().nullish(),
			is_win: z.boolean().nullish(),
			is_archived: z.boolean().nullish(),
			user_name: z.string().nullish(),
			pipe_name: z.string().nullish(),
			pipe_step_name: z.string().nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			company: z
				.looseObject({
					id: replyId.nullish(),
					name: z.union([z.number(), z.string()]).nullish(),
					is_supplier: z.boolean().nullish(),
					is_prospect: z.boolean().nullish(),
					is_customer: z.boolean().nullish(),
				})
				.nullish(),
			employees: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone_number: z.string().nullish(),
						cellphone_number: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'opportunities.listByCompany': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			comments: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			probability: z.union([z.number(), z.string()]).nullish(),
			creation_date: z.string().nullish(),
			due_date: z.string().nullish(),
			end_date: z.string().nullish(),
			is_win: z.boolean().nullish(),
			is_archived: z.boolean().nullish(),
			user_name: z.string().nullish(),
			pipe_name: z.string().nullish(),
			pipe_step_name: z.string().nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			company: z
				.looseObject({
					id: replyId.nullish(),
					name: z.union([z.number(), z.string()]).nullish(),
					is_supplier: z.boolean().nullish(),
					is_prospect: z.boolean().nullish(),
					is_customer: z.boolean().nullish(),
				})
				.nullish(),
			employees: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
						phone_number: z.string().nullish(),
						cellphone_number: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'opportunities.get': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		comments: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		probability: z.union([z.number(), z.string()]).nullish(),
		creation_date: z.string().nullish(),
		due_date: z.string().nullish(),
		end_date: z.string().nullish(),
		is_win: z.boolean().nullish(),
		is_archived: z.boolean().nullish(),
		user_name: z.string().nullish(),
		pipe_name: z.string().nullish(),
		pipe_step_name: z.string().nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.union([z.number(), z.string()]).nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'opportunities.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		comments: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		probability: z.union([z.number(), z.string()]).nullish(),
		creation_date: z.string().nullish(),
		due_date: z.string().nullish(),
		end_date: z.string().nullish(),
		is_win: z.boolean().nullish(),
		is_archived: z.boolean().nullish(),
		user_name: z.string().nullish(),
		pipe_name: z.string().nullish(),
		pipe_step_name: z.string().nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.union([z.number(), z.string()]).nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'opportunities.update': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		comments: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		probability: z.union([z.number(), z.string()]).nullish(),
		creation_date: z.string().nullish(),
		due_date: z.string().nullish(),
		end_date: z.string().nullish(),
		is_win: z.boolean().nullish(),
		is_archived: z.boolean().nullish(),
		user_name: z.string().nullish(),
		pipe_name: z.string().nullish(),
		pipe_step_name: z.string().nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.union([z.number(), z.string()]).nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'opportunities.markWon': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		comments: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		probability: z.union([z.number(), z.string()]).nullish(),
		creation_date: z.string().nullish(),
		due_date: z.string().nullish(),
		end_date: z.string().nullish(),
		is_win: z.boolean().nullish(),
		is_archived: z.boolean().nullish(),
		user_name: z.string().nullish(),
		pipe_name: z.string().nullish(),
		pipe_step_name: z.string().nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.union([z.number(), z.string()]).nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'opportunities.markLost': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		comments: z.string().nullish(),
		amount: z.union([z.number(), z.string()]).nullish(),
		probability: z.union([z.number(), z.string()]).nullish(),
		creation_date: z.string().nullish(),
		due_date: z.string().nullish(),
		end_date: z.string().nullish(),
		is_win: z.boolean().nullish(),
		is_archived: z.boolean().nullish(),
		user_name: z.string().nullish(),
		pipe_name: z.string().nullish(),
		pipe_step_name: z.string().nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				id: replyId.nullish(),
				name: z.union([z.number(), z.string()]).nullish(),
				is_supplier: z.boolean().nullish(),
				is_prospect: z.boolean().nullish(),
				is_customer: z.boolean().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'opportunities.remove': z.null(),
	'pipelines.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			name: z.string().nullish(),
			pipe_steps: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						order_number: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
			is_deleted: z.boolean().nullish(),
		}),
	),
	'pipelines.create': z.looseObject({
		id: identifier,
		name: z.string().nullish(),
		pipe_steps: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					order_number: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
		is_deleted: z.boolean().nullish(),
	}),
	'events.list': z.union([
		z.array(
			z.looseObject({
				id: identifier.nullish(),
				company_id: replyId.nullish(),
				ticket_id: replyId.nullish(),
				title: z.string().nullish(),
				date: z.string().nullish(),
				timestamp: z.union([z.number(), z.string()]).nullish(),
				duration: z.union([z.number(), z.string()]).nullish(),
				content: z.string().nullish(),
				nature: z.string().nullish(),
				flow: z.union([z.number(), z.string()]).nullish(),
				is_done: z.boolean().nullish(),
				opportunity_id: replyId.nullish(),
				users: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							email: z.string().nullish(),
							fullname: z.string().nullish(),
						}),
					)
					.nullish(),
				employees: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							email: z.string().nullish(),
							fullname: z.string().nullish(),
						}),
					)
					.nullish(),
				attachments: z
					.looseObject({
						invoices: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									number: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
						quotations: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									number: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
						documents: z
							.array(z.looseObject({ id: replyId.nullish() }))
							.nullish(),
					})
					.nullish(),
			}),
		),
		z.looseObject({
			id: identifier,
			company_id: replyId.nullish(),
			ticket_id: replyId.nullish(),
			title: z.string().nullish(),
			date: z.string().nullish(),
			timestamp: z.union([z.number(), z.string()]).nullish(),
			duration: z.union([z.number(), z.string()]).nullish(),
			content: z.string().nullish(),
			nature: z.string().nullish(),
			flow: z.union([z.number(), z.string()]).nullish(),
			is_done: z.boolean().nullish(),
			opportunity_id: replyId.nullish(),
			users: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						email: z.string().nullish(),
						fullname: z.string().nullish(),
					}),
				)
				.nullish(),
			employees: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						email: z.string().nullish(),
						fullname: z.string().nullish(),
					}),
				)
				.nullish(),
			attachments: z
				.looseObject({
					invoices: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								number: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					quotations: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								number: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					documents: z
						.array(z.looseObject({ id: replyId.nullish() }))
						.nullish(),
				})
				.nullish(),
		}),
	]),
	'events.listByCompany': z.array(
		z.looseObject({
			id: replyId.nullish(),
			company_id: replyId.nullish(),
			ticket_id: replyId.nullish(),
			title: z.string().nullish(),
			date: z.string().nullish(),
			timestamp: z.union([z.number(), z.string()]).nullish(),
			duration: z.union([z.number(), z.string()]).nullish(),
			content: z.string().nullish(),
			nature: z.string().nullish(),
			flow: z.union([z.number(), z.string()]).nullish(),
			is_done: z.boolean().nullish(),
			opportunity_id: replyId.nullish(),
			users: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						email: z.string().nullish(),
						fullname: z.string().nullish(),
					}),
				)
				.nullish(),
			employees: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						email: z.string().nullish(),
						fullname: z.string().nullish(),
					}),
				)
				.nullish(),
			attachments: z
				.looseObject({
					invoices: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								number: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					quotations: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								number: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					documents: z
						.array(z.looseObject({ id: replyId.nullish() }))
						.nullish(),
				})
				.nullish(),
		}),
	),
	'events.create': z.looseObject({
		id: identifier,
		company_id: replyId.nullish(),
		ticket_id: replyId.nullish(),
		title: z.string().nullish(),
		date: z.string().nullish(),
		timestamp: z.union([z.number(), z.string()]).nullish(),
		duration: z.union([z.number(), z.string()]).nullish(),
		content: z.string().nullish(),
		nature: z.string().nullish(),
		flow: z.union([z.number(), z.string()]).nullish(),
		is_done: z.boolean().nullish(),
		opportunity_id: replyId.nullish(),
		users: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					email: z.string().nullish(),
					fullname: z.string().nullish(),
				}),
			)
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					email: z.string().nullish(),
					fullname: z.string().nullish(),
				}),
			)
			.nullish(),
		attachments: z
			.looseObject({
				invoices: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							number: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				quotations: z
					.array(
						z.looseObject({
							id: replyId.nullish(),
							number: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				documents: z.array(z.looseObject({ id: replyId.nullish() })).nullish(),
			})
			.nullish(),
	}),
	'events.send': z.null(),
	'tickets.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			priority: z.string().nullish(),
			creation_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			is_closed: z.boolean().nullish(),
			company_id: replyId.nullish(),
			workforce_id: replyId.nullish(),
			project_id: replyId.nullish(),
			comments: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						author: z.string().nullish(),
						text: z.string().nullish(),
					}),
				)
				.nullish(),
			emails: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						company_id: replyId.nullish(),
						ticket_id: replyId.nullish(),
						title: z.string().nullish(),
						date: z.string().nullish(),
						timestamp: z.union([z.number(), z.string()]).nullish(),
						duration: z.union([z.number(), z.string()]).nullish(),
						content: z.string().nullish(),
						nature: z.string().nullish(),
						flow: z.union([z.number(), z.string()]).nullish(),
						is_done: z.boolean().nullish(),
						opportunity_id: replyId.nullish(),
						users: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									email: z.string().nullish(),
									fullname: z.string().nullish(),
								}),
							)
							.nullish(),
						employees: z
							.array(
								z.looseObject({
									id: replyId.nullish(),
									email: z.string().nullish(),
									fullname: z.string().nullish(),
								}),
							)
							.nullish(),
						attachments: z
							.looseObject({
								invoices: z
									.array(
										z.looseObject({
											id: replyId.nullish(),
											number: z.union([z.number(), z.string()]).nullish(),
										}),
									)
									.nullish(),
								quotations: z
									.array(
										z.looseObject({
											id: replyId.nullish(),
											number: z.union([z.number(), z.string()]).nullish(),
										}),
									)
									.nullish(),
								documents: z
									.array(z.looseObject({ id: replyId.nullish() }))
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			review: z
				.looseObject({
					asked: z.boolean().nullish(),
					note: z.union([z.number(), z.string()]).nullish(),
					reason: z.string().nullish(),
					comment: z.string().nullish(),
					date: z.string().nullish(),
				})
				.nullish(),
			employees: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						name: z.string().nullish(),
						phone_number: z.string().nullish(),
						cellphone_number: z.string().nullish(),
					}),
				)
				.nullish(),
			other_recipients: z.array(z.string().nullable()).nullish(),
			tags: z.array(z.string().nullable()).nullish(),
			custom_fields: z
				.looseObject({
					customFieldName: z.json().nullish(),
					myCustomField: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
	),
	'tickets.get': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		description: z.string().nullish(),
		reference: z.string().nullish(),
		status: z.string().nullish(),
		priority: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		is_closed: z.boolean().nullish(),
		company_id: replyId.nullish(),
		workforce_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comments: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					author: z.string().nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					ticket_id: replyId.nullish(),
					title: z.string().nullish(),
					date: z.string().nullish(),
					timestamp: z.union([z.number(), z.string()]).nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
					content: z.string().nullish(),
					nature: z.string().nullish(),
					flow: z.union([z.number(), z.string()]).nullish(),
					is_done: z.boolean().nullish(),
					opportunity_id: replyId.nullish(),
					users: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					employees: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							invoices: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							quotations: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							documents: z
								.array(z.looseObject({ id: replyId.nullish() }))
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		review: z
			.looseObject({
				asked: z.boolean().nullish(),
				note: z.union([z.number(), z.string()]).nullish(),
				reason: z.string().nullish(),
				comment: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
		other_recipients: z.array(z.string().nullable()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'tickets.create': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		description: z.string().nullish(),
		reference: z.string().nullish(),
		status: z.string().nullish(),
		priority: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		is_closed: z.boolean().nullish(),
		company_id: replyId.nullish(),
		workforce_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comments: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					author: z.string().nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					ticket_id: replyId.nullish(),
					title: z.string().nullish(),
					date: z.string().nullish(),
					timestamp: z.union([z.number(), z.string()]).nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
					content: z.string().nullish(),
					nature: z.string().nullish(),
					flow: z.union([z.number(), z.string()]).nullish(),
					is_done: z.boolean().nullish(),
					opportunity_id: replyId.nullish(),
					users: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					employees: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							invoices: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							quotations: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							documents: z
								.array(z.looseObject({ id: replyId.nullish() }))
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		review: z
			.looseObject({
				asked: z.boolean().nullish(),
				note: z.union([z.number(), z.string()]).nullish(),
				reason: z.string().nullish(),
				comment: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
		other_recipients: z.array(z.string().nullable()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'tickets.update': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		description: z.string().nullish(),
		reference: z.string().nullish(),
		status: z.string().nullish(),
		priority: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		is_closed: z.boolean().nullish(),
		company_id: replyId.nullish(),
		workforce_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comments: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					author: z.string().nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					ticket_id: replyId.nullish(),
					title: z.string().nullish(),
					date: z.string().nullish(),
					timestamp: z.union([z.number(), z.string()]).nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
					content: z.string().nullish(),
					nature: z.string().nullish(),
					flow: z.union([z.number(), z.string()]).nullish(),
					is_done: z.boolean().nullish(),
					opportunity_id: replyId.nullish(),
					users: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					employees: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							invoices: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							quotations: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							documents: z
								.array(z.looseObject({ id: replyId.nullish() }))
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		review: z
			.looseObject({
				asked: z.boolean().nullish(),
				note: z.union([z.number(), z.string()]).nullish(),
				reason: z.string().nullish(),
				comment: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
		other_recipients: z.array(z.string().nullable()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'tickets.replaceTags': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		description: z.string().nullish(),
		reference: z.string().nullish(),
		status: z.string().nullish(),
		priority: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		is_closed: z.boolean().nullish(),
		company_id: replyId.nullish(),
		workforce_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comments: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					author: z.string().nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					ticket_id: replyId.nullish(),
					title: z.string().nullish(),
					date: z.string().nullish(),
					timestamp: z.union([z.number(), z.string()]).nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
					content: z.string().nullish(),
					nature: z.string().nullish(),
					flow: z.union([z.number(), z.string()]).nullish(),
					is_done: z.boolean().nullish(),
					opportunity_id: replyId.nullish(),
					users: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					employees: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							invoices: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							quotations: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							documents: z
								.array(z.looseObject({ id: replyId.nullish() }))
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		review: z
			.looseObject({
				asked: z.boolean().nullish(),
				note: z.union([z.number(), z.string()]).nullish(),
				reason: z.string().nullish(),
				comment: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
		other_recipients: z.array(z.string().nullable()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'tickets.addComment': z.looseObject({
		id: identifier,
		title: z.string().nullish(),
		description: z.string().nullish(),
		reference: z.string().nullish(),
		status: z.string().nullish(),
		priority: z.string().nullish(),
		creation_date: z.string().nullish(),
		last_update_date: z.string().nullish(),
		is_closed: z.boolean().nullish(),
		company_id: replyId.nullish(),
		workforce_id: replyId.nullish(),
		project_id: replyId.nullish(),
		comments: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					author: z.string().nullish(),
					text: z.string().nullish(),
				}),
			)
			.nullish(),
		emails: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					company_id: replyId.nullish(),
					ticket_id: replyId.nullish(),
					title: z.string().nullish(),
					date: z.string().nullish(),
					timestamp: z.union([z.number(), z.string()]).nullish(),
					duration: z.union([z.number(), z.string()]).nullish(),
					content: z.string().nullish(),
					nature: z.string().nullish(),
					flow: z.union([z.number(), z.string()]).nullish(),
					is_done: z.boolean().nullish(),
					opportunity_id: replyId.nullish(),
					users: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					employees: z
						.array(
							z.looseObject({
								id: replyId.nullish(),
								email: z.string().nullish(),
								fullname: z.string().nullish(),
							}),
						)
						.nullish(),
					attachments: z
						.looseObject({
							invoices: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							quotations: z
								.array(
									z.looseObject({
										id: replyId.nullish(),
										number: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							documents: z
								.array(z.looseObject({ id: replyId.nullish() }))
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		review: z
			.looseObject({
				asked: z.boolean().nullish(),
				note: z.union([z.number(), z.string()]).nullish(),
				reason: z.string().nullish(),
				comment: z.string().nullish(),
				date: z.string().nullish(),
			})
			.nullish(),
		employees: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					cellphone_number: z.string().nullish(),
				}),
			)
			.nullish(),
		other_recipients: z.array(z.string().nullable()).nullish(),
		tags: z.array(z.string().nullable()).nullish(),
		custom_fields: z
			.looseObject({
				customFieldName: z.json().nullish(),
				myCustomField: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
	}),
	'customFields.list': z.array(
		z.looseObject({
			customFieldName: z.json().nullish(),
			myCustomField: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'users.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			email: z.string().nullish(),
			fullname: z.string().nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			phone_number: z.string().nullish(),
			cellphone_number: z.string().nullish(),
			company_natures: z.string().nullish(),
			roles: z.string().nullish(),
		}),
	),
	'credits.getHistory': z.looseObject({
		current_credits: z.union([z.number(), z.string()]).nullish(),
		total_credits_consumed: z.union([z.number(), z.string()]).nullish(),
		total_credits_added: z.union([z.number(), z.string()]).nullish(),
		total_euros: z.union([z.number(), z.string()]).nullish(),
		mouvements: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					credits: z.union([z.number(), z.string()]).nullish(),
					euros: z.union([z.number(), z.string()]).nullish(),
					comments: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'languages.list': z.array(z.string().nullable()),
	'staff.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			firstname: z.string().nullish(),
			lastname: z.string().nullish(),
			email: z.string().nullish(),
			gender: z.string().nullish(),
			birth: z.string().nullish(),
			address_street: z.string().nullish(),
			address_zip_code: z.union([z.number(), z.string()]).nullish(),
			address_city: z.string().nullish(),
			job: z.string().nullish(),
			phone: z.string().nullish(),
			entry_date: z.string().nullish(),
			exit_date: z.string().nullish(),
			thirdparty_code: z.string().nullish(),
			thirdparty_code_salary: z.string().nullish(),
			average_hourly_cost: z.union([z.number(), z.string()]).nullish(),
			payslips: z
				.array(
					z.looseObject({
						id: replyId.nullish(),
						workforce_id: replyId.nullish(),
						date: z.string().nullish(),
						start_date: z.string().nullish(),
						end_date: z.string().nullish(),
						net_salary: z.union([z.number(), z.string()]).nullish(),
						total_cost: z.union([z.number(), z.string()]).nullish(),
						total_hours: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'staff.get': z.looseObject({
		id: identifier,
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		gender: z.string().nullish(),
		birth: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		job: z.string().nullish(),
		phone: z.string().nullish(),
		entry_date: z.string().nullish(),
		exit_date: z.string().nullish(),
		thirdparty_code: z.string().nullish(),
		thirdparty_code_salary: z.string().nullish(),
		average_hourly_cost: z.union([z.number(), z.string()]).nullish(),
		payslips: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					workforce_id: replyId.nullish(),
					date: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					net_salary: z.union([z.number(), z.string()]).nullish(),
					total_cost: z.union([z.number(), z.string()]).nullish(),
					total_hours: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'staff.setHourlyCost': z.looseObject({
		id: identifier,
		firstname: z.string().nullish(),
		lastname: z.string().nullish(),
		email: z.string().nullish(),
		gender: z.string().nullish(),
		birth: z.string().nullish(),
		address_street: z.string().nullish(),
		address_zip_code: z.union([z.number(), z.string()]).nullish(),
		address_city: z.string().nullish(),
		job: z.string().nullish(),
		phone: z.string().nullish(),
		entry_date: z.string().nullish(),
		exit_date: z.string().nullish(),
		thirdparty_code: z.string().nullish(),
		thirdparty_code_salary: z.string().nullish(),
		average_hourly_cost: z.union([z.number(), z.string()]).nullish(),
		payslips: z
			.array(
				z.looseObject({
					id: replyId.nullish(),
					workforce_id: replyId.nullish(),
					date: z.string().nullish(),
					start_date: z.string().nullish(),
					end_date: z.string().nullish(),
					net_salary: z.union([z.number(), z.string()]).nullish(),
					total_cost: z.union([z.number(), z.string()]).nullish(),
					total_hours: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'absences.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			workforce: z
				.looseObject({
					id: replyId.nullish(),
					firstname: z.string().nullish(),
					lastname: z.string().nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			nature: z
				.looseObject({ id: replyId.nullish(), name: z.string().nullish() })
				.nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			nb_days: z.union([z.number(), z.string()]).nullish(),
			status: z.string().nullish(),
			approval_date: z.string().nullish(),
			rejected_date: z.string().nullish(),
			payslip_id: replyId.nullish(),
		}),
	),
	'payslips.list': z.array(
		z.looseObject({
			id: replyId.nullish(),
			workforce_id: replyId.nullish(),
			date: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			net_salary: z.union([z.number(), z.string()]).nullish(),
			total_cost: z.union([z.number(), z.string()]).nullish(),
			total_hours: z.union([z.number(), z.string()]).nullish(),
		}),
	),
};
