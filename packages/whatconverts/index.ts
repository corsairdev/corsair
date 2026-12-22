import type {
	BindEndpoints,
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
import {
	whatconvertsEndpointMeta,
	whatconvertsEndpointSchemas,
	whatconvertsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { WhatConvertsSchema } from './schema';
export const whatconvertsAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;
export type WhatConvertsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API token from a profile or master account. */
	key?: string;
	secret?: string;
	hooks?: WhatConvertsPlugin<WhatConvertsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof whatconvertsEndpoints>;
};

export type WhatConvertsContext = CorsairPluginContext<
	typeof WhatConvertsSchema,
	WhatConvertsPluginOptions,
	undefined,
	typeof whatconvertsAuthConfig
>;
export type WhatConvertsBoundEndpoints = BindEndpoints<
	typeof whatconvertsEndpoints
>;
export type WhatConvertsPlugin<T extends WhatConvertsPluginOptions> =
	CorsairPlugin<
		'whatconverts',
		typeof WhatConvertsSchema,
		typeof whatconvertsEndpoints,
		{},
		T,
		'api_key',
		typeof whatconvertsAuthConfig
	>;
export { whatconvertsEndpointSchemas };
export {
	whatconvertsEndpointInputSchemas,
	whatconvertsEndpointOutputSchemas,
} from './endpoints/types';

async function stored(
	read: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return await read();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function whatconverts<const T extends WhatConvertsPluginOptions>(
	incoming: WhatConvertsPluginOptions & T = {} as WhatConvertsPluginOptions & T,
): WhatConvertsPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'whatconverts',
		authConfig: whatconvertsAuthConfig,
		schema: WhatConvertsSchema,
		options,
		hooks: options.hooks,
		endpoints: whatconvertsEndpoints,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		endpointMeta: whatconvertsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof whatconvertsEndpoints
		>,
		endpointSchemas:
			whatconvertsEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof whatconvertsEndpoints
			>,

		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(([k]) => !Object.hasOwn(custom, k)),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<
				WhatConvertsPluginOptions,
				typeof whatconvertsAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			// A saved connection and the factory defaults may identify different accounts.
			// Never complete a partial saved connection with fields from the other source.
			const saved = await Promise.all([
				stored(() => ctx.keys?.get_api_key?.()),
				stored(() => ctx.keys?.get_api_secret?.()),
			]);
			const [token, secret] =
				fallback && saved.every((field) => field == null)
					? ([options.key, options.secret] as const)
					: saved;

			if (
				!token ||
				!/^[!-9;-~]+$/.test(token) ||
				!secret ||
				!/^[!-~]+$/.test(secret)
			)
				throw new AuthMissingError('whatconverts', 'api_key');
			return Buffer.from(token + ':' + secret).toString('base64');
		},
	};
}
