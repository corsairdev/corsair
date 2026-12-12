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
	tripoEndpointMeta as generatedEndpointMeta,
	tripoEndpointSchemas,
	tripoEndpointsNested,
} from './endpoints/catalog';
import type {
	TripoEndpointInputs,
	TripoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TripoSchema } from './schema';
import {
	authorizeTripoWebhook,
	tripoTenantMatcher,
	tripoWebhookMatcher,
	tripoWebhookSchemas,
	tripoWebhooks,
} from './webhooks';

export type TripoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Tripo API credential for the default tenant. */
	key?: string;

	webhookEndpointId?: string;
	webhookSecret?: string;
	webhookHooks?: InternalTripoPlugin['webhookHooks'];
	hooks?: InternalTripoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tripoEndpointsNested>;
};

export const tripoAuthConfig = {
	api_key: {
		account: ['webhook_endpoint_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type TripoContext = CorsairPluginContext<
	typeof TripoSchema,
	TripoPluginOptions,
	undefined,
	typeof tripoAuthConfig
>;

export type TripoKeyBuilderContext = KeyBuilderContext<
	TripoPluginOptions,
	typeof tripoAuthConfig
>;

export type TripoBoundEndpoints = BindEndpoints<typeof tripoEndpointsNested>;

export type TripoEndpoints = {
	[Id in keyof TripoEndpointOutputs]: CorsairEndpoint<
		TripoContext,
		TripoEndpointInputs[Id],
		TripoEndpointOutputs[Id]
	>;
};

export { tripoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tripoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tripoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTripoPlugin<T extends TripoPluginOptions> = CorsairPlugin<
	'tripo',
	typeof TripoSchema,
	typeof tripoEndpointsNested,
	typeof tripoWebhooks,
	T,
	typeof defaultAuthType,
	typeof tripoAuthConfig
>;

export type InternalTripoPlugin = BaseTripoPlugin<TripoPluginOptions>;

export type ExternalTripoPlugin<T extends TripoPluginOptions> =
	BaseTripoPlugin<T>;

type WebhookHooks = NonNullable<InternalTripoPlugin['webhookHooks']>;
type Hook = NonNullable<WebhookHooks['tasks']>['completed'];
function guardHook(hook: Hook): Hook {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, args) => {
			if (!(await authorizeTripoWebhook(ctx, args)))
				return { ctx, args, continue: true };
			return before(ctx, args);
		},
	};
}

export function tripo<const T extends TripoPluginOptions>(
	// Safe: every TripoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TripoPluginOptions & T = {} as TripoPluginOptions & T,
): ExternalTripoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'tripo',
		schema: TripoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tripoEndpointsNested,
		webhooks: tripoWebhooks,
		webhookSchemas: tripoWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			tasks: {
				completed: guardHook(options.webhookHooks.tasks?.completed),
				failed: guardHook(options.webhookHooks.tasks?.failed),
			},
			balance: { low: guardHook(options.webhookHooks.balance?.low) },
		},
		pluginWebhookMatcher: tripoWebhookMatcher,
		pluginTenantWebhookMatcher: tripoTenantMatcher,
		authConfig: tripoAuthConfig,
		endpointMeta: tripoEndpointMeta,
		endpointSchemas: tripoEndpointSchemas,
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
		keyBuilder: async (ctx: TripoKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options
					: undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('tripo', 'api_key');
			return token.trim();
		},
	} satisfies InternalTripoPlugin;
}

export {
	createTripoOperation,
	getTripoInputSchema,
	getTripoOutputSchema,
	TRIPO_OPERATION_IDS,
} from './endpoints';
export type {
	TripoEndpointInputs,
	TripoEndpointOutputs,
	TripoJsonValue,
	TripoOperationId,
} from './endpoints/types';
export {
	TripoEndpointInputSchemas,
	TripoEndpointOutputSchemas,
} from './endpoints/types';
