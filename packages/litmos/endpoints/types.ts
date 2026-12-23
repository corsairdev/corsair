import type { z } from 'zod';
import { litmosInputSchemas, litmosOutputSchemas } from './openapi-schema';
import type {
	LitmosOperationInputs,
	LitmosOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`courseUsers.list.create`, `invoices.list`).

export type LitmosEndpointInputs = LitmosOperationInputs;
export type LitmosEndpointOutputs = LitmosOperationOutputs;

export type {
	LitmosJsonValue,
	LitmosOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LitmosEndpointInputSchemas =
	litmosInputSchemas as unknown as Readonly<
		Record<keyof LitmosEndpointInputs, z.ZodType>
	>;

export const LitmosEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	litmosOutputSchemas as unknown as Readonly<
		Record<keyof LitmosEndpointOutputs, z.ZodType>
	>;
