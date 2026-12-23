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
import { HostawaySchema } from './schema';
export const hostawayAuthConfig = {
	api_key: { account: ['account_id'] as const },
} as const satisfies PluginAuthConfig;

export type HostawayPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	accountId?: string;
	hooks?: HostawayPlugin<HostawayPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HostawayContext = CorsairPluginContext<
	typeof HostawaySchema,
	HostawayPluginOptions,
	undefined,
	typeof hostawayAuthConfig
>;
export type HostawayBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HostawayPlugin<T extends HostawayPluginOptions> = CorsairPlugin<
	'hostaway',
	typeof HostawaySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof hostawayAuthConfig
>;

export { endpointSchemas as hostawayEndpointSchemas };
export {
	hostawayEndpointInputSchemas,
	hostawayEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function hostaway<const T extends HostawayPluginOptions>(
	incoming: HostawayPluginOptions & T = {} as HostawayPluginOptions & T,
): HostawayPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'hostaway',
		authConfig: hostawayAuthConfig,
		schema: HostawaySchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,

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
			ctx: KeyBuilderContext<HostawayPluginOptions, typeof hostawayAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('hostaway', 'api_key');
			const accountId =
				(await storedValue(() => ctx.keys?.get_account_id?.())) ??
				(fallback ? options.accountId : undefined);
			if (!accountId || /[^!-~]/.test(accountId))
				throw new AuthMissingError('hostaway', 'account_id');
			return JSON.stringify({ key, accountId });
		},
	};
}
