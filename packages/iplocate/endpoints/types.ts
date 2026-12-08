import type { z } from 'zod';
import { iplocateInputSchemas, iplocateOutputSchemas } from './openapi-schema';
import type {
	IPLocateOperationInputs,
	IPLocateOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type IPLocateEndpointInputs = IPLocateOperationInputs;
export type IPLocateEndpointOutputs = IPLocateOperationOutputs;

export type {
	IPLocateJsonValue,
	IPLocateOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IPLocateEndpointInputSchemas =
	iplocateInputSchemas as unknown as Readonly<
		Record<keyof IPLocateEndpointInputs, z.ZodType>
	>;

export const IPLocateEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	iplocateOutputSchemas as unknown as Readonly<
		Record<keyof IPLocateEndpointOutputs, z.ZodType>
	>;
