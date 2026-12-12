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
import { storedValue } from './client';
import {
	feedbinEndpointMeta,
	feedbinEndpointSchemas,
	feedbinEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FeedbinSchema } from './schema';

export const feedbinAuthConfig = {
	api_key: { account: ['api_email'] as const },
} as const satisfies PluginAuthConfig;

export type FeedbinPluginOptions = {
	authType?: 'api_key';
	/** An Feedbin administrator API key. */
	key?: string;
	/** Feedbin account email for the default tenant. */
	email?: string;
	hooks?: FeedbinPlugin<FeedbinPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof feedbinEndpoints>;
};

export type FeedbinContext = CorsairPluginContext<
	typeof FeedbinSchema,
	FeedbinPluginOptions,
	undefined,
	typeof feedbinAuthConfig
>;
export type FeedbinBoundEndpoints = BindEndpoints<typeof feedbinEndpoints>;

export type FeedbinPlugin<T extends FeedbinPluginOptions> = CorsairPlugin<
	'feedbin',
	typeof FeedbinSchema,
	typeof feedbinEndpoints,
	{},
	T,
	'api_key',
	typeof feedbinAuthConfig
>;

export { feedbinEndpointSchemas };

export function feedbin<const T extends FeedbinPluginOptions>(
	incoming: FeedbinPluginOptions & T = {} as FeedbinPluginOptions & T,
): FeedbinPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'feedbin',
		authConfig: feedbinAuthConfig,
		schema: FeedbinSchema,
		options,
		hooks: options.hooks,
		endpoints: feedbinEndpoints,
		webhooks: {},
		endpointMeta: feedbinEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof feedbinEndpoints
		>,
		endpointSchemas: feedbinEndpointSchemas,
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
			ctx: KeyBuilderContext<FeedbinPluginOptions, typeof feedbinAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const defaults =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const email =
				(await storedValue(() => ctx.keys?.get_api_email?.())) ||
				defaults?.email;
			const password =
				(await storedValue(() => ctx.keys?.get_api_key?.())) || defaults?.key;
			if (
				!email ||
				!password ||
				/[\r\n\x00:]/.test(email) ||
				/[\r\n\x00]/.test(password)
			)
				throw new AuthMissingError('feedbin', 'api_key');
			return email + '\n' + password;
		},
	};
}

export {
	feedbinEndpointInputSchemas,
	feedbinEndpointOutputSchemas,
} from './endpoints/types';
