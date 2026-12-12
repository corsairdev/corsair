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
	domoEndpointSchemas,
	domoEndpointsNested,
	domoEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DomoEndpointInputs,
	DomoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DomoSchema } from './schema';
import { domoBearer } from './token';

export type DomoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Domo OAuth client secret. Store the matching client ID and required OAuth scopes for the same account. */
	key?: string;
	/** OAuth client ID paired with the client secret. */
	clientId?: string;
	/** Space-separated subset of client scopes. Omit to use the client’s configured scopes. */
	scopes?: string;
	hooks?: InternalDomoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof domoEndpointsNested>;
};

/** Stored credentials for the Domo OAuth client credentials grant. */
export const domoAuthConfig = {
	api_key: { account: ['client_id', 'scopes'] },
} as const satisfies PluginAuthConfig;

export type DomoContext = CorsairPluginContext<
	typeof DomoSchema,
	DomoPluginOptions,
	undefined,
	typeof domoAuthConfig
>;

export type DomoKeyBuilderContext = KeyBuilderContext<
	DomoPluginOptions,
	typeof domoAuthConfig
>;

export type DomoBoundEndpoints = BindEndpoints<typeof domoEndpointsNested>;

export type DomoEndpoints = {
	[Id in keyof DomoEndpointOutputs]: CorsairEndpoint<
		DomoContext,
		DomoEndpointInputs[Id],
		DomoEndpointOutputs[Id]
	>;
};

export { domoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const domoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof domoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDomoPlugin<T extends DomoPluginOptions> = CorsairPlugin<
	'domo',
	typeof DomoSchema,
	typeof domoEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof domoAuthConfig
>;

export type InternalDomoPlugin = BaseDomoPlugin<DomoPluginOptions>;

export type ExternalDomoPlugin<T extends DomoPluginOptions> = BaseDomoPlugin<T>;

export function domo<const T extends DomoPluginOptions>(
	// Safe: every DomoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DomoPluginOptions & T = {} as DomoPluginOptions & T,
): ExternalDomoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'domo',
		schema: DomoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: domoEndpointsNested,
		webhooks: {},
		authConfig: domoAuthConfig,
		endpointMeta: domoEndpointMeta,
		endpointSchemas: domoEndpointSchemas,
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
		keyBuilder: async (ctx: DomoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const [storedSecret, storedClientId, storedScopes] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
				tryGetStoredKey(() => ctx.keys?.get_scopes?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' && !storedSecret && !storedClientId;
			const secret = fallback ? options.key : storedSecret;
			const clientId = fallback ? options.clientId : storedClientId;
			const scopes = (fallback ? options.scopes : storedScopes) ?? '';
			if (!secret || !clientId) throw new AuthMissingError('domo', 'api_key');
			return domoBearer(ctx.tenantId, clientId, secret, scopes);
		},
	} satisfies InternalDomoPlugin;
}

export {
	createDomoOperation,
	DOMO_OPERATION_IDS,
	getDomoInputSchema,
	getDomoOutputSchema,
} from './endpoints';
export type {
	DomoEndpointInputs,
	DomoEndpointOutputs,
	DomoJsonValue,
	DomoOperationId,
} from './endpoints/types';
export {
	DomoEndpointInputSchemas,
	DomoEndpointOutputSchemas,
} from './endpoints/types';
