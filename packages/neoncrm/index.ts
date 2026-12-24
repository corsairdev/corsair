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
import { NeonCRMSchema } from './schema';
export const neoncrmAuthConfig = {
	api_key: { account: ['org_id', 'trial'] as const },
} as const satisfies PluginAuthConfig;

export type NeonCRMPluginOptions = {
	authType?: PickAuth<'api_key'>;
	trial?: boolean;
	key?: string;
	orgId?: string;
	hooks?: NeonCRMPlugin<NeonCRMPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type NeonCRMContext = CorsairPluginContext<
	typeof NeonCRMSchema,
	NeonCRMPluginOptions,
	undefined,
	typeof neoncrmAuthConfig
>;
export type NeonCRMBoundEndpoints = BindEndpoints<typeof endpoints>;
export type NeonCRMPlugin<T extends NeonCRMPluginOptions> = CorsairPlugin<
	'neoncrm',
	typeof NeonCRMSchema,
	typeof endpoints,
	{},
	T,
	'api_key',
	typeof neoncrmAuthConfig
>;

export { endpointSchemas as neoncrmEndpointSchemas };
export {
	neoncrmEndpointInputSchemas,
	neoncrmEndpointOutputSchemas,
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

export function neoncrm<const T extends NeonCRMPluginOptions>(
	incoming: NeonCRMPluginOptions & T = {} as NeonCRMPluginOptions & T,
): NeonCRMPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'neoncrm',
		authConfig: neoncrmAuthConfig,
		schema: NeonCRMSchema,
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
			ctx: KeyBuilderContext<NeonCRMPluginOptions, typeof neoncrmAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('neoncrm', 'api_key');
			const orgId =
				(await storedValue(() => ctx.keys?.get_org_id?.())) ??
				(fallback ? options.orgId : undefined);
			if (!orgId || /[^!-~]/.test(orgId))
				throw new AuthMissingError('neoncrm', 'org_id');
			if (orgId.includes(':')) throw new AuthMissingError('neoncrm', 'org_id');
			const selectedTrial =
				(await storedValue(() => ctx.keys?.get_trial?.())) ??
				(fallback && options.trial ? 'true' : 'false');
			const trial = selectedTrial.toLowerCase();
			if (!['true', 'false', 'yes', 'no'].includes(trial))
				throw new AuthMissingError('neoncrm', 'trial');
			return JSON.stringify({
				key,
				orgId,
				trial: trial === 'true' || trial === 'yes',
			});
		},
	};
}
