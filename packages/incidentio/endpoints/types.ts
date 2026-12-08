import type { z } from 'zod';
import {
	incidentioInputSchemas,
	incidentioOutputSchemas,
} from './openapi-schema';
import type {
	IncidentIOOperationInputs,
	IncidentIOOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type IncidentIOEndpointInputs = IncidentIOOperationInputs;
export type IncidentIOEndpointOutputs = IncidentIOOperationOutputs;

export type {
	IncidentIOJsonValue,
	IncidentIOOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const IncidentIOEndpointInputSchemas =
	incidentioInputSchemas as unknown as Readonly<
		Record<keyof IncidentIOEndpointInputs, z.ZodType>
	>;

export const IncidentIOEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	incidentioOutputSchemas as unknown as Readonly<
		Record<keyof IncidentIOEndpointOutputs, z.ZodType>
	>;
