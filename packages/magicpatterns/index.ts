import type {
	AuthTypes,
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
	magicpatternsEndpointMeta as generatedEndpointMeta,
	magicpatternsEndpointSchemas,
	magicpatternsEndpointsNested,
} from './endpoints/catalog';
import type {
	MagicpatternsEndpointInputs,
	MagicpatternsEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MagicpatternsSchema } from './schema';

export type MagicpatternsPluginOptions = {
	/** Magic Patterns: MagicOS projects, prototypes, frames and files, previews, image generation, the MagicOS agent and legacy editor designs. */
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalMagicpatternsPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof magicpatternsEndpointsNested>;
};

export type MagicpatternsContext = CorsairPluginContext<
	typeof MagicpatternsSchema,
	MagicpatternsPluginOptions
>;

export type MagicpatternsKeyBuilderContext =
	KeyBuilderContext<MagicpatternsPluginOptions>;

export type MagicpatternsBoundEndpoints = BindEndpoints<
	typeof magicpatternsEndpointsNested
>;

export type MagicpatternsEndpoints = {
	[Id in keyof MagicpatternsEndpointOutputs]: CorsairEndpoint<
		MagicpatternsContext,
		MagicpatternsEndpointInputs[Id],
		MagicpatternsEndpointOutputs[Id]
	>;
};

/**
 * No webhook capability. Magic Patterns' API is its MCP server, which exposes only
 * request/response tools and sends no outbound events, so there is nothing for
 * this plugin to receive or match.
 */
const magicpatternsWebhooksNested = {} as const;

export { magicpatternsEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const magicpatternsEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof magicpatternsEndpointsNested
	>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export const magicpatternsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseMagicpatternsPlugin<T extends MagicpatternsPluginOptions> =
	CorsairPlugin<
		'magicpatterns',
		typeof MagicpatternsSchema,
		typeof magicpatternsEndpointsNested,
		typeof magicpatternsWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalMagicpatternsPlugin =
	BaseMagicpatternsPlugin<MagicpatternsPluginOptions>;

export type ExternalMagicpatternsPlugin<T extends MagicpatternsPluginOptions> =
	BaseMagicpatternsPlugin<T>;

export function magicpatterns<const T extends MagicpatternsPluginOptions>(
	incomingOptions: MagicpatternsPluginOptions &
		T = {} as MagicpatternsPluginOptions & T,
): ExternalMagicpatternsPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'magicpatterns',
		authConfig: magicpatternsAuthConfig,
		schema: MagicpatternsSchema,
		options: options,
		hooks: options.hooks,
		endpoints: magicpatternsEndpointsNested,
		webhooks: magicpatternsWebhooksNested,
		endpointMeta: magicpatternsEndpointMeta,
		endpointSchemas: magicpatternsEndpointSchemas,
		errorHandlers: (() => {
			// Core selects the first handler whose matcher accepts the error
			// (`Object.keys(...).find`), and DEFAULT matches everything, so
			// DEFAULT must always be evaluated last - otherwise it shadows any
			// custom handler a caller contributes through options. The caller's
			// DEFAULT is destructured out as well: spreading it in place would
			// keep its original key position, ahead of their other handlers.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		// Returns the stored Magic Patterns key (or the explicit option). When no
		// key is configured this throws AuthMissingError so core creates the
		// account-connect prompt for the tenant.
		keyBuilder: async (ctx: MagicpatternsKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint') {
				const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
				if (!storedKey) {
					throw new AuthMissingError('magicpatterns', 'api_key');
				}
				return storedKey;
			}

			return '';
		},
	} satisfies InternalMagicpatternsPlugin;
}

export { MagicpatternsAPIError } from './client';
export {
	getMagicpatternsInputSchema,
	getMagicpatternsOutputSchema,
	MAGICPATTERNS_OPERATION_IDS,
} from './endpoints';
export type {
	MagicpatternsEndpointInputs,
	MagicpatternsEndpointOutputs,
	MagicpatternsJsonValue,
	MagicpatternsOperationId,
} from './endpoints/types';
export {
	MagicpatternsEndpointInputSchemas,
	MagicpatternsEndpointOutputSchemas,
} from './endpoints/types';
