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
	anydbEndpointSchemas,
	anydbEndpointsNested,
	anydbEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AnyDBEndpointInputs,
	AnyDBEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AnyDBSchema } from './schema';
import {
	anydbWebhookSchemas,
	anydbWebhooks,
	matchAnyDBWebhook,
} from './webhooks';

export type AnyDBPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the AnyDB API key from Profile → Integrations with the matching account email. */
	key?: string;
	/** Email matching the API key. */
	email?: string;
	/** HTTPS origin for a private AnyDB deployment. */
	apiOrigin?: string;
	/** Signing secret shown when the default account registers a webhook. */
	webhookSecret?: string;
	webhookHooks?: InternalAnyDBPlugin['webhookHooks'];

	hooks?: InternalAnyDBPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof anydbEndpointsNested>;
};

/** One API key per connected account, sent in the `x-anydb-api-key` header. */
export const anydbAuthConfig = {
	api_key: { account: ['email', 'api_origin', 'webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

export type AnyDBContext = CorsairPluginContext<
	typeof AnyDBSchema,
	AnyDBPluginOptions,
	undefined,
	typeof anydbAuthConfig
>;

export type AnyDBKeyBuilderContext = KeyBuilderContext<
	AnyDBPluginOptions,
	typeof anydbAuthConfig
>;

export type AnyDBBoundEndpoints = BindEndpoints<typeof anydbEndpointsNested>;

export type AnyDBEndpoints = {
	[Id in keyof AnyDBEndpointOutputs]: CorsairEndpoint<
		AnyDBContext,
		AnyDBEndpointInputs[Id],
		AnyDBEndpointOutputs[Id]
	>;
};

export { anydbEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const anydbEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof anydbEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAnyDBPlugin<T extends AnyDBPluginOptions> = CorsairPlugin<
	'anydb',
	typeof AnyDBSchema,
	typeof anydbEndpointsNested,
	typeof anydbWebhooks,
	T,
	typeof defaultAuthType,
	typeof anydbAuthConfig
>;

export type InternalAnyDBPlugin = BaseAnyDBPlugin<AnyDBPluginOptions>;

export type ExternalAnyDBPlugin<T extends AnyDBPluginOptions> =
	BaseAnyDBPlugin<T>;

export function anydb<const T extends AnyDBPluginOptions>(
	// Safe: every AnyDBPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AnyDBPluginOptions & T = {} as AnyDBPluginOptions & T,
): ExternalAnyDBPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'anydb',
		schema: AnyDBSchema,
		options: options,
		hooks: options.hooks,
		endpoints: anydbEndpointsNested,
		webhooks: anydbWebhooks,
		webhookSchemas: anydbWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: anydbAuthConfig,
		endpointMeta: anydbEndpointMeta,
		endpointSchemas: anydbEndpointSchemas,
		pluginWebhookMatcher: matchAnyDBWebhook,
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
		keyBuilder: async (ctx: AnyDBKeyBuilderContext, source) => {
			const defaults: AnyDBPluginOptions =
				ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(async () =>
						ctx.keys?.get_webhook_secret?.(),
					)) ||
					defaults.webhookSecret ||
					''
				);
			}
			const [storedKey, storedEmail] = await Promise.all([
				tryGetStoredKey(async () => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(async () => ctx.keys?.get_email?.()),
			]);
			const apiKey = storedKey || defaults.key;
			const email = storedEmail || defaults.email;
			if (!apiKey || !email) throw new AuthMissingError('anydb', 'api_key');
			return JSON.stringify({ apiKey, email });
		},
	} satisfies InternalAnyDBPlugin;
}

export {
	ANYDB_OPERATION_IDS,
	createAnyDBOperation,
	getAnyDBInputSchema,
	getAnyDBOutputSchema,
} from './endpoints';
export type {
	AnyDBEndpointInputs,
	AnyDBEndpointOutputs,
	AnyDBJsonValue,
	AnyDBOperationId,
} from './endpoints/types';
export {
	AnyDBEndpointInputSchemas,
	AnyDBEndpointOutputSchemas,
} from './endpoints/types';
