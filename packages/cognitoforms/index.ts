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
import {
	cognitoformsEndpointMeta,
	cognitoformsEndpointSchemas,
	cognitoformsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import type { CognitoFormsFileStore } from './files';

export type { CognitoFormsFileStore, CognitoFormsImportReceipt } from './files';
export { CognitoFormsImportError } from './files';

import { CognitoFormsSchema } from './schema';

export const cognitoformsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CognitoFormsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	/** Required for uploads and imports. Store file bytes separately from approval arguments. */
	fileStore?: CognitoFormsFileStore;
	hooks?: CognitoFormsPlugin<CognitoFormsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cognitoformsEndpoints>;
};

export type CognitoFormsContext = CorsairPluginContext<
	typeof CognitoFormsSchema,
	CognitoFormsPluginOptions,
	undefined,
	typeof cognitoformsAuthConfig
>;
export type CognitoFormsBoundEndpoints = BindEndpoints<
	typeof cognitoformsEndpoints
>;

export type CognitoFormsPlugin<T extends CognitoFormsPluginOptions> =
	CorsairPlugin<
		'cognitoforms',
		typeof CognitoFormsSchema,
		typeof cognitoformsEndpoints,
		{},
		T,
		'api_key',
		typeof cognitoformsAuthConfig
	>;

export { cognitoformsEndpointSchemas };

export function cognitoforms<const T extends CognitoFormsPluginOptions>(
	incoming: CognitoFormsPluginOptions & T = {} as CognitoFormsPluginOptions & T,
): CognitoFormsPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cognitoforms',
		authConfig: cognitoformsAuthConfig,
		schema: CognitoFormsSchema,
		options,
		hooks: options.hooks,
		endpoints: cognitoformsEndpoints,
		webhooks: {},
		endpointMeta: cognitoformsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof cognitoformsEndpoints
		>,
		endpointSchemas: cognitoformsEndpointSchemas,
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
				CognitoFormsPluginOptions,
				typeof cognitoformsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			const key = stored ?? (fallback ? options.key : undefined);
			if (!key || !/^[!-~]+$/.test(key))
				throw new AuthMissingError('cognitoforms', 'api_key');
			return key;
		},
	};
}
export {
	cognitoformsEndpointInputSchemas,
	cognitoformsEndpointOutputSchemas,
} from './endpoints/types';
