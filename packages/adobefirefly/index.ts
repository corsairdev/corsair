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
import { resolveAdobeFireflyCredential } from './connection';
import {
	adobefireflyEndpointSchemas,
	adobefireflyEndpointsNested,
	adobefireflyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AdobeFireflyEndpointInputs,
	AdobeFireflyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AdobeFireflySchema } from './schema';

export type AdobeFireflyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Adobe Developer Console OAuth Server-to-Server client identifier. */
	clientId?: string;
	/** Adobe Developer Console OAuth Server-to-Server client secret. */
	clientSecret?: string;
	/** Comma-separated Adobe scopes assigned to the project. */
	scope?: string;
	/** Adobe user token when listing models for an individual user. */
	userToken?: string;
	hooks?: InternalAdobeFireflyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof adobefireflyEndpointsNested>;
};

/**
 * An OAuth Server-to-Server project: the client secret is the account's API key and the client id is its own
 * field, so the connect form asks for both. A key saved as one JSON object ({ clientId, clientSecret }) still works.
 */
export const adobefireflyAuthConfig = {
	api_key: { account: ['client_id'] },
} as const satisfies PluginAuthConfig;

export type AdobeFireflyContext = CorsairPluginContext<
	typeof AdobeFireflySchema,
	AdobeFireflyPluginOptions,
	undefined,
	typeof adobefireflyAuthConfig
>;

export type AdobeFireflyKeyBuilderContext = KeyBuilderContext<
	AdobeFireflyPluginOptions,
	typeof adobefireflyAuthConfig
>;

export type AdobeFireflyBoundEndpoints = BindEndpoints<
	typeof adobefireflyEndpointsNested
>;

export type AdobeFireflyEndpoints = {
	[Id in keyof AdobeFireflyEndpointOutputs]: CorsairEndpoint<
		AdobeFireflyContext,
		AdobeFireflyEndpointInputs[Id],
		AdobeFireflyEndpointOutputs[Id]
	>;
};

export { adobefireflyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const adobefireflyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof adobefireflyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAdobeFireflyPlugin<T extends AdobeFireflyPluginOptions> =
	CorsairPlugin<
		'adobefirefly',
		typeof AdobeFireflySchema,
		typeof adobefireflyEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof adobefireflyAuthConfig
	>;

export type InternalAdobeFireflyPlugin =
	BaseAdobeFireflyPlugin<AdobeFireflyPluginOptions>;

export type ExternalAdobeFireflyPlugin<T extends AdobeFireflyPluginOptions> =
	BaseAdobeFireflyPlugin<T>;

export function adobefirefly<const T extends AdobeFireflyPluginOptions>(
	// Safe: every AdobeFireflyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AdobeFireflyPluginOptions &
		T = {} as AdobeFireflyPluginOptions & T,
): ExternalAdobeFireflyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'adobefirefly',
		schema: AdobeFireflySchema,
		options: options,
		hooks: options.hooks,
		endpoints: adobefireflyEndpointsNested,
		webhooks: {},
		authConfig: adobefireflyAuthConfig,
		endpointMeta: adobefireflyEndpointMeta,
		endpointSchemas: adobefireflyEndpointSchemas,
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
		keyBuilder: async (ctx: AdobeFireflyKeyBuilderContext, source) =>
			source === 'endpoint' ? resolveAdobeFireflyCredential(ctx) : '',
	} satisfies InternalAdobeFireflyPlugin;
}

export {
	ADOBEFIREFLY_OPERATION_IDS,
	createAdobeFireflyOperation,
	getAdobeFireflyInputSchema,
	getAdobeFireflyOutputSchema,
} from './endpoints';
export type {
	AdobeFireflyEndpointInputs,
	AdobeFireflyEndpointOutputs,
	AdobeFireflyJsonValue,
	AdobeFireflyOperationId,
} from './endpoints/types';
export {
	AdobeFireflyEndpointInputSchemas,
	AdobeFireflyEndpointOutputSchemas,
} from './endpoints/types';
