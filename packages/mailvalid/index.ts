import type {
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { createKeyBuilder } from './client';

import {
	mailvalidEndpointMeta,
	mailvalidEndpointSchemas,
	mailvalidEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MailValidSchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const mailvalidAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

type EventHooks = NonNullable<
	NonNullable<MailValidPlugin<{}>['webhookHooks']>['jobs']
>;
export type MailValidPluginOptions = {
	authType?: 'api_key';
	/** API key for the default tenant. */
	key?: string;
	webhookHooks?: {
		jobs?: {
			[K in keyof EventHooks]: Pick<NonNullable<EventHooks[K]>, 'after'>;
		};
	};
	hooks?: MailValidPlugin<MailValidPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mailvalidEndpoints>;
};

export type MailValidContext = CorsairPluginContext<
	typeof MailValidSchema,
	MailValidPluginOptions,
	undefined,
	typeof mailvalidAuthConfig
>;
export type MailValidBoundEndpoints = BindEndpoints<typeof mailvalidEndpoints>;

export type MailValidPlugin<T extends MailValidPluginOptions> = CorsairPlugin<
	'mailvalid',
	typeof MailValidSchema,
	typeof mailvalidEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof mailvalidAuthConfig
>;

export { mailvalidEndpointSchemas };

export function mailvalid<const T extends MailValidPluginOptions>(
	incoming?: MailValidPluginOptions & T,
): MailValidPlugin<T>;
export function mailvalid(
	incoming: MailValidPluginOptions = {},
): MailValidPlugin<MailValidPluginOptions> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'mailvalid',
		authConfig: mailvalidAuthConfig,
		schema: MailValidSchema,
		options,
		hooks: options.hooks,
		endpoints: mailvalidEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: {
			jobs: {
				completed: { after: options.webhookHooks?.jobs?.completed?.after },
				failed: { after: options.webhookHooks?.jobs?.failed?.after },
				cancelled: { after: options.webhookHooks?.jobs?.cancelled?.after },
			},
		},
		endpointMeta: mailvalidEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof mailvalidEndpoints
		>,
		endpointSchemas: mailvalidEndpointSchemas,
		pluginWebhookMatcher: matches,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([name]) => !Object.hasOwn(caller, name),
				),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
		keyBuilder: createKeyBuilder(options),
	};
}
export {
	mailvalidEndpointInputSchemas,
	mailvalidEndpointOutputSchemas,
} from './endpoints/types';
