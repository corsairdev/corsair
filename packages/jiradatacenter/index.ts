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
	jiradatacenterEndpointMeta,
	jiradatacenterEndpointSchemas,
	jiradatacenterEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { JiraDatacenterSchema } from './schema';

export const jiradatacenterAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type JiraDatacenterPluginOptions = {
	authType?: 'api_key';
	/** A Jira Data Center personal access token. */
	key?: string;
	/** HTTPS instance URL for the default tenant, including its context path. */
	baseUrl?: string;
	hooks?: JiraDatacenterPlugin<JiraDatacenterPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jiradatacenterEndpoints>;
};

export type JiraDatacenterContext = CorsairPluginContext<
	typeof JiraDatacenterSchema,
	JiraDatacenterPluginOptions,
	undefined,
	typeof jiradatacenterAuthConfig
>;
export type JiraDatacenterBoundEndpoints = BindEndpoints<
	typeof jiradatacenterEndpoints
>;

export type JiraDatacenterPlugin<T extends JiraDatacenterPluginOptions> =
	CorsairPlugin<
		'jiradatacenter',
		typeof JiraDatacenterSchema,
		typeof jiradatacenterEndpoints,
		{},
		T,
		'api_key',
		typeof jiradatacenterAuthConfig
	>;

export { jiradatacenterEndpointSchemas };

export function jiradatacenter<const T extends JiraDatacenterPluginOptions>(
	incoming: JiraDatacenterPluginOptions &
		T = {} as JiraDatacenterPluginOptions & T,
): JiraDatacenterPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'jiradatacenter',
		authConfig: jiradatacenterAuthConfig,
		schema: JiraDatacenterSchema,
		options,
		hooks: options.hooks,
		endpoints: jiradatacenterEndpoints,
		webhooks: {},
		endpointMeta:
			jiradatacenterEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof jiradatacenterEndpoints
			>,
		endpointSchemas: jiradatacenterEndpointSchemas,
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
				JiraDatacenterPluginOptions,
				typeof jiradatacenterAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('jiradatacenter', 'api_key');
			return key;
		},
	};
}

export {
	jiradatacenterEndpointInputSchemas,
	jiradatacenterEndpointOutputSchemas,
} from './endpoints/types';
