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
import { InvoiceNinjaSchema } from './schema';

export const invoiceninjaAuthConfig = {
	api_key: { account: ['base_url'] as const },
} as const satisfies PluginAuthConfig;

export type InvoiceNinjaPluginOptions = {
	authType?: PickAuth<'api_key'>;
	baseUrl?: string;
	key?: string;
	hooks?: InvoiceNinjaPlugin<InvoiceNinjaPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type InvoiceNinjaContext = CorsairPluginContext<
	typeof InvoiceNinjaSchema,
	InvoiceNinjaPluginOptions,
	undefined,
	typeof invoiceninjaAuthConfig
>;
export type InvoiceNinjaBoundEndpoints = BindEndpoints<typeof endpoints>;
export type InvoiceNinjaPlugin<T extends InvoiceNinjaPluginOptions> =
	CorsairPlugin<
		'invoiceninja',
		typeof InvoiceNinjaSchema,
		typeof endpoints,
		never,
		T,
		'api_key',
		typeof invoiceninjaAuthConfig
	>;

export { endpointSchemas as invoiceninjaEndpointSchemas };
export {
	invoiceninjaEndpointInputSchemas,
	invoiceninjaEndpointOutputSchemas,
} from './endpoints/types';

async function storedValue(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export function invoiceninja<const T extends InvoiceNinjaPluginOptions>(
	incoming: InvoiceNinjaPluginOptions & T = {} as InvoiceNinjaPluginOptions & T,
): InvoiceNinjaPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'invoiceninja',
		authConfig: invoiceninjaAuthConfig,
		schema: InvoiceNinjaSchema,
		options,
		hooks: options.hooks,
		endpoints,

		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas,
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
				InvoiceNinjaPluginOptions,
				typeof invoiceninjaAuthConfig
			>,
			source,
		) => {
			// Options are for a single-tenant setup; a stored account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const stored = {
				baseUrl: await storedValue(() => ctx.keys?.get_base_url?.()),
				key: await storedValue(() => ctx.keys?.get_api_key?.()),
			};
			// A key belongs to one server, so options count only when nothing is stored.
			const inline = fallback && Object.values(stored).every((value) => !value);
			const { baseUrl, key } = inline ? options : stored;
			// A stored key without an address goes to the hosted service, so another address has to be stored with it.
			if (stored.key && !stored.baseUrl && options.baseUrl)
				throw new AuthMissingError('invoiceninja', 'base_url');
			if (baseUrl && /[^!-~]/.test(baseUrl))
				throw new AuthMissingError('invoiceninja', 'base_url');
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('invoiceninja', 'api_key');
			return JSON.stringify({ baseUrl, key });
		},
	};
}
