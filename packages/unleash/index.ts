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
	unleashEndpointMeta,
	unleashEndpointSchemas,
	unleashEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { UnleashSchema } from './schema';

export const unleashAuthConfig = {
	api_key: { account: ['instance'] },
} as const satisfies PluginAuthConfig;

export type UnleashPluginOptions = {
	authType?: 'api_key';
	key?: string;
	instance?: string;
	hooks?: UnleashPlugin<UnleashPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof unleashEndpoints>;
};

export type UnleashContext = CorsairPluginContext<
	typeof UnleashSchema,
	UnleashPluginOptions,
	undefined,
	typeof unleashAuthConfig
>;
export type UnleashBoundEndpoints = BindEndpoints<typeof unleashEndpoints>;

export type UnleashPlugin<T extends UnleashPluginOptions> = CorsairPlugin<
	'unleash',
	typeof UnleashSchema,
	typeof unleashEndpoints,
	{},
	T,
	'api_key',
	typeof unleashAuthConfig
>;

export { unleashEndpointSchemas };

export function unleash<const T extends UnleashPluginOptions>(
	incoming: UnleashPluginOptions & T = {} as UnleashPluginOptions & T,
): UnleashPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'unleash',
		authConfig: unleashAuthConfig,
		schema: UnleashSchema,
		options,
		hooks: options.hooks,
		endpoints: unleashEndpoints,
		webhooks: {},
		endpointMeta: unleashEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof unleashEndpoints
		>,
		endpointSchemas: unleashEndpointSchemas,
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
			ctx: KeyBuilderContext<UnleashPluginOptions, typeof unleashAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			// Concurrent getters share the key manager's in-flight account read.
			const [saved, setting] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_instance?.()),
			]);
			const local =
				!saved &&
				!setting &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const token = local ? options.key : saved;
			const instance = local ? options.instance : setting;
			if (
				!token ||
				!/^[!-~]+(?: [!-~]+)*$/.test(token) ||
				!instance ||
				!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\/[a-zA-Z0-9_-]{1,128})?$/.test(
					instance,
				)
			)
				throw new AuthMissingError('unleash', 'api_key');
			return JSON.stringify({ token, instance });
		},
	};
}

export {
	unleashEndpointInputSchemas,
	unleashEndpointOutputSchemas,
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
