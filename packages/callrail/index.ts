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
import type { CallRailAuthOptions } from './auth';
import { callrailAccountFields } from './auth';
import { tryGetStoredKey } from './client';
import {
	callrailEndpointSchemas,
	callrailEndpointsNested,
	callrailEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CallRailEndpointInputs,
	CallRailEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CallRailSchema } from './schema';
import {
	callrailWebhookSchemas,
	callrailWebhooksNested,
	matchCallRailTenant,
	matchCallRailWebhook,
} from './webhooks';

export type CallRailPluginOptions = CallRailAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** A CallRail API key from the connected CallRail user. */
	key?: string;
	hooks?: InternalCallRailPlugin['hooks'];
	webhookHooks?: InternalCallRailPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof callrailEndpointsNested>;
};

export const callrailAuthConfig = {
	api_key: {
		account: callrailAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type CallRailContext = CorsairPluginContext<
	typeof CallRailSchema,
	CallRailPluginOptions,
	undefined,
	typeof callrailAuthConfig
>;

export type CallRailKeyBuilderContext = KeyBuilderContext<
	CallRailPluginOptions,
	typeof callrailAuthConfig
>;

export type CallRailBoundEndpoints = BindEndpoints<
	typeof callrailEndpointsNested
>;

export type CallRailEndpoints = {
	[Id in keyof CallRailEndpointOutputs]: CorsairEndpoint<
		CallRailContext,
		CallRailEndpointInputs[Id],
		CallRailEndpointOutputs[Id]
	>;
};

export { callrailEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const callrailEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof callrailEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCallRailPlugin<T extends CallRailPluginOptions> = CorsairPlugin<
	'callrail',
	typeof CallRailSchema,
	typeof callrailEndpointsNested,
	typeof callrailWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof callrailAuthConfig
>;

export type InternalCallRailPlugin = BaseCallRailPlugin<CallRailPluginOptions>;

export type ExternalCallRailPlugin<T extends CallRailPluginOptions> =
	BaseCallRailPlugin<T>;

export function callrail<const T extends CallRailPluginOptions>(
	// Safe: every CallRailPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CallRailPluginOptions & T = {} as CallRailPluginOptions & T,
): ExternalCallRailPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'callrail',
		schema: CallRailSchema,
		options: options,
		hooks: options.hooks,
		endpoints: callrailEndpointsNested,
		webhooks: callrailWebhooksNested,
		webhookSchemas: callrailWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: callrailAuthConfig,
		endpointMeta: callrailEndpointMeta,
		endpointSchemas: callrailEndpointSchemas,
		pluginWebhookMatcher: matchCallRailWebhook,
		pluginTenantWebhookMatcher: matchCallRailTenant,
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
						([name]) => !(name in callerHandlers),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: CallRailKeyBuilderContext, source) => {
			if (source === 'webhook') {
				return (
					(ctx.tenantId === 'default' ? options.webhookSecret : undefined) ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			if (ctx.tenantId === 'default' && options.key) return options.key;
			const storedKey = await tryGetStoredKey(() => ctx.keys.get_api_key());
			if (!storedKey) throw new AuthMissingError('callrail', 'api_key');
			return storedKey;
		},
	} satisfies InternalCallRailPlugin;
}

export {
	CALLRAIL_OPERATION_IDS,
	createCallRailOperation,
	getCallRailInputSchema,
	getCallRailOutputSchema,
} from './endpoints';
export type {
	CallRailEndpointInputs,
	CallRailEndpointOutputs,
	CallRailJsonValue,
	CallRailOperationId,
} from './endpoints/types';
export {
	CallRailEndpointInputSchemas,
	CallRailEndpointOutputSchemas,
} from './endpoints/types';
