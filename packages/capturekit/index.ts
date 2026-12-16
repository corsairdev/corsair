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
	capturekitEndpointMeta,
	capturekitEndpointSchemas,
	capturekitEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { CaptureKitSchema } from './schema';

export const capturekitAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type CaptureKitPluginOptions = {
	authType?: 'api_key';
	/** A CaptureKit API key. */
	key?: string;
	hooks?: CaptureKitPlugin<CaptureKitPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof capturekitEndpoints>;
};

export type CaptureKitContext = CorsairPluginContext<
	typeof CaptureKitSchema,
	CaptureKitPluginOptions,
	undefined,
	typeof capturekitAuthConfig
>;
export type CaptureKitBoundEndpoints = BindEndpoints<
	typeof capturekitEndpoints
>;

export type CaptureKitPlugin<T extends CaptureKitPluginOptions> = CorsairPlugin<
	'capturekit',
	typeof CaptureKitSchema,
	typeof capturekitEndpoints,
	{},
	T,
	'api_key',
	typeof capturekitAuthConfig
>;

export { capturekitEndpointSchemas };

export function capturekit<const T extends CaptureKitPluginOptions>(
	incoming: CaptureKitPluginOptions & T = {} as CaptureKitPluginOptions & T,
): CaptureKitPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'capturekit',
		authConfig: capturekitAuthConfig,
		schema: CaptureKitSchema,
		options,
		hooks: options.hooks,
		endpoints: capturekitEndpoints,
		webhooks: {},
		endpointMeta: capturekitEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof capturekitEndpoints
		>,
		endpointSchemas: capturekitEndpointSchemas,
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
				CaptureKitPluginOptions,
				typeof capturekitAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			const stored = await storedValue(() => ctx.keys?.get_api_key?.());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('capturekit', 'api_key');
			return key;
		},
	};
}

export {
	capturekitEndpointInputSchemas,
	capturekitEndpointOutputSchemas,
} from './endpoints/types';
