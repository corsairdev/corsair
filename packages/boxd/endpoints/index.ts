import type { RequiredPluginEndpointMeta } from 'corsair/core';
import {
	createCheckpoint,
	deleteCheckpoint,
	listCheckpoints,
	restoreCheckpoint,
} from './checkpoints';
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
import {
	createProxy,
	deleteProxy,
	exposePort,
	listPorts,
	listProxies,
	setProxyPort,
	unexposePort,
} from './network';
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
	proxies: {
		list: createBoxdEndpoint(listProxies),
		create: createBoxdEndpoint(createProxy),
		setPort: createBoxdEndpoint(setProxyPort),
		delete: createBoxdEndpoint(deleteProxy),
	},
	ports: {
		list: createBoxdEndpoint(listPorts),
		expose: createBoxdEndpoint(exposePort),
		unexpose: createBoxdEndpoint(unexposePort),
	},
	checkpoints: {
		list: createBoxdEndpoint(listCheckpoints),
		create: createBoxdEndpoint(createCheckpoint),
		restore: createBoxdEndpoint(restoreCheckpoint),
		delete: createBoxdEndpoint(deleteCheckpoint),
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
