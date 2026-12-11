import type { z } from 'zod';
import {
	centralstationcrmInputSchemas,
	centralstationcrmOutputSchemas,
} from './openapi-schema';
import type {
	CentralStationCRMOperationInputs,
	CentralStationCRMOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activities.get.create`, `invoices.list`).

export type CentralStationCRMEndpointInputs = CentralStationCRMOperationInputs;
export type CentralStationCRMEndpointOutputs =
	CentralStationCRMOperationOutputs;

export type {
	CentralStationCRMJsonValue,
	CentralStationCRMOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CentralStationCRMEndpointInputSchemas =
	centralstationcrmInputSchemas as unknown as Readonly<
		Record<keyof CentralStationCRMEndpointInputs, z.ZodType>
	>;

export const CentralStationCRMEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	centralstationcrmOutputSchemas as unknown as Readonly<
		Record<keyof CentralStationCRMEndpointOutputs, z.ZodType>
	>;
