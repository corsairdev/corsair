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
import { resolveManagedAccessToken } from 'corsair/hub';
import type { PrintfulAuthOptions } from './auth';
import { printfulAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	printfulEndpointMeta as generatedEndpointMeta,
	printfulEndpointSchemas,
	printfulEndpointsNested,
} from './endpoints/catalog';
import type {
	PrintfulEndpointInputs,
	PrintfulEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PrintfulSchema } from './schema';
import {
	matchPrintfulTenantWebhook,
	matchPrintfulWebhook,
	printfulWebhookSchemas,
	printfulWebhooks,
	protectPrintfulWebhookHooks,
} from './webhooks';

export type PrintfulPluginOptions = PrintfulAuthOptions & {
	authType?: PickAuth<'api_key' | 'managed'>;
	/** Private token from the Printful Developer Portal. Used by `api_key` only. */
	key?: string;
	hooks?: InternalPrintfulPlugin['hooks'];
	webhookHooks?: InternalPrintfulPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof printfulEndpointsNested>;
};

/**
 * `managed` is Corsair's Printful app through Hub: the person picks one store,
 * and Hub renews its one-hour token. `api_key` is one key per connected account. Store-level tokens select a single store automatically, so the account stores it
 * beside the key (auth.ts reads it).
 */
export const printfulAuthConfig = {
	api_key: {
		account: printfulAccountFields,
	},
	managed: {
		account: printfulAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type PrintfulContext = CorsairPluginContext<
	typeof PrintfulSchema,
	PrintfulPluginOptions,
	undefined,
	typeof printfulAuthConfig
>;

export type PrintfulKeyBuilderContext = KeyBuilderContext<
	PrintfulPluginOptions,
	typeof printfulAuthConfig
>;

export type PrintfulBoundEndpoints = BindEndpoints<
	typeof printfulEndpointsNested
>;

export type PrintfulEndpoints = {
	[Id in keyof PrintfulEndpointOutputs]: CorsairEndpoint<
		PrintfulContext,
		PrintfulEndpointInputs[Id],
		PrintfulEndpointOutputs[Id]
	>;
};

export { printfulEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const printfulEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof printfulEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePrintfulPlugin<T extends PrintfulPluginOptions> = CorsairPlugin<
	'printful',
	typeof PrintfulSchema,
	typeof printfulEndpointsNested,
	typeof printfulWebhooks,
	T,
	typeof defaultAuthType,
	typeof printfulAuthConfig
>;

export type InternalPrintfulPlugin = BasePrintfulPlugin<PrintfulPluginOptions>;

export type ExternalPrintfulPlugin<T extends PrintfulPluginOptions> =
	BasePrintfulPlugin<T>;

export function printful<const T extends PrintfulPluginOptions>(
	// Safe: every PrintfulPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PrintfulPluginOptions & T = {} as PrintfulPluginOptions & T,
): ExternalPrintfulPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'printful',
		schema: PrintfulSchema,
		options: options,
		hooks: options.hooks,
		endpoints: printfulEndpointsNested,
		webhooks: printfulWebhooks,
		webhookSchemas: printfulWebhookSchemas,
		webhookHooks: protectPrintfulWebhookHooks(options.webhookHooks),
		authConfig: printfulAuthConfig,
		endpointMeta: printfulEndpointMeta,
		endpointSchemas: printfulEndpointSchemas,
		pluginWebhookMatcher: matchPrintfulWebhook,
		pluginTenantWebhookMatcher: matchPrintfulTenantWebhook,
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
		keyBuilder: async (ctx: PrintfulKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const secret =
					(isDefaultTenant ? options.webhookSecret?.trim() : undefined) ||
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()));
				if (!secret)
					throw new AuthMissingError('printful', 'webhook_signature');
				return secret;
			}
			// Core leaves ctx.authType unset without account storage: a managed
			// configuration still never falls back to options.key.
			if (ctx.authType === undefined && options.authType === 'managed') {
				// The narrowed ctx is `never` here (no auth type matches undefined), so
				// it is read as a plain record; `unknown`: only presence matters.
				if (!(ctx as { keys?: unknown }).keys)
					throw new AuthMissingError('printful', 'managed');
				return resolveManagedAccessToken(ctx, 'printful');
			}
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'printful');
			}
			if (isDefaultTenant && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('printful', 'api_key');
			return storedKey;
		},
	} satisfies InternalPrintfulPlugin;
}

export {
	createPrintfulOperation,
	getPrintfulInputSchema,
	getPrintfulOutputSchema,
	PRINTFUL_OPERATION_IDS,
} from './endpoints';
export type {
	PrintfulEndpointInputs,
	PrintfulEndpointOutputs,
	PrintfulJsonValue,
	PrintfulOperationId,
} from './endpoints/types';
export {
	PrintfulEndpointInputSchemas,
	PrintfulEndpointOutputSchemas,
} from './endpoints/types';
