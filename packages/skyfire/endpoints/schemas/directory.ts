import { z } from 'zod';
import {
	EmptyInputSchema,
	HumanIdentityRequirementOutputSchema,
	NonEmptyStringSchema,
	PriceModelSchema,
	ServiceSellerSchema,
	ServiceTypeSchema,
	TokenTypeSchema,
	UuidSchema,
} from './common';

export const DirectoryServiceSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string(),
	tags: z.array(z.string()),
	type: ServiceTypeSchema,
	price: z.string(),
	priceModel: PriceModelSchema,
	minimumTokenAmount: z.string(),
	humanIdentityRequirement: HumanIdentityRequirementOutputSchema,
	seller: ServiceSellerSchema,
	openApiSpecUrl: z.string().optional(),
	websiteUrl: z.string().optional(),
	fetchAgentProfileUrl: z.string().optional(),
	mcpServerUrl: z.string().optional(),
	acceptedTokens: z.array(TokenTypeSchema).optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
});
export type DirectoryService = z.infer<typeof DirectoryServiceSchema>;

export const DirectoryListServicesInputSchema = EmptyInputSchema;
export type DirectoryListServicesInput = z.infer<
	typeof DirectoryListServicesInputSchema
>;

export const DirectoryListServicesOutputSchema = z.looseObject({
	data: z.array(DirectoryServiceSchema),
});
export type DirectoryListServicesOutput = z.infer<
	typeof DirectoryListServicesOutputSchema
>;

export const DirectoryListTagsInputSchema = EmptyInputSchema;
export type DirectoryListTagsInput = z.infer<
	typeof DirectoryListTagsInputSchema
>;

export const DirectoryListTagsOutputSchema = z.looseObject({
	data: z.array(z.string()),
});
export type DirectoryListTagsOutput = z.infer<
	typeof DirectoryListTagsOutputSchema
>;

export const DirectoryGetServiceInputSchema = z.object({
	serviceId: UuidSchema,
});
export type DirectoryGetServiceInput = z.infer<
	typeof DirectoryGetServiceInputSchema
>;

export const DirectoryGetServiceOutputSchema = DirectoryServiceSchema;
export type DirectoryGetServiceOutput = z.infer<
	typeof DirectoryGetServiceOutputSchema
>;

export const DirectoryGetServicesByAgentInputSchema = z.object({
	agentId: UuidSchema,
});
export type DirectoryGetServicesByAgentInput = z.infer<
	typeof DirectoryGetServicesByAgentInputSchema
>;

export const DirectoryGetServicesByAgentOutputSchema = z.looseObject({
	data: z.array(DirectoryServiceSchema),
});
export type DirectoryGetServicesByAgentOutput = z.infer<
	typeof DirectoryGetServicesByAgentOutputSchema
>;

export const DirectorySearchServicesByTagsInputSchema = z.object({
	commaDelimitedTags: z.union([
		NonEmptyStringSchema,
		z.array(NonEmptyStringSchema).min(1),
	]),
});
export type DirectorySearchServicesByTagsInput = z.infer<
	typeof DirectorySearchServicesByTagsInputSchema
>;

export const DirectorySearchServicesByTagsOutputSchema = z.looseObject({
	data: z.array(DirectoryServiceSchema),
});
export type DirectorySearchServicesByTagsOutput = z.infer<
	typeof DirectorySearchServicesByTagsOutputSchema
>;
