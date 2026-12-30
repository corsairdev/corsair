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
import { VitallySchema } from './schema';
export const vitallyAuthConfig = {
	api_key: { account: ['workspace_domain'] as const },
} as const satisfies PluginAuthConfig;

export type VitallyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	workspaceDomain?: string;

	hooks?: VitallyPlugin<VitallyPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type VitallyContext = CorsairPluginContext<
	typeof VitallySchema,
	VitallyPluginOptions,
	undefined,
	typeof vitallyAuthConfig
>;
export type VitallyBoundEndpoints = BindEndpoints<typeof endpoints>;
export type VitallyPlugin<T extends VitallyPluginOptions> = CorsairPlugin<
	'vitally',
	typeof VitallySchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof vitallyAuthConfig
>;

export { endpointSchemas as vitallyEndpointSchemas };
export {
	vitallyEndpointInputSchemas,
	vitallyEndpointOutputSchemas,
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

export function vitally<const T extends VitallyPluginOptions>(
	incoming: VitallyPluginOptions & T = {} as VitallyPluginOptions & T,
): VitallyPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vitally',
		authConfig: vitallyAuthConfig,
		schema: VitallySchema,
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
			ctx: KeyBuilderContext<VitallyPluginOptions, typeof vitallyAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('vitally', 'api_key');
			const workspaceDomain =
				(await storedValue(() => ctx.keys?.get_workspace_domain?.())) ??
				(fallback ? options.workspaceDomain : undefined);
			if (!workspaceDomain || /[^!-~]/.test(workspaceDomain))
				throw new AuthMissingError('vitally', 'workspace_domain');
			return JSON.stringify({ key, workspaceDomain });
		},
	};
}
