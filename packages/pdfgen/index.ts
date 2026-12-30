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
import { resolveApiKey } from './client';

import {
	pdfgenEndpointMeta,
	pdfgenEndpointSchemas,
	pdfgenEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PDFgenSchema } from './schema';

export const pdfgenAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PDFgenPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PDFgenPlugin<PDFgenPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pdfgenEndpoints>;
};

export type PDFgenContext = CorsairPluginContext<
	typeof PDFgenSchema,
	PDFgenPluginOptions,
	undefined,
	typeof pdfgenAuthConfig
>;
export type PDFgenBoundEndpoints = BindEndpoints<typeof pdfgenEndpoints>;

export type PDFgenPlugin<T extends PDFgenPluginOptions> = CorsairPlugin<
	'pdfgen',
	typeof PDFgenSchema,
	typeof pdfgenEndpoints,
	{},
	T,
	'api_key',
	typeof pdfgenAuthConfig
>;

export { pdfgenEndpointSchemas };

// All plugin options are optional. The empty default needs the same generic
// type as supplied options so callers keep their inferred hook types.
export function pdfgen<const T extends PDFgenPluginOptions>(
	incoming: PDFgenPluginOptions & T = {} as PDFgenPluginOptions & T,
): PDFgenPlugin<T> {
	const options = {
		...incoming,
		permissions: { mode: 'cautious' as const, ...incoming.permissions },
		authType: 'api_key' as const,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'pdfgen',
		authConfig: pdfgenAuthConfig,
		schema: PDFgenSchema,
		options,
		hooks: options.hooks,
		endpoints: pdfgenEndpoints,
		webhooks: {},
		endpointMeta: pdfgenEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof pdfgenEndpoints
		>,
		endpointSchemas: pdfgenEndpointSchemas,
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
			ctx: KeyBuilderContext<PDFgenPluginOptions, typeof pdfgenAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			return resolveApiKey(ctx, options.key);
		},
	};
}

export {
	pdfgenEndpointInputSchemas,
	pdfgenEndpointOutputSchemas,
} from './endpoints/types';
