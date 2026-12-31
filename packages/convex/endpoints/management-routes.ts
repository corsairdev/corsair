import { z } from 'zod';
import { route } from './route';
import { EmptyResponseSchema, SafePathSegmentSchema } from './types';

/**
 * The rest of the Management API, from https://api.convex.dev/v1/openapi.json.
 * Reply schemas describe what Convex sends. They never refuse a reply.
 */

const projectResponseSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	slug: z.string(),
	teamId: z.number().int(),
	teamSlug: z.string(),
	createTime: z.number().int(),
	prodDeploymentName: z.string().nullable().optional(),
	devDeploymentName: z.string().nullable().optional(),
	prodDeploymentReference: z.string().nullable().optional(),
	devDeploymentReference: z.string().nullable().optional(),
	tags: z.array(z.string()),
});

const projectTagResponseSchema = z.looseObject({ name: z.string() });

const paginationMetadataSchema = z.looseObject({
	hasMore: z.boolean(),
	nextCursor: z.string().nullable().optional(),
});

const projectTagsResponseSchema = z.looseObject({
	items: z.array(projectTagResponseSchema),
	pagination: paginationMetadataSchema,
});

const deletedProjectSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	slug: z.string(),
	deletedAt: z.number().int(),
	recoverableUntil: z.number().int(),
});

const paginatedDeletedProjectsResponseSchema = z.looseObject({
	items: z.array(deletedProjectSchema),
	pagination: paginationMetadataSchema,
});

const deploymentResponseSchema = z.union([
	z.looseObject({
		id: z.number().int(),
		name: z.string(),
		createTime: z.number().int(),
		lastDeployTime: z.number().int().nullable().optional(),
		deploymentType: z.string(),
		projectId: z.number().int(),
		creator: z.number().int().nullable().optional(),
		previewIdentifier: z.string().nullable().optional(),
		region: z.string(),
		isDefault: z.boolean(),
		reference: z.string(),
		dashboardEditConfirmation: z.boolean().nullable().optional(),
		deploymentUrl: z.string(),
		expiresAt: z.number().int().nullable().optional(),
		class: z.string(),
		sendLogsToClient: z.boolean().nullable().optional(),
		kind: z.literal('cloud'),
	}),
	z.looseObject({
		name: z.string(),
		createTime: z.number().int(),
		deploymentType: z.string(),
		projectId: z.number().int(),
		creator: z.number().int(),
		previewIdentifier: z.string().nullable().optional(),
		port: z.number().int(),
		deviceName: z.string(),
		isActive: z.boolean(),
		kind: z.literal('local'),
	}),
]);

const paginatedDeploymentsResponseSchema = z.looseObject({
	items: z.array(deploymentResponseSchema),
	pagination: paginationMetadataSchema,
});

const listLocalDeploymentsResponseSchema = z.looseObject({
	items: z.array(deploymentResponseSchema),
});

const deletedDeploymentSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	deploymentType: z.string(),
	reference: z.string(),
	isDefault: z.boolean(),
	creator: z.number().int().nullable().optional(),
	deletedAt: z.number().int(),
	recoverableUntil: z.number().int(),
	unrecoverableReason: z.string().nullable().optional(),
});

const paginatedDeletedDeploymentsResponseSchema = z.looseObject({
	items: z.array(deletedDeploymentSchema),
	pagination: paginationMetadataSchema,
});

const attributionClaimsInputSchema = z.strictObject({
	componentPath: z.string().nullable().optional(),
	functionName: z.string().nullable().optional(),
	functionType: z.string().nullable().optional(),
});

const mintLocalAiGatewayJwtResponseSchema = z.looseObject({
	token: z.string(),
});

const createPreviewDeployKeyResponseSchema = z.looseObject({
	previewDeployKey: z.string(),
});

const managedBySchema = z.union([
	z.literal('vercel'),
	z.looseObject({ oauthApp: z.string() }),
	z.literal('agent'),
]);

const deployKeyResponseSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	creationTime: z.number().int(),
	lastUsedTime: z.number().int().nullable().optional(),
	expiresAt: z.number().int().nullable().optional(),
	creator: z.number().int().nullable().optional(),
	managedBy: managedBySchema.nullable().optional(),
	allowedActions: z.array(z.string()),
});

const listPreviewDeployKeysResponseSchema = z.looseObject({
	items: z.array(deployKeyResponseSchema),
});

const customDomainResponseSchema = z.looseObject({
	creationTime: z.number().int(),
	deploymentName: z.string(),
	requestDestination: z.string(),
	domain: z.string(),
	verificationTime: z.number().int().nullable().optional(),
});

const listCustomDomainsResponseSchema = z.looseObject({
	domains: z.array(customDomainResponseSchema),
});

const defaultEnvironmentVariableResponseSchema = z.looseObject({
	name: z.string(),
	value: z.string(),
	deploymentTypes: z.array(z.string()),
});

const paginatedDefaultEnvironmentVariablesResponseSchema = z.looseObject({
	items: z.array(defaultEnvironmentVariableResponseSchema),
	pagination: paginationMetadataSchema,
});

const defaultEnvironmentVariableChangeArgsSchema = z.strictObject({
	name: z.string(),
	deploymentType: z.enum(['dev', 'prod', 'preview', 'custom']),
	value: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Set to a value to upsert the default environment variable with the given name and type',
		),
	applyToExistingDeployments: z
		.boolean()
		.optional()
		.describe(
			'Apply this change to every existing cloud deployment of the selected type, overwriting/deleting any existing values',
		),
});

const teamMemberCustomRoleSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
});

const teamMemberSchema = z.looseObject({
	id: z.number().int(),
	name: z.string().nullable().optional(),
	email: z.string(),
	role: z.string(),
	customRoles: z.array(teamMemberCustomRoleSchema).nullable().optional(),
	directoryManaged: z.boolean().nullable().optional(),
});

const listTeamMembersResponseSchema = z.looseObject({
	items: z.array(teamMemberSchema),
	directorySynced: z.boolean().nullable().optional(),
});

const invitationResponseSchema = z.looseObject({
	email: z.string(),
	expired: z.boolean(),
	role: z.string(),
	customRoles: z.array(teamMemberCustomRoleSchema).nullable().optional(),
});

const listInvitationsResponseSchema = z.looseObject({
	items: z.array(invitationResponseSchema),
});

const auditLogActorSchema = z.union([
	z.looseObject({ kind: z.literal('system') }),
	z.looseObject({ member_id: z.number().int(), kind: z.literal('member') }),
	z.looseObject({
		member_id: z.number().int().nullable().optional(),
		token_id: z.number().int(),
		client_id: z.string().nullable().optional(),
		kind: z.literal('token'),
	}),
	z.looseObject({ client_id: z.string(), kind: z.literal('integration') }),
]);

const auditLogEventResponseSchema = z.looseObject({
	teamId: z.number().int(),
	actor: auditLogActorSchema,
	action: z.string(),
	createTime: z.number().int(),
	metadata: z.json(),
	clientIp: z.string().nullable().optional(),
	clientUserAgent: z.string().nullable().optional(),
});

const listAuditLogEventsResponseSchema = z.looseObject({
	items: z.array(auditLogEventResponseSchema),
	pagination: paginationMetadataSchema,
});

const roleStatementActionSchema = z.string();

const roleStatementActionsSchema = z.union([
	z.literal('*'),
	z.array(roleStatementActionSchema),
]);

const roleStatementSchema = z.looseObject({
	effect: z.string(),
	actions: roleStatementActionsSchema,
	resource: z.string(),
});

const customRoleResponseSchema = z.looseObject({
	id: z.number().int(),
	teamId: z.number().int(),
	name: z.string(),
	description: z.string().nullable().optional(),
	statements: z.array(roleStatementSchema),
	creator: z.number().int().nullable().optional(),
	createTime: z.number().int(),
});

const listCustomRolesResponseSchema = z.looseObject({
	items: z.array(customRoleResponseSchema),
	pagination: paginationMetadataSchema,
});

const roleStatementActionInputSchema = z.enum([
	'team:update',
	'team:delete',
	'project:create',
	'project:transfer',
	'project:receive',
	'project:update',
	'project:delete',
	'project:recover',
	'project:view',
	'project:updateMemberRole',
	'defaultEnvironmentVariable:create',
	'defaultEnvironmentVariable:update',
	'defaultEnvironmentVariable:delete',
	'defaultEnvironmentVariable:view',
	'deployment:create',
	'deployment:transfer',
	'deployment:receive',
	'deployment:updateReference',
	'deployment:updateDashboardEditConfirmation',
	'deployment:updateExpiresAt',
	'deployment:updateSendLogsToClient',
	'deployment:updateClass',
	'deployment:updateIsDefault',
	'deployment:updateType',
	'deployment:delete',
	'deployment:recover',
	'deployment:view',
	'deployment:integrations:view',
	'deployment:integrations:write',
	'deployment:customDomain:create',
	'deployment:customDomain:delete',
	'deployment:customDomain:view',
	'member:invite',
	'member:cancelInvitation',
	'member:remove',
	'member:updateRole',
	'member:view',
	'billing:paymentMethod:update',
	'billing:contact:update',
	'billing:address:update',
	'billing:taxId:update',
	'billing:subscription:changePlan',
	'billing:spendingLimit:update',
	'billing:view',
	'billing:invoices:view',
	'team:auditLog:view',
	'team:domain:create',
	'team:domain:delete',
	'team:domain:view',
	'team:wildcardDomain:create',
	'team:wildcardDomain:delete',
	'team:wildcardDomain:view',
	'team:projectTags:view',
	'team:token:create',
	'team:token:update',
	'team:token:delete',
	'team:token:view',
	'project:token:create',
	'project:token:update',
	'project:token:delete',
	'project:token:view',
	'deployment:token:create',
	'deployment:token:update',
	'deployment:token:delete',
	'deployment:token:view',
	'oauthApplication:create',
	'oauthApplication:update',
	'oauthApplication:delete',
	'oauthApplication:view',
	'oauthApplication:generateClientSecret',
	'team:usage:view',
	'deployment:insights:view',
	'deployment:backups:create',
	'deployment:backups:import',
	'deployment:backups:configureSchedule',
	'deployment:backups:disableSchedule',
	'deployment:backups:delete',
	'deployment:backups:view',
	'sso:enable',
	'sso:disable',
	'sso:update',
	'sso:view',
	'directorySync:enable',
	'directorySync:disable',
	'directorySync:updateGroupMapping',
	'directorySync:deleteGroupMapping',
	'directorySync:view',
	'customRole:view',
	'integration:view',
	'integration:create',
	'integration:update',
	'integration:delete',
	'deployment:deploy',
	'deployment:env:view',
	'deployment:env:write',
	'deployment:pause',
	'deployment:unpause',
	'deployment:logs:view',
	'deployment:metrics:view',
	'deployment:data:view',
	'deployment:data:write',
	'deployment:backups:download',
	'deployment:functions:actAsUser',
	'deployment:functions:runInternalQueries',
	'deployment:functions:runInternalMutations',
	'deployment:functions:runInternalActions',
	'deployment:functions:runTestQuery',
	'deployment:auditLog:view',
	'deployment:usageLimits:view',
	'deployment:usageLimits:write',
	'deployment:usage:view',
	'deployment:aiGateway:use',
	'deployment:integrations:createIdentityToken',
]);

const roleStatementActionsInputSchema = z.union([
	z.literal('*'),
	z.array(roleStatementActionInputSchema),
]);

const roleStatementInputSchema = z.strictObject({
	effect: z.enum(['allow', 'deny']),
	actions: roleStatementActionsInputSchema,
	resource: z
		.string()
		.describe(
			'Resource path like `project:*`, `project:slug=my-app`, `project:tag=prod`, or `project:*:deployment:type=prod`',
		),
});

const teamAccessTokenResponseSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	creationTime: z.number().int(),
	lastUsedTime: z.number().int().nullable().optional(),
	expiresAt: z.number().int().nullable().optional(),
	creator: z.number().int().nullable().optional(),
});

const listTeamAccessTokensResponseSchema = z.looseObject({
	items: z.array(teamAccessTokenResponseSchema),
	pagination: paginationMetadataSchema,
});

const createTeamAccessTokenResponseSchema = z.looseObject({
	accessToken: z.string(),
	tokenType: z.string(),
});

const personalAccessTokenResponseSchema = z.looseObject({
	id: z.number().int(),
	name: z.string(),
	creationTime: z.number().int(),
	lastUsedTime: z.number().int().nullable().optional(),
	expiresAt: z.number().int().nullable().optional(),
	ssoTeamId: z.number().int().nullable().optional(),
});

const paginatedPersonalAccessTokensResponseSchema = z.looseObject({
	items: z.array(personalAccessTokenResponseSchema),
	pagination: paginationMetadataSchema,
});

const createPersonalAccessTokenResponseSchema = z.looseObject({
	accessToken: z.string(),
});

export const managementRoutes = {
	'projects.update': route({
		api: 'management',
		method: 'PATCH',
		path: '/projects/{project_id}',
		riskLevel: 'write',
		description: "Change a project's name, slug or tags",
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			name: z.string().nullable().optional(),
			slug: z.string().nullable().optional(),
			tags: z
				.array(z.string())
				.nullable()
				.optional()
				.describe("Replaces the project's full set of tags; `[]` clears them"),
		}),
		output: projectResponseSchema,
	}),
	'projects.listTags': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_project_tags',
		riskLevel: 'read',
		description: "List the tags used on a team's projects",
		query: ['cursor', 'limit'],
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			cursor: z.string().optional().describe('Cursor for pagination'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('Maximum number of tags to return (default: 100, max: 100)'),
		}),
		output: projectTagsResponseSchema,
	}),
	'projects.listDeleted': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_deleted_projects',
		riskLevel: 'read',
		description:
			'List deleted projects that can still be recovered, newest first',
		query: ['cursor', 'limit'],
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Cursor from the previous page'),
			limit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Maximum number of projects to return (1–100, defaults to 100)',
				),
		}),
		output: paginatedDeletedProjectsResponseSchema,
	}),
	'projects.recover': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/projects/{project_id}/recover',
		riskLevel: 'write',
		description: 'Bring back a recently deleted project and its deployments',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			project_id: SafePathSegmentSchema.describe("The project's number"),
		}),
		output: EmptyResponseSchema,
	}),
	'deployments.getForProject': route({
		api: 'management',
		method: 'GET',
		path: '/projects/{project_id}/deployment',
		riskLevel: 'read',
		description:
			'Get one deployment of a project: its default dev or prod one, or one by reference',
		query: ['reference', 'defaultProd', 'defaultDev'],
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			reference: z
				.string()
				.nullable()
				.optional()
				.describe('The reference of the deployment to retrieve'),
			defaultProd: z
				.boolean()
				.nullable()
				.optional()
				.describe('If true, retrieve the default production deployment'),
			defaultDev: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'If true, retrieve the default dev deployment for the calling user',
				),
		}),
		output: deploymentResponseSchema,
	}),
	'deployments.getForProjectSlug': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id_or_slug}/projects/{project_slug}/deployment',
		riskLevel: 'read',
		description:
			'Get one deployment of a project named by team and project slug',
		query: ['reference', 'defaultProd', 'defaultDev'],
		input: z.strictObject({
			team_id_or_slug: SafePathSegmentSchema.describe(
				"The team's number or slug",
			),
			project_slug: SafePathSegmentSchema.describe("The project's slug"),
			reference: z
				.string()
				.nullable()
				.optional()
				.describe('The reference of the deployment to retrieve'),
			defaultProd: z
				.boolean()
				.nullable()
				.optional()
				.describe('If true, retrieve the default production deployment'),
			defaultDev: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'If true, retrieve the default dev deployment for the calling user',
				),
		}),
		output: deploymentResponseSchema,
	}),
	'deployments.listForTeam': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_deployments',
		riskLevel: 'read',
		description:
			'List, search and sort the deployments of every project in a team',
		query: [
			'cursor',
			'limit',
			'sortBy',
			'sortOrder',
			'deploymentType',
			'q',
			'projectId',
			'creator',
			'isDefault',
		],
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			cursor: z.string().optional().describe('Cursor for pagination'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('Max results per page (default: 100, max: 100)'),
			sortBy: z
				.string()
				.optional()
				.describe('Sort field: createTime, lastDeployTime, reference'),
			sortOrder: z.string().optional().describe('Sort order: asc, desc'),
			deploymentType: z
				.string()
				.optional()
				.describe('Filter by type: dev, prod, preview, custom'),
			q: z
				.string()
				.optional()
				.describe('Search by deployment name or reference'),
			projectId: z.number().int().optional().describe('Filter by project ID'),
			creator: z
				.number()
				.int()
				.optional()
				.describe('Filter by creator member ID'),
			isDefault: z
				.boolean()
				.optional()
				.describe('Filter by default deployment status'),
		}),
		output: paginatedDeploymentsResponseSchema,
	}),
	'deployments.listLocal': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_local_deployments',
		riskLevel: 'read',
		description: "List the local deployments of a team's members",
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
		}),
		output: listLocalDeploymentsResponseSchema,
	}),
	'deployments.listDeleted': route({
		api: 'management',
		method: 'GET',
		path: '/projects/{project_id}/list_deleted_deployments',
		riskLevel: 'read',
		description: "List a project's deployments deleted in the last 7 days",
		query: ['cursor', 'limit'],
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Cursor from the previous page'),
			limit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Maximum number of deployments to return (1–100, defaults to 100)',
				),
		}),
		output: paginatedDeletedDeploymentsResponseSchema,
	}),
	'deployments.recover': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/deployments/{deployment_name}/recover',
		riskLevel: 'write',
		description:
			'Bring back a deleted deployment that is still available for recovery',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
		}),
		output: EmptyResponseSchema,
	}),
	'deployments.transfer': route({
		api: 'management',
		method: 'POST',
		path: '/deployments/{deployment_name}/transfer',
		riskLevel: 'write',
		description: 'Move a deployment to another project in the same team',
		input: z.strictObject({
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
			destinationProjectId: z.number().int(),
		}),
		output: EmptyResponseSchema,
	}),
	'deployments.mintAiGatewayJwt': route({
		api: 'management',
		method: 'POST',
		path: '/deployments/{deployment_name}/mint_ai_gateway_jwt',
		riskLevel: 'destructive',
		description:
			"Make a short-lived AI gateway token for a local deployment. Calls made with it use the team's AI gateway",
		input: z.strictObject({
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
			attribution: attributionClaimsInputSchema,
		}),
		output: mintLocalAiGatewayJwtResponseSchema,
	}),
	'deployKeys.delete': route({
		api: 'management',
		method: 'POST',
		path: '/deployments/{deployment_name}/delete_deploy_key',
		riskLevel: 'destructive',
		description:
			'Delete a deploy key. Anything that deploys with it stops working',
		irreversible: true,
		input: z.strictObject({
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
			id: z.string().describe('The token to delete'),
		}),
		output: EmptyResponseSchema,
	}),
	'deployKeys.createPreview': route({
		api: 'management',
		method: 'POST',
		path: '/projects/{project_id}/create_preview_deploy_key',
		riskLevel: 'destructive',
		description:
			"Create a key that deploys to a project's preview deployments. Convex shows the key once. A key made through a sign-in is not listed afterwards",
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			name: z.string().describe('Name for the preview deploy key'),
			expiresAt: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Timestamp in milliseconds when this preview deploy key will expire',
				),
		}),
		output: createPreviewDeployKeyResponseSchema,
	}),
	'deployKeys.listPreview': route({
		api: 'management',
		method: 'GET',
		path: '/projects/{project_id}/list_preview_deploy_keys',
		riskLevel: 'read',
		description: "List a project's preview deploy keys",
		query: ['includeManaged'],
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			includeManaged: z
				.boolean()
				.optional()
				.describe(
					'If true, include managed preview deploy keys (e.g., created by external integrations like Vercel) in the response',
				),
		}),
		output: listPreviewDeployKeysResponseSchema,
	}),
	'deployKeys.deletePreview': route({
		api: 'management',
		method: 'POST',
		path: '/projects/{project_id}/delete_preview_deploy_key',
		riskLevel: 'destructive',
		description: 'Delete a preview deploy key',
		irreversible: true,
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			id: z.string().describe('The token to delete'),
		}),
		output: EmptyResponseSchema,
	}),
	'customDomains.list': route({
		api: 'management',
		method: 'GET',
		path: '/deployments/{deployment_name}/custom_domains',
		riskLevel: 'read',
		description:
			"List a deployment's custom domains and whether each is verified. Needs a paid Convex plan.",
		input: z.strictObject({
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
		}),
		output: listCustomDomainsResponseSchema,
	}),
	'customDomains.create': route({
		api: 'management',
		method: 'POST',
		path: '/deployments/{deployment_name}/create_custom_domain',
		riskLevel: 'write',
		description:
			'Add a custom domain to a deployment. Needs a paid Convex plan.',
		input: z.strictObject({
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
			requestDestination: z
				.enum(['convexCloud', 'convexSite'])
				.describe(
					'The destination for this custom domain (convexCloud or convexSite)',
				),
			domain: z.string().describe('The custom domain name to delete'),
		}),
		output: EmptyResponseSchema,
	}),
	'customDomains.validate': route({
		api: 'management',
		method: 'POST',
		path: '/deployments/{deployment_name}/validate_custom_domains',
		riskLevel: 'write',
		description:
			'Check again the DNS records of the domains that are not verified yet. Needs a paid Convex plan.',
		input: z.strictObject({
			deployment_name: SafePathSegmentSchema.describe(
				"The deployment's name, for example happy-otter-123",
			),
		}),
		output: EmptyResponseSchema,
	}),
	'defaultEnvironmentVariables.list': route({
		api: 'management',
		method: 'GET',
		path: '/projects/{project_id}/list_default_environment_variables',
		riskLevel: 'read',
		description:
			"List the environment variables that a project's new deployments start with, values included",
		query: ['name', 'deploymentType'],
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('Filter by exact environment variable name'),
			deploymentType: z
				.enum(['dev', 'prod', 'preview', 'custom'])
				.nullable()
				.optional()
				.describe('Filter by deployment type'),
		}),
		output: paginatedDefaultEnvironmentVariablesResponseSchema,
	}),
	'defaultEnvironmentVariables.update': route({
		api: 'management',
		method: 'POST',
		path: '/projects/{project_id}/update_default_environment_variables',
		riskLevel: 'write',
		description:
			"Set or delete the environment variables that a project's new deployments start with",
		input: z.strictObject({
			project_id: SafePathSegmentSchema.describe("The project's number"),
			changes: z.array(defaultEnvironmentVariableChangeArgsSchema),
		}),
		output: EmptyResponseSchema,
	}),
	'team.listMembers': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_members',
		riskLevel: 'read',
		description:
			'List the members of a team. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
		}),
		output: listTeamMembersResponseSchema,
	}),
	'team.updateMemberRole': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/update_team_member_role',
		riskLevel: 'write',
		description:
			'Change what a team member may do. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			memberId: z.number().int(),
			role: z.enum(['admin', 'developer', 'custom']).nullable().optional(),
			customRoles: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe("Replace the member's custom roles"),
		}),
		output: EmptyResponseSchema,
	}),
	'team.listInvites': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_pending_invites',
		riskLevel: 'read',
		description:
			'List the invitations nobody has accepted yet. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
		}),
		output: listInvitationsResponseSchema,
	}),
	'team.invite': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/invite_team_member',
		riskLevel: 'destructive',
		description:
			'Invite someone to a team by email. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			email: z.string(),
			role: z
				.enum(['admin', 'developer', 'custom'])
				.describe('Role to assign when the invitation is accepted'),
			customRoles: z
				.array(z.number().int())
				.nullable()
				.optional()
				.describe('Custom roles to attach when `role` is `custom`'),
		}),
		output: EmptyResponseSchema,
	}),
	'team.cancelInvite': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/cancel_team_member_invite',
		riskLevel: 'write',
		description:
			'Cancel an invitation nobody has accepted yet. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			email: z.string(),
		}),
		output: EmptyResponseSchema,
	}),
	'team.listAuditLogEvents': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_audit_log_events',
		riskLevel: 'read',
		description:
			'List who changed what in a team between two times. Needs a paid Convex plan.',
		query: ['from', 'to', 'memberId', 'action', 'limit', 'cursor'],
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			from: z
				.number()
				.int()
				.describe('Start of the time range, in milliseconds since epoch'),
			to: z
				.number()
				.int()
				.describe('End of the time range, in milliseconds since epoch'),
			memberId: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Only return events performed by this member'),
			action: z
				.enum([
					'team:join',
					'team:create',
					'team:update',
					'team:delete',
					'project:create',
					'project:transfer',
					'project:receive',
					'project:update',
					'project:delete',
					'project:recover',
					'defaultEnvironmentVariable:create',
					'defaultEnvironmentVariable:update',
					'defaultEnvironmentVariable:delete',
					'deployment:create',
					'deployment:delete',
					'deployment:recover',
					'member:invite',
					'member:cancelInvitation',
					'member:remove',
					'member:updateRole',
					'project:updateMemberRole',
					'billing:paymentMethod:update',
					'billing:contact:update',
					'billing:address:update',
					'billing:taxId:update',
					'billing:subscription:create',
					'billing:subscription:resume',
					'billing:subscription:cancel',
					'billing:subscription:changePlan',
					'team:token:create',
					'team:token:update',
					'team:token:delete',
					'team:token:view',
					'project:token:create',
					'project:token:update',
					'project:token:delete',
					'project:token:view',
					'deployment:token:create',
					'deployment:token:update',
					'deployment:token:delete',
					'deployment:token:view',
					'member:token:createWithSsoAccess',
					'team:domain:create',
					'team:domain:delete',
					'deployment:customDomain:create',
					'deployment:customDomain:delete',
					'team:wildcardDomain:create',
					'team:wildcardDomain:delete',
					'deployment:backups:create',
					'deployment:backups:import',
					'deployment:backups:configureSchedule',
					'deployment:backups:disableSchedule',
					'deployment:backups:delete',
					'team:disableExceedingSpendingLimits',
					'billing:spendingLimit:update',
					'team:applyReferralCode',
					'oauthApplication:create',
					'oauthApplication:update',
					'oauthApplication:delete',
					'oauthApplication:verify',
					'oauthApplication:generateClientSecret',
					'integration:workos:team:create',
					'integration:workos:environment:create',
					'integration:workos:environment:delete',
					'integration:workos:environment:retrieveCredentials',
					'integration:workos:team:disconnect',
					'integration:workos:team:inviteMember',
					'integration:workos:projectEnvironment:create',
					'integration:workos:projectEnvironment:delete',
					'integration:workos:projectEnvironment:retrieveCredentials',
					'sso:enable',
					'sso:disable',
					'sso:update',
					'member:loginWithSso',
					'directorySync:enable',
					'directorySync:disable',
					'directorySync:updateGroupMapping',
					'directorySync:deleteGroupMapping',
					'deployment:transfer',
					'deployment:receive',
					'deployment:update',
					'customRole:create',
					'customRole:update',
					'customRole:delete',
					'agent:authorize',
					'agent:delete',
					'deployment:backups:configurePeriodic',
					'deployment:backups:disablePeriodic',
				])
				.optional(),
			limit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Maximum number of events to return (1-100, defaults to 15)'),
			cursor: z
				.string()
				.nullable()
				.optional()
				.describe('Cursor from a previous response to fetch the next page'),
		}),
		output: listAuditLogEventsResponseSchema,
	}),
	'customRoles.list': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_custom_roles',
		riskLevel: 'read',
		description:
			"List a team's custom roles. Needs a personal access token and Convex's Business plan.",
		query: ['cursor', 'limit'],
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			cursor: z.string().optional().describe('Cursor for pagination'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('Max results per page (default: 100, max: 100)'),
		}),
		output: listCustomRolesResponseSchema,
	}),
	'customRoles.create': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/create_custom_role',
		riskLevel: 'write',
		description:
			"Create a custom role. Needs a personal access token and Convex's Business plan.",
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			name: z.string(),
			description: z.string().nullable().optional(),
			statements: z.array(roleStatementInputSchema),
		}),
		output: customRoleResponseSchema,
	}),
	'customRoles.update': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/update_custom_role',
		riskLevel: 'write',
		description:
			"Replace a custom role's name, description and permissions. Needs a personal access token and Convex's Business plan.",
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			id: z.number().int(),
			name: z.string(),
			description: z.string().nullable().optional(),
			statements: z.array(roleStatementInputSchema),
		}),
		output: customRoleResponseSchema,
	}),
	'customRoles.delete': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/delete_custom_role',
		riskLevel: 'destructive',
		description:
			"Delete a custom role that no member has. Needs a personal access token and Convex's Business plan.",
		irreversible: true,
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			id: z.number().int(),
		}),
		output: EmptyResponseSchema,
	}),
	'accessTokens.listTeam': route({
		api: 'management',
		method: 'GET',
		path: '/teams/{team_id}/list_access_tokens',
		riskLevel: 'read',
		description:
			'List the team access tokens you created. Needs a personal access token: a sign-in is refused.',
		query: ['cursor', 'limit'],
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			cursor: z.string().optional().describe('Cursor for pagination'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('Maximum number of tokens to return (default 10, max 100)'),
		}),
		output: listTeamAccessTokensResponseSchema,
	}),
	'accessTokens.createTeam': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/create_access_token',
		riskLevel: 'destructive',
		description:
			'Create an access token for a whole team. Convex shows the token once. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			name: z
				.string()
				.nullable()
				.optional()
				.describe('Name for the access token'),
			expiresAt: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Timestamp in milliseconds when this token will expire'),
		}),
		output: createTeamAccessTokenResponseSchema,
	}),
	'accessTokens.deleteTeam': route({
		api: 'management',
		method: 'POST',
		path: '/teams/{team_id}/delete_access_token',
		riskLevel: 'destructive',
		description:
			'Delete a team access token, named by its value or its name. Needs a personal access token: a sign-in is refused.',
		irreversible: true,
		input: z.strictObject({
			team_id: SafePathSegmentSchema.describe(
				"The team's number. platform.getTokenDetails returns it as teamId",
			),
			id: z.string().describe('The token to delete'),
		}),
		output: EmptyResponseSchema,
	}),
	'accessTokens.listPersonal': route({
		api: 'management',
		method: 'GET',
		path: '/list_personal_access_tokens',
		riskLevel: 'read',
		description:
			'List your personal access tokens. Needs a personal access token: a sign-in is refused.',
		query: ['cursor', 'limit'],
		input: z.strictObject({
			cursor: z.string().optional().describe('Cursor for pagination'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('Maximum number of tokens to return (default 10, max 100)'),
		}),
		output: paginatedPersonalAccessTokensResponseSchema,
	}),
	'accessTokens.createPersonal': route({
		api: 'management',
		method: 'POST',
		path: '/create_personal_access_token',
		riskLevel: 'destructive',
		description:
			'Create a personal access token. Convex shows the token once. Needs a personal access token: a sign-in is refused.',
		input: z.strictObject({
			name: z.string().describe('Name for the personal access token'),
			expiresAt: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Timestamp in milliseconds when this personal access token will expire',
				),
		}),
		output: createPersonalAccessTokenResponseSchema,
	}),
	'accessTokens.deletePersonal': route({
		api: 'management',
		method: 'POST',
		path: '/delete_personal_access_token',
		riskLevel: 'destructive',
		description:
			'Delete a personal access token. Needs a personal access token: a sign-in is refused.',
		irreversible: true,
		input: z.strictObject({ id: z.string().describe('The token to delete') }),
		output: EmptyResponseSchema,
	}),
} as const;
