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
import { DoorloopSchema } from './schema';
export const doorloopAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type DoorloopPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: DoorloopPlugin<DoorloopPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type DoorloopContext = CorsairPluginContext<
	typeof DoorloopSchema,
	DoorloopPluginOptions,
	undefined,
	typeof doorloopAuthConfig
>;
export type DoorloopBoundEndpoints = BindEndpoints<typeof endpoints>;

export type DoorloopPlugin<T extends DoorloopPluginOptions> = CorsairPlugin<
	'doorloop',
	typeof DoorloopSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof doorloopAuthConfig
>;

export { endpointSchemas as doorloopEndpointSchemas };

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

export function doorloop<const T extends DoorloopPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: DoorloopPluginOptions & T = {} as DoorloopPluginOptions & T,
): DoorloopPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'doorloop',
		authConfig: doorloopAuthConfig,
		schema: DoorloopSchema,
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
			ctx: KeyBuilderContext<DoorloopPluginOptions, typeof doorloopAuthConfig>,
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
				throw new AuthMissingError('doorloop', 'api_key');
			return key;
		},
	};
}
