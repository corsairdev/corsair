import type { z } from 'zod';
import {
	docupilotInputSchemas,
	docupilotOutputSchemas,
} from './openapi-schema';
import type {
	DocupilotOperationInputs,
	DocupilotOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`batches.cancel.create`, `invoices.list`).

export type DocupilotEndpointInputs = DocupilotOperationInputs;
export type DocupilotEndpointOutputs = DocupilotOperationOutputs;

export type {
	DocupilotJsonValue,
	DocupilotOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DocupilotEndpointInputSchemas =
	docupilotInputSchemas as unknown as Readonly<
		Record<keyof DocupilotEndpointInputs, z.ZodType>
	>;

export const DocupilotEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	docupilotOutputSchemas as unknown as Readonly<
		Record<keyof DocupilotEndpointOutputs, z.ZodType>
	>;
