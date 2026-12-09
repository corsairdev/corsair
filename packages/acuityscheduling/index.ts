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
	acuityschedulingEndpointSchemas,
	acuityschedulingEndpointsNested,
	acuityschedulingEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AcuitySchedulingEndpointInputs,
	AcuitySchedulingEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AcuitySchedulingSchema } from './schema';
import {
	acuitySchedulingWebhookSchemas,
	acuitySchedulingWebhooksNested,
	matchAcuitySchedulingWebhook,
} from './webhooks';

export type AcuitySchedulingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The API key from Integrations > API (Premium plan or above), sent with the account's User ID as HTTP Basic credentials. */
	key?: string;
	/**
	 * The account's numeric User ID (Integrations > API), the Basic username.
	 * Default tenant only; a stored `user_id` wins.
	 */
	userId?: string;
	hooks?: InternalAcuitySchedulingPlugin['hooks'];
	webhookHooks?: InternalAcuitySchedulingPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof acuityschedulingEndpointsNested>;
};

/**
 * One API key per connected account with the account's numeric User ID:
 * Acuity takes them as HTTP Basic credentials.
 */
export const acuityschedulingAuthConfig = {
	api_key: { account: ['user_id'] as const },
} as const satisfies PluginAuthConfig;

export type AcuitySchedulingContext = CorsairPluginContext<
	typeof AcuitySchedulingSchema,
	AcuitySchedulingPluginOptions,
	undefined,
	typeof acuityschedulingAuthConfig
>;

export type AcuitySchedulingKeyBuilderContext = KeyBuilderContext<
	AcuitySchedulingPluginOptions,
	typeof acuityschedulingAuthConfig
>;

export type AcuitySchedulingBoundEndpoints = BindEndpoints<
	typeof acuityschedulingEndpointsNested
>;

export type AcuitySchedulingEndpoints = {
	[Id in keyof AcuitySchedulingEndpointOutputs]: CorsairEndpoint<
		AcuitySchedulingContext,
		AcuitySchedulingEndpointInputs[Id],
		AcuitySchedulingEndpointOutputs[Id]
	>;
};

export { acuityschedulingEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const acuityschedulingEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof acuityschedulingEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAcuitySchedulingPlugin<
	T extends AcuitySchedulingPluginOptions,
> = CorsairPlugin<
	'acuityscheduling',
	typeof AcuitySchedulingSchema,
	typeof acuityschedulingEndpointsNested,
	typeof acuitySchedulingWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof acuityschedulingAuthConfig
>;

export type InternalAcuitySchedulingPlugin =
	BaseAcuitySchedulingPlugin<AcuitySchedulingPluginOptions>;

export type ExternalAcuitySchedulingPlugin<
	T extends AcuitySchedulingPluginOptions,
> = BaseAcuitySchedulingPlugin<T>;

export function acuityscheduling<const T extends AcuitySchedulingPluginOptions>(
	// Safe: every AcuitySchedulingPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AcuitySchedulingPluginOptions &
		T = {} as AcuitySchedulingPluginOptions & T,
): ExternalAcuitySchedulingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'acuityscheduling',
		schema: AcuitySchedulingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: acuityschedulingEndpointsNested,
		webhooks: acuitySchedulingWebhooksNested,
		webhookSchemas: acuitySchedulingWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: acuityschedulingAuthConfig,
		endpointMeta: acuityschedulingEndpointMeta,
		endpointSchemas: acuityschedulingEndpointSchemas,
		pluginWebhookMatcher: matchAcuitySchedulingWebhook,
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
		keyBuilder: async (ctx: AcuitySchedulingKeyBuilderContext, source) => {
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values.
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const key = async () =>
				local?.key ?? (await tryGetStoredKey(() => ctx.keys?.get_api_key()));
			if (source === 'webhook') {
				// Acuity signs a webhook with an API key: the stored webhook_signature
				// (the main admin's key, for static webhooks when the connected key is
				// another user's) and the account's own key are both tried.
				const keys = [
					await tryGetStoredKey(() => ctx.keys?.get_webhook_signature()),
					await key(),
				];
				return keys.filter(Boolean).join('\n');
			}
			if (source !== 'endpoint') return '';

			// The key (the `key` option, else the stored one) and the user id (the
			// stored one, else the `userId` option) are read together and bound into
			// one value, so the transport never resolves them separately. A stored user
			// id that differs from the option is refused in the transport. Either one
			// missing throws AuthMissingError here, where core asks the tenant to connect.
			const [apiKey, storedUserId] = await Promise.all([
				key(),
				tryGetStoredKey(() => ctx.keys?.get_user_id?.()),
			]);
			const userId = storedUserId || local?.userId?.trim();
			if (!apiKey || !userId) {
				throw new AuthMissingError('acuityscheduling', 'api_key');
			}
			return JSON.stringify({ key: apiKey, userId });
		},
	} satisfies InternalAcuitySchedulingPlugin;
}

export {
	ACUITYSCHEDULING_OPERATION_IDS,
	createAcuitySchedulingOperation,
	getAcuitySchedulingInputSchema,
	getAcuitySchedulingOutputSchema,
} from './endpoints';
export type {
	AcuitySchedulingEndpointInputs,
	AcuitySchedulingEndpointOutputs,
	AcuitySchedulingJsonValue,
	AcuitySchedulingOperationId,
} from './endpoints/types';
export {
	AcuitySchedulingEndpointInputSchemas,
	AcuitySchedulingEndpointOutputSchemas,
} from './endpoints/types';
export {
	acuityActionOf,
	acuityWebhookKeys,
	verifyAcuitySignature,
} from './webhooks';
