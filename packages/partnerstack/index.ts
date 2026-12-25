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
import { PartnerStackSchema } from './schema';
export const partnerstackAuthConfig = {
	api_key: { account: ['secret_key'] as const },
} as const satisfies PluginAuthConfig;

export type PartnerStackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	secretKey?: string;

	hooks?: PartnerStackPlugin<PartnerStackPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type PartnerStackContext = CorsairPluginContext<
	typeof PartnerStackSchema,
	PartnerStackPluginOptions,
	undefined,
	typeof partnerstackAuthConfig
>;
export type PartnerStackBoundEndpoints = BindEndpoints<typeof endpoints>;
export type PartnerStackPlugin<T extends PartnerStackPluginOptions> =
	CorsairPlugin<
		'partnerstack',
		typeof PartnerStackSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof partnerstackAuthConfig
	>;

export { endpointSchemas as partnerstackEndpointSchemas };
export {
	partnerstackEndpointInputSchemas,
	partnerstackEndpointOutputSchemas,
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

export function partnerstack<const T extends PartnerStackPluginOptions>(
	incoming: PartnerStackPluginOptions & T = {} as PartnerStackPluginOptions & T,
): PartnerStackPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'partnerstack',
		authConfig: partnerstackAuthConfig,
		schema: PartnerStackSchema,
		options,
		hooks: options.hooks,
		endpoints,
		webhooks: {},

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				PartnerStackPluginOptions,
				typeof partnerstackAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('partnerstack', 'api_key');
			const secretKey =
				(await storedValue(() => ctx.keys?.get_secret_key?.())) ??
				(fallback ? options.secretKey : undefined);
			if (!secretKey || /[^!-~]/.test(secretKey))
				throw new AuthMissingError('partnerstack', 'secret_key');
			return JSON.stringify({ key, secretKey });
		},
	};
}
