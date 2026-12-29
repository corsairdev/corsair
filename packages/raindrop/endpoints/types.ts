import type { z } from 'zod';
import { raindropInputSchemas, raindropOutputSchemas } from './openapi-schema';
import type {
	RaindropOperationInputs,
	RaindropOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`backups.create.create`, `invoices.list`).

export type RaindropEndpointInputs = RaindropOperationInputs;
export type RaindropEndpointOutputs = RaindropOperationOutputs;

export type {
	RaindropJsonValue,
	RaindropOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const RaindropEndpointInputSchemas =
	raindropInputSchemas as unknown as Readonly<
		Record<keyof RaindropEndpointInputs, z.ZodType>
	>;

export const RaindropEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	raindropOutputSchemas as unknown as Readonly<
		Record<keyof RaindropEndpointOutputs, z.ZodType>
	>;
