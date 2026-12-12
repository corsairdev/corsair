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
	lagrowthmachineEndpointMeta as generatedEndpointMeta,
	lagrowthmachineEndpointSchemas,
	lagrowthmachineEndpointsNested,
} from './endpoints/catalog';
import type {
	LaGrowthMachineEndpointInputs,
	LaGrowthMachineEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LaGrowthMachineSchema } from './schema';
import {
	lagrowthmachineWebhookSchemas,
	lagrowthmachineWebhooks,
	matchLagrowthmachine,
	matchLagrowthmachineTenant,
} from './webhooks';

type InboxWebhookHook = NonNullable<
	NonNullable<
		NonNullable<InternalLaGrowthMachinePlugin['webhookHooks']>['inbox']
	>['message']
>;

export type LaGrowthMachinePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create the API key in All settings, Integrations & API, API. */
	key?: string;
	workspaceId?: string;
	/** Bearer token generated for this workspace’s inbox subscription. */
	inboxWebhookToken?: string;
	hooks?: InternalLaGrowthMachinePlugin['hooks'];
	webhookHooks?: { inbox?: { message?: Pick<InboxWebhookHook, 'after'> } };
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof lagrowthmachineEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const lagrowthmachineAuthConfig = {
	api_key: { account: ['workspace_id', 'inbox_webhook_token'] as const },
} as const satisfies PluginAuthConfig;

export type LaGrowthMachineContext = CorsairPluginContext<
	typeof LaGrowthMachineSchema,
	LaGrowthMachinePluginOptions,
	undefined,
	typeof lagrowthmachineAuthConfig
>;

export type LaGrowthMachineKeyBuilderContext = KeyBuilderContext<
	LaGrowthMachinePluginOptions,
	typeof lagrowthmachineAuthConfig
>;

export type LaGrowthMachineBoundEndpoints = BindEndpoints<
	typeof lagrowthmachineEndpointsNested
>;

export type LaGrowthMachineEndpoints = {
	[Id in keyof LaGrowthMachineEndpointOutputs]: CorsairEndpoint<
		LaGrowthMachineContext,
		LaGrowthMachineEndpointInputs[Id],
		LaGrowthMachineEndpointOutputs[Id]
	>;
};

export { lagrowthmachineEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const lagrowthmachineEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof lagrowthmachineEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseLaGrowthMachinePlugin<T extends LaGrowthMachinePluginOptions> =
	CorsairPlugin<
		'lagrowthmachine',
		typeof LaGrowthMachineSchema,
		typeof lagrowthmachineEndpointsNested,
		typeof lagrowthmachineWebhooks,
		T,
		typeof defaultAuthType,
		typeof lagrowthmachineAuthConfig
	>;

export type InternalLaGrowthMachinePlugin =
	BaseLaGrowthMachinePlugin<LaGrowthMachinePluginOptions>;

export type ExternalLaGrowthMachinePlugin<
	T extends LaGrowthMachinePluginOptions,
> = BaseLaGrowthMachinePlugin<T>;

export function lagrowthmachine<const T extends LaGrowthMachinePluginOptions>(
	// Safe: every LaGrowthMachinePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: LaGrowthMachinePluginOptions &
		T = {} as LaGrowthMachinePluginOptions & T,
): ExternalLaGrowthMachinePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'lagrowthmachine',
		schema: LaGrowthMachineSchema,
		options: options,
		hooks: options.hooks,
		endpoints: lagrowthmachineEndpointsNested,
		webhooks: lagrowthmachineWebhooks,
		webhookSchemas: lagrowthmachineWebhookSchemas,
		webhookHooks: {
			inbox: {
				message: { after: options.webhookHooks?.inbox?.message?.after },
			},
		},
		authConfig: lagrowthmachineAuthConfig,
		endpointMeta: lagrowthmachineEndpointMeta,
		endpointSchemas: lagrowthmachineEndpointSchemas,
		pluginWebhookMatcher: matchLagrowthmachine,
		pluginTenantWebhookMatcher: matchLagrowthmachineTenant,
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
		keyBuilder: async (ctx: LaGrowthMachineKeyBuilderContext, source) => {
			const isDefault = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_inbox_webhook_token?.(),
				);
				return (
					stored || (isDefault ? options.inboxWebhookToken : undefined) || ''
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || (isDefault ? options.key : undefined);
			if (!key) throw new AuthMissingError('lagrowthmachine', 'api_key');
			return key;
		},
	} satisfies InternalLaGrowthMachinePlugin;
}

export {
	createLaGrowthMachineOperation,
	getLaGrowthMachineInputSchema,
	getLaGrowthMachineOutputSchema,
	LAGROWTHMACHINE_OPERATION_IDS,
} from './endpoints';
export type {
	LaGrowthMachineEndpointInputs,
	LaGrowthMachineEndpointOutputs,
	LaGrowthMachineJsonValue,
	LaGrowthMachineOperationId,
} from './endpoints/types';
export {
	LaGrowthMachineEndpointInputSchemas,
	LaGrowthMachineEndpointOutputSchemas,
} from './endpoints/types';
