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
import { Deployments, Identity, Projects, Workspaces } from './endpoints';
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
import {
	lovableWebhookSchemas,
	lovableWebhooksNested,
	matchLovableWebhook,
	protectLovableWebhookHooks,
} from './webhooks';

export type LovablePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Workspace API key (`lov_...`) from Workspace settings, API keys & OAuth. */
	key?: string;
	/** Destination signing secret (`whsec_...`) for the default tenant. */
	webhookSecret?: string;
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
	workspaces: { list: Workspaces.list, get: Workspaces.get },
	projects: {
		list: Projects.list,
		get: Projects.get,
		update: Projects.update,
		delete: Projects.remove,
		createEmbedUrl: Projects.createEmbedUrl,
		listCollaborators: Projects.listCollaborators,
	},
	deployments: {
		publish: Deployments.publish,
		get: Deployments.get,
		update: Deployments.update,
		unpublish: Deployments.unpublish,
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
		riskLevel: 'write',
		description:
			'Take a published app offline. Publishing again brings the latest saved version back online.',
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
		webhooks: lovableWebhooksNested,
		endpointMeta: lovableEndpointMeta,
		endpointSchemas: lovableEndpointSchemas,
		webhookSchemas: lovableWebhookSchemaMap,
		pluginWebhookMatcher: matchLovableWebhook,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: LovableKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					clean(options.webhookSecret) ??
					(await readStoredKey(() => ctx.keys?.get_webhook_signature?.())) ??
					''
				);
			}

			const inline = clean(options.key);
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
} from './client';
export type {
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
	ProjectsListResponse,
	ProjectsUpdateInput,
	ProjectsUpdateResponse,
	WorkspacesGetInput,
	WorkspacesGetResponse,
	WorkspacesListInput,
	WorkspacesListResponse,
} from './endpoints/types';
export {
	LovableEndpointInputSchemas,
	LovableEndpointOutputSchemas,
} from './endpoints/types';
