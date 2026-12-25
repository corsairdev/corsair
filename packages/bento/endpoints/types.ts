import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: custom data, rules of the segment builder, and steps that depend on their type.
const open = z.json();
// Named values that differ per site, such as custom fields.
const map = z.record(z.string(), z.json());

/** An exact moment with its time zone, such as 2027-06-01T09:00:00Z. */
const instant = z.iso.datetime({ offset: true });
/** What a custom field holds: Bento takes no lists or objects there. */
const plain = z.union([z.string(), z.number(), z.boolean(), z.null()]);
/** A value of an import. null and an empty text could wipe the value of up to 1000 people, so they are refused. */
const filled = z.union([z.string().min(1), z.number(), z.boolean()]);
/** A segment. An empty text would look like a filter and leave none. */
const segmentId = z.union([
	z.number(),
	z.string().regex(/\S/, 'must not be empty'),
]);
/** A name given twice counts twice: it goes out twice, and Bento does not say how it counts. */
const names = (value: string | string[]) =>
	(Array.isArray(value) ? value : value.split(','))
		.map((name) => name.trim())
		.filter(Boolean);
const tags = z.union([z.array(z.string()), z.string()]).refine((value) => {
	const all = names(value);
	return all.length <= 20 && all.every((name) => name.length <= 100);
}, 'at most 20 tags of up to 100 characters each: Bento ignores the rest without an error');
/** Tags that filter an audience. */
const someTags = tags.refine(
	(value) =>
		names(value).length > 0 &&
		(!Array.isArray(value) || value.every((name) => name.trim())),
	'must name a tag. Leave the field out for no filter',
);
/** The same, or empty to clear the tags that are there. */
const newTags = tags.refine(
	(value) =>
		!value.length ||
		(names(value).length > 0 &&
			(!Array.isArray(value) || value.every((name) => name.trim()))),
	'must name a tag, or be an empty list to clear the tags',
);
const step = z.looseObject({
	type: z.string().min(1).describe('Kind of step, as in procedures.get.'),
	text: z.string().optional().describe('What the agent does.'),
	branches: z
		.array(z.json())
		.optional()
		.describe('Branches of a step that decides.'),
});

const broadcastReplySchema = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			share_url: text.nullish(),
			template: z
				.looseObject({
					template_id: text.nullish(),
					subject: text.nullish(),
					to: text.nullish(),
					html: text.nullish(),
				})
				.nullish(),
			created_at: text.nullish(),
			sent_final_batch_at: text.nullish(),
			send_at: text.nullish(),
			stats: z
				.looseObject({
					recipients: count.nullish(),
					total_opens: count.nullish(),
					total_clicks: count.nullish(),
					click_breakdown: map.nullish(),
					unsubscribes: count.nullish(),
					spam: count.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export interface BroadcastReply extends z.infer<typeof broadcastReplySchema> {}
const broadcastReply: z.ZodType<BroadcastReply> = broadcastReplySchema;
const fieldReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			key: text.nullish(),
			whitelisted: flag.nullish(),
			created_at: text.nullish(),
		})
		.nullish(),
});
const subscriberReplySchema = z.looseObject({
	data: z
		.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					uuid: text.nullish(),
					email: text.nullish(),
					fields: map.nullish(),
					cached_tag_ids: z.array(text).nullish(),
					tags: z.array(text).nullish(),
					unsubscribed_at: text.nullish(),
					unsubscribed_reason: text.nullish(),
					attribution: z
						.looseObject({
							first_referral: text.nullish(),
							first_page: text.nullish(),
							campaign_data: map.nullish(),
						})
						.nullish(),
					navigation_url: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export interface SubscriberReply
	extends z.infer<typeof subscriberReplySchema> {}
const subscriberReply: z.ZodType<SubscriberReply> = subscriberReplySchema;
const tagReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			created_at: text.nullish(),
			discarded_at: text.nullish(),
			site_id: text.nullish(),
		})
		.nullish(),
});
const segmentReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			visitor_event_query: z.union([map, text]).nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		})
		.nullish(),
});
const sequenceReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			created_at: text.nullish(),
			email_templates: z
				.array(
					z.looseObject({
						id: text.nullish(),
						subject: text.nullish(),
						stats: map.nullish(),
						display_order: count.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const emailTemplateReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			inbox_snippet: text.nullish(),
			author_id: text.nullish(),
			name: text.nullish(),
			subject: text.nullish(),
			html: text.nullish(),
			created_at: text.nullish(),
			stats: map.nullish(),
		})
		.nullish(),
});
const workflowReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			created_at: text.nullish(),
			status: text.nullish(),
			email_templates: z
				.array(
					z.looseObject({
						id: text.nullish(),
						subject: text.nullish(),
						stats: map.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const chatContactReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone_number: text.nullish(),
});
const chatConversationReply = z.looseObject({
	id: text.nullish(),
	contact: chatContactReply.nullish(),
	inbox: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			inbox_type: text.nullish(),
		})
		.nullish(),
	assignee: z
		.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			email: text.nullish(),
		})
		.nullish(),
	status: text.nullish(),
	last_message: text.nullish(),
	url: text.nullish(),
});
const chatMessageReply = z.looseObject({
	id: text.nullish(),
	content: text.nullish(),
	message_type: text.nullish(),
	private: flag.nullish(),
	created_at: text.nullish(),
	sender: map.nullish(),
});
const chatInboxReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	channel_type: text.nullish(),
	email: text.nullish(),
	greeting_enabled: flag.nullish(),
	greeting_message: text.nullish(),
	timezone: text.nullish(),
});
const chatMessageResponseReply = z.looseObject({
	success: flag.nullish(),
	message: chatMessageReply.nullish(),
	conversation: z
		.looseObject({ id: text.nullish(), status: text.nullish() })
		.nullish(),
	contact: chatContactReply.nullish(),
});
const accountUserReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	profile_photo_url: text.nullish(),
});
const teamReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z.looseObject({ name: text.nullish() }).nullish(),
});
const siteReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	attributes: z
		.looseObject({
			name: text.nullish(),
			team_id: text.nullish(),
			url: text.nullish(),
			uuid: text.nullish(),
			chat_website_token: text.nullish(),
		})
		.nullish(),
});
const workflowNodeReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	transitions: z.array(open).nullish(),
	config: map.nullish(),
	email_template: z
		.looseObject({ id: text.nullish(), subject: text.nullish() })
		.nullish(),
	sequence: z
		.looseObject({ id: text.nullish(), name: text.nullish() })
		.nullish(),
});
const renderedEmailReply = z.looseObject({
	subject: text.nullish(),
	preview_text: text.nullish(),
	html: text.nullish(),
	text: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
});
const chatAgentReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	inbox_ids: z.array(text).nullish(),
	ai_config: z
		.looseObject({
			model: text.nullish(),
			temperature: count.nullish(),
			max_tokens: count.nullish(),
			external_data: z
				.looseObject({
					docsbot: z
						.looseObject({ team_id: text.nullish(), bot_id: text.nullish() })
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	agent_settings: z
		.looseObject({
			personality: text.nullish(),
			tone: text.nullish(),
			language: text.nullish(),
			custom_instructions: text.nullish(),
			greeting_message: text.nullish(),
			escalation_message: text.nullish(),
			signature: text.nullish(),
			auto_resolution: z
				.looseObject({
					enabled: flag.nullish(),
					mode: text.nullish(),
					timeout_minutes: count.nullish(),
					require_confirmation: flag.nullish(),
					ai_analysis_enabled: flag.nullish(),
					ai_closing_messages_enabled: flag.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	escalation_rules: z
		.looseObject({
			max_conversation_length: count.nullish(),
			confidence_threshold: count.nullish(),
			business_hours_only: flag.nullish(),
			escalate_after_minutes: count.nullish(),
			fallback_team_id: text.nullish(),
			fallback_agent_id: text.nullish(),
			keywords: z.array(text).nullish(),
		})
		.nullish(),
});
export interface ChatAgentReply extends z.infer<typeof chatAgentReplySchema> {}
const chatAgentReply: z.ZodType<ChatAgentReply> = chatAgentReplySchema;
const chatToolReplySchema = z.looseObject({
	enabled: flag.nullish(),
	instructions: text.nullish(),
	procedure_only: flag.nullish(),
	config: z
		.looseObject({
			assignee_type: text.nullish(),
			channel: text.nullish(),
			webhook_url: text.nullish(),
			url: text.nullish(),
			label: text.nullish(),
			description: text.nullish(),
			button_text: text.nullish(),
			card_title: text.nullish(),
			card_description: text.nullish(),
			card_enabled: flag.nullish(),
			assignee_id: text.nullish(),
			due_in_hours: count.nullish(),
			team_id: text.nullish(),
			user_ids: z.array(text).nullish(),
			allowed_labels: z.array(text).nullish(),
			tags: z.array(text).nullish(),
			events: z.array(text).nullish(),
			priorities: z.array(text).nullish(),
			fields: z
				.array(
					z.union([
						text,
						z.looseObject({ key: text.nullish(), description: text.nullish() }),
					]),
				)
				.nullish(),
			links: z
				.array(
					z.looseObject({
						key: text.nullish(),
						title: text.nullish(),
						description: text.nullish(),
						url: text.nullish(),
						button_text: text.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	kind: text.nullish(),
	label: text.nullish(),
	available: flag.nullish(),
	unavailable_reason: text.nullish(),
	group: text.nullish(),
	procedures: z.array(map).nullish(),
	signing_secret_hint: text.nullish(),
	signing_secret_created_at: text.nullish(),
});
export interface ChatToolReply extends z.infer<typeof chatToolReplySchema> {}
const chatToolReply: z.ZodType<ChatToolReply> = chatToolReplySchema;
const chatProcedureReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	trigger: text.nullish(),
	enabled: flag.nullish(),
	steps: z
		.array(
			z.looseObject({
				type: text.nullish(),
				text: text.nullish(),
				branches: z
					.array(
						z.looseObject({
							kind: text.nullish(),
							condition: text.nullish(),
							steps: z
								.array(
									z.looseObject({ type: open.nullish(), text: open.nullish() }),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	agent_ids: z.array(text).nullish(),
	agents: z.array(map).nullish(),
	tools: z.array(z.union([text, map])).nullish(),
	stats: map.nullish(),
});
export interface ChatProcedureReply
	extends z.infer<typeof chatProcedureReplySchema> {}
const chatProcedureReply: z.ZodType<ChatProcedureReply> =
	chatProcedureReplySchema;

export const bentoEndpointInputSchemas = {
	'subscribers.import': z.strictObject({
		subscribers: z
			.array(
				z
					.object({
						email: z.string().min(1).describe('Email address.'),
						first_name: z.string().min(1).optional(),
						last_name: z.string().min(1).optional(),
						tags: z
							.string()
							.min(1)
							.optional()
							.describe(
								'Tags to add, separated by commas. New names are created.',
							),
						remove_tags: z
							.string()
							.min(1)
							.optional()
							.describe('Tags to take off, separated by commas.'),
						utm_source: z.string().min(1).optional(),
						utm_medium: z.string().min(1).optional(),
						utm_campaign: z.string().min(1).optional(),
						utm_content: z.string().min(1).optional(),
						utm_term: z.string().min(1).optional(),
						created_at: instant
							.optional()
							.describe('When the person first joined.'),
						lifetime_value_currency: z
							.string()
							.min(1)
							.optional()
							.describe('Currency code, such as USD.'),
						lifetime_value_amount: z
							.number()
							.optional()
							.describe('Amount in cents.'),
					})
					.catchall(filled)
					// The import guide of Bento has this column, and says that it can start workflows.
					.refine(
						(v) =>
							!Object.keys(v).some((name) => /^tag.?as.?event$/i.test(name)),
						'tag_as_event can start workflows: use subscribers.addTagWithEvent',
					),
			)
			.min(1)
			.max(1000),
	}),
	'emails.send': z.strictObject({
		emails: z
			.array(
				z
					.strictObject({
						to: z.string().min(1).describe('Address of the recipient.'),
						from: z
							.string()
							.min(1)
							.describe('Address of the sender, one of authors.list.'),
						subject: z.string().min(1).describe('Subject.'),
						html_body: z
							.string()
							.optional()
							.describe(
								'HTML. A marketing email needs an unsubscribe link: {{ visitor.unsubscribe_url }}.',
							),
						text_body: z
							.string()
							.optional()
							.describe(
								'Plain text. It takes the place of html_body when both are given.',
							),
						layout_id: z.string().optional().describe('ID of a saved layout.'),
						cc: z.string().optional().describe('Address that gets a copy.'),
						reply_to: z.string().optional().describe('Address for replies.'),
						transactional: z
							.boolean()
							.optional()
							.describe(
								'true sends also to people who unsubscribed. Only for emails they have to get, such as a receipt. false when left out.',
							),
						personalizations: z
							.record(z.string(), z.json())
							.optional()
							.describe('Values for the placeholders in the email.'),
					})
					.refine(
						(v) => Boolean(v.html_body || v.text_body || v.layout_id),
						'give html_body, text_body or layout_id',
					),
			)
			.min(1)
			.max(60),
	}),
	'events.track': z.strictObject({
		events: z
			.array(
				z.strictObject({
					type: z
						.string()
						.min(1)
						.describe('Name of the event, such as $purchase.'),
					email: z
						.string()
						.min(1)
						.describe('Email address of the person. Someone new is added.'),
					fields: z
						.record(z.string(), plain)
						.optional()
						.describe('Custom fields to change.'),
					details: z
						.object({
							value: z
								.strictObject({
									amount: z.union([z.number(), z.string().min(1)]),
									currency: z
										.string()
										.min(1)
										.describe('Currency code, such as USD.'),
								})
								.optional()
								.describe('Money, such as { amount: 3000, currency: USD }.'),
						})
						.catchall(z.json())
						.optional()
						.describe('More about the event.'),
					date: instant
						.optional()
						.describe('When it happened. Now when left out.'),
				}),
			)
			.min(1)
			.max(1000),
	}),
	'broadcasts.createDrafts': z.strictObject({
		broadcasts: z
			.array(
				z
					.strictObject({
						name: z.string().min(1).describe('Name inside the account.'),
						subject: z.string().min(1).describe('Subject.'),
						content: z
							.string()
							.optional()
							.describe('Text or HTML of the email, for type plain and raw.'),
						type: z
							.enum(['plain', 'raw', 'layout'])
							.describe(
								'plain uses the style of Bento, raw your own HTML, layout a saved layout.',
							),
						layout_id: z
							.union([z.number(), z.string()])
							.optional()
							.describe('ID of the layout, for type layout.'),
						author_id: z
							.number()
							.int()
							.optional()
							.describe(
								'ID of the sender, from authors.list. Not together with from.',
							),
						from: z
							.strictObject({
								email: z
									.string()
									.min(1)
									.describe('Address of a sender of the site.'),
								name: z.string().optional(),
							})
							.optional()
							.describe('The sender.'),
						inclusive_tags: someTags
							.optional()
							.describe(
								'Only people who have all of these tags. Exact names: a name that does not exist becomes a new empty tag, and nobody gets the email. At most 20.',
							),
						exclusive_tags: someTags
							.optional()
							.describe(
								'Not people who have any of these tags. Exact names: one that does not exist is not refused, it becomes a new empty tag and excludes nobody, so more people get the email. At most 20.',
							),
						segment_id: segmentId
							.optional()
							.describe('Only people in this segment, from segments.list.'),
						batch_size_per_hour: z
							.number()
							.int()
							.min(10)
							.max(500000)
							.optional()
							.describe('Emails an hour.'),
						inbox_snippet: z.string().optional().describe('Preview text.'),
					})
					.refine(
						(v) => !(v.author_id !== undefined && v.from !== undefined),
						'give author_id or from, not both',
					),
			)
			.min(1)
			.max(15),
	}),
	'broadcasts.schedule': z.strictObject({
		broadcasts: z
			.array(
				z
					.strictObject({
						name: z.string().min(1).describe('Name inside the account.'),
						subject: z.string().min(1).describe('Subject.'),
						content: z
							.string()
							.optional()
							.describe('Text or HTML of the email, for type plain and raw.'),
						type: z
							.enum(['plain', 'raw', 'layout'])
							.describe(
								'plain uses the style of Bento, raw your own HTML, layout a saved layout.',
							),
						layout_id: z
							.union([z.number(), z.string()])
							.optional()
							.describe('ID of the layout, for type layout.'),
						author_id: z
							.number()
							.int()
							.optional()
							.describe(
								'ID of the sender, from authors.list. Not together with from.',
							),
						from: z
							.strictObject({
								email: z
									.string()
									.min(1)
									.describe('Address of a sender of the site.'),
								name: z.string().optional(),
							})
							.optional()
							.describe('The sender.'),
						inclusive_tags: someTags
							.optional()
							.describe(
								'Only people who have all of these tags. Exact names: a name that does not exist becomes a new empty tag, and nobody gets the email. At most 20.',
							),
						exclusive_tags: someTags
							.optional()
							.describe(
								'Not people who have any of these tags. Exact names: one that does not exist is not refused, it becomes a new empty tag and excludes nobody, so more people get the email. At most 20.',
							),
						segment_id: segmentId
							.optional()
							.describe('Only people in this segment, from segments.list.'),
						batch_size_per_hour: z
							.number()
							.int()
							.min(10)
							.max(500000)
							.optional()
							.describe('Emails an hour.'),
						inbox_snippet: z.string().optional().describe('Preview text.'),
						send_at: instant.describe('When it goes out.'),
						everyone: z
							.literal(true)
							.optional()
							.describe(
								'true sends it to every subscriber, less those with exclusive_tags. Needed without segment_id and inclusive_tags, and refused with them.',
							),
					})
					.refine(
						(v) => !(v.author_id !== undefined && v.from !== undefined),
						'give author_id or from, not both',
					)
					.refine(
						(v) =>
							(v.everyone === true) ===
							(v.segment_id === undefined && v.inclusive_tags === undefined),
						'give segment_id or inclusive_tags, or everyone: true to send it to every subscriber',
					),
			)
			.min(1)
			.max(15),
	}),
	'broadcasts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		status: z
			.enum(['sent', 'draft', 'sending', 'scheduled', 'paused', 'canceled'])
			.optional()
			.describe('Only broadcasts with this status. sent when left out.'),
	}),
	'fields.list': z.strictObject({}),
	'fields.create': z.strictObject({ key: z.string() }),
	'subscribers.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		tags: z.array(z.string().min(1)).min(1).optional().describe('Tag names.'),
		segment_id: id
			.optional()
			.describe('Limit results to subscribers in this segment.'),
		created_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		created_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		updated_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		updated_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		last_event_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		last_event_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		unsubscribed_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		unsubscribed_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
	}),
	'subscribers.find': z
		.strictObject({
			email: z.string().optional().describe('Subscriber email address.'),
			uuid: z.string().optional().describe('Subscriber UUID.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.create': z.strictObject({ email: z.string() }),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({ name: z.string() }),
	'tags.toggleDiscard': z.strictObject({
		id: segment.describe('Tag id from GET /api/v1/fetch/tags.'),
		name: z.string().describe('Tag name to discard or restore.'),
	}),
	'subscribers.addTag': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
			tag: z.string().min(1).describe('Name of the tag.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.addTagWithEvent': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
			tag: z.string().min(1).describe('Name of the tag.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.removeTag': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
			tag: z.string().min(1).describe('Name of the tag.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.setField': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
			key: z.string().min(1).describe('Key of the field, from fields.list.'),
			value: z
				.union([z.string(), z.number(), z.boolean()])
				.describe('New value.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.removeField': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
			key: z.string().min(1).describe('Key of the field.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.subscribe': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.unsubscribe': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.changeEmail': z
		.strictObject({
			email: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the person. Give this or uuid.'),
			uuid: z.string().min(1).optional().describe('UUID of the person.'),
			new_email: z.string().min(1).describe('New email address.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'segments.list': z.strictObject({}),
	'segments.get': z.strictObject({ id: segment.describe('Segment id.') }),
	'segments.updateDetails': z
		.strictObject({
			id: segment.describe('Segment id.'),
			name: z.string().optional().describe('New name.'),
			description: z.string().optional().describe('New description.'),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change'),
	'segments.replaceRules': z.strictObject({
		id: segment.describe('Segment id.'),
		visitor_event_query: z
			.union([z.string(), map])
			.describe(
				'New rules, as segments.get returns them. They take the place of the old ones.',
			),
	}),
	'segments.match': z.strictObject({
		id: segment.describe('Segment id.'),
		email: z.string(),
	}),
	'sequences.list': z.strictObject({}),
	'sequences.addEmail': z
		.strictObject({
			id: segment.describe('Sequence id from GET /api/v1/fetch/sequences.'),
			subject: z.string(),
			html: z
				.string()
				.describe(
					'Maximum 524,288 bytes. Recipient fields cannot contain line breaks.',
				),
			inbox_snippet: z.string().optional(),
			delay_interval: z
				.enum(['minutes', 'hours', 'days', 'months'])
				.optional()
				.describe('Send with delay_interval_count.'),
			delay_interval_count: z.number().int().min(1).max(999).optional(),
			editor_choice: z
				.string()
				.optional()
				.describe(
					'Trimmed and lowercased. Supports plain, fancy, visual and raw. The legacy alias shoji maps to plain.',
				),
		})
		.refine(
			(v) =>
				(v.delay_interval === undefined) ===
				(v.delay_interval_count === undefined),
			{
				message: 'give delay_interval and delay_interval_count together',
				path: ['delay_interval'],
			},
		),
	'workflows.list': z.strictObject({}),
	'templates.get': z.strictObject({ id: segment.describe('Template id.') }),
	'templates.update': z
		.strictObject({
			id: segment.describe('Template id.'),
			inbox_snippet: z.string().optional(),
			subject: z.string().optional(),
			html: z.string().optional(),
			type: z
				.enum(['plain', 'raw'])
				.optional()
				.describe(
					'plain uses Bento CSS. raw uses your HTML. Omit to keep the current editor.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change'),
	'subscribers.requestDeletion': z.strictObject({ email: z.string() }),
	'stats.getSite': z.strictObject({}),
	'stats.getSegment': z.strictObject({
		segment_id: id.describe('Segment id.'),
	}),
	'stats.getAds': z.strictObject({
		dimension: z
			.enum(['source', 'campaign', 'medium', 'content', 'ad'])
			.optional()
			.describe('source (default), campaign, medium, content, or ad.'),
		value: z
			.string()
			.optional()
			.describe('Exact dimension value to filter to.'),
		start_date: z
			.string()
			.optional()
			.describe(
				'Window start. Natural language is accepted, such as 3 days ago.',
			),
		end_date: z.string().optional().describe('Window end. Defaults to now.'),
		revenue_mode: z
			.enum(['all_revenue', 'first_revenue', 'subscriptions'])
			.optional()
			.describe('all_revenue (default), first_revenue, or subscriptions.'),
	}),
	'checks.searchBlacklists': z
		.strictObject({
			domain: z
				.string()
				.optional()
				.describe('Domain to check, such as example.com. No protocol.'),
			ip: z.string().optional().describe('IPv4 address to check.'),
		})
		.refine((v) => (v.domain === undefined) !== (v.ip === undefined), {
			message: 'give domain or ip, not both',
			path: ['domain'],
		}),
	'checks.validateEmail': z
		.strictObject({ email: z.string().optional(), name: z.string().optional() })
		.refine((v) => v.email !== undefined || v.name !== undefined, {
			message: 'give email or name',
			path: ['email'],
		}),
	'checks.moderateContent': z.strictObject({ content: z.string() }),
	'checks.guessGender': z.strictObject({ name: z.string() }),
	'checks.validateEmailStrictly': z.strictObject({
		email: z.string(),
		block_free_providers: z
			.boolean()
			.optional()
			.describe('Reject free email providers when true.'),
		wiggleroom: z.boolean().optional().describe('Relax some checks when true.'),
	}),
	'delivery.getReport': z.strictObject({
		start_date: z.string().optional().describe('Window start. Alias from.'),
		end_date: z.string().optional().describe('Window end. Alias to.'),
	}),
	'delivery.listEvents': z.strictObject({
		email: z.string().describe('Recipient email address.'),
		start_date: z.string().optional().describe('Window start. Alias from.'),
		end_date: z.string().optional().describe('Window end. Alias to.'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of events to return. Default 100. Maximum 100.'),
	}),
	'chat.listConversations': z.strictObject({
		status: z
			.enum(['open', 'resolved', 'pending', 'snoozed', 'all'])
			.optional()
			.describe('open, resolved, pending, snoozed, or all.'),
		assignee_type: z
			.enum(['me', 'unassigned', 'assigned', 'all'])
			.optional()
			.describe('me, unassigned, assigned, or all.'),
		inbox_id: id.optional().describe('Limit results to one inbox.'),
		q: z
			.string()
			.optional()
			.describe('Search text matched against conversation messages.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'chat.listConversationsByEmail': z.strictObject({
		contact_email: z.string().describe('Contact email address.'),
	}),
	'chat.getConversation': z.strictObject({
		id: segment.describe('Chat display id.'),
	}),
	'chat.listInboxes': z.strictObject({}),
	'chat.startConversation': z.strictObject({
		inbox_id: id,
		contact_email: z.string(),
		message_content: z.string(),
		contact_name: z
			.string()
			.optional()
			.describe('Used when creating a new contact.'),
		mail_subject: z
			.string()
			.optional()
			.describe('Subject for email inbox conversations.'),
	}),
	'chat.sendReply': z.strictObject({
		id: segment.describe('Chat display id.'),
		message_content: z.string(),
	}),
	'chat.addNote': z.strictObject({
		id: segment.describe('Chat display id.'),
		content: z.string(),
	}),
	'chat.setStatus': z.strictObject({
		id: segment.describe('Chat display id.'),
		status: z.enum(['open', 'resolved', 'pending', 'snoozed']),
	}),
	'account.getUser': z.strictObject({}),
	'teams.listMembers': z.strictObject({ team_id: segment }),
	'teams.list': z.strictObject({}),
	'teams.create': z.strictObject({ name: z.string() }),
	'teams.get': z.strictObject({ id: segment }),
	'teams.update': z.strictObject({ id: segment, name: z.string() }),
	'teams.delete': z.strictObject({ id: segment }),
	'sites.list': z.strictObject({ team_id: segment }),
	'sites.create': z.strictObject({ team_id: segment, name: z.string() }),
	'sites.get': z.strictObject({ id: segment }),
	'sites.update': z.strictObject({ id: segment, name: z.string() }),
	'layouts.save': z.strictObject({
		layouts: z
			.array(
				z.strictObject({
					name: z
						.string()
						.min(1)
						.describe('Name. An existing layout with this name is replaced.'),
					html: z.string().min(1).describe('HTML of the layout.'),
					css: z.string().optional().describe('CSS of the layout.'),
				}),
			)
			.min(1)
			.max(100),
	}),
	'authors.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'subscribers.getActivity': z
		.strictObject({
			email: z.string().optional(),
			uuid: z.string().optional(),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Rows per page.'),
		})
		.refine((v) => v.email !== undefined || v.uuid !== undefined, {
			message: 'give email or uuid',
			path: ['email'],
		}),
	'subscribers.export': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.next_cursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page.'),
		tags: z.array(z.string().min(1)).min(1).optional().describe('Tag names.'),
		segment_id: id.optional(),
		created_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		created_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		updated_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		updated_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		last_event_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		last_event_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		unsubscribed_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		unsubscribed_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
	}),
	'events.export': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe('meta.next_cursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page.'),
		type: z.string(),
		created_after: instant
			.optional()
			.describe('After this moment, such as 2027-06-01T00:00:00Z.'),
		created_from: instant
			.optional()
			.describe('From this moment, such as 2027-06-01T00:00:00Z.'),
		created_before: instant
			.optional()
			.describe('Before this moment, such as 2027-06-01T00:00:00Z.'),
		created_until: instant
			.optional()
			.describe('Until this moment, such as 2027-06-01T00:00:00Z.'),
	}),
	'broadcasts.get': z.strictObject({ id: segment }),
	'broadcasts.updateContent': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			subject: z.string().optional(),
			inbox_snippet: z.string().optional(),
			content: z.string().optional(),
			type: z.enum(['plain', 'raw']).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change'),
	'broadcasts.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			subject: z.string().optional(),
			inbox_snippet: z.string().optional(),
			content: z.string().optional(),
			type: z.enum(['plain', 'raw']).optional(),
			author_id: id.optional().describe('ID of the sender, from authors.list.'),
			segment_id: segmentId
				.nullable()
				.optional()
				.describe(
					'Only people in this segment. null takes it away, and more people get the email.',
				),
			inclusive_tags: newTags
				.optional()
				.describe(
					'Only people who have all of these tags. They take the place of those there, and an empty list clears them. Exact names: a name that does not exist becomes a new empty tag, and nobody gets the email. At most 20.',
				),
			exclusive_tags: newTags
				.optional()
				.describe(
					'Not people who have any of these tags. Exact names: one that does not exist is not refused, it becomes a new empty tag and excludes nobody, so more people get the email. They take the place of those there, and an empty list clears them. At most 20.',
				),
			send_at: instant.nullable().optional().describe('When it goes out.'),
			batch_size_per_hour: z
				.number()
				.int()
				.min(10)
				.max(500000)
				.optional()
				.describe('Emails an hour.'),
			approved: z
				.boolean()
				.optional()
				.describe(
					'true lets it go out at send_at, here or saved, which has to be in the future. false takes the approval back.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change'),
	'workflows.get': z.strictObject({ id: segment }),
	'workflows.getStats': z
		.strictObject({
			id: segment,
			days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Values above 366 are capped at 366.'),
			start_date: z.string().optional(),
			end_date: z.string().optional(),
		})
		.refine(
			(v) => (v.start_date === undefined) === (v.end_date === undefined),
			{
				message: 'give start_date and end_date together',
				path: ['start_date'],
			},
		)
		.refine((v) => v.days === undefined || v.start_date === undefined, {
			message: 'give days or a period, not both',
			path: ['days'],
		}),
	'emails.render': z
		.strictObject({
			template_id: id.optional(),
			broadcast_id: id.optional(),
			subject: z.string().optional(),
			html: z.string().optional(),
			preview_text: z.string().optional(),
			email: z.string().optional(),
			type: z.enum(['plain', 'raw']).optional(),
		})
		.refine(
			(v) =>
				[v.template_id, v.broadcast_id, v.html].filter((x) => x !== undefined)
					.length === 1,
			{
				message: 'give one of template_id, broadcast_id, or subject with html',
				path: ['template_id'],
			},
		)
		.refine((v) => (v.subject === undefined) === (v.html === undefined), {
			message: 'subject and html go together',
			path: ['subject'],
		}),
	'emails.sendTest': z
		.strictObject({
			template_id: id.optional(),
			broadcast_id: id.optional(),
			subject: z.string().optional(),
			html: z.string().optional(),
			preview_text: z.string().optional(),
			email: z.string().optional(),
			type: z.enum(['plain', 'raw']).optional(),
			to: z.array(z.string().min(1)).min(1).max(5),
		})
		.refine(
			(v) =>
				[v.template_id, v.broadcast_id, v.html].filter((x) => x !== undefined)
					.length === 1,
			{
				message: 'give one of template_id, broadcast_id, or subject with html',
				path: ['template_id'],
			},
		)
		.refine((v) => (v.subject === undefined) === (v.html === undefined), {
			message: 'subject and html go together',
			path: ['subject'],
		}),
	'images.upload': z.strictObject({ file: FileInputSchema }),
	'chat.getOverview': z.strictObject({}),
	'agents.list': z.strictObject({}),
	'agents.get': z.strictObject({ id: segment }),
	'agents.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			description: z.string().nullable().optional(),
			status: z.enum(['active', 'paused']).optional(),
			inbox_ids: z.array(id).optional(),
			ai_config: z
				.strictObject({
					model: z.string().optional(),
					temperature: z.number().optional(),
					max_tokens: z.number().int().optional(),
					external_data: z
						.strictObject({
							docsbot: z
								.strictObject({ team_id: id.optional(), bot_id: id.optional() })
								.optional(),
						})
						.optional(),
				})
				.optional(),
			agent_settings: z
				.strictObject({
					personality: z.string().optional(),
					tone: z.string().optional(),
					language: z.string().optional(),
					custom_instructions: z.string().optional(),
					greeting_message: z.string().optional(),
					escalation_message: z.string().optional(),
					signature: z.string().optional(),
					auto_resolution: z
						.strictObject({
							enabled: z.boolean().optional(),
							mode: z.string().optional(),
							timeout_minutes: z.number().int().optional(),
							require_confirmation: z.boolean().optional(),
							ai_analysis_enabled: z.boolean().optional(),
							ai_closing_messages_enabled: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
			escalation_rules: z
				.strictObject({
					max_conversation_length: z.number().int().optional(),
					confidence_threshold: z.number().optional(),
					business_hours_only: z.boolean().optional(),
					escalate_after_minutes: z.number().int().optional(),
					fallback_team_id: id.nullable().optional(),
					fallback_agent_id: id.nullable().optional(),
					keywords: z.array(z.string()).optional(),
				})
				.optional(),
			instructions: z.string().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change'),
	'agents.simulateReply': z.strictObject({
		id: segment,
		test_message: z.string().min(1).max(2000),
		history: z
			.array(
				z.strictObject({
					role: z.enum(['customer', 'agent']),
					content: z.string().min(1).max(2000),
				}),
			)
			.max(40)
			.nullable()
			.optional(),
		state: map
			.nullable()
			.optional()
			.describe('State returned by the previous test, up to 16 KiB.'),
		contact: z
			.strictObject({
				name: z.string().optional(),
				email: z.string().optional(),
				phone_number: z.string().optional(),
				company_name: z.string().optional(),
			})
			.nullable()
			.optional(),
	}),
	'agents.listTools': z.strictObject({ id: segment }),
	'agents.updateTool': z
		.strictObject({
			id: segment,
			kind: segment,
			enabled: z.boolean().optional(),
			instructions: z.string().optional(),
			procedure_only: z.boolean().optional(),
			config: z
				.strictObject({
					assignee_type: z.string().nullable().optional(),
					channel: z.string().nullable().optional(),
					webhook_url: z.string().nullable().optional(),
					url: z.string().nullable().optional(),
					label: z.string().nullable().optional(),
					description: z.string().nullable().optional(),
					button_text: z.string().nullable().optional(),
					card_title: z.string().nullable().optional(),
					card_description: z.string().nullable().optional(),
					card_enabled: z.boolean().nullable().optional(),
					assignee_id: id.nullable().optional(),
					due_in_hours: z.number().int().nullable().optional(),
					team_id: id.nullable().optional(),
					user_ids: z.array(id).nullable().optional(),
					allowed_labels: z.array(z.string()).nullable().optional(),
					tags: z.array(z.string()).nullable().optional(),
					events: z.array(z.string()).nullable().optional(),
					priorities: z.array(z.string()).nullable().optional(),
					fields: z
						.array(
							z.union([
								z.string(),
								z.strictObject({
									key: z.string().optional(),
									description: z.string().optional(),
								}),
							]),
						)
						.nullable()
						.optional(),
					links: z
						.array(
							z.strictObject({
								key: z.string().optional(),
								title: z.string().optional(),
								description: z.string().optional(),
								url: z.string().optional(),
								button_text: z.string().optional(),
							}),
						)
						.nullable()
						.optional(),
				})
				.optional(),
		})
		.refine((v) => Object.keys(v).length > 2, 'give something to change'),
	'agents.listToolCalls': z.strictObject({
		id: segment,
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		kind: z.string().optional(),
	}),
	'procedures.list': z.strictObject({}),
	'procedures.create': z.strictObject({
		name: z.string(),
		trigger: z.string(),
		steps: z.array(step).min(1),
		agent_ids: z.array(id).optional(),
	}),
	'procedures.listTemplates': z.strictObject({}),
	'procedures.get': z.strictObject({ id: segment }),
	'procedures.update': z
		.strictObject({
			id: segment,
			name: z.string().optional(),
			trigger: z.string().optional(),
			enabled: z.boolean().optional(),
			steps: z.array(step).min(1).optional(),
			agent_ids: z.array(id).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'give something to change'),
	'procedures.delete': z.strictObject({ id: segment }),
	'procedures.listRuns': z.strictObject({
		id: segment,
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'push.send': z
		.strictObject({
			visitor_id: id.optional(),
			uuid: z.string().optional(),
			email: z.string().optional(),
			title: z.string(),
			subtitle: z.string().optional(),
			body: z.string(),
			url: z.string().optional(),
			image_url: z.string().optional(),
			collapse_key: z.string().optional(),
			priority: z.enum(['high', 'normal']).optional(),
			data: z
				.record(z.string(), z.string())
				.describe('Named texts for the app.')
				.optional(),
			actions: z
				.array(
					z.strictObject({
						id: z.string().min(1),
						title: z.string().min(1),
						url: z.string().optional(),
					}),
				)
				.max(3)
				.describe('Up to 3 buttons.')
				.optional(),
			ttl_seconds: z.number().int().optional(),
			device_target: z
				.enum(['last_used', 'all'])
				.describe(
					'all sends to every device of the person. last_used when left out.',
				)
				.optional(),
			platform_overrides: map.optional(),
			idempotency_key: z.string().optional(),
		})
		.refine(
			(v) =>
				v.visitor_id !== undefined ||
				v.uuid !== undefined ||
				v.email !== undefined,
			{ message: 'give visitor_id, uuid or email', path: ['email'] },
		),
	'workflows.listProposals': z.strictObject({
		id: segment.describe('ID of the workflow, from workflows.list.'),
	}),
	'workflows.propose': z.strictObject({
		id: segment.describe('ID of the workflow, from workflows.list.'),
		summary: z
			.string()
			.max(500)
			.describe('What the change does, for the person who reviews it.'),
		patch: map.describe(
			'The change: any of add_nodes, update_nodes, remove_nodes, add_links, remove_links and update_links, each a list. IDs come from workflows.get. The format is at https://bentonow.com/docs/workflows_api.',
		),
		base_revision: z
			.string()
			.optional()
			.describe(
				'diagram_revision from workflows.get. Bento refuses the proposal when the workflow has been saved since.',
			),
	}),
	'workflows.getProposal': z.strictObject({
		id: segment.describe('ID of the workflow, from workflows.list.'),
		proposal_id: segment.describe('ID of the proposal.'),
	}),
};

export const bentoEndpointOutputSchemas = {
	'subscribers.import': z.looseObject({
		results: count,
		failed: count.nullish(),
	}),
	'emails.send': z.looseObject({ results: count, failed: count.nullish() }),
	'events.track': z.union([
		z.literal('OK'),
		z.looseObject({
			results: count,
			failed: count.nullish(),
			errors: z
				.array(z.looseObject({ index: count.nullish(), error: text.nullish() }))
				.nullish(),
		}),
	]),
	'broadcasts.createDrafts': z.looseObject({
		results: count,
		broadcasts: z
			.array(
				z.looseObject({
					id: text.nullish(),
					template_id: text.nullish(),
					name: text.nullish(),
					dashboard_url: text.nullish(),
				}),
			)
			.nullish(),
		failed: count.nullish(),
		failures: z
			.array(
				z.looseObject({
					index: count.nullish(),
					name: text.nullish(),
					error: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'broadcasts.schedule': z.looseObject({
		results: count,
		broadcasts: z
			.array(
				z.looseObject({
					id: text.nullish(),
					template_id: text.nullish(),
					name: text.nullish(),
					dashboard_url: text.nullish(),
				}),
			)
			.nullish(),
		failed: count.nullish(),
		failures: z
			.array(
				z.looseObject({
					index: count.nullish(),
					name: text.nullish(),
					error: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'broadcasts.list': z.looseObject({ data: z.array(broadcastReply) }),
	'fields.list': z.looseObject({ data: z.array(fieldReply) }),
	'fields.create': z.looseObject({ data: fieldReply }),
	'subscribers.search': z.looseObject({
		page: z.union([count, text]).nullish(),
		query: map.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						uuid: text.nullish(),
						email: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
						last_event_at: text.nullish(),
						fields: map.nullish(),
						cached_tag_ids: z.array(text).nullish(),
						unsubscribed_at: text.nullish(),
						navigation_url: text.nullish(),
					})
					.nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.union([count, text]).nullish(),
				query: map.nullish(),
			})
			.nullish(),
	}),
	'subscribers.find': z.union([subscriberReply, map]),
	'subscribers.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					uuid: text.nullish(),
					email: text.nullish(),
					fields: map.nullish(),
					cached_tag_ids: z.array(text).nullish(),
					tags: z.array(text).nullish(),
					unsubscribed_at: text.nullish(),
					unsubscribed_reason: text.nullish(),
					attribution: z
						.looseObject({
							first_referral: text.nullish(),
							first_page: text.nullish(),
							campaign_data: map.nullish(),
						})
						.nullish(),
					navigation_url: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'tags.list': z.looseObject({ data: z.array(tagReply) }),
	'tags.create': z.looseObject({ data: tagReply }),
	'tags.toggleDiscard': z.looseObject({ message: text }),
	'subscribers.addTag': z.looseObject({ results: count }),
	'subscribers.addTagWithEvent': z.looseObject({ results: count }),
	'subscribers.removeTag': z.looseObject({ results: count }),
	'subscribers.setField': z.looseObject({ results: count }),
	'subscribers.removeField': z.looseObject({ results: count }),
	'subscribers.subscribe': z.looseObject({ results: count }),
	'subscribers.unsubscribe': z.looseObject({ results: count }),
	'subscribers.changeEmail': z.looseObject({ results: count }),
	'segments.list': z.looseObject({ data: z.array(segmentReply) }),
	'segments.get': z.looseObject({ data: segmentReply }),
	'segments.updateDetails': z.looseObject({ data: segmentReply }),
	'segments.replaceRules': z.looseObject({ data: segmentReply }),
	'segments.match': z.looseObject({
		data: z.looseObject({
			segment_id: text.nullish(),
			email: text.nullish(),
			match: flag.nullish(),
		}),
	}),
	'sequences.list': z.looseObject({ data: z.array(sequenceReply) }),
	'sequences.addEmail': z.looseObject({ data: emailTemplateReply }),
	'workflows.list': z.looseObject({ data: z.array(workflowReply) }),
	'templates.get': z.looseObject({ data: emailTemplateReply }),
	'templates.update': z.looseObject({ data: emailTemplateReply }),
	'subscribers.requestDeletion': z.looseObject({ status: text }),
	'stats.getSite': z.looseObject({
		user_count: count.nullish(),
		subscriber_count: count.nullish(),
		unsubscriber_count: count.nullish(),
	}),
	'stats.getSegment': z.looseObject({
		user_count: count.nullish(),
		subscriber_count: count.nullish(),
		unsubscriber_count: count.nullish(),
	}),
	'stats.getAds': z.looseObject({
		dimensionLabel: text.nullish(),
		attribution: map.nullish(),
		revenueMode: map.nullish(),
		chartData: z.array(map).nullish(),
		revenueTruncated: flag.nullish(),
		dimension: text.nullish(),
		totals: z
			.looseObject({
				revenueCurrency: text.nullish(),
				revenueByCurrency: map.nullish(),
				customerRate: count.nullish(),
				revenueVisitorCount: count.nullish(),
				signups: count.nullish(),
				customers: count.nullish(),
				revenueCents: count.nullish(),
			})
			.nullish(),
		breakdown: z
			.array(
				z.looseObject({
					revenueCurrency: text.nullish(),
					revenueByCurrency: map.nullish(),
					customerRate: count.nullish(),
					key: text.nullish(),
					label: text.nullish(),
					signups: count.nullish(),
					customers: count.nullish(),
					revenueCents: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'checks.searchBlacklists': z.looseObject({
		query: text.nullish(),
		description: text.nullish(),
		results: map.nullish(),
	}),
	'checks.validateEmail': z.looseObject({ valid: flag }),
	'checks.moderateContent': z.looseObject({
		valid: flag,
		reasons: z.array(text).nullish(),
		safe_original_content: text.nullish(),
	}),
	'checks.guessGender': z.looseObject({
		gender: text,
		confidence: count.nullish(),
	}),
	'checks.validateEmailStrictly': z.looseObject({
		valid: flag,
		reasons: z.array(text).nullish(),
	}),
	'delivery.getReport': z.looseObject({
		data: map.nullish(),
		meta: map.nullish(),
	}),
	'delivery.listEvents': z.looseObject({
		events: z.array(
			z.looseObject({
				occurred_at: text.nullish(),
				event_type: text.nullish(),
				email: text.nullish(),
				message_id: text.nullish(),
				subject: text.nullish(),
				message: text.nullish(),
				bounce_reason: text.nullish(),
				provider: text.nullish(),
				host_name: text.nullish(),
				id: text.nullish(),
			}),
		),
		meta: z
			.looseObject({ limit: count.nullish(), count: count.nullish() })
			.nullish(),
	}),
	'chat.listConversations': z.looseObject({
		conversations: z.array(chatConversationReply),
		meta: z
			.looseObject({
				count: count.nullish(),
				total_count: count.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
			})
			.nullish(),
	}),
	'chat.listConversationsByEmail': z.looseObject({
		contact: chatContactReply.nullish(),
		conversations: z.array(chatConversationReply),
	}),
	'chat.getConversation': z.looseObject({
		id: text,
		contact: chatContactReply.nullish(),
		inbox: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				inbox_type: text.nullish(),
			})
			.nullish(),
		assignee: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		last_message: text.nullish(),
		url: text.nullish(),
		messages: z.array(chatMessageReply).nullish(),
	}),
	'chat.listInboxes': z.looseObject({
		success: flag.nullish(),
		inboxes: z.array(chatInboxReply),
	}),
	'chat.startConversation': chatMessageResponseReply,
	'chat.sendReply': chatMessageResponseReply,
	'chat.addNote': chatMessageResponseReply,
	'chat.setStatus': z.looseObject({
		success: flag.nullish(),
		conversation: z
			.looseObject({ id: text.nullish(), status: text.nullish() })
			.nullish(),
	}),
	'account.getUser': z.looseObject({
		id: text,
		email: text.nullish(),
		first_name: text.nullish(),
		last_name: text.nullish(),
		profile_photo_url: text.nullish(),
	}),
	'teams.listMembers': z.array(
		z.looseObject({ user: accountUserReply.nullish() }),
	),
	'teams.list': z.looseObject({ data: z.array(teamReply) }),
	'teams.create': z.looseObject({ data: teamReply }),
	'teams.get': z.looseObject({ data: teamReply }),
	'teams.update': z.looseObject({ data: teamReply }),
	'teams.delete': z.null(),
	'sites.list': z.looseObject({ data: z.array(siteReply) }),
	'sites.create': z.looseObject({ data: siteReply }),
	'sites.get': z.looseObject({ data: siteReply }),
	'sites.update': z.looseObject({ data: siteReply }),
	'layouts.save': z.looseObject({ results: count, failed: count.nullish() }),
	'authors.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						name: text.nullish(),
						email: text.nullish(),
						created_at: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'subscribers.getActivity': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					email: text.nullish(),
					uuid: text.nullish(),
					summary: z
						.looseObject({
							event_count: count.nullish(),
							last_event_at: text.nullish(),
							last_email_opened_at: text.nullish(),
							last_email_clicked_at: text.nullish(),
							last_visit_at: text.nullish(),
							last_engagement: z
								.looseObject({ type: text.nullish(), at: text.nullish() })
								.nullish(),
						})
						.nullish(),
					recent_events: z
						.array(
							z.looseObject({
								uuid: text.nullish(),
								type: text.nullish(),
								happened_at: text.nullish(),
								data: map.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'subscribers.export': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						uuid: text.nullish(),
						email: text.nullish(),
						created_at: text.nullish(),
						updated_at: text.nullish(),
						last_event_at: text.nullish(),
						fields: map.nullish(),
						cached_tag_ids: z.array(text).nullish(),
						unsubscribed_at: text.nullish(),
						navigation_url: text.nullish(),
					})
					.nullish(),
			}),
		),
		meta: z.looseObject({
			next_cursor: text.nullish(),
			limit: count.nullish(),
		}),
	}),
	'events.export': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						uuid: text.nullish(),
						type: text.nullish(),
						email: text.nullish(),
						visitor_uuid: text.nullish(),
						created_at: text.nullish(),
						happened_at: text.nullish(),
						data: map.nullish(),
					})
					.nullish(),
			}),
		),
		meta: z.looseObject({
			next_cursor: text.nullish(),
			limit: count.nullish(),
			truncated: flag.nullish(),
		}),
	}),
	'broadcasts.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					name: text.nullish(),
					status: text.nullish(),
					created_at: text.nullish(),
					subject: text.nullish(),
					preview_text: text.nullish(),
					html: text.nullish(),
					template_id: text.nullish(),
					author: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						})
						.nullish(),
					audience: z
						.looseObject({
							segment_ids: z.array(text).nullish(),
							inclusive_tags: z.array(text).nullish(),
							exclusive_tags: z.array(text).nullish(),
						})
						.nullish(),
					send_at: text.nullish(),
					approved_at: text.nullish(),
					batch_size_per_hour: count.nullish(),
					sent_final_batch_at: text.nullish(),
					share_url: text.nullish(),
					stats: map.nullish(),
				})
				.nullish(),
		}),
	}),
	'broadcasts.updateContent': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					name: text.nullish(),
					status: text.nullish(),
					created_at: text.nullish(),
					subject: text.nullish(),
					preview_text: text.nullish(),
					html: text.nullish(),
					template_id: text.nullish(),
					author: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						})
						.nullish(),
					audience: z
						.looseObject({
							segment_ids: z.array(text).nullish(),
							inclusive_tags: z.array(text).nullish(),
							exclusive_tags: z.array(text).nullish(),
						})
						.nullish(),
					send_at: text.nullish(),
					approved_at: text.nullish(),
					batch_size_per_hour: count.nullish(),
					sent_final_batch_at: text.nullish(),
					share_url: text.nullish(),
					stats: map.nullish(),
				})
				.nullish(),
		}),
	}),
	'broadcasts.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					name: text.nullish(),
					status: text.nullish(),
					created_at: text.nullish(),
					subject: text.nullish(),
					preview_text: text.nullish(),
					html: text.nullish(),
					template_id: text.nullish(),
					author: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							email: text.nullish(),
						})
						.nullish(),
					audience: z
						.looseObject({
							segment_ids: z.array(text).nullish(),
							inclusive_tags: z.array(text).nullish(),
							exclusive_tags: z.array(text).nullish(),
						})
						.nullish(),
					send_at: text.nullish(),
					approved_at: text.nullish(),
					batch_size_per_hour: count.nullish(),
					sent_final_batch_at: text.nullish(),
					share_url: text.nullish(),
					stats: map.nullish(),
				})
				.nullish(),
		}),
	}),
	'workflows.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					name: text.nullish(),
					status: text.nullish(),
					created_at: text.nullish(),
					updated_at: text.nullish(),
					email_templates: z.array(map).nullish(),
					triggers: z.array(workflowNodeReply).nullish(),
					nodes: z.array(workflowNodeReply).nullish(),
					diagram_revision: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'workflows.getStats': z.looseObject({
		workflow_id: text.nullish(),
		window: z
			.looseObject({ start: text.nullish(), end: text.nullish() })
			.nullish(),
		totals: z.looseObject({ node_entries: count.nullish() }).nullish(),
		nodes: z
			.record(
				z.string(),
				z.looseObject({
					type: text.nullish(),
					entered: count.nullish(),
					email: map.nullish(),
				}),
			)
			.nullish(),
	}),
	'emails.render': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					rendered: renderedEmailReply.nullish(),
					warnings: z.array(open).nullish(),
					valid: flag.nullish(),
					errors: z
						.array(
							z.looseObject({
								field: text.nullish(),
								line: count.nullish(),
								message: text.nullish(),
							}),
						)
						.nullish(),
					rendered_as: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'emails.sendTest': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					rendered: renderedEmailReply.nullish(),
					warnings: z.array(open).nullish(),
					status: text.nullish(),
					deliveries: z
						.array(
							z.looseObject({
								to: text.nullish(),
								status: text.nullish(),
								job_id: text.nullish(),
								queued_at: text.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	}),
	'images.upload': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					url: text.nullish(),
					filename: text.nullish(),
					size: count.nullish(),
				})
				.nullish(),
		}),
	}),
	'chat.getOverview': z.looseObject({
		total_open: count.nullish(),
		total_unanswered: count.nullish(),
		unassigned: z
			.looseObject({
				open_count: count.nullish(),
				unanswered_count: count.nullish(),
			})
			.nullish(),
		breakdown_by_agent: z
			.array(
				z.looseObject({
					agent_id: text.nullish(),
					agent_name: text.nullish(),
					agent_email: text.nullish(),
					open_count: count.nullish(),
					unanswered_count: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'agents.list': z.array(chatAgentReply),
	'agents.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		inbox_ids: z.array(text).nullish(),
		ai_config: z
			.looseObject({
				model: text.nullish(),
				temperature: count.nullish(),
				max_tokens: count.nullish(),
				external_data: z
					.looseObject({
						docsbot: z
							.looseObject({ team_id: text.nullish(), bot_id: text.nullish() })
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		agent_settings: z
			.looseObject({
				personality: text.nullish(),
				tone: text.nullish(),
				language: text.nullish(),
				custom_instructions: text.nullish(),
				greeting_message: text.nullish(),
				escalation_message: text.nullish(),
				signature: text.nullish(),
				auto_resolution: z
					.looseObject({
						enabled: flag.nullish(),
						mode: text.nullish(),
						timeout_minutes: count.nullish(),
						require_confirmation: flag.nullish(),
						ai_analysis_enabled: flag.nullish(),
						ai_closing_messages_enabled: flag.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		escalation_rules: z
			.looseObject({
				max_conversation_length: count.nullish(),
				confidence_threshold: count.nullish(),
				business_hours_only: flag.nullish(),
				escalate_after_minutes: count.nullish(),
				fallback_team_id: text.nullish(),
				fallback_agent_id: text.nullish(),
				keywords: z.array(text).nullish(),
			})
			.nullish(),
	}),
	'agents.update': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		inbox_ids: z.array(text).nullish(),
		ai_config: z
			.looseObject({
				model: text.nullish(),
				temperature: count.nullish(),
				max_tokens: count.nullish(),
				external_data: z
					.looseObject({
						docsbot: z
							.looseObject({ team_id: text.nullish(), bot_id: text.nullish() })
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		agent_settings: z
			.looseObject({
				personality: text.nullish(),
				tone: text.nullish(),
				language: text.nullish(),
				custom_instructions: text.nullish(),
				greeting_message: text.nullish(),
				escalation_message: text.nullish(),
				signature: text.nullish(),
				auto_resolution: z
					.looseObject({
						enabled: flag.nullish(),
						mode: text.nullish(),
						timeout_minutes: count.nullish(),
						require_confirmation: flag.nullish(),
						ai_analysis_enabled: flag.nullish(),
						ai_closing_messages_enabled: flag.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		escalation_rules: z
			.looseObject({
				max_conversation_length: count.nullish(),
				confidence_threshold: count.nullish(),
				business_hours_only: flag.nullish(),
				escalate_after_minutes: count.nullish(),
				fallback_team_id: text.nullish(),
				fallback_agent_id: text.nullish(),
				keywords: z.array(text).nullish(),
			})
			.nullish(),
	}),
	'agents.simulateReply': z.looseObject({
		success: flag,
		response: text.nullish(),
		trace: z.array(map).nullish(),
		summary: map.nullish(),
		state: map.nullish(),
	}),
	'agents.listTools': z.looseObject({ tools: z.array(chatToolReply) }),
	'agents.updateTool': z.looseObject({
		enabled: flag.nullish(),
		instructions: text.nullish(),
		procedure_only: flag.nullish(),
		config: z
			.looseObject({
				assignee_type: text.nullish(),
				channel: text.nullish(),
				webhook_url: text.nullish(),
				url: text.nullish(),
				label: text.nullish(),
				description: text.nullish(),
				button_text: text.nullish(),
				card_title: text.nullish(),
				card_description: text.nullish(),
				card_enabled: flag.nullish(),
				assignee_id: text.nullish(),
				due_in_hours: count.nullish(),
				team_id: text.nullish(),
				user_ids: z.array(text).nullish(),
				allowed_labels: z.array(text).nullish(),
				tags: z.array(text).nullish(),
				events: z.array(text).nullish(),
				priorities: z.array(text).nullish(),
				fields: z
					.array(
						z.union([
							text,
							z.looseObject({
								key: text.nullish(),
								description: text.nullish(),
							}),
						]),
					)
					.nullish(),
				links: z
					.array(
						z.looseObject({
							key: text.nullish(),
							title: text.nullish(),
							description: text.nullish(),
							url: text.nullish(),
							button_text: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		kind: text,
		label: text.nullish(),
		available: flag.nullish(),
		unavailable_reason: text.nullish(),
		group: text.nullish(),
		procedures: z.array(map).nullish(),
		signing_secret_hint: text.nullish(),
		signing_secret_created_at: text.nullish(),
	}),
	'agents.listToolCalls': z.looseObject({
		tool_calls: z.array(
			z.looseObject({
				id: text.nullish(),
				kind: text.nullish(),
				status: text.nullish(),
				conversation_id: text.nullish(),
			}),
		),
		meta: map.nullish(),
	}),
	'procedures.list': z.looseObject({
		procedures: z.array(chatProcedureReply),
		meta: map.nullish(),
	}),
	'procedures.create': z.looseObject({
		id: text,
		name: text.nullish(),
		trigger: text.nullish(),
		enabled: flag.nullish(),
		steps: z
			.array(
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					branches: z
						.array(
							z.looseObject({
								kind: text.nullish(),
								condition: text.nullish(),
								steps: z
									.array(
										z.looseObject({
											type: open.nullish(),
											text: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		agent_ids: z.array(text).nullish(),
		agents: z.array(map).nullish(),
		tools: z.array(z.union([text, map])).nullish(),
		stats: map.nullish(),
	}),
	'procedures.listTemplates': z.looseObject({
		templates: z.array(
			z.looseObject({
				name: text.nullish(),
				trigger: text.nullish(),
				steps: z
					.array(
						z.looseObject({
							type: text.nullish(),
							text: text.nullish(),
							branches: z
								.array(
									z.looseObject({
										kind: open.nullish(),
										condition: open.nullish(),
										steps: open.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'procedures.get': z.looseObject({
		id: text,
		name: text.nullish(),
		trigger: text.nullish(),
		enabled: flag.nullish(),
		steps: z
			.array(
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					branches: z
						.array(
							z.looseObject({
								kind: text.nullish(),
								condition: text.nullish(),
								steps: z
									.array(
										z.looseObject({
											type: open.nullish(),
											text: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		agent_ids: z.array(text).nullish(),
		agents: z.array(map).nullish(),
		tools: z.array(z.union([text, map])).nullish(),
		stats: map.nullish(),
	}),
	'procedures.update': z.looseObject({
		id: text,
		name: text.nullish(),
		trigger: text.nullish(),
		enabled: flag.nullish(),
		steps: z
			.array(
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					branches: z
						.array(
							z.looseObject({
								kind: text.nullish(),
								condition: text.nullish(),
								steps: z
									.array(
										z.looseObject({
											type: open.nullish(),
											text: open.nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		agent_ids: z.array(text).nullish(),
		agents: z.array(map).nullish(),
		tools: z.array(z.union([text, map])).nullish(),
		stats: map.nullish(),
	}),
	'procedures.delete': z.looseObject({ success: flag }),
	'procedures.listRuns': z.looseObject({
		runs: z.array(
			z.looseObject({ id: text.nullish(), status: text.nullish() }),
		),
		meta: z
			.looseObject({ page: count.nullish(), has_more: flag.nullish() })
			.nullish(),
	}),
	'push.send': z.looseObject({
		send: z.looseObject({
			status: text.nullish(),
			source_key: text.nullish(),
			delivery_ids: z.array(text).nullish(),
			reason: text.nullish(),
		}),
	}),
	'workflows.listProposals': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				attributes: z
					.looseObject({
						workflow_id: text.nullish(),
						summary: text.nullish(),
						status: text.nullish(),
						source: text.nullish(),
						created_by: z
							.looseObject({
								type: text.nullish(),
								id: text.nullish(),
								label: text.nullish(),
							})
							.nullish(),
						base_revision: text.nullish(),
						created_at: text.nullish(),
						expires_at: text.nullish(),
						review_url: text.nullish(),
						patch: map.nullish(),
						warnings: z.array(open).nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'workflows.propose': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					workflow_id: text.nullish(),
					summary: text.nullish(),
					status: text.nullish(),
					source: text.nullish(),
					created_by: z
						.looseObject({
							type: text.nullish(),
							id: text.nullish(),
							label: text.nullish(),
						})
						.nullish(),
					base_revision: text.nullish(),
					created_at: text.nullish(),
					expires_at: text.nullish(),
					review_url: text.nullish(),
					patch: map.nullish(),
					warnings: z.array(open).nullish(),
				})
				.nullish(),
		}),
	}),
	'workflows.getProposal': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			type: text.nullish(),
			attributes: z
				.looseObject({
					workflow_id: text.nullish(),
					summary: text.nullish(),
					status: text.nullish(),
					source: text.nullish(),
					created_by: z
						.looseObject({
							type: text.nullish(),
							id: text.nullish(),
							label: text.nullish(),
						})
						.nullish(),
					base_revision: text.nullish(),
					created_at: text.nullish(),
					expires_at: text.nullish(),
					review_url: text.nullish(),
					patch: map.nullish(),
					warnings: z.array(open).nullish(),
				})
				.nullish(),
		}),
	}),
};
