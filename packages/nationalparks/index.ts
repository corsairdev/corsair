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
	nationalparksEndpointMeta,
	nationalparksEndpointSchemas,
	nationalparksEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { NationalParksSchema } from './schema';

export const nationalparksAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type NationalParksPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: NationalParksPlugin<NationalParksPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof nationalparksEndpoints>;
};

export type NationalParksContext = CorsairPluginContext<
	typeof NationalParksSchema,
	NationalParksPluginOptions,
	undefined,
	typeof nationalparksAuthConfig
>;
export type NationalParksBoundEndpoints = BindEndpoints<
	typeof nationalparksEndpoints
>;

export type NationalParksPlugin<T extends NationalParksPluginOptions> =
	CorsairPlugin<
		'nationalparks',
		typeof NationalParksSchema,
		typeof nationalparksEndpoints,
		{},
		T,
		'api_key',
		typeof nationalparksAuthConfig
	>;

export { nationalparksEndpointSchemas };

export function nationalparks<const T extends NationalParksPluginOptions>(
	incoming: NationalParksPluginOptions & T = {} as NationalParksPluginOptions &
		T,
): NationalParksPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'nationalparks',
		authConfig: nationalparksAuthConfig,
		schema: NationalParksSchema,
		options,
		hooks: options.hooks,
		endpoints: nationalparksEndpoints,
		webhooks: {},
		endpointMeta:
			nationalparksEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof nationalparksEndpoints
			>,
		endpointSchemas: nationalparksEndpointSchemas,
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
				NationalParksPluginOptions,
				typeof nationalparksAuthConfig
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
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('nationalparks', 'api_key');
			return key;
		},
	};
}

export {
	nationalparksEndpointInputSchemas,
	nationalparksEndpointOutputSchemas,
} from './endpoints/types';
