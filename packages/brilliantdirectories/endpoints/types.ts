import type { z } from 'zod';
import {
	brilliantdirectoriesInputSchemas,
	brilliantdirectoriesOutputSchemas,
} from './openapi-schema';
import type {
	BrilliantdirectoriesOperationInputs,
	BrilliantdirectoriesOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`albums.get.create`, `invoices.list`).

export type BrilliantdirectoriesEndpointInputs =
	BrilliantdirectoriesOperationInputs;
export type BrilliantdirectoriesEndpointOutputs =
	BrilliantdirectoriesOperationOutputs;

export type {
	BrilliantdirectoriesJsonValue,
	BrilliantdirectoriesOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BrilliantdirectoriesEndpointInputSchemas =
	brilliantdirectoriesInputSchemas as unknown as Readonly<
		Record<keyof BrilliantdirectoriesEndpointInputs, z.ZodType>
	>;

export const BrilliantdirectoriesEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	brilliantdirectoriesOutputSchemas as unknown as Readonly<
		Record<keyof BrilliantdirectoriesEndpointOutputs, z.ZodType>
	>;
