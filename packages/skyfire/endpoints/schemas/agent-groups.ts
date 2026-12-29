import { z } from 'zod';
import {
	AsciiTextDescriptionSchema,
	PageCursorSchema,
	PageSizeSchema,
	PrintableAsciiNameSchema,
	UuidSchema,
} from './common';
import { AgentStatusSchema } from './organization-agents';

export const AgentGroupSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable(),
	active: z.boolean(),
	createdAt: z.string(),
	updatedAt: z.string(),
});
export type AgentGroup = z.infer<typeof AgentGroupSchema>;

export const AgentGroupsListInputSchema = z.object({
	includeInactive: z.boolean().optional(),
	pageSize: PageSizeSchema.optional(),
	pageCursor: PageCursorSchema.optional(),
});
export type AgentGroupsListInput = z.infer<typeof AgentGroupsListInputSchema>;

export const AgentGroupsListOutputSchema = z.array(AgentGroupSchema);
export type AgentGroupsListOutput = z.infer<typeof AgentGroupsListOutputSchema>;

export const AgentGroupIdInputSchema = z.object({
	agentGroupId: UuidSchema,
});
export type AgentGroupIdInput = z.infer<typeof AgentGroupIdInputSchema>;

export const AgentGroupMemberSchema = z.looseObject({
	userId: z.string(),
	agentId: z.string(),
	displayName: z.string(),
	agentActive: z.boolean(),
	status: AgentStatusSchema,
	enrolled: z.boolean(),
	enrolledAt: z.string(),
	unenrolledAt: z.string().nullable(),
});
export type AgentGroupMember = z.infer<typeof AgentGroupMemberSchema>;

export const AgentGroupsListAgentsInputSchema = z.object({
	agentGroupId: UuidSchema,
	includeUnenrolled: z.boolean().optional(),
	pageSize: PageSizeSchema.optional(),
	pageCursor: PageCursorSchema.optional(),
});
export type AgentGroupsListAgentsInput = z.infer<
	typeof AgentGroupsListAgentsInputSchema
>;

export const AgentGroupsListAgentsOutputSchema = z.array(
	AgentGroupMemberSchema,
);
export type AgentGroupsListAgentsOutput = z.infer<
	typeof AgentGroupsListAgentsOutputSchema
>;

export const AgentGroupsCreateInputSchema = z.object({
	name: PrintableAsciiNameSchema,
	description: AsciiTextDescriptionSchema,
});
export type AgentGroupsCreateInput = z.infer<
	typeof AgentGroupsCreateInputSchema
>;

export const AgentGroupsUpdateInputSchema = z.object({
	agentGroupId: UuidSchema,
	name: PrintableAsciiNameSchema.optional(),
	description: AsciiTextDescriptionSchema.optional(),
	active: z.boolean().optional(),
});
export type AgentGroupsUpdateInput = z.infer<
	typeof AgentGroupsUpdateInputSchema
>;

export const AgentGroupsEnrollmentInputSchema = z.object({
	agentGroupId: UuidSchema,
	userId: UuidSchema,
});
export type AgentGroupsEnrollmentInput = z.infer<
	typeof AgentGroupsEnrollmentInputSchema
>;

export const AgentGroupsEnrollOutputSchema = z.looseObject({
	userId: z.string(),
	agentId: z.string(),
	agentGroupId: z.string(),
	displayName: z.string(),
	apiKey: z.string().optional(),
});
export type AgentGroupsEnrollOutput = z.infer<
	typeof AgentGroupsEnrollOutputSchema
>;
