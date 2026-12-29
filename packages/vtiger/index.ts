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
import { connection, storedValue } from './client';
import {
	vtigerEndpointMeta,
	vtigerEndpointSchemas,
	vtigerEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { VtigerSchema } from './schema';

export const vtigerAuthConfig = {
	api_key: { account: ['username', 'instance_url'] as const },
} as const satisfies PluginAuthConfig;

export type VtigerPluginOptions = {
	authType?: 'api_key';
	key?: string;
	username?: string;
	instanceUrl?: string;
	hooks?: VtigerPlugin<VtigerPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof vtigerEndpoints>;
};

export type VtigerContext = CorsairPluginContext<
	typeof VtigerSchema,
	VtigerPluginOptions,
	undefined,
	typeof vtigerAuthConfig
>;
export type VtigerBoundEndpoints = BindEndpoints<typeof vtigerEndpoints>;

export type VtigerPlugin<T extends VtigerPluginOptions> = CorsairPlugin<
	'vtiger',
	typeof VtigerSchema,
	typeof vtigerEndpoints,
	{},
	T,
	'api_key',
	typeof vtigerAuthConfig
>;

export { vtigerEndpointSchemas };

export function vtiger<const T extends VtigerPluginOptions>(
	incoming: VtigerPluginOptions & T = {} as VtigerPluginOptions & T,
): VtigerPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'vtiger',
		authConfig: vtigerAuthConfig,
		schema: VtigerSchema,
		options,
		hooks: options.hooks,
		endpoints: vtigerEndpoints,
		webhooks: {},
		endpointMeta: vtigerEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof vtigerEndpoints
		>,
		endpointSchemas: vtigerEndpointSchemas,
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
			ctx: KeyBuilderContext<VtigerPluginOptions, typeof vtigerAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const [key, username, instanceUrl] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_username?.()),
				storedValue(() => ctx.keys?.get_instance_url?.()),
			]);
			const useDefaults =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const parsed = connection.safeParse({
				key: key ?? (useDefaults ? options.key : undefined),
				username: username ?? (useDefaults ? options.username : undefined),
				instanceUrl:
					instanceUrl ?? (useDefaults ? options.instanceUrl : undefined),
			});
			if (!parsed.success) throw new AuthMissingError('vtiger', 'api_key');
			return JSON.stringify(parsed.data);
		},
	};
}
export {
	vtigerEndpointInputSchemas,
	vtigerEndpointOutputSchemas,
} from './endpoints/types';
