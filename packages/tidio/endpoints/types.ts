import { z } from 'zod';

// Ids come back as text or numbers, depending on the call. Both are taken as input.
const id = z.union([z.string().min(1), z.number()]);

const contactPropertyRecord = z.looseObject({
	name: z.string().nullish(),
	value: z.string().nullish(),
});
const contactResponseRecord = z.looseObject({
	id: z.string().nullish(),
	distinct_id: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	language: z.string().nullish(),
	country: z.string().nullish(),
	city: z.string().nullish(),
	messenger_id: z.string().nullish(),
	instagram_id: z.string().nullish(),
	created_at: z.string().nullish(),
	email_consent: z.string().nullish(),
	properties: z.array(contactPropertyRecord).nullish(),
});
const metaRecord = z.looseObject({
	cursor: z.string().nullish(),
	limit: z.number().nullish(),
});
const contactPropertyInput = z.strictObject({
	name: z.string().max(128).optional().describe('Contact property name'),
	value: z.string().max(1000).optional().describe('Contact property value'),
});
const contactPropertyInput2 = z.strictObject({
	name: z.string().max(128).optional().describe('Contact property name'),
	value: z.json().nullable().optional(),
});
const helpCenterSiteLanguageRecord = z.looseObject({
	language: z.string().nullish(),
	is_primary: z.boolean().nullish(),
	name: z.string().nullish(),
	seo_title: z.string().nullish(),
	seo_description: z.string().nullish(),
});
const handoffRouteRecord = z.looseObject({
	mode: z.string().nullish(),
	action_id: z.string().nullish(),
});
const handoffRouteUpdateRequestInput = z.strictObject({
	mode: z
		.enum([
			'route_to_operator',
			'never_route_to_operator',
			'create_ticket',
			'custom_action',
		])
		.describe('What Lyro does when a visitor asks for a human'),
	action_id: z
		.string()
		.min(1)
		.nullable()
		.optional()
		.describe(
			'ID of the handoff action Lyro runs. Required for custom_action, ignored otherwise.',
		),
});

export const tidioEndpointInputSchemas = {
	'contacts.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
		email: z.string().optional().describe('Filter contacts by email address'),
	}),
	'contacts.get': z.strictObject({
		contactId: z.string().min(1).describe('ID of the contact'),
	}),
	'contacts.create': z.strictObject({
		distinct_id: z
			.string()
			.min(1)
			.max(55)
			.describe('ID of the contact in external system'),
		email: z
			.string()
			.nullable()
			.optional()
			.describe('Email address of the contact [RFC822]'),
		phone: z
			.string()
			.max(155)
			.nullable()
			.optional()
			.describe('Phone number of the contact'),
		first_name: z
			.string()
			.max(127)
			.nullable()
			.optional()
			.describe('First name of the contact'),
		last_name: z
			.string()
			.max(127)
			.nullable()
			.optional()
			.describe('Last name of the contact'),
		email_consent: z
			.enum(['subscribed', 'unsubscribed'])
			.nullable()
			.optional()
			.describe(
				'This field indicates if contact agreed to newsletter subscription',
			),
		properties: z.array(contactPropertyInput).optional(),
	}),
	'contacts.update': z.strictObject({
		contactId: z.string().min(1).describe('ID of the contact'),
		email: z
			.string()
			.nullable()
			.optional()
			.describe('Email address of the contact [RFC822]'),
		phone: z
			.string()
			.max(155)
			.nullable()
			.optional()
			.describe('Phone number of the contact'),
		first_name: z
			.string()
			.max(127)
			.nullable()
			.optional()
			.describe('First name of the contact'),
		last_name: z
			.string()
			.max(127)
			.nullable()
			.optional()
			.describe('Last name of the contact'),
		email_consent: z
			.enum(['subscribed', 'unsubscribed'])
			.nullable()
			.optional()
			.describe(
				'This field indicates if contact agreed to newsletter subscription',
			),
		properties: z.array(contactPropertyInput2).optional(),
		distinct_id: z
			.string()
			.min(1)
			.max(55)
			.optional()
			.describe('ID of the contact in external system'),
	}),
	'contacts.remove': z.strictObject({
		contactId: z.string().min(1).describe('ID of the contact'),
	}),
	'contacts.createMany': z.strictObject({
		contacts: z.array(
			z.strictObject({
				distinct_id: z
					.string()
					.min(1)
					.max(55)
					.describe('ID of the contact in external system'),
				email: z
					.string()
					.nullable()
					.optional()
					.describe('Email address of the contact [RFC822]'),
				phone: z
					.string()
					.max(155)
					.nullable()
					.optional()
					.describe('Phone number of the contact'),
				first_name: z
					.string()
					.max(127)
					.nullable()
					.optional()
					.describe('First name of the contact'),
				last_name: z
					.string()
					.max(127)
					.nullable()
					.optional()
					.describe('Last name of the contact'),
				email_consent: z
					.enum(['subscribed', 'unsubscribed'])
					.nullable()
					.optional()
					.describe(
						'This field indicates if contact agreed to newsletter subscription',
					),
				properties: z.array(contactPropertyInput).optional(),
			}),
		),
	}),
	'contacts.updateMany': z.strictObject({
		contacts: z.array(
			z.strictObject({
				id: z.string().min(1).describe('ID of the contact'),
				email: z
					.string()
					.nullable()
					.optional()
					.describe('Email address of the contact [RFC822]'),
				phone: z
					.string()
					.max(155)
					.nullable()
					.optional()
					.describe('Phone number of the contact'),
				first_name: z
					.string()
					.max(127)
					.nullable()
					.optional()
					.describe('First name of the contact'),
				last_name: z
					.string()
					.max(127)
					.nullable()
					.optional()
					.describe('Last name of the contact'),
				email_consent: z
					.enum(['subscribed', 'unsubscribed'])
					.nullable()
					.optional()
					.describe(
						'This field indicates if contact agreed to newsletter subscription',
					),
				properties: z.array(contactPropertyInput2).optional(),
				distinct_id: z
					.string()
					.min(1)
					.max(55)
					.optional()
					.describe('ID of the contact in external system'),
			}),
		),
	}),
	'contacts.listMessages': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
		contactId: z.string().min(1).describe('ID of the contact'),
	}),
	'contacts.sendMessage': z.strictObject({
		contactId: z.string().min(1).describe('ID of the contact'),
		message: z.string().describe('Message text (1–5000 characters).'),
	}),
	'contacts.listViewedPages': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
		contactId: z.string().min(1).describe('ID of the contact'),
	}),
	'contacts.listProperties': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
	}),
	'tickets.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
	}),
	'tickets.get': z.strictObject({ ticketId: id.describe('Ticket ID') }),
	'tickets.create': z.strictObject({
		contact_email: z.string().describe('Email of contact person'),
		subject: z.string().describe('Subject of ticket'),
		message_content: z.string().describe('First ticket message content'),
		assigned_department_id: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'ID of assigned Department. When not provided, then the General department is assigned as default.',
			),
		custom_channel_id: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('ID of custom channel to attach to given ticket.'),
		tag_ids: z
			.array(id)
			.nullable()
			.optional()
			.describe('List of tag IDs to attach to the ticket.'),
		custom_fields: z
			.array(
				z.strictObject({
					id: z.string().min(1).describe('Custom field ID'),
					value: z.string().max(65535).describe('Custom field value'),
				}),
			)
			.nullable()
			.optional()
			.describe('Custom field values to set on the ticket'),
	}),
	'tickets.update': z.strictObject({
		ticketId: id.describe('Ticket ID'),
		status: z
			.enum(['open', 'pending', 'solved'])
			.optional()
			.describe('Ticket status'),
		priority: z
			.enum(['low', 'normal', 'urgent'])
			.optional()
			.describe('Ticket priority'),
		assigned: z
			.strictObject({
				type: z
					.enum(['department', 'operator'])
					.optional()
					.describe('Type of assign'),
				id: z.string().min(1).optional().describe('ID of assigned type'),
			})
			.nullable()
			.optional(),
		custom_fields: z
			.array(
				z.strictObject({
					id: z.string().min(1).describe('Custom field ID'),
					value: z
						.string()
						.max(65535)
						.nullable()
						.describe(
							'Custom field value. Send null to remove the stored value for a field.',
						),
				}),
			)
			.optional()
			.describe(
				'Upserts the specified custom field values using merge semantics. Fields not in the payload are left unchanged. Send value: null to remove the stored value for a field.',
			),
	}),
	'tickets.setTags': z.strictObject({
		ticketId: id.describe('Ticket ID'),
		tag_ids: z
			.array(id)
			.describe(
				"Replaces the ticket's full tag set with the supplied IDs. Empty array removes all tags.",
			),
	}),
	'tickets.reply': z.strictObject({
		ticketId: id.describe('Ticket ID'),
		author_type: z.enum(['contact', 'operator']).describe('Who replied'),
		content: z.string().describe('Message content'),
		operator_id: z.string().min(1).optional().describe('Operator id'),
	}),
	'tickets.addNote': z.strictObject({
		ticketId: id.describe('Ticket ID'),
		content: z.string().describe('Message content'),
		operator_id: z.string().min(1).optional().describe('Operator id'),
	}),
	'tickets.remove': z.strictObject({ ticketId: id.describe('Ticket ID') }),
	'tickets.listTags': z.strictObject({}),
	'tickets.listCustomFields': z.strictObject({}),
	'sites.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
	}),
	'sites.get': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
	}),
	'sites.create': z.strictObject({
		name: z
			.string()
			.max(255)
			.describe('Name of the site in its primary language'),
		language: z.string().describe('Primary language of the site'),
	}),
	'sites.update': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		name: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('New name of the site in its primary language'),
		published: z
			.boolean()
			.optional()
			.describe(
				'true publishes the site, false takes it offline. Read the result from status.',
			),
		allow_indexing: z
			.boolean()
			.optional()
			.describe('Whether search engines may index the site'),
		show_chat_widget: z
			.boolean()
			.optional()
			.describe(
				"Whether to show the Tidio chat widget on the site. The widget's own display settings still apply.",
			),
	}),
	'sites.remove': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
	}),
	'sites.setLanguage': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
		name: z
			.string()
			.min(1)
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Name of the site in this language. Omit it to keep the current name.',
			),
		seo_title: z
			.string()
			.min(1)
			.max(70)
			.nullable()
			.optional()
			.describe(
				'Page title of the home page in this language. Omit it to keep the current one, send null to fall back to the site name.',
			),
		seo_description: z
			.string()
			.min(1)
			.max(300)
			.nullable()
			.optional()
			.describe(
				'Meta description of the home page in this language. Omit it to keep the current one, send null to clear it.',
			),
	}),
	'sites.disableLanguage': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
	}),
	'sites.setPrimaryLanguage': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
	}),
	'articles.list': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
		category_id: z
			.string()
			.min(1)
			.optional()
			.describe('ID of the Help Center category'),
	}),
	'articles.get': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
	}),
	'articles.create': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		language: z
			.string()
			.describe(
				'Language of the first translation. Must be enabled for the site.',
			),
		title: z
			.string()
			.max(255)
			.describe('Title of the article in this language'),
		body_html: z
			.string()
			.max(262144)
			.describe(
				'Body of the article in this language, as HTML. It is sanitized before it is stored.',
			),
		summary: z
			.string()
			.min(1)
			.max(500)
			.nullable()
			.optional()
			.describe('Plain-text summary of the article in this language'),
		category_id: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Category to assign the article to. It must belong to the same site. Omit it to create the article without a category.',
			),
		visibility: z
			.enum(['public', 'internal'])
			.optional()
			.describe(
				'public translations are shown on the Help Center. internal ones are hidden from visitors but can still be used as knowledge by Lyro and Copilot. Defaults to public.',
			),
		used_by: z
			.strictObject({
				lyro: z.boolean().optional(),
				copilot: z.boolean().optional(),
			})
			.optional()
			.describe(
				'Whether Lyro and Copilot use the translation as a knowledge source. An omitted flag is false on a new translation and unchanged on an existing one. Changing a flag requires a site on the full Help Center plan;',
			),
	}),
	'articles.move': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
		category_id: z
			.string()
			.min(1)
			.nullable()
			.describe(
				'Category to move the article to. It must belong to the same site. Null removes the article from its category.',
			),
	}),
	'articles.remove': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
	}),
	'articles.addTranslation': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
		language: z
			.string()
			.describe(
				'Language of the new translation. Must be enabled for the site.',
			),
		title: z
			.string()
			.max(255)
			.describe('Title of the article in this language'),
		body_html: z
			.string()
			.max(262144)
			.describe(
				'Body of the article in this language, as HTML. It is sanitized before it is stored.',
			),
		summary: z
			.string()
			.min(1)
			.max(500)
			.nullable()
			.optional()
			.describe('Plain-text summary of the article in this language'),
		visibility: z
			.enum(['public', 'internal'])
			.optional()
			.describe(
				'public translations are shown on the Help Center. internal ones are hidden from visitors but can still be used as knowledge by Lyro and Copilot. Defaults to public.',
			),
		used_by: z
			.strictObject({
				lyro: z.boolean().optional(),
				copilot: z.boolean().optional(),
			})
			.optional()
			.describe(
				'Whether Lyro and Copilot use the translation as a knowledge source. An omitted flag is false on a new translation and unchanged on an existing one. Changing a flag requires a site on the full Help Center plan;',
			),
	}),
	'articles.updateTranslation': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
		title: z.string().min(1).max(255).optional().describe('New title'),
		body_html: z
			.string()
			.min(1)
			.max(262144)
			.optional()
			.describe('New body, as HTML. It is sanitized before it is stored.'),
		summary: z
			.string()
			.min(1)
			.max(500)
			.nullable()
			.optional()
			.describe('New plain-text summary. Send null to clear it.'),
		visibility: z
			.enum(['public', 'internal'])
			.optional()
			.describe(
				'public translations are shown on the Help Center. internal ones are hidden from visitors but can still be used as knowledge by Lyro and Copilot.',
			),
		published: z
			.boolean()
			.optional()
			.describe(
				'true publishes the draft, false takes the translation offline.',
			),
		used_by: z
			.strictObject({
				lyro: z.boolean().optional(),
				copilot: z.boolean().optional(),
			})
			.optional()
			.describe(
				'Whether Lyro and Copilot use the translation as a knowledge source. An omitted flag is false on a new translation and unchanged on an existing one. Changing a flag requires a site on the full Help Center plan;',
			),
	}),
	'articles.saveDraft': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
		title: z.string().min(1).max(255).optional().describe('New title'),
		body_html: z
			.string()
			.min(1)
			.max(262144)
			.optional()
			.describe('New body, as HTML. It is sanitized before it is stored.'),
		summary: z
			.string()
			.min(1)
			.max(500)
			.nullable()
			.optional()
			.describe('New plain-text summary. Send null to clear it.'),
	}),
	'articles.removeTranslation': z.strictObject({
		articleId: z.string().min(1).describe('ID of the Help Center article'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
	}),
	'categories.list': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
	}),
	'categories.create': z.strictObject({
		siteId: z.string().min(1).describe('ID of the Help Center site'),
		language: z
			.string()
			.describe(
				'Language of the first translation. Must be enabled for the site.',
			),
		name: z.string().max(255).describe('Name of the category in this language'),
		description: z
			.string()
			.max(1024)
			.nullable()
			.optional()
			.describe('Description of the category in this language'),
		icon: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Icon of the category: the URL of an image, or the name of a built-in icon',
			),
		parent_id: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Category to create this category under. It must belong to the same site. Omit it, or send null, to create a top-level category.',
			),
		position: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'0-based index of the category among its siblings, the categories with the same parent_id. A position past the end places it last. Omit it to place the category last.',
			),
	}),
	'categories.move': z.strictObject({
		categoryId: z.string().min(1).describe('ID of the Help Center category'),
		parent_id: z
			.string()
			.min(1)
			.nullable()
			.describe(
				'Category to move this category under. It must belong to the same site. Send null to move the category to the top level.',
			),
		position: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'0-based index of the category among its new siblings, the categories with the same parent_id. A position past the end places it last. Omit it to place the category last.',
			),
	}),
	'categories.setTranslation': z.strictObject({
		categoryId: z.string().min(1).describe('ID of the Help Center category'),
		language: z
			.string()
			.describe('Language code, for example en, pl or es-419'),
		name: z.string().max(255).describe('Name of the category in this language'),
		description: z
			.string()
			.max(1024)
			.nullable()
			.optional()
			.describe(
				'Description of the category in this language. Omit it or send null to clear it.',
			),
	}),
	'categories.remove': z.strictObject({
		categoryId: z.string().min(1).describe('ID of the Help Center category'),
		replacement_category_id: z
			.string()
			.min(1)
			.optional()
			.describe('ID of the Help Center category'),
	}),
	'lyro.listAudiences': z.strictObject({}),
	'lyro.listDataSources': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
		kind: z
			.array(z.enum(['qa', 'folder']))
			.optional()
			.describe(
				'Filter by data source kind. Multiple values can be provided as a comma-separated list (e.g. kind=qa,folder). Use qa for individual question-answer pairs, folder for top-level containers (e.g. websites).',
			),
		parent_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Filter by parent data source ID (UUID). Returns only direct children of the given folder.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Sort order by updated_at. Defaults to desc.'),
	}),
	'lyro.createAnswer': z.strictObject({
		title: z.string().max(500).describe('Title of the QA data source'),
		content: z.string().describe('Content of the QA data source'),
	}),
	'lyro.updateAnswer': z.strictObject({
		id: z.string().min(1).describe('UUID of the QA data source to update.'),
		title: z.string().max(500).describe('Title of the QA data source'),
		content: z.string().describe('Content of the QA data source'),
	}),
	'lyro.saveWebsite': z.strictObject({
		url: z
			.string()
			.max(1024)
			.describe('Unique URL identifier for the data source'),
		content: z.string().describe('HTML content of the data source'),
		title: z.string().max(512).describe('Title of the data source'),
	}),
	'lyro.scrapeWebsite': z.strictObject({
		url: z.string().max(1024).describe('URL of the website to scrape'),
	}),
	'lyro.listGuidances': z.strictObject({}),
	'lyro.getGuidance': z.strictObject({
		id: z.string().min(1).describe('UUID of the guidance.'),
	}),
	'lyro.createGuidance': z.strictObject({
		type: z
			.enum(['communication', 'handoff', 'other'])
			.describe(
				'What the guidance is about: how Lyro communicates, when it hands a conversation over to an operator, or anything else',
			),
		name: z.string().max(100).describe('Name of the guidance'),
		prompt: z.string().max(2500).describe('The instruction Lyro follows'),
		enabled: z.boolean().describe('Whether Lyro uses the guidance'),
		audience_ids: z
			.array(z.string().min(1))
			.optional()
			.describe('IDs of the audiences the guidance applies to'),
	}),
	'lyro.updateGuidance': z.strictObject({
		id: z.string().min(1).describe('UUID of the guidance to update.'),
		name: z.string().max(100).describe('Name of the guidance'),
		prompt: z.string().max(2500).describe('The instruction Lyro follows'),
		enabled: z.boolean().describe('Whether Lyro uses the guidance'),
		audience_ids: z
			.array(z.string().min(1))
			.optional()
			.describe('IDs of the audiences the guidance applies to'),
	}),
	'lyro.removeGuidance': z.strictObject({
		id: z.string().min(1).describe('UUID of the guidance to delete.'),
	}),
	'lyro.getGuidanceSettings': z.strictObject({}),
	'lyro.updateGuidanceSettings': z.strictObject({
		use_emojis: z
			.boolean()
			.optional()
			.describe('Whether Lyro may use emojis in its answers'),
	}),
	'lyro.getTone': z.strictObject({}),
	'lyro.updateTone': z.strictObject({
		template: z
			.enum(['neutral', 'friendly', 'formal'])
			.optional()
			.describe('A built-in tone'),
		custom_prompt: z
			.string()
			.optional()
			.describe('Your own description of the tone'),
	}),
	'lyro.getHandoff': z.strictObject({}),
	'lyro.updateHandoff': z.strictObject({
		online: handoffRouteUpdateRequestInput,
		offline: handoffRouteUpdateRequestInput,
		departments_enabled: z
			.boolean()
			.describe(
				'Whether Lyro picks the department to transfer the conversation to',
			),
	}),
	'lyro.listHandoffActions': z.strictObject({}),
	'lyro.getHandoffMessages': z.strictObject({}),
	'lyro.updateHandoffMessages': z.strictObject({
		transfer_online: z.string().min(1).max(256).nullable(),
		transfer_offline: z.string().min(1).max(256).nullable(),
		no_transfer: z.string().min(1).max(256).nullable(),
		create_ticket_online: z.string().min(1).max(256).nullable(),
		create_ticket_offline: z.string().min(1).max(256).nullable(),
	}),
	'lyro.listExcludedAudiences': z.strictObject({}),
	'lyro.updateExcludedAudiences': z.strictObject({
		audience_ids: z.array(z.string().min(1)),
	}),
	'lyro.draftTicketAnswer': z.strictObject({
		ticket_id: z.string().min(1).describe('ID of the ticket'),
		subject: z.string().describe('Subject of the ticket'),
		contact_email: z.string().describe('Email of the contact person'),
		contact_name: z.string().describe('Name of the contact person'),
		recipient_email: z.string().describe('Email of the recipient'),
		messages: z.array(
			z.strictObject({
				created_at: z.string().describe('Creation date of the message'),
				message_id: z.string().min(1).describe('ID of the message'),
				author_type: z
					.literal('contact')
					.describe('Currently only contact messages are supported'),
				message_type: z
					.literal('public')
					.describe('Currently only public messages are supported'),
				attachments: z.array(z.string()).optional(),
				message_content: z.string().describe('Message content'),
			}),
		),
	}),
	'products.saveMany': z.strictObject({
		products: z.array(
			z.strictObject({
				id: id.describe('Unique identifier for the product.'),
				url: z.string().max(512).describe('Product direct url.'),
				image_url: z.string().optional().describe('Product default image url.'),
				title: z.string().max(512).describe('Title of the product.'),
				description: z.string().describe('Product description.'),
				default_currency: z
					.string()
					.describe('Default currency code for the product.'),
				vendor: z
					.string()
					.max(255)
					.optional()
					.describe('Brand or supplier of the product.'),
				product_type: z
					.string()
					.max(255)
					.optional()
					.describe('Category or type of product.'),
				status: z
					.enum(['visible', 'hidden'])
					.describe(
						'Determines if product should be recommended by lyro or not.',
					),
				price: z
					.union([z.number().min(0), z.string().regex(/^\d+(\.\d+)?$/)])
					.nullable()
					.describe(
						'Price as a number or as text such as 10.00. Null means no price.',
					),
				sku: z
					.string()
					.max(255)
					.optional()
					.describe('Stock Keeping Unit identifier.'),
				barcode: z
					.string()
					.max(255)
					.optional()
					.describe('Barcode of the product.'),
				features: z
					.record(
						z.string(),
						z.union([z.string().max(255), z.number(), z.boolean()]),
					)
					.describe(
						'Key-value dictionary for product features and configurable options.',
					),
				updated_at: z
					.string()
					.describe('Last update timestamp in ISO 8601 format'),
			}),
		),
	}),
	'products.remove': z.strictObject({
		productId: id.describe('ID of the product'),
	}),
	'team.listOperators': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.cursor from the previous page'),
	}),
	'team.listDepartments': z.strictObject({}),
	'project.get': z.strictObject({}),
	'analytics.listAgents': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the agent.'),
		agent_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Agent name displayed in the Tidio panel.'),
		agent_email: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Email address of the agent.'),
		ind_agent_activated: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Indicator if the agent is activated.'),
		agent_role: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Role of the agent.'),
		agent_deleted_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Datetime of agent deletion.'),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listAgentStatistics': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Technical field used as primary key of the model. Composed from project_id, agent_id and period_date.',
			),
		agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique agent identifier.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		cnt_replied_live_conversations: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of customer conversations the agent replied to on the given date.',
			),
		avg_live_conversation_first_response_time_sec: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"The average time (in seconds) needed for the agent to respond to the first customer's message in a new live conversation started on the given date.",
			),
		avg_live_conversation_duration_sec: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The average duration (in seconds) of all live conversations started on the given date and replied to by the agent.',
			),
		avg_live_conversation_satisfaction_rate: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average customer satisfaction score given to the live conversations started on the given date and replied to by the agent.',
			),
		cnt_live_conversations_rated: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of rated live conversations started on the given date and replied to by the agent.',
			),
		cnt_replied_tickets: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of tickets the agent publicly replied to on the given date.',
			),
		avg_ticket_first_response_time_sec: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The average first response time (in seconds) of tickets created on the given date, for which the agent sent the first response.',
			),
		avg_ticket_satisfaction_rate: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average customer satisfaction score of tickets created on the given date in which the agent was involved.',
			),
		cnt_tickets_rated: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of rated tickets created on the given date in which the agent was involved.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listAgentThreads': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		thread_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the conversation thread.'),
		thread_started_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp indicating when the thread started.'),
		thread_ended_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp indicating when the thread ended.'),
		conversation_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the conversation.'),
		visitor_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the visitor.'),
		thread_first_message_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Identifier of the first message of agent thread.'),
		thread_last_message_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Identifier of the last message of agent thread.'),
		ind_missed_thread: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Indicator of whether the thread was missed by agents (not replied to).',
			),
		ind_agent_thread_taken_over_by_flow: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Indicator of threads that were initially available to be picked up by agents but didn't receive any response and were eventually taken over by a Flow. As such, they disappeared from the Unassigned section.",
			),
		thread_first_response_time_seconds: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The time (in seconds) taken for the first agent response in the thread.',
			),
		thread_duration_seconds: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The time (in seconds) from first to last message. Is calculated only when a thread contains both agent and visitor messages.',
			),
		thread_first_response_agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'The identifier of the agent who made the first response in the thread.',
			),
		thread_intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The identified intent of the conversation thread.'),
		initial_message_actor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Determines the actor responsible for sending the first message, including flows, Lyro AI agent, Lyro Task, agent and visitor.',
			),
		initial_message_channel: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Determines the channel of the first message.'),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listAgentThreadIntents': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		thread_intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Identified intent of the thread.'),
		cnt_threads_with_intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Number of threads with the given intent.'),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listFlowStatistics': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		flow_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique flow identifier.'),
		flow_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Name of the flow.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		cnt_flow_triggers: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of times the flow was triggered on the given date.',
			),
		cnt_flow_interactions_with_visitor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of interactions between the flow and visitors on the given date.',
			),
		cnt_flow_executed_action: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of times the flow was executed on the given date.',
			),
		cnt_unique_visitor_flow_triggers: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of unique visitors for whom a flow was triggered on the given date.',
			),
		cnt_unique_visitor_flow_interactions_with_visitor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of unique visitors that interacted with the flow on the given date',
			),
		cnt_unique_visitor_flow_executed_action: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of unique visitors for whom a flow was executed on the given date.',
			),
		cnt_flow_aborted_action: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of times the flow execution was aborted on the given date.',
			),
		cnt_helpfulness_showed: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of times the helpfulness prompt was shown on the given date.',
			),
		cnt_helpfulness_clicked: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Total number of times the helpfulness prompt was clicked ('helpful' or 'not helpful') on the given date.",
			),
		cnt_helpful_selected: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Total number of times a visitor assessed the conversation as 'helpful' on the given date.",
			),
		cnt_not_helpful_selected: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Total number of times a visitor assessed the conversation 'not helpful' was selected on the given date.",
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listChatMessages': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		visitor_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the visitor.'),
		thread_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the conversation thread.'),
		message_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the message.'),
		time_sent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp when the message was sent.'),
		channel: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The communication channel through which the message was sent.',
			),
		actor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Determines the actor responsible for sending the message, including flows, Lyro AI agent, Lyro Simple/Smart Action, Lyro Proactive Role, Lyro Procedure, agent and visitor.',
			),
		internal_actor_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Identifier for the internal actor (agent or flow), null for Lyro and Lyro Smart Action messages.',
			),
		message_content: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The content of the message sent.'),
		conversation_link: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('URL link to the conversation in the Tidio panel.'),
		visitor_message_sent_from_url: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'URL link to the page from which visitor sent the message. The URL may not always be available.',
			),
		lyro_smart_action_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Identifier of Lyro Smart Action. Applies to messages where the actor is Lyro Smart Action or Procedure (as Smart Actions can be executed as part of Procedures).',
			),
		lyro_smart_action_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Name of Lyro Smart Action. Applies to messages where the actor is Lyro Smart Action or Procedure (as Smart Actions can be executed as part of Procedures).',
			),
		lyro_proactive_role_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Identifier of Lyro Proactive Role. Applies to messages where the actor is Lyro Proactive Role.',
			),
		lyro_proactive_role_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Name of Lyro Proactive Role. Applies to messages where the actor is Lyro Proactive Role.',
			),
		lyro_procedure_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Identifier of Lyro Procedure. Applies to messages where the actor is Lyro Procedure.',
			),
		lyro_procedure_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Name of Lyro Procedure. Applies to messages where the actor is Lyro Procedure.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listChatRatings': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		thread_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the conversation thread.'),
		visitor_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the visitor.'),
		rating_type: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Type of rating, either 'agent' for human agents or 'Lyro AI Agent'.",
			),
		rate_created_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp when the rating was created.'),
		thread_ended_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp indicating when the thread ended.'),
		thread_rate: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Customer satisfaction score given to the thread.'),
		thread_rate_comment: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Optional comment left by the customer regarding the thread.'),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listLyroDataSources': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		data_source_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('A unique identifier for each Data Source.'),
		question: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The content of the data source question.'),
		answer: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The content of the data source answer.'),
		created_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Date and time when the data source was created.'),
		updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Last updated timestamp of the data source.'),
		used_by_lyro: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Indicates whether the data source is used by Lyro AI Agent.'),
		used_by_copilot: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Indicates whether the data source is used by Copilot.'),
		origin: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Data source origin.'),
		source_url: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The URL of the website source, if applicable.'),
		usage_count: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of times the data source was used by Lyro AI Agent to generate an answer.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listLyroIntents': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Identified intent of the visitor message.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		cnt_messages_with_intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Count of visitor messages with a given intent.'),
		cnt_threads_with_first_message_intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Count of Lyro AI Agent threads with first visitor messages with a given intent.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listLyroSuggestions': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		question: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Question content of suggestion.'),
		answer: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Suggested answer. Available only for inbox suggestions.'),
		intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The identified intent of the suggestion.'),
		occurrences: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of times this question or similar variants have been asked.',
			),
		last_asked: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Timestamp representing the most recent time this question (or a similar variant) was asked.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listLyroThreads': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		thread_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier of the Lyro AI Agent thread.'),
		thread_started_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp when the Lyro AI Agent thread started.'),
		thread_ended_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp when the Lyro AI Agent thread ended.'),
		conversation_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Identifier of the conversation associated with the Lyro AI Agent thread.',
			),
		visitor_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Identifier of the visitor who participated in the conversation.',
			),
		first_message_intent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Intent of the first message in the thread.'),
		initial_message_channel: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Determines the channel on which the first thread message was sent.',
			),
		ind_thread_transferred_to_agent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Indicator of whether the thread was transferred to a human agent.',
			),
		thread_resolution: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Resolution status or outcome of the Lyro AI Agent thread (resolved/unresolved).',
			),
		thread_first_message_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Identifier of the first message of Lyro AI Agent thread.'),
		thread_last_message_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Identifier of the last message of Lyro AI Agent thread.'),
		ind_thread_initiated_by_lyro_proactive_role: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Indicator of whether the thread was initiated by Lyro Proactive Role.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listProductRecommendations': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		product_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique product identifier.'),
		product_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Latest known name of the product, as recommended by Lyro AI Agent. Null if the product never appeared in a Lyro answer.',
			),
		cnt_product_answers: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of Lyro AI Agent answers including the product on the given date.',
			),
		cnt_product_card_answers: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of Lyro AI Agent answers including the product as a product card on the given date.',
			),
		cnt_product_card_clicked: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of clicks on the product card recommended by Lyro AI Agent on the given date.',
			),
		cnt_product_recommendation_orders: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of orders containing the product recommended by Lyro AI Agent on the given date.',
			),
		sum_product_recommendation_sales_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total value (USD) of orders containing the product recommended by Lyro AI Agent on the given date.',
			),
		avg_product_recommendation_sales_assisted_order_value_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average value (USD) of an order containing the product recommended by Lyro AI Agent on the given date. Null if there were no orders.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listProjectStatistics': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		cnt_flow_triggers: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Number of flow triggers on the given date.'),
		cnt_flow_interactions_with_visitor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of interactions between flows and visitors on the given date.',
			),
		cnt_flow_executed_action: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of flow executions on the given date.'),
		cnt_unique_visitor_flow_triggers: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of unique visitors for whom a flow was triggered on the given date.',
			),
		cnt_unique_visitor_flow_interactions_with_visitor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of unique visitors that interacted with a flow on the given date',
			),
		cnt_unique_visitor_flow_executed_action: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of unique visitors with a flow execution on the given date.',
			),
		cnt_codes_sent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of coupon codes sent by flows on the given date.',
			),
		cnt_codes_used: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of coupon codes used on the given date.'),
		cnt_messages_lyro_answered: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The count of messages from Lyro AI Agent classified as answered.',
			),
		cnt_messages_lyro_unanswered: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The count of messages from Lyro AI Agent classified as unanswered.',
			),
		cnt_messages_lyro: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The total count of messages from Lyro AI Agent (cnt_messages_lyro_answered + cnt_messages_lyro_unanswered).',
			),
		cnt_threads_lyro_resolved: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The count of threads resolved by Lyro AI Agent. A thread is considered resolved when it was closed within 15 minutes since the last message, the last message was classified as answered, and there was no transfer to a human agent.',
			),
		cnt_threads_lyro_unresolved: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The count of threads unresolved by Lyro AI Agent. A thread is considered unresolved when it was closed within 15 minutes since the last message and either the last message was not classified as answered or there was a transfer to a human…',
			),
		cnt_threads_lyro: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'The total count of threads handled by Lyro AI Agent (cnt_threads_lyro_resolved + cnt_threads_lyro_unresolved).',
			),
		cnt_transfers_to_agent_from_lyro: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The count of transfers from Lyro AI Agent to an agent.'),
		cnt_new_tickets: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of new tickets on the given date (tickets whose first message from the contact was sent on that date).',
			),
		cnt_replied_agent_tickets: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of tickets that received at least one public reply from an agent on the given date.',
			),
		cnt_solved_agent_tickets: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of tickets solved by an agent on the given date.',
			),
		cnt_new_agent_threads: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The total number of agent threads on a given date.'),
		cnt_replied_agent_threads: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of agent threads on the given date where the visitor received a reply from a human agent or the conversation was started by an agent.',
			),
		cnt_missed_agent_threads: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of agent threads on the given date where an agent did not reply within 3 hours of the visitor’s first message.',
			),
		cnt_agent_threads_taken_over_by_flow: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"The number of agent threads on the given date that were initially available to be picked up by agents but didn't receive any response and were eventually taken over by a Flow. As such, they disappeared from the Unassigned section.",
			),
		avg_first_response_time_sec: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average time (expressed in seconds) needed from agent to respond to the first message in a new thread on a given date. Is calculated only when a thread contains both agent and visitor message.',
			),
		avg_agent_thread_duration_sec: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average time (expressed in seconds) from first to last message in the threads started on a given date. Is calculated only when a thread contains both agent and visitor messages.',
			),
		cnt_leads_from_agent_threads: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from agent threads on a given date.',
			),
		cnt_leads_from_flows: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads acquired through lead generation flows on the given date.',
			),
		cnt_leads_from_prechat_survey: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from pre-chat survey on a given date.',
			),
		cnt_leads_from_whatsapp: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from whatsapp threads on a given date.',
			),
		cnt_leads_from_instagram: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from instagram threads on a given date.',
			),
		cnt_leads_from_messenger: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of contacts leads from messenger threads on a given date.',
			),
		cnt_leads_from_tickets: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of leads created from tickets on a given date.'),
		cnt_leads_from_import_csv: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from an imported csv file on a given date.',
			),
		cnt_leads_from_person_details: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from person details on a given date.',
			),
		cnt_leads_from_open_api: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of leads created from Open API integration on a given date.',
			),
		cnt_leads_from_import_shopify: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of leads imported from Shopify on a given date.'),
		cnt_leads_from_emails: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of leads created from emails on a given date.'),
		cnt_leads_from_review: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of leads created from review on a given date.'),
		cnt_leads_from_shopify_abandoned_cart: z
			.union([z.string(), z.array(z.string())])
			.optional(),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listAssistedSales': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		sum_sales_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total value (USD) of all assisted orders paid on the given date.',
			),
		cnt_orders_assisted: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Total number of assisted orders paid on the given date.'),
		avg_order_value_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average value (USD) of an assisted order paid on the given date.',
			),
		sum_sales_flows_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total value (USD) of orders assisted by Flows paid on the given date.',
			),
		cnt_orders_flows_assisted: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Number of orders assisted by Flows paid on the given date.'),
		avg_order_value_flows_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average value (USD) of an order assisted by Flows paid on the given date.',
			),
		sum_sales_ai_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total value (USD) of orders assisted by Lyro AI Agent paid on the given date.',
			),
		cnt_orders_ai_assisted: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of orders assisted by Lyro AI Agent paid on the given date.',
			),
		avg_order_value_ai_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average value (USD) of an order assisted by Lyro AI Agent paid on the given date.',
			),
		sum_sales_human_agent_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total value (USD) of orders assisted by human agents paid on the given date.',
			),
		cnt_orders_human_agent_assisted: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Number of orders assisted by human agents paid on the given date.',
			),
		avg_order_value_human_agent_assisted_usd: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Average value (USD) of an order assisted by a human agent paid on the given date.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listSmartActions': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		smart_action_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique smart action identifier.'),
		smart_action_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Name of the smart action.'),
		period_date: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('The date corresponding to the information in the row.'),
		cnt_executed: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of times the action was executed on the given date.',
			),
		cnt_successful: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Total number of action executions that completed without errors.',
			),
		cnt_in_progress: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Total number of action executions that are not completed yet, as they're in progress or awaiting confirmation.",
			),
		success_rate: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Share of action executions completed successfully, calcuolated as cnt_successful/cnt_executed.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listTickets': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		ticket_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the ticket.'),
		ticket_link: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('URL link to the ticket in the Tidio panel.'),
		subject: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Subject of the ticket.'),
		contact_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the contact.'),
		priority: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Priority of the ticket.'),
		status: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Status of the ticket.'),
		assigned_agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Unique identifier of the agent assigned to the ticket. Important: once the ticket is being marked as solved the assignment is being reset to null, that’s why for reporting purposes we recommend using last_involved_operator_id column.',
			),
		last_involved_agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Unique identifier of the agent that sent last message in the ticket.',
			),
		assigned_department_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier of the department assigned to the ticket.'),
		assigned_department_name: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Name of the department assigned to the ticket.'),
		created_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp indicating when the ticket was created.'),
		source: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Source where the ticket was created.'),
		tags: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('List of tags assigned to the ticket.'),
		solved_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Timestamp indicating when the last message in the ticket was sent, if the ticket has status 'solved'.",
			),
		solved_by_agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				"Unique identifier of the agent who most recently changed the ticket status to 'solved'.",
			),
		ind_ai_assistant_involved: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Indicator of whether a ticket has been routed to a Lyro AI agent to attempt to generate a response to a question from the ticket.',
			),
		ind_has_ai_assistant_actor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Indicator of whether Lyro AI Agent generated a response to a question from the ticket.',
			),
		ticket_custom_fields: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('List of custom fields assigned to the ticket.'),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listTicketMessages': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		ticket_message_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for each ticket message.'),
		contact_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the contact.'),
		ticket_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the ticket.'),
		time_sent: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp when the message was sent.'),
		message_type: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Type of the ticket message. Possible values: internal, public.',
			),
		message_content: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Content of the ticket message.'),
		actor: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Actor who sent the message. Possible values: 'Lyro AI Agent', 'visitor', 'worfklow' or 'agent'.",
			),
		agent_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe(
				'Internal identifier for the agent handling the message. NULL if generated by AI or visitor.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listTicketRatings': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		ticket_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the ticket.'),
		contact_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the contact.'),
		ticket_created_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp indicating when the ticket was created.'),
		rating_type: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				"Type of rating, either 'agent' for human agents or 'Lyro AI Agent'.",
			),
		rate_created_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Timestamp when the rating was created.'),
		ticket_rate: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Customer satisfaction score given to the ticket.'),
		ticket_rate_comment: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Optional comment left by the customer regarding the ticket.'),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
	'analytics.listVisitors': z.strictObject({
		_unique_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Technical field used as primary key of the model.'),
		visitor_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the visitor.'),
		contact_id: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.optional()
			.describe('Unique identifier for the contact.'),
		created_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Timestamp indicating when the visitor appeared for the first time.',
			),
		visitor_notes: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Json containing all the notes added by operators to the conversation with a given visitor.',
			),
		properties: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe(
				'Json containing all the information about the visitor or the contact, e.g. first name, last name country, email. Includes also custom contact properties associated with the visitor or the contact.',
			),
		_updated_at: z
			.union([z.string(), z.array(z.string())])
			.optional()
			.describe('Technical timestamp (UTC, NTZ)'),
		select: z
			.string()
			.optional()
			.describe('Columns to return, separated by commas'),
		order: z
			.string()
			.optional()
			.describe('Sorting, for example period_date.desc'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Rows to skip. Use it with order.'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe(
				'Most rows to return. Keep it at 1000 or less, or the query can time out.',
			),
		or: z
			.string()
			.optional()
			.describe(
				'A group of filters where one is enough, for example (status.eq.open,status.eq.pending)',
			),
	}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const tidioEndpointOutputSchemas = {
	'contacts.list': z.looseObject({
		contacts: z.array(contactResponseRecord),
		meta: metaRecord.nullish(),
	}),
	'contacts.get': z.looseObject({
		id: z.string().nullish(),
		distinct_id: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		language: z.string().nullish(),
		country: z.string().nullish(),
		city: z.string().nullish(),
		messenger_id: z.string().nullish(),
		instagram_id: z.string().nullish(),
		created_at: z.string().nullish(),
		email_consent: z.string().nullish(),
		properties: z.array(contactPropertyRecord),
	}),
	'contacts.create': z.looseObject({ id: z.string().nullish() }),
	'contacts.update': z.null().nullable(),
	'contacts.remove': z.null().nullable(),
	'contacts.createMany': z.looseObject({
		contacts: z.array(contactResponseRecord),
	}),
	'contacts.updateMany': z.null().nullable(),
	'contacts.listMessages': z.looseObject({
		messages: z.array(
			z.looseObject({
				id: z.string().nullish(),
				author_type: z.string().nullish(),
				author_id: z.string().nullish(),
				message: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		conversation_url: z.string().nullish(),
		meta: metaRecord.nullish(),
	}),
	'contacts.sendMessage': z.looseObject({ status: z.string().nullish() }),
	'contacts.listViewedPages': z.looseObject({
		viewed_pages: z.array(
			z.looseObject({
				url: z.string().nullish(),
				viewed_at: z.string().nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'contacts.listProperties': z.looseObject({
		properties: z.array(
			z.looseObject({
				name: z.string().nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'tickets.list': z.looseObject({
		tickets: z.array(
			z.looseObject({
				id: z.number().nullish(),
				link: z.string().nullish(),
				subject: z.string().nullish(),
				contact_id: z.string().nullish(),
				contact_email: z.string().nullish(),
				priority: z.string().nullish(),
				status: z.string().nullish(),
				assigned_operator_id: z.string().nullish(),
				assigned_department_id: z.string().nullish(),
				custom_channel_id: z.string().nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'tickets.get': z.looseObject({
		id: z.number().nullish(),
		link: z.string().nullish(),
		subject: z.string().nullish(),
		contact_id: z.string().nullish(),
		contact_email: z.string().nullish(),
		priority: z.string().nullish(),
		status: z.string().nullish(),
		assigned_operator_id: z.string().nullish(),
		assigned_department_id: z.string().nullish(),
		custom_channel_id: z.string().nullish(),
		messages: z.array(
			z.looseObject({
				message_id: z.string().nullish(),
				created_at: z.string().nullish(),
				author_type: z.string().nullish(),
				author_id: z.string().nullish(),
				message_type: z.string().nullish(),
				attachments: z.array(z.string()).nullish(),
			}),
		),
	}),
	'tickets.create': z.looseObject({ id: z.number().nullish() }),
	'tickets.update': z.null().nullable(),
	'tickets.setTags': z.null().nullable(),
	'tickets.reply': z.looseObject({ id: z.string().nullish() }),
	'tickets.addNote': z.looseObject({ id: z.string().nullish() }),
	'tickets.remove': z.null().nullable(),
	'tickets.listTags': z.array(
		z.looseObject({ id: z.number().nullish(), name: z.string().nullish() }),
	),
	'tickets.listCustomFields': z.array(
		z.union([
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				is_required: z.boolean().nullish(),
			}),
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				is_required: z.boolean().nullish(),
				is_dynamic: z.boolean().nullish(),
				values: z.array(z.string()).nullish(),
			}),
		]),
	),
	'sites.list': z.looseObject({
		sites: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				subdomain: z.string().nullish(),
				domain: z.string().nullish(),
				status: z.string().nullish(),
				plan: z.string().nullish(),
				languages: z.array(helpCenterSiteLanguageRecord).nullish(),
				allow_indexing: z.boolean().nullish(),
				show_chat_widget: z.boolean().nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'sites.get': z.looseObject({
		id: z.string().nullish(),
		name: z.string().nullish(),
		subdomain: z.string().nullish(),
		domain: z.string().nullish(),
		status: z.string().nullish(),
		plan: z.string().nullish(),
		languages: z.array(helpCenterSiteLanguageRecord),
		allow_indexing: z.boolean().nullish(),
		show_chat_widget: z.boolean().nullish(),
	}),
	'sites.create': z.looseObject({ id: z.string().nullish() }),
	'sites.update': z.null().nullable(),
	'sites.remove': z.null().nullable(),
	'sites.setLanguage': z.null().nullable(),
	'sites.disableLanguage': z.null().nullable(),
	'sites.setPrimaryLanguage': z.null().nullable(),
	'articles.list': z.looseObject({
		articles: z.array(
			z.looseObject({
				id: z.string().nullish(),
				site_id: z.string().nullish(),
				category_id: z.string().nullish(),
				position: z.number().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				translations: z
					.array(
						z.looseObject({
							language: z.string().nullish(),
							status: z.string().nullish(),
							visibility: z.string().nullish(),
							used_by: z
								.looseObject({
									lyro: z.boolean().nullish(),
									copilot: z.boolean().nullish(),
								})
								.nullish(),
							title: z.string().nullish(),
							summary: z.string().nullish(),
							slug: z.string().nullish(),
							published_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							draft: z
								.looseObject({
									title: z.string().nullish(),
									summary: z.string().nullish(),
									slug: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'articles.get': z.looseObject({
		id: z.string().nullish(),
		site_id: z.string().nullish(),
		category_id: z.string().nullish(),
		position: z.number().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		translations: z.array(
			z.looseObject({
				language: z.string().nullish(),
				status: z.string().nullish(),
				visibility: z.string().nullish(),
				used_by: z
					.looseObject({
						lyro: z.boolean().nullish(),
						copilot: z.boolean().nullish(),
					})
					.nullish(),
				title: z.string().nullish(),
				summary: z.string().nullish(),
				slug: z.string().nullish(),
				published_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				draft: z
					.looseObject({
						title: z.string().nullish(),
						summary: z.string().nullish(),
						slug: z.string().nullish(),
						body_html: z.string().nullish(),
					})
					.nullish(),
				body_html: z.string().nullish(),
			}),
		),
	}),
	'articles.create': z.looseObject({ id: z.string().nullish() }),
	'articles.move': z.null().nullable(),
	'articles.remove': z.null().nullable(),
	'articles.addTranslation': z.null().nullable(),
	'articles.updateTranslation': z.null().nullable(),
	'articles.saveDraft': z.null().nullable(),
	'articles.removeTranslation': z.null().nullable(),
	'categories.list': z.looseObject({
		categories: z.array(
			z.looseObject({
				id: z.string().nullish(),
				site_id: z.string().nullish(),
				parent_id: z.string().nullish(),
				icon: z.string().nullish(),
				position: z.number().nullish(),
				translations: z
					.array(
						z.looseObject({
							language: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							slug: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'categories.create': z.looseObject({ id: z.string().nullish() }),
	'categories.move': z.null().nullable(),
	'categories.setTranslation': z.null().nullable(),
	'categories.remove': z.null().nullable(),
	'lyro.listAudiences': z.looseObject({
		audiences: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
	}),
	'lyro.listDataSources': z.looseObject({
		data_sources: z.array(
			z.looseObject({
				id: z.string().nullish(),
				parent_id: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				kind: z.string().nullish(),
				origin: z.string().nullish(),
				status: z.string().nullish(),
				used_by_lyro: z.boolean().nullish(),
				used_by_copilot: z.boolean().nullish(),
				sync_status: z.string().nullish(),
				source_url: z.string().nullish(),
				content: z.string().nullish(),
				skip_auto_sync: z.boolean().nullish(),
				manual_sync_available_at: z.string().nullish(),
				next_auto_sync_at: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'lyro.createAnswer': z.looseObject({ id: z.string().nullish() }),
	'lyro.updateAnswer': z.looseObject({ id: z.string().nullish() }),
	'lyro.saveWebsite': z.looseObject({ id: z.string().nullish() }),
	'lyro.scrapeWebsite': z.looseObject({ id: z.string().nullish() }),
	'lyro.listGuidances': z.looseObject({
		guidances: z.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				prompt: z.string().nullish(),
				enabled: z.boolean().nullish(),
				audience_ids: z.array(z.string()).nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
	}),
	'lyro.getGuidance': z.looseObject({
		id: z.string().nullish(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		prompt: z.string().nullish(),
		enabled: z.boolean().nullish(),
		audience_ids: z.array(z.string()),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'lyro.createGuidance': z.looseObject({ id: z.string().nullish() }),
	'lyro.updateGuidance': z.null().nullable(),
	'lyro.removeGuidance': z.null().nullable(),
	'lyro.getGuidanceSettings': z.looseObject({
		use_emojis: z.boolean().nullish(),
	}),
	'lyro.updateGuidanceSettings': z.null().nullable(),
	'lyro.getTone': z.looseObject({
		template: z.string().nullish(),
		custom_prompt: z.string().nullish(),
	}),
	'lyro.updateTone': z.null().nullable(),
	'lyro.getHandoff': z.looseObject({
		online: handoffRouteRecord.nullish(),
		offline: handoffRouteRecord.nullish(),
		departments_enabled: z.boolean().nullish(),
	}),
	'lyro.updateHandoff': z.null().nullable(),
	'lyro.listHandoffActions': z.looseObject({
		actions: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				enabled: z.boolean().nullish(),
			}),
		),
	}),
	'lyro.getHandoffMessages': z.looseObject({
		transfer_online: z.string().nullish(),
		transfer_offline: z.string().nullish(),
		no_transfer: z.string().nullish(),
		create_ticket_online: z.string().nullish(),
		create_ticket_offline: z.string().nullish(),
	}),
	'lyro.updateHandoffMessages': z.null().nullable(),
	'lyro.listExcludedAudiences': z.looseObject({
		audience_ids: z.array(z.string()),
	}),
	'lyro.updateExcludedAudiences': z.null().nullable(),
	'lyro.draftTicketAnswer': z.looseObject({
		message_content: z.string().nullish(),
	}),
	'products.saveMany': z.null().nullable(),
	'products.remove': z.null().nullable(),
	'team.listOperators': z.looseObject({
		operators: z.array(
			z.looseObject({
				id: z.string().nullish(),
				active: z.boolean().nullish(),
				email: z.string().nullish(),
				name: z.string().nullish(),
				role: z.string().nullish(),
				picture: z.string().nullish(),
				last_seen: z.string().nullish(),
			}),
		),
		meta: metaRecord.nullish(),
	}),
	'team.listDepartments': z.looseObject({
		departments: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'project.get': z.looseObject({
		project_id: z.number().nullish(),
		status: z.string().nullish(),
	}),
	'analytics.listAgents': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			agent_id: z.union([z.number(), z.string()]).nullish(),
			agent_name: z.string().nullish(),
			agent_email: z.string().nullish(),
			ind_agent_activated: z.number().nullish(),
			agent_role: z.string().nullish(),
			agent_deleted_at: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listAgentStatistics': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			agent_id: z.union([z.number(), z.string()]).nullish(),
			period_date: z.string().nullish(),
			cnt_replied_live_conversations: z.number().nullish(),
			avg_live_conversation_first_response_time_sec: z.number().nullish(),
			avg_live_conversation_duration_sec: z.number().nullish(),
			avg_live_conversation_satisfaction_rate: z.number().nullish(),
			cnt_live_conversations_rated: z.number().nullish(),
			cnt_replied_tickets: z.number().nullish(),
			avg_ticket_first_response_time_sec: z.number().nullish(),
			avg_ticket_satisfaction_rate: z.number().nullish(),
			cnt_tickets_rated: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listAgentThreads': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			thread_id: z.union([z.number(), z.string()]).nullish(),
			thread_started_at: z.string().nullish(),
			thread_ended_at: z.string().nullish(),
			conversation_id: z.union([z.number(), z.string()]).nullish(),
			visitor_id: z.string().nullish(),
			thread_first_message_id: z.union([z.number(), z.string()]).nullish(),
			thread_last_message_id: z.union([z.number(), z.string()]).nullish(),
			ind_missed_thread: z.number().nullish(),
			ind_agent_thread_taken_over_by_flow: z.number().nullish(),
			thread_first_response_time_seconds: z.number().nullish(),
			thread_duration_seconds: z.number().nullish(),
			thread_first_response_agent_id: z
				.union([z.number(), z.string()])
				.nullish(),
			thread_intent: z.string().nullish(),
			initial_message_actor: z.string().nullish(),
			initial_message_channel: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listAgentThreadIntents': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			period_date: z.string().nullish(),
			thread_intent: z.string().nullish(),
			cnt_threads_with_intent: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listFlowStatistics': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			flow_id: z.union([z.number(), z.string()]).nullish(),
			flow_name: z.string().nullish(),
			period_date: z.string().nullish(),
			cnt_flow_triggers: z.number().nullish(),
			cnt_flow_interactions_with_visitor: z.number().nullish(),
			cnt_flow_executed_action: z.number().nullish(),
			cnt_unique_visitor_flow_triggers: z.number().nullish(),
			cnt_unique_visitor_flow_interactions_with_visitor: z.number().nullish(),
			cnt_unique_visitor_flow_executed_action: z.number().nullish(),
			cnt_flow_aborted_action: z.number().nullish(),
			cnt_helpfulness_showed: z.number().nullish(),
			cnt_helpfulness_clicked: z.number().nullish(),
			cnt_helpful_selected: z.number().nullish(),
			cnt_not_helpful_selected: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listChatMessages': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			visitor_id: z.string().nullish(),
			thread_id: z.union([z.number(), z.string()]).nullish(),
			message_id: z.union([z.number(), z.string()]).nullish(),
			time_sent: z.string().nullish(),
			channel: z.string().nullish(),
			actor: z.string().nullish(),
			internal_actor_id: z.union([z.number(), z.string()]).nullish(),
			message_content: z.string().nullish(),
			conversation_link: z.string().nullish(),
			visitor_message_sent_from_url: z.string().nullish(),
			lyro_smart_action_id: z.string().nullish(),
			lyro_smart_action_name: z.string().nullish(),
			lyro_proactive_role_id: z.string().nullish(),
			lyro_proactive_role_name: z.string().nullish(),
			lyro_procedure_id: z.string().nullish(),
			lyro_procedure_name: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listChatRatings': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			thread_id: z.union([z.number(), z.string()]).nullish(),
			visitor_id: z.string().nullish(),
			rating_type: z.string().nullish(),
			rate_created_at: z.string().nullish(),
			thread_ended_at: z.string().nullish(),
			thread_rate: z.number().nullish(),
			thread_rate_comment: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listLyroDataSources': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			data_source_id: z.string().nullish(),
			question: z.string().nullish(),
			answer: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			used_by_lyro: z.number().nullish(),
			used_by_copilot: z.number().nullish(),
			origin: z.string().nullish(),
			source_url: z.string().nullish(),
			usage_count: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listLyroIntents': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			intent: z.string().nullish(),
			period_date: z.string().nullish(),
			cnt_messages_with_intent: z.number().nullish(),
			cnt_threads_with_first_message_intent: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listLyroSuggestions': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			question: z.string().nullish(),
			answer: z.string().nullish(),
			intent: z.string().nullish(),
			occurrences: z.number().nullish(),
			last_asked: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listLyroThreads': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			thread_id: z.union([z.number(), z.string()]).nullish(),
			thread_started_at: z.string().nullish(),
			thread_ended_at: z.string().nullish(),
			conversation_id: z.union([z.number(), z.string()]).nullish(),
			visitor_id: z.string().nullish(),
			first_message_intent: z.string().nullish(),
			initial_message_channel: z.string().nullish(),
			ind_thread_transferred_to_agent: z.number().nullish(),
			thread_resolution: z.string().nullish(),
			thread_first_message_id: z.union([z.number(), z.string()]).nullish(),
			thread_last_message_id: z.union([z.number(), z.string()]).nullish(),
			ind_thread_initiated_by_lyro_proactive_role: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listProductRecommendations': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			period_date: z.string().nullish(),
			product_id: z.union([z.number(), z.string()]).nullish(),
			product_name: z.string().nullish(),
			cnt_product_answers: z.number().nullish(),
			cnt_product_card_answers: z.number().nullish(),
			cnt_product_card_clicked: z.number().nullish(),
			cnt_product_recommendation_orders: z.number().nullish(),
			sum_product_recommendation_sales_assisted_usd: z.number().nullish(),
			avg_product_recommendation_sales_assisted_order_value_usd: z
				.number()
				.nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listProjectStatistics': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			project_public_key: z.string().nullish(),
			period_date: z.string().nullish(),
			cnt_flow_triggers: z.number().nullish(),
			cnt_flow_interactions_with_visitor: z.number().nullish(),
			cnt_flow_executed_action: z.number().nullish(),
			cnt_unique_visitor_flow_triggers: z.number().nullish(),
			cnt_unique_visitor_flow_interactions_with_visitor: z.number().nullish(),
			cnt_unique_visitor_flow_executed_action: z.number().nullish(),
			cnt_codes_sent: z.number().nullish(),
			cnt_codes_used: z.number().nullish(),
			cnt_messages_lyro_answered: z.number().nullish(),
			cnt_messages_lyro_unanswered: z.number().nullish(),
			cnt_messages_lyro: z.number().nullish(),
			cnt_threads_lyro_resolved: z.number().nullish(),
			cnt_threads_lyro_unresolved: z.number().nullish(),
			cnt_threads_lyro: z.number().nullish(),
			cnt_transfers_to_agent_from_lyro: z.number().nullish(),
			cnt_new_tickets: z.number().nullish(),
			cnt_replied_agent_tickets: z.number().nullish(),
			cnt_solved_agent_tickets: z.number().nullish(),
			cnt_new_agent_threads: z.number().nullish(),
			cnt_replied_agent_threads: z.number().nullish(),
			cnt_missed_agent_threads: z.number().nullish(),
			cnt_agent_threads_taken_over_by_flow: z.number().nullish(),
			avg_first_response_time_sec: z.number().nullish(),
			avg_agent_thread_duration_sec: z.number().nullish(),
			cnt_leads_from_agent_threads: z.number().nullish(),
			cnt_leads_from_flows: z.number().nullish(),
			cnt_leads_from_prechat_survey: z.number().nullish(),
			cnt_leads_from_whatsapp: z.number().nullish(),
			cnt_leads_from_instagram: z.number().nullish(),
			cnt_leads_from_messenger: z.number().nullish(),
			cnt_leads_from_tickets: z.number().nullish(),
			cnt_leads_from_import_csv: z.number().nullish(),
			cnt_leads_from_person_details: z.number().nullish(),
			cnt_leads_from_open_api: z.number().nullish(),
			cnt_leads_from_import_shopify: z.number().nullish(),
			cnt_leads_from_emails: z.number().nullish(),
			cnt_leads_from_review: z.number().nullish(),
			cnt_leads_from_shopify_abandoned_cart: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listAssistedSales': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			period_date: z.string().nullish(),
			sum_sales_assisted_usd: z.number().nullish(),
			cnt_orders_assisted: z.number().nullish(),
			avg_order_value_assisted_usd: z.number().nullish(),
			sum_sales_flows_assisted_usd: z.number().nullish(),
			cnt_orders_flows_assisted: z.number().nullish(),
			avg_order_value_flows_assisted_usd: z.number().nullish(),
			sum_sales_ai_assisted_usd: z.number().nullish(),
			cnt_orders_ai_assisted: z.number().nullish(),
			avg_order_value_ai_assisted_usd: z.number().nullish(),
			sum_sales_human_agent_assisted_usd: z.number().nullish(),
			cnt_orders_human_agent_assisted: z.number().nullish(),
			avg_order_value_human_agent_assisted_usd: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listSmartActions': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			smart_action_id: z.string().nullish(),
			smart_action_name: z.string().nullish(),
			period_date: z.string().nullish(),
			cnt_executed: z.number().nullish(),
			cnt_successful: z.number().nullish(),
			cnt_in_progress: z.number().nullish(),
			success_rate: z.number().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listTickets': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			ticket_id: z.union([z.number(), z.string()]).nullish(),
			ticket_link: z.string().nullish(),
			subject: z.string().nullish(),
			contact_id: z.union([z.number(), z.string()]).nullish(),
			priority: z.string().nullish(),
			status: z.string().nullish(),
			assigned_agent_id: z.union([z.number(), z.string()]).nullish(),
			last_involved_agent_id: z.union([z.number(), z.string()]).nullish(),
			assigned_department_id: z.union([z.number(), z.string()]).nullish(),
			assigned_department_name: z.string().nullish(),
			created_at: z.string().nullish(),
			source: z.string().nullish(),
			tags: z.string().nullish(),
			solved_at: z.string().nullish(),
			solved_by_agent_id: z.string().nullish(),
			ind_ai_assistant_involved: z.number().nullish(),
			ind_has_ai_assistant_actor: z.number().nullish(),
			ticket_custom_fields: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listTicketMessages': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			ticket_message_id: z.string().nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			contact_id: z.union([z.number(), z.string()]).nullish(),
			ticket_id: z.union([z.number(), z.string()]).nullish(),
			time_sent: z.string().nullish(),
			message_type: z.string().nullish(),
			message_content: z.string().nullish(),
			actor: z.string().nullish(),
			agent_id: z.union([z.number(), z.string()]).nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listTicketRatings': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			ticket_id: z.union([z.number(), z.string()]).nullish(),
			contact_id: z.union([z.number(), z.string()]).nullish(),
			ticket_created_at: z.string().nullish(),
			rating_type: z.string().nullish(),
			rate_created_at: z.string().nullish(),
			ticket_rate: z.number().nullish(),
			ticket_rate_comment: z.string().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
	'analytics.listVisitors': z.array(
		z.looseObject({
			_unique_id: z.union([z.number(), z.string()]).nullish(),
			visitor_id: z.string().nullish(),
			contact_id: z.union([z.number(), z.string()]).nullish(),
			project_id: z.union([z.number(), z.string()]).nullish(),
			created_at: z.string().nullish(),
			visitor_notes: z.string().nullish(),
			properties: z.json().nullish(),
			_updated_at: z.string().nullish(),
		}),
	),
};
