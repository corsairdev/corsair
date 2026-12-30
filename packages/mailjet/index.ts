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
import { resolveApiKey } from './client';
import {
	mailjetEndpointMeta,
	mailjetEndpointSchemas,
	mailjetEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MailjetSchema } from './schema';
export const mailjetAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type MailjetPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	secret?: string;
	hooks?: MailjetPlugin<MailjetPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailjetEndpoints>;
};

export type MailjetContext = CorsairPluginContext<
	typeof MailjetSchema,
	MailjetPluginOptions,
	undefined,
	typeof mailjetAuthConfig
>;
export type MailjetBoundEndpoints = BindEndpoints<typeof mailjetEndpoints>;

export type MailjetPlugin<T extends MailjetPluginOptions> = CorsairPlugin<
	'mailjet',
	typeof MailjetSchema,
	typeof mailjetEndpoints,
	{},
	T,
	'api_key',
	typeof mailjetAuthConfig
>;

export { mailjetEndpointSchemas };

export function mailjet<const T extends MailjetPluginOptions>(
	// All options are optional. TypeScript cannot infer the caller's generic T from {}.
	incoming: MailjetPluginOptions & T = {} as MailjetPluginOptions & T,
): MailjetPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailjet',
		authConfig: mailjetAuthConfig,
		schema: MailjetSchema,
		options,
		hooks: options.hooks,
		endpoints: mailjetEndpoints,
		webhooks: {},
		endpointMeta: mailjetEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mailjetEndpoints
		>,
		endpointSchemas: mailjetEndpointSchemas,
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
			ctx: KeyBuilderContext<MailjetPluginOptions, typeof mailjetAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key, options.secret);
		},
	};
}

export {
	mailjetEndpointInputSchemas,
	mailjetEndpointOutputSchemas,
} from './endpoints/types';
