import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { SmolMachinesContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		SmolMachinesContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid SmolMachines ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid SmolMachines ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const schemaUsageResponse = z.object({
	consumedFrom: z.string().nullish(),
	consumedTo: z.string().nullish(),
	cpuHours: z.number(),
	diskGbHours: z.number(),
	egressGb: z.number(),
	from: z.string(),
	machineCount: z.int(),
	memoryGbHours: z.number(),
	tenantId: z.string(),
	to: z.string(),
	totalUptimeSeconds: z.int(),
});

const schemaCostBreakdown = z.object({
	amountDueMicros: z.int().nullish(),
	baseMicros: z.int().nullish(),
	cpuMicros: z.int(),
	creditAppliedMicros: z.int().nullish(),
	diskMicros: z.int().nullish(),
	egressMicros: z.int().nullish(),
	execMicros: z.int(),
	freeCreditMicros: z.int().nullish(),
	memoryMicros: z.int(),
	monthlyFeeMicros: z.int().nullish(),
	totalMicros: z.int(),
	volumeDiscountMicros: z.int().nullish(),
});

const schemaPlanInfo = z.object({
	allowAlwaysOn: z.boolean(),
	budgetPolicy: z.string(),
	createdAt: z.string(),
	freeCreditMicros: z.int().nullish(),
	id: z.string(),
	isDefault: z.boolean(),
	maxConcurrentMachines: z.int(),
	maxCpus: z.int(),
	maxDiskGb: z.int().nullish(),
	maxEgressGb: z.int().nullish(),
	maxGroups: z.int(),
	maxMachines: z.int(),
	maxMemoryMb: z.int(),
	monthlyBudgetMicros: z.int().nullish(),
	monthlyFeeMicros: z.int(),
	name: z.string(),
	rateBaseHourMicros: z.int().nullish(),
	rateCpuHourMicros: z.int(),
	rateDiskGbHourMicros: z.int().nullish(),
	rateEgressGbMicros: z.int().nullish(),
	rateExecMicros: z.int(),
	rateMemoryGbHourMicros: z.int(),
	selfServe: z.boolean().nullish(),
	subOrganizations: z.boolean().nullish(),
});

const schemaAccountInfo = z.object({
	budgetRemainingMicros: z.int().nullish(),
	effectiveMaxConcurrentMachines: z.int().nullish(),
	effectiveMaxCpus: z.int(),
	effectiveMaxDiskGb: z.int(),
	effectiveMaxMachines: z.int(),
	effectiveMaxMemoryMb: z.int(),
	lowBalanceThresholdMicros: z.int().nullish(),
	monthlyBudgetMicros: z.int().nullish(),
	pendingPlanId: z.string().nullish(),
	periodCost: schemaCostBreakdown,
	periodUsage: schemaUsageResponse,
	plan: schemaPlanInfo.nullable().nullish(),
	prepaidCreditMicros: z.int().nullish(),
	runningMachines: z.int().nullish(),
	status: z.string(),
	subOrganizationSpendMicros: z.int().nullish(),
	tenantId: z.string(),
});

const schemaAvailablePlansResponse = z.object({
	available: z.array(schemaPlanInfo),
	current: schemaPlanInfo.nullable().nullish(),
});

const schemaIdleAction = z.string();

const schemaDiskDurability = z.string();

const schemaMachineResources = z.object({
	cpus: z.int().nullish(),
	diskDurability: schemaDiskDurability.nullable().nullish(),
	diskGb: z.int().nullish(),
	memoryMb: z.int().nullish(),
});

const schemaMachineInfo = z.object({
	arch: z.string().nullish(),
	autoStopSeconds: z.int().nullish(),
	branchGeneration: z.int().nullish(),
	branchable: z.boolean().nullish(),
	createdAt: z.string(),
	diskChainDepth: z.int().nullish(),
	ephemeral: z.boolean(),
	forkGeneration: z.int().nullish(),
	forkable: z.boolean().nullish(),
	id: z.string(),
	idleAction: schemaIdleAction.nullish(),
	lastActivityAt: z.string().nullish(),
	name: z.string().nullish(),
	nodeHeadroomMib: z.int().nullish(),
	parentMachineId: z.string().nullish(),
	ready: z.boolean().nullish(),
	readyAt: z.string().nullish(),
	resources: schemaMachineResources,
	rootBranchId: z.string().nullish(),
	rootCheckpointId: z.string().nullish(),
	state: z.string(),
	ttlSeconds: z.int().nullish(),
	updatedAt: z.string(),
});

const schemaPressureReading = z.object({
	fullAvg10: z.number(),
	fullAvg60: z.number(),
	someAvg10: z.number(),
	someAvg60: z.number(),
});

const schemaMachinePressure = z.object({
	cpu: schemaPressureReading,
	io: schemaPressureReading,
	memory: schemaPressureReading,
});

const schemaMachineMetricsResponse = z.object({
	at: z.string(),
	cpuLimitMillicpus: z.int().nullish(),
	cpuMillis: z.int().nullish(),
	diskGb: z.int().nullish(),
	diskUsedMb: z.int().nullish(),
	egressBytes: z.int().nullish(),
	machineId: z.string(),
	memoryLimitMb: z.int(),
	memoryMb: z.int().nullish(),
	pressure: schemaMachinePressure.nullable().nullish(),
	rssMb: z.int().nullish(),
	state: z.string(),
	vcpus: z.int(),
});

const schemaMachineUsageResponse = z.object({
	cost: schemaCostBreakdown,
	from: z.string(),
	machineId: z.string(),
	to: z.string(),
	usage: schemaUsageResponse,
});

const schemaMachineSessionInfo = z.object({
	createdAt: z.string(),
	id: z.string(),
	lastExecAt: z.string().nullish(),
	machineId: z.string(),
	status: z.string(),
});

const schemaMachineDeletionInfo = z.object({
	executionGone: z.boolean(),
	machineId: z.string(),
});

const schemaMachineJob = z.object({
	createdAt: z.string(),
	exitCode: z.int().nullish(),
	finishedAt: z.string().nullish(),
	id: z.string(),
	machineId: z.string(),
	state: z.string(),
	stderrBytes: z.int().nullish(),
	stdoutBytes: z.int().nullish(),
});

const schemaMachineJobList = z.object({ jobs: z.array(schemaMachineJob) });

const schemaPortableCheckpointInfo = z.object({
	arch: z.string(),
	createdAt: z.string(),
	engineVersion: z.string().nullish(),
	id: z.string(),
	machineDeleted: z.boolean().nullish(),
	machineId: z.string(),
	sizeBytes: z.int(),
	status: z.string(),
});

const schemaPortableCheckpointRestoreInfo = z.object({
	checkpointId: z.string(),
	machineId: z.string(),
	pausedCheckpointId: z.string().nullish(),
	pendingCheckpointId: z.string().nullish(),
	requestId: z.string(),
});

const operations = {
	'account.usage': operation(
		'account.usage',
		'GET',
		'/v1/usage',
		z.strictObject({}),
		schemaUsageResponse,
		'Read resource totals for the current usage period.',
	),
	'account.get': operation(
		'account.get',
		'GET',
		'/v1/account',
		z.strictObject({}),
		schemaAccountInfo,
		'Check the account plan, resource limits and current costs.',
	),
	'account.plans': operation(
		'account.plans',
		'GET',
		'/v1/account/plans',
		z.strictObject({}),
		schemaAvailablePlansResponse,
		'Compare available plans without changing the subscription.',
	),
	'machines.list': operation(
		'machines.list',
		'GET',
		'/v1/machines',
		z.strictObject({
			name: z.string().trim().min(1).optional(),
			label: z
				.array(z.string().regex(/^[^=]+=.*/))
				.min(1)
				.optional(),
		}),
		z.array(schemaMachineInfo),
		'List machines by name or matching labels.',
	),
	'machines.get': operation(
		'machines.get',
		'GET',
		'/v1/machines/{id}',
		z.strictObject({ id: identifier }),
		schemaMachineInfo,
		'Check the status and resources of a single machine.',
	),
	'machines.metrics': operation(
		'machines.metrics',
		'GET',
		'/v1/machines/{id}/metrics',
		z.strictObject({ id: identifier }),
		schemaMachineMetricsResponse,
		'Read a current CPU and memory snapshot.',
	),
	'machines.usage': operation(
		'machines.usage',
		'GET',
		'/v1/machines/{id}/usage',
		z.strictObject({ id: identifier }),
		schemaMachineUsageResponse,
		'Read a machine\u2019s metered usage and cost.',
	),
	'machines.sessions': operation(
		'machines.sessions',
		'GET',
		'/v1/machines/{id}/sessions',
		z.strictObject({ id: identifier }),
		z.array(schemaMachineSessionInfo),
		'List session identifiers and statuses without environment data.',
	),
	'machines.deletion': operation(
		'machines.deletion',
		'GET',
		'/v1/machines/{id}/deletion',
		z.strictObject({ id: identifier }),
		schemaMachineDeletionInfo,
		'Check whether a previous deletion has completed.',
	),
	'jobs.list': operation(
		'jobs.list',
		'GET',
		'/v1/machines/{id}/jobs',
		z.strictObject({ id: identifier }),
		schemaMachineJobList,
		'List job states on a machine.',
	),
	'jobs.get': operation(
		'jobs.get',
		'GET',
		'/v1/machines/{id}/jobs/{job_id}',
		z.strictObject({ id: identifier, job_id: identifier }),
		schemaMachineJob,
		'Check the latest state and exit code of a job.',
	),
	'checkpoints.list': operation(
		'checkpoints.list',
		'GET',
		'/v1/checkpoints',
		z.strictObject({}),
		z.array(schemaPortableCheckpointInfo),
		'List portable checkpoint metadata.',
	),
	'checkpoints.get': operation(
		'checkpoints.get',
		'GET',
		'/v1/checkpoints/{id}',
		z.strictObject({ id: identifier }),
		schemaPortableCheckpointInfo,
		'Check one portable checkpoint without returning its download link.',
	),
	'machines.checkpoints': operation(
		'machines.checkpoints',
		'GET',
		'/v1/machines/{id}/checkpoints',
		z.strictObject({ id: identifier }),
		z.array(schemaPortableCheckpointInfo),
		'List checkpoints for one machine.',
	),
	'checkpoints.restoreStatus': operation(
		'checkpoints.restoreStatus',
		'GET',
		'/v1/checkpoints/{id}/restores/{request_id}',
		z.strictObject({ id: identifier, request_id: identifier }),
		schemaPortableCheckpointRestoreInfo,
		'Check the machine assigned to a restore request.',
	),
};
export const smolmachinesEndpoints = {
	account: {
		usage: operations['account.usage'].endpoint,
		get: operations['account.get'].endpoint,
		plans: operations['account.plans'].endpoint,
	},
	machines: {
		list: operations['machines.list'].endpoint,
		get: operations['machines.get'].endpoint,
		metrics: operations['machines.metrics'].endpoint,
		usage: operations['machines.usage'].endpoint,
		sessions: operations['machines.sessions'].endpoint,
		deletion: operations['machines.deletion'].endpoint,
		checkpoints: operations['machines.checkpoints'].endpoint,
	},
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
	},
	checkpoints: {
		list: operations['checkpoints.list'].endpoint,
		get: operations['checkpoints.get'].endpoint,
		restoreStatus: operations['checkpoints.restoreStatus'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const smolmachinesEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const smolmachinesEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const smolmachinesEndpointInputSchemas = project('input');
export const smolmachinesEndpointOutputSchemas = project('output');
