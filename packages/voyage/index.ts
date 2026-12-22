import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { voyageEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { VoyageSchema } from './schema';

export type VoyagePluginOptions = {
	/** `managed_pricing` runs calls on Corsair's Voyage key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Voyage API key, sent as `Authorization: Bearer`. */
	key?: string;
	hooks?: InternalVoyagePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof voyageEndpointsNested>;
};

export const voyageAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type VoyageContext = CorsairPluginContext<
	typeof VoyageSchema,
	VoyagePluginOptions,
	undefined,
	typeof voyageAuthConfig
>;

export type VoyageKeyBuilderContext = KeyBuilderContext<
	VoyagePluginOptions,
	typeof voyageAuthConfig
>;

const ids = ['embed.create', 'rerank.create'] as const;

export const voyageEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof voyageEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const voyageEndpointMeta = {
	'embed.create': read('Embed text and return the vector'),
	'rerank.create': read('Score documents against a query and return the order'),
} as const satisfies RequiredPluginEndpointMeta<typeof voyageEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;
const voyageManagedPricingCache = createManagedPricingCredentialCache();

export type BaseVoyagePlugin<T extends VoyagePluginOptions> = CorsairPlugin<
	'voyage',
	typeof VoyageSchema,
	typeof voyageEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof voyageAuthConfig
>;

export type InternalVoyagePlugin = BaseVoyagePlugin<VoyagePluginOptions>;
export type ExternalVoyagePlugin<T extends VoyagePluginOptions> =
	BaseVoyagePlugin<T>;

export function voyage<const T extends VoyagePluginOptions>(
	// `{}` satisfies every option, all optional; the cast only adds the caller's
	// literal type T, which TypeScript can't infer for a default value.
	incomingOptions: VoyagePluginOptions & T = {} as VoyagePluginOptions & T,
): ExternalVoyagePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"voyage: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Voyage key. Drop `key`, or use authType 'api_key' to call Voyage with your own key.",
		);
	}
	return {
		id: 'voyage',
		authConfig: voyageAuthConfig,
		schema: VoyageSchema,
		options,
		hooks: options.hooks,
		endpoints: voyageEndpointsNested,
		webhooks: {},
		endpointMeta: voyageEndpointMeta,
		endpointSchemas: voyageEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: VoyageKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'voyage',
					cache: voyageManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('voyage', 'api_key');
		},
	} satisfies InternalVoyagePlugin;
}
