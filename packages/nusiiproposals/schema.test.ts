import {
	NusiiProposalsEndpointInputSchemas as inputs,
	NusiiProposalsEndpointOutputSchemas as outputs,
} from './endpoints/types';
import { NusiiProposalsSchema } from './schema';

const pagination = {
	current_page: 1,
	next_page: null,
	prev_page: null,
	total_pages: 1,
	total_count: 1,
};

const clientResource = {
	id: '12',
	type: 'clients',
	attributes: {
		email: 'alex@example.com',
		name: 'Alex',
		surname: null,
		full_name: 'Alex',
		business: null,
		web: null,
		currency: 'USD',
		locale: 'en',
		time_zone: null,
		pdf_page_size: 'A4',
		notes: null,
		client_role: null,
		telephone: null,
		address: null,
		city: null,
		postcode: null,
		country: null,
		state: null,
		created_at: '2026-01-01T00:00:00Z',
	},
};

const proposalAttributes = {
	title: 'Website redesign',
	esign_consent: false,
	account_id: 3,
	status: 'draft',
	public_id: 'sample-public-id',
	document_number: null,
	prepared_by_id: 3,
	client_id: 12,
	sender_id: null,
	created_at: '2026-01-01T00:00:00Z',
	updated_at: '2026-01-01T00:00:00Z',
	sent_at: null,
	document_section_title: null,
	signed_at: null,
	accepted_at: null,
	force_signature: false,
	expires_at: null,
	report: false,
	exclude_total: false,
	exclude_total_in_pdf: false,
	display_date: null,
	present_date: '2026-01-01',
	present_email: 'owner@example.com',
	archived_at: null,
	currency: 'USD',
	theme: 'classic',
	cover_image_url: null,
	empty_cover_image: false,
	cover_opacity: 0,
	cover_overlay_color: null,
	cover_overlay_dynamic_color: null,
	sender_name: null,
	source: 'api',
	table_of_contents: false,
	last_viewed_at: null,
	accepted_total_in_cents: null,
	accepted_total_formatted: null,
	payment_percentage: 0,
	client_role: null,
	client_locale: null,
	pdf_url: 'https://app.nusii.com/sample.pdf',
	account_name: 'Example Studio',
	account_web: 'https://studio.example.com',
	account_email: 'owner@example.com',
	account_telephone: '0000000000',
	account_address: null,
	account_address_state: null,
	client_name: 'Alex',
	client_email: 'alex@example.com',
	client_surname: null,
	client_full_name: 'Alex',
	client_business: null,
	client_telephone: null,
	client_address: null,
	client_city: null,
	client_postcode: null,
	client_country: null,
	client_state: null,
	client_web: null,
	client_notes: null,
};

const lineItemResource = {
	id: '76',
	type: 'line_items',
	attributes: {
		section_id: 458,
		name: 'Design work',
		position: 1,
		cost_type: 'fixed',
		recurring_type: null,
		per_type: null,
		choice_type: 'none',
		quantity: null,
		updated_at: '2026-01-01T00:00:00Z',
		created_at: '2026-01-01T00:00:00Z',
		currency: 'USD',
		amount: 125000,
		amount_in_cents: 125000,
		amount_formatted: '$1,250.00',
		maximum_amount_in_cents: null,
		maximum_amount_formatted: null,
		total_in_cents: 125000,
		total_formatted: '$1,250.00',
	},
};

const sectionResource = {
	id: '164',
	type: 'sections',
	attributes: {
		currency: 'USD',
		account_id: 3,
		proposal_id: 126,
		template_id: null,
		title: 'Services',
		name: null,
		body: '<p>Work</p>',
		position: 0,
		reusable: false,
		section_type: 'cost',
		created_at: '2026-01-01T00:00:00Z',
		updated_at: '2026-01-01T00:00:00Z',
		page_break: false,
		optional: false,
		selected: false,
		include_total: false,
		total_in_cents: 125000,
		total_formatted: '$1,250.00',
		maximum_total_in_cents: null,
		maximum_total_formatted: null,
	},
	relationships: { line_items: { data: [{ id: '76', type: 'line_items' }] } },
};

const proposalResource = {
	id: '126',
	type: 'proposals',
	attributes: proposalAttributes,
	relationships: { sections: { data: [{ id: '164', type: 'sections' }] } },
};

const activityResource = {
	id: '259',
	type: 'proposal_activities',
	attributes: {
		activity_type: 'user_send_proposal',
		ip_address: null,
		additional_fields: { subject: 'Your proposal', first_open: false },
		proposal_title: 'Website redesign',
		proposal_created_at: '2026-01-01T00:00:00Z',
		proposal_sent_at: null,
		proposal_status: 'draft',
		proposal_public_id: 'sample-public-id',
		proposal_expires_at: null,
		client_name: 'Alex',
		client_email: 'alex@example.com',
		client_surname: null,
		client_full_name: 'Alex',
		client_business: null,
		client_telephone: null,
		client_locale: 'en',
		client_address: null,
		client_postcode: null,
		client_country: null,
		client_city: null,
		client_state: null,
		client_web: null,
	},
};

const taxResource = {
	id: '22',
	type: 'taxations',
	attributes: {
		name: 'VAT',
		percentage: '21',
		created_at: '2026-01-01T00:00:00Z',
		updated_at: '2026-01-01T00:00:00Z',
	},
};

const templateResource = {
	id: '12',
	type: 'templates',
	attributes: {
		name: 'Website proposal',
		created_at: '2026-01-01T00:00:00Z',
		public_template: false,
		title: 'Website proposal',
	},
};

const page = (data: object[]) => ({ data, meta: pagination });

const validInputSamples: Record<string, object> = {
	accountMe: {},
	clientsList: { page: 1, per: 25, query: 'Acme' },
	clientGet: { id: 12 },
	clientCreate: { email: 'alex@example.com', name: 'Alex' },
	clientUpdate: { id: 12, client: { name: 'Alexandra' } },
	clientDelete: { id: 12 },
	currenciesList: {},
	localesList: {},
	pdfPageSizesList: {},
	proposalsList: {
		page: 1,
		per: 25,
		status: 'draft',
		recipient_emails: 'alex@example.com',
	},
	proposalGet: { id: 126 },
	proposalCreate: { title: 'Website redesign', client_id: 12 },
	proposalUpdate: { id: 126, proposal: { title: 'Updated title' } },
	proposalArchive: { id: 126 },
	proposalDelete: { id: 126 },
	proposalSend: { id: 126, email: 'alex@example.com' },
	taxesList: { proposal_id: 126 },
	taxCreate: { proposal_id: 126, name: 'VAT', percentage: '21' },
	taxUpdate: {
		proposal_id: 126,
		id: 22,
		taxation: { name: 'VAT', percentage: '20' },
	},
	taxDelete: { proposal_id: 126, id: 22 },
	sectionsList: { proposal_id: 126, page: 1, per: 25 },
	sectionGet: { id: 164 },
	sectionCreate: { proposal_id: 126, title: 'Services' },
	sectionUpdate: { id: 164, section: { title: 'Services' } },
	sectionDelete: { id: 164 },
	lineItemsList: { section_id: 458 },
	lineItemGet: { id: 76, section_id: 458 },
	lineItemCreate: { section_id: 458, name: 'Design work', amount: 125000 },
	lineItemUpdate: { id: 76, line_item: { amount: 130000 } },
	sectionLineItemUpdate: {
		section_id: 458,
		id: 76,
		line_item: { amount: 130000 },
	},
	lineItemDelete: { id: 76 },
	templatesList: { page: 1, per: 25, public_templates: false },
	templateGet: { id: 12 },
	proposalActivitiesList: { proposal_id: 126, page: 1, per: 25 },
	proposalActivityGet: { id: 259 },
	usersList: { page: 1, per: 25 },
	themesList: {},
};

const validOutputSamples: Record<string, object> = {
	accountMe: {
		data: {
			id: '3',
			type: 'accounts',
			attributes: {
				email: 'owner@example.com',
				name: 'Example Studio',
				subdomain: null,
				web: 'https://example.com',
				currency: 'USD',
				address: null,
				address_state: null,
				postcode: null,
				city: null,
				country: {
					data: {
						alpha2: 'US',
						name: 'United States',
						eu_member: false,
						continent: 'North America',
						currency_code: 'USD',
					},
				},
				country_name: 'United States',
				telephone: null,
			},
		},
	},
	clientsList: page([clientResource]),
	clientGet: { data: clientResource },
	clientCreate: { data: clientResource },
	clientUpdate: { data: clientResource },
	clientDelete: { data: clientResource },
	currenciesList: [{ id: 'USD', iso_code: 'USD', name: 'US Dollar' }],
	localesList: [{ id: 'en', code: 'en', name: 'English' }],
	pdfPageSizesList: [{ id: 'A4', name: 'A4' }],
	proposalsList: page([proposalResource]),
	proposalGet: { data: proposalResource },
	proposalCreate: { data: proposalResource },
	proposalUpdate: { data: proposalResource },
	proposalArchive: { data: proposalResource },
	proposalDelete: { data: proposalResource },
	proposalSend: {
		status: 'queued',
		sent_at: '2026-01-01T00:00:00Z',
		sender_id: 3,
		sender_name: 'Owner',
	},
	taxesList: { data: [taxResource] },
	taxCreate: { data: taxResource },
	taxUpdate: { data: taxResource },
	taxDelete: { data: taxResource },
	sectionsList: { ...page([sectionResource]), included: [lineItemResource] },
	sectionGet: { data: sectionResource, included: [lineItemResource] },
	sectionCreate: { data: sectionResource, included: [lineItemResource] },
	sectionUpdate: { data: sectionResource },
	sectionDelete: { data: sectionResource },
	lineItemsList: { data: [lineItemResource] },
	lineItemGet: { data: lineItemResource },
	lineItemCreate: { data: lineItemResource },
	lineItemUpdate: { data: lineItemResource },
	sectionLineItemUpdate: { data: lineItemResource },
	lineItemDelete: { data: lineItemResource },
	templatesList: page([templateResource]),
	templateGet: {
		data: {
			id: '12',
			type: 'templates',
			attributes: {
				name: 'Website proposal',
				account_id: 3,
				created_at: '2026-01-01T00:00:00Z',
				public_template: false,
				dummy_template: false,
				title: 'Website proposal',
			},
		},
	},
	proposalActivitiesList: page([activityResource]),
	proposalActivityGet: { data: activityResource },
	usersList: page([
		{
			id: '3',
			type: 'users',
			attributes: { email: 'owner@example.com', name: 'Owner' },
		},
	]),
	themesList: [{ id: 'classic', name: 'Classic Theme' }],
};

// Schemas accept untrusted values by design; this helper checks the known
// provider-shaped object fixtures against each runtime validator.
function assertSchemaSamples(
	schemas: Record<
		string,
		{ safeParse: (input: unknown) => { success: boolean } }
	>,
	samples: Record<string, object>,
): void {
	expect(Object.keys(samples).sort()).toEqual(Object.keys(schemas).sort());
	for (const [name, schema] of Object.entries(schemas)) {
		const sample = samples[name];
		if (sample === undefined)
			throw new Error(`Missing schema fixture for ${name}`);
		expect(schema.safeParse(sample).success).toBe(true);
	}
}

describe('Nusii plugin database schema', () => {
	it('declares a semver version and no local entities', () => {
		expect(NusiiProposalsSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(NusiiProposalsSchema.entities).toEqual({});
	});
});

describe('Nusii request schemas', () => {
	it('has valid strict input/output schemas for every registered operation', () => {
		assertSchemaSamples(inputs, validInputSamples);
		assertSchemaSamples(outputs, validOutputSamples);
	});

	it('rejects undocumented callback and webhook inputs', () => {
		expect(
			inputs.clientsList.safeParse({ callback_url: 'https://example.com' })
				.success,
		).toBe(false);
		expect(
			inputs.proposalCreate.safeParse({
				title: 'Draft',
				webhook_url: 'https://example.com',
			}).success,
		).toBe(false);
	});

	it('validates client filters and the documented 30-email ceiling', () => {
		expect(
			inputs.clientsList.safeParse({
				email: 'alex@example.com',
				page: 1,
				per: 25,
			}).success,
		).toBe(true);
		expect(
			inputs.clientsList.safeParse({ email: 'not-an-email' }).success,
		).toBe(false);
		expect(
			inputs.clientsList.safeParse({
				emails: Array.from(
					{ length: 31 },
					(_, index) => `person${index}@example.com`,
				).join(','),
			}).success,
		).toBe(false);
	});

	it('validates proposal send recipients and Nusii’s 10-recipient limit', () => {
		const recipients = Array.from({ length: 10 }, (_, index) => ({
			name: `Person ${index}`,
			email: `person${index}@example.com`,
		}));
		expect(inputs.proposalSend.safeParse({ id: 123, recipients }).success).toBe(
			true,
		);
		expect(
			inputs.proposalSend.safeParse({
				id: 123,
				email: 'client@example.com',
				recipients,
			}).success,
		).toBe(true);
		expect(
			inputs.proposalSend.safeParse({
				id: 123,
				recipients: [
					...recipients,
					{ name: 'Over limit', email: 'extra@example.com' },
				],
			}).success,
		).toBe(false);
		expect(inputs.proposalSend.safeParse({ id: 123 }).success).toBe(false);
	});

	it('validates line-item enums, integer cents, and strict fields', () => {
		expect(
			inputs.lineItemCreate.safeParse({
				section_id: 458,
				name: 'Design',
				cost_type: 'range',
				amount: 10000,
				maximum_amount: 20000,
			}).success,
		).toBe(true);
		expect(
			inputs.lineItemCreate.safeParse({ section_id: 458, cost_type: 'made_up' })
				.success,
		).toBe(false);
		expect(
			inputs.lineItemCreate.safeParse({ section_id: 458, amount: 10.5 })
				.success,
		).toBe(false);
		expect(
			inputs.lineItemCreate.safeParse({
				section_id: 458,
				callback: 'https://example.com',
			}).success,
		).toBe(false);
	});

	it('requires positive numeric resource IDs', () => {
		expect(inputs.proposalGet.safeParse({ id: 42 }).success).toBe(true);
		expect(inputs.proposalGet.safeParse({ id: '42' }).success).toBe(true);
		expect(inputs.proposalGet.safeParse({ id: 'proposal/42' }).success).toBe(
			false,
		);
		expect(inputs.proposalGet.safeParse({ id: 0 }).success).toBe(false);
	});
});

describe('Nusii JSON:API response schemas', () => {
	it('accepts documented nullable client attributes inside a JSON:API envelope', () => {
		const parsed = outputs.clientGet.parse({ data: clientResource });
		expect(parsed.data.attributes.surname).toBeNull();
		expect(
			outputs.clientGet.safeParse({
				data: {
					...clientResource,
					attributes: { ...clientResource.attributes, extra: true },
				},
			}).success,
		).toBe(false);
		expect(
			outputs.clientGet.safeParse({
				id: '12',
				type: 'clients',
				attributes: clientResource.attributes,
			}).success,
		).toBe(false);
	});

	it('validates proposal relationships and paginated links/meta', () => {
		const parsed = outputs.proposalsList.parse({
			data: [
				{
					id: '126',
					type: 'proposals',
					attributes: proposalAttributes,
					relationships: {
						sections: { data: [{ id: '414', type: 'sections' }] },
						recipients: { data: [{ id: '1', type: 'recipients' }] },
					},
				},
			],
			links: { self: 'https://app.nusii.com/api/v2/proposals?page=1' },
			meta: pagination,
		});
		expect(parsed.data[0]?.relationships?.sections?.data[0]?.type).toBe(
			'sections',
		);
		expect(parsed.meta.total_count).toBe(1);
	});

	it('validates section included line-item resources and nullable price ranges', () => {
		const section = {
			id: '164',
			type: 'sections',
			attributes: {
				currency: 'USD',
				account_id: 3,
				proposal_id: 126,
				template_id: null,
				title: 'Services',
				name: null,
				body: '<p>Work</p>',
				position: 0,
				reusable: false,
				section_type: 'cost',
				created_at: '2026-01-01T00:00:00Z',
				updated_at: '2026-01-01T00:00:00Z',
				page_break: false,
				optional: false,
				selected: false,
				include_total: false,
				total_in_cents: 125000,
				total_formatted: '$1,250.00',
				maximum_total_in_cents: null,
				maximum_total_formatted: null,
			},
			relationships: {
				line_items: { data: [{ id: '76', type: 'line_items' }] },
			},
		};
		const parsed = outputs.sectionsList.parse({
			data: [section],
			meta: pagination,
			included: [lineItemResource],
		});
		expect(parsed.included?.[0]?.attributes.maximum_amount_in_cents).toBeNull();
	});

	it('accepts JSON:API line-item amounts and rejects a malformed response envelope', () => {
		const parsed = outputs.lineItemGet.parse({ data: lineItemResource });
		expect(parsed.data.attributes.amount).toBe(125000);
		expect(outputs.lineItemGet.safeParse(lineItemResource).success).toBe(false);
	});

	it('accepts provider-defined JSON values in proposal activity additional fields', () => {
		const resource = {
			...activityResource,
			attributes: {
				...activityResource.attributes,
				additional_fields: { context: { entries: ['sent', 1, true] } },
			},
		};
		expect(
			outputs.proposalActivityGet.safeParse({ data: resource }).success,
		).toBe(true);
	});
});
