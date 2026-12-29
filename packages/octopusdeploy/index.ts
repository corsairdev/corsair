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
import { OctopusDeploySchema } from './schema';

export const octopusdeployAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;

export type OctopusDeployPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	hooks?: OctopusDeployPlugin<OctopusDeployPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type OctopusDeployContext = CorsairPluginContext<
	typeof OctopusDeploySchema,
	OctopusDeployPluginOptions,
	undefined,
	typeof octopusdeployAuthConfig
>;
export type OctopusDeployBoundEndpoints = BindEndpoints<typeof endpoints>;
export type OctopusDeployPlugin<T extends OctopusDeployPluginOptions> =
	CorsairPlugin<
		'octopusdeploy',
		typeof OctopusDeploySchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof octopusdeployAuthConfig
	>;

export { endpointSchemas as octopusdeployEndpointSchemas };
export {
	octopusdeployEndpointInputSchemas,
	octopusdeployEndpointOutputSchemas,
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

export function octopusdeploy<const T extends OctopusDeployPluginOptions>(
	incoming: OctopusDeployPluginOptions & T = {} as OctopusDeployPluginOptions &
		T,
): OctopusDeployPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'octopusdeploy',
		authConfig: octopusdeployAuthConfig,
		schema: OctopusDeploySchema,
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
				OctopusDeployPluginOptions,
				typeof octopusdeployAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('octopusdeploy', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('octopusdeploy', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
