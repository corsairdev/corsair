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
import { credentials } from './credentials';
import {
	vtexEndpointMeta,
	vtexEndpointSchemas,
	vtexEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { VTEXSchema } from './schema';

export const vtexAuthConfig = {
	api_key: { account: ['app_key', 'account_name', 'environment'] as const },
} as const satisfies PluginAuthConfig;

export type VTEXPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	appKey?: string;
	accountName?: string;
	environment?: string;
	hooks?: VTEXPlugin<VTEXPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vtexEndpoints>;
};

export type VTEXContext = CorsairPluginContext<
	typeof VTEXSchema,
	VTEXPluginOptions,
	undefined,
	typeof vtexAuthConfig
>;
export type VTEXBoundEndpoints = BindEndpoints<typeof vtexEndpoints>;

export type VTEXPlugin<T extends VTEXPluginOptions> = CorsairPlugin<
	'vtex',
	typeof VTEXSchema,
	typeof vtexEndpoints,
	{},
	T,
	'api_key',
	typeof vtexAuthConfig
>;

export { vtexEndpointSchemas };

export function vtex<const T extends VTEXPluginOptions>(
	incoming: VTEXPluginOptions & T = {} as VTEXPluginOptions & T,
): VTEXPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vtex',
		authConfig: vtexAuthConfig,
		schema: VTEXSchema,
		options,
		hooks: options.hooks,
		endpoints: vtexEndpoints,
		webhooks: {},
		endpointMeta: vtexEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof vtexEndpoints
		>,
		endpointSchemas: vtexEndpointSchemas,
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
			ctx: KeyBuilderContext<VTEXPluginOptions, typeof vtexAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';

			const stored = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_app_key?.()),
				storedValue(() => ctx.keys?.get_account_name?.()),
				storedValue(() => ctx.keys?.get_environment?.()),
			]);
			const fallback =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const optionValues = [
				options.key,
				options.appKey,
				options.accountName,
				options.environment,
			];
			const parsed = credentials.safeParse(
				stored.map(
					(value, index) =>
						value ?? (fallback ? optionValues[index] : undefined),
				),
			);
			if (!parsed.success) throw new AuthMissingError('vtex', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	vtexEndpointInputSchemas,
	vtexEndpointOutputSchemas,
} from './endpoints/types';
