import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import {
	activepiecesEndpointMeta,
	activepiecesEndpointSchemas,
	activepiecesEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ActivepiecesSchema } from './schema';

export const activepiecesAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ActivepiecesPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ActivepiecesPlugin<ActivepiecesPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof activepiecesEndpoints>;
};

export type ActivepiecesContext = CorsairPluginContext<
	typeof ActivepiecesSchema,
	ActivepiecesPluginOptions,
	undefined,
	typeof activepiecesAuthConfig
>;
export type ActivepiecesBoundEndpoints = BindEndpoints<
	typeof activepiecesEndpoints
>;

export type ActivepiecesPlugin<T extends ActivepiecesPluginOptions> =
	CorsairPlugin<
		'activepieces',
		typeof ActivepiecesSchema,
		typeof activepiecesEndpoints,
		{},
		T,
		'api_key',
		typeof activepiecesAuthConfig
	>;

export { activepiecesEndpointSchemas };

export function activepieces<const T extends ActivepiecesPluginOptions>(
	incoming: ActivepiecesPluginOptions & T = {} as ActivepiecesPluginOptions & T,
): ActivepiecesPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'activepieces',
		authConfig: activepiecesAuthConfig,
		schema: ActivepiecesSchema,
		options,
		hooks: options.hooks,
		endpoints: activepiecesEndpoints,
		webhooks: {},
		endpointMeta: activepiecesEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof activepiecesEndpoints
		>,
		endpointSchemas: activepiecesEndpointSchemas,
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
			ctx: KeyBuilderContext<
				ActivepiecesPluginOptions,
				typeof activepiecesAuthConfig
			>,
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
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[\x21-\x7e]+(?: [\x21-\x7e]+)*$/.test(key))
				throw new AuthMissingError('activepieces', 'api_key');
			return key;
		},
	};
}

export {
	activepiecesEndpointInputSchemas,
	activepiecesEndpointOutputSchemas,
} from './endpoints/types';
