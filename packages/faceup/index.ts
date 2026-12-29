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
import { regionSchema, storedKey } from './client';
import {
	faceupEndpointSchemas,
	faceupEndpointsNested,
	faceupEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FaceupEndpointInputs,
	FaceupEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FaceupSchema } from './schema';
export type FaceupPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Organization API key for the default tenant. */
	key?: string;
	/** FaceUp data hosting region for the default tenant. */
	region?: string;
	hooks?: InternalFaceupPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof faceupEndpointsNested>;
};

export const faceupAuthConfig = {
	api_key: {
		account: ['region'] as const,
	},
} as const satisfies PluginAuthConfig;

export type FaceupContext = CorsairPluginContext<
	typeof FaceupSchema,
	FaceupPluginOptions,
	undefined,
	typeof faceupAuthConfig
>;

export type FaceupKeyBuilderContext = KeyBuilderContext<
	FaceupPluginOptions,
	typeof faceupAuthConfig
>;

export type FaceupBoundEndpoints = BindEndpoints<typeof faceupEndpointsNested>;

export type FaceupEndpoints = {
	[Id in keyof FaceupEndpointOutputs]: CorsairEndpoint<
		FaceupContext,
		FaceupEndpointInputs[Id],
		FaceupEndpointOutputs[Id]
	>;
};

export { faceupEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const faceupEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof faceupEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFaceupPlugin<T extends FaceupPluginOptions> = CorsairPlugin<
	'faceup',
	typeof FaceupSchema,
	typeof faceupEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof faceupAuthConfig
>;

export type InternalFaceupPlugin = BaseFaceupPlugin<FaceupPluginOptions>;

export type ExternalFaceupPlugin<T extends FaceupPluginOptions> =
	BaseFaceupPlugin<T>;

export function faceup<const T extends FaceupPluginOptions>(
	// Safe: every FaceupPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FaceupPluginOptions & T = {} as FaceupPluginOptions & T,
): ExternalFaceupPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'faceup',
		schema: FaceupSchema,
		options: options,
		hooks: options.hooks,
		endpoints: faceupEndpointsNested,
		webhooks: {},
		authConfig: faceupAuthConfig,
		endpointMeta: faceupEndpointMeta,
		endpointSchemas: faceupEndpointSchemas,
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
		keyBuilder: async (ctx: FaceupKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [savedToken, savedRegion] = await Promise.all([
				storedKey(() => ctx.keys?.get_api_key()),
				storedKey(() => ctx.keys?.get_region()),
			]);
			const token = savedToken ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('faceup', 'api_key');
			const region = regionSchema.safeParse(savedRegion ?? local?.region);
			if (!region.success)
				throw new Error(
					'Set the FaceUp data hosting region on this connection',
				);
			return JSON.stringify([region.data, token.trim()]);
		},
	} satisfies InternalFaceupPlugin;
}

export {
	createFaceupOperation,
	FACEUP_OPERATION_IDS,
	getFaceupInputSchema,
	getFaceupOutputSchema,
} from './endpoints';
export type {
	FaceupEndpointInputs,
	FaceupEndpointOutputs,
	FaceupOperationId,
} from './endpoints/types';
export {
	FaceupEndpointInputSchemas,
	FaceupEndpointOutputSchemas,
} from './endpoints/types';
