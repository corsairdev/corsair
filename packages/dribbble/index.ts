import type {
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
import { resolveManagedAccessToken } from 'corsair/hub';
import { endpointSchemas, endpoints, meta } from './endpoints/catalog';
import { errorHandlers } from './error-handlers';
import { DribbbleSchema } from './schema';

const authConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const endpointMeta = meta satisfies RequiredPluginEndpointMeta<
	typeof endpoints
>;
type Plugin<T extends DribbbleOptions> = CorsairPlugin<
	'dribbble',
	typeof DribbbleSchema,
	typeof endpoints,
	{},
	T,
	'oauth_2',
	typeof authConfig
>;
export type DribbbleOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	/** Existing OAuth token for the default tenant, if already authorized. */
	accessToken?: string;
	scopes?: readonly string[];
	hooks?: Plugin<DribbbleOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};
export type DribbbleContext = CorsairPluginContext<
	typeof DribbbleSchema,
	DribbbleOptions,
	undefined,
	typeof authConfig
>;
type KeyContext = KeyBuilderContext<DribbbleOptions, typeof authConfig>;
export { DribbbleSchema, endpointSchemas as dribbbleEndpointSchemas };
export type {
	DribbbleEndpointInputs,
	DribbbleEndpointOutputs,
	DribbbleOperationId,
} from './endpoints/types';

const scopes = ['public', 'upload'] as const;
async function getKey(resolver: () => Promise<string | null | undefined>) {
	try {
		return await resolver();
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
export function dribbble<const T extends DribbbleOptions>(
	incoming: DribbbleOptions & T = {} as DribbbleOptions & T,
): Plugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('oauth_2' as const),
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: customDefault, ...custom } = options.errorHandlers ?? {};
	return {
		id: 'dribbble',
		schema: DribbbleSchema,
		options,
		hooks: options.hooks,
		authConfig,
		oauthConfig: {
			providerName: 'Dribbble',
			authUrl: 'https://dribbble.com/oauth/authorize',
			tokenUrl: 'https://dribbble.com/oauth/token',
			tokenAuthMethod: 'body',
			scopes: [...(options.scopes ?? scopes)],
		},
		endpoints,
		endpointMeta,
		endpointSchemas,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...custom,
			...Object.fromEntries(
				Object.entries(specific).filter(
					([field]) => !Object.hasOwn(custom, field),
				),
			),
			DEFAULT: customDefault ?? DEFAULT,
		},
		keyBuilder: async (ctx: KeyContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'dribbble');
			const token =
				(await getKey(() => ctx.keys?.get_access_token())) ??
				((ctx.tenantId ?? 'default') === 'default'
					? options.accessToken
					: undefined);
			if (!token) throw new AuthMissingError('dribbble', 'oauth_2');
			return token;
		},
	};
}
