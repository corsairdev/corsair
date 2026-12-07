import type { z } from 'zod';
import {
	magicpatternsInputSchemas,
	magicpatternsOutputSchemas,
} from './json-schema';
import type {
	MagicpatternsOperationInputs,
	MagicpatternsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`files.list`, `projects.list`).
export type MagicpatternsEndpointInputs = MagicpatternsOperationInputs;
export type MagicpatternsEndpointOutputs = MagicpatternsOperationOutputs;

export type {
	MagicpatternsJsonValue,
	MagicpatternsOperationId,
} from './operation-types';

// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters lazyRecord adds, so the record looks like a plain string map.
// schema.test.ts checks every id is present.
/**
 * Every operation's zod schemas by id. Each entry is a getter that builds its
 * schema on first read; see endpoints/json-schema.ts.
 */
export const MagicpatternsEndpointInputSchemas =
	magicpatternsInputSchemas as unknown as Readonly<
		Record<keyof MagicpatternsEndpointInputs, z.ZodType>
	>;

export const MagicpatternsEndpointOutputSchemas =
	magicpatternsOutputSchemas as unknown as Readonly<
		Record<keyof MagicpatternsEndpointOutputs, z.ZodType>
	>;
