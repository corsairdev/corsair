import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { responseBytes, scrubOutput, send } from '../client';
import type { BrowserActContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_]{1,32}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const text = Buffer.from(bytes).toString('utf8');
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		BrowserActContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid BrowserAct input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const response = await send({ key: ctx.key }, request);
		const secrets = [ctx.key];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response);
			data = scrubOutput(decoded, secrets);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'BrowserAct response exceeds the 25 MiB limit'
						? error.message
						: 'The BrowserAct response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable) {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else {
			throw new Error(
				`BrowserAct ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const base = '/v2/workflow';
const id = z.string().min(1).max(200);
const workflowId = z.strictObject({ workflow_id: id });
const taskId = z.strictObject({ task_id: id });
const pagination = {
	page: z.int().min(1).optional(),
	limit: z.int().min(1).max(500).optional(),
};
const workflow = z.looseObject({
	id,
	name: z.string(),
	description: z.string().nullish(),
	created_at: z.string().optional(),
	publish_at: z.string().nullish(),
});
const parameter = z.looseObject({
	name: z.string(),
	default_enabled: z.boolean().optional(),
});
const taskStatus = z.looseObject({ status: z.string() });
const task = taskStatus.extend({
	id,
	workflow_id: id.optional(),
	created_at: z.string().optional(),
	finished_at: z.string().nullish(),
	output: z
		.looseObject({
			string: z.string().nullish(),
			files: z.array(z.string()).optional(),
		})
		.nullish(),
	steps: z
		.array(
			z.looseObject({
				id,
				status: z.string(),
				step_goal: z.string().optional(),
			}),
		)
		.nullish(),
	task_failure_info: z
		.looseObject({ code: z.string(), message: z.string() })
		.nullish(),
});
function listing<T extends z.ZodType>(item: T) {
	return z.looseObject({
		page: z.number(),
		limit: z.number(),
		total_pages: z.number(),
		total_count: z.number(),
		items: z.array(item),
	});
}

const operations = {
	'workflows.list': operation(
		'workflows.list',
		'read',
		'List available workflows and their pagination totals.',
		z.strictObject(pagination),
		listing(workflow),
		(input) => ({
			method: 'GET',
			path: `${base}/list-workflows`,
			query: input,
		}),
	),
	'workflows.get': operation(
		'workflows.get',
		'read',
		'Get a published workflow and its input parameter names.',
		workflowId,
		workflow.extend({ input_parameters: z.array(parameter).optional() }),
		(input) => ({ method: 'GET', path: `${base}/get-workflow`, query: input }),
	),
	'tasks.run': operation(
		'tasks.run',
		'destructive',
		'Start an existing workflow. Workflow execution can consume account credits.',
		z.strictObject({
			...workflowId.shape,
			input_parameters: z
				.array(z.strictObject({ name: z.string().min(1), value: z.string() }))
				.optional(),
		}),
		z.looseObject({ id }),
		(input) => ({
			method: 'POST',
			path: `${base}/run-task`,
			body: { ...input, save_browser_data: false },
		}),
	),
	'tasks.status': operation(
		'tasks.status',
		'read',
		'Read the current state of a task.',
		taskId,
		taskStatus,
		(input) => ({
			method: 'GET',
			path: `${base}/get-task-status`,
			query: input,
		}),
	),
	'tasks.get': operation(
		'tasks.get',
		'read',
		'Get the status, output, and execution steps of a task.',
		taskId,
		task,
		(input) => ({ method: 'GET', path: `${base}/get-task`, query: input }),
	),
	'tasks.list': operation(
		'tasks.list',
		'read',
		'List tasks with an optional workflow filter and pagination.',
		z.strictObject({ workflow_id: id.optional(), ...pagination }),
		listing(task),
		(input) => ({ method: 'GET', path: `${base}/list-tasks`, query: input }),
	),
	'tasks.resume': operation(
		'tasks.resume',
		'destructive',
		'Resume execution of a paused task, which can consume credits.',
		taskId,
		acknowledgement,
		(input) => ({ method: 'PUT', path: `${base}/resume-task`, query: input }),
	),
	'tasks.stop': operation(
		'tasks.stop',
		'destructive',
		'Permanently stop a running task.',
		taskId,
		acknowledgement,
		(input) => ({ method: 'PUT', path: `${base}/stop-task`, query: input }),
	),
} as const;
export const browseractEndpoints = {
	workflows: {
		list: operations['workflows.list'].endpoint,
		get: operations['workflows.get'].endpoint,
	},
	tasks: {
		run: operations['tasks.run'].endpoint,
		status: operations['tasks.status'].endpoint,
		get: operations['tasks.get'].endpoint,
		list: operations['tasks.list'].endpoint,
		resume: operations['tasks.resume'].endpoint,
		stop: operations['tasks.stop'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const browseractEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const browseractEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const browseractEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const browseractEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
