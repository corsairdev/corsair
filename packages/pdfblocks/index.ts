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
	pdfblocksEndpointMeta,
	pdfblocksEndpointSchemas,
	pdfblocksEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { PDFBlocksSchema } from './schema';

export const pdfblocksAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PDFBlocksPluginOptions = {
	authType?: 'api_key';
	key?: string;
	hooks?: PDFBlocksPlugin<PDFBlocksPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pdfblocksEndpoints>;
};

export type PDFBlocksContext = CorsairPluginContext<
	typeof PDFBlocksSchema,
	PDFBlocksPluginOptions,
	undefined,
	typeof pdfblocksAuthConfig
>;
export type PDFBlocksBoundEndpoints = BindEndpoints<typeof pdfblocksEndpoints>;

export type PDFBlocksPlugin<T extends PDFBlocksPluginOptions> = CorsairPlugin<
	'pdfblocks',
	typeof PDFBlocksSchema,
	typeof pdfblocksEndpoints,
	{},
	T,
	'api_key',
	typeof pdfblocksAuthConfig
>;

export { pdfblocksEndpointSchemas };

export function pdfblocks<const T extends PDFBlocksPluginOptions>(
	incoming?: PDFBlocksPluginOptions & T,
): PDFBlocksPlugin<T>;
export function pdfblocks(
	incoming: PDFBlocksPluginOptions = {},
): PDFBlocksPlugin<PDFBlocksPluginOptions> {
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
		id: 'pdfblocks',
		authConfig: pdfblocksAuthConfig,
		schema: PDFBlocksSchema,
		options,
		hooks: options.hooks,
		endpoints: pdfblocksEndpoints,
		webhooks: {},
		endpointMeta: pdfblocksEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof pdfblocksEndpoints
		>,
		endpointSchemas: pdfblocksEndpointSchemas,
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
		keyBuilder: createKeyBuilder(options),
	};
}

export {
	pdfblocksEndpointInputSchemas,
	pdfblocksEndpointOutputSchemas,
} from './endpoints/types';
