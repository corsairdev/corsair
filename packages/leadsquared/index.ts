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

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { LeadsquaredSchema } from './schema';
export const leadsquaredAuthConfig = {
	api_key: { account: ['secret_key', 'api_host'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type LeadsquaredPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The secret key beside the access key. */
	secretKey?: string;
	/** The API host of the account, such as api-us11.leadsquared.com. */
	apiHost?: string;

	hooks?: LeadsquaredPlugin<LeadsquaredPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type LeadsquaredContext = CorsairPluginContext<
	typeof LeadsquaredSchema,
	LeadsquaredPluginOptions,
	undefined,
	typeof leadsquaredAuthConfig
>;
export type LeadsquaredBoundEndpoints = BindEndpoints<typeof endpoints>;

export type LeadsquaredPlugin<T extends LeadsquaredPluginOptions> =
	CorsairPlugin<
		'leadsquared',
		typeof LeadsquaredSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof leadsquaredAuthConfig
	>;

export { endpointSchemas as leadsquaredEndpointSchemas };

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

// People paste the address as the settings page shows it, with https:// and /v2/.
// Only a host of LeadSquared gets the keys.
export function hostOf(value?: string) {
	const host = value
		?.trim()
		.toLowerCase()
		.replace(/^https:\/\//, '')
		.split(/[/?#]/)[0];
	return host && /^api(-[a-z]{2}\d{2})?\.leadsquared\.com$/.test(host)
		? host
		: undefined;
}

export function leadsquared<const T extends LeadsquaredPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: LeadsquaredPluginOptions & T = {} as LeadsquaredPluginOptions & T,
): LeadsquaredPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'leadsquared',
		authConfig: leadsquaredAuthConfig,
		schema: LeadsquaredSchema,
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
				LeadsquaredPluginOptions,
				typeof leadsquaredAuthConfig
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
				throw new AuthMissingError('leadsquared', 'api_key');
			const secret_key =
				(await stored(() => ctx.keys?.get_secret_key?.())) ??
				(fallback ? options.secretKey : undefined);
			if (!secret_key || /[^!-~]/.test(secret_key))
				throw new AuthMissingError('leadsquared', 'secret_key');
			const api_host = hostOf(
				(await stored(() => ctx.keys?.get_api_host?.())) ??
					(fallback ? options.apiHost : undefined),
			);
			if (!api_host) throw new AuthMissingError('leadsquared', 'api_host');
			return JSON.stringify({ key, secret_key, api_host });
		},
	};
}
