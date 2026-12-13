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
	incoming: PDFBlocksPluginOptions & T = {} as PDFBlocksPluginOptions & T,
): PDFBlocksPlugin<T> {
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
		keyBuilder: async (
			ctx: KeyBuilderContext<
				PDFBlocksPluginOptions,
				typeof pdfblocksAuthConfig
			>,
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
				throw new AuthMissingError('pdfblocks', 'api_key');
			return key;
		},
	};
}

export {
	pdfblocksEndpointInputSchemas,
	pdfblocksEndpointOutputSchemas,
} from './endpoints/types';
