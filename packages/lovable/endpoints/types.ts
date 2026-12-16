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

/**
 * An id that goes into the URL path. `.` and `..` survive percent-encoding
 * and a URL parser collapses them into a different route, so they are refused.
 */
const idSchema = z
	.string()
	.min(1)
	.refine((value) => value !== '.' && value !== '..', {
		message: 'id cannot be "." or ".."',
	});

/** Lovable counts `maxLength` in Unicode code points, not UTF-16 units. */
function searchQuery(description: string) {
	return z
		.string()
		.refine((value) => Array.from(value).length <= 1000, {
			message: 'query must be at most 1000 characters',
		})
		.optional()
		.describe(description);
}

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
		query: searchQuery(
			'Search text. Lovable ignores terms shorter than 3 characters.',
		),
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
		project_id: idSchema,
	})
	.strict();

const ProjectsUpdateInputSchema = z
	.object({
		project_id: idSchema,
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
		project_id: idSchema,
		parent_origin: z.string().refine(isHttpsOrigin, {
			message:
				'parent_origin must be an https origin with a lowercase host and no port, path, query, or fragment',
		}),
	})
	.strict();

const ProjectsCollaboratorsInputSchema = z
	.object({
		project_id: idSchema,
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
		project_id: idSchema,
		deployment_id: idSchema,
	})
	.strict();

const DeploymentsUpdateInputSchema = z
	.object({
		project_id: idSchema,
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
		workspace_id: idSchema,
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

// ── Workspace folders, groups, and members ──────────────────────────────────

const pagedWorkspaceInput = z
	.object({
		workspace_id: idSchema,
		limit: limitSchema,
		cursor: cursorSchema,
	})
	.strict();

const pagedProjectInput = z
	.object({
		project_id: idSchema,
		limit: limitSchema,
		cursor: cursorSchema,
	})
	.strict();

const sortOrderInput = z
	.enum(['asc', 'desc'])
	.optional()
	.describe('Direction for sort_by. Lovable defaults to desc.');

function requireSortByForOrder(
	value: { sort_by?: string; sort_order?: string; query?: string },
	ctx: z.RefinementCtx,
) {
	if (value.sort_order !== undefined && value.sort_by === undefined) {
		ctx.addIssue({
			code: 'custom',
			path: ['sort_order'],
			message: 'sort_order requires sort_by',
		});
	}
	if (value.sort_by === 'relevance' && !value.query) {
		ctx.addIssue({
			code: 'custom',
			path: ['sort_by'],
			message: 'sort_by relevance requires query',
		});
	}
}

const folderSchema = z
	.object({
		id: z.string(),
		name: z.string(),
		parent_id: nullableString,
		created_at: z.string(),
		updated_at: z.string(),
	})
	.loose();

const groupSchema = z
	.object({
		id: z.string(),
		workspace_id: z.string(),
		name: z.string(),
		description: nullableString,
		scim_external_id: nullableString,
		member_count: z.number().int(),
		created_at: z.string(),
		updated_at: z.string(),
	})
	.loose();

const memberRoleInput = z.enum([
	'workspace_owner',
	'workspace_admin',
	'workspace_editor',
	'workspace_viewer',
	'external_collaborator',
	'owner',
	'admin',
	'editor',
	'member',
	'viewer',
	'collaborator',
]);

const WorkspacesListMembersInputSchema = z
	.object({
		workspace_id: idSchema,
		limit: limitSchema,
		cursor: cursorSchema,
		query: searchQuery(
			'Search by display name, username, or email. Terms shorter than 3 characters are ignored.',
		),
		role: z
			.array(memberRoleInput)
			.min(1)
			.optional()
			.describe(
				'Roles to match. The legacy names owner, admin, editor, member, viewer, and collaborator are aliases.',
			),
		sort_by: z
			.enum(['name', 'display_name', 'joined_at', 'role', 'relevance'])
			.optional()
			.describe('Sort field. relevance requires query.'),
		sort_order: sortOrderInput,
		scim_managed: z
			.boolean()
			.optional()
			.describe(
				'true for members provisioned by the identity provider, false for the rest.',
			),
	})
	.strict()
	.superRefine(requireSortByForOrder);

// Roles and identity types are strings: Lovable may add values.
const memberSchema = z
	.object({
		user_id: z.string(),
		type: z.string(),
		name: nullableString,
		email: nullableString,
		role: z.string(),
		joined_at: nullableString,
	})
	.loose();

const WorkspacesGetMemberInputSchema = z
	.object({
		workspace_id: idSchema,
		user_id: idSchema.describe(
			'Public user UUID returned as user_id by workspaces.listMembers.',
		),
	})
	.strict();

const workspaceMemberSchema = z
	.object({
		workspace_id: z.string(),
		user_id: z.string(),
		type: z.string(),
		name: nullableString,
		email: nullableString,
		role: z.string(),
	})
	.loose();

// ── Personal data and security scans ────────────────────────────────────────

// `quote` can hold the detected personal data unmasked. It is returned to the
// caller and never logged.
const piiLabelSchema = z
	.object({
		id: z.string(),
		source: z.string(),
		quote: nullableString,
		found_at: z.string(),
		status: z.string(),
	})
	.loose();

const securityScanSchema = z
	.object({
		id: z.string(),
		status: z.string(),
		requested_scanners: z.array(z.string()),
		commit_sha: nullableString,
		started_at: z.string(),
		finished_at: nullableString,
	})
	.loose();

const SecurityScanInputSchema = z
	.object({
		project_id: idSchema,
		scan_id: idSchema.describe('Scan id from security.listScans.'),
	})
	.strict();

const SecurityScanFindingsInputSchema = z
	.object({
		project_id: idSchema,
		scan_id: idSchema.describe('Scan id from security.listScans.'),
		limit: limitSchema,
		cursor: cursorSchema,
	})
	.strict();

const securityFindingSchema = z
	.object({
		id: z.string(),
		scanner_name: z.string(),
		status: z.string(),
		level: z.string(),
		category: nullableString,
		name: z.string(),
		description: nullableString,
		created_at: z.string(),
		updated_at: z.string(),
	})
	.loose();

// ── Security Center ─────────────────────────────────────────────────────────

const reviewPriorityInput = z.enum([
	'needs_review',
	'review_recommended',
	'no_review_needed',
]);

const SecurityInsightsInputSchema = z
	.object({
		workspace_id: idSchema,
		review_priority: z
			.array(reviewPriorityInput)
			.min(1)
			.optional()
			.describe(
				'Only finding types with these priorities. Summary counts stay workspace-wide.',
			),
	})
	.strict();

const metricSchema = z
	.object({
		value: z.number().int(),
		delta_30d: z.number().int(),
		delta_window: z.string(),
	})
	.loose();

const findingTypeSchema = z
	.object({
		id: z.string(),
		review_priority: z.string(),
		category: z.string(),
		title: z.string(),
		description: z.string(),
		project_count: z.number().int(),
	})
	.loose();

const securityInsightsSchema = z
	.object({
		as_of: nullableString,
		summary: z
			.object({
				total_projects: metricSchema,
				externally_published: metricSchema,
				risk: z
					.object({
						needs_review: z.number().int(),
						review_recommended: z.number().int(),
						no_review_needed: z.number().int(),
					})
					.loose(),
				workspace_members: metricSchema,
			})
			.loose(),
		findings: z.array(findingTypeSchema),
	})
	.loose();

const nullableCount = z.number().int().nullable();

const insightReasonSchema = z
	.object({
		id: z.string(),
		category: z.string(),
		review_priority: z.string(),
		label: z.string(),
		detail: z.string(),
		values: z
			.object({
				error_count: nullableCount,
				warning_count: nullableCount,
				info_count: nullableCount,
				open_pii_finding_count: nullableCount,
				secret_count: nullableCount,
				connector_count: nullableCount,
				shared_user_count: nullableCount,
				edge_function_count: nullableCount,
			})
			.loose()
			.nullable(),
	})
	.loose();

const count = z.number().int();

const insightProjectSchema = z
	.object({
		id: z.string(),
		name: nullableString,
		description: nullableString,
		url: nullableString,
		owner: z.object({ display_name: nullableString }).loose().nullable(),
		folder_id: nullableString,
		visibility: nullableString,
		is_published: z.boolean(),
		publish_audience: nullableString,
		last_edited_at: nullableString,
		activity_group: nullableString,
		edit_count: count,
		edits_24h: count,
		edits_7d: count,
		edits_30d: count,
		visitors_24h: count,
		visitors_7d: count,
		visitors_30d: count,
		message_count: count,
		review_priority: nullableString,
		review_priority_explanation: z.array(insightReasonSchema),
		connectors: z.array(z.string()),
		edge_functions: z.array(z.object({ name: z.string() }).loose()),
		last_security_scan_at: nullableString,
		matched_reason: insightReasonSchema.nullable(),
	})
	.loose();

const insightProjectsPageSchema = page(insightProjectSchema)
	.safeExtend({
		total: count,
		as_of: nullableString,
		activity_as_of: z
			.object({
				edits_as_of: nullableString,
				visitors_as_of: nullableString,
			})
			.loose()
			.nullable(),
		applied_finding: findingTypeSchema.nullable(),
	})
	.loose();

const SecurityInsightProjectsInputSchema = z
	.object({
		workspace_id: idSchema,
		limit: limitSchema,
		cursor: cursorSchema,
		query: searchQuery(
			'Search project name and owner. A full project id matches that project.',
		),
		sort_by: z
			.enum([
				'relevance',
				'review_priority',
				'name',
				'publish_audience',
				'last_edited_at',
				'risk_factor_count',
				'open_pii_finding_count',
				'external_access_rank',
				'edits_24h',
				'edits_7d',
				'edits_30d',
				'visitors_24h',
				'visitors_7d',
				'visitors_30d',
				'last_security_scan_at',
			])
			.optional()
			.describe('Sort field. relevance requires query.'),
		sort_order: sortOrderInput,
		activity_group: z
			.array(z.enum(['last_14_days', 'last_60_days', 'older']))
			.min(1)
			.optional(),
		is_published: z.boolean().optional(),
		visibility: z.array(visibilityInput).min(1).optional(),
		has_pii: z
			.boolean()
			.optional()
			.describe('Answers 402 when personal data detection is not on the plan.'),
		has_connectors: z.boolean().optional(),
		publish_audience: z.array(audienceInput).min(1).optional(),
		review_priority: z
			.array(z.enum([...reviewPriorityInput.options, 'unscored']))
			.min(1)
			.optional(),
		finding_type_id: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Finding type ids from security.getInsights.'),
		folder_id: z.array(z.string().min(1)).min(1).optional(),
		is_in_folder: z.boolean().optional(),
	})
	.strict()
	.superRefine((value, ctx) => {
		requireSortByForOrder(value, ctx);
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

// ── Analytics ───────────────────────────────────────────────────────────────

const timestampInput = z.iso
	.datetime({ offset: true })
	.describe('RFC 3339 timestamp, such as 2026-04-01T00:00:00Z.');

const granularityInput = z
	.enum(['hourly', 'daily'])
	.optional()
	.describe('Bucket size. Lovable defaults to daily. hourly allows 31 days.');

const ProjectAnalyticsInputSchema = z
	.object({
		project_id: idSchema,
		starts_at: timestampInput,
		ends_at: timestampInput,
		granularity: granularityInput,
	})
	.strict();

const ProjectBreakdownsInputSchema = z
	.object({
		project_id: idSchema,
		starts_at: timestampInput,
		ends_at: timestampInput,
	})
	.strict();

const WorkspaceAnalyticsInputSchema = z
	.object({
		workspace_id: idSchema,
		starts_at: timestampInput,
		ends_at: timestampInput,
		granularity: granularityInput,
	})
	.strict();

const metricSeriesSchema = z
	.object({
		total: z.number(),
		label: z.string(),
		data: z.array(
			z.object({ timestamp: z.string(), value: z.number() }).loose(),
		),
	})
	.loose();

const analyticsSchema = z
	.object({
		time_series: z
			.object({
				visitors: metricSeriesSchema,
				pageviews: metricSeriesSchema,
				pageviews_per_visit: metricSeriesSchema,
				session_duration: metricSeriesSchema,
				bounce_rate: metricSeriesSchema,
			})
			.loose(),
	})
	.loose();

const breakdownItems = z.array(
	z.object({ label: z.string(), visitors: count }).loose(),
);

const breakdownsSchema = z
	.object({
		pages: breakdownItems,
		sources: breakdownItems,
		devices: breakdownItems,
		countries: breakdownItems,
	})
	.loose();

const realtimeSchema = z
	.object({
		buckets: z.array(
			z.object({ timestamp: z.string(), visitors: count }).loose(),
		),
		current_visitors: count,
	})
	.loose();

const workspaceFoldersOutput = page(folderSchema);
const workspaceGroupsOutput = page(groupSchema);
const workspaceMembersOutput = page(memberSchema);
const piiLabelsOutput = page(piiLabelSchema);
const securityScansOutput = page(securityScanSchema);
const securityFindingsOutput = page(securityFindingSchema);

export type WorkspacesListFoldersInput = z.input<typeof pagedWorkspaceInput>;
export type WorkspacesListGroupsInput = z.input<typeof pagedWorkspaceInput>;
export type WorkspacesListMembersInput = z.input<
	typeof WorkspacesListMembersInputSchema
>;
export type WorkspacesGetMemberInput = z.input<
	typeof WorkspacesGetMemberInputSchema
>;
export type ProjectsListPiiLabelsInput = z.input<typeof pagedProjectInput>;
export type SecurityListScansInput = z.input<typeof pagedProjectInput>;
export type SecurityGetScanInput = z.input<typeof SecurityScanInputSchema>;
export type SecurityListScanFindingsInput = z.input<
	typeof SecurityScanFindingsInputSchema
>;
export type SecurityGetInsightsInput = z.input<
	typeof SecurityInsightsInputSchema
>;
export type SecurityListInsightProjectsInput = z.input<
	typeof SecurityInsightProjectsInputSchema
>;
export type AnalyticsGetProjectInput = z.input<
	typeof ProjectAnalyticsInputSchema
>;
export type AnalyticsGetProjectBreakdownsInput = z.input<
	typeof ProjectBreakdownsInputSchema
>;
export type AnalyticsGetProjectRealtimeInput = z.input<
	typeof ProjectIdInputSchema
>;
export type AnalyticsGetWorkspaceInput = z.input<
	typeof WorkspaceAnalyticsInputSchema
>;

export type WorkspacesListFoldersResponse = z.infer<
	typeof workspaceFoldersOutput
>;
export type WorkspacesListGroupsResponse = z.infer<
	typeof workspaceGroupsOutput
>;
export type WorkspacesListMembersResponse = z.infer<
	typeof workspaceMembersOutput
>;
export type WorkspacesGetMemberResponse = z.infer<typeof workspaceMemberSchema>;
export type ProjectsListPiiLabelsResponse = z.infer<typeof piiLabelsOutput>;
export type SecurityListScansResponse = z.infer<typeof securityScansOutput>;
export type SecurityGetScanResponse = z.infer<typeof securityScanSchema>;
export type SecurityListScanFindingsResponse = z.infer<
	typeof securityFindingsOutput
>;
export type SecurityGetInsightsResponse = z.infer<
	typeof securityInsightsSchema
>;
export type SecurityListInsightProjectsResponse = z.infer<
	typeof insightProjectsPageSchema
>;
export type AnalyticsGetProjectResponse = z.infer<typeof analyticsSchema>;
export type AnalyticsGetProjectBreakdownsResponse = z.infer<
	typeof breakdownsSchema
>;
export type AnalyticsGetProjectRealtimeResponse = z.infer<
	typeof realtimeSchema
>;
export type AnalyticsGetWorkspaceResponse = z.infer<typeof analyticsSchema>;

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
	workspacesListFolders: WorkspacesListFoldersInput;
	workspacesListGroups: WorkspacesListGroupsInput;
	workspacesListMembers: WorkspacesListMembersInput;
	workspacesGetMember: WorkspacesGetMemberInput;
	projectsListPiiLabels: ProjectsListPiiLabelsInput;
	securityListScans: SecurityListScansInput;
	securityGetScan: SecurityGetScanInput;
	securityListScanFindings: SecurityListScanFindingsInput;
	securityGetInsights: SecurityGetInsightsInput;
	securityListInsightProjects: SecurityListInsightProjectsInput;
	analyticsGetProject: AnalyticsGetProjectInput;
	analyticsGetProjectBreakdowns: AnalyticsGetProjectBreakdownsInput;
	analyticsGetProjectRealtime: AnalyticsGetProjectRealtimeInput;
	analyticsGetWorkspace: AnalyticsGetWorkspaceInput;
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
	workspacesListFolders: WorkspacesListFoldersResponse;
	workspacesListGroups: WorkspacesListGroupsResponse;
	workspacesListMembers: WorkspacesListMembersResponse;
	workspacesGetMember: WorkspacesGetMemberResponse;
	projectsListPiiLabels: ProjectsListPiiLabelsResponse;
	securityListScans: SecurityListScansResponse;
	securityGetScan: SecurityGetScanResponse;
	securityListScanFindings: SecurityListScanFindingsResponse;
	securityGetInsights: SecurityGetInsightsResponse;
	securityListInsightProjects: SecurityListInsightProjectsResponse;
	analyticsGetProject: AnalyticsGetProjectResponse;
	analyticsGetProjectBreakdowns: AnalyticsGetProjectBreakdownsResponse;
	analyticsGetProjectRealtime: AnalyticsGetProjectRealtimeResponse;
	analyticsGetWorkspace: AnalyticsGetWorkspaceResponse;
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
	workspacesListFolders: pagedWorkspaceInput,
	workspacesListGroups: pagedWorkspaceInput,
	workspacesListMembers: WorkspacesListMembersInputSchema,
	workspacesGetMember: WorkspacesGetMemberInputSchema,
	projectsListPiiLabels: pagedProjectInput,
	securityListScans: pagedProjectInput,
	securityGetScan: SecurityScanInputSchema,
	securityListScanFindings: SecurityScanFindingsInputSchema,
	securityGetInsights: SecurityInsightsInputSchema,
	securityListInsightProjects: SecurityInsightProjectsInputSchema,
	analyticsGetProject: ProjectAnalyticsInputSchema,
	analyticsGetProjectBreakdowns: ProjectBreakdownsInputSchema,
	analyticsGetProjectRealtime: ProjectIdInputSchema,
	analyticsGetWorkspace: WorkspaceAnalyticsInputSchema,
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
	workspacesListFolders: workspaceFoldersOutput,
	workspacesListGroups: workspaceGroupsOutput,
	workspacesListMembers: workspaceMembersOutput,
	workspacesGetMember: workspaceMemberSchema,
	projectsListPiiLabels: piiLabelsOutput,
	securityListScans: securityScansOutput,
	securityGetScan: securityScanSchema,
	securityListScanFindings: securityFindingsOutput,
	securityGetInsights: securityInsightsSchema,
	securityListInsightProjects: insightProjectsPageSchema,
	analyticsGetProject: analyticsSchema,
	analyticsGetProjectBreakdowns: breakdownsSchema,
	analyticsGetProjectRealtime: realtimeSchema,
	analyticsGetWorkspace: analyticsSchema,
	identityGet: tokenSchema,
} as const;

export { deploymentSchema, projectSchema };
