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
import { BigmarkerSchema } from './schema';
export const bigmarkerAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type BigmarkerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The base URL that BigMarker shows beside the key. The default is https://www.bigmarker.com. */
	baseUrl?: string;
	hooks?: BigmarkerPlugin<BigmarkerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type BigmarkerContext = CorsairPluginContext<
	typeof BigmarkerSchema,
	BigmarkerPluginOptions,
	undefined,
	typeof bigmarkerAuthConfig
>;
export type BigmarkerBoundEndpoints = BindEndpoints<typeof endpoints>;

export type BigmarkerPlugin<T extends BigmarkerPluginOptions> = CorsairPlugin<
	'bigmarker',
	typeof BigmarkerSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof bigmarkerAuthConfig
>;

export { endpointSchemas as bigmarkerEndpointSchemas };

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

// People paste the address as they see it: with or without https, a path or a slash.
function baseFrom(text: string) {
	let url: URL;
	try {
		url = new URL(
			/^https?:\/\//i.test(text.trim())
				? text.trim()
				: 'https://' + text.trim(),
		);
	} catch {
		throw new Error('The BigMarker base URL is not an address.');
	}
	// The key goes to this host, so only BigMarker's own are taken.
	if (
		!/^([a-z0-9-]+\.)*bigmarker\.com$/.test(url.hostname) ||
		url.username ||
		url.password ||
		url.port
	)
		throw new Error(
			'The BigMarker base URL has to end in bigmarker.com. It stands beside the key in the API Keys settings, also for a channel with a domain of its own.',
		);
	// bigmarker.com only forwards to www, and a key must not follow a redirect.
	return (
		'https://' +
		(url.hostname === 'bigmarker.com' ? 'www.bigmarker.com' : url.hostname)
	);
}

export function bigmarker<const T extends BigmarkerPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: BigmarkerPluginOptions & T = {} as BigmarkerPluginOptions & T,
): BigmarkerPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'bigmarker',
		authConfig: bigmarkerAuthConfig,
		schema: BigmarkerSchema,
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
				BigmarkerPluginOptions,
				typeof bigmarkerAuthConfig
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
				throw new AuthMissingError('bigmarker', 'api_key');
			const base =
				(await stored(() => ctx.keys?.get_base_url?.())) ||
				(fallback ? options.baseUrl : undefined);
			return JSON.stringify({
				key,
				base: baseFrom(base || 'https://www.bigmarker.com'),
			});
		},
	};
}
