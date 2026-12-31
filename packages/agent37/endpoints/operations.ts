import { execSandbox } from './exec';
import { readFile, writeFile } from './files';
import { publishPort } from './ports';
import {
	createSandbox,
	deleteSandbox,
	forkSandbox,
	getSandbox,
	listSandboxes,
	restartSandbox,
	sleepSandbox,
	startSandbox,
	stopSandbox,
} from './sandboxes';
import { createTemplate } from './templates';

/** Every operation. The endpoint tree, metadata and schemas come from this. */
export const operations = [
	listSandboxes,
	getSandbox,
	createSandbox,
	startSandbox,
	stopSandbox,
	sleepSandbox,
	restartSandbox,
	forkSandbox,
	deleteSandbox,
	execSandbox,
	writeFile,
	readFile,
	createTemplate,
	publishPort,
] as const;

export function operationKey(operation: {
	group: string;
	name: string;
}): string {
	return `${operation.group}.${operation.name}`;
}
