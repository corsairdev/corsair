import type { z } from 'zod';
import { statsigInputSchemas, statsigOutputSchemas } from './openapi-schema';
import type {
	StatsigOperationInputs,
	StatsigOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type StatsigEndpointInputs = StatsigOperationInputs;
export type StatsigEndpointOutputs = StatsigOperationOutputs;

export type {
	StatsigJsonValue,
	StatsigOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const StatsigEndpointInputSchemas =
	statsigInputSchemas as unknown as Readonly<
		Record<keyof StatsigEndpointInputs, z.ZodType>
	>;

export const StatsigEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	statsigOutputSchemas as unknown as Readonly<
		Record<keyof StatsigEndpointOutputs, z.ZodType>
	>;
