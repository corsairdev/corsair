import type {
	BindEndpoints,
	CorsairEndpoint,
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
import { tryGetStoredKey } from './client';
import {
	pdfvectorEndpointMeta as generatedEndpointMeta,
	pdfvectorEndpointSchemas,
	pdfvectorEndpointsNested,
} from './endpoints/catalog';
import type {
	PdfVectorEndpointInputs,
	PdfVectorEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { PdfVectorSchema } from './schema';

export type PdfVectorPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Use the workspace API key from PDF Vector settings. */
	key?: string;
	/**
	 * Override the PDF Vector API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalPdfVectorPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof pdfvectorEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const pdfvectorAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type PdfVectorContext = CorsairPluginContext<
	typeof PdfVectorSchema,
	PdfVectorPluginOptions,
	undefined,
	typeof pdfvectorAuthConfig
>;

export type PdfVectorKeyBuilderContext = KeyBuilderContext<
	PdfVectorPluginOptions,
	typeof pdfvectorAuthConfig
>;

export type PdfVectorBoundEndpoints = BindEndpoints<
	typeof pdfvectorEndpointsNested
>;

export type PdfVectorEndpoints = {
	[Id in keyof PdfVectorEndpointOutputs]: CorsairEndpoint<
		PdfVectorContext,
		PdfVectorEndpointInputs[Id],
		PdfVectorEndpointOutputs[Id]
	>;
};

export { pdfvectorEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const pdfvectorEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof pdfvectorEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BasePdfVectorPlugin<T extends PdfVectorPluginOptions> =
	CorsairPlugin<
		'pdfvector',
		typeof PdfVectorSchema,
		typeof pdfvectorEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof pdfvectorAuthConfig
	>;

export type InternalPdfVectorPlugin =
	BasePdfVectorPlugin<PdfVectorPluginOptions>;

export type ExternalPdfVectorPlugin<T extends PdfVectorPluginOptions> =
	BasePdfVectorPlugin<T>;

export function pdfvector<const T extends PdfVectorPluginOptions>(
	// Safe: every PdfVectorPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: PdfVectorPluginOptions & T = {} as PdfVectorPluginOptions &
		T,
): ExternalPdfVectorPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'pdfvector',
		schema: PdfVectorSchema,
		options: options,
		hooks: options.hooks,
		endpoints: pdfvectorEndpointsNested,
		webhooks: {},
		authConfig: pdfvectorAuthConfig,
		endpointMeta: pdfvectorEndpointMeta,
		endpointSchemas: pdfvectorEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: PdfVectorKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('pdfvector', 'api_key');
			return storedKey;
		},
	} satisfies InternalPdfVectorPlugin;
}

export {
	createPdfVectorOperation,
	getPdfVectorInputSchema,
	getPdfVectorOutputSchema,
	PDFVECTOR_OPERATION_IDS,
} from './endpoints';
export type {
	PdfVectorEndpointInputs,
	PdfVectorEndpointOutputs,
	PdfVectorJsonValue,
	PdfVectorOperationId,
} from './endpoints/types';
export {
	PdfVectorEndpointInputSchemas,
	PdfVectorEndpointOutputSchemas,
} from './endpoints/types';
