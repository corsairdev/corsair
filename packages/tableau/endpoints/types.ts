import type { z } from 'zod';
import { tableauInputSchemas, tableauOutputSchemas } from './openapi-schema';
import type {
	TableauOperationInputs,
	TableauOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type TableauEndpointInputs = TableauOperationInputs;
export type TableauEndpointOutputs = TableauOperationOutputs;

export type {
	TableauJsonValue,
	TableauOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TableauEndpointInputSchemas =
	tableauInputSchemas as unknown as Readonly<
		Record<keyof TableauEndpointInputs, z.ZodType>
	>;

export const TableauEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tableauOutputSchemas as unknown as Readonly<
		Record<keyof TableauEndpointOutputs, z.ZodType>
	>;
