import type {
	NeonOperationInputs,
	NeonOperationOutputs,
} from './generated/operation-types';
import { neonEndpointSchemas } from './index';

export type {
	NeonOperationId,
	NeonOperationInputs,
	NeonOperationOutputs,
} from './generated/operation-types';

/** The input of any Neon operation (by `group.name`). */
export type NeonEndpointInputs = NeonOperationInputs;
export type NeonEndpointOutputs = NeonOperationOutputs;
export type NeonEndpointInput = NeonOperationInputs[keyof NeonOperationInputs];
export type NeonEndpointOutput =
	NeonOperationOutputs[keyof NeonOperationOutputs];

/**
 * Input and output schemas by `group.name`. Generated operations build theirs
 * from Neon's OpenAPI description on first use (endpoints/openapi-schema.ts);
 * the sql group's are written by hand (endpoints/sql.ts).
 */
export { neonEndpointSchemas as NeonEndpointSchemas } from './index';

export function NeonEndpointInputSchemas(id: keyof typeof neonEndpointSchemas) {
	return neonEndpointSchemas[id].input;
}

export function NeonEndpointOutputSchemas(
	id: keyof typeof neonEndpointSchemas,
) {
	return neonEndpointSchemas[id].output;
}
