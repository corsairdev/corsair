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
import type { CodemagicAuthOptions } from './auth';
import { codemagicAccountFields, resolveCodemagicTarget } from './auth';
import { tryGetStoredKey } from './client';
import {
	codemagicEndpointSchemas,
	codemagicEndpointsNested,
	codemagicEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CodemagicEndpointInputs,
	CodemagicEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CodemagicSchema } from './schema';

export type CodemagicPluginOptions = CodemagicAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Codemagic API token (Account settings > API token > Show). */
	key?: string;
	hooks?: InternalCodemagicPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof codemagicEndpointsNested>;
};

/**
 * One Codemagic API token per connected account (Account settings > API token).
 * It is sent as x-auth-token to both API hosts; nothing else is stored.
 */
export const codemagicAuthConfig = {
	api_key: {
		account: codemagicAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type CodemagicContext = CorsairPluginContext<
	typeof CodemagicSchema,
	CodemagicPluginOptions,
	undefined,
	typeof codemagicAuthConfig
>;

export type CodemagicKeyBuilderContext = KeyBuilderContext<
	CodemagicPluginOptions,
	typeof codemagicAuthConfig
>;

export type CodemagicBoundEndpoints = BindEndpoints<
	typeof codemagicEndpointsNested
>;

export type CodemagicEndpoints = {
	[Id in keyof CodemagicEndpointOutputs]: CorsairEndpoint<
		CodemagicContext,
		CodemagicEndpointInputs[Id],
		CodemagicEndpointOutputs[Id]
	>;
};

export { codemagicEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const codemagicEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof codemagicEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCodemagicPlugin<T extends CodemagicPluginOptions> =
	CorsairPlugin<
		'codemagic',
		typeof CodemagicSchema,
		typeof codemagicEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof codemagicAuthConfig
	>;

export type InternalCodemagicPlugin =
	BaseCodemagicPlugin<CodemagicPluginOptions>;

export type ExternalCodemagicPlugin<T extends CodemagicPluginOptions> =
	BaseCodemagicPlugin<T>;

export function codemagic<const T extends CodemagicPluginOptions>(
	// Safe: every CodemagicPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CodemagicPluginOptions & T = {} as CodemagicPluginOptions &
		T,
): ExternalCodemagicPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'codemagic',
		schema: CodemagicSchema,
		options: options,
		hooks: options.hooks,
		endpoints: codemagicEndpointsNested,
		webhooks: {},
		authConfig: codemagicAuthConfig,
		endpointMeta: codemagicEndpointMeta,
		endpointSchemas: codemagicEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: CodemagicKeyBuilderContext, source) => {
			const tenantOptions: CodemagicPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source !== 'endpoint') return '';
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the key cannot be used as configured.
				await resolveCodemagicTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('codemagic', 'api_key');
			await resolveCodemagicTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalCodemagicPlugin;
}

export {
	CODEMAGIC_OPERATION_IDS,
	createCodemagicOperation,
	getCodemagicInputSchema,
	getCodemagicOutputSchema,
} from './endpoints';
export type {
	CodemagicEndpointInputs,
	CodemagicEndpointOutputs,
	CodemagicJsonValue,
	CodemagicOperationId,
} from './endpoints/types';
export {
	CodemagicEndpointInputSchemas,
	CodemagicEndpointOutputSchemas,
} from './endpoints/types';
