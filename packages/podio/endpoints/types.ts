import type { z } from 'zod';
import { podioInputSchemas, podioOutputSchemas } from './openapi-schema';
import type {
	PodioOperationInputs,
	PodioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`actions.get`, `appMarket.getShare`).

export type PodioEndpointInputs = PodioOperationInputs;
export type PodioEndpointOutputs = PodioOperationOutputs;

export type {
	PodioJsonValue,
	PodioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PodioEndpointInputSchemas =
	podioInputSchemas as unknown as Readonly<
		Record<keyof PodioEndpointInputs, z.ZodType>
	>;

export const PodioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	podioOutputSchemas as unknown as Readonly<
		Record<keyof PodioEndpointOutputs, z.ZodType>
	>;
