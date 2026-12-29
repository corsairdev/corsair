import type { z } from 'zod';
import { filescomInputSchemas, filescomOutputSchemas } from './openapi-schema';
import type {
	FilesComOperationInputs,
	FilesComOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FilesComEndpointInputs = FilesComOperationInputs;
export type FilesComEndpointOutputs = FilesComOperationOutputs;

export type {
	FilesComJsonValue,
	FilesComOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FilesComEndpointInputSchemas =
	filescomInputSchemas as unknown as Readonly<
		Record<keyof FilesComEndpointInputs, z.ZodType>
	>;

export const FilesComEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	filescomOutputSchemas as unknown as Readonly<
		Record<keyof FilesComEndpointOutputs, z.ZodType>
	>;
