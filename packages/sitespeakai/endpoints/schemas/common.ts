import { z } from 'zod';

export const NullableString = z.string().nullable();
export const UserSchema = z.object({
	id: z.string(),
	name: z.string(),
	email: z.string(),
	social_id: NullableString,
	social_type: NullableString,
	current_team_id: NullableString,
	profile_photo_path: NullableString,
	created_at: z.string(),
	updated_at: z.string(),
	avatar: z.string(),
	profile_photo_url: z.string(),
});
export const ChatbotSchema = z.object({
	id: z.string(),
	name: z.string(),
	enabled: z.boolean().optional(),
	accent_color: z.string().nullable().optional(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
	messages_remaining: z.number().nullable().optional(),
	team_id: z.string().optional(),
	type: z.string().optional(),
	header_icon: z.string().nullable().optional(),
	launcher_icon: z.string().nullable().optional(),
	open_count: z.number().int().optional(),
	unread_count: z.number().int().optional(),
});
export const ClientSchema = z.object({
	id: z.string(),
	name: z.string(),
	external_reference: NullableString.optional(),
	status: z.enum(['active', 'paused', 'suspended']),
	pause_mode: z.string().nullable(),
	paused_at: NullableString,
	byok_enabled: z.boolean(),
	enabled_integrations: z.array(z.string()).nullable().optional(),
	enabled_features: z.array(z.string()).nullable().optional(),
	limits: z.object({
		chatbots: z.number().nullable(),
		sources: z.number().nullable(),
		messages: z.number().nullable(),
		response_tokens: z.number().nullable(),
	}),
	usage: z.object({
		chatbots: z.number(),
		sources: z.number(),
		messages: z.number(),
	}),
	messages_remaining: z.number().nullable(),
	topup_credits_remaining: z.number(),
	credits_exhausted_at: NullableString,
	credits_reset_at: NullableString,
	created_at: z.string(),
});
export const WebhookSchema = z.object({
	id: z.string(),
	team_id: z.string(),
	url: z.string(),
	events: z.array(z.string()).nullable(),
	active: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
});
export const PageQuerySchema = z.object({
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).max(100).optional(),
});
export const IdInput = z.object({ id: z.string().min(1) });
export const ChatbotIdInput = z.object({ chatbot_id: z.string().min(1) });
export const ClientIdInput = z.object({ client_id: z.string().min(1) });
export const WebhookIdInput = z.object({ webhook_id: z.string().min(1) });
export const MessageSchema = z.object({
	role: z.string(),
	content: z.string(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
});
