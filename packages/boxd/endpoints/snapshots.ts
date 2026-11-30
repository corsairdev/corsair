import { z } from 'zod';
import type { BoxdRuntime } from '../client';
import { boxdApiError } from '../client';
import {
	defineOperation,
	isoDate,
	machineIdField,
	orgField,
	regionField,
	sleep,
	withinDeadline,
} from './shared';

const SnapshotSchema = z.object({
	id: z.string(),
	name: z.string(),
	version: z
		.number()
		.nullable()
		.describe('The current version; saving over a name makes a new one.'),
	status: z
		.string()
		.describe('"pending" while it is being saved, then "ready" (or "failed").'),
	storage: z
		.string()
		.describe(
			'"local" when machines can be created from it; "archived" or "unarchiving" otherwise.',
		),
	sizeBytes: z.number(),
	vcpu: z.number(),
	memoryBytes: z.number(),
	region: z.string().nullable(),
	createdAt: z.string().nullable(),
	updatedAt: z.string().nullable(),
});

// What snapshots.create returns: this save's own version. The size fields
// come from that version's record, so they are null while boxd has not
// listed it yet.
const CreatedSnapshotSchema = SnapshotSchema.extend({
	version: z.number().describe('The version this save made.'),
	storage: z
		.string()
		.nullable()
		.describe(
			'"local" when machines can be created from it; null while this version is not listed yet.',
		),
	sizeBytes: z
		.number()
		.nullable()
		.describe('Size of this version; null while it is not listed yet.'),
	vcpu: z.number().nullable(),
	memoryBytes: z.number().nullable(),
	updatedAt: z
		.string()
		.nullable()
		.describe('When this version was saved; null while it is not listed yet.'),
});

type SdkSnapshot = Awaited<
	ReturnType<BoxdRuntime['client']['snapshots']['get']>
>;

function snapshotToJson(
	snapshot: SdkSnapshot,
): z.output<typeof SnapshotSchema> {
	return {
		id: snapshot.id,
		name: snapshot.name,
		version: snapshot.version ?? null,
		status: snapshot.status,
		storage: snapshot.storage,
		sizeBytes: snapshot.sizeBytes,
		vcpu: snapshot.vcpu,
		memoryBytes: snapshot.memoryBytes,
		region: snapshot.region ?? null,
		createdAt: isoDate(snapshot.createdAt),
		updatedAt: isoDate(snapshot.updatedAt),
	};
}

const snapshotNameField = z
	.string()
	.min(1)
	.describe('Snapshot name (or id), as given to snapshots.create.');

function orgParam(runtime: BoxdRuntime): { org?: string } {
	return runtime.org ? { org: runtime.org } : {};
}

export const listSnapshots = defineOperation({
	group: 'snapshots',
	name: 'list',
	description: "List the org's snapshots in one region.",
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
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.default(100)
			.describe('Most snapshots to return (1-1000, default 100).'),
	}),
	output: z.object({
		snapshots: z.array(SnapshotSchema),
		truncated: z.boolean(),
		elsewhere: z
			.array(z.object({ region: z.string(), count: z.number() }))
			.describe("How many of the org's snapshots are in each other region."),
		unavailable: z
			.array(z.string())
			.describe(
				'Regions that could not be reached for an "all" listing; their items are missing.',
			),
	}),
	run: async (runtime, input) => {
		const list = await runtime.client.snapshots.list({
			...orgParam(runtime),
			...(input.region ? { region: input.region } : {}),
		});
		return {
			snapshots: list.slice(0, input.limit).map(snapshotToJson),
			truncated: list.length > input.limit,
			elsewhere: (list.elsewhere ?? []).map((e) => ({
				region: e.region,
				count: e.count,
			})),
			unavailable: [...(list.unavailable ?? [])],
		};
	},
});

export const getSnapshot = defineOperation({
	group: 'snapshots',
	name: 'get',
	description: 'Get one snapshot by name or id.',
	riskLevel: 'read',
	input: z.object({
		name: snapshotNameField,
		org: orgField,
		region: regionField,
	}),
	output: SnapshotSchema,
	run: async (runtime, input) =>
		snapshotToJson(
			await runtime.client.snapshots.get(input.name, orgParam(runtime)),
		),
});

const POLL_MS = 1000;

export const createSnapshot = defineOperation({
	group: 'snapshots',
	name: 'create',
	description:
		"Save a running machine's disk and memory as a named snapshot; the machine keeps running. Saving over an existing name makes a new version that new machines get from then on, and the org keeps only its newest versions, so an old one can be dropped. machines.create with fromSnapshot makes new machines from it.",
	// Saving over a name changes what every later restore gets and can drop
	// the oldest kept version.
	riskLevel: 'destructive',
	input: z.object({
		machineId: machineIdField,
		name: z
			.string()
			.min(1)
			.max(63)
			.describe('Snapshot name, unique in the org.'),
		region: regionField,
		waitUntilReady: z
			.boolean()
			.default(true)
			.describe(
				'Wait until the snapshot is "ready" before returning (default true).',
			),
		readyTimeoutMs: z
			.number()
			.int()
			.positive()
			.max(900_000)
			.default(300_000)
			.describe('How long to wait for "ready", in ms (default 300000).'),
	}),
	output: CreatedSnapshotSchema,
	run: async (runtime, input) => {
		const created = await runtime.client.snapshots.create(
			input.machineId,
			input.name,
		);
		// get() describes the snapshot's current version, which is the old one
		// until a save over an existing name lands, or a later save once it
		// has: follow this save's version and describe it from its own record.
		let stopped = false;
		const follow = async () => {
			for (;;) {
				const version = (
					await runtime.client.snapshots.versions(input.name, orgParam(runtime))
				).find((v) => v.version === created.version);
				const status = version?.status ?? 'pending';
				if (status === 'failed') {
					throw boxdApiError(
						'snapshots.create',
						500,
						'SnapshotFailed',
						`boxd snapshots.create failed: version ${created.version} ended "failed"`,
					);
				}
				if (status === 'ready' || !input.waitUntilReady) {
					const snapshot = await runtime.client.snapshots.get(
						input.name,
						orgParam(runtime),
					);
					return {
						id: snapshot.id,
						name: snapshot.name,
						version: created.version,
						status: status === 'ready' ? 'ready' : created.status,
						storage: version?.storage ?? null,
						sizeBytes: version?.sizeBytes ?? null,
						vcpu: version?.vcpu ?? null,
						memoryBytes: version?.memoryBytes ?? null,
						region: snapshot.region ?? null,
						createdAt: isoDate(snapshot.createdAt),
						updatedAt: isoDate(version?.createdAt),
					};
				}
				await sleep(POLL_MS);
				if (stopped) throw new Error('stopped');
			}
		};
		try {
			// Every request, not only the poll, counts against readyTimeoutMs.
			return await withinDeadline(follow(), input.readyTimeoutMs, () =>
				boxdApiError(
					'snapshots.create',
					504,
					'SnapshotTimeout',
					`boxd snapshots.create: version ${created.version} was not ready after ${input.readyTimeoutMs} ms`,
				),
			);
		} finally {
			stopped = true;
		}
	},
});

export const deleteSnapshot = defineOperation({
	group: 'snapshots',
	name: 'delete',
	description:
		'Delete a snapshot and every version it keeps. Machines made from it are not affected.',
	riskLevel: 'destructive',
	irreversible: true,
	input: z.object({
		name: snapshotNameField,
		org: orgField,
		region: regionField,
	}),
	output: z.object({ deleted: z.literal(true), name: z.string() }),
	run: async (runtime, input) => {
		await runtime.client.snapshots.delete(input.name, orgParam(runtime));
		return { deleted: true as const, name: input.name };
	},
});
