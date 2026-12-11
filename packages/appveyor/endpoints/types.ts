import type { z } from 'zod';
import { appveyorInputSchemas, appveyorOutputSchemas } from './openapi-schema';
import type {
	AppVeyorOperationInputs,
	AppVeyorOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type AppVeyorEndpointInputs = AppVeyorOperationInputs;
export type AppVeyorEndpointOutputs = AppVeyorOperationOutputs;

export type {
	AppVeyorJsonValue,
	AppVeyorOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AppVeyorEndpointInputSchemas =
	appveyorInputSchemas as unknown as Readonly<
		Record<keyof AppVeyorEndpointInputs, z.ZodType>
	>;

export const AppVeyorEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	appveyorOutputSchemas as unknown as Readonly<
		Record<keyof AppVeyorEndpointOutputs, z.ZodType>
	>;
