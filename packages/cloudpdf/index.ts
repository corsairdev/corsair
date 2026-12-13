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

import {
	cloudpdfEndpointMeta,
	cloudpdfEndpointSchemas,
	cloudpdfEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CloudPDFSchema } from './schema';

export const cloudpdfAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CloudPDFPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: CloudPDFPlugin<CloudPDFPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloudpdfEndpoints>;
};

export type CloudPDFContext = CorsairPluginContext<
	typeof CloudPDFSchema,
	CloudPDFPluginOptions,
	undefined,
	typeof cloudpdfAuthConfig
>;
export type CloudPDFBoundEndpoints = BindEndpoints<typeof cloudpdfEndpoints>;

export type CloudPDFPlugin<T extends CloudPDFPluginOptions> = CorsairPlugin<
	'cloudpdf',
	typeof CloudPDFSchema,
	typeof cloudpdfEndpoints,
	{},
	T,
	'api_key',
	typeof cloudpdfAuthConfig
>;

export { cloudpdfEndpointSchemas };

export function cloudpdf<const T extends CloudPDFPluginOptions>(
	incoming: CloudPDFPluginOptions & T = {} as CloudPDFPluginOptions & T,
): CloudPDFPlugin<T> {
	const options = {
		...incoming,
		permissions: {
			...incoming.permissions,
			mode: incoming.permissions?.mode ?? ('cautious' as const),
		},
		authType: 'api_key' as const,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cloudpdf',
		authConfig: cloudpdfAuthConfig,
		schema: CloudPDFSchema,
		options,
		hooks: options.hooks,
		endpoints: cloudpdfEndpoints,
		webhooks: {},
		endpointMeta: cloudpdfEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof cloudpdfEndpoints
		>,
		endpointSchemas: cloudpdfEndpointSchemas,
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
			ctx: KeyBuilderContext<CloudPDFPluginOptions, typeof cloudpdfAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// Older SDKs cannot confirm that an unnamed account wasn't selected.
			const key =
				saved ||
				(ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!key?.trim() || /[\r\n\x00]/.test(key))
				throw new AuthMissingError('cloudpdf', 'api_key');
			return key;
		},
	};
}

export {
	cloudpdfEndpointInputSchemas,
	cloudpdfEndpointOutputSchemas,
} from './endpoints/types';
