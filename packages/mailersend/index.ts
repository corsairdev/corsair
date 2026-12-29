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
	mailersendEndpointMeta as generatedEndpointMeta,
	mailersendEndpointSchemas,
	mailersendEndpointsNested,
} from './endpoints/catalog';
import type {
	MailerSendEndpointInputs,
	MailerSendEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MailerSendSchema } from './schema';
import {
	mailersendWebhookSchemas,
	mailersendWebhooks,
	matchMailerSendWebhook,
	protectMailerSendWebhookHooks,
} from './webhooks';

export type MailerSendPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A MailerSend API token (Integrations > API tokens > Generate new token). Each token has its own scopes; an operation outside them answers 403. */
	key?: string;
	/**
	 * Optional API base override. Defaults to https://api.mailersend.com/v1.
	 */
	baseUrl?: string;
	hooks?: InternalMailerSendPlugin['hooks'];
	webhookHooks?: InternalMailerSendPlugin['webhookHooks'];
	/**
	 * The default tenant's webhook signing secret(s): the secret MailerSend
	 * generated for each webhook, inbound route forward and SMS webhook,
	 * separated by spaces. Read along with the secrets stored on the tenant
	 * (`webhook_signature`), which is where other tenants keep theirs and
	 * where webhooks.create stores a new webhook's secret.
	 */
	webhookSecret?: string;
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailersendEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const mailersendAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MailerSendContext = CorsairPluginContext<
	typeof MailerSendSchema,
	MailerSendPluginOptions,
	undefined,
	typeof mailersendAuthConfig
>;

export type MailerSendKeyBuilderContext = KeyBuilderContext<
	MailerSendPluginOptions,
	typeof mailersendAuthConfig
>;

export type MailerSendBoundEndpoints = BindEndpoints<
	typeof mailersendEndpointsNested
>;

export type MailerSendEndpoints = {
	[Id in keyof MailerSendEndpointOutputs]: CorsairEndpoint<
		MailerSendContext,
		MailerSendEndpointInputs[Id],
		MailerSendEndpointOutputs[Id]
	>;
};

export { mailersendEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const mailersendEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof mailersendEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMailerSendPlugin<T extends MailerSendPluginOptions> =
	CorsairPlugin<
		'mailersend',
		typeof MailerSendSchema,
		typeof mailersendEndpointsNested,
		typeof mailersendWebhooks,
		T,
		typeof defaultAuthType,
		typeof mailersendAuthConfig
	>;

export type InternalMailerSendPlugin =
	BaseMailerSendPlugin<MailerSendPluginOptions>;

export type ExternalMailerSendPlugin<T extends MailerSendPluginOptions> =
	BaseMailerSendPlugin<T>;

export function mailersend<const T extends MailerSendPluginOptions>(
	// Safe: every MailerSendPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MailerSendPluginOptions & T = {} as MailerSendPluginOptions &
		T,
): ExternalMailerSendPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mailersend',
		schema: MailerSendSchema,
		options: options,
		hooks: options.hooks,
		endpoints: mailersendEndpointsNested,
		webhooks: mailersendWebhooks,
		webhookSchemas: mailersendWebhookSchemas,
		webhookHooks: protectMailerSendWebhookHooks(options.webhookHooks),
		authConfig: mailersendAuthConfig,
		endpointMeta: mailersendEndpointMeta,
		endpointSchemas: mailersendEndpointSchemas,
		// No tenant matcher: a delivery names a domain, inbound route or SMS
		// number, never the account; each tenant's webhook URL names its tenant.
		pluginWebhookMatcher: matchMailerSendWebhook,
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
		keyBuilder: async (ctx: MailerSendKeyBuilderContext, source) => {
			const isDefaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				// The signing secrets of the account's webhooks and inbound forwards:
				// those stored on the tenant (webhooks.create and inboundRoutes.create
				// store theirs), plus the webhookSecret option for the default tenant.
				const stored =
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_signature())) ??
					'';
				return [isDefaultTenant ? options.webhookSecret : undefined, stored]
					.filter(Boolean)
					.join(' ');
			}
			if (source !== 'endpoint') return '';
			if (isDefaultTenant && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('mailersend', 'api_key');
			return storedKey;
		},
	} satisfies InternalMailerSendPlugin;
}

export {
	createMailerSendOperation,
	getMailerSendInputSchema,
	getMailerSendOutputSchema,
	MAILERSEND_OPERATION_IDS,
} from './endpoints';
export type {
	MailerSendEndpointInputs,
	MailerSendEndpointOutputs,
	MailerSendJsonValue,
	MailerSendOperationId,
} from './endpoints/types';
export {
	MailerSendEndpointInputSchemas,
	MailerSendEndpointOutputSchemas,
} from './endpoints/types';
