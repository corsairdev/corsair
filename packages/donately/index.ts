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
	donatelyEndpointSchemas,
	donatelyEndpointsNested,
	donatelyEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	DonatelyEndpointInputs,
	DonatelyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DonatelySchema } from './schema';

export type DonatelyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Donately API token from Settings → API. */
	key?: string;
	/** Donately account ID for the default tenant. Use accounts.getCurrent to find it. */
	accountId?: string;
	hooks?: InternalDonatelyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof donatelyEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const donatelyAuthConfig = {
	api_key: { account: ['account_id'] },
} as const satisfies PluginAuthConfig;

export type DonatelyContext = CorsairPluginContext<
	typeof DonatelySchema,
	DonatelyPluginOptions,
	undefined,
	typeof donatelyAuthConfig
>;

export type DonatelyKeyBuilderContext = KeyBuilderContext<
	DonatelyPluginOptions,
	typeof donatelyAuthConfig
>;

export type DonatelyBoundEndpoints = BindEndpoints<
	typeof donatelyEndpointsNested
>;

export type DonatelyEndpoints = {
	[Id in keyof DonatelyEndpointOutputs]: CorsairEndpoint<
		DonatelyContext,
		DonatelyEndpointInputs[Id],
		DonatelyEndpointOutputs[Id]
	>;
};

export { donatelyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const donatelyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof donatelyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseDonatelyPlugin<T extends DonatelyPluginOptions> = CorsairPlugin<
	'donately',
	typeof DonatelySchema,
	typeof donatelyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof donatelyAuthConfig
>;

export type InternalDonatelyPlugin = BaseDonatelyPlugin<DonatelyPluginOptions>;

export type ExternalDonatelyPlugin<T extends DonatelyPluginOptions> =
	BaseDonatelyPlugin<T>;

export function donately<const T extends DonatelyPluginOptions>(
	// Safe: every DonatelyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: DonatelyPluginOptions & T = {} as DonatelyPluginOptions & T,
): ExternalDonatelyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'donately',
		schema: DonatelySchema,
		options: options,
		hooks: options.hooks,
		endpoints: donatelyEndpointsNested,
		webhooks: {},
		authConfig: donatelyAuthConfig,
		endpointMeta: donatelyEndpointMeta,
		endpointSchemas: donatelyEndpointSchemas,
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
		keyBuilder: async (ctx: DonatelyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key =
				storedKey ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('donately', 'api_key');
			return key;
		},
	} satisfies InternalDonatelyPlugin;
}

export {
	createDonatelyOperation,
	DONATELY_OPERATION_IDS,
	getDonatelyInputSchema,
	getDonatelyOutputSchema,
} from './endpoints';
export type {
	DonatelyEndpointInputs,
	DonatelyEndpointOutputs,
	DonatelyJsonValue,
	DonatelyOperationId,
} from './endpoints/types';
export {
	DonatelyEndpointInputSchemas,
	DonatelyEndpointOutputSchemas,
} from './endpoints/types';
