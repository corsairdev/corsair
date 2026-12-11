import type { z } from 'zod';
import {
	sixtyfourInputSchemas,
	sixtyfourOutputSchemas,
} from './openapi-schema';
import type {
	SixtyfourOperationInputs,
	SixtyfourOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getBalance`, `account.getBalance`).

export type SixtyfourEndpointInputs = SixtyfourOperationInputs;
export type SixtyfourEndpointOutputs = SixtyfourOperationOutputs;

export type {
	SixtyfourJsonValue,
	SixtyfourOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SixtyfourEndpointInputSchemas =
	sixtyfourInputSchemas as unknown as Readonly<
		Record<keyof SixtyfourEndpointInputs, z.ZodType>
	>;

export const SixtyfourEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sixtyfourOutputSchemas as unknown as Readonly<
		Record<keyof SixtyfourEndpointOutputs, z.ZodType>
	>;
