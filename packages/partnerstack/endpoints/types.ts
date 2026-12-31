import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
// An ID is a part of the address, so only the form the vendor uses gets through. It is encoded once, and never decoded.
const segment = identifier.refine((value) => /^[\w-]+$/.test(String(value)));
// Keys the customer chose, such as an email or a code. They may hold a space, but nothing that has a meaning in an address.
const ownKey = identifier.refine((value) => {
	const key = String(value);
	return (
		key === key.trim() &&
		key !== '.' &&
		key !== '..' &&
		!/[/\\%?#\x00-\x1f\x7f]/.test(key) &&
		!/[^\S ]/.test(key)
	);
});
// Custom fields and metadata hold whatever the program set up, so their values are read as JSON.
const custom = z.record(z.string(), z.json());
const fieldValue = z.looseObject({
	api_name: z
		.string()
		.describe('API name of the field, from the form template.'),
	value: z.json().optional().describe('The value to save.'),
});
const cents = z
	.number()
	.int()
	.describe('Amount in cents, such as 5000 for 50.00.');
const webhookUrl = z
	.url({ protocol: /^https$/ })
	.refine((u) => !/\*{3}|%2A%2A%2A/i.test(u), {
		message: 'Enter the real address, not the masked one.',
	});

export const partnerstackEndpointInputSchemas = {
	'partnerships.list': z.strictObject({
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'Will filter for partnerships who are in a group with the specified name. Name must have spaces and special characters removed.',
			),
		order_by: z
			.enum(['-created_at', 'created_at', '-updated_at', 'updated_at'])
			.optional()
			.describe(
				'The field in which the results are ordered by. A `-` prefix denotes that the results are in descending order.',
			),
		email: z
			.string()
			.optional()
			.describe(
				"The email of the user with the partnership you're looking for.",
			),
		approved_status: z
			.enum(['approved', 'pending', 'declined'])
			.optional()
			.describe(
				"The approved status of a partnership. Approved means the partner is approved to be in your program. Pending means that partner's application is pending. Declined means the partner application was declined.",
			),
		include_archived: z
			.boolean()
			.optional()
			.describe('Include archived partnerships in the response.'),
		partnership_key: z
			.string()
			.optional()
			.describe('Partnership key in which the results are filtered by.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'partnerships.get': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of partnership. Can be `partner_key`, `internal partnership_key` or `email`.',
		),
	}),
	'partnerships.create': z.strictObject({
		body: z.strictObject({
			email: z.email().describe('Email of the partner.'),
			first_name: z.string().optional().describe('First name of the partner.'),
			last_name: z.string().optional().describe('Last name of the partner.'),
			group_key: z
				.string()
				.optional()
				.describe('Key of the group to put the partner in, from groups.list.'),
			partner_key: z
				.string()
				.optional()
				.describe(
					'The readable key to use for this partner. It must be unique in the program.',
				),
			manager_email: z
				.string()
				.optional()
				.describe('Email of your teammate who manages this partner.'),
			tags: z.array(z.string()).optional().describe('Tags to set.'),
			fields: z
				.array(fieldValue)
				.optional()
				.describe('Values for the custom fields of the form.'),
		}),
	}),
	'partnerships.invite': z.strictObject({
		body: z.strictObject({
			email: z.email().describe('Email of the partner.'),
			first_name: z.string().optional().describe('First name of the partner.'),
			last_name: z.string().optional().describe('Last name of the partner.'),
			group_key: z
				.string()
				.optional()
				.describe('Key of the group to put the partner in, from groups.list.'),
			partner_key: z
				.string()
				.optional()
				.describe(
					'The readable key to use for this partner. It must be unique in the program.',
				),
			manager_email: z
				.string()
				.optional()
				.describe('Email of your teammate who manages this partner.'),
			tags: z.array(z.string()).optional().describe('Tags to set.'),
			fields: z
				.array(fieldValue)
				.optional()
				.describe('Values for the custom fields of the form.'),
		}),
	}),
	'partnerships.update': z.strictObject({
		partnership_key: segment.describe('The specific key for the partnership'),
		body: z
			.strictObject({
				manager_email: z
					.string()
					.nullable()
					.optional()
					.describe('Email of your teammate who manages this partner.'),
				fields: z
					.array(fieldValue)
					.optional()
					.describe('Values for the custom fields of the form.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'partnerships.changeProgram': z.strictObject({
		partnership_key: segment.describe('The specific key for the partnership'),
		body: z
			.strictObject({
				group_key: z
					.string()
					.optional()
					.describe('Key of the new group, from groups.list.'),
				tier_key: z
					.string()
					.nullable()
					.optional()
					.describe('Key of the new tier, from tiers.list.'),
				partner_key: z
					.string()
					.optional()
					.describe('New readable key for the partner.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'partnerships.moveToGroup': z.strictObject({
		body: z.strictObject({
			partner_keys: z
				.array(z.string().min(1))
				.min(1)
				.describe('Readable partner keys, not the part_ ones.'),
			group_slug: z
				.string()
				.min(1)
				.describe('Slug of the group, from groups.list.'),
		}),
	}),
	'partnerships.changeTags': z.strictObject({
		partnership_key: segment.describe('The specific key for the partnership'),
		body: z
			.strictObject({
				add: z.array(z.string()).optional().describe('Tags to add.'),
				remove: z.array(z.string()).optional().describe('Tags to take off.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'partnerships.addMember': z.strictObject({
		partner_key: ownKey.describe(
			'The Partner Key of the Partnership that the Partner Member will be added to',
		),
		body: z.strictObject({
			email: z.email().describe('Email of the person to add.'),
			first_name: z.string().nullable().optional(),
			last_name: z.string().nullable().optional(),
			create_user: z
				.boolean()
				.nullable()
				.optional()
				.describe("Create an account if they don't have one."),
			from_email: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Email of your teammate who sends the invite. The account owner sends it if you leave this out.',
				),
		}),
	}),
	'partnerships.archive': z.strictObject({
		partnership_key: segment.describe(
			'The specific internal key that identifies the partnership.',
		),
		body: z
			.strictObject({
				archived_reason: z
					.string()
					.nullable()
					.optional()
					.describe('Why you remove the partner.'),
				delete_links: z
					.boolean()
					.nullable()
					.optional()
					.describe('Also delete their tracking links.'),
			})
			.optional(),
	}),
	'partnerTeams.get': z.strictObject({
		team_key: segment.describe("Stack key of the partnership's team."),
	}),
	'links.list': z.strictObject({
		identifier: ownKey.describe(
			'Either user email, partnership_key, or partner_key. Will be used to pull partnership using company auth',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'groups.list': z.strictObject({
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'customers.list': z.strictObject({
		partner_key: z
			.string()
			.optional()
			.describe(
				"Will filter to a specific partnership's `partner_key`, which can be found using the partnership's get endpoint or from the partnership view in your PartnerStack dashboard. Please provide either the partner_key or partnership_key if you would like to filter by partnership.",
			),
		partnership_key: z
			.string()
			.optional()
			.describe(
				'Partnership key in which the results are filtered by. Please provide either the partner_key or partnership_key if you would like to filter by partnership.',
			),
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'Will filter for partnerships who are in a group with the specified name. Name must have spaces and special characters removed.',
			),
		customer_key: z
			.array(z.string())
			.optional()
			.describe('Customer keys in which the results are filtered by'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'customers.get': z.strictObject({
		customer_key: ownKey.describe(
			'Unique identifier for customers. This is the same as the `customer_key` that can be assigned using PartnerStackJS.',
		),
	}),
	'customers.create': z.strictObject({
		body: z.strictObject({
			customer_key: z
				.string()
				.min(1)
				.nullable()
				.describe('Your own ID for the customer.'),
			email: z.email().describe('Email of the customer.'),
			partner_key: z
				.string()
				.min(1)
				.describe('Readable key of the partner who gets the credit.'),
			name: z.string().optional().describe('Name of the customer or company.'),
			member_key: z
				.string()
				.optional()
				.describe(
					"Key of the person on the partner's team who gets the credit.",
				),
			provider_key: z
				.string()
				.nullable()
				.optional()
				.describe(
					'ID of the customer at your payment provider, such as Stripe.',
				),
			created_at: z
				.number()
				.int()
				.optional()
				.describe('When the customer signed up, in Unix milliseconds.'),
			meta: custom.optional().describe('Custom fields of the customer.'),
		}),
	}),
	'customers.update': z.strictObject({
		customer_key: ownKey.describe(
			'Unique identifier for customers. This is the same as the `customer_key` that can be assigned using PartnerStackJS.',
		),
		body: z
			.strictObject({
				name: z.string().optional(),
				email: z.email().optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'customers.setDetails': z.strictObject({
		customer_key: ownKey.describe(
			'Unique identifier for customers. This is the same as the `customer_key` that can be assigned using PartnerStackJS.',
		),
		body: z.strictObject({
			meta: custom
				.refine((v) => Object.keys(v).length > 0)
				.describe('Every key to keep, with its value.'),
		}),
	}),
	'customers.relink': z.strictObject({
		customer_key: ownKey.describe(
			'Unique identifier for customers. This is the same as the `customer_key` that can be assigned using PartnerStackJS.',
		),
		body: z
			.strictObject({
				customer_key: z
					.string()
					.nullable()
					.optional()
					.describe('New own ID for the customer.'),
				provider_key: z
					.string()
					.nullable()
					.optional()
					.describe(
						'ID of the customer at your payment provider, such as Stripe.',
					),
				member_key: z
					.string()
					.optional()
					.describe(
						"Key of the person on the partner's team who gets the credit.",
					),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'customers.remove': z.strictObject({
		customer_key: ownKey.describe(
			'Unique identifier for customers. This is the same as the `customer_key` that can be assigned using PartnerStackJS.',
		),
	}),
	'leads.list': z.strictObject({
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'Will filter for partnerships who are in a group with the specified name. Name must have spaces and special characters removed.',
			),
		partner_key: z
			.string()
			.optional()
			.describe(
				"Will filter to a specific partnership's `partner_key`, which can be found using the partnership's get endpoint or from the partnership view in your PartnerStack dashboard.",
			),
		lead_key: z
			.string()
			.optional()
			.describe(
				'Lead key in which the results are filtered by. When provided, returns only the matching lead (or an empty list if not found).',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'leads.get': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
	}),
	'leads.listFormTemplates': z.strictObject({
		group_key: z.string().optional(),
		mold_key: z.string().optional(),
		partner_key: z.string().optional(),
		company_key: z.string().optional(),
		deduplicate: z.boolean().optional(),
	}),
	'leads.create': z.strictObject({
		body: z
			.strictObject({
				external_key: z
					.string()
					.min(1)
					.describe('Your own unique ID for the lead, such as its email.'),
				partner_key: z
					.string()
					.min(1)
					.describe('Readable key of the partner the lead belongs to.'),
				meta: z
					.looseObject({
						first_name: z.string(),
						last_name: z.string(),
						company: z.string(),
						email: z.string().optional(),
					})
					.describe(
						'Who the lead is, plus any other key from leads.listFormTemplates.',
					),
				amount: cents.nullable().optional(),
				approved: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether the lead may move past the closed stage.'),
				status: z
					.enum(['open', 'closed', 'dead', 'closed won', 'closed lost'])
					.optional()
					.describe(
						'open is New, closed is Qualified and dead is Unqualified in the dashboard.',
					),
				stage_api_name: z
					.string()
					.optional()
					.describe(
						'Stage to put the lead in, from salesCycles.listStages. Send this or status.',
					),
				group_key: z.string().nullable().optional(),
				mold_key: z
					.string()
					.nullable()
					.optional()
					.describe('Key of the form template.'),
				personal_stack_key: z
					.string()
					.nullable()
					.optional()
					.describe(
						"Person on the partner's team who submitted the lead. Send this or team_member_email.",
					),
				team_member_email: z
					.string()
					.nullable()
					.optional()
					.describe(
						"Email of the person on the partner's team who submitted the lead.",
					),
				fields: z
					.array(fieldValue)
					.optional()
					.describe('Values for the custom fields of the form.'),
			})
			.refine((b) => b.status !== undefined || b.stage_api_name !== undefined, {
				message: 'Send status or stage_api_name.',
			}),
	}),
	'leads.update': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
		body: z
			.strictObject({
				amount: cents.nullable().optional(),
				external_key: z
					.string()
					.optional()
					.describe('Your own unique ID for the lead.'),
				customer_key: z
					.string()
					.nullable()
					.optional()
					.describe('ID the customer gets once the lead is converted.'),
				fields: z
					.array(fieldValue)
					.optional()
					.describe('Values for the custom fields of the form.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'leads.changeStatus': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
		body: z
			.strictObject({
				status: z
					.enum(['open', 'closed', 'dead', 'closed won', 'closed lost'])
					.optional()
					.describe(
						'open is New, closed is Qualified and dead is Unqualified in the dashboard.',
					),
				approved: z
					.boolean()
					.nullable()
					.optional()
					.describe('Whether the lead may move past the closed stage.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'leads.setDetails': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
		body: z.strictObject({
			meta: z
				.looseObject({ first_name: z.string(), last_name: z.string() })
				.describe(
					'Every key to keep, with its value. First and last name are required.',
				),
		}),
	}),
	'leads.reassign': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
		body: z.strictObject({
			partner_key: z
				.string()
				.min(1)
				.describe('Readable key of the new partner.'),
		}),
	}),
	'leads.convert': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
		body: z.strictObject({
			customer_key: z
				.string()
				.nullable()
				.optional()
				.describe(
					"ID for the customer. The lead's external key is used if you leave it out.",
				),
			email: z
				.email()
				.optional()
				.describe(
					"Email of the customer. The lead's external key is used if you leave it out.",
				),
		}),
	}),
	'leads.archive': z.strictObject({
		lead_key: ownKey.describe(
			"A unique key that identifies this lead. Can be either the lead's `external_key` or `key` value.",
		),
	}),
	'deals.list': z.strictObject({
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'Will filter for partnerships who are in a group with the specified name. Name must have spaces and special characters removed.',
			),
		partner_key: z
			.string()
			.optional()
			.describe(
				"Will filter to a specific partnership's `partner_key`, which can be found using the partnership's get endpoint or from the partnership view in your PartnerStack dashboard.",
			),
		customer_key: z
			.array(z.string())
			.optional()
			.describe('Customer keys in which the results are filtered by'),
		deal_key: z
			.string()
			.optional()
			.describe(
				'Deal key in which the results are filtered by. When provided, returns only the matching deal (or an empty list if not found).',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'deals.get': z.strictObject({
		deal_key: ownKey.describe(
			'Unique identifier of deal. Can be `external_key`, if one configured for deal.',
		),
	}),
	'deals.listFormTemplates': z.strictObject({
		group_key: z.string().optional(),
		mold_key: z.string().optional(),
		partner_key: z.string().optional(),
		deduplicate: z.boolean().optional(),
	}),
	'deals.listFiles': z.strictObject({
		deal_key: ownKey.describe('Unique identifier of the deal'),
	}),
	'deals.getFile': z.strictObject({
		deal_key: ownKey.describe('Unique identifier of the deal'),
		file_key: segment.describe('Unique identifier of the file'),
	}),
	'deals.create': z.strictObject({
		body: z
			.strictObject({
				account_name: z
					.string()
					.min(1)
					.describe('Name of the company the deal is with.'),
				amount: cents,
				close_date: z
					.union([z.iso.date(), z.iso.datetime({ offset: true, local: true })])
					.describe('Expected close date, such as 2026-12-31.'),
				contact_first_name: z.string(),
				contact_last_name: z.string(),
				stage: z
					.string()
					.describe('Stage of the deal, from salesCycles.listStages.'),
				source: z
					.enum(['partner', 'vendor'])
					.optional()
					.describe('PartnerStack uses partner if you leave it out.'),
				partner_key: z
					.string()
					.optional()
					.describe(
						'Readable key of the partner. Needed unless source is vendor.',
					),
				group_key: z
					.string()
					.optional()
					.describe('Key of the group. Needed when source is vendor.'),
				customer_key: z
					.string()
					.nullable()
					.optional()
					.describe('Customer to connect. They must belong to the partner.'),
				personal_stack_key: z
					.string()
					.nullable()
					.optional()
					.describe(
						"Person on the partner's team who submitted the deal. Send this or team_member_email.",
					),
				team_member_email: z
					.string()
					.nullable()
					.optional()
					.describe(
						"Email of the person on the partner's team who submitted the deal.",
					),
				meta: custom.optional().describe('More details.'),
				fields: z
					.array(fieldValue)
					.optional()
					.describe('Values for the custom fields of the form.'),
			})
			.refine(
				(b) =>
					b.source === 'vendor'
						? b.group_key !== undefined
						: b.partner_key !== undefined,
				{ message: 'Send partner_key, or source vendor with group_key.' },
			),
	}),
	'deals.update': z.strictObject({
		deal_key: ownKey.describe(
			'Unique identifier of deal. Can be `external_key`, if one configured for deal.',
		),
		body: z
			.strictObject({
				account_name: z
					.string()
					.min(1)
					.optional()
					.describe('Name of the company the deal is with.'),
				amount: cents.optional(),
				close_date: z
					.union([z.iso.date(), z.iso.datetime({ offset: true, local: true })])
					.optional()
					.describe('Expected close date, such as 2026-12-31.'),
				contact_first_name: z.string().optional(),
				contact_last_name: z.string().optional(),
				external_key: z
					.string()
					.nullable()
					.optional()
					.describe('Your own ID for the deal.'),
				customer_key: z
					.string()
					.nullable()
					.optional()
					.describe('Customer to connect.'),
				fields: z
					.array(fieldValue)
					.optional()
					.describe('Values for the custom fields of the form.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'deals.changeStage': z.strictObject({
		deal_key: ownKey.describe(
			'Unique identifier of deal. Can be `external_key`, if one configured for deal.',
		),
		body: z.strictObject({
			stage: z
				.string()
				.min(1)
				.describe('New stage, from salesCycles.listStages.'),
			lost_reason: z
				.string()
				.nullable()
				.optional()
				.describe('Why the deal was lost.'),
		}),
	}),
	'deals.setDetails': z.strictObject({
		deal_key: ownKey.describe(
			'Unique identifier of deal. Can be `external_key`, if one configured for deal.',
		),
		body: z.strictObject({
			meta: custom
				.refine((v) => Object.keys(v).length > 0)
				.describe('Every key to keep, with its value.'),
		}),
	}),
	'deals.assign': z.strictObject({
		deal_key: ownKey.describe('Unique identifier of the deal'),
		partnership_key: segment.describe('Unique identifier of the partnership'),
		stack_key: segment.describe('Personal stack key'),
	}),
	'deals.convert': z.strictObject({
		deal_key: ownKey.describe('Unique identifier of deal.'),
		body: z.strictObject({
			email: z.email().describe('Email of the customer.'),
			customer_key: z
				.string()
				.optional()
				.describe(
					'ID for the customer. The email is used if you leave it out.',
				),
		}),
	}),
	'deals.archive': z.strictObject({
		deal_key: ownKey.describe('Unique identifier of deal.'),
	}),
	'transactions.list': z.strictObject({
		customer_key: z
			.string()
			.optional()
			.describe('Key of customer who made the transaction.'),
		customer_external_key: z
			.string()
			.optional()
			.describe(
				'An external key that can be used to reference the customer. This is the same as the `customer_key` value used when creating the customer with PartnerStackJS.',
			),
		customer_email: z.string().optional().describe("Customer's email address."),
		product_key: z.string().optional().describe("Transaction's product_key."),
		category_key: z.string().optional().describe("Transaction's category_key."),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Filters transactions by their archived state. Defaults to `false`, which returns only transactions that have not been archived. Set to `true` to return only archived transactions. Takes precedence over `include_archived` when both are supplied.',
			),
		include_archived: z
			.boolean()
			.optional()
			.describe(
				'Set to `true` to return both archived and non-archived transactions. Ignored when `archived` is supplied.',
			),
		transaction_key: z
			.string()
			.optional()
			.describe(
				'Transaction key in which the results are filtered by. When provided, returns only the matching transaction (or an empty list if not found).',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'transactions.create': z.strictObject({
		body: z
			.strictObject({
				customer_key: z
					.string()
					.optional()
					.describe('Customer key made by PartnerStack.'),
				customer_external_key: z
					.string()
					.optional()
					.describe('Your own ID for the customer.'),
				customer_email: z
					.string()
					.optional()
					.describe('Email of the customer.'),
				amount: cents,
				currency: z
					.string()
					.length(3)
					.describe('Three-letter currency code, such as USD.'),
				product_key: z
					.string()
					.nullable()
					.optional()
					.describe('Product, if your triggers depend on it.'),
				category_key: z
					.string()
					.nullable()
					.optional()
					.describe('Category, if your triggers depend on it.'),
				subscription_key: z
					.string()
					.nullable()
					.optional()
					.describe('Your ID of the subscription.'),
				stack_key: z
					.string()
					.nullable()
					.optional()
					.describe('Teammate of the partner who made the sale.'),
				created_at: z
					.number()
					.int()
					.optional()
					.describe('When the customer paid, in Unix milliseconds.'),
				metadata: custom
					.nullable()
					.optional()
					.describe('Up to 25 details to store.'),
			})
			.refine(
				(b) =>
					[b.customer_key, b.customer_external_key, b.customer_email].filter(
						(v) => v !== undefined,
					).length === 1,
				{ message: 'Name the customer in exactly one way.' },
			),
	}),
	'transactions.remove': z.strictObject({
		transaction_key: segment.describe('Unique identifier for transactions.'),
	}),
	'actions.list': z.strictObject({
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		partnership_key: z
			.string()
			.optional()
			.describe('Partnership key in which the results are filtered by.'),
		customer_key: z
			.string()
			.optional()
			.describe('Customer key in which the results are filtered by'),
		action_type: z
			.string()
			.optional()
			.describe('Will filter for actions with the specified name.'),
		action_key: z
			.string()
			.optional()
			.describe(
				'Action key in which the results are filtered by. When provided, returns only the matching action (or an empty list if not found).',
			),
		order_by: z
			.enum(['-created_at', 'created_at', '-updated_at', 'updated_at'])
			.optional()
			.describe(
				'The field in which the results are ordered by. A `-` prefix denotes that the results are in descending order.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'actions.create': z.strictObject({
		body: z.strictObject({
			type: z
				.string()
				.min(1)
				.describe('Name of the action, as your triggers use it.'),
			target_type: z.enum(['partnership', 'customer']),
			target_key: z
				.string()
				.min(1)
				.describe(
					'Customer key for a customer, or readable partner key for a partnership.',
				),
			value: z.number().int().min(1).describe('How many times it happened.'),
			external_key: z
				.string()
				.nullable()
				.optional()
				.describe('Your own ID for the record.'),
			created_at: z
				.number()
				.int()
				.optional()
				.describe('When it happened, in Unix milliseconds.'),
		}),
	}),
	'actions.archive': z.strictObject({
		action_key: segment.describe('Unique identifier for actions'),
	}),
	'rewards.list': z.strictObject({
		partnership_key: z
			.string()
			.optional()
			.describe('Partnership key in which the results are filtered by.'),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		reward_key: z
			.string()
			.optional()
			.describe(
				'Reward key in which the results are filtered by. When provided, returns only the matching reward (or an empty list if not found).',
			),
		reward_keys: z
			.string()
			.optional()
			.describe(
				'Comma separated reward keys (maximum 100) in which the results are filtered by. Keys that do not exist or are not accessible are omitted from the results. All matching rewards are returned in a single page; `limit`, `starting_after`, and `ending_before` are ignored. Cannot be combined with `reward_key`.',
			),
		order_by: z
			.enum([
				'-created_at',
				'created_at',
				'-amount',
				'amount',
				'-ready_at',
				'ready_at',
			])
			.optional()
			.describe(
				'The field in which the results are ordered by. A `-` prefix denotes that the results are in descending order.',
			),
		group_key: z
			.string()
			.optional()
			.describe('Group key in which the results are filtered by'),
		customer_key: z
			.string()
			.optional()
			.describe(
				'PartnerStack internal customer key (`cus_*`) in which the results are filtered by',
			),
		customer_external_key: z
			.string()
			.optional()
			.describe('Customer external key in which the results are filtered by'),
		invoice_key: z
			.string()
			.optional()
			.describe('Invoice key in which the results are filtered by'),
		status: z.string().optional().describe('The status of the rewards'),
		exclude_drip_rewards: z
			.string()
			.optional()
			.describe('Flag if drip rewards should be included into the results'),
		hide_archived_rewards: z
			.boolean()
			.optional()
			.describe('Flag to hide rewards that have been archived'),
		empty_line_id: z
			.boolean()
			.optional()
			.describe(
				'Flag if drip rewards returned have a line_id (invoice) attached or not',
			),
		keywords: z
			.string()
			.optional()
			.describe(
				'Free keywords that will filter on the followingReward key, Customer name, Partner first name, Partner last name, Partner email, Partner key',
			),
		description: z
			.string()
			.optional()
			.describe('Text that the description must contain'),
		distinct_description: z
			.boolean()
			.optional()
			.describe(
				'Flag the returned results should have distinct descriptions or not',
			),
		distinct_decline_reason: z
			.boolean()
			.optional()
			.describe(
				'Flag the returned results should have distinct decline reasons or not',
			),
		decline_reason: z
			.string()
			.optional()
			.describe('Text that the decline_reason must contain'),
		invoiceable: z
			.boolean()
			.optional()
			.describe(
				'Flag if the returned results should have only pending and approved rewards which do not have an associated payment line.',
			),
		currency: z.string().optional().describe('The currency of the rewards'),
		creation_source: z
			.string()
			.optional()
			.describe(
				'Filter rewards by how they were created. Accepts a comma-separated list of values: `api_key`, `content_order`, `drip`, `import`, `manual`, `offer_trigger`, `mdf`.',
			),
		drip_key: z
			.string()
			.optional()
			.describe(
				'Drip key (`drip_*`) in which the results are filtered by. Returns only rewards generated from the given drip schedule.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'rewards.create': z.strictObject({
		body: z.strictObject({
			amount: z
				.number()
				.int()
				.min(1)
				.describe('Amount in cents, such as 5000 for 50.00.'),
			description: z
				.string()
				.min(1)
				.describe('What the reward is for. The partner can read it.'),
			target: z.strictObject({
				type: z.enum(['customer', 'transaction']),
				key: z.string().min(1).describe('Key of the customer or transaction.'),
			}),
			currency: z
				.string()
				.length(3)
				.describe('Three-letter currency code, such as USD.'),
		}),
	}),
	'applications.list': z.strictObject({
		status: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of statuses to filter by. Accepted values: `pending`, `approved`, `declined`, `flagged`. `flagged` matches applications from partnerships flagged for fraudulent activity and may be combined with other values (e.g. `pending,flagged`). Omit to return applications of all statuses.',
			),
		email: z
			.string()
			.optional()
			.describe(
				'Filter by applicant email address (case-insensitive, substring match).',
			),
		group_key: z
			.array(z.string())
			.optional()
			.describe('Group keys in which the results are filtered by'),
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		order_by: z
			.enum(['-created_at', 'created_at'])
			.optional()
			.describe(
				'Field to sort results by. A leading `-` denotes descending order. Defaults to `-created_at`.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'applications.create': z.strictObject({
		body: z.strictObject({
			group_slug: z
				.string()
				.min(1)
				.describe('Slug of the group to apply to, from groups.list.'),
			meta: z
				.looseObject({
					first_name: z.string(),
					last_name: z.string(),
					email: z.string(),
					business_name: z.string(),
				})
				.describe(
					'Who applies, plus any other key of the application form from formTemplates.list.',
				),
		}),
	}),
	'applications.decide': z.strictObject({
		application_key: segment.describe(
			"The key of the application we're applying a decision to",
		),
		body: z.strictObject({
			approved: z
				.boolean()
				.nullable()
				.describe(
					'true accepts, false declines and null takes back an earlier decision.',
				),
			decline_reason: z
				.string()
				.nullable()
				.optional()
				.describe('Why you decline. Assume the partner can read it.'),
			manager_email: z
				.string()
				.nullable()
				.optional()
				.describe('Email of your teammate who will manage the partner.'),
			tags: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Keys of the tags to give the partner.'),
			group_key_override: z
				.string()
				.nullable()
				.optional()
				.describe('Key of another group to put the partner in.'),
		}),
	}),
	'applications.decideMany': z.strictObject({
		body: z.strictObject({
			application_keys: z
				.array(z.string().min(1))
				.min(1)
				.describe('Keys of the applications, from applications.list.'),
			approved: z
				.boolean()
				.nullable()
				.describe(
					'true accepts, false declines and null takes back an earlier decision.',
				),
			decline_reason: z
				.string()
				.nullable()
				.optional()
				.describe('Why you decline. Assume the partner can read it.'),
			manager_email: z
				.string()
				.nullable()
				.optional()
				.describe('Email of your teammate who will manage the partner.'),
			tags: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Keys of the tags to give the partner.'),
		}),
	}),
	'formTemplates.list': z.strictObject({
		min_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `created_at`.',
			),
		max_created: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `created_at`.',
			),
		min_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a minimum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		max_updated: z
			.number()
			.int()
			.optional()
			.describe(
				'Applies a maximum epoch timestamp (ms) filter to the response `updated_at`.',
			),
		group: z
			.string()
			.optional()
			.describe(
				'Will filter for partnerships who are in a group with the specified name. Name must have spaces and special characters removed.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
		target_type: z
			.enum([
				'link',
				'application',
				'application_shared_fields',
				'deal',
				'lead',
				'customer',
				'request',
				'partnership',
				'member_profile',
				'announcement',
				'mdf',
				'partnership_stats_config',
			])
			.optional()
			.describe("The molds' target type. If empty, filter by all types."),
		mold_keys: z
			.string()
			.optional()
			.describe(
				'The keys of the molds to filter by. If empty, returns fields for all molds.',
			),
	}),
	'salesCycles.listStages': z.strictObject({
		object_type: z
			.enum(['lead', 'deal'])
			.describe('The Sales Cycle type to retrieve stages for'),
		group_key: z
			.string()
			.optional()
			.describe(
				'Group key to retreive Stages for. Optional, defaults to all company Stages of this type',
			),
	}),
	'productBooks.list': z.strictObject({
		order_by: z
			.enum(['-created_at', 'created_at', '-name', 'name'])
			.optional()
			.describe('The field in which the results are ordered by'),
		keywords: z
			.string()
			.optional()
			.describe('String to search product books with'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'productBooks.get': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of product book. Can be the internal PartnerStack key (e.g. pbook_abc123) or the external product key (e.g. Stripe/Chargebee product ID).',
		),
	}),
	'productBooks.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			external_key: z
				.string()
				.nullable()
				.optional()
				.describe('ID of the product in your billing system.'),
			description: z.string().nullable().optional(),
		}),
	}),
	'productBooks.update': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of product book. Can be the internal PartnerStack key (e.g. pbook_abc123) or the external product key (e.g. Stripe/Chargebee product ID).',
		),
		body: z
			.strictObject({
				name: z.string().optional(),
				description: z.string().nullable().optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'productBooks.remove': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of product book. Can be the internal PartnerStack key (e.g. pbook_abc123) or the external product key (e.g. Stripe/Chargebee product ID).',
		),
	}),
	'products.list': z.strictObject({
		customer_key: z
			.string()
			.optional()
			.describe('The customer to fetch products for'),
		stack_key: z
			.string()
			.optional()
			.describe('The stack key of the partner member'),
		click_xid: z
			.string()
			.optional()
			.describe("The unique id for this transaction's click"),
		order_by: z
			.enum(['-created_at', 'created_at', '-updated_at', 'updated_at'])
			.optional()
			.describe('The field in which the results are ordered by'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'products.get': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of Product. Can be the internal PartnerStack key (e.g. prod_abc123) or the external subscription key (e.g. Stripe/Chargebee product ID).',
		),
	}),
	'products.create': z.strictObject({
		body: z.strictObject({
			customer_key: z.string().min(1),
			product_book_key: z
				.string()
				.min(1)
				.describe('Key of the product book, from productBooks.list.'),
			status: z.enum(['trial', 'active', 'churned']),
			amount: cents.nullable().optional(),
			currency: z
				.string()
				.length(3)
				.nullable()
				.optional()
				.describe('Three-letter currency code, such as USD.'),
			external_subscription_key: z
				.string()
				.nullable()
				.optional()
				.describe('ID of the subscription in your billing system.'),
			partnership_key: z
				.string()
				.nullable()
				.optional()
				.describe('Partnership key of the partner who gets the credit.'),
			stack_key: z
				.string()
				.nullable()
				.optional()
				.describe("Person on the partner's team who gets the credit."),
			click_xid: z
				.string()
				.nullable()
				.optional()
				.describe('ID of the click that led to it.'),
			created_at: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Unix milliseconds. Now if you leave it out.'),
			field_data: custom
				.nullable()
				.optional()
				.describe('Custom properties of the product.'),
			metadata: custom.nullable().optional().describe('More details.'),
		}),
	}),
	'products.update': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of Product. Can be the internal PartnerStack key (e.g. prod_abc123) or the external subscription key (e.g. Stripe/Chargebee product ID).',
		),
		body: z
			.strictObject({
				status: z.enum(['trial', 'active', 'churned']).optional(),
				amount: cents.nullable().optional(),
				external_subscription_key: z
					.string()
					.nullable()
					.optional()
					.describe('ID of the subscription in your billing system.'),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'products.remove': z.strictObject({
		unique_identifier: ownKey.describe(
			'Unique identifier of Product. Can be the internal PartnerStack key (e.g. prod_abc123) or the external subscription key (e.g. Stripe/Chargebee product ID).',
		),
	}),
	'tiers.list': z.strictObject({
		tier_collection_key: z
			.string()
			.optional()
			.describe(
				"The key of the tier collection you'd like to retrieve tiers for",
			),
	}),
	'tiers.get': z.strictObject({
		tier_key: segment.describe("The key of the tier you'd like to retrieve"),
	}),
	'tiers.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			tier_collection_key: z
				.string()
				.min(1)
				.describe('Key of the collection, from tiers.listCollections.'),
			benefits: z
				.array(
					z.strictObject({
						name: z.string(),
						description: z.string(),
						order: z.number().int().min(0).nullable().optional(),
					}),
				)
				.min(1),
			criteria: z
				.array(z.string())
				.min(1)
				.describe('What a partner must do to reach the tier.'),
		}),
	}),
	'tiers.rename': z.strictObject({
		tier_key: segment.describe("The key of the tier you'd like to update"),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'tiers.replaceContent': z.strictObject({
		tier_key: segment.describe("The key of the tier you'd like to update"),
		body: z
			.strictObject({
				benefits: z
					.array(
						z.strictObject({
							name: z.string(),
							description: z.string(),
							order: z.number().int().min(0).nullable().optional(),
						}),
					)
					.min(1)
					.optional(),
				criteria: z.array(z.string()).min(1).optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'tiers.listCollections': z.strictObject({}),
	'tiers.getCollection': z.strictObject({
		collection_key: segment.describe(
			'The unique identifier of the tier collection',
		),
	}),
	'tiers.createCollection': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'webhooks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'A limit on the number of items to be returned. Limits can range between 1 and 250, and the default is 10.',
			),
		starting_after: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `starting_after` takes in an item key and the subsequent call will return the following items in the list. This is mutually exclusive with `ending_before`.',
			),
		ending_before: z
			.string()
			.optional()
			.describe(
				'A cursor for use in pagination, `ending_before` takes in an item key and the subsequent call will return the prior items in the list. This is mutually exclusive with `starting_after`.',
			),
	}),
	'webhooks.get': z.strictObject({
		webhook_key: segment.describe('Unique identifier of a webhook.'),
	}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			events: z
				.array(
					z.enum([
						'agreement.accepted',
						'application.approved',
						'application.created',
						'application.declined',
						'customer.created',
						'customer.updated',
						'customer.deleted',
						'deal.created',
						'deal.updated',
						'lead.created',
						'lead.updated',
						'message.created',
						'partnership.agreement_created',
						'partnership.archived',
						'partnership.claimed',
						'partnership.created',
						'partnership.updated',
						'partnership.tags_updated',
						'training.course_completed',
						'training.learning_path_completed',
						'transaction.created',
						'transaction.updated',
						'vendor_report_export.completed',
						'partner_team.member_created',
						'partner_team.member_removed',
					]),
				)
				.min(1),
			target_url: webhookUrl.describe(
				'Address that receives the events. They are not signed, so put a secret that only you know in the address: reads show only its host.',
			),
		}),
	}),
	'webhooks.update': z.strictObject({
		webhook_key: segment.describe('Unique identifier of a webhook.'),
		body: z
			.strictObject({
				events: z
					.array(
						z.enum([
							'agreement.accepted',
							'application.approved',
							'application.created',
							'application.declined',
							'customer.created',
							'customer.updated',
							'customer.deleted',
							'deal.created',
							'deal.updated',
							'lead.created',
							'lead.updated',
							'message.created',
							'partnership.agreement_created',
							'partnership.archived',
							'partnership.claimed',
							'partnership.created',
							'partnership.updated',
							'partnership.tags_updated',
							'training.course_completed',
							'training.learning_path_completed',
							'transaction.created',
							'transaction.updated',
							'vendor_report_export.completed',
							'partner_team.member_created',
							'partner_team.member_removed',
						]),
					)
					.min(1)
					.optional(),
				target_url: webhookUrl.optional(),
			})
			.refine((b) => Object.values(b).some((v) => v !== undefined)),
	}),
	'webhooks.archive': z.strictObject({
		webhook_key: segment.describe('Unique identifier of a webhook.'),
	}),
	'reports.list': z.strictObject({}),
	'reports.get': z.strictObject({
		vendor_report_configuration_key: segment.describe(
			'Unique identifier for which configuration to fetch stats for',
		),
	}),
	'reports.export': z.strictObject({
		vendor_report_configuration_key: segment.describe(
			'Unique identifier for which custom report to export',
		),
		body: z.strictObject({
			member_email: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Email of the teammate who gets the file. They need a PartnerStack login.',
				),
			show_unexpanded: z.boolean().nullable().optional(),
			webhook_target_url: webhookUrl
				.nullable()
				.optional()
				.describe('Address to send the file to as well.'),
		}),
	}),
	'reports.getExport': z.strictObject({
		vendor_report_export_key: segment.describe(
			'Unique identifier for the vendor report export to retrieve. Returned by the create export endpoint.',
		),
	}),
	'reports.exportRecords': z.strictObject({
		body: z.strictObject({
			member_email: z
				.string()
				.min(1)
				.describe('Email of the teammate who gets the files.'),
			export_options: z
				.array(
					z.enum([
						'partners',
						'partner_members',
						'customers',
						'transactions',
						'rewards',
						'leads',
						'deals',
						'applications',
						'training',
					]),
				)
				.nullable()
				.optional()
				.describe('Record types to include. Every type if you leave it out.'),
			start_date: z.iso.date().nullable().optional(),
			end_date: z.iso.date().nullable().optional(),
			timezone: z
				.string()
				.nullable()
				.optional()
				.describe('Time zone name, such as America/New_York.'),
			group_keys: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Only these groups. Every group if you leave it out.'),
			include_archived_partners: z.boolean().nullable().optional(),
			webhook_target_url: webhookUrl
				.nullable()
				.optional()
				.describe('Address to send the file to as well.'),
		}),
	}),
};
export const partnerstackEndpointOutputSchemas = {
	'partnerships.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					team: z
						.looseObject({
							key: z.string().nullish(),
							name: z.string().nullish(),
							network_approval_status: z.string().nullish(),
						})
						.nullish(),
					address: z
						.looseObject({
							city: z.string().nullish(),
							country: z.string().nullish(),
							key: z.string().nullish(),
							postal: z.string().nullish(),
							primary: z.boolean().nullish(),
							region: z.string().nullish(),
							state: z.string().nullish(),
							street: z.string().nullish(),
							unit: z.string().nullish(),
						})
						.nullish(),
					approved_status: z.string().nullish(),
					claimed: z.boolean().nullish(),
					email: z.string().nullish(),
					first_name: z.string().nullish(),
					fraud_flagged: z.boolean().nullish(),
					group: z
						.looseObject({
							id: identifier.nullish(),
							key: z.string().nullish(),
							slug: z.string().nullish(),
						})
						.nullish(),
					group_join_date: z.union([z.number(), z.string()]).nullish(),
					is_archived: z.boolean().nullish(),
					joined_at: z.union([z.number(), z.string()]).nullish(),
					last_name: z.string().nullish(),
					manager: z
						.looseObject({
							manager_email: z.string().nullish(),
							manager_name: z.string().nullish(),
						})
						.nullish(),
					mdata: z.record(z.string(), z.json()).nullish(),
					parent_partnership_key: z.string().nullish(),
					partner_key: z.string().nullish(),
					partnership_source: z.string().nullish(),
					program_join_date: z.union([z.number(), z.string()]).nullish(),
					stats: z.record(z.string(), z.json()).nullish(),
					tags: z.array(z.string().nullable()).nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.get': z.looseObject({
		data: z.looseObject({
			address: z
				.looseObject({
					city: z.string().nullish(),
					country: z.string().nullish(),
					key: z.string().nullish(),
					postal: z.string().nullish(),
					primary: z.boolean().nullish(),
					region: z.string().nullish(),
					state: z.string().nullish(),
					street: z.string().nullish(),
					unit: z.string().nullish(),
				})
				.nullish(),
			approved_status: z.string().nullish(),
			group_join_date: z.union([z.number(), z.string()]).nullish(),
			parent_partnership_key: z.string().nullish(),
			program_join_date: z.union([z.number(), z.string()]).nullish(),
			team: z
				.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					network_approval_status: z.string().nullish(),
				})
				.nullish(),
			group: z
				.looseObject({
					archived: z.boolean().nullish(),
					default: z.boolean().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_widget_group: z.boolean().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			tier: z
				.looseObject({ key: z.string().nullish(), name: z.string().nullish() })
				.nullish(),
			claimed: z.boolean().nullish(),
			claimed_at: z.union([z.number(), z.string()]).nullish(),
			email: z.string().nullish(),
			field_data: z.record(z.string(), z.json()).nullish(),
			fields: z
				.array(
					z.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						external_type: z.string().nullish(),
						field_key: z.string().nullish(),
						help_text: z.string().nullish(),
						hidden: z.boolean().nullish(),
						internal_name: z.string().nullish(),
						name: z.string().nullish(),
						options: z.record(z.string(), z.json()).nullish(),
						placeholder_text: z.string().nullish(),
						position: z.union([z.number(), z.string()]).nullish(),
						read_only: z.boolean().nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			first_name: z.string().nullish(),
			fraud_flagged: z.boolean().nullish(),
			last_name: z.string().nullish(),
			manager_email: z.string().nullish(),
			manager_name: z.string().nullish(),
			meta: z.record(z.string(), z.json()).nullish(),
			partner_key: z.string().nullish(),
			tags: z.union([z.array(z.string().nullable()), z.string()]).nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.create': z.looseObject({
		data: z
			.looseObject({
				group: z
					.looseObject({
						archived: z.boolean().nullish(),
						default: z.boolean().nullish(),
						features: z.record(z.string(), z.json()).nullish(),
						is_widget_group: z.boolean().nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				tier: z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				claimed: z.boolean().nullish(),
				claimed_at: z.union([z.number(), z.string()]).nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				first_name: z.string().nullish(),
				fraud_flagged: z.boolean().nullish(),
				group_join_date: z.union([z.number(), z.string()]).nullish(),
				last_name: z.string().nullish(),
				manager_email: z.string().nullish(),
				manager_name: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				partner_key: z.string().nullish(),
				program_join_date: z.union([z.number(), z.string()]).nullish(),
				tags: z.union([z.array(z.string().nullable()), z.string()]).nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.invite': z.looseObject({
		data: z
			.looseObject({
				group: z
					.looseObject({
						archived: z.boolean().nullish(),
						default: z.boolean().nullish(),
						features: z.record(z.string(), z.json()).nullish(),
						is_widget_group: z.boolean().nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				tier: z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				claimed: z.boolean().nullish(),
				claimed_at: z.union([z.number(), z.string()]).nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				first_name: z.string().nullish(),
				fraud_flagged: z.boolean().nullish(),
				group_join_date: z.union([z.number(), z.string()]).nullish(),
				last_name: z.string().nullish(),
				manager_email: z.string().nullish(),
				manager_name: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				partner_key: z.string().nullish(),
				program_join_date: z.union([z.number(), z.string()]).nullish(),
				tags: z.union([z.array(z.string().nullable()), z.string()]).nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.update': z.looseObject({
		data: z
			.looseObject({
				group: z
					.looseObject({
						archived: z.boolean().nullish(),
						default: z.boolean().nullish(),
						features: z.record(z.string(), z.json()).nullish(),
						is_widget_group: z.boolean().nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				tier: z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				claimed: z.boolean().nullish(),
				claimed_at: z.union([z.number(), z.string()]).nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				first_name: z.string().nullish(),
				fraud_flagged: z.boolean().nullish(),
				group_join_date: z.union([z.number(), z.string()]).nullish(),
				last_name: z.string().nullish(),
				manager_email: z.string().nullish(),
				manager_name: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				partner_key: z.string().nullish(),
				program_join_date: z.union([z.number(), z.string()]).nullish(),
				tags: z.union([z.array(z.string().nullable()), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.changeProgram': z.looseObject({
		data: z
			.looseObject({
				group: z
					.looseObject({
						archived: z.boolean().nullish(),
						default: z.boolean().nullish(),
						features: z.record(z.string(), z.json()).nullish(),
						is_widget_group: z.boolean().nullish(),
						name: z.string().nullish(),
						slug: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				tier: z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				claimed: z.boolean().nullish(),
				claimed_at: z.union([z.number(), z.string()]).nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				first_name: z.string().nullish(),
				fraud_flagged: z.boolean().nullish(),
				group_join_date: z.union([z.number(), z.string()]).nullish(),
				last_name: z.string().nullish(),
				manager_email: z.string().nullish(),
				manager_name: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				partner_key: z.string().nullish(),
				program_join_date: z.union([z.number(), z.string()]).nullish(),
				tags: z.union([z.array(z.string().nullable()), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.moveToGroup': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.changeTags': z.looseObject({
		data: z
			.looseObject({
				partnership: z
					.looseObject({
						group: z
							.looseObject({
								archived: z.boolean().nullish(),
								default: z.boolean().nullish(),
								features: z.record(z.string(), z.json()).nullish(),
								is_widget_group: z.boolean().nullish(),
								name: z.string().nullish(),
								slug: z.string().nullish(),
								created_at: z.union([z.number(), z.string()]).nullish(),
								key: z.string().nullish(),
								updated_at: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						tier: z
							.looseObject({
								key: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						claimed: z.boolean().nullish(),
						claimed_at: z.union([z.number(), z.string()]).nullish(),
						email: z.string().nullish(),
						field_data: z.record(z.string(), z.json()).nullish(),
						fields: z
							.array(
								z.looseObject({
									api_name: z.string().nullish(),
									description: z.string().nullish(),
									external_type: z.string().nullish(),
									field_key: z.string().nullish(),
									help_text: z.string().nullish(),
									hidden: z.boolean().nullish(),
									internal_name: z.string().nullish(),
									name: z.string().nullish(),
									options: z.record(z.string(), z.json()).nullish(),
									placeholder_text: z.string().nullish(),
									position: z.union([z.number(), z.string()]).nullish(),
									read_only: z.boolean().nullish(),
									required: z.boolean().nullish(),
									type: z.string().nullish(),
									value: z.json().nullish(),
								}),
							)
							.nullish(),
						first_name: z.string().nullish(),
						fraud_flagged: z.boolean().nullish(),
						group_join_date: z.union([z.number(), z.string()]).nullish(),
						last_name: z.string().nullish(),
						manager_email: z.string().nullish(),
						manager_name: z.string().nullish(),
						meta: z.record(z.string(), z.json()).nullish(),
						partner_key: z.string().nullish(),
						program_join_date: z.union([z.number(), z.string()]).nullish(),
						tags: z
							.union([z.array(z.string().nullable()), z.string()])
							.nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				tags_added: z
					.union([z.array(z.string().nullable()), z.string()])
					.nullish(),
				tags_not_found: z
					.union([z.array(z.string().nullable()), z.string()])
					.nullish(),
				tags_removed: z
					.union([z.array(z.string().nullable()), z.string()])
					.nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.addMember': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerships.archive': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'partnerTeams.get': z.looseObject({
		data: z.looseObject({
			network_approval_status: z.string().nullish(),
			partner_key: z.string().nullish(),
			partnership_key: z.string().nullish(),
			team_key: z.string().nullish(),
			team_members: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						member_key: z.string().nullish(),
						personal_stack_key: z.string().nullish(),
						role: z.string().nullish(),
					}),
				)
				.nullish(),
			team_name: z.string().nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'links.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					default: z.boolean().nullish(),
					dest: z.string().nullish(),
					member_email: z.string().nullish(),
					member_name: z.string().nullish(),
					name: z.string().nullish(),
					reference_id: identifier.nullish(),
					url: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'groups.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					archived: z.boolean().nullish(),
					default: z.boolean().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_widget_group: z.boolean().nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					customer_key: z.string().nullish(),
					email: z.string().nullish(),
					field_data: z.record(z.string(), z.json()).nullish(),
					fields: z
						.array(
							z.looseObject({
								api_name: z.string().nullish(),
								description: z.string().nullish(),
								external_type: z.string().nullish(),
								field_key: z.string().nullish(),
								help_text: z.string().nullish(),
								hidden: z.boolean().nullish(),
								internal_name: z.string().nullish(),
								name: z.string().nullish(),
								options: z.record(z.string(), z.json()).nullish(),
								placeholder_text: z.string().nullish(),
								position: z.union([z.number(), z.string()]).nullish(),
								read_only: z.boolean().nullish(),
								required: z.boolean().nullish(),
								type: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					mdata: z.record(z.string(), z.json()).nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					name: z.string().nullish(),
					partner_key: z.string().nullish(),
					partnership_key: z.string().nullish(),
					provider_key: z.string().nullish(),
					shared_id: identifier.nullish(),
					source_key: z.string().nullish(),
					source_type: z.string().nullish(),
					submitted_by: z.string().nullish(),
					submitted_by_email: z.string().nullish(),
					submitted_by_photo_url: z.string().nullish(),
					team: z
						.looseObject({
							color: z.string().nullish(),
							logo: z.string().nullish(),
							member_count: z.union([z.number(), z.string()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					test: z.boolean().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.get': z.looseObject({
		data: z.looseObject({
			customer_key: z.string().nullish(),
			email: z.string().nullish(),
			field_data: z.record(z.string(), z.json()).nullish(),
			fields: z
				.array(
					z.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						external_type: z.string().nullish(),
						field_key: z.string().nullish(),
						help_text: z.string().nullish(),
						hidden: z.boolean().nullish(),
						internal_name: z.string().nullish(),
						name: z.string().nullish(),
						options: z.record(z.string(), z.json()).nullish(),
						placeholder_text: z.string().nullish(),
						position: z.union([z.number(), z.string()]).nullish(),
						read_only: z.boolean().nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			mdata: z.record(z.string(), z.json()).nullish(),
			meta: z.record(z.string(), z.json()).nullish(),
			name: z.string().nullish(),
			partner_key: z.string().nullish(),
			partnership_key: z.string().nullish(),
			provider_key: z.string().nullish(),
			shared_id: identifier.nullish(),
			source_key: z.string().nullish(),
			source_type: z.string().nullish(),
			submitted_by: z.string().nullish(),
			submitted_by_email: z.string().nullish(),
			submitted_by_photo_url: z.string().nullish(),
			team: z
				.looseObject({
					color: z.string().nullish(),
					logo: z.string().nullish(),
					member_count: z.union([z.number(), z.string()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			test: z.boolean().nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.create': z.looseObject({
		data: z
			.looseObject({
				customer_key: z.string().nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				mdata: z.record(z.string(), z.json()).nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_key: z.string().nullish(),
				partnership_key: z.string().nullish(),
				provider_key: z.string().nullish(),
				shared_id: identifier.nullish(),
				source_key: z.string().nullish(),
				source_type: z.string().nullish(),
				submitted_by: z.string().nullish(),
				submitted_by_email: z.string().nullish(),
				submitted_by_photo_url: z.string().nullish(),
				team: z
					.looseObject({
						color: z.string().nullish(),
						logo: z.string().nullish(),
						member_count: z.union([z.number(), z.string()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.update': z.looseObject({
		data: z
			.looseObject({
				customer_key: z.string().nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				mdata: z.record(z.string(), z.json()).nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_key: z.string().nullish(),
				partnership_key: z.string().nullish(),
				provider_key: z.string().nullish(),
				shared_id: identifier.nullish(),
				source_key: z.string().nullish(),
				source_type: z.string().nullish(),
				submitted_by: z.string().nullish(),
				submitted_by_email: z.string().nullish(),
				submitted_by_photo_url: z.string().nullish(),
				team: z
					.looseObject({
						color: z.string().nullish(),
						logo: z.string().nullish(),
						member_count: z.union([z.number(), z.string()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.setDetails': z.looseObject({
		data: z
			.looseObject({
				customer_key: z.string().nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				mdata: z.record(z.string(), z.json()).nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_key: z.string().nullish(),
				partnership_key: z.string().nullish(),
				provider_key: z.string().nullish(),
				shared_id: identifier.nullish(),
				source_key: z.string().nullish(),
				source_type: z.string().nullish(),
				submitted_by: z.string().nullish(),
				submitted_by_email: z.string().nullish(),
				submitted_by_photo_url: z.string().nullish(),
				team: z
					.looseObject({
						color: z.string().nullish(),
						logo: z.string().nullish(),
						member_count: z.union([z.number(), z.string()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.relink': z.looseObject({
		data: z
			.looseObject({
				customer_key: z.string().nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				mdata: z.record(z.string(), z.json()).nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_key: z.string().nullish(),
				partnership_key: z.string().nullish(),
				provider_key: z.string().nullish(),
				shared_id: identifier.nullish(),
				source_key: z.string().nullish(),
				source_type: z.string().nullish(),
				submitted_by: z.string().nullish(),
				submitted_by_email: z.string().nullish(),
				submitted_by_photo_url: z.string().nullish(),
				team: z
					.looseObject({
						color: z.string().nullish(),
						logo: z.string().nullish(),
						member_count: z.union([z.number(), z.string()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'customers.remove': z.looseObject({
		data: z
			.looseObject({
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					team: z
						.looseObject({
							name: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					team_member: z
						.looseObject({
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							personal_stack_key: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					approved: z.boolean().nullish(),
					customer_key: z.string().nullish(),
					external_key: z.string().nullish(),
					field_data: z.record(z.string(), z.json()).nullish(),
					fields: z
						.array(
							z.looseObject({
								api_name: z.string().nullish(),
								description: z.string().nullish(),
								external_type: z.string().nullish(),
								field_key: z.string().nullish(),
								help_text: z.string().nullish(),
								hidden: z.boolean().nullish(),
								internal_name: z.string().nullish(),
								name: z.string().nullish(),
								options: z.record(z.string(), z.json()).nullish(),
								placeholder_text: z.string().nullish(),
								position: z.union([z.number(), z.string()]).nullish(),
								read_only: z.boolean().nullish(),
								required: z.boolean().nullish(),
								type: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					group_key: z.string().nullish(),
					meta: z
						.looseObject({
							company: z.string().nullish(),
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						})
						.nullish(),
					mold_key: z.string().nullish(),
					partner_key: z.string().nullish(),
					stage_data: z
						.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							internal_status: z.string().nullish(),
							key: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.get': z.looseObject({
		data: z.looseObject({
			team: z
				.looseObject({
					name: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			team_member: z
				.looseObject({
					email: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					personal_stack_key: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			approved: z.boolean().nullish(),
			customer_key: z.string().nullish(),
			external_key: z.string().nullish(),
			field_data: z.record(z.string(), z.json()).nullish(),
			fields: z
				.array(
					z.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						external_type: z.string().nullish(),
						field_key: z.string().nullish(),
						help_text: z.string().nullish(),
						hidden: z.boolean().nullish(),
						internal_name: z.string().nullish(),
						name: z.string().nullish(),
						options: z.record(z.string(), z.json()).nullish(),
						placeholder_text: z.string().nullish(),
						position: z.union([z.number(), z.string()]).nullish(),
						read_only: z.boolean().nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			group_key: z.string().nullish(),
			meta: z
				.looseObject({
					company: z.string().nullish(),
					email: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
				})
				.nullish(),
			mold_key: z.string().nullish(),
			partner_key: z.string().nullish(),
			stage_data: z
				.looseObject({
					api_name: z.string().nullish(),
					description: z.string().nullish(),
					internal_status: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.listFormTemplates': z.looseObject({
		data: z.array(
			z.looseObject({
				description: z.string().nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							default_value: z.json().nullish(),
							description: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							maps_to: z.array(z.json()).nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							protected: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				groups: z
					.array(
						z.looseObject({
							archived: z.boolean().nullish(),
							default: z.boolean().nullish(),
							features: z.record(z.string(), z.json()).nullish(),
							is_widget_group: z.boolean().nullish(),
							name: z.string().nullish(),
							slug: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				name: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.create': z.looseObject({
		data: z
			.looseObject({
				team: z
					.looseObject({
						name: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				team_member: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						personal_stack_key: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				approved: z.boolean().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				meta: z
					.looseObject({
						company: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				stage_data: z
					.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						internal_status: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.update': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				approved: z.boolean().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				meta: z
					.looseObject({
						company: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				stage_data: z
					.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						internal_status: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.changeStatus': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				approved: z.boolean().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				meta: z
					.looseObject({
						company: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				stage_data: z
					.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						internal_status: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.setDetails': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				approved: z.boolean().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				meta: z
					.looseObject({
						company: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				stage_data: z
					.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						internal_status: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.reassign': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				approved: z.boolean().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				meta: z
					.looseObject({
						company: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				stage_data: z
					.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						internal_status: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.convert': z.looseObject({
		data: z
			.looseObject({
				customer_key: z.string().nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				mdata: z.record(z.string(), z.json()).nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_key: z.string().nullish(),
				partnership_key: z.string().nullish(),
				provider_key: z.string().nullish(),
				shared_id: identifier.nullish(),
				source_key: z.string().nullish(),
				source_type: z.string().nullish(),
				submitted_by: z.string().nullish(),
				submitted_by_email: z.string().nullish(),
				submitted_by_photo_url: z.string().nullish(),
				team: z
					.looseObject({
						color: z.string().nullish(),
						logo: z.string().nullish(),
						member_count: z.union([z.number(), z.string()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'leads.archive': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					account_name: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					close_date: z.string().nullish(),
					contact_first_name: z.string().nullish(),
					contact_last_name: z.string().nullish(),
					customer_key: z.string().nullish(),
					external_key: z.string().nullish(),
					field_data: z.record(z.string(), z.json()).nullish(),
					fields: z
						.array(
							z.looseObject({
								api_name: z.string().nullish(),
								description: z.string().nullish(),
								external_type: z.string().nullish(),
								field_key: z.string().nullish(),
								help_text: z.string().nullish(),
								hidden: z.boolean().nullish(),
								internal_name: z.string().nullish(),
								name: z.string().nullish(),
								options: z.record(z.string(), z.json()).nullish(),
								placeholder_text: z.string().nullish(),
								position: z.union([z.number(), z.string()]).nullish(),
								read_only: z.boolean().nullish(),
								required: z.boolean().nullish(),
								type: z.string().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
					group_key: z.string().nullish(),
					lost_reason: z.string().nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					mold_key: z.string().nullish(),
					partner_key: z.string().nullish(),
					source: z.string().nullish(),
					stage: z.string().nullish(),
					team: z
						.looseObject({
							name: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					team_member: z
						.looseObject({
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							personal_stack_key: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.get': z.looseObject({
		data: z.looseObject({
			account_name: z.string().nullish(),
			amount: z.union([z.number(), z.string()]).nullish(),
			close_date: z.string().nullish(),
			contact_first_name: z.string().nullish(),
			contact_last_name: z.string().nullish(),
			customer_key: z.string().nullish(),
			external_key: z.string().nullish(),
			field_data: z.record(z.string(), z.json()).nullish(),
			fields: z
				.array(
					z.looseObject({
						api_name: z.string().nullish(),
						description: z.string().nullish(),
						external_type: z.string().nullish(),
						field_key: z.string().nullish(),
						help_text: z.string().nullish(),
						hidden: z.boolean().nullish(),
						internal_name: z.string().nullish(),
						name: z.string().nullish(),
						options: z.record(z.string(), z.json()).nullish(),
						placeholder_text: z.string().nullish(),
						position: z.union([z.number(), z.string()]).nullish(),
						read_only: z.boolean().nullish(),
						required: z.boolean().nullish(),
						type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			group_key: z.string().nullish(),
			lost_reason: z.string().nullish(),
			meta: z.record(z.string(), z.json()).nullish(),
			mold_key: z.string().nullish(),
			partner_key: z.string().nullish(),
			source: z.string().nullish(),
			stage: z.string().nullish(),
			team: z
				.looseObject({
					name: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			team_member: z
				.looseObject({
					email: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					personal_stack_key: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.listFormTemplates': z.looseObject({
		data: z.array(
			z.looseObject({
				description: z.string().nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							default_value: z.json().nullish(),
							description: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							maps_to: z.array(z.json()).nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							protected: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				groups: z
					.array(
						z.looseObject({
							archived: z.boolean().nullish(),
							default: z.boolean().nullish(),
							features: z.record(z.string(), z.json()).nullish(),
							is_widget_group: z.boolean().nullish(),
							name: z.string().nullish(),
							slug: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				name: z.string().nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.listFiles': z.looseObject({
		data: z.looseObject({
			deal_files: z
				.array(
					z.looseObject({
						field_key: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.getFile': z.looseObject({
		data: z.looseObject({ url: z.string().nullish() }),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.create': z.looseObject({
		data: z
			.looseObject({
				account_name: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				close_date: z.string().nullish(),
				contact_first_name: z.string().nullish(),
				contact_last_name: z.string().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				lost_reason: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				source: z.string().nullish(),
				stage: z.string().nullish(),
				team: z
					.looseObject({
						name: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				team_member: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						personal_stack_key: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.update': z.looseObject({
		data: z
			.looseObject({
				account_name: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				close_date: z.string().nullish(),
				contact_first_name: z.string().nullish(),
				contact_last_name: z.string().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				lost_reason: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				source: z.string().nullish(),
				stage: z.string().nullish(),
				team: z
					.looseObject({
						name: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				team_member: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						personal_stack_key: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.changeStage': z.looseObject({
		data: z
			.looseObject({
				account_name: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				close_date: z.string().nullish(),
				contact_first_name: z.string().nullish(),
				contact_last_name: z.string().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				lost_reason: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				source: z.string().nullish(),
				stage: z.string().nullish(),
				team: z
					.looseObject({
						name: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				team_member: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						personal_stack_key: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.setDetails': z.looseObject({
		data: z
			.looseObject({
				account_name: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				close_date: z.string().nullish(),
				contact_first_name: z.string().nullish(),
				contact_last_name: z.string().nullish(),
				customer_key: z.string().nullish(),
				external_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				group_key: z.string().nullish(),
				lost_reason: z.string().nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				mold_key: z.string().nullish(),
				partner_key: z.string().nullish(),
				source: z.string().nullish(),
				stage: z.string().nullish(),
				team: z
					.looseObject({
						name: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				team_member: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						personal_stack_key: z.string().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.assign': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.convert': z.looseObject({
		data: z
			.looseObject({
				customer_key: z.string().nullish(),
				email: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				fields: z
					.array(
						z.looseObject({
							api_name: z.string().nullish(),
							description: z.string().nullish(),
							external_type: z.string().nullish(),
							field_key: z.string().nullish(),
							help_text: z.string().nullish(),
							hidden: z.boolean().nullish(),
							internal_name: z.string().nullish(),
							name: z.string().nullish(),
							options: z.record(z.string(), z.json()).nullish(),
							placeholder_text: z.string().nullish(),
							position: z.union([z.number(), z.string()]).nullish(),
							read_only: z.boolean().nullish(),
							required: z.boolean().nullish(),
							type: z.string().nullish(),
							value: z.json().nullish(),
						}),
					)
					.nullish(),
				mdata: z.record(z.string(), z.json()).nullish(),
				meta: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_key: z.string().nullish(),
				partnership_key: z.string().nullish(),
				provider_key: z.string().nullish(),
				shared_id: identifier.nullish(),
				source_key: z.string().nullish(),
				source_type: z.string().nullish(),
				submitted_by: z.string().nullish(),
				submitted_by_email: z.string().nullish(),
				submitted_by_photo_url: z.string().nullish(),
				team: z
					.looseObject({
						color: z.string().nullish(),
						logo: z.string().nullish(),
						member_count: z.union([z.number(), z.string()]).nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'deals.archive': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'transactions.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					approved: z.boolean().nullish(),
					archived: z.boolean().nullish(),
					customer: z
						.looseObject({
							email: z.string().nullish(),
							external_key: z.string().nullish(),
							key: z.string().nullish(),
							shared_id: identifier.nullish(),
						})
						.nullish(),
					extension: z.record(z.string(), z.json()).nullish(),
					amount_usd: z.union([z.number(), z.string()]).nullish(),
					base_amount: z.union([z.number(), z.string()]).nullish(),
					base_currency: z.string().nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					category_key: z.string().nullish(),
					currency: z.string().nullish(),
					customer_key: z.string().nullish(),
					key: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					product_key: z.string().nullish(),
					test: z.boolean().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'transactions.create': z.looseObject({
		data: z
			.looseObject({
				approved: z.boolean().nullish(),
				archived: z.boolean().nullish(),
				customer: z
					.looseObject({
						email: z.string().nullish(),
						external_key: z.string().nullish(),
						key: z.string().nullish(),
						shared_id: identifier.nullish(),
					})
					.nullish(),
				extension: z.record(z.string(), z.json()).nullish(),
				amount_usd: z.union([z.number(), z.string()]).nullish(),
				base_amount: z.union([z.number(), z.string()]).nullish(),
				base_currency: z.string().nullish(),
				amount: z.union([z.number(), z.string()]).nullish(),
				category_key: z.string().nullish(),
				currency: z.string().nullish(),
				customer_key: z.string().nullish(),
				key: z.string().nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
				product_key: z.string().nullish(),
				test: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'transactions.remove': z.looseObject({
		data: z.record(z.string(), z.json()).nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'actions.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					archived: z.union([z.boolean(), z.string()]).nullish(),
					company: z
						.looseObject({
							key: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					customer: z
						.looseObject({
							key: z.string().nullish(),
							shared_id: identifier.nullish(),
							sub_ids: z.array(z.string().nullable()).nullish(),
						})
						.nullish(),
					partnership_key: z.string().nullish(),
					type: z.string().nullish(),
					value: z.union([z.number(), z.string()]).nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'actions.create': z.looseObject({
		data: z
			.looseObject({
				created_at: z.union([z.number(), z.string()]).nullish(),
				external_key: z.string().nullish(),
				target_key: z.string().nullish(),
				target_type: z.string().nullish(),
				type: z.string().nullish(),
				value: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'actions.archive': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'rewards.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					action: z
						.looseObject({
							key: z.string().nullish(),
							type: z.string().nullish(),
							value: z.union([z.number(), z.string()]).nullish(),
						})
						.nullish(),
					customer: z
						.looseObject({
							email: z.string().nullish(),
							external_key: z.string().nullish(),
							key: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					invoice: z
						.looseObject({
							key: z.string().nullish(),
							payment_date: z.union([z.number(), z.string()]).nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					line: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							fee_amount: z.union([z.number(), z.string()]).nullish(),
							fee_percentage: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							reverted: z.boolean().nullish(),
						})
						.nullish(),
					offer: z
						.looseObject({
							description: z.string().nullish(),
							key: z.string().nullish(),
						})
						.nullish(),
					partnership: z
						.looseObject({
							email: z.string().nullish(),
							fraud_flagged: z.boolean().nullish(),
							fraud_score: z.union([z.number(), z.string()]).nullish(),
							group: z
								.looseObject({
									key: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							key: z.string().nullish(),
							logo_url: z.string().nullish(),
							member: z
								.looseObject({
									email: z.string().nullish(),
									first_name: z.string().nullish(),
									last_name: z.string().nullish(),
									personal_stack_key: z.string().nullish(),
									profile_image_url: z.string().nullish(),
									team_key: z.string().nullish(),
									team_name: z.string().nullish(),
									user_key: z.string().nullish(),
								})
								.nullish(),
							member_count: z.union([z.number(), z.string()]).nullish(),
							name: z.string().nullish(),
							partner_key: z.string().nullish(),
							risk_level: z.string().nullish(),
							stack_key: z.string().nullish(),
						})
						.nullish(),
					transaction: z
						.looseObject({
							amount: z.union([z.number(), z.string()]).nullish(),
							currency: z.string().nullish(),
							key: z.string().nullish(),
							product_key: z.string().nullish(),
						})
						.nullish(),
					trigger: z.looseObject({ key: z.string().nullish() }).nullish(),
					amount: z.union([z.number(), z.string()]).nullish(),
					created_by: z.string().nullish(),
					created_by_name: z.string().nullish(),
					creation_source: z.string().nullish(),
					currency: z.string().nullish(),
					decline_reason: z.string().nullish(),
					description: z.string().nullish(),
					drip: z
						.looseObject({
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
						})
						.nullish(),
					reward_status: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'rewards.create': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				currency: z.string().nullish(),
				description: z.string().nullish(),
				target: z
					.looseObject({
						key: z.string().nullish(),
						type: z.string().nullish(),
					})
					.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'applications.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					actioned_by: z.string().nullish(),
					approved: z.boolean().nullish(),
					content: z.record(z.string(), z.json()).nullish(),
					content_api: z.record(z.string(), z.json()).nullish(),
					decline_reason: z.string().nullish(),
					flagged: z.boolean().nullish(),
					group_name: z.string().nullish(),
					partnership_source: z.string().nullish(),
					team_color: z.string().nullish(),
					team_key: z.string().nullish(),
					team_logo: z.string().nullish(),
					team_name: z.string().nullish(),
					with_profile: z.boolean().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'applications.create': z.looseObject({
		data: z
			.looseObject({
				actioned_by: z.string().nullish(),
				approved: z.boolean().nullish(),
				content: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				decline_reason: z.string().nullish(),
				fit_score: z.record(z.string(), z.json()).nullish(),
				fit_score_v2: z.record(z.string(), z.json()).nullish(),
				flag_reasons: z.array(z.json()).nullish(),
				fraud_flagged: z.boolean().nullish(),
				group_name: z.string().nullish(),
				linked_accounts: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							partnership_key: z.string().nullish(),
							removed_at: z.union([z.number(), z.string()]).nullish(),
							user_key: z.string().nullish(),
						}),
					)
					.nullish(),
				partnership_source: z.string().nullish(),
				team_blocked: z.boolean().nullish(),
				team_color: z.string().nullish(),
				team_key: z.string().nullish(),
				team_logo: z.string().nullish(),
				team_name: z.string().nullish(),
				top_flag_reason: z.string().nullish(),
				with_profile: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'applications.decide': z.looseObject({
		data: z
			.looseObject({
				actioned_by: z.string().nullish(),
				approved: z.boolean().nullish(),
				content: z
					.looseObject({
						email: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
					})
					.nullish(),
				decline_reason: z.string().nullish(),
				fit_score: z.record(z.string(), z.json()).nullish(),
				fit_score_v2: z.record(z.string(), z.json()).nullish(),
				flag_reasons: z.array(z.json()).nullish(),
				fraud_flagged: z.boolean().nullish(),
				group_name: z.string().nullish(),
				linked_accounts: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							partnership_key: z.string().nullish(),
							removed_at: z.union([z.number(), z.string()]).nullish(),
							user_key: z.string().nullish(),
						}),
					)
					.nullish(),
				partnership_source: z.string().nullish(),
				team_blocked: z.boolean().nullish(),
				team_color: z.string().nullish(),
				team_key: z.string().nullish(),
				team_logo: z.string().nullish(),
				team_name: z.string().nullish(),
				top_flag_reason: z.string().nullish(),
				with_profile: z.boolean().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'applications.decideMany': z.looseObject({
		data: z
			.looseObject({
				items: z.array(
					z.looseObject({
						actioned_by: z.string().nullish(),
						approved: z.boolean().nullish(),
						content: z
							.looseObject({
								email: z.string().nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
							})
							.nullish(),
						decline_reason: z.string().nullish(),
						fit_score: z.record(z.string(), z.json()).nullish(),
						fit_score_v2: z.record(z.string(), z.json()).nullish(),
						flag_reasons: z.array(z.json()).nullish(),
						fraud_flagged: z.boolean().nullish(),
						group_name: z.string().nullish(),
						linked_accounts: z
							.array(
								z.looseObject({
									name: z.string().nullish(),
									partnership_key: z.string().nullish(),
									removed_at: z.union([z.number(), z.string()]).nullish(),
									user_key: z.string().nullish(),
								}),
							)
							.nullish(),
						partnership_source: z.string().nullish(),
						team_blocked: z.boolean().nullish(),
						team_color: z.string().nullish(),
						team_key: z.string().nullish(),
						team_logo: z.string().nullish(),
						team_name: z.string().nullish(),
						top_flag_reason: z.string().nullish(),
						with_profile: z.boolean().nullish(),
						created_at: z.union([z.number(), z.string()]).nullish(),
						key: z.string().nullish(),
						updated_at: z.union([z.number(), z.string()]).nullish(),
					}),
				),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'formTemplates.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					description: z.string().nullish(),
					fields: z
						.array(
							z.looseObject({
								api_name: z.string().nullish(),
								default_value: z.json().nullish(),
								description: z.string().nullish(),
								help_text: z.string().nullish(),
								hidden: z.boolean().nullish(),
								internal_name: z.string().nullish(),
								maps_to: z.array(z.json()).nullish(),
								name: z.string().nullish(),
								options: z.record(z.string(), z.json()).nullish(),
								placeholder_text: z.string().nullish(),
								position: z.union([z.number(), z.string()]).nullish(),
								protected: z.boolean().nullish(),
								required: z.boolean().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					groups: z
						.array(
							z.looseObject({
								archived: z.boolean().nullish(),
								default: z.boolean().nullish(),
								features: z.record(z.string(), z.json()).nullish(),
								is_widget_group: z.boolean().nullish(),
								name: z.string().nullish(),
								slug: z.string().nullish(),
								created_at: z.union([z.number(), z.string()]).nullish(),
								key: z.string().nullish(),
								updated_at: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					name: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'salesCycles.listStages': z.looseObject({
		data: z.looseObject({
			items: z.array(
				z.looseObject({
					api_name: z.string().nullish(),
					description: z.string().nullish(),
					internal_status: z.string().nullish(),
					name: z.string().nullish(),
					position: z.union([z.number(), z.string()]).nullish(),
					sales_cycle_key: z.string().nullish(),
					sales_cycle_name: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'productBooks.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					archived: z.boolean().nullish(),
					company_id: identifier.nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					description: z.string().nullish(),
					external_key: z.string().nullish(),
					id: identifier.nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'productBooks.get': z.looseObject({
		data: z.looseObject({
			archived: z.boolean().nullish(),
			company_id: identifier.nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			description: z.string().nullish(),
			external_key: z.string().nullish(),
			id: identifier.nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'productBooks.create': z.looseObject({
		data: z
			.looseObject({
				archived: z.boolean().nullish(),
				company_id: identifier.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				description: z.string().nullish(),
				external_key: z.string().nullish(),
				id: identifier.nullish(),
				key: z.string().nullish(),
				name: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'productBooks.update': z.looseObject({
		data: z
			.looseObject({
				archived: z.boolean().nullish(),
				company_id: identifier.nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				description: z.string().nullish(),
				external_key: z.string().nullish(),
				id: identifier.nullish(),
				key: z.string().nullish(),
				name: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'productBooks.remove': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'products.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					amount: z.union([z.number(), z.string()]).nullish(),
					click_xid: z.string().nullish(),
					company_id: identifier.nullish(),
					currency: z.string().nullish(),
					customer_key: z.string().nullish(),
					external_subscription_key: z.string().nullish(),
					field_data: z.record(z.string(), z.json()).nullish(),
					member_email: z.string().nullish(),
					member_logo: z.string().nullish(),
					member_name: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					name: z.string().nullish(),
					partner_logo: z.string().nullish(),
					partner_name: z.string().nullish(),
					partnership_key: z.string().nullish(),
					product_book_key: z.string().nullish(),
					stack_key: z.string().nullish(),
					status: z.string().nullish(),
					team_color: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
			total: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'products.get': z.looseObject({
		data: z.looseObject({
			amount: z.union([z.number(), z.string()]).nullish(),
			click_xid: z.string().nullish(),
			company_id: identifier.nullish(),
			currency: z.string().nullish(),
			customer_key: z.string().nullish(),
			external_subscription_key: z.string().nullish(),
			field_data: z.record(z.string(), z.json()).nullish(),
			member_email: z.string().nullish(),
			member_logo: z.string().nullish(),
			member_name: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			name: z.string().nullish(),
			partner_logo: z.string().nullish(),
			partner_name: z.string().nullish(),
			partnership_key: z.string().nullish(),
			product_book_key: z.string().nullish(),
			stack_key: z.string().nullish(),
			status: z.string().nullish(),
			team_color: z.string().nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'products.create': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				click_xid: z.string().nullish(),
				company_id: identifier.nullish(),
				currency: z.string().nullish(),
				customer_key: z.string().nullish(),
				external_subscription_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				member_email: z.string().nullish(),
				member_logo: z.string().nullish(),
				member_name: z.string().nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_logo: z.string().nullish(),
				partner_name: z.string().nullish(),
				partnership_key: z.string().nullish(),
				product_book_key: z.string().nullish(),
				stack_key: z.string().nullish(),
				status: z.string().nullish(),
				team_color: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'products.update': z.looseObject({
		data: z
			.looseObject({
				amount: z.union([z.number(), z.string()]).nullish(),
				click_xid: z.string().nullish(),
				company_id: identifier.nullish(),
				currency: z.string().nullish(),
				customer_key: z.string().nullish(),
				external_subscription_key: z.string().nullish(),
				field_data: z.record(z.string(), z.json()).nullish(),
				member_email: z.string().nullish(),
				member_logo: z.string().nullish(),
				member_name: z.string().nullish(),
				metadata: z.record(z.string(), z.json()).nullish(),
				name: z.string().nullish(),
				partner_logo: z.string().nullish(),
				partner_name: z.string().nullish(),
				partnership_key: z.string().nullish(),
				product_book_key: z.string().nullish(),
				stack_key: z.string().nullish(),
				status: z.string().nullish(),
				team_color: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'products.remove': z.looseObject({
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.list': z.looseObject({
		data: z.array(
			z.looseObject({
				benefits: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							name: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				color: z.string().nullish(),
				criteria: z.array(z.string().nullable()).nullish(),
				features: z.record(z.string(), z.json()).nullish(),
				img: z.string().nullish(),
				is_active: z.boolean().nullish(),
				is_current: z.boolean().nullish(),
				min_threshold: z.union([z.number(), z.string()]).nullish(),
				name: z.string().nullish(),
				next_tier_key: z.string().nullish(),
				order: z.union([z.number(), z.string()]).nullish(),
				prev_tier_key: z.string().nullish(),
				threshold_type: z.string().nullish(),
				tier_collection_key: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			}),
		),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.get': z.looseObject({
		data: z.looseObject({
			tier: z
				.looseObject({
					benefits: z
						.array(
							z.looseObject({
								description: z.string().nullish(),
								name: z.string().nullish(),
								order: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
					color: z.string().nullish(),
					criteria: z.array(z.string().nullable()).nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					img: z.string().nullish(),
					is_active: z.boolean().nullish(),
					is_current: z.boolean().nullish(),
					min_threshold: z.union([z.number(), z.string()]).nullish(),
					name: z.string().nullish(),
					next_tier_key: z.string().nullish(),
					order: z.union([z.number(), z.string()]).nullish(),
					prev_tier_key: z.string().nullish(),
					threshold_type: z.string().nullish(),
					tier_collection_key: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				})
				.nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.create': z.looseObject({
		data: z
			.looseObject({
				benefits: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							name: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				color: z.string().nullish(),
				criteria: z.array(z.string().nullable()).nullish(),
				features: z.record(z.string(), z.json()).nullish(),
				img: z.string().nullish(),
				is_active: z.boolean().nullish(),
				is_current: z.boolean().nullish(),
				min_threshold: z.union([z.number(), z.string()]).nullish(),
				name: z.string().nullish(),
				next_tier_key: z.string().nullish(),
				order: z.union([z.number(), z.string()]).nullish(),
				prev_tier_key: z.string().nullish(),
				threshold_type: z.string().nullish(),
				tier_collection_key: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.rename': z.looseObject({
		data: z
			.looseObject({
				benefits: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							name: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				color: z.string().nullish(),
				criteria: z.array(z.string().nullable()).nullish(),
				features: z.record(z.string(), z.json()).nullish(),
				img: z.string().nullish(),
				is_active: z.boolean().nullish(),
				is_current: z.boolean().nullish(),
				min_threshold: z.union([z.number(), z.string()]).nullish(),
				name: z.string().nullish(),
				next_tier_key: z.string().nullish(),
				order: z.union([z.number(), z.string()]).nullish(),
				prev_tier_key: z.string().nullish(),
				threshold_type: z.string().nullish(),
				tier_collection_key: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.replaceContent': z.looseObject({
		data: z
			.looseObject({
				benefits: z
					.array(
						z.looseObject({
							description: z.string().nullish(),
							name: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				color: z.string().nullish(),
				criteria: z.array(z.string().nullable()).nullish(),
				features: z.record(z.string(), z.json()).nullish(),
				img: z.string().nullish(),
				is_active: z.boolean().nullish(),
				is_current: z.boolean().nullish(),
				min_threshold: z.union([z.number(), z.string()]).nullish(),
				name: z.string().nullish(),
				next_tier_key: z.string().nullish(),
				order: z.union([z.number(), z.string()]).nullish(),
				prev_tier_key: z.string().nullish(),
				threshold_type: z.string().nullish(),
				tier_collection_key: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.listCollections': z.looseObject({
		data: z.looseObject({
			tier_collections: z
				.array(
					z.looseObject({
						created_at: z.union([z.number(), z.string()]).nullish(),
						cycle: z
							.looseObject({
								delay_length: z.union([z.number(), z.string()]).nullish(),
								delay_unit: z.string().nullish(),
								key: z.string().nullish(),
								length: z.union([z.number(), z.string()]).nullish(),
								repeats: z.union([z.number(), z.string()]).nullish(),
								schedule_config: z
									.union([z.record(z.string(), z.json()), z.string()])
									.nullish(),
								unit: z.string().nullish(),
							})
							.nullish(),
						is_active: z.boolean().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
						tiers: z
							.array(
								z.looseObject({
									benefits: z
										.array(
											z.looseObject({
												description: z.json().nullish(),
												name: z.json().nullish(),
												order: z.json().nullish(),
											}),
										)
										.nullish(),
									color: z.string().nullish(),
									criteria: z.array(z.string().nullable()).nullish(),
									features: z.record(z.string(), z.json()).nullish(),
									img: z.string().nullish(),
									is_active: z.boolean().nullish(),
									is_current: z.boolean().nullish(),
									min_threshold: z.union([z.number(), z.string()]).nullish(),
									name: z.string().nullish(),
									next_tier_key: z.string().nullish(),
									order: z.union([z.number(), z.string()]).nullish(),
									prev_tier_key: z.string().nullish(),
									threshold_type: z.string().nullish(),
									tier_collection_key: z.string().nullish(),
									created_at: z.union([z.number(), z.string()]).nullish(),
									key: z.string().nullish(),
									updated_at: z.union([z.number(), z.string()]).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.getCollection': z.looseObject({
		data: z.looseObject({
			tier_collection: z
				.looseObject({
					created_at: z.union([z.number(), z.string()]).nullish(),
					cycle: z
						.looseObject({
							delay_length: z.union([z.number(), z.string()]).nullish(),
							delay_unit: z.string().nullish(),
							key: z.string().nullish(),
							length: z.union([z.number(), z.string()]).nullish(),
							repeats: z.union([z.number(), z.string()]).nullish(),
							schedule_config: z
								.union([z.record(z.string(), z.json()), z.string()])
								.nullish(),
							unit: z.string().nullish(),
						})
						.nullish(),
					is_active: z.boolean().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					tiers: z
						.array(
							z.looseObject({
								benefits: z
									.array(
										z.looseObject({
											description: z.string().nullish(),
											name: z.string().nullish(),
											order: z.union([z.number(), z.string()]).nullish(),
										}),
									)
									.nullish(),
								color: z.string().nullish(),
								criteria: z.array(z.string().nullable()).nullish(),
								features: z.record(z.string(), z.json()).nullish(),
								img: z.string().nullish(),
								is_active: z.boolean().nullish(),
								is_current: z.boolean().nullish(),
								min_threshold: z.union([z.number(), z.string()]).nullish(),
								name: z.string().nullish(),
								next_tier_key: z.string().nullish(),
								order: z.union([z.number(), z.string()]).nullish(),
								prev_tier_key: z.string().nullish(),
								threshold_type: z.string().nullish(),
								tier_collection_key: z.string().nullish(),
								created_at: z.union([z.number(), z.string()]).nullish(),
								key: z.string().nullish(),
								updated_at: z.union([z.number(), z.string()]).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'tiers.createCollection': z.looseObject({
		data: z
			.looseObject({
				created_at: z.union([z.number(), z.string()]).nullish(),
				cycle: z
					.looseObject({
						delay_length: z.union([z.number(), z.string()]).nullish(),
						delay_unit: z.string().nullish(),
						key: z.string().nullish(),
						length: z.union([z.number(), z.string()]).nullish(),
						repeats: z.union([z.number(), z.string()]).nullish(),
						schedule_config: z
							.union([z.record(z.string(), z.json()), z.string()])
							.nullish(),
						unit: z.string().nullish(),
					})
					.nullish(),
				is_active: z.boolean().nullish(),
				key: z.string().nullish(),
				name: z.string().nullish(),
				tiers: z
					.array(
						z.looseObject({
							benefits: z
								.array(
									z.looseObject({
										description: z.string().nullish(),
										name: z.string().nullish(),
										order: z.union([z.number(), z.string()]).nullish(),
									}),
								)
								.nullish(),
							color: z.string().nullish(),
							criteria: z.array(z.string().nullable()).nullish(),
							features: z.record(z.string(), z.json()).nullish(),
							img: z.string().nullish(),
							is_active: z.boolean().nullish(),
							is_current: z.boolean().nullish(),
							min_threshold: z.union([z.number(), z.string()]).nullish(),
							name: z.string().nullish(),
							next_tier_key: z.string().nullish(),
							order: z.union([z.number(), z.string()]).nullish(),
							prev_tier_key: z.string().nullish(),
							threshold_type: z.string().nullish(),
							tier_collection_key: z.string().nullish(),
							created_at: z.union([z.number(), z.string()]).nullish(),
							key: z.string().nullish(),
							updated_at: z.union([z.number(), z.string()]).nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'webhooks.list': z.looseObject({
		data: z.looseObject({
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					events: z.array(z.string().nullable()).nullish(),
					target_url: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
				}),
			),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'webhooks.get': z.looseObject({
		data: z.looseObject({
			events: z.array(z.string().nullable()).nullish(),
			target_url: z.string().nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'webhooks.create': z.looseObject({
		data: z
			.looseObject({
				events: z.array(z.string().nullable()).nullish(),
				target_url: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'webhooks.update': z.looseObject({
		data: z
			.looseObject({
				events: z.array(z.string().nullable()).nullish(),
				target_url: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'webhooks.archive': z.looseObject({
		data: z
			.looseObject({
				events: z.array(z.string().nullable()).nullish(),
				target_url: z.string().nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.list': z.looseObject({
		data: z.looseObject({
			items: z.array(
				z.looseObject({
					company_key: z.string().nullish(),
					created_at: z.union([z.number(), z.string()]).nullish(),
					creator_name: z.string().nullish(),
					default: z.boolean().nullish(),
					key: z.string().nullish(),
					pinned_priority: z.union([z.number(), z.string()]).nullish(),
					report_config: z.record(z.string(), z.json()).nullish(),
					report_name: z.string().nullish(),
					report_type: z.string().nullish(),
					scheduled_export_key: z.string().nullish(),
					updated_at: z.union([z.number(), z.string()]).nullish(),
					updater_name: z.string().nullish(),
				}),
			),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.get': z.looseObject({
		data: z.looseObject({
			company_key: z.string().nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			creator_name: z.string().nullish(),
			default: z.boolean().nullish(),
			key: z.string().nullish(),
			pinned_priority: z.union([z.number(), z.string()]).nullish(),
			report_config: z.record(z.string(), z.json()).nullish(),
			report_name: z.string().nullish(),
			report_type: z.string().nullish(),
			scheduled_export_key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
			updater_name: z.string().nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.export': z.looseObject({
		data: z
			.looseObject({
				admin_user_key: z.string().nullish(),
				configuration: z.record(z.string(), z.json()).nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				error: z.string().nullish(),
				expires_at: z.union([z.number(), z.string()]).nullish(),
				exporter_key: z.string().nullish(),
				file_key: z.string().nullish(),
				file_name: z.string().nullish(),
				file_url: z.string().nullish(),
				files: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				key: z.string().nullish(),
				parent_export_key: z.string().nullish(),
				recipients: z.record(z.string(), z.json()).nullish(),
				report_config: z.record(z.string(), z.json()).nullish(),
				report_type: z.string().nullish(),
				retry_count: z.union([z.number(), z.string()]).nullish(),
				scheduler_key: z.string().nullish(),
				source: z.string().nullish(),
				status: z.string().nullish(),
				target_key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
				vendor_report_configuration_key: z.string().nullish(),
				webhook_target_url: z.string().nullish(),
				zip_file: z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
					})
					.nullish(),
				zip_file_key: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.getExport': z.looseObject({
		data: z.looseObject({
			admin_user_key: z.string().nullish(),
			configuration: z.record(z.string(), z.json()).nullish(),
			created_at: z.union([z.number(), z.string()]).nullish(),
			error: z.string().nullish(),
			expires_at: z.union([z.number(), z.string()]).nullish(),
			exporter_key: z.string().nullish(),
			file_key: z.string().nullish(),
			file_name: z.string().nullish(),
			file_url: z.string().nullish(),
			files: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			key: z.string().nullish(),
			parent_export_key: z.string().nullish(),
			recipients: z.record(z.string(), z.json()).nullish(),
			report_config: z.record(z.string(), z.json()).nullish(),
			report_type: z.string().nullish(),
			retry_count: z.union([z.number(), z.string()]).nullish(),
			scheduler_key: z.string().nullish(),
			source: z.string().nullish(),
			status: z.string().nullish(),
			target_key: z.string().nullish(),
			updated_at: z.union([z.number(), z.string()]).nullish(),
			vendor_report_configuration_key: z.string().nullish(),
			webhook_target_url: z.string().nullish(),
			zip_file: z
				.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
			zip_file_key: z.string().nullish(),
		}),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
	'reports.exportRecords': z.looseObject({
		data: z
			.looseObject({
				admin_user_key: z.string().nullish(),
				configuration: z.record(z.string(), z.json()).nullish(),
				created_at: z.union([z.number(), z.string()]).nullish(),
				error: z.string().nullish(),
				expires_at: z.union([z.number(), z.string()]).nullish(),
				exporter_key: z.string().nullish(),
				file_key: z.string().nullish(),
				file_name: z.string().nullish(),
				file_url: z.string().nullish(),
				files: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							name: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				key: z.string().nullish(),
				parent_export_key: z.string().nullish(),
				recipients: z.record(z.string(), z.json()).nullish(),
				report_config: z.record(z.string(), z.json()).nullish(),
				report_type: z.string().nullish(),
				retry_count: z.union([z.number(), z.string()]).nullish(),
				scheduler_key: z.string().nullish(),
				source: z.string().nullish(),
				status: z.string().nullish(),
				target_key: z.string().nullish(),
				updated_at: z.union([z.number(), z.string()]).nullish(),
				vendor_report_configuration_key: z.string().nullish(),
				webhook_target_url: z.string().nullish(),
				zip_file: z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						url: z.string().nullish(),
					})
					.nullish(),
				zip_file_key: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
		status: z.union([z.number(), z.string()]).nullish(),
	}),
};
