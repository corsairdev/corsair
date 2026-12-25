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
import { MemberspaceSchema } from './schema';
export const memberspaceAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type MemberspacePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: MemberspacePlugin<MemberspacePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type MemberspaceContext = CorsairPluginContext<
	typeof MemberspaceSchema,
	MemberspacePluginOptions,
	undefined,
	typeof memberspaceAuthConfig
>;
export type MemberspaceBoundEndpoints = BindEndpoints<typeof endpoints>;

export type MemberspacePlugin<T extends MemberspacePluginOptions> =
	CorsairPlugin<
		'memberspace',
		typeof MemberspaceSchema,
		typeof endpoints,
		{},
		T,
		typeof defaultAuthType,
		typeof memberspaceAuthConfig
	>;

export { endpointSchemas as memberspaceEndpointSchemas };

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

export function memberspace<const T extends MemberspacePluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: MemberspacePluginOptions & T = {} as MemberspacePluginOptions & T,
): MemberspacePlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'memberspace',
		authConfig: memberspaceAuthConfig,
		schema: MemberspaceSchema,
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
				MemberspacePluginOptions,
				typeof memberspaceAuthConfig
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
				throw new AuthMissingError('memberspace', 'api_key');
			return key;
		},
	};
}
