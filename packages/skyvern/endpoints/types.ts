import type { z } from 'zod';
import { skyvernInputSchemas, skyvernOutputSchemas } from './openapi-schema';
import type {
	SkyvernOperationInputs,
	SkyvernOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agentRuns.listByAgent.create`, `invoices.list`).

export type SkyvernEndpointInputs = SkyvernOperationInputs;
export type SkyvernEndpointOutputs = SkyvernOperationOutputs;

export type {
	SkyvernJsonValue,
	SkyvernOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SkyvernEndpointInputSchemas =
	skyvernInputSchemas as unknown as Readonly<
		Record<keyof SkyvernEndpointInputs, z.ZodType>
	>;

export const SkyvernEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	skyvernOutputSchemas as unknown as Readonly<
		Record<keyof SkyvernEndpointOutputs, z.ZodType>
	>;
