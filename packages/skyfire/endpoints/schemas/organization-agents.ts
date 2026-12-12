import { z } from 'zod';
import { PrintableAsciiNameSchema, UuidSchema } from './common';

export const AgentTypeSchema = z.enum(['BUYER', 'SELLER']);
export type AgentType = z.infer<typeof AgentTypeSchema>;

export const AgentStatusSchema = z.enum([
	'active',
	'inactive',
	'group_inactive',
]);
export type AgentStatus = z.infer<typeof AgentStatusSchema>;

export const AgentCardSchema = z.looseObject({
	id: z.string(),
	network: z.string(),
	lastFour: z.string(),
	suspended: z.boolean(),
});
export type AgentCard = z.infer<typeof AgentCardSchema>;

export const OrganizationUserAgentDetailSchema = z.looseObject({
	agentId: z.string(),
	displayName: z.string(),
	agentType: AgentTypeSchema,
	active: z.boolean(),
	status: AgentStatusSchema,
	agentGroupId: z.string().nullable(),
	cards: z.array(AgentCardSchema),
	preferredCardId: z.string().nullable(),
});
export type OrganizationUserAgentDetail = z.infer<
	typeof OrganizationUserAgentDetailSchema
>;

export const OrganizationAgentsListInputSchema = z.object({
	userId: UuidSchema,
	agentGroupId: UuidSchema.optional(),
});
export type OrganizationAgentsListInput = z.infer<
	typeof OrganizationAgentsListInputSchema
>;

export const OrganizationAgentsListOutputSchema = z.array(
	OrganizationUserAgentDetailSchema,
);
export type OrganizationAgentsListOutput = z.infer<
	typeof OrganizationAgentsListOutputSchema
>;

export const OrganizationAgentsCreateInputSchema = z.object({
	userId: UuidSchema,
	displayName: PrintableAsciiNameSchema,
});
export type OrganizationAgentsCreateInput = z.infer<
	typeof OrganizationAgentsCreateInputSchema
>;

export const OrganizationAgentsCreateOutputSchema = z.looseObject({
	id: z.string(),
	apiKey: z.string(),
});
export type OrganizationAgentsCreateOutput = z.infer<
	typeof OrganizationAgentsCreateOutputSchema
>;

export const OrganizationAgentsUpdateInputSchema = z.object({
	userId: UuidSchema,
	agentId: UuidSchema,
	displayName: PrintableAsciiNameSchema.optional(),
	active: z.boolean().optional(),
});
export type OrganizationAgentsUpdateInput = z.infer<
	typeof OrganizationAgentsUpdateInputSchema
>;
