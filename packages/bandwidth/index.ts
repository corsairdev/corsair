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
import { BandwidthSchema } from './schema';
export const bandwidthAuthConfig = {
	api_key: { account: ['client_id', 'account_id'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type BandwidthPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The client secret of an API credential. */
	key?: string;
	/** The client ID of the same API credential. */
	clientId?: string;
	/** The number of your Bandwidth account, such as 9900000. */
	accountId?: string;

	hooks?: BandwidthPlugin<BandwidthPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BandwidthContext = CorsairPluginContext<
	typeof BandwidthSchema,
	BandwidthPluginOptions,
	undefined,
	typeof bandwidthAuthConfig
>;
export type BandwidthBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BandwidthPlugin<T extends BandwidthPluginOptions> = CorsairPlugin<
	'bandwidth',
	typeof BandwidthSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof bandwidthAuthConfig
>;

export { endpointSchemas as bandwidthEndpointSchemas };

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

export function bandwidth<const T extends BandwidthPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: BandwidthPluginOptions & T = {} as BandwidthPluginOptions & T,
): BandwidthPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bandwidth',
		authConfig: bandwidthAuthConfig,
		schema: BandwidthSchema,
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
				BandwidthPluginOptions,
				typeof bandwidthAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				clientId: await stored(() => ctx.keys?.get_client_id?.()),
				accountId: await stored(() => ctx.keys?.get_account_id?.()),
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const { key, clientId, accountId } = inline ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('bandwidth', 'api_key');
			if (!accountId || !/^\d{1,12}$/.test(accountId))
				throw new AuthMissingError('bandwidth', 'account_id');
			if (!clientId || /[^!-~]/.test(clientId))
				throw new AuthMissingError('bandwidth', 'client_id');
			return JSON.stringify({
				accountId,
				clientId,
				clientSecret: key,
			} satisfies Credentials);
		},
	};
}
