import type { z } from 'zod';
import { gleanInputSchemas, gleanOutputSchemas } from './openapi-schema';
import type {
	GleanOperationInputs,
	GleanOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`adminIdpGroups.get.create`, `invoices.list`).

export type GleanEndpointInputs = GleanOperationInputs;
export type GleanEndpointOutputs = GleanOperationOutputs;

export type {
	GleanJsonValue,
	GleanOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GleanEndpointInputSchemas =
	gleanInputSchemas as unknown as Readonly<
		Record<keyof GleanEndpointInputs, z.ZodType>
	>;

export const GleanEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	gleanOutputSchemas as unknown as Readonly<
		Record<keyof GleanEndpointOutputs, z.ZodType>
	>;
