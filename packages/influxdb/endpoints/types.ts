import type { z } from 'zod';
import { influxdbInputSchemas, influxdbOutputSchemas } from './openapi-schema';
import type {
	InfluxdbOperationInputs,
	InfluxdbOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type InfluxdbEndpointInputs = InfluxdbOperationInputs;
export type InfluxdbEndpointOutputs = InfluxdbOperationOutputs;

export type {
	InfluxdbJsonValue,
	InfluxdbOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const InfluxdbEndpointInputSchemas =
	influxdbInputSchemas as unknown as Readonly<
		Record<keyof InfluxdbEndpointInputs, z.ZodType>
	>;

export const InfluxdbEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	influxdbOutputSchemas as unknown as Readonly<
		Record<keyof InfluxdbEndpointOutputs, z.ZodType>
	>;
