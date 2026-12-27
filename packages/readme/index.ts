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
import { ReadmeSchema } from './schema';
export const readmeAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type ReadmePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A project API key from Settings, then API Keys. */
	key?: string;

	hooks?: ReadmePlugin<ReadmePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ReadmeContext = CorsairPluginContext<
	typeof ReadmeSchema,
	ReadmePluginOptions,
	undefined,
	typeof readmeAuthConfig
>;
export type ReadmeBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ReadmePlugin<T extends ReadmePluginOptions> = CorsairPlugin<
	'readme',
	typeof ReadmeSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof readmeAuthConfig
>;

export { endpointSchemas as readmeEndpointSchemas };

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

export function readme<const T extends ReadmePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ReadmePluginOptions & T = {} as ReadmePluginOptions & T,
): ReadmePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'readme',
		authConfig: readmeAuthConfig,
		schema: ReadmeSchema,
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
			ctx: KeyBuilderContext<ReadmePluginOptions, typeof readmeAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const { key } = inline ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('readme', 'api_key');
			return key;
		},
	};
}
