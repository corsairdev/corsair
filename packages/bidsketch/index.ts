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
	bidsketchEndpointSchemas,
	bidsketchEndpointsNested,
	bidsketchEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	BidsketchEndpointInputs,
	BidsketchEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BidsketchSchema } from './schema';

export type BidsketchPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an account API token from Account Settings, API & Integration. */
	key?: string;
	hooks?: InternalBidsketchPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof bidsketchEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const bidsketchAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BidsketchContext = CorsairPluginContext<
	typeof BidsketchSchema,
	BidsketchPluginOptions,
	undefined,
	typeof bidsketchAuthConfig
>;

export type BidsketchKeyBuilderContext = KeyBuilderContext<
	BidsketchPluginOptions,
	typeof bidsketchAuthConfig
>;

export type BidsketchBoundEndpoints = BindEndpoints<
	typeof bidsketchEndpointsNested
>;

export type BidsketchEndpoints = {
	[Id in keyof BidsketchEndpointOutputs]: CorsairEndpoint<
		BidsketchContext,
		BidsketchEndpointInputs[Id],
		BidsketchEndpointOutputs[Id]
	>;
};

export { bidsketchEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const bidsketchEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof bidsketchEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseBidsketchPlugin<T extends BidsketchPluginOptions> =
	CorsairPlugin<
		'bidsketch',
		typeof BidsketchSchema,
		typeof bidsketchEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof bidsketchAuthConfig
	>;

export type InternalBidsketchPlugin =
	BaseBidsketchPlugin<BidsketchPluginOptions>;

export type ExternalBidsketchPlugin<T extends BidsketchPluginOptions> =
	BaseBidsketchPlugin<T>;

export function bidsketch<const T extends BidsketchPluginOptions>(
	// Safe: every BidsketchPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: BidsketchPluginOptions & T = {} as BidsketchPluginOptions &
		T,
): ExternalBidsketchPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'bidsketch',
		schema: BidsketchSchema,
		options: options,
		hooks: options.hooks,
		endpoints: bidsketchEndpointsNested,
		webhooks: {},
		authConfig: bidsketchAuthConfig,
		endpointMeta: bidsketchEndpointMeta,
		endpointSchemas: bidsketchEndpointSchemas,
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
		keyBuilder: async (ctx: BidsketchKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const fallback =
				(ctx.tenantId ?? 'default') === 'default' ? options.key : undefined;
			const key =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ?? fallback;
			if (!key) throw new AuthMissingError('bidsketch', 'api_key');
			return key;
		},
	} satisfies InternalBidsketchPlugin;
}

export {
	BIDSKETCH_OPERATION_IDS,
	createBidsketchOperation,
	getBidsketchInputSchema,
	getBidsketchOutputSchema,
} from './endpoints';
export type {
	BidsketchEndpointInputs,
	BidsketchEndpointOutputs,
	BidsketchJsonValue,
	BidsketchOperationId,
} from './endpoints/types';
export {
	BidsketchEndpointInputSchemas,
	BidsketchEndpointOutputSchemas,
} from './endpoints/types';
