import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Agents, Projects, Tasks, Webhooks, Workspaces } from './endpoints';
import type {
	TaskadeEndpointInputs,
	TaskadeEndpointOutputs,
} from './endpoints/types';
import {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { TaskadeSchema } from './schema';
import {
	matchTaskadeWebhook,
	taskadeWebhookSchemas,
	taskadeWebhooksNested,
} from './webhooks';

export type TaskadePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Taskade personal access token (Settings > API). It overrides the key manager. */
	key?: string;
	/** The signing secret that `webhooks.create` returned. It overrides the key manager. */
	webhookSecret?: string;
	hooks?: InternalTaskadePlugin['hooks'];
	webhookHooks?: InternalTaskadePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof taskadeEndpointsNested>;
};

/** One personal access token per connected account, sent as a Bearer token. */
export const taskadeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TaskadeContext = CorsairPluginContext<
	typeof TaskadeSchema,
	TaskadePluginOptions,
	undefined,
	typeof taskadeAuthConfig
>;

export type TaskadeKeyBuilderContext = KeyBuilderContext<
	TaskadePluginOptions,
	typeof taskadeAuthConfig
>;

export type TaskadeBoundEndpoints = BindEndpoints<
	typeof taskadeEndpointsNested
>;

type TaskadeEndpoint<K extends keyof TaskadeEndpointOutputs> = CorsairEndpoint<
	TaskadeContext,
	TaskadeEndpointInputs[K],
	TaskadeEndpointOutputs[K]
>;

export type TaskadeEndpoints = {
	[K in keyof TaskadeEndpointOutputs]: TaskadeEndpoint<K>;
};

export type TaskadeWebhooks = typeof taskadeWebhooksNested;

export type TaskadeBoundWebhooks = BindWebhooks<TaskadeWebhooks>;

const taskadeEndpointsNested = {
	workspaces: {
		list: Workspaces.list,
	},
	projects: {
		list: Projects.list,
		get: Projects.get,
		create: Projects.create,
		archive: Projects.archive,
		restore: Projects.restore,
	},
	tasks: {
		list: Tasks.list,
		create: Tasks.create,
		update: Tasks.update,
		complete: Tasks.complete,
		uncomplete: Tasks.uncomplete,
	},
	agents: {
		list: Agents.list,
		prompt: Agents.prompt,
	},
	webhooks: {
		create: Webhooks.create,
		list: Webhooks.list,
		delete: Webhooks.delete,
	},
} as const;

export const taskadeEndpointSchemas = {
	'workspaces.list': {
		input: TaskadeEndpointInputSchemas.workspacesList,
		output: TaskadeEndpointOutputSchemas.workspacesList,
	},
	'projects.list': {
		input: TaskadeEndpointInputSchemas.projectsList,
		output: TaskadeEndpointOutputSchemas.projectsList,
	},
	'projects.get': {
		input: TaskadeEndpointInputSchemas.projectsGet,
		output: TaskadeEndpointOutputSchemas.projectsGet,
	},
	'projects.create': {
		input: TaskadeEndpointInputSchemas.projectsCreate,
		output: TaskadeEndpointOutputSchemas.projectsCreate,
	},
	'projects.archive': {
		input: TaskadeEndpointInputSchemas.projectsArchive,
		output: TaskadeEndpointOutputSchemas.projectsArchive,
	},
	'projects.restore': {
		input: TaskadeEndpointInputSchemas.projectsRestore,
		output: TaskadeEndpointOutputSchemas.projectsRestore,
	},
	'tasks.list': {
		input: TaskadeEndpointInputSchemas.tasksList,
		output: TaskadeEndpointOutputSchemas.tasksList,
	},
	'tasks.create': {
		input: TaskadeEndpointInputSchemas.tasksCreate,
		output: TaskadeEndpointOutputSchemas.tasksCreate,
	},
	'tasks.update': {
		input: TaskadeEndpointInputSchemas.tasksUpdate,
		output: TaskadeEndpointOutputSchemas.tasksUpdate,
	},
	'tasks.complete': {
		input: TaskadeEndpointInputSchemas.tasksComplete,
		output: TaskadeEndpointOutputSchemas.tasksComplete,
	},
	'tasks.uncomplete': {
		input: TaskadeEndpointInputSchemas.tasksUncomplete,
		output: TaskadeEndpointOutputSchemas.tasksUncomplete,
	},
	'agents.list': {
		input: TaskadeEndpointInputSchemas.agentsList,
		output: TaskadeEndpointOutputSchemas.agentsList,
	},
	'agents.prompt': {
		input: TaskadeEndpointInputSchemas.agentsPrompt,
		output: TaskadeEndpointOutputSchemas.agentsPrompt,
	},
	'webhooks.create': {
		input: TaskadeEndpointInputSchemas.webhooksCreate,
		output: TaskadeEndpointOutputSchemas.webhooksCreate,
	},
	'webhooks.list': {
		input: TaskadeEndpointInputSchemas.webhooksList,
		output: TaskadeEndpointOutputSchemas.webhooksList,
	},
	'webhooks.delete': {
		input: TaskadeEndpointInputSchemas.webhooksDelete,
		output: TaskadeEndpointOutputSchemas.webhooksDelete,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof taskadeEndpointsNested
>;

const taskadeEndpointMeta = {
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List the Taskade workspaces the token can reach',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List the projects in a Taskade workspace',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get a Taskade project by ID',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a Taskade project from Markdown',
	},
	'projects.archive': {
		riskLevel: 'write',
		description: 'Archive a Taskade project (projects.restore undoes it)',
	},
	'projects.restore': {
		riskLevel: 'write',
		description: 'Restore an archived Taskade project',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'List the tasks in a Taskade project, with cursor pagination and field filters',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create 1 to 20 tasks in a Taskade project',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: "Replace a Taskade task's text",
	},
	'tasks.complete': {
		riskLevel: 'write',
		description: 'Mark a Taskade task as complete',
	},
	'tasks.uncomplete': {
		riskLevel: 'write',
		description: 'Mark a Taskade task as incomplete',
	},
	'agents.list': {
		riskLevel: 'read',
		description: 'List the AI agents in a Taskade workspace',
	},
	'agents.prompt': {
		// Each prompt spends AI credits on the Taskade account.
		riskLevel: 'destructive',
		description:
			"Send a prompt to a Taskade AI agent and return the agent's reply",
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Register a signed Taskade webhook for one or more events (Pro plan or higher)',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List the signed Taskade webhooks of the account',
	},
	'webhooks.delete': {
		// The signing secret is shown once, so a new registration gets a new one.
		riskLevel: 'destructive',
		description: 'Delete a signed Taskade webhook by its target URL',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof taskadeEndpointsNested>;

const defaultAuthType = 'api_key' as const;

export type BaseTaskadePlugin<T extends TaskadePluginOptions> = CorsairPlugin<
	'taskade',
	typeof TaskadeSchema,
	typeof taskadeEndpointsNested,
	typeof taskadeWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof taskadeAuthConfig
>;

export type InternalTaskadePlugin = BaseTaskadePlugin<TaskadePluginOptions>;

export type ExternalTaskadePlugin<T extends TaskadePluginOptions> =
	BaseTaskadePlugin<T>;

export function taskade<const T extends TaskadePluginOptions>(
	// `{}` satisfies every option, all optional. The cast only adds the
	// caller's literal type T, which TypeScript can not infer for a default.
	incomingOptions: TaskadePluginOptions & T = {} as TaskadePluginOptions & T,
): ExternalTaskadePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'taskade',
		authConfig: taskadeAuthConfig,
		schema: TaskadeSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: taskadeEndpointsNested,
		webhooks: taskadeWebhooksNested,
		endpointMeta: taskadeEndpointMeta,
		endpointSchemas: taskadeEndpointSchemas,
		webhookSchemas: taskadeWebhookSchemas,
		pluginWebhookMatcher: matchTaskadeWebhook,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: TaskadeKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) return options.webhookSecret;
				const secret = await ctx.keys.get_webhook_signature();
				if (secret) return secret;
				throw new AuthMissingError('taskade', 'webhook_signature');
			}

			if (options.key) return options.key;

			const token = await ctx.keys.get_api_key();
			if (token) return token;
			throw new AuthMissingError('taskade', 'api_key');
		},
	} satisfies InternalTaskadePlugin;
}

export {
	assertSendableToken,
	TASKADE_API_BASE,
	TaskadeNetworkError,
	TaskadeTokenFormatError,
} from './client';
export type {
	AgentsListInput,
	AgentsListResponse,
	AgentsPromptInput,
	AgentsPromptResponse,
	ProjectsArchiveInput,
	ProjectsArchiveResponse,
	ProjectsCreateInput,
	ProjectsCreateResponse,
	ProjectsGetInput,
	ProjectsGetResponse,
	ProjectsListInput,
	ProjectsListResponse,
	ProjectsRestoreInput,
	ProjectsRestoreResponse,
	TaskadeEndpointInputs,
	TaskadeEndpointOutputs,
	TasksCompleteInput,
	TasksCompleteResponse,
	TasksCreateInput,
	TasksCreateResponse,
	TasksListInput,
	TasksListResponse,
	TasksUncompleteInput,
	TasksUncompleteResponse,
	TasksUpdateInput,
	TasksUpdateResponse,
	WebhooksCreateInput,
	WebhooksCreateResponse,
	WebhooksDeleteInput,
	WebhooksDeleteResponse,
	WebhooksListInput,
	WebhooksListResponse,
	WorkspacesListInput,
	WorkspacesListResponse,
} from './endpoints/types';
export {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './endpoints/types';
export type {
	CommentCreatedEvent,
	ProjectAssignedEvent,
	ProjectCreatedEvent,
	ProjectJoinedEvent,
	TaskAssignedEvent,
	TaskadeWebhookOutputs,
	TaskDueEvent,
} from './webhooks/types';
export { verifyTaskadeWebhookSignature } from './webhooks/types';
