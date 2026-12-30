import type {
	AuthTypes,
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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { Monitor, Tasks, Utility } from './endpoints';
import type {
	CloroEndpointInputs,
	CloroEndpointOutputs,
} from './endpoints/types';
import {
	CloroEndpointInputSchemas,
	CloroEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CloroSchema } from './schema';

export type CloroPluginOptions = {
	/**
	 * `api_key` (the default) calls cloro with your own account's key, and every
	 * operation works. `managed_pricing` runs on Corsair's cloro key, billed in
	 * Corsair credits by the credits cloro charged; operations on the whole
	 * account (its balance and task queue) need your own key.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	key?: string;
	hooks?: InternalCloroPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof cloroEndpointsNested>;
};

export type CloroContext = CorsairPluginContext<
	typeof CloroSchema,
	CloroPluginOptions
>;

export type CloroKeyBuilderContext = KeyBuilderContext<CloroPluginOptions>;

export type CloroBoundEndpoints = BindEndpoints<typeof cloroEndpointsNested>;

type CloroEndpoint<K extends keyof CloroEndpointOutputs> = CorsairEndpoint<
	CloroContext,
	CloroEndpointInputs[K],
	CloroEndpointOutputs[K]
>;

export type CloroEndpoints = {
	monitorChatgpt: CloroEndpoint<'monitorChatgpt'>;
	monitorGemini: CloroEndpoint<'monitorGemini'>;
	monitorGoogleAiMode: CloroEndpoint<'monitorGoogleAiMode'>;
	monitorGoogleSearch: CloroEndpoint<'monitorGoogleSearch'>;
	monitorGoogleNews: CloroEndpoint<'monitorGoogleNews'>;
	monitorGoogleProduct: CloroEndpoint<'monitorGoogleProduct'>;
	monitorBingSearch: CloroEndpoint<'monitorBingSearch'>;
	monitorBingAiMode: CloroEndpoint<'monitorBingAiMode'>;
	monitorMetaAi: CloroEndpoint<'monitorMetaAi'>;
	utilityCountries: CloroEndpoint<'utilityCountries'>;
	utilityStates: CloroEndpoint<'utilityStates'>;
	utilityCredits: CloroEndpoint<'utilityCredits'>;
	utilityResolveGoogleLink: CloroEndpoint<'utilityResolveGoogleLink'>;
	tasksCreate: CloroEndpoint<'tasksCreate'>;
	tasksCreateBatch: CloroEndpoint<'tasksCreateBatch'>;
	tasksGet: CloroEndpoint<'tasksGet'>;
	tasksQueueStatus: CloroEndpoint<'tasksQueueStatus'>;
	tasksClearQueue: CloroEndpoint<'tasksClearQueue'>;
};

const cloroEndpointsNested = {
	monitor: {
		chatgpt: Monitor.chatgpt,
		gemini: Monitor.gemini,
		googleAiMode: Monitor.googleAiMode,
		googleSearch: Monitor.googleSearch,
		googleNews: Monitor.googleNews,
		googleProduct: Monitor.googleProduct,
		bingSearch: Monitor.bingSearch,
		bingAiMode: Monitor.bingAiMode,
		metaAi: Monitor.metaAi,
	},
	utility: {
		countries: Utility.countries,
		states: Utility.states,
		credits: Utility.credits,
		resolveGoogleLink: Utility.resolveGoogleLink,
	},
	tasks: {
		create: Tasks.create,
		createBatch: Tasks.createBatch,
		get: Tasks.get,
		queueStatus: Tasks.queueStatus,
		clearQueue: Tasks.clearQueue,
	},
} as const;

export const cloroEndpointSchemas = {
	'monitor.chatgpt': {
		input: CloroEndpointInputSchemas.monitorChatgpt,
		output: CloroEndpointOutputSchemas.monitorChatgpt,
	},
	'monitor.gemini': {
		input: CloroEndpointInputSchemas.monitorGemini,
		output: CloroEndpointOutputSchemas.monitorGemini,
	},
	'monitor.googleAiMode': {
		input: CloroEndpointInputSchemas.monitorGoogleAiMode,
		output: CloroEndpointOutputSchemas.monitorGoogleAiMode,
	},
	'monitor.googleSearch': {
		input: CloroEndpointInputSchemas.monitorGoogleSearch,
		output: CloroEndpointOutputSchemas.monitorGoogleSearch,
	},
	'monitor.googleNews': {
		input: CloroEndpointInputSchemas.monitorGoogleNews,
		output: CloroEndpointOutputSchemas.monitorGoogleNews,
	},
	'monitor.googleProduct': {
		input: CloroEndpointInputSchemas.monitorGoogleProduct,
		output: CloroEndpointOutputSchemas.monitorGoogleProduct,
	},
	'monitor.bingSearch': {
		input: CloroEndpointInputSchemas.monitorBingSearch,
		output: CloroEndpointOutputSchemas.monitorBingSearch,
	},
	'monitor.bingAiMode': {
		input: CloroEndpointInputSchemas.monitorBingAiMode,
		output: CloroEndpointOutputSchemas.monitorBingAiMode,
	},
	'monitor.metaAi': {
		input: CloroEndpointInputSchemas.monitorMetaAi,
		output: CloroEndpointOutputSchemas.monitorMetaAi,
	},
	'utility.countries': {
		input: CloroEndpointInputSchemas.utilityCountries,
		output: CloroEndpointOutputSchemas.utilityCountries,
	},
	'utility.states': {
		input: CloroEndpointInputSchemas.utilityStates,
		output: CloroEndpointOutputSchemas.utilityStates,
	},
	'utility.credits': {
		input: CloroEndpointInputSchemas.utilityCredits,
		output: CloroEndpointOutputSchemas.utilityCredits,
	},
	'utility.resolveGoogleLink': {
		input: CloroEndpointInputSchemas.utilityResolveGoogleLink,
		output: CloroEndpointOutputSchemas.utilityResolveGoogleLink,
	},
	'tasks.create': {
		input: CloroEndpointInputSchemas.tasksCreate,
		output: CloroEndpointOutputSchemas.tasksCreate,
	},
	'tasks.createBatch': {
		input: CloroEndpointInputSchemas.tasksCreateBatch,
		output: CloroEndpointOutputSchemas.tasksCreateBatch,
	},
	'tasks.get': {
		input: CloroEndpointInputSchemas.tasksGet,
		output: CloroEndpointOutputSchemas.tasksGet,
	},
	'tasks.queueStatus': {
		input: CloroEndpointInputSchemas.tasksQueueStatus,
		output: CloroEndpointOutputSchemas.tasksQueueStatus,
	},
	'tasks.clearQueue': {
		input: CloroEndpointInputSchemas.tasksClearQueue,
		output: CloroEndpointOutputSchemas.tasksClearQueue,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof cloroEndpointsNested>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const cloroManagedPricingCache = createManagedPricingCredentialCache();

// Monitor calls are metered lookups, so they are `read` (PLUGIN_PR_RULES R8).
// Starting a task is a `write`: it leaves a job behind.
const cloroEndpointMeta = {
	'monitor.chatgpt': {
		riskLevel: 'read',
		description:
			'Ask ChatGPT a prompt as a user in a given country and get the structured answer, sources, and shopping cards. Often takes 10-60 seconds; tasks.create runs it in the background',
	},
	'monitor.gemini': {
		riskLevel: 'read',
		description:
			'Ask Google Gemini a prompt in a given country and get the structured answer and sources. Often takes 10-60 seconds; tasks.create runs it in the background',
	},
	'monitor.googleAiMode': {
		riskLevel: 'read',
		description:
			'Ask Google AI Mode a prompt and get the structured answer, sources, places, and products. Often takes 10-60 seconds; tasks.create runs it in the background',
	},
	'monitor.googleSearch': {
		riskLevel: 'read',
		description:
			'Run a Google search (1-10 pages) and get organic results, ads, People Also Ask, and the AI Overview',
	},
	'monitor.googleNews': {
		riskLevel: 'read',
		description: 'Run a Google News search (1-10 pages) and get articles',
	},
	'monitor.googleProduct': {
		riskLevel: 'read',
		description:
			'Get the merchant offers, specifications, reviews and images of a product from a Google Search or AI Mode answer, within 5 minutes of it',
	},
	'monitor.bingSearch': {
		riskLevel: 'read',
		description:
			'Run a Bing search (1-10 pages) and get organic results, ads, local results, and the AI Overview',
	},
	'monitor.bingAiMode': {
		riskLevel: 'read',
		description:
			'Ask Bing AI Mode a prompt in a given country and get the structured answer, sources, places, and ads. Often takes 10-60 seconds; tasks.create runs it in the background',
	},
	'monitor.metaAi': {
		riskLevel: 'read',
		description:
			'Ask Meta AI a prompt in a given country and get the structured answer, sources, search queries, and places. Often takes 10-60 seconds; tasks.create runs it in the background',
	},
	'utility.countries': {
		riskLevel: 'read',
		description: 'List the country codes a monitor engine supports',
	},
	'utility.states': {
		riskLevel: 'read',
		description: 'List the US states supported for state-level targeting',
	},
	'utility.credits': {
		riskLevel: 'read',
		description: 'Get the remaining cloro credit balance and billing cycle',
	},
	'utility.resolveGoogleLink': {
		riskLevel: 'read',
		description:
			'Resolve a Google redirect link (redirectLink) to the page it points to',
	},
	'tasks.create': {
		riskLevel: 'write',
		description:
			'Run one monitor call in the background, at the same price, for answers too slow to wait on; read it with tasks.get',
		job: {
			idPath: 'task.id',
			status: {
				op: 'tasks.get',
				idArg: 'taskId',
				statusPath: 'task.status',
				done: ['COMPLETED'],
				failed: ['FAILED'],
			},
		},
	},
	'tasks.createBatch': {
		riskLevel: 'write',
		description:
			'Queue up to 500 monitor calls at once; each is accepted or refused on its own',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Get where a queued task stands and, once finished, its answer (kept about 24 hours)',
	},
	'tasks.queueStatus': {
		riskLevel: 'read',
		description: 'Count queued and running tasks and the concurrency in use',
	},
	'tasks.clearQueue': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove every queued task of the cloro account; running and finished tasks stay',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof cloroEndpointsNested>;

export type BaseCloroPlugin<T extends CloroPluginOptions> = CorsairPlugin<
	'cloro',
	typeof CloroSchema,
	typeof cloroEndpointsNested,
	{},
	T,
	typeof defaultAuthType
>;

export type InternalCloroPlugin = BaseCloroPlugin<CloroPluginOptions>;

export type ExternalCloroPlugin<T extends CloroPluginOptions> =
	BaseCloroPlugin<T>;

export function cloro<const T extends CloroPluginOptions>(
	incomingOptions: CloroPluginOptions & T = {} as CloroPluginOptions & T,
): ExternalCloroPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"cloro: `key` can't be used with authType 'managed_pricing', which runs on Corsair's cloro key. Drop `key`, or use authType 'api_key' to call cloro with your own key.",
		);
	}
	return {
		id: 'cloro',
		schema: CloroSchema,
		options: options,
		hooks: options.hooks,
		endpoints: cloroEndpointsNested,
		webhooks: {},
		endpointMeta: cloroEndpointMeta,
		endpointSchemas: cloroEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: CloroKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'cloro',
					cache: cloroManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('cloro', 'api_key');
		},
	} satisfies InternalCloroPlugin;
}

export type {
	BingAiModeInput,
	BingAiModeResponse,
	BingSearchInput,
	BingSearchResponse,
	ChatgptInput,
	ChatgptResponse,
	CloroEndpointInputs,
	CloroEndpointOutputs,
	CountriesInput,
	CountriesResponse,
	CreditsInput,
	CreditsResponse,
	GeminiInput,
	GeminiResponse,
	GoogleAiModeInput,
	GoogleAiModeResponse,
	GoogleNewsInput,
	GoogleNewsResponse,
	GoogleProductInput,
	GoogleProductResponse,
	GoogleSearchInput,
	GoogleSearchResponse,
	MetaAiInput,
	MetaAiResponse,
	ResolveGoogleLinkInput,
	ResolveGoogleLinkResponse,
	StatesInput,
	StatesResponse,
	TasksClearQueueInput,
	TasksClearQueueResponse,
	TasksCreateBatchInput,
	TasksCreateBatchResponse,
	TasksCreateInput,
	TasksCreateResponse,
	TasksGetInput,
	TasksGetResponse,
	TasksQueueStatusInput,
	TasksQueueStatusResponse,
} from './endpoints/types';
