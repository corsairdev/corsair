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

import type { Credentials } from './auth';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { OneloginSchema } from './schema';
export const oneloginAuthConfig = {
	api_key: { account: ['client_id', 'subdomain'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type OneloginPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The client secret of an API credential. */
	key?: string;
	/** The client ID of the same API credential. */
	clientId?: string;
	/** The first part of your OneLogin address, such as acme for acme.onelogin.com. */
	subdomain?: string;

	hooks?: OneloginPlugin<OneloginPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OneloginContext = CorsairPluginContext<
	typeof OneloginSchema,
	OneloginPluginOptions,
	undefined,
	typeof oneloginAuthConfig
>;
export type OneloginBoundEndpoints = BindEndpoints<typeof endpoints>;

export type OneloginPlugin<T extends OneloginPluginOptions> = CorsairPlugin<
	'onelogin',
	typeof OneloginSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof oneloginAuthConfig
>;

export { endpointSchemas as oneloginEndpointSchemas };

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
/** The subdomain in what people paste: acme, acme.onelogin.com or a page of their portal. */
function subdomainOf(pasted: string) {
	const host = pasted
		.trim()
		.toLowerCase()
		.replace(/^https?:\/\//, '')
		.split(/[/?#]/)[0]!
		.replace(/\.onelogin\.com$/, '');
	return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(host) ? host : undefined;
}

export function onelogin<const T extends OneloginPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: OneloginPluginOptions & T = {} as OneloginPluginOptions & T,
): OneloginPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'onelogin',
		authConfig: oneloginAuthConfig,
		schema: OneloginSchema,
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
			ctx: KeyBuilderContext<OneloginPluginOptions, typeof oneloginAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				clientId: await stored(() => ctx.keys?.get_client_id?.()),
				subdomain: await stored(() => ctx.keys?.get_subdomain?.()),
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const { key, clientId, subdomain } = inline ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('onelogin', 'api_key');
			const account = subdomainOf(subdomain ?? '');
			if (!account) throw new AuthMissingError('onelogin', 'subdomain');
			if (!clientId || /[^!-~]|:/.test(clientId))
				throw new AuthMissingError('onelogin', 'client_id');
			return JSON.stringify({
				subdomain: account,
				clientId,
				clientSecret: key,
			} satisfies Credentials);
		},
	};
}
