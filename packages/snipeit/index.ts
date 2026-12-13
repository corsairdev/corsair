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
	snipeitEndpointMeta,
	snipeitEndpointSchemas,
	snipeitEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SnipeITSchema } from './schema';

export const snipeitAuthConfig = {
	api_key: { account: ['subdomain'] },
} as const satisfies PluginAuthConfig;

export type SnipeITPluginOptions = {
	authType?: 'api_key';
	key?: string;
	subdomain?: string;
	hooks?: SnipeITPlugin<SnipeITPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof snipeitEndpoints>;
};

export type SnipeITContext = CorsairPluginContext<
	typeof SnipeITSchema,
	SnipeITPluginOptions,
	undefined,
	typeof snipeitAuthConfig
>;
export type SnipeITBoundEndpoints = BindEndpoints<typeof snipeitEndpoints>;

export type SnipeITPlugin<T extends SnipeITPluginOptions> = CorsairPlugin<
	'snipeit',
	typeof SnipeITSchema,
	typeof snipeitEndpoints,
	{},
	T,
	'api_key',
	typeof snipeitAuthConfig
>;

export { snipeitEndpointSchemas };

export function snipeit<const T extends SnipeITPluginOptions>(
	incoming: SnipeITPluginOptions & T = {} as SnipeITPluginOptions & T,
): SnipeITPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'snipeit',
		authConfig: snipeitAuthConfig,
		schema: SnipeITSchema,
		options,
		hooks: options.hooks,
		endpoints: snipeitEndpoints,
		webhooks: {},
		endpointMeta: snipeitEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof snipeitEndpoints
		>,
		endpointSchemas: snipeitEndpointSchemas,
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
			ctx: KeyBuilderContext<SnipeITPluginOptions, typeof snipeitAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			// Concurrent getters share the key manager's in-flight account read.
			const [saved, setting] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_subdomain?.()),
			]);
			const local =
				!saved &&
				!setting &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const token = local ? options.key : saved;
			const subdomain = local ? options.subdomain : setting;
			if (
				!token ||
				!/^[!-~]+(?: [!-~]+)*$/.test(token) ||
				!subdomain ||
				!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(subdomain)
			)
				throw new AuthMissingError('snipeit', 'api_key');
			return JSON.stringify({ token, subdomain });
		},
	};
}

export {
	snipeitEndpointInputSchemas,
	snipeitEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await get()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}
