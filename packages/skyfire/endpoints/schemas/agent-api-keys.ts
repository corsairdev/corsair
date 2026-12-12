import { z } from 'zod';
import { PageCursorSchema, PageSizeSchema, UuidSchema } from './common';

export const AgentApiKeySummarySchema = z.looseObject({
	id: z.string(),
	lastFour: z.string(),
	active: z.boolean(),
	notes: z.string().optional(),
	createdAt: z.string(),
});
export type AgentApiKeySummary = z.infer<typeof AgentApiKeySummarySchema>;

export const AgentApiKeysListInputSchema = z.object({
	userId: UuidSchema,
	agentId: UuidSchema,
	pageSize: PageSizeSchema.optional(),
	pageCursor: PageCursorSchema.optional(),
});
export type AgentApiKeysListInput = z.infer<typeof AgentApiKeysListInputSchema>;

export const AgentApiKeysListOutputSchema = z.looseObject({
	data: z.array(AgentApiKeySummarySchema),
	nextPageCursor: z.string().optional(),
});
export type AgentApiKeysListOutput = z.infer<
	typeof AgentApiKeysListOutputSchema
>;

export const AgentApiKeysCreateInputSchema = z.object({
	userId: UuidSchema,
	agentId: UuidSchema,
	notes: z.string().max(1000).optional(),
});
export type AgentApiKeysCreateInput = z.infer<
	typeof AgentApiKeysCreateInputSchema
>;

export const AgentApiKeysCreateOutputSchema = z.looseObject({
	id: z.string(),
	apiKey: z.string(),
	lastFour: z.string(),
	active: z.boolean(),
	notes: z.string().optional(),
	createdAt: z.string(),
});
export type AgentApiKeysCreateOutput = z.infer<
	typeof AgentApiKeysCreateOutputSchema
>;

export const AgentApiKeyIdInputSchema = z.object({
	userId: UuidSchema,
	agentId: UuidSchema,
	apiKeyId: UuidSchema,
});
export type AgentApiKeyIdInput = z.infer<typeof AgentApiKeyIdInputSchema>;
