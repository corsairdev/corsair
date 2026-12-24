import type { ApiRequestOptions } from 'corsair/http';
import data from './discovery.json';
import type { OperationId } from './types';

export type Shape = {
	type?: string;
	ref?: string;
	description?: string;
	format?: string;
	enum?: string[];
	minimum?: string | number;
	maximum?: string | number;
	minLength?: number;
	maxLength?: number;
	minItems?: number;
	maxItems?: number;
	pattern?: string;
	oneOf?: string[][];
	uniqueItems?: boolean;
	stripFields?: string[];
	exclusiveBounds?: boolean;
	properties?: Record<string, Shape>;
	required?: string[];
	items?: Shape;
	additionalProperties?: boolean | Shape;
};

export type Operation = {
	specId: string;
	method: ApiRequestOptions['method'];
	base: string;
	path: string;
	params: Record<string, string>;
	input: Shape;
	output: Shape;
	risk: 'read' | 'write' | 'destructive';
	description: string;
	scopes: string[];
	/** `accept` and `maxSize` (bytes) are what Google's Discovery document allows for the upload. */
	upload?: { base: string; path: string; accept: string[]; maxSize: number };
	download?: boolean;
	downloadAlt?: boolean;
	accept?: string;
	errorField?: string;
	exclusiveInput?: string[][];
	empty?: boolean;
	emptyWhen?: string;
	timeout?: number;
};

export const discovery = data as {
	scopes: string[];
	operations: Record<OperationId, Operation>;
	inputDefinitions: Record<string, Shape>;
	outputDefinitions: Record<string, Shape>;
};
export const operationIds = Object.keys(discovery.operations) as OperationId[];

export function metaFor(id: OperationId) {
	const operation = discovery.operations[id];
	return { riskLevel: operation.risk, description: operation.description };
}
