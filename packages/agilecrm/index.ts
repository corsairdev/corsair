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
	agilecrmEndpointSchemas,
	agilecrmEndpointsNested,
	agilecrmEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AgileCRMEndpointInputs,
	AgileCRMEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AgileCRMSchema } from './schema';

export type AgileCRMPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The REST API key from Admin Settings > Developers & API > API Key, sent with the user's email as HTTP Basic credentials. */
	key?: string;
	/** The email of the Agile CRM user the key belongs to (default tenant; a stored `email` wins). */
	email?: string;
	/** The account's subdomain, `acme` for https://acme.agilecrm.com (default tenant; a stored `domain` wins). */
	domain?: string;
	hooks?: InternalAgileCRMPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof agilecrmEndpointsNested>;
};

/**
 * One REST API key per connected account, with the email of its user and the
 * account's subdomain: Agile CRM takes the email and key as HTTP Basic
 * credentials on https://<domain>.agilecrm.com.
 */
export const agilecrmAuthConfig = {
	api_key: { account: ['email', 'domain'] as const },
} as const satisfies PluginAuthConfig;

export type AgileCRMContext = CorsairPluginContext<
	typeof AgileCRMSchema,
	AgileCRMPluginOptions,
	undefined,
	typeof agilecrmAuthConfig
>;

export type AgileCRMKeyBuilderContext = KeyBuilderContext<
	AgileCRMPluginOptions,
	typeof agilecrmAuthConfig
>;

export type AgileCRMBoundEndpoints = BindEndpoints<
	typeof agilecrmEndpointsNested
>;

export type AgileCRMEndpoints = {
	[Id in keyof AgileCRMEndpointOutputs]: CorsairEndpoint<
		AgileCRMContext,
		AgileCRMEndpointInputs[Id],
		AgileCRMEndpointOutputs[Id]
	>;
};

export { agilecrmEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const agilecrmEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof agilecrmEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAgileCRMPlugin<T extends AgileCRMPluginOptions> = CorsairPlugin<
	'agilecrm',
	typeof AgileCRMSchema,
	typeof agilecrmEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof agilecrmAuthConfig
>;

export type InternalAgileCRMPlugin = BaseAgileCRMPlugin<AgileCRMPluginOptions>;

export type ExternalAgileCRMPlugin<T extends AgileCRMPluginOptions> =
	BaseAgileCRMPlugin<T>;

export function agilecrm<const T extends AgileCRMPluginOptions>(
	// Safe: every AgileCRMPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AgileCRMPluginOptions & T = {} as AgileCRMPluginOptions & T,
): ExternalAgileCRMPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'agilecrm',
		schema: AgileCRMSchema,
		options: options,
		hooks: options.hooks,
		endpoints: agilecrmEndpointsNested,
		webhooks: {},
		authConfig: agilecrmAuthConfig,
		endpointMeta: agilecrmEndpointMeta,
		endpointSchemas: agilecrmEndpointSchemas,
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
		keyBuilder: async (ctx: AgileCRMKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			if (local?.key) return local.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			// The key, its user's email and the account's subdomain are read together
			// and bound into one value, so the transport never resolves them separately.
			const [storedKey, email, domain] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_email?.()),
				tryGetStoredKey(() => ctx.keys?.get_domain?.()),
			]);
			if (!storedKey) throw new AuthMissingError('agilecrm', 'api_key');
			if (!email && !domain) return storedKey;
			// Every stored field goes with the key, even when another is missing:
			// a stored domain must still be checked against the domain option.
			return JSON.stringify({
				key: storedKey,
				...(email ? { email } : {}),
				...(domain ? { domain } : {}),
			});
		},
	} satisfies InternalAgileCRMPlugin;
}

export {
	AGILECRM_OPERATION_IDS,
	createAgileCRMOperation,
	getAgileCRMInputSchema,
	getAgileCRMOutputSchema,
} from './endpoints';
export type {
	AgileCRMEndpointInputs,
	AgileCRMEndpointOutputs,
	AgileCRMJsonValue,
	AgileCRMOperationId,
} from './endpoints/types';
export {
	AgileCRMEndpointInputSchemas,
	AgileCRMEndpointOutputSchemas,
} from './endpoints/types';
