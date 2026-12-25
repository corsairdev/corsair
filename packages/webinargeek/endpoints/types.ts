import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const registrationPageReply = z.looseObject({
	title: text.nullish(),
	image_url: text.nullish(),
	description_html: text.nullish(),
});
const interactionOptionReply = z.looseObject({
	id: id.nullish(),
	label: text.nullish(),
	correct: flag.nullish(),
});
const episodeWebinarReply = z.looseObject({ webinar_id: id.nullish() });
const contactReply = z.looseObject({
	id: id.nullish(),
	account_id: id.nullish(),
	firstname: text.nullish(),
	surname: text.nullish(),
	email: text.nullish(),
	company: text.nullish(),
	country: text.nullish(),
	street: text.nullish(),
	house_number: text.nullish(),
	postcode: text.nullish(),
	city: text.nullish(),
	province: text.nullish(),
	phone: text.nullish(),
	subscriptions_count: count.nullish(),
	channel_subscriptions_count: count.nullish(),
	created_at: z.union([count, text]).nullish(),
	updated_at: z.union([count, text]).nullish(),
});
const questionRequestReply = z.looseObject({
	id: id.nullish(),
	webinar_id: id.nullish(),
	episode_id: id.nullish(),
	broadcast_id: id.nullish(),
	subscription_id: id.nullish(),
	subscription_name: text.nullish(),
	subscription_email: text.nullish(),
	question: text.nullish(),
	kind: text.nullish(),
	hidden: flag.nullish(),
	reposted: flag.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
});
const videoReply = z.looseObject({
	id: id.nullish(),
	title: text.nullish(),
	type: text.nullish(),
	state: text.nullish(),
	url: text.nullish(),
	broadcast_id: id.nullish(),
	duration: count.nullish(),
	available_to_all_users: flag.nullish(),
	created_at: z.union([count, text]).nullish(),
	updated_at: z.union([count, text]).nullish(),
	user: z
		.looseObject({
			id: id.nullish(),
			firstname: text.nullish(),
			surname: text.nullish(),
			email: text.nullish(),
		})
		.nullish(),
});
const chapterReply = z.looseObject({
	id: id.nullish(),
	episode_id: id.nullish(),
	broadcast_id: id.nullish(),
	name: text.nullish(),
	start: count.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
});
const interactionReply = z.looseObject({
	id: id.nullish(),
	webinar_id: id.nullish(),
	episode_id: id.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	default_duration: count.nullish(),
	created_at: z.union([count, text]).nullish(),
	updated_at: z.union([count, text]).nullish(),
	question: text.nullish(),
	multiple_options: flag.nullish(),
	allow_other: flag.nullish(),
	options: z.array(interactionOptionReply).nullish(),
	show_overall_results: flag.nullish(),
	show_correct_answers: flag.nullish(),
});
const transcriptionReply = z.looseObject({
	id: id.nullish(),
	video_id: id.nullish(),
	type: text.nullish(),
	language: text.nullish(),
	state: text.nullish(),
	created_at: z.union([count, text]).nullish(),
	updated_at: z.union([count, text]).nullish(),
});
const emailSendingReply = z.looseObject({
	id: id.nullish(),
	email_id: id.nullish(),
	state: text.nullish(),
	resend: flag.nullish(),
	created_at: z.union([count, text]).nullish(),
	state_updated_at: z.union([count, text]).nullish(),
	subscriptions: z
		.array(
			z.looseObject({
				id: id.nullish(),
				broadcast_id: id.nullish(),
				email: text.nullish(),
				firstname: text.nullish(),
				surname: text.nullish(),
				external_id: id.nullish(),
			}),
		)
		.nullish(),
});
const webinarEmailReply = z.looseObject({
	id: id.nullish(),
	webinar_id: id.nullish(),
	episode_id: id.nullish(),
	scope: text.nullish(),
	name: text.nullish(),
	subject: text.nullish(),
	template_type: text.nullish(),
	invocation: text.nullish(),
	active: flag.nullish(),
	created_at: count.nullish(),
	updated_at: count.nullish(),
	schedule: z
		.looseObject({
			days: count.nullish(),
			hours: count.nullish(),
			minutes: count.nullish(),
		})
		.nullish(),
});
const emailRecipientReply = z.looseObject({
	email_id: id.nullish(),
	broadcast_id: id.nullish(),
	subscription_id: id.nullish(),
	email: text.nullish(),
	firstname: text.nullish(),
	surname: text.nullish(),
	external_id: id.nullish(),
});

export const webinargeekEndpointInputSchemas = {
	'broadcasts.create': z.strictObject({
		episode_id: segment.describe('Id of the episode'),
		date: z
			.string()
			.describe(
				'Start in ISO 8601, in the future, such as 2027-01-15T14:30:00+01:00',
			),
	}),
	'webinarEmails.get': z.strictObject({
		webinar_id: segment.describe(
			'ID of a webinar belonging to the authenticated account.',
		),
		id: segment.describe('ID of an email belonging to the requested webinar.'),
	}),
	'webinarEmails.delete': z.strictObject({
		webinar_id: segment.describe(
			'ID of a webinar belonging to the authenticated account.',
		),
		id: segment.describe('ID of an email belonging to the requested webinar.'),
	}),
	'interactions.get': z.strictObject({
		episode_id: segment.describe('Episode ID.'),
		id: segment.describe('Interaction ID.'),
	}),
	'interactions.delete': z.strictObject({
		episode_id: segment.describe('Episode ID.'),
		id: segment.describe('Interaction ID.'),
	}),
	'broadcasts.list': z.strictObject({
		nested_resources: z
			.string()
			.optional()
			.describe(
				'Related records to include, separated by commas: episode, webinar. episode also gives its webinar_id.',
			),
		order: z
			.enum(['created_at', 'date'])
			.optional()
			.describe('Order of broadcasts'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'contacts.list': z.strictObject({
		email: z.string().optional().describe('Filter by an exact email address.'),
		order: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe(
				'Field used to order contacts. Contacts with the same timestamp are ordered by ID in the same sort direction.',
			),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of contacts per page (max 1000).'),
	}),
	'departments.list': z.strictObject({
		order: z
			.enum(['created_at'])
			.optional()
			.describe('Field used to order departments.'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of departments per page (1 to 1000).'),
	}),
	'messages.list': z.strictObject({
		episode_id: id.optional().describe('Filter on episode'),
		broadcast_id: id.optional().describe('Filter on broadcast'),
		webinar_id: id.optional().describe('Filter on webinar'),
		type: z
			.enum(['public', 'private', 'question'])
			.optional()
			.describe('Message type'),
		order: z
			.enum(['created_at', 'recipient_id'])
			.optional()
			.describe(
				'Order of messages. Recipient ID can be used to group messages by conversation.',
			),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'questionRequests.list': z.strictObject({
		webinar_id: id.optional().describe('Filter by webinar ID.'),
		episode_id: id.optional().describe('Filter by episode ID.'),
		broadcast_id: id.optional().describe('Filter by broadcast ID.'),
		kind: z
			.enum(['live', 'pre_submitted'])
			.optional()
			.describe(
				'Use live for questions asked during a webinar or pre_submitted for questions asked at registration.',
			),
		reposted: z
			.boolean()
			.optional()
			.describe('Filter by whether the submission has been reposted.'),
		order: z
			.enum(['created_at'])
			.optional()
			.describe(
				'Submissions with the same creation time are sorted by ID in the same direction.',
			),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of submissions per page.'),
	}),
	'questions.list': z.strictObject({
		episode_id: id.optional().describe('Filter on episode'),
		broadcast_id: id.optional().describe('Filter on broadcast'),
		webinar_id: id.optional().describe('Filter on webinar'),
		order: z.enum(['created_at']).optional().describe('Order of questions.'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'payments.list': z.strictObject({
		episode_id: id.optional().describe('Filter by episode'),
		broadcast_id: id.optional().describe('Filter by broadcast'),
		webinar_id: id.optional().describe('Filter by webinar'),
		nested_resources: z
			.string()
			.optional()
			.describe(
				'Related records to include, separated by commas: broadcast, episode, webinar.',
			),
		order: z
			.enum(['created_at'])
			.optional()
			.describe('Order of subscription payments'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'subscriptions.list': z.strictObject({
		email: z
			.string()
			.optional()
			.describe('Filter subscribers on email address'),
		external_id: id.optional().describe('Filter subscribers on external_id'),
		watched_webinar: z
			.boolean()
			.optional()
			.describe('Filter by subscribers that watched the webinar'),
		watched_replay: z
			.boolean()
			.optional()
			.describe('Filter by subscribers that watched the replay'),
		watched_live: z
			.boolean()
			.optional()
			.describe('Filter by subscribers that watched the live webinar'),
		viewer_started_watching: z
			.boolean()
			.optional()
			.describe('Filter by subscribers that started watching a webinar'),
		broadcast_ended: z
			.boolean()
			.optional()
			.describe('Filter by ended broadcasts for live or automated webinars'),
		unsubscribed: z
			.boolean()
			.optional()
			.describe('Return only unsubscribed subscribers'),
		assessment_passed: z
			.boolean()
			.optional()
			.describe('Return only successfully assessed subscriptions'),
		episode_id: id.optional().describe('Filter by episode'),
		broadcast_id: id.optional().describe('Filter by broadcast'),
		webinar_id: id.optional().describe('Filter by webinar'),
		watch_end_from: z
			.string()
			.optional()
			.describe(
				'Filter subscriptions where watch_end is on or after this timestamp. ISO8601 format in UTC. Must be used together with watch_end_to. Only returns subscriptions with a non-null watch_end.',
			),
		watch_end_to: z
			.string()
			.optional()
			.describe(
				'Filter subscriptions where watch_end is on or before this timestamp. ISO8601 format in UTC. Must be used together with watch_end_from. Only returns subscriptions with a non-null watch_end.',
			),
		nested_resources: z
			.string()
			.optional()
			.describe(
				'Related records to include, separated by commas: broadcast, episode, webinar. episode also gives its webinar_id.',
			),
		order: z
			.enum([
				'created_at',
				'unsubscribed_at',
				'watched_true_set_at',
				'watch_end',
			])
			.optional()
			.describe('Order of subscriptions'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'videos.list': z.strictObject({
		order: z
			.enum(['created_at'])
			.optional()
			.describe(
				'Field used to order videos. Videos with the same timestamp are ordered by ID in the same sort direction.',
			),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of videos per page (max 1000).'),
	}),
	'webinars.list': z.strictObject({
		include_past: z
			.boolean()
			.optional()
			.describe('Include broadcasts from the past'),
		series_only: z
			.boolean()
			.optional()
			.describe(
				'Only include webinars that form a series, i.e. webinars that consist of at least 2 episodes.',
			),
		language: z
			.enum([
				'nl',
				'en',
				'de',
				'fi',
				'fr',
				'it',
				'es',
				'pl',
				'sv',
				'da',
				'nb',
				'cs',
				'sk',
				'tr',
				'et',
				'sl',
			])
			.optional()
			.describe('Only include webinars of language'),
		type: z
			.enum(['live', 'automated', 'ondemand'])
			.optional()
			.describe(
				'Type of episodes to filter on. You can only filter by 1 type at a time',
			),
		user_id: id
			.optional()
			.describe('Filter on webinars created by a certain user'),
		department_id: id
			.optional()
			.describe('Filter on webinars created in a specific department'),
		nested_resources: z
			.string()
			.optional()
			.describe(
				'Related records to include, separated by commas: team_member.',
			),
		order: z.enum(['created_at']).optional().describe('Order of webinars'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'broadcasts.listChapters': z.strictObject({
		broadcast_id: segment.describe('Broadcast ID.'),
		order: z
			.enum(['start'])
			.optional()
			.describe(
				'Field used to order chapters. Chapters with the same start time are ordered by ID in the same sort direction.',
			),
		sort: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of chapters per page (max 1000).'),
	}),
	'episodes.listChapters': z.strictObject({
		episode_id: segment.describe('Episode ID.'),
		order: z
			.enum(['start'])
			.optional()
			.describe(
				'Field used to order chapters. Chapters with the same start time are ordered by ID in the same sort direction.',
			),
		sort: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of chapters per page (max 1000).'),
	}),
	'interactions.list': z.strictObject({
		episode_id: segment.describe('Episode ID.'),
		order: z
			.enum(['created_at'])
			.optional()
			.describe(
				'Field used to order interactions. Interactions with the same creation time are ordered by ID in the same sort direction.',
			),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of interactions per page (max 1000).'),
	}),
	'videos.listTranscriptions': z.strictObject({
		video_id: segment.describe('Video ID.'),
		order: z
			.enum(['created_at'])
			.optional()
			.describe(
				'Field used to order transcriptions. Transcriptions with the same creation time are ordered by ID in the same sort direction.',
			),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of transcriptions per page (max 1000).'),
	}),
	'webinarEmails.listSendings': z.strictObject({
		webinar_id: segment.describe(
			'ID of a webinar belonging to the authenticated account.',
		),
		id: segment.describe('ID of an email belonging to the requested webinar.'),
		episode_id: id
			.optional()
			.describe(
				'Limit sendings and subscription details to this episode. The episode must belong to the webinar.',
			),
		broadcast_id: id
			.optional()
			.describe(
				'Limit sendings and subscription details to this broadcast. The broadcast must belong to the webinar and, when supplied, the requested episode.',
			),
		state: z
			.enum([
				'requested',
				'delivered',
				'opened',
				'soft_bounced',
				'hard_bounced',
			])
			.optional()
			.describe('Filter by current sending state.'),
		updated_from: z
			.string()
			.optional()
			.describe(
				'Inclusive lower bound for state_updated_at in ISO8601 format. Must be before or equal to updated_to when both are supplied.',
			),
		updated_to: z
			.string()
			.optional()
			.describe(
				'Inclusive upper bound for state_updated_at in ISO8601 format.',
			),
		order: z
			.enum(['created_at', 'state_updated_at'])
			.optional()
			.describe('Field used to order sendings.'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of resources per page (max 1000).'),
	}),
	'webinarEmails.list': z.strictObject({
		webinar_id: segment.describe(
			'ID of a webinar belonging to the authenticated account.',
		),
		episode_id: id
			.optional()
			.describe(
				'Return shared webinar emails and emails for this episode. The episode must belong to the webinar.',
			),
		order: z
			.enum(['created_at'])
			.optional()
			.describe('Field used to order emails.'),
		sort: z.enum(['desc', 'asc']).optional().describe('Sort direction'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.optional()
			.describe('Number of resources per page (max 1000)'),
	}),
	'webinarEmails.previewRecipients': z.strictObject({
		webinar_id: segment.describe(
			'ID of a webinar belonging to the authenticated account.',
		),
		id: segment.describe('ID of an email belonging to the requested webinar.'),
		broadcast_id: id.describe(
			'ID of a broadcast in the webinar. For an episode email, the broadcast must belong to that episode.',
		),
		order: z
			.enum(['id'])
			.optional()
			.describe('Order recipients by subscription ID.'),
		sort: z.enum(['asc', 'desc']).optional().describe('Sort direction.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page number, starting at 1. Zero and negative values return HTTP 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of resources per page (max 1000).'),
	}),
	'broadcasts.reschedule': z.strictObject({
		id: segment.describe('ID of the broadcast'),
		date: z.string().describe('New date and time in ISO8601 format.'),
	}),
	'broadcasts.get': z.strictObject({
		id: segment.describe('Id of the broadcast'),
	}),
	'contacts.get': z.strictObject({ id: segment.describe('Contact ID.') }),
	'subscriptions.get': z.strictObject({
		id: segment.describe('Id of the subscription'),
	}),
	'videos.getTranscription': z.strictObject({
		video_id: segment.describe('Video ID.'),
		id: segment.describe('Transcription ID.'),
	}),
	'webinars.get': z.strictObject({
		id: segment.describe('Id of the webinar'),
		include_past: z
			.boolean()
			.optional()
			.describe('Include broadcasts from the past'),
	}),
	'account.get': z.strictObject({}),
	'broadcasts.getStatistics': z.strictObject({
		id: segment.describe('ID of the broadcast'),
	}),
	'interactions.getResults': z.strictObject({
		episode_id: segment.describe('ID of the episode.'),
		id: segment.describe('ID of the interaction.'),
		broadcast_id: id
			.optional()
			.describe(
				'ID of a broadcast in the episode. For a just-in-time broadcast (active_jit: true), the results cover the broadcasts that were created from it. If omitted, the results cover all broadcasts of the episode, without test broadcasts.',
			),
	}),
	'webinars.getStatistics': z.strictObject({
		id: segment.describe('ID of the webinar.'),
		include_past: z
			.boolean()
			.optional()
			.describe(
				'Accepted for webinar requests. This parameter has no effect on the statistics.',
			),
	}),
	'broadcasts.subscribe': z.strictObject({
		id: segment.describe('Id of the broadcast'),
		firstname: z.string().describe('First name of the subscribing user'),
		surname: z.string().optional().describe('Surname of the user'),
		company: z.string().optional().describe('Company that the user belongs to'),
		job_title: z.string().optional().describe('Job title'),
		email: z.string().describe('Email address'),
		street: z.string().optional().describe('Street address'),
		house_number: z.string().optional().describe('House number'),
		city: z.string().optional().describe('City'),
		postcode: z.string().optional().describe('Zipcode or postal code'),
		province: z.string().optional().describe('State or province'),
		country: z
			.string()
			.optional()
			.describe("ISO Country code of the user's residence"),
		phone: z.string().optional().describe('Phone number in any format'),
		webinar_discount_code: z
			.string()
			.optional()
			.describe(
				'Discount code for a paid webinar. Use an unexpired code created for this webinar. The discount applies to the webinar payment. When the discount-code registration field exists, an invalid or expired code returns HTTP 422. Without that field, invalid or expired codes are ignored. Omitting the code applies no discount.',
			),
		question_to_presenter: z
			.string()
			.optional()
			.describe(
				'Question submitted before the webinar. A pre-submitted question is created only when the question-to-presenter registration field exists.',
			),
		external_id: id
			.optional()
			.describe(
				'ID used by end-user to identify themselves in their organization',
			),
		time_zone: z.string().optional().describe('Time zone'),
		extra_fields: z
			.looseObject({
				extra_field_123: z
					.string()
					.optional()
					.describe(
						'An extra registration field to gather additional user data To be able to pass extra fields, first a custom field in the registration fields tab needs to be added during the webinar setup. Once the custom field is created, the GET webinars/:id endpoint needs to be queried for the webinar at hand to note its registration_fields attribute. There the newly created custom field can be found.',
					),
			})
			.optional()
			.describe(
				'Additional webinar registration fields defined inside of the application',
			),
		consent_fields: z
			.looseObject({
				'Privacy policy': z
					.string()
					.optional()
					.describe(
						'The key indicates the name of your privacy policy in your language exactly as it\'s written in your registration page (e.g. "Privacy policy" including the space character). The value represents the consent sentence which the user agrees to.',
					),
			})
			.optional()
			.describe('Key value pairs of your privacy consent fields'),
		custom_field: z
			.string()
			.optional()
			.describe('Custom field to store additional information'),
		registration_ip: z
			.string()
			.optional()
			.describe(
				'IP address of the client machine from where the subscription took place',
			),
		skip_confirmation_mail: z
			.boolean()
			.optional()
			.describe(
				'Allows to skip confirmation email for a subscription. If not explicitly set to true, every subscription will trigger a confirmation email sending.',
			),
		auto_subscribe: z
			.boolean()
			.optional()
			.describe(
				'Enables auto-subscribing, which automatically subscribes the user to new broadcasts of the webinar when they are created. This value is only used when the webinar\'s auto subscribing setting leaves the choice per subscriber. When the webinar is set to "always subscribe", auto_subscribe will be true regardless of the submitted value.',
			),
		subscription_utm_tag_attributes: z
			.looseObject({
				utm_source: z.string().optional(),
				utm_medium: z.string().optional(),
				utm_campaign: z.string().optional(),
				utm_term: z.string().optional(),
				utm_content: z.string().optional(),
			})
			.optional()
			.describe(
				'UTM tracking tags stored on the subscriber. Send tags nested inside this object when creating a subscription; responses return them as flat top-level fields on the subscription.',
			),
	}),
	'webinars.subscribe': z.strictObject({
		id: segment.describe('Id of the webinar'),
		firstname: z.string().describe('First name of the subscribing user'),
		surname: z.string().optional().describe('Surname of the user'),
		company: z.string().optional().describe('Company that the user belongs to'),
		job_title: z.string().optional().describe('Job title'),
		email: z.string().describe('Email address'),
		street: z.string().optional().describe('Street address'),
		house_number: z.string().optional().describe('House number'),
		city: z.string().optional().describe('City'),
		postcode: z.string().optional().describe('Zipcode or postal code'),
		province: z.string().optional().describe('State or province'),
		country: z
			.string()
			.optional()
			.describe("ISO Country code of the user's residence"),
		phone: z.string().optional().describe('Phone number in any format'),
		webinar_discount_code: z
			.string()
			.optional()
			.describe(
				'Discount code for a paid webinar. Use an unexpired code created for this webinar. The discount applies to the webinar payment. When the discount-code registration field exists, an invalid or expired code returns HTTP 422. Without that field, invalid or expired codes are ignored. Omitting the code applies no discount.',
			),
		question_to_presenter: z
			.string()
			.optional()
			.describe(
				'Question submitted before the webinar. A pre-submitted question is created only when the question-to-presenter registration field exists.',
			),
		external_id: id
			.optional()
			.describe(
				'ID used by end-user to identify themselves in their organization',
			),
		time_zone: z.string().optional().describe('Time zone'),
		extra_fields: z
			.looseObject({
				extra_field_123: z
					.string()
					.optional()
					.describe(
						'An extra registration field to gather additional user data To be able to pass extra fields, first a custom field in the registration fields tab needs to be added during the webinar setup. Once the custom field is created, the GET webinars/:id endpoint needs to be queried for the webinar at hand to note its registration_fields attribute. There the newly created custom field can be found.',
					),
			})
			.optional()
			.describe(
				'Additional webinar registration fields defined inside of the application',
			),
		consent_fields: z
			.looseObject({
				'Privacy policy': z
					.string()
					.optional()
					.describe(
						'The key indicates the name of your privacy policy in your language exactly as it\'s written in your registration page (e.g. "Privacy policy" including the space character). The value represents the consent sentence which the user agrees to.',
					),
			})
			.optional()
			.describe('Key value pairs of your privacy consent fields'),
		custom_field: z
			.string()
			.optional()
			.describe('Custom field to store additional information'),
		registration_ip: z
			.string()
			.optional()
			.describe(
				'IP address of the client machine from where the subscription took place',
			),
		skip_confirmation_mail: z
			.boolean()
			.optional()
			.describe(
				'Allows to skip confirmation email for a subscription. If not explicitly set to true, every subscription will trigger a confirmation email sending.',
			),
		broadcasts: z
			.array(z.number().int())
			.optional()
			.describe(
				'Optional unique broadcast identifiers to subscribe to. If provided, it must be exactly 1 broadcast per episode and match a broadcast in every episode.',
			),
		auto_subscribe: z
			.boolean()
			.optional()
			.describe(
				'Enables auto-subscribing, which automatically subscribes the user to new broadcasts of the webinar when they are created. This value is only used when the webinar\'s auto subscribing setting leaves the choice per subscriber. When the webinar is set to "always subscribe", auto_subscribe will be true regardless of the submitted value.',
			),
		subscription_utm_tag_attributes: z
			.looseObject({
				utm_source: z.string().optional(),
				utm_medium: z.string().optional(),
				utm_campaign: z.string().optional(),
				utm_term: z.string().optional(),
				utm_content: z.string().optional(),
			})
			.optional()
			.describe(
				'UTM tracking tags stored on the subscriber. Send tags nested inside this object when creating a subscription; responses return them as flat top-level fields on the subscription.',
			),
	}),
	'subscriptions.unsubscribe': z.strictObject({
		id: segment.describe('Id of the subscription'),
	}),
};

export const webinargeekEndpointOutputSchemas = {
	'broadcasts.create': z.looseObject({
		id: id,
		date: count.nullish(),
		has_ended: flag.nullish(),
		cancelled: flag.nullish(),
		started_at: count.nullish(),
		ended_at: count.nullish(),
		duration: count.nullish(),
		subscriptions_count: count.nullish(),
		viewers_count: count.nullish(),
		live_viewers_count: count.nullish(),
		replay_available: flag.nullish(),
		replay_available_until: count.nullish(),
		public_replay_link: text.nullish(),
		replay_viewers_count: count.nullish(),
		active_yesterdays_replay: flag.nullish(),
		active_jit: flag.nullish(),
		enrichments: z
			.looseObject({
				summaries: z
					.looseObject({
						short: z.looseObject({ en: text.nullish() }).nullish(),
						long: z.looseObject({ en: text.nullish() }).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		episode: z
			.looseObject({
				webinar_id: id.nullish(),
				id: id.nullish(),
				title: text.nullish(),
				internal_title: text.nullish(),
				type: text.nullish(),
				subscriptions_count: count.nullish(),
				estimated_duration: count.nullish(),
			})
			.nullish(),
		webinar: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				internal_title: text.nullish(),
				url: text.nullish(),
				ondemand: flag.nullish(),
				registration_page: registrationPageReply.nullish(),
			})
			.nullish(),
	}),
	'webinarEmails.get': z.looseObject({
		id: id,
		webinar_id: id.nullish(),
		episode_id: id.nullish(),
		scope: text.nullish(),
		name: text.nullish(),
		subject: text.nullish(),
		template_type: text.nullish(),
		invocation: text.nullish(),
		active: flag.nullish(),
		created_at: count.nullish(),
		updated_at: count.nullish(),
		schedule: z
			.looseObject({
				days: count.nullish(),
				hours: count.nullish(),
				minutes: count.nullish(),
			})
			.nullish(),
		from: text.nullish(),
		from_email: text.nullish(),
		effective_from_email: text.nullish(),
		reply_to: text.nullish(),
		effective_reply_to: text.nullish(),
		bcc: text.nullish(),
		send_to_episode_users: flag.nullish(),
		conditions: z
			.array(z.looseObject({ type: text.nullish(), settings: map.nullish() }))
			.nullish(),
		content: z
			.looseObject({ editor: text.nullish(), html: text.nullish() })
			.nullish(),
	}),
	'webinarEmails.delete': z.looseObject({
		id: id,
		webinar_id: id.nullish(),
		episode_id: id.nullish(),
		scope: text.nullish(),
		name: text.nullish(),
		subject: text.nullish(),
		template_type: text.nullish(),
		invocation: text.nullish(),
		active: flag.nullish(),
		created_at: count.nullish(),
		updated_at: count.nullish(),
		schedule: z
			.looseObject({
				days: count.nullish(),
				hours: count.nullish(),
				minutes: count.nullish(),
			})
			.nullish(),
		from: text.nullish(),
		from_email: text.nullish(),
		effective_from_email: text.nullish(),
		reply_to: text.nullish(),
		effective_reply_to: text.nullish(),
		bcc: text.nullish(),
		send_to_episode_users: flag.nullish(),
		conditions: z
			.array(z.looseObject({ type: text.nullish(), settings: map.nullish() }))
			.nullish(),
		content: z
			.looseObject({ editor: text.nullish(), html: text.nullish() })
			.nullish(),
	}),
	'interactions.get': z.looseObject({
		id: id,
		webinar_id: id.nullish(),
		episode_id: id.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		default_duration: count.nullish(),
		created_at: z.union([count, text]).nullish(),
		updated_at: z.union([count, text]).nullish(),
		question: text.nullish(),
		multiple_options: flag.nullish(),
		allow_other: flag.nullish(),
		options: z.array(interactionOptionReply).nullish(),
		show_overall_results: flag.nullish(),
		show_correct_answers: flag.nullish(),
	}),
	'interactions.delete': z.looseObject({
		id: id,
		webinar_id: id.nullish(),
		episode_id: id.nullish(),
		type: text.nullish(),
		title: text.nullish(),
		default_duration: count.nullish(),
		created_at: z.union([count, text]).nullish(),
		updated_at: z.union([count, text]).nullish(),
		question: text.nullish(),
		multiple_options: flag.nullish(),
		allow_other: flag.nullish(),
		options: z.array(interactionOptionReply).nullish(),
		show_overall_results: flag.nullish(),
		show_correct_answers: flag.nullish(),
	}),
	'broadcasts.list': z.looseObject({
		broadcasts: z.array(
			z.looseObject({
				episode: episodeWebinarReply.nullish(),
				webinar: z
					.looseObject({ registration_page: registrationPageReply.nullish() })
					.nullish(),
				id: id.nullish(),
				date: count.nullish(),
				has_ended: flag.nullish(),
				cancelled: flag.nullish(),
				started_at: count.nullish(),
				ended_at: count.nullish(),
				duration: count.nullish(),
				subscriptions_count: count.nullish(),
				viewers_count: count.nullish(),
				live_viewers_count: count.nullish(),
				replay_available: flag.nullish(),
				replay_available_until: count.nullish(),
				public_replay_link: text.nullish(),
				replay_viewers_count: count.nullish(),
				active_yesterdays_replay: flag.nullish(),
				active_jit: flag.nullish(),
				enrichments: map.nullish(),
			}),
		),
		total_count: count.nullish(),
		pages: z
			.looseObject({
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'contacts.list': z.looseObject({
		total_count: count.nullish(),
		contacts: z.array(contactReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'departments.list': z.looseObject({
		total_count: count.nullish(),
		departments: z.array(
			z.looseObject({ id: id.nullish(), name: text.nullish() }),
		),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'messages.list': z.looseObject({
		total_count: count.nullish(),
		messages: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				message: text.nullish(),
				recipient_id: id.nullish(),
				is_viewer: flag.nullish(),
				is_reply: flag.nullish(),
				reply_to_id: id.nullish(),
				reply_to_name: text.nullish(),
				reply_to_message: text.nullish(),
				created_at: count.nullish(),
				subscription: z
					.looseObject({
						id: id.nullish(),
						firstname: text.nullish(),
						surname: text.nullish(),
						company: text.nullish(),
						job_title: text.nullish(),
						email: text.nullish(),
						street: text.nullish(),
						house_number: text.nullish(),
						city: text.nullish(),
						postcode: text.nullish(),
						province: text.nullish(),
						country: text.nullish(),
						phone: text.nullish(),
						external_id: id.nullish(),
						extra_fields: z
							.looseObject({ extra_field_123: text.nullish() })
							.nullish(),
						consent_fields: z
							.looseObject({ 'Privacy policy': text.nullish() })
							.nullish(),
						custom_field: text.nullish(),
						registration_ip: text.nullish(),
						registration_source: text.nullish(),
						watch_link: text.nullish(),
						watched: flag.nullish(),
						watched_true_set_at: count.nullish(),
						watch_start: count.nullish(),
						watch_end: count.nullish(),
						watch_duration: count.nullish(),
						watched_live: flag.nullish(),
						watched_replay: flag.nullish(),
						watch_start_replay: count.nullish(),
						watch_end_replay: count.nullish(),
						watch_duration_replay: count.nullish(),
						captions_language: text.nullish(),
						viewer_limit_hit_reason: text.nullish(),
						given_access_after_viewer_limit: flag.nullish(),
						payment_to_watch_completed: flag.nullish(),
						eligible_to_watch: flag.nullish(),
						unsubscribed: flag.nullish(),
						unsubscription_source: text.nullish(),
						unsubscribed_at: count.nullish(),
						time_zone: text.nullish(),
						browser_language: text.nullish(),
						created_at: count.nullish(),
						email_updated_at: count.nullish(),
						email_verified: flag.nullish(),
						email_verified_at: count.nullish(),
						auto_subscribe: flag.nullish(),
						utm_source: text.nullish(),
						utm_medium: text.nullish(),
						utm_campaign: text.nullish(),
						utm_term: text.nullish(),
						utm_content: text.nullish(),
					})
					.nullish(),
			}),
		),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'questionRequests.list': z.looseObject({
		total_count: count.nullish(),
		question_requests: z.array(questionRequestReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'questions.list': z.looseObject({
		total_count: count.nullish(),
		questions: z.array(
			z.looseObject({
				id: id.nullish(),
				broadcast_id: id.nullish(),
				question_request_id: id.nullish(),
				question: text.nullish(),
				upvotes_count: count.nullish(),
				subscription_name: text.nullish(),
				subscription_email: text.nullish(),
				subscription_level: text.nullish(),
				created_at: count.nullish(),
				answers: z
					.array(
						z.looseObject({
							id: id.nullish(),
							answer: text.nullish(),
							subscription_name: text.nullish(),
							subscription_email: text.nullish(),
							subscription_level: text.nullish(),
							created_at: count.nullish(),
							live: flag.nullish(),
						}),
					)
					.nullish(),
				subscription: z
					.looseObject({
						id: id.nullish(),
						firstname: text.nullish(),
						surname: text.nullish(),
						email: text.nullish(),
						street: text.nullish(),
						house_number: text.nullish(),
						city: text.nullish(),
						postcode: text.nullish(),
						province: text.nullish(),
						country: text.nullish(),
						phone: text.nullish(),
						external_id: id.nullish(),
						extra_fields: z
							.looseObject({ extra_field_123: text.nullish() })
							.nullish(),
						consent_fields: z
							.looseObject({ 'Privacy policy': text.nullish() })
							.nullish(),
						custom_field: text.nullish(),
						registration_ip: text.nullish(),
						registration_source: text.nullish(),
						watch_link: text.nullish(),
						watched: flag.nullish(),
						watched_true_set_at: count.nullish(),
						watch_start: count.nullish(),
						watch_end: count.nullish(),
						watch_duration: count.nullish(),
						watched_live: flag.nullish(),
						watched_replay: flag.nullish(),
						watch_start_replay: count.nullish(),
						watch_end_replay: count.nullish(),
						watch_duration_replay: count.nullish(),
						captions_language: text.nullish(),
						payment_to_watch_completed: flag.nullish(),
						eligible_to_watch: flag.nullish(),
						unsubscribed: flag.nullish(),
						unsubscription_source: text.nullish(),
						unsubscribed_at: count.nullish(),
						time_zone: text.nullish(),
						browser_language: text.nullish(),
						created_at: count.nullish(),
						email_updated_at: count.nullish(),
						email_verified: flag.nullish(),
						email_verified_at: count.nullish(),
						auto_subscribe: flag.nullish(),
						utm_source: text.nullish(),
						utm_medium: text.nullish(),
						utm_campaign: text.nullish(),
						utm_term: text.nullish(),
						utm_content: text.nullish(),
					})
					.nullish(),
			}),
		),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'payments.list': z.looseObject({
		total_count: count.nullish(),
		subscription_payments: z.array(
			z.looseObject({
				payment_key: text.nullish(),
				provider_payment_id: id.nullish(),
				provider_payment_state: text.nullish(),
				payment_method: text.nullish(),
				amount: text.nullish(),
				amount_paid: text.nullish(),
				amount_includes_taxes: flag.nullish(),
				amount_tax_calculated_automatically: flag.nullish(),
				currency: text.nullish(),
				discount_used: flag.nullish(),
				application_fee: text.nullish(),
				created_at: count.nullish(),
				payment_completed_at: count.nullish(),
				subscription: z
					.looseObject({
						id: id.nullish(),
						firstname: text.nullish(),
						surname: text.nullish(),
						company: text.nullish(),
						job_title: text.nullish(),
						email: text.nullish(),
						street: text.nullish(),
						house_number: text.nullish(),
						city: text.nullish(),
						postcode: text.nullish(),
						province: text.nullish(),
						country: text.nullish(),
						phone: text.nullish(),
						external_id: id.nullish(),
						extra_fields: z
							.looseObject({ extra_field_123: text.nullish() })
							.nullish(),
						consent_fields: z
							.looseObject({ 'Privacy policy': text.nullish() })
							.nullish(),
						custom_field: text.nullish(),
						registration_ip: text.nullish(),
						registration_source: text.nullish(),
						watch_link: text.nullish(),
						watched: flag.nullish(),
						watched_true_set_at: count.nullish(),
						watch_start: count.nullish(),
						watch_end: count.nullish(),
						watch_duration: count.nullish(),
						watched_live: flag.nullish(),
						watched_replay: flag.nullish(),
						watch_start_replay: count.nullish(),
						watch_end_replay: count.nullish(),
						watch_duration_replay: count.nullish(),
						captions_language: text.nullish(),
						viewer_limit_hit_reason: text.nullish(),
						given_access_after_viewer_limit: flag.nullish(),
						payment_to_watch_completed: flag.nullish(),
						eligible_to_watch: flag.nullish(),
						unsubscribed: flag.nullish(),
						unsubscription_source: text.nullish(),
						unsubscribed_at: count.nullish(),
						time_zone: text.nullish(),
						browser_language: text.nullish(),
						created_at: count.nullish(),
						email_updated_at: count.nullish(),
						email_verified: flag.nullish(),
						email_verified_at: count.nullish(),
						auto_subscribe: flag.nullish(),
						utm_source: text.nullish(),
						utm_medium: text.nullish(),
						utm_campaign: text.nullish(),
						utm_term: text.nullish(),
						utm_content: text.nullish(),
					})
					.nullish(),
			}),
		),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'subscriptions.list': z.looseObject({
		total_count: count.nullish(),
		subscriptions: z.array(
			z.looseObject({
				episode: episodeWebinarReply.nullish(),
				id: id.nullish(),
				firstname: text.nullish(),
				surname: text.nullish(),
				company: text.nullish(),
				job_title: text.nullish(),
				email: text.nullish(),
				street: text.nullish(),
				house_number: text.nullish(),
				city: text.nullish(),
				postcode: text.nullish(),
				province: text.nullish(),
				country: text.nullish(),
				phone: text.nullish(),
				external_id: id.nullish(),
				extra_fields: z
					.looseObject({ extra_field_123: text.nullish() })
					.nullish(),
				consent_fields: z
					.looseObject({ 'Privacy policy': text.nullish() })
					.nullish(),
				custom_field: text.nullish(),
				registration_ip: text.nullish(),
				registration_source: text.nullish(),
				confirmation_link: text.nullish(),
				watch_link: text.nullish(),
				watched: flag.nullish(),
				watched_true_set_at: count.nullish(),
				watch_start: count.nullish(),
				watch_end: count.nullish(),
				watch_duration: count.nullish(),
				watched_live: flag.nullish(),
				watched_replay: flag.nullish(),
				watch_start_replay: count.nullish(),
				watch_end_replay: count.nullish(),
				watch_duration_replay: count.nullish(),
				captions_language: text.nullish(),
				viewer_limit_hit_reason: text.nullish(),
				given_access_after_viewer_limit: flag.nullish(),
				payment_to_watch_completed: flag.nullish(),
				eligible_to_watch: flag.nullish(),
				unsubscribed: flag.nullish(),
				unsubscription_source: text.nullish(),
				unsubscribed_at: count.nullish(),
				time_zone: text.nullish(),
				browser_language: text.nullish(),
				created_at: count.nullish(),
				email_updated_at: count.nullish(),
				email_verified: flag.nullish(),
				email_verified_at: count.nullish(),
				auto_subscribe: flag.nullish(),
				utm_source: text.nullish(),
				utm_medium: text.nullish(),
				utm_campaign: text.nullish(),
				utm_term: text.nullish(),
				utm_content: text.nullish(),
			}),
		),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'videos.list': z.looseObject({
		total_count: count.nullish(),
		videos: z.array(videoReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'webinars.list': z.looseObject({
		webinars: z.array(
			z.looseObject({
				published: flag.nullish(),
				episodes: z.array(episodeWebinarReply).nullish(),
				registration_page: registrationPageReply.nullish(),
				id: id.nullish(),
				title: text.nullish(),
				language: text.nullish(),
				url: text.nullish(),
				view_without_registration_url: text.nullish(),
				ondemand: flag.nullish(),
				maximum_number_of_subscribers: count.nullish(),
				maximum_number_of_viewers: count.nullish(),
				metadata_title: text.nullish(),
				metadata_description: text.nullish(),
				metadata_image: text.nullish(),
				archived: flag.nullish(),
				created_at: count.nullish(),
				registration_fields: z
					.array(
						z.looseObject({
							name: text.nullish(),
							label: text.nullish(),
							input_type: text.nullish(),
							position: count.nullish(),
							mandatory: flag.nullish(),
							extra_field: flag.nullish(),
							field_options: z
								.array(z.looseObject({ label: open.nullish() }))
								.nullish(),
						}),
					)
					.nullish(),
				department: z
					.looseObject({ id: id.nullish(), name: text.nullish() })
					.nullish(),
				user: z
					.looseObject({
						id: id.nullish(),
						firstname: text.nullish(),
						surname: text.nullish(),
						email: text.nullish(),
					})
					.nullish(),
			}),
		),
		total_count: count.nullish(),
		pages: z
			.looseObject({
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'broadcasts.listChapters': z.looseObject({
		total_count: count.nullish(),
		chapters: z.array(chapterReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'episodes.listChapters': z.looseObject({
		total_count: count.nullish(),
		chapters: z.array(chapterReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'interactions.list': z.looseObject({
		total_count: count.nullish(),
		interactions: z.array(interactionReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'videos.listTranscriptions': z.looseObject({
		total_count: count.nullish(),
		transcriptions: z.array(transcriptionReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'webinarEmails.listSendings': z.looseObject({
		total_count: count.nullish(),
		email_sendings: z.array(emailSendingReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'webinarEmails.list': z.looseObject({
		total_count: count.nullish(),
		emails: z.array(webinarEmailReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'webinarEmails.previewRecipients': z.looseObject({
		total_count: count.nullish(),
		recipients: z.array(emailRecipientReply),
		pages: z
			.looseObject({
				next: text.nullish(),
				page: count.nullish(),
				per_page: count.nullish(),
				total_pages: count.nullish(),
			})
			.nullish(),
	}),
	'broadcasts.reschedule': z.looseObject({
		id: id,
		date: z.union([count, text]).nullish(),
		has_ended: flag.nullish(),
		cancelled: flag.nullish(),
		started_at: z.union([count, text]).nullish(),
		ended_at: z.union([count, text]).nullish(),
		duration: count.nullish(),
		subscriptions_count: count.nullish(),
		viewers_count: count.nullish(),
		live_viewers_count: count.nullish(),
		replay_available: flag.nullish(),
		replay_available_until: z.union([count, text]).nullish(),
		public_replay_link: text.nullish(),
		replay_viewers_count: count.nullish(),
		public_replay_viewers_count: count.nullish(),
		active_yesterdays_replay: flag.nullish(),
		active_jit: flag.nullish(),
		enrichments: z
			.looseObject({
				summaries: z
					.looseObject({
						short: z.record(z.string(), text).nullish(),
						long: z.record(z.string(), text).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		episode: z
			.looseObject({
				id: id.nullish(),
				webinar_id: id.nullish(),
				title: text.nullish(),
				internal_title: text.nullish(),
				type: text.nullish(),
				subscriptions_count: count.nullish(),
				estimated_duration: count.nullish(),
			})
			.nullish(),
		webinar: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				internal_title: text.nullish(),
				url: text.nullish(),
				ondemand: flag.nullish(),
				registration_page: registrationPageReply.nullish(),
			})
			.nullish(),
	}),
	'broadcasts.get': z.looseObject({
		id: id,
		date: count.nullish(),
		has_ended: flag.nullish(),
		cancelled: flag.nullish(),
		started_at: count.nullish(),
		ended_at: count.nullish(),
		duration: count.nullish(),
		subscriptions_count: count.nullish(),
		viewers_count: count.nullish(),
		live_viewers_count: count.nullish(),
		replay_available: flag.nullish(),
		replay_available_until: count.nullish(),
		public_replay_link: text.nullish(),
		replay_viewers_count: count.nullish(),
		active_yesterdays_replay: flag.nullish(),
		active_jit: flag.nullish(),
		enrichments: z
			.looseObject({
				summaries: z
					.looseObject({
						short: z.looseObject({ en: text.nullish() }).nullish(),
						long: z.looseObject({ en: text.nullish() }).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		episode: z
			.looseObject({
				webinar_id: id.nullish(),
				id: id.nullish(),
				title: text.nullish(),
				internal_title: text.nullish(),
				type: text.nullish(),
				subscriptions_count: count.nullish(),
				estimated_duration: count.nullish(),
			})
			.nullish(),
		webinar: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				internal_title: text.nullish(),
				url: text.nullish(),
				ondemand: flag.nullish(),
				registration_page: registrationPageReply.nullish(),
			})
			.nullish(),
	}),
	'contacts.get': z.looseObject({
		id: id,
		account_id: id.nullish(),
		firstname: text.nullish(),
		surname: text.nullish(),
		email: text.nullish(),
		company: text.nullish(),
		country: text.nullish(),
		street: text.nullish(),
		house_number: text.nullish(),
		postcode: text.nullish(),
		city: text.nullish(),
		province: text.nullish(),
		phone: text.nullish(),
		subscriptions_count: count.nullish(),
		channel_subscriptions_count: count.nullish(),
		created_at: z.union([count, text]).nullish(),
		updated_at: z.union([count, text]).nullish(),
	}),
	'subscriptions.get': z.looseObject({
		episode: episodeWebinarReply.nullish(),
		id: id,
		firstname: text.nullish(),
		surname: text.nullish(),
		company: text.nullish(),
		job_title: text.nullish(),
		street: text.nullish(),
		house_number: text.nullish(),
		city: text.nullish(),
		postcode: text.nullish(),
		province: text.nullish(),
		country: text.nullish(),
		phone: text.nullish(),
		external_id: id.nullish(),
		extra_fields: map.nullish(),
		consent_fields: map.nullish(),
		custom_field: text.nullish(),
		registration_ip: text.nullish(),
		registration_source: text.nullish(),
		auto_subscribe: flag.nullish(),
		utm_source: text.nullish(),
		utm_medium: text.nullish(),
		utm_campaign: text.nullish(),
		utm_term: text.nullish(),
		utm_content: text.nullish(),
		confirmation_link: text.nullish(),
		watch_link: text.nullish(),
		watched: flag.nullish(),
		watched_true_set_at: count.nullish(),
		watch_start: count.nullish(),
		watch_end: count.nullish(),
		watch_duration: count.nullish(),
		watched_live: flag.nullish(),
		watched_replay: flag.nullish(),
		watch_start_replay: count.nullish(),
		watch_end_replay: count.nullish(),
		watch_duration_replay: count.nullish(),
		captions_language: text.nullish(),
		viewer_limit_hit_reason: text.nullish(),
		given_access_after_viewer_limit: flag.nullish(),
		payment_to_watch_completed: flag.nullish(),
		eligible_to_watch: flag.nullish(),
		unsubscribed: flag.nullish(),
		time_zone: text.nullish(),
		browser_language: text.nullish(),
		created_at: count.nullish(),
		email_updated_at: count.nullish(),
		email_verified: flag.nullish(),
		email_verified_at: count.nullish(),
		assessment: z
			.looseObject({
				result: flag.nullish(),
				criteria: z
					.array(
						z.looseObject({ type: text.nullish(), result: flag.nullish() }),
					)
					.nullish(),
			})
			.nullish(),
		poll_votes: z
			.array(
				z.looseObject({
					question: text.nullish(),
					answers: z.array(text).nullish(),
				}),
			)
			.nullish(),
		quiz_answers: z
			.array(
				z.looseObject({
					question: text.nullish(),
					answered_correctly: flag.nullish(),
					answers: z.array(text).nullish(),
				}),
			)
			.nullish(),
		evaluation_form_answers: z
			.array(
				z.looseObject({
					question: text.nullish(),
					answers: z.array(text).nullish(),
				}),
			)
			.nullish(),
		calls_to_action: z
			.array(
				z.looseObject({
					title: text.nullish(),
					type: text.nullish(),
					url: text.nullish(),
					created_at: count.nullish(),
					form: z
						.array(
							z.looseObject({ key: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
		messages: z
			.array(
				z.looseObject({
					id: id.nullish(),
					type: text.nullish(),
					message: text.nullish(),
					created_at: count.nullish(),
				}),
			)
			.nullish(),
		questions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					question_request_id: id.nullish(),
					question: text.nullish(),
					upvotes_count: count.nullish(),
					created_at: count.nullish(),
				}),
			)
			.nullish(),
		payments: z
			.array(
				z.looseObject({
					payment_key: text.nullish(),
					provider_payment_id: id.nullish(),
					provider_payment_state: text.nullish(),
					payment_method: text.nullish(),
					amount: text.nullish(),
					amount_paid: text.nullish(),
					amount_includes_taxes: flag.nullish(),
					amount_tax_calculated_automatically: flag.nullish(),
					currency: text.nullish(),
					discount_used: flag.nullish(),
					application_fee: text.nullish(),
					created_at: count.nullish(),
					payment_completed_at: count.nullish(),
				}),
			)
			.nullish(),
		broadcast: z
			.looseObject({
				id: id.nullish(),
				date: count.nullish(),
				has_ended: flag.nullish(),
				cancelled: flag.nullish(),
				started_at: count.nullish(),
				ended_at: count.nullish(),
				duration: count.nullish(),
				subscriptions_count: count.nullish(),
				viewers_count: count.nullish(),
				live_viewers_count: count.nullish(),
				replay_viewers_count: count.nullish(),
				active_yesterdays_replay: flag.nullish(),
				active_jit: flag.nullish(),
				enrichments: z
					.looseObject({
						summaries: z
							.looseObject({
								short: z.looseObject({ en: text.nullish() }).nullish(),
								long: z.looseObject({ en: text.nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		webinar: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				ondemand: flag.nullish(),
			})
			.nullish(),
		viewing_sessions: z
			.array(
				z.looseObject({
					start_at: count.nullish(),
					end_at: count.nullish(),
					start_position: count.nullish(),
					end_position: count.nullish(),
					duration: count.nullish(),
				}),
			)
			.nullish(),
		replay_viewing_sessions: z
			.array(
				z.looseObject({
					start_at: count.nullish(),
					end_at: count.nullish(),
					start_position: count.nullish(),
					end_position: count.nullish(),
					duration: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'videos.getTranscription': z.looseObject({
		id: id,
		video_id: id.nullish(),
		type: text.nullish(),
		language: text.nullish(),
		state: text.nullish(),
		created_at: z.union([count, text]).nullish(),
		updated_at: z.union([count, text]).nullish(),
		original_transcription_id: id.nullish(),
		lines: z
			.array(
				z.looseObject({
					index: count.nullish(),
					text: text.nullish(),
					start: count.nullish(),
					end: count.nullish(),
					language: text.nullish(),
					speaker_subscription_id: id.nullish(),
				}),
			)
			.nullish(),
	}),
	'webinars.get': z.looseObject({
		published: flag.nullish(),
		episodes: z.array(episodeWebinarReply).nullish(),
		registration_page: registrationPageReply.nullish(),
		id: id,
		title: text.nullish(),
		language: text.nullish(),
		url: text.nullish(),
		view_without_registration_url: text.nullish(),
		ondemand: flag.nullish(),
		maximum_number_of_subscribers: count.nullish(),
		maximum_number_of_viewers: count.nullish(),
		metadata_title: text.nullish(),
		metadata_description: text.nullish(),
		metadata_image: text.nullish(),
		archived: flag.nullish(),
		created_at: count.nullish(),
		registration_fields: z
			.array(
				z.looseObject({
					name: text.nullish(),
					label: text.nullish(),
					input_type: text.nullish(),
					position: count.nullish(),
					mandatory: flag.nullish(),
					extra_field: flag.nullish(),
					field_options: z
						.array(z.looseObject({ label: text.nullish() }))
						.nullish(),
				}),
			)
			.nullish(),
		department: z
			.looseObject({ id: id.nullish(), name: text.nullish() })
			.nullish(),
		user: z
			.looseObject({
				id: id.nullish(),
				firstname: text.nullish(),
				surname: text.nullish(),
				email: text.nullish(),
			})
			.nullish(),
	}),
	'account.get': z.looseObject({
		company: text.nullish(),
		email: text.nullish(),
		features: z.array(text),
		limits: z
			.looseObject({
				maximum_live_viewers: count.nullish(),
				maximum_users: count.nullish(),
				maximum_webinar_users: count.nullish(),
				maximum_brandings: count.nullish(),
				maximum_video_files: count.nullish(),
				maximum_api_requests_per_minute: count.nullish(),
				maximum_api_requests_per_hour: count.nullish(),
				maximum_api_requests_per_day: count.nullish(),
				unlimited_departments: flag.nullish(),
				unlimited_email_domains: flag.nullish(),
			})
			.nullish(),
	}),
	'broadcasts.getStatistics': z.looseObject({
		broadcast_id: id.nullish(),
		counts: z
			.looseObject({
				subscriptions: count.nullish(),
				viewers: count.nullish(),
				live_viewers: count.nullish(),
				replay_viewers: count.nullish(),
				public_messages: count.nullish(),
				questions: count.nullish(),
			})
			.nullish(),
		durations: z
			.looseObject({
				duration: count.nullish(),
				average_watch_time: count.nullish(),
			})
			.nullish(),
		rates: z
			.looseObject({
				chat: count.nullish(),
				public_question: count.nullish(),
				interaction: count.nullish(),
				poll: count.nullish(),
				quiz: count.nullish(),
				cta: count.nullish(),
			})
			.nullish(),
		conversions: z
			.looseObject({
				events: count.nullish(),
				subscribers: count.nullish(),
				completed: count.nullish(),
				revenue: text.nullish(),
			})
			.nullish(),
	}),
	'interactions.getResults': z.looseObject({
		interaction_id: id.nullish(),
		scope: z
			.looseObject({
				webinar_id: id.nullish(),
				episode_id: id.nullish(),
				broadcast_id: id.nullish(),
			})
			.nullish(),
		type: text.nullish(),
		total_votes: count.nullish(),
		correct_votes: count.nullish(),
		options: z.array(
			z.looseObject({
				id: id.nullish(),
				label: text.nullish(),
				correct: flag.nullish(),
				votes: count.nullish(),
			}),
		),
		other_votes: count.nullish(),
	}),
	'webinars.getStatistics': z.looseObject({
		webinar_id: id.nullish(),
		counts: z
			.looseObject({
				subscriptions: count.nullish(),
				viewers: count.nullish(),
				live_viewers: count.nullish(),
				replay_viewers: count.nullish(),
				public_messages: count.nullish(),
				questions: count.nullish(),
			})
			.nullish(),
		durations: z
			.looseObject({
				duration: count.nullish(),
				average_watch_time: count.nullish(),
			})
			.nullish(),
		rates: z
			.looseObject({
				chat: count.nullish(),
				public_question: count.nullish(),
				interaction: count.nullish(),
				poll: count.nullish(),
				quiz: count.nullish(),
				cta: count.nullish(),
			})
			.nullish(),
	}),
	'broadcasts.subscribe': z.looseObject({
		episode: episodeWebinarReply.nullish(),
		id: id,
		firstname: text.nullish(),
		surname: text.nullish(),
		company: text.nullish(),
		job_title: text.nullish(),
		email: text.nullish(),
		country: text.nullish(),
		phone: text.nullish(),
		external_id: id.nullish(),
		extra_fields: map.nullish(),
		consent_fields: map.nullish(),
		custom_field: text.nullish(),
		registration_ip: text.nullish(),
		registration_source: text.nullish(),
		auto_subscribe: flag.nullish(),
		utm_source: text.nullish(),
		utm_medium: text.nullish(),
		utm_campaign: text.nullish(),
		utm_term: text.nullish(),
		utm_content: text.nullish(),
		confirmation_link: text.nullish(),
		watch_link: text.nullish(),
		watched: flag.nullish(),
		watched_live: flag.nullish(),
		watched_replay: flag.nullish(),
		watch_duration_replay: count.nullish(),
		captions_language: text.nullish(),
		viewer_limit_hit_reason: text.nullish(),
		given_access_after_viewer_limit: flag.nullish(),
		payment_to_watch_completed: flag.nullish(),
		eligible_to_watch: flag.nullish(),
		unsubscribed: flag.nullish(),
		time_zone: text.nullish(),
		browser_language: text.nullish(),
		created_at: count.nullish(),
		email_verified: flag.nullish(),
		email_verified_at: count.nullish(),
		broadcast: z
			.looseObject({
				id: id.nullish(),
				date: count.nullish(),
				has_ended: flag.nullish(),
				cancelled: flag.nullish(),
				duration: count.nullish(),
				subscriptions_count: count.nullish(),
				viewers_count: count.nullish(),
				live_viewers_count: count.nullish(),
				replay_available: flag.nullish(),
				replay_available_until: count.nullish(),
				public_replay_link: text.nullish(),
				replay_viewers_count: count.nullish(),
				active_yesterdays_replay: flag.nullish(),
				active_jit: flag.nullish(),
				enrichments: z
					.looseObject({
						summaries: z
							.looseObject({
								short: z.looseObject({ en: text.nullish() }).nullish(),
								long: z.looseObject({ en: text.nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		webinar: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				ondemand: flag.nullish(),
			})
			.nullish(),
	}),
	'webinars.subscribe': z.looseObject({
		subscriptions: z.array(
			z.looseObject({
				episode: episodeWebinarReply.nullish(),
				id: id.nullish(),
				firstname: text.nullish(),
				surname: text.nullish(),
				company: text.nullish(),
				job_title: text.nullish(),
				email: text.nullish(),
				country: text.nullish(),
				phone: text.nullish(),
				external_id: id.nullish(),
				extra_fields: map.nullish(),
				consent_fields: map.nullish(),
				custom_field: text.nullish(),
				registration_ip: text.nullish(),
				registration_source: text.nullish(),
				auto_subscribe: flag.nullish(),
				utm_source: text.nullish(),
				utm_medium: text.nullish(),
				utm_campaign: text.nullish(),
				utm_term: text.nullish(),
				utm_content: text.nullish(),
				watch_link: text.nullish(),
				watched: flag.nullish(),
				watched_true_set_at: count.nullish(),
				watch_start: count.nullish(),
				watch_end: count.nullish(),
				watch_duration: count.nullish(),
				watched_live: flag.nullish(),
				watched_replay: flag.nullish(),
				watch_start_replay: count.nullish(),
				watch_end_replay: count.nullish(),
				watch_duration_replay: count.nullish(),
				captions_language: text.nullish(),
				viewer_limit_hit_reason: text.nullish(),
				given_access_after_viewer_limit: flag.nullish(),
				payment_to_watch_completed: flag.nullish(),
				eligible_to_watch: flag.nullish(),
				unsubscribed: flag.nullish(),
				time_zone: text.nullish(),
				browser_language: text.nullish(),
				created_at: count.nullish(),
				email_updated_at: count.nullish(),
				email_verified: flag.nullish(),
				email_verified_at: count.nullish(),
				broadcast: z
					.looseObject({
						id: id.nullish(),
						date: count.nullish(),
						has_ended: flag.nullish(),
						cancelled: flag.nullish(),
						started_at: count.nullish(),
						ended_at: count.nullish(),
						duration: count.nullish(),
						subscriptions_count: count.nullish(),
						viewers_count: count.nullish(),
						live_viewers_count: count.nullish(),
						replay_viewers_count: count.nullish(),
						active_yesterdays_replay: flag.nullish(),
						active_jit: flag.nullish(),
						enrichments: z
							.looseObject({
								summaries: z
									.looseObject({
										short: z.looseObject({ en: open.nullish() }).nullish(),
										long: z.looseObject({ en: open.nullish() }).nullish(),
									})
									.nullish(),
							})
							.nullish(),
						public_replay_viewers_count: count.nullish(),
					})
					.nullish(),
				webinar: z
					.looseObject({
						id: id.nullish(),
						title: text.nullish(),
						internal_title: text.nullish(),
						url: text.nullish(),
						ondemand: flag.nullish(),
					})
					.nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'subscriptions.unsubscribe': z.looseObject({
		episode: episodeWebinarReply.nullish(),
		id: id,
		firstname: text.nullish(),
		surname: text.nullish(),
		company: text.nullish(),
		job_title: text.nullish(),
		email: text.nullish(),
		street: text.nullish(),
		house_number: text.nullish(),
		city: text.nullish(),
		postcode: text.nullish(),
		province: text.nullish(),
		country: text.nullish(),
		phone: text.nullish(),
		external_id: id.nullish(),
		extra_fields: map.nullish(),
		consent_fields: map.nullish(),
		custom_field: text.nullish(),
		registration_ip: text.nullish(),
		registration_source: text.nullish(),
		auto_subscribe: flag.nullish(),
		utm_source: text.nullish(),
		utm_medium: text.nullish(),
		utm_campaign: text.nullish(),
		utm_term: text.nullish(),
		utm_content: text.nullish(),
		confirmation_link: text.nullish(),
		watch_link: text.nullish(),
		watched: flag.nullish(),
		watched_true_set_at: count.nullish(),
		watch_start: count.nullish(),
		watch_end: count.nullish(),
		watch_duration: count.nullish(),
		watched_live: flag.nullish(),
		watched_replay: flag.nullish(),
		watch_start_replay: count.nullish(),
		watch_end_replay: count.nullish(),
		watch_duration_replay: count.nullish(),
		captions_language: text.nullish(),
		viewer_limit_hit_reason: text.nullish(),
		given_access_after_viewer_limit: flag.nullish(),
		payment_to_watch_completed: flag.nullish(),
		eligible_to_watch: flag.nullish(),
		unsubscribed: flag.nullish(),
		unsubscription_source: text.nullish(),
		unsubscribed_at: count.nullish(),
		time_zone: text.nullish(),
		browser_language: text.nullish(),
		created_at: count.nullish(),
		email_updated_at: count.nullish(),
		email_verified: flag.nullish(),
		email_verified_at: count.nullish(),
		assessment: z
			.looseObject({
				result: flag.nullish(),
				criteria: z
					.array(
						z.looseObject({ type: text.nullish(), result: flag.nullish() }),
					)
					.nullish(),
			})
			.nullish(),
		poll_votes: z
			.array(
				z.looseObject({
					question: text.nullish(),
					answers: z.array(text).nullish(),
				}),
			)
			.nullish(),
		quiz_answers: z
			.array(
				z.looseObject({
					question: text.nullish(),
					answered_correctly: flag.nullish(),
					answers: z.array(text).nullish(),
				}),
			)
			.nullish(),
		evaluation_form_answers: z
			.array(
				z.looseObject({
					question: text.nullish(),
					answers: z.array(text).nullish(),
				}),
			)
			.nullish(),
		calls_to_action: z
			.array(
				z.looseObject({
					title: text.nullish(),
					type: text.nullish(),
					url: text.nullish(),
					created_at: count.nullish(),
					form: z
						.array(
							z.looseObject({ key: text.nullish(), value: text.nullish() }),
						)
						.nullish(),
				}),
			)
			.nullish(),
		messages: z
			.array(
				z.looseObject({
					id: id.nullish(),
					type: text.nullish(),
					message: text.nullish(),
					created_at: count.nullish(),
				}),
			)
			.nullish(),
		payments: z
			.array(
				z.looseObject({
					payment_key: text.nullish(),
					provider_payment_id: id.nullish(),
					provider_payment_state: text.nullish(),
					payment_method: text.nullish(),
					amount: text.nullish(),
					amount_paid: text.nullish(),
					amount_includes_taxes: flag.nullish(),
					amount_tax_calculated_automatically: flag.nullish(),
					currency: text.nullish(),
					discount_used: flag.nullish(),
					application_fee: text.nullish(),
					created_at: count.nullish(),
					payment_completed_at: count.nullish(),
				}),
			)
			.nullish(),
		broadcast: z
			.looseObject({
				id: id.nullish(),
				date: count.nullish(),
				has_ended: flag.nullish(),
				cancelled: flag.nullish(),
				started_at: count.nullish(),
				ended_at: count.nullish(),
				duration: count.nullish(),
				subscriptions_count: count.nullish(),
				viewers_count: count.nullish(),
				live_viewers_count: count.nullish(),
				replay_viewers_count: count.nullish(),
				active_yesterdays_replay: flag.nullish(),
				active_jit: flag.nullish(),
				enrichments: z
					.looseObject({
						summaries: z
							.looseObject({
								short: z.looseObject({ en: text.nullish() }).nullish(),
								long: z.looseObject({ en: text.nullish() }).nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		webinar: z
			.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				ondemand: flag.nullish(),
			})
			.nullish(),
	}),
};
