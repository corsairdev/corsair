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
import { googlekeepEndpoints } from './endpoints';
import { googlekeepEndpointSchemas } from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GoogleKeepSchema } from './schema';

const auth = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;
const defaultAuthType = 'oauth_2' as const;
const tokenUrl = 'https://oauth2.googleapis.com/token';

export type GoogleKeepPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	hooks?: InternalGoogleKeepPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof googlekeepEndpoints>;
};

export type GoogleKeepContext = CorsairPluginContext<
	typeof GoogleKeepSchema,
	GoogleKeepPluginOptions,
	undefined,
	typeof auth
>;
export type GoogleKeepBoundEndpoints = BindEndpoints<
	typeof googlekeepEndpoints
>;
export type GoogleKeepKeyBuilderContext = KeyBuilderContext<
	GoogleKeepPluginOptions,
	typeof auth
>;
type Plugin<T extends GoogleKeepPluginOptions> = CorsairPlugin<
	'googlekeep',
	typeof GoogleKeepSchema,
	typeof googlekeepEndpoints,
	{},
	T,
	typeof defaultAuthType,
	typeof auth
>;
export type InternalGoogleKeepPlugin = Plugin<GoogleKeepPluginOptions>;
export type ExternalGoogleKeepPlugin<T extends GoogleKeepPluginOptions> =
	Plugin<T>;

const endpointMeta = {
	'notes.list': {
		riskLevel: 'read',
		description:
			'List a page of notes. Pass the returned nextPageToken as pageToken to continue. The filter supports create_time, update_time, trash_time, and trashed.',
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			'Get a note with its text or list, attachments, and permission IDs.',
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			'Create a new text or checklist note. Checklist items support one level of nesting.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete a note by its resource name.',
	},
	'permissions.createMany': {
		riskLevel: 'destructive',
		description:
			'Grant the WRITER role to one or more members. Writers can read, edit, and share the note. If one grant fails, Google applies none of them.',
	},
	'permissions.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove one or more permissions from a note. Google applies the changes together and refuses to remove the owner.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description: 'Get the MIME types Google Keep provides for an attachment.',
	},
	'attachments.download': {
		riskLevel: 'read',
		description: 'Download the attachment in one of its available MIME types.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof googlekeepEndpoints>;

export function googlekeep<const T extends GoogleKeepPluginOptions>(
	incoming: GoogleKeepPluginOptions & T = {} as GoogleKeepPluginOptions & T,
): ExternalGoogleKeepPlugin<T> {
	const options = {
		...incoming,
		authType: incoming.authType ?? defaultAuthType,
	};
	const { DEFAULT: defaultHandler, ...builtInHandlers } = errorHandlers;
	const { DEFAULT: callerDefault, ...callerHandlers } =
		options.errorHandlers ?? {};
	return {
		id: 'googlekeep',
		options,
		authConfig: auth,
		schema: GoogleKeepSchema,
		endpoints: googlekeepEndpoints,
		endpointSchemas: googlekeepEndpointSchemas,
		endpointMeta,
		hooks: options.hooks,
		webhooks: {},
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...builtInHandlers,
			...callerHandlers,
			DEFAULT: callerDefault ?? defaultHandler,
		},
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl,
			scopes: ['https://www.googleapis.com/auth/keep'],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		refreshOnUnauthorized: true,
		keyBuilder: async (ctx: GoogleKeepKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (!ctx.keys) throw new AuthMissingError('googlekeep', ctx.authType);
			if (ctx.authType === 'managed')
				return resolveManagedAccessToken(ctx, 'googlekeep');
			return getOAuthAccessToken(ctx, { plugin: 'googlekeep', tokenUrl });
		},
	} satisfies InternalGoogleKeepPlugin;
}
export { googlekeepEndpointSchemas };
export type {
	GoogleKeepEndpointInputs,
	GoogleKeepEndpointOutputs,
} from './endpoints/types';
export {
	GoogleKeepEndpointInputSchemas,
	GoogleKeepEndpointOutputSchemas,
} from './endpoints/types';
