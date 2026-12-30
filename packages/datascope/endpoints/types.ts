import type { z } from 'zod';
import {
	datascopeInputSchemas,
	datascopeOutputSchemas,
} from './openapi-schema';
import type {
	DatascopeOperationInputs,
	DatascopeOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Datascope operation name.

export type DatascopeEndpointInputs = DatascopeOperationInputs;
export type DatascopeEndpointOutputs = DatascopeOperationOutputs;

export type {
	DatascopeJsonValue,
	DatascopeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DatascopeEndpointInputSchemas =
	datascopeInputSchemas as unknown as Readonly<
		Record<keyof DatascopeEndpointInputs, z.ZodType>
	>;

export const DatascopeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	datascopeOutputSchemas as unknown as Readonly<
		Record<keyof DatascopeEndpointOutputs, z.ZodType>
	>;
