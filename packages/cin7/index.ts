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

import type { Credential } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { Cin7Schema } from './schema';
export const cin7AuthConfig = {
	api_key: { account: ['account_id'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type Cin7PluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** The Account ID on the API page of Cin7 Core. `key` is the application key. */
	accountId?: string;
	hooks?: Cin7Plugin<Cin7PluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type Cin7Context = CorsairPluginContext<
	typeof Cin7Schema,
	Cin7PluginOptions,
	undefined,
	typeof cin7AuthConfig
>;
export type Cin7BoundEndpoints = BindEndpoints<typeof endpoints>;

export type Cin7Plugin<T extends Cin7PluginOptions> = CorsairPlugin<
	'cin7',
	typeof Cin7Schema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof cin7AuthConfig
>;

export { endpointSchemas as cin7EndpointSchemas };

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

export function cin7<const T extends Cin7PluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: Cin7PluginOptions & T = {} as Cin7PluginOptions & T,
): Cin7Plugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cin7',
		authConfig: cin7AuthConfig,
		schema: Cin7Schema,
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
			ctx: KeyBuilderContext<Cin7PluginOptions, typeof cin7AuthConfig>,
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
				throw new AuthMissingError('cin7', 'api_key');
			const accountId = (
				(await stored(() => ctx.keys?.get_account_id?.())) ??
				(fallback ? options.accountId : undefined)
			)?.trim();
			if (!accountId || /[^!-~]/.test(accountId))
				throw new AuthMissingError('cin7', 'account_id');
			const credential: Credential = { key, accountId };
			return JSON.stringify(credential);
		},
	};
}
