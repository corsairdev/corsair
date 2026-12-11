import type { z } from 'zod';
import type { DataverseOperationId } from './definitions';
import { dataverseOperations } from './definitions';
import type {
	DataverseOperationInputs,
	DataverseOperationOutputs,
} from './operations';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`records.list`, `tables.get`).

export type MicrosoftDataverseEndpointInputs = DataverseOperationInputs;
export type MicrosoftDataverseEndpointOutputs = DataverseOperationOutputs;
export type { DataverseOperationId };

type Schemas<K extends 'input' | 'output'> = {
	readonly [Id in DataverseOperationId]: (typeof dataverseOperations)[Id][K];
};

function pick<K extends 'input' | 'output'>(key: K): Schemas<K> {
	const result: Partial<Record<DataverseOperationId, z.ZodType>> = {};
	for (const id of Object.keys(dataverseOperations) as DataverseOperationId[]) {
		result[id] = dataverseOperations[id][key];
	}
	return result as Schemas<K>;
}

/** Every operation's input schema by id. */
export const MicrosoftDataverseEndpointInputSchemas = pick('input');

/** Every operation's output schema by id. */
export const MicrosoftDataverseEndpointOutputSchemas = pick('output');
