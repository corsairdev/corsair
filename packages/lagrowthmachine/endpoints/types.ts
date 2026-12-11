import type { z } from 'zod';
import {
	lagrowthmachineInputSchemas,
	lagrowthmachineOutputSchemas,
} from './openapi-schema';
import type {
	LaGrowthMachineOperationInputs,
	LaGrowthMachineOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`audiences.get.create`, `invoices.list`).

export type LaGrowthMachineEndpointInputs = LaGrowthMachineOperationInputs;
export type LaGrowthMachineEndpointOutputs = LaGrowthMachineOperationOutputs;

export type {
	LaGrowthMachineJsonValue,
	LaGrowthMachineOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LaGrowthMachineEndpointInputSchemas =
	lagrowthmachineInputSchemas as unknown as Readonly<
		Record<keyof LaGrowthMachineEndpointInputs, z.ZodType>
	>;

export const LaGrowthMachineEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	lagrowthmachineOutputSchemas as unknown as Readonly<
		Record<keyof LaGrowthMachineEndpointOutputs, z.ZodType>
	>;
