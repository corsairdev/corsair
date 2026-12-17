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
	testrailEndpointMeta,
	testrailEndpointSchemas,
	testrailEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TestRailSchema } from './schema';

export const testrailAuthConfig = {
	api_key: { account: ['base_url', 'api_email'] as const },
} as const satisfies PluginAuthConfig;

export type TestRailPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	base_url?: string;
	api_email?: string;
	hooks?: TestRailPlugin<TestRailPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof testrailEndpoints>;
};

export type TestRailContext = CorsairPluginContext<
	typeof TestRailSchema,
	TestRailPluginOptions,
	undefined,
	typeof testrailAuthConfig
>;
export type TestRailBoundEndpoints = BindEndpoints<typeof testrailEndpoints>;

export type TestRailPlugin<T extends TestRailPluginOptions> = CorsairPlugin<
	'testrail',
	typeof TestRailSchema,
	typeof testrailEndpoints,
	{},
	T,
	'api_key',
	typeof testrailAuthConfig
>;

export { testrailEndpointSchemas };

export function testrail<const T extends TestRailPluginOptions>(
	incoming: TestRailPluginOptions & T = {} as TestRailPluginOptions & T,
): TestRailPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'testrail',
		authConfig: testrailAuthConfig,
		schema: TestRailSchema,
		options,
		hooks: options.hooks,
		endpoints: testrailEndpoints,
		webhooks: {},
		endpointMeta: testrailEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof testrailEndpoints
		>,
		endpointSchemas: testrailEndpointSchemas,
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
			ctx: KeyBuilderContext<TestRailPluginOptions, typeof testrailAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [emailSaved, saved, field] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_email?.()),
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_base_url?.()),
			]);
			const fallback =
				!emailSaved &&
				!saved &&
				!field &&
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const value = fallback ? options.base_url : field;
			const key = fallback ? options.key : saved;
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('testrail', 'api_key');
			if (!value || !/^[!-~]+$/.test(value))
				throw new AuthMissingError('testrail', 'api_key');
			const email = fallback ? options.api_email : emailSaved;
			if (!email || !/^[!-9;-~]+$/.test(email))
				throw new AuthMissingError('testrail', 'api_key');
			return value + '\n' + key + '\n' + email;
		},
	};
}
export {
	testrailEndpointInputSchemas,
	testrailEndpointOutputSchemas,
} from './endpoints/types';
