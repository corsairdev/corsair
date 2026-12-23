import type { z } from 'zod';
import { fleetioInputSchemas, fleetioOutputSchemas } from './openapi-schema';
import type {
	FleetioOperationInputs,
	FleetioOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Fleetio operation name.

export type FleetioEndpointInputs = FleetioOperationInputs;
export type FleetioEndpointOutputs = FleetioOperationOutputs;

export type {
	FleetioJsonValue,
	FleetioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FleetioEndpointInputSchemas =
	fleetioInputSchemas as unknown as Readonly<
		Record<keyof FleetioEndpointInputs, z.ZodType>
	>;

export const FleetioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fleetioOutputSchemas as unknown as Readonly<
		Record<keyof FleetioEndpointOutputs, z.ZodType>
	>;
