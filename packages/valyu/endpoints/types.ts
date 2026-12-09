import type { z } from 'zod';
import { valyuInputSchemas, valyuOutputSchemas } from './openapi-schema';
import type {
	ValyuOperationInputs,
	ValyuOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`batches.addTasks.create`, `invoices.list`).

export type ValyuEndpointInputs = ValyuOperationInputs;
export type ValyuEndpointOutputs = ValyuOperationOutputs;

export type {
	ValyuJsonValue,
	ValyuOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ValyuEndpointInputSchemas =
	valyuInputSchemas as unknown as Readonly<
		Record<keyof ValyuEndpointInputs, z.ZodType>
	>;

export const ValyuEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	valyuOutputSchemas as unknown as Readonly<
		Record<keyof ValyuEndpointOutputs, z.ZodType>
	>;
