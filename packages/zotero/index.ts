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
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	zoteroEndpointMeta,
	zoteroEndpointSchemas,
	zoteroEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ZoteroSchema } from './schema';

export const zoteroAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ZoteroPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: ZoteroPlugin<ZoteroPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zoteroEndpoints>;
};

export type ZoteroContext = CorsairPluginContext<
	typeof ZoteroSchema,
	ZoteroPluginOptions,
	undefined,
	typeof zoteroAuthConfig
>;
export type ZoteroBoundEndpoints = BindEndpoints<typeof zoteroEndpoints>;

export type ZoteroPlugin<T extends ZoteroPluginOptions> = CorsairPlugin<
	'zotero',
	typeof ZoteroSchema,
	typeof zoteroEndpoints,
	{},
	T,
	'api_key',
	typeof zoteroAuthConfig
>;

export { zoteroEndpointSchemas };

export function zotero<const T extends ZoteroPluginOptions>(
	incoming: ZoteroPluginOptions & T = {} as ZoteroPluginOptions & T,
): ZoteroPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'zotero',
		authConfig: zoteroAuthConfig,
		schema: ZoteroSchema,
		options,
		hooks: options.hooks,
		endpoints: zoteroEndpoints,
		webhooks: {},
		endpointMeta: zoteroEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof zoteroEndpoints
		>,
		endpointSchemas: zoteroEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: async (
			ctx: KeyBuilderContext<ZoteroPluginOptions, typeof zoteroAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (key == null) return '';
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('zotero', 'api_key');
			return key;
		},
	};
}

export {
	zoteroEndpointInputSchemas,
	zoteroEndpointOutputSchemas,
} from './endpoints/types';
