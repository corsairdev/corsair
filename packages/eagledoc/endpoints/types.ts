import type { z } from 'zod';
import { eagledocInputSchemas, eagledocOutputSchemas } from './openapi-schema';
import type {
	EagleDocOperationInputs,
	EagleDocOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`businessKeys.list.create`, `invoices.list`).

export type EagleDocEndpointInputs = EagleDocOperationInputs;
export type EagleDocEndpointOutputs = EagleDocOperationOutputs;

export type {
	EagleDocJsonValue,
	EagleDocOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EagleDocEndpointInputSchemas =
	eagledocInputSchemas as unknown as Readonly<
		Record<keyof EagleDocEndpointInputs, z.ZodType>
	>;

export const EagleDocEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	eagledocOutputSchemas as unknown as Readonly<
		Record<keyof EagleDocEndpointOutputs, z.ZodType>
	>;
