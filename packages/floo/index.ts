import type {
	BindEndpoints,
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
import {
	apps_create,
	apps_list,
	deploys_list,
	deploys_plan,
	envs_set,
	logs_get,
	orgs_list,
} from './endpoints';
import * as schemas from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FlooSchema } from './schema';

export type FlooPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Floo API key (the FLOO_KEY value from Floo's MCP docs). */
	key?: string;
	hooks?: InternalFlooPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof flooEndpointsNested>;
};
export type FlooContext = CorsairPluginContext<
	typeof FlooSchema,
	FlooPluginOptions
>;
export type FlooKeyBuilderContext = KeyBuilderContext<FlooPluginOptions>;
const flooEndpointsNested = {
	orgs: { list: orgs_list },
	apps: { list: apps_list, create: apps_create },
	deploys: { plan: deploys_plan, list: deploys_list },
	logs: { get: logs_get },
	envs: { set: envs_set },
} as const;
export type FlooBoundEndpoints = BindEndpoints<typeof flooEndpointsNested>;
export const flooEndpointSchemas = {
	'orgs.list': {
		input: schemas.orgs_listInput,
		output: schemas.orgs_listOutput,
	},
	'apps.list': {
		input: schemas.apps_listInput,
		output: schemas.apps_listOutput,
	},
	'apps.create': {
		input: schemas.apps_createInput,
		output: schemas.apps_createOutput,
	},
	'deploys.plan': {
		input: schemas.deploys_planInput,
		output: schemas.deploys_planOutput,
	},
	'deploys.list': {
		input: schemas.deploys_listInput,
		output: schemas.deploys_listOutput,
	},
	'logs.get': { input: schemas.logs_getInput, output: schemas.logs_getOutput },
	'envs.set': { input: schemas.envs_setInput, output: schemas.envs_setOutput },
} as const satisfies RequiredPluginEndpointSchemas<typeof flooEndpointsNested>;
const flooEndpointMeta = {
	'orgs.list': {
		riskLevel: 'read',
		description: 'List the Floo orgs the API key can reach (list_orgs)',
	},
	'apps.list': {
		riskLevel: 'read',
		description: 'List apps on Floo, optionally for one org (list_apps)',
	},
	'apps.create': {
		riskLevel: 'write',
		description: 'Create a new app on Floo (create_app)',
	},
	'deploys.plan': {
		riskLevel: 'read',
		description: 'Plan a deploy for an app without deploying (plan_deploy)',
	},
	'deploys.list': {
		riskLevel: 'read',
		description: 'List deploys for an app (list_deploys)',
	},
	'logs.get': {
		riskLevel: 'read',
		description: 'Get recent logs for an app (get_logs)',
	},
	'envs.set': {
		riskLevel: 'destructive',
		description:
			'Set an environment variable or secret on an app in production (set_env_var)',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof flooEndpointsNested>;
export const flooAuthConfig = {
	api_key: { account: ['tenant_external_id'] as const },
} as const satisfies PluginAuthConfig;
export type BaseFlooPlugin<T extends FlooPluginOptions> = CorsairPlugin<
	'floo',
	typeof FlooSchema,
	typeof flooEndpointsNested,
	Record<string, never>,
	T,
	'api_key'
>;
export type InternalFlooPlugin = BaseFlooPlugin<FlooPluginOptions>;
export type ExternalFlooPlugin<T extends FlooPluginOptions> =
	BaseFlooPlugin<T>;
export function floo<const T extends FlooPluginOptions>(
	incomingOptions: FlooPluginOptions & T = {} as FlooPluginOptions & T,
): ExternalFlooPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specificHandlers } = {
		...errorHandlers,
		...options.errorHandlers,
	};
	return {
		id: 'floo',
		authConfig: flooAuthConfig,
		schema: FlooSchema,
		options,
		hooks: options.hooks,
		endpoints: flooEndpointsNested,
		webhooks: {},
		endpointMeta: flooEndpointMeta,
		endpointSchemas: flooEndpointSchemas,
		webhookSchemas: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...specificHandlers, DEFAULT },
		keyBuilder: async (ctx: FlooKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key?.trim()) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (key?.trim()) return key;
			}
			throw new AuthMissingError('floo', 'api_key');
		},
	} satisfies InternalFlooPlugin;
}
export * from './endpoints/types';
export { FLOO_MCP_URL } from './client';
