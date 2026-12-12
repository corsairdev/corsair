import type { z } from 'zod';
import { zenefitsInputSchemas, zenefitsOutputSchemas } from './openapi-schema';
import type {
	ZenefitsOperationInputs,
	ZenefitsOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Zenefits operation name.

export type ZenefitsEndpointInputs = ZenefitsOperationInputs;
export type ZenefitsEndpointOutputs = ZenefitsOperationOutputs;

export type {
	ZenefitsJsonValue,
	ZenefitsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZenefitsEndpointInputSchemas =
	zenefitsInputSchemas as unknown as Readonly<
		Record<keyof ZenefitsEndpointInputs, z.ZodType>
	>;

export const ZenefitsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zenefitsOutputSchemas as unknown as Readonly<
		Record<keyof ZenefitsEndpointOutputs, z.ZodType>
	>;
