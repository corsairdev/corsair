import { z } from 'zod';

/**
 * Response shapes of the SendFox API, generated from https://sendfox.com/openapi.yaml
 * (kits/plugin-gen/v1/configs/sendfox.py). Lenient: every field optional and
 * nullable, enums read as strings, unknown fields kept.
 */

export const AutomationEmailActionSchema = z
	.object({
		id: z.number().nullish(),
		automation_email_id: z.number().nullish(),
		event: z.string().nullish(),
		action: z.string().nullish(),
		contact_tag_id: z.number().nullable().nullish(),
		list_id: z.number().nullable().nullish(),
		link_url: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'For a click action, the only link that runs it. Null means any link.',
			),
		ends_automation: z
			.boolean()
			.nullish()
			.describe('Whether this also takes the contact out of the automation.'),
	})
	.loose();

export const CampaignSchema = z
	.object({
		id: z.number().nullish(),
		title: z.string().nullish(),
		subject: z.string().nullish(),
		preview_text: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'Inbox preview snippet shown beneath the subject line in most email clients.',
			),
		html: z.string().nullish(),
		from_name: z.string().nullish(),
		from_email: z.string().nullish(),
		reply_to_email: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"Where replies go. Empty uses the account's default reply-to, then `from_email`.",
			),
		scheduled_at: z.string().nullable().nullish(),
		sent_at: z.string().nullable().nullish(),
		timezone: z.string().nullish(),
		lists: z
			.array(
				z
					.object({ id: z.number().nullish(), name: z.string().nullish() })
					.loose(),
			)
			.nullish()
			.describe(
				'The lists this campaign is addressed to, including any archived since, which `GET /lists` no longer returns. `GET /campaigns` returns only `id` and `name`, so compare against `GET /lists` to spot an archived one.',
			),
		is_web_gated: z
			.boolean()
			.nullish()
			.describe(
				'The saved per-issue signup requirement. Applies only to published web issues. If the account-wide signup requirement is enabled in Settings, the public page requires signup even when this field is false.',
			),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const AutomationItemSchema = z
	.object({
		id: z.number().nullish(),
		type: z.string().nullish(),
		automation_id: z.number().nullish(),
		campaign_id: z
			.number()
			.nullable()
			.nullish()
			.describe("The step's email. Null for a condition."),
		parent_item_id: z
			.number()
			.nullable()
			.nullish()
			.describe(
				"The condition this step's path belongs to. Null for a step in the main flow.",
			),
		branch: z.string().nullable().nullish(),
		delay_hours: z
			.number()
			.nullish()
			.describe(
				'Hours to wait before this step. For a condition, the wait before the contact is checked.',
			),
		send_order: z.number().nullish(),
		condition_type: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'What a condition checks. "Previous" is the nearest email before the condition.',
			),
		condition_list_id: z.number().nullable().nullish(),
		condition_contact_tag_id: z.number().nullable().nullish(),
		condition_email_link_id: z
			.number()
			.nullable()
			.nullish()
			.describe(
				'For clicked_previous, the link that must be clicked. Null means any link.',
			),
		yes_path_ends: z
			.boolean()
			.nullish()
			.describe(
				'Whether contacts leave the automation at the end of the Yes path, instead of continuing after the condition.',
			),
		no_path_ends: z
			.boolean()
			.nullish()
			.describe(
				'Whether contacts leave the automation at the end of the No path, instead of continuing after the condition.',
			),
		campaign: CampaignSchema.nullish(),
		actions: z
			.array(AutomationEmailActionSchema)
			.nullish()
			.describe(
				'Returned by GET /automations/{id}. What runs when this email is sent, opened or clicked.',
			),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const AutomationTriggerSchema = z
	.object({
		id: z.number().nullish(),
		automation_id: z.number().nullish(),
		type: z
			.string()
			.nullish()
			.describe(
				'What starts the automation: a contact joining list_id (apply_list), being given contact_tag_id (apply_tag), opening campaign_id (open_campaign), or clicking a link in campaign_id (click_campaign). A contact is enrolled once per automation; a click also counts as an open.',
			),
		list_id: z.number().nullable().nullish(),
		contact_tag_id: z
			.number()
			.nullable()
			.nullish()
			.describe(
				'Set for apply_tag triggers; the automation starts when a contact is given this tag',
			),
		campaign_id: z
			.number()
			.nullable()
			.nullish()
			.describe(
				'Set for open_campaign and click_campaign triggers; the campaign whose opens or clicks start the automation',
			),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const AutomationSchema = z
	.object({
		id: z.number().nullish(),
		user_id: z.number().nullish(),
		title: z.string().nullish(),
		active: z.boolean().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		automation_triggers: z.array(AutomationTriggerSchema).nullish(),
		automation_items: z.array(AutomationItemSchema).nullish(),
	})
	.loose();

export const BatchResultSchema = z
	.object({ created: z.number().nullish(), updated: z.number().nullish() })
	.loose();

export const BulkContactActionSchema = z
	.object({
		id: z.number().nullish(),
		status: z.string().nullish(),
		action: z.string().nullish(),
		target_id: z.number().nullish(),
		dry_run: z.boolean().nullish(),
		filter: z
			.string()
			.nullish()
			.describe('Human-readable rendering of the filter that was applied'),
		matched_count: z
			.number()
			.nullable()
			.nullish()
			.describe('Number of contacts the filter matched; null until counted'),
		processed_count: z.number().nullish(),
		error: z.string().nullable().nullish(),
		started_at: z.string().nullable().nullish(),
		completed_at: z.string().nullable().nullish(),
	})
	.loose();

export const CampaignSectionSchema = z
	.object({
		id: z.number().nullish(),
		name: z.string().nullish(),
		html: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
	})
	.loose();

export const CampaignStatsSchema = z
	.object({
		link_stats: z
			.array(
				z
					.object({ url: z.string().nullish(), clicks: z.number().nullish() })
					.loose(),
			)
			.nullish()
			.describe(
				"The campaign's links ranked by click count, most-clicked first. Present only when include_link_stats is true — it is the one part of this payload that queries rather than reading a stored counter.",
			),
		sent_count: z.number().nullish(),
		unique_open_count: z.number().nullish(),
		unique_click_count: z.number().nullish(),
		unsubscribe_count: z.number().nullish(),
		bounce_count: z.number().nullish(),
		spam_count: z.number().nullish(),
		open_rate: z.number().nullish(),
		click_rate: z.number().nullish(),
		unsubscribe_rate: z.number().nullish(),
		bounce_rate: z.number().nullish(),
		spam_rate: z.number().nullish(),
	})
	.loose();

export const CampaignTemplateSchema = z
	.object({
		id: z.number().nullish(),
		name: z.string().nullish(),
		html: z.string().nullable().nullish(),
		created_at: z.string().nullable().nullish(),
		updated_at: z.string().nullable().nullish(),
		subject: z.string().nullable().nullish(),
		preview_text: z.string().nullable().nullish(),
		campaign_layout_id: z.string().nullable().nullish(),
	})
	.loose();

export const ContactSchema = z
	.object({
		id: z.number().nullish(),
		email: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		ip_address: z.string().nullish(),
		unsubscribed_at: z.string().nullable().nullish(),
		bounced_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"When this address hard bounced. A hard bounce also sets unsubscribed_at. If unsubscribed_at is null, or far from this date, the bounce isn't what's stopping their email; they were resubscribed or opted out separately.",
			),
		bounce_paused_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'When this contact was last paused for repeated bounces. Can remain set after the pause has ended; read bounce_paused_until to tell.',
			),
		bounce_paused_until: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"When the current repeated-bounce pause ends. Null if the contact isn't paused, or has since unsubscribed or become invalid, since no retry is coming.",
			),
		invalid_at: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"When this address was found to be invalid. It isn't mailed while this is set.",
			),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const ContactListSchema = z
	.object({
		id: z.number().nullish(),
		name: z.string().nullish(),
		user_id: z.number().nullish(),
		subscribed_contacts_count: z
			.number()
			.nullish()
			.describe(
				'Members who can still be mailed from this list. Excludes anyone who unsubscribed from the list itself as well as anyone who unsubscribed from the account.',
			),
		unsubscribed_contacts_count: z
			.number()
			.nullish()
			.describe(
				"Members who have stopped this list, by either the account-wide unsubscribe or this list's own. A hard bounce is included, because bouncing sets the account-wide flag. These two counts do not sum to total membership: an address flagged invalid is in neither.",
			),
		public_description: z
			.string()
			.nullable()
			.nullish()
			.describe(
				"The name subscribers see for this list on the unsubscribe and preference pages, or null to show the list's own name.",
			),
		subscriber_description: z
			.string()
			.nullable()
			.nullish()
			.describe(
				'What subscribers can expect from this list, shown below its name on the unsubscribe and preference pages. Returned by `GET /lists/{id}` and `PATCH /lists/{id}` only, not when lists are listed or embedded in a contact.',
			),
		average_email_open_percent: z.number().nullish(),
		average_email_click_percent: z.number().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const ContactTagSchema = z
	.object({
		id: z.number().nullish(),
		user_id: z.number().nullish(),
		name: z.string().nullish(),
		color: z
			.string()
			.nullish()
			.describe('Brand palette hex color (e.g. "#FF644D").'),
		contacts_count: z
			.number()
			.nullish()
			.describe('Number of contacts carrying the tag (included on list/show).'),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const ContactListMembershipSchema = ContactListSchema.and(
	z
		.object({
			list_unsubscribed_at: z
				.string()
				.nullable()
				.nullish()
				.describe(
					"When this contact left this list, or null if they have not. They stay in `lists` either way, because leaving a list does not end membership. To know whether they can be mailed from a list, check that this is null AND the contact's own `unsubscribed_at` (the account-wide opt-out) and `invalid_at` ...",
				),
		})
		.loose(),
);

export const ContactWithListsSchema = ContactSchema.and(
	z
		.object({
			lists: z
				.array(ContactListMembershipSchema)
				.nullish()
				.describe(
					'The lists this contact belongs to, each with its own `list_unsubscribed_at`.',
				),
		})
		.loose(),
);

export const FormSchema = z
	.object({
		id: z.number().nullish(),
		title: z.string().nullish(),
		landing_page_id: z.number().nullable().nullish(),
		redirect_url: z.string().nullable().nullish(),
		gdpr_required: z.boolean().nullish(),
		url: z.string().nullish().describe('Public subscribe URL'),
		lists: z
			.array(ContactListSchema)
			.nullish()
			.describe('Attached lists (included on create/update)'),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const TransactionalBatchResultSchema = z
	.object({
		index: z.number().nullish(),
		id: z.string().nullish(),
		status: z.string().nullish(),
		replayed: z
			.boolean()
			.nullish()
			.describe(
				"Present (`true`) when the item's `idempotency_key` matched an earlier email.",
			),
		error: z
			.object({
				status: z.number().nullish(),
				name: z.string().nullish(),
				message: z.string().nullish(),
				fix: z.string().nullish(),
				link: z.string().nullish(),
				errors: z
					.record(z.string(), z.unknown())
					.nullish()
					.describe('Field errors, on `validation_error` only.'),
			})
			.loose()
			.nullish(),
	})
	.loose();

export const TransactionalEventSchema = z
	.object({
		event: z.string().nullish(),
		occurred_at: z.string().nullish(),
		reason: z
			.string()
			.nullable()
			.nullish()
			.describe("The receiving server's response, when there is one."),
		status: z
			.string()
			.nullable()
			.nullish()
			.describe('SMTP status code, when there is one (e.g. 5.1.1).'),
	})
	.loose();

export const TransactionalMessageSchema = z
	.object({
		id: z
			.string()
			.nullish()
			.describe(
				'Opaque message id (`tm_` and 24 hex characters). Store it as a string; it is random, not sequential.',
			),
		status: z.string().nullish(),
		mode: z
			.string()
			.nullish()
			.describe(
				'test for messages to the sandbox test addresses, which never reach a mailbox and are never counted.',
			),
		from: z.string().nullish(),
		to: z.array(z.string()).nullish(),
		cc: z.array(z.string()).nullish(),
		bcc: z.array(z.string()).nullish(),
		reply_to: z.string().nullable().nullish(),
		subject: z.string().nullish(),
		tag: z.string().nullable().nullish(),
		headers: z
			.record(z.string(), z.unknown())
			.nullish()
			.describe(
				'The custom headers the email was sent with; `{}` when there were none.',
			),
		attachments: z
			.array(
				z
					.object({
						filename: z.string().nullish(),
						content_type: z.string().nullish(),
						size: z.number().nullish().describe('Decoded size in bytes.'),
					})
					.loose(),
			)
			.nullish()
			.describe(
				'Only on `GET /transactional/emails/{id}`. The files sent with the email (never their content).',
			),
		idempotency_key: z.string().nullable().nullish(),
		failure: z
			.object({ name: z.string().nullish(), message: z.string().nullish() })
			.loose()
			.nullish(),
		accepted_at: z.string().nullish(),
		sent_at: z.string().nullable().nullish(),
		delivered_at: z.string().nullable().nullish(),
		failed_at: z.string().nullable().nullish(),
		created_at: z.string().nullish(),
		events: z
			.array(TransactionalEventSchema)
			.nullish()
			.describe('Present on GET /transactional/emails/{id} only.'),
	})
	.loose();

export const UserSchema = z
	.object({
		id: z.number().nullish(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		contacts_count: z.number().nullish(),
		contact_limit: z.number().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const UserContactFieldSchema = z
	.object({
		id: z.number().nullish(),
		label: z.string().nullish().describe('Human-readable field label'),
		name: z
			.string()
			.nullish()
			.describe('Machine-readable slug (auto-generated from label)'),
		type: z.string().nullish().describe('Field type'),
	})
	.loose();

export const WhitelabelDomainSchema = z
	.object({
		id: z.number().nullish(),
		domain: z.string().nullish(),
		sendgrid_whitelabel_domain_id: z.number().nullable().nullish(),
		validated_at: z.string().nullable().nullish(),
		dns: z
			.record(z.string(), z.unknown())
			.nullish()
			.describe('DNS records from SendGrid (included on show)'),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
	})
	.loose();

export const ContactsListOutputSchema = z.union([
	z
		.object({
			data: z.array(ContactWithListsSchema).nullish(),
			current_page: z.number().nullish(),
			total: z.number().nullish(),
			per_page: z.number().nullish(),
		})
		.loose(),
	z
		.object({
			count: z.number().nullish(),
			filter: z
				.string()
				.nullish()
				.describe('Human-readable rendering of the filter that was applied'),
		})
		.loose(),
]);

export const ContactsCreateOutputSchema = ContactSchema.and(
	z
		.object({
			created: z
				.boolean()
				.nullish()
				.describe(
					'True only when this request added a new contact. False for an existing or restored contact.',
				),
			subscription_status: z
				.string()
				.nullish()
				.describe(
					"Account-wide status after this request. `unconfirmed` means the account requires double opt-in and campaigns skip this contact until they answer the confirmation email. `bounce_paused` means repeated bounces paused them for now; they're retried when the pause ends. `bounced` means a hard bounce u...",
				),
			resubscribe_confirmation_sent: z
				.boolean()
				.nullish()
				.describe(
					'Whether a consent email was sent. The contact is unchanged until they confirm it.',
				),
			resubscribe_confirmation_reason: z
				.string()
				.nullable()
				.nullish()
				.describe('Why no email was sent. Null when one was.'),
		})
		.loose(),
);

export const ContactsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const ContactsActivityOutputSchema = z
	.object({
		contact: z
			.object({
				last_sent_at: z.string().nullable().nullish(),
				last_opened_at: z.string().nullable().nullish(),
				last_clicked_at: z.string().nullable().nullish(),
				unsubscribed_at: z.string().nullable().nullish(),
				bounced_at: z.string().nullable().nullish(),
			})
			.loose()
			.nullish(),
		deliverables: z
			.object({
				data: z
					.array(
						z
							.object({
								campaign_title: z.string().nullish(),
								campaign_id: z.number().nullish(),
								sent_at: z.string().nullable().nullish(),
								opened_at: z.string().nullable().nullish(),
								clicked_at: z.string().nullable().nullish(),
								bounced_at: z.string().nullable().nullish(),
								unsubscribed_at: z.string().nullable().nullish(),
								spam_at: z.string().nullable().nullish(),
							})
							.loose(),
					)
					.nullish(),
			})
			.loose()
			.nullish(),
	})
	.loose();

export const ContactsUnsubscribedOutputSchema = z
	.object({
		data: z.array(ContactWithListsSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const ContactTagsListOutputSchema = z
	.object({
		data: z.array(ContactTagSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const ContactTagsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const ContactsTagsOutputSchema = z.array(ContactTagSchema);

export const ContactsAddTagOutputSchema = z.array(ContactTagSchema);

export const ContactsRemoveTagOutputSchema = z.array(ContactTagSchema);

export const CampaignsListOutputSchema = z
	.object({
		data: z.array(CampaignSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const CampaignsBatchStatsOutputSchema = z
	.object({
		data: z
			.array(
				CampaignStatsSchema.and(z.object({ id: z.number().nullish() }).loose()),
			)
			.nullish(),
	})
	.loose();

export const CampaignsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const CampaignsSendTestOutputSchema = z
	.object({
		sent: z.boolean().nullish(),
		campaign_id: z.number().nullish(),
		sent_to: z
			.array(z.string())
			.nullish()
			.describe('The addresses the test actually went to'),
		notice: z
			.string()
			.nullable()
			.nullish()
			.describe("Set when the test was narrowed to the account's own address"),
	})
	.loose();

export const CampaignsEngagementOutputSchema = z
	.object({
		data: z
			.array(
				z
					.object({
						id: z.number().nullish(),
						contact_id: z.number().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullable().nullish(),
						last_name: z.string().nullable().nullish(),
						sent_at: z.string().nullable().nullish(),
						opened_at: z.string().nullable().nullish(),
						clicked_at: z.string().nullable().nullish(),
						bounced_at: z.string().nullable().nullish(),
						unsubscribed_at: z.string().nullable().nullish(),
					})
					.loose(),
			)
			.nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const FormsListOutputSchema = z
	.object({
		data: z.array(FormSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const FormsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const CampaignTemplatesListOutputSchema = z
	.object({
		data: z.array(CampaignTemplateSchema).nullish(),
		current_page: z.number().nullish(),
		per_page: z.number().nullish(),
		total: z.number().nullish(),
		last_page: z.number().nullish(),
		next_page_url: z.string().nullable().nullish(),
		prev_page_url: z.string().nullable().nullish(),
	})
	.loose();

export const CampaignSectionsListOutputSchema = z
	.object({
		data: z.array(CampaignSectionSchema).nullish(),
		current_page: z.number().nullish(),
		per_page: z.number().nullish(),
		total: z.number().nullish(),
		last_page: z.number().nullish(),
		next_page_url: z.string().nullable().nullish(),
		prev_page_url: z.string().nullable().nullish(),
	})
	.loose();

export const FieldsListOutputSchema = z
	.object({
		data: z.array(UserContactFieldSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const FieldsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const ListsListOutputSchema = z
	.object({
		data: z.array(ContactListSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const ListsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const ListsUnsubscribesOutputSchema = z
	.object({
		data: z
			.array(
				ContactSchema.and(
					z
						.object({
							list_unsubscribed_at: z
								.string()
								.nullable()
								.nullish()
								.describe(
									'When they stopped THIS list. Null if they never named it and only hold an account-wide unsubscribe.',
								),
							unsubscribed_scope: z
								.string()
								.nullish()
								.describe(
									"`list` they left this list only; `account` they unsubscribed from everything without naming this list; `both` they hold both marks, which is what clicking unsubscribe in one of this list's emails produces.",
								),
						})
						.loose(),
				),
			)
			.nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const ListsUnsubscribeContactOutputSchema = ContactSchema.and(
	z
		.object({
			list_unsubscribed_at: z
				.string()
				.nullish()
				.describe('When they stopped this list.'),
			unsubscribed_scope: z.string().nullish(),
		})
		.loose(),
);

export const ListsContactsOutputSchema = z
	.object({
		data: z
			.array(
				ContactSchema.and(
					z
						.object({
							list_unsubscribed_at: z
								.string()
								.nullable()
								.nullish()
								.describe(
									'When they left THIS list, or null if they have not. A member with a stamp here is not mailed from this list, even though `unsubscribed_at` (account-wide) may be null. To know whether they can be mailed from it, check that this, `unsubscribed_at` and `invalid_at` are all null.',
								),
						})
						.loose(),
				),
			)
			.nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const DomainsListOutputSchema = z
	.object({
		data: z.array(WhitelabelDomainSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const DomainsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const DomainsValidateOutputSchema = z
	.object({
		message: z.string().nullish(),
		valid: z.boolean().nullish(),
		domain: WhitelabelDomainSchema.nullish(),
	})
	.loose();

export const AutomationsListOutputSchema = z
	.object({
		data: z.array(AutomationSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const AutomationsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const AutomationEmailsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const AutomationEmailActionsDeleteOutputSchema = z
	.object({ message: z.string().nullish() })
	.loose();

export const TransactionalSendOutputSchema = z
	.object({ id: z.string().nullish(), status: z.string().nullish() })
	.loose();

export const TransactionalListOutputSchema = z
	.object({
		data: z.array(TransactionalMessageSchema).nullish(),
		current_page: z.number().nullish(),
		total: z.number().nullish(),
		per_page: z.number().nullish(),
	})
	.loose();

export const TransactionalSendBatchOutputSchema = z
	.object({ data: z.array(TransactionalBatchResultSchema).nullish() })
	.loose();

export const EmptyResultSchema = z.unknown().describe('No body.');
