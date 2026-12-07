import { z } from 'zod';

// Generated from the ops table in corsair-brain kits/plugin-gen/v1/configs/sendfox.py: one input schema per operation.

export const ContactsListInput = z.object({
	query: z.string().optional().describe('Search query for filtering contacts'),
	unsubscribed: z.boolean().optional().describe('Filter unsubscribed contacts'),
	email: z.string().optional().describe('Filter by specific email'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('Contacts per page'),
	count_only: z
		.boolean()
		.optional()
		.describe(
			'Return only the number of matching contacts, with no contact records',
		),
	'filter[status]': z
		.enum([
			'active',
			'engaged',
			'inactive',
			'new',
			'unconfirmed',
			'unsubscribed',
			'bounced',
			'bounce_paused',
			'invalid',
		])
		.optional()
		.describe('Engagement status'),
	'filter[last_opened_after]': z
		.string()
		.optional()
		.describe('Contacts whose most recent open is on or after this date'),
	'filter[last_opened_before]': z
		.string()
		.optional()
		.describe(
			'Contacts whose most recent open is before this date. Excludes contacts who never opened — use filter[never_opened] for those.',
		),
	'filter[last_clicked_after]': z
		.string()
		.optional()
		.describe('Contacts whose most recent click is on or after this date'),
	'filter[last_clicked_before]': z
		.string()
		.optional()
		.describe('Contacts whose most recent click is before this date'),
	'filter[last_sent_after]': z
		.string()
		.optional()
		.describe('Contacts last sent to on or after this date'),
	'filter[last_sent_before]': z
		.string()
		.optional()
		.describe('Contacts last sent to before this date'),
	'filter[created_after]': z
		.string()
		.optional()
		.describe('Contacts created on or after this date'),
	'filter[created_before]': z
		.string()
		.optional()
		.describe('Contacts created before this date'),
	'filter[never_opened]': z
		.boolean()
		.optional()
		.describe('Only contacts who have never opened an email'),
	'filter[never_clicked]': z
		.boolean()
		.optional()
		.describe('Only contacts who have never clicked a link'),
	'filter[never_sent]': z
		.boolean()
		.optional()
		.describe('Only contacts who have never been sent an email'),
	'filter[in_list_ids]': z
		.array(z.number().int())
		.optional()
		.describe(
			'Only contacts still subscribed to any of these lists. Members who unsubscribed from the list are not matched, so results may be smaller than before per-list unsubscribe shipped.',
		),
	'filter[not_in_list_ids]': z
		.array(z.number().int())
		.optional()
		.describe(
			'Exclude contacts who are members of any of these lists, whether or not they unsubscribed from it.',
		),
	'filter[tag_ids]': z
		.array(z.number().int())
		.optional()
		.describe(
			'Only contacts still subscribed to any of these tags. Somebody who opted out of the tag keeps it but is not matched. Same rule as filter[in_list_ids]; see the tag_ids note in the bulk-action filter schema.',
		),
	'filter[not_tag_ids]': z
		.array(z.number().int())
		.optional()
		.describe('Exclude contacts carrying any of these tags'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const ContactsCreateInput = z.object({
	email: z.string(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	ip_address: z.string().optional(),
	lists: z
		.array(z.number().int())
		.optional()
		.describe('Array of list IDs to add the contact to'),
	tags: z
		.array(z.number().int())
		.optional()
		.describe(
			'Legacy alias for `lists`. These are list IDs, not contact tag IDs. Use `contact_tags` to tag a contact.',
		),
	contact_tags: z
		.array(z.number().int())
		.max(100)
		.optional()
		.describe(
			"IDs of contact tags (see `/contact-tags`) to add, up to 100. Applies to existing and unsubscribed contacts too; a tag the contact already has is left alone. An ID the account doesn't own returns 400 and nothing is written.",
		),
	contact_fields: z
		.array(
			z.object({ name: z.string().optional(), value: z.string().optional() }),
		)
		.optional(),
	resubscribe: z
		.boolean()
		.optional()
		.describe(
			'Set only when this person just asked to rejoin, such as on your own signup form. Never set it on a sync or import. If they unsubscribed from your account or from one of the given lists, they get a consent email and stay unsubscribed until they confirm it. Confirming covers your account-wide opt-o...',
		),
});

export const ContactsGetInput = z.object({
	id: z.number().int(),
});

export const ContactsUpdateInput = z.object({
	id: z.number().int(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	lists: z
		.array(z.number().int())
		.optional()
		.describe('Array of list IDs (replaces all current list memberships)'),
	contact_fields: z
		.array(
			z.object({
				name: z.string().optional(),
				value: z.string().nullable().optional(),
			}),
		)
		.optional(),
});

export const ContactsDeleteInput = z.object({
	id: z.number().int(),
});

export const ContactsActivityInput = z.object({
	id: z.number().int(),
});

export const ContactsBatchImportInput = z.object({
	contacts: z
		.array(
			z.object({
				email: z.string(),
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				lists: z.array(z.number().int()).optional(),
			}),
		)
		.max(1000),
});

export const ContactsBulkActionInput = z.object({
	action: z.enum([
		'apply_tag',
		'remove_tag',
		'add_to_list',
		'remove_from_list',
	]),
	target_id: z
		.number()
		.int()
		.describe(
			'The tag id (apply_tag/remove_tag) or list id (add_to_list/remove_from_list)',
		),
	dry_run: z
		.boolean()
		.optional()
		.describe('When true, only count the matches — nothing is modified'),
	filter: z
		.object({
			status: z
				.enum([
					'active',
					'engaged',
					'inactive',
					'new',
					'unconfirmed',
					'unsubscribed',
					'bounced',
					'bounce_paused',
					'invalid',
				])
				.optional(),
			last_opened_after: z.string().optional(),
			last_opened_before: z
				.string()
				.optional()
				.describe(
					'Excludes contacts who never opened — use never_opened for those',
				),
			last_clicked_after: z.string().optional(),
			last_clicked_before: z.string().optional(),
			last_sent_after: z.string().optional(),
			last_sent_before: z.string().optional(),
			created_after: z.string().optional(),
			created_before: z.string().optional(),
			never_opened: z.boolean().optional(),
			never_clicked: z.boolean().optional(),
			never_sent: z.boolean().optional(),
			in_list_ids: z
				.array(z.number().int())
				.optional()
				.describe(
					'Contacts currently subscribed to at least one of these lists. Someone who unsubscribed from a list (via the unsubscribe page or the preference page) remains a member of it but is not matched here, so this filter can never reach people who opted out of the list it is built from. Changed with per-l...',
				),
			not_in_list_ids: z
				.array(z.number().int())
				.optional()
				.describe(
					'Contacts with no membership in any of these lists. Membership is what counts here, not subscription status, so someone who unsubscribed from a list is still excluded. A contact who opted out of list A therefore matches neither in_list_ids [A] nor not_in_list_ids [A].',
				),
			tag_ids: z
				.array(z.number().int())
				.optional()
				.describe(
					'Contacts still subscribed to at least one of these tags. Someone who opted out of a tag (by keeping only some lists when they unsubscribed) keeps the tag but is not matched here, so this filter can never reach people who opted out of the tag it is built from. Changed with per-list unsubscribe, fo...',
				),
			not_tag_ids: z
				.array(z.number().int())
				.optional()
				.describe(
					'Contacts carrying none of these tags. Carrying the tag is what counts here, not subscription status, so someone who opted out of a tag is still excluded. A contact who opted out of tag A therefore matches neither tag_ids [A] nor not_tag_ids [A].',
				),
			opened_campaign_id: z
				.number()
				.int()
				.optional()
				.describe('Bulk actions only — not available on GET /contacts'),
			not_opened_campaign_id: z
				.number()
				.int()
				.optional()
				.describe(
					'Contacts the campaign sent to who did not open it. Bulk actions only — not available on GET /contacts',
				),
			clicked_campaign_id: z
				.number()
				.int()
				.optional()
				.describe('Bulk actions only — not available on GET /contacts'),
		})
		.optional()
		.describe(
			'An engagement filter over the account\'s contacts. Every condition is AND-ed. Omitting the object entirely means "all contacts".',
		),
});

export const ContactsGetBulkActionInput = z.object({
	id: z.number().int(),
});

export const ContactsUnsubscribedInput = z.object({
	query: z.string().optional().describe('Search query for filtering contacts'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const ContactsUnsubscribeInput = z.object({
	email: z.string(),
});

export const ContactTagsListInput = z.object({
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const ContactTagsCreateInput = z.object({
	name: z.string(),
	color: z
		.string()
		.optional()
		.describe('Optional brand palette hex color; auto-assigned when omitted.'),
});

export const ContactTagsGetInput = z.object({
	id: z.number().int(),
});

export const ContactTagsUpdateInput = z.object({
	id: z.number().int(),
	name: z.string().optional(),
	color: z.string().optional(),
});

export const ContactTagsDeleteInput = z.object({
	id: z.number().int(),
});

export const ContactsTagsInput = z.object({
	contact_id: z.number().int(),
});

export const ContactsAddTagInput = z.object({
	contact_id: z.number().int(),
	tag_id: z.number().int(),
});

export const ContactsRemoveTagInput = z.object({
	contact_id: z.number().int(),
	tag_id: z.number().int(),
});

export const CampaignsListInput = z.object({
	list_id: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			"Only campaigns addressed to this list, archived lists included. An ID that isn't one of your lists returns an empty page.",
		),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const CampaignsCreateInput = z.object({
	title: z.string(),
	subject: z.string(),
	preview_text: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Inbox preview snippet shown beneath the subject line. Optional.',
		),
	html: z
		.string()
		.describe(
			"Email body HTML content. Unless the campaign uses the Code Your Own layout, tags outside the editor's set are removed on save, along with event-handler attributes (such as onclick) and javascript: links. Paragraphs, images and lists have no margin in the email. If the body has no blank paragraph ...",
		),
	from_name: z
		.string()
		.optional()
		.describe(
			"Required unless the account has saved a default sender in Account Settings. Omitted, it uses that default's name, else the last name sent from, else the account name.",
		),
	from_email: z
		.string()
		.optional()
		.describe(
			'Required unless the account has saved a default From email in Account Settings, which is used when this is omitted.',
		),
	reply_to_email: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Where replies go. Empty uses the account's default reply-to, then `from_email`.",
		),
	scheduled_at: z
		.string()
		.optional()
		.describe(
			'Schedule send time (omit for draft). Must include at least one list.',
		),
	lists: z
		.array(z.number().int())
		.optional()
		.describe('Array of list IDs to send to'),
	excluded_lists: z
		.array(z.number().int())
		.optional()
		.describe(
			'List IDs whose contacts should be excluded from the send. Exclusion wins over inclusion.',
		),
	to_contact_tags: z
		.array(z.number().int())
		.optional()
		.describe(
			'Tag IDs whose contacts should receive the campaign. Can be combined with lists.',
		),
	excluded_contact_tags: z
		.array(z.number().int())
		.optional()
		.describe(
			'Tag IDs whose contacts should be excluded from the send. Exclusion wins over inclusion.',
		),
	web_publish: z
		.boolean()
		.optional()
		.describe(
			'Publish the email to the web on your primary Smart Page once it sends. Requires a Smart Page. Omit it to list the email on every Smart Page whose Newsletters tab is on; send false to keep it off the web.',
		),
	web_gate: z
		.boolean()
		.optional()
		.describe(
			'On a published email, ask new readers for their email address to read past the opening. The account-wide signup requirement in Settings overrides this choice when enabled, including when false is sent or this field is omitted.',
		),
});

export const CampaignsBatchStatsInput = z.object({
	'campaign_ids[]': z
		.array(z.number().int().min(1))
		.min(1)
		.max(100)
		.describe('Repeat campaign_ids[] for each campaign ID.'),
});

export const CampaignsGetInput = z.object({
	id: z.number().int(),
});

export const CampaignsUpdateInput = z.object({
	id: z.number().int(),
	title: z.string().optional(),
	subject: z.string().optional(),
	preview_text: z
		.string()
		.nullable()
		.optional()
		.describe('Inbox preview snippet. Pass null to clear.'),
	html: z
		.string()
		.optional()
		.describe(
			'Email body HTML content. Filtered and spaced on save the same way as when creating a campaign, unless it is the body the campaign already has.',
		),
	from_name: z.string().optional(),
	from_email: z.string().optional(),
	reply_to_email: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Where replies go. Empty uses the account's default reply-to, then `from_email`.",
		),
	scheduled_at: z
		.string()
		.nullable()
		.optional()
		.describe('Set to null to unschedule, or a datetime to schedule'),
	lists: z
		.array(z.number().int())
		.optional()
		.describe('Replaces all list assignments'),
	excluded_lists: z
		.array(z.number().int())
		.optional()
		.describe(
			'Replaces the excluded lists (contacts in these lists are removed from the send).',
		),
	to_contact_tags: z
		.array(z.number().int())
		.optional()
		.describe(
			'Replaces the included tag audience (contacts carrying these tags receive the campaign).',
		),
	excluded_contact_tags: z
		.array(z.number().int())
		.optional()
		.describe(
			'Replaces the excluded tag audience (contacts carrying these tags are removed from the send).',
		),
});

export const CampaignsDeleteInput = z.object({
	id: z.number().int(),
});

export const CampaignsSendInput = z.object({
	id: z.number().int(),
});

export const CampaignsSendTestInput = z.object({
	id: z.number().int(),
	emails: z
		.array(z.string())
		.min(1)
		.max(30)
		.describe('Addresses to deliver the test to. Trimmed and de-duplicated.'),
});

export const CampaignsStatsInput = z.object({
	id: z.number().int(),
	include_link_stats: z
		.boolean()
		.optional()
		.describe('When true, include the link_stats breakdown in the response'),
	link_limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many links to return in link_stats, most-clicked first. Ignored unless include_link_stats is true.',
		),
});

export const CampaignsEngagementInput = z.object({
	id: z.number().int(),
	type: z
		.enum(['openers', 'clickers', 'non_openers', 'bounced', 'unsubscribed'])
		.describe('Which engagement group to list'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('Records per page'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const CampaignsResendInput = z.object({
	id: z.number().int(),
	audience: z.enum(['non_openers', 'openers', 'clickers']),
	subject: z
		.string()
		.optional()
		.describe("Optional new subject line; defaults to the original's"),
	title: z
		.string()
		.optional()
		.describe('Optional internal name; defaults to "Resend: <original title>"'),
	scheduled_at: z
		.string()
		.optional()
		.describe('Optional send time; omit to leave the resend as a draft'),
});

export const FormsListInput = z.object({
	query: z.string().optional().describe('Search query for filtering forms'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const FormsCreateInput = z.object({
	title: z.string(),
	lists: z.array(z.number().int()).describe('Array of list IDs to attach'),
	redirect_url: z
		.string()
		.nullable()
		.optional()
		.describe('URL to redirect to after subscription'),
	gdpr_required: z
		.boolean()
		.optional()
		.describe('Whether GDPR consent checkbox is required'),
});

export const FormsGetInput = z.object({
	id: z.number().int(),
});

export const FormsUpdateInput = z.object({
	id: z.number().int(),
	title: z.string().optional(),
	lists: z
		.array(z.number().int())
		.optional()
		.describe('Replaces all list assignments'),
	redirect_url: z.string().nullable().optional(),
	gdpr_required: z.boolean().optional(),
});

export const FormsDeleteInput = z.object({
	id: z.number().int(),
});

export const AccountMeInput = z.object({});

export const CampaignTemplatesListInput = z.object({
	page: z.number().int().min(1).optional(),
	q: z
		.string()
		.optional()
		.describe(
			'Filter by name using the existing library search (SQL LIKE wildcards are supported).',
		),
});

export const CampaignTemplatesGetInput = z.object({
	id: z.number().int().min(1),
});

export const CampaignSectionsListInput = z.object({
	page: z.number().int().min(1).optional(),
	q: z
		.string()
		.optional()
		.describe(
			'Filter by name using the existing library search (SQL LIKE wildcards are supported).',
		),
});

export const CampaignSectionsGetInput = z.object({
	id: z.number().int().min(1),
});

export const FieldsListInput = z.object({
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const FieldsCreateInput = z
	.object({
		label: z.string().describe('Human-readable field label'),
		contact_field_type_id: z
			.enum([
				'0abe5601-7738-43c8-858f-81911ecf89ee',
				'e43c6471-b3ff-4541-80c5-964c62decd15',
				'fe7dd76c-5113-4159-bc7c-0dbf0ed8d404',
			])
			.optional()
			.describe(
				"UUID of the field's data type. Required unless type is provided; must match type if both are provided.",
			),
		type: z
			.enum(['text', 'number', 'date'])
			.optional()
			.describe(
				'Readable data type; required unless contact_field_type_id is provided.',
			),
	})
	.refine(
		(v) => v.type !== undefined || v.contact_field_type_id !== undefined,
		'Give type (text, number or date) or contact_field_type_id.',
	);

export const FieldsGetInput = z.object({
	id: z.number().int(),
});

export const FieldsUpdateInput = z.object({
	id: z.number().int(),
	label: z.string(),
});

export const FieldsDeleteInput = z.object({
	id: z.number().int(),
});

export const ListsListInput = z.object({
	query: z.string().optional().describe('Search query for filtering lists'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const ListsCreateInput = z.object({
	name: z.string(),
});

export const ListsGetInput = z.object({
	id: z.number().int(),
});

export const ListsUpdateInput = z.object({
	id: z.number().int(),
	name: z.string().optional(),
	public_description: z
		.string()
		.nullable()
		.optional()
		.describe(
			"The name subscribers see on the unsubscribe and preference pages. Blank uses the list's own name.",
		),
	subscriber_description: z
		.string()
		.nullable()
		.optional()
		.describe(
			'What subscribers can expect from this list, shown below its name on those pages. Blank clears it.',
		),
});

export const ListsDeleteInput = z.object({
	id: z.number().int(),
});

export const ListsUnsubscribesInput = z.object({
	list_id: z.number().int(),
	query: z.string().optional().describe('Search query for filtering contacts'),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const ListsUnsubscribeContactInput = z.object({
	list_id: z.number().int(),
	email: z.string().describe('Email address of a contact already on this list'),
});

export const ListsContactsInput = z.object({
	list_id: z.number().int(),
	query: z.string().optional().describe('Search query for filtering contacts'),
	status: z
		.enum(['subscribed', 'unsubscribed'])
		.optional()
		.describe(
			'Optional. Omit for every member, which is the long-standing behaviour of this endpoint. `subscribed` returns members who can still be mailed from this list; `unsubscribed` returns members who have stopped it, whether by leaving this list or by unsubscribing from the account. The two do not sum to...',
		),
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const ListsAddContactInput = z.object({
	list_id: z.number().int(),
	contact_id: z.number().int().describe('ID of the contact to add'),
});

export const ListsRemoveContactInput = z.object({
	list_id: z.number().int(),
	contact_id: z.number().int(),
});

export const DomainsListInput = z.object({
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const DomainsCreateInput = z.object({
	domain: z
		.string()
		.describe('Domain name (e.g., example.com). Do not include @ or protocol.'),
});

export const DomainsGetInput = z.object({
	id: z.number().int(),
});

export const DomainsDeleteInput = z.object({
	id: z.number().int(),
});

export const DomainsValidateInput = z.object({
	id: z.number().int(),
});

export const AutomationsListInput = z.object({
	page: z.number().int().min(1).optional().describe('Page number, from 1.'),
});

export const AutomationsCreateInput = z
	.object({
		title: z.string(),
		trigger_type: z
			.enum(['apply_list', 'apply_tag', 'open_campaign', 'click_campaign'])
			.optional(),
		trigger_list_id: z
			.number()
			.int()
			.optional()
			.describe('Required when trigger_type is apply_list'),
		trigger_contact_tag_id: z
			.number()
			.int()
			.optional()
			.describe('Required when trigger_type is apply_tag'),
		trigger_campaign_id: z
			.number()
			.int()
			.optional()
			.describe(
				'Required when trigger_type is open_campaign or click_campaign. Any campaign you own, sent or not yet sent, including an email inside another automation.',
			),
		active: z.boolean().optional(),
	})
	.refine(
		(v) =>
			!v.trigger_type ||
			(v.trigger_type === 'apply_list'
				? v.trigger_list_id !== undefined
				: v.trigger_type === 'apply_tag'
					? v.trigger_contact_tag_id !== undefined
					: v.trigger_campaign_id !== undefined),
		'Give the id the trigger needs: trigger_list_id for apply_list, trigger_contact_tag_id for apply_tag, trigger_campaign_id for open_campaign or click_campaign.',
	);

export const AutomationsGetInput = z.object({
	id: z.number().int(),
});

export const AutomationsUpdateInput = z
	.object({
		id: z.number().int(),
		title: z.string().optional(),
		active: z.boolean().optional(),
		trigger_type: z
			.enum(['apply_list', 'apply_tag', 'open_campaign', 'click_campaign'])
			.optional(),
		trigger_list_id: z
			.number()
			.int()
			.optional()
			.describe('Required when trigger_type is apply_list'),
		trigger_contact_tag_id: z
			.number()
			.int()
			.optional()
			.describe('Required when trigger_type is apply_tag'),
		trigger_campaign_id: z
			.number()
			.int()
			.optional()
			.describe(
				'Required when trigger_type is open_campaign or click_campaign',
			),
	})
	.refine(
		(v) =>
			!v.trigger_type ||
			(v.trigger_type === 'apply_list'
				? v.trigger_list_id !== undefined
				: v.trigger_type === 'apply_tag'
					? v.trigger_contact_tag_id !== undefined
					: v.trigger_campaign_id !== undefined),
		'Give the id the trigger needs: trigger_list_id for apply_list, trigger_contact_tag_id for apply_tag, trigger_campaign_id for open_campaign or click_campaign.',
	);

export const AutomationsDeleteInput = z.object({
	id: z.number().int(),
});

export const AutomationsAddEmailInput = z.object({
	id: z.number().int(),
	subject: z
		.string()
		.describe(
			'Can use personalization tags, such as `{{contact.first_name | there}}`.',
		),
	preview_text: z.string().nullable().optional().describe('Inbox preview text'),
	html: z
		.string()
		.describe(
			'Can use personalization tags. SendFox adds the unsubscribe footer. Paragraphs are spaced on save the same way as when creating a campaign.',
		),
	from_name: z
		.string()
		.optional()
		.describe(
			'Required unless the account has saved a default sender in Account Settings.',
		),
	from_email: z
		.string()
		.optional()
		.describe(
			'Required unless the account has saved a default sender in Account Settings.',
		),
	reply_to_email: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Where replies go. Empty uses the account's default reply-to, then `from_email`.",
		),
	delay_hours: z
		.number()
		.int()
		.min(0)
		.max(5000)
		.optional()
		.describe(
			'Hours to wait before sending (default 24, first email defaults to 0)',
		),
});

export const AutomationEmailsUpdateInput = z.object({
	id: z.number().int(),
	subject: z
		.string()
		.optional()
		.describe(
			'Can use personalization tags, such as `{{contact.first_name | there}}`.',
		),
	preview_text: z.string().nullable().optional().describe('Inbox preview text'),
	html: z
		.string()
		.optional()
		.describe(
			'Can use personalization tags. SendFox adds the unsubscribe footer. Paragraphs are spaced on save the same way as when creating a campaign.',
		),
	from_name: z.string().optional(),
	from_email: z.string().optional(),
	reply_to_email: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Where replies go. Empty uses the account's default reply-to, then `from_email`.",
		),
	delay_hours: z.number().int().min(0).max(5000).optional(),
	send_order: z.number().int().min(1).optional(),
});

export const AutomationEmailsDeleteInput = z.object({
	id: z.number().int(),
});

export const AutomationEmailsAddActionInput = z
	.object({
		id: z.number().int(),
		event: z.enum(['send', 'open', 'click']),
		action: z.enum(['add', 'remove']),
		contact_tag_id: z.number().int().min(1).optional(),
		list_id: z.number().int().min(1).optional(),
		link_url: z
			.string()
			.optional()
			.describe(
				'Click event only. Run for this link, as written in the email. Omit for any link.',
			),
		ends_automation: z.boolean().optional(),
	})
	.refine(
		(v) => (v.contact_tag_id === undefined) !== (v.list_id === undefined),
		'Give exactly one target: contact_tag_id or list_id.',
	);

export const AutomationEmailActionsDeleteInput = z.object({
	id: z.number().int(),
});

const RECIPIENT_LIMIT_MESSAGE =
	'to, cc and bcc together may hold at most 10 addresses.';
const withinRecipientLimit = (v: {
	to: string[];
	cc?: string[] | undefined;
	bcc?: string[] | undefined;
}) => v.to.length + (v.cc?.length ?? 0) + (v.bcc?.length ?? 0) <= 10;
const BODY_MESSAGE = 'Send html, text, or both.';
const hasBody = (v: { html?: string | undefined; text?: string | undefined }) =>
	v.html !== undefined || v.text !== undefined;

export const TransactionalSendInput = z
	.object({
		idempotencyKey: z.string().min(1).max(256).optional(),
		from: z
			.string()
			.describe(
				'Sender. Either an address or a display name followed by one in angle brackets. The domain must be plain ASCII (for an internationalized domain, use its punycode form, starting xn--) and verified under Account > Domains (a subdomain of a verified domain also works), or be the sandbox sender `onboa...',
			),
		to: z
			.array(z.string())
			.min(1)
			.max(10)
			.describe(
				"1 to 10 addresses. to, cc and bcc together may hold at most 10, and every address counts as one email against your plan's sends, so a message to three people uses three.",
			),
		cc: z.array(z.string()).max(10).optional(),
		bcc: z
			.array(z.string())
			.max(2)
			.optional()
			.describe('At most 2 addresses; counts toward the 10-address total.'),
		reply_to: z.string().nullable().optional(),
		subject: z.string(),
		html: z
			.string()
			.optional()
			.describe(
				'HTML body, at most 500 KB (UTF-8 bytes). Send html, text, or both.',
			),
		text: z
			.string()
			.optional()
			.describe(
				'Plain-text body, at most 100 KB (UTF-8 bytes). Send html, text, or both.',
			),
		tag: z
			.string()
			.nullable()
			.optional()
			.describe(
				'A label for grouping in the dashboard, for per-tag open/click tracking switches, and for per-tag alerts. Lowercase letters, digits, dots, dashes and underscores. Messages without a tag are grouped by subject. Tags that look like authentication mail (`login_code`, `password_reset`, `otp`, ...) can...',
			),
		headers: z
			.record(z.string(), z.unknown())
			.nullable()
			.optional()
			.describe(
				'Custom headers, at most 20, as `{"Name": "value"}`. Allowed: `List-Unsubscribe`, `List-Unsubscribe-Post`, `List-Id`, `X-Entity-Ref-ID`, `References`, `In-Reply-To`, and any other `X-*` header except `X-SendFox-*` and `X-SG-*`. Headers SendFox or SendGrid set (`From`, `To`, `Cc`, `Bcc`, `Reply-To`...',
			),
		attachments: z
			.array(
				z.object({
					filename: z.string(),
					content: z.string().describe('The file, base64-encoded.'),
					content_type: z.string().optional(),
				}),
			)
			.max(10)
			.nullable()
			.optional()
			.describe(
				'Files to attach, at most 10 and 5 MB in total once decoded. Each is `{filename, content, content_type?}` with `content` the file in base64 (line breaks are fine). `content_type` is guessed from the extension when omitted and may carry parameters, like `text/calendar; method=REQUEST` for a calenda...',
			),
	})
	.refine(withinRecipientLimit, RECIPIENT_LIMIT_MESSAGE)
	.refine(hasBody, BODY_MESSAGE);

export const TransactionalListInput = z.object({
	status: z
		.enum([
			'queued',
			'sent',
			'delivered',
			'bounced',
			'complained',
			'failed',
			'suppressed',
		])
		.optional(),
	tag: z.string().optional(),
	to: z.string().optional().describe('Exact match on the first `to` address.'),
	mode: z.enum(['live', 'test']).optional(),
	page: z.number().int().optional(),
	per_page: z.number().int().max(100).optional(),
});

export const TransactionalSendBatchInput = z.object({
	idempotencyKey: z.string().min(1).max(256).optional(),
	emails: z
		.array(
			z
				.object({
					from: z
						.string()
						.describe(
							'Sender. Either an address or a display name followed by one in angle brackets. The domain must be plain ASCII (for an internationalized domain, use its punycode form, starting xn--) and verified under Account > Domains (a subdomain of a verified domain also works), or be the sandbox sender `onboa...',
						),
					to: z
						.array(z.string())
						.min(1)
						.max(10)
						.describe(
							"1 to 10 addresses. to, cc and bcc together may hold at most 10, and every address counts as one email against your plan's sends, so a message to three people uses three.",
						),
					cc: z.array(z.string()).max(10).optional(),
					bcc: z
						.array(z.string())
						.max(2)
						.optional()
						.describe(
							'At most 2 addresses; counts toward the 10-address total.',
						),
					reply_to: z.string().nullable().optional(),
					subject: z.string(),
					html: z
						.string()
						.optional()
						.describe(
							'HTML body, at most 500 KB (UTF-8 bytes). Send html, text, or both.',
						),
					text: z
						.string()
						.optional()
						.describe(
							'Plain-text body, at most 100 KB (UTF-8 bytes). Send html, text, or both.',
						),
					tag: z
						.string()
						.nullable()
						.optional()
						.describe(
							'A label for grouping in the dashboard, for per-tag open/click tracking switches, and for per-tag alerts. Lowercase letters, digits, dots, dashes and underscores. Messages without a tag are grouped by subject. Tags that look like authentication mail (`login_code`, `password_reset`, `otp`, ...) can...',
						),
					headers: z
						.record(z.string(), z.unknown())
						.nullable()
						.optional()
						.describe(
							'Custom headers, at most 20, as `{"Name": "value"}`. Allowed: `List-Unsubscribe`, `List-Unsubscribe-Post`, `List-Id`, `X-Entity-Ref-ID`, `References`, `In-Reply-To`, and any other `X-*` header except `X-SendFox-*` and `X-SG-*`. Headers SendFox or SendGrid set (`From`, `To`, `Cc`, `Bcc`, `Reply-To`...',
						),
					attachments: z
						.array(
							z.object({
								filename: z.string(),
								content: z.string().describe('The file, base64-encoded.'),
								content_type: z.string().optional(),
							}),
						)
						.max(10)
						.nullable()
						.optional()
						.describe(
							'Files to attach, at most 10 and 5 MB in total once decoded. Each is `{filename, content, content_type?}` with `content` the file in base64 (line breaks are fine). `content_type` is guessed from the extension when omitted and may carry parameters, like `text/calendar; method=REQUEST` for a calenda...',
						),
					idempotency_key: z
						.string()
						.min(1)
						.max(256)
						.optional()
						.describe(
							'Optional, unique per logical email. Works like the `Idempotency-Key` header on the single route: within 24 hours the same key with the same item returns the original message (`replayed: true`); a different item is a per-item `invalid_idempotent_request` error.',
						),
				})
				.refine(withinRecipientLimit, RECIPIENT_LIMIT_MESSAGE)
				.refine(hasBody, BODY_MESSAGE),
		)
		.min(1)
		.max(100)
		.describe(
			'1 to 100 emails. Each item takes the same fields as `POST /transactional/emails` plus an optional `idempotency_key`. The `html` and `text` of all items together may total at most 5 MB.',
		),
});

export const TransactionalGetInput = z.object({
	id: z.string(),
});
