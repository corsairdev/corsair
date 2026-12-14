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
import type { SophosCentralCredentials } from './auth';
import {
	createSophosCentralConnectionResolver,
	sophoscentralAccountFields,
} from './auth';
import {
	sophoscentralEndpointMeta as generatedEndpointMeta,
	sophoscentralEndpointSchemas,
	sophoscentralEndpointsNested,
} from './endpoints/catalog';
import type {
	SophosCentralEndpointInputs,
	SophosCentralEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SophosCentralSchema } from './schema';

export type SophosCentralPluginOptions = SophosCentralCredentials & {
	authType?: PickAuth<'api_key'>;
	hooks?: InternalSophosCentralPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof sophoscentralEndpointsNested>;
};

/** Tenant service principal credentials are stored per connected account. */
export const sophoscentralAuthConfig = {
	api_key: { account: sophoscentralAccountFields },
} as const satisfies PluginAuthConfig;

export type SophosCentralContext = CorsairPluginContext<
	typeof SophosCentralSchema,
	SophosCentralPluginOptions,
	undefined,
	typeof sophoscentralAuthConfig
>;

export type SophosCentralKeyBuilderContext = KeyBuilderContext<
	SophosCentralPluginOptions,
	typeof sophoscentralAuthConfig
>;

export type SophosCentralBoundEndpoints = BindEndpoints<
	typeof sophoscentralEndpointsNested
>;

export type SophosCentralEndpoints = {
	[Id in keyof SophosCentralEndpointOutputs]: CorsairEndpoint<
		SophosCentralContext,
		SophosCentralEndpointInputs[Id],
		SophosCentralEndpointOutputs[Id]
	>;
};

export { sophoscentralEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const sophoscentralEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof sophoscentralEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSophosCentralPlugin<T extends SophosCentralPluginOptions> =
	CorsairPlugin<
		'sophoscentral',
		typeof SophosCentralSchema,
		typeof sophoscentralEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof sophoscentralAuthConfig
	>;

export type InternalSophosCentralPlugin =
	BaseSophosCentralPlugin<SophosCentralPluginOptions>;

export type ExternalSophosCentralPlugin<T extends SophosCentralPluginOptions> =
	BaseSophosCentralPlugin<T>;

export function sophoscentral<const T extends SophosCentralPluginOptions>(
	// Safe: every SophosCentralPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SophosCentralPluginOptions &
		T = {} as SophosCentralPluginOptions & T,
): ExternalSophosCentralPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const connection = createSophosCentralConnectionResolver();
	return {
		id: 'sophoscentral',
		schema: SophosCentralSchema,
		options: options,
		hooks: options.hooks,
		endpoints: sophoscentralEndpointsNested,
		webhooks: {},
		authConfig: sophoscentralAuthConfig,
		endpointMeta: sophoscentralEndpointMeta,
		endpointSchemas: sophoscentralEndpointSchemas,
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
		keyBuilder: async (ctx: SophosCentralKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenant = ctx.tenantId ?? 'default';
			const endpointCtx = ctx as SophosCentralKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
				invalidateSophosCentralToken?: (token: string) => Promise<void>;
			};
			endpointCtx._refreshAuth = () =>
				connection.resolve(tenant, options, ctx.keys);
			endpointCtx.invalidateSophosCentralToken = (token) =>
				connection.invalidate(tenant, token);
			return connection.resolve(tenant, options, ctx.keys);
		},
	} satisfies InternalSophosCentralPlugin;
}

export {
	createSophosCentralOperation,
	getSophosCentralInputSchema,
	getSophosCentralOutputSchema,
	SOPHOSCENTRAL_OPERATION_IDS,
} from './endpoints';
export type {
	SophosCentralEndpointInputs,
	SophosCentralEndpointOutputs,
	SophosCentralJsonValue,
	SophosCentralOperationId,
} from './endpoints/types';
export {
	SophosCentralEndpointInputSchemas,
	SophosCentralEndpointOutputSchemas,
} from './endpoints/types';
