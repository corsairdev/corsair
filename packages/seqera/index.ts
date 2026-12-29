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
	seqeraEndpointMeta as generatedEndpointMeta,
	seqeraEndpointSchemas,
	seqeraEndpointsNested,
} from './endpoints/catalog';
import type {
	SeqeraEndpointInputs,
	SeqeraEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SeqeraSchema } from './schema';

export type SeqeraPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Seqera Platform Cloud personal access token. */
	key?: string;
	hooks?: InternalSeqeraPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof seqeraEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const seqeraAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type SeqeraContext = CorsairPluginContext<
	typeof SeqeraSchema,
	SeqeraPluginOptions,
	undefined,
	typeof seqeraAuthConfig
>;

export type SeqeraKeyBuilderContext = KeyBuilderContext<
	SeqeraPluginOptions,
	typeof seqeraAuthConfig
>;

export type SeqeraBoundEndpoints = BindEndpoints<typeof seqeraEndpointsNested>;

export type SeqeraEndpoints = {
	[Id in keyof SeqeraEndpointOutputs]: CorsairEndpoint<
		SeqeraContext,
		SeqeraEndpointInputs[Id],
		SeqeraEndpointOutputs[Id]
	>;
};

export { seqeraEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const seqeraEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof seqeraEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSeqeraPlugin<T extends SeqeraPluginOptions> = CorsairPlugin<
	'seqera',
	typeof SeqeraSchema,
	typeof seqeraEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof seqeraAuthConfig
>;

export type InternalSeqeraPlugin = BaseSeqeraPlugin<SeqeraPluginOptions>;

export type ExternalSeqeraPlugin<T extends SeqeraPluginOptions> =
	BaseSeqeraPlugin<T>;

export function seqera<const T extends SeqeraPluginOptions>(
	// Safe: every SeqeraPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SeqeraPluginOptions & T = {} as SeqeraPluginOptions & T,
): ExternalSeqeraPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'seqera',
		schema: SeqeraSchema,
		options: options,
		hooks: options.hooks,
		endpoints: seqeraEndpointsNested,
		webhooks: {},
		authConfig: seqeraAuthConfig,
		endpointMeta: seqeraEndpointMeta,
		endpointSchemas: seqeraEndpointSchemas,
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
		keyBuilder: async (ctx: SeqeraKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const storedKey =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!storedKey) throw new AuthMissingError('seqera', 'api_key');
			return storedKey;
		},
	} satisfies InternalSeqeraPlugin;
}

export {
	createSeqeraOperation,
	getSeqeraInputSchema,
	getSeqeraOutputSchema,
	SEQERA_OPERATION_IDS,
} from './endpoints';
export type {
	SeqeraEndpointInputs,
	SeqeraEndpointOutputs,
	SeqeraJsonValue,
	SeqeraOperationId,
} from './endpoints/types';
export {
	SeqeraEndpointInputSchemas,
	SeqeraEndpointOutputSchemas,
} from './endpoints/types';
