import { z } from 'zod';

const EmptyInputSchema = z.object({}).strict();
const IdSchema = z.union([
	z.string().regex(/^\d+$/),
	z.number().int().positive(),
]);
const PageFields = {
	page: z.number().int().positive().optional(),
	per: z.number().int().positive().optional(),
};

const ClientFields = {
	email: z.string().email().optional(),
	name: z.string().optional(),
	surname: z.string().optional(),
	currency: z.string().optional(),
	business: z.string().optional(),
	locale: z.string().optional(),
	pdf_page_size: z.string().optional(),
	web: z.string().optional(),
	telephone: z.string().optional(),
	address: z.string().optional(),
	city: z.string().optional(),
	postcode: z.string().optional(),
	country: z.string().optional(),
	state: z.string().optional(),
	vat_number: z.string().optional(),
	client_role: z.string().optional(),
	time_zone: z.string().optional(),
	notes: z.string().optional(),
};

// Response attributes and nullability mirror the official v2 OpenAPI contract.
export const ClientAttributesSchema = z
	.object({
		email: z.string(),
		name: z.string(),
		surname: z.string().nullable(),
		full_name: z.string(),
		business: z.string().nullable(),
		web: z.string().nullable(),
		currency: z.string(),
		locale: z.string(),
		time_zone: z.string().nullable(),
		pdf_page_size: z.string(),
		notes: z.string().nullable(),
		client_role: z.string().nullable(),
		telephone: z.string().nullable(),
		address: z.string().nullable(),
		city: z.string().nullable(),
		postcode: z.string().nullable(),
		country: z.string().nullable(),
		state: z.string().nullable(),
		created_at: z.string(),
		vat_number: z.string().nullable().optional(),
	})
	.strict();

export const ProposalAttributesSchema = z
	.object({
		esign_consent: z.boolean().optional(),
		title: z.string(),
		account_id: z.number().int(),
		status: z.enum([
			'draft',
			'pending',
			'accepted',
			'rejected',
			'clarification',
		]),
		public_id: z.string(),
		document_number: z.string().nullable(),
		prepared_by_id: z.number().int().nullable(),
		client_id: z.number().int().nullable(),
		sender_id: z.number().int().nullable(),
		created_at: z.string(),
		updated_at: z.string(),
		sent_at: z.string().nullable(),
		document_section_title: z.string().nullable(),
		signed_at: z.string().nullable(),
		accepted_at: z.string().nullable(),
		force_signature: z.boolean(),
		expires_at: z.string().nullable(),
		report: z.boolean(),
		exclude_total: z.boolean(),
		exclude_total_in_pdf: z.boolean(),
		display_date: z.string().nullable(),
		present_date: z.string(),
		present_email: z.string(),
		archived_at: z.string().nullable(),
		currency: z.string(),
		theme: z.string(),
		cover_image_url: z.string().nullable(),
		empty_cover_image: z.boolean(),
		cover_opacity: z.number().int(),
		cover_overlay_color: z.string().nullable(),
		cover_overlay_dynamic_color: z.string().nullable(),
		sender_name: z.string().nullable(),
		source: z.string(),
		table_of_contents: z.boolean(),
		last_viewed_at: z.string().nullable(),
		accepted_total_in_cents: z.number().nullable(),
		accepted_total_formatted: z.string().nullable(),
		payment_percentage: z.number(),
		client_role: z.string().nullable(),
		client_locale: z.string().nullable(),
		pdf_url: z.string(),
		account_name: z.string(),
		account_web: z.string(),
		account_email: z.string(),
		account_telephone: z.string(),
		account_address: z.string().nullable(),
		account_address_state: z.string().nullable(),
		client_name: z.string().nullable(),
		client_email: z.string().nullable(),
		client_surname: z.string().nullable(),
		client_full_name: z.string().nullable(),
		client_business: z.string().nullable(),
		client_telephone: z.string().nullable(),
		client_address: z.string().nullable(),
		client_city: z.string().nullable(),
		client_postcode: z.string().nullable(),
		client_country: z.string().nullable(),
		client_state: z.string().nullable(),
		client_web: z.string().nullable(),
		client_notes: z.string().nullable(),
	})
	.strict();

export const SectionAttributesSchema = z
	.object({
		currency: z.string(),
		account_id: z.number().int(),
		proposal_id: z.number().int().nullable(),
		template_id: z.number().int().nullable(),
		title: z.string(),
		name: z.string().nullable(),
		body: z.string().nullable(),
		position: z.number().int(),
		reusable: z.boolean(),
		section_type: z.enum(['text', 'cost']),
		created_at: z.string(),
		updated_at: z.string(),
		page_break: z.boolean(),
		optional: z.boolean(),
		selected: z.boolean(),
		include_total: z.boolean(),
		total_in_cents: z.number().int(),
		total_formatted: z.string(),
		maximum_total_in_cents: z.number().int().nullable(),
		maximum_total_formatted: z.string().nullable(),
	})
	.strict();

export const LineItemAttributesSchema = z
	.object({
		section_id: z.number().int(),
		name: z.string(),
		position: z.number().int(),
		cost_type: z.enum(['fixed', 'recurring', 'per', 'range']),
		recurring_type: z
			.enum([
				'yearly',
				'semiannually',
				'trimester',
				'monthly',
				'fortnightly',
				'weekly',
				'daily',
				'hourly',
				'quadweekly',
			])
			.nullable(),
		per_type: z
			.enum([
				'year',
				'month',
				'week',
				'day',
				'hour',
				'cycle',
				'item',
				'person',
				'session',
				'unit',
				'team',
				'visit',
				'square_meter',
				'meter',
				'song',
				'keynote',
			])
			.nullable(),
		choice_type: z.enum(['none', 'checkbox', 'radio']),
		quantity: z.number().int().nullable(),
		updated_at: z.string(),
		created_at: z.string(),
		currency: z.string(),
		amount: z.number().int().nullable(),
		amount_in_cents: z.number().int().nullable(),
		amount_formatted: z.string(),
		maximum_amount_in_cents: z.number().int().nullable(),
		maximum_amount_formatted: z.string().nullable(),
		total_in_cents: z.number().int(),
		total_formatted: z.string(),
	})
	.strict();

const ResourceIdentifierSchema = z
	.object({ id: z.string(), type: z.string() })
	.strict();
const ClientSchema = z
	.object({
		id: z.string(),
		type: z.literal('clients'),
		attributes: ClientAttributesSchema,
	})
	.strict();
const ProposalSchema = z
	.object({
		id: z.string(),
		type: z.literal('proposals'),
		attributes: ProposalAttributesSchema,
		relationships: z
			.object({
				sections: z
					.object({ data: z.array(ResourceIdentifierSchema) })
					.strict()
					.optional(),
				recipients: z
					.object({ data: z.array(ResourceIdentifierSchema) })
					.strict()
					.optional(),
			})
			.strict()
			.optional(),
	})
	.strict();
const SectionSchema = z
	.object({
		id: z.string(),
		type: z.literal('sections'),
		attributes: SectionAttributesSchema,
		relationships: z
			.object({
				line_items: z
					.object({ data: z.array(ResourceIdentifierSchema) })
					.strict(),
			})
			.strict()
			.optional(),
	})
	.strict();
const LineItemSchema = z
	.object({
		id: z.string(),
		type: z.literal('line_items'),
		attributes: LineItemAttributesSchema,
	})
	.strict();

const PaginationMetaSchema = z
	.object({
		current_page: z.number().int(),
		next_page: z.number().int().nullable(),
		prev_page: z.number().int().nullable(),
		total_pages: z.number().int(),
		total_count: z.number().int(),
	})
	.strict();

function pageSchema<T extends z.ZodType>(resource: T) {
	return z
		.object({
			data: z.array(resource),
			links: z
				.object({
					self: z.string().optional(),
					first: z.string().optional(),
					prev: z.string().nullable().optional(),
					next: z.string().nullable().optional(),
					last: z.string().optional(),
				})
				.strict()
				.optional(),
			meta: PaginationMetaSchema,
		})
		.strict();
}

function singleSchema<T extends z.ZodType>(resource: T) {
	return z.object({ data: resource }).strict();
}

const ClientCreateFieldsSchema = z
	.object({
		...ClientFields,
		email: z.string().email(),
		name: z.string().min(1),
	})
	.strict();
const ClientUpdateFieldsSchema = z
	.object(ClientFields)
	.strict()
	.refine(
		(value) => Object.keys(value).length > 0,
		'At least one client field is required',
	);

const ProposalCreateFieldsSchema = z
	.object({
		title: z.string().optional(),
		client_id: IdSchema.optional(),
		template_id: IdSchema.optional(),
		document_section_title: z.string().optional(),
		prepared_by_id: IdSchema.optional(),
		expires_at: z.string().optional(),
		display_date: z.string().optional(),
		report: z.boolean().optional(),
		exclude_total: z.boolean().optional(),
		exclude_total_in_pdf: z.boolean().optional(),
		theme: z.string().optional(),
		status: z
			.enum(['draft', 'pending', 'accepted', 'rejected', 'clarification'])
			.optional(),
		payment_percentage: z.number().optional(),
		archived_at: z.string().optional(),
	})
	.strict();

const ProposalUpdateFieldsSchema = z
	.object({
		title: z.string().optional(),
		client_id: IdSchema.optional(),
		document_section_title: z.string().optional(),
		prepared_by_id: IdSchema.optional(),
		expires_at: z.string().optional(),
		display_date: z.string().optional(),
		report: z.boolean().optional(),
		exclude_total: z.boolean().optional(),
		exclude_total_in_pdf: z.boolean().optional(),
		theme: z.string().optional(),
		status: z
			.enum(['draft', 'pending', 'accepted', 'rejected', 'clarification'])
			.optional(),
		payment_percentage: z.number().optional(),
		archived_at: z.string().optional(),
	})
	.strict()
	.refine(
		(value) => Object.keys(value).length > 0,
		'At least one proposal field is required',
	);

const RecipientSchema = z
	.object({
		name: z.string().min(1),
		email: z.string().email(),
		eligible_to_sign: z.boolean().optional(),
	})
	.strict();
const ProposalSendInputSchema = z
	.object({
		id: IdSchema,
		email: z.string().email().optional(),
		recipients: z.array(RecipientSchema).min(1).max(10).optional(),
		cc: z.string().optional(),
		bcc: z.string().optional(),
		subject: z.string().optional(),
		message: z.string().optional(),
		save_email_template: z.boolean().optional(),
		sender_id: IdSchema.optional(),
		sender_email: z.string().email().optional(),
	})
	.strict()
	.refine(
		(value) => Boolean(value.email || value.recipients),
		'Supply an email or a recipients array',
	);

const CostTypeSchema = z.enum(['fixed', 'recurring', 'per', 'range']);
const RecurringTypeSchema = z.enum([
	'yearly',
	'semiannually',
	'trimester',
	'monthly',
	'fortnightly',
	'weekly',
	'daily',
	'hourly',
	'quadweekly',
]);
const PerTypeSchema = z.enum([
	'year',
	'month',
	'week',
	'day',
	'hour',
	'cycle',
	'item',
	'person',
	'session',
	'unit',
	'team',
	'visit',
	'square_meter',
	'meter',
	'song',
	'keynote',
]);
const ChoiceTypeSchema = z.enum(['none', 'checkbox', 'radio']);
const LineItemFieldsSchema = z
	.object({
		name: z.string().optional(),
		cost_type: CostTypeSchema.optional(),
		recurring_type: RecurringTypeSchema.optional(),
		per_type: PerTypeSchema.optional(),
		choice_type: ChoiceTypeSchema.optional(),
		position: z.number().int().optional(),
		quantity: z.number().int().optional(),
		amount: z.number().int().optional(),
		maximum_amount: z.union([z.number().int(), z.literal('')]).optional(),
	})
	.strict();

const SectionFieldsSchema = z
	.object({
		proposal_id: IdSchema.optional(),
		template_id: IdSchema.optional(),
		title: z.string().optional(),
		body: z.string().optional(),
		name: z.string().optional(),
		position: z.number().int().optional(),
		reusable: z.boolean().optional(),
		section_type: z.enum(['text', 'cost']).optional(),
		page_break: z.boolean().optional(),
		optional: z.boolean().optional(),
		include_total: z.boolean().optional(),
	})
	.strict();

const TaxFieldsSchema = z
	.object({
		name: z.string().min(1),
		percentage: z.string().min(1),
	})
	.strict();
const TaxUpdateFieldsSchema = TaxFieldsSchema;

const AccountAttributesSchema = z
	.object({
		email: z.string(),
		name: z.string(),
		subdomain: z.string().nullable(),
		web: z.string(),
		currency: z.string(),
		address: z.string().nullable(),
		address_state: z.string().nullable(),
		postcode: z.string().nullable(),
		city: z.string().nullable(),
		country: z
			.object({
				data: z
					.object({
						alpha2: z.string(),
						name: z.string(),
						eu_member: z.boolean(),
						continent: z.string(),
						currency_code: z.string(),
					})
					.strict(),
			})
			.strict(),
		country_name: z.string(),
		telephone: z.string().nullable(),
	})
	.strict();
const TaxAttributesSchema = z
	.object({
		name: z.string(),
		percentage: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
	})
	.strict();
const TemplateListAttributesSchema = z
	.object({
		name: z.string(),
		created_at: z.string(),
		public_template: z.boolean(),
		title: z.string().nullable().optional(),
	})
	.strict();
const TemplateAttributesSchema = z
	.object({
		name: z.string(),
		account_id: z.number().int(),
		created_at: z.string(),
		public_template: z.boolean(),
		dummy_template: z.boolean(),
		title: z.string().optional(),
	})
	.strict();
const ActivityAttributesSchema = z
	.object({
		activity_type: z.string(),
		ip_address: z.string().nullable(),
		additional_fields: z.record(z.string(), z.json()),
		proposal_title: z.string(),
		proposal_created_at: z.string(),
		proposal_sent_at: z.string().nullable(),
		proposal_status: z.enum([
			'draft',
			'pending',
			'accepted',
			'rejected',
			'clarification',
		]),
		proposal_public_id: z.string(),
		proposal_expires_at: z.string().nullable(),
		client_name: z.string().nullable(),
		client_email: z.string().nullable(),
		client_surname: z.string().nullable(),
		client_full_name: z.string().nullable(),
		client_business: z.string().nullable(),
		client_telephone: z.string().nullable(),
		client_locale: z.string().nullable(),
		client_address: z.string().nullable(),
		client_postcode: z.string().nullable(),
		client_country: z.string().nullable(),
		client_city: z.string().nullable(),
		client_state: z.string().nullable(),
		client_web: z.string().nullable(),
	})
	.strict();
const UserAttributesSchema = z
	.object({ email: z.string(), name: z.string() })
	.strict();

const SendResponseSchema = z
	.object({
		status: z.string(),
		sent_at: z.string(),
		sender_id: z.number().int(),
		sender_name: z.string(),
	})
	.strict();

export const NusiiProposalsEndpointInputSchemas = {
	accountMe: EmptyInputSchema,
	clientsList: z
		.object({
			...PageFields,
			query: z.string().optional(),
			email: z.string().email().optional(),
			emails: z
				.string()
				.optional()
				.refine(
					(value) => value === undefined || value.split(',').length <= 30,
					'At most 30 email addresses may be filtered',
				),
		})
		.strict(),
	clientGet: z.object({ id: IdSchema }).strict(),
	clientCreate: ClientCreateFieldsSchema,
	clientUpdate: z
		.object({ id: IdSchema, client: ClientUpdateFieldsSchema })
		.strict(),
	clientDelete: z.object({ id: IdSchema }).strict(),
	currenciesList: EmptyInputSchema,
	localesList: EmptyInputSchema,
	pdfPageSizesList: EmptyInputSchema,
	proposalsList: z
		.object({
			...PageFields,
			status: z
				.enum(['draft', 'pending', 'accepted', 'rejected', 'clarification'])
				.optional(),
			statuses: z
				.array(
					z.enum(['draft', 'pending', 'accepted', 'rejected', 'clarification']),
				)
				.optional(),
			query: z.string().optional(),
			archived: z.boolean().optional(),
			recipient_email: z.string().optional(),
			recipient_emails: z.string().optional(),
			created_at_after: z.string().optional(),
			created_at_before: z.string().optional(),
			sent_at_after: z.string().optional(),
			sent_at_before: z.string().optional(),
			expires_at_after: z.string().optional(),
			expires_at_before: z.string().optional(),
			accepted_at_after: z.string().optional(),
			accepted_at_before: z.string().optional(),
			no_activity_client_view_proposal: z.boolean().optional(),
		})
		.strict(),
	proposalGet: z.object({ id: IdSchema }).strict(),
	proposalCreate: ProposalCreateFieldsSchema,
	proposalUpdate: z
		.object({ id: IdSchema, proposal: ProposalUpdateFieldsSchema })
		.strict(),
	proposalArchive: z.object({ id: IdSchema }).strict(),
	proposalDelete: z.object({ id: IdSchema }).strict(),
	proposalSend: ProposalSendInputSchema,
	taxesList: z.object({ proposal_id: IdSchema }).strict(),
	taxCreate: z
		.object({ proposal_id: IdSchema, ...TaxFieldsSchema.shape })
		.strict(),
	taxUpdate: z
		.object({
			proposal_id: IdSchema,
			id: IdSchema,
			taxation: TaxUpdateFieldsSchema,
		})
		.strict(),
	taxDelete: z.object({ proposal_id: IdSchema, id: IdSchema }).strict(),
	sectionsList: z
		.object({
			...PageFields,
			proposal_id: IdSchema.optional(),
			template_id: IdSchema.optional(),
		})
		.strict(),
	sectionGet: z.object({ id: IdSchema }).strict(),
	sectionCreate: SectionFieldsSchema,
	sectionUpdate: z
		.object({
			id: IdSchema,
			section: SectionFieldsSchema.partial()
				.strict()
				.refine(
					(value) => Object.keys(value).length > 0,
					'At least one section field is required',
				),
		})
		.strict(),
	sectionDelete: z.object({ id: IdSchema }).strict(),
	lineItemsList: z.object({ section_id: IdSchema }).strict(),
	lineItemGet: z
		.object({ id: IdSchema, section_id: IdSchema.optional() })
		.strict(),
	lineItemCreate: z
		.object({ section_id: IdSchema, ...LineItemFieldsSchema.shape })
		.strict(),
	lineItemUpdate: z
		.object({ id: IdSchema, line_item: LineItemFieldsSchema })
		.strict()
		.refine(
			(value) => Object.keys(value.line_item).length > 0,
			'At least one line item field is required',
		),
	sectionLineItemUpdate: z
		.object({
			section_id: IdSchema,
			id: IdSchema,
			line_item: LineItemFieldsSchema,
		})
		.strict()
		.refine(
			(value) => Object.keys(value.line_item).length > 0,
			'At least one line item field is required',
		),
	lineItemDelete: z.object({ id: IdSchema }).strict(),
	templatesList: z
		.object({ ...PageFields, public_templates: z.boolean().optional() })
		.strict(),
	templateGet: z.object({ id: IdSchema }).strict(),
	proposalActivitiesList: z
		.object({
			...PageFields,
			proposal_id: IdSchema.optional(),
			client_id: IdSchema.optional(),
		})
		.strict(),
	proposalActivityGet: z.object({ id: IdSchema }).strict(),
	usersList: z.object({ ...PageFields }).strict(),
	themesList: EmptyInputSchema,
} as const;

export const NusiiProposalsEndpointOutputSchemas = {
	accountMe: singleSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('accounts'),
				attributes: AccountAttributesSchema,
			})
			.strict(),
	),
	clientsList: pageSchema(ClientSchema),
	clientGet: singleSchema(ClientSchema),
	clientCreate: singleSchema(ClientSchema),
	clientUpdate: singleSchema(ClientSchema),
	clientDelete: singleSchema(ClientSchema),
	currenciesList: z.array(
		z
			.object({ id: z.string(), iso_code: z.string(), name: z.string() })
			.strict(),
	),
	localesList: z.array(
		z.object({ id: z.string(), code: z.string(), name: z.string() }).strict(),
	),
	pdfPageSizesList: z.array(
		z.object({ id: z.string(), name: z.string() }).strict(),
	),
	proposalsList: pageSchema(ProposalSchema),
	proposalGet: singleSchema(ProposalSchema),
	proposalCreate: singleSchema(ProposalSchema),
	proposalUpdate: singleSchema(ProposalSchema),
	proposalArchive: singleSchema(ProposalSchema),
	proposalDelete: singleSchema(ProposalSchema),
	proposalSend: SendResponseSchema,
	taxesList: z
		.object({
			data: z.array(
				z
					.object({
						id: z.string(),
						type: z.literal('taxations'),
						attributes: TaxAttributesSchema,
					})
					.strict(),
			),
		})
		.strict(),
	taxCreate: singleSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('taxations'),
				attributes: TaxAttributesSchema,
			})
			.strict(),
	),
	taxUpdate: singleSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('taxations'),
				attributes: TaxAttributesSchema,
			})
			.strict(),
	),
	taxDelete: singleSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('taxations'),
				attributes: TaxAttributesSchema,
			})
			.strict(),
	),
	sectionsList: z
		.object({
			data: z.array(SectionSchema),
			links: z
				.object({
					self: z.string().optional(),
					first: z.string().optional(),
					prev: z.string().nullable().optional(),
					next: z.string().nullable().optional(),
					last: z.string().optional(),
				})
				.strict()
				.optional(),
			meta: PaginationMetaSchema,
			included: z.array(LineItemSchema).optional(),
		})
		.strict(),
	sectionGet: z
		.object({
			data: SectionSchema,
			included: z.array(LineItemSchema).optional(),
		})
		.strict(),
	sectionCreate: z
		.object({
			data: SectionSchema,
			included: z.array(LineItemSchema).optional(),
		})
		.strict(),
	sectionUpdate: singleSchema(SectionSchema),
	sectionDelete: singleSchema(SectionSchema),
	lineItemsList: z.object({ data: z.array(LineItemSchema) }).strict(),
	lineItemGet: singleSchema(LineItemSchema),
	lineItemCreate: singleSchema(LineItemSchema),
	lineItemUpdate: singleSchema(LineItemSchema),
	sectionLineItemUpdate: singleSchema(LineItemSchema),
	lineItemDelete: singleSchema(LineItemSchema),
	templatesList: pageSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('templates'),
				attributes: TemplateListAttributesSchema,
			})
			.strict(),
	),
	templateGet: singleSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('templates'),
				attributes: TemplateAttributesSchema,
			})
			.strict(),
	),
	proposalActivitiesList: pageSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('proposal_activities'),
				attributes: ActivityAttributesSchema,
			})
			.strict(),
	),
	proposalActivityGet: singleSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('proposal_activities'),
				attributes: ActivityAttributesSchema,
			})
			.strict(),
	),
	usersList: pageSchema(
		z
			.object({
				id: z.string(),
				type: z.literal('users'),
				attributes: UserAttributesSchema,
			})
			.strict(),
	),
	themesList: z.array(z.object({ id: z.string(), name: z.string() }).strict()),
} as const;

export type NusiiProposalsEndpointInputs = {
	[K in keyof typeof NusiiProposalsEndpointInputSchemas]: z.infer<
		(typeof NusiiProposalsEndpointInputSchemas)[K]
	>;
};

export type NusiiProposalsEndpointOutputs = {
	[K in keyof typeof NusiiProposalsEndpointOutputSchemas]: z.infer<
		(typeof NusiiProposalsEndpointOutputSchemas)[K]
	>;
};

export type NusiiProposalsEndpointName = keyof NusiiProposalsEndpointInputs &
	keyof NusiiProposalsEndpointOutputs;
export type NusiiProposalsEndpointInput<K extends NusiiProposalsEndpointName> =
	NusiiProposalsEndpointInputs[K];
export type NusiiProposalsEndpointOutput<
	K extends NusiiProposalsEndpointName & keyof NusiiProposalsEndpointOutputs,
> = NusiiProposalsEndpointOutputs[K];

export type {
	ClientCreateFieldsSchema as NusiiClientCreateFieldsSchema,
	LineItemFieldsSchema as NusiiLineItemFieldsSchema,
	ProposalSendInputSchema as NusiiProposalSendInputSchema,
	SectionFieldsSchema as NusiiSectionFieldsSchema,
	TaxFieldsSchema as NusiiTaxFieldsSchema,
};
