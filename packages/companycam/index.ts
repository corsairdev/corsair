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
import { tryGetStoredKey } from './client';
import {
	companycamEndpointSchemas,
	companycamEndpointsNested,
	companycamEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CompanyCamEndpointInputs,
	CompanyCamEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CompanyCamSchema } from './schema';
import {
	companycamWebhookSchemas,
	companycamWebhooks,
	matchCompanyCamTenant,
	matchCompanyCamWebhook,
	webhookCredential,
} from './webhooks';

type CompanyCamEventHooks = NonNullable<
	NonNullable<InternalCompanyCamPlugin['webhookHooks']>['events']
>;

export type CompanyCamPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A CompanyCam access key. */
	key?: string;
	/** A signing secret for the default connection. */
	webhookSecret?: string;
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof CompanyCamEventHooks]?: Pick<
				NonNullable<CompanyCamEventHooks[Name]>,
				'after'
			>;
		};
	};
	hooks?: InternalCompanyCamPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof companycamEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const companycamAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_signatures'] as const },
	oauth_2: { account: ['webhook_id', 'webhook_signatures'] as const },
} as const satisfies PluginAuthConfig;

export type CompanyCamContext = CorsairPluginContext<
	typeof CompanyCamSchema,
	CompanyCamPluginOptions,
	undefined,
	typeof companycamAuthConfig
>;

export type CompanyCamKeyBuilderContext = KeyBuilderContext<
	CompanyCamPluginOptions,
	typeof companycamAuthConfig
>;

export type CompanyCamBoundEndpoints = BindEndpoints<
	typeof companycamEndpointsNested
>;

export type CompanyCamEndpoints = {
	[Id in keyof CompanyCamEndpointOutputs]: CorsairEndpoint<
		CompanyCamContext,
		CompanyCamEndpointInputs[Id],
		CompanyCamEndpointOutputs[Id]
	>;
};

export { companycamEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const companycamEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof companycamEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCompanyCamPlugin<T extends CompanyCamPluginOptions> =
	CorsairPlugin<
		'companycam',
		typeof CompanyCamSchema,
		typeof companycamEndpointsNested,
		typeof companycamWebhooks,
		T,
		typeof defaultAuthType,
		typeof companycamAuthConfig
	>;

export type InternalCompanyCamPlugin =
	BaseCompanyCamPlugin<CompanyCamPluginOptions>;

export type ExternalCompanyCamPlugin<T extends CompanyCamPluginOptions> =
	BaseCompanyCamPlugin<T>;

export function companycam<const T extends CompanyCamPluginOptions>(
	// Safe: every CompanyCamPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CompanyCamPluginOptions & T = {} as CompanyCamPluginOptions &
		T,
): ExternalCompanyCamPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'companycam',
		schema: CompanyCamSchema,
		options: options,
		hooks: options.hooks,
		endpoints: companycamEndpointsNested,
		webhooks: companycamWebhooks,
		webhookSchemas: companycamWebhookSchemas,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		oauthConfig: {
			providerName: 'CompanyCam',
			authUrl: 'https://app.companycam.com/oauth/authorize',
			tokenUrl: 'https://app.companycam.com/oauth/token',
			scopes: ['read', 'write', 'destroy'],
			requiresRegisteredRedirect: true,
		},
		refreshOnUnauthorized: true,
		authConfig: companycamAuthConfig,
		endpointMeta: companycamEndpointMeta,
		endpointSchemas: companycamEndpointSchemas,
		pluginWebhookMatcher: matchCompanyCamWebhook,
		pluginTenantWebhookMatcher: matchCompanyCamTenant,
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
		keyBuilder: async (ctx: CompanyCamKeyBuilderContext, source) => {
			if (source === 'webhook') return webhookCredential(ctx);
			if (ctx.authType === 'oauth_2') {
				if (!ctx.keys) throw new AuthMissingError('companycam', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'companycam',
					tokenUrl: 'https://app.companycam.com/oauth/token',
				});
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('companycam', 'api_key');
			return key;
		},
	} satisfies InternalCompanyCamPlugin;
}

export {
	COMPANYCAM_OPERATION_IDS,
	createCompanyCamOperation,
	getCompanyCamInputSchema,
	getCompanyCamOutputSchema,
} from './endpoints';
export type {
	CompanyCamEndpointInputs,
	CompanyCamEndpointOutputs,
	CompanyCamJsonValue,
	CompanyCamOperationId,
} from './endpoints/types';
export {
	CompanyCamEndpointInputSchemas,
	CompanyCamEndpointOutputSchemas,
} from './endpoints/types';
