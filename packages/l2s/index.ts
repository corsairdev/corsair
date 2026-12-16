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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { Urls, User } from './endpoints';
import type { L2sEndpointInputs, L2sEndpointOutputs } from './endpoints/types';
import {
	L2sEndpointInputSchemas,
	L2sEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { L2sSchema } from './schema';

export type L2sPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalL2sPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof l2sEndpointsNested>;
};

export type L2sContext = CorsairPluginContext<
	typeof L2sSchema,
	L2sPluginOptions,
	undefined,
	typeof l2sAuthConfig
>;

export type L2sKeyBuilderContext = KeyBuilderContext<
	L2sPluginOptions,
	typeof l2sAuthConfig
>;

export type L2sBoundEndpoints = BindEndpoints<typeof l2sEndpointsNested>;

type L2sEndpoint<K extends keyof L2sEndpointOutputs> = CorsairEndpoint<
	L2sContext,
	L2sEndpointInputs[K],
	L2sEndpointOutputs[K]
>;

export type L2sEndpoints = {
	shorten: L2sEndpoint<'shorten'>;
	get: L2sEndpoint<'get'>;
	list: L2sEndpoint<'list'>;
	settings: L2sEndpoint<'settings'>;
};

const l2sEndpointsNested = {
	urls: {
		shorten: Urls.shorten,
		get: Urls.get,
		list: Urls.list,
	},
	user: {
		settings: User.settings,
	},
} as const;

const l2sWebhooksNested = {} as const;

export const l2sEndpointSchemas = {
	'urls.shorten': {
		input: L2sEndpointInputSchemas.shorten,
		output: L2sEndpointOutputSchemas.shorten,
	},
	'urls.get': {
		input: L2sEndpointInputSchemas.get,
		output: L2sEndpointOutputSchemas.get,
	},
	'urls.list': {
		input: L2sEndpointInputSchemas.list,
		output: L2sEndpointOutputSchemas.list,
	},
	'user.settings': {
		input: L2sEndpointInputSchemas.settings,
		output: L2sEndpointOutputSchemas.settings,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof l2sEndpointsNested>;

const l2sEndpointMeta = {
	'urls.shorten': {
		riskLevel: 'write',
		description: 'Create a shortened URL',
	},
	'urls.get': {
		riskLevel: 'read',
		description: 'Get one shortened URL by id',
	},
	'urls.list': {
		riskLevel: 'read',
		description: 'List shortened URLs for the authenticated account',
	},
	'user.settings': {
		riskLevel: 'read',
		description: 'Read the authenticated user settings',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof l2sEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export const l2sAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseL2sPlugin<T extends L2sPluginOptions> = CorsairPlugin<
	'l2s',
	typeof L2sSchema,
	typeof l2sEndpointsNested,
	typeof l2sWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof l2sAuthConfig
>;

export type InternalL2sPlugin = BaseL2sPlugin<L2sPluginOptions>;

export type ExternalL2sPlugin<T extends L2sPluginOptions> = BaseL2sPlugin<T>;

export function l2s<const T extends L2sPluginOptions>(
	incomingOptions: L2sPluginOptions & T = {} as L2sPluginOptions & T,
): ExternalL2sPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const { DEFAULT: defaultHandler, ...specificDefaults } = errorHandlers;
	return {
		id: 'l2s',
		authConfig: l2sAuthConfig,
		schema: L2sSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: l2sEndpointsNested,
		webhooks: l2sWebhooksNested,
		endpointMeta: l2sEndpointMeta,
		endpointSchemas: l2sEndpointSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: {
			...specificDefaults,
			...(options.errorHandlers || {}),
			DEFAULT: options.errorHandlers?.DEFAULT || defaultHandler,
		},
		keyBuilder: async (ctx: L2sKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint') {
				const res = await tryGetStoredKey(() => ctx.keys?.get_api_key());
				if (!res) {
					throw new AuthMissingError('l2s', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('l2s', 'api_key');
		},
	} satisfies InternalL2sPlugin;
}

export type {
	GetUrlInput,
	L2sEndpointInputs,
	L2sEndpointOutputs,
	L2sSuccess,
	ListUrlsInput,
	SettingsInput,
	ShortenInput,
} from './endpoints/types';

export {
	GetUrlInputSchema,
	L2sSuccessSchema,
	ListUrlsInputSchema,
	SettingsInputSchema,
	ShortenInputSchema,
} from './endpoints/types';
