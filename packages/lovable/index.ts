import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	EndpointJob,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { readStoredKey } from './client';
import {
	Analytics,
	Deployments,
	Identity,
	Projects,
	Security,
	Workspaces,
} from './endpoints';
import type {
	LovableEndpointInputs,
	LovableEndpointOutputs,
} from './endpoints/types';
import {
	LovableEndpointInputSchemas,
	LovableEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { LovableSchema } from './schema';
import type { LovableMessageDecider, lovableWebhooksNested } from './webhooks';
import {
	createLovableWebhooks,
	lovableWebhookSchemas,
	matchLovableWebhook,
	protectLovableWebhookHooks,
} from './webhooks';

export type LovablePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Workspace API key (`lov_...`) from Workspace settings, API keys & OAuth. */
	key?: string;
	/** Destination signing secret (`whsec_...`) for the default tenant. */
	webhookSecret?: string;
	/**
	 * Answers the synchronous `message.before_submit.v1` hook with `allow` or
	 * `deny`. It gets the message text and attachments; Lovable waits at most
	 * 5 seconds. Without it every message is allowed.
	 */
	decideMessage?: LovableMessageDecider;
	hooks?: InternalLovablePlugin['hooks'];
	webhookHooks?: InternalLovablePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lovableEndpointsNested>;
};

export type LovableContext = CorsairPluginContext<
	typeof LovableSchema,
	LovablePluginOptions
>;

export type LovableKeyBuilderContext = KeyBuilderContext<LovablePluginOptions>;

export type LovableBoundEndpoints = BindEndpoints<
	typeof lovableEndpointsNested
>;

type LovableEndpoint<K extends keyof LovableEndpointOutputs> = CorsairEndpoint<
	LovableContext,
	LovableEndpointInputs[K],
	LovableEndpointOutputs[K]
>;

export type LovableEndpoints = {
	[K in keyof LovableEndpointOutputs]: LovableEndpoint<K>;
};

const lovableEndpointsNested = {
	identity: { get: Identity.get },
	workspaces: {
		list: Workspaces.list,
		get: Workspaces.get,
		listFolders: Workspaces.listFolders,
		listGroups: Workspaces.listGroups,
		listMembers: Workspaces.listMembers,
		getMember: Workspaces.getMember,
	},
	projects: {
		list: Projects.list,
		get: Projects.get,
		update: Projects.update,
		delete: Projects.remove,
		createEmbedUrl: Projects.createEmbedUrl,
		listCollaborators: Projects.listCollaborators,
		listPiiLabels: Projects.listPiiLabels,
	},
	deployments: {
		publish: Deployments.publish,
		get: Deployments.get,
		update: Deployments.update,
		unpublish: Deployments.unpublish,
	},
	security: {
		listScans: Security.listScans,
		getScan: Security.getScan,
		listScanFindings: Security.listScanFindings,
		getInsights: Security.getInsights,
		listInsightProjects: Security.listInsightProjects,
	},
	analytics: {
		getProject: Analytics.getProject,
		getProjectBreakdowns: Analytics.getProjectBreakdowns,
		getProjectRealtime: Analytics.getProjectRealtime,
		getWorkspace: Analytics.getWorkspace,
	},
} as const;

export const lovableEndpointSchemas = {
	'identity.get': {
		input: LovableEndpointInputSchemas.identityGet,
		output: LovableEndpointOutputSchemas.identityGet,
	},
	'workspaces.list': {
		input: LovableEndpointInputSchemas.workspacesList,
		output: LovableEndpointOutputSchemas.workspacesList,
	},
	'workspaces.get': {
		input: LovableEndpointInputSchemas.workspacesGet,
		output: LovableEndpointOutputSchemas.workspacesGet,
	},
	'projects.list': {
		input: LovableEndpointInputSchemas.projectsList,
		output: LovableEndpointOutputSchemas.projectsList,
	},
	'projects.get': {
		input: LovableEndpointInputSchemas.projectsGet,
		output: LovableEndpointOutputSchemas.projectsGet,
	},
	'projects.update': {
		input: LovableEndpointInputSchemas.projectsUpdate,
		output: LovableEndpointOutputSchemas.projectsUpdate,
	},
	'projects.delete': {
		input: LovableEndpointInputSchemas.projectsDelete,
		output: LovableEndpointOutputSchemas.projectsDelete,
	},
	'projects.createEmbedUrl': {
		input: LovableEndpointInputSchemas.projectsCreateEmbedUrl,
		output: LovableEndpointOutputSchemas.projectsCreateEmbedUrl,
	},
	'projects.listCollaborators': {
		input: LovableEndpointInputSchemas.projectsListCollaborators,
		output: LovableEndpointOutputSchemas.projectsListCollaborators,
	},
	'deployments.publish': {
		input: LovableEndpointInputSchemas.deploymentsPublish,
		output: LovableEndpointOutputSchemas.deploymentsPublish,
	},
	'deployments.get': {
		input: LovableEndpointInputSchemas.deploymentsGet,
		output: LovableEndpointOutputSchemas.deploymentsGet,
	},
	'deployments.update': {
		input: LovableEndpointInputSchemas.deploymentsUpdate,
		output: LovableEndpointOutputSchemas.deploymentsUpdate,
	},
	'deployments.unpublish': {
		input: LovableEndpointInputSchemas.deploymentsUnpublish,
		output: LovableEndpointOutputSchemas.deploymentsUnpublish,
	},
	'workspaces.listFolders': {
		input: LovableEndpointInputSchemas.workspacesListFolders,
		output: LovableEndpointOutputSchemas.workspacesListFolders,
	},
	'workspaces.listGroups': {
		input: LovableEndpointInputSchemas.workspacesListGroups,
		output: LovableEndpointOutputSchemas.workspacesListGroups,
	},
	'workspaces.listMembers': {
		input: LovableEndpointInputSchemas.workspacesListMembers,
		output: LovableEndpointOutputSchemas.workspacesListMembers,
	},
	'workspaces.getMember': {
		input: LovableEndpointInputSchemas.workspacesGetMember,
		output: LovableEndpointOutputSchemas.workspacesGetMember,
	},
	'projects.listPiiLabels': {
		input: LovableEndpointInputSchemas.projectsListPiiLabels,
		output: LovableEndpointOutputSchemas.projectsListPiiLabels,
	},
	'security.listScans': {
		input: LovableEndpointInputSchemas.securityListScans,
		output: LovableEndpointOutputSchemas.securityListScans,
	},
	'security.getScan': {
		input: LovableEndpointInputSchemas.securityGetScan,
		output: LovableEndpointOutputSchemas.securityGetScan,
	},
	'security.listScanFindings': {
		input: LovableEndpointInputSchemas.securityListScanFindings,
		output: LovableEndpointOutputSchemas.securityListScanFindings,
	},
	'security.getInsights': {
		input: LovableEndpointInputSchemas.securityGetInsights,
		output: LovableEndpointOutputSchemas.securityGetInsights,
	},
	'security.listInsightProjects': {
		input: LovableEndpointInputSchemas.securityListInsightProjects,
		output: LovableEndpointOutputSchemas.securityListInsightProjects,
	},
	'analytics.getProject': {
		input: LovableEndpointInputSchemas.analyticsGetProject,
		output: LovableEndpointOutputSchemas.analyticsGetProject,
	},
	'analytics.getProjectBreakdowns': {
		input: LovableEndpointInputSchemas.analyticsGetProjectBreakdowns,
		output: LovableEndpointOutputSchemas.analyticsGetProjectBreakdowns,
	},
	'analytics.getProjectRealtime': {
		input: LovableEndpointInputSchemas.analyticsGetProjectRealtime,
		output: LovableEndpointOutputSchemas.analyticsGetProjectRealtime,
	},
	'analytics.getWorkspace': {
		input: LovableEndpointInputSchemas.analyticsGetWorkspace,
		output: LovableEndpointOutputSchemas.analyticsGetWorkspace,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof lovableEndpointsNested
>;

/**
 * Publish returns 202 with status `running`. Poll `deployments.get` with the
 * same project id and this deployment id. `unknown` is still in progress.
 * `completed` sets `url`. `error` sets `error_message` and `error_class`.
 */
export const LOVABLE_PUBLISH_JOB = {
	idPath: 'id',
	status: {
		op: 'deployments.get',
		idArg: 'deployment_id',
		statusPath: 'status',
		done: ['completed'],
		failed: ['error'],
	},
} as const satisfies EndpointJob;

const lovableEndpointMeta = {
	'identity.get': {
		riskLevel: 'read',
		description:
			'Read the API key that authenticated this call, its scopes, and the person it acts as. The secret is not returned.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'List workspaces this key can access, oldest membership first. A workspace-scoped key returns only its own workspace.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			'Read one workspace, including plan, project count, SSO, and publishing policy. Usage fields are null without permission to view usage.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List projects in up to 10 workspaces, most recently edited first. The list can lag a recent create or delete.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Read one project, including visibility, publish audience, preview URL, and latest commit.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Rename a project or change who can open it in the editor. Omitted fields stay as they are. This does not change who can open the published app.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a project. Where trash is available it can be restored in the editor. Otherwise the delete is permanent and custom domains disconnect immediately.',
	},
	'projects.createEmbedUrl': {
		riskLevel: 'write',
		description:
			'Create a one-hour preview URL that loads in an iframe on one HTTPS origin. It does not grant editor or published-app access.',
	},
	'projects.listCollaborators': {
		riskLevel: 'read',
		description:
			'List users with an explicit grant on this project and their access level. Group, folder, and workspace-role access is not included.',
	},
	'deployments.publish': {
		riskLevel: 'write',
		description:
			'Build and deploy a project. Returns immediately with status running. Poll deployments.get until status is completed or error. Sending the same publish again can start another deployment.',
		job: LOVABLE_PUBLISH_JOB,
	},
	'deployments.get': {
		riskLevel: 'read',
		description:
			'Read one publish started by deployments.publish. Poll no more than once every 2 seconds. status unknown means the result is not known yet.',
	},
	'deployments.update': {
		riskLevel: 'write',
		description:
			'Change who can open the published app without rebuilding it. Where a workspace policy requires a publish to make an app public, this returns 409 and deployments.publish must be used instead.',
	},
	'deployments.unpublish': {
		// Visitors lose the live app at once, and publishing again ships the
		// latest saved version, not necessarily the one that was live.
		riskLevel: 'destructive',
		description:
			'Take a published app offline for every visitor. Publishing again brings the latest saved version back online, which may differ from the one that was live.',
	},
	'workspaces.listFolders': {
		riskLevel: 'read',
		description:
			'List folders in a workspace, sorted by name. Match a folder id against the folder_id of projects. Restricted folders appear only to people who can see them.',
	},
	'workspaces.listGroups': {
		riskLevel: 'read',
		description:
			'List groups in a workspace with member counts. A group id is the target id for a custom publish audience.',
	},
	'workspaces.listMembers': {
		riskLevel: 'read',
		description:
			'List accepted workspace members with role, name, email, and join date. Filter by role, SCIM provisioning, or a name or email search.',
	},
	'workspaces.getMember': {
		riskLevel: 'read',
		description:
			'Read one active workspace member by the user id from workspaces.listMembers. Unknown or inactive members answer 404.',
	},
	'projects.listPiiLabels': {
		riskLevel: 'read',
		description:
			'List personal data findings in a project, newest first, including ignored and fixed ones. Each quote can contain the detected data unmasked. Enterprise plan with personal data detection on.',
	},
	'security.listScans': {
		riskLevel: 'read',
		description:
			'List security scans for a project, newest first, with status, commit, and requested checks.',
	},
	'security.getScan': {
		riskLevel: 'read',
		description:
			'Read one security scan. A completed scan can still have findings; read them with security.listScanFindings.',
	},
	'security.listScanFindings': {
		riskLevel: 'read',
		description:
			'List the findings in one scan snapshot, including reused, fixed, ignored, and suppressed ones, ordered by scanner.',
	},
	'security.getInsights': {
		riskLevel: 'read',
		description:
			'Read Security Center totals for a workspace and each finding type with its project count. Needs Security Center access.',
	},
	'security.listInsightProjects': {
		riskLevel: 'read',
		description:
			'List workspace projects with review priority, finding counts, activity, connectors, and publish details. Enterprise plan. Filter by finding type, folder, audience, and more.',
	},
	'analytics.getProject': {
		riskLevel: 'read',
		description:
			'Read visitors, pageviews, pageviews per visit, session duration, and bounce rate for a published project as daily or hourly series.',
	},
	'analytics.getProjectBreakdowns': {
		riskLevel: 'read',
		description:
			'Read the top 10 pages, referring domains, devices, and countries for a published project over whole UTC days.',
	},
	'analytics.getProjectRealtime': {
		riskLevel: 'read',
		description:
			'Read visitors per minute for the last 30 minutes and the number active in the last 5 minutes.',
	},
	'analytics.getWorkspace': {
		riskLevel: 'read',
		description:
			'Read traffic series for the whole workspace, including projects deleted since. Daily or hourly buckets.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof lovableEndpointsNested>;

const lovableWebhookSchemaMap =
	lovableWebhookSchemas satisfies RequiredPluginWebhookSchemas<
		typeof lovableWebhooksNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLovablePlugin<T extends LovablePluginOptions> = CorsairPlugin<
	'lovable',
	typeof LovableSchema,
	typeof lovableEndpointsNested,
	typeof lovableWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalLovablePlugin = BaseLovablePlugin<LovablePluginOptions>;

export type ExternalLovablePlugin<T extends LovablePluginOptions> =
	BaseLovablePlugin<T>;

function clean(value: string | undefined): string | undefined {
	const trimmed = value?.trim();
	return trimmed ? trimmed : undefined;
}

export function lovable<const T extends LovablePluginOptions>(
	incomingOptions: LovablePluginOptions & T = {} as LovablePluginOptions & T,
): ExternalLovablePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'lovable',
		schema: LovableSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectLovableWebhookHooks(options.webhookHooks),
		endpoints: lovableEndpointsNested,
		webhooks: createLovableWebhooks(options.decideMessage),
		endpointMeta: lovableEndpointMeta,
		endpointSchemas: lovableEndpointSchemas,
		webhookSchemas: lovableWebhookSchemaMap,
		pluginWebhookMatcher: matchLovableWebhook,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: LovableKeyBuilderContext, source) => {
			// `key` and `webhookSecret` belong to the default account. A call
			// scoped to another tenant or to a named account uses that account's
			// stored credentials only, so it never sends the default key.
			const defaultScope =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount !== true;

			if (source === 'webhook') {
				return (
					(defaultScope ? clean(options.webhookSecret) : undefined) ??
					(await readStoredKey(() => ctx.keys?.get_webhook_signature?.())) ??
					''
				);
			}

			const inline = defaultScope ? clean(options.key) : undefined;
			if (inline) return inline;

			if (ctx.authType === 'api_key') {
				const stored = await readStoredKey(() => ctx.keys?.get_api_key?.());
				if (stored) return stored;
			}

			throw new AuthMissingError('lovable', ctx.authType ?? 'api_key');
		},
	} satisfies InternalLovablePlugin;
}

export {
	LOVABLE_API_BASE,
	LOVABLE_API_VERSION,
	LovableAPIError,
	LovableNetworkError,
} from './client';
export type {
	AnalyticsGetProjectBreakdownsInput,
	AnalyticsGetProjectBreakdownsResponse,
	AnalyticsGetProjectInput,
	AnalyticsGetProjectRealtimeInput,
	AnalyticsGetProjectRealtimeResponse,
	AnalyticsGetProjectResponse,
	AnalyticsGetWorkspaceInput,
	AnalyticsGetWorkspaceResponse,
	DeploymentsGetInput,
	DeploymentsGetResponse,
	DeploymentsPublishInput,
	DeploymentsPublishResponse,
	DeploymentsUnpublishInput,
	DeploymentsUnpublishResponse,
	DeploymentsUpdateInput,
	DeploymentsUpdateResponse,
	IdentityGetInput,
	IdentityGetResponse,
	LovableEndpointInputs,
	LovableEndpointOutputs,
	ProjectsCreateEmbedUrlInput,
	ProjectsCreateEmbedUrlResponse,
	ProjectsDeleteInput,
	ProjectsDeleteResponse,
	ProjectsGetInput,
	ProjectsGetResponse,
	ProjectsListCollaboratorsInput,
	ProjectsListCollaboratorsResponse,
	ProjectsListInput,
	ProjectsListPiiLabelsInput,
	ProjectsListPiiLabelsResponse,
	ProjectsListResponse,
	ProjectsUpdateInput,
	ProjectsUpdateResponse,
	SecurityGetInsightsInput,
	SecurityGetInsightsResponse,
	SecurityGetScanInput,
	SecurityGetScanResponse,
	SecurityListInsightProjectsInput,
	SecurityListInsightProjectsResponse,
	SecurityListScanFindingsInput,
	SecurityListScanFindingsResponse,
	SecurityListScansInput,
	SecurityListScansResponse,
	WorkspacesGetInput,
	WorkspacesGetMemberInput,
	WorkspacesGetMemberResponse,
	WorkspacesGetResponse,
	WorkspacesListFoldersInput,
	WorkspacesListFoldersResponse,
	WorkspacesListGroupsInput,
	WorkspacesListGroupsResponse,
	WorkspacesListInput,
	WorkspacesListMembersInput,
	WorkspacesListMembersResponse,
	WorkspacesListResponse,
} from './endpoints/types';
export {
	LovableEndpointInputSchemas,
	LovableEndpointOutputSchemas,
} from './endpoints/types';
export type {
	LovableMessageDecider,
	LovableMessageDecision,
	LovableMessageSubmission,
} from './webhooks';
