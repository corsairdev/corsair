import { z } from 'zod';
// IDs frequently exceed JavaScript's safe integer range. Preserve the original strings.
export const id = z.string().regex(/^[1-9]\d{0,39}$/);
export const graphId = z.union([id, z.int().positive()]);
const text = z.string().nullish();
const count = z.union([z.number(), z.string().regex(/^\d+$/)]).nullish();
export const identity = z.object({ id: graphId, name: text, category: text });
export const page = identity.extend({ tasks: z.array(z.string()).nullish() });
export const permission = z.object({
	permission: z.string().min(1),
	status: z.string().min(1),
});
export const access = z.object({
	id: graphId,
	has_lead_access: z.object({
		user_has_leads_permission: z.boolean(),
		app_has_leads_permission: z.boolean().nullish(),
	}),
});
export const subscription = identity.extend({
	subscribed_fields: z.array(z.string()).nullish(),
});
export const success = z.object({
	success: z.union([z.literal(true), z.literal('true')]),
});
export const created = z.object({ id: graphId });
const choice = z.object({ key: text, value: text });
const question = z.object({
	id: graphId.nullish(),
	type: text,
	key: text,
	label: text,
	options: z.array(choice).nullish(),
});
export const form = z.object({
	id: graphId,
	name: text,
	status: text,
	created_time: text,
	locale: text,
	leads_count: count,
	is_eligible_for_in_thread_forms: z.boolean().nullish(),
	questions: z.array(question).nullish(),
});
// In Meta's examples, an unchecked option is the empty string. Preserve missing vs explicit answers.
const disclaimer = z.object({
	checkbox_key: z.string().min(1),
	is_checked: z.union([
		z.boolean(),
		z.enum(['', '0', '1', 'true', 'false']),
		z.literal(0),
		z.literal(1),
	]),
});
export const consent = z.object({
	id: graphId,
	custom_disclaimer_responses: z.array(disclaimer).nullish(),
});
export const lead = consent.extend({
	created_time: text,
	form_id: graphId.nullish(),
	ad_id: graphId.nullish(),
	campaign_id: graphId.nullish(),
	adset_id: graphId.nullish(),
	is_organic: z.boolean().nullish(),
	platform: text,
	field_data: z
		.array(z.object({ name: z.string(), values: z.array(z.string()) }))
		.nullish(),
});
const cursor = z
	.string()
	.min(1)
	.max(8192)
	.regex(/^[A-Za-z0-9._~+\/=\-]+$/);
export const pagination = {
	limit: z.int().min(1).max(100).optional(),
	after: cursor.optional(),
	before: cursor.optional(),
};
// Graph appends access_token to paging.next and paging.previous. Only return cursor values.
export function list<T extends z.ZodType>(item: T) {
	return z.object({
		data: z.array(item),
		paging: z
			.object({
				cursors: z
					.object({ before: cursor.nullish(), after: cursor.nullish() })
					.nullish(),
			})
			.nullish(),
	});
}
