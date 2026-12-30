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
import {
	appveyorEndpointSchemas,
	appveyorEndpointsNested,
	appveyorEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AppVeyorEndpointInputs,
	AppVeyorEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AppVeyorSchema } from './schema';
import {
	appveyorWebhookSchemas,
	appveyorWebhooks,
	matchAppVeyorTenant,
	matchAppVeyorWebhook,
} from './webhooks';

export type AppVeyorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An account-level AppVeyor API token (v1). */
	key?: string;
	hooks?: InternalAppVeyorPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	webhookHooks?: {
		builds?: {
			succeeded?: Pick<
				NonNullable<
					NonNullable<
						NonNullable<InternalAppVeyorPlugin['webhookHooks']>['builds']
					>['succeeded']
				>,
				'after'
			>;
			failed?: Pick<
				NonNullable<
					NonNullable<
						NonNullable<InternalAppVeyorPlugin['webhookHooks']>['builds']
					>['failed']
				>,
				'after'
			>;
		};
	};
	permissions?: PluginPermissionsConfig<typeof appveyorEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const appveyorAuthConfig = {
	api_key: { account: ['webhook_account', 'webhook_secret'] },
} as const satisfies PluginAuthConfig;

export type AppVeyorContext = CorsairPluginContext<
	typeof AppVeyorSchema,
	AppVeyorPluginOptions,
	undefined,
	typeof appveyorAuthConfig
>;

export type AppVeyorKeyBuilderContext = KeyBuilderContext<
	AppVeyorPluginOptions,
	typeof appveyorAuthConfig
>;

export type AppVeyorBoundEndpoints = BindEndpoints<
	typeof appveyorEndpointsNested
>;

export type AppVeyorEndpoints = {
	[Id in keyof AppVeyorEndpointOutputs]: CorsairEndpoint<
		AppVeyorContext,
		AppVeyorEndpointInputs[Id],
		AppVeyorEndpointOutputs[Id]
	>;
};

export { appveyorEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const appveyorEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof appveyorEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAppVeyorPlugin<T extends AppVeyorPluginOptions> = CorsairPlugin<
	'appveyor',
	typeof AppVeyorSchema,
	typeof appveyorEndpointsNested,
	typeof appveyorWebhooks,
	T,
	typeof defaultAuthType,
	typeof appveyorAuthConfig
>;

export type InternalAppVeyorPlugin = BaseAppVeyorPlugin<AppVeyorPluginOptions>;

export type ExternalAppVeyorPlugin<T extends AppVeyorPluginOptions> =
	BaseAppVeyorPlugin<T>;

export function appveyor<const T extends AppVeyorPluginOptions>(
	// Safe: every AppVeyorPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AppVeyorPluginOptions & T = {} as AppVeyorPluginOptions & T,
): ExternalAppVeyorPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'appveyor',
		schema: AppVeyorSchema,
		options: options,
		hooks: options.hooks,
		endpoints: appveyorEndpointsNested,
		webhooks: appveyorWebhooks,
		webhookSchemas: appveyorWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			builds: {
				succeeded: { after: options.webhookHooks.builds?.succeeded?.after },
				failed: { after: options.webhookHooks.builds?.failed?.after },
			},
		},
		authConfig: appveyorAuthConfig,
		endpointMeta: appveyorEndpointMeta,
		endpointSchemas: appveyorEndpointSchemas,
		pluginWebhookMatcher: matchAppVeyorWebhook,
		pluginTenantWebhookMatcher: matchAppVeyorTenant,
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
		keyBuilder: async (ctx: AppVeyorKeyBuilderContext, source) => {
			if (source === 'webhook') {
				const secret = await ctx.keys.get_webhook_secret();
				if (!secret) throw new AuthMissingError('appveyor', 'webhook_secret');
				return secret;
			}
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const token =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!token) throw new AuthMissingError('appveyor', 'api_key');
			return token;
		},
	} satisfies InternalAppVeyorPlugin;
}

export {
	APPVEYOR_OPERATION_IDS,
	createAppVeyorOperation,
	getAppVeyorInputSchema,
	getAppVeyorOutputSchema,
} from './endpoints';
export type {
	AppVeyorEndpointInputs,
	AppVeyorEndpointOutputs,
	AppVeyorJsonValue,
	AppVeyorOperationId,
} from './endpoints/types';
export {
	AppVeyorEndpointInputSchemas,
	AppVeyorEndpointOutputSchemas,
} from './endpoints/types';
