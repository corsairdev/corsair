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
	iqairEndpointMeta as generatedEndpointMeta,
	iqairEndpointSchemas,
	iqairEndpointsNested,
} from './endpoints/catalog';
import type {
	IqairEndpointInputs,
	IqairEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { IqairSchema } from './schema';

export type IqairPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Create an Air Quality API key in the IQAir Dashboard. */
	key?: string;

	hooks?: InternalIqairPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof iqairEndpointsNested>;
};

/** One API key per connected account, sent in the `key` query parameter. */
export const iqairAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type IqairContext = CorsairPluginContext<
	typeof IqairSchema,
	IqairPluginOptions,
	undefined,
	typeof iqairAuthConfig
>;

export type IqairKeyBuilderContext = KeyBuilderContext<
	IqairPluginOptions,
	typeof iqairAuthConfig
>;

export type IqairBoundEndpoints = BindEndpoints<typeof iqairEndpointsNested>;

export type IqairEndpoints = {
	[Id in keyof IqairEndpointOutputs]: CorsairEndpoint<
		IqairContext,
		IqairEndpointInputs[Id],
		IqairEndpointOutputs[Id]
	>;
};

export { iqairEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const iqairEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof iqairEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseIqairPlugin<T extends IqairPluginOptions> = CorsairPlugin<
	'iqair',
	typeof IqairSchema,
	typeof iqairEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof iqairAuthConfig
>;

export type InternalIqairPlugin = BaseIqairPlugin<IqairPluginOptions>;

export type ExternalIqairPlugin<T extends IqairPluginOptions> =
	BaseIqairPlugin<T>;

export function iqair<const T extends IqairPluginOptions>(
	// Safe: every IqairPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: IqairPluginOptions & T = {} as IqairPluginOptions & T,
): ExternalIqairPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'iqair',
		schema: IqairSchema,
		options: options,
		hooks: options.hooks,
		endpoints: iqairEndpointsNested,
		webhooks: {},
		authConfig: iqairAuthConfig,
		endpointMeta: iqairEndpointMeta,
		endpointSchemas: iqairEndpointSchemas,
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
		keyBuilder: async (ctx: IqairKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				storedKey || (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('iqair', 'api_key');
			return key;
		},
	} satisfies InternalIqairPlugin;
}

export {
	createIqairOperation,
	getIqairInputSchema,
	getIqairOutputSchema,
	IQAIR_OPERATION_IDS,
} from './endpoints';
export type {
	IqairEndpointInputs,
	IqairEndpointOutputs,
	IqairJsonValue,
	IqairOperationId,
} from './endpoints/types';
export {
	IqairEndpointInputSchemas,
	IqairEndpointOutputSchemas,
} from './endpoints/types';
