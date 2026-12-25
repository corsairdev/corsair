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
import { WorkflowySchema } from './schema';
export const workflowyAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type WorkflowyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;

	hooks?: WorkflowyPlugin<WorkflowyPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type WorkflowyContext = CorsairPluginContext<
	typeof WorkflowySchema,
	WorkflowyPluginOptions,
	undefined,
	typeof workflowyAuthConfig
>;
export type WorkflowyBoundEndpoints = BindEndpoints<typeof endpoints>;

export type WorkflowyPlugin<T extends WorkflowyPluginOptions> = CorsairPlugin<
	'workflowy',
	typeof WorkflowySchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof workflowyAuthConfig
>;

export { endpointSchemas as workflowyEndpointSchemas };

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

export function workflowy<const T extends WorkflowyPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: WorkflowyPluginOptions & T = {} as WorkflowyPluginOptions & T,
): WorkflowyPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'workflowy',
		authConfig: workflowyAuthConfig,
		schema: WorkflowySchema,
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
				WorkflowyPluginOptions,
				typeof workflowyAuthConfig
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
				throw new AuthMissingError('workflowy', 'api_key');
			return key;
		},
	};
}
