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
	martllmEndpointMeta,
	martllmEndpointSchemas,
	martllmEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { MartLLMSchema } from './schema';
import { matches, webhookContract, webhookSchemas, webhooks } from './webhooks';

export const martllmAuthConfig = {
	api_key: { account: ['webhook_secret'] as const },
} as const satisfies PluginAuthConfig;

type JobHooks = NonNullable<
	NonNullable<MartLLMPlugin<{}>['webhookHooks']>['jobs']
>;
export type MartLLMPluginOptions = {
	authType?: 'api_key';
	/** MartLLM API key for the default tenant. A stored account key takes precedence. */
	key?: string;
	/** Webhook secret (Dashboard > Keys > For developers) for the default tenant. */
	webhookSecret?: string;
	webhookHooks?: {
		jobs?: {
			[K in keyof JobHooks]: Pick<NonNullable<JobHooks[K]>, 'after'>;
		};
	};
	hooks?: MartLLMPlugin<MartLLMPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof martllmEndpoints>;
};

export type MartLLMContext = CorsairPluginContext<
	typeof MartLLMSchema,
	MartLLMPluginOptions,
	undefined,
	typeof martllmAuthConfig
>;
export type MartLLMBoundEndpoints = BindEndpoints<typeof martllmEndpoints>;

export type MartLLMPlugin<T extends MartLLMPluginOptions> = CorsairPlugin<
	'martllm',
	typeof MartLLMSchema,
	typeof martllmEndpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof martllmAuthConfig
>;

export { martllmEndpointSchemas, webhookSchemas as martllmWebhookSchemas };

export function martllm<const T extends MartLLMPluginOptions>(
	incoming?: MartLLMPluginOptions & T,
): MartLLMPlugin<T>;
export function martllm(
	incoming: MartLLMPluginOptions = {},
): MartLLMPlugin<MartLLMPluginOptions> {
	const options = {
		...incoming,
		authType: 'api_key' as const,
		permissions: {
			...incoming.permissions,
			// Every create call spends the account's credit: ask before it runs.
			mode: incoming.permissions?.mode ?? 'cautious',
		},
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	const after = options.webhookHooks?.jobs;
	return {
		id: 'martllm',
		authConfig: martllmAuthConfig,
		schema: MartLLMSchema,
		options,
		hooks: options.hooks,
		endpoints: martllmEndpoints,
		webhooks,
		webhookSchemas,
		webhookContract,
		webhookHooks: {
			jobs: {
				succeeded: { after: after?.succeeded?.after },
				failed: { after: after?.failed?.after },
				canceled: { after: after?.canceled?.after },
				expired: { after: after?.expired?.after },
			},
		},
		endpointMeta: martllmEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof martllmEndpoints
		>,
		endpointSchemas: martllmEndpointSchemas,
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
	martllmEndpointInputSchemas,
	martllmEndpointOutputSchemas,
} from './endpoints/types';
