import type { z } from 'zod';
import { ironcladInputSchemas, ironcladOutputSchemas } from './openapi-schema';
import type {
	IroncladOperationInputs,
	IroncladOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type IroncladEndpointInputs = IroncladOperationInputs;
export type IroncladEndpointOutputs = IroncladOperationOutputs;

export type {
	IroncladJsonValue,
	IroncladOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IroncladEndpointInputSchemas =
	ironcladInputSchemas as unknown as Readonly<
		Record<keyof IroncladEndpointInputs, z.ZodType>
	>;

export const IroncladEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ironcladOutputSchemas as unknown as Readonly<
		Record<keyof IroncladEndpointOutputs, z.ZodType>
	>;
