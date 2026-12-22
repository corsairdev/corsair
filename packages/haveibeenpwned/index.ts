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
import { endpointMeta, endpointSchemas, endpoints } from './endpoints/index.js';

import { errorHandlers } from './error-handlers.js';
import { HaveIBeenPwnedSchema as schema } from './schema';

const HaveIBeenPwnedSchema = schema;
export const haveibeenpwnedAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HaveIBeenPwnedPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** HaveIBeenPwned API key. A stored account key takes precedence. */
	key?: string;
	hooks?: HaveIBeenPwnedPlugin<HaveIBeenPwnedPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type HaveIBeenPwnedContext = CorsairPluginContext<
	typeof HaveIBeenPwnedSchema,
	HaveIBeenPwnedPluginOptions,
	undefined,
	typeof haveibeenpwnedAuthConfig
>;
export type HaveIBeenPwnedBoundEndpoints = BindEndpoints<typeof endpoints>;
export type HaveIBeenPwnedPlugin<T extends HaveIBeenPwnedPluginOptions> =
	CorsairPlugin<
		'haveibeenpwned',
		typeof HaveIBeenPwnedSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof haveibeenpwnedAuthConfig
	>;

export { endpointSchemas as haveibeenpwnedEndpointSchemas };
export {
	haveibeenpwnedEndpointInputSchemas,
	haveibeenpwnedEndpointOutputSchemas,
} from './endpoints/types.js';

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

export function haveibeenpwned<const T extends HaveIBeenPwnedPluginOptions>(
	incoming: HaveIBeenPwnedPluginOptions &
		T = {} as HaveIBeenPwnedPluginOptions & T,
): HaveIBeenPwnedPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'haveibeenpwned',
		authConfig: haveibeenpwnedAuthConfig,
		schema: HaveIBeenPwnedSchema,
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
			ctx: KeyBuilderContext<
				HaveIBeenPwnedPluginOptions,
				typeof haveibeenpwnedAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('haveibeenpwned', 'api_key');
			return key;
		},
	};
}
