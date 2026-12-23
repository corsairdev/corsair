import { z } from 'zod';

// Response schemas are lenient on purpose: SiteSpeakAI publishes example
// responses, not a schema, and adds fields over time. Every object keeps
// unknown keys (`.loose()`) and every field the examples show may come back
// null or missing, except the ids that identify the record.
export const NullableString = z.string().nullish();
const NullableNumber = z.number().nullish();

export const UserSchema = z
	.object({
		id: z.string(),
		name: NullableString,
		email: NullableString,
		social_id: NullableString,
		social_type: NullableString,
		current_team_id: NullableString,
		profile_photo_path: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
		avatar: NullableString,
		profile_photo_url: NullableString,
	})
	.loose();

export const ChatbotSchema = z
	.object({
		id: z.string(),
		name: NullableString,
		enabled: z.boolean().nullish(),
		accent_color: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
		messages_remaining: NullableNumber,
		team_id: NullableString,
		type: NullableString,
		header_icon: NullableString,
		launcher_icon: NullableString,
		open_count: NullableNumber,
		unread_count: NullableNumber,
	})
	.loose();

export const ClientSchema = z
	.object({
		id: z.string(),
		name: NullableString,
		external_reference: NullableString,
		/** Documented values: `active`, `paused`, `suspended`. */
		status: NullableString,
		/** `soft` or `hard` while paused, otherwise null. */
		pause_mode: NullableString,
		paused_at: NullableString,
		byok_enabled: z.boolean().nullish(),
		enabled_integrations: z.array(z.string()).nullish(),
		enabled_features: z.array(z.string()).nullish(),
		limits: z
			.object({
				chatbots: NullableNumber,
				sources: NullableNumber,
				messages: NullableNumber,
				response_tokens: NullableNumber,
			})
			.loose()
			.nullish(),
		usage: z
			.object({
				chatbots: NullableNumber,
				sources: NullableNumber,
				messages: NullableNumber,
			})
			.loose()
			.nullish(),
		messages_remaining: NullableNumber,
		topup_credits_remaining: NullableNumber,
		credits_exhausted_at: NullableString,
		credits_reset_at: NullableString,
		created_at: NullableString,
	})
	.loose();

/**
 * Event names an agency webhook can subscribe to. The list is open: SiteSpeak
 * adds event types over time and an endpoint subscribed to all events also
 * receives the new ones, so inputs and outputs accept any string.
 */
export const KNOWN_WEBHOOK_EVENTS = [
	'lead.captured',
	'escalation.created',
	'client.credits_exhausted',
] as const;

export const WebhookEventName = z
	.string()
	.min(1)
	.describe(
		`Event type, e.g. ${KNOWN_WEBHOOK_EVENTS.map((e) => `\`${e}\``).join(', ')}`,
	);

export const WebhookSchema = z
	.object({
		id: z.string(),
		team_id: NullableString,
		url: NullableString,
		/** Null means the endpoint receives every event, including future ones. */
		events: z.array(z.string()).nullish(),
		active: z.boolean().nullish(),
		created_at: NullableString,
		updated_at: NullableString,
	})
	.loose();

export const PageQuerySchema = z.object({
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).max(100).optional(),
});
export const IdInput = z.object({ id: z.string().min(1) });
export const ChatbotIdInput = z.object({ chatbot_id: z.string().min(1) });
export const ClientIdInput = z.object({ client_id: z.string().min(1) });
export const WebhookIdInput = z.object({ webhook_id: z.string().min(1) });
export const MessageSchema = z
	.object({
		role: NullableString,
		content: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
	})
	.loose();
