import { z } from 'zod';

export const id = z.string().regex(/^[a-zA-Z0-9_-]{1,256}$/);
const text = z.string().nullish();
const numeric = z.union([z.number(), z.string().regex(/^\d+$/)]).nullish();
const flag = z.boolean().nullish();
const ref = z.object({ id, type: z.string().min(1) });
const links = z.record(z.string(), z.string().nullable());
const relation = z.object({
	data: z.union([ref, z.array(ref)]).nullish(),
	links: links.optional(),
});

// Every attribute is sparse in v2. The API can return only a type and id.
function resource<K extends string, A extends z.ZodRawShape>(
	type: K,
	attrs: A,
) {
	return z.object({
		type: z.literal(type),
		id,
		attributes: z.object(attrs).nullish(),
		relationships: z.record(z.string(), relation).nullish(),
		links: links.optional(),
	});
}

export const user = resource('user', {
	about: text,
	can_see_nsfw: flag,
	created: text,
	email: text,
	first_name: text,
	full_name: text,
	hide_pledges: flag,
	image_url: text,
	is_creator: flag,
	is_email_verified: flag,
	last_name: text,
	like_count: numeric,
	// Each social network supplies its own connection fields.
	social_connections: z.record(z.string(), z.unknown()).nullish(),
	thumb_url: text,
	url: text,
	vanity: text,
});

export const campaign = resource('campaign', {
	created_at: text,
	creation_name: text,
	currency: text,
	discord_server_id: text,
	google_analytics_id: text,
	has_rss: flag,
	has_sent_rss_notify: flag,
	image_small_url: text,
	image_url: text,
	is_charged_immediately: flag,
	is_eligible_for_live: flag,
	is_monthly: flag,
	is_nsfw: flag,
	main_video_embed: text,
	main_video_url: text,
	name: text,
	one_liner: text,
	patron_count: numeric,
	pay_per_name: text,
	pledge_url: text,
	published_at: text,
	rss_artwork_url: text,
	rss_feed_title: text,
	show_earnings: flag,
	summary: text,
	thanks_embed: text,
	thanks_msg: text,
	thanks_video_url: text,
	url: text,
	vanity: text,
});

export const member = resource('member', {
	campaign_lifetime_support_cents: numeric,
	currently_entitled_amount_cents: numeric,
	email: text,
	full_name: text,
	is_follower: flag,
	is_free_trial: flag,
	is_gifted: flag,
	last_charge_date: text,
	last_charge_status: text,
	lifetime_support_cents: numeric,
	next_charge_date: text,
	note: text,
	patron_status: text,
	pledge_cadence: numeric,
	pledge_relationship_start: text,
	will_pay_amount_cents: numeric,
});

export const post = resource('post', {
	app_id: numeric,
	app_status: text,
	content: text,
	// Embed providers return different payloads for audio, video and external posts.
	embed_data: z.record(z.string(), z.unknown()).nullish(),
	embed_url: text,
	is_paid: flag,
	is_public: flag,
	published_at: text,
	tiers: z.array(z.union([z.number(), id, ref])).nullish(),
	title: text,
	url: text,
});

// Streaming credentials and webhook URLs can authorize a third party.
export const live = resource('live', {
	title: text,
	description: text,
	state: text,
	scheduled_for: text,
});
const webhookAttrs = {
	last_attempted_at: text,
	num_consecutive_times_failed: numeric,
	paused: flag,
	triggers: z.array(z.string()).nullish(),
};
export const webhook = resource('webhook', webhookAttrs);
export const createdWebhook = resource('webhook', {
	...webhookAttrs,
	secret: z.string().min(1).optional(),
});

const tier = resource('tier', {
	amount_cents: numeric,
	created_at: text,
	description: text,
	discord_role_ids: z.array(z.string()).nullish(),
	edited_at: text,
	image_url: text,
	patron_count: numeric,
	post_count: numeric,
	published: flag,
	published_at: text,
	remaining: numeric,
	requires_shipping: flag,
	title: text,
	unpublished_at: text,
	url: text,
	user_limit: numeric,
});
const address = resource('address', {
	addressee: text,
	city: text,
	country: text,
	created_at: text,
	line_1: text,
	line_2: text,
	phone_number: text,
	postal_code: text,
	state: text,
});
const pledgeEvent = resource('pledge-event', {
	amount_cents: numeric,
	currency_code: text,
	date: text,
	payment_status: text,
	pledge_payment_status: text,
	tier_id: text,
	tier_title: text,
	type: text,
});
const benefit = resource('benefit', {
	app_external_id: text,
	// Each connected app supplies its own metadata keys and value types.
	app_meta: z.record(z.string(), z.unknown()).nullish(),
	benefit_type: text,
	created_at: text,
	deliverables_due_today_count: numeric,
	delivered_deliverables_count: numeric,
	description: text,
	is_deleted: flag,
	is_ended: flag,
	is_published: flag,
	next_deliverable_due_date: text,
	not_delivered_deliverables_count: numeric,
	rule_type: text,
	tiers_count: numeric,
	title: text,
});
const goal = resource('goal', {
	amount_cents: numeric,
	completed_percentage: numeric,
	created_at: text,
	description: text,
	reached_at: text,
	title: text,
});
const accessRule = resource('access-rule', { access_rule_type: text });
const client = resource('oauth-client', {
	author_name: text,
	category: text,
	description: text,
	domain: text,
	name: text,
	version: numeric,
});

// Keep IDs of unknown relationship types, never blindly copy unrecognized attributes
// (an OAuth client may include its client_secret and a link to its creator token).
const relatedResource = z.union([
	user,
	campaign,
	member,
	post,
	live,
	webhook,
	tier,
	address,
	pledgeEvent,
	benefit,
	goal,
	accessRule,
	client.omit({ relationships: true, links: true }),
	ref,
]);
// Share the relationship union once in declarations instead of repeating it
// for each of the fourteen endpoints.
const envelope = z.object({
	included: z.array(relatedResource).nullish(),
	links: links.nullish(),
	meta: z
		.object({
			pagination: z
				.object({
					count: numeric,
					total: numeric,
					cursors: z.object({ next: text, prev: text }).nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
export type PatreonDocument<T extends z.ZodType> = z.ZodObject<
	typeof envelope.shape & { data: T }
>;
export function document<T extends z.ZodType>(data: T): PatreonDocument<T> {
	return z.object({ data, ...envelope.shape });
}
