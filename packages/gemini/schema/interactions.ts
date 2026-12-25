import { z } from 'zod';

export const INTERACTION_STATUSES = [
	'in_progress',
	'requires_action',
	'completed',
	'failed',
	'cancelled',
	'incomplete',
	'requires_continuation',
] as const;

export const InteractionIdSchema = z
	.string()
	.regex(/^[\w.=-]+$/, { message: 'An interaction id such as v1_abc' });

/** Text or media inside a step. Media is `data` (base64) or `uri`. */
export const InteractionContentSchema = z
	.object({
		type: z.string(),
		text: z.string().optional(),
		data: z.string().optional(),
		uri: z.string().optional(),
		mime_type: z.string().optional(),
	})
	.catchall(z.unknown());
export type InteractionContent = z.infer<typeof InteractionContentSchema>;

export const InteractionStepSchema = z
	.object({
		type: z.string(),
		content: z.array(InteractionContentSchema).optional(),
	})
	// Each tool has its own call and result step.
	.catchall(z.unknown());

export const InteractionErrorSchema = z
	.object({ code: z.string().optional(), message: z.string().optional() })
	.catchall(z.unknown());

export const InteractionUsageSchema = z
	.object({
		total_input_tokens: z.number().optional(),
		total_output_tokens: z.number().optional(),
		total_thought_tokens: z.number().optional(),
		total_cached_tokens: z.number().optional(),
		total_tokens: z.number().optional(),
	})
	.catchall(z.unknown());

export const InteractionSchema = z
	.object({
		// Not returned when the interaction isn't stored.
		id: z.string().optional(),
		status: z.string().describe(`One of ${INTERACTION_STATUSES.join(', ')}`),
		model: z.string().optional(),
		agent: z.string().optional(),
		steps: z.array(InteractionStepSchema).optional(),
		usage: InteractionUsageSchema.optional(),
		errors: z.array(InteractionErrorSchema).optional(),
		created: z.string().optional(),
		updated: z.string().optional(),
	})
	.catchall(z.unknown());
export type Interaction = z.infer<typeof InteractionSchema>;
