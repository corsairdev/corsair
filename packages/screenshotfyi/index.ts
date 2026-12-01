import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import type { ScreenshotfyiContext } from './context';
import { screenshotsTake } from './endpoints';
import { EndpointInputSchemas, EndpointOutputSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ScreenshotfyiSchema } from './schema';

export type { ScreenshotfyiContext };

const screenshotfyiEndpointsNested = {
	screenshots: { take: screenshotsTake },
} as const;

const screenshotfyiWebhooksNested = {} as const;

export const screenshotfyiEndpointSchemas = {
	'screenshots.take': {
		input: EndpointInputSchemas['screenshots.take'],
		output: EndpointOutputSchemas['screenshots.take'],
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof screenshotfyiEndpointsNested
>;

const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;

const screenshotfyiEndpointMeta = {
	'screenshots.take': write(
		'Capture a webpage screenshot. Page contents are not stored.',
	),
} as const satisfies RequiredPluginEndpointMeta<
	typeof screenshotfyiEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const screenshotfyiAuthConfig = {
	api_key: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type ScreenshotfyiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalScreenshotfyiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof screenshotfyiEndpointsNested>;
};

export type ScreenshotfyiKeyBuilderContext =
	KeyBuilderContext<ScreenshotfyiPluginOptions>;

export type BaseScreenshotfyiPlugin<T extends ScreenshotfyiPluginOptions> =
	CorsairPlugin<
		'screenshotfyi',
		typeof ScreenshotfyiSchema,
		typeof screenshotfyiEndpointsNested,
		typeof screenshotfyiWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalScreenshotfyiPlugin =
	BaseScreenshotfyiPlugin<ScreenshotfyiPluginOptions>;
export type ExternalScreenshotfyiPlugin<T extends ScreenshotfyiPluginOptions> =
	BaseScreenshotfyiPlugin<T>;

export function screenshotfyi<const T extends ScreenshotfyiPluginOptions>(
	incomingOptions: ScreenshotfyiPluginOptions &
		T = {} as ScreenshotfyiPluginOptions & T,
): ExternalScreenshotfyiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'screenshotfyi',
		authConfig: screenshotfyiAuthConfig,
		schema: ScreenshotfyiSchema,
		options,
		hooks: options.hooks,
		endpoints: screenshotfyiEndpointsNested,
		webhooks: screenshotfyiWebhooksNested,
		endpointMeta: screenshotfyiEndpointMeta,
		endpointSchemas: screenshotfyiEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: ScreenshotfyiKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) return options.key;
			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('screenshotfyi', 'api_key');
				return key;
			}
			if (source === 'endpoint')
				throw new AuthMissingError('screenshotfyi', 'api_key');
			return '';
		},
	} satisfies InternalScreenshotfyiPlugin;
}
