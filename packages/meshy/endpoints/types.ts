import type { z } from 'zod';
import { meshyInputSchemas, meshyOutputSchemas } from './openapi-schema';
import type {
	MeshyOperationInputs,
	MeshyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`tasks.delete.create`, `invoices.list`).

export type MeshyEndpointInputs = MeshyOperationInputs;
export type MeshyEndpointOutputs = MeshyOperationOutputs;

export type {
	MeshyJsonValue,
	MeshyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MeshyEndpointInputSchemas =
	meshyInputSchemas as unknown as Readonly<
		Record<keyof MeshyEndpointInputs, z.ZodType>
	>;

export const MeshyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	meshyOutputSchemas as unknown as Readonly<
		Record<keyof MeshyEndpointOutputs, z.ZodType>
	>;
