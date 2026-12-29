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
import { MimecastSchema } from './schema';
export const mimecastAuthConfig = {
	api_key: { account: ['client_id'] },
} as const satisfies PluginAuthConfig;

export type MimecastPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Mimecast API key. A stored account key takes precedence. */
	key?: string;
	clientId?: string;
	hooks?: MimecastPlugin<MimecastPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MimecastContext = CorsairPluginContext<
	typeof MimecastSchema,
	MimecastPluginOptions,
	undefined,
	typeof mimecastAuthConfig
>;
export type MimecastBoundEndpoints = BindEndpoints<typeof endpoints>;
export type MimecastPlugin<T extends MimecastPluginOptions> = CorsairPlugin<
	'mimecast',
	typeof MimecastSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof mimecastAuthConfig
>;

export { endpointSchemas as mimecastEndpointSchemas };
export {
	mimecastEndpointInputSchemas,
	mimecastEndpointOutputSchemas,
} from './endpoints/types';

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

export function mimecast<const T extends MimecastPluginOptions>(
	incoming: MimecastPluginOptions & T = {} as MimecastPluginOptions & T,
): MimecastPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mimecast',
		authConfig: mimecastAuthConfig,
		schema: MimecastSchema,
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
			ctx: KeyBuilderContext<MimecastPluginOptions, typeof mimecastAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('mimecast', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId?.trim() : undefined);
			if (!clientId) throw new AuthMissingError('mimecast', 'client_id');
			return JSON.stringify({ key, clientId });
		},
	};
}
