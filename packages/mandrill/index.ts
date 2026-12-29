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
import { MandrillSchema } from './schema';
export const mandrillAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MandrillPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Local Mandrill API key. Writes using a database require a stored account key. */
	key?: string;
	hooks?: MandrillPlugin<MandrillPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MandrillContext = CorsairPluginContext<
	typeof MandrillSchema,
	MandrillPluginOptions,
	undefined,
	typeof mandrillAuthConfig
>;
export type MandrillBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MandrillPlugin<T extends MandrillPluginOptions> = CorsairPlugin<
	'mandrill',
	typeof MandrillSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof mandrillAuthConfig
>;

export { endpointSchemas as mandrillEndpointSchemas };
async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get())?.trim() || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function mandrill<const T extends MandrillPluginOptions>(
	incoming: MandrillPluginOptions & T = {} as MandrillPluginOptions & T,
): MandrillPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mandrill',
		authConfig: mandrillAuthConfig,
		schema: MandrillSchema,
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
			ctx: KeyBuilderContext<MandrillPluginOptions, typeof mandrillAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const op = ctx.meteredOperationId;
			const read =
				op &&
				Object.hasOwn(endpointMeta, op) &&
				endpointMeta[op as keyof typeof endpointMeta].riskLevel === 'read';
			// A local key is never a substitute for a database account on a write.
			const fallback =
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				(!ctx.keys || read);
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('mandrill', 'api_key');
			return key;
		},
	};
}

export {
	mandrillEndpointInputSchemas,
	mandrillEndpointOutputSchemas,
} from './endpoints/types';
