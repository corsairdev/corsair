import type { z } from 'zod';
import {
	microsofttodoInputSchemas,
	microsofttodoOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftTodoOperationInputs,
	MicrosoftTodoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MicrosoftTodoEndpointInputs = MicrosoftTodoOperationInputs;
export type MicrosoftTodoEndpointOutputs = MicrosoftTodoOperationOutputs;

export type {
	MicrosoftTodoJsonValue,
	MicrosoftTodoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftTodoEndpointInputSchemas =
	microsofttodoInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftTodoEndpointInputs, z.ZodType>
	>;

export const MicrosoftTodoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsofttodoOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftTodoEndpointOutputs, z.ZodType>
	>;
