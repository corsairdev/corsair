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
import type { BrowserUseRegion } from './client';
import { tryGetStoredKey } from './client';
import {
	browsersCreate,
	browsersDownloadFile,
	browsersGet,
	browsersList,
	browsersListDownloads,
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
	runsList,
	runsListAttachments,
	runsListEvents,
	sessionsCancelQueuedMessage,
	sessionsCreateShare,
	sessionsDelete,
	sessionsGet,
	sessionsGetCost,
	sessionsGetCostCap,
	sessionsGetQueuedMessage,
	sessionsGetShare,
	sessionsList,
	sessionsListQueue,
	sessionsQueueMessage,
	sessionsUpdate,
	sessionsUpdateCostCap,
	sessionsUpdateShare,
	workspacesCreate,
	workspacesDelete,
	workspacesDeleteFile,
	workspacesDownloadFile,
	workspacesGet,
	workspacesGetSize,
	workspacesListFiles,
	workspacesUpdate,
	workspacesUploadFile,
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
	/** Region of `key`: `us` (default) or `eu`. A stored key uses the region saved with it. */
	region?: BrowserUseRegion;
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
		// Optional: a key saved without a region is a US key.
		account: ['region'] as const, // as is necessary: this must stay a literal. A wider type is not practical.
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
	browsersListDownloads: BrowserUseEndpoint<'browsersListDownloads'>;
	browsersDownloadFile: BrowserUseEndpoint<'browsersDownloadFile'>;
	runsList: BrowserUseEndpoint<'runsList'>;
	runsListEvents: BrowserUseEndpoint<'runsListEvents'>;
	runsListAttachments: BrowserUseEndpoint<'runsListAttachments'>;
	sessionsList: BrowserUseEndpoint<'sessionsList'>;
	sessionsGet: BrowserUseEndpoint<'sessionsGet'>;
	sessionsUpdate: BrowserUseEndpoint<'sessionsUpdate'>;
	sessionsDelete: BrowserUseEndpoint<'sessionsDelete'>;
	sessionsGetCost: BrowserUseEndpoint<'sessionsGetCost'>;
	sessionsGetCostCap: BrowserUseEndpoint<'sessionsGetCostCap'>;
	sessionsUpdateCostCap: BrowserUseEndpoint<'sessionsUpdateCostCap'>;
	sessionsQueueMessage: BrowserUseEndpoint<'sessionsQueueMessage'>;
	sessionsListQueue: BrowserUseEndpoint<'sessionsListQueue'>;
	sessionsGetQueuedMessage: BrowserUseEndpoint<'sessionsGetQueuedMessage'>;
	sessionsCancelQueuedMessage: BrowserUseEndpoint<'sessionsCancelQueuedMessage'>;
	sessionsGetShare: BrowserUseEndpoint<'sessionsGetShare'>;
	sessionsCreateShare: BrowserUseEndpoint<'sessionsCreateShare'>;
	sessionsUpdateShare: BrowserUseEndpoint<'sessionsUpdateShare'>;
	workspacesCreate: BrowserUseEndpoint<'workspacesCreate'>;
	workspacesGet: BrowserUseEndpoint<'workspacesGet'>;
	workspacesUpdate: BrowserUseEndpoint<'workspacesUpdate'>;
	workspacesDelete: BrowserUseEndpoint<'workspacesDelete'>;
	workspacesGetSize: BrowserUseEndpoint<'workspacesGetSize'>;
	workspacesListFiles: BrowserUseEndpoint<'workspacesListFiles'>;
	workspacesUploadFile: BrowserUseEndpoint<'workspacesUploadFile'>;
	workspacesDownloadFile: BrowserUseEndpoint<'workspacesDownloadFile'>;
	workspacesDeleteFile: BrowserUseEndpoint<'workspacesDeleteFile'>;
};

const browserUseEndpointsNested = {
	browsers: {
		create: browsersCreate,
		get: browsersGet,
		list: browsersList,
		stop: browsersStop,
		listDownloads: browsersListDownloads,
		downloadFile: browsersDownloadFile,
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
		list: runsList,
		listEvents: runsListEvents,
		listAttachments: runsListAttachments,
	},
	sessions: {
		list: sessionsList,
		get: sessionsGet,
		update: sessionsUpdate,
		delete: sessionsDelete,
		getCost: sessionsGetCost,
		getCostCap: sessionsGetCostCap,
		updateCostCap: sessionsUpdateCostCap,
		queueMessage: sessionsQueueMessage,
		listQueue: sessionsListQueue,
		getQueuedMessage: sessionsGetQueuedMessage,
		cancelQueuedMessage: sessionsCancelQueuedMessage,
		getShare: sessionsGetShare,
		createShare: sessionsCreateShare,
		updateShare: sessionsUpdateShare,
	},
	workspaces: {
		create: workspacesCreate,
		get: workspacesGet,
		update: workspacesUpdate,
		delete: workspacesDelete,
		getSize: workspacesGetSize,
		listFiles: workspacesListFiles,
		uploadFile: workspacesUploadFile,
		downloadFile: workspacesDownloadFile,
		deleteFile: workspacesDeleteFile,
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
	'browsers.listDownloads': {
		input: BrowserUseEndpointInputSchemas.browsersListDownloads,
		output: BrowserUseEndpointOutputSchemas.browsersListDownloads,
	},
	'browsers.downloadFile': {
		input: BrowserUseEndpointInputSchemas.browsersDownloadFile,
		output: BrowserUseEndpointOutputSchemas.browsersDownloadFile,
	},
	'runs.list': {
		input: BrowserUseEndpointInputSchemas.runsList,
		output: BrowserUseEndpointOutputSchemas.runsList,
	},
	'runs.listEvents': {
		input: BrowserUseEndpointInputSchemas.runsListEvents,
		output: BrowserUseEndpointOutputSchemas.runsListEvents,
	},
	'runs.listAttachments': {
		input: BrowserUseEndpointInputSchemas.runsListAttachments,
		output: BrowserUseEndpointOutputSchemas.runsListAttachments,
	},
	'sessions.list': {
		input: BrowserUseEndpointInputSchemas.sessionsList,
		output: BrowserUseEndpointOutputSchemas.sessionsList,
	},
	'sessions.get': {
		input: BrowserUseEndpointInputSchemas.sessionsGet,
		output: BrowserUseEndpointOutputSchemas.sessionsGet,
	},
	'sessions.update': {
		input: BrowserUseEndpointInputSchemas.sessionsUpdate,
		output: BrowserUseEndpointOutputSchemas.sessionsUpdate,
	},
	'sessions.delete': {
		input: BrowserUseEndpointInputSchemas.sessionsDelete,
		output: BrowserUseEndpointOutputSchemas.sessionsDelete,
	},
	'sessions.getCost': {
		input: BrowserUseEndpointInputSchemas.sessionsGetCost,
		output: BrowserUseEndpointOutputSchemas.sessionsGetCost,
	},
	'sessions.getCostCap': {
		input: BrowserUseEndpointInputSchemas.sessionsGetCostCap,
		output: BrowserUseEndpointOutputSchemas.sessionsGetCostCap,
	},
	'sessions.updateCostCap': {
		input: BrowserUseEndpointInputSchemas.sessionsUpdateCostCap,
		output: BrowserUseEndpointOutputSchemas.sessionsUpdateCostCap,
	},
	'sessions.queueMessage': {
		input: BrowserUseEndpointInputSchemas.sessionsQueueMessage,
		output: BrowserUseEndpointOutputSchemas.sessionsQueueMessage,
	},
	'sessions.listQueue': {
		input: BrowserUseEndpointInputSchemas.sessionsListQueue,
		output: BrowserUseEndpointOutputSchemas.sessionsListQueue,
	},
	'sessions.getQueuedMessage': {
		input: BrowserUseEndpointInputSchemas.sessionsGetQueuedMessage,
		output: BrowserUseEndpointOutputSchemas.sessionsGetQueuedMessage,
	},
	'sessions.cancelQueuedMessage': {
		input: BrowserUseEndpointInputSchemas.sessionsCancelQueuedMessage,
		output: BrowserUseEndpointOutputSchemas.sessionsCancelQueuedMessage,
	},
	'sessions.getShare': {
		input: BrowserUseEndpointInputSchemas.sessionsGetShare,
		output: BrowserUseEndpointOutputSchemas.sessionsGetShare,
	},
	'sessions.createShare': {
		input: BrowserUseEndpointInputSchemas.sessionsCreateShare,
		output: BrowserUseEndpointOutputSchemas.sessionsCreateShare,
	},
	'sessions.updateShare': {
		input: BrowserUseEndpointInputSchemas.sessionsUpdateShare,
		output: BrowserUseEndpointOutputSchemas.sessionsUpdateShare,
	},
	'workspaces.create': {
		input: BrowserUseEndpointInputSchemas.workspacesCreate,
		output: BrowserUseEndpointOutputSchemas.workspacesCreate,
	},
	'workspaces.get': {
		input: BrowserUseEndpointInputSchemas.workspacesGet,
		output: BrowserUseEndpointOutputSchemas.workspacesGet,
	},
	'workspaces.update': {
		input: BrowserUseEndpointInputSchemas.workspacesUpdate,
		output: BrowserUseEndpointOutputSchemas.workspacesUpdate,
	},
	'workspaces.delete': {
		input: BrowserUseEndpointInputSchemas.workspacesDelete,
		output: BrowserUseEndpointOutputSchemas.workspacesDelete,
	},
	'workspaces.getSize': {
		input: BrowserUseEndpointInputSchemas.workspacesGetSize,
		output: BrowserUseEndpointOutputSchemas.workspacesGetSize,
	},
	'workspaces.listFiles': {
		input: BrowserUseEndpointInputSchemas.workspacesListFiles,
		output: BrowserUseEndpointOutputSchemas.workspacesListFiles,
	},
	'workspaces.uploadFile': {
		input: BrowserUseEndpointInputSchemas.workspacesUploadFile,
		output: BrowserUseEndpointOutputSchemas.workspacesUploadFile,
	},
	'workspaces.downloadFile': {
		input: BrowserUseEndpointInputSchemas.workspacesDownloadFile,
		output: BrowserUseEndpointOutputSchemas.workspacesDownloadFile,
	},
	'workspaces.deleteFile': {
		input: BrowserUseEndpointInputSchemas.workspacesDeleteFile,
		output: BrowserUseEndpointOutputSchemas.workspacesDeleteFile,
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
	'browsers.listDownloads': {
		riskLevel: 'read',
		description:
			'GET /browsers/{id}/downloads — files a browser downloaded, with links on request. For an agent run, find its browser with browsers.list({ agentSessionId })',
	},
	'browsers.downloadFile': {
		riskLevel: 'read',
		description: 'Get one file a browser downloaded, up to 50 MB',
	},
	'runs.list': {
		riskLevel: 'read',
		description:
			'GET /runs — history of past agent runs with task, result and cost, newest first, all or of one session',
	},
	'runs.listEvents': {
		riskLevel: 'read',
		description:
			'GET /runs/{id}/events — what the agent did step by step, to follow or debug a run; browser.ready holds the live view link',
	},
	'runs.listAttachments': {
		riskLevel: 'read',
		description:
			'GET /runs/{id}/attachments — input files given to a run; files the agent made are in workspaces.listFiles',
	},
	'sessions.list': {
		riskLevel: 'read',
		description:
			'GET /sessions — agent conversations, newest first, each with its latest run',
	},
	'sessions.get': {
		riskLevel: 'read',
		description:
			'GET /sessions/{sessionId} — status of a conversation and its latest run; poll it to see if it is busy',
	},
	'sessions.update': {
		riskLevel: 'write',
		description: 'PATCH /sessions/{sessionId} — rename a session',
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETE /sessions/{sessionId} — delete a session; cancels its active run and queued messages',
	},
	'sessions.getCost': {
		riskLevel: 'read',
		description:
			'GET /sessions/{sessionId}/cost — full cost of a session: model, search, browser time and proxy',
	},
	'sessions.getCostCap': {
		riskLevel: 'read',
		description:
			'GET /sessions/{sessionId}/cost-cap — budget of a session and what it has spent of it',
	},
	'sessions.updateCostCap': {
		riskLevel: 'write',
		description:
			'PATCH /sessions/{sessionId}/cost-cap — set the total budget of a session in USD',
	},
	'sessions.queueMessage': {
		riskLevel: 'write',
		description:
			'POST /sessions/{sessionId}/queue — send a follow-up instruction to a session, after the active run or now with interrupt; starts a paid run',
	},
	'sessions.listQueue': {
		riskLevel: 'read',
		description:
			'GET /sessions/{sessionId}/queue — follow-up messages that wait or were just delivered',
	},
	'sessions.getQueuedMessage': {
		riskLevel: 'read',
		description:
			'GET /sessions/{sessionId}/queue/{messageId} — one queued message; runId is set once it starts',
	},
	'sessions.cancelQueuedMessage': {
		riskLevel: 'write',
		description:
			'DELETE /sessions/{sessionId}/queue/{messageId} — cancel a queued message that has not started',
	},
	'sessions.getShare': {
		riskLevel: 'read',
		description:
			'GET /sessions/{sessionId}/share — the public link of a session, or null when it was never shared',
	},
	'sessions.createShare': {
		riskLevel: 'write',
		description:
			'POST /sessions/{sessionId}/share — turn on a public link; anyone with it sees the tasks, results, files and recording',
	},
	'sessions.updateShare': {
		riskLevel: 'write',
		description:
			'PUT /sessions/{sessionId}/share — turn the public link of a session off or on',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'POST /workspaces — create a file workspace, to give an agent files before its first run',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'GET /workspaces/{id} — name and state of a workspace',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'PATCH /workspaces/{id} — rename a workspace',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETE /workspaces/{id} — archive a workspace and its files; no call brings it back',
	},
	'workspaces.getSize': {
		riskLevel: 'read',
		description: 'GET /workspaces/{id}/size — storage used and allowed',
	},
	'workspaces.listFiles': {
		riskLevel: 'read',
		description:
			'GET /workspaces/{id}/files — files the agent made or was given',
	},
	'workspaces.uploadFile': {
		riskLevel: 'write',
		description:
			'Give the agent a file, up to 50 MB; use the workspace as workspaceId in runs.create',
	},
	'workspaces.downloadFile': {
		riskLevel: 'read',
		description:
			'Get one file from a workspace, such as a report the agent made, up to 50 MB',
	},
	'workspaces.deleteFile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETE /workspaces/{id}/files — permanently delete one file from a workspace',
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
