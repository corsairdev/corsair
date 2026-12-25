import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

import type { Credential } from './auth';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { SharetribeSchema } from './schema';
export const sharetribeAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type SharetribePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** Client ID of the Integration API application. `key` is its client secret. */
	clientId?: string;
	hooks?: SharetribePlugin<SharetribePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SharetribeContext = CorsairPluginContext<
	typeof SharetribeSchema,
	SharetribePluginOptions,
	undefined,
	typeof sharetribeAuthConfig
>;
export type SharetribeBoundEndpoints = BindEndpoints<typeof endpoints>;

export type SharetribePlugin<T extends SharetribePluginOptions> = CorsairPlugin<
	'sharetribe',
	typeof SharetribeSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof sharetribeAuthConfig
>;

export { endpointSchemas as sharetribeEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

export function sharetribe<const T extends SharetribePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: SharetribePluginOptions & T = {} as SharetribePluginOptions & T,
): SharetribePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sharetribe',
		authConfig: sharetribeAuthConfig,
		schema: SharetribeSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
				SharetribePluginOptions,
				typeof sharetribeAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('sharetribe', 'api_key');
			// Both from the same place: a secret works only with its own ID.
			const clientId =
				fallback && key === options.key
					? options.clientId
					: await stored(() => ctx.keys?.get_client_id?.());
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('sharetribe', 'client_id');
			const credential: Credential = { clientId, clientSecret: key };
			return JSON.stringify(credential);
		},
	};
}
