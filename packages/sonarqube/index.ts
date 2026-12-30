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
import { SonarQubeSchema } from './schema';
import {
	guardHooks,
	match,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const sonarqubeAuthConfig = {
	api_key: { account: ['base_url'] },
} as const satisfies PluginAuthConfig;

export type SonarQubePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	webhookHooks?: SonarQubePlugin<SonarQubePluginOptions>['webhookHooks'];
	baseUrl?: string;
	hooks?: SonarQubePlugin<SonarQubePluginOptions>['hooks'];

	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SonarQubeContext = CorsairPluginContext<
	typeof SonarQubeSchema,
	SonarQubePluginOptions,
	undefined,
	typeof sonarqubeAuthConfig
>;
export type SonarQubeBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SonarQubePlugin<T extends SonarQubePluginOptions> = CorsairPlugin<
	'sonarqube',
	typeof SonarQubeSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof sonarqubeAuthConfig
>;

export { endpointSchemas as sonarqubeEndpointSchemas };
export {
	sonarqubeEndpointInputSchemas,
	sonarqubeEndpointOutputSchemas,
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

export function sonarqube<const T extends SonarQubePluginOptions>(
	incoming: SonarQubePluginOptions & T = {} as SonarQubePluginOptions & T,
): SonarQubePlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sonarqube',
		authConfig: sonarqubeAuthConfig,
		schema: SonarQubeSchema,
		options,
		hooks: options.hooks,

		endpoints,
		webhookHooks: guardHooks(options.webhookHooks),
		webhooks,
		webhookSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
				SonarQubePluginOptions,
				typeof sonarqubeAuthConfig
			>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret)
					throw new AuthMissingError('sonarqube', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key || /[\r\n]/.test(key))
				throw new AuthMissingError('sonarqube', 'api_key');
			const baseUrl =
				(await storedValue(() => ctx.keys?.get_base_url?.())) ??
				(fallback ? options.baseUrl?.trim() : undefined);
			if (!baseUrl || /[\r\n]/.test(baseUrl))
				throw new AuthMissingError('sonarqube', 'base_url');
			return JSON.stringify({ key, baseUrl });
		},
	};
}
