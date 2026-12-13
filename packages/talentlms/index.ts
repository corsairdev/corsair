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
	talentlmsEndpointMeta,
	talentlmsEndpointSchemas,
	talentlmsEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { TalentLMSSchema } from './schema';

export const talentlmsAuthConfig = {
	api_key: { account: ['api_portal'] as const },
} as const satisfies PluginAuthConfig;

export type TalentLMSPluginOptions = {
	authType?: 'api_key';
	/** TalentLMS API key. */
	key?: string;
	/** Set portal to the single subdomain label of your TalentLMS site and store api_portal alongside api_key. */
	portal?: string;
	hooks?: TalentLMSPlugin<TalentLMSPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof talentlmsEndpoints>;
};

export type TalentLMSContext = CorsairPluginContext<
	typeof TalentLMSSchema,
	TalentLMSPluginOptions,
	undefined,
	typeof talentlmsAuthConfig
>;
export type TalentLMSBoundEndpoints = BindEndpoints<typeof talentlmsEndpoints>;

export type TalentLMSPlugin<T extends TalentLMSPluginOptions> = CorsairPlugin<
	'talentlms',
	typeof TalentLMSSchema,
	typeof talentlmsEndpoints,
	{},
	T,
	'api_key',
	typeof talentlmsAuthConfig
>;

export { talentlmsEndpointSchemas };

export function talentlms<const T extends TalentLMSPluginOptions>(
	incoming: TalentLMSPluginOptions & T = {} as TalentLMSPluginOptions & T,
): TalentLMSPlugin<T> {
	const options = { ...incoming, authType: 'api_key' as const };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'talentlms',
		authConfig: talentlmsAuthConfig,
		schema: TalentLMSSchema,
		options,
		hooks: options.hooks,
		endpoints: talentlmsEndpoints,
		webhooks: {},
		endpointMeta: talentlmsEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof talentlmsEndpoints
		>,
		endpointSchemas: talentlmsEndpointSchemas,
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
				TalentLMSPluginOptions,
				typeof talentlmsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// Read the pair together so core uses one account snapshot. Never
			// combine a saved setting with the key of a configured account.
			const [savedPortal, savedPassword] = await Promise.all([
				storedValue(() => ctx.keys?.get_api_portal?.()),
				storedValue(() => ctx.keys?.get_api_key?.()),
			]);
			// The SDK permits explicit selection even without a key manager.
			// Only use factory credentials when it confirms default scope.
			const useOptions =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				!savedPortal &&
				!savedPassword;
			const portal = useOptions ? options.portal : savedPortal;
			const password = useOptions ? options.key : savedPassword;
			if (
				!portal ||
				!password ||
				/[\r\n\x00:]/.test(portal) ||
				/[\r\n\x00]/.test(password)
			)
				throw new AuthMissingError('talentlms', 'api_key');
			return portal + '\n' + password;
		},
	};
}

export {
	talentlmsEndpointInputSchemas,
	talentlmsEndpointOutputSchemas,
} from './endpoints/types';
