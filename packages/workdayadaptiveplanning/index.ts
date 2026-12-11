import type {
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
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	workdayadaptiveplanningEndpointMeta as generatedEndpointMeta,
	workdayadaptiveplanningEndpointSchemas,
	workdayadaptiveplanningEndpointsNested,
} from './endpoints/catalog';
import type {
	WorkdayAdaptivePlanningEndpointInputs,
	WorkdayAdaptivePlanningEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { WorkdayAdaptivePlanningSchema } from './schema';

export type WorkdayAdaptivePlanningPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A provisioned Workday Adaptive Planning API access token. */
	key?: string;
	/** Integration login for legacy, non-Workday-authenticated Planning instances. */
	login?: string;
	password?: string;
	/** Adaptive Planning instance code for users with access to multiple instances. */
	instanceCode?: string;
	/** Name identifying the integration in Workday logs. */
	callerName?: string;
	/**
	 * Override the Workday Adaptive Planning API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalWorkdayAdaptivePlanningPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof workdayadaptiveplanningEndpointsNested
	>;
};

/** Credentials are sent only in the XML credentials element. */
export const workdayadaptiveplanningAuthConfig = {
	api_key: { account: ['login', 'password', 'instance_code', 'api_base_url'] },
} as const satisfies PluginAuthConfig;

export type WorkdayAdaptivePlanningContext = CorsairPluginContext<
	typeof WorkdayAdaptivePlanningSchema,
	WorkdayAdaptivePlanningPluginOptions,
	undefined,
	typeof workdayadaptiveplanningAuthConfig
>;

export type WorkdayAdaptivePlanningKeyBuilderContext = KeyBuilderContext<
	WorkdayAdaptivePlanningPluginOptions,
	typeof workdayadaptiveplanningAuthConfig
>;

export type WorkdayAdaptivePlanningBoundEndpoints = BindEndpoints<
	typeof workdayadaptiveplanningEndpointsNested
>;

export type WorkdayAdaptivePlanningEndpoints = {
	[Id in keyof WorkdayAdaptivePlanningEndpointOutputs]: CorsairEndpoint<
		WorkdayAdaptivePlanningContext,
		WorkdayAdaptivePlanningEndpointInputs[Id],
		WorkdayAdaptivePlanningEndpointOutputs[Id]
	>;
};

export { workdayadaptiveplanningEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const workdayadaptiveplanningEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof workdayadaptiveplanningEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWorkdayAdaptivePlanningPlugin<
	T extends WorkdayAdaptivePlanningPluginOptions,
> = CorsairPlugin<
	'workdayadaptiveplanning',
	typeof WorkdayAdaptivePlanningSchema,
	typeof workdayadaptiveplanningEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof workdayadaptiveplanningAuthConfig
>;

export type InternalWorkdayAdaptivePlanningPlugin =
	BaseWorkdayAdaptivePlanningPlugin<WorkdayAdaptivePlanningPluginOptions>;

export type ExternalWorkdayAdaptivePlanningPlugin<
	T extends WorkdayAdaptivePlanningPluginOptions,
> = BaseWorkdayAdaptivePlanningPlugin<T>;

export function workdayadaptiveplanning<
	const T extends WorkdayAdaptivePlanningPluginOptions,
>(
	// Safe: every WorkdayAdaptivePlanningPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: WorkdayAdaptivePlanningPluginOptions &
		T = {} as WorkdayAdaptivePlanningPluginOptions & T,
): ExternalWorkdayAdaptivePlanningPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'workdayadaptiveplanning',
		schema: WorkdayAdaptivePlanningSchema,
		options: options,
		hooks: options.hooks,
		endpoints: workdayadaptiveplanningEndpointsNested,
		webhooks: {},
		authConfig: workdayadaptiveplanningAuthConfig,
		endpointMeta: workdayadaptiveplanningEndpointMeta,
		endpointSchemas: workdayadaptiveplanningEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (
			ctx: WorkdayAdaptivePlanningKeyBuilderContext,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [token, instanceCode, baseUrl] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_instance_code?.()),
				tryGetStoredKey(() => ctx.keys?.get_api_base_url?.()),
			]);
			const useOptions = (ctx.tenantId ?? 'default') === 'default';
			const settings = {
				instanceCode:
					instanceCode ?? (useOptions ? options.instanceCode : undefined),
				baseUrl: baseUrl ?? (useOptions ? options.baseUrl : undefined),
			};
			if (token) return JSON.stringify({ token, ...settings });
			const [storedLogin, storedPassword] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_login?.()),
				tryGetStoredKey(() => ctx.keys?.get_password?.()),
			]);
			const login = storedLogin ?? (useOptions ? options.login : undefined);
			if (login && storedPassword)
				return JSON.stringify({ login, password: storedPassword, ...settings });
			if (useOptions && options.key)
				return JSON.stringify({ token: options.key, ...settings });
			if (login && useOptions && options.password)
				return JSON.stringify({
					login,
					password: options.password,
					...settings,
				});
			throw new AuthMissingError('workdayadaptiveplanning', 'api_key');
		},
	} satisfies InternalWorkdayAdaptivePlanningPlugin;
}

export {
	createWorkdayAdaptivePlanningOperation,
	getWorkdayAdaptivePlanningInputSchema,
	getWorkdayAdaptivePlanningOutputSchema,
	WORKDAYADAPTIVEPLANNING_OPERATION_IDS,
} from './endpoints';
export type {
	WorkdayAdaptivePlanningEndpointInputs,
	WorkdayAdaptivePlanningEndpointOutputs,
	WorkdayAdaptivePlanningJsonValue,
	WorkdayAdaptivePlanningOperationId,
} from './endpoints/types';
export {
	WorkdayAdaptivePlanningEndpointInputSchemas,
	WorkdayAdaptivePlanningEndpointOutputSchemas,
} from './endpoints/types';
