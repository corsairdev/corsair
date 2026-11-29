import { z } from 'zod';

// Outline reserves arbitrary JSON values for fields whose OpenAPI schema has no narrower documented shape.
type JsonValue =
	| null
	| boolean
	| number
	| string
	| JsonValue[]
	| { [key: string]: JsonValue };
type OutlineFilterScalarInput = string | number | boolean;
type OutlineFilterValueInput =
	| OutlineFilterScalarInput
	| OutlineFilterScalarInput[];
const OutlineFilterScalarInputSchema = z.union([
	z.string(),
	z.number(),
	z.boolean(),
]);
const OutlineFilterValueInputSchema = z.union([
	OutlineFilterScalarInputSchema,
	z.array(OutlineFilterScalarInputSchema),
]);
type OutlineCollectionFilterValueInput =
	| string
	| boolean
	| (string | boolean)[];
const OutlineCollectionFilterValueInputSchema = z.union([
	z.string(),
	z.boolean(),
	z.array(z.union([z.string(), z.boolean()])),
]);
const NULL_FILTER_OPERATORS = new Set(['isNull', 'isNotNull']);
const DOCUMENT_ID_FILTER_FIELDS = new Set([
	'createdById',
	'userId',
	'ownerIds',
	'documentId',
]);
const COLLECTION_PERMISSION_FILTER_OPERATORS = new Set([
	'eq',
	'neq',
	'in',
	'notIn',
	'isNull',
	'isNotNull',
]);
const USER_ID_ROLE_FILTER_OPERATORS = new Set(['eq', 'neq', 'in', 'notIn']);
const USER_ROLE_VALUES = new Set(['admin', 'member', 'viewer', 'guest']);

export type OutlineCollectionFilterInput =
	| {
			field:
				| 'name'
				| 'createdAt'
				| 'updatedAt'
				| 'archivedAt'
				| 'createdById'
				| 'permission';
			operator:
				| 'eq'
				| 'neq'
				| 'lt'
				| 'lte'
				| 'gt'
				| 'gte'
				| 'contains'
				| 'startsWith'
				| 'endsWith'
				| 'containsStrict'
				| 'startsWithStrict'
				| 'endsWithStrict'
				| 'in'
				| 'notIn'
				| 'isNull'
				| 'isNotNull';
			value?: OutlineCollectionFilterValueInput | undefined;
	  }
	| {
			operator: 'AND' | 'OR';
			filters: OutlineCollectionFilterInput[];
	  };
export const OutlineCollectionFilterInputSchema: z.ZodType<
	OutlineCollectionFilterInput,
	OutlineCollectionFilterInput
> = z.lazy(() =>
	z.union([
		z
			.object({
				field: z.enum([
					'name',
					'createdAt',
					'updatedAt',
					'archivedAt',
					'createdById',
					'permission',
				]),
				operator: z.enum([
					'eq',
					'neq',
					'lt',
					'lte',
					'gt',
					'gte',
					'contains',
					'startsWith',
					'endsWith',
					'containsStrict',
					'startsWithStrict',
					'endsWithStrict',
					'in',
					'notIn',
					'isNull',
					'isNotNull',
				]),
				value: OutlineCollectionFilterValueInputSchema.optional(),
			})
			.strict()
			.refine(
				(input) => {
					if (NULL_FILTER_OPERATORS.has(input.operator))
						return input.value === undefined;
					if (input.value === undefined) return false;
					if (input.field !== 'permission') return true;
					if (!COLLECTION_PERMISSION_FILTER_OPERATORS.has(input.operator))
						return false;
					if (input.operator === 'in' || input.operator === 'notIn')
						return (
							Array.isArray(input.value) &&
							input.value.every(
								(value) => value === 'read' || value === 'read_write',
							)
						);
					return input.value === 'read' || input.value === 'read_write';
				},
				{
					message: 'Invalid operator or value for this collection filter field',
				},
			),
		z
			.object({
				operator: z.enum(['AND', 'OR']),
				filters: z.array(z.lazy(() => OutlineCollectionFilterInputSchema)),
			})
			.strict(),
	]),
);

export const OutlineCollectionStatusInputSchema = z.enum(['archived']);
export type OutlineCollectionStatusInput = z.infer<
	typeof OutlineCollectionStatusInputSchema
>;

export const OutlineDataAttributeDataTypeInputSchema = z.enum([
	'string',
	'number',
	'boolean',
	'list',
]);
export type OutlineDataAttributeDataTypeInput = z.infer<
	typeof OutlineDataAttributeDataTypeInputSchema
>;

export const OutlineDataAttributeOptionsInputSchema = z
	.object({
		icon: z.string().optional(),
		options: z
			.array(
				z
					.object({
						value: z.string().optional(),
						color: z.string().optional(),
					})
					.strict(),
			)
			.optional(),
	})
	.strict();
export type OutlineDataAttributeOptionsInput = z.infer<
	typeof OutlineDataAttributeOptionsInputSchema
>;

export type OutlineDocumentFilterInput =
	| {
			field:
				| 'createdAt'
				| 'updatedAt'
				| 'publishedAt'
				| 'archivedAt'
				| 'title'
				| 'templateId'
				| 'collectionId'
				| 'createdById'
				| 'userId'
				| 'ownerIds'
				| 'documentId'
				| 'parentDocumentId';
			operator:
				| 'eq'
				| 'neq'
				| 'lt'
				| 'lte'
				| 'gt'
				| 'gte'
				| 'contains'
				| 'startsWith'
				| 'endsWith'
				| 'containsStrict'
				| 'startsWithStrict'
				| 'endsWithStrict'
				| 'in'
				| 'notIn'
				| 'isNull'
				| 'isNotNull';
			value?: OutlineFilterValueInput | undefined;
	  }
	| {
			operator: 'AND' | 'OR';
			filters: OutlineDocumentFilterInput[];
	  };
export const OutlineDocumentFilterInputSchema: z.ZodType<
	OutlineDocumentFilterInput,
	OutlineDocumentFilterInput
> = z.lazy(() =>
	z.union([
		z
			.object({
				field: z.enum([
					'createdAt',
					'updatedAt',
					'publishedAt',
					'archivedAt',
					'title',
					'templateId',
					'collectionId',
					'createdById',
					'userId',
					'ownerIds',
					'documentId',
					'parentDocumentId',
				]),
				operator: z.enum([
					'eq',
					'neq',
					'lt',
					'lte',
					'gt',
					'gte',
					'contains',
					'startsWith',
					'endsWith',
					'containsStrict',
					'startsWithStrict',
					'endsWithStrict',
					'in',
					'notIn',
					'isNull',
					'isNotNull',
				]),
				value: OutlineFilterValueInputSchema.optional(),
			})
			.strict()
			.refine(
				(input) =>
					(!NULL_FILTER_OPERATORS.has(input.operator) ||
						input.value === undefined) &&
					(NULL_FILTER_OPERATORS.has(input.operator) ||
						input.value !== undefined) &&
					(!DOCUMENT_ID_FILTER_FIELDS.has(input.field) ||
						input.operator === 'eq' ||
						input.operator === 'in'),
				{ message: 'Invalid operator or value for this document filter field' },
			),
		z
			.object({
				operator: z.enum(['AND', 'OR']),
				filters: z.array(z.lazy(() => OutlineDocumentFilterInputSchema)),
			})
			.strict(),
	]),
);

export type OutlineDocumentsDeletedFilterInput =
	| {
			field: 'deletedAt' | 'deletedById';
			operator:
				| 'eq'
				| 'neq'
				| 'lt'
				| 'lte'
				| 'gt'
				| 'gte'
				| 'in'
				| 'notIn'
				| 'isNull'
				| 'isNotNull';
			value?: OutlineFilterValueInput | undefined;
	  }
	| {
			operator: 'AND' | 'OR';
			filters: OutlineDocumentsDeletedFilterInput[];
	  };
export const OutlineDocumentsDeletedFilterInputSchema: z.ZodType<
	OutlineDocumentsDeletedFilterInput,
	OutlineDocumentsDeletedFilterInput
> = z.lazy(() =>
	z.union([
		z
			.object({
				field: z.enum(['deletedAt', 'deletedById']),
				operator: z.enum([
					'eq',
					'neq',
					'lt',
					'lte',
					'gt',
					'gte',
					'in',
					'notIn',
					'isNull',
					'isNotNull',
				]),
				value: OutlineFilterValueInputSchema.optional(),
			})
			.strict()
			.refine(
				(input) =>
					(!NULL_FILTER_OPERATORS.has(input.operator) ||
						input.value === undefined) &&
					(NULL_FILTER_OPERATORS.has(input.operator) ||
						input.value !== undefined) &&
					(input.field !== 'deletedById' ||
						input.operator === 'eq' ||
						input.operator === 'in'),
				{
					message:
						'Invalid operator or value for this deleted-document filter field',
				},
			),
		z
			.object({
				operator: z.enum(['AND', 'OR']),
				filters: z.array(
					z.lazy(() => OutlineDocumentsDeletedFilterInputSchema),
				),
			})
			.strict(),
	]),
);

export const OutlineUserRoleInputSchema = z.enum([
	'admin',
	'member',
	'viewer',
	'guest',
]);
export type OutlineUserRoleInput = z.infer<typeof OutlineUserRoleInputSchema>;

export const OutlineInviteInputSchema = z
	.object({
		name: z.string().optional(),
		email: z.string().optional(),
		role: OutlineUserRoleInputSchema.optional(),
	})
	.strict();
export type OutlineInviteInput = z.infer<typeof OutlineInviteInputSchema>;

export const OutlinePaginationInputSchema = z
	.object({
		offset: z.number().optional(),
		limit: z.number().optional(),
	})
	.strict();
export type OutlinePaginationInput = z.infer<
	typeof OutlinePaginationInputSchema
>;

export const OutlinePermissionInputSchema = z.enum(['read', 'read_write']);
export type OutlinePermissionInput = z.infer<
	typeof OutlinePermissionInputSchema
>;

export const OutlineSortingInputSchema = z
	.object({
		sort: z.string().optional(),
		direction: z.enum(['ASC', 'DESC']).optional(),
	})
	.strict();
export type OutlineSortingInput = z.infer<typeof OutlineSortingInputSchema>;

export const OutlineTextEditModeInputSchema = z.enum([
	'append',
	'prepend',
	'replace',
	'patch',
]);
export type OutlineTextEditModeInput = z.infer<
	typeof OutlineTextEditModeInputSchema
>;

export type OutlineUserFilterInput =
	| {
			field:
				| 'id'
				| 'name'
				| 'email'
				| 'role'
				| 'createdAt'
				| 'updatedAt'
				| 'lastActiveAt'
				| 'suspendedAt';
			operator:
				| 'eq'
				| 'neq'
				| 'lt'
				| 'lte'
				| 'gt'
				| 'gte'
				| 'contains'
				| 'startsWith'
				| 'endsWith'
				| 'containsStrict'
				| 'startsWithStrict'
				| 'endsWithStrict'
				| 'in'
				| 'notIn'
				| 'isNull'
				| 'isNotNull';
			value?: OutlineFilterValueInput | undefined;
	  }
	| {
			operator: 'AND' | 'OR';
			filters: OutlineUserFilterInput[];
	  };
export const OutlineUserFilterInputSchema: z.ZodType<
	OutlineUserFilterInput,
	OutlineUserFilterInput
> = z.lazy(() =>
	z.union([
		z
			.object({
				field: z.enum([
					'id',
					'name',
					'email',
					'role',
					'createdAt',
					'updatedAt',
					'lastActiveAt',
					'suspendedAt',
				]),
				operator: z.enum([
					'eq',
					'neq',
					'lt',
					'lte',
					'gt',
					'gte',
					'contains',
					'startsWith',
					'endsWith',
					'containsStrict',
					'startsWithStrict',
					'endsWithStrict',
					'in',
					'notIn',
					'isNull',
					'isNotNull',
				]),
				value: OutlineFilterValueInputSchema.optional(),
			})
			.strict()
			.refine(
				(input) => {
					if (
						(input.field === 'id' || input.field === 'role') &&
						!USER_ID_ROLE_FILTER_OPERATORS.has(input.operator)
					)
						return false;
					if (NULL_FILTER_OPERATORS.has(input.operator))
						return input.value === undefined;
					if (input.value === undefined) return false;
					if (input.field !== 'role') return true;
					if (input.field !== 'role' || input.value === undefined) return true;
					if (input.operator === 'in' || input.operator === 'notIn')
						return (
							Array.isArray(input.value) &&
							input.value.every(
								(value) =>
									typeof value === 'string' && USER_ROLE_VALUES.has(value),
							)
						);
					return (
						typeof input.value === 'string' && USER_ROLE_VALUES.has(input.value)
					);
				},
				{ message: 'Invalid operator or value for this user filter field' },
			),
		z
			.object({
				operator: z.enum(['AND', 'OR']),
				filters: z.array(z.lazy(() => OutlineUserFilterInputSchema)),
			})
			.strict(),
	]),
);

export const OutlineAbilityOutputSchema = z.union([
	z.array(z.string()),
	z.boolean(),
]);
export type OutlineAbilityOutput = z.infer<typeof OutlineAbilityOutputSchema>;

export const OutlineUserRoleOutputSchema = z.enum([
	'admin',
	'member',
	'viewer',
	'guest',
]);
export type OutlineUserRoleOutput = z.infer<typeof OutlineUserRoleOutputSchema>;

export type OutlineUserOutput = {
	id?: string | undefined;
	name?: string | undefined;
	avatarUrl?: string | undefined;
	color?: string | undefined;
	email?: string | undefined;
	role?: OutlineUserRoleOutput | undefined;
	isSuspended?: boolean | undefined;
	lastActiveAt?: string | null | undefined;
	timezone?: string | null | undefined;
	createdAt?: string | undefined;
	updatedAt?: string | undefined;
	deletedAt?: string | null | undefined;
	invitedBy?: OutlineUserOutput | null | undefined;
};
export const OutlineUserOutputSchema: z.ZodType<
	OutlineUserOutput,
	OutlineUserOutput
> = z.lazy(() =>
	z.object({
		id: z.uuid().optional(),
		name: z.string().optional(),
		avatarUrl: z.url().optional(),
		color: z.string().optional(),
		email: z.email().optional(),
		role: OutlineUserRoleOutputSchema.optional(),
		isSuspended: z.boolean().optional(),
		lastActiveAt: z.iso.datetime({ offset: true }).nullable().optional(),
		timezone: z.string().nullable().optional(),
		createdAt: z.iso.datetime({ offset: true }).optional(),
		updatedAt: z.iso.datetime({ offset: true }).optional(),
		deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
		invitedBy: z
			.lazy(() => OutlineUserOutputSchema)
			.nullable()
			.optional(),
	}),
);

export const OutlineAccessRequestOutputSchema = z.object({
	id: z.uuid().optional(),
	documentId: z.uuid().optional(),
	userId: z.uuid().optional(),
	user: OutlineUserOutputSchema.optional(),
	teamId: z.uuid().optional(),
	status: z.enum(['pending', 'approved', 'dismissed']).optional(),
	responderId: z.uuid().nullable().optional(),
	responder: OutlineUserOutputSchema.optional(),
	respondedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineAccessRequestOutput = z.infer<
	typeof OutlineAccessRequestOutputSchema
>;

export const OutlineApiKeyOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().optional(),
	scope: z.array(z.string()).nullable().optional(),
	last4: z.string().optional(),
	value: z.string().optional(),
	expiresAt: z.iso.datetime({ offset: true }).nullable().optional(),
	lastActiveAt: z.iso.datetime({ offset: true }).nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineApiKeyOutput = z.infer<typeof OutlineApiKeyOutputSchema>;

export const OutlineAttachmentOutputSchema = z.object({
	contentType: z.string().optional(),
	size: z.string().optional(),
	name: z.string().optional(),
	url: z.url().optional(),
	documentId: z.uuid().nullable().optional(),
	userId: z.uuid().optional(),
});
export type OutlineAttachmentOutput = z.infer<
	typeof OutlineAttachmentOutputSchema
>;

export const OutlinePlanOutputSchema = z.enum([
	'community',
	'standard',
	'business',
	'enterprise',
	'legacy',
]);
export type OutlinePlanOutput = z.infer<typeof OutlinePlanOutputSchema>;

export const OutlinePlanFeatureOutputSchema = z.enum([
	'auditLog',
	'advancedSecurity',
	'guests',
	'groupSync',
	'premiumIntegrations',
	'apiKeyManagement',
	'contentManagement',
	'aiAnswers',
	'customDomain',
	'saml',
]);
export type OutlinePlanFeatureOutput = z.infer<
	typeof OutlinePlanFeatureOutputSchema
>;

export const OutlineTeamOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	avatarUrl: z.url().optional(),
	sharing: z.boolean().optional(),
	defaultCollectionId: z.uuid().optional(),
	defaultUserRole: OutlineUserRoleOutputSchema.optional(),
	memberCollectionCreate: z.boolean().optional(),
	memberTeamCreate: z.boolean().optional(),
	documentEmbeds: z.boolean().optional(),
	inviteRequired: z.boolean().optional(),
	allowedDomains: z.array(z.string()).optional(),
	guestSignin: z.boolean().optional(),
	subdomain: z.string().optional(),
	domain: z.string().nullable().optional(),
	url: z.url().optional(),
	passkeysEnabled: z.boolean().optional(),
	preferences: z.record(z.string(), z.json()).nullable().optional(),
	guidanceMCP: z.string().nullable().optional(),
	plan: OutlinePlanOutputSchema.optional(),
	entitlements: z.array(OutlinePlanFeatureOutputSchema).optional(),
});
export type OutlineTeamOutput = z.infer<typeof OutlineTeamOutputSchema>;

export const OutlineAuthOutputSchema = z.object({
	user: OutlineUserOutputSchema.optional(),
	team: OutlineTeamOutputSchema.optional(),
});
export type OutlineAuthOutput = z.infer<typeof OutlineAuthOutputSchema>;

export const OutlinePermissionOutputSchema = z.enum(['read', 'read_write']);
export type OutlinePermissionOutput = z.infer<
	typeof OutlinePermissionOutputSchema
>;

export const OutlineCollectionOutputSchema = z.object({
	id: z.uuid().optional(),
	url: z.string().optional(),
	urlId: z.string().optional(),
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	data: z.record(z.string(), z.json()).nullable().optional(),
	sort: z
		.object({
			field: z.string().optional(),
			direction: z.enum(['asc', 'desc']).optional(),
		})
		.optional(),
	index: z.string().nullable().optional(),
	color: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	ownerId: z.uuid().nullable().optional(),
	ownerIds: z.array(z.uuid()).optional(),
	permission: OutlinePermissionOutputSchema.optional(),
	templateManagement: OutlinePermissionOutputSchema.optional(),
	sharing: z.boolean().optional(),
	commenting: z.boolean().nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
	deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	archivedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	archivedBy: OutlineUserOutputSchema.optional(),
	deprecatedReason: z.string().nullable().optional(),
	sourceMetadata: z
		.object({
			externalId: z.string().optional(),
			externalName: z.string().optional(),
			createdByName: z.string().optional(),
		})
		.nullable()
		.optional(),
});
export type OutlineCollectionOutput = z.infer<
	typeof OutlineCollectionOutputSchema
>;

export const OutlineCollectionGroupMembershipOutputSchema = z.object({
	id: z.string().optional(),
	groupId: z.uuid().optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	permission: OutlinePermissionOutputSchema.optional(),
	sourceId: z.uuid().nullable().optional(),
});
export type OutlineCollectionGroupMembershipOutput = z.infer<
	typeof OutlineCollectionGroupMembershipOutputSchema
>;

export const OutlineCommentOutputSchema = z.object({
	id: z.uuid().optional(),
	data: z.record(z.string(), z.json()).optional(),
	documentId: z.uuid().optional(),
	parentCommentId: z.uuid().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	createdById: z.uuid().optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
	resolvedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	resolvedBy: z
		.object({
			id: z.uuid().optional(),
			name: z.string().optional(),
			avatarUrl: z.url().optional(),
			color: z.string().optional(),
			email: z.email().optional(),
			role: OutlineUserRoleOutputSchema.optional(),
			isSuspended: z.boolean().optional(),
			lastActiveAt: z.iso.datetime({ offset: true }).nullable().optional(),
			timezone: z.string().nullable().optional(),
			createdAt: z.iso.datetime({ offset: true }).optional(),
			updatedAt: z.iso.datetime({ offset: true }).optional(),
			deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
			invitedBy: OutlineUserOutputSchema.nullable().optional(),
		})
		.optional(),
	resolvedById: z.uuid().nullable().optional(),
	reactions: z.array(z.record(z.string(), z.json())).optional(),
	anchorText: z.string().optional(),
});
export type OutlineCommentOutput = z.infer<typeof OutlineCommentOutputSchema>;

export const OutlineDataAttributeDataTypeOutputSchema = z.enum([
	'string',
	'number',
	'boolean',
	'list',
]);
export type OutlineDataAttributeDataTypeOutput = z.infer<
	typeof OutlineDataAttributeDataTypeOutputSchema
>;

export const OutlineDataAttributeOptionsOutputSchema = z.object({
	icon: z.string().optional(),
	options: z
		.array(
			z.object({
				value: z.string().optional(),
				color: z.string().optional(),
			}),
		)
		.optional(),
});
export type OutlineDataAttributeOptionsOutput = z.infer<
	typeof OutlineDataAttributeOptionsOutputSchema
>;

export const OutlineDataAttributeOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	dataType: OutlineDataAttributeDataTypeOutputSchema.optional(),
	options: OutlineDataAttributeOptionsOutputSchema.optional(),
	pinned: z.boolean().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
	deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
});
export type OutlineDataAttributeOutput = z.infer<
	typeof OutlineDataAttributeOutputSchema
>;

export const OutlineDocumentDataAttributeOutputSchema = z.object({
	dataAttributeId: z.uuid().optional(),
	value: z.union([z.string(), z.boolean(), z.number()]).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineDocumentDataAttributeOutput = z.infer<
	typeof OutlineDocumentDataAttributeOutputSchema
>;

export const OutlineDocumentOutputSchema = z.object({
	id: z.uuid().optional(),
	collectionId: z.uuid().nullable().optional(),
	parentDocumentId: z.uuid().nullable().optional(),
	title: z.string().optional(),
	fullWidth: z.boolean().optional(),
	icon: z.string().nullable().optional(),
	color: z.string().nullable().optional(),
	text: z.string().optional(),
	data: z.record(z.string(), z.json()).nullable().optional(),
	url: z.string().optional(),
	path: z.string().optional(),
	urlId: z.string().optional(),
	collaboratorIds: z.array(z.uuid()).optional(),
	ownerIds: z.array(z.uuid()).optional(),
	tasks: z
		.object({
			completed: z.number().optional(),
			total: z.number().optional(),
		})
		.optional(),
	templateId: z.uuid().optional(),
	revision: z.number().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
	updatedBy: OutlineUserOutputSchema.optional(),
	publishedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	dataAttributes: z
		.array(OutlineDocumentDataAttributeOutputSchema)
		.nullable()
		.optional(),
	archivedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	deletedBy: OutlineUserOutputSchema.nullable().optional(),
	deprecatedReason: z.string().nullable().optional(),
	preferences: z
		.object({
			headingPrefix: z
				.enum(['none', 'numeric', 'alphanumeric', 'outline'])
				.optional(),
		})
		.nullable()
		.optional(),
});
export type OutlineDocumentOutput = z.infer<typeof OutlineDocumentOutputSchema>;

export const OutlineDocumentInsightOutputSchema = z.object({
	date: z.iso.date().optional(),
	period: z.enum(['day', 'week']).optional(),
	viewCount: z.number().int().optional(),
	viewerCount: z.number().int().optional(),
	commentCount: z.number().int().optional(),
	reactionCount: z.number().int().optional(),
	revisionCount: z.number().int().optional(),
	editorCount: z.number().int().optional(),
});
export type OutlineDocumentInsightOutput = z.infer<
	typeof OutlineDocumentInsightOutputSchema
>;

export const OutlineEventOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().optional(),
	modelId: z.uuid().optional(),
	userId: z.uuid().optional(),
	actorId: z.uuid().optional(),
	authType: z.enum(['api', 'app', 'mcp', 'oauth']).nullable().optional(),
	actorIpAddress: z.string().optional(),
	collectionId: z.uuid().optional(),
	documentId: z.uuid().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	data: z.record(z.string(), z.json()).optional(),
	changes: z.record(z.string(), z.json()).nullable().optional(),
	actor: OutlineUserOutputSchema.optional(),
});
export type OutlineEventOutput = z.infer<typeof OutlineEventOutputSchema>;

export const OutlineFileOperationOutputSchema = z.object({
	id: z.uuid().optional(),
	type: z.enum(['import', 'export']).optional(),
	format: z.string().optional(),
	name: z.string().optional(),
	state: z
		.enum(['creating', 'uploading', 'complete', 'error', 'expired'])
		.optional(),
	error: z.string().nullable().optional(),
	size: z.string().optional(),
	collectionId: z.uuid().nullable().optional(),
	documentId: z.uuid().nullable().optional(),
	user: OutlineUserOutputSchema.optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineFileOperationOutput = z.infer<
	typeof OutlineFileOperationOutputSchema
>;

export const OutlineGroupOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	color: z
		.string()
		.regex(new RegExp('^#[0-9A-Fa-f]{6}$'))
		.nullable()
		.optional(),
	externalId: z.string().nullable().optional(),
	disableMentions: z.boolean().optional(),
	externalGroup: z.record(z.string(), z.json()).nullable().optional(),
	memberCount: z.number().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineGroupOutput = z.infer<typeof OutlineGroupOutputSchema>;

export const OutlineGroupMembershipOutputSchema = z.object({
	id: z.string().optional(),
	groupId: z.uuid().optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	permission: OutlinePermissionOutputSchema.optional(),
	createdById: z.uuid().nullable().optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	sourceId: z.uuid().nullable().optional(),
});
export type OutlineGroupMembershipOutput = z.infer<
	typeof OutlineGroupMembershipOutputSchema
>;

export const OutlineInviteOutputSchema = z.object({
	name: z.string().optional(),
	email: z.string().optional(),
	role: OutlineUserRoleOutputSchema.optional(),
});
export type OutlineInviteOutput = z.infer<typeof OutlineInviteOutputSchema>;

export const OutlineMembershipOutputSchema = z.object({
	id: z.string().optional(),
	userId: z.uuid().optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	permission: OutlinePermissionOutputSchema.optional(),
	createdById: z.uuid().optional(),
	sourceId: z.uuid().nullable().optional(),
	index: z.string().nullable().optional(),
});
export type OutlineMembershipOutput = z.infer<
	typeof OutlineMembershipOutputSchema
>;

export type OutlineNavigationNodeOutput = {
	id?: string | undefined;
	title?: string | undefined;
	url?: string | undefined;
	children?: OutlineNavigationNodeOutput[] | undefined;
};
export const OutlineNavigationNodeOutputSchema: z.ZodType<
	OutlineNavigationNodeOutput,
	OutlineNavigationNodeOutput
> = z.lazy(() =>
	z.object({
		id: z.uuid().optional(),
		title: z.string().optional(),
		url: z.string().optional(),
		children: z
			.array(z.lazy(() => OutlineNavigationNodeOutputSchema))
			.optional(),
	}),
);

export const OutlineNotificationOutputSchema = z.object({
	id: z.uuid().optional(),
	event: z.string().optional(),
	userId: z.uuid().optional(),
	actorId: z.uuid().nullable().optional(),
	actor: OutlineUserOutputSchema.optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	commentId: z.uuid().nullable().optional(),
	revisionId: z.uuid().nullable().optional(),
	fileOperationId: z.uuid().nullable().optional(),
	fileOperation: OutlineFileOperationOutputSchema.optional(),
	viewedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	archivedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineNotificationOutput = z.infer<
	typeof OutlineNotificationOutputSchema
>;

export const OutlineOAuthAuthenticationOutputSchema = z.object({
	id: z.uuid().optional(),
	oauthClientId: z.uuid().optional(),
	oauthClient: z
		.object({
			name: z.string().optional(),
			description: z.string().nullable().optional(),
			developerName: z.string().nullable().optional(),
			developerUrl: z.string().nullable().optional(),
			avatarUrl: z.string().nullable().optional(),
			clientId: z.string().optional(),
			published: z.boolean().optional(),
		})
		.optional(),
	userId: z.uuid().optional(),
	scope: z.array(z.string()).optional(),
	lastActiveAt: z.iso.datetime({ offset: true }).optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineOAuthAuthenticationOutput = z.infer<
	typeof OutlineOAuthAuthenticationOutputSchema
>;

export const OutlineOAuthClientOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().optional(),
	description: z.string().nullable().optional(),
	developerName: z.string().nullable().optional(),
	developerUrl: z.string().nullable().optional(),
	avatarUrl: z.string().nullable().optional(),
	clientId: z.string().optional(),
	clientSecret: z.string().optional(),
	clientType: z.enum(['public', 'confidential']).optional(),
	redirectUris: z.array(z.string()).optional(),
	published: z.boolean().optional(),
	lastActiveAt: z.iso.datetime({ offset: true }).nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineOAuthClientOutput = z.infer<
	typeof OutlineOAuthClientOutputSchema
>;

export const OutlinePaginationOutputSchema = z.object({
	offset: z.number().optional(),
	limit: z.number().optional(),
});
export type OutlinePaginationOutput = z.infer<
	typeof OutlinePaginationOutputSchema
>;

export const OutlinePinOutputSchema = z.object({
	id: z.uuid().optional(),
	documentId: z.uuid().optional(),
	collectionId: z.uuid().nullable().optional(),
	index: z.string().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlinePinOutput = z.infer<typeof OutlinePinOutputSchema>;

export const OutlinePolicyOutputSchema = z.object({
	id: z.uuid().optional(),
	abilities: z.record(z.string(), OutlineAbilityOutputSchema).optional(),
});
export type OutlinePolicyOutput = z.infer<typeof OutlinePolicyOutputSchema>;

export const OutlineReactionOutputSchema = z.object({
	id: z.uuid().optional(),
	emoji: z.string().optional(),
	commentId: z.uuid().optional(),
	userId: z.uuid().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineReactionOutput = z.infer<typeof OutlineReactionOutputSchema>;

export const OutlineRevisionOutputSchema = z.object({
	id: z.uuid().optional(),
	documentId: z.uuid().optional(),
	title: z.string().optional(),
	name: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	color: z.string().nullable().optional(),
	collaborators: z.array(OutlineUserOutputSchema).optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	createdById: z.uuid().optional(),
	deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	sourceMetadata: z
		.object({
			authType: z.enum(['api', 'app', 'mcp', 'oauth']).nullable().optional(),
		})
		.nullable()
		.optional(),
});
export type OutlineRevisionOutput = z.infer<typeof OutlineRevisionOutputSchema>;

export const OutlineRevisionDetailOutputSchema = z.object({
	id: z.uuid().optional(),
	documentId: z.uuid().optional(),
	title: z.string().optional(),
	name: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	color: z.string().nullable().optional(),
	collaborators: z.array(OutlineUserOutputSchema).optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	createdById: z.uuid().optional(),
	deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	sourceMetadata: z
		.object({
			authType: z.enum(['api', 'app', 'mcp', 'oauth']).nullable().optional(),
		})
		.nullable()
		.optional(),
	data: z.record(z.string(), z.json()).optional(),
	text: z.string().optional(),
});
export type OutlineRevisionDetailOutput = z.infer<
	typeof OutlineRevisionDetailOutputSchema
>;

export const OutlineSearchResultOutputSchema = z.object({
	id: z.uuid().optional(),
	query: z.string().optional(),
	answer: z.string().optional(),
	source: z.enum(['api', 'app', 'mcp']).optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineSearchResultOutput = z.infer<
	typeof OutlineSearchResultOutputSchema
>;

export const OutlineShareOutputSchema = z.object({
	id: z.uuid().optional(),
	documentTitle: z.string().optional(),
	documentUrl: z.url().optional(),
	sourceTitle: z.string().optional(),
	sourcePath: z.string().optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	urlId: z.string().nullable().optional(),
	url: z.url().optional(),
	domain: z.string().nullable().optional(),
	title: z.string().max(255).nullable().optional(),
	iconUrl: z.url().max(4096).nullable().optional(),
	published: z.boolean().optional(),
	includeChildDocuments: z.boolean().optional(),
	allowSubscriptions: z.boolean().optional(),
	allowIndexing: z.boolean().optional(),
	showLastUpdated: z.boolean().optional(),
	showTOC: z.boolean().optional(),
	expiresAt: z.iso.datetime({ offset: true }).nullable().optional(),
	views: z.number().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	createdBy: OutlineUserOutputSchema.nullable().optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
	lastAccessedAt: z.iso.datetime({ offset: true }).nullable().optional(),
});
export type OutlineShareOutput = z.infer<typeof OutlineShareOutputSchema>;

export const OutlineStarOutputSchema = z.object({
	id: z.uuid().optional(),
	index: z.string().optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineStarOutput = z.infer<typeof OutlineStarOutputSchema>;

export const OutlineSubscriptionOutputSchema = z.object({
	id: z.uuid().optional(),
	userId: z.uuid().optional(),
	documentId: z.uuid().nullable().optional(),
	collectionId: z.uuid().nullable().optional(),
	event: z.string().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineSubscriptionOutput = z.infer<
	typeof OutlineSubscriptionOutputSchema
>;

export const OutlineTemplateOutputSchema = z.object({
	id: z.uuid().optional(),
	url: z.string().optional(),
	path: z.string().optional(),
	urlId: z.string().optional(),
	title: z.string().optional(),
	data: z.record(z.string(), z.json()).optional(),
	icon: z.string().nullable().optional(),
	color: z.string().nullable().optional(),
	fullWidth: z.boolean().optional(),
	collectionId: z.uuid().nullable().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
	updatedBy: OutlineUserOutputSchema.optional(),
	deletedAt: z.iso.datetime({ offset: true }).nullable().optional(),
	publishedAt: z.iso.datetime({ offset: true }).nullable().optional(),
});
export type OutlineTemplateOutput = z.infer<typeof OutlineTemplateOutputSchema>;

export const OutlineViewOutputSchema = z.object({
	id: z.string().optional(),
	documentId: z.uuid().optional(),
	firstViewedAt: z.iso.datetime({ offset: true }).optional(),
	lastViewedAt: z.iso.datetime({ offset: true }).optional(),
	count: z.number().optional(),
	userId: z.uuid().optional(),
	user: OutlineUserOutputSchema.optional(),
});
export type OutlineViewOutput = z.infer<typeof OutlineViewOutputSchema>;

export const OutlineWebhookSubscriptionOutputSchema = z.object({
	id: z.uuid().optional(),
	name: z.string().max(255).optional(),
	url: z.url().max(1024).optional(),
	secret: z.string().nullable().optional(),
	events: z.array(z.string()).optional(),
	enabled: z.boolean().optional(),
	createdBy: OutlineUserOutputSchema.optional(),
	createdById: z.uuid().optional(),
	createdAt: z.iso.datetime({ offset: true }).optional(),
	updatedAt: z.iso.datetime({ offset: true }).optional(),
});
export type OutlineWebhookSubscriptionOutput = z.infer<
	typeof OutlineWebhookSubscriptionOutputSchema
>;

export const OutlineFileInputSchema = z.union([
	z.string().min(1),
	z
		.object({
			url: z.string().min(1),
			filename: z.string().optional(),
			contentType: z.string().optional(),
		})
		.strict(),
	z
		.object({
			base64: z.string().min(1),
			filename: z.string().optional(),
			contentType: z.string().optional(),
		})
		.strict(),
	z.instanceof(Blob),
]);
export const DocumentsImportInputSchema = z
	.object({
		file: OutlineFileInputSchema,
		collectionId: z.string().nullable().optional(),
		parentDocumentId: z.uuid().nullable().optional(),
		publish: z.boolean().optional(),
	})
	.strict()
	.refine(
		(input) => input.collectionId != null || input.parentDocumentId != null,
		{
			message: 'Provide collectionId or parentDocumentId',
			path: ['collectionId'],
		},
	);
export type DocumentsImportInput = z.infer<typeof DocumentsImportInputSchema>;

export const OutlineEndpointInputSchemas = {
	accessRequestsCreate: z
		.object({
			documentId: z.uuid(),
		})
		.strict(),
	accessRequestsInfo: z
		.object({
			id: z.uuid().optional(),
			documentId: z.uuid().optional(),
		})
		.strict(),
	accessRequestsApprove: z
		.object({
			id: z.uuid(),
			permission: z.enum(['read', 'read_write', 'admin']).optional(),
		})
		.strict(),
	accessRequestsDismiss: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	apiKeysCreate: z
		.object({
			name: z.string().max(255),
			expiresAt: z.iso.datetime({ offset: true }).optional(),
			scope: z.array(z.string()).optional(),
		})
		.strict(),
	apiKeysList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			userId: z.uuid().optional(),
			query: z.string().optional(),
		})
		.strict(),
	apiKeysDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	attachmentsCreate: z
		.object({
			name: z.string(),
			documentId: z.uuid().optional(),
			contentType: z.string(),
			size: z.number().int().min(0),
		})
		.strict(),
	attachmentsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	attachmentsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			documentId: z.uuid().optional(),
			userId: z.uuid().optional(),
		})
		.strict(),
	attachmentsCreateFromUrl: z
		.object({
			url: z.url(),
			documentId: z.uuid().optional(),
			id: z.uuid().optional(),
		})
		.strict(),
	authInfo: z.object({}).strict(),
	authConfig: z.object({}).strict(),
	authDelete: z.object({}).strict(),
	collectionsInfo: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	collectionsDocuments: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	collectionsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			filters: z.array(OutlineCollectionFilterInputSchema).optional(),
			query: z.string().optional(),
			statusFilter: z.array(OutlineCollectionStatusInputSchema).optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.filters === undefined ||
				(input.query === undefined && input.statusFilter === undefined),
			{ message: 'filters cannot be combined with query or statusFilter' },
		),
	collectionsCreate: z
		.object({
			name: z.string().max(100),
			description: z.string().max(100000).optional(),
			data: z.record(z.string(), z.json()).optional(),
			permission: OutlinePermissionInputSchema.optional(),
			icon: z.string().optional(),
			color: z.string().optional(),
			sharing: z.boolean().optional(),
			ownerIds: z.array(z.uuid()).max(5).optional(),
		})
		.strict()
		.refine(
			(input) => input.description === undefined || input.data === undefined,
			{ message: 'Provide at most one of description or data' },
		),
	collectionsDuplicate: z
		.object({
			id: z.uuid(),
			name: z.string().max(100).optional(),
		})
		.strict(),
	collectionsUpdate: z
		.object({
			id: z.uuid(),
			name: z.string().max(100).optional(),
			description: z.string().max(100000).optional(),
			data: z.record(z.string(), z.json()).optional(),
			permission: OutlinePermissionInputSchema.optional(),
			icon: z.string().optional(),
			color: z.string().optional(),
			sharing: z.boolean().optional(),
			deprecatedReason: z.string().max(2000).nullable().optional(),
			ownerIds: z.array(z.uuid()).max(5).optional(),
		})
		.strict()
		.refine(
			(input) => input.description === undefined || input.data === undefined,
			{ message: 'Provide at most one of description or data' },
		),
	collectionsAddUser: z
		.object({
			id: z.uuid(),
			userId: z.uuid(),
			permission: OutlinePermissionInputSchema.optional(),
			owner: z.boolean().optional(),
		})
		.strict(),
	collectionsRemoveUser: z
		.object({
			id: z.uuid(),
			userId: z.uuid(),
		})
		.strict(),
	collectionsMemberships: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			id: z.uuid(),
			query: z.string().optional(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	collectionsAddGroup: z
		.object({
			id: z.uuid(),
			groupId: z.uuid(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	collectionsRemoveGroup: z
		.object({
			id: z.uuid(),
			groupId: z.uuid(),
		})
		.strict(),
	collectionsGroupMemberships: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			id: z.uuid(),
			query: z.string().optional(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	collectionsDelete: z
		.object({
			id: z.uuid(),
			reason: z.string().max(2000).nullable().optional(),
		})
		.strict(),
	collectionsExport: z
		.object({
			format: z.enum(['outline-markdown', 'json', 'html', 'okf']).optional(),
			id: z.uuid(),
		})
		.strict(),
	collectionsExportAll: z
		.object({
			format: z.enum(['outline-markdown', 'json', 'html', 'okf']).optional(),
			includeAttachments: z.boolean().optional(),
			includePrivate: z.boolean().optional(),
		})
		.strict(),
	collectionsArchive: z
		.object({
			id: z.uuid(),
			reason: z.string().max(2000).nullable().optional(),
		})
		.strict(),
	collectionsRestore: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	collectionsMove: z
		.object({
			id: z.uuid(),
			index: z.string(),
		})
		.strict(),
	collectionsImport: z
		.object({
			attachmentId: z.uuid(),
			format: z.enum(['outline-markdown', 'json']).optional(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	commentsCreate: z
		.object({
			id: z.uuid().optional(),
			documentId: z.uuid(),
			parentCommentId: z.uuid().optional(),
			data: z.record(z.string(), z.json()).optional(),
			text: z.string().max(10000).optional(),
			anchorText: z.string().optional(),
			anchorPrefix: z.string().optional(),
			anchorSuffix: z.string().optional(),
		})
		.strict(),
	commentsInfo: z
		.object({
			id: z.uuid(),
			includeAnchorText: z.boolean().optional(),
		})
		.strict(),
	commentsUpdate: z
		.object({
			id: z.uuid(),
			data: z.record(z.string(), z.json()).optional(),
			text: z.string().max(10000).optional(),
		})
		.strict(),
	commentsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	commentsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			documentId: z.uuid().optional(),
			collectionId: z.uuid().optional(),
			includeAnchorText: z.boolean().optional(),
		})
		.strict(),
	commentsResolve: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	commentsUnresolve: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	commentsAddReaction: z
		.object({
			id: z.uuid(),
			emoji: z.string(),
		})
		.strict(),
	commentsRemoveReaction: z
		.object({
			id: z.uuid(),
			emoji: z.string(),
		})
		.strict(),
	dataAttributesInfo: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	dataAttributesList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
		})
		.strict(),
	dataAttributesCreate: z
		.object({
			name: z.string(),
			description: z.string().optional(),
			dataType: OutlineDataAttributeDataTypeInputSchema,
			options: OutlineDataAttributeOptionsInputSchema.optional(),
			pinned: z.boolean().optional(),
		})
		.strict(),
	dataAttributesUpdate: z
		.object({
			id: z.uuid(),
			name: z.string(),
			description: z.string().optional(),
			options: OutlineDataAttributeOptionsInputSchema.optional(),
			pinned: z.boolean().optional(),
		})
		.strict(),
	dataAttributesDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	documentsInfo: z
		.object({
			id: z.string().optional(),
			shareId: z.uuid().optional(),
		})
		.strict(),
	documentsInsights: z
		.object({
			id: z.uuid(),
			startDate: z.iso.datetime({ offset: true }).optional(),
			endDate: z.iso.datetime({ offset: true }).optional(),
		})
		.strict(),
	documentsImport: DocumentsImportInputSchema,
	documentsExport: z
		.object({
			id: z.string(),
			paperSize: z.string().optional(),
			signedUrls: z.number().optional(),
			includeChildDocuments: z.boolean().optional(),
		})
		.strict(),
	documentsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			filters: z.array(OutlineDocumentFilterInputSchema).optional(),
			collectionId: z.uuid().optional(),
			userId: z.uuid().optional(),
			backlinkDocumentId: z.uuid().optional(),
			parentDocumentId: z.uuid().optional(),
			statusFilter: z
				.array(z.enum(['draft', 'archived', 'published']))
				.optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.filters === undefined ||
				(input.collectionId === undefined &&
					input.userId === undefined &&
					input.parentDocumentId === undefined &&
					input.statusFilter === undefined),
			{
				message:
					'filters cannot be combined with collectionId, userId, parentDocumentId or statusFilter',
			},
		),
	documentsDocuments: z
		.object({
			id: z.string(),
		})
		.strict(),
	documentsDrafts: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			collectionId: z.uuid().optional(),
			dateFilter: z.enum(['day', 'week', 'month', 'year']).optional(),
		})
		.strict(),
	documentsViewed: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.enum(['updatedAt', 'createdAt']).optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
		})
		.strict(),
	documentsAnswerQuestion: z
		.object({
			query: z.string().optional(),
			userId: z.uuid().optional(),
			collectionId: z.uuid().optional(),
			documentId: z.uuid().optional(),
			statusFilter: z.enum(['draft', 'archived', 'published']).optional(),
			dateFilter: z.enum(['day', 'week', 'month', 'year']).optional(),
		})
		.strict(),
	documentsSearchTitles: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			query: z.string(),
			filters: z.array(OutlineDocumentFilterInputSchema).optional(),
			collectionId: z.uuid().optional(),
			userId: z.uuid().optional(),
			documentId: z.uuid().optional(),
			statusFilter: z
				.array(z.enum(['draft', 'archived', 'published']))
				.optional(),
			dateFilter: z.enum(['day', 'week', 'month', 'year']).optional(),
			shareId: z.string().optional(),
			sort: z.enum(['relevance', 'createdAt', 'updatedAt', 'title']).optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.filters === undefined ||
				(input.collectionId === undefined &&
					input.userId === undefined &&
					input.documentId === undefined &&
					input.dateFilter === undefined &&
					input.statusFilter === undefined),
			{
				message:
					'filters cannot be combined with collectionId, userId, documentId, dateFilter or statusFilter',
			},
		),
	documentsSearch: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			query: z.string().optional(),
			filters: z.array(OutlineDocumentFilterInputSchema).optional(),
			userId: z.uuid().optional(),
			collectionId: z.uuid().optional(),
			documentId: z.uuid().optional(),
			statusFilter: z
				.array(z.enum(['draft', 'archived', 'published']))
				.optional(),
			dateFilter: z.enum(['day', 'week', 'month', 'year']).optional(),
			shareId: z.string().optional(),
			snippetMinWords: z.number().optional(),
			snippetMaxWords: z.number().optional(),
			sort: z.enum(['relevance', 'createdAt', 'updatedAt', 'title']).optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.filters === undefined ||
				(input.collectionId === undefined &&
					input.userId === undefined &&
					input.documentId === undefined &&
					input.dateFilter === undefined &&
					input.statusFilter === undefined),
			{
				message:
					'filters cannot be combined with collectionId, userId, documentId, dateFilter or statusFilter',
			},
		),
	documentsCreate: z
		.object({
			id: z.uuid().optional(),
			title: z.string().max(100).optional(),
			text: z.string().max(1536000).optional(),
			icon: z.string().optional(),
			color: z.string().nullable().optional(),
			collectionId: z.string().nullable().optional(),
			parentDocumentId: z.uuid().nullable().optional(),
			templateId: z.uuid().optional(),
			publish: z.boolean().optional(),
			fullWidth: z.boolean().optional(),
			preferences: z
				.object({
					headingPrefix: z
						.enum(['none', 'numeric', 'alphanumeric', 'outline'])
						.optional(),
				})
				.strict()
				.nullable()
				.optional(),
			createdAt: z.iso.datetime({ offset: true }).optional(),
			dataAttributes: z
				.array(
					z
						.object({
							dataAttributeId: z.uuid(),
							value: z.union([z.string(), z.boolean(), z.number()]),
						})
						.strict(),
				)
				.optional(),
			ownerIds: z.array(z.uuid()).max(5).optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.publish !== true ||
				input.collectionId != null ||
				input.parentDocumentId != null,
			{ message: 'Publishing requires collectionId or parentDocumentId' },
		),
	documentsUpdate: z
		.object({
			id: z.string(),
			title: z.string().max(100).optional(),
			text: z.string().max(1536000).optional(),
			icon: z.string().nullable().optional(),
			color: z.string().nullable().optional(),
			fullWidth: z.boolean().optional(),
			preferences: z
				.object({
					headingPrefix: z
						.enum(['none', 'numeric', 'alphanumeric', 'outline'])
						.optional(),
				})
				.strict()
				.nullable()
				.optional(),
			templateId: z.uuid().nullable().optional(),
			collectionId: z.uuid().nullable().optional(),
			insightsEnabled: z.boolean().optional(),
			editMode: OutlineTextEditModeInputSchema.optional(),
			findText: z.string().optional(),
			publish: z.boolean().optional(),
			lastRevision: z.number().int().min(0).optional(),
			dataAttributes: z
				.array(
					z
						.object({
							dataAttributeId: z.uuid(),
							value: z.union([z.string(), z.boolean(), z.number()]),
						})
						.strict(),
				)
				.nullable()
				.optional(),
			deprecatedReason: z.string().max(2000).nullable().optional(),
			ownerIds: z.array(z.uuid()).max(5).optional(),
		})
		.strict()
		.refine(
			(input) => input.editMode !== 'patch' || input.findText !== undefined,
			{ message: 'findText is required when editMode is patch' },
		),
	documentsTemplatize: z
		.object({
			id: z.uuid(),
			collectionId: z.uuid().nullable().optional(),
			publish: z.boolean(),
		})
		.strict(),
	documentsUnpublish: z
		.object({
			id: z.string(),
			detach: z.boolean().optional(),
		})
		.strict(),
	documentsMove: z
		.object({
			id: z.string(),
			collectionId: z.uuid().optional(),
			parentDocumentId: z.uuid().optional(),
			index: z.number().optional(),
		})
		.strict(),
	documentsArchive: z
		.object({
			id: z.string(),
			reason: z.string().max(2000).nullable().optional(),
		})
		.strict(),
	documentsRestore: z
		.object({
			id: z.string(),
			collectionId: z.uuid().optional(),
			revisionId: z.uuid().optional(),
		})
		.strict(),
	documentsDelete: z
		.object({
			id: z.string(),
			permanent: z.boolean().optional(),
			reason: z.string().max(2000).nullable().optional(),
		})
		.strict(),
	documentsUsers: z
		.object({
			id: z.string(),
			query: z.string().optional(),
			userId: z.uuid().optional(),
		})
		.strict(),
	documentsMemberships: z
		.object({
			id: z.string(),
			query: z.string().optional(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	documentsAddUser: z
		.object({
			id: z.string(),
			userId: z.uuid(),
			permission: OutlinePermissionInputSchema.optional(),
			owner: z.boolean().optional(),
		})
		.strict(),
	documentsRemoveUser: z
		.object({
			id: z.string(),
			userId: z.uuid(),
		})
		.strict(),
	documentsArchived: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			collectionId: z.uuid().optional(),
		})
		.strict(),
	documentsDeleted: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			filters: z.array(OutlineDocumentsDeletedFilterInputSchema).optional(),
		})
		.strict(),
	documentsDuplicate: z
		.object({
			id: z.string(),
			title: z.string().max(100).optional(),
			recursive: z.boolean().optional(),
			publish: z.boolean().optional(),
			collectionId: z.uuid().optional(),
			parentDocumentId: z.uuid().optional(),
		})
		.strict(),
	documentsAddGroup: z
		.object({
			id: z.string(),
			groupId: z.uuid(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	documentsRemoveGroup: z
		.object({
			id: z.string(),
			groupId: z.uuid(),
		})
		.strict(),
	documentsGroupMemberships: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			id: z.string(),
			query: z.string().optional(),
			permission: OutlinePermissionInputSchema.optional(),
		})
		.strict(),
	documentsEmptyTrash: z.object({}).strict(),
	eventsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			name: z.string().optional(),
			actorId: z.uuid().optional(),
			documentId: z.uuid().optional(),
			collectionId: z.uuid().optional(),
			auditLog: z.boolean().optional(),
		})
		.strict(),
	fileOperationsInfo: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	fileOperationsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	fileOperationsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			type: z.enum(['export', 'import']),
		})
		.strict(),
	groupMembershipsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			groupId: z.uuid().optional(),
		})
		.strict(),
	groupsInfo: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	groupsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			userId: z.uuid().optional(),
			externalId: z.uuid().optional(),
			query: z.uuid().optional(),
		})
		.strict(),
	groupsCreate: z
		.object({
			name: z.string().max(255),
			description: z.string().max(2000).nullable().optional(),
			icon: z.string().nullable().optional(),
			color: z
				.string()
				.regex(new RegExp('^#[0-9A-Fa-f]{6}$'))
				.nullable()
				.optional(),
		})
		.strict(),
	groupsUpdate: z
		.object({
			id: z.uuid(),
			name: z.string().max(255),
			icon: z.string().nullable().optional(),
			color: z
				.string()
				.regex(new RegExp('^#[0-9A-Fa-f]{6}$'))
				.nullable()
				.optional(),
		})
		.strict(),
	groupsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	groupsMemberships: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			id: z.string(),
			query: z.string().optional(),
		})
		.strict(),
	groupsAddUser: z
		.object({
			id: z.uuid(),
			userId: z.uuid(),
			permission: z.enum(['member', 'admin']).optional(),
		})
		.strict(),
	groupsRemoveUser: z
		.object({
			id: z.uuid(),
			userId: z.uuid(),
		})
		.strict(),
	groupsUpdateUser: z
		.object({
			id: z.uuid(),
			userId: z.uuid(),
			permission: z.enum(['member', 'admin']),
		})
		.strict(),
	notificationsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			eventType: z.string().optional(),
			archived: z.boolean().optional(),
		})
		.strict(),
	notificationsUpdate: z
		.object({
			id: z.uuid(),
			viewedAt: z.iso.datetime({ offset: true }).nullable().optional(),
			archivedAt: z.iso.datetime({ offset: true }).nullable().optional(),
		})
		.strict(),
	notificationsUpdateAll: z
		.object({
			viewedAt: z.iso.datetime({ offset: true }).nullable().optional(),
			archivedAt: z.iso.datetime({ offset: true }).nullable().optional(),
		})
		.strict(),
	oauthAuthenticationsList: OutlinePaginationInputSchema,
	oauthAuthenticationsDelete: z
		.object({
			oauthClientId: z.uuid(),
			scope: z.array(z.string()).optional(),
		})
		.strict(),
	oauthClientsInfo: z
		.object({
			id: z.uuid().optional(),
			clientId: z.string().max(1024).optional(),
		})
		.strict(),
	oauthClientsList: OutlinePaginationInputSchema,
	oauthClientsCreate: z
		.object({
			name: z.string().max(100),
			description: z.string().max(255).optional(),
			developerName: z.string().max(100).optional(),
			developerUrl: z.string().max(1024).optional(),
			avatarUrl: z.string().max(1024).optional(),
			redirectUris: z.array(z.string().max(1024)),
			published: z.boolean().optional(),
		})
		.strict(),
	oauthClientsUpdate: z
		.object({
			id: z.uuid(),
			name: z.string().max(100).optional(),
			description: z.string().max(255).optional(),
			developerName: z.string().max(100).optional(),
			developerUrl: z.string().max(1024).optional(),
			avatarUrl: z.string().max(1024).optional(),
			redirectUris: z.array(z.string().max(1024)).optional(),
			published: z.boolean().optional(),
		})
		.strict(),
	oauthClientsRotateSecret: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	oauthClientsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	pinsCreate: z
		.object({
			documentId: z.string(),
			collectionId: z.uuid().nullable().optional(),
			index: z.string().optional(),
		})
		.strict(),
	pinsInfo: z
		.object({
			documentId: z.uuid(),
			collectionId: z.uuid().nullable().optional(),
		})
		.strict(),
	pinsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			collectionId: z.uuid().nullable().optional(),
		})
		.strict(),
	pinsUpdate: z
		.object({
			id: z.uuid(),
			index: z.string(),
		})
		.strict(),
	pinsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	reactionsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			commentId: z.uuid(),
		})
		.strict(),
	revisionsInfo: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	revisionsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			documentId: z.uuid().optional(),
		})
		.strict(),
	revisionsUpdate: z
		.object({
			id: z.uuid(),
			name: z.string().max(255).nullable(),
		})
		.strict(),
	revisionsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	revisionsExport: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	sharesInfo: z
		.object({
			id: z.string().optional(),
			documentId: z.uuid().optional(),
		})
		.strict()
		.refine(
			(input) => input.id !== undefined || input.documentId !== undefined,
			{ message: 'Provide at least one of id or documentId' },
		),
	sharesList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			query: z.string().optional(),
		})
		.strict(),
	sharesCreate: z
		.object({
			documentId: z.string().optional(),
			collectionId: z.uuid().optional(),
			expiresAt: z.iso.datetime({ offset: true }).nullable().optional(),
		})
		.strict()
		.refine(
			(input) =>
				(input.documentId !== undefined) !== (input.collectionId !== undefined),
			{ message: 'Provide exactly one of documentId or collectionId' },
		),
	sharesUpdate: z
		.object({
			id: z.uuid(),
			published: z.boolean(),
			title: z.string().max(255).nullable().optional(),
			iconUrl: z.url().max(4096).nullable().optional(),
			expiresAt: z.iso.datetime({ offset: true }).nullable().optional(),
		})
		.strict(),
	sharesRevoke: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	starsCreate: z
		.object({
			documentId: z.string().optional(),
			collectionId: z.uuid().optional(),
			index: z.string().optional(),
		})
		.strict(),
	starsList: OutlinePaginationInputSchema,
	starsUpdate: z
		.object({
			id: z.uuid(),
			index: z.string(),
		})
		.strict(),
	starsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	subscriptionsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			event: z.enum(['documents']),
			documentId: z.string().optional(),
			collectionId: z.uuid().optional(),
		})
		.strict()
		.refine(
			(input) =>
				(input.documentId !== undefined) !== (input.collectionId !== undefined),
			{ message: 'Provide exactly one of documentId or collectionId' },
		),
	subscriptionsInfo: z
		.object({
			event: z.enum(['documents']),
			documentId: z.string().optional(),
			collectionId: z.uuid().optional(),
		})
		.strict()
		.refine(
			(input) =>
				(input.documentId !== undefined) !== (input.collectionId !== undefined),
			{ message: 'Provide exactly one of documentId or collectionId' },
		),
	subscriptionsCreate: z
		.object({
			event: z.enum(['documents']),
			documentId: z.string().optional(),
			collectionId: z.uuid().optional(),
		})
		.strict()
		.refine(
			(input) =>
				(input.documentId !== undefined) !== (input.collectionId !== undefined),
			{ message: 'Provide exactly one of documentId or collectionId' },
		),
	subscriptionsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	templatesCreate: z
		.object({
			id: z.uuid().optional(),
			title: z.string().max(255).optional(),
			data: z.record(z.string(), z.json()).optional(),
			icon: z.string().nullable().optional(),
			color: z
				.string()
				.regex(new RegExp('^#[0-9A-Fa-f]{6}$'))
				.nullable()
				.optional(),
			collectionId: z.uuid().optional(),
			publish: z.boolean().optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.publish === false ||
				(input.title !== undefined && input.data !== undefined),
			{ message: 'Publishing requires title and data' },
		),
	templatesList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			collectionId: z.uuid().optional(),
			query: z.string().optional(),
		})
		.strict(),
	templatesInfo: z
		.object({
			id: z.string(),
		})
		.strict(),
	templatesUpdate: z
		.object({
			id: z.string(),
			title: z.string().optional(),
			data: z.record(z.string(), z.json()).optional(),
			icon: z.string().nullable().optional(),
			color: z
				.string()
				.regex(new RegExp('^#[0-9A-Fa-f]{6}$'))
				.nullable()
				.optional(),
			fullWidth: z.boolean().optional(),
			collectionId: z.uuid().nullable().optional(),
			publish: z.boolean().optional(),
		})
		.strict(),
	templatesDelete: z
		.object({
			id: z.string(),
		})
		.strict(),
	templatesRestore: z
		.object({
			id: z.string(),
		})
		.strict(),
	templatesDuplicate: z
		.object({
			id: z.string(),
			title: z.string().optional(),
			collectionId: z.uuid().nullable().optional(),
		})
		.strict(),
	userMembershipsList: OutlinePaginationInputSchema,
	userMembershipsUpdate: z
		.object({
			id: z.uuid(),
			index: z.string(),
		})
		.strict(),
	usersInvite: z
		.object({
			invites: z.array(OutlineInviteInputSchema),
			suppressEmail: z.boolean().optional(),
		})
		.strict(),
	usersInfo: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	usersList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			query: z.string().optional(),
			filters: z.array(OutlineUserFilterInputSchema).optional(),
			emails: z.array(z.string()).optional(),
			filter: z.enum(['all', 'invited', 'active', 'suspended']).optional(),
			role: OutlineUserRoleInputSchema.optional(),
		})
		.strict()
		.refine(
			(input) =>
				input.filters === undefined ||
				(input.emails === undefined &&
					input.role === undefined &&
					input.filter === undefined),
			{ message: 'filters cannot be combined with emails, role or filter' },
		),
	usersUpdate: z
		.object({
			name: z.string().max(255).optional(),
			language: z.string().optional(),
			avatarUrl: z.url().optional(),
			preferences: z
				.object({
					sidebarSectionOrder: z
						.array(z.enum(['starred', 'shared', 'collections']))
						.optional(),
				})
				.strict()
				.optional(),
		})
		.strict(),
	usersUpdateRole: z
		.object({
			id: z.uuid(),
			role: OutlineUserRoleInputSchema,
		})
		.strict(),
	usersSuspend: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	usersActivate: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	usersDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	usersResendInvite: z
		.object({
			id: z.uuid(),
		})
		.strict(),
	usersNotificationsSubscribe: z
		.object({
			eventType: z
				.enum([
					'documents.publish',
					'documents.update',
					'documents.add_user',
					'collections.add_user',
					'revisions.create',
					'collections.create',
					'comments.create',
					'comments.resolve',
					'reactions.create',
					'documents.mentioned',
					'comments.mentioned',
					'documents.group_mentioned',
					'comments.group_mentioned',
					'emails.invite_accepted',
					'emails.onboarding',
					'emails.features',
					'emails.export_completed',
					'access_requests.create',
				])
				.optional(),
		})
		.strict(),
	usersNotificationsUnsubscribe: z
		.object({
			eventType: z
				.enum([
					'documents.publish',
					'documents.update',
					'documents.add_user',
					'collections.add_user',
					'revisions.create',
					'collections.create',
					'comments.create',
					'comments.resolve',
					'reactions.create',
					'documents.mentioned',
					'comments.mentioned',
					'documents.group_mentioned',
					'comments.group_mentioned',
					'emails.invite_accepted',
					'emails.onboarding',
					'emails.features',
					'emails.export_completed',
					'access_requests.create',
				])
				.optional(),
		})
		.strict(),
	viewsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			documentId: z.uuid(),
			includeSuspended: z.boolean().optional(),
		})
		.strict(),
	webhookSubscriptionsList: z
		.object({
			offset: z.number().optional(),
			limit: z.number().optional(),
			sort: z.string().optional(),
			direction: z.enum(['ASC', 'DESC']).optional(),
			query: z.string().optional(),
		})
		.strict(),
	webhookSubscriptionsCreate: z
		.object({
			name: z.string().max(255),
			url: z.url().max(1024),
			secret: z.string().nullable().optional(),
			events: z.array(z.string()),
		})
		.strict(),
	webhookSubscriptionsUpdate: z
		.object({
			id: z.uuid(),
			name: z.string().max(255),
			url: z.url().max(1024),
			secret: z.string().nullable().optional(),
			events: z.array(z.string()),
		})
		.strict(),
	webhookSubscriptionsDelete: z
		.object({
			id: z.uuid(),
		})
		.strict(),
} as const;

export const OutlineEndpointOutputSchemas = {
	accessRequestsCreate: z.object({
		data: OutlineAccessRequestOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	accessRequestsInfo: z.object({
		data: OutlineAccessRequestOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	accessRequestsApprove: z.object({
		data: OutlineAccessRequestOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	accessRequestsDismiss: z.object({
		data: OutlineAccessRequestOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	apiKeysCreate: z.object({
		data: OutlineApiKeyOutputSchema.optional(),
	}),
	apiKeysList: z.object({
		data: z.array(OutlineApiKeyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	apiKeysDelete: z.object({
		success: z.boolean().optional(),
	}),
	attachmentsCreate: z.object({
		data: z
			.object({
				maxUploadSize: z.number().optional(),
				mode: z.enum(['post', 'put']).optional(),
				uploadUrl: z.url().optional(),
				form: z.record(z.string(), z.json()).optional(),
				url: z.url().optional(),
				headers: z.record(z.string(), z.json()).optional(),
				attachment: OutlineAttachmentOutputSchema.optional(),
			})
			.optional(),
	}),
	attachmentsDelete: z.object({
		success: z.boolean().optional(),
	}),
	attachmentsList: z.object({
		data: z.array(OutlineAttachmentOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	attachmentsCreateFromUrl: z.object({
		data: OutlineAttachmentOutputSchema.optional(),
	}),
	authInfo: z.object({
		data: OutlineAuthOutputSchema.optional(),
	}),
	authConfig: z.object({
		data: z
			.object({
				name: z.string().optional(),
				hostname: z.string().optional(),
				services: z
					.array(
						z.object({
							id: z.string().optional(),
							name: z.string().optional(),
							authUrl: z.string().optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	authDelete: z.object({
		success: z.boolean().optional(),
	}),
	collectionsInfo: z.object({
		data: OutlineCollectionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsDocuments: z.object({
		data: z.array(OutlineNavigationNodeOutputSchema).optional(),
	}),
	collectionsList: z.object({
		data: z.array(OutlineCollectionOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsCreate: z.object({
		data: OutlineCollectionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsDuplicate: z.object({
		data: OutlineCollectionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsUpdate: z.object({
		data: OutlineCollectionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsAddUser: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				memberships: z.array(OutlineMembershipOutputSchema).optional(),
			})
			.optional(),
	}),
	collectionsRemoveUser: z.object({
		success: z.boolean().optional(),
	}),
	collectionsMemberships: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				memberships: z.array(OutlineMembershipOutputSchema).optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	collectionsAddGroup: z.object({
		data: z
			.object({
				collectionGroupMemberships: z
					.array(OutlineCollectionGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
	}),
	collectionsRemoveGroup: z.object({
		success: z.boolean().optional(),
	}),
	collectionsGroupMemberships: z.object({
		data: z
			.object({
				groups: z.array(OutlineGroupOutputSchema).optional(),
				collectionGroupMemberships: z
					.array(OutlineCollectionGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	collectionsDelete: z.object({
		success: z.boolean().optional(),
	}),
	collectionsExport: z.object({
		data: z
			.object({
				fileOperation: OutlineFileOperationOutputSchema.optional(),
			})
			.optional(),
	}),
	collectionsExportAll: z.object({
		data: z
			.object({
				fileOperation: OutlineFileOperationOutputSchema.optional(),
			})
			.optional(),
	}),
	collectionsArchive: z.object({
		data: OutlineCollectionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsRestore: z.object({
		data: OutlineCollectionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	collectionsMove: z.object({
		success: z.boolean().optional(),
		data: z
			.object({
				index: z.string().optional(),
			})
			.optional(),
	}),
	collectionsImport: z.object({
		data: z
			.object({
				fileOperation: OutlineFileOperationOutputSchema.optional(),
			})
			.optional(),
	}),
	commentsCreate: z.object({
		data: OutlineCommentOutputSchema.optional(),
	}),
	commentsInfo: z.object({
		data: OutlineCommentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	commentsUpdate: z.object({
		data: OutlineCommentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	commentsDelete: z.object({
		success: z.boolean().optional(),
	}),
	commentsList: z.object({
		data: z.array(OutlineCommentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	commentsResolve: z.object({
		data: OutlineCommentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	commentsUnresolve: z.object({
		data: OutlineCommentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	commentsAddReaction: z.object({
		success: z.boolean().optional(),
	}),
	commentsRemoveReaction: z.object({
		success: z.boolean().optional(),
	}),
	dataAttributesInfo: z.object({
		data: OutlineDataAttributeOutputSchema.optional(),
	}),
	dataAttributesList: z.object({
		data: z.array(OutlineDataAttributeOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	dataAttributesCreate: z.object({
		data: OutlineDataAttributeOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	dataAttributesUpdate: z.object({
		data: OutlineDataAttributeOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	dataAttributesDelete: z.object({
		success: z.boolean().optional(),
	}),
	documentsInfo: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsInsights: z.object({
		data: z.array(OutlineDocumentInsightOutputSchema).optional(),
	}),
	documentsImport: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsExport: z.object({
		data: z.string().optional(),
	}),
	documentsList: z.object({
		data: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsDocuments: z.object({
		data: OutlineNavigationNodeOutputSchema.optional(),
	}),
	documentsDrafts: z.object({
		data: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsViewed: z.object({
		data: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsAnswerQuestion: z.object({
		documents: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		search: OutlineSearchResultOutputSchema.optional(),
	}),
	documentsSearchTitles: z.object({
		data: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsSearch: z.object({
		data: z
			.array(
				z.object({
					context: z.string().optional(),
					ranking: z.number().optional(),
					document: OutlineDocumentOutputSchema.optional(),
				}),
			)
			.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsCreate: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsUpdate: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsTemplatize: z.object({
		data: OutlineTemplateOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsUnpublish: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsMove: z.object({
		data: z
			.object({
				documents: z.array(OutlineDocumentOutputSchema).optional(),
				collections: z.array(OutlineCollectionOutputSchema).optional(),
			})
			.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsArchive: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsRestore: z.object({
		data: OutlineDocumentOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsDelete: z.object({
		success: z.boolean().optional(),
	}),
	documentsUsers: z.object({
		data: z.array(OutlineUserOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsMemberships: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				memberships: z.array(OutlineMembershipOutputSchema).optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsAddUser: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				memberships: z.array(OutlineMembershipOutputSchema).optional(),
			})
			.optional(),
	}),
	documentsRemoveUser: z.object({
		success: z.boolean().optional(),
	}),
	documentsArchived: z.object({
		data: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsDeleted: z.object({
		data: z.array(OutlineDocumentOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsDuplicate: z.object({
		data: z
			.object({
				documents: z.array(OutlineDocumentOutputSchema).optional(),
			})
			.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	documentsAddGroup: z.object({
		data: z
			.object({
				groupMemberships: z
					.array(OutlineCollectionGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
	}),
	documentsRemoveGroup: z.object({
		success: z.boolean().optional(),
	}),
	documentsGroupMemberships: z.object({
		data: z
			.object({
				groups: z.array(OutlineGroupOutputSchema).optional(),
				groupMemberships: z
					.array(OutlineCollectionGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	documentsEmptyTrash: z.object({
		success: z.boolean().optional(),
	}),
	eventsList: z.object({
		data: z.array(OutlineEventOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	fileOperationsInfo: z.object({
		data: OutlineFileOperationOutputSchema.optional(),
	}),
	fileOperationsDelete: z.object({
		success: z.boolean().optional(),
	}),
	fileOperationsList: z.object({
		data: z.array(OutlineFileOperationOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	groupMembershipsList: z.object({
		data: z
			.object({
				groupMemberships: z
					.array(OutlineGroupMembershipOutputSchema)
					.optional(),
				groups: z.array(OutlineGroupOutputSchema).optional(),
				documents: z.array(OutlineDocumentOutputSchema).optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	groupsInfo: z.object({
		data: OutlineGroupOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	groupsList: z.object({
		data: z
			.object({
				groups: z.array(OutlineGroupOutputSchema).optional(),
				groupMemberships: z
					.array(OutlineGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	groupsCreate: z.object({
		data: OutlineGroupOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	groupsUpdate: z.object({
		data: OutlineGroupOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	groupsDelete: z.object({
		success: z.boolean().optional(),
	}),
	groupsMemberships: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				groupMemberships: z
					.array(OutlineGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	groupsAddUser: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				groups: z.array(OutlineGroupOutputSchema).optional(),
				groupMemberships: z
					.array(OutlineGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
	}),
	groupsRemoveUser: z.object({
		data: z
			.object({
				groups: z.array(OutlineGroupOutputSchema).optional(),
			})
			.optional(),
	}),
	groupsUpdateUser: z.object({
		data: z
			.object({
				users: z.array(OutlineUserOutputSchema).optional(),
				groups: z.array(OutlineGroupOutputSchema).optional(),
				groupMemberships: z
					.array(OutlineGroupMembershipOutputSchema)
					.optional(),
			})
			.optional(),
	}),
	notificationsList: z.object({
		data: z.array(OutlineNotificationOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	notificationsUpdate: z.object({
		data: OutlineNotificationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	notificationsUpdateAll: z.object({
		success: z.boolean().optional(),
	}),
	oauthAuthenticationsList: z.object({
		data: z.array(OutlineOAuthAuthenticationOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	oauthAuthenticationsDelete: z.object({
		success: z.boolean().optional(),
	}),
	oauthClientsInfo: z.object({
		data: OutlineOAuthClientOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	oauthClientsList: z.object({
		data: z.array(OutlineOAuthClientOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	oauthClientsCreate: z.object({
		data: OutlineOAuthClientOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	oauthClientsUpdate: z.object({
		data: OutlineOAuthClientOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	oauthClientsRotateSecret: z.object({
		data: OutlineOAuthClientOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	oauthClientsDelete: z.object({
		success: z.boolean().optional(),
	}),
	pinsCreate: z.object({
		data: OutlinePinOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	pinsInfo: z.object({
		data: OutlinePinOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	pinsList: z.object({
		data: z.array(OutlinePinOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	pinsUpdate: z.object({
		data: OutlinePinOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	pinsDelete: z.object({
		success: z.boolean().optional(),
	}),
	reactionsList: z.object({
		data: z.array(OutlineReactionOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	revisionsInfo: z.object({
		data: OutlineRevisionDetailOutputSchema.optional(),
	}),
	revisionsList: z.object({
		data: z.array(OutlineRevisionOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	revisionsUpdate: z.object({
		data: OutlineRevisionOutputSchema.optional(),
	}),
	revisionsDelete: z.object({
		success: z.boolean().optional(),
	}),
	revisionsExport: z.object({
		data: z
			.object({
				fileOperation: OutlineFileOperationOutputSchema.optional(),
			})
			.optional(),
	}),
	sharesInfo: z.object({
		data: OutlineShareOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	sharesList: z.object({
		data: z.array(OutlineShareOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	sharesCreate: z.object({
		data: OutlineShareOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	sharesUpdate: z.object({
		data: OutlineShareOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	sharesRevoke: z.object({
		success: z.boolean().optional(),
	}),
	starsCreate: z.object({
		data: OutlineStarOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	starsList: z.object({
		data: z
			.object({
				stars: z.array(OutlineStarOutputSchema).optional(),
				documents: z.array(OutlineDocumentOutputSchema).optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	starsUpdate: z.object({
		data: OutlineStarOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	starsDelete: z.object({
		success: z.boolean().optional(),
	}),
	subscriptionsList: z.object({
		data: z.array(OutlineSubscriptionOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	subscriptionsInfo: z.object({
		data: OutlineSubscriptionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	subscriptionsCreate: z.object({
		data: OutlineSubscriptionOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	subscriptionsDelete: z.object({
		success: z.boolean().optional(),
	}),
	templatesCreate: z.object({
		data: OutlineTemplateOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	templatesList: z.object({
		data: z.array(OutlineTemplateOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	templatesInfo: z.object({
		data: OutlineTemplateOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	templatesUpdate: z.object({
		data: OutlineTemplateOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	templatesDelete: z.object({
		success: z.boolean().optional(),
	}),
	templatesRestore: z.object({
		data: OutlineTemplateOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	templatesDuplicate: z.object({
		data: OutlineTemplateOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	userMembershipsList: z.object({
		data: z
			.object({
				memberships: z.array(OutlineMembershipOutputSchema).optional(),
				documents: z.array(OutlineDocumentOutputSchema).optional(),
			})
			.optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	userMembershipsUpdate: z.object({
		data: OutlineMembershipOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	usersInvite: z.object({
		data: z
			.object({
				sent: z.array(OutlineInviteOutputSchema).optional(),
				users: z.array(OutlineUserOutputSchema).optional(),
			})
			.optional(),
	}),
	usersInfo: z.object({
		data: OutlineUserOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	usersList: z.object({
		data: z.array(OutlineUserOutputSchema).optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	usersUpdate: z.object({
		data: OutlineUserOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	usersUpdateRole: z.object({
		data: OutlineUserOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	usersSuspend: z.object({
		data: OutlineUserOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	usersActivate: z.object({
		data: OutlineUserOutputSchema.optional(),
		policies: z.array(OutlinePolicyOutputSchema).optional(),
	}),
	usersDelete: z.object({
		success: z.boolean().optional(),
	}),
	usersResendInvite: z.object({
		success: z.boolean().optional(),
	}),
	usersNotificationsSubscribe: z.object({
		data: OutlineUserOutputSchema.optional(),
	}),
	usersNotificationsUnsubscribe: z.object({
		data: OutlineUserOutputSchema.optional(),
	}),
	viewsList: z.object({
		data: z.array(OutlineViewOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	webhookSubscriptionsList: z.object({
		data: z.array(OutlineWebhookSubscriptionOutputSchema).optional(),
		pagination: OutlinePaginationOutputSchema.optional(),
	}),
	webhookSubscriptionsCreate: z.object({
		data: OutlineWebhookSubscriptionOutputSchema.optional(),
	}),
	webhookSubscriptionsUpdate: z.object({
		data: OutlineWebhookSubscriptionOutputSchema.optional(),
	}),
	webhookSubscriptionsDelete: z.object({
		success: z.boolean().optional(),
	}),
} as const;

export type OutlineEndpointInputs = {
	accessRequestsCreate: z.infer<
		typeof OutlineEndpointInputSchemas.accessRequestsCreate
	>;
	accessRequestsInfo: z.infer<
		typeof OutlineEndpointInputSchemas.accessRequestsInfo
	>;
	accessRequestsApprove: z.infer<
		typeof OutlineEndpointInputSchemas.accessRequestsApprove
	>;
	accessRequestsDismiss: z.infer<
		typeof OutlineEndpointInputSchemas.accessRequestsDismiss
	>;
	apiKeysCreate: z.infer<typeof OutlineEndpointInputSchemas.apiKeysCreate>;
	apiKeysList: z.infer<typeof OutlineEndpointInputSchemas.apiKeysList>;
	apiKeysDelete: z.infer<typeof OutlineEndpointInputSchemas.apiKeysDelete>;
	attachmentsCreate: z.infer<
		typeof OutlineEndpointInputSchemas.attachmentsCreate
	>;
	attachmentsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.attachmentsDelete
	>;
	attachmentsList: z.infer<typeof OutlineEndpointInputSchemas.attachmentsList>;
	attachmentsCreateFromUrl: z.infer<
		typeof OutlineEndpointInputSchemas.attachmentsCreateFromUrl
	>;
	authInfo: z.infer<typeof OutlineEndpointInputSchemas.authInfo>;
	authConfig: z.infer<typeof OutlineEndpointInputSchemas.authConfig>;
	authDelete: z.infer<typeof OutlineEndpointInputSchemas.authDelete>;
	collectionsInfo: z.infer<typeof OutlineEndpointInputSchemas.collectionsInfo>;
	collectionsDocuments: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsDocuments
	>;
	collectionsList: z.infer<typeof OutlineEndpointInputSchemas.collectionsList>;
	collectionsCreate: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsCreate
	>;
	collectionsDuplicate: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsDuplicate
	>;
	collectionsUpdate: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsUpdate
	>;
	collectionsAddUser: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsAddUser
	>;
	collectionsRemoveUser: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsRemoveUser
	>;
	collectionsMemberships: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsMemberships
	>;
	collectionsAddGroup: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsAddGroup
	>;
	collectionsRemoveGroup: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsRemoveGroup
	>;
	collectionsGroupMemberships: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsGroupMemberships
	>;
	collectionsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsDelete
	>;
	collectionsExport: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsExport
	>;
	collectionsExportAll: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsExportAll
	>;
	collectionsArchive: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsArchive
	>;
	collectionsRestore: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsRestore
	>;
	collectionsMove: z.infer<typeof OutlineEndpointInputSchemas.collectionsMove>;
	collectionsImport: z.infer<
		typeof OutlineEndpointInputSchemas.collectionsImport
	>;
	commentsCreate: z.infer<typeof OutlineEndpointInputSchemas.commentsCreate>;
	commentsInfo: z.infer<typeof OutlineEndpointInputSchemas.commentsInfo>;
	commentsUpdate: z.infer<typeof OutlineEndpointInputSchemas.commentsUpdate>;
	commentsDelete: z.infer<typeof OutlineEndpointInputSchemas.commentsDelete>;
	commentsList: z.infer<typeof OutlineEndpointInputSchemas.commentsList>;
	commentsResolve: z.infer<typeof OutlineEndpointInputSchemas.commentsResolve>;
	commentsUnresolve: z.infer<
		typeof OutlineEndpointInputSchemas.commentsUnresolve
	>;
	commentsAddReaction: z.infer<
		typeof OutlineEndpointInputSchemas.commentsAddReaction
	>;
	commentsRemoveReaction: z.infer<
		typeof OutlineEndpointInputSchemas.commentsRemoveReaction
	>;
	dataAttributesInfo: z.infer<
		typeof OutlineEndpointInputSchemas.dataAttributesInfo
	>;
	dataAttributesList: z.infer<
		typeof OutlineEndpointInputSchemas.dataAttributesList
	>;
	dataAttributesCreate: z.infer<
		typeof OutlineEndpointInputSchemas.dataAttributesCreate
	>;
	dataAttributesUpdate: z.infer<
		typeof OutlineEndpointInputSchemas.dataAttributesUpdate
	>;
	dataAttributesDelete: z.infer<
		typeof OutlineEndpointInputSchemas.dataAttributesDelete
	>;
	documentsInfo: z.infer<typeof OutlineEndpointInputSchemas.documentsInfo>;
	documentsInsights: z.infer<
		typeof OutlineEndpointInputSchemas.documentsInsights
	>;
	documentsImport: z.infer<typeof OutlineEndpointInputSchemas.documentsImport>;
	documentsExport: z.infer<typeof OutlineEndpointInputSchemas.documentsExport>;
	documentsList: z.infer<typeof OutlineEndpointInputSchemas.documentsList>;
	documentsDocuments: z.infer<
		typeof OutlineEndpointInputSchemas.documentsDocuments
	>;
	documentsDrafts: z.infer<typeof OutlineEndpointInputSchemas.documentsDrafts>;
	documentsViewed: z.infer<typeof OutlineEndpointInputSchemas.documentsViewed>;
	documentsAnswerQuestion: z.infer<
		typeof OutlineEndpointInputSchemas.documentsAnswerQuestion
	>;
	documentsSearchTitles: z.infer<
		typeof OutlineEndpointInputSchemas.documentsSearchTitles
	>;
	documentsSearch: z.infer<typeof OutlineEndpointInputSchemas.documentsSearch>;
	documentsCreate: z.infer<typeof OutlineEndpointInputSchemas.documentsCreate>;
	documentsUpdate: z.infer<typeof OutlineEndpointInputSchemas.documentsUpdate>;
	documentsTemplatize: z.infer<
		typeof OutlineEndpointInputSchemas.documentsTemplatize
	>;
	documentsUnpublish: z.infer<
		typeof OutlineEndpointInputSchemas.documentsUnpublish
	>;
	documentsMove: z.infer<typeof OutlineEndpointInputSchemas.documentsMove>;
	documentsArchive: z.infer<
		typeof OutlineEndpointInputSchemas.documentsArchive
	>;
	documentsRestore: z.infer<
		typeof OutlineEndpointInputSchemas.documentsRestore
	>;
	documentsDelete: z.infer<typeof OutlineEndpointInputSchemas.documentsDelete>;
	documentsUsers: z.infer<typeof OutlineEndpointInputSchemas.documentsUsers>;
	documentsMemberships: z.infer<
		typeof OutlineEndpointInputSchemas.documentsMemberships
	>;
	documentsAddUser: z.infer<
		typeof OutlineEndpointInputSchemas.documentsAddUser
	>;
	documentsRemoveUser: z.infer<
		typeof OutlineEndpointInputSchemas.documentsRemoveUser
	>;
	documentsArchived: z.infer<
		typeof OutlineEndpointInputSchemas.documentsArchived
	>;
	documentsDeleted: z.infer<
		typeof OutlineEndpointInputSchemas.documentsDeleted
	>;
	documentsDuplicate: z.infer<
		typeof OutlineEndpointInputSchemas.documentsDuplicate
	>;
	documentsAddGroup: z.infer<
		typeof OutlineEndpointInputSchemas.documentsAddGroup
	>;
	documentsRemoveGroup: z.infer<
		typeof OutlineEndpointInputSchemas.documentsRemoveGroup
	>;
	documentsGroupMemberships: z.infer<
		typeof OutlineEndpointInputSchemas.documentsGroupMemberships
	>;
	documentsEmptyTrash: z.infer<
		typeof OutlineEndpointInputSchemas.documentsEmptyTrash
	>;
	eventsList: z.infer<typeof OutlineEndpointInputSchemas.eventsList>;
	fileOperationsInfo: z.infer<
		typeof OutlineEndpointInputSchemas.fileOperationsInfo
	>;
	fileOperationsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.fileOperationsDelete
	>;
	fileOperationsList: z.infer<
		typeof OutlineEndpointInputSchemas.fileOperationsList
	>;
	groupMembershipsList: z.infer<
		typeof OutlineEndpointInputSchemas.groupMembershipsList
	>;
	groupsInfo: z.infer<typeof OutlineEndpointInputSchemas.groupsInfo>;
	groupsList: z.infer<typeof OutlineEndpointInputSchemas.groupsList>;
	groupsCreate: z.infer<typeof OutlineEndpointInputSchemas.groupsCreate>;
	groupsUpdate: z.infer<typeof OutlineEndpointInputSchemas.groupsUpdate>;
	groupsDelete: z.infer<typeof OutlineEndpointInputSchemas.groupsDelete>;
	groupsMemberships: z.infer<
		typeof OutlineEndpointInputSchemas.groupsMemberships
	>;
	groupsAddUser: z.infer<typeof OutlineEndpointInputSchemas.groupsAddUser>;
	groupsRemoveUser: z.infer<
		typeof OutlineEndpointInputSchemas.groupsRemoveUser
	>;
	groupsUpdateUser: z.infer<
		typeof OutlineEndpointInputSchemas.groupsUpdateUser
	>;
	notificationsList: z.infer<
		typeof OutlineEndpointInputSchemas.notificationsList
	>;
	notificationsUpdate: z.infer<
		typeof OutlineEndpointInputSchemas.notificationsUpdate
	>;
	notificationsUpdateAll: z.infer<
		typeof OutlineEndpointInputSchemas.notificationsUpdateAll
	>;
	oauthAuthenticationsList: z.infer<
		typeof OutlineEndpointInputSchemas.oauthAuthenticationsList
	>;
	oauthAuthenticationsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.oauthAuthenticationsDelete
	>;
	oauthClientsInfo: z.infer<
		typeof OutlineEndpointInputSchemas.oauthClientsInfo
	>;
	oauthClientsList: z.infer<
		typeof OutlineEndpointInputSchemas.oauthClientsList
	>;
	oauthClientsCreate: z.infer<
		typeof OutlineEndpointInputSchemas.oauthClientsCreate
	>;
	oauthClientsUpdate: z.infer<
		typeof OutlineEndpointInputSchemas.oauthClientsUpdate
	>;
	oauthClientsRotateSecret: z.infer<
		typeof OutlineEndpointInputSchemas.oauthClientsRotateSecret
	>;
	oauthClientsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.oauthClientsDelete
	>;
	pinsCreate: z.infer<typeof OutlineEndpointInputSchemas.pinsCreate>;
	pinsInfo: z.infer<typeof OutlineEndpointInputSchemas.pinsInfo>;
	pinsList: z.infer<typeof OutlineEndpointInputSchemas.pinsList>;
	pinsUpdate: z.infer<typeof OutlineEndpointInputSchemas.pinsUpdate>;
	pinsDelete: z.infer<typeof OutlineEndpointInputSchemas.pinsDelete>;
	reactionsList: z.infer<typeof OutlineEndpointInputSchemas.reactionsList>;
	revisionsInfo: z.infer<typeof OutlineEndpointInputSchemas.revisionsInfo>;
	revisionsList: z.infer<typeof OutlineEndpointInputSchemas.revisionsList>;
	revisionsUpdate: z.infer<typeof OutlineEndpointInputSchemas.revisionsUpdate>;
	revisionsDelete: z.infer<typeof OutlineEndpointInputSchemas.revisionsDelete>;
	revisionsExport: z.infer<typeof OutlineEndpointInputSchemas.revisionsExport>;
	sharesInfo: z.infer<typeof OutlineEndpointInputSchemas.sharesInfo>;
	sharesList: z.infer<typeof OutlineEndpointInputSchemas.sharesList>;
	sharesCreate: z.infer<typeof OutlineEndpointInputSchemas.sharesCreate>;
	sharesUpdate: z.infer<typeof OutlineEndpointInputSchemas.sharesUpdate>;
	sharesRevoke: z.infer<typeof OutlineEndpointInputSchemas.sharesRevoke>;
	starsCreate: z.infer<typeof OutlineEndpointInputSchemas.starsCreate>;
	starsList: z.infer<typeof OutlineEndpointInputSchemas.starsList>;
	starsUpdate: z.infer<typeof OutlineEndpointInputSchemas.starsUpdate>;
	starsDelete: z.infer<typeof OutlineEndpointInputSchemas.starsDelete>;
	subscriptionsList: z.infer<
		typeof OutlineEndpointInputSchemas.subscriptionsList
	>;
	subscriptionsInfo: z.infer<
		typeof OutlineEndpointInputSchemas.subscriptionsInfo
	>;
	subscriptionsCreate: z.infer<
		typeof OutlineEndpointInputSchemas.subscriptionsCreate
	>;
	subscriptionsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.subscriptionsDelete
	>;
	templatesCreate: z.infer<typeof OutlineEndpointInputSchemas.templatesCreate>;
	templatesList: z.infer<typeof OutlineEndpointInputSchemas.templatesList>;
	templatesInfo: z.infer<typeof OutlineEndpointInputSchemas.templatesInfo>;
	templatesUpdate: z.infer<typeof OutlineEndpointInputSchemas.templatesUpdate>;
	templatesDelete: z.infer<typeof OutlineEndpointInputSchemas.templatesDelete>;
	templatesRestore: z.infer<
		typeof OutlineEndpointInputSchemas.templatesRestore
	>;
	templatesDuplicate: z.infer<
		typeof OutlineEndpointInputSchemas.templatesDuplicate
	>;
	userMembershipsList: z.infer<
		typeof OutlineEndpointInputSchemas.userMembershipsList
	>;
	userMembershipsUpdate: z.infer<
		typeof OutlineEndpointInputSchemas.userMembershipsUpdate
	>;
	usersInvite: z.infer<typeof OutlineEndpointInputSchemas.usersInvite>;
	usersInfo: z.infer<typeof OutlineEndpointInputSchemas.usersInfo>;
	usersList: z.infer<typeof OutlineEndpointInputSchemas.usersList>;
	usersUpdate: z.infer<typeof OutlineEndpointInputSchemas.usersUpdate>;
	usersUpdateRole: z.infer<typeof OutlineEndpointInputSchemas.usersUpdateRole>;
	usersSuspend: z.infer<typeof OutlineEndpointInputSchemas.usersSuspend>;
	usersActivate: z.infer<typeof OutlineEndpointInputSchemas.usersActivate>;
	usersDelete: z.infer<typeof OutlineEndpointInputSchemas.usersDelete>;
	usersResendInvite: z.infer<
		typeof OutlineEndpointInputSchemas.usersResendInvite
	>;
	usersNotificationsSubscribe: z.infer<
		typeof OutlineEndpointInputSchemas.usersNotificationsSubscribe
	>;
	usersNotificationsUnsubscribe: z.infer<
		typeof OutlineEndpointInputSchemas.usersNotificationsUnsubscribe
	>;
	viewsList: z.infer<typeof OutlineEndpointInputSchemas.viewsList>;
	webhookSubscriptionsList: z.infer<
		typeof OutlineEndpointInputSchemas.webhookSubscriptionsList
	>;
	webhookSubscriptionsCreate: z.infer<
		typeof OutlineEndpointInputSchemas.webhookSubscriptionsCreate
	>;
	webhookSubscriptionsUpdate: z.infer<
		typeof OutlineEndpointInputSchemas.webhookSubscriptionsUpdate
	>;
	webhookSubscriptionsDelete: z.infer<
		typeof OutlineEndpointInputSchemas.webhookSubscriptionsDelete
	>;
};

export type OutlineEndpointOutputs = {
	accessRequestsCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.accessRequestsCreate
	>;
	accessRequestsInfo: z.infer<
		typeof OutlineEndpointOutputSchemas.accessRequestsInfo
	>;
	accessRequestsApprove: z.infer<
		typeof OutlineEndpointOutputSchemas.accessRequestsApprove
	>;
	accessRequestsDismiss: z.infer<
		typeof OutlineEndpointOutputSchemas.accessRequestsDismiss
	>;
	apiKeysCreate: z.infer<typeof OutlineEndpointOutputSchemas.apiKeysCreate>;
	apiKeysList: z.infer<typeof OutlineEndpointOutputSchemas.apiKeysList>;
	apiKeysDelete: z.infer<typeof OutlineEndpointOutputSchemas.apiKeysDelete>;
	attachmentsCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.attachmentsCreate
	>;
	attachmentsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.attachmentsDelete
	>;
	attachmentsList: z.infer<typeof OutlineEndpointOutputSchemas.attachmentsList>;
	attachmentsCreateFromUrl: z.infer<
		typeof OutlineEndpointOutputSchemas.attachmentsCreateFromUrl
	>;
	authInfo: z.infer<typeof OutlineEndpointOutputSchemas.authInfo>;
	authConfig: z.infer<typeof OutlineEndpointOutputSchemas.authConfig>;
	authDelete: z.infer<typeof OutlineEndpointOutputSchemas.authDelete>;
	collectionsInfo: z.infer<typeof OutlineEndpointOutputSchemas.collectionsInfo>;
	collectionsDocuments: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsDocuments
	>;
	collectionsList: z.infer<typeof OutlineEndpointOutputSchemas.collectionsList>;
	collectionsCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsCreate
	>;
	collectionsDuplicate: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsDuplicate
	>;
	collectionsUpdate: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsUpdate
	>;
	collectionsAddUser: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsAddUser
	>;
	collectionsRemoveUser: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsRemoveUser
	>;
	collectionsMemberships: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsMemberships
	>;
	collectionsAddGroup: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsAddGroup
	>;
	collectionsRemoveGroup: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsRemoveGroup
	>;
	collectionsGroupMemberships: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsGroupMemberships
	>;
	collectionsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsDelete
	>;
	collectionsExport: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsExport
	>;
	collectionsExportAll: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsExportAll
	>;
	collectionsArchive: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsArchive
	>;
	collectionsRestore: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsRestore
	>;
	collectionsMove: z.infer<typeof OutlineEndpointOutputSchemas.collectionsMove>;
	collectionsImport: z.infer<
		typeof OutlineEndpointOutputSchemas.collectionsImport
	>;
	commentsCreate: z.infer<typeof OutlineEndpointOutputSchemas.commentsCreate>;
	commentsInfo: z.infer<typeof OutlineEndpointOutputSchemas.commentsInfo>;
	commentsUpdate: z.infer<typeof OutlineEndpointOutputSchemas.commentsUpdate>;
	commentsDelete: z.infer<typeof OutlineEndpointOutputSchemas.commentsDelete>;
	commentsList: z.infer<typeof OutlineEndpointOutputSchemas.commentsList>;
	commentsResolve: z.infer<typeof OutlineEndpointOutputSchemas.commentsResolve>;
	commentsUnresolve: z.infer<
		typeof OutlineEndpointOutputSchemas.commentsUnresolve
	>;
	commentsAddReaction: z.infer<
		typeof OutlineEndpointOutputSchemas.commentsAddReaction
	>;
	commentsRemoveReaction: z.infer<
		typeof OutlineEndpointOutputSchemas.commentsRemoveReaction
	>;
	dataAttributesInfo: z.infer<
		typeof OutlineEndpointOutputSchemas.dataAttributesInfo
	>;
	dataAttributesList: z.infer<
		typeof OutlineEndpointOutputSchemas.dataAttributesList
	>;
	dataAttributesCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.dataAttributesCreate
	>;
	dataAttributesUpdate: z.infer<
		typeof OutlineEndpointOutputSchemas.dataAttributesUpdate
	>;
	dataAttributesDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.dataAttributesDelete
	>;
	documentsInfo: z.infer<typeof OutlineEndpointOutputSchemas.documentsInfo>;
	documentsInsights: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsInsights
	>;
	documentsImport: z.infer<typeof OutlineEndpointOutputSchemas.documentsImport>;
	documentsExport: z.infer<typeof OutlineEndpointOutputSchemas.documentsExport>;
	documentsList: z.infer<typeof OutlineEndpointOutputSchemas.documentsList>;
	documentsDocuments: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsDocuments
	>;
	documentsDrafts: z.infer<typeof OutlineEndpointOutputSchemas.documentsDrafts>;
	documentsViewed: z.infer<typeof OutlineEndpointOutputSchemas.documentsViewed>;
	documentsAnswerQuestion: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsAnswerQuestion
	>;
	documentsSearchTitles: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsSearchTitles
	>;
	documentsSearch: z.infer<typeof OutlineEndpointOutputSchemas.documentsSearch>;
	documentsCreate: z.infer<typeof OutlineEndpointOutputSchemas.documentsCreate>;
	documentsUpdate: z.infer<typeof OutlineEndpointOutputSchemas.documentsUpdate>;
	documentsTemplatize: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsTemplatize
	>;
	documentsUnpublish: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsUnpublish
	>;
	documentsMove: z.infer<typeof OutlineEndpointOutputSchemas.documentsMove>;
	documentsArchive: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsArchive
	>;
	documentsRestore: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsRestore
	>;
	documentsDelete: z.infer<typeof OutlineEndpointOutputSchemas.documentsDelete>;
	documentsUsers: z.infer<typeof OutlineEndpointOutputSchemas.documentsUsers>;
	documentsMemberships: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsMemberships
	>;
	documentsAddUser: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsAddUser
	>;
	documentsRemoveUser: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsRemoveUser
	>;
	documentsArchived: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsArchived
	>;
	documentsDeleted: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsDeleted
	>;
	documentsDuplicate: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsDuplicate
	>;
	documentsAddGroup: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsAddGroup
	>;
	documentsRemoveGroup: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsRemoveGroup
	>;
	documentsGroupMemberships: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsGroupMemberships
	>;
	documentsEmptyTrash: z.infer<
		typeof OutlineEndpointOutputSchemas.documentsEmptyTrash
	>;
	eventsList: z.infer<typeof OutlineEndpointOutputSchemas.eventsList>;
	fileOperationsInfo: z.infer<
		typeof OutlineEndpointOutputSchemas.fileOperationsInfo
	>;
	fileOperationsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.fileOperationsDelete
	>;
	fileOperationsList: z.infer<
		typeof OutlineEndpointOutputSchemas.fileOperationsList
	>;
	groupMembershipsList: z.infer<
		typeof OutlineEndpointOutputSchemas.groupMembershipsList
	>;
	groupsInfo: z.infer<typeof OutlineEndpointOutputSchemas.groupsInfo>;
	groupsList: z.infer<typeof OutlineEndpointOutputSchemas.groupsList>;
	groupsCreate: z.infer<typeof OutlineEndpointOutputSchemas.groupsCreate>;
	groupsUpdate: z.infer<typeof OutlineEndpointOutputSchemas.groupsUpdate>;
	groupsDelete: z.infer<typeof OutlineEndpointOutputSchemas.groupsDelete>;
	groupsMemberships: z.infer<
		typeof OutlineEndpointOutputSchemas.groupsMemberships
	>;
	groupsAddUser: z.infer<typeof OutlineEndpointOutputSchemas.groupsAddUser>;
	groupsRemoveUser: z.infer<
		typeof OutlineEndpointOutputSchemas.groupsRemoveUser
	>;
	groupsUpdateUser: z.infer<
		typeof OutlineEndpointOutputSchemas.groupsUpdateUser
	>;
	notificationsList: z.infer<
		typeof OutlineEndpointOutputSchemas.notificationsList
	>;
	notificationsUpdate: z.infer<
		typeof OutlineEndpointOutputSchemas.notificationsUpdate
	>;
	notificationsUpdateAll: z.infer<
		typeof OutlineEndpointOutputSchemas.notificationsUpdateAll
	>;
	oauthAuthenticationsList: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthAuthenticationsList
	>;
	oauthAuthenticationsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthAuthenticationsDelete
	>;
	oauthClientsInfo: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthClientsInfo
	>;
	oauthClientsList: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthClientsList
	>;
	oauthClientsCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthClientsCreate
	>;
	oauthClientsUpdate: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthClientsUpdate
	>;
	oauthClientsRotateSecret: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthClientsRotateSecret
	>;
	oauthClientsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.oauthClientsDelete
	>;
	pinsCreate: z.infer<typeof OutlineEndpointOutputSchemas.pinsCreate>;
	pinsInfo: z.infer<typeof OutlineEndpointOutputSchemas.pinsInfo>;
	pinsList: z.infer<typeof OutlineEndpointOutputSchemas.pinsList>;
	pinsUpdate: z.infer<typeof OutlineEndpointOutputSchemas.pinsUpdate>;
	pinsDelete: z.infer<typeof OutlineEndpointOutputSchemas.pinsDelete>;
	reactionsList: z.infer<typeof OutlineEndpointOutputSchemas.reactionsList>;
	revisionsInfo: z.infer<typeof OutlineEndpointOutputSchemas.revisionsInfo>;
	revisionsList: z.infer<typeof OutlineEndpointOutputSchemas.revisionsList>;
	revisionsUpdate: z.infer<typeof OutlineEndpointOutputSchemas.revisionsUpdate>;
	revisionsDelete: z.infer<typeof OutlineEndpointOutputSchemas.revisionsDelete>;
	revisionsExport: z.infer<typeof OutlineEndpointOutputSchemas.revisionsExport>;
	sharesInfo: z.infer<typeof OutlineEndpointOutputSchemas.sharesInfo>;
	sharesList: z.infer<typeof OutlineEndpointOutputSchemas.sharesList>;
	sharesCreate: z.infer<typeof OutlineEndpointOutputSchemas.sharesCreate>;
	sharesUpdate: z.infer<typeof OutlineEndpointOutputSchemas.sharesUpdate>;
	sharesRevoke: z.infer<typeof OutlineEndpointOutputSchemas.sharesRevoke>;
	starsCreate: z.infer<typeof OutlineEndpointOutputSchemas.starsCreate>;
	starsList: z.infer<typeof OutlineEndpointOutputSchemas.starsList>;
	starsUpdate: z.infer<typeof OutlineEndpointOutputSchemas.starsUpdate>;
	starsDelete: z.infer<typeof OutlineEndpointOutputSchemas.starsDelete>;
	subscriptionsList: z.infer<
		typeof OutlineEndpointOutputSchemas.subscriptionsList
	>;
	subscriptionsInfo: z.infer<
		typeof OutlineEndpointOutputSchemas.subscriptionsInfo
	>;
	subscriptionsCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.subscriptionsCreate
	>;
	subscriptionsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.subscriptionsDelete
	>;
	templatesCreate: z.infer<typeof OutlineEndpointOutputSchemas.templatesCreate>;
	templatesList: z.infer<typeof OutlineEndpointOutputSchemas.templatesList>;
	templatesInfo: z.infer<typeof OutlineEndpointOutputSchemas.templatesInfo>;
	templatesUpdate: z.infer<typeof OutlineEndpointOutputSchemas.templatesUpdate>;
	templatesDelete: z.infer<typeof OutlineEndpointOutputSchemas.templatesDelete>;
	templatesRestore: z.infer<
		typeof OutlineEndpointOutputSchemas.templatesRestore
	>;
	templatesDuplicate: z.infer<
		typeof OutlineEndpointOutputSchemas.templatesDuplicate
	>;
	userMembershipsList: z.infer<
		typeof OutlineEndpointOutputSchemas.userMembershipsList
	>;
	userMembershipsUpdate: z.infer<
		typeof OutlineEndpointOutputSchemas.userMembershipsUpdate
	>;
	usersInvite: z.infer<typeof OutlineEndpointOutputSchemas.usersInvite>;
	usersInfo: z.infer<typeof OutlineEndpointOutputSchemas.usersInfo>;
	usersList: z.infer<typeof OutlineEndpointOutputSchemas.usersList>;
	usersUpdate: z.infer<typeof OutlineEndpointOutputSchemas.usersUpdate>;
	usersUpdateRole: z.infer<typeof OutlineEndpointOutputSchemas.usersUpdateRole>;
	usersSuspend: z.infer<typeof OutlineEndpointOutputSchemas.usersSuspend>;
	usersActivate: z.infer<typeof OutlineEndpointOutputSchemas.usersActivate>;
	usersDelete: z.infer<typeof OutlineEndpointOutputSchemas.usersDelete>;
	usersResendInvite: z.infer<
		typeof OutlineEndpointOutputSchemas.usersResendInvite
	>;
	usersNotificationsSubscribe: z.infer<
		typeof OutlineEndpointOutputSchemas.usersNotificationsSubscribe
	>;
	usersNotificationsUnsubscribe: z.infer<
		typeof OutlineEndpointOutputSchemas.usersNotificationsUnsubscribe
	>;
	viewsList: z.infer<typeof OutlineEndpointOutputSchemas.viewsList>;
	webhookSubscriptionsList: z.infer<
		typeof OutlineEndpointOutputSchemas.webhookSubscriptionsList
	>;
	webhookSubscriptionsCreate: z.infer<
		typeof OutlineEndpointOutputSchemas.webhookSubscriptionsCreate
	>;
	webhookSubscriptionsUpdate: z.infer<
		typeof OutlineEndpointOutputSchemas.webhookSubscriptionsUpdate
	>;
	webhookSubscriptionsDelete: z.infer<
		typeof OutlineEndpointOutputSchemas.webhookSubscriptionsDelete
	>;
};
