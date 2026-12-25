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
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
const outUserResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	short_bio: z.string().nullish(),
	admin: z.boolean().nullish(),
	last_visited_at: z.string().nullish(),
});
const outNetworkResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	subdomain: z.string().nullish(),
	title: z.string().nullish(),
	subtitle: z.string().nullish(),
	purpose: z.string().nullish(),
	description: z.string().nullish(),
});
const outMeResponse = z.looseObject({
	user: outUserResponse.nullish(),
	network: outNetworkResponse.nullish(),
});
const outMemberResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	email: z.string().nullish(),
	member_type: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	time_zone: z.string().nullish(),
	location: z.string().nullish(),
	bio: z.string().nullish(),
	referral_count: numeric.nullish(),
	avatar: z.string().nullish(),
	categories: z.string().nullish(),
	permalink: z.string().nullish(),
	ambassador_level: z.string().nullish(),
	last_visited_at: z.string().nullish(),
});
const inMemberCreateRequest = z.strictObject({
	email: email.describe(
		'Email address of the member. Reuses an existing account with this address in the Network.',
	),
	first_name: z
		.string()
		.describe(
			'First name of the member. Replaces the first name on a reused account.',
		),
	last_name: z
		.string()
		.describe(
			'Last name of the member. Replaces the last name on a reused account.',
		),
	role: z
		.enum(['host', 'moderator', 'contributor'])
		.optional()
		.describe(
			"Role for the member (host, moderator, contributor). Defaults to 'contributor'.",
		),
	member_type: z
		.enum(['full', 'limited'])
		.optional()
		.describe(
			"Type of member to create. 'full' (default) joins the whole Network; 'limited' is added only to the spaces listed in space_ids.",
		),
	space_ids: z
		.array(identifier)
		.optional()
		.describe(
			"IDs of the spaces a limited member joins. Required when member_type is 'limited'; ignored otherwise. Duplicate IDs are ignored.",
		),
	send_welcome_email: z
		.boolean()
		.optional()
		.describe(
			'Whether to send a welcome email to the new member. Defaults to true.',
		),
});
const outSpaceResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	name: z.string().nullish(),
	collection_id: reference.nullish(),
});
const outPlanResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	pricing_type: z.string().nullish(),
	visible_to_members: z.boolean().nullish(),
	external: z.boolean().nullish(),
	multiple: z.boolean().nullish(),
	permalink: z.string().nullish(),
});
const outTagResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	color: z.string().nullish(),
	custom_field_id: reference.nullish(),
});
const inMemberTagAddRequest = z.strictObject({
	tag_id: identifier.describe('The ID of the tag to add to the member'),
});
const outBadgeResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	color: z.string().nullish(),
	custom_field_id: reference.nullish(),
	avatar_url: z.string().nullish(),
});
const inMemberBadgeRequest = z.strictObject({
	badge_id: identifier.describe('The ID of the badge to add to the member'),
});
const inSpaceRequest = z.strictObject({
	name: z.string().describe('The name of the space'),
});
const inBanRequest = z.strictObject({
	ban_reason: z.string().optional().describe('The reason for banning the user'),
});
const outCollectionResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	visible_to_members: z.boolean().nullish(),
	position: numeric.nullish(),
	explorable: z.boolean().nullish(),
});
const inCollectionSpacePosition = z.strictObject({
	space_id: identifier.describe('The ID of the space to reposition'),
	position: z
		.number()
		.int()
		.describe('The target position for the space (1-based)'),
});
const inCollectionOrderRequest = z.strictObject({
	spaces: z
		.array(inCollectionSpacePosition)
		.describe('Array of space position assignments'),
});
const outCollectionOrderItemResponse = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	position: numeric.nullish(),
});
const outAssetResponse = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	content_type: z.string().nullish(),
	size: numeric.nullish(),
});
const outPostResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	creator_id: reference.nullish(),
	space_id: reference.nullish(),
	summary: z.string().nullish(),
	description: z.string().nullish(),
	post_type: z.string().nullish(),
	images: z.array(z.string()).nullish(),
	files: z.array(outAssetResponse).nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	published_at: z.string().nullish(),
	last_activity_at: z.string().nullish(),
	content_type: z.string().nullish(),
	comments_enabled: z.boolean().nullish(),
	permalink: z.string().nullish(),
});
const inPostRequest = z.strictObject({
	space_id: identifier.describe('The ID of the space to post in'),
	title: z.string().describe('The title of the post'),
	description: z
		.string()
		.optional()
		.describe('The description/body content of the post'),
	post_type: z
		.string()
		.optional()
		.describe("The type of post to create (e.g., 'article')"),
});
const outEmbeddedLinkResponse = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	favicon_url: z.string().nullish(),
});
const outCommentResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	targetable_id: reference.nullish(),
	targetable_type: z.string().nullish(),
	text: z.string().nullish(),
	replyable: z.boolean().nullish(),
	depth: numeric.nullish(),
	cheer_count: numeric.nullish(),
	reply_count: numeric.nullish(),
	reply_to_id: reference.nullish(),
	author_id: reference.nullish(),
	space_id: reference.nullish(),
	files: z.array(outAssetResponse).nullish(),
	embedded_link: outEmbeddedLinkResponse.nullish(),
	permalink: z.string().nullish(),
});
const inCommentRequest = z.strictObject({
	text: z.string().describe('The comment text content'),
	reply_to_id: identifier
		.optional()
		.describe('The ID of the parent comment if this is a reply'),
});
const outReactionResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	space_id: reference.nullish(),
	network_id: reference.nullish(),
	targetable_id: reference.nullish(),
	targetable_type: z.string().nullish(),
	targetable_space_id: reference.nullish(),
	emoji: z.string().nullish(),
	base_emoji: z.string().nullish(),
	member_id: reference.nullish(),
});
const inReactionRequest = z.strictObject({
	emoji: z
		.string()
		.describe(
			'The emoji used for the reaction (may include skin tone modifiers)',
		),
});
const outPollChoiceResponse = z.looseObject({
	id: reference.nullish(),
	text: z.string().nullish(),
});
const outPollResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	post_type: z.string().nullish(),
	poll_type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	creator: outUserResponse.nullish(),
	space: outSpaceResponse.nullish(),
	images: z.array(z.string()).nullish(),
	choices: z.array(outPollChoiceResponse).nullish(),
	status: z.string().nullish(),
	published_at: z.string().nullish(),
	permalink: z.string().nullish(),
	comments_enabled: z.boolean().nullish(),
	last_activity_at: z.string().nullish(),
});
const inPollRequest = z.strictObject({
	space_id: identifier.describe(
		'The ID of the space where the poll will be created',
	),
	title: z.string().describe('The poll question/title'),
	description: z
		.string()
		.optional()
		.describe('Additional details or context for the poll'),
	poll_type: z
		.enum(['multiple_choice', 'hot_cold', 'percentage', 'question'])
		.describe(
			"The type of poll: 'multiple_choice' (list), 'hot_cold' (continuous slider), 'percentage' (percentage allocation), or 'question' (open-ended text response)",
		),
	choices: z
		.array(z.string())
		.optional()
		.describe(
			'Array of choice text strings (required for multiple_choice, hot_cold, and percentage polls)',
		),
	notify: z
		.boolean()
		.optional()
		.describe('Whether to notify Network members about the new poll'),
});
const outEventResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	post_type: z.string().nullish(),
	creator: outUserResponse.nullish(),
	images: z.array(z.string()).nullish(),
	permalink: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	recurrence_rule: z.string().nullish(),
	rsvp_enabled: z.boolean().nullish(),
	rsvp_closed: z.boolean().nullish(),
	restricted_event: z.boolean().nullish(),
	post_in_feed: z.boolean().nullish(),
	event_type: z.string().nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	time_zone: z.string().nullish(),
	location: z.string().nullish(),
	link: z.string().nullish(),
	frequency: z.string().nullish(),
	interval: numeric.nullish(),
});
const inEventCreateRequest = z.strictObject({
	title: z.string().describe('The event title'),
	description: z.string().optional().describe('The event description'),
	link: z.string().optional().describe('External event link URL'),
	starts_at: moment.describe(
		'The date and time the event starts (ISO8601 format)',
	),
	ends_at: moment.describe('The date and time the event ends (ISO8601 format)'),
	event_type: z
		.string()
		.describe("Type of event: 'online_meeting', 'local_meetup', etc."),
	space_id: identifier.describe(
		'ID of the space where the event will be created',
	),
	location: z.string().optional().describe('Physical location of the event'),
	time_zone: z
		.string()
		.optional()
		.describe('IANA timezone identifier for the event'),
	rsvp_enabled: z
		.boolean()
		.optional()
		.describe('Whether RSVPs are enabled (default: true)'),
	rsvp_closed: z
		.boolean()
		.optional()
		.describe('Whether RSVPs are closed (default: false)'),
	restricted_event: z
		.boolean()
		.optional()
		.describe(
			'Whether event is restricted to specific members (default: false)',
		),
	post_in_feed: z
		.boolean()
		.optional()
		.describe('Whether event appears in the activity feed (default: true)'),
	frequency: z
		.string()
		.optional()
		.describe(
			"Recurrence frequency: 'daily', 'weekly', 'monthly', or 'yearly'",
		),
	interval: z
		.number()
		.int()
		.optional()
		.describe(
			'Recurrence interval (e.g., 1 for every week, 2 for every 2 weeks)',
		),
	by_days: z
		.string()
		.optional()
		.describe(
			'Comma-separated list of recurrence day obreviations (SU/MO/TU/WE/TH/FR/SA)',
		),
	by_month_days: z
		.string()
		.optional()
		.describe('Comma-separated list of Nth day-of-the-month for recurrence)'),
	recurrence_count: z
		.number()
		.int()
		.optional()
		.describe('How many times the event should recurr'),
	recur_until: moment.optional().describe('End date for recurrence'),
});
const outEventCreatePayload = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	post_type: z.string().nullish(),
	space_id: reference.nullish(),
	creator_id: reference.nullish(),
	title: z.string().nullish(),
	summary: z.string().nullish(),
	event_type: z.string().nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	time_zone: z.string().nullish(),
	location: z.string().nullish(),
	frequency: z.string().nullish(),
	interval: numeric.nullish(),
	rsvp_enabled: z.boolean().nullish(),
	rsvp_closed: z.boolean().nullish(),
	restricted_event: z.boolean().nullish(),
	post_in_feed: z.boolean().nullish(),
	creator: outMemberResponse.nullish(),
	space: outSpaceResponse.nullish(),
	images: z.array(z.string()).nullish(),
	permalink: z.string().nullish(),
});
const outEventInstanceResponse = z.looseObject({
	post_id: reference.nullish(),
	starts_at: z.string().nullish(),
	ends_at: z.string().nullish(),
	instance_index: numeric.nullish(),
});
const outRsvpResponse = z.looseObject({
	id: reference.nullish(),
	updated: z.string().nullish(),
	status: z.string().nullish(),
	event: outEventCreatePayload.nullish(),
	member: outMemberResponse.nullish(),
	event_instance: outEventInstanceResponse.nullish(),
});
const inRsvpRequest = z.strictObject({
	member_id: identifier.describe('The ID of the member to RSVP on behalf of'),
	status: z
		.enum(['yes', 'maybe', 'no'])
		.describe('The RSVP status. Must be one of: yes, maybe, no'),
	instance_at: moment
		.optional()
		.describe(
			'The specific event instance for recurring events (ISO8601 format)',
		),
});
const outCourseworkResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	space_id: reference.nullish(),
	type: z.string().nullish(),
	parent_id: reference.nullish(),
	parent_type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	position: numeric.nullish(),
	completion_criteria: z.string().nullish(),
	unlocking_criteria: z.string().nullish(),
	children_count: numeric.nullish(),
	permalink: z.string().nullish(),
});
const inCourseworkRequest = z.strictObject({
	type: z
		.enum(['lesson', 'quiz', 'section'])
		.describe('The type of coursework to create (lesson, quiz, or section)'),
	parent_id: identifier
		.optional()
		.describe(
			'The ID of the parent coursework item (section or overview). If omitted, defaults to course overview',
		),
	title: z.string().optional().describe('The title of the coursework item'),
	description: z
		.string()
		.optional()
		.describe('The description/body content of the coursework item'),
	status: z
		.enum(['posted', 'hidden', 'pending'])
		.optional()
		.describe(
			'The visibility status (posted, hidden, pending). Defaults to hidden',
		),
	completion_criteria: z
		.string()
		.optional()
		.describe(
			'How completion is tracked (none, visited, button, video, primary_media, minimum_correct_percentage). primary_media reports button unless the lesson leads with Mighty audio or video, or a YouTube or mp4 header video link',
		),
	unlocking_criteria: z
		.string()
		.optional()
		.describe(
			'When content becomes available (none, sequential, time_from_course_join, scheduled_date)',
		),
});
const outInviteResponse = z.looseObject({
	recipient_email: z.string().nullish(),
	recipient_first_name: z.string().nullish(),
	recipient_last_name: z.string().nullish(),
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	sender_id: reference.nullish(),
	user_id: reference.nullish(),
});
const outCategoryResponse = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
});
const outSubscriptionPlanResponse = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	interval: z.string().nullish(),
	type: z.string().nullish(),
	has_free_trial: z.boolean().nullish(),
});
const outSubscriptionDetailResponse = z.looseObject({
	id: reference.nullish(),
	current_period_start: z.string().nullish(),
	current_period_end: z.string().nullish(),
	payment_platform: z.string().nullish(),
	canceled_at: z.string().nullish(),
	trial_length: numeric.nullish(),
	trial_start: z.string().nullish(),
	trial_end: z.string().nullish(),
	purchased_at: z.string().nullish(),
});
const outSubscriptionResponse = z.looseObject({
	member: outMemberResponse.nullish(),
	member_id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	time_zone: z.string().nullish(),
	location: z.string().nullish(),
	referral_count: numeric.nullish(),
	avatar: z.string().nullish(),
	categories: z.array(outCategoryResponse).nullish(),
	permalink: z.string().nullish(),
	ambassador_level: z.string().nullish(),
	plan: outSubscriptionPlanResponse.nullish(),
	subscription: outSubscriptionDetailResponse.nullish(),
});
const outPurchasePlanResponse = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	amount: numeric.nullish(),
	currency: z.string().nullish(),
	interval: z.string().nullish(),
	type: z.string().nullish(),
	has_free_trial: z.boolean().nullish(),
});
const outPurchaseDetailResponse = z.looseObject({
	id: reference.nullish(),
	tax_percent: numeric.nullish(),
	payment_platform: z.string().nullish(),
	purchased_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outPurchaseResponse = z.looseObject({
	member: outMemberResponse.nullish(),
	member_id: reference.nullish(),
	member_email: z.string().nullish(),
	member_first_name: z.string().nullish(),
	member_last_name: z.string().nullish(),
	member_time_zone: z.string().nullish(),
	member_location: z.string().nullish(),
	member_referral_count: numeric.nullish(),
	member_avatar: z.string().nullish(),
	member_categories: z.string().nullish(),
	member_permalink: z.string().nullish(),
	member_ambassador_level: z.string().nullish(),
	plan: outPurchasePlanResponse.nullish(),
	purchase: outPurchaseDetailResponse.nullish(),
});
const inInviteRequest = z.strictObject({
	recipient_email: z.string().describe('The recipients email address'),
	recipient_first_name: z
		.string()
		.optional()
		.describe("The recipient's first name"),
	recipient_last_name: z
		.string()
		.optional()
		.describe("The recipient's last name"),
	user_id: identifier
		.optional()
		.describe(
			'The ID of the user to record as the creator of the invite. If not provided, defaults to the owner of the authored API key.',
		),
});
const inTagRequest = z.strictObject({
	title: z.string().describe('The title of the tag'),
	description: z.string().optional().describe('The description of the tag'),
	color: z.string().optional().describe('The hex color code for the tag'),
});
const inBadgeRequest = z.strictObject({
	title: z.string().describe('The title of the badge'),
	description: z.string().optional().describe('The description of the badge'),
	color: z.string().optional().describe('The hex color code for the badge'),
	avatar_id: identifier.describe(
		'The ID of the asset to use as the badge image',
	),
});
const outCustomFieldResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	response_type: z.string().nullish(),
	location_granularity: z.string().nullish(),
});
const inCustomFieldRequest = z.strictObject({
	title: z.string().describe('The title of the profile field'),
	description: z
		.string()
		.optional()
		.describe('Description of the profile field'),
	placeholder: z
		.string()
		.optional()
		.describe('Placeholder text for the profile field input'),
	response_type: z
		.string()
		.describe(
			'The type of response this profile field accepts (dropdown_single_select, dropdown_multi_select, text_short, text_long, number, boolean, date, location, multi_location, date_range, recurring_date, url, phone_number)',
		),
	privacy: z
		.enum(['public', 'private'])
		.describe('Privacy level of the profile field (public, private)'),
	response_by: z
		.string()
		.describe('Who can respond to this profile field (individual_member)'),
	allow_ad_hoc: z
		.boolean()
		.optional()
		.describe('Whether members can add their own options (for dropdown types)'),
	max_responses: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of selections allowed. Required for dropdown_multi_select (between 2 and 40) and multi_location (between 2 and 5)',
		),
	options: z
		.array(z.string())
		.optional()
		.describe('Array of option texts for dropdown types'),
	min_value: z
		.number()
		.int()
		.optional()
		.describe('Minimum accepted value (for number fields; omit for unbounded)'),
	max_value: z
		.number()
		.int()
		.optional()
		.describe('Maximum accepted value (for number fields; omit for unbounded)'),
	location_granularity: z
		.string()
		.optional()
		.describe(
			'The level members pick a place at (address, city, state, country). Required for location fields, and fixed once the field exists',
		),
});
const outCustomFieldOptionResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	custom_field_id: reference.nullish(),
	member_count: numeric.nullish(),
	is_ad_hoc: z.boolean().nullish(),
	creator_id: reference.nullish(),
});
const inCustomFieldOptionRequest = z.strictObject({
	title: z.string().describe('The title of the option'),
	description: z.string().optional().describe('Description of the option'),
});
const outSegmentResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	color: z.string().nullish(),
	custom_field_id: reference.nullish(),
});
const outCustomFieldAnswerResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	user_id: reference.nullish(),
	custom_field_id: reference.nullish(),
	text: z.string().nullish(),
	number: numeric.nullish(),
	boolean_value: z.boolean().nullish(),
	date: z.string().nullish(),
	latitude: numeric.nullish(),
	longitude: numeric.nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	month: numeric.nullish(),
	day: numeric.nullish(),
	url: z.string().nullish(),
	phone_number: z.string().nullish(),
	segments: z.array(outSegmentResponse).nullish(),
	last_edited_at: z.string().nullish(),
});
const inCustomFieldAnswerLocationRequest = z.strictObject({
	label: z.string().describe("The place's display name"),
	latitude: z.number().describe("The place's latitude"),
	longitude: z.number().describe("The place's longitude"),
});
const inCustomFieldAnswerRequest = z.strictObject({
	text: z
		.string()
		.optional()
		.describe('The text response for text-based profile fields'),
	number: z
		.number()
		.int()
		.optional()
		.describe('The whole-number response for number profile fields'),
	boolean_value: z
		.boolean()
		.optional()
		.describe('The Yes/No response for Yes/No profile fields'),
	date: day
		.optional()
		.describe('The date response for date profile fields, as YYYY-MM-DD'),
	start_date: day
		.optional()
		.describe(
			'The start of the range for date range profile fields, as YYYY-MM-DD. Sent together with end_date',
		),
	end_date: day
		.optional()
		.describe(
			'The end of the range for date range profile fields, as YYYY-MM-DD. Sent together with start_date',
		),
	month: z
		.number()
		.int()
		.optional()
		.describe('The month response for recurring date profile fields'),
	day: z
		.number()
		.int()
		.optional()
		.describe('The day response for recurring date profile fields'),
	url: z
		.string()
		.optional()
		.describe('The web address response for URL profile fields'),
	phone_number: z
		.string()
		.optional()
		.describe(
			'The phone number response for phone number profile fields, in E.164 form',
		),
	latitude: z
		.number()
		.optional()
		.describe(
			'Latitude of the place, for location profile fields. Sent together with text and longitude',
		),
	longitude: z
		.number()
		.optional()
		.describe(
			'Longitude of the place, for location profile fields. Sent together with text and latitude',
		),
	locations: z
		.array(inCustomFieldAnswerLocationRequest)
		.optional()
		.describe(
			'Every place picked, for multi location profile fields. Replaces the stored places; an empty array clears them',
		),
	segment_ids: z
		.array(identifier)
		.optional()
		.describe('Array of segment IDs for dropdown profile fields'),
});
const outCustomFieldAnswerLocationResponse = z.looseObject({
	label: z.string().nullish(),
	latitude: numeric.nullish(),
	longitude: numeric.nullish(),
});
const outCustomFieldAnswersResponse = z.looseObject({
	member_id: reference.nullish(),
	custom_field_id: reference.nullish(),
	locations: z.array(outCustomFieldAnswerLocationResponse).nullish(),
	last_edited_at: z.string().nullish(),
});
const outAbuseReportResponse = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	member_id: reference.nullish(),
	targetable_id: reference.nullish(),
	targetable_type: z.string().nullish(),
	report_type: z.string().nullish(),
	reason: z.string().nullish(),
	context_id: reference.nullish(),
	context_type: z.string().nullish(),
	space_id: reference.nullish(),
	network_id: reference.nullish(),
	ignored_at: z.string().nullish(),
	ignored_by_id: reference.nullish(),
});

export const mightynetworksEndpointInputSchemas = {
	'me.get': z.strictObject({}),
	'network.get': z.strictObject({}),
	'members.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'members.get': z.strictObject({ id: segment.describe('ID of the member') }),
	'members.findByEmail': z.strictObject({
		email: email.describe('Email address of the member'),
	}),
	'members.create': z.strictObject({ body: inMemberCreateRequest }),
	'members.updateName': z.strictObject({
		id: segment.describe('ID of the member'),
		body: z
			.strictObject({
				first_name: z
					.string()
					.optional()
					.describe('New first name for the member'),
				last_name: z
					.string()
					.optional()
					.describe('New last name for the member'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'members.setRole': z.strictObject({
		id: segment.describe('ID of the member'),
		body: z.strictObject({
			role: z
				.enum(['host', 'moderator', 'contributor'])
				.describe('New role for the member (host, moderator, contributor)'),
		}),
	}),
	'members.setEmail': z.strictObject({
		id: segment.describe('ID of the member'),
		body: z.strictObject({
			email: email.describe('New email address for the member'),
		}),
	}),
	'members.deleteAccount': z.strictObject({
		id: segment.describe('ID of the member'),
	}),
	'members.remove': z.strictObject({
		id: segment.describe('ID of the member'),
		cancel_plans: z
			.boolean()
			.optional()
			.describe("Whether to also cancel the member's purchased plans"),
	}),
	'members.sendPasswordReset': z.strictObject({
		member_id: segment.describe('ID of the member'),
	}),
	'members.listSpaces': z.strictObject({
		member_id: segment.describe('ID of the member'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'members.listPlans': z.strictObject({
		member_id: segment.describe('The ID of the member'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'memberTags.list': z.strictObject({
		member_id: segment.describe('ID of the member'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'memberTags.get': z.strictObject({
		member_id: segment.describe('ID of the member'),
		tag_id: segment.describe('ID of the tag'),
	}),
	'memberTags.add': z.strictObject({
		member_id: segment.describe('ID of the member'),
		body: inMemberTagAddRequest,
	}),
	'memberTags.remove': z.strictObject({
		member_id: segment.describe('ID of the member'),
		tag_id: segment.describe('ID of the tag to remove'),
	}),
	'memberBadges.list': z.strictObject({
		member_id: segment.describe('ID of the member'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'memberBadges.get': z.strictObject({
		member_id: segment.describe('ID of the member'),
		badge_id: segment.describe('ID of the badge'),
	}),
	'memberBadges.add': z.strictObject({
		member_id: segment.describe('ID of the member'),
		body: inMemberBadgeRequest,
	}),
	'memberBadges.remove': z.strictObject({
		member_id: segment.describe('ID of the member'),
		badge_id: segment.describe('ID of the badge'),
	}),
	'spaces.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'spaces.get': z.strictObject({
		id: segment.describe('The ID of the space to fetch'),
	}),
	'spaces.create': z.strictObject({ body: inSpaceRequest }),
	'spaces.rename': z.strictObject({
		id: segment.describe('The ID of the space to update'),
		body: z
			.strictObject({
				name: z.string().optional().describe('The name of the space'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'spaces.moveToCollection': z.strictObject({
		id: segment.describe('The ID of the space to update'),
		body: z.strictObject({
			collection_id: identifier.describe(
				'The ID of the collection to move the space to',
			),
		}),
	}),
	'spaces.delete': z.strictObject({
		id: segment.describe('The ID of the space to delete'),
	}),
	'spaceMembers.list': z.strictObject({
		space_id: segment.describe('ID of the space'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'spaceMembers.get': z.strictObject({
		space_id: segment.describe('ID of the space'),
		user_id: segment.describe('ID of the user'),
	}),
	'spaceMembers.add': z.strictObject({
		space_id: segment.describe('ID of the space'),
		user_id: identifier.describe('ID of the user to add'),
	}),
	'spaceMembers.setRole': z.strictObject({
		space_id: segment.describe('ID of the space'),
		user_id: segment.describe('ID of the user'),
		body: z.strictObject({
			role: z
				.enum(['host', 'moderator', 'contributor'])
				.describe('New role for the member (host, moderator, contributor)'),
		}),
	}),
	'spaceMembers.remove': z.strictObject({
		space_id: segment.describe('ID of the space'),
		user_id: segment.describe('ID of the user to remove'),
	}),
	'spaceMembers.banFromNetwork': z.strictObject({
		space_id: segment.describe('ID of the space'),
		user_id: segment.describe('ID of the user to ban'),
		body: inBanRequest,
	}),
	'collections.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'collections.get': z.strictObject({
		id: segment.describe('ID of the collection'),
	}),
	'collections.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe("The collection's name"),
			description: z
				.string()
				.optional()
				.describe("The collection's description"),
		}),
	}),
	'collections.update': z.strictObject({
		id: segment.describe('The ID of the collection to update'),
		body: z
			.strictObject({
				name: z.string().optional().describe("The collection's name"),
				description: z
					.string()
					.optional()
					.describe("The collection's description"),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'collections.setVisibility': z.strictObject({
		id: segment.describe('The ID of the collection to update'),
		body: z.strictObject({
			visible_to_members: z
				.boolean()
				.describe('Whether the collection is visible to members'),
		}),
	}),
	'collections.reorderSpaces': z.strictObject({
		id: segment.describe('ID of the collection'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
		body: inCollectionOrderRequest,
	}),
	'collections.delete': z.strictObject({
		id: segment.describe('ID of the collection'),
	}),
	'posts.list': z.strictObject({
		space_id: identifier.optional().describe('Filter posts by space ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'posts.get': z.strictObject({
		id: segment.describe('The ID of the post to fetch'),
	}),
	'posts.create': z.strictObject({
		notify: z
			.boolean()
			.default(false)
			.describe('Notify the members of the Network.'),
		body: inPostRequest,
	}),
	'posts.update': z.strictObject({
		id: segment.describe('The ID of the post to update'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The title of the post'),
				description: z
					.string()
					.optional()
					.describe('The description/body content of the post'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'posts.updateAndNotify': z.strictObject({
		id: segment.describe('The ID of the post to update'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The title of the post'),
				description: z
					.string()
					.optional()
					.describe('The description/body content of the post'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'posts.delete': z.strictObject({
		id: segment.describe('The ID of the post to delete'),
	}),
	'posts.mute': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		user_id: identifier.describe('The ID of the user to mute the post for'),
	}),
	'posts.unmute': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		user_id: identifier.describe('The ID of the user to unmute the post for'),
	}),
	'comments.list': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'comments.get': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		id: segment.describe('The ID of the comment'),
	}),
	'comments.create': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		body: inCommentRequest,
	}),
	'comments.delete': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		id: segment.describe('The ID of the comment to delete'),
	}),
	'postReactions.list': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'postReactions.add': z.strictObject({
		post_id: segment.describe('The ID of the post'),
		body: inReactionRequest,
	}),
	'postReactions.remove': z.strictObject({
		post_id: segment.describe('The ID of the post'),
	}),
	'commentReactions.list': z.strictObject({
		comment_id: segment.describe('The ID of the comment'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'commentReactions.add': z.strictObject({
		comment_id: segment.describe('The ID of the comment'),
		body: inReactionRequest,
	}),
	'commentReactions.remove': z.strictObject({
		comment_id: segment.describe('The ID of the comment'),
	}),
	'polls.list': z.strictObject({
		space_id: identifier.optional().describe('Filter polls by space ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'polls.get': z.strictObject({
		id: segment.describe('ID of the poll or question'),
	}),
	'polls.create': z.strictObject({
		body: z
			.strictObject({
				space_id: identifier.describe(
					'The ID of the space where the poll will be created',
				),
				title: z.string().describe('The poll question/title'),
				description: z
					.string()
					.optional()
					.describe('Additional details or context for the poll'),
				poll_type: z
					.enum(['multiple_choice', 'hot_cold', 'percentage', 'question'])
					.describe(
						"The type of poll: 'multiple_choice' (list), 'hot_cold' (continuous slider), 'percentage' (percentage allocation), or 'question' (open-ended text response)",
					),
				choices: z
					.array(z.string())
					.optional()
					.describe(
						'Array of choice text strings (required for multiple_choice, hot_cold, and percentage polls)',
					),
				notify: z
					.boolean()
					.default(false)
					.describe('Whether to notify Network members about the new poll'),
			})
			.refine(
				(body) =>
					body.poll_type === 'question' || Boolean(body.choices?.length),
				{ path: ['choices'], message: 'Send the choices of the poll' },
			),
	}),
	'polls.update': z.strictObject({
		id: segment.describe('ID of the poll or question'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The poll question/title'),
				description: z
					.string()
					.optional()
					.describe('Additional details or context for the poll'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'polls.delete': z.strictObject({
		id: segment.describe('ID of the poll or question'),
	}),
	'events.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'events.get': z.strictObject({ id: segment.describe('ID of the event') }),
	'events.create': z.strictObject({ body: inEventCreateRequest }),
	'events.update': z.strictObject({
		id: segment.describe('ID of the event'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The event title'),
				description: z.string().optional().describe('The event description'),
				link: z.string().optional().describe('External event link URL'),
				starts_at: moment
					.optional()
					.describe('The date and time the event starts (ISO8601 format)'),
				ends_at: moment
					.optional()
					.describe('The date and time the event ends (ISO8601 format)'),
				event_type: z
					.string()
					.optional()
					.describe("Type of event: 'online_meeting', 'local_meetup', etc."),
				location: z
					.string()
					.optional()
					.describe('Physical location of the event'),
				time_zone: z
					.string()
					.optional()
					.describe('IANA timezone identifier for the event'),
				rsvp_enabled: z
					.boolean()
					.optional()
					.describe('Whether RSVPs are enabled (default: true)'),
				rsvp_closed: z
					.boolean()
					.optional()
					.describe('Whether RSVPs are closed (default: false)'),
				restricted_event: z
					.boolean()
					.optional()
					.describe(
						'Whether event is restricted to specific members (default: false)',
					),
				post_in_feed: z
					.boolean()
					.optional()
					.describe(
						'Whether event appears in the activity feed (default: true)',
					),
				frequency: z
					.string()
					.optional()
					.describe(
						"Recurrence frequency: 'daily', 'weekly', 'monthly', or 'yearly'",
					),
				interval: z
					.number()
					.int()
					.optional()
					.describe(
						'Recurrence interval (e.g., 1 for every week, 2 for every 2 weeks)',
					),
				by_days: z
					.string()
					.optional()
					.describe(
						'Comma-separated list of recurrence day abbreviations (SU/MO/TU/WE/TH/FR/SA)',
					),
				by_month_days: z
					.string()
					.optional()
					.describe(
						'Comma-separated list of Nth day-of-the-month for recurrence',
					),
				recurrence_count: z
					.number()
					.int()
					.optional()
					.describe('How many times the event should recur'),
				recur_until: moment.optional().describe('End date for recurrence'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'events.updateDetails': z.strictObject({
		id: segment.describe('ID of the event'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The event title'),
				description: z.string().optional().describe('The event description'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'events.delete': z.strictObject({ id: segment.describe('ID of the event') }),
	'rsvps.list': z.strictObject({
		event_id: segment.describe('ID of the event'),
		instance_at: moment
			.optional()
			.describe('Filter RSVPs for a specific recurring event instance'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'rsvps.get': z.strictObject({
		event_id: segment.describe('ID of the event'),
		id: segment.describe('ID of the RSVP'),
	}),
	'rsvps.set': z.strictObject({
		event_id: segment.describe('ID of the event'),
		body: inRsvpRequest,
	}),
	'rsvps.update': z.strictObject({
		event_id: segment.describe('ID of the event'),
		id: segment.describe('ID of the RSVP'),
		body: z
			.strictObject({
				member_id: identifier
					.optional()
					.describe('The ID of the member to RSVP on behalf of'),
				status: z
					.enum(['yes', 'maybe', 'no'])
					.optional()
					.describe('The RSVP status. Must be one of: yes, maybe, no'),
				instance_at: moment
					.optional()
					.describe(
						'The specific event instance for recurring events (ISO8601 format)',
					),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'rsvps.delete': z.strictObject({
		event_id: segment.describe('ID of the event'),
		id: segment.describe('ID of the RSVP'),
	}),
	'courseworks.list': z.strictObject({
		space_id: segment.describe(
			'The ID of the course (space) to fetch coursework from',
		),
		type: z
			.string()
			.optional()
			.describe('Filter by coursework type (lesson, quiz, section, overview)'),
		parent_id: identifier.optional().describe('Filter by parent coursework ID'),
		status: z
			.string()
			.optional()
			.describe('Filter by visibility status (posted, hidden, pending)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'courseworks.get': z.strictObject({
		space_id: segment.describe('The ID of the course (space)'),
		id: segment.describe('The ID of the coursework item'),
	}),
	'courseworks.createDraft': z.strictObject({
		space_id: segment.describe(
			'The ID of the course (space) to create coursework in',
		),
		body: z.strictObject({
			type: z
				.enum(['lesson', 'quiz', 'section'])
				.describe(
					'The type of coursework to create (lesson, quiz, or section)',
				),
			parent_id: identifier
				.optional()
				.describe(
					'The ID of the parent coursework item (section or overview). If omitted, defaults to course overview',
				),
			title: z.string().optional().describe('The title of the coursework item'),
			description: z
				.string()
				.optional()
				.describe('The description/body content of the coursework item'),
			completion_criteria: z
				.string()
				.optional()
				.describe(
					'How completion is tracked (none, visited, button, video, primary_media, minimum_correct_percentage). primary_media reports button unless the lesson leads with Mighty audio or video, or a YouTube or mp4 header video link',
				),
			unlocking_criteria: z
				.string()
				.optional()
				.describe(
					'When content becomes available (none, sequential, time_from_course_join, scheduled_date)',
				),
		}),
	}),
	'courseworks.create': z.strictObject({
		space_id: segment.describe(
			'The ID of the course (space) to create coursework in',
		),
		body: inCourseworkRequest,
	}),
	'courseworks.update': z.strictObject({
		space_id: segment.describe('The ID of the course (space)'),
		id: segment.describe('The ID of the coursework item to update'),
		body: z
			.strictObject({
				title: z
					.string()
					.optional()
					.describe('The title of the coursework item'),
				description: z
					.string()
					.optional()
					.describe('The description/body content of the coursework item'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'courseworks.updateSettings': z.strictObject({
		space_id: segment.describe('The ID of the course (space)'),
		id: segment.describe('The ID of the coursework item to update'),
		body: z
			.strictObject({
				status: z
					.enum(['posted', 'hidden', 'pending'])
					.optional()
					.describe('The visibility status (posted, hidden, pending)'),
				parent_id: identifier
					.optional()
					.describe(
						'Move to a new parent coursework item (section or overview)',
					),
				completion_criteria: z
					.string()
					.optional()
					.describe(
						'How completion is tracked (none, visited, button, video, primary_media, minimum_correct_percentage). primary_media reports button unless the lesson leads with Mighty audio or video, or a YouTube or mp4 header video link',
					),
				unlocking_criteria: z
					.string()
					.optional()
					.describe(
						'When content becomes available (none, sequential, time_from_course_join, scheduled_date)',
					),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'courseworks.delete': z.strictObject({
		space_id: segment.describe('The ID of the course (space)'),
		id: segment.describe('The ID of the coursework item to delete'),
	}),
	'plans.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'plans.get': z.strictObject({
		id: segment.describe('The ID of the plan to retrieve'),
	}),
	'plans.archive': z.strictObject({
		id: segment.describe('The ID of the plan to archive'),
	}),
	'planMembers.list': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'planMembers.get': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		member_id: segment.describe('The ID of the member'),
	}),
	'planMembers.add': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		user_id: identifier.describe('The user ID to add'),
	}),
	'planMembers.remove': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		id: segment.describe('The ID of the member (user) to remove'),
	}),
	'planInvites.list': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'planInvites.get': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		id: segment.describe('The ID of the invite'),
	}),
	'planInvites.send': z
		.strictObject({
			plan_id: segment.describe('The ID of the plan to invite to'),
			email: z.string().optional().describe('The email address to invite'),
			user_id: identifier.optional().describe('The user ID to invite'),
			message: z.string().optional().describe('Optional invite message'),
			coupon_id: identifier
				.optional()
				.describe(
					"Optional Promo Code (Coupon) ID to pre-apply at the invitee's checkout",
				),
		})
		.refine((v) => (v.email === undefined) !== (v.user_id === undefined), {
			path: ['email'],
			message: 'Send either email or user_id',
		}),
	'planInvites.resend': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		id: segment.describe('The ID of the invite to resend'),
	}),
	'planInvites.revoke': z.strictObject({
		plan_id: segment.describe('The ID of the plan'),
		id: segment.describe('The ID of the invite to revoke'),
	}),
	'subscriptions.list': z.strictObject({
		status: z
			.string()
			.optional()
			.describe("Filter by status: 'canceled' for archived subscriptions"),
		member_id: identifier.optional().describe('Filter by member (user) ID'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'subscriptions.get': z.strictObject({
		id: segment.describe('Subscription ID'),
	}),
	'subscriptions.cancel': z.strictObject({
		id: segment.describe('Subscription ID'),
		when: z
			.enum(['now', 'end_of_billing_cycle'])
			.optional()
			.describe(
				"When to cancel: 'now' (immediate) or 'end_of_billing_cycle' (default: 'end_of_billing_cycle')",
			),
	}),
	'purchases.list': z.strictObject({
		plan_id: identifier.optional().describe('Filter by plan ID'),
		member_id: identifier.optional().describe('Filter by member ID (user ID)'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'purchases.get': z.strictObject({
		id: segment.describe('ID of the purchase'),
	}),
	'purchases.revoke': z.strictObject({
		id: segment.describe('ID of the purchase'),
		immediate: z
			.boolean()
			.optional()
			.describe('Cancel immediately without grace period'),
	}),
	'invites.list': z.strictObject({
		email: z
			.string()
			.optional()
			.describe('Filter invites by recipient email address'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'invites.send': z.strictObject({ body: inInviteRequest }),
	'invites.update': z.strictObject({
		id: segment.describe('The ID of the invite to update'),
		body: z
			.strictObject({
				recipient_email: z
					.string()
					.optional()
					.describe('The recipients email address'),
				recipient_first_name: z
					.string()
					.optional()
					.describe("The recipient's first name"),
				recipient_last_name: z
					.string()
					.optional()
					.describe("The recipient's last name"),
				user_id: identifier
					.optional()
					.describe(
						'The ID of the user to record as the creator of the invite. If not provided, defaults to the owner of the authored API key.',
					),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'invites.delete': z.strictObject({
		id: segment.describe('The ID of the invite to update'),
	}),
	'tags.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'tags.get': z.strictObject({ id: segment.describe('ID of the tag') }),
	'tags.create': z.strictObject({ body: inTagRequest }),
	'tags.update': z.strictObject({
		id: segment.describe('ID of the tag'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The title of the tag'),
				description: z
					.string()
					.optional()
					.describe('The description of the tag'),
				color: z.string().optional().describe('The hex color code for the tag'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'tags.delete': z.strictObject({ id: segment.describe('ID of the tag') }),
	'badges.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'badges.get': z.strictObject({ id: segment.describe('ID of the badge') }),
	'badges.create': z.strictObject({ body: inBadgeRequest }),
	'badges.update': z.strictObject({
		id: segment.describe('ID of the badge'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The title of the badge'),
				description: z
					.string()
					.optional()
					.describe('The description of the badge'),
				color: z
					.string()
					.optional()
					.describe('The hex color code for the badge'),
				avatar_id: identifier
					.optional()
					.describe('The ID of the asset to use as the badge image'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'badges.delete': z.strictObject({ id: segment.describe('ID of the badge') }),
	'profileFields.list': z.strictObject({
		response_type: z
			.string()
			.optional()
			.describe(
				'Filter by response type. Valid values: tag, badge, dropdown_single_select, dropdown_multi_select, text_short, text_long, number, boolean, date, location, multi_location, date_range, recurring_date, url, phone_number. Invalid values are ignored.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'profileFields.get': z.strictObject({
		id: segment.describe('ID of the profile field'),
	}),
	'profileFields.create': z.strictObject({ body: inCustomFieldRequest }),
	'profileFields.update': z.strictObject({
		id: segment.describe('ID of the profile field'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The title of the profile field'),
				description: z
					.string()
					.optional()
					.describe('Description of the profile field'),
				placeholder: z
					.string()
					.optional()
					.describe('Placeholder text for the profile field input'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'profileFields.setVisibility': z.strictObject({
		id: segment.describe('ID of the profile field'),
		body: z
			.strictObject({
				status: z
					.enum(['visible', 'hidden', 'billing_disabled'])
					.optional()
					.describe(
						'Status of the profile field (visible, hidden, billing_disabled)',
					),
				notify_all_members: z
					.boolean()
					.optional()
					.describe(
						'Whether to notify all members when making the profile field visible',
					),
				primary: z
					.boolean()
					.optional()
					.describe('Whether this is the primary profile field'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'profileFields.delete': z.strictObject({
		id: segment.describe('ID of the profile field'),
	}),
	'profileFieldOptions.list': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		term: z
			.string()
			.optional()
			.describe('Search term to filter options by title'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'profileFieldOptions.get': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		id: segment.describe('ID of the option'),
	}),
	'profileFieldOptions.create': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		body: inCustomFieldOptionRequest,
	}),
	'profileFieldOptions.update': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		id: segment.describe('ID of the option'),
		body: z
			.strictObject({
				title: z.string().optional().describe('The title of the option'),
				description: z
					.string()
					.optional()
					.describe('Description of the option'),
			})
			.refine(
				(body) => Object.keys(body).length > 0,
				'Send at least one field',
			),
	}),
	'profileFieldOptions.delete': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		id: segment.describe('ID of the option'),
	}),
	'profileAnswers.list': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		member_id: segment.describe('ID of the member'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
	'profileAnswers.get': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		member_id: segment.describe('ID of the member'),
		id: segment.describe('ID of the response'),
	}),
	'profileAnswers.set': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		member_id: segment.describe('ID of the member'),
		body: z
			.strictObject({
				text: z
					.string()
					.optional()
					.describe('The text response for text-based profile fields'),
				number: z
					.number()
					.int()
					.optional()
					.describe('The whole-number response for number profile fields'),
				boolean_value: z
					.boolean()
					.optional()
					.describe('The Yes/No response for Yes/No profile fields'),
				date: day
					.optional()
					.describe('The date response for date profile fields, as YYYY-MM-DD'),
				start_date: day
					.optional()
					.describe(
						'The start of the range for date range profile fields, as YYYY-MM-DD. Sent together with end_date',
					),
				end_date: day
					.optional()
					.describe(
						'The end of the range for date range profile fields, as YYYY-MM-DD. Sent together with start_date',
					),
				month: z
					.number()
					.int()
					.optional()
					.describe('The month response for recurring date profile fields'),
				day: z
					.number()
					.int()
					.optional()
					.describe('The day response for recurring date profile fields'),
				url: z
					.string()
					.optional()
					.describe('The web address response for URL profile fields'),
				phone_number: z
					.string()
					.optional()
					.describe(
						'The phone number response for phone number profile fields, in E.164 form',
					),
				latitude: z
					.number()
					.optional()
					.describe(
						'Latitude of the place, for location profile fields. Sent together with text and longitude',
					),
				longitude: z
					.number()
					.optional()
					.describe(
						'Longitude of the place, for location profile fields. Sent together with text and latitude',
					),
				locations: z
					.array(inCustomFieldAnswerLocationRequest)
					.optional()
					.describe(
						'Every place picked, for multi location profile fields. Replaces the stored places',
					),
				segment_ids: z
					.array(identifier)
					.optional()
					.describe('Array of segment IDs for dropdown profile fields'),
			})
			.refine((body) => Object.keys(body).length > 0, 'Send at least one field')
			.refine(
				(body) =>
					Object.values(body).every((v) =>
						typeof v === 'string'
							? v.trim() !== ''
							: !Array.isArray(v) || v.length > 0,
					),
				'Use profileAnswers.delete to clear an answer',
			),
	}),
	'profileAnswers.delete': z.strictObject({
		custom_field_id: segment.describe('ID of the profile field'),
		member_id: segment.describe('ID of the member'),
	}),
	'abuseReports.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page number for pagination'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Items per page (max 100)'),
	}),
};
export const mightynetworksEndpointOutputSchemas = {
	'me.get': outMeResponse,
	'network.get': outNetworkResponse,
	'members.list': z.looseObject({
		items: z.array(outMemberResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'members.get': outMemberResponse,
	'members.findByEmail': outMemberResponse,
	'members.create': outMemberResponse,
	'members.updateName': outMemberResponse,
	'members.setRole': outMemberResponse,
	'members.setEmail': outMemberResponse,
	'members.deleteAccount': z.null(),
	'members.remove': z.null(),
	'members.sendPasswordReset': z.null(),
	'members.listSpaces': z.looseObject({
		items: z.array(outSpaceResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'members.listPlans': z.looseObject({
		items: z.array(outPlanResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'memberTags.list': z.looseObject({
		items: z.array(outTagResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'memberTags.get': outTagResponse,
	'memberTags.add': outTagResponse,
	'memberTags.remove': z.null(),
	'memberBadges.list': z.looseObject({
		items: z.array(outBadgeResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'memberBadges.get': outBadgeResponse,
	'memberBadges.add': outBadgeResponse,
	'memberBadges.remove': z.null(),
	'spaces.list': z.looseObject({
		items: z.array(outSpaceResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'spaces.get': outSpaceResponse,
	'spaces.create': outSpaceResponse,
	'spaces.rename': outSpaceResponse,
	'spaces.moveToCollection': outSpaceResponse,
	'spaces.delete': z.null(),
	'spaceMembers.list': z.looseObject({
		items: z.array(outMemberResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'spaceMembers.get': outMemberResponse,
	'spaceMembers.add': outMemberResponse,
	'spaceMembers.setRole': outMemberResponse,
	'spaceMembers.remove': z.null(),
	'spaceMembers.banFromNetwork': z.null(),
	'collections.list': z.looseObject({
		items: z.array(outCollectionResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'collections.get': outCollectionResponse,
	'collections.create': outCollectionResponse,
	'collections.update': outCollectionResponse,
	'collections.setVisibility': outCollectionResponse,
	'collections.reorderSpaces': z.looseObject({
		items: z.array(outCollectionOrderItemResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'collections.delete': z.null(),
	'posts.list': z.looseObject({
		items: z.array(outPostResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'posts.get': outPostResponse,
	'posts.create': outPostResponse,
	'posts.update': outPostResponse,
	'posts.updateAndNotify': outPostResponse,
	'posts.delete': z.null(),
	'posts.mute': z.null(),
	'posts.unmute': z.null(),
	'comments.list': z.looseObject({
		items: z.array(outCommentResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'comments.get': outCommentResponse,
	'comments.create': outCommentResponse,
	'comments.delete': z.null(),
	'postReactions.list': z.looseObject({
		items: z.array(outReactionResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'postReactions.add': outReactionResponse,
	'postReactions.remove': z.null(),
	'commentReactions.list': z.looseObject({
		items: z.array(outReactionResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'commentReactions.add': outReactionResponse,
	'commentReactions.remove': z.null(),
	'polls.list': z.looseObject({
		items: z.array(outPollResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'polls.get': outPollResponse,
	'polls.create': outPollResponse,
	'polls.update': outPollResponse,
	'polls.delete': z.null(),
	'events.list': z.looseObject({
		items: z.array(outEventResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'events.get': outEventResponse,
	'events.create': outEventResponse,
	'events.update': outEventResponse,
	'events.updateDetails': outEventResponse,
	'events.delete': z.null(),
	'rsvps.list': z.looseObject({
		items: z.array(outRsvpResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'rsvps.get': outRsvpResponse,
	'rsvps.set': outRsvpResponse,
	'rsvps.update': outRsvpResponse,
	'rsvps.delete': z.null(),
	'courseworks.list': z.looseObject({
		items: z.array(outCourseworkResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'courseworks.get': outCourseworkResponse,
	'courseworks.createDraft': outCourseworkResponse,
	'courseworks.create': outCourseworkResponse,
	'courseworks.update': outCourseworkResponse,
	'courseworks.updateSettings': outCourseworkResponse,
	'courseworks.delete': z.null(),
	'plans.list': z.looseObject({
		items: z.array(outPlanResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'plans.get': outPlanResponse,
	'plans.archive': z.null(),
	'planMembers.list': z.looseObject({
		items: z.array(outMemberResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'planMembers.get': outMemberResponse,
	'planMembers.add': outPlanResponse,
	'planMembers.remove': z.null(),
	'planInvites.list': z.looseObject({
		items: z.array(outInviteResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'planInvites.get': outInviteResponse,
	'planInvites.send': outInviteResponse,
	'planInvites.resend': outInviteResponse,
	'planInvites.revoke': z.null(),
	'subscriptions.list': z.looseObject({
		items: z.array(outSubscriptionResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'subscriptions.get': outSubscriptionResponse,
	'subscriptions.cancel': outSubscriptionResponse,
	'purchases.list': z.looseObject({
		items: z.array(outPurchaseResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'purchases.get': outPurchaseResponse,
	'purchases.revoke': outPurchaseResponse,
	'invites.list': z.looseObject({
		items: z.array(outInviteResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'invites.send': outInviteResponse,
	'invites.update': outInviteResponse,
	'invites.delete': z.null(),
	'tags.list': z.looseObject({
		items: z.array(outTagResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'tags.get': outTagResponse,
	'tags.create': outTagResponse,
	'tags.update': outTagResponse,
	'tags.delete': z.null(),
	'badges.list': z.looseObject({
		items: z.array(outBadgeResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'badges.get': outBadgeResponse,
	'badges.create': outBadgeResponse,
	'badges.update': outBadgeResponse,
	'badges.delete': z.null(),
	'profileFields.list': z.looseObject({
		items: z.array(outCustomFieldResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'profileFields.get': outCustomFieldResponse,
	'profileFields.create': outCustomFieldResponse,
	'profileFields.update': outCustomFieldResponse,
	'profileFields.setVisibility': outCustomFieldResponse,
	'profileFields.delete': z.null(),
	'profileFieldOptions.list': z.looseObject({
		items: z.array(outCustomFieldOptionResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'profileFieldOptions.get': outCustomFieldOptionResponse,
	'profileFieldOptions.create': outCustomFieldOptionResponse,
	'profileFieldOptions.update': outCustomFieldOptionResponse,
	'profileFieldOptions.delete': z.null(),
	'profileAnswers.list': z.looseObject({
		items: z.array(outCustomFieldAnswerResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
	'profileAnswers.get': outCustomFieldAnswerResponse,
	'profileAnswers.set': z
		.union([outCustomFieldAnswerResponse, outCustomFieldAnswersResponse])
		.nullable(),
	'profileAnswers.delete': z.null(),
	'abuseReports.list': z.looseObject({
		items: z.array(outAbuseReportResponse),
		links: z
			.looseObject({ self: z.string().nullish(), next: z.string().nullish() })
			.nullish(),
	}),
};
