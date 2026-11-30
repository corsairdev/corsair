import type {
	AuthTypes,
	BindEndpoints,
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
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Projects } from './endpoints';
import type {
	SemrushEndpointInputs,
	SemrushEndpointOutputs,
} from './endpoints/types';
import {
	SemrushEndpointInputSchemas,
	SemrushEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SemrushSchema } from './schema';

export type SemrushPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalSemrushPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof semrushEndpointsNested>;
};

export type SemrushContext = CorsairPluginContext<
	typeof SemrushSchema,
	SemrushPluginOptions
>;

export type SemrushKeyBuilderContext = KeyBuilderContext<SemrushPluginOptions>;

export type SemrushBoundEndpoints = BindEndpoints<
	typeof semrushEndpointsNested
>;

type SemrushEndpoint<K extends keyof SemrushEndpointOutputs> = CorsairEndpoint<
	SemrushContext,
	SemrushEndpointInputs[K],
	SemrushEndpointOutputs[K]
>;

export type SemrushEndpoints = {
	projectsList: SemrushEndpoint<'projectsList'>;
	projectsGet: SemrushEndpoint<'projectsGet'>;
	projectsCreate: SemrushEndpoint<'projectsCreate'>;
	projectsUpdate: SemrushEndpoint<'projectsUpdate'>;
	projectsDelete: SemrushEndpoint<'projectsDelete'>;
};

const semrushEndpointsNested = {
	projects: {
		list: Projects.list,
		get: Projects.get,
		create: Projects.create,
		update: Projects.update,
		delete: Projects.remove,
	},
} as const;

const semrushWebhooksNested = {} as const;

export const semrushEndpointSchemas = {
	'projects.list': {
		input: SemrushEndpointInputSchemas.projectsList,
		output: SemrushEndpointOutputSchemas.projectsList,
	},
	'projects.get': {
		input: SemrushEndpointInputSchemas.projectsGet,
		output: SemrushEndpointOutputSchemas.projectsGet,
	},
	'projects.create': {
		input: SemrushEndpointInputSchemas.projectsCreate,
		output: SemrushEndpointOutputSchemas.projectsCreate,
	},
	'projects.update': {
		input: SemrushEndpointInputSchemas.projectsUpdate,
		output: SemrushEndpointOutputSchemas.projectsUpdate,
	},
	'projects.delete': {
		input: SemrushEndpointInputSchemas.projectsDelete,
		output: SemrushEndpointOutputSchemas.projectsDelete,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof semrushEndpointsNested
>;

const semrushWebhookSchemas =
	{} as const satisfies RequiredPluginWebhookSchemas<
		typeof semrushWebhooksNested
	>;

const semrushEndpointMeta = {
	'projects.list': {
		riskLevel: 'read',
		description:
			'List accessible Semrush projects with optional scope, limit, and offset pagination',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get details for a single Semrush project by project ID',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a new Semrush project for a domain',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Rename an existing Semrush project by project ID',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a Semrush project and all associated tools, settings, and history',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof semrushEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key';

export const semrushAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseSemrushPlugin<T extends SemrushPluginOptions> = CorsairPlugin<
	'semrush',
	typeof SemrushSchema,
	typeof semrushEndpointsNested,
	typeof semrushWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalSemrushPlugin = BaseSemrushPlugin<SemrushPluginOptions>;

export type ExternalSemrushPlugin<T extends SemrushPluginOptions> =
	BaseSemrushPlugin<T>;

export function semrush<const T extends SemrushPluginOptions>(
	// Safe: all properties of SemrushPluginOptions are optional, so `{}` is
	// valid at runtime while preserving literal option inference for callers.
	incomingOptions: SemrushPluginOptions & T = {} as SemrushPluginOptions & T,
): ExternalSemrushPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'semrush',
		authConfig: semrushAuthConfig,
		schema: SemrushSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: semrushEndpointsNested,
		webhooks: semrushWebhooksNested,
		endpointMeta: semrushEndpointMeta,
		endpointSchemas: semrushEndpointSchemas,
		webhookSchemas: semrushWebhookSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: SemrushKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}
			if (source === 'endpoint') {
				if (!ctx.keys) {
					throw new AuthMissingError('semrush', 'api_key');
				}
				try {
					const key = await ctx.keys.get_api_key();
					if (key) return key;
				} catch (error) {
					if (
						error instanceof AuthMissingError ||
						(error instanceof Error && /no dek found/i.test(error.message))
					) {
						throw new AuthMissingError('semrush', 'api_key');
					}
					throw error;
				}
			}
			throw new AuthMissingError('semrush', 'api_key');
		},
	} satisfies InternalSemrushPlugin;
}

export type {
	SemrushEndpointInputs,
	SemrushEndpointOutputs,
} from './endpoints/types';
export { SemrushSchema } from './schema';
