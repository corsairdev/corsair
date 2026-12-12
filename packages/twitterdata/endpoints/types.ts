import type { z } from 'zod';
import {
	twitterdataInputSchemas,
	twitterdataOutputSchemas,
} from './openapi-schema';
import type {
	TwitterdataOperationInputs,
	TwitterdataOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Twitterdata operation name.

export type TwitterdataEndpointInputs = TwitterdataOperationInputs;
export type TwitterdataEndpointOutputs = TwitterdataOperationOutputs;

export type {
	TwitterdataJsonValue,
	TwitterdataOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TwitterdataEndpointInputSchemas =
	twitterdataInputSchemas as unknown as Readonly<
		Record<keyof TwitterdataEndpointInputs, z.ZodType>
	>;

export const TwitterdataEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	twitterdataOutputSchemas as unknown as Readonly<
		Record<keyof TwitterdataEndpointOutputs, z.ZodType>
	>;
