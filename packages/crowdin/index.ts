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
import type { CrowdinAuthOptions } from './auth';
import {
	checkCrowdinStoredPairing,
	crowdinAccountFields,
	crowdinCallOrganization,
	resolveCrowdinTarget,
	storedOrganization,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	crowdinEndpointSchemas,
	crowdinEndpointsNested,
	crowdinEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CrowdinEndpointInputs,
	CrowdinEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CrowdinSchema } from './schema';
import {
	crowdinWebhookSchemas,
	crowdinWebhooks,
	matchCrowdinWebhook,
} from './webhooks';

export type CrowdinPluginOptions = CrowdinAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Crowdin personal access token with the requested project scopes. */
	key?: string;
	/**
	 * The signing secret of the webhook endpoint. Left out, the plugin reads
	 * the account's stored webhook_signature.
	 */
	webhookSecret?: string;
	hooks?: InternalCrowdinPlugin['hooks'];
	webhookHooks?: InternalCrowdinPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof crowdinEndpointsNested>;
};

/**
 * One API key per connected account. Set the organization only for Crowdin Enterprise so the account stores it
 * beside the key (auth.ts reads it).
 */
export const crowdinAuthConfig = {
	api_key: {
		account: crowdinAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type CrowdinContext = CorsairPluginContext<
	typeof CrowdinSchema,
	CrowdinPluginOptions,
	undefined,
	typeof crowdinAuthConfig
>;

export type CrowdinKeyBuilderContext = KeyBuilderContext<
	CrowdinPluginOptions,
	typeof crowdinAuthConfig
>;

export type CrowdinBoundEndpoints = BindEndpoints<
	typeof crowdinEndpointsNested
>;

export type CrowdinEndpoints = {
	[Id in keyof CrowdinEndpointOutputs]: CorsairEndpoint<
		CrowdinContext,
		CrowdinEndpointInputs[Id],
		CrowdinEndpointOutputs[Id]
	>;
};

export { crowdinEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const crowdinEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof crowdinEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCrowdinPlugin<T extends CrowdinPluginOptions> = CorsairPlugin<
	'crowdin',
	typeof CrowdinSchema,
	typeof crowdinEndpointsNested,
	typeof crowdinWebhooks,
	T,
	typeof defaultAuthType,
	typeof crowdinAuthConfig
>;

export type InternalCrowdinPlugin = BaseCrowdinPlugin<CrowdinPluginOptions>;

export type ExternalCrowdinPlugin<T extends CrowdinPluginOptions> =
	BaseCrowdinPlugin<T>;

export function crowdin<const T extends CrowdinPluginOptions>(
	// Safe: every CrowdinPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CrowdinPluginOptions & T = {} as CrowdinPluginOptions & T,
): ExternalCrowdinPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'crowdin',
		schema: CrowdinSchema,
		options: options,
		hooks: options.hooks,
		endpoints: crowdinEndpointsNested,
		webhooks: crowdinWebhooks,
		webhookSchemas: crowdinWebhookSchemas,
		webhookHooks: options.webhookHooks,
		authConfig: crowdinAuthConfig,
		endpointMeta: crowdinEndpointMeta,
		endpointSchemas: crowdinEndpointSchemas,
		pluginWebhookMatcher: matchCrowdinWebhook,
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
		keyBuilder: async (
			ctx: CrowdinKeyBuilderContext & { [crowdinCallOrganization]?: string },
			source,
		) => {
			const tenantOptions: CrowdinPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source === 'webhook') {
				if (tenantOptions.webhookSecret) return tenantOptions.webhookSecret;
				const secret = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				if (!secret?.trim()) {
					throw new AuthMissingError('crowdin', 'webhook_signature');
				}
				return secret;
			}
			if (tenantOptions.key) {
				const organization =
					tenantOptions.organization ??
					(await storedOrganization(ctx.keys)) ??
					'';
				await resolveCrowdinTarget({
					key: tenantOptions.key,
					options: { organization },
				});
				ctx[crowdinCallOrganization] = organization;
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			// Concurrent getters use the same account-row snapshot in core.
			const [storedKey, stored] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				storedOrganization(ctx.keys),
			]);
			if (!storedKey) throw new AuthMissingError('crowdin', 'api_key');
			const organization = stored ?? '';
			checkCrowdinStoredPairing(tenantOptions, organization);
			await resolveCrowdinTarget({ key: storedKey, options: { organization } });
			ctx[crowdinCallOrganization] = organization;
			return storedKey;
		},
	} satisfies InternalCrowdinPlugin;
}

export {
	CROWDIN_OPERATION_IDS,
	createCrowdinOperation,
	getCrowdinInputSchema,
	getCrowdinOutputSchema,
} from './endpoints';
export type {
	CrowdinEndpointInputs,
	CrowdinEndpointOutputs,
	CrowdinJsonValue,
	CrowdinOperationId,
} from './endpoints/types';
export {
	CrowdinEndpointInputSchemas,
	CrowdinEndpointOutputSchemas,
} from './endpoints/types';
