import type {
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { Issues, Logs, Projects, Releases, Traces } from './endpoints';
import type {
	LogBrewEndpointInputs,
	LogBrewEndpointOutputs,
} from './endpoints/types';
import {
	LogBrewEndpointInputSchemas,
	LogBrewEndpointOutputSchemas,
} from './endpoints/types';
import { mergeErrorHandlers } from './error-handlers';
import { LogBrewSchema } from './schema';

export type LogBrewPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A LogBrew API token with the `projects:read` and `telemetry:read` scopes. */
	key?: string;
	hooks?: InternalLogBrewPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof logBrewEndpointsNested>;
};

export type LogBrewContext = CorsairPluginContext<
	typeof LogBrewSchema,
	LogBrewPluginOptions
>;

export type LogBrewKeyBuilderContext = KeyBuilderContext<LogBrewPluginOptions>;

export type LogBrewBoundEndpoints = BindEndpoints<
	typeof logBrewEndpointsNested
>;

type LogBrewEndpoint<K extends keyof LogBrewEndpointOutputs> = CorsairEndpoint<
	LogBrewContext,
	LogBrewEndpointInputs[K],
	LogBrewEndpointOutputs[K]
>;

export type LogBrewEndpoints = {
	projectsList: LogBrewEndpoint<'projectsList'>;
	issuesList: LogBrewEndpoint<'issuesList'>;
	issuesGet: LogBrewEndpoint<'issuesGet'>;
	issuesListEvents: LogBrewEndpoint<'issuesListEvents'>;
	logsList: LogBrewEndpoint<'logsList'>;
	tracesList: LogBrewEndpoint<'tracesList'>;
	tracesGet: LogBrewEndpoint<'tracesGet'>;
	tracesGetSummary: LogBrewEndpoint<'tracesGetSummary'>;
	releasesList: LogBrewEndpoint<'releasesList'>;
};

const logBrewEndpointsNested = {
	projects: {
		list: Projects.list,
	},
	issues: {
		list: Issues.list,
		get: Issues.get,
		listEvents: Issues.listEvents,
	},
	logs: {
		list: Logs.list,
	},
	traces: {
		list: Traces.list,
		get: Traces.get,
		getSummary: Traces.getSummary,
	},
	releases: {
		list: Releases.list,
	},
} as const;

export const logBrewEndpointSchemas = {
	'projects.list': {
		input: LogBrewEndpointInputSchemas.projectsList,
		output: LogBrewEndpointOutputSchemas.projectsList,
	},
	'issues.list': {
		input: LogBrewEndpointInputSchemas.issuesList,
		output: LogBrewEndpointOutputSchemas.issuesList,
	},
	'issues.get': {
		input: LogBrewEndpointInputSchemas.issuesGet,
		output: LogBrewEndpointOutputSchemas.issuesGet,
	},
	'issues.listEvents': {
		input: LogBrewEndpointInputSchemas.issuesListEvents,
		output: LogBrewEndpointOutputSchemas.issuesListEvents,
	},
	'logs.list': {
		input: LogBrewEndpointInputSchemas.logsList,
		output: LogBrewEndpointOutputSchemas.logsList,
	},
	'traces.list': {
		input: LogBrewEndpointInputSchemas.tracesList,
		output: LogBrewEndpointOutputSchemas.tracesList,
	},
	'traces.get': {
		input: LogBrewEndpointInputSchemas.tracesGet,
		output: LogBrewEndpointOutputSchemas.tracesGet,
	},
	'traces.getSummary': {
		input: LogBrewEndpointInputSchemas.tracesGetSummary,
		output: LogBrewEndpointOutputSchemas.tracesGetSummary,
	},
	'releases.list': {
		input: LogBrewEndpointInputSchemas.releasesList,
		output: LogBrewEndpointOutputSchemas.releasesList,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof logBrewEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

const logBrewEndpointMeta = {
	'projects.list': {
		riskLevel: 'read',
		description:
			'List the projects the token can read, with setup status and the latest release and environment',
	},
	'issues.list': {
		riskLevel: 'read',
		description:
			'List grouped error issues, newest first, filtered by project, status, severity, priority, assignee, release, environment and time',
	},
	'issues.get': {
		riskLevel: 'read',
		description:
			'Read one issue: message, stack trace, attributes, occurrence count, status, priority and assignee',
	},
	'issues.listEvents': {
		riskLevel: 'read',
		description:
			'List the occurrences of one issue, newest first, with exception data and breadcrumbs',
	},
	'logs.list': {
		riskLevel: 'read',
		description:
			'List structured logs, newest first, filtered by severity, message text, trace, service, release, environment and time',
	},
	'traces.list': {
		riskLevel: 'read',
		description:
			'Find traces by project, status, minimum duration, service, release, environment and time',
	},
	'traces.get': {
		riskLevel: 'read',
		description: 'List the spans of one trace in start-time order',
	},
	'traces.getSummary': {
		riskLevel: 'read',
		description:
			'Summarize one trace: root span, error spans, services, duration and the slowest path',
	},
	'releases.list': {
		riskLevel: 'read',
		description:
			'List releases per project, environment and service, with issue, log and span counts and trace error rate',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof logBrewEndpointsNested>;

export type BaseLogBrewPlugin<T extends LogBrewPluginOptions> = CorsairPlugin<
	'logbrew',
	typeof LogBrewSchema,
	typeof logBrewEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalLogBrewPlugin = BaseLogBrewPlugin<LogBrewPluginOptions>;

export type ExternalLogBrewPlugin<T extends LogBrewPluginOptions> =
	BaseLogBrewPlugin<T>;

export function logbrew<const T extends LogBrewPluginOptions>(
	incomingOptions: LogBrewPluginOptions & T = {} as LogBrewPluginOptions & T,
): ExternalLogBrewPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'logbrew',
		schema: LogBrewSchema,
		options: options,
		hooks: options.hooks,
		endpoints: logBrewEndpointsNested,
		webhooks: {},
		endpointMeta: logBrewEndpointMeta,
		endpointSchemas: logBrewEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: mergeErrorHandlers(options.errorHandlers),
		keyBuilder: async (ctx: LogBrewKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('logbrew', ctx.authType ?? 'api_key');
		},
	} satisfies InternalLogBrewPlugin;
}

export { LogBrewAPIError } from './client';

export type {
	IssuesGetInput,
	IssuesGetResponse,
	IssuesListEventsInput,
	IssuesListEventsResponse,
	IssuesListInput,
	IssuesListResponse,
	LogBrewEndpointInputs,
	LogBrewEndpointOutputs,
	LogBrewIssue,
	LogBrewProject,
	LogsListInput,
	LogsListResponse,
	ProjectsListInput,
	ProjectsListResponse,
	ReleasesListInput,
	ReleasesListResponse,
	TracesGetInput,
	TracesGetResponse,
	TracesGetSummaryInput,
	TracesGetSummaryResponse,
	TracesListInput,
	TracesListResponse,
} from './endpoints/types';
