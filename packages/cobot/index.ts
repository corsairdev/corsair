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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';

import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { CobotSchema } from './schema';
export const cobotAuthConfig = {
	api_key: {},
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const tokenUrl = 'https://www.cobot.me/oauth/access_token';
const defaultAuthType = 'oauth_2' as const;
export type CobotPluginOptions = {
	key?: string;
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;

	hooks?: CobotPlugin<CobotPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof endpoints>;
};

export type CobotContext = CorsairPluginContext<
	typeof CobotSchema,
	CobotPluginOptions,
	undefined,
	typeof cobotAuthConfig
>;
export type CobotBoundEndpoints = BindEndpoints<typeof endpoints>;

export type CobotPlugin<T extends CobotPluginOptions> = CorsairPlugin<
	'cobot',
	typeof CobotSchema,
	typeof endpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof cobotAuthConfig
>;

export { endpointSchemas as cobotEndpointSchemas };

export function cobot<const T extends CobotPluginOptions>(
	// Every option can be left out, so an empty object fits any T.
	incoming: CobotPluginOptions & T = {} as CobotPluginOptions & T,
): CobotPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'cobot',
		authConfig: cobotAuthConfig,
		oauthConfig: {
			providerName: 'Cobot',
			authUrl: 'https://www.cobot.me/oauth/authorize',
			tokenUrl: 'https://www.cobot.me/oauth/access_token',
			scopes: [
				'read_allocations',
				'read_articles',
				'read_booking_credits',
				'read_bookings',
				'read_built_in_email_customizations',
				'read_calendar_blockers',
				'read_check_ins',
				'read_contacts',
				'read_cost_centers',
				'read_discount_codes',
				'read_drop_in_pass_templates',
				'read_drop_in_passes',
				'read_event_attendances',
				'read_event_messages',
				'read_events',
				'read_external_bookings',
				'read_external_resources',
				'read_invoices',
				'read_membership_profiles',
				'read_memberships',
				'read_networks',
				'read_payment_methods',
				'read_products',
				'read_published_membership_profiles',
				'read_resource_categories',
				'read_resources',
				'read_revenue_accounts',
				'read_space_billing_details',
				'read_space_profiles',
				'read_spaces',
				'read_teams',
				'read_urls',
				'read_user',
				'write_bookings',
				'write_charges',
				'write_check_ins',
				'write_drop_in_passes',
				'write_event_attendances',
				'write_event_messages',
				'write_events',
				'write_external_bookings',
				'write_invoice_reminders',
				'write_invoices',
				'write_issues',
				'write_membership_profiles',
				'write_payments',
				'write_resources',
			],
			requiresRegisteredRedirect: true,
			tokenAuthMethod: 'body',
		},
		schema: CobotSchema,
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
			ctx: KeyBuilderContext<CobotPluginOptions, typeof cobotAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (options.authType === 'managed' || ctx.authType === 'managed') {
				if (ctx.authType !== 'managed' || !ctx.keys)
					throw new AuthMissingError('cobot', 'managed');
				return resolveManagedAccessToken(ctx, 'cobot');
			}
			if (options.authType === 'oauth_2' || ctx.authType === 'oauth_2') {
				if (ctx.authType !== 'oauth_2' || !ctx.keys)
					throw new AuthMissingError('cobot', 'oauth_2');
				return getOAuthAccessToken(ctx, {
					plugin: 'cobot',
					tokenUrl,
					tokenAuthMethod: 'body',
				});
			}
			// Without a database there is no stored auth type, only the options.
			if (options.authType !== 'api_key')
				throw new AuthMissingError('cobot', 'api_key');
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const value =
				saved ??
				(ctx.tenantId === 'default' && ctx.hasExplicitAccount === false
					? options.key
					: undefined);
			if (!value || /[^!-~]/.test(value))
				throw new AuthMissingError('cobot', 'api_key');
			return value;
		},
	};
}
