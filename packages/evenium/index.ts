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
import { API_ORIGIN, storedKey } from './client';
import {
	eveniumEndpointSchemas,
	eveniumEndpointsNested,
	eveniumEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	EveniumEndpointInputs,
	EveniumEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EveniumSchema } from './schema';
export type EveniumPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Evenium API credential for the default tenant. */
	key?: string;
	/** Organizer host for the default tenant. */
	apiOrigin?: 'https://evenium.com' | 'https://evenium.net';
	hooks?: InternalEveniumPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof eveniumEndpointsNested>;
};

export const eveniumAuthConfig = {
	api_key: {
		account: ['api_origin'] as const,
	},
} as const satisfies PluginAuthConfig;

export type EveniumContext = CorsairPluginContext<
	typeof EveniumSchema,
	EveniumPluginOptions,
	undefined,
	typeof eveniumAuthConfig
>;

export type EveniumKeyBuilderContext = KeyBuilderContext<
	EveniumPluginOptions,
	typeof eveniumAuthConfig
>;

export type EveniumBoundEndpoints = BindEndpoints<
	typeof eveniumEndpointsNested
>;

export type EveniumEndpoints = {
	[Id in keyof EveniumEndpointOutputs]: CorsairEndpoint<
		EveniumContext,
		EveniumEndpointInputs[Id],
		EveniumEndpointOutputs[Id]
	>;
};

export { eveniumEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const eveniumEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof eveniumEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEveniumPlugin<T extends EveniumPluginOptions> = CorsairPlugin<
	'evenium',
	typeof EveniumSchema,
	typeof eveniumEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof eveniumAuthConfig
>;

export type InternalEveniumPlugin = BaseEveniumPlugin<EveniumPluginOptions>;

export type ExternalEveniumPlugin<T extends EveniumPluginOptions> =
	BaseEveniumPlugin<T>;

export function evenium<const T extends EveniumPluginOptions>(
	// Safe: every EveniumPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EveniumPluginOptions & T = {} as EveniumPluginOptions & T,
): ExternalEveniumPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'evenium',
		schema: EveniumSchema,
		options: options,
		hooks: options.hooks,
		endpoints: eveniumEndpointsNested,
		webhooks: {},
		authConfig: eveniumAuthConfig,
		endpointMeta: eveniumEndpointMeta,
		endpointSchemas: eveniumEndpointSchemas,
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
		keyBuilder: async (ctx: EveniumKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('evenium', 'api_key');
			const origin =
				(await storedKey(() => ctx.keys?.get_api_origin())) ??
				local?.apiOrigin ??
				API_ORIGIN;
			if (origin !== 'https://evenium.com' && origin !== 'https://evenium.net')
				throw new Error('Use an Evenium organizer host');
			return JSON.stringify([origin, token.trim()]);
		},
	} satisfies InternalEveniumPlugin;
}

export {
	createEveniumOperation,
	EVENIUM_OPERATION_IDS,
	getEveniumInputSchema,
	getEveniumOutputSchema,
} from './endpoints';
export type {
	EveniumEndpointInputs,
	EveniumEndpointOutputs,
	EveniumJsonValue,
	EveniumOperationId,
} from './endpoints/types';
export {
	EveniumEndpointInputSchemas,
	EveniumEndpointOutputSchemas,
} from './endpoints/types';
