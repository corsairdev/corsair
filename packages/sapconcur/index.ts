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
import {
	sapconcurEndpointMeta as generatedEndpointMeta,
	sapconcurEndpointSchemas,
	sapconcurEndpointsNested,
} from './endpoints/catalog';
import type {
	SapConcurEndpointInputs,
	SapConcurEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { concurOAuthUrls, getConcurSession } from './oauth';
import { SapConcurSchema } from './schema';

export type SapConcurPluginOptions = {
	authType?: PickAuth<'oauth_2'>;
	/** SAP Concur OAuth 2.0 access token for the default account. */
	key?: string;
	/**
	 * Your company's SAP Concur data center, such as
	 * `https://eu2.api.concursolutions.com`. Sign-in uses it, and so do API
	 * calls until a geolocation is stored on the account. Defaults to us2.
	 */
	geolocation?: string;
	hooks?: InternalSapConcurPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sapconcurEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const sapconcurAuthConfig = {
	oauth_2: { account: ['geolocation'] },
} as const satisfies PluginAuthConfig;

export type SapConcurContext = CorsairPluginContext<
	typeof SapConcurSchema,
	SapConcurPluginOptions,
	undefined,
	typeof sapconcurAuthConfig
>;

export type SapConcurKeyBuilderContext = KeyBuilderContext<
	SapConcurPluginOptions,
	typeof sapconcurAuthConfig
>;

export type SapConcurBoundEndpoints = BindEndpoints<
	typeof sapconcurEndpointsNested
>;

export type SapConcurEndpoints = {
	[Id in keyof SapConcurEndpointOutputs]: CorsairEndpoint<
		SapConcurContext,
		SapConcurEndpointInputs[Id],
		SapConcurEndpointOutputs[Id]
	>;
};

export { sapconcurEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sapconcurEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sapconcurEndpointsNested
	>;

const defaultAuthType = 'oauth_2' as const;

export type BaseSapConcurPlugin<T extends SapConcurPluginOptions> =
	CorsairPlugin<
		'sapconcur',
		typeof SapConcurSchema,
		typeof sapconcurEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sapconcurAuthConfig
	>;

export type InternalSapConcurPlugin =
	BaseSapConcurPlugin<SapConcurPluginOptions>;

export type ExternalSapConcurPlugin<T extends SapConcurPluginOptions> =
	BaseSapConcurPlugin<T>;

export function sapconcur<const T extends SapConcurPluginOptions>(
	// Safe: every SapConcurPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SapConcurPluginOptions & T = {} as SapConcurPluginOptions &
		T,
): ExternalSapConcurPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'sapconcur',
		schema: SapConcurSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sapconcurEndpointsNested,
		webhooks: {},
		authConfig: sapconcurAuthConfig,
		oauthConfig: {
			providerName: 'SAP Concur',
			...concurOAuthUrls(options.geolocation),
			tokenAuthMethod: 'body',
			requiresRegisteredRedirect: true,
			scopes: ['expense.report.read'],
		},
		endpointMeta: sapconcurEndpointMeta,
		endpointSchemas: sapconcurEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: SapConcurKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			(ctx as Record<string, unknown>)._refreshAuth = () =>
				getConcurSession(ctx, true);
			return getConcurSession(ctx);
		},
	} satisfies InternalSapConcurPlugin;
}

export {
	createSapConcurOperation,
	getSapConcurInputSchema,
	getSapConcurOutputSchema,
	SAPCONCUR_OPERATION_IDS,
} from './endpoints';
export type {
	SapConcurEndpointInputs,
	SapConcurEndpointOutputs,
	SapConcurJsonValue,
	SapConcurOperationId,
} from './endpoints/types';
export {
	SapConcurEndpointInputSchemas,
	SapConcurEndpointOutputSchemas,
} from './endpoints/types';
