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
import { createTokenResolver, defaultScope } from './auth';
import type { AthenahealthEnvironment } from './client';
import { environmentSchema, practiceSchema, storedKey } from './client';
import {
	athenahealthEndpointSchemas,
	athenahealthEndpointsNested,
	athenahealthEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AthenahealthEndpointInputs,
	AthenahealthEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AthenahealthSchema } from './schema';
import {
	athenahealthWebhookSchemas,
	athenahealthWebhooks,
	matchAthenahealthWebhook,
} from './webhooks';
export type AthenahealthPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	environment?: AthenahealthEnvironment;
	practiceId?: number;
	scope?: string;
	/** Webhook signing key for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: InternalAthenahealthPlugin['webhookHooks'];
	hooks?: InternalAthenahealthPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof athenahealthEndpointsNested>;
};

export const athenahealthAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'client_secret',
			'environment',
			'practice_id',
			'scope',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type AthenahealthContext = CorsairPluginContext<
	typeof AthenahealthSchema,
	AthenahealthPluginOptions,
	undefined,
	typeof athenahealthAuthConfig
>;

export type AthenahealthKeyBuilderContext = KeyBuilderContext<
	AthenahealthPluginOptions,
	typeof athenahealthAuthConfig
>;

export type AthenahealthBoundEndpoints = BindEndpoints<
	typeof athenahealthEndpointsNested
>;

export type AthenahealthEndpoints = {
	[Id in keyof AthenahealthEndpointOutputs]: CorsairEndpoint<
		AthenahealthContext,
		AthenahealthEndpointInputs[Id],
		AthenahealthEndpointOutputs[Id]
	>;
};

export { athenahealthEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const athenahealthEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof athenahealthEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAthenahealthPlugin<T extends AthenahealthPluginOptions> =
	CorsairPlugin<
		'athenahealth',
		typeof AthenahealthSchema,
		typeof athenahealthEndpointsNested,
		typeof athenahealthWebhooks,
		T,
		typeof defaultAuthType,
		typeof athenahealthAuthConfig
	>;

export type InternalAthenahealthPlugin =
	BaseAthenahealthPlugin<AthenahealthPluginOptions>;

export type ExternalAthenahealthPlugin<T extends AthenahealthPluginOptions> =
	BaseAthenahealthPlugin<T>;

export function athenahealth<const T extends AthenahealthPluginOptions>(
	// Safe: every AthenahealthPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AthenahealthPluginOptions &
		T = {} as AthenahealthPluginOptions & T,
): ExternalAthenahealthPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'athenahealth',
		schema: AthenahealthSchema,
		options: options,
		hooks: options.hooks,
		endpoints: athenahealthEndpointsNested,
		webhooks: athenahealthWebhooks,
		webhookSchemas: athenahealthWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: athenahealthAuthConfig,
		endpointMeta: athenahealthEndpointMeta,
		endpointSchemas: athenahealthEndpointSchemas,
		pluginWebhookMatcher: matchAthenahealthWebhook,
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
		keyBuilder: async (ctx: AthenahealthKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				return (
					(await storedKey(() => ctx.keys?.get_webhook_signature())) ??
					local?.webhookSecret ??
					''
				).trim();
			}
			const [
				savedClientId,
				savedSecret,
				savedEnvironment,
				savedPractice,
				savedScope,
			] = await Promise.all([
				storedKey(() => ctx.keys?.get_client_id()),
				storedKey(() => ctx.keys?.get_client_secret()),
				storedKey(() => ctx.keys?.get_environment()),
				storedKey(() => ctx.keys?.get_practice_id()),
				storedKey(() => ctx.keys?.get_scope()),
			]);
			const clientId = savedClientId ?? local?.clientId;
			const clientSecret = savedSecret ?? local?.clientSecret;
			if (!clientId?.trim() || !clientSecret?.trim()) {
				throw new AuthMissingError('athenahealth', 'api_key');
			}
			const environment = environmentSchema.safeParse(
				savedEnvironment ?? local?.environment,
			);
			if (!environment.success)
				throw new Error(
					'Set athenahealth environment to preview or production',
				);
			const practice = practiceSchema.safeParse(
				savedPractice ?? local?.practiceId,
			);
			if (!practice.success)
				throw new Error('Set the athenaOne practice ID on this connection');
			const scope = (savedScope ?? local?.scope)?.trim() || defaultScope;
			const credential = {
				clientId,
				clientSecret,
				environment: environment.data,
				scope,
			};
			const tenant = ctx.tenantId ?? 'default';
			const buildKey = async (rejected?: string) =>
				JSON.stringify([
					environment.data,
					practice.data,
					await resolveToken(tenant, credential, rejected),
				]);
			const key = await buildKey();
			const mutable = ctx as AthenahealthKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
			};
			mutable._refreshAuth = () => {
				const [, , token] = JSON.parse(key) as [string, number, string];
				return buildKey(token);
			};
			return key;
		},
	} satisfies InternalAthenahealthPlugin;
}

export type { AthenahealthEnvironment } from './client';
export {
	ATHENAHEALTH_OPERATION_IDS,
	createAthenahealthOperation,
	getAthenahealthInputSchema,
	getAthenahealthOutputSchema,
} from './endpoints';
export type {
	AthenahealthEndpointInputs,
	AthenahealthEndpointOutputs,
	AthenahealthJsonValue,
	AthenahealthOperationId,
} from './endpoints/types';
export {
	AthenahealthEndpointInputSchemas,
	AthenahealthEndpointOutputSchemas,
} from './endpoints/types';
