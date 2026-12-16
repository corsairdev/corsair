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
	dayforceEndpointSchemas,
	dayforceEndpointsNested,
	dayforceEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DayforceEndpointInputs,
	DayforceEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DayforceSchema } from './schema';

export type DayforcePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Password for the dedicated Dayforce Web Services account. */
	key?: string;
	/**
	 * Dayforce company namespace, used for the default tenant.
	 */
	companyId?: string;
	/** Dedicated Web Services username for the default tenant. */
	username?: string;
	/** Identity environment for the default tenant. */
	environment?: 'production' | 'test';
	hooks?: InternalDayforcePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof dayforceEndpointsNested>;
};

/** Password and connection details are stored per Dayforce account. */
export const dayforceAuthConfig = {
	api_key: { account: ['company_id', 'username', 'environment'] },
} as const satisfies PluginAuthConfig;

export type DayforceContext = CorsairPluginContext<
	typeof DayforceSchema,
	DayforcePluginOptions,
	undefined,
	typeof dayforceAuthConfig
>;

export type DayforceKeyBuilderContext = KeyBuilderContext<
	DayforcePluginOptions,
	typeof dayforceAuthConfig
>;

export type DayforceBoundEndpoints = BindEndpoints<
	typeof dayforceEndpointsNested
>;

export type DayforceEndpoints = {
	[Id in keyof DayforceEndpointOutputs]: CorsairEndpoint<
		DayforceContext,
		DayforceEndpointInputs[Id],
		DayforceEndpointOutputs[Id]
	>;
};

export { dayforceEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const dayforceEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof dayforceEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDayforcePlugin<T extends DayforcePluginOptions> = CorsairPlugin<
	'dayforce',
	typeof DayforceSchema,
	typeof dayforceEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof dayforceAuthConfig
>;

export type InternalDayforcePlugin = BaseDayforcePlugin<DayforcePluginOptions>;

export type ExternalDayforcePlugin<T extends DayforcePluginOptions> =
	BaseDayforcePlugin<T>;

export function dayforce<const T extends DayforcePluginOptions>(
	// Safe: every DayforcePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DayforcePluginOptions & T = {} as DayforcePluginOptions & T,
): ExternalDayforcePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'dayforce',
		schema: DayforceSchema,
		options: options,
		hooks: options.hooks,
		endpoints: dayforceEndpointsNested,
		webhooks: {},
		authConfig: dayforceAuthConfig,
		endpointMeta: dayforceEndpointMeta,
		endpointSchemas: dayforceEndpointSchemas,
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
		keyBuilder: async (ctx: DayforceKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				storedKey ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('dayforce', 'api_key');
			return key;
		},
	} satisfies InternalDayforcePlugin;
}

export {
	createDayforceOperation,
	DAYFORCE_OPERATION_IDS,
	getDayforceInputSchema,
	getDayforceOutputSchema,
} from './endpoints';
export type {
	DayforceEndpointInputs,
	DayforceEndpointOutputs,
	DayforceJsonValue,
	DayforceOperationId,
} from './endpoints/types';
export {
	DayforceEndpointInputSchemas,
	DayforceEndpointOutputSchemas,
} from './endpoints/types';
