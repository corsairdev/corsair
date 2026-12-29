import { z } from 'zod';
import {
	DecimalStringSchema,
	EmptyInputSchema,
	HumanIdentityRequirementInputSchema,
	HumanIdentityRequirementOutputSchema,
	NonEmptyStringSchema,
	PriceModelSchema,
	SellerServiceCreateTypeSchema,
	ServiceSellerSchema,
	ServiceTypeSchema,
	TermsOfServiceSchema,
	TokenTypeSchema,
	UuidSchema,
} from './common';

export const SellerServiceSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	description: z.string(),
	tags: z.array(z.string()),
	type: ServiceTypeSchema,
	price: z.string(),
	priceModel: PriceModelSchema,
	minimumTokenAmount: z.string(),
	humanIdentityRequirement: HumanIdentityRequirementOutputSchema,
	openApiSpecUrl: z.string().optional(),
	websiteUrl: z.string().optional(),
	fetchAgentProfileUrl: z.string().optional(),
	mcpServerUrl: z.string().optional(),
	termsOfService: TermsOfServiceSchema.optional(),
	acceptedTokens: z.array(TokenTypeSchema).optional(),
	maxTokenTTLSeconds: z.number().optional(),
	seller: ServiceSellerSchema,
	createdAt: z.string(),
	updatedAt: z.string(),
	active: z.boolean(),
	approved: z.boolean(),
});
export type SellerService = z.infer<typeof SellerServiceSchema>;

export const SellerServicesListInputSchema = EmptyInputSchema;
export type SellerServicesListInput = z.infer<
	typeof SellerServicesListInputSchema
>;

export const SellerServicesListOutputSchema = z.looseObject({
	data: z.array(SellerServiceSchema),
});
export type SellerServicesListOutput = z.infer<
	typeof SellerServicesListOutputSchema
>;

export const SellerServiceIdInputSchema = z.object({
	sellerServiceId: UuidSchema,
});
export type SellerServiceIdInput = z.infer<typeof SellerServiceIdInputSchema>;

export const SellerServicesGetOutputSchema = SellerServiceSchema;
export type SellerServicesGetOutput = z.infer<
	typeof SellerServicesGetOutputSchema
>;

export const SellerServicesCreateInputSchema = z
	.object({
		name: NonEmptyStringSchema,
		description: z.string(),
		tags: z.array(z.string()),
		type: SellerServiceCreateTypeSchema,
		price: DecimalStringSchema,
		priceModel: PriceModelSchema,
		minimumTokenAmount: DecimalStringSchema,
		mcpServerUrl: NonEmptyStringSchema.optional(),
		openApiSpecUrl: NonEmptyStringSchema.optional(),
		websiteUrl: NonEmptyStringSchema.optional(),
		fetchAgentProfileUrl: NonEmptyStringSchema.optional(),
		humanIdentityRequirement: HumanIdentityRequirementInputSchema,
		termsOfService: z
			.object({
				url: NonEmptyStringSchema,
				required: z.boolean(),
			})
			.optional(),
		acceptedTokens: z.array(TokenTypeSchema).min(1).optional(),
		maxTokenTTLSeconds: z.number().min(10).max(86400).optional(),
	})
	.superRefine((value, ctx) => {
		if (value.type === 'API' && !value.openApiSpecUrl) {
			ctx.addIssue({
				code: 'custom',
				path: ['openApiSpecUrl'],
				message: 'openApiSpecUrl is required when type is API',
			});
		}
		if (value.type === 'WEB_PAGE' && !value.websiteUrl) {
			ctx.addIssue({
				code: 'custom',
				path: ['websiteUrl'],
				message: 'websiteUrl is required when type is WEB_PAGE',
			});
		}
		if (value.type === 'FETCH_AGENT' && !value.fetchAgentProfileUrl) {
			ctx.addIssue({
				code: 'custom',
				path: ['fetchAgentProfileUrl'],
				message: 'fetchAgentProfileUrl is required when type is FETCH_AGENT',
			});
		}
		if (
			(value.type === 'MCP_SERVER_LOCAL' ||
				value.type === 'MCP_SERVER_REMOTE') &&
			!value.mcpServerUrl
		) {
			ctx.addIssue({
				code: 'custom',
				path: ['mcpServerUrl'],
				message:
					'mcpServerUrl is required when type is MCP_SERVER_LOCAL or MCP_SERVER_REMOTE',
			});
		}
	});

export type SellerServicesCreateInput = z.infer<
	typeof SellerServicesCreateInputSchema
>;

export const SellerServicesCreateOutputSchema = SellerServiceSchema;
export type SellerServicesCreateOutput = z.infer<
	typeof SellerServicesCreateOutputSchema
>;

export const SellerServicesUpdateInputSchema = z.object({
	sellerServiceId: UuidSchema,
	name: NonEmptyStringSchema.optional(),
	description: z.string().optional(),
	tags: z.array(z.string()).optional(),
	minimumTokenAmount: DecimalStringSchema.optional(),
	price: DecimalStringSchema.optional(),
	termsOfService: z
		.object({
			url: NonEmptyStringSchema,
			required: z.boolean(),
		})
		.optional(),
	acceptedTokens: z.array(TokenTypeSchema).min(1).optional(),
});
export type SellerServicesUpdateInput = z.infer<
	typeof SellerServicesUpdateInputSchema
>;

export const VoidOutputSchema = z.void();
export type VoidOutput = z.infer<typeof VoidOutputSchema>;
