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
import { SinchSchema } from './schema';
import {
	match,
	protectHooks,
	webhookContract,
	webhookSchemas,
	webhooks,
} from './webhooks';

export const sinchAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'project_id',
			'region',
			'plan_id',
			'sms_token',
			'application_id',
			'application_secret',
			'sms_region',
		],
	},
} as const satisfies PluginAuthConfig;

export type SinchPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	projectAuth?: 'oauth' | 'basic';
	clientId?: string;
	projectId?: string;
	region?: string;
	planId?: string;
	smsToken?: string;
	applicationId?: string;
	applicationSecret?: string;
	smsRegion?: string;
	webhookSecret?: string;
	hooks?: SinchPlugin<SinchPluginOptions>['hooks'];
	webhookHooks?: SinchPlugin<SinchPluginOptions>['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type SinchContext = CorsairPluginContext<
	typeof SinchSchema,
	SinchPluginOptions,
	undefined,
	typeof sinchAuthConfig
>;
export type SinchBoundEndpoints = BindEndpoints<typeof endpoints>;
export type SinchPlugin<T extends SinchPluginOptions> = CorsairPlugin<
	'sinch',
	typeof SinchSchema,
	typeof endpoints,
	typeof webhooks,
	T,
	'api_key',
	typeof sinchAuthConfig
>;

export { endpointSchemas as sinchEndpointSchemas };
export {
	sinchEndpointInputSchemas,
	sinchEndpointOutputSchemas,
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

export function sinch<const T extends SinchPluginOptions>(
	incoming: SinchPluginOptions & T = {} as SinchPluginOptions & T,
): SinchPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'sinch',
		authConfig: sinchAuthConfig,
		schema: SinchSchema,
		options,
		hooks: options.hooks,
		webhookHooks: protectHooks(options.webhookHooks),
		endpoints,
		webhooks,
		webhookSchemas,
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
		pluginWebhookMatcher: match,
		webhookContract,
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
			ctx: KeyBuilderContext<SinchPluginOptions, typeof sinchAuthConfig>,
			source,
		) => {
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source === 'webhook') {
				const secret =
					(await storedValue(() => ctx.keys?.get_webhook_signature?.())) ??
					(fallback ? options.webhookSecret?.trim() : undefined);
				if (!secret) throw new AuthMissingError('sinch', 'webhook_signature');
				return secret;
			}
			if (source !== 'endpoint') return '';
			const key =
				(await storedValue(() => ctx.keys?.get_api_key?.())) ??
				(fallback ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('sinch', 'api_key');
			const clientId =
				(await storedValue(() => ctx.keys?.get_client_id?.())) ??
				(fallback ? options.clientId?.trim() : undefined);
			if (!clientId) throw new AuthMissingError('sinch', 'client_id');
			const projectId =
				(await storedValue(() => ctx.keys?.get_project_id?.())) ??
				(fallback ? options.projectId?.trim() : undefined);
			if (!projectId) throw new AuthMissingError('sinch', 'project_id');
			const region =
				(await storedValue(() => ctx.keys?.get_region?.())) ??
				(fallback ? options.region?.trim() : undefined);
			if (!region) throw new AuthMissingError('sinch', 'region');
			const planId =
				(await storedValue(() => ctx.keys?.get_plan_id?.())) ??
				(fallback ? options.planId?.trim() : undefined);
			const smsToken =
				(await storedValue(() => ctx.keys?.get_sms_token?.())) ??
				(fallback ? options.smsToken?.trim() : undefined);
			const applicationId =
				(await storedValue(() => ctx.keys?.get_application_id?.())) ??
				(fallback ? options.applicationId?.trim() : undefined);
			const applicationSecret =
				(await storedValue(() => ctx.keys?.get_application_secret?.())) ??
				(fallback ? options.applicationSecret?.trim() : undefined);
			const smsRegion =
				(await storedValue(() => ctx.keys?.get_sms_region?.())) ??
				(fallback ? options.smsRegion?.trim() : undefined);
			return JSON.stringify({
				projectAuth: options.projectAuth,
				key,
				clientId,
				projectId,
				region,
				planId,
				smsToken,
				applicationId,
				applicationSecret,
				smsRegion,
			});
		},
	};
}
