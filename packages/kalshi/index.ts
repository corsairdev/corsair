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
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { KalshiEnvironment } from './client';
import { serializeKalshiCredentials } from './client';
import {
	kalshiEndpointMeta as generatedEndpointMeta,
	kalshiEndpointSchemas,
	kalshiEndpointsNested,
} from './endpoints/catalog';
import type {
	KalshiEndpointInputs,
	KalshiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { KalshiSchema } from './schema';

async function tryGetStoredKey(
	read: () => Promise<string | null | undefined>,
): Promise<string | null> {
	try {
		return (await read()) ?? null;
	} catch {
		return null;
	}
}

export type KalshiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Kalshi API key ID (a UUID). */
	keyId?: string;
	/** RSA or Ed25519 private key in PEM format. */
	privateKey?: string;
	/**
	 * Which Kalshi environment to call. Use `demo` to try order endpoints with
	 * play money; `production` places real orders. Defaults to `production`.
	 */
	environment?: KalshiEnvironment;
	hooks?: InternalKalshiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kalshiEndpointsNested>;
};

export const kalshiAuthConfig = {
	api_key: {
		// `api_key` holds the key ID; the PEM private key is a second field.
		account: ['private_key'] as const,
	},
} as const satisfies PluginAuthConfig;

export type KalshiContext = CorsairPluginContext<
	typeof KalshiSchema,
	KalshiPluginOptions,
	undefined,
	typeof kalshiAuthConfig
>;

export type KalshiKeyBuilderContext = KeyBuilderContext<
	KalshiPluginOptions,
	typeof kalshiAuthConfig
>;

export type KalshiBoundEndpoints = BindEndpoints<typeof kalshiEndpointsNested>;

// Kalshi sends no webhooks (it streams over WebSockets instead).
const kalshiWebhooksNested = {} as const;

export type KalshiBoundWebhooks = BindWebhooks<typeof kalshiWebhooksNested>;

export type KalshiEndpoints = {
	[Id in keyof KalshiEndpointOutputs]: CorsairEndpoint<
		KalshiContext,
		KalshiEndpointInputs[Id],
		KalshiEndpointOutputs[Id]
	>;
};

export { kalshiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const kalshiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof kalshiEndpointsNested
	>;

const kalshiWebhookSchemas = {} as const satisfies RequiredPluginWebhookSchemas<
	typeof kalshiWebhooksNested
>;

const defaultAuthType = 'api_key' as const;

export type BaseKalshiPlugin<T extends KalshiPluginOptions> = CorsairPlugin<
	'kalshi',
	typeof KalshiSchema,
	typeof kalshiEndpointsNested,
	typeof kalshiWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof kalshiAuthConfig
>;

export type InternalKalshiPlugin = BaseKalshiPlugin<KalshiPluginOptions>;

export type ExternalKalshiPlugin<T extends KalshiPluginOptions> =
	BaseKalshiPlugin<T>;

export function kalshi<const T extends KalshiPluginOptions>(
	// Safe: every KalshiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: KalshiPluginOptions & T = {} as KalshiPluginOptions & T,
): ExternalKalshiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'kalshi',
		authConfig: kalshiAuthConfig,
		schema: KalshiSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: kalshiEndpointsNested,
		webhooks: kalshiWebhooksNested,
		endpointMeta: kalshiEndpointMeta,
		endpointSchemas: kalshiEndpointSchemas,
		webhookSchemas: kalshiWebhookSchemas,
		pluginWebhookMatcher: undefined,
		// Keep DEFAULT last: it always matches, so any handler after it never runs.
		// The caller's DEFAULT is taken out before spreading: re-assigning it after
		// the spread would keep its key wherever the caller put it.
		errorHandlers: (() => {
			const { DEFAULT: defaultHandler, ...specificDefaults } = errorHandlers;
			const { DEFAULT: customDefault, ...customSpecific } =
				options.errorHandlers ?? {};
			return {
				...specificDefaults,
				...customSpecific,
				DEFAULT: customDefault ?? defaultHandler,
			};
		})(),
		keyBuilder: async (ctx: KalshiKeyBuilderContext, source) => {
			if (source !== 'endpoint') {
				throw new AuthMissingError('kalshi', 'api_key');
			}

			const environment = options.environment ?? 'production';

			if (options.keyId && options.privateKey) {
				return serializeKalshiCredentials({
					keyId: options.keyId,
					privateKey: options.privateKey,
					environment,
				});
			}

			if (ctx.authType === 'api_key') {
				// A store with no key for this account throws rather than
				// answering null (without a database the key store throws as
				// soon as it's read); either way the call is unsigned below.
				const [keyId, privateKey] = await Promise.all([
					tryGetStoredKey(() => ctx.keys.get_api_key()),
					tryGetStoredKey(() => ctx.keys.get_private_key()),
				]);
				if (keyId && privateKey) {
					return serializeKalshiCredentials({
						keyId,
						privateKey,
						environment,
					});
				}
			}

			// No key: public market data still runs (unsigned) against the
			// chosen environment; signed operations raise AuthMissingError when
			// they're called (endpoints/operations.ts).
			return JSON.stringify({ environment });
		},
	} satisfies InternalKalshiPlugin;
}

export type { KalshiCredentials, KalshiEnvironment } from './client';
export {
	createKalshiOperation,
	getKalshiInputSchema,
	getKalshiOutputSchema,
	KALSHI_OPERATION_IDS,
} from './endpoints';
export type * from './endpoints/legacy-types';
export type {
	KalshiEndpointInputs,
	KalshiEndpointOutputs,
	KalshiJsonValue,
	KalshiOperationId,
} from './endpoints/types';
export {
	KalshiEndpointInputSchemas,
	KalshiEndpointOutputSchemas,
} from './endpoints/types';
