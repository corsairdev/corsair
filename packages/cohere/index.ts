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
import { cohereEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CohereSchema } from './schema';

export type CoherePluginOptions = {
	/** `managed_pricing` runs calls on Corsair's Cohere key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Cohere API key, sent as `Authorization: Bearer`. */
	key?: string;
	hooks?: InternalCoherePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cohereEndpointsNested>;
};

export const cohereAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CohereContext = CorsairPluginContext<
	typeof CohereSchema,
	CoherePluginOptions,
	undefined,
	typeof cohereAuthConfig
>;

export type CohereKeyBuilderContext = KeyBuilderContext<
	CoherePluginOptions,
	typeof cohereAuthConfig
>;

const ids = ['embed.create', 'rerank.create'] as const;

export const cohereEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof cohereEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const cohereEndpointMeta = {
	'embed.create': read('Embed texts and return float vectors'),
	'rerank.create': read('Score documents against a query and return the order'),
} as const satisfies RequiredPluginEndpointMeta<typeof cohereEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;
const cohereManagedPricingCache = createManagedPricingCredentialCache();

export type BaseCoherePlugin<T extends CoherePluginOptions> = CorsairPlugin<
	'cohere',
	typeof CohereSchema,
	typeof cohereEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof cohereAuthConfig
>;

export type InternalCoherePlugin = BaseCoherePlugin<CoherePluginOptions>;
export type ExternalCoherePlugin<T extends CoherePluginOptions> =
	BaseCoherePlugin<T>;

export function cohere<const T extends CoherePluginOptions>(
	// `{}` satisfies every option, all optional; the cast only adds the caller's
	// literal type T, which TypeScript can't infer for a default value.
	incomingOptions: CoherePluginOptions & T = {} as CoherePluginOptions & T,
): ExternalCoherePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"cohere: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Cohere key. Drop `key`, or use authType 'api_key' to call Cohere with your own key.",
		);
	}
	return {
		id: 'cohere',
		authConfig: cohereAuthConfig,
		schema: CohereSchema,
		options,
		hooks: options.hooks,
		endpoints: cohereEndpointsNested,
		webhooks: {},
		endpointMeta: cohereEndpointMeta,
		endpointSchemas: cohereEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: CohereKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key?.trim()) return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'cohere',
					cache: cohereManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('cohere', 'api_key');
		},
	} satisfies InternalCoherePlugin;
}
