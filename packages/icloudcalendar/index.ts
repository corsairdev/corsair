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
import { ICloudCalendarSchema } from './schema';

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
const iCloudCalendarEndpoints = Object.fromEntries(
	Object.entries(operations).map(([group, members]) => [
		group,
		Object.fromEntries(
			Object.entries(members).map(([name, { endpoint }]) => [name, endpoint]),
		),
	]),
) as Endpoints;

export const iCloudCalendarEndpointSchemas = Object.fromEntries(
	pairs.map(({ group, name, spec }) => [
		`${group}.${name}`,
		{ input: spec.input, output: spec.output },
	]),
) as RequiredPluginEndpointSchemas<Endpoints>;

const iCloudCalendarEndpointMeta = Object.fromEntries(
	pairs.map(({ group, name, spec }) => [
		`${group}.${name}`,
		{ riskLevel: spec.riskLevel, description: spec.description },
	]),
) as RequiredPluginEndpointMeta<Endpoints>;

export const iCloudCalendarAuthConfig = {
	api_key: { account: ['apple_id'] },
} as const satisfies PluginAuthConfig;

export type ICloudCalendarPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** An app-specific password, for a single-tenant setup. */
	key?: string;
	/** The email or phone number that Apple Account signs in with. */
	appleId?: string;
	hooks?: ICloudCalendarPlugin<ICloudCalendarPluginOptions>['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<Endpoints>;
};

export type ICloudCalendarContext = CorsairPluginContext<
	typeof ICloudCalendarSchema,
	ICloudCalendarPluginOptions,
	undefined,
	typeof iCloudCalendarAuthConfig
>;

export type ICloudCalendarBoundEndpoints = BindEndpoints<Endpoints>;

export type ICloudCalendarPlugin<T extends ICloudCalendarPluginOptions> =
	CorsairPlugin<
		'icloudcalendar',
		typeof ICloudCalendarSchema,
		Endpoints,
		{},
		T,
		'api_key',
		typeof iCloudCalendarAuthConfig
	>;

export function icloudcalendar<const T extends ICloudCalendarPluginOptions>(
	// T is chosen by the caller, so the empty default needs this assertion.
	incoming: ICloudCalendarPluginOptions &
		T = {} as ICloudCalendarPluginOptions & T,
): ICloudCalendarPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? ('api_key' as const),
	};
	return {
		id: 'icloudcalendar',
		authConfig: iCloudCalendarAuthConfig,
		schema: ICloudCalendarSchema,
		options,
		hooks: options.hooks,
		endpoints: iCloudCalendarEndpoints,
		webhooks: {},
		endpointMeta:
			iCloudCalendarEndpointMeta satisfies RequiredPluginEndpointMeta<Endpoints>,
		endpointSchemas: iCloudCalendarEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (
			ctx: KeyBuilderContext<
				ICloudCalendarPluginOptions,
				typeof iCloudCalendarAuthConfig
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
			if (!appleId) throw new AuthMissingError('icloudcalendar', 'apple_id');
			// Anything but plain text would be printed whole by the error a bad header throws.
			if (!password || /[^!-~]/.test(password))
				throw new AuthMissingError('icloudcalendar', 'api_key');
			return `Basic ${Buffer.from(`${appleId}:${password}`).toString('base64')}`;
		},
	};
}

export { ICloudCalendarError } from './dav';
export {
	iCloudCalendarEndpointInputSchemas,
	iCloudCalendarEndpointOutputSchemas,
} from './endpoints/types';
export type { Attendee, CalendarEvent, EventFields } from './ics';
