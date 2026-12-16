import type { z } from 'zod';
import {
	reversecontactInputSchemas,
	reversecontactOutputSchemas,
} from './openapi-schema';
import type {
	ReversecontactOperationInputs,
	ReversecontactOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`lists.addMembers.create`, `invoices.list`).

export type ReversecontactEndpointInputs = ReversecontactOperationInputs;
export type ReversecontactEndpointOutputs = ReversecontactOperationOutputs;

export type {
	ReversecontactJsonValue,
	ReversecontactOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ReversecontactEndpointInputSchemas =
	reversecontactInputSchemas as unknown as Readonly<
		Record<keyof ReversecontactEndpointInputs, z.ZodType>
	>;

export const ReversecontactEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	reversecontactOutputSchemas as unknown as Readonly<
		Record<keyof ReversecontactEndpointOutputs, z.ZodType>
	>;
