import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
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
import {
	browsersCreate,
	browsersGet,
	browsersList,
	browsersStop,
	profilesCreate,
	profilesDelete,
	profilesGet,
	profilesList,
	profilesUpdate,
	runsCancel,
	runsCreate,
	runsGet,
	runsGetStatus,
} from './endpoints';
import type {
	BrowserUseEndpointInputs,
	BrowserUseEndpointOutputs,
} from './endpoints/types';
import {
	BrowserUseEndpointInputSchemas,
	BrowserUseEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { BrowserUseSchema } from './schema';

export type BrowserUsePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalBrowserUsePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof browserUseEndpointsNested>;
};

/**
 * Browser Use Cloud authenticates with a project API key (`bu_...`)
 * sent as `X-Browser-Use-API-Key`.
 *
 * @see https://docs.browser-use.com/cloud/api-v4-overview
 */
export const browserUseAuthConfig = {
	api_key: {
		// The project key is the only credential. An extra account field
		// would leave a saved key looking incomplete.
		account: [] as const, // as is necessary: this must stay a literal. A wider type is not practical.
	},
} as const satisfies PluginAuthConfig; // as is necessary: this must stay a literal. A wider type is not practical.

export type BrowserUseContext = CorsairPluginContext<
	typeof BrowserUseSchema,
	BrowserUsePluginOptions,
	undefined,
	typeof browserUseAuthConfig
>;

export type BrowserUseKeyBuilderContext = KeyBuilderContext<
	BrowserUsePluginOptions,
	typeof browserUseAuthConfig
>;

export type BrowserUseBoundEndpoints = BindEndpoints<
	typeof browserUseEndpointsNested
>;

type BrowserUseEndpoint<K extends keyof BrowserUseEndpointOutputs> =
	CorsairEndpoint<
		BrowserUseContext,
		BrowserUseEndpointInputs[K],
		BrowserUseEndpointOutputs[K]
	>;

export type BrowserUseEndpoints = {
	browsersCreate: BrowserUseEndpoint<'browsersCreate'>;
	browsersGet: BrowserUseEndpoint<'browsersGet'>;
	browsersList: BrowserUseEndpoint<'browsersList'>;
	browsersStop: BrowserUseEndpoint<'browsersStop'>;
	profilesCreate: BrowserUseEndpoint<'profilesCreate'>;
	profilesGet: BrowserUseEndpoint<'profilesGet'>;
	profilesList: BrowserUseEndpoint<'profilesList'>;
	profilesUpdate: BrowserUseEndpoint<'profilesUpdate'>;
	profilesDelete: BrowserUseEndpoint<'profilesDelete'>;
	runsCreate: BrowserUseEndpoint<'runsCreate'>;
	runsGet: BrowserUseEndpoint<'runsGet'>;
	runsGetStatus: BrowserUseEndpoint<'runsGetStatus'>;
	runsCancel: BrowserUseEndpoint<'runsCancel'>;
};

const browserUseEndpointsNested = {
	browsers: {
		create: browsersCreate,
		get: browsersGet,
		list: browsersList,
		stop: browsersStop,
	},
	profiles: {
		create: profilesCreate,
		get: profilesGet,
		list: profilesList,
		update: profilesUpdate,
		delete: profilesDelete,
	},
	runs: {
		create: runsCreate,
		get: runsGet,
		getStatus: runsGetStatus,
		cancel: runsCancel,
	},
} as const; // as is necessary: this must stay a literal. A wider type is not practical.

export const browserUseEndpointSchemas = {
	'browsers.create': {
		input: BrowserUseEndpointInputSchemas.browsersCreate,
		output: BrowserUseEndpointOutputSchemas.browsersCreate,
	},
	'browsers.get': {
		input: BrowserUseEndpointInputSchemas.browsersGet,
		output: BrowserUseEndpointOutputSchemas.browsersGet,
	},
	'browsers.list': {
		input: BrowserUseEndpointInputSchemas.browsersList,
		output: BrowserUseEndpointOutputSchemas.browsersList,
	},
	'browsers.stop': {
		input: BrowserUseEndpointInputSchemas.browsersStop,
		output: BrowserUseEndpointOutputSchemas.browsersStop,
	},
	'profiles.create': {
		input: BrowserUseEndpointInputSchemas.profilesCreate,
		output: BrowserUseEndpointOutputSchemas.profilesCreate,
	},
	'profiles.get': {
		input: BrowserUseEndpointInputSchemas.profilesGet,
		output: BrowserUseEndpointOutputSchemas.profilesGet,
	},
	'profiles.list': {
		input: BrowserUseEndpointInputSchemas.profilesList,
		output: BrowserUseEndpointOutputSchemas.profilesList,
	},
	'profiles.update': {
		input: BrowserUseEndpointInputSchemas.profilesUpdate,
		output: BrowserUseEndpointOutputSchemas.profilesUpdate,
	},
	'profiles.delete': {
		input: BrowserUseEndpointInputSchemas.profilesDelete,
		output: BrowserUseEndpointOutputSchemas.profilesDelete,
	},
	'runs.create': {
		input: BrowserUseEndpointInputSchemas.runsCreate,
		output: BrowserUseEndpointOutputSchemas.runsCreate,
	},
	'runs.get': {
		input: BrowserUseEndpointInputSchemas.runsGet,
		output: BrowserUseEndpointOutputSchemas.runsGet,
	},
	'runs.getStatus': {
		input: BrowserUseEndpointInputSchemas.runsGetStatus,
		output: BrowserUseEndpointOutputSchemas.runsGetStatus,
	},
	'runs.cancel': {
		input: BrowserUseEndpointInputSchemas.runsCancel,
		output: BrowserUseEndpointOutputSchemas.runsCancel,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	// as is necessary: this must stay a literal. A wider type is not practical.
	typeof browserUseEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const; // as is necessary: this must stay a literal. A wider type is not practical.

const browserUseEndpointMeta = {
	'browsers.create': {
		riskLevel: 'write',
		description:
			'POST /browsers — start a cloud browser you drive yourself; returns cdpUrl for Playwright/Puppeteer and a liveUrl. An agent run cannot attach to it: set profileId, log in, then browsers.stop to save the login for runs.create',
	},
	'browsers.get': {
		riskLevel: 'read',
		description: 'GET /browsers/{id} — browser status, URLs, cost, recording',
	},
	'browsers.list': {
		riskLevel: 'read',
		description: 'GET /browsers — paginated browsers, filter by active/stopped',
	},
	'browsers.stop': {
		riskLevel: 'write',
		description: 'PATCH /browsers/{id} — stop a browser and refund unused time',
	},
	'profiles.create': {
		riskLevel: 'write',
		description:
			'POST /profiles — create a profile that keeps logins (cookies, localStorage) between browsers and agent runs',
	},
	'profiles.get': {
		riskLevel: 'read',
		description:
			'GET /profiles/{id} — one profile, with the sites it has cookies for',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'GET /profiles — paginated saved login profiles, search by name or userId',
	},
	'profiles.update': {
		riskLevel: 'write',
		description: 'PATCH /profiles/{id} — change a profile name or userId',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETE /profiles/{id} — permanently delete a profile and the logins saved in it',
	},
	'runs.create': {
		riskLevel: 'write',
		description:
			'POST /runs — start a browser agent run for a natural-language task, in its own browser. For a manual login first: run with keepAlive, a person logs in at the liveUrl from browsers.list({ agentSessionId }), then run again with that sessionId; or pass a logged-in profile in browserSettings.profileId',
	},
	'runs.get': {
		riskLevel: 'read',
		description:
			'GET /runs/{id} — full run once status is terminal: result, tokens, cost',
	},
	'runs.getStatus': {
		riskLevel: 'read',
		description:
			'GET /runs/{id}/status — cheap poll until completed, failed, or cancelled',
	},
	'runs.cancel': {
		riskLevel: 'write',
		description: 'POST /runs/{id}/cancel — cancel an in-flight run',
	},
} as const satisfies RequiredPluginEndpointMeta<
	// as is necessary: this must stay a literal. A wider type is not practical.
	typeof browserUseEndpointsNested
>;

export type BaseBrowserUsePlugin<T extends BrowserUsePluginOptions> =
	CorsairPlugin<
		'browseruse',
		typeof BrowserUseSchema,
		typeof browserUseEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType,
		typeof browserUseAuthConfig
	>;

export type InternalBrowserUsePlugin =
	BaseBrowserUsePlugin<BrowserUsePluginOptions>;

export type ExternalBrowserUsePlugin<T extends BrowserUsePluginOptions> =
	BaseBrowserUsePlugin<T>;

function mergeErrorHandlers(
	builtin: CorsairErrorHandler,
	user: CorsairErrorHandler | undefined,
): CorsairErrorHandler {
	// DEFAULT matches every error. It stays last so a caller handler can run.
	const { DEFAULT: builtinDefault, ...builtinRest } = builtin;
	const { DEFAULT: userDefault, ...userRest } = user ?? {};
	const fallback = userDefault ?? builtinDefault;
	return fallback
		? { ...builtinRest, ...userRest, DEFAULT: fallback }
		: { ...builtinRest, ...userRest };
}

export function browseruse<const T extends BrowserUsePluginOptions>(
	// as is necessary: the factory default is an empty object, which is not the caller's options type T. A stricter default is not practical.
	incomingOptions: BrowserUsePluginOptions & T = {} as BrowserUsePluginOptions &
		T,
): ExternalBrowserUsePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'browseruse',
		authConfig: browserUseAuthConfig,
		schema: BrowserUseSchema,
		options,
		hooks: options.hooks,
		endpoints: browserUseEndpointsNested,
		webhooks: {},
		endpointMeta: browserUseEndpointMeta,
		endpointSchemas: browserUseEndpointSchemas,
		webhookSchemas: {},
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: BrowserUseKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await tryGetStoredKey(() => ctx.keys.get_api_key());
				if (!res) {
					throw new AuthMissingError('browseruse', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('browseruse', 'api_key');
		},
	} satisfies InternalBrowserUsePlugin;
}

export {
	BROWSER_USE_API_BASE,
	BrowserUseAPIError,
	BrowserUseRateLimitError,
} from './client';
export type {
	BrowserUseEndpointInputs,
	BrowserUseEndpointOutputs,
} from './endpoints/types';
