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
	exceptionlessEndpointMeta,
	exceptionlessEndpointSchemas,
	exceptionlessEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { ExceptionlessSchema } from './schema';

export const exceptionlessAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type ExceptionlessPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: ExceptionlessPlugin<ExceptionlessPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof exceptionlessEndpoints>;
};

export type ExceptionlessContext = CorsairPluginContext<
	typeof ExceptionlessSchema,
	ExceptionlessPluginOptions,
	undefined,
	typeof exceptionlessAuthConfig
>;
export type ExceptionlessBoundEndpoints = BindEndpoints<
	typeof exceptionlessEndpoints
>;

export type ExceptionlessPlugin<T extends ExceptionlessPluginOptions> =
	CorsairPlugin<
		'exceptionless',
		typeof ExceptionlessSchema,
		typeof exceptionlessEndpoints,
		{},
		T,
		'api_key',
		typeof exceptionlessAuthConfig
	>;

export { exceptionlessEndpointSchemas };

export function exceptionless<const T extends ExceptionlessPluginOptions>(
	incoming: ExceptionlessPluginOptions & T = {} as ExceptionlessPluginOptions &
		T,
): ExceptionlessPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'exceptionless',
		authConfig: exceptionlessAuthConfig,
		schema: ExceptionlessSchema,
		options,
		hooks: options.hooks,
		endpoints: exceptionlessEndpoints,
		webhooks: {},
		endpointMeta:
			exceptionlessEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof exceptionlessEndpoints
			>,
		endpointSchemas: exceptionlessEndpointSchemas,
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
				ExceptionlessPluginOptions,
				typeof exceptionlessAuthConfig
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
				throw new AuthMissingError('exceptionless', 'api_key');
			return key;
		},
	};
}

export {
	exceptionlessEndpointInputSchemas,
	exceptionlessEndpointOutputSchemas,
} from './endpoints/types';
