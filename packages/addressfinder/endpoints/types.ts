import type { z } from 'zod';
import {
	addressfinderInputSchemas,
	addressfinderOutputSchemas,
} from './openapi-schema';
import type {
	AddressfinderOperationInputs,
	AddressfinderOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AddressfinderEndpointInputs = AddressfinderOperationInputs;
export type AddressfinderEndpointOutputs = AddressfinderOperationOutputs;

export type {
	AddressfinderJsonValue,
	AddressfinderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AddressfinderEndpointInputSchemas =
	addressfinderInputSchemas as unknown as Readonly<
		Record<keyof AddressfinderEndpointInputs, z.ZodType>
	>;

export const AddressfinderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	addressfinderOutputSchemas as unknown as Readonly<
		Record<keyof AddressfinderEndpointOutputs, z.ZodType>
	>;
