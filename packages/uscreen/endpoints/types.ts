import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const moment = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
// Seconds since 1970, which Uscreen takes as a number or as text.
const seconds = z.union([z.number().int().min(1), z.string().regex(/^\d+$/)]);
const tagNames = z
	.array(z.string().regex(/^[a-z0-9-]+$/))
	.max(25)
	.describe('Lowercase letters, numbers and dashes, such as annual-member.');
const skip_automations = z
	.boolean()
	.optional()
	.describe(
		'true keeps the store from starting its automatic emails for this.',
	);
const manual = z
	.boolean()
	.optional()
	.describe(
		'true when you bill the customer outside Uscreen. Your contract with Uscreen may charge for that.',
	);
const outView = z.looseObject({
	content_title: z.string().nullish(),
	content_id: reference.nullish(),
	content_type: z.string().nullish(),
	video_id: reference.nullish(),
	author_id: reference.nullish(),
	author_name: z.string().nullish(),
	user_id: reference.nullish(),
	user_name: z.string().nullish(),
	country_code: z.string().nullish(),
	duration: numeric.nullish(),
	browser: z.string().nullish(),
	os: z.string().nullish(),
	platform: z.string().nullish(),
	view_start: numeric.nullish(),
	view_end: numeric.nullish(),
});
const outTotalWatchTime = z.looseObject({
	total_watch_time: numeric.nullish(),
});
const outCustomer = z.looseObject({
	created_at: numeric.nullish(),
	email: z.string().nullish(),
	id: reference.nullish(),
	name: z.string().nullish(),
	subscriber: z.boolean().nullish(),
	avatar_url: z.string().nullish(),
	referrer: z.string().nullish(),
	custom_fields: z.record(z.string(), z.json()).nullish(),
	utm_params: z
		.looseObject({
			utm_source: z.string().nullish(),
			utm_medium: z.string().nullish(),
			utm_term: z.string().nullish(),
			utm_content: z.string().nullish(),
			utm_campaign: z.string().nullish(),
		})
		.nullish(),
	opted_in_for_news_and_updates: z.boolean().nullish(),
	opted_in_for_community_updates: z.boolean().nullish(),
	origin: z.string().nullish(),
	legacy_id: reference.nullish(),
	tags: z.array(z.string()).nullish(),
	subscribed_topic_ids: z.array(reference).nullish(),
});
const inCustomerPost = z.strictObject({
	email: email.describe('Customer email. Should be unique'),
	name: z.string().describe('Customer name'),
	password: z
		.string()
		.optional()
		.describe(
			'Password (8 characters minimum). If password is blank, it will be generated automatically.',
		),
	payment_user_id: identifier
		.optional()
		.describe(
			'For matching Stripe accounts, you can transfer Stripe User ID here.',
		),
	skip_invite: z
		.boolean()
		.optional()
		.describe(
			"If you don't want to send a platform invite email, please send skip_invite = true.",
		),
	field_1: z
		.string()
		.optional()
		.describe("Value for store's custom user field 1"),
	field_2: z
		.string()
		.optional()
		.describe("Value for store's custom user field 2"),
	field_3: z
		.string()
		.optional()
		.describe("Value for store's custom user field 3"),
	opted_in_for_news_and_updates: z
		.boolean()
		.optional()
		.describe(
			'If you want to have the customer opted out of news and update emails, send opted_in_for_news_and_updates = false.',
		),
	opted_in_for_community_updates: z
		.boolean()
		.optional()
		.describe(
			"If you want to have the customer opted out of community update emails, send opted_in_for_community_updates = false. As with opted_in_for_news_and_updates, the default applies to new customers only and never overwrites an existing lead's choice.",
		),
	legacy_id: identifier
		.optional()
		.describe(
			'External identifier used to reference this customer in third-party systems',
		),
	tags: z
		.array(z.string())
		.optional()
		.describe(
			'List of tag names to assign to this customer at creation. Names must contain only lowercase letters, numbers, and dashes (e.g. "annual-member", "vip"). Maximum 25 tags.',
		),
	unsubscribed_topic_ids: z
		.array(identifier)
		.optional()
		.describe(
			'Email topic ids to unsubscribe this customer from at creation (emailTopics.list has them). Only ever unsubscribes — topics left out of the list are untouched.',
		),
});
const outSingleSignOnLink = z.looseObject({ url: z.string().nullish() });
const outEmailTopic = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	kind: z.string().nullish(),
	system: z.boolean().nullish(),
});
const outAccess = z.looseObject({
	canceled_at: numeric.nullish(),
	created_at: numeric.nullish(),
	id: reference.nullish(),
	origin: z.string().nullish(),
	perform_action_at: numeric.nullish(),
	product_id: reference.nullish(),
	product_type: z.string().nullish(),
	with_manual_billing: z.boolean().nullish(),
});
const inAccessPost = z.strictObject({
	product_id: identifier.describe('Product ID'),
	product_type: z
		.enum(['program', 'recurring', 'rent', 'freebie', 'fixed_price'])
		.describe(
			'Uscreen system product type. Can be a program|recurring|rent|freebie|fixed_price',
		),
	with_manual_billing: z
		.boolean()
		.optional()
		.describe(
			'Allows you to process billing outside the Uscreen platform. Default false.',
		),
	skip_automations: z
		.boolean()
		.optional()
		.describe(
			'When true, automation enrollment (e.g. bundle_assigned) is skipped for this action. Defaults to false.',
		),
});
const outSubscription = z.looseObject({
	id: reference.nullish(),
	perform_action_at: numeric.nullish(),
	canceled_at: numeric.nullish(),
	created_at: numeric.nullish(),
	product_id: reference.nullish(),
	product_type: z.string().nullish(),
	with_manual_billing: z.boolean().nullish(),
	origin: z.string().nullish(),
	platform: z.string().nullish(),
	duration: numeric.nullish(),
	price: numeric.nullish(),
	currency: z.string().nullish(),
	trial: z.boolean().nullish(),
	trial_period: numeric.nullish(),
	pauses_at: numeric.nullish(),
	resumes_at: numeric.nullish(),
	cover_fees: z.boolean().nullish(),
	covered_fees: numeric.nullish(),
});
const inSubscriptionPost = z.strictObject({
	product_id: identifier.describe('Subscription plan ID'),
	with_manual_billing: z
		.boolean()
		.optional()
		.describe(
			'Process billing outside the Uscreen platform. Defaults to false. When true, omit perform_action_at.',
		),
	perform_action_at: z
		.number()
		.int()
		.optional()
		.describe(
			'Unix timestamp for the next billing/renewal date. Omit when with_manual_billing is true.',
		),
	currency: z
		.string()
		.optional()
		.describe(
			"Three-letter currency code (ISO 4217) for localized pricing. Must be one of the store's configured currencies. When omitted, the store's default currency is used.",
		),
	cover_fees: z
		.boolean()
		.optional()
		.describe(
			'When true, transaction fees are added to the subscription price and covered by the customer. Only applicable when the store has cover-my-fees enabled.',
		),
	skip_automations: z
		.boolean()
		.optional()
		.describe(
			'When true, automation enrollment (e.g. subscription_assigned) is skipped for this action. Defaults to false.',
		),
});
const outGroup = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	billing_email: z.string().nullish(),
	plan_id: reference.nullish(),
	plan_title: z.string().nullish(),
	number_of_seats: numeric.nullish(),
	used_seats: numeric.nullish(),
	status: z.string().nullish(),
	perform_action_at: numeric.nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
});
const inGroupPost = z.strictObject({
	name: z.string().describe('Group name'),
	billing_email: email.describe('Billing email for the group'),
	plan_id: identifier.describe(
		'Subscription Plan ID associated with the group',
	),
	number_of_seats: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Number of seats in the group. If not provided or nil, no seat limits will be applied.',
		),
});
const outGroupMember = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	role: z.string().nullish(),
	joined_on: numeric.nullish(),
});
const inGroupMemberPost = z.strictObject({
	email: email.describe("Member's email address"),
	name: z.string().describe("Member's full name"),
	role: z
		.enum(['member', 'manager'])
		.describe(
			"Member's role in the group. Can be 'member' or 'manager'. Defaults to 'member' if not provided.",
		),
	skip_automations: z
		.boolean()
		.optional()
		.describe(
			'When true, automation enrollment (e.g. lead_created) is skipped for this action. Defaults to false.',
		),
});
const outTax = z.looseObject({
	amount: numeric.nullish(),
	country_code: z.string().nullish(),
	description: z.string().nullish(),
	display_name: z.string().nullish(),
	inclusive: z.boolean().nullish(),
	jurisdiction: z.string().nullish(),
	percentage: numeric.nullish(),
	state: z.string().nullish(),
	tax_type: z.string().nullish(),
});
const outInvoice = z.looseObject({
	amount: numeric.nullish(),
	created_at: numeric.nullish(),
	coupon: z.string().nullish(),
	currency: z.string().nullish(),
	discount: numeric.nullish(),
	gift_amount: numeric.nullish(),
	id: reference.nullish(),
	localized_amount: numeric.nullish(),
	localized_currency: z.string().nullish(),
	localized_discount: numeric.nullish(),
	localized_gift_amount: numeric.nullish(),
	localized_original_price: numeric.nullish(),
	origin: z.string().nullish(),
	original_price: numeric.nullish(),
	paid_at: numeric.nullish(),
	product_id: reference.nullish(),
	product_type: z.string().nullish(),
	status: z.string().nullish(),
	taxes: z.array(outTax).nullish(),
	trial: z.boolean().nullish(),
	updated_at: numeric.nullish(),
	user_id: reference.nullish(),
});
const outOffer = z.looseObject({
	created_at: numeric.nullish(),
	description: z.string().nullish(),
	id: reference.nullish(),
	main_image_url: z.string().nullish(),
	price_cents: numeric.nullish(),
	price_mode: z.string().nullish(),
	private: z.boolean().nullish(),
	rental_period: z.string().nullish(),
	rental_price_cents: numeric.nullish(),
	rental_price_mode: z.string().nullish(),
	title: z.string().nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
});
const outAuthor = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	image: z.string().nullish(),
	permalink: z.string().nullish(),
});
const outCategory = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	public: z.boolean().nullish(),
	permalink: z.string().nullish(),
	legacy_id: reference.nullish(),
});
const outContent = z.looseObject({
	author: outAuthor.nullish(),
	blocked_countries: z.array(z.string()).nullish(),
	categories: z.array(outCategory).nullish(),
	content_type: z.string().nullish(),
	created_at: numeric.nullish(),
	description: z.string().nullish(),
	downloadable: z.boolean().nullish(),
	duration: numeric.nullish(),
	event_launch_date: numeric.nullish(),
	event_state: z.string().nullish(),
	featured_category_image_url: z.string().nullish(),
	free: z.boolean().nullish(),
	id: reference.nullish(),
	main_poster_url: z.string().nullish(),
	meta_description: z.string().nullish(),
	meta_title: z.string().nullish(),
	part_of_subscription: z.boolean().nullish(),
	permalink: z.string().nullish(),
	preregistration_screen_text: z.string().nullish(),
	price_cents: numeric.nullish(),
	published_at: numeric.nullish(),
	release_at: numeric.nullish(),
	release_stage: z.string().nullish(),
	rental_period: z.string().nullish(),
	rental_price_cents: numeric.nullish(),
	secondary_poster_url: z.string().nullish(),
	short_description: z.string().nullish(),
	square_poster_url: z.string().nullish(),
	subscription_plans: z.array(outOffer).nullish(),
	tags: z.array(z.string()).nullish(),
	title: z.string().nullish(),
	trailer_id: reference.nullish(),
	video_count: numeric.nullish(),
	legacy_id: reference.nullish(),
});
const outPlaylistItem = z.looseObject({
	chapter_type: z.string().nullish(),
	created_at: numeric.nullish(),
	free: z.boolean().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
});
const outVideo = z.looseObject({
	chapter_ids: z.array(reference).nullish(),
	created_at: numeric.nullish(),
	duration: numeric.nullish(),
	filename: z.string().nullish(),
	id: reference.nullish(),
	preview_image_url: z.string().nullish(),
	published_at: numeric.nullish(),
	size: numeric.nullish(),
	source: z.string().nullish(),
	author: outAuthor.nullish(),
	legacy_id: reference.nullish(),
});

export const uscreenEndpointInputSchemas = {
	'analytics.listViews': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results per page (default 10, max 100)'),
		user_id: identifier.optional().describe('User ID or Email'),
		content_id: identifier
			.optional()
			.describe('Video, Collection or Live Event ID'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z. Must be within last 12 months. Default: 6 months ago. Stores that used the 12-month default before December 2026 keep it. Pass `from` to control the range',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z. Default: current time',
			),
	}),
	'analytics.getWatchTime': z.strictObject({
		user_id: identifier.optional().describe('User ID or Email'),
		content_id: identifier
			.optional()
			.describe('Video, Collection or Live Event ID'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z. Must be within last 12 months. Default: 12 months ago',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z. Default: current time',
			),
	}),
	'analytics.summarize': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results per page (default 50, max 100)'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z. Must be within last 12 months. Default: 6 months ago. Stores that used the 12-month default before December 2026 keep it. Pass `from` to control the range',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z. Default: current time',
			),
	}),
	'customers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		date_field: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe(
				'Date field to filter by. Available fields: created_at, updated_at. Default: created_at. If not set, created_at is used',
			),
	}),
	'customers.get': z.strictObject({
		id: segment.describe('The ID or the email address.'),
	}),
	'customers.create': z.strictObject({
		body: z.strictObject({
			email: email.describe('Customer email. Should be unique'),
			name: z.string().describe('Customer name'),
			password: z
				.string()
				.optional()
				.describe(
					'Password (8 characters minimum). If password is blank, it will be generated automatically.',
				),
			payment_user_id: identifier
				.optional()
				.describe(
					'For matching Stripe accounts, you can transfer Stripe User ID here.',
				),
			skip_invite: z
				.boolean()
				.optional()
				.describe(
					"If you don't want to send a platform invite email, please send skip_invite = true.",
				),
			field_1: z
				.string()
				.optional()
				.describe("Value for store's custom user field 1"),
			field_2: z
				.string()
				.optional()
				.describe("Value for store's custom user field 2"),
			field_3: z
				.string()
				.optional()
				.describe("Value for store's custom user field 3"),
			opted_in_for_news_and_updates: z
				.boolean()
				.optional()
				.describe(
					'If you want to have the customer opted out of news and update emails, send opted_in_for_news_and_updates = false.',
				),
			opted_in_for_community_updates: z
				.boolean()
				.optional()
				.describe(
					"If you want to have the customer opted out of community update emails, send opted_in_for_community_updates = false. As with opted_in_for_news_and_updates, the default applies to new customers only and never overwrites an existing lead's choice.",
				),
			legacy_id: identifier
				.optional()
				.describe(
					'External identifier used to reference this customer in third-party systems',
				),
			tags: tagNames.optional(),
			unsubscribed_topic_ids: z
				.array(identifier)
				.optional()
				.describe(
					'Email topic ids to unsubscribe this customer from at creation (emailTopics.list has them). Only ever unsubscribes — topics left out of the list are untouched.',
				),
		}),
	}),
	'customers.update': z.strictObject({
		id: segment.describe('The ID or the email address.'),
		body: z
			.strictObject({
				name: z.string().optional().describe("New customer's name"),
				field_1: z
					.string()
					.optional()
					.describe("Value for store's custom user field 1"),
				field_2: z
					.string()
					.optional()
					.describe("Value for store's custom user field 2"),
				field_3: z
					.string()
					.optional()
					.describe("Value for store's custom user field 3"),
				add_tags: tagNames
					.optional()
					.describe(
						'A name that does not exist yet becomes a new tag, also when it is a typo. The automations for a tag, or for any tag, then run.',
					),
				remove_tags: tagNames.optional(),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'customers.updateAccount': z.strictObject({
		id: segment.describe('The ID or the email address.'),
		body: z
			.strictObject({
				email: email.optional().describe("New customer's email"),
				password: z
					.string()
					.optional()
					.describe("New customer's password (8 characters minimum)"),
				payment_user_id: identifier
					.nullable()
					.optional()
					.describe(
						'Stripe Customer ID. Cannot be changed if the customer has an active subscription or if both a Stripe Customer ID and payment details are already on file.',
					),
				opted_in_for_news_and_updates: z
					.boolean()
					.optional()
					.describe('When enabled, the customer will receive marketing emails'),
				opted_in_for_community_updates: z
					.boolean()
					.optional()
					.describe(
						'When enabled, the customer will receive community update emails',
					),
				tags: tagNames.optional(),
				unsubscribed_topic_ids: z
					.array(identifier)
					.optional()
					.describe(
						'Email topic ids to unsubscribe this customer from (emailTopics.list has them). Unlike `tags`, this is NOT a replace operation — it only ever unsubscribes. An empty list and an omitted field are both no-ops.',
					),
			})
			.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
	}),
	'customers.createSignInLink': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
	}),
	'emailTopics.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
	}),
	'accesses.list': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
		page: z.number().int().min(1).optional().describe('Page number'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
	}),
	'accesses.get': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
		id: segment,
	}),
	'accesses.grant': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
		body: z.strictObject({
			product_id: identifier,
			product_type: z
				.enum(['program', 'recurring', 'rent', 'freebie', 'fixed_price'])
				.describe(
					'program is a single title, recurring a plan, fixed_price a bundle.',
				),
			perform_action_at: z
				.union([seconds, moment])
				.optional()
				.describe(
					'When a rental ends or a plan is due next, in Unix seconds. Uscreen fills it in when you leave it out.',
				),
			with_manual_billing: manual,
			skip_automations,
		}),
	}),
	'accesses.revoke': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
		id: segment,
	}),
	'subscriptions.get': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
	}),
	'subscriptions.create': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
		body: z
			.strictObject({
				product_id: identifier.describe('The plan, from offers.list.'),
				with_manual_billing: manual,
				perform_action_at: seconds
					.optional()
					.describe('The next billing date in Unix seconds.'),
				currency: z
					.string()
					.regex(/^[A-Z]{3}$/)
					.optional(),
				cover_fees: z
					.boolean()
					.optional()
					.describe('Adds the transaction fee to what the customer pays.'),
				skip_automations,
			})
			.refine(
				(v) => !(v.with_manual_billing && v.perform_action_at !== undefined),
				{
					path: ['perform_action_at'],
					message: 'Leave it out with manual billing',
				},
			),
	}),
	'subscriptions.cancel': z.strictObject({
		customer_id: segment.describe(
			'The ID or the email address of the customer.',
		),
	}),
	'groups.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		date_field: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe(
				'Date field to filter by. Available fields: created_at, updated_at. Default: created_at. If not set, created_at is used',
			),
	}),
	'groups.create': z.strictObject({ body: inGroupPost }),
	'groups.delete': z.strictObject({ id: segment }),
	'groupMembers.list': z.strictObject({
		group_id: segment.describe('Group ID'),
		page: z.number().int().min(1).optional().describe('Page number'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		date_field: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe(
				'Date field to filter by. Available fields: created_at, updated_at. Default: created_at. If not set, created_at is used',
			),
	}),
	'groupMembers.add': z.strictObject({
		group_id: segment.describe('Group ID'),
		body: inGroupMemberPost,
	}),
	'groupMembers.remove': z.strictObject({
		group_id: segment.describe('Group ID'),
		user_id: segment.describe('User ID'),
	}),
	'invoices.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		date_field: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe(
				'Date field to filter by. Available fields: created_at, updated_at. Default: created_at. If not set, created_at is used',
			),
	}),
	'invoices.get': z.strictObject({ id: segment.describe('Invoice ID') }),
	'offers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
	}),
	'offers.get': z.strictObject({ id: segment.describe('Offer ID') }),
	'contents.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		include: z
			.enum(['author'])
			.optional()
			.describe(
				'Comma-separated list of relationship paths to include in the response. Available relationships: author.',
			),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		content_type: z
			.enum(['collection', 'live_event', 'video'])
			.optional()
			.describe('Filter results by content type (enum)'),
	}),
	'contents.get': z.strictObject({
		id: segment.describe('Content ID (same as program ID)'),
		include: z
			.enum(['author'])
			.optional()
			.describe(
				'Comma-separated list of relationship paths to include in the response. Available relationships: author.',
			),
	}),
	'contents.publish': z.strictObject({
		content_id: segment.describe('Content ID'),
		event_launch_datetime: moment
			.optional()
			.describe(
				'**Live events only.** The date and time when the live event is scheduled to launch, formatted in RFC 3339. Must be in the future. Example: 2025-06-01T12:00:00Z. Similar to what `scheduled` offers for videos and collections.',
			),
	}),
	'contents.unpublish': z.strictObject({
		content_id: segment.describe('Content ID'),
	}),
	'contents.schedule': z.strictObject({
		content_id: segment.describe('Content ID'),
		scheduled_datetime: moment.describe(
			'The date and time to publish the content, formatted in RFC 3339. Must be in the future. Example: 2025-06-01T12:00:00Z',
		),
		schedule_published: z
			.boolean()
			.optional()
			.describe(
				'Set to true to allow scheduling content that is currently published. The content will be unpublished and scheduled for the new date.',
			),
	}),
	'playlistItems.list': z.strictObject({
		content_id: segment.describe('Content ID (same as program ID)'),
	}),
	'playlistItems.get': z.strictObject({
		content_id: segment.describe('Content ID (same as program ID)'),
		id: segment.describe('Playlist Item ID'),
	}),
	'videos.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number'),
		include: z
			.enum(['author'])
			.optional()
			.describe(
				'Comma-separated list of relationship paths to include in the response. Available relationships: author.',
			),
		from: moment
			.optional()
			.describe(
				'Starting date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
		to: moment
			.optional()
			.describe(
				'Ending date and time for the filter range, formatted in RFC 3339. Example: 2023-01-01T00:00:00Z',
			),
	}),
	'videos.get': z.strictObject({
		id: segment.describe('Program ID'),
		include: z
			.enum(['author'])
			.optional()
			.describe(
				'Comma-separated list of relationship paths to include in the response. Available relationships: author.',
			),
	}),
};
export const uscreenEndpointOutputSchemas = {
	'analytics.listViews': z.looseObject({
		items: z.array(outView).optional(),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'analytics.getWatchTime': outTotalWatchTime,
	'analytics.summarize': z.looseObject({
		nextPage: z.number().optional(),
		total: numeric.optional(),
		data: z.array(
			z.looseObject({
				user_id: reference.nullish(),
				video_id: reference.nullish(),
				view_count: numeric.nullish(),
				total_watch_time: numeric.nullish(),
			}),
		),
		period: z
			.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
			.nullish(),
	}),
	'customers.list': z.object({
		items: z.array(outCustomer),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'customers.get': outCustomer,
	'customers.create': outCustomer,
	'customers.update': outCustomer,
	'customers.updateAccount': outCustomer,
	'customers.createSignInLink': outSingleSignOnLink,
	'emailTopics.list': z.object({
		items: z.array(outEmailTopic),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'accesses.list': z.object({
		items: z.array(outAccess),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'accesses.get': outAccess,
	'accesses.grant': outAccess,
	'accesses.revoke': z.null(),
	'subscriptions.get': outSubscription.nullable(),
	'subscriptions.create': outSubscription,
	'subscriptions.cancel': outSubscription.nullable(),
	'groups.list': z.object({
		items: z.array(outGroup),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'groups.create': outGroup,
	'groups.delete': z.null(),
	'groupMembers.list': z.object({
		items: z.array(outGroupMember),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'groupMembers.add': outGroupMember,
	'groupMembers.remove': z.null(),
	'invoices.list': z.object({
		items: z.array(outInvoice),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'invoices.get': outInvoice,
	'offers.list': z.object({
		items: z.array(outOffer),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'offers.get': outOffer,
	'contents.list': z.object({
		items: z.array(outContent),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'contents.get': outContent,
	'contents.publish': outContent,
	'contents.unpublish': outContent,
	'contents.schedule': outContent,
	'playlistItems.list': z.array(outPlaylistItem),
	'playlistItems.get': outPlaylistItem,
	'videos.list': z.object({
		items: z.array(outVideo),
		nextPage: z.number().optional(),
		total: numeric.optional(),
	}),
	'videos.get': outVideo,
};
