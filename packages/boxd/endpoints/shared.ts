import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { BoxdCredentials, BoxdRuntime } from '../client';
import { boxdApiError, toBoxdApiError, withBoxd } from '../client';
import type { BoxdContext } from '../index';

export type BoxdRiskLevel = 'read' | 'write' | 'destructive';

export type BoxdOperation<
	I extends z.ZodType = z.ZodType,
	O extends z.ZodType = z.ZodType,
	G extends string = string,
	N extends string = string,
> = {
	readonly group: G;
	readonly name: N;
	readonly description: string;
	readonly riskLevel: BoxdRiskLevel;
	readonly irreversible?: boolean;
	readonly input: I;
	readonly output: O;
	readonly run: (runtime: BoxdRuntime, input: z.output<I>) => Promise<unknown>;
};

/** Keeps `group` and `name` as literals, so operation keys stay checked. */
export function defineOperation<
	I extends z.ZodType,
	O extends z.ZodType,
	G extends string,
	N extends string,
>(operation: BoxdOperation<I, O, G, N>): BoxdOperation<I, O, G, N> {
	return operation;
}

export function operationKey(operation: BoxdOperation): string {
	return `${operation.group}.${operation.name}`;
}

type Overrides = { org?: string; region?: string };

function overridesOf(parsed: unknown): Overrides {
	if (!parsed || typeof parsed !== 'object') return {};
	const { org, region } = parsed as Overrides;
	// "all" is a list filter (machines.list, snapshots.list), not a region a
	// client can work in.
	return { org, region: region === 'all' ? undefined : region };
}

/** The API key and where to send it: the account's key, the plugin options, then the input. */
export function resolveBoxdCredentials(
	ctx: BoxdContext,
	overrides: Overrides,
): BoxdCredentials {
	const apiKey = ctx.key;
	if (!apiKey) throw new AuthMissingError('boxd', 'api_key');
	return {
		apiKey,
		baseUrl: ctx.options.baseUrl || undefined,
		org: overrides.org || ctx.options.org || undefined,
		region: overrides.region || ctx.options.region || undefined,
	};
}

export function createBoxdEndpoint<I extends z.ZodType, O extends z.ZodType>(
	operation: BoxdOperation<I, O>,
): CorsairEndpoint<BoxdContext, z.input<I>, z.output<O>> {
	const key = operationKey(operation);
	return async (ctx, input) => {
		const parsed = operation.input.parse(input ?? {});
		const credentials = resolveBoxdCredentials(ctx, overridesOf(parsed));
		const raw = await withBoxd(
			credentials,
			key,
			(runtime) => operation.run(runtime, parsed),
			{ readOnly: operation.riskLevel === 'read' },
		);
		const output = operation.output.parse(raw);
		// Only the operation name is logged: inputs can hold commands, env
		// values and file contents.
		await logEventFromContext(
			ctx,
			`boxd.${key}`,
			{ operation: key },
			'completed',
		);
		return output;
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared input pieces
// ─────────────────────────────────────────────────────────────────────────────

export const machineIdField = z
	.string()
	.min(1)
	.describe(
		'Machine id, as returned by machines.create or machines.list. A machine name works too.',
	);

export const regionField = z
	.string()
	.min(1)
	.optional()
	.describe(
		'Region the machine or snapshot lives in ("fra", "nyc", ...). Defaults to the plugin option, else the region the API serves. A machine returned by another call carries its region.',
	);

export const orgField = z
	.string()
	.min(1)
	.optional()
	.describe(
		"Org name or id. Defaults to the plugin option, else the API key's own org.",
	);

export const labelsField = z
	.record(z.string(), z.string())
	.optional()
	.describe(
		'Labels (key=value metadata) for grouping and finding machines, e.g. {"env": "ci"}. Keys are 1-63 characters of a-z 0-9 . _ / -.',
	);

export const waitUntilReadyField = z
	.boolean()
	.default(true)
	.describe(
		'Wait until the machine is running and answers a command before returning (default true).',
	);

export const readyTimeoutField = z
	.number()
	.int()
	.positive()
	.max(600_000)
	.default(90_000)
	.describe(
		'How long to wait for the machine to be ready, in ms (default 90000).',
	);

export const MachineIdInput = z.object({
	machineId: machineIdField,
	region: regionField,
});

export const SIZES = {
	'1x4': { vcpu: 1, memory: '4G' },
	'2x8': { vcpu: 2, memory: '8G' },
	'4x16': { vcpu: 4, memory: '16G' },
	'8x32': { vcpu: 8, memory: '32G' },
} as const;

export const sizeField = z
	.enum(['1x4', '2x8', '4x16', '8x32'])
	.optional()
	.describe(
		"Machine size as vCPU x GiB of memory. Defaults to the org's default size (2x8 unless the org changed it), up to the org's quota.",
	);

// ─────────────────────────────────────────────────────────────────────────────
// Output pieces
// ─────────────────────────────────────────────────────────────────────────────

export const MachineStatusSchema = z.enum([
	'pending',
	'starting',
	'running',
	'suspended',
	'hibernated',
	'stopped',
	'failed',
	'destroyed',
	'migrating',
]);

export const MachineSchema = z.object({
	id: z.string(),
	name: z.string(),
	status: MachineStatusSchema.or(z.string()).describe(
		'"running", "suspended" (standby, wakes on the next request), "hibernated" (on disk, wakes on exec or wake), "stopped" (needs start), "pending", "starting", ...',
	),
	region: z.string().nullable(),
	org: z.object({ id: z.string(), name: z.string() }).nullable(),
	shared: z
		.boolean()
		.describe("Whether the org's members can see and reach the machine."),
	isolated: z
		.boolean()
		.describe(
			'Isolated machines join no default network and hold no boxd credentials of their own.',
		),
	networks: z.array(z.string()),
	labels: z.record(z.string(), z.string()),
	vcpu: z.number(),
	memoryBytes: z.number(),
	diskBytes: z.number(),
	url: z
		.string()
		.describe(
			'Public HTTPS URL, forwarded to the port the machine serves on (8000 by default).',
		),
	sshPort: z.number().nullable(),
	imageRef: z.string(),
	source: z
		.object({
			kind: z.string().describe('"fork" or "snapshot".'),
			name: z.string(),
			id: z.string().nullable(),
			version: z.number().nullable(),
		})
		.nullable()
		.describe(
			'What the machine was forked or restored from; null for a fresh machine.',
		),
	idle: z.object({
		suspendAfter: z
			.number()
			.describe('Seconds without traffic before standby; 0 is off.'),
		hibernateAfter: z
			.number()
			.describe('Seconds without traffic before hibernating; 0 is off.'),
	}),
	createdAt: z.string().nullable(),
	hibernatedAt: z.string().nullable(),
	deleteAt: z
		.string()
		.nullable()
		.describe('When boxd deletes the machine by itself; null for never.'),
	bootTimeMs: z.number().nullable(),
});

export type MachineOutput = z.output<typeof MachineSchema>;

type SdkMachine = Awaited<ReturnType<BoxdRuntime['client']['machines']['get']>>;

export function isoDate(date: Date | null | undefined): string | null {
	return date ? date.toISOString() : null;
}

export function machineToJson(machine: SdkMachine): MachineOutput {
	return {
		id: machine.id,
		name: machine.name,
		status: machine.status,
		region: machine.region ?? null,
		org: machine.org ? { id: machine.org.id, name: machine.org.name } : null,
		shared: machine.shared,
		isolated: machine.networking?.isolated ?? false,
		networks: machine.networking?.networks ?? [],
		labels: machine.labels ?? {},
		vcpu: machine.resources.vcpu,
		memoryBytes: machine.resources.memoryBytes,
		diskBytes: machine.resources.diskBytes,
		url: machine.access?.url ?? '',
		sshPort: machine.access?.sshPort ?? null,
		imageRef: machine.imageRef,
		source: machine.source
			? {
					kind: machine.source.kind,
					name: machine.source.name,
					id: machine.source.id,
					version: machine.source.version,
				}
			: null,
		idle: {
			suspendAfter: machine.idle?.suspendAfter ?? 0,
			hibernateAfter: machine.idle?.hibernateAfter ?? 0,
		},
		createdAt: isoDate(machine.createdAt),
		hibernatedAt: isoDate(machine.hibernatedAt),
		deleteAt: isoDate(machine.deleteAt),
		bootTimeMs: machine.bootTimeMs ?? null,
	};
}

/** Read the machine again, so lifecycle calls return its state after the change. */
export async function getMachine(
	runtime: BoxdRuntime,
	machineId: string,
): Promise<MachineOutput> {
	return machineToJson(await runtime.client.machines.get(machineId));
}

/**
 * Wait until the machine answers a command. When the wait fails after a
 * create, fork, start or wake, the machine still exists (and bills): the
 * error says so and carries its id, so the caller can wait again or delete it
 * instead of making another one.
 */
export async function readyMachine(
	runtime: BoxdRuntime,
	machineId: string,
	timeoutMs: number,
	operation: string,
): Promise<MachineOutput> {
	// Bound the whole wait by timeoutMs, readiness probes included. The
	// client is closed after the operation, which cancels a probe still running.
	let timer: ReturnType<typeof setTimeout> | undefined;
	const deadline = new Promise<never>((_, reject) => {
		timer = setTimeout(
			() =>
				reject(
					new runtime.sdk.BoxdError(
						`machine did not get ready within ${timeoutMs}ms`,
					),
				),
			timeoutMs,
		);
	});
	const wait = runtime.client.machines.waitUntilReady(machineId, {
		timeout: timeoutMs,
	});
	wait.catch(() => undefined);
	try {
		return machineToJson(await Promise.race([wait, deadline]));
	} catch (error) {
		const mapped = toBoxdApiError(error, operation, runtime.sdk);
		if (!(mapped instanceof ApiError)) throw error;
		throw boxdApiError(
			operation,
			mapped.status,
			mapped.statusText,
			`${mapped.message}. Machine ${machineId} exists but is not ready yet: wait for it with machines.waitUntilReady, or remove it with machines.delete.`,
			{ machineId, retryable: false },
		);
	} finally {
		clearTimeout(timer);
	}
}
