import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { storedValue } from './client';
import {
	recruitcrmEndpointMeta,
	recruitcrmEndpointSchemas,
	recruitcrmEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RecruitCRMSchema } from './schema';

export const recruitcrmAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RecruitCRMPluginOptions = {
	authType?: 'api_key';
	/** RecruitCRM API key for the default tenant. */
	key?: string;
	hooks?: RecruitCRMPlugin<RecruitCRMPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof recruitcrmEndpoints>;
};

export type RecruitCRMContext = CorsairPluginContext<
	typeof RecruitCRMSchema,
	RecruitCRMPluginOptions,
	undefined,
	typeof recruitcrmAuthConfig
>;
export type RecruitCRMBoundEndpoints = BindEndpoints<
	typeof recruitcrmEndpoints
>;

export type RecruitCRMPlugin<T extends RecruitCRMPluginOptions> = CorsairPlugin<
	'recruitcrm',
	typeof RecruitCRMSchema,
	typeof recruitcrmEndpoints,
	{},
	T,
	'api_key',
	typeof recruitcrmAuthConfig
>;

export { recruitcrmEndpointSchemas };

export function recruitcrm<const T extends RecruitCRMPluginOptions>(
	incoming: RecruitCRMPluginOptions & T = {} as RecruitCRMPluginOptions & T,
): RecruitCRMPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'recruitcrm',
		authConfig: recruitcrmAuthConfig,
		schema: RecruitCRMSchema,
		options,
		hooks: options.hooks,
		endpoints: recruitcrmEndpoints,
		webhooks: {},
		endpointMeta: recruitcrmEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof recruitcrmEndpoints
		>,
		endpointSchemas: recruitcrmEndpointSchemas,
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
				RecruitCRMPluginOptions,
				typeof recruitcrmAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				saved ??
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('recruitcrm', 'api_key');
			return key;
		},
	};
}

export {
	recruitcrmEndpointInputSchemas,
	recruitcrmEndpointOutputSchemas,
} from './endpoints/types';
