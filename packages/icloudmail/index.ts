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
import { mailAddress, packLogin } from './connection';
import { operations } from './endpoints';
import { errorHandlers } from './error-handlers';
import { ICloudMailSchema } from './schema';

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
const iCloudMailEndpoints = Object.fromEntries(
	Object.entries(operations).map(([group, members]) => [
		group,
		Object.fromEntries(
			Object.entries(members).map(([name, { endpoint }]) => [name, endpoint]),
		),
	]),
) as Endpoints;

export const iCloudMailEndpointSchemas = Object.fromEntries(
	pairs.map(({ group, name, spec }) => [
		`${group}.${name}`,
		{ input: spec.input, output: spec.output },
	]),
) as RequiredPluginEndpointSchemas<Endpoints>;

const iCloudMailEndpointMeta = Object.fromEntries(
	pairs.map(({ group, name, spec }) => [
		`${group}.${name}`,
		{ riskLevel: spec.riskLevel, description: spec.description },
	]),
) as RequiredPluginEndpointMeta<Endpoints>;

export const iCloudMailAuthConfig = {
	api_key: { account: ['email'] },
} as const satisfies PluginAuthConfig;

export type ICloudMailPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An app-specific password, for a single-tenant setup. */
	key?: string;
	/** The iCloud Mail address it opens, such as ana@icloud.com. */
	email?: string;
	hooks?: ICloudMailPlugin<ICloudMailPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<Endpoints>;
};

export type ICloudMailContext = CorsairPluginContext<
	typeof ICloudMailSchema,
	ICloudMailPluginOptions,
	undefined,
	typeof iCloudMailAuthConfig
>;

export type ICloudMailBoundEndpoints = BindEndpoints<Endpoints>;

export type ICloudMailPlugin<T extends ICloudMailPluginOptions> = CorsairPlugin<
	'icloudmail',
	typeof ICloudMailSchema,
	Endpoints,
	{},
	T,
	'api_key',
	typeof iCloudMailAuthConfig
>;

export function icloudmail<const T extends ICloudMailPluginOptions>(
	// T is chosen by the caller, so the empty default needs this assertion.
	incoming: ICloudMailPluginOptions & T = {} as ICloudMailPluginOptions & T,
): ICloudMailPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	return {
		id: 'icloudmail',
		authConfig: iCloudMailAuthConfig,
		schema: ICloudMailSchema,
		options,
		hooks: options.hooks,
		endpoints: iCloudMailEndpoints,
		webhooks: {},
		endpointMeta:
			iCloudMailEndpointMeta satisfies RequiredPluginEndpointMeta<Endpoints>,
		endpointSchemas: iCloudMailEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				ICloudMailPluginOptions,
				typeof iCloudMailAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			// The options' login is the owner's own: never for another tenant or a named account.
			const own = ctx.tenantId === 'default' && ctx.hasExplicitAccount !== true;
			const email = mailAddress(
				(await ctx.keys?.get_email()) || (own ? options.email : undefined),
			);
			const password = (
				(await ctx.keys?.get_api_key()) || (own ? options.key : undefined)
			)?.replace(/\s/g, '');
			if (!email) throw new AuthMissingError('icloudmail', 'email');
			if (!password || /[^!-~]/.test(password))
				throw new AuthMissingError('icloudmail', 'api_key');
			return packLogin({ email, password });
		},
	};
}

export type { OpenConnection } from './connection';
export { ICloudMailError, sendMailThrough } from './connection';
export {
	iCloudMailEndpointInputSchemas,
	iCloudMailEndpointOutputSchemas,
} from './endpoints/types';
