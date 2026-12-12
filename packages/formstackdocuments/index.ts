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
import { storedValue } from './client';
import {
	formstackdocumentsEndpointMeta,
	formstackdocumentsEndpointSchemas,
	formstackdocumentsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { FormstackDocumentsSchema } from './schema';

export const formstackdocumentsAuthConfig = {
	api_key: { account: ['api_secret'] as const },
} as const satisfies PluginAuthConfig;

export type FormstackDocumentsPluginOptions = {
	authType?: 'api_key';
	/** An Formstack Documents administrator API key. */
	key?: string;
	/** The API secret paired with the key for the default tenant. */
	apiSecret?: string;
	hooks?: FormstackDocumentsPlugin<FormstackDocumentsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof formstackdocumentsEndpoints>;
};

export type FormstackDocumentsContext = CorsairPluginContext<
	typeof FormstackDocumentsSchema,
	FormstackDocumentsPluginOptions,
	undefined,
	typeof formstackdocumentsAuthConfig
>;
export type FormstackDocumentsBoundEndpoints = BindEndpoints<
	typeof formstackdocumentsEndpoints
>;

export type FormstackDocumentsPlugin<
	T extends FormstackDocumentsPluginOptions,
> = CorsairPlugin<
	'formstackdocuments',
	typeof FormstackDocumentsSchema,
	typeof formstackdocumentsEndpoints,
	{},
	T,
	'api_key',
	typeof formstackdocumentsAuthConfig
>;

export { formstackdocumentsEndpointSchemas };

export function formstackdocuments<
	const T extends FormstackDocumentsPluginOptions,
>(
	incoming: FormstackDocumentsPluginOptions &
		T = {} as FormstackDocumentsPluginOptions & T,
): FormstackDocumentsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'formstackdocuments',
		authConfig: formstackdocumentsAuthConfig,
		schema: FormstackDocumentsSchema,
		options,
		hooks: options.hooks,
		endpoints: formstackdocumentsEndpoints,
		webhooks: {},
		endpointMeta:
			formstackdocumentsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof formstackdocumentsEndpoints
			>,
		endpointSchemas: formstackdocumentsEndpointSchemas,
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
				FormstackDocumentsPluginOptions,
				typeof formstackdocumentsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const defaults =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [storedKey, storedSecret] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_key?.()),
				storedValue(() => ctx.keys?.get_api_secret?.()),
			]);
			const key = storedKey || defaults?.key;
			const secret = storedSecret || defaults?.apiSecret;
			if (!key || !secret || /[^!-~]|:/.test(key) || /[^!-~]/.test(secret))
				throw new AuthMissingError('formstackdocuments', 'api_key');
			return `${key}\n${secret}`;
		},
	};
}

export {
	formstackdocumentsEndpointInputSchemas,
	formstackdocumentsEndpointOutputSchemas,
} from './endpoints/types';
