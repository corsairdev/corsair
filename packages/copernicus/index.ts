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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import type { CopernicusKey } from './client';
import { credentials } from './client';
import {
	copernicusEndpointMeta,
	copernicusEndpointSchemas,
	copernicusEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CopernicusSchema } from './schema';

export { copernicusEndpointSchemas };
export type {
	CopernicusEndpointInputs,
	CopernicusEndpointOutputs,
} from './endpoints/types';
export {
	CopernicusEndpointInputSchemas,
	CopernicusEndpointOutputSchemas,
} from './endpoints/types';

/**
 * `api_key`: the ID and secret of a client from the Sentinel Hub dashboard.
 * `managed`: a person signs in to Copernicus through Corsair Hub, which holds
 * the app and renews the token.
 */
export const copernicusAuthConfig = {
	api_key: { account: ['client_id'] },
	managed: {},
} as const satisfies PluginAuthConfig;

export type CopernicusPluginOptions = {
	authType?: PickAuth<'api_key' | 'managed'>;
	/** Client secret and client ID of an OAuth client, for the implicit default account. `managed` ignores them. */
	key?: string;
	clientId?: string;
	hooks?: CopernicusPlugin<CopernicusPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof copernicusEndpoints>;
};
export type CopernicusContext = CorsairPluginContext<
	typeof CopernicusSchema,
	CopernicusPluginOptions,
	undefined,
	typeof copernicusAuthConfig
>;
export type CopernicusBoundEndpoints = BindEndpoints<
	typeof copernicusEndpoints
>;
export type CopernicusPlugin<T extends CopernicusPluginOptions> = CorsairPlugin<
	'copernicus',
	typeof CopernicusSchema,
	typeof copernicusEndpoints,
	{},
	T,
	'api_key',
	typeof copernicusAuthConfig
>;

type KeyContext = KeyBuilderContext<
	CopernicusPluginOptions,
	typeof copernicusAuthConfig
>;

const noDek = (error: unknown) =>
	error instanceof Error && /no dek found/i.test(error.message);

// A missing sign-in is only an error for the operations that need one, so it's
// passed on. It never falls back to the key option, which is someone's own client.
async function signInKey(ctx: KeyContext): Promise<CopernicusKey> {
	if (ctx.authType !== 'managed' || !ctx.keys) return { signIn: 'missing' };
	try {
		return { accessToken: await resolveManagedAccessToken(ctx, 'copernicus') };
	} catch (error) {
		if (error instanceof AuthMissingError)
			return { signIn: error.reason ?? 'missing' };
		if (noDek(error)) return { signIn: 'missing' };
		throw error;
	}
}

async function clientKey(ctx: KeyContext): Promise<CopernicusKey> {
	if (ctx.authType === 'managed') return { signIn: 'missing' };
	let saved: (string | null | undefined)[] = [];
	try {
		if (ctx.keys)
			saved = await Promise.all([
				ctx.keys.get_client_id(),
				ctx.keys.get_api_key(),
			]);
	} catch (error) {
		if (!noDek(error)) throw error;
	}
	// A half-configured account must never pick up another account's secret.
	if (
		!saved.some(Boolean) &&
		ctx.tenantId === 'default' &&
		ctx.hasExplicitAccount === false
	)
		saved = [ctx.options.clientId, ctx.options.key];
	const [clientId, clientSecret] = saved;
	const client = credentials.safeParse({ clientId, clientSecret });
	// Search needs no account. Operations that do raise AuthMissingError when they're called.
	return client.success ? client.data : {};
}

export function copernicus<const T extends CopernicusPluginOptions>(
	incoming: CopernicusPluginOptions & T = {} as CopernicusPluginOptions & T,
): CopernicusPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	return {
		id: 'copernicus',
		options,
		authConfig: copernicusAuthConfig,
		schema: CopernicusSchema,
		hooks: options.hooks,
		endpoints: copernicusEndpoints,
		endpointMeta: copernicusEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof copernicusEndpoints
		>,
		endpointSchemas:
			copernicusEndpointSchemas satisfies RequiredPluginEndpointSchemas<
				typeof copernicusEndpoints
			>,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		// Operations renew a refused token themselves, writes and openEO's 403 included.
		refreshOnUnauthorized: false,
		keyBuilder: async (ctx: KeyContext, source) =>
			source === 'endpoint'
				? JSON.stringify(
						options.authType === 'managed' || ctx.authType === 'managed'
							? await signInKey(ctx)
							: await clientKey(ctx),
					)
				: '',
	};
}
