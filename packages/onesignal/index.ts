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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { tryGetStoredKey } from './client';
import { onesignalEndpointsNested } from './endpoints';
import {
	EndpointInputSchemas as Inputs,
	EndpointOutputSchemas as Outputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OnesignalSchema } from './schema';

export type OnesignalPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's OneSignal key, billed in Corsair credits. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** OneSignal app REST API key, sent as `Authorization: Key`. */
	key?: string;
	hooks?: InternalOnesignalPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof onesignalEndpointsNested>;
};

export const onesignalAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type OnesignalContext = CorsairPluginContext<
	typeof OnesignalSchema,
	OnesignalPluginOptions,
	undefined,
	typeof onesignalAuthConfig
>;

export type OnesignalKeyBuilderContext = KeyBuilderContext<
	OnesignalPluginOptions,
	typeof onesignalAuthConfig
>;

const ids = [
	'notifications.create',
	'notifications.list',
	'templates.create',
	'users.create',
	'aliases.delete',
	'identity.get',
	'messages.eligible',
	'devices.get',
	'devices.list',
	'devices.update',
	'devices.delete',
	'subscriptions.update',
	'apps.get',
	'segments.list',
	'activities.start',
] as const;

export const onesignalEndpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: Inputs[id], output: Outputs[id] }]),
) as {
	[P in (typeof ids)[number]]: {
		input: (typeof Inputs)[P];
		output: (typeof Outputs)[P];
	};
} satisfies RequiredPluginEndpointSchemas<typeof onesignalEndpointsNested>;

const read = (description: string) =>
	({ riskLevel: 'read', description }) as const;
const write = (description: string) =>
	({ riskLevel: 'write', description }) as const;
const destructive = (description: string) =>
	({ riskLevel: 'destructive', description }) as const;

export const onesignalEndpointMeta = {
	'notifications.create': destructive(
		'Send a push, email, or SMS notification',
	),
	'notifications.list': read('List notification ids and delivery counts'),
	'templates.create': write('Create a reusable message template'),
	'users.create': write('Create a user and optional subscriptions'),
	'aliases.delete': destructive('Delete one alias from a user'),
	'identity.get': read('Read the aliases stored for a user'),
	'messages.eligible': read('Count in-app messages a subscription can show'),
	'devices.get': read('Read one device without its push token'),
	'devices.list': read('List devices without their push tokens'),
	'devices.update': write('Update language, tags, or subscription state'),
	'devices.delete': destructive('Delete a device record'),
	'subscriptions.update': write('Enable or disable a subscription'),
	'apps.get': read('Read an app name and player count'),
	'segments.list': read('List segment ids and names'),
	'activities.start': destructive('Start an iOS Live Activity'),
} as const satisfies RequiredPluginEndpointMeta<
	typeof onesignalEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;
const onesignalManagedPricingCache = createManagedPricingCredentialCache();

export type BaseOnesignalPlugin<T extends OnesignalPluginOptions> =
	CorsairPlugin<
		'onesignal',
		typeof OnesignalSchema,
		typeof onesignalEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof onesignalAuthConfig
	>;

export type InternalOnesignalPlugin =
	BaseOnesignalPlugin<OnesignalPluginOptions>;
export type ExternalOnesignalPlugin<T extends OnesignalPluginOptions> =
	BaseOnesignalPlugin<T>;

export function onesignal<const T extends OnesignalPluginOptions>(
	incomingOptions: OnesignalPluginOptions & T = {} as OnesignalPluginOptions &
		T,
): ExternalOnesignalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"onesignal: `key` can't be used with authType 'managed_pricing', which runs on Corsair's OneSignal key. Drop `key`, or use authType 'api_key' to call OneSignal with your own key.",
		);
	}
	return {
		id: 'onesignal',
		authConfig: onesignalAuthConfig,
		schema: OnesignalSchema,
		options,
		hooks: options.hooks,
		endpoints: onesignalEndpointsNested,
		webhooks: {},
		endpointMeta: onesignalEndpointMeta,
		endpointSchemas: onesignalEndpointSchemas,
		errorHandlers: (() => {
			const { DEFAULT: builtInDefault, ...specific } = errorHandlers;
			const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
			return {
				...specific,
				...caller,
				DEFAULT: callerDefault ?? builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: OnesignalKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// The inline key belongs to the default tenant; a named tenant uses its own stored key.
			if ((ctx.tenantId ?? 'default') === 'default' && options.key?.trim())
				return options.key;
			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'onesignal',
					cache: onesignalManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}
			const stored = await tryGetStoredKey(ctx.keys?.get_api_key);
			if (stored) return stored;
			throw new AuthMissingError('onesignal', 'api_key');
		},
	} satisfies InternalOnesignalPlugin;
}
