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
import { connection, storedValue } from './client';
import {
	salesmateEndpointMeta,
	salesmateEndpointSchemas,
	salesmateEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SalesmateSchema } from './schema';

export const salesmateAuthConfig = {
	api_key: { account: ['link_name', 'session_token'] as const },
} as const satisfies PluginAuthConfig;

export type SalesmatePluginOptions = {
	authType?: 'api_key';
	key?: string;
	linkName?: string;
	sessionToken?: string;
	hooks?: SalesmatePlugin<SalesmatePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof salesmateEndpoints>;
};

export type SalesmateContext = CorsairPluginContext<
	typeof SalesmateSchema,
	SalesmatePluginOptions,
	undefined,
	typeof salesmateAuthConfig
>;
export type SalesmateBoundEndpoints = BindEndpoints<typeof salesmateEndpoints>;

export type SalesmatePlugin<T extends SalesmatePluginOptions> = CorsairPlugin<
	'salesmate',
	typeof SalesmateSchema,
	typeof salesmateEndpoints,
	{},
	T,
	'api_key',
	typeof salesmateAuthConfig
>;

export { salesmateEndpointSchemas };

export function salesmate<const T extends SalesmatePluginOptions>(
	incoming: SalesmatePluginOptions & T = {} as SalesmatePluginOptions & T,
): SalesmatePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'salesmate',
		authConfig: salesmateAuthConfig,
		schema: SalesmateSchema,
		options,
		hooks: options.hooks,
		endpoints: salesmateEndpoints,
		webhooks: {},
		endpointMeta: salesmateEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof salesmateEndpoints
		>,
		endpointSchemas: salesmateEndpointSchemas,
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
				SalesmatePluginOptions,
				typeof salesmateAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, linkName, sessionToken] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_link_name?.()),
				storedValue(() => ctx.keys?.get_session_token?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				linkName: linkName ?? (useDefaults ? options.linkName : undefined),
				sessionToken:
					sessionToken ?? (useDefaults ? options.sessionToken : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('salesmate', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	salesmateEndpointInputSchemas,
	salesmateEndpointOutputSchemas,
} from './endpoints/types';
