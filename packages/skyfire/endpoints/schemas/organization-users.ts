import { z } from 'zod';
import {
	EmailPathSchema,
	NonEmptyStringSchema,
	PageCursorSchema,
	PageSizeSchema,
	UuidSchema,
} from './common';

export const OrgMemberRoleSchema = z.enum([
	'ADMIN',
	'MEMBER',
	'REPRESENTATIVE',
]);
export type OrgMemberRole = z.infer<typeof OrgMemberRoleSchema>;

export const OrgUserCreateRoleSchema = z.enum(['MEMBER', 'ADMIN']);
export type OrgUserCreateRole = z.infer<typeof OrgUserCreateRoleSchema>;

export const OrganizationUserAgentAccountSchema = z.looseObject({
	accountId: z.string(),
	network: z.string(),
	active: z.boolean(),
	suspended: z.boolean(),
	createdAt: z.string(),
});
export type OrganizationUserAgentAccount = z.infer<
	typeof OrganizationUserAgentAccountSchema
>;

export const OrganizationUserAgentSummarySchema = z.looseObject({
	agentId: z.string(),
	agentType: z.enum(['BUYER', 'SELLER']),
	accounts: z.array(OrganizationUserAgentAccountSchema).optional(),
});
export type OrganizationUserAgentSummary = z.infer<
	typeof OrganizationUserAgentSummarySchema
>;

export const OrganizationUserSchema = z.looseObject({
	id: z.string(),
	organizationId: z.string(),
	email: z.string(),
	isAdmin: z.boolean(),
	orgMemberRole: OrgMemberRoleSchema,
	isActive: z.boolean(),
	agents: z.array(OrganizationUserAgentSummarySchema).optional(),
	createdAt: z.string(),
});
export type OrganizationUser = z.infer<typeof OrganizationUserSchema>;

export const OrganizationUserFilterSchema = z.object({
	id: z.string().optional(),
	email: z.string().optional(),
	identifier: z.string().optional(),
	active: z.boolean().optional(),
	admin: z.boolean().optional(),
	orgMemberRole: OrgMemberRoleSchema.optional(),
});
export type OrganizationUserFilter = z.infer<
	typeof OrganizationUserFilterSchema
>;

export const OrganizationUsersListInputSchema = z.object({
	pageSize: PageSizeSchema.optional(),
	pageCursor: PageCursorSchema.optional(),
	filter: z
		.union([
			NonEmptyStringSchema.refine((raw) => {
				try {
					const parsed: unknown = JSON.parse(raw);
					return (
						typeof parsed === 'object' &&
						parsed !== null &&
						!Array.isArray(parsed)
					);
				} catch {
					return false;
				}
			}, 'filter must be a valid JSON object string'),
			OrganizationUserFilterSchema,
		])
		.optional(),
});
export type OrganizationUsersListInput = z.infer<
	typeof OrganizationUsersListInputSchema
>;

export const OrganizationUsersListOutputSchema = z.looseObject({
	data: z.array(OrganizationUserSchema),
	nextPageCursor: z.string().optional(),
});
export type OrganizationUsersListOutput = z.infer<
	typeof OrganizationUsersListOutputSchema
>;

export const OrganizationUserIdInputSchema = z.object({
	userId: UuidSchema,
});
export type OrganizationUserIdInput = z.infer<
	typeof OrganizationUserIdInputSchema
>;

export const OrganizationUsersGetByEmailInputSchema = z.object({
	email: EmailPathSchema,
});
export type OrganizationUsersGetByEmailInput = z.infer<
	typeof OrganizationUsersGetByEmailInputSchema
>;

export const OrganizationUsersCreateInputSchema = z.object({
	email: z.string().trim().email(),
	role: OrgUserCreateRoleSchema,
	agentGroupId: UuidSchema.optional(),
});
export type OrganizationUsersCreateInput = z.infer<
	typeof OrganizationUsersCreateInputSchema
>;

export const OrganizationUsersCreateOutputSchema = z.looseObject({
	userId: z.string(),
	buyerAgent: z.looseObject({
		id: z.string(),
		apiKey: z.string(),
	}),
	userApiKey: z.string().optional(),
});
export type OrganizationUsersCreateOutput = z.infer<
	typeof OrganizationUsersCreateOutputSchema
>;

export const PersonalDataSchema = z.object({
	person: z
		.object({
			firstName: z.string().optional(),
			middleName: z.string().optional(),
			lastName: z.string().optional(),
			birthdate: z.string().optional(),
			ids: z
				.array(
					z.object({
						type: z.string().optional(),
						number: z.string().optional(),
						issueDate: z.string().optional(),
						expirationDate: z.string().optional(),
						issuingAuthority: z.string().optional(),
					}),
				)
				.optional(),
		})
		.optional(),
	phoneNumbers: z
		.array(
			z.object({
				type: z.enum(['Mobile', 'Home', 'Work', 'Other']).optional(),
				countryCode: z.string().optional(),
				areaCode: z.string().optional(),
				number: z.string().optional(),
			}),
		)
		.optional(),
	emailAddresses: z
		.array(
			z.object({
				type: z.enum(['Personal', 'Work', 'Other']).optional(),
				address: z.string().optional(),
			}),
		)
		.optional(),
	addresses: z
		.array(
			z.object({
				type: z.enum(['Home', 'Work', 'Other']).optional(),
				street1: z.string().optional(),
				street2: z.string().optional(),
				street3: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				zip: z.string().optional(),
				countryCode: z.string().optional(),
				locale: z.string().optional(),
			}),
		)
		.optional(),
});
export type PersonalData = z.infer<typeof PersonalDataSchema>;

export const OrganizationUsersSetPersonalDataInputSchema = z.object({
	userId: UuidSchema,
	data: PersonalDataSchema,
});
export type OrganizationUsersSetPersonalDataInput = z.infer<
	typeof OrganizationUsersSetPersonalDataInputSchema
>;

export const OrganizationUsersCreateSessionTokenOutputSchema = z.string();
export type OrganizationUsersCreateSessionTokenOutput = z.infer<
	typeof OrganizationUsersCreateSessionTokenOutputSchema
>;
