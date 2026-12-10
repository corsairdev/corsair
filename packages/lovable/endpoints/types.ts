import { z } from 'zod';

/**
 * Lovable adds enum values without a version bump and tells clients to keep
 * unknown ones. Outputs use a string for those fields. Inputs stay on the
 * values the current spec accepts.
 * https://api.lovable.dev/v1/openapi.yaml?view=rest
 */

const visibilityInput = z.enum([
	'restricted',
	'workspace_edit',
	'workspace_view',
]);
const audienceInput = z.enum(['public', 'workspace', 'custom']);

const paginationSchema = z
	.object({
		next_cursor: z.string().nullable(),
		has_more: z.boolean(),
	})
	.loose();

const nullableString = z.string().nullable();

function page<T extends z.ZodType>(item: T) {
	return z
		.object({
			data: z.array(item),
			pagination: paginationSchema,
		})
		.loose();
}

/** 1 to 100 Unicode code points, with at least one non-space character. */
export function isProjectName(value: string): boolean {
	const points = Array.from(value);
	return (
		points.length >= 1 &&
		points.length <= 100 &&
		points.some((point) => point.trim() !== '')
	);
}

/** Exact HTTPS origin. No port, path, query, fragment, or uppercase host. */
export function isHttpsOrigin(value: string): boolean {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return false;
	}
	return (
		url.protocol === 'https:' &&
		url.username === '' &&
		url.password === '' &&
		url.port === '' &&
		url.pathname === '/' &&
		url.search === '' &&
		url.hash === '' &&
		url.origin === value
	);
}

const audienceTargetSchema = z
	.object({
		type: z.literal('group'),
		id: z.string().min(1),
	})
	.strict();

function rejectTargetsOutsideCustom(
	value: { audience?: string; audience_targets?: unknown[] },
	ctx: z.RefinementCtx,
) {
	if (
		value.audience_targets &&
		value.audience !== undefined &&
		value.audience !== 'custom'
	) {
		ctx.addIssue({
			code: 'custom',
			path: ['audience_targets'],
			message: 'audience_targets is only allowed when audience is custom',
		});
	}
}

const limitSchema = z
	.number()
	.int()
	.min(1)
	.max(100)
	.optional()
	.describe('Page size from 1 to 100. Lovable defaults to 50.');

const cursorSchema = z
	.string()
	.min(1)
	.optional()
	.describe('pagination.next_cursor from the previous page.');

const projectSummarySchema = z
	.object({
		id: z.string(),
		workspace_id: z.string(),
		owner_id: nullableString,
		name: nullableString,
		description: nullableString,
		visibility: nullableString,
		folder_id: nullableString,
		latest_screenshot_url: nullableString,
		is_published: z.boolean(),
		publish_audience: nullableString,
		created_at: nullableString,
		last_edited_at: nullableString,
	})
	.loose();

const projectSchema = projectSummarySchema
	.safeExtend({
		latest_commit_sha: nullableString,
		is_remix: z.boolean(),
		preview_url: nullableString,
		publish_audience_targets: z.array(
			z
				.object({
					type: z.enum(['group', 'user']),
					id: z.string(),
				})
				.loose(),
		),
	})
	.loose();

const workspaceSummarySchema = z
	.object({
		id: z.string(),
		name: z.string(),
		description: nullableString,
		image_url: nullableString,
		plan: z.string(),
		num_projects: z.number().int(),
		created_at: z.string(),
		updated_at: z.string(),
	})
	.loose();

const workspaceSchema = workspaceSummarySchema
	.safeExtend({
		default_project_visibility: nullableString,
		publishing_policy: nullableString,
		enforce_sso: z.boolean(),
		enable_pii: z.boolean(),
		num_seats: z.number().int().nullable(),
		default_monthly_member_credit_limit: z.number().nullable(),
		billing_period_starts_at: nullableString,
		billing_period_ends_at: nullableString,
	})
	.loose();

const deploymentSchema = z
	.object({
		id: z.string(),
		status: z.string(),
		url: nullableString,
		error_message: nullableString,
		error_class: nullableString,
	})
	.loose();

const publishSettingsSchema = z
	.object({
		audience: z.string(),
		audience_targets: z.array(
			z
				.object({
					type: z.enum(['group', 'user']),
					id: z.string(),
				})
				.loose(),
		),
	})
	.loose();

const collaboratorSchema = z
	.object({
		user_id: z.string(),
		name: nullableString,
		email: nullableString,
		access_level: z.enum(['owner', 'admin', 'write', 'read', 'none']),
		is_workspace_member: z.boolean(),
		is_internal: z.boolean(),
		invited_at: nullableString,
		accepted_at: nullableString,
		invited_by_user_id: nullableString,
		last_accessed_at: nullableString,
	})
	.loose();

const tokenSchema = z
	.object({
		type: z.string(),
		scopes: z.array(z.string()),
		owner: z
			.object({
				type: z.string(),
				id: z.string(),
				email: nullableString,
				name: nullableString,
			})
			.loose(),
	})
	.loose();

const ProjectsListInputSchema = z
	.object({
		workspace_id: z
			.array(z.string().min(1))
			.min(1)
			.max(10)
			.describe('Up to 10 workspace ids. Repeat selects several workspaces.'),
		visibility: z.array(visibilityInput).min(1).optional(),
		is_published: z.boolean().optional(),
		publish_audience: z.array(audienceInput).min(1).optional(),
		folder_id: z.array(z.string().min(1)).min(1).optional(),
		is_in_folder: z.boolean().optional(),
		query: z.string().max(1000).optional(),
		limit: limitSchema,
		cursor: cursorSchema,
	})
	.strict()
	.superRefine((value, ctx) => {
		if (value.is_in_folder === false && value.folder_id) {
			ctx.addIssue({
				code: 'custom',
				path: ['is_in_folder'],
				message: 'is_in_folder cannot be false when folder_id is set',
			});
		}
		if (value.publish_audience && value.is_published === false) {
			ctx.addIssue({
				code: 'custom',
				path: ['publish_audience'],
				message: 'publish_audience requires is_published to be true or omitted',
			});
		}
	});

const ProjectIdInputSchema = z
	.object({
		project_id: z.string().min(1),
	})
	.strict();

const ProjectsUpdateInputSchema = z
	.object({
		project_id: z.string().min(1),
		name: z
			.string()
			.refine(isProjectName, {
				message:
					'Name must be 1 to 100 characters and include a non-space character',
			})
			.optional()
			.describe(
				'Display name. Lovable also rejects links, domains, and characters outside its allowlist.',
			),
		visibility: visibilityInput.optional(),
	})
	.strict();

const ProjectsEmbedInputSchema = z
	.object({
		project_id: z.string().min(1),
		parent_origin: z.string().refine(isHttpsOrigin, {
			message:
				'parent_origin must be an https origin with a lowercase host and no port, path, query, or fragment',
		}),
	})
	.strict();

const ProjectsCollaboratorsInputSchema = z
	.object({
		project_id: z.string().min(1),
		limit: limitSchema,
		cursor: cursorSchema,
	})
	.strict();

const DeploymentsPublishInputSchema = ProjectIdInputSchema.safeExtend({
	audience: audienceInput
		.optional()
		.describe(
			'Who can open the published app. Omit to keep the current audience.',
		),
	audience_targets: z.array(audienceTargetSchema).max(100).optional(),
	name: z.string().min(1).optional(),
})
	.strict()
	.superRefine(rejectTargetsOutsideCustom);

const DeploymentsGetInputSchema = z
	.object({
		project_id: z.string().min(1),
		deployment_id: z.string().min(1),
	})
	.strict();

const DeploymentsUpdateInputSchema = z
	.object({
		project_id: z.string().min(1),
		audience: audienceInput.optional(),
		audience_targets: z.array(audienceTargetSchema).max(100).optional(),
	})
	.strict()
	.superRefine(rejectTargetsOutsideCustom);

const WorkspacesListInputSchema = z
	.object({
		limit: limitSchema,
		cursor: cursorSchema,
	})
	.strict();

const WorkspacesGetInputSchema = z
	.object({
		workspace_id: z.string().min(1),
	})
	.strict();

const IdentityGetInputSchema = z.object({}).strict();

const DeletedSchema = z.object({ deleted: z.literal(true) }).loose();
const UnpublishedSchema = z.object({ unpublished: z.literal(true) }).loose();

const EmbedSchema = z
	.object({
		embed_url: z.string(),
		expires_at: z.string(),
	})
	.loose();

export type ProjectsListInput = z.input<typeof ProjectsListInputSchema>;
export type ProjectsGetInput = z.input<typeof ProjectIdInputSchema>;
export type ProjectsUpdateInput = z.input<typeof ProjectsUpdateInputSchema>;
export type ProjectsDeleteInput = z.input<typeof ProjectIdInputSchema>;
export type ProjectsCreateEmbedUrlInput = z.input<
	typeof ProjectsEmbedInputSchema
>;
export type ProjectsListCollaboratorsInput = z.input<
	typeof ProjectsCollaboratorsInputSchema
>;
export type DeploymentsPublishInput = z.input<
	typeof DeploymentsPublishInputSchema
>;
export type DeploymentsGetInput = z.input<typeof DeploymentsGetInputSchema>;
export type DeploymentsUpdateInput = z.input<
	typeof DeploymentsUpdateInputSchema
>;
export type DeploymentsUnpublishInput = z.input<typeof ProjectIdInputSchema>;
export type WorkspacesListInput = z.input<typeof WorkspacesListInputSchema>;
export type WorkspacesGetInput = z.input<typeof WorkspacesGetInputSchema>;
export type IdentityGetInput = z.input<typeof IdentityGetInputSchema>;

export type ProjectsListResponse = z.infer<
	ReturnType<typeof page<typeof projectSummarySchema>>
>;
export type ProjectsGetResponse = z.infer<typeof projectSchema>;
export type ProjectsUpdateResponse = z.infer<typeof projectSchema>;
export type ProjectsDeleteResponse = z.infer<typeof DeletedSchema>;
export type ProjectsCreateEmbedUrlResponse = z.infer<typeof EmbedSchema>;
export type ProjectsListCollaboratorsResponse = z.infer<
	ReturnType<typeof page<typeof collaboratorSchema>>
>;
export type DeploymentsPublishResponse = z.infer<typeof deploymentSchema>;
export type DeploymentsGetResponse = z.infer<typeof deploymentSchema>;
export type DeploymentsUpdateResponse = z.infer<typeof publishSettingsSchema>;
export type DeploymentsUnpublishResponse = z.infer<typeof UnpublishedSchema>;
export type WorkspacesListResponse = z.infer<
	ReturnType<typeof page<typeof workspaceSummarySchema>>
>;
export type WorkspacesGetResponse = z.infer<typeof workspaceSchema>;
export type IdentityGetResponse = z.infer<typeof tokenSchema>;

const projectsListOutput = page(projectSummarySchema);
const projectsCollaboratorsOutput = page(collaboratorSchema);
const workspacesListOutput = page(workspaceSummarySchema);

export type LovableEndpointInputs = {
	projectsList: ProjectsListInput;
	projectsGet: ProjectsGetInput;
	projectsUpdate: ProjectsUpdateInput;
	projectsDelete: ProjectsDeleteInput;
	projectsCreateEmbedUrl: ProjectsCreateEmbedUrlInput;
	projectsListCollaborators: ProjectsListCollaboratorsInput;
	deploymentsPublish: DeploymentsPublishInput;
	deploymentsGet: DeploymentsGetInput;
	deploymentsUpdate: DeploymentsUpdateInput;
	deploymentsUnpublish: DeploymentsUnpublishInput;
	workspacesList: WorkspacesListInput;
	workspacesGet: WorkspacesGetInput;
	identityGet: IdentityGetInput;
};

export type LovableEndpointOutputs = {
	projectsList: z.infer<typeof projectsListOutput>;
	projectsGet: ProjectsGetResponse;
	projectsUpdate: ProjectsUpdateResponse;
	projectsDelete: ProjectsDeleteResponse;
	projectsCreateEmbedUrl: ProjectsCreateEmbedUrlResponse;
	projectsListCollaborators: z.infer<typeof projectsCollaboratorsOutput>;
	deploymentsPublish: DeploymentsPublishResponse;
	deploymentsGet: DeploymentsGetResponse;
	deploymentsUpdate: DeploymentsUpdateResponse;
	deploymentsUnpublish: DeploymentsUnpublishResponse;
	workspacesList: z.infer<typeof workspacesListOutput>;
	workspacesGet: WorkspacesGetResponse;
	identityGet: IdentityGetResponse;
};

export const LovableEndpointInputSchemas = {
	projectsList: ProjectsListInputSchema,
	projectsGet: ProjectIdInputSchema,
	projectsUpdate: ProjectsUpdateInputSchema,
	projectsDelete: ProjectIdInputSchema,
	projectsCreateEmbedUrl: ProjectsEmbedInputSchema,
	projectsListCollaborators: ProjectsCollaboratorsInputSchema,
	deploymentsPublish: DeploymentsPublishInputSchema,
	deploymentsGet: DeploymentsGetInputSchema,
	deploymentsUpdate: DeploymentsUpdateInputSchema,
	deploymentsUnpublish: ProjectIdInputSchema,
	workspacesList: WorkspacesListInputSchema,
	workspacesGet: WorkspacesGetInputSchema,
	identityGet: IdentityGetInputSchema,
} as const;

export const LovableEndpointOutputSchemas = {
	projectsList: projectsListOutput,
	projectsGet: projectSchema,
	projectsUpdate: projectSchema,
	projectsDelete: DeletedSchema,
	projectsCreateEmbedUrl: EmbedSchema,
	projectsListCollaborators: projectsCollaboratorsOutput,
	deploymentsPublish: deploymentSchema,
	deploymentsGet: deploymentSchema,
	deploymentsUpdate: publishSettingsSchema,
	deploymentsUnpublish: UnpublishedSchema,
	workspacesList: workspacesListOutput,
	workspacesGet: workspaceSchema,
	identityGet: tokenSchema,
} as const;

export { deploymentSchema, projectSchema };
