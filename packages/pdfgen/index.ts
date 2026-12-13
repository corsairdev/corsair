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
				throw new AuthMissingError('pdfgen', 'api_key');
			return key;
		},
	};
}

export {
	pdfgenEndpointInputSchemas,
	pdfgenEndpointOutputSchemas,
} from './endpoints/types';
