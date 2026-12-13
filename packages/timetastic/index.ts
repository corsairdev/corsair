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
	timetasticEndpointMeta,
	timetasticEndpointSchemas,
	timetasticEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TimetasticSchema } from './schema';

export const timetasticAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type TimetasticPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: TimetasticPlugin<TimetasticPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof timetasticEndpoints>;
};

export type TimetasticContext = CorsairPluginContext<
	typeof TimetasticSchema,
	TimetasticPluginOptions,
	undefined,
	typeof timetasticAuthConfig
>;
export type TimetasticBoundEndpoints = BindEndpoints<
	typeof timetasticEndpoints
>;

export type TimetasticPlugin<T extends TimetasticPluginOptions> = CorsairPlugin<
	'timetastic',
	typeof TimetasticSchema,
	typeof timetasticEndpoints,
	{},
	T,
	'api_key',
	typeof timetasticAuthConfig
>;

export { timetasticEndpointSchemas };

export function timetastic<const T extends TimetasticPluginOptions>(
	incoming: TimetasticPluginOptions & T = {} as TimetasticPluginOptions & T,
): TimetasticPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'timetastic',
		authConfig: timetasticAuthConfig,
		schema: TimetasticSchema,
		options,
		hooks: options.hooks,
		endpoints: timetasticEndpoints,
		webhooks: {},
		endpointMeta: timetasticEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof timetasticEndpoints
		>,
		endpointSchemas: timetasticEndpointSchemas,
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
				TimetasticPluginOptions,
				typeof timetasticAuthConfig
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
				throw new AuthMissingError('timetastic', 'api_key');
			return key;
		},
	};
}

export {
	timetasticEndpointInputSchemas,
	timetasticEndpointOutputSchemas,
} from './endpoints/types';
