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
	motherduckEndpointMeta as generatedEndpointMeta,
	motherduckEndpointSchemas,
	motherduckEndpointsNested,
} from './endpoints/catalog';
import type {
	MotherDuckEndpointInputs,
	MotherDuckEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MotherDuckSchema } from './schema';

export type MotherDuckPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A MotherDuck read/write token with the permissions needed for the selected operation. */
	key?: string;
	hooks?: InternalMotherDuckPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof motherduckEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const motherduckAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MotherDuckContext = CorsairPluginContext<
	typeof MotherDuckSchema,
	MotherDuckPluginOptions,
	undefined,
	typeof motherduckAuthConfig
>;

export type MotherDuckKeyBuilderContext = KeyBuilderContext<
	MotherDuckPluginOptions,
	typeof motherduckAuthConfig
>;

export type MotherDuckBoundEndpoints = BindEndpoints<
	typeof motherduckEndpointsNested
>;

export type MotherDuckEndpoints = {
	[Id in keyof MotherDuckEndpointOutputs]: CorsairEndpoint<
		MotherDuckContext,
		MotherDuckEndpointInputs[Id],
		MotherDuckEndpointOutputs[Id]
	>;
};

export { motherduckEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const motherduckEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof motherduckEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseMotherDuckPlugin<T extends MotherDuckPluginOptions> =
	CorsairPlugin<
		'motherduck',
		typeof MotherDuckSchema,
		typeof motherduckEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof motherduckAuthConfig
	>;

export type InternalMotherDuckPlugin =
	BaseMotherDuckPlugin<MotherDuckPluginOptions>;

export type ExternalMotherDuckPlugin<T extends MotherDuckPluginOptions> =
	BaseMotherDuckPlugin<T>;

export function motherduck<const T extends MotherDuckPluginOptions>(
	// Safe: every MotherDuckPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MotherDuckPluginOptions & T = {} as MotherDuckPluginOptions &
		T,
): ExternalMotherDuckPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'motherduck',
		schema: MotherDuckSchema,
		options: options,
		hooks: options.hooks,
		endpoints: motherduckEndpointsNested,
		webhooks: {},
		authConfig: motherduckAuthConfig,
		endpointMeta: motherduckEndpointMeta,
		endpointSchemas: motherduckEndpointSchemas,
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
		keyBuilder: async (ctx: MotherDuckKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('motherduck', 'api_key');
			return storedKey;
		},
	} satisfies InternalMotherDuckPlugin;
}

export {
	createMotherDuckOperation,
	getMotherDuckInputSchema,
	getMotherDuckOutputSchema,
	MOTHERDUCK_OPERATION_IDS,
} from './endpoints';
export type {
	MotherDuckEndpointInputs,
	MotherDuckEndpointOutputs,
	MotherDuckJsonValue,
	MotherDuckOperationId,
} from './endpoints/types';
export {
	MotherDuckEndpointInputSchemas,
	MotherDuckEndpointOutputSchemas,
} from './endpoints/types';
