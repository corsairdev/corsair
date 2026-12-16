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
	centralstationcrmEndpointSchemas,
	centralstationcrmEndpointsNested,
	centralstationcrmEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CentralStationCRMEndpointInputs,
	CentralStationCRMEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CentralStationCRMSchema } from './schema';

export type CentralStationCRMPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an API key in My settings and enter your CentralStationCRM account name. */
	key?: string;
	/** Workspace name from its centralstationcrm.net URL. */
	accountName?: string;
	hooks?: InternalCentralStationCRMPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof centralstationcrmEndpointsNested
	>;
};

/** One API key per connected account, sent in the `X-apikey` header. */
export const centralstationcrmAuthConfig = {
	api_key: { account: ['account_name'] as const },
} as const satisfies PluginAuthConfig;

export type CentralStationCRMContext = CorsairPluginContext<
	typeof CentralStationCRMSchema,
	CentralStationCRMPluginOptions,
	undefined,
	typeof centralstationcrmAuthConfig
>;

export type CentralStationCRMKeyBuilderContext = KeyBuilderContext<
	CentralStationCRMPluginOptions,
	typeof centralstationcrmAuthConfig
>;

export type CentralStationCRMBoundEndpoints = BindEndpoints<
	typeof centralstationcrmEndpointsNested
>;

export type CentralStationCRMEndpoints = {
	[Id in keyof CentralStationCRMEndpointOutputs]: CorsairEndpoint<
		CentralStationCRMContext,
		CentralStationCRMEndpointInputs[Id],
		CentralStationCRMEndpointOutputs[Id]
	>;
};

export { centralstationcrmEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const centralstationcrmEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof centralstationcrmEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCentralStationCRMPlugin<
	T extends CentralStationCRMPluginOptions,
> = CorsairPlugin<
	'centralstationcrm',
	typeof CentralStationCRMSchema,
	typeof centralstationcrmEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof centralstationcrmAuthConfig
>;

export type InternalCentralStationCRMPlugin =
	BaseCentralStationCRMPlugin<CentralStationCRMPluginOptions>;

export type ExternalCentralStationCRMPlugin<
	T extends CentralStationCRMPluginOptions,
> = BaseCentralStationCRMPlugin<T>;

export function centralstationcrm<
	const T extends CentralStationCRMPluginOptions,
>(
	// Safe: every CentralStationCRMPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CentralStationCRMPluginOptions &
		T = {} as CentralStationCRMPluginOptions & T,
): ExternalCentralStationCRMPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'centralstationcrm',
		schema: CentralStationCRMSchema,
		options: options,
		hooks: options.hooks,
		endpoints: centralstationcrmEndpointsNested,
		webhooks: {},
		authConfig: centralstationcrmAuthConfig,
		endpointMeta: centralstationcrmEndpointMeta,
		endpointSchemas: centralstationcrmEndpointSchemas,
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
		keyBuilder: async (ctx: CentralStationCRMKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const token =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!token) throw new AuthMissingError('centralstationcrm', 'api_key');
			return token;
		},
	} satisfies InternalCentralStationCRMPlugin;
}

export {
	CENTRALSTATIONCRM_OPERATION_IDS,
	createCentralStationCRMOperation,
	getCentralStationCRMInputSchema,
	getCentralStationCRMOutputSchema,
} from './endpoints';
export type {
	CentralStationCRMEndpointInputs,
	CentralStationCRMEndpointOutputs,
	CentralStationCRMJsonValue,
	CentralStationCRMOperationId,
} from './endpoints/types';
export {
	CentralStationCRMEndpointInputSchemas,
	CentralStationCRMEndpointOutputSchemas,
} from './endpoints/types';
