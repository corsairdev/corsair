import type { z } from 'zod';
import {
	microsoftdefenderInputSchemas,
	microsoftdefenderOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftDefenderOperationInputs,
	MicrosoftDefenderOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MicrosoftDefenderEndpointInputs = MicrosoftDefenderOperationInputs;
export type MicrosoftDefenderEndpointOutputs =
	MicrosoftDefenderOperationOutputs;

export type {
	MicrosoftDefenderJsonValue,
	MicrosoftDefenderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftDefenderEndpointInputSchemas =
	microsoftdefenderInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftDefenderEndpointInputs, z.ZodType>
	>;

export const MicrosoftDefenderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftdefenderOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftDefenderEndpointOutputs, z.ZodType>
	>;
