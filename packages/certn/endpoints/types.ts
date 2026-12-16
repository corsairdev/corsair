import type { z } from 'zod';
import { certnInputSchemas, certnOutputSchemas } from './openapi-schema';
import type {
	CertnOperationInputs,
	CertnOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Certn operation name.

export type CertnEndpointInputs = CertnOperationInputs;
export type CertnEndpointOutputs = CertnOperationOutputs;

export type {
	CertnJsonValue,
	CertnOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CertnEndpointInputSchemas =
	certnInputSchemas as unknown as Readonly<
		Record<keyof CertnEndpointInputs, z.ZodType>
	>;

export const CertnEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	certnOutputSchemas as unknown as Readonly<
		Record<keyof CertnEndpointOutputs, z.ZodType>
	>;
