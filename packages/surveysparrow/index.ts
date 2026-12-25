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
import { SurveySparrowSchema } from './schema';
export const surveysparrowAuthConfig = {
	api_key: { account: ['region'] as const },
} as const satisfies PluginAuthConfig;

export type SurveySparrowPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	region?: string;

	hooks?: SurveySparrowPlugin<SurveySparrowPluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SurveySparrowContext = CorsairPluginContext<
	typeof SurveySparrowSchema,
	SurveySparrowPluginOptions,
	undefined,
	typeof surveysparrowAuthConfig
>;
export type SurveySparrowBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SurveySparrowPlugin<T extends SurveySparrowPluginOptions> =
	CorsairPlugin<
		'surveysparrow',
		typeof SurveySparrowSchema,
		typeof endpoints,
		{},
		T,
		'api_key',
		typeof surveysparrowAuthConfig
	>;

export { endpointSchemas as surveysparrowEndpointSchemas };
export {
	surveysparrowEndpointInputSchemas,
	surveysparrowEndpointOutputSchemas,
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

export function surveysparrow<const T extends SurveySparrowPluginOptions>(
	incoming: SurveySparrowPluginOptions & T = {} as SurveySparrowPluginOptions &
		T,
): SurveySparrowPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'surveysparrow',
		authConfig: surveysparrowAuthConfig,
		schema: SurveySparrowSchema,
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
			ctx: KeyBuilderContext<
				SurveySparrowPluginOptions,
				typeof surveysparrowAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key : undefined);
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('surveysparrow', 'api_key');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region : undefined);
			if (region && /[^!-~]/.test(region))
				throw new AuthMissingError('surveysparrow', 'region');
			return JSON.stringify({ key, region });
		},
	};
}
