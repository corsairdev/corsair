import type { z } from 'zod';
import { bluebeamInputSchemas, bluebeamOutputSchemas } from './openapi-schema';
import type {
	BluebeamOperationInputs,
	BluebeamOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`folderPermissions.get.create`, `invoices.list`).

export type BluebeamEndpointInputs = BluebeamOperationInputs;
export type BluebeamEndpointOutputs = BluebeamOperationOutputs;

export type {
	BluebeamJsonValue,
	BluebeamOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BluebeamEndpointInputSchemas =
	bluebeamInputSchemas as unknown as Readonly<
		Record<keyof BluebeamEndpointInputs, z.ZodType>
	>;

export const BluebeamEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	bluebeamOutputSchemas as unknown as Readonly<
		Record<keyof BluebeamEndpointOutputs, z.ZodType>
	>;
