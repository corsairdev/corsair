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
	kanbantoolEndpointMeta,
	kanbantoolEndpointSchemas,
	kanbantoolEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { KanbanToolSchema } from './schema';

export const kanbantoolAuthConfig = {
	api_key: { account: ['subdomain'] },
} as const satisfies PluginAuthConfig;

export type KanbanToolPluginOptions = {
	authType?: 'api_key';
	key?: string;
	subdomain?: string;
	hooks?: KanbanToolPlugin<KanbanToolPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof kanbantoolEndpoints>;
};

export type KanbanToolContext = CorsairPluginContext<
	typeof KanbanToolSchema,
	KanbanToolPluginOptions,
	undefined,
	typeof kanbantoolAuthConfig
>;
export type KanbanToolBoundEndpoints = BindEndpoints<
	typeof kanbantoolEndpoints
>;

export type KanbanToolPlugin<T extends KanbanToolPluginOptions> = CorsairPlugin<
	'kanbantool',
	typeof KanbanToolSchema,
	typeof kanbantoolEndpoints,
	{},
	T,
	'api_key',
	typeof kanbantoolAuthConfig
>;

export { kanbantoolEndpointSchemas };

export function kanbantool<const T extends KanbanToolPluginOptions>(
	incoming: KanbanToolPluginOptions & T = {} as KanbanToolPluginOptions & T,
): KanbanToolPlugin<T> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'kanbantool',
		authConfig: kanbantoolAuthConfig,
		schema: KanbanToolSchema,
		options,
		hooks: options.hooks,
		endpoints: kanbantoolEndpoints,
		webhooks: {},
		endpointMeta: kanbantoolEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof kanbantoolEndpoints
		>,
		endpointSchemas: kanbantoolEndpointSchemas,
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
				KanbanToolPluginOptions,
				typeof kanbantoolAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			async function stored(
				get: () => Promise<string | null | undefined> | undefined,
			) {
				try {
					return await get();
				} catch (error) {
					if (error instanceof Error && /no dek found/i.test(error.message))
						return undefined;
					throw error;
				}
			}
			const token = await stored(() => ctx.keys?.get_api_key?.());
			const domain = await stored(() => ctx.keys?.get_subdomain?.());
			const local =
				!token &&
				!domain &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = local ? options.key : token;
			const subdomain = local ? options.subdomain : domain;
			if (
				!key?.trim() ||
				/[\r\n\x00]/.test(key) ||
				!subdomain ||
				!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(subdomain)
			)
				throw new AuthMissingError('kanbantool', 'api_key');
			return JSON.stringify({ key, subdomain });
		},
	};
}

export {
	kanbantoolEndpointInputSchemas,
	kanbantoolEndpointOutputSchemas,
} from './endpoints/types';
