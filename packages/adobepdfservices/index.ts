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
import type { AdobeRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	adobepdfservicesEndpointSchemas,
	adobepdfservicesEndpointsNested,
	adobepdfservicesEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AdobePdfServicesEndpointInputs,
	AdobePdfServicesEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AdobePdfServicesSchema } from './schema';
import {
	adobepdfservicesWebhookSchemas,
	adobepdfservicesWebhooks,
	matchesAdobeWebhook,
} from './webhooks';

type AdobePdfServicesEventHooks = NonNullable<
	NonNullable<InternalAdobePdfServicesPlugin['webhookHooks']>['events']
>;

export type AdobePdfServicesPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An Adobe PDF Services client secret. */
	key?: string;
	/** Adobe PDF Services client ID. */
	clientId?: string;
	region?: AdobeRegion;
	/** A callback secret for the default tenant. */
	webhookSecret?: string;
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof AdobePdfServicesEventHooks]?: Pick<
				NonNullable<AdobePdfServicesEventHooks[Name]>,
				'after'
			>;
		};
	};
	hooks?: InternalAdobePdfServicesPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof adobepdfservicesEndpointsNested>;
};

/** Service credentials and the processing region belong to the connected account. */
export const adobepdfservicesAuthConfig = {
	api_key: { account: ['client_id', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type AdobePdfServicesContext = CorsairPluginContext<
	typeof AdobePdfServicesSchema,
	AdobePdfServicesPluginOptions,
	undefined,
	typeof adobepdfservicesAuthConfig
>;

export type AdobePdfServicesKeyBuilderContext = KeyBuilderContext<
	AdobePdfServicesPluginOptions,
	typeof adobepdfservicesAuthConfig
>;

export type AdobePdfServicesBoundEndpoints = BindEndpoints<
	typeof adobepdfservicesEndpointsNested
>;

export type AdobePdfServicesEndpoints = {
	[Id in keyof AdobePdfServicesEndpointOutputs]: CorsairEndpoint<
		AdobePdfServicesContext,
		AdobePdfServicesEndpointInputs[Id],
		AdobePdfServicesEndpointOutputs[Id]
	>;
};

export { adobepdfservicesEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const adobepdfservicesEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof adobepdfservicesEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAdobePdfServicesPlugin<
	T extends AdobePdfServicesPluginOptions,
> = CorsairPlugin<
	'adobepdfservices',
	typeof AdobePdfServicesSchema,
	typeof adobepdfservicesEndpointsNested,
	typeof adobepdfservicesWebhooks,
	T,
	typeof defaultAuthType,
	typeof adobepdfservicesAuthConfig
>;

export type InternalAdobePdfServicesPlugin =
	BaseAdobePdfServicesPlugin<AdobePdfServicesPluginOptions>;

export type ExternalAdobePdfServicesPlugin<
	T extends AdobePdfServicesPluginOptions,
> = BaseAdobePdfServicesPlugin<T>;

export function adobepdfservices<const T extends AdobePdfServicesPluginOptions>(
	// Safe: every AdobePdfServicesPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AdobePdfServicesPluginOptions &
		T = {} as AdobePdfServicesPluginOptions & T,
): ExternalAdobePdfServicesPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'adobepdfservices',
		schema: AdobePdfServicesSchema,
		options: options,
		hooks: options.hooks,
		endpoints: adobepdfservicesEndpointsNested,
		webhooks: adobepdfservicesWebhooks,
		webhookSchemas: adobepdfservicesWebhookSchemas,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		authConfig: adobepdfservicesAuthConfig,
		endpointMeta: adobepdfservicesEndpointMeta,
		endpointSchemas: adobepdfservicesEndpointSchemas,
		pluginWebhookMatcher: matchesAdobeWebhook,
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
		keyBuilder: async (ctx: AdobePdfServicesKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return (
					stored ||
					(defaultTenant ? options.webhookSecret?.trim() : undefined) ||
					''
				);
			}
			const [storedSecret, storedId, storedRegion] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key()),
				tryGetStoredKey(() => ctx.keys?.get_client_id()),
				tryGetStoredKey(() => ctx.keys?.get_region()),
			]);
			const clientSecret =
				storedSecret || (defaultTenant ? options.key?.trim() : undefined);
			const clientId =
				storedId || (defaultTenant ? options.clientId?.trim() : undefined);
			const region =
				storedRegion || (defaultTenant ? options.region : undefined) || 'ue1';
			if (!clientId || !clientSecret)
				throw new AuthMissingError('adobepdfservices', 'api_key');
			if (region !== 'ue1' && region !== 'ew1') {
				throw new Error('Adobe PDF Services region must be ue1 or ew1');
			}
			return JSON.stringify({ clientId, clientSecret, region });
		},
	} satisfies InternalAdobePdfServicesPlugin;
}

export {
	ADOBEPDFSERVICES_OPERATION_IDS,
	createAdobePdfServicesOperation,
	getAdobePdfServicesInputSchema,
	getAdobePdfServicesOutputSchema,
} from './endpoints';
export type {
	AdobePdfServicesEndpointInputs,
	AdobePdfServicesEndpointOutputs,
	AdobePdfServicesJsonValue,
	AdobePdfServicesOperationId,
} from './endpoints/types';
export {
	AdobePdfServicesEndpointInputSchemas,
	AdobePdfServicesEndpointOutputSchemas,
} from './endpoints/types';
