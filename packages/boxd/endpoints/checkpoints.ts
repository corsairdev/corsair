import { z } from 'zod';
import { boxdApiError } from '../client';
import {
	defineOperation,
	isoDate,
	MachineIdInput,
	sleep,
	withinDeadline,
} from './shared';

// Checkpoints capture one machine (memory and disk) and restore it in place.
// Unlike snapshots they are not replicated and never become an image for new
// machines: they live and die with the machine.

const CheckpointSchema = z.object({
	id: z.string(),
	name: z.string(),
	status: z
		.string()
		.describe('"pending" while it is saved, then "ready" or "failed".'),
	sizeBytes: z.number().nullable(),
	createdAt: z.string().nullable(),
	createdBy: z.string().nullable(),
	available: z
		.boolean()
		.nullable()
		.describe('Whether checkpoints.restore can use it right now.'),
});

type SdkCheckpoint = {
	id: string;
	name: string;
	status: string;
	sizeBytes?: number;
	createdAt?: Date | null;
	createdBy?: string | null;
	available?: boolean;
};

function checkpointToJson(
	checkpoint: SdkCheckpoint,
): z.output<typeof CheckpointSchema> {
	return {
		id: checkpoint.id,
		name: checkpoint.name,
		status: checkpoint.status,
		sizeBytes: checkpoint.sizeBytes ?? null,
		createdAt: isoDate(checkpoint.createdAt),
		createdBy: checkpoint.createdBy ?? null,
		available: checkpoint.available ?? null,
	};
}

const checkpointNameField = z
	.string()
	.min(1)
	.max(63)
	.describe('Checkpoint name, unique per machine.');

export const listCheckpoints = defineOperation({
	group: 'checkpoints',
	name: 'list',
	description:
		"List a machine's checkpoints and whether each can be restored now.",
	riskLevel: 'read',
	input: MachineIdInput,
	output: z.object({ checkpoints: z.array(CheckpointSchema) }),
	run: async (runtime, input) => ({
		checkpoints: (
			await runtime.client.machines.checkpoints.list(input.machineId)
		).map(checkpointToJson),
	}),
});

const POLL_MS = 1000;

export const createCheckpoint = defineOperation({
	group: 'checkpoints',
	name: 'create',
	description:
		'Save a running machine (memory and disk) as a named checkpoint, e.g. before a risky change; the machine keeps running. checkpoints.restore puts the machine back to it. Waits until it is "ready" unless waitUntilReady is false.',
	riskLevel: 'write',
	input: MachineIdInput.extend({
		name: checkpointNameField,
		waitUntilReady: z
			.boolean()
			.default(true)
			.describe('Wait until the checkpoint is "ready" (default true).'),
		readyTimeoutMs: z
			.number()
			.int()
			.positive()
			.max(900_000)
			.default(300_000)
			.describe('How long to wait for "ready", in ms (default 300000).'),
	}),
	output: CheckpointSchema,
	run: async (runtime, input) => {
		const created = await runtime.client.machines.checkpoints.create(
			input.machineId,
			input.name,
		);
		let stopped = false;
		const follow = async () => {
			for (;;) {
				const found = (
					await runtime.client.machines.checkpoints.list(input.machineId)
				).find((c) => c.id === created.id || c.name === created.name);
				const status = found?.status ?? created.status;
				if (status === 'failed') {
					throw boxdApiError(
						'checkpoints.create',
						500,
						'CheckpointFailed',
						'boxd checkpoints.create failed: the checkpoint ended "failed"',
					);
				}
				if (status === 'ready' || !input.waitUntilReady) {
					return found
						? checkpointToJson(found)
						: checkpointToJson({ ...created, status });
				}
				await sleep(POLL_MS);
				if (stopped) throw new Error('stopped');
			}
		};
		try {
			return await withinDeadline(follow(), input.readyTimeoutMs, () =>
				boxdApiError(
					'checkpoints.create',
					504,
					'CheckpointTimeout',
					`boxd checkpoints.create: the checkpoint was not ready after ${input.readyTimeoutMs} ms`,
				),
			);
		} finally {
			stopped = true;
		}
	},
});

export const restoreCheckpoint = defineOperation({
	group: 'checkpoints',
	name: 'restore',
	description:
		'Put a machine back to a "ready" checkpoint: it reboots into the saved memory and disk, and everything since the checkpoint is lost. Returns once the machine runs again.',
	riskLevel: 'destructive',
	irreversible: true,
	input: MachineIdInput.extend({ name: checkpointNameField }),
	output: z.object({
		restored: z.literal(true),
		machineId: z.string(),
		name: z.string(),
	}),
	run: async (runtime, input) => {
		await runtime.client.machines.checkpoints.restore(
			input.machineId,
			input.name,
		);
		return {
			restored: true as const,
			machineId: input.machineId,
			name: input.name,
		};
	},
});

export const deleteCheckpoint = defineOperation({
	group: 'checkpoints',
	name: 'delete',
	description: 'Delete a checkpoint of a machine. The machine is not affected.',
	riskLevel: 'destructive',
	irreversible: true,
	input: MachineIdInput.extend({ name: checkpointNameField }),
	output: z.object({
		deleted: z.literal(true),
		machineId: z.string(),
		name: z.string(),
	}),
	run: async (runtime, input) => {
		await runtime.client.machines.checkpoints.delete(
			input.machineId,
			input.name,
		);
		return {
			deleted: true as const,
			machineId: input.machineId,
			name: input.name,
		};
	},
});
