import { z } from 'zod';
import { EmptyInputSchema, NonEmptyStringSchema } from './common';

export const AgentGetBalanceInputSchema = EmptyInputSchema;
export type AgentGetBalanceInput = z.infer<typeof AgentGetBalanceInputSchema>;

export const AgentGetBalanceOutputSchema = z.looseObject({
	available: z.string(),
	heldAmount: z.string(),
	pendingCharges: z.string(),
	pendingDeposits: z.string(),
});
export type AgentGetBalanceOutput = z.infer<typeof AgentGetBalanceOutputSchema>;

export const AgentGetSourceIpsInputSchema = EmptyInputSchema;
export type AgentGetSourceIpsInput = z.infer<
	typeof AgentGetSourceIpsInputSchema
>;

export const AgentGetSourceIpsOutputSchema = z.array(z.string());
export type AgentGetSourceIpsOutput = z.infer<
	typeof AgentGetSourceIpsOutputSchema
>;

export const AgentSetSourceIpsInputSchema = z.object({
	sourceIps: z.array(NonEmptyStringSchema),
});
export type AgentSetSourceIpsInput = z.infer<
	typeof AgentSetSourceIpsInputSchema
>;

export const AgentSetSourceIpsOutputSchema = z.void();
export type AgentSetSourceIpsOutput = z.infer<
	typeof AgentSetSourceIpsOutputSchema
>;
