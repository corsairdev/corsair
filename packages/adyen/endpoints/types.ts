import type { z } from 'zod';
import { adyenInputSchemas, adyenOutputSchemas } from './openapi-schema';
import type {
	AdyenOperationInputs,
	AdyenOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AdyenEndpointInputs = AdyenOperationInputs;
export type AdyenEndpointOutputs = AdyenOperationOutputs;

export type {
	AdyenJsonValue,
	AdyenOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AdyenEndpointInputSchemas =
	adyenInputSchemas as unknown as Readonly<
		Record<keyof AdyenEndpointInputs, z.ZodType>
	>;

export const AdyenEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	adyenOutputSchemas as unknown as Readonly<
		Record<keyof AdyenEndpointOutputs, z.ZodType>
	>;
