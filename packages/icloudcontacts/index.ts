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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { signInName } from './dav';
import { operations } from './endpoints';
import { errorHandlers } from './error-handlers';
import { ICloudContactsSchema } from './schema';

type Operations = typeof operations;
type Endpoints = {
	[G in keyof Operations]: {
		[N in keyof Operations[G]]: Operations[G][N] extends { endpoint: infer E }
			? E
			: never;
	};
};

const pairs = Object.entries(operations).flatMap(([group, members]) =>
	Object.entries(members).map(([name, spec]) => ({ group, name, spec })),
);

// Object.fromEntries forgets which name goes with which operation. Both casts
// below restate what the loop does: one entry per operation, under its own name.
const iCloudContactsEndpoints = Object.fromEntries(
	Object.entries(operations).map(([group, members]) => [
		group,
		Object.fromEntries(
			Object.entries(members).map(([name, { endpoint }]) => [name, endpoint]),
		),
	]),
) as Endpoints;

export const iCloudContactsEndpointSchemas = Object.fromEntries(
	pairs.map(({ group, name, spec }) => [
		`${group}.${name}`,
		{ input: spec.input, output: spec.output },
	]),
) as RequiredPluginEndpointSchemas<Endpoints>;

const iCloudContactsEndpointMeta = Object.fromEntries(
	pairs.map(({ group, name, spec }) => [
		`${group}.${name}`,
		{ riskLevel: spec.riskLevel, description: spec.description },
	]),
) as RequiredPluginEndpointMeta<Endpoints>;

export const iCloudContactsAuthConfig = {
	api_key: { account: ['apple_id'] },
} as const satisfies PluginAuthConfig;

export type ICloudContactsPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An app-specific password, for a single-tenant setup. */
	key?: string;
	/** The email or phone number that Apple Account signs in with. */
	appleId?: string;
	hooks?: ICloudContactsPlugin<ICloudContactsPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<Endpoints>;
};

export type ICloudContactsContext = CorsairPluginContext<
	typeof ICloudContactsSchema,
	ICloudContactsPluginOptions,
	undefined,
	typeof iCloudContactsAuthConfig
>;

export type ICloudContactsBoundEndpoints = BindEndpoints<Endpoints>;

export type ICloudContactsPlugin<T extends ICloudContactsPluginOptions> =
	CorsairPlugin<
		'icloudcontacts',
		typeof ICloudContactsSchema,
		Endpoints,
		{},
		T,
		'api_key',
		typeof iCloudContactsAuthConfig
	>;

export function icloudcontacts<const T extends ICloudContactsPluginOptions>(
	// T is chosen by the caller, so the empty default needs this assertion.
	incoming: ICloudContactsPluginOptions &
		T = {} as ICloudContactsPluginOptions & T,
): ICloudContactsPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	return {
		id: 'icloudcontacts',
		authConfig: iCloudContactsAuthConfig,
		schema: ICloudContactsSchema,
		options,
		hooks: options.hooks,
		endpoints: iCloudContactsEndpoints,
		webhooks: {},
		endpointMeta:
			iCloudContactsEndpointMeta satisfies RequiredPluginEndpointMeta<Endpoints>,
		endpointSchemas: iCloudContactsEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				ICloudContactsPluginOptions,
				typeof iCloudContactsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// The options' login is the owner's own: never for another tenant or a named account.
			const own = ctx.tenantId === 'default' && ctx.hasExplicitAccount !== true;
			const appleId = signInName(
				(await ctx.keys?.get_apple_id()) || (own ? options.appleId : undefined),
			);
			const password = (
				(await ctx.keys?.get_api_key()) || (own ? options.key : undefined)
			)?.replace(/\s/g, '');
			if (!appleId) throw new AuthMissingError('icloudcontacts', 'apple_id');
			// Anything but plain text would be printed whole by the error a bad header throws.
			if (!password || /[^!-~]/.test(password))
				throw new AuthMissingError('icloudcontacts', 'api_key');
			return `Basic ${Buffer.from(`${appleId}:${password}`).toString('base64')}`;
		},
	};
}

export { ICloudContactsError } from './dav';
export {
	iCloudContactsEndpointInputSchemas,
	iCloudContactsEndpointOutputSchemas,
} from './endpoints/types';
export type { Contact, Fields } from './vcard';
