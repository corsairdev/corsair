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
	piapiEndpointMeta as generatedEndpointMeta,
	piapiEndpointSchemas,
	piapiEndpointsNested,
} from './endpoints/catalog';
import type {
	PiapiEndpointInputs,
	PiapiEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PiapiSchema } from './schema';
import {
	authorizePiapiWebhook,
	piapiTenantMatcher,
	piapiWebhookMatcher,
	piapiWebhookSchemas,
	piapiWebhooks,
} from './webhooks';
export type PiapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** PiAPI API credential for the default tenant. */
	key?: string;
	webhookAccountId?: string;
	webhookEndpoint?: string;
	webhookSecret?: string;
	webhookHooks?: InternalPiapiPlugin['webhookHooks'];

	hooks?: InternalPiapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof piapiEndpointsNested>;
};

export const piapiAuthConfig = {
	api_key: {
		account: ['webhook_account_id', 'webhook_endpoint'] as const,
	},
} as const satisfies PluginAuthConfig;

export type PiapiContext = CorsairPluginContext<
	typeof PiapiSchema,
	PiapiPluginOptions,
	undefined,
	typeof piapiAuthConfig
>;

export type PiapiKeyBuilderContext = KeyBuilderContext<
	PiapiPluginOptions,
	typeof piapiAuthConfig
>;

export type PiapiBoundEndpoints = BindEndpoints<typeof piapiEndpointsNested>;

export type PiapiEndpoints = {
	[Id in keyof PiapiEndpointOutputs]: CorsairEndpoint<
		PiapiContext,
		PiapiEndpointInputs[Id],
		PiapiEndpointOutputs[Id]
	>;
};

export { piapiEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const piapiEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof piapiEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePiapiPlugin<T extends PiapiPluginOptions> = CorsairPlugin<
	'piapi',
	typeof PiapiSchema,
	typeof piapiEndpointsNested,
	typeof piapiWebhooks,
	T,
	typeof defaultAuthType,
	typeof piapiAuthConfig
>;

export type InternalPiapiPlugin = BasePiapiPlugin<PiapiPluginOptions>;

export type ExternalPiapiPlugin<T extends PiapiPluginOptions> =
	BasePiapiPlugin<T>;

type WebhookHooks = NonNullable<InternalPiapiPlugin['webhookHooks']>;
type Hook = NonNullable<WebhookHooks['tasks']>['completed'];
function guardHook(hook: Hook): Hook {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, args) => {
			const valid = await authorizePiapiWebhook(ctx, args).catch(() => false);
			return valid ? before(ctx, args) : { ctx, args, continue: true };
		},
	};
}

export function piapi<const T extends PiapiPluginOptions>(
	// Safe: every PiapiPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PiapiPluginOptions & T = {} as PiapiPluginOptions & T,
): ExternalPiapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'piapi',
		schema: PiapiSchema,
		options: options,
		hooks: options.hooks,
		endpoints: piapiEndpointsNested,
		webhooks: piapiWebhooks,
		webhookSchemas: piapiWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			tasks: {
				pending: guardHook(options.webhookHooks.tasks?.pending),
				processing: guardHook(options.webhookHooks.tasks?.processing),
				completed: guardHook(options.webhookHooks.tasks?.completed),
				failed: guardHook(options.webhookHooks.tasks?.failed),
			},
		},
		authConfig: piapiAuthConfig,
		endpointMeta: piapiEndpointMeta,
		endpointSchemas: piapiEndpointSchemas,
		pluginWebhookMatcher: piapiWebhookMatcher,
		pluginTenantWebhookMatcher: piapiTenantMatcher,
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
		keyBuilder: async (ctx: PiapiKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('piapi', 'api_key');
			return token.trim();
		},
	} satisfies InternalPiapiPlugin;
}

export {
	createPiapiOperation,
	getPiapiInputSchema,
	getPiapiOutputSchema,
	PIAPI_OPERATION_IDS,
} from './endpoints';
export type {
	PiapiEndpointInputs,
	PiapiEndpointOutputs,
	PiapiJsonValue,
	PiapiOperationId,
} from './endpoints/types';
export {
	PiapiEndpointInputSchemas,
	PiapiEndpointOutputSchemas,
} from './endpoints/types';
