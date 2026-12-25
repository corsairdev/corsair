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
import { MightynetworksSchema } from './schema';
import {
	match,
	protect,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';
export const mightynetworksAuthConfig = {
	api_key: { account: ['network'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type MightynetworksPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The name in your-name.mn.co, or the number of the Network. */
	network?: string;

	/** The API key you made up for the webhook in Admin, Integrations, Webhooks. */
	webhookSecret?: string;
	webhookHooks?: MightynetworksPlugin<MightynetworksPluginOptions>['webhookHooks'];
	hooks?: MightynetworksPlugin<MightynetworksPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MightynetworksContext = CorsairPluginContext<
	typeof MightynetworksSchema,
	MightynetworksPluginOptions,
	undefined,
	typeof mightynetworksAuthConfig
>;
export type MightynetworksBoundEndpoints = BindEndpoints<typeof endpoints>;

export type MightynetworksPlugin<T extends MightynetworksPluginOptions> =
	CorsairPlugin<
		'mightynetworks',
		typeof MightynetworksSchema,
		typeof endpoints,
		typeof webhooks,
		T,
		typeof defaultAuthType,
		typeof mightynetworksAuthConfig
	>;

export { endpointSchemas as mightynetworksEndpointSchemas };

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
// People paste the address of their community. The API takes its mn.co name or its number.
function networkOf(value: string | undefined) {
	const [host] = (value ?? '')
		.trim()
		.replace(/^https?:\/\//i, '')
		.split(/[/?#]/);
	const name = host?.toLowerCase().replace(/\.mn\.co$/, '') ?? '';
	return /^(\d+|[a-z][a-z0-9-]*)$/.test(name) ? name : undefined;
}

export function mightynetworks<const T extends MightynetworksPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: MightynetworksPluginOptions &
		T = {} as MightynetworksPluginOptions & T,
): MightynetworksPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mightynetworks',
		authConfig: mightynetworksAuthConfig,
		schema: MightynetworksSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: protect(options.webhookHooks),
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
		pluginWebhookMatcher: match,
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
				MightynetworksPluginOptions,
				typeof mightynetworksAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup. A stored value always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook')
				return (
					(await stored(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret : undefined) ??
					''
				);
			if (source !== 'endpoint') return '';
			const key =
				(await stored(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('mightynetworks', 'api_key');
			const network = networkOf(
				(await stored(() => ctx.keys?.get_network?.())) ??
					(fallback ? options.network : undefined),
			);
			if (!network) throw new AuthMissingError('mightynetworks', 'network');
			return JSON.stringify({ key, network });
		},
	};
}
