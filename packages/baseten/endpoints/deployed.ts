import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { BasetenRequest } from '../client';
import { makeBasetenRequest } from '../client';
import type { BasetenContext } from '../index';

/**
 * Calls to a deployed model or chain on its own host,
 * `model-<id>.api.baseten.co` / `chain-<id>.api.baseten.co`
 * (https://docs.baseten.co/reference/inference-api/inference-api-spec.json).
 * The host depends on the input, so these are written by hand rather than
 * generated with the management routes.
 *
 * Each call picks one target: the production environment (the default),
 * another environment by name, the development deployment, one deployment by
 * ID, or a regional environment (its own host, `model-<id>-<env>`).
 */

// Baseten model, chain and deployment ids are short lowercase alphanumeric strings.
const resourceId = z
	.string()
	.regex(
		/^[a-z0-9]{1,64}$/,
		'Expected a Baseten id (lowercase letters and digits).',
	);
const environmentName = z
	.string()
	.regex(
		/^[a-z0-9][a-z0-9_-]{0,62}$/,
		'Expected an environment name (lowercase letters, digits, - and _).',
	);
// Regional environment names become part of a host name: no underscores there.
const regionalName = z
	.string()
	.regex(
		/^[a-z0-9][a-z0-9-]{0,62}$/,
		'Expected a regional environment name (lowercase letters, digits and -).',
	);

const targetFields = {
	environment: environmentName
		.optional()
		.describe(
			'Environment to call, such as `production` (the default) or `staging`.',
		),
	deploymentId: resourceId
		.optional()
		.describe('Call this deployment by ID instead of an environment.'),
	development: z
		.literal(true)
		.optional()
		.describe('Call the development deployment instead of an environment.'),
	regionalEnvironment: regionalName
		.optional()
		.describe(
			'A regional environment (such as `prod-us`): sent to its own host, model-<id>-<env>.api.baseten.co.',
		),
};

type Target = {
	environment?: string;
	deploymentId?: string;
	development?: true;
	regionalEnvironment?: string;
};

function oneTarget(
	value: Target & { modelId?: string; chainId?: string },
	ctx: z.RefinementCtx,
) {
	const picked = [
		value.environment !== undefined,
		value.deploymentId !== undefined,
		value.development !== undefined,
		value.regionalEnvironment !== undefined,
	].filter(Boolean).length;
	if (picked > 1) {
		ctx.addIssue({
			code: 'custom',
			message:
				'Pick one of environment, deploymentId, development or regionalEnvironment.',
		});
	}
	// A regional host is one DNS label, `model-<id>-<env>` (at most 63 characters).
	const id = value.modelId ?? value.chainId ?? '';
	if (
		value.regionalEnvironment !== undefined &&
		id.length + value.regionalEnvironment.length > 56
	) {
		ctx.addIssue({
			code: 'custom',
			message:
				'The id and regionalEnvironment together are too long for a host name.',
		});
	}
}

/** Host and path prefix for one call; `action` is `predict`, `wake`... */
export function deployedRoute(
	kind: 'model' | 'chain',
	id: string,
	target: Target,
	action: string,
): { host: string; path: string; pathParameters: Record<string, string> } {
	if (target.regionalEnvironment) {
		return {
			host: `${kind}-${id}-${target.regionalEnvironment}.api.baseten.co`,
			path: `/${action}`,
			pathParameters: {},
		};
	}
	const host = `${kind}-${id}.api.baseten.co`;
	if (target.deploymentId) {
		return {
			host,
			path: `/deployment/{deployment_id}/${action}`,
			pathParameters: { deployment_id: target.deploymentId },
		};
	}
	if (target.development) {
		return { host, path: `/development/${action}`, pathParameters: {} };
	}
	const environment = target.environment ?? 'production';
	if (environment === 'production') {
		return { host, path: `/production/${action}`, pathParameters: {} };
	}
	return {
		host,
		path: `/environments/{env_name}/${action}`,
		pathParameters: { env_name: environment },
	};
}

// `unknown` because a model's input and output are whatever its own code defines.
const jsonValue = z.json();

const asyncOptions = {
	webhookEndpoint: z
		.url({ protocol: /^https$/ })
		.optional()
		.describe(
			'HTTPS URL that receives the result. Without it the model must save its outputs itself.',
		),
	priority: z
		.number()
		.int()
		.min(0)
		.max(2)
		.optional()
		.describe('0 (default) is the highest priority, 2 the lowest.'),
	maxTimeInQueueSeconds: z
		.number()
		.int()
		.min(10)
		.max(259_200)
		.optional()
		.describe('How long the request may wait in the queue (default 600 s).'),
	inferenceRetryConfig: z
		.object({
			max_attempts: z.number().int().min(1).max(10).optional(),
			initial_delay_ms: z.number().int().min(0).max(10_000).optional(),
			max_delay_ms: z.number().int().min(0).max(60_000).optional(),
		})
		.optional()
		.describe('Retry backoff for the predict call.'),
};

export const deployedInputSchemas = {
	predict: z
		.strictObject({
			modelId: resourceId,
			...targetFields,
			input: jsonValue.describe(
				"The model's input, as its predict function expects it.",
			),
		})
		.superRefine(oneTarget),
	asyncPredict: z
		.strictObject({
			modelId: resourceId,
			...targetFields,
			input: z
				.record(z.string(), jsonValue)
				.describe("The model's input, as its predict function expects it."),
			...asyncOptions,
		})
		.superRefine(oneTarget),
	runRemote: z
		.strictObject({
			chainId: resourceId,
			...targetFields,
			input: z
				.record(z.string(), jsonValue)
				.describe("The chain's input, matching its run_remote signature."),
		})
		.superRefine(oneTarget),
	asyncRunRemote: z
		.strictObject({
			chainId: resourceId,
			...targetFields,
			input: z
				.record(z.string(), jsonValue)
				.describe("The chain's input, matching its run_remote signature."),
			...asyncOptions,
		})
		.superRefine(oneTarget),
	getAsyncRequest: z
		.strictObject({
			modelId: resourceId.optional(),
			chainId: resourceId.optional(),
			requestId: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/),
		})
		.refine(
			(v) => (v.modelId === undefined) !== (v.chainId === undefined),
			'Pass modelId or chainId (one of them).',
		),
	cancelAsyncRequest: z
		.strictObject({
			modelId: resourceId.optional(),
			chainId: resourceId.optional(),
			requestId: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/),
		})
		.refine(
			(v) => (v.modelId === undefined) !== (v.chainId === undefined),
			'Pass modelId or chainId (one of them).',
		),
	getAsyncQueueStatus: z
		.strictObject({ modelId: resourceId, ...targetFields })
		.superRefine(oneTarget),
	wake: z
		.strictObject({ modelId: resourceId, ...targetFields })
		.superRefine(oneTarget),
} as const;

const asyncRequestStatus = z.looseObject({
	request_id: z.string(),
	model_id: z.string().optional(),
	chain_id: z.string().optional(),
	deployment_id: z.string(),
	status: z.string(),
	webhook_status: z.string(),
	created_at: z.string(),
	status_at: z.string(),
	errors: z.array(z.looseObject({ code: z.string(), message: z.string() })),
});

export const deployedOutputSchemas = {
	predict: jsonValue,
	asyncPredict: z.looseObject({ request_id: z.string() }),
	runRemote: jsonValue,
	asyncRunRemote: z.looseObject({ request_id: z.string() }),
	getAsyncRequest: asyncRequestStatus,
	cancelAsyncRequest: z.looseObject({
		request_id: z.string(),
		canceled: z.boolean(),
		message: z.string(),
	}),
	getAsyncQueueStatus: z.looseObject({
		model_id: z.string(),
		deployment_id: z.string(),
		num_queued_requests: z.number().int(),
		num_in_progress_requests: z.number().int(),
	}),
	wake: z.looseObject({ accepted: z.literal(true) }),
} as const;

type Name = keyof typeof deployedInputSchemas;
type Input<N extends Name> = z.input<(typeof deployedInputSchemas)[N]>;
type Output<N extends Name> = z.output<(typeof deployedOutputSchemas)[N]>;

function asyncBody(
	input: Record<string, unknown>,
	options: z.infer<z.ZodObject<typeof asyncOptions>>,
) {
	return {
		model_input: input,
		...(options.webhookEndpoint !== undefined
			? { webhook_endpoint: options.webhookEndpoint }
			: {}),
		...(options.priority !== undefined ? { priority: options.priority } : {}),
		...(options.maxTimeInQueueSeconds !== undefined
			? { max_time_in_queue_seconds: options.maxTimeInQueueSeconds }
			: {}),
		...(options.inferenceRetryConfig !== undefined
			? { inference_retry_config: options.inferenceRetryConfig }
			: {}),
	};
}

/** Model calls can run long (cold starts, large generations). */
const PREDICT_TIMEOUT_MS = 300_000;

function endpoint<N extends Name>(
	name: N,
	build: (input: z.output<(typeof deployedInputSchemas)[N]>) => BasetenRequest,
	convert?: (response: unknown) => unknown,
): CorsairEndpoint<BasetenContext, Input<N>, Output<N>> {
	return async (ctx, input) => {
		const parsed = deployedInputSchemas[name].safeParse(input ?? {});
		if (!parsed.success) {
			const issues = parsed.error.issues
				.slice(0, 5)
				.map(
					(issue) => `${issue.path.join('.') || '(input)'}: ${issue.message}`,
				)
				.join('; ');
			throw new Error(`Invalid input for baseten inference.${name}: ${issues}`);
		}
		// `unknown` because the reply is untrusted until the output schema parses it.
		const raw: unknown = await makeBasetenRequest(
			ctx,
			build(parsed.data as never),
		);
		const response = convert ? convert(raw) : raw;
		const out = deployedOutputSchemas[name].safeParse(response);
		if (!out.success) {
			throw new Error(
				`Baseten inference.${name} returned an unexpected response`,
			);
		}
		await logEventFromContext(
			ctx,
			'baseten.operation',
			{ operationId: `inference.${name}` },
			'completed',
		);
		return out.data as Output<N>;
	};
}

export const deployedEndpoints = {
	predict: endpoint('predict', (i) => {
		const r = deployedRoute('model', i.modelId, i, 'predict');
		return {
			method: 'POST',
			...r,
			body: i.input,
			timeoutMs: PREDICT_TIMEOUT_MS,
		};
	}),
	asyncPredict: endpoint('asyncPredict', (i) => {
		const r = deployedRoute('model', i.modelId, i, 'async_predict');
		return { method: 'POST', ...r, body: asyncBody(i.input, i) };
	}),
	runRemote: endpoint('runRemote', (i) => {
		const r = deployedRoute('chain', i.chainId, i, 'run_remote');
		return {
			method: 'POST',
			...r,
			body: i.input,
			timeoutMs: PREDICT_TIMEOUT_MS,
		};
	}),
	asyncRunRemote: endpoint('asyncRunRemote', (i) => {
		const r = deployedRoute('chain', i.chainId, i, 'async_run_remote');
		// Wrapped like a model's async input (docs: development/chain/invocation, "Async chain inference").
		return { method: 'POST', ...r, body: asyncBody(i.input, i) };
	}),
	getAsyncRequest: endpoint('getAsyncRequest', (i) => ({
		method: 'GET',
		host: i.modelId
			? `model-${i.modelId}.api.baseten.co`
			: `chain-${i.chainId}.api.baseten.co`,
		path: '/async_request/{request_id}',
		pathParameters: { request_id: i.requestId },
	})),
	cancelAsyncRequest: endpoint('cancelAsyncRequest', (i) => ({
		method: 'DELETE',
		host: i.modelId
			? `model-${i.modelId}.api.baseten.co`
			: `chain-${i.chainId}.api.baseten.co`,
		path: '/async_request/{request_id}',
		pathParameters: { request_id: i.requestId },
	})),
	getAsyncQueueStatus: endpoint('getAsyncQueueStatus', (i) => ({
		method: 'GET',
		...deployedRoute('model', i.modelId, i, 'async_queue_status'),
	})),
	// A wake answers 202 with no body: read as bytes, so an empty reply isn't a parse error.
	wake: endpoint(
		'wake',
		(i) => ({
			method: 'POST',
			...deployedRoute('model', i.modelId, i, 'wake'),
			responseType: 'binary',
		}),
		() => ({ accepted: true }),
	),
} as const;

export const deployedEndpointSchemas = Object.fromEntries(
	(Object.keys(deployedInputSchemas) as Name[]).map((name) => [
		`inference.${name}`,
		{ input: deployedInputSchemas[name], output: deployedOutputSchemas[name] },
	]),
) as {
	[N in Name as `inference.${N}`]: {
		input: (typeof deployedInputSchemas)[N];
		output: (typeof deployedOutputSchemas)[N];
	};
};

const CALL =
	'Pick the target with environment (default production), deploymentId, development or regionalEnvironment.';

export const deployedEndpointMeta = {
	'inference.predict': {
		riskLevel: 'destructive',
		description: `Calls a deployed model's predict endpoint and returns its JSON output. Runs on the model's GPUs, which bill, and can wake a scaled-to-zero deployment. ${CALL}`,
	},
	'inference.asyncPredict': {
		riskLevel: 'destructive',
		description: `Queues an async predict on a deployed model and returns its request_id; the result goes to webhookEndpoint. Runs on the model's GPUs, which bill. ${CALL}`,
	},
	'inference.runRemote': {
		riskLevel: 'destructive',
		description: `Calls a deployed chain's run_remote entrypoint and returns its JSON output. Runs the chain's chainlets, which bill. ${CALL}`,
	},
	'inference.asyncRunRemote': {
		riskLevel: 'destructive',
		description: `Queues an async run_remote on a deployed chain and returns its request_id. Runs the chain's chainlets, which bill. ${CALL}`,
	},
	'inference.getAsyncRequest': {
		riskLevel: 'read',
		description:
			'Gets the status of an async model or chain request (QUEUED, IN_PROGRESS, SUCCEEDED, FAILED, EXPIRED, CANCELED, WEBHOOK_FAILED) and its errors. Pass modelId or chainId.',
	},
	'inference.cancelAsyncRequest': {
		riskLevel: 'destructive',
		description:
			'Cancels a queued async request (only QUEUED requests can be canceled). Pass modelId or chainId. Cannot be undone.',
	},
	'inference.getAsyncQueueStatus': {
		riskLevel: 'read',
		description: `Gets how many async requests are queued and in progress for a deployed model. ${CALL}`,
	},
	'inference.wake': {
		riskLevel: 'destructive',
		description: `Wakes a scaled-to-zero model deployment: starts replicas, which bill while they run. Answers once the wake is accepted. ${CALL}`,
	},
} as const;
