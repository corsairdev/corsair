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
	electricitymapsEndpointMeta,
	electricitymapsEndpointSchemas,
	electricitymapsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ElectricityMapsSchema } from './schema';

export const electricitymapsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ElectricityMapsPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ElectricityMapsPlugin<ElectricityMapsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof electricitymapsEndpoints>;
};

export type ElectricityMapsContext = CorsairPluginContext<
	typeof ElectricityMapsSchema,
	ElectricityMapsPluginOptions,
	undefined,
	typeof electricitymapsAuthConfig
>;
export type ElectricityMapsBoundEndpoints = BindEndpoints<
	typeof electricitymapsEndpoints
>;

export type ElectricityMapsPlugin<T extends ElectricityMapsPluginOptions> =
	CorsairPlugin<
		'electricitymaps',
		typeof ElectricityMapsSchema,
		typeof electricitymapsEndpoints,
		{},
		T,
		'api_key',
		typeof electricitymapsAuthConfig
	>;

export { electricitymapsEndpointSchemas };

export function electricitymaps<const T extends ElectricityMapsPluginOptions>(
	incoming: ElectricityMapsPluginOptions &
		T = {} as ElectricityMapsPluginOptions & T,
): ElectricityMapsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'electricitymaps',
		authConfig: electricitymapsAuthConfig,
		schema: ElectricityMapsSchema,
		options,
		hooks: options.hooks,
		endpoints: electricitymapsEndpoints,
		webhooks: {},
		endpointMeta:
			electricitymapsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof electricitymapsEndpoints
			>,
		endpointSchemas: electricitymapsEndpointSchemas,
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
				ElectricityMapsPluginOptions,
				typeof electricitymapsAuthConfig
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
				throw new AuthMissingError('electricitymaps', 'api_key');
			return key;
		},
	};
}

export {
	electricitymapsEndpointInputSchemas,
	electricitymapsEndpointOutputSchemas,
} from './endpoints/types';
