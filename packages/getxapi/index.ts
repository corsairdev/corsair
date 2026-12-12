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
import { storedKey } from './client';
import {
	getxapiEndpointMeta as generatedEndpointMeta,
	getxapiEndpointSchemas,
	getxapiEndpointsNested,
} from './endpoints/catalog';
import type {
	GetxapiEndpointInputs,
	GetxapiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GetxapiSchema } from './schema';
import {
	authorizeGetxapiWebhook,
	getxapiTenantMatcher,
	getxapiWebhookMatcher,
	getxapiWebhookSchemas,
	getxapiWebhooks,
} from './webhooks';
export type GetxapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** GetXAPI API credential for the default tenant. */
	key?: string;
	/** Public callback routing id for the default tenant. */
	webhookAccountId?: string;
	/** Signing secrets indexed by the destination query value for the default tenant. */
	webhookSigningKeys?: Record<string, string>;
	webhookHooks?: InternalGetxapiPlugin['webhookHooks'];

	hooks?: InternalGetxapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof getxapiEndpointsNested>;
};

export const getxapiAuthConfig = {
	api_key: {
		account: ['webhook_account_id', 'webhook_signing_keys'] as const,
	},
} as const satisfies PluginAuthConfig;

export type GetxapiContext = CorsairPluginContext<
	typeof GetxapiSchema,
	GetxapiPluginOptions,
	undefined,
	typeof getxapiAuthConfig
>;

export type GetxapiKeyBuilderContext = KeyBuilderContext<
	GetxapiPluginOptions,
	typeof getxapiAuthConfig
>;

export type GetxapiBoundEndpoints = BindEndpoints<
	typeof getxapiEndpointsNested
>;

export type GetxapiEndpoints = {
	[Id in keyof GetxapiEndpointOutputs]: CorsairEndpoint<
		GetxapiContext,
		GetxapiEndpointInputs[Id],
		GetxapiEndpointOutputs[Id]
	>;
};

export { getxapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const getxapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof getxapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGetxapiPlugin<T extends GetxapiPluginOptions> = CorsairPlugin<
	'getxapi',
	typeof GetxapiSchema,
	typeof getxapiEndpointsNested,
	typeof getxapiWebhooks,
	T,
	typeof defaultAuthType,
	typeof getxapiAuthConfig
>;

export type InternalGetxapiPlugin = BaseGetxapiPlugin<GetxapiPluginOptions>;

export type ExternalGetxapiPlugin<T extends GetxapiPluginOptions> =
	BaseGetxapiPlugin<T>;

type WebhookHooks = NonNullable<InternalGetxapiPlugin['webhookHooks']>;
type Hook = NonNullable<WebhookHooks['posts']>['received'];

function guardHook(hook: Hook): Hook {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, args) => {
			const valid = await authorizeGetxapiWebhook(ctx, args).catch(() => false);
			return valid ? before(ctx, args) : { ctx, args, continue: true };
		},
	};
}

export function getxapi<const T extends GetxapiPluginOptions>(
	// Safe: every GetxapiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GetxapiPluginOptions & T = {} as GetxapiPluginOptions & T,
): ExternalGetxapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'getxapi',
		schema: GetxapiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: getxapiEndpointsNested,
		webhooks: getxapiWebhooks,
		webhookSchemas: getxapiWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			posts: { received: guardHook(options.webhookHooks.posts?.received) },
			monitoring: {
				tested: guardHook(options.webhookHooks.monitoring?.tested),
			},
		},
		authConfig: getxapiAuthConfig,
		endpointMeta: getxapiEndpointMeta,
		endpointSchemas: getxapiEndpointSchemas,
		pluginWebhookMatcher: getxapiWebhookMatcher,
		pluginTenantWebhookMatcher: getxapiTenantMatcher,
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
		keyBuilder: async (ctx: GetxapiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('getxapi', 'api_key');
			return token.trim();
		},
	} satisfies InternalGetxapiPlugin;
}

export {
	createGetxapiOperation,
	GETXAPI_OPERATION_IDS,
	getGetxapiInputSchema,
	getGetxapiOutputSchema,
} from './endpoints';
export type {
	GetxapiEndpointInputs,
	GetxapiEndpointOutputs,
	GetxapiJsonValue,
	GetxapiOperationId,
} from './endpoints/types';
export {
	GetxapiEndpointInputSchemas,
	GetxapiEndpointOutputSchemas,
} from './endpoints/types';
