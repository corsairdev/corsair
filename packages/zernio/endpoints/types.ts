import type { z } from 'zod';
import { zernioInputSchemas, zernioOutputSchemas } from './openapi-schema';
import type {
	ZernioOperationInputs,
	ZernioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZernioEndpointInputs = ZernioOperationInputs;
export type ZernioEndpointOutputs = ZernioOperationOutputs;

export type {
	ZernioJsonValue,
	ZernioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZernioEndpointInputSchemas =
	zernioInputSchemas as unknown as Readonly<
		Record<keyof ZernioEndpointInputs, z.ZodType>
	>;

export const ZernioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zernioOutputSchemas as unknown as Readonly<
		Record<keyof ZernioEndpointOutputs, z.ZodType>
	>;
