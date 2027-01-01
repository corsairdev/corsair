import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedAccessToken,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import type { OperationSet, WayOf } from 'corsair/mcp-tools';
import { mcpOperations, pickWay } from 'corsair/mcp-tools';
import { Account, Files, Models, Queue, Requests, Usage } from './endpoints';
import type { FalEndpointInputs, FalEndpointOutputs } from './endpoints/types';
import {
	FalEndpointInputSchemas,
	FalEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { falMcpTools } from './mcp/tools';
import { FalSchema } from './schema';
import { RequestWebhooks } from './webhooks';
import { matchFalTenantWebhook } from './webhooks/tenant-matcher';
import type {
	FalWebhookOutputs,
	RequestCompletedEvent,
} from './webhooks/types';
import { isFalWebhook, RequestCompletedEventSchema } from './webhooks/types';

export type FalPluginOptions = {
	/**
	 * `api_key` (the default) runs on your own fal key. `managed_pricing` runs a
	 * set list of models (managed.ts) on Corsair's key, billed in Corsair credits.
	 * `managed` signs in with fal through Corsair Hub; see `falSignIn`.
	 */
	authType?: PickAuth<'api_key' | 'managed' | 'managed_pricing'>;
	/** A fal API key (fal.ai/dashboard/keys). Overrides the stored key. */
	key?: string;
	hooks?: InternalFalPlugin['hooks'] &
		BaseFalPlugin<{ authType: 'managed' }>['hooks'];
	webhookHooks?: InternalFalPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<
		typeof falEndpointsNested & typeof falSignIn.endpoints
	>;
};

export type FalContext = CorsairPluginContext<
	typeof FalSchema,
	FalPluginOptions
>;

export type FalKeyBuilderContext = KeyBuilderContext<FalPluginOptions>;

export type FalBoundEndpoints = BindEndpoints<typeof falEndpointsNested>;

type FalEndpoint<K extends keyof FalEndpointOutputs> = CorsairEndpoint<
	FalContext,
	FalEndpointInputs[K],
	FalEndpointOutputs[K]
>;

export type FalEndpoints = {
	queueSubmit: FalEndpoint<'queueSubmit'>;
	queueStatus: FalEndpoint<'queueStatus'>;
	queueResult: FalEndpoint<'queueResult'>;
	queueCancel: FalEndpoint<'queueCancel'>;
	modelsRun: FalEndpoint<'modelsRun'>;
	modelsSearch: FalEndpoint<'modelsSearch'>;
	modelsPricing: FalEndpoint<'modelsPricing'>;
	modelsEstimateCost: FalEndpoint<'modelsEstimateCost'>;
	requestsList: FalEndpoint<'requestsList'>;
	requestsDeletePayloads: FalEndpoint<'requestsDeletePayloads'>;
	usageGet: FalEndpoint<'usageGet'>;
	usageBillingEvents: FalEndpoint<'usageBillingEvents'>;
	accountBilling: FalEndpoint<'accountBilling'>;
	filesUpload: FalEndpoint<'filesUpload'>;
};

type FalWebhook<K extends keyof FalWebhookOutputs, TEvent> = CorsairWebhook<
	FalContext,
	TEvent,
	FalWebhookOutputs[K]
>;

export type FalWebhooks = {
	requestCompleted: FalWebhook<'requestCompleted', RequestCompletedEvent>;
};

export type FalBoundWebhooks = BindWebhooks<typeof falWebhooksNested>;

const falEndpointsNested = {
	queue: {
		submit: Queue.submit,
		status: Queue.status,
		result: Queue.result,
		cancel: Queue.cancel,
	},
	models: {
		run: Models.run,
		search: Models.search,
		pricing: Models.pricing,
		estimateCost: Models.estimateCost,
	},
	requests: {
		list: Requests.list,
		deletePayloads: Requests.deletePayloads,
	},
	usage: {
		get: Usage.get,
		billingEvents: Usage.billingEvents,
	},
	account: {
		billing: Account.billing,
	},
	files: {
		upload: Files.upload,
	},
} as const;

const falWebhooksNested = {
	requests: {
		completed: RequestWebhooks.completed,
	},
} as const;

export const falEndpointSchemas = {
	'queue.submit': {
		input: FalEndpointInputSchemas.queueSubmit,
		output: FalEndpointOutputSchemas.queueSubmit,
	},
	'queue.status': {
		input: FalEndpointInputSchemas.queueStatus,
		output: FalEndpointOutputSchemas.queueStatus,
	},
	'queue.result': {
		input: FalEndpointInputSchemas.queueResult,
		output: FalEndpointOutputSchemas.queueResult,
	},
	'queue.cancel': {
		input: FalEndpointInputSchemas.queueCancel,
		output: FalEndpointOutputSchemas.queueCancel,
	},
	'models.run': {
		input: FalEndpointInputSchemas.modelsRun,
		output: FalEndpointOutputSchemas.modelsRun,
	},
	'models.search': {
		input: FalEndpointInputSchemas.modelsSearch,
		output: FalEndpointOutputSchemas.modelsSearch,
	},
	'models.pricing': {
		input: FalEndpointInputSchemas.modelsPricing,
		output: FalEndpointOutputSchemas.modelsPricing,
	},
	'models.estimateCost': {
		input: FalEndpointInputSchemas.modelsEstimateCost,
		output: FalEndpointOutputSchemas.modelsEstimateCost,
	},
	'requests.list': {
		input: FalEndpointInputSchemas.requestsList,
		output: FalEndpointOutputSchemas.requestsList,
	},
	'requests.deletePayloads': {
		input: FalEndpointInputSchemas.requestsDeletePayloads,
		output: FalEndpointOutputSchemas.requestsDeletePayloads,
	},
	'usage.get': {
		input: FalEndpointInputSchemas.usageGet,
		output: FalEndpointOutputSchemas.usageGet,
	},
	'usage.billingEvents': {
		input: FalEndpointInputSchemas.usageBillingEvents,
		output: FalEndpointOutputSchemas.usageBillingEvents,
	},
	'account.billing': {
		input: FalEndpointInputSchemas.accountBilling,
		output: FalEndpointOutputSchemas.accountBilling,
	},
	'files.upload': {
		input: FalEndpointInputSchemas.filesUpload,
		output: FalEndpointOutputSchemas.filesUpload,
	},
} as const satisfies RequiredPluginEndpointSchemas<typeof falEndpointsNested>;

const falWebhookSchemas = {
	'requests.completed': {
		description:
			'A queued request finished: status OK with the model output, or ERROR with the error. Signed by fal (Ed25519).',
		payload: RequestCompletedEventSchema,
		response: RequestCompletedEventSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof falWebhooksNested>;

/**
 * A sign-in's token works only on fal's MCP server, not on the REST API the
 * operations above call. Signed in, the plugin has these in their place.
 */
export const falSignIn = mcpOperations(
	{ plugin: 'fal', appName: 'fal', url: 'https://mcp.fal.ai/mcp' },
	falMcpTools,
);

const defaultAuthType: AuthTypes = 'api_key' as const;

const falManagedPricingCache = createManagedPricingCredentialCache();

// A queued request runs on fal after submit returns. Status values are the
// derived `state` (endpoints/types.ts QUEUE_STATES); jobs.test.ts keeps them
// in step. responseUrl is the one id that both reads and cancels it.
const QUEUE_JOB = {
	idPath: 'response_url',
	status: {
		op: 'queue.status',
		idArg: 'responseUrl',
		statusPath: 'state',
		done: ['SUCCEEDED'],
		failed: ['FAILED'],
	},
	cancel: { op: 'queue.cancel', idArg: 'responseUrl' },
} as const;

const falEndpointMeta = {
	'queue.submit': {
		riskLevel: 'write',
		description:
			'Queue a model run (image, video, audio, 3D…) and get a request id back at once; spends fal credits. Follow it with queue.status until state is SUCCEEDED or FAILED, or pass webhookUrl.',
		job: QUEUE_JOB,
	},
	'queue.status': {
		riskLevel: 'read',
		description:
			'Where a queued request stands. Once done it returns state SUCCEEDED with the output, or FAILED with the error.',
	},
	'queue.result': {
		riskLevel: 'read',
		description: 'The output of a completed queued request',
	},
	'queue.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a queued request: removed if still waiting, asked to stop if running',
	},
	'models.run': {
		riskLevel: 'write',
		description:
			'Run a model and wait up to waitSeconds (default 10) for its output; spends fal credits. SUCCEEDED and FAILED are final. IN_QUEUE or IN_PROGRESS is a job to follow with queue.status; video, audio and training usually take longer than the wait.',
		job: QUEUE_JOB,
	},
	'models.search': {
		riskLevel: 'read',
		description:
			"Find fal models by text, category or endpoint id; includeOpenApi returns their input and output fields. On Corsair's key it lists the models that key runs, with what each costs.",
	},
	'models.pricing': {
		riskLevel: 'read',
		description: 'Unit price of fal models (per image, megapixel, second…)',
	},
	'models.estimateCost': {
		riskLevel: 'read',
		description: 'Estimate what a number of calls or output units will cost',
	},
	'requests.list': {
		riskLevel: 'read',
		description:
			'Past requests to given endpoints, with timing and status; optionally their inputs and outputs',
	},
	'requests.deletePayloads': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a request's stored input and output payloads and the files it generated on fal's CDN (files it took as input stay)",
	},
	'usage.get': {
		riskLevel: 'read',
		description: 'Usage and cost by endpoint over a date range',
	},
	'usage.billingEvents': {
		riskLevel: 'read',
		description: 'Billed requests one by one, with their cost',
	},
	'account.billing': {
		riskLevel: 'read',
		description:
			"The account's credit balance (needs a key with billing read access)",
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload a file (file: a public URL, or base64 for a small one; up to 90 MB) to fal storage and get a public URL to pass as a model input. Not needed for a file that has a link or a Corsair fileId (fil_…): pass that in the model input. Needs your own fal key',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof falEndpointsNested>;

export const falAuthConfig = {
	api_key: {
		account: ['user_id'] as const,
	},
	managed: { account: [] as const },
} as const satisfies PluginAuthConfig;

export type BaseFalPlugin<T extends FalPluginOptions> = CorsairPlugin<
	'fal',
	typeof FalSchema,
	WayOf<T, typeof falEndpointsNested, typeof falSignIn.endpoints>,
	WayOf<T, typeof falWebhooksNested, Record<string, never>>,
	T,
	typeof defaultAuthType
>;

export type InternalFalPlugin = BaseFalPlugin<FalPluginOptions>;

export type ExternalFalPlugin<T extends FalPluginOptions> = BaseFalPlugin<T>;

export function fal<const T extends FalPluginOptions>(
	incomingOptions: FalPluginOptions & T = {} as FalPluginOptions & T,
): ExternalFalPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"fal: `key` can't be used with authType 'managed_pricing', which runs on Corsair's fal key. Drop `key`, or use authType 'api_key' to call fal with your own key.",
		);
	}
	const signedIn = options.authType === 'managed';
	const plugin = {
		id: 'fal',
		authConfig: falAuthConfig,
		schema: FalSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		...pickWay(options.authType, {
			appName: 'fal',
			key: {
				endpoints: falEndpointsNested,
				endpointMeta: falEndpointMeta,
				endpointSchemas: falEndpointSchemas,
			},
			signIn: falSignIn,
		}),
		// fal posts a result only to the address `queue.submit` gave it, which a
		// sign-in doesn't have.
		webhooks: signedIn ? {} : falWebhooksNested,
		webhookSchemas: signedIn ? {} : falWebhookSchemas,
		pluginWebhookMatcher: signedIn ? undefined : isFalWebhook,
		pluginTenantWebhookMatcher: signedIn ? undefined : matchFalTenantWebhook,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: FalKeyBuilderContext, source) => {
			// Webhooks are checked against fal's public keys, not a secret.
			if (source === 'webhook') return '';

			if (options.key && options.authType !== 'managed') return options.key;

			if (ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'fal',
					cache: falManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			if (ctx.authType === 'api_key') {
				const key = await ctx.keys.get_api_key();
				if (!key) throw new AuthMissingError('fal', 'api_key');
				return key;
			}
			if (ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'fal');
			}

			throw new AuthMissingError('fal', options.authType);
		},
	} satisfies Omit<
		InternalFalPlugin,
		'endpoints' | 'endpointMeta' | 'webhooks'
	> &
		OperationSet & { webhooks: object };
	// The operations and webhooks depend on the auth type in T, which TypeScript
	// can't work out inside the function.
	return plugin as unknown as ExternalFalPlugin<T>;
}

export type {
	AccountBillingInput,
	AccountBillingResponse,
	FalEndpointInputs,
	FalEndpointOutputs,
	FilesUploadInput,
	FilesUploadResponse,
	ModelsEstimateCostInput,
	ModelsEstimateCostResponse,
	ModelsPricingInput,
	ModelsPricingResponse,
	ModelsRunInput,
	ModelsRunResponse,
	ModelsSearchInput,
	ModelsSearchResponse,
	QueueCancelInput,
	QueueCancelResponse,
	QueueResultInput,
	QueueResultResponse,
	QueueStatusInput,
	QueueStatusResponse,
	QueueSubmitInput,
	QueueSubmitResponse,
	RequestsDeletePayloadsInput,
	RequestsDeletePayloadsResponse,
	RequestsListInput,
	RequestsListResponse,
	UsageBillingEventsInput,
	UsageBillingEventsResponse,
	UsageGetInput,
	UsageGetResponse,
} from './endpoints/types';

export type {
	FalJwk,
	FalVerifyOptions,
	FalWebhookOutputs,
	RequestCompletedEvent,
} from './webhooks/types';
export {
	FAL_JWKS_URL,
	resetFalJwksCache,
	verifyFalWebhookSignature,
} from './webhooks/types';
