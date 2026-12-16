import type { z } from 'zod';
import {
	veevavaultInputSchemas,
	veevavaultOutputSchemas,
} from './openapi-schema';
import type {
	VeevaVaultOperationInputs,
	VeevaVaultOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`attachments.create.create`, `invoices.list`).

export type VeevaVaultEndpointInputs = VeevaVaultOperationInputs;
export type VeevaVaultEndpointOutputs = VeevaVaultOperationOutputs;

export type {
	VeevaVaultJsonValue,
	VeevaVaultOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const VeevaVaultEndpointInputSchemas =
	veevavaultInputSchemas as unknown as Readonly<
		Record<keyof VeevaVaultEndpointInputs, z.ZodType>
	>;

export const VeevaVaultEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	veevavaultOutputSchemas as unknown as Readonly<
		Record<keyof VeevaVaultEndpointOutputs, z.ZodType>
	>;
