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
import { createHarvestTokenResolver } from './auth';
import { tryGetStoredKey } from './client';
import {
	greenhouseEndpointMeta as generatedEndpointMeta,
	greenhouseEndpointSchemas,
	greenhouseEndpointsNested,
} from './endpoints/catalog';
import type {
	GreenhouseEndpointInputs,
	GreenhouseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GreenhouseSchema } from './schema';
import {
	greenhouseWebhookSchemas,
	greenhouseWebhooksNested,
	matchGreenhouseWebhook,
} from './webhooks';

export type GreenhousePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An existing Harvest v3 access token. For automatic renewal, configure clientId and clientSecret. */
	key?: string;
	clientId?: string;
	clientSecret?: string;
	userId?: string;
	jobBoardKey?: string;
	webhookSecret?: string;
	webhookHooks?: InternalGreenhousePlugin['webhookHooks'];
	hooks?: InternalGreenhousePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof greenhouseEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const greenhouseAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'client_secret',
			'user_id',
			'job_board_key',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type GreenhouseContext = CorsairPluginContext<
	typeof GreenhouseSchema,
	GreenhousePluginOptions,
	undefined,
	typeof greenhouseAuthConfig
>;

export type GreenhouseKeyBuilderContext = KeyBuilderContext<
	GreenhousePluginOptions,
	typeof greenhouseAuthConfig
>;

export type GreenhouseBoundEndpoints = BindEndpoints<
	typeof greenhouseEndpointsNested
>;

export type GreenhouseEndpoints = {
	[Id in keyof GreenhouseEndpointOutputs]: CorsairEndpoint<
		GreenhouseContext,
		GreenhouseEndpointInputs[Id],
		GreenhouseEndpointOutputs[Id]
	>;
};

export { greenhouseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const greenhouseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof greenhouseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGreenhousePlugin<T extends GreenhousePluginOptions> =
	CorsairPlugin<
		'greenhouse',
		typeof GreenhouseSchema,
		typeof greenhouseEndpointsNested,
		typeof greenhouseWebhooksNested,
		T,
		typeof defaultAuthType,
		typeof greenhouseAuthConfig
	>;

export type InternalGreenhousePlugin =
	BaseGreenhousePlugin<GreenhousePluginOptions>;

export type ExternalGreenhousePlugin<T extends GreenhousePluginOptions> =
	BaseGreenhousePlugin<T>;

export function greenhouse<const T extends GreenhousePluginOptions>(
	// Safe: every GreenhousePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GreenhousePluginOptions & T = {} as GreenhousePluginOptions &
		T,
): ExternalGreenhousePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createHarvestTokenResolver();
	return {
		id: 'greenhouse',
		schema: GreenhouseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: greenhouseEndpointsNested,
		webhooks: greenhouseWebhooksNested,
		webhookSchemas: greenhouseWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: greenhouseAuthConfig,
		endpointMeta: greenhouseEndpointMeta,
		endpointSchemas: greenhouseEndpointSchemas,
		pluginWebhookMatcher: matchGreenhouseWebhook,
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
		keyBuilder: async (ctx: GreenhouseKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					local?.webhookSecret ??
					(await tryGetStoredKey(() => ctx.keys.get_webhook_signature())) ??
					''
				);
			}
			const operation = ctx.meteredOperationId ?? '';
			if (operation.endsWith('boardApplications.submit')) {
				return (
					local?.jobBoardKey ??
					(await tryGetStoredKey(() => ctx.keys.get_job_board_key())) ??
					''
				);
			}
			if (/(^|\.)board[A-Zs]/.test(operation)) return '';
			if (local?.key) return local.key;
			const explicit =
				local?.clientId !== undefined || local?.clientSecret !== undefined;
			const [clientId, clientSecret, userId, accessToken] = explicit
				? [local?.clientId, local?.clientSecret, local?.userId, undefined]
				: await Promise.all([
						tryGetStoredKey(() => ctx.keys.get_client_id()),
						tryGetStoredKey(() => ctx.keys.get_client_secret()),
						tryGetStoredKey(() => ctx.keys.get_user_id()),
						tryGetStoredKey(() => ctx.keys.get_api_key()),
					]);
			if (accessToken) return accessToken;
			if (!clientId || !clientSecret) return '';
			return resolveToken(ctx.tenantId, {
				clientId,
				clientSecret,
				userId: local?.userId ?? userId,
			});
		},
	} satisfies InternalGreenhousePlugin;
}

export {
	createGreenhouseOperation,
	GREENHOUSE_OPERATION_IDS,
	getGreenhouseInputSchema,
	getGreenhouseOutputSchema,
} from './endpoints';
export type {
	GreenhouseEndpointInputs,
	GreenhouseEndpointOutputs,
	GreenhouseJsonValue,
	GreenhouseOperationId,
} from './endpoints/types';
export {
	GreenhouseEndpointInputSchemas,
	GreenhouseEndpointOutputSchemas,
} from './endpoints/types';
