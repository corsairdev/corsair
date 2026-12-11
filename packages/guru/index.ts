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
import type { GuruBoundKeySnapshot } from './client';
import { guruBoundKeyMatches, tryGetStoredKey } from './client';
import {
	guruEndpointMeta as generatedEndpointMeta,
	guruEndpointSchemas,
	guruEndpointsNested,
} from './endpoints/catalog';
import type {
	GuruEndpointInputs,
	GuruEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GuruSchema } from './schema';

export type GuruPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Guru user or collection API token paired with its username. */
	key?: string;
	/** Guru user email or read-only collection ID. */
	username?: string;
	hooks?: InternalGuruPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof guruEndpointsNested>;
};

/** A Guru Basic username and token per connected account. */
export const guruAuthConfig = {
	api_key: { account: ['username'] as const },
} as const satisfies PluginAuthConfig;

export type GuruContext = CorsairPluginContext<
	typeof GuruSchema,
	GuruPluginOptions,
	undefined,
	typeof guruAuthConfig
> &
	GuruBoundKeySnapshot;

export type GuruKeyBuilderContext = KeyBuilderContext<
	GuruPluginOptions,
	typeof guruAuthConfig
>;

export type GuruBoundEndpoints = BindEndpoints<typeof guruEndpointsNested>;

export type GuruEndpoints = {
	[Id in keyof GuruEndpointOutputs]: CorsairEndpoint<
		GuruContext,
		GuruEndpointInputs[Id],
		GuruEndpointOutputs[Id]
	>;
};

export { guruEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const guruEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof guruEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseGuruPlugin<T extends GuruPluginOptions> = CorsairPlugin<
	'guru',
	typeof GuruSchema,
	typeof guruEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof guruAuthConfig
>;

export type InternalGuruPlugin = BaseGuruPlugin<GuruPluginOptions>;

export type ExternalGuruPlugin<T extends GuruPluginOptions> = BaseGuruPlugin<T>;

export function guru<const T extends GuruPluginOptions>(
	// Safe: every GuruPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: GuruPluginOptions & T = {} as GuruPluginOptions & T,
): ExternalGuruPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'guru',
		schema: GuruSchema,
		options: options,
		hooks: options.hooks,
		endpoints: guruEndpointsNested,
		webhooks: {},
		authConfig: guruAuthConfig,
		endpointMeta: guruEndpointMeta,
		endpointSchemas: guruEndpointSchemas,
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
		keyBuilder: async (ctx: GuruKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const selectedKey =
				storedKey ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!selectedKey) throw new AuthMissingError('guru', 'api_key');
			Object.assign(ctx, {
				[guruBoundKeyMatches]: (current: string | undefined) =>
					current === selectedKey,
			});
			return selectedKey;
		},
	} satisfies InternalGuruPlugin;
}

export {
	createGuruOperation,
	GURU_OPERATION_IDS,
	getGuruInputSchema,
	getGuruOutputSchema,
} from './endpoints';
export type {
	GuruEndpointInputs,
	GuruEndpointOutputs,
	GuruJsonValue,
	GuruOperationId,
} from './endpoints/types';
export {
	GuruEndpointInputSchemas,
	GuruEndpointOutputSchemas,
} from './endpoints/types';
