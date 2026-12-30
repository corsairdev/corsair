import type {
	AuthTypes,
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
import { curatedEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CuratedSchema } from './schema';

export type CuratedPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Account API key, sent as `Authorization: Token token="..."`. */
	key?: string;
	hooks?: InternalCuratedPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof curatedEndpointsNested>;
};

export const curatedAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CuratedContext = CorsairPluginContext<
	typeof CuratedSchema,
	CuratedPluginOptions,
	undefined,
	typeof curatedAuthConfig
>;

export type CuratedKeyBuilderContext = KeyBuilderContext<
	CuratedPluginOptions,
	typeof curatedAuthConfig
>;

const ids = [
	'publications.list',
	'issues.list',
	'issues.create',
	'categories.list',
	'subscribers.list',
	'links.create',
] as const;

export const curatedEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof curatedEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

export const curatedEndpointMeta = {
	'publications.list': read('List publication ids and names'),
	'issues.list': read('List issue titles for a publication'),
	'issues.create': write('Create a draft issue'),
	'categories.list': read('List category codes and names'),
	'subscribers.list': read('List subscriber emails'),
	'links.create': write('Collect a link for a publication'),
} as const satisfies RequiredPluginEndpointMeta<typeof curatedEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseCuratedPlugin<T extends CuratedPluginOptions> = CorsairPlugin<
	'curated',
	typeof CuratedSchema,
	typeof curatedEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof curatedAuthConfig
>;

export type InternalCuratedPlugin = BaseCuratedPlugin<CuratedPluginOptions>;
export type ExternalCuratedPlugin<T extends CuratedPluginOptions> =
	BaseCuratedPlugin<T>;

export function curated<const T extends CuratedPluginOptions>(
	incomingOptions: CuratedPluginOptions & T = {} as CuratedPluginOptions & T,
): ExternalCuratedPlugin<T> {
	const options = {
		...incomingOptions,
		authType: defaultAuthType,
	};
	return {
		id: 'curated',
		authConfig: curatedAuthConfig,
		schema: CuratedSchema,
		options,
		hooks: options.hooks,
		endpoints: curatedEndpointsNested,
		webhooks: {},
		endpointMeta: curatedEndpointMeta,
		endpointSchemas: curatedEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: CuratedKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key;
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('curated', 'api_key');
		},
	} satisfies InternalCuratedPlugin;
}
