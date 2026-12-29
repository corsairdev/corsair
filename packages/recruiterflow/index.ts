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
	recruiterflowEndpointMeta,
	recruiterflowEndpointSchemas,
	recruiterflowEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { RecruiterflowSchema } from './schema';

export const recruiterflowAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type RecruiterflowPluginOptions = {
	authType?: 'api_key';
	/** Recruiterflow API key for the default tenant. */
	key?: string;
	hooks?: RecruiterflowPlugin<RecruiterflowPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof recruiterflowEndpoints>;
};

export type RecruiterflowContext = CorsairPluginContext<
	typeof RecruiterflowSchema,
	RecruiterflowPluginOptions,
	undefined,
	typeof recruiterflowAuthConfig
>;
export type RecruiterflowBoundEndpoints = BindEndpoints<
	typeof recruiterflowEndpoints
>;

export type RecruiterflowPlugin<T extends RecruiterflowPluginOptions> =
	CorsairPlugin<
		'recruiterflow',
		typeof RecruiterflowSchema,
		typeof recruiterflowEndpoints,
		{},
		T,
		'api_key',
		typeof recruiterflowAuthConfig
	>;

export { recruiterflowEndpointSchemas };

export function recruiterflow<const T extends RecruiterflowPluginOptions>(
	incoming: RecruiterflowPluginOptions & T = {} as RecruiterflowPluginOptions &
		T,
): RecruiterflowPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'recruiterflow',
		authConfig: recruiterflowAuthConfig,
		schema: RecruiterflowSchema,
		options,
		hooks: options.hooks,
		endpoints: recruiterflowEndpoints,
		webhooks: {},
		endpointMeta:
			recruiterflowEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof recruiterflowEndpoints
			>,
		endpointSchemas: recruiterflowEndpointSchemas,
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
				RecruiterflowPluginOptions,
				typeof recruiterflowAuthConfig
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
				throw new AuthMissingError('recruiterflow', 'api_key');
			return key;
		},
	};
}

export {
	recruiterflowEndpointInputSchemas,
	recruiterflowEndpointOutputSchemas,
} from './endpoints/types';
