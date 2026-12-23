import type { z } from 'zod';
import {
	getleadsioInputSchemas,
	getleadsioOutputSchemas,
} from './openapi-schema';
import type {
	GetleadsioOperationInputs,
	GetleadsioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.getExport.create`, `invoices.list`).

export type GetleadsioEndpointInputs = GetleadsioOperationInputs;
export type GetleadsioEndpointOutputs = GetleadsioOperationOutputs;

export type {
	GetleadsioJsonValue,
	GetleadsioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GetleadsioEndpointInputSchemas =
	getleadsioInputSchemas as unknown as Readonly<
		Record<keyof GetleadsioEndpointInputs, z.ZodType>
	>;

export const GetleadsioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	getleadsioOutputSchemas as unknown as Readonly<
		Record<keyof GetleadsioEndpointOutputs, z.ZodType>
	>;
