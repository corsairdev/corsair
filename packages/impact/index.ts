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

import type { Account } from './client';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { ImpactSchema } from './schema';
export const impactAuthConfig = {
	api_key: { account: ['account_sid', 'account_type'] as const },
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'api_key' as const;
export type ImpactPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The Auth Token of an API access token. */
	key?: string;
	/** The Account SID of the same access token. */
	accountSid?: string;
	/** brand, partner or agency. */
	accountType?: string;

	hooks?: ImpactPlugin<ImpactPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type ImpactContext = CorsairPluginContext<
	typeof ImpactSchema,
	ImpactPluginOptions,
	undefined,
	typeof impactAuthConfig
>;
export type ImpactBoundEndpoints = BindEndpoints<typeof endpoints>;

export type ImpactPlugin<T extends ImpactPluginOptions> = CorsairPlugin<
	'impact',
	typeof ImpactSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof impactAuthConfig
>;

export { endpointSchemas as impactEndpointSchemas };

async function stored(
	get: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await get()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}
// What impact.com calls the three kinds, in the app and in its addresses.
const TYPES: Partial<Record<string, Account['type']>> = {
	brand: 'brand',
	advertiser: 'brand',
	partner: 'partner',
	mediapartner: 'partner',
	publisher: 'partner',
	agency: 'agency',
};

export function impact<const T extends ImpactPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: ImpactPluginOptions & T = {} as ImpactPluginOptions & T,
): ImpactPlugin<T> {
	const options = { ...incoming, authType: defaultAuthType };
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'impact',
		authConfig: impactAuthConfig,
		schema: ImpactSchema,
		options,
		hooks: options.hooks,
		endpoints: endpoints,
		webhooks: {},
		endpointMeta: endpointMeta satisfies RequiredPluginEndpointMeta<
			typeof endpoints
		>,
		endpointSchemas: endpointSchemas,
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
			ctx: KeyBuilderContext<ImpactPluginOptions, typeof impactAuthConfig>,
			source,
		) => {
			// Options are for a single-tenant setup. A saved account always wins.
			const fallback =
				ctx.tenantId === 'default' && ctx.hasExplicitAccount === false;
			if (source !== 'endpoint') return '';
			const saved = {
				key: await stored(() => ctx.keys?.get_api_key?.()),
				accountSid: await stored(() => ctx.keys?.get_account_sid?.()),
				accountType: await stored(() => ctx.keys?.get_account_type?.()),
			};
			// Saved values and options are never mixed: options count only when nothing is saved.
			const inline = fallback && Object.values(saved).every((value) => !value);
			const { key, accountSid, accountType } = inline ? options : saved;
			if (!key || /[^!-~]/.test(key))
				throw new AuthMissingError('impact', 'api_key');
			if (!accountSid || !/^[A-Za-z0-9_-]+$/.test(accountSid))
				throw new AuthMissingError('impact', 'account_sid');
			const name = (accountType ?? '').trim().toLowerCase();
			// Its own names only: constructor is one of every object.
			const type = Object.hasOwn(TYPES, name) ? TYPES[name] : undefined;
			if (!type) throw new AuthMissingError('impact', 'account_type');
			return JSON.stringify({
				token: key,
				sid: accountSid,
				type,
			} satisfies Account);
		},
	};
}
