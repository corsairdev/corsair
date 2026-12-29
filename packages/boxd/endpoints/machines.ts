import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { BoxdRuntime } from '../client';
import { boxdApiError, toBoxdApiError } from '../client';
import type { MachineOutput } from './shared';
import {
	defineOperation,
	getMachine,
	labelsField,
	MachineIdInput,
	MachineSchema,
	machineToJson,
	orgField,
	readyTimeoutField,
	regionField,
	SIZES,
	sizeField,
	sleep,
	waitUntilReadyField,
	withinDeadline,
} from './shared';

export const listMachines = defineOperation({
	group: 'machines',
	name: 'list',
	description:
		"List the org's machines in one region, optionally only those with given labels.",
	riskLevel: 'read',
	input: z.object({
		org: orgField,
		region: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Region to list ("fra", "nyc", ...), or "all" for every region. Defaults to the plugin option, else the region the API serves.',
			),
		labels: labelsField.describe(
			'Only machines with every one of these labels, e.g. {"env": "ci"}.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.default(100)
			.describe('Most machines to return (1-1000, default 100).'),
	}),
	output: z.object({
		machines: z.array(MachineSchema),
		truncated: z
			.boolean()
			.describe('True when there were more machines than `limit`.'),
		elsewhere: z
			.array(z.object({ region: z.string(), count: z.number() }))
			.describe("How many of the org's machines are in each other region."),
		unavailable: z
			.array(z.string())
			.describe(
				'Regions that could not be reached for an "all" listing; their items are missing.',
			),
	}),
	run: async (runtime, input) => {
		const list = await runtime.client.machines.list({
			...(runtime.org ? { org: runtime.org } : {}),
			...(input.region ? { region: input.region } : {}),
			...(input.labels ? { labels: input.labels } : {}),
		});
		return {
			machines: list.slice(0, input.limit).map(machineToJson),
			truncated: list.length > input.limit,
			elsewhere: (list.elsewhere ?? []).map((e) => ({
				region: e.region,
				count: e.count,
			})),
			unavailable: [...(list.unavailable ?? [])],
		};
	},
});

export const getMachineOp = defineOperation({
	group: 'machines',
	name: 'get',
	description:
		'Get one machine by id or name: status, size, region, labels, URL and where it came from.',
	riskLevel: 'read',
	input: MachineIdInput,
	output: MachineSchema,
	run: async (runtime, input) => getMachine(runtime, input.machineId),
});

export const createMachine = defineOperation({
	group: 'machines',
	name: 'create',
	description:
		'Create a machine: a fresh Ubuntu 24.04 VM (user boxd with sudo, Docker, Node, Python, Go, git), or a copy of a snapshot with `fromSnapshot`. It runs, and bills, until it is stopped, hibernated or deleted. Isolated by default.',
	riskLevel: 'destructive',
	input: z
		.object({
			name: z
				.string()
				.min(1)
				.max(63)
				.optional()
				.describe(
					'Machine name, unique per owner; it is also the subdomain of its URL. Generated when omitted.',
				),
			org: orgField,
			region: regionField,
			fromSnapshot: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Snapshot name or id to restore: disk, memory and running processes as they were saved.',
				),
			snapshotVersion: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'A version the snapshot keeps, instead of its current one. Only with fromSnapshot.',
				),
			size: sizeField,
			labels: labelsField,
			isolated: z
				.boolean()
				.default(true)
				.describe(
					"Isolate the machine (default true): it joins no network with the org's other machines and holds no boxd credentials, so code it runs can't reach them. Can't be turned off later. With fromSnapshot, true (the default) isolates the restored machine even if the snapshot was not; false keeps the snapshot's own setting, since a restore can add isolation but not remove it.",
				),
			autoSuspendTimeout: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Seconds without network traffic before the machine goes to standby (0 is never). Standby wakes on the next request.',
				),
			waitUntilReady: waitUntilReadyField,
			readyTimeoutMs: readyTimeoutField,
		})
		.refine((input) => !(input.size && input.fromSnapshot), {
			message:
				'A machine restored from a snapshot has the snapshot size; omit size with fromSnapshot.',
		})
		.refine((input) => !(input.snapshotVersion && !input.fromSnapshot), {
			message: 'snapshotVersion needs fromSnapshot.',
		}),
	output: MachineSchema,
	run: async (runtime, input) => {
		const config = {
			...(input.size ? SIZES[input.size] : {}),
			...(input.autoSuspendTimeout !== undefined
				? { autoSuspendTimeout: input.autoSuspendTimeout }
				: {}),
		};
		const common = {
			...(input.name ? { name: input.name } : {}),
			...(runtime.org ? { org: runtime.org } : {}),
			...(input.labels ? { labels: input.labels } : {}),
			...(Object.keys(config).length > 0 ? { config } : {}),
		};
		const machine = input.fromSnapshot
			? await runtime.client.machines.create({
					...common,
					fromSnapshot: input.fromSnapshot,
					...(input.snapshotVersion
						? { snapshotVersion: input.snapshotVersion }
						: {}),
					// One-way: adds isolation to a restore, never removes it.
					...(input.isolated ? { isolated: true } : {}),
				})
			: await runtime.client.machines.create({
					...common,
					isolated: input.isolated,
				});
		if (!input.waitUntilReady) return machineToJson(machine);
		return readyMachine(
			runtime,
			machine.id,
			input.readyTimeoutMs,
			'machines.create',
		);
	},
});

export const deleteMachine = defineOperation({
	group: 'machines',
	name: 'delete',
	description:
		'Delete a machine for good: its disk, memory and processes are gone. Its snapshots stay.',
	riskLevel: 'destructive',
	irreversible: true,
	input: MachineIdInput,
	output: z.object({ deleted: z.literal(true), machineId: z.string() }),
	run: async (runtime, input) => {
		await runtime.client.machines.delete(input.machineId);
		return { deleted: true as const, machineId: input.machineId };
	},
});

export const startMachine = defineOperation({
	group: 'machines',
	name: 'start',
	description:
		'Boot a stopped machine (a cold boot: the disk is kept, memory is not). Does nothing to a running one.',
	riskLevel: 'destructive',
	input: MachineIdInput.extend({
		waitUntilReady: waitUntilReadyField,
		readyTimeoutMs: readyTimeoutField,
	}),
	output: MachineSchema,
	run: async (runtime, input) => {
		await runtime.client.machines.start(input.machineId);
		if (!input.waitUntilReady) return getMachine(runtime, input.machineId);
		return readyMachine(
			runtime,
			input.machineId,
			input.readyTimeoutMs,
			'machines.start',
		);
	},
});

export const stopMachine = defineOperation({
	group: 'machines',
	name: 'stop',
	description:
		'Shut a machine down. The disk is kept; memory and running processes are lost. machines.start boots it again. To keep processes, use machines.hibernate.',
	riskLevel: 'destructive',
	input: MachineIdInput,
	output: MachineSchema,
	run: async (runtime, input) => {
		await runtime.client.machines.stop(input.machineId);
		return getMachine(runtime, input.machineId);
	},
});

export const pauseMachine = defineOperation({
	group: 'machines',
	name: 'pause',
	description:
		'Put a running machine in standby: memory stays in place and it resumes in about a millisecond, by itself on the next request or with machines.resume.',
	riskLevel: 'write',
	input: MachineIdInput,
	output: MachineSchema.extend({
		suspendUs: z.number().describe('How long the freeze took, in µs.'),
	}),
	run: async (runtime, input) => {
		const { suspendUs } = await runtime.client.machines.pause(input.machineId);
		return {
			...(await getMachine(runtime, input.machineId)),
			suspendUs,
		};
	},
});

export const resumeMachine = defineOperation({
	group: 'machines',
	name: 'resume',
	description:
		'Resume a machine in standby (see machines.pause). Fails with 409 if it is not in standby.',
	riskLevel: 'destructive',
	input: MachineIdInput,
	output: MachineSchema.extend({
		resumeUs: z.number().describe('How long the thaw took, in µs.'),
	}),
	run: async (runtime, input) => {
		const { resumeUs } = await runtime.client.machines.resume(input.machineId);
		return {
			...(await getMachine(runtime, input.machineId)),
			resumeUs,
		};
	},
});

export const hibernateMachine = defineOperation({
	group: 'machines',
	name: 'hibernate',
	description:
		'Hibernate a running or standby machine: memory and running processes go to disk and it stops using compute. machines.wake, machines.exec or a request to its URL bring it back as it was. The status can read "suspended" for a moment before "hibernated".',
	riskLevel: 'write',
	input: MachineIdInput,
	output: MachineSchema,
	run: async (runtime, input) => {
		await runtime.client.machines.hibernate(input.machineId);
		return getMachine(runtime, input.machineId);
	},
});

export const wakeMachine = defineOperation({
	group: 'machines',
	name: 'wake',
	description:
		'Wake a hibernated machine with its memory and processes as they were. Does nothing to a running one.',
	riskLevel: 'destructive',
	input: MachineIdInput.extend({
		waitUntilReady: waitUntilReadyField,
		readyTimeoutMs: readyTimeoutField,
	}),
	output: MachineSchema,
	run: async (runtime, input) => {
		await runtime.client.machines.wake(input.machineId);
		if (!input.waitUntilReady) return getMachine(runtime, input.machineId);
		return readyMachine(
			runtime,
			input.machineId,
			input.readyTimeoutMs,
			'machines.wake',
		);
	},
});

export const forkMachine = defineOperation({
	group: 'machines',
	name: 'fork',
	description:
		"Fork a running machine: a new machine with a copy of its disk, memory and running processes. The fork keeps the source's labels (merged with `labels`) and its isolation.",
	riskLevel: 'destructive',
	input: MachineIdInput.extend({
		name: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('Name for the fork. Generated when omitted.'),
		labels: labelsField.describe(
			'Labels merged over the ones the fork inherits from the source.',
		),
		isolated: z
			.boolean()
			.optional()
			.describe(
				'Isolate the fork even if the source is not. A fork of an isolated machine is always isolated.',
			),
		waitUntilReady: waitUntilReadyField,
		readyTimeoutMs: readyTimeoutField,
	}),
	output: MachineSchema,
	run: async (runtime, input) => {
		const fork = await runtime.client.machines.fork(input.machineId, {
			...(input.name ? { name: input.name } : {}),
			...(input.labels ? { labels: input.labels } : {}),
			...(input.isolated ? { isolated: true } : {}),
		});
		if (!input.waitUntilReady) return machineToJson(fork);
		return readyMachine(
			runtime,
			fork.id,
			input.readyTimeoutMs,
			'machines.fork',
		);
	},
});

export const waitUntilReadyMachine = defineOperation({
	group: 'machines',
	name: 'waitUntilReady',
	description:
		'Wait until a machine is running and answers a command, e.g. after create or fork with waitUntilReady false.',
	riskLevel: 'read',
	input: MachineIdInput.extend({ timeoutMs: readyTimeoutField }),
	output: MachineSchema,
	run: async (runtime, input) =>
		readyMachine(
			runtime,
			input.machineId,
			input.timeoutMs,
			'machines.waitUntilReady',
		),
});

export const updateMachineLabels = defineOperation({
	group: 'machines',
	name: 'updateLabels',
	description:
		"Add, change or remove a machine's labels in one change. Returns the labels now in effect.",
	riskLevel: 'write',
	input: MachineIdInput.extend({
		set: labelsField.describe('Labels to add or overwrite.'),
		remove: z
			.array(z.string().min(1))
			.optional()
			.describe('Label keys to remove. A key the machine lacks is fine.'),
	}).refine((input) => input.set || input.remove?.length, {
		message: 'Give set, remove or both.',
	}),
	output: z.object({
		machineId: z.string(),
		labels: z.record(z.string(), z.string()),
	}),
	run: async (runtime, input) => {
		const labels = await runtime.client.machines.updateLabels(input.machineId, {
			...(input.set ? { set: input.set } : {}),
			...(input.remove?.length ? { remove: input.remove } : {}),
		});
		return { machineId: input.machineId, labels };
	},
});

const DEFAULT_MAX_OUTPUT_BYTES = 1_000_000;
// The SDK's own exec retries these: the command never reached the machine.
const AGENT_RETRY_BACKOFF_MS = [1_000, 3_000];

/**
 * Read a stream to its end but keep at most `maxBytes`, so a command that
 * prints without end can't exhaust the host's memory.
 */
async function readCapped(
	chunks: AsyncIterable<Uint8Array>,
	maxBytes: number,
): Promise<{ text: string; truncated: boolean }> {
	const kept: Buffer[] = [];
	let size = 0;
	let truncated = false;
	for await (const chunk of chunks) {
		const room = maxBytes - size;
		if (room <= 0) {
			truncated ||= chunk.length > 0;
			continue;
		}
		const part = chunk.length > room ? chunk.subarray(0, room) : chunk;
		kept.push(Buffer.from(part));
		size += part.length;
		truncated ||= part.length < chunk.length;
	}
	return { text: Buffer.concat(kept).toString('utf8'), truncated };
}

type ExecRequest = {
	command: string | string[];
	env?: Record<string, string>;
	cwd?: string;
	timeoutMs: number;
	maxOutputBytes: number;
};

async function execOnce(
	runtime: BoxdRuntime,
	machineId: string,
	request: ExecRequest,
	timeoutMs: number,
) {
	const stream = runtime.client.machines.streamExec(machineId, {
		command: request.command,
		closeStdin: true,
		...(request.env ? { env: request.env } : {}),
		...(request.cwd ? { cwd: request.cwd } : {}),
	});
	const work = Promise.all([
		readCapped(stream.stdout, request.maxOutputBytes),
		readCapped(stream.stderr, request.maxOutputBytes),
		stream.wait(),
	]);
	let timer: ReturnType<typeof setTimeout> | undefined;
	const deadline = new Promise<never>((_, reject) => {
		timer = setTimeout(() => {
			// Cancelling the call ends the command's process group on the machine.
			stream.close();
			reject(
				new runtime.sdk.BoxdError(
					`exec timed out after ${request.timeoutMs}ms`,
				),
			);
		}, timeoutMs);
	});
	try {
		const [stdout, stderr, exitCode] = await Promise.race([work, deadline]);
		return { stdout, stderr, exitCode };
	} finally {
		clearTimeout(timer);
		work.catch(() => undefined);
	}
}

function agentUnreachable(runtime: BoxdRuntime, error: unknown): boolean {
	return (
		error instanceof runtime.sdk.APIConnectionError &&
		error.message.startsWith('cannot connect to VM agent')
	);
}

/** Run one command, streaming its output, with a deadline and output caps. */
export async function runCommand(
	runtime: BoxdRuntime,
	machineId: string,
	request: ExecRequest,
) {
	const deadline = Date.now() + request.timeoutMs;
	for (let attempt = 0; ; attempt++) {
		// A backoff timer can fire late: never start a command past the deadline.
		const remaining = deadline - Date.now();
		if (remaining <= 0) {
			throw new runtime.sdk.BoxdError(
				`exec timed out after ${request.timeoutMs}ms`,
			);
		}
		try {
			return await execOnce(runtime, machineId, request, remaining);
		} catch (error) {
			const backoff = AGENT_RETRY_BACKOFF_MS[attempt];
			if (
				!agentUnreachable(runtime, error) ||
				backoff === undefined ||
				Date.now() + backoff >= deadline
			) {
				throw error;
			}
			await new Promise((resolve) => setTimeout(resolve, backoff));
		}
	}
}

// The SDK's own waitUntilReady treats these as a machine that won't get ready.
const NOT_GETTING_READY = new Set(['destroyed', 'failed', 'stopped']);
const READY_POLL_MS = 500;

/**
 * Wait until the machine runs and answers a command. This is the SDK's
 * waitUntilReady, with the readiness probe run as a stream the plugin can
 * cancel: at the deadline the probe is closed, which ends it on the machine,
 * so nothing keeps running after the operation answers.
 *
 * When the wait fails after a create, fork, start or wake, the machine still
 * exists (and bills): the error says so and carries its id, so the caller can
 * wait again or delete it instead of making another one.
 */
export async function readyMachine(
	runtime: BoxdRuntime,
	machineId: string,
	timeoutMs: number,
	operation: string,
): Promise<MachineOutput> {
	const deadline = Date.now() + timeoutMs;
	const timedOut = () =>
		new runtime.sdk.BoxdError(
			`machine did not get ready within ${timeoutMs}ms`,
		);
	try {
		for (;;) {
			const machine = await withinDeadline(
				runtime.client.machines.get(machineId),
				deadline - Date.now(),
				timedOut,
			);
			if (NOT_GETTING_READY.has(machine.status)) {
				throw new runtime.sdk.ConflictError(
					`machine ${machine.name} is ${machine.status}, so it won't get ready`,
					9,
				);
			}
			if (machine.status === 'running') {
				const left = deadline - Date.now();
				if (left <= 0) throw timedOut();
				try {
					await execOnce(
						runtime,
						machine.id,
						{
							command: machine.os === 'windows' ? 'exit 0' : ['true'],
							timeoutMs: left,
							maxOutputBytes: 1024,
						},
						left,
					);
					return machineToJson(machine);
				} catch {
					// Not answering yet: poll again until the deadline.
				}
			}
			if (Date.now() + READY_POLL_MS >= deadline) throw timedOut();
			await sleep(READY_POLL_MS);
		}
	} catch (error) {
		const standalone = operation === 'machines.waitUntilReady';
		const mapped = toBoxdApiError(error, operation, runtime.sdk, {
			readOnly: standalone,
		});
		if (!(mapped instanceof ApiError)) throw error;
		// A machine that isn't there, or a wait the caller asked for on its
		// own, needs no advice about a machine this call made.
		if (mapped.status === 404 || standalone) throw mapped;
		const advice =
			mapped.status === 409
				? 'start it with machines.start, or remove it with machines.delete'
				: 'wait for it with machines.waitUntilReady, or remove it with machines.delete';
		throw boxdApiError(
			operation,
			mapped.status,
			mapped.statusText,
			`${mapped.message}. Machine ${machineId} exists but is not ready: ${advice}.`,
			{ machineId, retryable: false },
		);
	}
}

export const execMachine = defineOperation({
	group: 'machines',
	name: 'exec',
	description:
		'Run a command on a machine as user boxd and wait for it: returns the exit code, stdout and stderr. Pass a shell line ("cd app && npm test") or an argv array. A standby or hibernated machine wakes by itself; a stopped one needs machines.start first (409 otherwise). stdin is closed.',
	riskLevel: 'destructive',
	input: MachineIdInput.extend({
		command: z
			.union([z.string().min(1), z.array(z.string()).min(1)])
			.describe(
				'A shell command line, or program and arguments (quoted for you), e.g. ["python3", "-c", "print(1)"].',
			),
		env: z
			.record(z.string(), z.string())
			// One message for the whole map, so a bad name is not echoed back.
			.refine(
				(env) =>
					Object.keys(env).every((name) =>
						/^[A-Za-z_][A-Za-z0-9_]*$/.test(name),
					),
				'Environment variable names must be shell variable names (letters, digits and _, not starting with a digit).',
			)
			.optional()
			.describe(
				'Environment variables for this command. Names must be shell variable names.',
			),
		cwd: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Working directory (default /home/boxd). The command fails with exit code 2 if it does not exist.',
			),
		timeoutMs: z
			.number()
			.int()
			.positive()
			.max(1_800_000)
			.default(300_000)
			.describe(
				'Kill the command (its whole process group) after this long, in ms: default 300000 (5 minutes), at most 1800000. Fails with 504.',
			),
		maxOutputBytes: z
			.number()
			.int()
			.positive()
			.max(10_000_000)
			.default(DEFAULT_MAX_OUTPUT_BYTES)
			.describe(
				'Keep at most this many bytes of stdout and of stderr (default 1000000).',
			),
	}),
	output: z.object({
		exitCode: z.number(),
		stdout: z.string(),
		stderr: z.string(),
		stdoutTruncated: z.boolean(),
		stderrTruncated: z.boolean(),
	}),
	run: async (runtime, input) => {
		const { stdout, stderr, exitCode } = await runCommand(
			runtime,
			input.machineId,
			input,
		);
		return {
			exitCode,
			stdout: stdout.text,
			stderr: stderr.text,
			stdoutTruncated: stdout.truncated,
			stderrTruncated: stderr.truncated,
		};
	},
});
