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
import { siteOrigin, tryGetStoredKey } from './client';
import {
	brilliantdirectoriesEndpointSchemas,
	brilliantdirectoriesEndpointsNested,
	brilliantdirectoriesEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BrilliantdirectoriesEndpointInputs,
	BrilliantdirectoriesEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BrilliantdirectoriesSchema } from './schema';

export type BrilliantdirectoriesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate a site-scoped API key under Developer Hub, Manage API Keys. */
	key?: string;
	/** Public origin of the Brilliant Directories site for the default tenant. */
	siteUrl?: string;
	hooks?: InternalBrilliantdirectoriesPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof brilliantdirectoriesEndpointsNested
	>;
};

/** One API key per connected account, sent in the `X-Api-Key` header. */
export const brilliantdirectoriesAuthConfig = {
	api_key: { account: ['site_url'] as const },
} as const satisfies PluginAuthConfig;

export type BrilliantdirectoriesContext = CorsairPluginContext<
	typeof BrilliantdirectoriesSchema,
	BrilliantdirectoriesPluginOptions,
	undefined,
	typeof brilliantdirectoriesAuthConfig
>;

export type BrilliantdirectoriesKeyBuilderContext = KeyBuilderContext<
	BrilliantdirectoriesPluginOptions,
	typeof brilliantdirectoriesAuthConfig
>;

export type BrilliantdirectoriesBoundEndpoints = BindEndpoints<
	typeof brilliantdirectoriesEndpointsNested
>;

export type BrilliantdirectoriesEndpoints = {
	[Id in keyof BrilliantdirectoriesEndpointOutputs]: CorsairEndpoint<
		BrilliantdirectoriesContext,
		BrilliantdirectoriesEndpointInputs[Id],
		BrilliantdirectoriesEndpointOutputs[Id]
	>;
};

export { brilliantdirectoriesEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const brilliantdirectoriesEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof brilliantdirectoriesEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBrilliantdirectoriesPlugin<
	T extends BrilliantdirectoriesPluginOptions,
> = CorsairPlugin<
	'brilliantdirectories',
	typeof BrilliantdirectoriesSchema,
	typeof brilliantdirectoriesEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof brilliantdirectoriesAuthConfig
>;

export type InternalBrilliantdirectoriesPlugin =
	BaseBrilliantdirectoriesPlugin<BrilliantdirectoriesPluginOptions>;

export type ExternalBrilliantdirectoriesPlugin<
	T extends BrilliantdirectoriesPluginOptions,
> = BaseBrilliantdirectoriesPlugin<T>;

export function brilliantdirectories<
	const T extends BrilliantdirectoriesPluginOptions,
>(
	// Safe: every BrilliantdirectoriesPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BrilliantdirectoriesPluginOptions &
		T = {} as BrilliantdirectoriesPluginOptions & T,
): ExternalBrilliantdirectoriesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'brilliantdirectories',
		schema: BrilliantdirectoriesSchema,
		options: options,
		hooks: options.hooks,
		endpoints: brilliantdirectoriesEndpointsNested,
		webhooks: {},
		authConfig: brilliantdirectoriesAuthConfig,
		endpointMeta: brilliantdirectoriesEndpointMeta,
		endpointSchemas: brilliantdirectoriesEndpointSchemas,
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
		keyBuilder: async (ctx: BrilliantdirectoriesKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const defaults =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [storedKey, storedSite] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_site_url?.()),
			]);
			const key = storedKey ?? defaults?.key;
			if (!key) throw new AuthMissingError('brilliantdirectories', 'api_key');
			const siteUrl = storedSite ?? defaults?.siteUrl;
			if (!siteUrl)
				throw new Error(
					'Set the Brilliant Directories site URL for this account',
				);
			return JSON.stringify({ key, origin: siteOrigin(siteUrl) });
		},
	} satisfies InternalBrilliantdirectoriesPlugin;
}

export {
	BRILLIANTDIRECTORIES_OPERATION_IDS,
	createBrilliantdirectoriesOperation,
	getBrilliantdirectoriesInputSchema,
	getBrilliantdirectoriesOutputSchema,
} from './endpoints';
export type {
	BrilliantdirectoriesEndpointInputs,
	BrilliantdirectoriesEndpointOutputs,
	BrilliantdirectoriesJsonValue,
	BrilliantdirectoriesOperationId,
} from './endpoints/types';
export {
	BrilliantdirectoriesEndpointInputSchemas,
	BrilliantdirectoriesEndpointOutputSchemas,
} from './endpoints/types';
