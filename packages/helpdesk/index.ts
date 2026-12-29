import type {
	AuthTypes,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import { helpdeskEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HelpdeskSchema } from './schema';

export type HelpdeskPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** accountId:token, or the base64 of that pair. Sent as Basic auth. */
	key?: string;
	hooks?: InternalHelpdeskPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof helpdeskEndpointsNested>;
};

export const helpdeskAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type HelpdeskContext = CorsairPluginContext<
	typeof HelpdeskSchema,
	HelpdeskPluginOptions,
	undefined,
	typeof helpdeskAuthConfig
>;

export type HelpdeskKeyBuilderContext = KeyBuilderContext<
	HelpdeskPluginOptions,
	typeof helpdeskAuthConfig
>;

const ids = [
	'agents.list',
	'agents.get',
	'responses.list',
	'fields.list',
	'domains.list',
	'licenses.list',
	'addresses.list',
	'rules.list',
	'subscriptions.list',
	'teams.list',
	'tickets.list',
	'trusted.list',
	'views.list',
	'webhooks.list',
] as const;

export const helpdeskEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	// Object.fromEntries loses the per-id key types. Each entry pairs Inputs[id]
	// with Outputs[id] for the same id, so restoring the mapped type is safe.
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof helpdeskEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;

export const helpdeskEndpointMeta = {
	'agents.list': read('List HelpDesk agents'),
	'agents.get': read('Read one HelpDesk agent'),
	'responses.list': read('List HelpDesk canned response shortcuts'),
	'fields.list': read('List HelpDesk custom fields'),
	'domains.list': read('List HelpDesk email domains'),
	'licenses.list': read('List HelpDesk licenses'),
	'addresses.list': read('List HelpDesk reply addresses'),
	'rules.list': read('List HelpDesk rules'),
	'subscriptions.list': read('List HelpDesk subscriptions'),
	'teams.list': read('List HelpDesk teams'),
	'tickets.list': read('List HelpDesk ticket ids and statuses'),
	'trusted.list': read('List HelpDesk trusted emails'),
	'views.list': read('List HelpDesk views'),
	'webhooks.list': read('List HelpDesk webhooks'),
} as const satisfies RequiredPluginEndpointMeta<typeof helpdeskEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

export type BaseHelpdeskPlugin<T extends HelpdeskPluginOptions> = CorsairPlugin<
	'helpdesk',
	typeof HelpdeskSchema,
	typeof helpdeskEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof helpdeskAuthConfig
>;

export type InternalHelpdeskPlugin = BaseHelpdeskPlugin<HelpdeskPluginOptions>;
export type ExternalHelpdeskPlugin<T extends HelpdeskPluginOptions> =
	BaseHelpdeskPlugin<T>;

export function helpdesk<const T extends HelpdeskPluginOptions>(
	incomingOptions: HelpdeskPluginOptions & T = {} as HelpdeskPluginOptions & T,
): ExternalHelpdeskPlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	return {
		id: 'helpdesk',
		authConfig: helpdeskAuthConfig,
		schema: HelpdeskSchema,
		options,
		hooks: options.hooks,
		endpoints: helpdeskEndpointsNested,
		webhooks: {},
		endpointMeta: helpdeskEndpointMeta,
		endpointSchemas: helpdeskEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: HelpdeskKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';

			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			if (
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false &&
				options.key?.trim()
			)
				return options.key.trim();
			throw new AuthMissingError('helpdesk', 'api_key');
		},
	} satisfies InternalHelpdeskPlugin;
}
