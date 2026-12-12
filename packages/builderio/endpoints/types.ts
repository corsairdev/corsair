import type { z } from 'zod';
import {
	builderioInputSchemas,
	builderioOutputSchemas,
} from './openapi-schema';
import type {
	BuilderioOperationInputs,
	BuilderioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`entries.create.create`, `invoices.list`).

export type BuilderioEndpointInputs = BuilderioOperationInputs;
export type BuilderioEndpointOutputs = BuilderioOperationOutputs;

export type {
	BuilderioJsonValue,
	BuilderioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BuilderioEndpointInputSchemas =
	builderioInputSchemas as unknown as Readonly<
		Record<keyof BuilderioEndpointInputs, z.ZodType>
	>;

export const BuilderioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	builderioOutputSchemas as unknown as Readonly<
		Record<keyof BuilderioEndpointOutputs, z.ZodType>
	>;
