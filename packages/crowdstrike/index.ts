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
	crowdstrikeEndpointMeta,
	crowdstrikeEndpointSchemas,
	crowdstrikeEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CrowdStrikeSchema } from './schema';

export const crowdstrikeAuthConfig = {
	api_key: { account: ['client_id', 'region'] as const },
} as const satisfies PluginAuthConfig;

export type CrowdStrikePluginOptions = {
	authType?: 'api_key';
	/** Credentials for the implicit default account only. */
	key?: string;
	clientId?: string;
	region?: string;
	hooks?: CrowdStrikePlugin<CrowdStrikePluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof crowdstrikeEndpoints>;
};

export type CrowdStrikeContext = CorsairPluginContext<
	typeof CrowdStrikeSchema,
	CrowdStrikePluginOptions,
	undefined,
	typeof crowdstrikeAuthConfig
>;
export type CrowdStrikeBoundEndpoints = BindEndpoints<
	typeof crowdstrikeEndpoints
>;

export type CrowdStrikePlugin<T extends CrowdStrikePluginOptions> =
	CorsairPlugin<
		'crowdstrike',
		typeof CrowdStrikeSchema,
		typeof crowdstrikeEndpoints,
		{},
		T,
		'api_key',
		typeof crowdstrikeAuthConfig
	>;

export { crowdstrikeEndpointSchemas };

export function crowdstrike<const T extends CrowdStrikePluginOptions>(
	incoming: CrowdStrikePluginOptions & T = {} as CrowdStrikePluginOptions & T,
): CrowdStrikePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'crowdstrike',
		authConfig: crowdstrikeAuthConfig,
		schema: CrowdStrikeSchema,
		options,
		hooks: options.hooks,
		endpoints: crowdstrikeEndpoints,
		webhooks: {},
		endpointMeta: crowdstrikeEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof crowdstrikeEndpoints
		>,
		endpointSchemas: crowdstrikeEndpointSchemas,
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
				CrowdStrikePluginOptions,
				typeof crowdstrikeAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const saved = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_client_id?.()),
				storedValue(() => ctx.keys?.get_region?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [options.key, options.clientId, options.region];
			const values = saved.map(
				(value, index) => value ?? (fallback ? optionValues[index] : undefined),
			);
			if (values.some((v) => !v || !/^[!-~]+$/.test(v)))
				throw new AuthMissingError('crowdstrike', 'api_key');
			return values.join('\n');
		},
	};
}
export {
	crowdstrikeEndpointInputSchemas,
	crowdstrikeEndpointOutputSchemas,
} from './endpoints/types';
