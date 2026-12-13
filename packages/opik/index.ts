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
	opikEndpointMeta,
	opikEndpointSchemas,
	opikEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { OpikSchema } from './schema';

export const opikAuthConfig = {
	api_key: { account: ['workspace'] },
} as const satisfies PluginAuthConfig;

export type OpikPluginOptions = {
	authType?: 'api_key';
	key?: string;
	workspace?: string;
	hooks?: OpikPlugin<OpikPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof opikEndpoints>;
};

export type OpikContext = CorsairPluginContext<
	typeof OpikSchema,
	OpikPluginOptions,
	undefined,
	typeof opikAuthConfig
>;
export type OpikBoundEndpoints = BindEndpoints<typeof opikEndpoints>;

export type OpikPlugin<T extends OpikPluginOptions> = CorsairPlugin<
	'opik',
	typeof OpikSchema,
	typeof opikEndpoints,
	{},
	T,
	'api_key',
	typeof opikAuthConfig
>;

export { opikEndpointSchemas };

export function opik<const T extends OpikPluginOptions>(
	incoming: OpikPluginOptions & T = {} as OpikPluginOptions & T,
): OpikPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'opik',
		authConfig: opikAuthConfig,
		schema: OpikSchema,
		options,
		hooks: options.hooks,
		endpoints: opikEndpoints,
		webhooks: {},
		endpointMeta: opikEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof opikEndpoints
		>,
		endpointSchemas: opikEndpointSchemas,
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
			ctx: KeyBuilderContext<OpikPluginOptions, typeof opikAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			// Concurrent getters share the key manager's in-flight account read.
			const [saved, setting] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_workspace?.()),
			]);
			const local =
				!saved &&
				!setting &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const token = local ? options.key : saved;
			const workspace = local ? options.workspace : setting;
			if (
				!token ||
				!/^[!-~]+(?: [!-~]+)*$/.test(token) ||
				!workspace ||
				!/^[a-zA-Z0-9_.-]{1,128}$/.test(workspace)
			)
				throw new AuthMissingError('opik', 'api_key');
			return JSON.stringify({ token, workspace });
		},
	};
}

export {
	opikEndpointInputSchemas,
	opikEndpointOutputSchemas,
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
