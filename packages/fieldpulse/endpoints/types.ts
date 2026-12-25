import { z } from 'zod';

// FieldPulse documents no reply fields, so these come from what each record accepts. Numbers can arrive as text.
const value = z.unknown();
const map = z.record(z.string(), z.unknown());
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);
// A field whose type FieldPulse doesn't say. The list and object forms stay open for the same reason.
const scalar = z.union([
	z.string(),
	z.number(),
	z.boolean(),
	z.array(z.unknown()),
	map,
]);

export const fieldpulseEndpointInputSchemas = {
	'jobs.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		search: z.string().optional().describe('Search string.'),
		sort_by: z
			.string()
			.optional()
			.describe('Allowed values: created_at, updated_at.'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		created_from: z
			.string()
			.optional()
			.describe("Job's created_at UNIX timestamp."),
		created_to: z
			.string()
			.optional()
			.describe("Job's created_at UNIX timestamp."),
		status_id: id.optional().describe('Comma separated custom status ids'),
		with_custom_fields: z
			.boolean()
			.optional()
			.describe('Optional. Possible values are true or false.'),
		qb_class: z
			.string()
			.optional()
			.describe('Parameter for filtering by quickbook class name.'),
	}),
	'assetCategories.create': z.strictObject({
		body: z.strictObject({
			title: z
				.string()
				.max(200)
				.describe('The title should be unique for user company.'),
		}),
	}),
	'assetCategories.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'assetCategories.delete': z.strictObject({ id: id }),
	'assetCategories.get': z.strictObject({ id: id }),
	'assetCategories.update': z.strictObject({
		id: id,
		body: z.strictObject({
			title: z
				.string()
				.max(200)
				.describe('The title should be unique for user company.'),
		}),
	}),
	'assets.create': z.strictObject({
		body: z.strictObject({
			title: z.string().max(200),
			status: z.enum(['uninstalled', 'installed', 'retired']),
			customer_id: id.nullable().optional().describe('Existing customer id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			asset_category_id: id
				.nullable()
				.optional()
				.describe('Existing asset category id.'),
			asset_type: z.enum(['company', 'customer']).optional(),
			is_template: z.boolean().optional(),
			tag: z.string().max(255).optional(),
			location: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Location string for example "Some street 1, City, State, Zip Code".',
				),
			install_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Unix timestamp.'),
			manufacturer: z
				.string()
				.max(255)
				.optional()
				.describe('Mannufacturer name.'),
			model: z.string().max(255).optional().describe('Model name.'),
			model_number: z.string().max(255).optional(),
			serial_number: z.string().max(255).optional(),
			model_year: z.number().int().optional(),
			model_details: z.string().max(4000).optional(),
			warranty_expiration: z.number().int().optional().describe('10 digits.'),
			labor_warranty_expiration: z
				.number()
				.int()
				.optional()
				.describe('10 digits.'),
			warranty_information: z.string().max(4000).optional(),
			labor_warranty_information: z.string().max(4000).optional(),
			condition: z.string().max(255).optional(),
			issues: z.string().max(4000).optional(),
			notes: z.string().max(4000).optional(),
			job_ids: z
				.array(id)
				.optional()
				.describe('Array of existing job ids to associate the asset.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			location_description: z.string().max(2000).nullable().optional(),
			tags: z.array(z.number().int()).optional().describe('Array of tag ids.'),
		}),
	}),
	'assets.list': z.strictObject({
		status: z.string().optional().describe('Get by status.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		search: z.string().optional().describe('Search string'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'assets.delete': z.strictObject({ id: id }),
	'assets.get': z.strictObject({ id: id }),
	'assets.update': z.strictObject({
		id: id,
		body: z.strictObject({
			title: z.string().max(200),
			status: z.enum(['uninstalled', 'installed', 'retired']),
			customer_id: id.nullable().optional().describe('Existing customer id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			asset_category_id: id
				.nullable()
				.optional()
				.describe('Existing asset category id.'),
			asset_type: z.enum(['company', 'customer']).optional(),
			is_template: z.boolean().optional(),
			tag: z.string().max(255).optional(),
			location: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Location string for example "Some street 1, City, State, Zip Code".',
				),
			install_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Unix timestamp.'),
			manufacturer: z
				.string()
				.max(255)
				.optional()
				.describe('Mannufacturer name.'),
			model: z.string().max(255).optional().describe('Model name.'),
			model_number: z.string().max(255).optional(),
			serial_number: z.string().max(255).optional(),
			model_year: z.number().int().optional(),
			model_details: z.string().max(4000).optional(),
			warranty_expiration: z.number().int().optional().describe('10 digits.'),
			labor_warranty_expiration: z
				.number()
				.int()
				.optional()
				.describe('10 digits.'),
			warranty_information: z.string().max(4000).optional(),
			labor_warranty_information: z.string().max(4000).optional(),
			condition: z.string().max(255).optional(),
			issues: z.string().max(4000).optional(),
			notes: z.string().max(4000).optional(),
			job_ids: z
				.array(id)
				.optional()
				.describe('Array of existing job ids to associate the asset.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			location_description: z.string().max(2000).nullable().optional(),
			tags: z.array(z.number().int()).optional().describe('Array of tag ids.'),
		}),
	}),
	'comments.create': z.strictObject({
		body: z.strictObject({
			text: z.string().max(4000),
			commentable_id: id.describe(
				'The id of the entity (customer, job, etc .. ) for which belongs the comment.',
			),
			commentable_type: z
				.string()
				.describe(
					'The entity (customer, job, etc .. ) for which belongs the comment.',
				),
		}),
	}),
	'comments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		object_type: z.string().optional().describe('Get comment for the object.'),
		object_id: id.optional().describe('Comment object id'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'comments.delete': z.strictObject({ id: id }),
	'comments.get': z.strictObject({ id: id }),
	'comments.update': z.strictObject({
		id: id,
		body: z.strictObject({
			text: z.string().max(4000),
			commentable_id: id
				.optional()
				.describe(
					'The id of the entity (customer, job, etc .. ) for which belongs the comment.',
				),
			commentable_type: z
				.string()
				.optional()
				.describe(
					'The entity (customer, job, etc .. ) for which belongs the comment.',
				),
		}),
	}),
	'companyProfiles.get': z.strictObject({ id: id }),
	'companyProfiles.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Defaults to 50 items per page. Starts at 1.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
		search: z.string().optional().describe('Search string.'),
	}),
	'contracts.get': z.strictObject({ id: id }),
	'contracts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'customFields.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(255).describe('Unique for the user company.'),
			position: z.number(),
			permission: z
				.string()
				.max(255)
				.describe('Comma-separated string of user rules, for example 1,2,3.'),
			is_active: z.boolean(),
			object: z
				.enum([
					'customer',
					'job',
					'project',
					'invoice',
					'asset',
					'job_visit',
					'maintenance_agreement',
					'order',
				])
				.describe('The type of custom field.'),
			can_customer_view: z.boolean().optional(),
			field_widget_id: id.describe('Existing custom field widget id.'),
			settings: z
				.strictObject({
					field_instance_id: id.describe('Existing custom field instance id.'),
					allowed_values: z.array(z.string()).nullable().optional(),
					default_value: z.array(value).nullable().optional(),
				})
				.optional(),
		}),
	}),
	'customFields.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		object_type: z
			.string()
			.optional()
			.describe(
				'Allowed values: customer, job, invoice, item, maintenance_agreement, project, asset, material_list.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'customFields.delete': z.strictObject({ customfieldId: id }),
	'customFields.get': z.strictObject({ customfieldId: id }),
	'customFields.update': z.strictObject({
		customfieldId: id,
		body: z.strictObject({
			name: z.string().max(255),
			position: z.number().optional(),
			permission: z
				.string()
				.max(255)
				.optional()
				.describe('Comma-separated string of user rules, for example 1,2,3.'),
			is_active: z.boolean().optional(),
			object: z
				.enum([
					'customer',
					'job',
					'project',
					'invoice',
					'asset',
					'job_visit',
					'maintenance_agreement',
					'order',
				])
				.optional()
				.describe('The type of custom field.'),
			can_customer_view: z.boolean().optional(),
			field_widget_id: id
				.optional()
				.describe('Existing custom field widget id.'),
			settings: z
				.strictObject({
					field_instance_id: id.describe('Existing custom field instance id.'),
					allowed_values: z.array(z.string()).nullable().optional(),
					default_value: z.array(value).nullable().optional(),
				})
				.optional(),
		}),
	}),
	'customerContacts.create': z.strictObject({
		customerId: id,
		body: z.strictObject({
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			email: z.string().max(1000).optional(),
			notes: z.string().max(1000).optional(),
			phone: z
				.string()
				.max(255)
				.optional()
				.describe('Should be valid phone number.'),
			order: z.number().int().optional().describe('The order of the contact.'),
		}),
	}),
	'customerContacts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
		customerId: id,
	}),
	'customers.create': z.strictObject({
		body: z.strictObject({
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			display_name: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Required if first_name and last_name are not provided or empty and should be unique.',
				),
			email: z.string().max(255).optional(),
			phone: z
				.string()
				.max(255)
				.optional()
				.describe('Should be valid phone number.'),
			notes: z.string().max(7500).optional(),
			has_different_billing_address: z.boolean().optional(),
			status: z
				.enum([
					'lead',
					'opportunity',
					'current customer',
					'lost',
					'other',
					'inactive',
				])
				.optional(),
			company_name: z.string().max(255).optional(),
			alt_email: z.string().max(255).optional(),
			billing_address_1: z.string().max(1000).optional(),
			billing_address_2: z.string().max(1000).optional(),
			billing_city: z.string().max(255).optional(),
			billing_state: z.string().max(255).optional(),
			billing_zip_code: z.string().max(255).optional(),
			assigned_to: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The id of user whom assigned the customer.'),
			secondary_email: z.string().max(255).optional(),
			secondary_phone: z
				.string()
				.max(255)
				.optional()
				.describe('Should be valid phone number.'),
			service_address_1: z.string().max(255).optional(),
			service_address_2: z.string().max(255).optional(),
			service_address_city: z.string().max(255).optional(),
			service_address_state: z.string().max(255).optional(),
			service_address_zip_code: z.string().max(255).optional(),
			job_notes: z.string().max(4000).optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			locations: z
				.array(
					z.strictObject({
						object_type: z
							.string()
							.describe('Indicate the location object type.'),
						object_id: id
							.nullable()
							.optional()
							.describe('Indicate the location object id.'),
						title: z.string().max(255),
						address_1: z.string().max(255).nullable().optional(),
						address_2: z.string().max(255).nullable().optional(),
						city: z.string().max(255).nullable().optional(),
						state: z.string().max(255).nullable().optional(),
						zip_code: z.string().max(255).nullable().optional(),
						is_main_location: z
							.boolean()
							.optional()
							.describe('Indicate if the location is main.'),
					}),
				)
				.optional()
				.describe('Array for creating customer location(s).'),
			account_type: z
				.enum(['individual', 'company'])
				.optional()
				.describe('Indicate customer type.'),
			pipeline_status_id: id
				.optional()
				.describe('Existing pipeline status id.'),
			lead_source_id: id.optional().describe('Existing lead source id.'),
			tags: z
				.array(z.number().int())
				.optional()
				.describe('Array of existing customer tag ids.'),
		}),
	}),
	'customers.list': z.strictObject({
		sort_by: z
			.string()
			.optional()
			.describe('Allowed values: searchable, email, phone, address_1'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'customers.delete': z.strictObject({ customerId: id }),
	'customers.get': z.strictObject({ customerId: id }),
	'customers.update': z.strictObject({
		customerId: id,
		body: z.strictObject({
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			display_name: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Required if first_name and last_name are not provided or empty and should be unique.',
				),
			email: z.string().max(255).optional(),
			phone: z
				.string()
				.max(255)
				.optional()
				.describe('Should be valid phone number.'),
			notes: z.string().max(7500).optional(),
			has_different_billing_address: z.boolean().optional(),
			status: z
				.enum([
					'lead',
					'opportunity',
					'current customer',
					'lost',
					'other',
					'inactive',
				])
				.optional(),
			company_name: z.string().max(255).optional(),
			alt_email: z.string().max(255).optional(),
			billing_address_1: z.string().max(1000).optional(),
			billing_address_2: z.string().max(1000).optional(),
			billing_city: z.string().max(255).optional(),
			billing_state: z.string().max(255).optional(),
			billing_zip_code: z.string().max(255).optional(),
			assigned_to: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('The id of user whom assigned the customer.'),
			secondary_email: z.string().max(255).optional(),
			secondary_phone: z
				.string()
				.max(255)
				.optional()
				.describe('Should be valid phone number.'),
			service_address_1: z.string().max(255).optional(),
			service_address_2: z.string().max(255).optional(),
			service_address_city: z.string().max(255).optional(),
			service_address_state: z.string().max(255).optional(),
			service_address_zip_code: z.string().max(255).optional(),
			job_notes: z.string().max(4000).optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			locations: z
				.array(
					z.strictObject({
						object_type: z
							.string()
							.describe('Indicate the location object type.'),
						object_id: id.describe('Indicate the location object id.'),
						title: z.string().max(255),
						address_1: z.string().max(255).nullable().optional(),
						address_2: z.string().max(255).nullable().optional(),
						city: z.string().max(255).nullable().optional(),
						state: z.string().max(255).nullable().optional(),
						zip_code: z.string().max(255).nullable().optional(),
						is_main_location: z
							.boolean()
							.optional()
							.describe('Indicate if the location is main.'),
					}),
				)
				.optional()
				.describe('Array for creating customer location(s).'),
			account_type: z
				.enum(['individual', 'company'])
				.optional()
				.describe('Indicate customer type.'),
			pipeline_status_id: id
				.optional()
				.describe('Existing pipeline status id.'),
			lead_source_id: id.optional().describe('Existing lead source id.'),
			tags: z
				.array(z.number().int())
				.optional()
				.describe('Array of existing customer tag ids.'),
		}),
	}),
	'customerContacts.delete': z.strictObject({ customerId: id, contactId: id }),
	'customerContacts.get': z.strictObject({ customerId: id, contactId: id }),
	'customerContacts.update': z.strictObject({
		customerId: id,
		contactId: id,
		body: z.strictObject({
			first_name: z.string().max(255).optional(),
			last_name: z.string().max(255).optional(),
			email: z.string().max(255).optional(),
			notes: z.string().max(1000).optional(),
			phone: z
				.string()
				.max(255)
				.optional()
				.describe('Should be valid phone number.'),
			order: z.number().int().optional().describe('The order of the contact.'),
		}),
	}),
	'estimates.create': z.strictObject({
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			status_id: id
				.optional()
				.describe('Existing estimate type custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing estimate type status workflow id.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the estimate will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			expenses: z
				.array(
					z.strictObject({
						amount: z.string().describe('A number, sent as a string.'),
						description: z.string().max(1000).optional(),
						title: z.string().max(60),
						type: z.enum(['service', 'product']),
					}),
				)
				.nullable()
				.optional(),
			options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						qbd_discount_id: id
							.nullable()
							.optional()
							.describe('Existing Quickbook Discount Item id.'),
						tab_title: z.string().nullable().optional(),
						line_discount: z
							.strictObject({
								title: z.string(),
								description: z.string().nullable().optional(),
								type: z.string(),
								amount: z.string().describe('A number, sent as a string.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			add_on_options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						tab_title: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Required if company xero is enabled and not_optional_line_items is not set.',
				),
			optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			not_optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			is_scheduled_estimate: z.boolean().optional(),
			start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.describe('Exists in teams for the company.'),
						user_id: id.describe('Exists in users for the company.'),
					}),
				)
				.optional(),
		}),
	}),
	'estimates.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		sort_by: z
			.string()
			.optional()
			.describe('Value can be any attribute name from the current resource.'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
		'rel[public_link]': z
			.string()
			.optional()
			.describe('For getting single latest public link for the Estimate'),
		'rel[public_links]': z
			.string()
			.optional()
			.describe('For getting all public links for the Estimate'),
	}),
	'estimates.delete': z.strictObject({ estimateId: id }),
	'estimates.get': z.strictObject({
		'rel[public_link]': z
			.string()
			.optional()
			.describe('For getting single latest public link for the Estimate'),
		'rel[public_links]': z
			.string()
			.optional()
			.describe('For getting all public links for the Estimate'),
		estimateId: id,
	}),
	'estimates.update': z.strictObject({
		estimateId: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the estimate will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			is_scheduled_estimate: z.boolean().optional(),
			start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.describe('Exists in teams for the company.'),
						user_id: id.describe('Exists in users for the company.'),
					}),
				)
				.optional(),
		}),
	}),
	'estimates.listQuickBooksClasses': z.strictObject({
		active: z.boolean().optional().describe('Optional. Values true/false.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Default 20. Maximum 100. Starts at 1.'),
	}),
	'estimates.listStatusWorkflows': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'estimates.listStatuses': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'invoices.create': z.strictObject({
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			status: z
				.literal([2, 3, 4, 5, 6])
				.optional()
				.describe(
					'2 = draft, 3 = invoiced, 4 = paid, 5 = partialy paid, 6 = void.',
				),
			status_id: id
				.optional()
				.describe('Existing invoice type custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing invoice type status workflow id.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the invoice will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			expenses: z
				.array(
					z.strictObject({
						amount: z.string().describe('A number, sent as a string.'),
						description: z.string().max(1000).optional(),
						title: z.string().max(60),
						type: z.enum(['service', 'product']),
					}),
				)
				.nullable()
				.optional(),
			options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						qbd_discount_id: id
							.nullable()
							.optional()
							.describe('Existing Quickbook Discount Item id.'),
						tab_title: z.string().nullable().optional(),
						line_discount: z
							.strictObject({
								title: z.string(),
								description: z.string().nullable().optional(),
								type: z.string(),
								amount: z.string().describe('A number, sent as a string.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			add_on_options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						tab_title: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Required if company xero is enabled and not_optional_line_items is not set.',
				),
			optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			not_optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			payments: z
				.array(
					z.strictObject({
						invoice_id: id.describe('Existing invoice id.'),
						payment_date: z.number().int().describe('Unix timestamp.'),
						amount: z.string().describe('A number, sent as a string.'),
						method: z.enum([
							'cash',
							'check',
							'card',
							'square',
							'bank_transfer',
							'other',
						]),
						payment_method_id: id
							.nullable()
							.optional()
							.describe('Existing payment method id.'),
						qbd_discount_account_id: id
							.nullable()
							.optional()
							.describe('Required if qbd_discount_amount is set.'),
						qbd_discount_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						notes: z.string().max(4000).optional(),
						square_transaction_id: id.optional(),
						can_sync_with_integrations: z.boolean().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
		}),
	}),
	'invoices.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		sort_by: z
			.string()
			.optional()
			.describe('Value can be any attribute name from the current resource.'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
		'rel[public_link]': z
			.string()
			.optional()
			.describe('For getting single latest public link for the Invoice'),
		'rel[public_links]': z
			.string()
			.optional()
			.describe('For getting all public links for the Invoice'),
	}),
	'invoices.delete': z.strictObject({ invoiceId: id }),
	'invoices.get': z.strictObject({
		'rel[public_link]': z
			.string()
			.optional()
			.describe('For getting single latest public link for the Invoice'),
		'rel[public_links]': z
			.string()
			.optional()
			.describe('For getting all public links for the Invoice'),
		invoiceId: id,
	}),
	'invoices.update': z.strictObject({
		invoiceId: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the invoice will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
		}),
	}),
	'invoices.listQuickBooksClasses': z.strictObject({
		active: z.boolean().optional().describe('Optional. Values true/false.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Default 20. Maximum 100. Starts at 1.'),
	}),
	'invoices.listStatusWorkflows': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'invoices.listStatuses': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'invoices.updateLinePrices': z.strictObject({
		invoiceId: id,
		body: z.strictObject({
			line_items: z
				.array(
					z.strictObject({
						id: id.describe('Existing line item id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id,
									unit_cost: z.number().optional(),
									unit_price: z.number().optional(),
								}),
							)
							.describe('Array of items in line components.'),
					}),
				)
				.describe('Array of invoice line items.'),
		}),
	}),
	'items.create': z.strictObject({
		body: z.strictObject({
			name: z.string().max(400).describe('Unique for the company.'),
			default_taxable: z.boolean(),
			default_description: z.string().max(5000).optional(),
			type: z.enum(['service', 'product', 'reece-item']),
			sku: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('Unique item sku for the company.'),
			default_unit_price: z.number().optional(),
			default_unit_cost: z.number().optional(),
			default_quantity: z.number(),
			track_inventory: z.boolean().optional(),
			is_active: z.boolean().optional(),
			xero_sales_account: z.number().int().nullable().optional(),
			xero_tax_account: z.number().int().nullable().optional(),
			tax_rate: z.union([z.number(), z.string()]).optional(),
			vendor_id: id.nullable().optional().describe('Existing vendor id.'),
			vendor_type: z.enum(['integrated', 'third_party']).nullable().optional(),
			vendor_name: z.string().nullable().optional(),
			supplier_item_id: id
				.nullable()
				.optional()
				.describe('Required if vendor_type is integrated.'),
			is_automatic_replenishment_by_purchase_order_enabled: z
				.boolean()
				.nullable()
				.optional(),
			auto_reorder_level: z
				.number()
				.int()
				.optional()
				.describe(
					'Required if is_automatic_replenishment_by_purchase_order_enabled is true.',
				),
			replenishment_level: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Must be greater then auto reorder level. Required if is_automatic_replenishment_by_purchase_order_enabled is true.',
				),
			minimum_order_quantity: z.number().nullable().optional(),
			price_update_method: z
				.enum(['set_price_manually', 'automatic_markup', 'use_cmp_pricing'])
				.optional(),
			automatic_markup_percentage: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Required if price_update_method is automatic_markup.'),
			inventory_mode: z.enum(['default', 'serialized_inventory']).optional(),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Tax Code Id.'),
			qbo_purchase_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Tax Code Id.'),
			qbo_income_account_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Account Id.'),
			qbo_expense_account_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Account Id.'),
			qbo_asset_account_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Account Id.'),
			qbo_id: id.nullable().optional(),
			quantity_available: z.number().optional(),
			unit_measure: z.string().optional(),
			external_id: id.nullable().optional(),
			external_type: z.string().nullable().optional(),
			external_sync_status: z.string().nullable().optional(),
			upc: z.string().nullable().optional(),
			unit_cost_per_unit_measure: z.number().optional(),
			unit_price_per_unit_measure: z.number().optional(),
			minimum_dimensional_size: z.number().optional(),
			maximum_dimensional_size: z.number().optional(),
			is_round_up_to_even_dimensional_size: z.boolean().optional(),
			is_labor_item: z.boolean().optional(),
			inventory_hub_items: z
				.array(
					z.strictObject({
						inventory_hub_id: id.describe('Existing inventory hub id.'),
						is_automatic_replenishment_by_purchase_order_enabled: z.boolean(),
						auto_reorder_level: z
							.number()
							.int()
							.describe('Should be greater or equal to 0.'),
						replenishment_level: z
							.number()
							.int()
							.describe('Should be greater or equal to 0.'),
						quantity_available: z.number(),
					}),
				)
				.nullable()
				.optional(),
			item_links: z
				.array(
					z.strictObject({
						item_id: id.nullable().optional().describe('Existing item id.'),
						name: z.string().max(255),
						url: z.string().max(255),
					}),
				)
				.optional(),
			serialized_inventories: z
				.array(
					z.strictObject({
						serial_number: z
							.string()
							.max(255)
							.describe('Unique for the company serialized inventories.'),
						reference_number: z.string().max(255).optional(),
						asset_template_id: id
							.nullable()
							.optional()
							.describe('Existing asset id.'),
						invoice_id: id.describe('Existing invoice id.'),
						hub_id: id.describe('Existing inventory hub id.'),
						id_number: z.string().nullable().optional(),
						default_unit_cost: z.union([z.number(), z.string()]).optional(),
					}),
				)
				.nullable()
				.optional(),
			item_price_tiers: z
				.array(
					z.strictObject({
						tier_id: id.describe('Existing Price Tier Id.'),
						adjustment_property: z.enum([
							'unit_cost',
							'unit_price',
							'list_price',
						]),
						adjustment_value: z.number().optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
			tags: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Array of tag ids.'),
		}),
	}),
	'items.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'items.get': z.strictObject({ id: id }),
	'items.update': z.strictObject({
		id: id,
		body: z.strictObject({
			name: z.string().max(400).optional().describe('Unique for the company.'),
			default_taxable: z.boolean().optional(),
			default_description: z.string().max(5000).optional(),
			type: z.enum(['service', 'product', 'reece-item']).optional(),
			sku: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe('Unique item sku for the company.'),
			default_unit_price: z.number().optional(),
			default_unit_cost: z.number().optional(),
			default_quantity: z.number().optional(),
			track_inventory: z.boolean().optional(),
			is_active: z.boolean().optional(),
			xero_sales_account: z.number().int().nullable().optional(),
			xero_tax_account: z.number().int().nullable().optional(),
			tax_rate: z.union([z.number(), z.string()]).optional(),
			vendor_id: id.nullable().optional().describe('Existing vendor id.'),
			vendor_type: z.enum(['integrated', 'third_party']).nullable().optional(),
			vendor_name: z.string().nullable().optional(),
			supplier_item_id: id
				.nullable()
				.optional()
				.describe('Required if vendor_type is integrated.'),
			is_automatic_replenishment_by_purchase_order_enabled: z
				.boolean()
				.nullable()
				.optional(),
			auto_reorder_level: z
				.number()
				.int()
				.optional()
				.describe(
					'Required if is_automatic_replenishment_by_purchase_order_enabled is true.',
				),
			replenishment_level: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Must be greater then auto reorder level. Required if is_automatic_replenishment_by_purchase_order_enabled is true.',
				),
			minimum_order_quantity: z.number().nullable().optional(),
			price_update_method: z
				.enum(['set_price_manually', 'automatic_markup', 'use_cmp_pricing'])
				.optional(),
			automatic_markup_percentage: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Required if price_update_method is automatic_markup.'),
			inventory_mode: z.enum(['default', 'serialized_inventory']).optional(),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Tax Code Id.'),
			qbo_purchase_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Tax Code Id.'),
			qbo_income_account_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Account Id.'),
			qbo_expense_account_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Account Id.'),
			qbo_asset_account_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Account Id.'),
			qbo_id: id.nullable().optional(),
			quantity_available: z.number().optional(),
			unit_measure: z.string().optional(),
			external_id: id.nullable().optional(),
			external_type: z.string().nullable().optional(),
			external_sync_status: z.string().nullable().optional(),
			upc: z.string().nullable().optional(),
			unit_cost_per_unit_measure: z.number().optional(),
			unit_price_per_unit_measure: z.number().optional(),
			minimum_dimensional_size: z.number().optional(),
			maximum_dimensional_size: z.number().optional(),
			is_round_up_to_even_dimensional_size: z.boolean().optional(),
			is_labor_item: z.boolean().optional(),
			inventory_hub_items: z
				.array(
					z.strictObject({
						inventory_hub_id: id.describe('Existing inventory hub id.'),
						is_automatic_replenishment_by_purchase_order_enabled: z.boolean(),
						auto_reorder_level: z
							.number()
							.int()
							.describe('Should be greater or equal to 0.'),
						replenishment_level: z
							.number()
							.int()
							.describe('Should be greater or equal to 0.'),
						quantity_available: z.number(),
					}),
				)
				.nullable()
				.optional(),
			item_links: z
				.array(
					z.strictObject({
						item_id: id.nullable().optional().describe('Existing item id.'),
						name: z.string().max(255),
						url: z.string().max(255),
					}),
				)
				.optional(),
			serialized_inventories: z
				.array(
					z.strictObject({
						serial_number: z
							.string()
							.max(255)
							.describe('Unique for the company serialized inventories.'),
						reference_number: z.string().max(255).optional(),
						asset_template_id: id
							.nullable()
							.optional()
							.describe('Existing asset id.'),
						invoice_id: id.describe('Existing invoice id.'),
						hub_id: id.describe('Existing inventory hub id.'),
						id_number: z.string().nullable().optional(),
						default_unit_cost: z.union([z.number(), z.string()]).optional(),
					}),
				)
				.nullable()
				.optional(),
			item_price_tiers: z
				.array(
					z.strictObject({
						tier_id: id.describe('Existing Price Tier Id.'),
						adjustment_property: z.enum([
							'unit_cost',
							'unit_price',
							'list_price',
						]),
						adjustment_value: z.number().optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
			tags: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Array of tag ids.'),
		}),
	}),
	'jobs.create': z
		.strictObject({
			body: z.strictObject({
				customer_id: id.describe('Existing customer id.'),
				project_id: id.nullable().optional().describe('Existing project id.'),
				job_type: z.string().max(150),
				subtitle: z.string().max(150).optional(),
				status: z
					.literal([1, 2, 3, 4, 5, 6])
					.optional()
					.describe(
						'Required if status_id is not set. 1 = new, 2 = in progress, 3 = pending, 4 = completed, 5 = canceled, 6 = on the way.',
					),
				status_id: id.optional().describe('Required if status is not set.'),
				status_workflow_id: id
					.optional()
					.describe('Required if status_id is set.'),
				start_time: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Timestamp.'),
				end_time: z.number().int().nullable().optional().describe('Timestamp.'),
				due_date: z.number().int().nullable().optional().describe('Timestamp.'),
				billing: z.number().int(),
				notes: z.string().max(7500).optional(),
				field_notes: z.string().max(5000).optional(),
				location_id: id.nullable().optional().describe('Existing location id.'),
				generate_invoice: z.boolean().optional(),
				type: z.enum(['task', 'job']).optional(),
				is_template: z.boolean().optional(),
				in_progress_status_log: z.number().int().nullable().optional(),
				template_id: id
					.nullable()
					.optional()
					.describe('Existing job template id.'),
				hazardco_swms_id: id
					.nullable()
					.optional()
					.describe('Existing swms file id.'),
				maintenance_agreement_id: id
					.nullable()
					.optional()
					.describe('Existing maintenance agreement id.'),
				maintenance_occurrence_id: id
					.nullable()
					.optional()
					.describe('Existing maintenance occurrence id.'),
				recurring_parent_id: id
					.nullable()
					.optional()
					.describe('Existing job recurring id.'),
				task_category_id: id
					.nullable()
					.optional()
					.describe('Existing task category id.'),
				customer_contact_id: id
					.nullable()
					.optional()
					.describe('Existing customer contact id.'),
				assignments: z
					.array(
						z.strictObject({
							team_id: id.nullable().optional().describe('Existing team id.'),
							assigned_members: z
								.array(z.number().int())
								.describe('Existing user ids.'),
						}),
					)
					.optional(),
				customfields: z
					.array(
						z.strictObject({
							id: id
								.nullable()
								.optional()
								.describe('Required if field_instance_id is not set.'),
							field_instance_id: id
								.nullable()
								.optional()
								.describe('Required if id is not set.'),
							value: z.string().describe('Custom value.'),
						}),
					)
					.nullable()
					.optional()
					.describe('Array of custom fields.'),
				visits: z
					.array(
						z.strictObject({
							status: z
								.literal([1, 2, 3, 4, 5, 6])
								.nullable()
								.optional()
								.describe(
									'1 = new, 2 = in progress, 3 = pending, 4 = completed, 5 = canceled, 6 = on the way.',
								),
							title: z.string().nullable().optional(),
							subtitle: z.string().nullable().optional(),
							is_visible: z.boolean().optional(),
							start_time: z
								.number()
								.int()
								.nullable()
								.optional()
								.describe('Timestamp.'),
							end_time: z
								.number()
								.int()
								.nullable()
								.optional()
								.describe('Timestamp.'),
						}),
					)
					.nullable()
					.optional(),
				tags: z
					.array(z.number().int())
					.optional()
					.describe('Array of tag ids.'),
				customer_arrival_window_start_time: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Timestamp.'),
				customer_arrival_window_end_time: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe('Timestamp.'),
				asset_ids: z
					.array(id)
					.optional()
					.describe('Array of existing assets ids.'),
				qb_time_class_id: id
					.nullable()
					.optional()
					.describe('Existing Quickbooks Time class id.'),
				is_visible: z.boolean().optional().describe('To hide/show the job.'),
				status_based_button_workflow_id: id
					.nullable()
					.optional()
					.describe('Existing Status Based Button Workflow id.'),
			}),
		})
		.refine(
			(v) =>
				v.body.status !== undefined ||
				(v.body.status_id !== undefined &&
					v.body.status_workflow_id !== undefined),
			{
				message: 'Give a status, or a status_id with its status_workflow_id',
				path: ['body', 'status'],
			},
		),
	'jobs.delete': z.strictObject({ jobId: id }),
	'jobs.get': z.strictObject({
		with_custom_fields: z
			.boolean()
			.optional()
			.describe('Optional. Possible values are true or false.'),
		jobId: id,
	}),
	'jobs.update': z.strictObject({
		jobId: id,
		body: z.strictObject({
			customer_id: id.describe('Existing customer id.'),
			project_id: id.nullable().optional().describe('Existing project id.'),
			job_type: z.string().max(150),
			subtitle: z.string().max(150).optional(),
			status: z
				.literal([1, 2, 3, 4, 5, 6])
				.optional()
				.describe(
					'Required if status_id is not set. 1 = new, 2 = in progress, 3 = pending, 4 = completed, 5 = canceled, 6 = on the way.',
				),
			status_id: id.optional().describe('Required if status is not set.'),
			status_workflow_id: id
				.optional()
				.describe('Required if status_id is set.'),
			start_time: z.number().int().nullable().optional().describe('Timestamp.'),
			end_time: z.number().int().nullable().optional().describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			billing: z.number().int(),
			notes: z.string().max(7500).optional(),
			field_notes: z.string().max(5000).optional(),
			location_id: id.nullable().optional().describe('Existing location id.'),
			generate_invoice: z.boolean().optional(),
			type: z.enum(['task', 'job']).optional(),
			is_template: z.boolean().optional(),
			in_progress_status_log: z.number().int().nullable().optional(),
			template_id: id
				.nullable()
				.optional()
				.describe('Existing job template id.'),
			hazardco_swms_id: id
				.nullable()
				.optional()
				.describe('Existing swms file id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			recurring_parent_id: id
				.nullable()
				.optional()
				.describe('Existing job recurring id.'),
			task_category_id: id
				.nullable()
				.optional()
				.describe('Existing task category id.'),
			customer_contact_id: id
				.nullable()
				.optional()
				.describe('Existing customer contact id.'),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.nullable().optional().describe('Existing team id.'),
						assigned_members: z
							.array(z.number().int())
							.describe('Existing user ids.'),
					}),
				)
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
			visits: z
				.array(
					z.strictObject({
						status: z
							.literal([1, 2, 3, 4, 5, 6])
							.nullable()
							.optional()
							.describe(
								'1 = new, 2 = in progress, 3 = pending, 4 = completed, 5 = canceled, 6 = on the way.',
							),
						title: z.string().nullable().optional(),
						subtitle: z.string().nullable().optional(),
						is_visible: z.boolean().optional(),
						start_time: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe('Timestamp.'),
						end_time: z
							.number()
							.int()
							.nullable()
							.optional()
							.describe('Timestamp.'),
					}),
				)
				.nullable()
				.optional(),
			tags: z.array(z.number().int()).optional().describe('Array of tag ids.'),
			customer_arrival_window_start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			customer_arrival_window_end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			asset_ids: z
				.array(id)
				.optional()
				.describe('Array of existing assets ids.'),
			qb_time_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbooks Time class id.'),
			is_visible: z.boolean().optional().describe('To hide/show the job.'),
			status_based_button_workflow_id: id
				.nullable()
				.optional()
				.describe('Existing Status Based Button Workflow id.'),
		}),
	}),
	'jobs.listQuickBooksClasses': z.strictObject({
		active: z.boolean().optional().describe('Optional. Values true/false.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Default 20. Maximum 100. Starts at 1.'),
	}),
	'jobs.listStatuses': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'jobs.listStatusWorkflows': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'leadSources.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'locations.create': z.strictObject({
		body: z.strictObject({
			object_type: z.string().describe('Object type which location is.'),
			object_id: id.describe('Existing object id.'),
			title: z.string().max(255),
			address_1: z.string().max(255).nullable().optional(),
			address_2: z.string().max(255).nullable().optional(),
			city: z.string().max(255).nullable().optional(),
			state: z.string().max(255).nullable().optional(),
			zip_code: z.string().max(255).nullable().optional(),
			notes: z.string().max(5000).nullable().optional(),
			is_main_location: z.boolean().optional(),
			is_primary_location: z.boolean().optional(),
			primary_customer_contact_id: id
				.optional()
				.describe('Existing customer contact id.'),
		}),
	}),
	'locations.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		object_type: z
			.string()
			.optional()
			.describe('Allowed values: customer, job.'),
		object_id: id.optional().describe('Object ID.'),
		calculate_count: z
			.boolean()
			.optional()
			.describe('Optional. Values: true, false.'),
	}),
	'locations.delete': z.strictObject({ locationId: id }),
	'locations.get': z.strictObject({ locationId: id }),
	'locations.update': z.strictObject({
		locationId: id,
		body: z.strictObject({
			object_type: z.string().describe('Object type which location is.'),
			object_id: id.describe('Existing object id.'),
			title: z.string().max(255),
			address_1: z.string().max(255).nullable().optional(),
			address_2: z.string().max(255).nullable().optional(),
			city: z.string().max(255).nullable().optional(),
			state: z.string().max(255).nullable().optional(),
			zip_code: z.string().max(255).nullable().optional(),
			notes: z.string().max(5000).nullable().optional(),
			is_main_location: z.boolean().optional(),
			is_primary_location: z.boolean().optional(),
			primary_customer_contact_id: id
				.optional()
				.describe('Existing customer contact id.'),
		}),
	}),
	'maintenanceAgreements.connectInvoice': z.strictObject({
		body: z.strictObject({
			billing_occurrence_id: id.describe('Existing billing occurrence id.'),
			invoice_id: id.describe(
				'Not an estimate, must belong to the agreement customer, and the occurrence must not already have a different invoice.',
			),
		}),
	}),
	'maintenanceAgreements.connectJob': z.strictObject({
		body: z.strictObject({
			service_occurrence_id: id.describe('Existing service occurrence id.'),
			job_id: id.describe(
				'Must belong to the agreement customer. A scheduled occurrence that already has a different job is rejected.',
			),
		}),
	}),
	'maintenanceAgreements.create': z.strictObject({
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is false or not set.'),
			title: z.string().max(255),
			status_id: id.describe('Object type maintenance_agreement.'),
			status_workflow_id: id
				.nullable()
				.optional()
				.describe('Object type maintenance_agreement.'),
			customer_contact_id: id
				.nullable()
				.optional()
				.describe('Existing customer contact id.'),
			parent_invoice_id: id
				.nullable()
				.optional()
				.describe(
					'Not a template, and the agreement customer when a customer is set.',
				),
			timezone: z
				.string()
				.nullable()
				.optional()
				.describe('PHP timezone identifier.'),
			start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp. A date string is also accepted.'),
			end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp, same as or after start_time.'),
			job_location: z.string().max(255).nullable().optional(),
			agreement_notes: z.string().nullable().optional(),
			job_notes: z.string().nullable().optional(),
			is_template: z.boolean().nullable().optional(),
			asset_ids: z
				.array(id)
				.nullable()
				.optional()
				.describe('Array of existing asset ids.'),
			settings: z
				.array(value)
				.nullable()
				.optional()
				.describe('Stored as sent.'),
			tags: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Tag ids, or objects {"id": tag id}.'),
			assignments: z
				.array(z.strictObject({ team_id: id.describe('Existing team id.') }))
				.nullable()
				.optional()
				.describe(
					'Teams only. Each team is expanded to one assignment per member.',
				),
			location_id: id
				.nullable()
				.optional()
				.describe('A location of the agreement customer.'),
			parent_job_id: id
				.nullable()
				.optional()
				.describe(
					'Not a template, and the agreement customer when a customer is set.',
				),
			services_routines: z
				.array(
					z.strictObject({
						id: id.nullable().optional().describe('Omit to create.'),
						title: z.string().max(255),
						rrule: z
							.string()
							.nullable()
							.optional()
							.describe('Valid rrule. Required if type is scheduled.'),
						type: z.enum(['scheduled', 'on-demand']),
						asset_ids: z
							.array(id)
							.nullable()
							.optional()
							.describe('Array of existing asset ids.'),
						schedule_generation_method: z
							.strictObject({
								creation_method: z
									.enum(['manual', 'automatic'])
									.nullable()
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								automatic_creation_method: z
									.enum(['automatic', 'find-availability', 'fixed'])
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								generation_window_in_month: z
									.literal([1, 2, 3, 6, 12, 13, 18, 24])
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								set_job_template: z
									.boolean()
									.nullable()
									.optional()
									.describe(
										'Must be true when automatic_creation_method is fixed.',
									),
								job_template_id: id
									.nullable()
									.optional()
									.describe('Required if set_job_template is true.'),
								fixed_method_rrule: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Valid rrule with no start or end. Required if automatic_creation_method is fixed.',
									),
								scheduled_details: z
									.array(value)
									.nullable()
									.optional()
									.describe(
										'Stored as sent. Required if automatic_creation_method is find-availability.',
									),
							})
							.optional()
							.describe('Required if type is scheduled.'),
						on_demand_generation_method: z
							.strictObject({
								generation_window_in_month: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe(
										'Required if on_demand_generation_method is set. Starts at 1.',
									),
								amount_of_services: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe(
										'Required if on_demand_generation_method is set. Starts at 1.',
									),
								unused_services_policy: z
									.enum(['expire', 'rollover'])
									.optional()
									.describe('Required if on_demand_generation_method is set.'),
								set_job_template: z.boolean().nullable().optional(),
								job_template_id: id
									.nullable()
									.optional()
									.describe('Required if set_job_template is true.'),
							})
							.optional()
							.describe(
								'Required if type is on-demand. Prohibited, if type is scheduled.',
							),
						initial_occurrence_job_id: id
							.nullable()
							.optional()
							.describe('Create only.'),
					}),
				)
				.max(5)
				.optional()
				.describe(
					'Full list. An active agreement requires at least one. A scheduled routine cannot carry on_demand_generation_method. An on-demand routine cannot carry schedule_generation_method.',
				),
			services_routine_overlaps: z
				.array(
					z.strictObject({
						id: id.nullable().optional().describe('Existing overlap id.'),
						first_routine_index: z
							.number()
							.int()
							.min(0)
							.describe('Index in services_routines.'),
						second_routine_index: z
							.number()
							.int()
							.min(0)
							.describe('A different services_routines index.'),
						generation_method: z.strictObject({
							creation_method: z
								.enum(['manual', 'automatic'])
								.nullable()
								.optional(),
							automatic_creation_method: z.enum([
								'automatic',
								'find-availability',
								'fixed',
							]),
							generation_window_in_month: z.literal([
								1, 2, 3, 6, 12, 13, 18, 24,
							]),
							set_job_template: z
								.boolean()
								.nullable()
								.optional()
								.describe(
									'Must be true when automatic_creation_method is fixed.',
								),
							job_template_id: id
								.nullable()
								.optional()
								.describe('Required if set_job_template is true.'),
							fixed_method_rrule: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Valid rrule with no start or end. Required if automatic_creation_method is fixed.',
								),
							scheduled_details: z
								.array(value)
								.nullable()
								.optional()
								.describe(
									'Stored as sent. Required if automatic_creation_method is find-availability.',
								),
						}),
					}),
				)
				.optional()
				.describe(
					'Dropped unless both indexed routines are scheduled and creation_method is automatic.',
				),
			billing_routines: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Existing billing routine id.'),
						title: z.string().max(255),
						creation_method: z.enum(['manual', 'recurring-billing']),
						rrule: z.string().nullable().optional().describe('Valid rrule.'),
						recurring_billing_id: id
							.nullable()
							.optional()
							.describe('Required if creation_method is recurring-billing.'),
						price_per_bill: z.number().min(0),
						generation_window_in_month: z
							.number()
							.int()
							.min(1)
							.describe('Starts at 1.'),
						initial_occurrence_estimate_id: id
							.nullable()
							.optional()
							.describe(
								'Mutually exclusive with initial_occurrence_invoice_id.',
							),
						initial_occurrence_invoice_id: id
							.nullable()
							.optional()
							.describe('Create only.'),
					}),
				)
				.max(1)
				.optional()
				.describe('An active agreement requires exactly one.'),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('Must match the custom field type when set.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
			template_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement template id.'),
			engage_call_to_records: z
				.array(
					z.strictObject({
						engage_call_id: id,
						is_primary_call: z.boolean().nullable().optional(),
						lead_source_id: id
							.nullable()
							.optional()
							.describe('Existing lead source id.'),
					}),
				)
				.optional()
				.describe('Create only.'),
		}),
	}),
	'maintenanceAgreements.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		search: z.string().optional().describe('Optional text search.'),
		calculate_count: z
			.boolean()
			.optional()
			.describe(
				'Optional. Read with boolean(), which accepts true, false, 1, 0, and the strings true, false, on, off, yes, no, 1, and 0.',
			),
		view: z
			.enum(['list', 'search'])
			.describe(
				'Required. Chooses the column set and the response resource. search and list are the only values.',
			),
		next_service_date_from: z
			.string()
			.optional()
			.describe('Optional unix timestamp.'),
		next_service_date_to: z
			.string()
			.optional()
			.describe(
				'Optional unix timestamp, the end of the service-occurrence window.',
			),
		next_billing_date_from: z
			.string()
			.optional()
			.describe('Optional unix timestamp.'),
		next_billing_date_to: z
			.string()
			.optional()
			.describe(
				'Optional unix timestamp, the end of the billing-occurrence window.',
			),
		withInvoiceTotal: z
			.boolean()
			.optional()
			.describe('when true, appends the parent invoice total.'),
		withServiceRoutineCount: z
			.boolean()
			.optional()
			.describe('when true, appends the service routine count.'),
		is_active_status: z
			.boolean()
			.optional()
			.describe(
				'optional. true keeps draft, active, and any statuses. false keeps canceled and completed.',
			),
	}),
	'maintenanceAgreements.delete': z.strictObject({
		recurring_delete_mode: z
			.string()
			.optional()
			.describe(
				'optional string acceptable_values: - only_maintenance_agreement, - only_jobs, - all description: query parameter.',
			),
		id: id,
	}),
	'maintenanceAgreements.get': z.strictObject({
		withCustomfieldsAndRelatedData: z
			.boolean()
			.optional()
			.describe('honored only when it is filled and equal to true.'),
		id: id,
	}),
	'maintenanceAgreements.update': z.strictObject({
		id: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is false or not set.'),
			title: z.string().max(255),
			status_id: id.describe('Object type maintenance_agreement.'),
			status_workflow_id: id
				.nullable()
				.optional()
				.describe('Object type maintenance_agreement.'),
			customer_contact_id: id
				.nullable()
				.optional()
				.describe('Existing customer contact id.'),
			parent_invoice_id: id
				.nullable()
				.optional()
				.describe(
					'Not a template, and the agreement customer when a customer is set.',
				),
			timezone: z
				.string()
				.nullable()
				.optional()
				.describe('PHP timezone identifier.'),
			start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp. A date string is also accepted.'),
			end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp, same as or after start_time.'),
			job_location: z.string().max(255).nullable().optional(),
			agreement_notes: z.string().nullable().optional(),
			job_notes: z.string().nullable().optional(),
			is_template: z.boolean().nullable().optional(),
			recurring_update_mode: z
				.enum(['only_future', 'all', 'only_past'])
				.nullable()
				.optional()
				.describe('Only_past does not save the agreement itself.'),
			asset_ids: z
				.array(id)
				.nullable()
				.optional()
				.describe('Array of existing asset ids.'),
			settings: z
				.array(value)
				.nullable()
				.optional()
				.describe('Stored as sent.'),
			tags: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Tag ids, or objects {"id": tag id}.'),
			assignments: z
				.array(z.strictObject({ team_id: id.describe('Existing team id.') }))
				.nullable()
				.optional()
				.describe(
					'Teams only. Each team is expanded to one assignment per member.',
				),
			location_id: id
				.nullable()
				.optional()
				.describe('A location of the agreement customer.'),
			parent_job_id: id
				.nullable()
				.optional()
				.describe(
					'Not a template, and the agreement customer when a customer is set.',
				),
			services_routines: z
				.array(
					z.strictObject({
						id: id.nullable().optional().describe('Omit to create.'),
						title: z.string().max(255),
						rrule: z
							.string()
							.nullable()
							.optional()
							.describe('Valid rrule. Required if type is scheduled.'),
						type: z.enum(['scheduled', 'on-demand']),
						asset_ids: z
							.array(id)
							.nullable()
							.optional()
							.describe('Array of existing asset ids.'),
						schedule_generation_method: z
							.strictObject({
								creation_method: z
									.enum(['manual', 'automatic'])
									.nullable()
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								automatic_creation_method: z
									.enum(['automatic', 'find-availability', 'fixed'])
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								generation_window_in_month: z
									.literal([1, 2, 3, 6, 12, 13, 18, 24])
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								set_job_template: z
									.boolean()
									.nullable()
									.optional()
									.describe(
										'Must be true when automatic_creation_method is fixed.',
									),
								job_template_id: id
									.nullable()
									.optional()
									.describe('Required if set_job_template is true.'),
								fixed_method_rrule: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Valid rrule with no start or end. Required if automatic_creation_method is fixed.',
									),
								scheduled_details: z
									.array(value)
									.nullable()
									.optional()
									.describe(
										'Stored as sent. Required if automatic_creation_method is find-availability.',
									),
							})
							.optional()
							.describe('Required if type is scheduled.'),
						on_demand_generation_method: z
							.strictObject({
								generation_window_in_month: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe(
										'Required if on_demand_generation_method is set. Starts at 1.',
									),
								amount_of_services: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe(
										'Required if on_demand_generation_method is set. Starts at 1.',
									),
								unused_services_policy: z
									.enum(['expire', 'rollover'])
									.optional()
									.describe('Required if on_demand_generation_method is set.'),
								set_job_template: z.boolean().nullable().optional(),
								job_template_id: id
									.nullable()
									.optional()
									.describe('Required if set_job_template is true.'),
							})
							.optional()
							.describe(
								'Required if type is on-demand. Prohibited, if type is scheduled.',
							),
					}),
				)
				.max(5)
				.optional()
				.describe(
					'Full list. An active agreement requires at least one. A scheduled routine cannot carry on_demand_generation_method. An on-demand routine cannot carry schedule_generation_method.',
				),
			services_routine_overlaps: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('On update, must belong to this agreement.'),
						first_routine_index: z
							.number()
							.int()
							.min(0)
							.describe('Index in services_routines.'),
						second_routine_index: z
							.number()
							.int()
							.min(0)
							.describe('A different services_routines index.'),
						generation_method: z.strictObject({
							creation_method: z
								.enum(['manual', 'automatic'])
								.nullable()
								.optional(),
							automatic_creation_method: z.enum([
								'automatic',
								'find-availability',
								'fixed',
							]),
							generation_window_in_month: z.literal([
								1, 2, 3, 6, 12, 13, 18, 24,
							]),
							set_job_template: z
								.boolean()
								.nullable()
								.optional()
								.describe(
									'Must be true when automatic_creation_method is fixed.',
								),
							job_template_id: id
								.nullable()
								.optional()
								.describe('Required if set_job_template is true.'),
							fixed_method_rrule: z
								.string()
								.nullable()
								.optional()
								.describe(
									'Valid rrule with no start or end. Required if automatic_creation_method is fixed.',
								),
							scheduled_details: z
								.array(value)
								.nullable()
								.optional()
								.describe(
									'Stored as sent. Required if automatic_creation_method is find-availability.',
								),
						}),
					}),
				)
				.optional()
				.describe(
					'Dropped unless both indexed routines are scheduled and creation_method is automatic.',
				),
			billing_routines: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('On update, must belong to this agreement.'),
						title: z.string().max(255),
						creation_method: z.enum(['manual', 'recurring-billing']),
						rrule: z.string().nullable().optional().describe('Valid rrule.'),
						recurring_billing_id: id
							.nullable()
							.optional()
							.describe('Required if creation_method is recurring-billing.'),
						price_per_bill: z.number().min(0),
						generation_window_in_month: z
							.number()
							.int()
							.min(1)
							.describe('Starts at 1.'),
						initial_occurrence_estimate_id: id
							.nullable()
							.optional()
							.describe(
								'Mutually exclusive with initial_occurrence_invoice_id.',
							),
					}),
				)
				.max(1)
				.optional()
				.describe('An active agreement requires exactly one.'),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z
							.string()
							.nullable()
							.optional()
							.describe('Must match the custom field type when set.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
		}),
	}),
	'maintenanceAgreements.deleteServiceRoutine': z.strictObject({
		recurring_delete_mode: z
			.string()
			.optional()
			.describe('acceptable_values: only_maintenance_agreement_routine,all'),
		id: id,
	}),
	'maintenanceAgreements.disconnectInvoice': z.strictObject({
		body: z.strictObject({
			billing_occurrence_id: id.describe('Existing billing occurrence id.'),
			invoice_id: id.describe('Existing invoice id.'),
		}),
	}),
	'maintenanceAgreements.disconnectJob': z.strictObject({
		body: z.strictObject({
			service_occurrence_id: id.describe('Existing service occurrence id.'),
			job_id: id.describe('Existing job id.'),
		}),
	}),
	'materialLists.connectItems': z.strictObject({
		id: id,
		body: z.strictObject({
			to_entity: z.enum(['job', 'project', 'invoice', 'order', 'estimate']),
			to_entity_id: id.describe(
				'Existing id of entities listed for to_entity.',
			),
			item_ids: z.array(id).describe('Array of material list line item ids.'),
		}),
	}),
	'materialLists.connect': z.strictObject({
		id: id,
		body: z.strictObject({
			to_entity: z.enum(['job', 'project', 'invoice', 'order', 'estimate']),
			to_entity_id: id.describe(
				'Existing id of entities listed for to_entity.',
			),
		}),
	}),
	'materialLists.create': z.strictObject({
		body: z.strictObject({
			is_template: z.boolean().nullable().optional(),
			customer_id: id
				.nullable()
				.optional()
				.describe('Required without is_template.'),
			author_id: id.nullable().optional().describe('Existing user id.'),
			title: z.string().max(255),
			notes: z.string().max(10000).optional(),
			internal_notes: z.string().max(10000).optional(),
			status_id: id.optional().describe('Existing custom status id.'),
			status_workflow_id: id.optional().describe('Required with status_id.'),
			groupings: z
				.array(
					z.strictObject({
						order_number: z.number().int().nullable().optional(),
						title: z.string().max(255),
						type: z.enum(['item', 'group']),
						description: z.string().nullable().optional(),
						component_visibility: z.enum(['all', 'group', 'component']),
						price_visibility: z.enum(['all', 'group', 'component']),
						quantity: z.number().optional(),
						commission_amount: z.number().optional(),
						hvi_amount: z.number().optional(),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_items: z
							.array(
								z.strictObject({
									id: id
										.nullable()
										.optional()
										.describe('Existing line item id.'),
									item_id: id
										.nullable()
										.optional()
										.describe('Existing item id.'),
									quantity: z.number(),
									unit_price: z.number(),
									unit_cost: z.number(),
									taxable: z.boolean().nullable().optional(),
									title: z.string().max(255),
									description: z.string().nullable().optional(),
									type: z.enum(['product', 'service']).nullable().optional(),
									sku: z.string().max(255).nullable().optional(),
									unit_measure: z.string().max(255).nullable().optional(),
									tax_rate: z.number().nullable().optional(),
									xero_sales_account: z.number().int().nullable().optional(),
									xero_tax_account: z.number().int().nullable().optional(),
									reece_item: z.array(value).nullable().optional(),
									external_type: z.string().max(255).nullable().optional(),
									external_id: id.nullable().optional(),
									external_sync_status: z
										.string()
										.max(255)
										.nullable()
										.optional(),
									additional_reece_item: z.array(value).nullable().optional(),
									qbo_income_account_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id.nullable().optional(),
									qbo_expense_account_id: id.nullable().optional(),
									granite_group_item: z.array(value).nullable().optional(),
									minimum_order_quantity: z.number().nullable().optional(),
									price_update_method: z
										.string()
										.max(255)
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional(),
									serialized_inventory_id: id
										.nullable()
										.optional()
										.describe('Existing serialized inventory id.'),
									inventory_mode: z.string().max(255).nullable().optional(),
									ces_item: z.array(value).nullable().optional(),
								}),
							)
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
			assignments: z
				.array(
					z.strictObject({
						user_id: id.describe('Existing user id.'),
						team_id: id.nullable().optional().describe('Existing team id.'),
					}),
				)
				.nullable()
				.optional(),
			tags: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Existing tag ids.'),
		}),
	}),
	'materialLists.delete': z.strictObject({ id: id }),
	'materialLists.get': z.strictObject({
		withCustomfieldsAndRelatedData: z
			.boolean()
			.optional()
			.describe('If true, response will contain custom fields data'),
		by_view: z
			.string()
			.optional()
			.describe('Filter by view mode. Acceptable values all, team, my'),
		by_entity: z.string().optional().describe('Filter by entity.'),
		by_entity_id: id
			.optional()
			.describe('Filter by existing entity id listed for by_entity parameter'),
		from_job_start_time: z
			.string()
			.optional()
			.describe('Filter by job start time'),
		to_job_end_time: z.string().optional().describe('Filter by job end time'),
		unscheduled: z.boolean().optional().describe('Filter by unscheduled jobs'),
		id: id,
	}),
	'materialLists.update': z.strictObject({
		id: id,
		body: z.strictObject({
			is_template: z.boolean().nullable().optional(),
			customer_id: id
				.nullable()
				.optional()
				.describe('Required without is_template.'),
			author_id: id.nullable().optional().describe('Existing user id.'),
			title: z.string().max(255).optional(),
			notes: z.string().max(10000).optional(),
			internal_notes: z.string().max(10000).optional(),
			status_id: id.optional().describe('Existing custom status id.'),
			status_workflow_id: id.optional().describe('Required with status_id.'),
			groupings: z
				.array(
					z.strictObject({
						order_number: z.number().int().nullable().optional(),
						title: z.string().max(255).optional(),
						type: z.enum(['item', 'group']).optional(),
						description: z.string().nullable().optional(),
						component_visibility: z.enum(['all', 'group', 'component']),
						price_visibility: z.enum(['all', 'group', 'component']),
						quantity: z.number().optional(),
						commission_amount: z.number().optional(),
						hvi_amount: z.number().optional(),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_items: z
							.array(
								z.strictObject({
									id: id
										.nullable()
										.optional()
										.describe('Existing line item id.'),
									item_id: id
										.nullable()
										.optional()
										.describe('Existing item id.'),
									quantity: z.number().optional(),
									unit_price: z.number().optional(),
									unit_cost: z.number().optional(),
									taxable: z.boolean().nullable().optional(),
									title: z.string().max(255).optional(),
									description: z.string().nullable().optional(),
									type: z.enum(['product', 'service']).nullable().optional(),
									sku: z.string().max(255).nullable().optional(),
									unit_measure: z.string().max(255).nullable().optional(),
									tax_rate: z.number().nullable().optional(),
									xero_sales_account: z.number().int().nullable().optional(),
									xero_tax_account: z.number().int().nullable().optional(),
									reece_item: z.array(value).nullable().optional(),
									external_type: z.string().max(255).nullable().optional(),
									external_id: id.nullable().optional(),
									external_sync_status: z
										.string()
										.max(255)
										.nullable()
										.optional(),
									additional_reece_item: z.array(value).nullable().optional(),
									qbo_income_account_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id.nullable().optional(),
									qbo_expense_account_id: id.nullable().optional(),
									granite_group_item: z.array(value).nullable().optional(),
									minimum_order_quantity: z.number().nullable().optional(),
									price_update_method: z
										.string()
										.max(255)
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional(),
									serialized_inventory_id: id
										.nullable()
										.optional()
										.describe('Existing serialized inventory id.'),
									inventory_mode: z.string().max(255).nullable().optional(),
									ces_item: z.array(value).nullable().optional(),
								}),
							)
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.nullable()
				.optional()
				.describe('Array of custom fields.'),
			assignments: z
				.array(
					z.strictObject({
						user_id: id.describe('Existing user id.'),
						team_id: id.nullable().optional().describe('Existing team id.'),
					}),
				)
				.nullable()
				.optional(),
			tags: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Existing tag ids.'),
		}),
	}),
	'materialLists.disconnect': z.strictObject({
		id: id,
		body: z.strictObject({
			from_entity: z.enum(['job', 'project', 'invoice', 'order', 'estimate']),
			from_entity_id: id.describe(
				'Existing id of entities listed for to_entity.',
			),
		}),
	}),
	'materialLists.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Defaults to 50 items per page. Starts at 1.'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z
			.boolean()
			.optional()
			.describe('if true, response will contain total_count'),
		withCustomfieldsAndRelatedData: z
			.boolean()
			.optional()
			.describe('If true, response will contain custom fields data'),
		by_view: z
			.string()
			.optional()
			.describe('Filter by view mode. Acceptable values all, team, my'),
		by_entity: z.string().optional().describe('Filter by entity.'),
		by_entity_id: id
			.optional()
			.describe('Filter by existing entity id listed for by_entity parameter'),
		from_job_start_time: z
			.string()
			.optional()
			.describe('Filter by job start time'),
		to_job_end_time: z.string().optional().describe('Filter by job end time'),
		unscheduled: z.boolean().optional().describe('Filter by unscheduled jobs'),
	}),
	'payments.create': z.strictObject({
		body: z.strictObject({
			invoice_id: id.describe('Existing invoice id.'),
			payment_date: z.number().int().describe('Timestamp.'),
			amount: z.string().describe('A number, sent as a string.'),
			method: z.enum([
				'cash',
				'check',
				'card',
				'square',
				'bank_transfer',
				'other',
			]),
			payment_method_id: id
				.nullable()
				.optional()
				.describe('Existing payment method id.'),
			notes: z.string().max(4000).optional(),
			square_transaction_id: id.optional(),
		}),
	}),
	'payments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		sort_by: z
			.string()
			.optional()
			.describe('Allowed values: cuid, method,amount,payment_date'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z.boolean().optional(),
	}),
	'payments.delete': z.strictObject({ id: id }),
	'payments.get': z.strictObject({ id: id }),
	'payments.update': z.strictObject({
		id: id,
		body: z.strictObject({
			invoice_id: id.optional().describe('Existing invoice id.'),
			payment_date: z.number().int().optional().describe('Timestamp.'),
			amount: z.string().optional().describe('A number, sent as a string.'),
			method: z.enum([
				'cash',
				'check',
				'card',
				'square',
				'bank_transfer',
				'other',
			]),
			payment_method_id: id
				.nullable()
				.optional()
				.describe('Existing payment method id.'),
			notes: z.string().max(4000).optional(),
			square_transaction_id: id.optional(),
		}),
	}),
	'pipelineStatuses.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'projects.create': z
		.strictObject({
			body: z.strictObject({
				customer_id: id.describe('Existing customer id.'),
				name: z.string().max(255),
				description: z.string().max(1000).optional(),
				status: z
					.literal([1, 2, 3, 4, 5, 6, 7])
					.optional()
					.describe(
						'Required if status_id is not set. 1 = opportunity, 2 = accepted, 3 = planning, 4 = in progress, 5 = pending, 6 = completed, 7 = canceled.',
					),
				status_id: id.optional().describe('Required if status is not set.'),
				status_workflow_id: id.optional().describe('Required with status_id.'),
				location_id: id.optional().describe('Existing location id.'),
				location: z
					.string()
					.max(5000)
					.optional()
					.describe('Location string like "Street 1, City, State, Zip code".'),
				start_time: z.number().int().optional().describe('Timestamp.'),
				end_time: z.number().int().optional().describe('Timestamp.'),
				notes: z.string().max(7500).optional(),
				job_notes: z.string().max(1000).nullable().optional(),
				completion_percentage: z
					.union([z.number(), z.string()])
					.optional()
					.describe('A whole number from 0 to 100.'),
				customfields: z
					.array(
						z.strictObject({
							id: id
								.nullable()
								.optional()
								.describe('Required if field_instance_id is not set.'),
							field_instance_id: id
								.nullable()
								.optional()
								.describe('Required if id is not set.'),
							value: z.string().describe('Custom value.'),
						}),
					)
					.optional()
					.describe('Array of custom fields.'),
				tags: z
					.array(z.number().int())
					.optional()
					.describe('Array of tag ids.'),
			}),
		})
		.refine(
			(v) =>
				v.body.status !== undefined ||
				(v.body.status_id !== undefined &&
					v.body.status_workflow_id !== undefined),
			{
				message: 'Give a status, or a status_id with its status_workflow_id',
				path: ['body', 'status'],
			},
		),
	'projects.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		sort_by: z
			.string()
			.optional()
			.describe('Allowed values: cuid, name,status_id,completion_percentage'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		search: z.string().optional().describe('Search string.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'projects.delete': z.strictObject({ projectId: id }),
	'projects.get': z.strictObject({ projectId: id }),
	'projects.update': z.strictObject({
		projectId: id,
		body: z.strictObject({
			customer_id: id.nullable().optional().describe('Existing customer id.'),
			name: z.string().max(255).optional(),
			description: z.string().max(1000).optional(),
			status: z
				.literal([1, 2, 3, 4, 5, 6, 7])
				.optional()
				.describe(
					'1 = opportunity, 2 = accepted, 3 = planning, 4 = in progress, 5 = pending, 6 = completed, 7 = canceled.',
				),
			status_id: id.optional().describe('Existing custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing status workflow id.'),
			location_id: id.optional().describe('Existing location id.'),
			location: z
				.string()
				.max(5000)
				.optional()
				.describe('Location string like "Street 1, City, State, Zip code".'),
			start_time: z.number().int().optional().describe('Timestamp.'),
			end_time: z.number().int().optional().describe('Timestamp.'),
			notes: z.string().max(7500).optional(),
			job_notes: z.string().max(1000).nullable().optional(),
			completion_percentage: z
				.union([z.number(), z.string()])
				.optional()
				.describe('A whole number from 0 to 100.'),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			tags: z.array(z.number().int()).optional().describe('Array of tag ids.'),
		}),
	}),
	'purchaseOrders.create': z
		.strictObject({
			body: z.strictObject({
				vendor_type: z.enum(['third_party', 'integrated']),
				vendor_id: id
					.nullable()
					.optional()
					.describe('Required if vendor_type is third_party.'),
				vendor_name: z
					.enum(['reece'])
					.optional()
					.describe('Required if vendor_type is integrated.'),
				tax_rate: z.union([z.number(), z.string()]).optional(),
				title: z.string().max(255),
				status: z
					.enum([
						'compose',
						'draft',
						'ordered',
						'pending',
						'route',
						'ready_for_pickup',
						'partially_received',
						'received',
						'completed',
						'canceled',
						'issue',
					])
					.optional(),
				payment_status: z.enum(['unpaid', 'partially_paid', 'paid']).optional(),
				comment: z.string().max(5000).optional(),
				order_at: z.number().int().describe('Timestamp.'),
				expected_delivery_at: z.number().int().describe('Timestamp.'),
				received_at: z.number().int().optional().describe('Timestamp.'),
				customer_id: id.nullable().optional().describe('Existing customer id.'),
				job_id: id.nullable().optional().describe('Existing job id.'),
				project_id: id.nullable().optional().describe('Existing project id.'),
				invoice_id: id.nullable().optional().describe('Existing invoice id.'),
				assigned_id: id.describe('Existing user id.'),
				order_email: z.string().max(255),
				delivery_method: z.enum(['delivery', 'pickup']),
				delivery_address: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_flat: z.string().optional(),
				delivery_city: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_state: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_postcode: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_instruction: z.string().optional(),
				pickup_branch_id: id
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is pickup.',
					),
				order_number: z
					.string()
					.max(255)
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece or reece-us.',
					),
				order_phone: z.string().optional().describe('Valid phone number.'),
				items: z
					.array(
						z.strictObject({
							id: id.nullable().optional(),
							item_id: id,
							title: z.string().max(400),
							type: z.enum(['reece', 'fieldpulse']),
							unit_measure: z
								.string()
								.max(10)
								.optional()
								.describe('Required if type is reece.'),
							unit_cost: z.union([z.number(), z.string()]),
							is_taxed: z.boolean().optional(),
							tax_rate: z.union([z.number(), z.string()]).optional(),
							quantity: z.union([z.number(), z.string()]),
							payment_status: z.enum(['unpaid', 'paid']),
						}),
					)
					.optional(),
				customfields: z
					.array(
						z.strictObject({
							id: id
								.nullable()
								.optional()
								.describe('Required if field_instance_id is not set.'),
							field_instance_id: id
								.nullable()
								.optional()
								.describe('Required if id is not set.'),
							value: z.string().describe('Custom value.'),
						}),
					)
					.optional()
					.describe('Array of custom fields.'),
				tags: z
					.array(z.number().int())
					.optional()
					.describe('Array of tag ids.'),
			}),
		})
		.refine(
			(v) =>
				v.body.vendor_type !== 'integrated' ||
				v.body.status === 'compose' ||
				v.body.status === 'draft',
			{
				message:
					'An order from an integrated vendor can only be compose or draft here',
				path: ['body', 'status'],
			},
		),
	'purchaseOrders.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'purchaseOrders.delete': z.strictObject({ id: id }),
	'purchaseOrders.get': z.strictObject({ id: id }),
	'purchaseOrders.update': z
		.strictObject({
			id: id,
			body: z.strictObject({
				vendor_type: z.enum(['third_party', 'integrated']),
				vendor_id: id
					.nullable()
					.optional()
					.describe('Required if vendor_type is third_party.'),
				vendor_name: z
					.enum(['reece'])
					.optional()
					.describe('Required if vendor_type is integrated.'),
				tax_rate: z.union([z.number(), z.string()]).optional(),
				title: z.string().max(255),
				status: z
					.enum([
						'compose',
						'draft',
						'ordered',
						'pending',
						'route',
						'ready_for_pickup',
						'partially_received',
						'received',
						'completed',
						'canceled',
						'issue',
					])
					.optional(),
				payment_status: z.enum(['unpaid', 'partially_paid', 'paid']).optional(),
				comment: z.string().max(5000).optional(),
				order_at: z.number().int().describe('Timestamp.'),
				expected_delivery_at: z.number().int().describe('Timestamp.'),
				received_at: z.number().int().optional().describe('Timestamp.'),
				customer_id: id.nullable().optional().describe('Existing customer id.'),
				job_id: id.nullable().optional().describe('Existing job id.'),
				project_id: id.nullable().optional().describe('Existing project id.'),
				invoice_id: id.nullable().optional().describe('Existing invoice id.'),
				assigned_id: id.describe('Existing user id.'),
				order_email: z.string().max(255),
				delivery_method: z.enum(['delivery', 'pickup']),
				delivery_address: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_flat: z.string().optional(),
				delivery_city: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_state: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_postcode: z
					.string()
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is delivery.',
					),
				delivery_instruction: z.string().optional(),
				pickup_branch_id: id
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece,delivery_method is pickup.',
					),
				order_number: z
					.string()
					.max(255)
					.optional()
					.describe(
						'Required if vendor_type is integrated,vendor_name is reece or reece-us.',
					),
				order_phone: z.string().optional().describe('Valid phone number.'),
				items: z
					.array(
						z.strictObject({
							id: id.nullable().optional(),
							item_id: id,
							title: z.string().max(400),
							type: z.enum(['reece', 'fieldpulse']),
							unit_measure: z
								.string()
								.max(10)
								.optional()
								.describe('Required if type is reece.'),
							unit_cost: z.union([z.number(), z.string()]),
							is_taxed: z.boolean().optional(),
							tax_rate: z.union([z.number(), z.string()]).optional(),
							quantity: z.union([z.number(), z.string()]),
							payment_status: z.enum(['unpaid', 'paid']),
						}),
					)
					.optional(),
				customfields: z
					.array(
						z.strictObject({
							id: id
								.nullable()
								.optional()
								.describe('Required if field_instance_id is not set.'),
							field_instance_id: id
								.nullable()
								.optional()
								.describe('Required if id is not set.'),
							value: z.string().describe('Custom value.'),
						}),
					)
					.optional()
					.describe('Array of custom fields.'),
				tags: z
					.array(z.number().int())
					.optional()
					.describe('Array of tag ids.'),
			}),
		})
		.refine(
			(v) =>
				v.body.vendor_type !== 'integrated' ||
				v.body.status === 'compose' ||
				v.body.status === 'draft',
			{
				message:
					'An order from an integrated vendor can only be compose or draft here',
				path: ['body', 'status'],
			},
		),
	'subtasks.create': z.strictObject({
		body: z.strictObject({
			title: z.string().max(1000),
			status: z.literal([1, 2, 3, 4, 5]),
			due_date: z.number().int().describe('Timestamp.'),
			customer_id: id.optional().describe('Existing customer id.'),
			job_id: id.optional().describe('Existing job id.'),
			project_id: id.optional().describe('Existing project id.'),
			recurring_job_id: id.optional().describe('Existing recurring job id.'),
			description: z.string().max(5000).optional(),
			is_template: z.boolean().optional(),
			is_required_for_job: z.boolean().optional(),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.describe('Existing team id.'),
						user_id: id.describe('Existing user id.'),
					}),
				)
				.optional(),
		}),
	}),
	'subtasks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		sort_by: z
			.string()
			.optional()
			.describe('Allowed values: due_date, status, title'),
		sort_dir: z.string().optional().describe('Allowed values: asc, desc'),
		assigned_user_id: id.optional().describe('Filter for assigned user id'),
		status: z.string().optional().describe('Filter by status.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'subtasks.delete': z.strictObject({ id: id }),
	'subtasks.get': z.strictObject({ id: id }),
	'subtasks.update': z.strictObject({
		id: id,
		body: z.strictObject({
			title: z.string().max(1000).optional(),
			status: z.literal([1, 2, 3, 4, 5]).optional(),
			due_date: z.number().int().optional().describe('Timestamp.'),
			customer_id: id.optional().describe('Existing customer id.'),
			job_id: id.optional().describe('Existing job id.'),
			project_id: id.optional().describe('Existing project id.'),
			recurring_job_id: id.optional().describe('Existing recurring job id.'),
			description: z.string().max(5000).optional(),
			is_template: z.boolean().optional(),
			is_required_for_job: z.boolean().optional(),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.describe('Existing team id.'),
						user_id: id.describe('Existing user id.'),
					}),
				)
				.optional(),
		}),
	}),
	'tags.create': z.strictObject({
		body: z.strictObject({
			type: z.enum([
				'customer',
				'job',
				'subtask',
				'invoice',
				'item',
				'flatrate_job',
				'user',
				'timesheet',
				'project',
				'order',
			]),
			title: z.string().describe('Unique for company and tag type.'),
			color: z.string().optional().describe('Color hex value.'),
		}),
	}),
	'tags.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		object_type: z
			.string()
			.optional()
			.describe('Allowed values: customer, job.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'tags.delete': z.strictObject({ tagId: id }),
	'tags.get': z.strictObject({ tagId: id }),
	'tags.update': z.strictObject({
		tagId: id,
		body: z.strictObject({
			type: z.enum([
				'customer',
				'job',
				'subtask',
				'invoice',
				'item',
				'flatrate_job',
				'user',
				'timesheet',
				'project',
				'order',
			]),
			title: z.string().describe('Unique for company and tag type.'),
			color: z.string().optional().describe('Color hex value.'),
		}),
	}),
	'teams.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number. Starts at 1.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'timesheets.create': z.strictObject({
		body: z.strictObject({
			user_id: id.describe('Existing user id.'),
			clock_in_title: z.string().max(255),
			clock_out_title: z.string().max(255).nullable().optional(),
			clock_in_method: z.enum(['automatic', 'manual']),
			clock_out_method: z.enum(['automatic', 'manual']).nullable().optional(),
			clock_in_time: z.number().int().describe('Timestamp.'),
			clock_out_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			clock_in_notes: z.string().max(255).nullable().optional(),
			clock_out_notes: z.string().max(255).nullable().optional(),
			clock_in_location: z.string().optional(),
			clock_out_location: z.string().optional(),
			job_id: id.nullable().optional().describe('Existing job id.'),
			subtask_id: id.nullable().optional().describe('Existing subtask id.'),
			type: z.enum(['general', 'job']).nullable().optional(),
			is_historical: z.boolean().nullable().optional(),
			tags: z.array(z.number().int()).optional().describe('Array of tag ids.'),
		}),
	}),
	'timesheets.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		user_id: id.optional().describe('Filter by user id'),
		in_time: z.string().optional().describe('Clock in time UNIX timestamp.'),
		out_time: z.string().optional().describe('Clock out time UNIX timestamp'),
		type: z.string().optional().describe('Filter by type.'),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'timesheets.delete': z.strictObject({ id: id }),
	'timesheets.get': z.strictObject({ id: id }),
	'timesheets.update': z.strictObject({
		id: id,
		body: z.strictObject({
			user_id: id.describe('Existing user id.'),
			clock_in_title: z.string().max(255),
			clock_out_title: z.string().max(255).nullable().optional(),
			clock_in_method: z.enum(['automatic', 'manual']),
			clock_out_method: z.enum(['automatic', 'manual']).nullable().optional(),
			clock_in_time: z.number().int().describe('Timestamp.'),
			clock_out_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			clock_in_notes: z.string().max(255).nullable().optional(),
			clock_out_notes: z.string().max(255).nullable().optional(),
			clock_in_location: z.string().optional(),
			clock_out_location: z.string().optional(),
			job_id: id.nullable().optional().describe('Existing job id.'),
			subtask_id: id.nullable().optional().describe('Existing subtask id.'),
			type: z.enum(['general', 'job']).nullable().optional(),
			is_historical: z.boolean().nullable().optional(),
			tags: z.array(z.number().int()).optional().describe('Array of tag ids.'),
		}),
	}),
	'users.get': z.strictObject({ id: id }),
	'users.update': z.strictObject({
		id: id,
		body: z.strictObject({
			phone: z.string().optional().describe('Phone:INTERNATIONAL, .'),
			notes: z.string().max(2000).optional(),
			hourly_billing_rate: z.number().min(0).optional(),
			hourly_cost_rate: z.number().min(0).optional(),
			eligible_for_commission: z.boolean().optional(),
			tags: z
				.array(z.number().int())
				.optional()
				.describe('Array of existing tag ids.'),
			member_of_teams: z
				.array(z.number().int())
				.optional()
				.describe('Array of existing team ids.'),
			manager_of_teams: z
				.array(z.number().int())
				.optional()
				.describe('Array of existing team ids.'),
			avatar_color: z.string().optional(),
			commission_method: z
				.string()
				.nullable()
				.optional()
				.describe('Acceptable values - default,custom.'),
			default_commission_type: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Acceptable values - 0(none), 1(gross revenue), 2(gross margin), 3(flat rate).',
				),
			default_commission_percent: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Required_if: default_commission_type = 3(flat rate).'),
			invoicing_enabled: z.boolean().optional(),
			invoice_list_permission: z
				.number()
				.int()
				.optional()
				.describe(
					'User that controls which invoices and estimates that user can list.',
				),
			invoice_lock_setting: z
				.string()
				.optional()
				.describe('Acceptable values - none, finalized, paid.'),
			lock_estimate_upon_conversion: z.boolean().optional(),
			can_create_cardpointe_payment: z.boolean().optional(),
			can_refund_cardpointe_payment: z.boolean().optional(),
			commission_access: z
				.string()
				.nullable()
				.optional()
				.describe('Acceptable values - hide, view_only, view_edit.'),
			can_view_customer_list: z.boolean().optional(),
			view_customer_list_mode: z
				.string()
				.optional()
				.describe('Acceptable values - all, assigned.'),
			can_open_customer_profiles: z.boolean().optional(),
			customer_contact_details_limitation: z
				.string()
				.optional()
				.describe(
					'Acceptable values - none, primary_contact, locations_contacts, all.',
				),
			is_able_to_view_customer_contact_info: z.boolean().optional(),
			is_able_to_view_to_contact_customer_from_mobile_app: z
				.boolean()
				.optional(),
			customer_communication_permission: z
				.number()
				.int()
				.optional()
				.describe(
					'User that controls which invoices and estimates that user can list.',
				),
			timesheets_enabled: z.boolean().optional(),
			can_approve_timesheet_geofence_discrepancy: z.boolean().optional(),
			is_able_to_view_job_costing: z.boolean().optional(),
			is_pricebook_enabled: z.boolean().optional(),
			pricebook_show_li_in_groupings: z.boolean().optional(),
			is_item_list_visible: z.boolean().optional(),
			is_able_to_view_item_unit_cost: z.boolean().optional(),
			is_able_to_view_item_unit_price: z.boolean().optional(),
			is_able_to_create_item_template: z.boolean().optional(),
			is_able_to_add_line_items: z.boolean().optional(),
			can_view_orders: z.boolean().optional(),
			orders_visibility: z
				.string()
				.nullable()
				.optional()
				.describe('Acceptable values - all , own.'),
			orders_functionality: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Acceptable values - create, create_edit_own, create_edit_all.',
				),
			order_send_order: z.boolean().optional(),
			is_material_list_enabled: z.boolean().optional(),
			can_create_material_list: z.boolean().optional(),
			can_update_material_list: z.boolean().optional(),
			material_list_view_mode: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Acceptable values - all, team, assigned, assigned_or_job, none.',
				),
			is_maintenance_agreement_enabled: z.boolean().optional(),
			can_create_maintenance_agreement: z.boolean().optional(),
			can_update_maintenance_agreement: z.boolean().optional(),
			maintenance_agreement_list_visibility: z
				.string()
				.nullable()
				.optional()
				.describe('Acceptable values - all, author, assigned.'),
			is_recurring_billing_enabled: z.boolean().optional(),
			asset_visibility: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Acceptable values - none, view, view_create_edit_assigned, view_create_edit.',
				),
			can_view_leads: z.boolean().optional(),
			can_view_reporting: z.boolean().optional(),
			can_view_updates: z.boolean().optional(),
			is_engage_available: z.boolean().optional(),
			is_marketing_suite_available: z.boolean().optional(),
			my_assigned_estimates_notification: z
				.array(value)
				.optional()
				.describe(
					'List of channels that tell a user they were just assigned to a scheduled estimate. An empty array means they are not notified. Values - 1(notify via email), 2(notify via push), 3(notify via app).',
				),
			notify_about_estimate_status_change_in_progress: z
				.array(z.number().int())
				.optional()
				.describe(
					'List of channels that user wants when a scheduled estimate moves to the In Progress status type. Values - 1(notify via email), 2(notify via push), 3(notify via app).',
				),
			notify_about_estimate_status_change_pending: z
				.array(value)
				.optional()
				.describe(
					'List of channels that user wants when a scheduled estimate moves into the Pending status type. An empty array means they are not notified. Values - 1(notify via email), 2(notify via push), 3(notify via app).',
				),
			notify_about_estimate_status_change_completed: z
				.array(value)
				.optional()
				.describe(
					'List of channels that user wants when a scheduled estimate’s status type changes to Completed. An empty array means they are not notified. Values - 1(notify via email), 2(notify via push), 3(notify via app).',
				),
			tm_job_visibility: z
				.number()
				.int()
				.optional()
				.describe(
					'Acceptable values - 0(none), 2(assigned), 3(assigned and unassigned).',
				),
			is_able_to_view_project_costing: z.boolean().optional(),
			team_assigned_estimates_email_notification: z.boolean().optional(),
			can_view_team_timesheets: z.boolean().optional(),
			schedule_limitation: z
				.string()
				.nullable()
				.optional()
				.describe('Acceptable values - none, next_job, by_day.'),
			schedule_day_limitation: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'How many days ahead a Service Agent can see on the schedule when schedule_limitation is by_day.',
				),
			is_able_to_see_jobs_assigned_to_other_users: z.boolean().optional(),
			is_sa_able_view_related_project_data: z.boolean().optional(),
			is_sa_able_view_related_project_jobs: z.boolean().optional(),
			is_sa_able_view_related_project_estimates: z.boolean().optional(),
			is_sa_able_view_related_project_invoices: z.boolean().optional(),
			is_sa_able_view_related_project_orders: z.boolean().optional(),
			is_sa_able_view_related_project_files: z.boolean().optional(),
			is_sa_able_to_create_jobs_assigned_to_himself: z.boolean().optional(),
			is_able_to_create_subtasks_on_assigned_jobs: z.boolean().optional(),
			is_able_to_edit_other_user_subtasks: z.boolean().optional(),
			can_see_subtasks_assigned_to_others: z.boolean().optional(),
			is_able_to_see_estimates_invoices_created_by_other_users: z
				.boolean()
				.optional(),
			sa_able_create_ma: z.boolean().optional(),
			sa_able_see_ma_on_custom_profiles: z.boolean().optional(),
			sa_able_see_custom_list_page: z.boolean().optional(),
			sa_can_leave_customer_portal_comment: z.boolean().optional(),
		}),
	}),
	'users.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'vendors.get': z.strictObject({ id: id }),
	'vendors.list': z.strictObject({
		search: z.string().optional().describe('Search string.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Defaults to 20 items per page, maximum 100 items allowed. Starts at 1.',
			),
		calculate_count: z.boolean().optional().describe('true or false.'),
	}),
	'account.getApiVersion': z.strictObject({}),
	'invoices.updateLinesAndStatus': z.strictObject({
		invoiceId: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			status: z
				.literal([2, 3, 4, 5, 6])
				.optional()
				.describe(
					'2 = draft, 3 = invoiced, 4 = paid, 5 = partialy paid, 6 = void.',
				),
			status_id: id
				.optional()
				.describe('Existing invoice type custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing invoice type status workflow id.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the invoice will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			estimate_status: z.number().int().optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			expenses: z
				.array(
					z.strictObject({
						amount: z.string().describe('A number, sent as a string.'),
						description: z.string().max(1000).optional(),
						title: z.string().max(60),
						type: z.enum(['service', 'product']),
					}),
				)
				.nullable()
				.optional(),
			options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						qbd_discount_id: id
							.nullable()
							.optional()
							.describe('Existing Quickbook Discount Item id.'),
						tab_title: z.string().nullable().optional(),
						line_discount: z
							.strictObject({
								title: z.string(),
								description: z.string().nullable().optional(),
								type: z.string(),
								amount: z.string().describe('A number, sent as a string.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			add_on_options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						tab_title: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Required if company xero is enabled and not_optional_line_items is not set.',
				),
			optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			not_optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			payments: z
				.array(
					z.strictObject({
						invoice_id: id.describe('Existing invoice id.'),
						payment_date: z.number().int().describe('Unix timestamp.'),
						amount: z.string().describe('A number, sent as a string.'),
						method: z.enum([
							'cash',
							'check',
							'card',
							'square',
							'bank_transfer',
							'other',
						]),
						payment_method_id: id
							.nullable()
							.optional()
							.describe('Existing payment method id.'),
						qbd_discount_account_id: id
							.nullable()
							.optional()
							.describe('Required if qbd_discount_amount is set.'),
						qbd_discount_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						notes: z.string().max(4000).optional(),
						square_transaction_id: id.optional(),
						can_sync_with_integrations: z.boolean().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
		}),
	}),
	'invoices.updateAndEmail': z.strictObject({
		invoiceId: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			status: z
				.literal([2, 3, 4, 5, 6])
				.optional()
				.describe(
					'2 = draft, 3 = invoiced, 4 = paid, 5 = partialy paid, 6 = void.',
				),
			status_id: id
				.optional()
				.describe('Existing invoice type custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing invoice type status workflow id.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the invoice will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			estimate_status: z.number().int().optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			expenses: z
				.array(
					z.strictObject({
						amount: z.string().describe('A number, sent as a string.'),
						description: z.string().max(1000).optional(),
						title: z.string().max(60),
						type: z.enum(['service', 'product']),
					}),
				)
				.nullable()
				.optional(),
			options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						qbd_discount_id: id
							.nullable()
							.optional()
							.describe('Existing Quickbook Discount Item id.'),
						tab_title: z.string().nullable().optional(),
						line_discount: z
							.strictObject({
								title: z.string(),
								description: z.string().nullable().optional(),
								type: z.string(),
								amount: z.string().describe('A number, sent as a string.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			add_on_options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						tab_title: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Required if company xero is enabled and not_optional_line_items is not set.',
				),
			optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			not_optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			payments: z
				.array(
					z.strictObject({
						invoice_id: id.describe('Existing invoice id.'),
						payment_date: z.number().int().describe('Unix timestamp.'),
						amount: z.string().describe('A number, sent as a string.'),
						method: z.enum([
							'cash',
							'check',
							'card',
							'square',
							'bank_transfer',
							'other',
						]),
						payment_method_id: id
							.nullable()
							.optional()
							.describe('Existing payment method id.'),
						qbd_discount_account_id: id
							.nullable()
							.optional()
							.describe('Required if qbd_discount_amount is set.'),
						qbd_discount_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						notes: z.string().max(4000).optional(),
						square_transaction_id: id.optional(),
						can_sync_with_integrations: z.boolean().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			emaildata: z
				.strictObject({
					from_name: z.string().max(255),
					from_email: z.string().max(255),
					to_email: z.string().max(255),
					cc_address: z.string().optional().describe('Comma separated emails.'),
					bcc_address: z
						.string()
						.optional()
						.describe('Comma separated emails.'),
					subject: z.string().max(500),
					body: z.string(),
					payment_request_amount: z.number().min(0).nullable().optional(),
					payment_request_amount_type: z
						.enum(['amount', 'percent'])
						.nullable()
						.optional(),
					attachment_ids: z
						.array(id)
						.nullable()
						.optional()
						.describe('Existing file ids.'),
					visible_file_ids: z
						.array(id)
						.nullable()
						.optional()
						.describe('Existing file ids.'),
					attach_dynamic_url_to_email: z.boolean().nullable().optional(),
					show_signature_request: z.boolean().nullable().optional(),
					show_payment_request: z.boolean().nullable().optional(),
					is_credit_card_payment_enabled: z.boolean().nullable().optional(),
					is_ach_payment_enabled: z.boolean().nullable().optional(),
					is_pdf_send_mode: z.boolean().nullable().optional(),
					is_dynamic_send_mode: z.boolean().nullable().optional(),
					include_invoice_pdf: z.boolean().nullable().optional(),
					is_card_fee_recovery_enabled: z.boolean().nullable().optional(),
				})
				.nullable(),
		}),
	}),
	'estimates.updateLinesAndStatus': z.strictObject({
		estimateId: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			status_id: id
				.optional()
				.describe('Existing estimate type custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing estimate type status workflow id.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the estimate will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			estimate_status: z.number().int().optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			expenses: z
				.array(
					z.strictObject({
						amount: z.string().describe('A number, sent as a string.'),
						description: z.string().max(1000).optional(),
						title: z.string().max(60),
						type: z.enum(['service', 'product']),
					}),
				)
				.nullable()
				.optional(),
			options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						qbd_discount_id: id
							.nullable()
							.optional()
							.describe('Existing Quickbook Discount Item id.'),
						tab_title: z.string().nullable().optional(),
						line_discount: z
							.strictObject({
								title: z.string(),
								description: z.string().nullable().optional(),
								type: z.string(),
								amount: z.string().describe('A number, sent as a string.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			add_on_options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						tab_title: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Required if company xero is enabled and not_optional_line_items is not set.',
				),
			optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			not_optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			is_scheduled_estimate: z.boolean().optional(),
			start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.describe('Exists in teams for the company.'),
						user_id: id.describe('Exists in users for the company.'),
					}),
				)
				.optional(),
		}),
	}),
	'estimates.updateAndEmail': z.strictObject({
		estimateId: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe(
					'Required if job_id is not set and is_template is not set or false.',
				),
			job_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is not set or false.'),
			status_id: id
				.optional()
				.describe('Existing estimate type custom status id.'),
			status_workflow_id: id
				.optional()
				.describe('Existing estimate type status workflow id.'),
			notes: z.string().max(4000).optional(),
			invoiced_date: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp.'),
			due_date: z.number().int().nullable().optional().describe('Timestamp.'),
			tax_rate: z.string().describe('A number, sent as a string.'),
			is_template: z
				.boolean()
				.optional()
				.describe('If true, the estimate will be template.'),
			title: z.string().max(255).optional(),
			author_id: id.nullable().optional().describe('Existing user id.'),
			location_id: id.nullable().optional().describe('Existing location id.'),
			contract_id: id.nullable().optional().describe('Existing contract id.'),
			commission_type: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('From 0 to 3.'),
			commission_percent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('From 0 to 100.'),
			invoice_use_logo: z.boolean().nullable().optional(),
			invoice_show_line_item_unit_price: z.boolean().nullable().optional(),
			invoice_show_line_item_qty: z.boolean().nullable().optional(),
			invoice_show_line_item_taxed: z.boolean().nullable().optional(),
			invoice_show_line_item_total: z.boolean().nullable().optional(),
			invoice_show_line_item_desc: z.boolean().nullable().optional(),
			invoice_show_line_item_sku: z.boolean().nullable().optional(),
			invoice_show_total_tax: z.boolean().nullable().optional(),
			invoice_show_job_title: z.boolean().nullable().optional(),
			invoice_show_job_location: z.boolean().nullable().optional(),
			invoice_show_assigned_members: z.boolean().nullable().optional(),
			invoice_show_author: z.boolean().nullable().optional(),
			invoice_show_service_address: z.boolean().nullable().optional(),
			invoice_contract_signature_lines: z
				.number()
				.int()
				.min(0)
				.max(2)
				.optional()
				.describe('From 0 to 2.'),
			invoice_amount_due_display_type: z
				.enum([
					'remaining_balance',
					'set_amount',
					'percentage_of_total',
					'none',
				])
				.optional(),
			invoice_amount_due_display_value: z.string().optional(),
			invoice_pdf_title: z.string().max(100).optional(),
			estimate_status: z.number().int().optional(),
			theme_id: id.nullable().optional().describe('Existing theme id.'),
			internal_notes: z.string().nullable().optional(),
			reference: z.string().nullable().optional(),
			hvi: z.number().optional(),
			company_profile_id: id
				.nullable()
				.optional()
				.describe('Existing alternate company profile id.'),
			maintenance_agreement_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance agreement id.'),
			maintenance_occurrence_id: id
				.nullable()
				.optional()
				.describe('Existing maintenance occurrence id.'),
			occurrence_date: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Required when maintenance agreement id is set and maintenance occurrence id is empty.',
				),
			qbd_class_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Class id.'),
			qbd_discount_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Discount Item id.'),
			qbo_sales_tax_code_id: id
				.nullable()
				.optional()
				.describe('Existing Quickbook Tax Code id.'),
			display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_signature_button: z.boolean(),
					custom_job_address: z.string().optional(),
					is_customer_phone_visible: z.boolean().optional(),
					is_customer_email_visible: z.boolean().optional(),
					is_modified_customer: z.boolean().optional(),
					modified_customer_display_name: z.string().optional(),
					modified_customer_display_address: z.string().optional(),
					invoice_show_subtotal: z.boolean().optional(),
					invoice_show_line_items: z.string().optional(),
					estimate_view_mode: z.string().optional(),
					invoice_show_line_item_title: z.boolean().optional(),
					include_pdf: z.boolean().optional(),
					is_job_date_visible: z.boolean().optional(),
					is_site_visit_date_visible: z.boolean().optional(),
					include_empty_custom_fields: z.boolean().optional(),
					is_show_line_item_tax_amount: z.boolean().optional(),
					is_show_line_item_total_excluding_tax: z.boolean().optional(),
					is_show_line_item_total_tax_amount: z.boolean().optional(),
					show_card_fee_recovery: z.boolean().optional(),
					is_credit_card_payment_enabled: z.boolean().optional(),
					is_ach_payment_enabled: z.boolean().optional(),
					is_acorn_enabled: z.boolean().optional(),
					show_company_title: z.boolean().optional(),
					is_customer_name_visible: z.boolean().optional(),
					is_show_customer_main_location: z.boolean().optional(),
					is_bill_name_visible: z.boolean().optional(),
					is_bill_phone_visible: z.boolean().optional(),
					is_bill_email_visible: z.boolean().optional(),
					is_bill_address_visible: z.boolean().optional(),
					only_selected_estimate_options_after_acceptance: z
						.boolean()
						.optional(),
				})
				.nullable()
				.optional(),
			estimate_display_settings: z
				.strictObject({
					show_payment_button: z.boolean(),
					show_company_title: z.boolean().optional(),
					is_customer_phone_visible: z.boolean().optional(),
				})
				.nullable()
				.optional(),
			expenses: z
				.array(
					z.strictObject({
						amount: z.string().describe('A number, sent as a string.'),
						description: z.string().max(1000).optional(),
						title: z.string().max(60),
						type: z.enum(['service', 'product']),
					}),
				)
				.nullable()
				.optional(),
			options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						qbd_discount_id: id
							.nullable()
							.optional()
							.describe('Existing Quickbook Discount Item id.'),
						tab_title: z.string().nullable().optional(),
						line_discount: z
							.strictObject({
								title: z.string(),
								description: z.string().nullable().optional(),
								type: z.string(),
								amount: z.string().describe('A number, sent as a string.'),
							})
							.nullable()
							.optional(),
					}),
				)
				.nullable()
				.optional(),
			add_on_options: z
				.array(
					z.strictObject({
						is_selected: z.boolean(),
						is_default: z.boolean(),
						group_number: z.number().int(),
						title: z.string().nullable().optional(),
						description: z.string().nullable().optional(),
						photo_id: id.nullable().optional().describe('Existing file id.'),
						tab_title: z.string().nullable().optional(),
					}),
				)
				.nullable()
				.optional(),
			line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Required if company xero is enabled and not_optional_line_items is not set.',
				),
			optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			not_optional_line_items: z
				.array(
					z.strictObject({
						line_number: z.number().int().nullable(),
						line_type: z.enum(['item', 'group']).nullable().optional(),
						line_title: z.string().nullable(),
						line_description: z.string().nullable().optional(),
						line_price_visibility: z
							.enum(['all', 'component', 'group'])
							.nullable(),
						line_visibility: z.enum(['all', 'component', 'group']).nullable(),
						line_quantity: z.number().nullable().optional(),
						is_selected: z.boolean().nullable().optional(),
						is_optional: z.boolean().nullable().optional(),
						qbo_group_item_ref: z.string().nullable().optional(),
						source: z.number().int().nullable().optional(),
						group_number: z.number().int().nullable().optional(),
						commission_amount: z
							.string()
							.nullable()
							.optional()
							.describe('A number, sent as a string.'),
						hvi_amount: z
							.string()
							.optional()
							.describe('A number, sent as a string.'),
						pricebook_id: id
							.nullable()
							.optional()
							.describe('Existing Pricebook id.'),
						flat_rate_job_id: id
							.nullable()
							.optional()
							.describe('Existing pricebook flat rate job id.'),
						line_components: z
							.array(
								z.strictObject({
									id: id.describe('Existing item id.'),
									title: z.string().optional(),
									description: z
										.string()
										.optional()
										.describe('Required if title is not set.'),
									xero_sales_account: z
										.string()
										.max(1000)
										.nullable()
										.optional(),
									xero_tax_account: z.string().max(1000).nullable().optional(),
									tax_rate: z.union([z.number(), z.string()]).optional(),
									file_ids: z
										.array(id)
										.optional()
										.describe('Array of existing file ids.'),
									price_update_method: z
										.enum([
											'set_price_manually',
											'automatic_markup',
											'use_cmp_pricing',
										])
										.nullable()
										.optional(),
									automatic_markup_percentage: z
										.union([z.number(), z.string()])
										.nullable()
										.optional()
										.describe(
											'Required if price_update_method is automatic_markup.',
										),
									line_discount: z.array(value).nullable().optional(),
									line_surcharge: z.array(value).nullable().optional(),
									serialized_inventory_id: id.nullable().optional(),
									qbo_line_item_id: id.nullable().optional(),
									qbo_sales_tax_code_id: id
										.nullable()
										.optional()
										.describe('Existing Quickbook Tax Code id.'),
									unit_price: z.number(),
									quantity: z.number(),
									taxable: z.boolean(),
								}),
							)
							.optional(),
					}),
				)
				.optional(),
			customfields: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Required if field_instance_id is not set.'),
						field_instance_id: id
							.nullable()
							.optional()
							.describe('Required if id is not set.'),
						value: z.string().describe('Custom value.'),
					}),
				)
				.optional()
				.describe('Array of custom fields.'),
			emaildata: z
				.strictObject({
					from_name: z.string().max(255),
					from_email: z.string().max(255),
					to_email: z.string().max(255),
					cc_address: z.string().optional().describe('Comma separated emails.'),
					bcc_address: z
						.string()
						.optional()
						.describe('Comma separated emails.'),
					subject: z.string().max(500),
					body: z.string(),
					payment_request_amount: z.number().min(0).nullable().optional(),
					payment_request_amount_type: z
						.enum(['amount', 'percent'])
						.nullable()
						.optional(),
					attachment_ids: z
						.array(id)
						.nullable()
						.optional()
						.describe('Existing file ids.'),
					visible_file_ids: z
						.array(id)
						.nullable()
						.optional()
						.describe('Existing file ids.'),
					visible_folder_ids: z
						.array(id)
						.nullable()
						.optional()
						.describe('Existing folder ids.'),
					attach_dynamic_url_to_email: z.boolean().nullable().optional(),
					show_signature_request: z.boolean().nullable().optional(),
					show_payment_request: z.boolean().nullable().optional(),
					is_credit_card_payment_enabled: z.boolean().nullable().optional(),
					is_ach_payment_enabled: z.boolean().nullable().optional(),
					is_pdf_send_mode: z.boolean().nullable().optional(),
					is_dynamic_send_mode: z.boolean().nullable().optional(),
					include_invoice_pdf: z.boolean().nullable().optional(),
					is_card_fee_recovery_enabled: z.boolean().nullable().optional(),
				})
				.nullable(),
			is_scheduled_estimate: z.boolean().optional(),
			start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_start_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			customer_arrival_window_end_time: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('10-digit Unix timestamp.'),
			assignments: z
				.array(
					z.strictObject({
						team_id: id.describe('Exists in teams for the company.'),
						user_id: id.describe('Exists in users for the company.'),
					}),
				)
				.optional(),
		}),
	}),
	'maintenanceAgreements.replaceMessages': z.strictObject({
		id: id,
		body: z.strictObject({
			customer_id: id
				.nullable()
				.optional()
				.describe('Required if is_template is false or not set.'),
			title: z.string().max(255),
			status_id: id.describe('Object type maintenance_agreement.'),
			status_workflow_id: id
				.nullable()
				.optional()
				.describe('Object type maintenance_agreement.'),
			is_template: z.boolean().nullable().optional(),
			services_routines: z
				.array(
					z.strictObject({
						id: id.nullable().optional().describe('Omit to create.'),
						title: z.string().max(255),
						rrule: z
							.string()
							.nullable()
							.optional()
							.describe('Valid rrule. Required if type is scheduled.'),
						type: z.enum(['scheduled', 'on-demand']),
						asset_ids: z
							.array(id)
							.nullable()
							.optional()
							.describe('Array of existing asset ids.'),
						schedule_generation_method: z
							.strictObject({
								creation_method: z
									.enum(['manual', 'automatic'])
									.nullable()
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								automatic_creation_method: z
									.enum(['automatic', 'find-availability', 'fixed'])
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								generation_window_in_month: z
									.literal([1, 2, 3, 6, 12, 13, 18, 24])
									.optional()
									.describe('Required if schedule_generation_method is set.'),
								set_job_template: z
									.boolean()
									.nullable()
									.optional()
									.describe(
										'Must be true when automatic_creation_method is fixed.',
									),
								job_template_id: id
									.nullable()
									.optional()
									.describe('Required if set_job_template is true.'),
								fixed_method_rrule: z
									.string()
									.nullable()
									.optional()
									.describe(
										'Valid rrule with no start or end. Required if automatic_creation_method is fixed.',
									),
								scheduled_details: z
									.array(value)
									.nullable()
									.optional()
									.describe(
										'Stored as sent. Required if automatic_creation_method is find-availability.',
									),
							})
							.optional()
							.describe('Required if type is scheduled.'),
						on_demand_generation_method: z
							.strictObject({
								generation_window_in_month: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe(
										'Required if on_demand_generation_method is set. Starts at 1.',
									),
								amount_of_services: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe(
										'Required if on_demand_generation_method is set. Starts at 1.',
									),
								unused_services_policy: z
									.enum(['expire', 'rollover'])
									.optional()
									.describe('Required if on_demand_generation_method is set.'),
								set_job_template: z.boolean().nullable().optional(),
								job_template_id: id
									.nullable()
									.optional()
									.describe('Required if set_job_template is true.'),
							})
							.optional()
							.describe(
								'Required if type is on-demand. Prohibited, if type is scheduled.',
							),
					}),
				)
				.max(5)
				.optional()
				.describe(
					'Full list. An active agreement requires at least one. A scheduled routine cannot carry on_demand_generation_method. An on-demand routine cannot carry schedule_generation_method.',
				),
			communication: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('Existing communication trigger id.'),
						send_type: z.enum(['email', 'sms']),
						target_routine_mode: z.enum(['all', 'multiple', 'single']),
						type: z.enum(['reminder', 'renewal']).nullable().optional(),
						routine_indexes: z
							.array(value)
							.nullable()
							.optional()
							.describe('Services_routines indexes.'),
						notify_before_date_in_days: z.number().int().min(0),
						scheduled_statuses: z
							.array(value)
							.nullable()
							.optional()
							.describe(
								'Acceptable values draft,unscheduled,scheduled,completed,failed.',
							),
						user_to_send: z
							.array(z.number().int())
							.nullable()
							.optional()
							.describe('Array of existing user ids.'),
						email_subject: z
							.string()
							.max(255)
							.nullable()
							.optional()
							.describe('Required if send_type is email.'),
						body: z.string(),
						send_to_users: z.boolean(),
						send_to_customer: z.boolean(),
					}),
				)
				.describe('Full list. Triggers omitted from the payload are deleted.'),
			billing_routines: z
				.array(
					z.strictObject({
						id: id
							.nullable()
							.optional()
							.describe('On update, must belong to this agreement.'),
						title: z.string().max(255),
						creation_method: z.enum(['manual', 'recurring-billing']),
						rrule: z.string().nullable().optional().describe('Valid rrule.'),
						recurring_billing_id: id
							.nullable()
							.optional()
							.describe('Required if creation_method is recurring-billing.'),
						price_per_bill: z.number().min(0),
						generation_window_in_month: z
							.number()
							.int()
							.min(1)
							.describe('Starts at 1.'),
						initial_occurrence_estimate_id: id
							.nullable()
							.optional()
							.describe(
								'Mutually exclusive with initial_occurrence_invoice_id.',
							),
					}),
				)
				.max(1)
				.optional()
				.describe('An active agreement requires exactly one.'),
		}),
	}),
} as const;
export const fieldpulseEndpointOutputSchemas = {
	'jobs.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				customer_id: scalar.nullish(),
				project_id: scalar.nullish(),
				job_type: scalar.nullish(),
				subtitle: scalar.nullish(),
				status: scalar.nullish(),
				status_id: scalar.nullish(),
				status_workflow_id: scalar.nullish(),
				start_time: scalar.nullish(),
				end_time: scalar.nullish(),
				due_date: scalar.nullish(),
				billing: scalar.nullish(),
				notes: scalar.nullish(),
				field_notes: scalar.nullish(),
				location_id: scalar.nullish(),
				generate_invoice: scalar.nullish(),
				type: scalar.nullish(),
				is_template: scalar.nullish(),
				in_progress_status_log: scalar.nullish(),
				template_id: scalar.nullish(),
				hazardco_swms_id: scalar.nullish(),
				maintenance_agreement_id: scalar.nullish(),
				maintenance_occurrence_id: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'assetCategories.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			title: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'assetCategories.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'assetCategories.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'assetCategories.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			title: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'assetCategories.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			title: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'assets.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			customer_id: scalar.nullish(),
			maintenance_agreement_id: scalar.nullish(),
			asset_category_id: scalar.nullish(),
			asset_type: scalar.nullish(),
			is_template: scalar.nullish(),
			tag: scalar.nullish(),
			location: scalar.nullish(),
			install_date: scalar.nullish(),
			manufacturer: scalar.nullish(),
			model: scalar.nullish(),
			model_number: scalar.nullish(),
			serial_number: scalar.nullish(),
			model_year: scalar.nullish(),
			model_details: scalar.nullish(),
			warranty_expiration: scalar.nullish(),
			labor_warranty_expiration: scalar.nullish(),
			warranty_information: scalar.nullish(),
			labor_warranty_information: scalar.nullish(),
			condition: scalar.nullish(),
			issues: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'assets.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: scalar.nullish(),
				status: scalar.nullish(),
				customer_id: scalar.nullish(),
				maintenance_agreement_id: scalar.nullish(),
				asset_category_id: scalar.nullish(),
				asset_type: scalar.nullish(),
				is_template: scalar.nullish(),
				tag: scalar.nullish(),
				location: scalar.nullish(),
				install_date: scalar.nullish(),
				manufacturer: scalar.nullish(),
				model: scalar.nullish(),
				model_number: scalar.nullish(),
				serial_number: scalar.nullish(),
				model_year: scalar.nullish(),
				model_details: scalar.nullish(),
				warranty_expiration: scalar.nullish(),
				labor_warranty_expiration: scalar.nullish(),
				warranty_information: scalar.nullish(),
				labor_warranty_information: scalar.nullish(),
				condition: scalar.nullish(),
				issues: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'assets.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'assets.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			title: scalar.nullish(),
			status: scalar.nullish(),
			customer_id: scalar.nullish(),
			maintenance_agreement_id: scalar.nullish(),
			asset_category_id: scalar.nullish(),
			asset_type: scalar.nullish(),
			is_template: scalar.nullish(),
			tag: scalar.nullish(),
			location: scalar.nullish(),
			install_date: scalar.nullish(),
			manufacturer: scalar.nullish(),
			model: scalar.nullish(),
			model_number: scalar.nullish(),
			serial_number: scalar.nullish(),
			model_year: scalar.nullish(),
			model_details: scalar.nullish(),
			warranty_expiration: scalar.nullish(),
			labor_warranty_expiration: scalar.nullish(),
			warranty_information: scalar.nullish(),
			labor_warranty_information: scalar.nullish(),
			condition: scalar.nullish(),
			issues: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'assets.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			customer_id: scalar.nullish(),
			maintenance_agreement_id: scalar.nullish(),
			asset_category_id: scalar.nullish(),
			asset_type: scalar.nullish(),
			is_template: scalar.nullish(),
			tag: scalar.nullish(),
			location: scalar.nullish(),
			install_date: scalar.nullish(),
			manufacturer: scalar.nullish(),
			model: scalar.nullish(),
			model_number: scalar.nullish(),
			serial_number: scalar.nullish(),
			model_year: scalar.nullish(),
			model_details: scalar.nullish(),
			warranty_expiration: scalar.nullish(),
			labor_warranty_expiration: scalar.nullish(),
			warranty_information: scalar.nullish(),
			labor_warranty_information: scalar.nullish(),
			condition: scalar.nullish(),
			issues: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'comments.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			text: scalar.nullish(),
			commentable_id: scalar.nullish(),
			commentable_type: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'comments.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				text: scalar.nullish(),
				commentable_id: scalar.nullish(),
				commentable_type: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'comments.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'comments.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			text: scalar.nullish(),
			commentable_id: scalar.nullish(),
			commentable_type: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'comments.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			text: scalar.nullish(),
			commentable_id: scalar.nullish(),
			commentable_type: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'companyProfiles.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({ id: number, updated_at: scalar.nullish() }),
	}),
	'companyProfiles.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({ id: number, updated_at: scalar.nullish() }),
		),
	}),
	'contracts.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({ id: number, updated_at: scalar.nullish() }),
	}),
	'contracts.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({ id: number, updated_at: scalar.nullish() }),
		),
	}),
	'customFields.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			name: scalar.nullish(),
			position: scalar.nullish(),
			permission: scalar.nullish(),
			is_active: scalar.nullish(),
			object: scalar.nullish(),
			can_customer_view: scalar.nullish(),
			field_widget_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customFields.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				name: scalar.nullish(),
				position: scalar.nullish(),
				permission: scalar.nullish(),
				is_active: scalar.nullish(),
				object: scalar.nullish(),
				can_customer_view: scalar.nullish(),
				field_widget_id: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'customFields.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'customFields.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			name: scalar.nullish(),
			position: scalar.nullish(),
			permission: scalar.nullish(),
			is_active: scalar.nullish(),
			object: scalar.nullish(),
			can_customer_view: scalar.nullish(),
			field_widget_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customFields.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			name: scalar.nullish(),
			position: scalar.nullish(),
			permission: scalar.nullish(),
			is_active: scalar.nullish(),
			object: scalar.nullish(),
			can_customer_view: scalar.nullish(),
			field_widget_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customerContacts.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			first_name: scalar.nullish(),
			last_name: scalar.nullish(),
			email: scalar.nullish(),
			notes: scalar.nullish(),
			phone: scalar.nullish(),
			order: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customerContacts.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				first_name: scalar.nullish(),
				last_name: scalar.nullish(),
				email: scalar.nullish(),
				notes: scalar.nullish(),
				phone: scalar.nullish(),
				order: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'customers.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			first_name: scalar.nullish(),
			last_name: scalar.nullish(),
			display_name: scalar.nullish(),
			email: scalar.nullish(),
			phone: scalar.nullish(),
			notes: scalar.nullish(),
			has_different_billing_address: scalar.nullish(),
			status: scalar.nullish(),
			company_name: scalar.nullish(),
			alt_email: scalar.nullish(),
			billing_address_1: scalar.nullish(),
			billing_address_2: scalar.nullish(),
			billing_city: scalar.nullish(),
			billing_state: scalar.nullish(),
			billing_zip_code: scalar.nullish(),
			assigned_to: scalar.nullish(),
			secondary_email: scalar.nullish(),
			secondary_phone: scalar.nullish(),
			service_address_1: scalar.nullish(),
			service_address_2: scalar.nullish(),
			service_address_city: scalar.nullish(),
			service_address_state: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customers.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				first_name: scalar.nullish(),
				last_name: scalar.nullish(),
				display_name: scalar.nullish(),
				email: scalar.nullish(),
				phone: scalar.nullish(),
				notes: scalar.nullish(),
				has_different_billing_address: scalar.nullish(),
				status: scalar.nullish(),
				company_name: scalar.nullish(),
				alt_email: scalar.nullish(),
				billing_address_1: scalar.nullish(),
				billing_address_2: scalar.nullish(),
				billing_city: scalar.nullish(),
				billing_state: scalar.nullish(),
				billing_zip_code: scalar.nullish(),
				assigned_to: scalar.nullish(),
				secondary_email: scalar.nullish(),
				secondary_phone: scalar.nullish(),
				service_address_1: scalar.nullish(),
				service_address_2: scalar.nullish(),
				service_address_city: scalar.nullish(),
				service_address_state: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'customers.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'customers.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			first_name: scalar.nullish(),
			last_name: scalar.nullish(),
			display_name: scalar.nullish(),
			email: scalar.nullish(),
			phone: scalar.nullish(),
			notes: scalar.nullish(),
			has_different_billing_address: scalar.nullish(),
			status: scalar.nullish(),
			company_name: scalar.nullish(),
			alt_email: scalar.nullish(),
			billing_address_1: scalar.nullish(),
			billing_address_2: scalar.nullish(),
			billing_city: scalar.nullish(),
			billing_state: scalar.nullish(),
			billing_zip_code: scalar.nullish(),
			assigned_to: scalar.nullish(),
			secondary_email: scalar.nullish(),
			secondary_phone: scalar.nullish(),
			service_address_1: scalar.nullish(),
			service_address_2: scalar.nullish(),
			service_address_city: scalar.nullish(),
			service_address_state: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customers.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			first_name: scalar.nullish(),
			last_name: scalar.nullish(),
			display_name: scalar.nullish(),
			email: scalar.nullish(),
			phone: scalar.nullish(),
			notes: scalar.nullish(),
			has_different_billing_address: scalar.nullish(),
			status: scalar.nullish(),
			company_name: scalar.nullish(),
			alt_email: scalar.nullish(),
			billing_address_1: scalar.nullish(),
			billing_address_2: scalar.nullish(),
			billing_city: scalar.nullish(),
			billing_state: scalar.nullish(),
			billing_zip_code: scalar.nullish(),
			assigned_to: scalar.nullish(),
			secondary_email: scalar.nullish(),
			secondary_phone: scalar.nullish(),
			service_address_1: scalar.nullish(),
			service_address_2: scalar.nullish(),
			service_address_city: scalar.nullish(),
			service_address_state: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customerContacts.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'customerContacts.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			first_name: scalar.nullish(),
			last_name: scalar.nullish(),
			email: scalar.nullish(),
			notes: scalar.nullish(),
			phone: scalar.nullish(),
			order: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'customerContacts.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			first_name: scalar.nullish(),
			last_name: scalar.nullish(),
			email: scalar.nullish(),
			notes: scalar.nullish(),
			phone: scalar.nullish(),
			order: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'estimates.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			invoice_show_line_item_sku: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'estimates.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				customer_id: scalar.nullish(),
				job_id: scalar.nullish(),
				status_id: scalar.nullish(),
				status_workflow_id: scalar.nullish(),
				notes: scalar.nullish(),
				invoiced_date: scalar.nullish(),
				due_date: scalar.nullish(),
				tax_rate: scalar.nullish(),
				is_template: scalar.nullish(),
				title: scalar.nullish(),
				author_id: scalar.nullish(),
				location_id: scalar.nullish(),
				contract_id: scalar.nullish(),
				commission_type: scalar.nullish(),
				commission_percent: scalar.nullish(),
				invoice_use_logo: scalar.nullish(),
				invoice_show_line_item_unit_price: scalar.nullish(),
				invoice_show_line_item_qty: scalar.nullish(),
				invoice_show_line_item_taxed: scalar.nullish(),
				invoice_show_line_item_total: scalar.nullish(),
				invoice_show_line_item_desc: scalar.nullish(),
				invoice_show_line_item_sku: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'estimates.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'estimates.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			invoice_show_line_item_sku: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'estimates.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			invoice_show_line_item_sku: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'estimates.listQuickBooksClasses': value.refine(
		(v) => v !== null && v !== undefined,
	),
	'estimates.listStatusWorkflows': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'estimates.listStatuses': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'invoices.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'invoices.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				customer_id: scalar.nullish(),
				job_id: scalar.nullish(),
				status: scalar.nullish(),
				status_id: scalar.nullish(),
				status_workflow_id: scalar.nullish(),
				notes: scalar.nullish(),
				invoiced_date: scalar.nullish(),
				due_date: scalar.nullish(),
				tax_rate: scalar.nullish(),
				is_template: scalar.nullish(),
				title: scalar.nullish(),
				author_id: scalar.nullish(),
				location_id: scalar.nullish(),
				contract_id: scalar.nullish(),
				commission_type: scalar.nullish(),
				commission_percent: scalar.nullish(),
				invoice_use_logo: scalar.nullish(),
				invoice_show_line_item_unit_price: scalar.nullish(),
				invoice_show_line_item_qty: scalar.nullish(),
				invoice_show_line_item_taxed: scalar.nullish(),
				invoice_show_line_item_total: scalar.nullish(),
				invoice_show_line_item_desc: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'invoices.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'invoices.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'invoices.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'invoices.listQuickBooksClasses': value.refine(
		(v) => v !== null && v !== undefined,
	),
	'invoices.listStatusWorkflows': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'invoices.listStatuses': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'invoices.updateLinePrices': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'items.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			name: scalar.nullish(),
			default_taxable: scalar.nullish(),
			default_description: scalar.nullish(),
			type: scalar.nullish(),
			sku: scalar.nullish(),
			default_unit_price: scalar.nullish(),
			default_unit_cost: scalar.nullish(),
			default_quantity: scalar.nullish(),
			track_inventory: scalar.nullish(),
			is_active: scalar.nullish(),
			xero_sales_account: scalar.nullish(),
			xero_tax_account: scalar.nullish(),
			vendor_id: scalar.nullish(),
			vendor_type: scalar.nullish(),
			vendor_name: scalar.nullish(),
			supplier_item_id: scalar.nullish(),
			is_automatic_replenishment_by_purchase_order_enabled: scalar.nullish(),
			auto_reorder_level: scalar.nullish(),
			replenishment_level: scalar.nullish(),
			minimum_order_quantity: scalar.nullish(),
			price_update_method: scalar.nullish(),
			inventory_mode: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'items.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				name: scalar.nullish(),
				default_taxable: scalar.nullish(),
				default_description: scalar.nullish(),
				type: scalar.nullish(),
				sku: scalar.nullish(),
				default_unit_price: scalar.nullish(),
				default_unit_cost: scalar.nullish(),
				default_quantity: scalar.nullish(),
				track_inventory: scalar.nullish(),
				is_active: scalar.nullish(),
				xero_sales_account: scalar.nullish(),
				xero_tax_account: scalar.nullish(),
				vendor_id: scalar.nullish(),
				vendor_type: scalar.nullish(),
				vendor_name: scalar.nullish(),
				supplier_item_id: scalar.nullish(),
				is_automatic_replenishment_by_purchase_order_enabled: scalar.nullish(),
				auto_reorder_level: scalar.nullish(),
				replenishment_level: scalar.nullish(),
				minimum_order_quantity: scalar.nullish(),
				price_update_method: scalar.nullish(),
				inventory_mode: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'items.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			name: scalar.nullish(),
			default_taxable: scalar.nullish(),
			default_description: scalar.nullish(),
			type: scalar.nullish(),
			sku: scalar.nullish(),
			default_unit_price: scalar.nullish(),
			default_unit_cost: scalar.nullish(),
			default_quantity: scalar.nullish(),
			track_inventory: scalar.nullish(),
			is_active: scalar.nullish(),
			xero_sales_account: scalar.nullish(),
			xero_tax_account: scalar.nullish(),
			vendor_id: scalar.nullish(),
			vendor_type: scalar.nullish(),
			vendor_name: scalar.nullish(),
			supplier_item_id: scalar.nullish(),
			is_automatic_replenishment_by_purchase_order_enabled: scalar.nullish(),
			auto_reorder_level: scalar.nullish(),
			replenishment_level: scalar.nullish(),
			minimum_order_quantity: scalar.nullish(),
			price_update_method: scalar.nullish(),
			inventory_mode: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'items.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			name: scalar.nullish(),
			default_taxable: scalar.nullish(),
			default_description: scalar.nullish(),
			type: scalar.nullish(),
			sku: scalar.nullish(),
			default_unit_price: scalar.nullish(),
			default_unit_cost: scalar.nullish(),
			default_quantity: scalar.nullish(),
			track_inventory: scalar.nullish(),
			is_active: scalar.nullish(),
			xero_sales_account: scalar.nullish(),
			xero_tax_account: scalar.nullish(),
			vendor_id: scalar.nullish(),
			vendor_type: scalar.nullish(),
			vendor_name: scalar.nullish(),
			supplier_item_id: scalar.nullish(),
			is_automatic_replenishment_by_purchase_order_enabled: scalar.nullish(),
			auto_reorder_level: scalar.nullish(),
			replenishment_level: scalar.nullish(),
			minimum_order_quantity: scalar.nullish(),
			price_update_method: scalar.nullish(),
			inventory_mode: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'jobs.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			project_id: scalar.nullish(),
			job_type: scalar.nullish(),
			subtitle: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			due_date: scalar.nullish(),
			billing: scalar.nullish(),
			notes: scalar.nullish(),
			field_notes: scalar.nullish(),
			location_id: scalar.nullish(),
			generate_invoice: scalar.nullish(),
			type: scalar.nullish(),
			is_template: scalar.nullish(),
			in_progress_status_log: scalar.nullish(),
			template_id: scalar.nullish(),
			hazardco_swms_id: scalar.nullish(),
			maintenance_agreement_id: scalar.nullish(),
			maintenance_occurrence_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'jobs.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'jobs.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			customer_id: scalar.nullish(),
			project_id: scalar.nullish(),
			job_type: scalar.nullish(),
			subtitle: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			due_date: scalar.nullish(),
			billing: scalar.nullish(),
			notes: scalar.nullish(),
			field_notes: scalar.nullish(),
			location_id: scalar.nullish(),
			generate_invoice: scalar.nullish(),
			type: scalar.nullish(),
			is_template: scalar.nullish(),
			in_progress_status_log: scalar.nullish(),
			template_id: scalar.nullish(),
			hazardco_swms_id: scalar.nullish(),
			maintenance_agreement_id: scalar.nullish(),
			maintenance_occurrence_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'jobs.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			project_id: scalar.nullish(),
			job_type: scalar.nullish(),
			subtitle: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			due_date: scalar.nullish(),
			billing: scalar.nullish(),
			notes: scalar.nullish(),
			field_notes: scalar.nullish(),
			location_id: scalar.nullish(),
			generate_invoice: scalar.nullish(),
			type: scalar.nullish(),
			is_template: scalar.nullish(),
			in_progress_status_log: scalar.nullish(),
			template_id: scalar.nullish(),
			hazardco_swms_id: scalar.nullish(),
			maintenance_agreement_id: scalar.nullish(),
			maintenance_occurrence_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'jobs.listQuickBooksClasses': value.refine(
		(v) => v !== null && v !== undefined,
	),
	'jobs.listStatuses': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'jobs.listStatusWorkflows': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'leadSources.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({ id: number, updated_at: scalar.nullish() }),
		),
	}),
	'locations.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			object_type: scalar.nullish(),
			object_id: scalar.nullish(),
			title: scalar.nullish(),
			address_1: scalar.nullish(),
			address_2: scalar.nullish(),
			city: scalar.nullish(),
			state: scalar.nullish(),
			zip_code: scalar.nullish(),
			notes: scalar.nullish(),
			is_main_location: scalar.nullish(),
			is_primary_location: scalar.nullish(),
			primary_customer_contact_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'locations.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				object_type: scalar.nullish(),
				object_id: scalar.nullish(),
				title: scalar.nullish(),
				address_1: scalar.nullish(),
				address_2: scalar.nullish(),
				city: scalar.nullish(),
				state: scalar.nullish(),
				zip_code: scalar.nullish(),
				notes: scalar.nullish(),
				is_main_location: scalar.nullish(),
				is_primary_location: scalar.nullish(),
				primary_customer_contact_id: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'locations.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'locations.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			object_type: scalar.nullish(),
			object_id: scalar.nullish(),
			title: scalar.nullish(),
			address_1: scalar.nullish(),
			address_2: scalar.nullish(),
			city: scalar.nullish(),
			state: scalar.nullish(),
			zip_code: scalar.nullish(),
			notes: scalar.nullish(),
			is_main_location: scalar.nullish(),
			is_primary_location: scalar.nullish(),
			primary_customer_contact_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'locations.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			object_type: scalar.nullish(),
			object_id: scalar.nullish(),
			title: scalar.nullish(),
			address_1: scalar.nullish(),
			address_2: scalar.nullish(),
			city: scalar.nullish(),
			state: scalar.nullish(),
			zip_code: scalar.nullish(),
			notes: scalar.nullish(),
			is_main_location: scalar.nullish(),
			is_primary_location: scalar.nullish(),
			primary_customer_contact_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'maintenanceAgreements.connectInvoice': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'maintenanceAgreements.connectJob': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'maintenanceAgreements.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			title: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			customer_contact_id: scalar.nullish(),
			parent_invoice_id: scalar.nullish(),
			timezone: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			job_location: scalar.nullish(),
			agreement_notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			is_template: scalar.nullish(),
			location_id: scalar.nullish(),
			parent_job_id: scalar.nullish(),
			template_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'maintenanceAgreements.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				customer_id: scalar.nullish(),
				title: scalar.nullish(),
				status_id: scalar.nullish(),
				status_workflow_id: scalar.nullish(),
				customer_contact_id: scalar.nullish(),
				parent_invoice_id: scalar.nullish(),
				timezone: scalar.nullish(),
				start_time: scalar.nullish(),
				end_time: scalar.nullish(),
				job_location: scalar.nullish(),
				agreement_notes: scalar.nullish(),
				job_notes: scalar.nullish(),
				is_template: scalar.nullish(),
				location_id: scalar.nullish(),
				parent_job_id: scalar.nullish(),
				template_id: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'maintenanceAgreements.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'maintenanceAgreements.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			customer_id: scalar.nullish(),
			title: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			customer_contact_id: scalar.nullish(),
			parent_invoice_id: scalar.nullish(),
			timezone: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			job_location: scalar.nullish(),
			agreement_notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			is_template: scalar.nullish(),
			location_id: scalar.nullish(),
			parent_job_id: scalar.nullish(),
			template_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'maintenanceAgreements.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			title: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			customer_contact_id: scalar.nullish(),
			parent_invoice_id: scalar.nullish(),
			timezone: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			job_location: scalar.nullish(),
			agreement_notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			is_template: scalar.nullish(),
			location_id: scalar.nullish(),
			parent_job_id: scalar.nullish(),
			template_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'maintenanceAgreements.deleteServiceRoutine': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'maintenanceAgreements.disconnectInvoice': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'maintenanceAgreements.disconnectJob': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'materialLists.connectItems': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'materialLists.connect': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'materialLists.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			is_template: scalar.nullish(),
			customer_id: scalar.nullish(),
			author_id: scalar.nullish(),
			title: scalar.nullish(),
			notes: scalar.nullish(),
			internal_notes: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'materialLists.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'materialLists.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			is_template: scalar.nullish(),
			customer_id: scalar.nullish(),
			author_id: scalar.nullish(),
			title: scalar.nullish(),
			notes: scalar.nullish(),
			internal_notes: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'materialLists.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			is_template: scalar.nullish(),
			customer_id: scalar.nullish(),
			author_id: scalar.nullish(),
			title: scalar.nullish(),
			notes: scalar.nullish(),
			internal_notes: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'materialLists.disconnect': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'materialLists.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				is_template: scalar.nullish(),
				customer_id: scalar.nullish(),
				author_id: scalar.nullish(),
				title: scalar.nullish(),
				notes: scalar.nullish(),
				internal_notes: scalar.nullish(),
				status_id: scalar.nullish(),
				status_workflow_id: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'payments.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			invoice_id: scalar.nullish(),
			payment_date: scalar.nullish(),
			amount: scalar.nullish(),
			method: scalar.nullish(),
			payment_method_id: scalar.nullish(),
			notes: scalar.nullish(),
			square_transaction_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'payments.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				invoice_id: scalar.nullish(),
				payment_date: scalar.nullish(),
				amount: scalar.nullish(),
				method: scalar.nullish(),
				payment_method_id: scalar.nullish(),
				notes: scalar.nullish(),
				square_transaction_id: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'payments.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'payments.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			invoice_id: scalar.nullish(),
			payment_date: scalar.nullish(),
			amount: scalar.nullish(),
			method: scalar.nullish(),
			payment_method_id: scalar.nullish(),
			notes: scalar.nullish(),
			square_transaction_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'payments.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			invoice_id: scalar.nullish(),
			payment_date: scalar.nullish(),
			amount: scalar.nullish(),
			method: scalar.nullish(),
			payment_method_id: scalar.nullish(),
			notes: scalar.nullish(),
			square_transaction_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'pipelineStatuses.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({ id: number, updated_at: scalar.nullish() }),
		),
	}),
	'projects.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			name: scalar.nullish(),
			description: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			location_id: scalar.nullish(),
			location: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'projects.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				customer_id: scalar.nullish(),
				name: scalar.nullish(),
				description: scalar.nullish(),
				status: scalar.nullish(),
				status_id: scalar.nullish(),
				status_workflow_id: scalar.nullish(),
				location_id: scalar.nullish(),
				location: scalar.nullish(),
				start_time: scalar.nullish(),
				end_time: scalar.nullish(),
				notes: scalar.nullish(),
				job_notes: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'projects.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'projects.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			customer_id: scalar.nullish(),
			name: scalar.nullish(),
			description: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			location_id: scalar.nullish(),
			location: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'projects.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			name: scalar.nullish(),
			description: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			location_id: scalar.nullish(),
			location: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'purchaseOrders.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			vendor_type: scalar.nullish(),
			vendor_id: scalar.nullish(),
			vendor_name: scalar.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			payment_status: scalar.nullish(),
			comment: scalar.nullish(),
			order_at: scalar.nullish(),
			expected_delivery_at: scalar.nullish(),
			received_at: scalar.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			project_id: scalar.nullish(),
			invoice_id: scalar.nullish(),
			assigned_id: scalar.nullish(),
			order_email: scalar.nullish(),
			delivery_method: scalar.nullish(),
			delivery_address: scalar.nullish(),
			delivery_flat: scalar.nullish(),
			delivery_city: scalar.nullish(),
			delivery_state: scalar.nullish(),
			delivery_postcode: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'purchaseOrders.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				vendor_type: scalar.nullish(),
				vendor_id: scalar.nullish(),
				vendor_name: scalar.nullish(),
				title: scalar.nullish(),
				status: scalar.nullish(),
				payment_status: scalar.nullish(),
				comment: scalar.nullish(),
				order_at: scalar.nullish(),
				expected_delivery_at: scalar.nullish(),
				received_at: scalar.nullish(),
				customer_id: scalar.nullish(),
				job_id: scalar.nullish(),
				project_id: scalar.nullish(),
				invoice_id: scalar.nullish(),
				assigned_id: scalar.nullish(),
				order_email: scalar.nullish(),
				delivery_method: scalar.nullish(),
				delivery_address: scalar.nullish(),
				delivery_flat: scalar.nullish(),
				delivery_city: scalar.nullish(),
				delivery_state: scalar.nullish(),
				delivery_postcode: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'purchaseOrders.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'purchaseOrders.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			vendor_type: scalar.nullish(),
			vendor_id: scalar.nullish(),
			vendor_name: scalar.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			payment_status: scalar.nullish(),
			comment: scalar.nullish(),
			order_at: scalar.nullish(),
			expected_delivery_at: scalar.nullish(),
			received_at: scalar.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			project_id: scalar.nullish(),
			invoice_id: scalar.nullish(),
			assigned_id: scalar.nullish(),
			order_email: scalar.nullish(),
			delivery_method: scalar.nullish(),
			delivery_address: scalar.nullish(),
			delivery_flat: scalar.nullish(),
			delivery_city: scalar.nullish(),
			delivery_state: scalar.nullish(),
			delivery_postcode: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'purchaseOrders.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			vendor_type: scalar.nullish(),
			vendor_id: scalar.nullish(),
			vendor_name: scalar.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			payment_status: scalar.nullish(),
			comment: scalar.nullish(),
			order_at: scalar.nullish(),
			expected_delivery_at: scalar.nullish(),
			received_at: scalar.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			project_id: scalar.nullish(),
			invoice_id: scalar.nullish(),
			assigned_id: scalar.nullish(),
			order_email: scalar.nullish(),
			delivery_method: scalar.nullish(),
			delivery_address: scalar.nullish(),
			delivery_flat: scalar.nullish(),
			delivery_city: scalar.nullish(),
			delivery_state: scalar.nullish(),
			delivery_postcode: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'subtasks.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			due_date: scalar.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			project_id: scalar.nullish(),
			recurring_job_id: scalar.nullish(),
			description: scalar.nullish(),
			is_template: scalar.nullish(),
			is_required_for_job: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'subtasks.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				title: scalar.nullish(),
				status: scalar.nullish(),
				due_date: scalar.nullish(),
				customer_id: scalar.nullish(),
				job_id: scalar.nullish(),
				project_id: scalar.nullish(),
				recurring_job_id: scalar.nullish(),
				description: scalar.nullish(),
				is_template: scalar.nullish(),
				is_required_for_job: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'subtasks.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'subtasks.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			title: scalar.nullish(),
			status: scalar.nullish(),
			due_date: scalar.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			project_id: scalar.nullish(),
			recurring_job_id: scalar.nullish(),
			description: scalar.nullish(),
			is_template: scalar.nullish(),
			is_required_for_job: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'subtasks.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			title: scalar.nullish(),
			status: scalar.nullish(),
			due_date: scalar.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			project_id: scalar.nullish(),
			recurring_job_id: scalar.nullish(),
			description: scalar.nullish(),
			is_template: scalar.nullish(),
			is_required_for_job: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'tags.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			type: scalar.nullish(),
			title: scalar.nullish(),
			color: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'tags.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				type: scalar.nullish(),
				title: scalar.nullish(),
				color: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'tags.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'tags.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			type: scalar.nullish(),
			title: scalar.nullish(),
			color: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'tags.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			type: scalar.nullish(),
			title: scalar.nullish(),
			color: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'teams.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({ id: number, updated_at: scalar.nullish() }),
		),
	}),
	'timesheets.create': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			user_id: scalar.nullish(),
			clock_in_title: scalar.nullish(),
			clock_out_title: scalar.nullish(),
			clock_in_method: scalar.nullish(),
			clock_out_method: scalar.nullish(),
			clock_in_time: scalar.nullish(),
			clock_out_time: scalar.nullish(),
			clock_in_notes: scalar.nullish(),
			clock_out_notes: scalar.nullish(),
			clock_in_location: scalar.nullish(),
			clock_out_location: scalar.nullish(),
			job_id: scalar.nullish(),
			subtask_id: scalar.nullish(),
			type: scalar.nullish(),
			is_historical: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'timesheets.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				user_id: scalar.nullish(),
				clock_in_title: scalar.nullish(),
				clock_out_title: scalar.nullish(),
				clock_in_method: scalar.nullish(),
				clock_out_method: scalar.nullish(),
				clock_in_time: scalar.nullish(),
				clock_out_time: scalar.nullish(),
				clock_in_notes: scalar.nullish(),
				clock_out_notes: scalar.nullish(),
				clock_in_location: scalar.nullish(),
				clock_out_location: scalar.nullish(),
				job_id: scalar.nullish(),
				subtask_id: scalar.nullish(),
				type: scalar.nullish(),
				is_historical: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'timesheets.delete': z.looseObject({
		error: z.boolean().nullish(),
		response: value,
	}),
	'timesheets.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			user_id: scalar.nullish(),
			clock_in_title: scalar.nullish(),
			clock_out_title: scalar.nullish(),
			clock_in_method: scalar.nullish(),
			clock_out_method: scalar.nullish(),
			clock_in_time: scalar.nullish(),
			clock_out_time: scalar.nullish(),
			clock_in_notes: scalar.nullish(),
			clock_out_notes: scalar.nullish(),
			clock_in_location: scalar.nullish(),
			clock_out_location: scalar.nullish(),
			job_id: scalar.nullish(),
			subtask_id: scalar.nullish(),
			type: scalar.nullish(),
			is_historical: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'timesheets.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			user_id: scalar.nullish(),
			clock_in_title: scalar.nullish(),
			clock_out_title: scalar.nullish(),
			clock_in_method: scalar.nullish(),
			clock_out_method: scalar.nullish(),
			clock_in_time: scalar.nullish(),
			clock_out_time: scalar.nullish(),
			clock_in_notes: scalar.nullish(),
			clock_out_notes: scalar.nullish(),
			clock_in_location: scalar.nullish(),
			clock_out_location: scalar.nullish(),
			job_id: scalar.nullish(),
			subtask_id: scalar.nullish(),
			type: scalar.nullish(),
			is_historical: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'users.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number,
			phone: scalar.nullish(),
			notes: scalar.nullish(),
			hourly_billing_rate: scalar.nullish(),
			hourly_cost_rate: scalar.nullish(),
			eligible_for_commission: scalar.nullish(),
			avatar_color: scalar.nullish(),
			commission_method: scalar.nullish(),
			default_commission_type: scalar.nullish(),
			invoicing_enabled: scalar.nullish(),
			invoice_list_permission: scalar.nullish(),
			invoice_lock_setting: scalar.nullish(),
			lock_estimate_upon_conversion: scalar.nullish(),
			can_create_cardpointe_payment: scalar.nullish(),
			can_refund_cardpointe_payment: scalar.nullish(),
			commission_access: scalar.nullish(),
			can_view_customer_list: scalar.nullish(),
			view_customer_list_mode: scalar.nullish(),
			can_open_customer_profiles: scalar.nullish(),
			customer_contact_details_limitation: scalar.nullish(),
			is_able_to_view_customer_contact_info: scalar.nullish(),
			is_able_to_view_to_contact_customer_from_mobile_app: scalar.nullish(),
			customer_communication_permission: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'users.update': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			phone: scalar.nullish(),
			notes: scalar.nullish(),
			hourly_billing_rate: scalar.nullish(),
			hourly_cost_rate: scalar.nullish(),
			eligible_for_commission: scalar.nullish(),
			avatar_color: scalar.nullish(),
			commission_method: scalar.nullish(),
			default_commission_type: scalar.nullish(),
			invoicing_enabled: scalar.nullish(),
			invoice_list_permission: scalar.nullish(),
			invoice_lock_setting: scalar.nullish(),
			lock_estimate_upon_conversion: scalar.nullish(),
			can_create_cardpointe_payment: scalar.nullish(),
			can_refund_cardpointe_payment: scalar.nullish(),
			commission_access: scalar.nullish(),
			can_view_customer_list: scalar.nullish(),
			view_customer_list_mode: scalar.nullish(),
			can_open_customer_profiles: scalar.nullish(),
			customer_contact_details_limitation: scalar.nullish(),
			is_able_to_view_customer_contact_info: scalar.nullish(),
			is_able_to_view_to_contact_customer_from_mobile_app: scalar.nullish(),
			customer_communication_permission: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'users.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({
				id: number,
				phone: scalar.nullish(),
				notes: scalar.nullish(),
				hourly_billing_rate: scalar.nullish(),
				hourly_cost_rate: scalar.nullish(),
				eligible_for_commission: scalar.nullish(),
				avatar_color: scalar.nullish(),
				commission_method: scalar.nullish(),
				default_commission_type: scalar.nullish(),
				invoicing_enabled: scalar.nullish(),
				invoice_list_permission: scalar.nullish(),
				invoice_lock_setting: scalar.nullish(),
				lock_estimate_upon_conversion: scalar.nullish(),
				can_create_cardpointe_payment: scalar.nullish(),
				can_refund_cardpointe_payment: scalar.nullish(),
				commission_access: scalar.nullish(),
				can_view_customer_list: scalar.nullish(),
				view_customer_list_mode: scalar.nullish(),
				can_open_customer_profiles: scalar.nullish(),
				customer_contact_details_limitation: scalar.nullish(),
				is_able_to_view_customer_contact_info: scalar.nullish(),
				is_able_to_view_to_contact_customer_from_mobile_app: scalar.nullish(),
				customer_communication_permission: scalar.nullish(),
				updated_at: scalar.nullish(),
			}),
		),
	}),
	'vendors.get': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({ id: number, updated_at: scalar.nullish() }),
	}),
	'vendors.list': z.looseObject({
		error: z.boolean().nullish(),
		total_count: number.nullish(),
		response: z.array(
			z.looseObject({ id: number, updated_at: scalar.nullish() }),
		),
	}),
	'account.getApiVersion': z.looseObject({
		reported: z.string(),
		latest: z.string().nullish(),
		deprecated: z.boolean().nullish(),
	}),
	'invoices.updateLinesAndStatus': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'invoices.updateAndEmail': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'estimates.updateLinesAndStatus': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			invoice_show_line_item_sku: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'estimates.updateAndEmail': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			job_id: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			notes: scalar.nullish(),
			invoiced_date: scalar.nullish(),
			due_date: scalar.nullish(),
			tax_rate: scalar.nullish(),
			is_template: scalar.nullish(),
			title: scalar.nullish(),
			author_id: scalar.nullish(),
			location_id: scalar.nullish(),
			contract_id: scalar.nullish(),
			commission_type: scalar.nullish(),
			commission_percent: scalar.nullish(),
			invoice_use_logo: scalar.nullish(),
			invoice_show_line_item_unit_price: scalar.nullish(),
			invoice_show_line_item_qty: scalar.nullish(),
			invoice_show_line_item_taxed: scalar.nullish(),
			invoice_show_line_item_total: scalar.nullish(),
			invoice_show_line_item_desc: scalar.nullish(),
			invoice_show_line_item_sku: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
	'maintenanceAgreements.replaceMessages': z.looseObject({
		error: z.boolean().nullish(),
		response: z.looseObject({
			id: number.nullish(),
			customer_id: scalar.nullish(),
			title: scalar.nullish(),
			status_id: scalar.nullish(),
			status_workflow_id: scalar.nullish(),
			customer_contact_id: scalar.nullish(),
			parent_invoice_id: scalar.nullish(),
			timezone: scalar.nullish(),
			start_time: scalar.nullish(),
			end_time: scalar.nullish(),
			job_location: scalar.nullish(),
			agreement_notes: scalar.nullish(),
			job_notes: scalar.nullish(),
			is_template: scalar.nullish(),
			location_id: scalar.nullish(),
			parent_job_id: scalar.nullish(),
			template_id: scalar.nullish(),
			updated_at: scalar.nullish(),
		}),
	}),
} as const;
