import { z } from 'zod';
import type { Call } from '../client';
import { callApi } from '../client';
import {
	defineOperation,
	IdInput,
	parseAnswer,
	waitField,
	waitUntilReady,
} from './shared';

const StateSchema = z.object({
	id: z.string(),
	status: z
		.string()
		.describe(
			'running, sleeping, stopped, failed, or a step in between such as provisioning, starting or waking.',
		),
	status_reason: z
		.object({
			code: z.string().nullish(),
			message: z.string().nullish(),
			operation: z.string().nullish(),
		})
		.nullish()
		.describe('Why the last operation failed, or null.'),
});

const SandboxSchema = StateSchema.extend({
	name: z.string().nullish(),
	template: z.string().nullish(),
	type: z.string().nullish(),
	region: z.string().nullish(),
	resources: z
		.object({ cpu: z.number(), memory: z.number(), disk: z.number() })
		.nullish()
		.describe('vCPUs, GB of memory and GB of disk.'),
	url: z
		.string()
		.nullish()
		.describe('Its own URL, which asks for the API key.'),
	public_ports: z
		.array(z.object({ port: z.number(), url: z.string() }))
		.nullish()
		.describe('Ports that anyone can reach, as made by ports.publish.'),
	// unknown: the customer's own keys and values, stored as they were sent.
	metadata: z.record(z.string(), z.unknown()).nullish(),
	auto_sleep: z.boolean().nullish(),
	idle_timeout_seconds: z.number().nullish(),
	auto_delete_seconds: z.number().nullish(),
	past_due: z
		.boolean()
		.nullish()
		.describe('True when it was suspended because the balance is negative.'),
	created: z.number().nullish().describe('Unix time in seconds.'),
});

const resourcesField = z
	.object({
		cpu: z.number().int().positive(),
		memory: z.number().int().positive().describe('GB of memory.'),
		disk: z.number().int().positive().optional().describe('GB of disk.'),
	})
	.optional();

const settings = {
	name: z.string().min(1).max(200).optional(),
	metadata: z
		.record(z.string(), z.string())
		.optional()
		.describe('Your own key and value pairs, up to 4 KB.'),
	auto_sleep: z
		.boolean()
		.optional()
		.describe('Put it to sleep when no request reaches it for a while.'),
	idle_timeout_seconds: z
		.number()
		.int()
		.min(300)
		.max(259_200)
		.optional()
		.describe('How long it is idle before auto_sleep acts.'),
	auto_delete_seconds: z
		.number()
		.int()
		.min(3600)
		.max(31_536_000)
		.optional()
		.describe('Delete it after this long asleep or stopped.'),
};

function running(state: z.output<typeof StateSchema>): boolean | string {
	const { status, status_reason: reason } = state;
	if (status === 'running') return true;
	const over = ['failed', 'deleting', 'deleted'].includes(status);
	// A woken sandbox goes back to sleep when the workspace is at its limit.
	const refused = reason?.code === 'instance_limit_reached';
	if (!over && !(status === 'sleeping' && refused)) return false;
	return `it is ${status}${reason?.code ? ` (${reason.code})` : ''}`;
}

/** Sends a call that brings a sandbox up, then reads it until it runs. */
async function bringUp<S extends typeof StateSchema>(
	key: string,
	schema: S,
	call: Call,
	seconds: number,
) {
	const first = parseAnswer(schema, await callApi(key, call));
	return waitUntilReady(key, {
		path: `/v1/instances/${first.id}`,
		schema,
		first,
		seconds,
		check: running,
		label: `sandbox ${first.id}`,
		details: { id: first.id },
	});
}

function act(key: string, id: string, action: string) {
	return callApi(key, {
		method: 'POST',
		path: `/v1/instances/${id}/${action}`,
	});
}

export const listSandboxes = defineOperation({
	group: 'sandboxes',
	name: 'list',
	description: 'List the sandboxes of the workspace.',
	riskLevel: 'read',
	input: z.object({
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.default(100)
			.describe('Most sandboxes to return (1-1000, default 100).'),
	}),
	output: z.object({
		sandboxes: z.array(SandboxSchema),
		truncated: z.boolean().describe('True when there are more than limit.'),
	}),
	run: async (key, { limit }) => {
		// The API sends the whole list: it has no pages.
		const { data } = parseAnswer(
			z.object({ data: z.array(SandboxSchema) }),
			await callApi(key, { method: 'GET', path: '/v1/instances' }),
		);
		return { sandboxes: data.slice(0, limit), truncated: data.length > limit };
	},
});

export const getSandbox = defineOperation({
	group: 'sandboxes',
	name: 'get',
	description: 'Get one sandbox: status, size, template, URL and public ports.',
	riskLevel: 'read',
	input: IdInput,
	output: SandboxSchema,
	run: (key, { id }) =>
		callApi(key, { method: 'GET', path: `/v1/instances/${id}` }),
});

export const createSandbox = defineOperation({
	group: 'sandboxes',
	name: 'create',
	description:
		'Create a sandbox from a template and wait until it runs. It is billed until you delete it.',
	riskLevel: 'destructive',
	input: z.object({
		template: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Template name: agent37-base (plain Linux, the default), another Agent37 template, or one saved with templates.create.',
			),
		type: z
			.enum(['default', 'vm', 'performance'])
			.optional()
			.describe('default is a sandbox. vm and performance are full VMs.'),
		region: z
			.enum(['us', 'us-east', 'us-west', 'eu', 'ap-south'])
			.optional()
			.describe('Defaults to us. The other regions run VMs only.'),
		resources: resourcesField.describe(
			'Size. The smallest is 2 vCPU, 4 GB of memory and 2 GB of disk.',
		),
		...settings,
		env: z
			.record(z.string().regex(/^[A-Z][A-Z0-9_]*$/), z.string())
			.optional()
			.describe('Environment variables, with names in capitals.'),
		wait_seconds: waitField(180),
	}),
	output: SandboxSchema,
	run: (key, { wait_seconds, ...body }) =>
		bringUp(
			key,
			SandboxSchema,
			{
				method: 'POST',
				path: '/v1/instances',
				body,
				privateBody: body.env ? 'the sandbox was not created' : undefined,
			},
			wait_seconds,
		),
});

export const forkSandbox = defineOperation({
	group: 'sandboxes',
	name: 'fork',
	description:
		'Copy a sandbox with its files into a second one and wait until it runs. Running programs are not copied. The copy is billed until you delete it.',
	riskLevel: 'destructive',
	input: IdInput.extend({
		resources: resourcesField.describe(
			"Defaults to the source's size. The disk can't be smaller.",
		),
		...settings,
		wait_seconds: waitField(180),
	}),
	output: SandboxSchema,
	run: (key, { id, wait_seconds, ...body }) =>
		bringUp(
			key,
			SandboxSchema,
			{ method: 'POST', path: `/v1/instances/${id}/fork`, body },
			wait_seconds,
		),
});

export const startSandbox = defineOperation({
	group: 'sandboxes',
	name: 'start',
	description:
		'Start a stopped sandbox or wake a sleeping one, and wait until it runs. Compute is billed from then on.',
	riskLevel: 'destructive',
	input: IdInput.extend({ wait_seconds: waitField(180) }),
	output: StateSchema,
	run: (key, { id, wait_seconds }) =>
		bringUp(
			key,
			StateSchema,
			{ method: 'POST', path: `/v1/instances/${id}/start` },
			wait_seconds,
		),
});

export const stopSandbox = defineOperation({
	group: 'sandboxes',
	name: 'stop',
	description:
		'Stop a sandbox until sandboxes.start. Files are kept. Memory and running programs are lost: use sandboxes.sleep to keep them.',
	riskLevel: 'destructive',
	input: IdInput,
	output: StateSchema,
	run: (key, { id }) => act(key, id, 'stop'),
});

export const sleepSandbox = defineOperation({
	group: 'sandboxes',
	name: 'sleep',
	description:
		'Put a running sandbox to sleep. Files, memory and programs are kept. A command, a request to its URL or sandboxes.start wakes it.',
	riskLevel: 'write',
	input: IdInput,
	output: StateSchema,
	run: (key, { id }) => act(key, id, 'sleep'),
});

export const restartSandbox = defineOperation({
	group: 'sandboxes',
	name: 'restart',
	description:
		'Restart a running or sleeping sandbox. Files are kept. Memory and running programs are lost.',
	riskLevel: 'destructive',
	input: IdInput,
	output: StateSchema,
	run: (key, { id }) => act(key, id, 'restart'),
});

export const deleteSandbox = defineOperation({
	group: 'sandboxes',
	name: 'delete',
	description:
		'Delete a sandbox with its files, memory and backups. It cannot be brought back.',
	riskLevel: 'destructive',
	irreversible: true,
	input: IdInput,
	output: z.object({ id: z.string(), deleted: z.boolean() }),
	run: (key, { id }) =>
		callApi(key, { method: 'DELETE', path: `/v1/instances/${id}` }),
});
