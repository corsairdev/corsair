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
import type { MailgunAuthOptions } from './auth';
import {
	checkMailgunStoredPairing,
	mailgunAccountFields,
	resolveMailgunTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	mailgunEndpointMeta as generatedEndpointMeta,
	mailgunEndpointSchemas,
	mailgunEndpointsNested,
} from './endpoints/catalog';
import type {
	MailgunEndpointInputs,
	MailgunEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MailgunSchema } from './schema';
import {
	mailgunWebhookSchemas,
	mailgunWebhooks,
	matchMailgunTenant,
	matchMailgunWebhook,
} from './webhooks';

export {
	MailgunWebhookBodyTooLargeError,
	parseMailgunWebhookBody,
} from './webhooks';

export type MailgunPluginOptions = MailgunAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The Mailgun private API key. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalMailgunPlugin['hooks'];
	webhookHooks?: InternalMailgunPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailgunEndpointsNested>;
};

/**
 * One API key per connected account. Set the Mailgun region on the connected account. so the account stores it
 * beside the key (auth.ts reads it).
 */
export const mailgunAuthConfig = {
	api_key: {
		account: mailgunAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type MailgunContext = CorsairPluginContext<
	typeof MailgunSchema,
	MailgunPluginOptions,
	undefined,
	typeof mailgunAuthConfig
>;

export type MailgunKeyBuilderContext = KeyBuilderContext<
	MailgunPluginOptions,
	typeof mailgunAuthConfig
>;

export type MailgunBoundEndpoints = BindEndpoints<
	typeof mailgunEndpointsNested
>;

export type MailgunEndpoints = {
	[Id in keyof MailgunEndpointOutputs]: CorsairEndpoint<
		MailgunContext,
		MailgunEndpointInputs[Id],
		MailgunEndpointOutputs[Id]
	>;
};

export { mailgunEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mailgunEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mailgunEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMailgunPlugin<T extends MailgunPluginOptions> = CorsairPlugin<
	'mailgun',
	typeof MailgunSchema,
	typeof mailgunEndpointsNested,
	typeof mailgunWebhooks,
	T,
	typeof defaultAuthType,
	typeof mailgunAuthConfig
>;

export type InternalMailgunPlugin = BaseMailgunPlugin<MailgunPluginOptions>;

export type ExternalMailgunPlugin<T extends MailgunPluginOptions> =
	BaseMailgunPlugin<T>;

export function mailgun<const T extends MailgunPluginOptions>(
	// Safe: every MailgunPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MailgunPluginOptions & T = {} as MailgunPluginOptions & T,
): ExternalMailgunPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mailgun',
		schema: MailgunSchema,
		options: options,
		hooks: options.hooks,
		endpoints: mailgunEndpointsNested,
		webhooks: mailgunWebhooks,
		webhookSchemas: mailgunWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: mailgunAuthConfig,
		endpointMeta: mailgunEndpointMeta,
		endpointSchemas: mailgunEndpointSchemas,
		pluginWebhookMatcher: matchMailgunWebhook,
		pluginTenantWebhookMatcher: matchMailgunTenant,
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
		keyBuilder: async (ctx: MailgunKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if ((ctx.tenantId ?? 'default') === 'default' && options.webhookSecret)
					return options.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('mailgun', 'webhook_signature');
				}
				return secret;
			}
			if ((ctx.tenantId ?? 'default') === 'default' && options.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveMailgunTarget({
					key: options.key,
					options,
					keys: ctx.keys,
				});
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('mailgun', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkMailgunStoredPairing(
				(ctx.tenantId ?? 'default') === 'default' ? options : {},
				ctx.keys,
			);
			await resolveMailgunTarget({
				key: storedKey,
				tenantId: ctx.tenantId,
				options,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalMailgunPlugin;
}

export {
	createMailgunOperation,
	getMailgunInputSchema,
	getMailgunOutputSchema,
	MAILGUN_OPERATION_IDS,
} from './endpoints';
export type {
	MailgunEndpointInputs,
	MailgunEndpointOutputs,
	MailgunJsonValue,
	MailgunOperationId,
} from './endpoints/types';
export {
	MailgunEndpointInputSchemas,
	MailgunEndpointOutputSchemas,
} from './endpoints/types';
