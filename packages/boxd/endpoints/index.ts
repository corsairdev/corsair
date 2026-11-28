import type { RequiredPluginEndpointMeta } from 'corsair/core';
import {
	downloadFile,
	listFiles,
	makeDirectory,
	removeFile,
	statFile,
	uploadFile,
} from './files';
import {
	createMachine,
	deleteMachine,
	execMachine,
	forkMachine,
	getMachineOp,
	hibernateMachine,
	listMachines,
	pauseMachine,
	resumeMachine,
	startMachine,
	stopMachine,
	updateMachineLabels,
	waitUntilReadyMachine,
	wakeMachine,
} from './machines';
import { boxdOperations } from './operations';
import { createBoxdEndpoint, operationKey } from './shared';
import {
	createSnapshot,
	deleteSnapshot,
	getSnapshot,
	listSnapshots,
} from './snapshots';

export const boxdEndpointsNested = {
	machines: {
		list: createBoxdEndpoint(listMachines),
		get: createBoxdEndpoint(getMachineOp),
		create: createBoxdEndpoint(createMachine),
		delete: createBoxdEndpoint(deleteMachine),
		start: createBoxdEndpoint(startMachine),
		stop: createBoxdEndpoint(stopMachine),
		pause: createBoxdEndpoint(pauseMachine),
		resume: createBoxdEndpoint(resumeMachine),
		hibernate: createBoxdEndpoint(hibernateMachine),
		wake: createBoxdEndpoint(wakeMachine),
		fork: createBoxdEndpoint(forkMachine),
		waitUntilReady: createBoxdEndpoint(waitUntilReadyMachine),
		updateLabels: createBoxdEndpoint(updateMachineLabels),
		exec: createBoxdEndpoint(execMachine),
	},
	files: {
		upload: createBoxdEndpoint(uploadFile),
		download: createBoxdEndpoint(downloadFile),
		list: createBoxdEndpoint(listFiles),
		stat: createBoxdEndpoint(statFile),
		makeDirectory: createBoxdEndpoint(makeDirectory),
		remove: createBoxdEndpoint(removeFile),
	},
	snapshots: {
		list: createBoxdEndpoint(listSnapshots),
		get: createBoxdEndpoint(getSnapshot),
		create: createBoxdEndpoint(createSnapshot),
		delete: createBoxdEndpoint(deleteSnapshot),
	},
} as const;

// Object.fromEntries widens keys to string; the entries mirror
// boxdEndpointsNested 1:1 (checked by endpoints.test.ts).
export const boxdEndpointMeta = Object.fromEntries(
	boxdOperations.map((operation) => [
		operationKey(operation),
		{
			riskLevel: operation.riskLevel,
			irreversible: operation.irreversible,
			description: operation.description,
		},
	]),
) as RequiredPluginEndpointMeta<typeof boxdEndpointsNested>;

export const boxdEndpointSchemas = Object.fromEntries(
	boxdOperations.map((operation) => [
		operationKey(operation),
		{ input: operation.input, output: operation.output },
	]),
);

export { boxdOperations } from './operations';
export * from './types';
