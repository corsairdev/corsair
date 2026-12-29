import type { z } from 'zod';
import { tsheetsInputSchemas, tsheetsOutputSchemas } from './openapi-schema';
import type {
	TsheetsOperationInputs,
	TsheetsOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Tsheets operation name.

export type TsheetsEndpointInputs = TsheetsOperationInputs;
export type TsheetsEndpointOutputs = TsheetsOperationOutputs;

export type {
	TsheetsJsonValue,
	TsheetsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TsheetsEndpointInputSchemas =
	tsheetsInputSchemas as unknown as Readonly<
		Record<keyof TsheetsEndpointInputs, z.ZodType>
	>;

export const TsheetsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tsheetsOutputSchemas as unknown as Readonly<
		Record<keyof TsheetsEndpointOutputs, z.ZodType>
	>;
