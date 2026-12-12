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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveCompanyLink, storedKey, ZENEFITS_TOKEN_URL } from './client';
import {
	zenefitsEndpointMeta as generatedEndpointMeta,
	zenefitsEndpointSchemas,
	zenefitsEndpointsNested,
} from './endpoints/catalog';
import type {
	ZenefitsEndpointInputs,
	ZenefitsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZenefitsSchema } from './schema';
import {
	matchZenefitsCompany,
	matchZenefitsWebhook,
	zenefitsWebhookSchemas,
	zenefitsWebhooks,
} from './webhooks';

export type ZenefitsPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** Custom Integration bearer token for the default tenant. */
	key?: string;
	/** Company ID for routing self-hosted webhooks to the default tenant. */
	companyId?: string;
	/** The app webhook signing secret for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: InternalZenefitsPlugin['webhookHooks'];
	hooks?: InternalZenefitsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zenefitsEndpointsNested>;
};

export const zenefitsAuthConfig = {
	api_key: {
		account: ['company_id'] as const,
	},
	oauth_2: {
		account: ['company_id'] as const,
		integration: ['webhook_signing_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type ZenefitsContext = CorsairPluginContext<
	typeof ZenefitsSchema,
	ZenefitsPluginOptions,
	undefined,
	typeof zenefitsAuthConfig
>;

export type ZenefitsKeyBuilderContext = KeyBuilderContext<
	ZenefitsPluginOptions,
	typeof zenefitsAuthConfig
>;

export type ZenefitsBoundEndpoints = BindEndpoints<
	typeof zenefitsEndpointsNested
>;

export type ZenefitsEndpoints = {
	[Id in keyof ZenefitsEndpointOutputs]: CorsairEndpoint<
		ZenefitsContext,
		ZenefitsEndpointInputs[Id],
		ZenefitsEndpointOutputs[Id]
	>;
};

export { zenefitsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zenefitsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zenefitsEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseZenefitsPlugin<T extends ZenefitsPluginOptions> = CorsairPlugin<
	'zenefits',
	typeof ZenefitsSchema,
	typeof zenefitsEndpointsNested,
	typeof zenefitsWebhooks,
	T,
	typeof defaultAuthType,
	typeof zenefitsAuthConfig
>;

export type InternalZenefitsPlugin = BaseZenefitsPlugin<ZenefitsPluginOptions>;

export type ExternalZenefitsPlugin<T extends ZenefitsPluginOptions> =
	BaseZenefitsPlugin<T>;

export function zenefits<const T extends ZenefitsPluginOptions>(
	// Safe: every ZenefitsPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZenefitsPluginOptions & T = {} as ZenefitsPluginOptions & T,
): ExternalZenefitsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zenefits',
		schema: ZenefitsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zenefitsEndpointsNested,
		webhooks: zenefitsWebhooks,
		webhookSchemas: zenefitsWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: zenefitsAuthConfig,
		endpointMeta: zenefitsEndpointMeta,
		endpointSchemas: zenefitsEndpointSchemas,
		pluginWebhookMatcher: matchZenefitsWebhook,
		pluginTenantWebhookMatcher: matchZenefitsCompany,
		oauthWebhookTenantLinkResolver: resolveCompanyLink,
		oauthConfig: {
			providerName: 'TriNet HR Platform',
			authUrl: 'https://secure.trinet.com/oauth2/platform-authorize/',
			tokenUrl: ZENEFITS_TOKEN_URL,
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: [
				'platform',
				'companies',
				'companies.legal_name',
				'companies.legal_address',
				'locations',
				'departments',
				'people',
				'people.work_email',
				'people.status',
				'people.location',
				'people.department',
				'people.manager',
				'employments',
				'employments.employment_type',
				'employments.compensation',
				'banks',
				'company_banks',
				'custom_fields',
				'time_off.vacation_requests',
				'time_off.vacation_types',
			],
		},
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
		keyBuilder: async (ctx: ZenefitsKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source === 'webhook') {
				let secret: string | undefined;
				if (ctx.authType === 'oauth_2' && ctx.keys) {
					secret = await storedKey(
						async () =>
							(await ctx.keys.get_integration_credentials())
								.webhook_signing_secret,
					);
				} else if (ctx.authType === 'api_key') {
					secret = await storedKey(() => ctx.keys?.get_webhook_signature());
				}
				return secret ?? local?.webhookSecret ?? '';
			}
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('zenefits', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'zenefits',
					tokenUrl: ZENEFITS_TOKEN_URL,
					tokenAuthMethod: 'body',
				});
			}
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key?.trim();
			if (!token) throw new AuthMissingError('zenefits', 'api_key');
			return token;
		},
	} satisfies InternalZenefitsPlugin;
}

export {
	createZenefitsOperation,
	getZenefitsInputSchema,
	getZenefitsOutputSchema,
	ZENEFITS_OPERATION_IDS,
} from './endpoints';
export type {
	ZenefitsEndpointInputs,
	ZenefitsEndpointOutputs,
	ZenefitsJsonValue,
	ZenefitsOperationId,
} from './endpoints/types';
export {
	ZenefitsEndpointInputSchemas,
	ZenefitsEndpointOutputSchemas,
} from './endpoints/types';
