import type {
	AuthTypes,
	BindEndpoints,
	CorsairErrorHandler,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { MISSING_KEY_MESSAGE } from './client';
import type { ThejobsapiContext } from './context';
import { Jobs, Stats } from './endpoints';
import {
	JobsGetInputSchema,
	JobsGetResponseSchema,
	JobsSearchInputSchema,
	JobsSearchResponseSchema,
	StatsGetInputSchema,
	StatsGetResponseSchema,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ThejobsapiSchema } from './schema';

export type { ThejobsapiContext };

export type ThejobsapiPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalThejobsapiPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof thejobsapiEndpointsNested>;
};

export type ThejobsapiKeyBuilderContext =
	KeyBuilderContext<ThejobsapiPluginOptions>;

const thejobsapiEndpointsNested = {
	jobs: Jobs,
	stats: Stats,
} as const;

const thejobsapiWebhooksNested = {} as const;

export type ThejobsapiBoundEndpoints = BindEndpoints<
	typeof thejobsapiEndpointsNested
>;

export const thejobsapiEndpointSchemas = {
	'jobs.search': {
		input: JobsSearchInputSchema,
		output: JobsSearchResponseSchema,
	},
	'jobs.get': {
		input: JobsGetInputSchema,
		output: JobsGetResponseSchema,
	},
	'stats.get': {
		input: StatsGetInputSchema,
		output: StatsGetResponseSchema,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof thejobsapiEndpointsNested
>;

const thejobsapiEndpointMeta = {
	'jobs.search': {
		// Metered (one request, plus one job per record returned, against the
		// plan's allowance), but it only returns data, so it stays `read`.
		riskLevel: 'read',
		description:
			'Search active jobs in one country (US, CA, GB, AU or DE), newest first, by title, keywords, place, source, job type, pay and remote. Returns one page and a `next_cursor`; a page can be short or empty while the cursor is still set.',
	},
	'jobs.get': {
		// Metered read: one job against the plan's allowance.
		riskLevel: 'read',
		description:
			'Get one job by id with its full description, whatever its status.',
	},
	'stats.get': {
		// Counts as one request and returns no jobs.
		riskLevel: 'read',
		description:
			'Count active jobs per source and per state, province or region for one country.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof thejobsapiEndpointsNested
>;

const defaultAuthType = 'api_key' as const satisfies AuthTypes;

export const thejobsapiAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseThejobsapiPlugin<T extends ThejobsapiPluginOptions> =
	CorsairPlugin<
		'thejobsapi',
		typeof ThejobsapiSchema,
		typeof thejobsapiEndpointsNested,
		typeof thejobsapiWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalThejobsapiPlugin =
	BaseThejobsapiPlugin<ThejobsapiPluginOptions>;

export type ExternalThejobsapiPlugin<T extends ThejobsapiPluginOptions> =
	BaseThejobsapiPlugin<T>;

/**
 * The Jobs API (https://thejobsapi.com): job postings from employer career
 * sites in the United States, Canada, the United Kingdom, Australia and
 * Germany. A paid API with a 14-day free trial.
 */
export function thejobsapi<const T extends ThejobsapiPluginOptions>(
	incomingOptions: ThejobsapiPluginOptions & T = {} as ThejobsapiPluginOptions &
		T,
): ExternalThejobsapiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};

	return {
		id: 'thejobsapi',
		authConfig: thejobsapiAuthConfig,
		schema: ThejobsapiSchema,
		options,
		hooks: options.hooks,
		endpoints: thejobsapiEndpointsNested,
		webhooks: thejobsapiWebhooksNested,
		endpointMeta: thejobsapiEndpointMeta,
		endpointSchemas: thejobsapiEndpointSchemas,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: ThejobsapiKeyBuilderContext, source) => {
			// No webhooks, so only an endpoint call asks for a key.
			if (source !== 'endpoint') return '';

			// The configured key belongs to the default login. Another tenant, or an
			// account named in the call, never borrows it.
			const isDefaultLogin =
				ctx.tenantId === 'default' && !ctx.hasExplicitAccount;
			if (isDefaultLogin && options.key) {
				return options.key;
			}

			if (ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (key) return key;
			}

			// Every operation needs a key.
			throw new AuthMissingError('thejobsapi', 'api_key', MISSING_KEY_MESSAGE);
		},
	} satisfies InternalThejobsapiPlugin;
}

export type {
	Job,
	JobsGetInput,
	JobsGetResponse,
	JobsSearchInput,
	JobsSearchResponse,
	StatsGetInput,
	StatsGetResponse,
	ThejobsapiEndpointInputs,
	ThejobsapiEndpointOutputs,
} from './endpoints';
