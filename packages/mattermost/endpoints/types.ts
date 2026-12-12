import type { z } from 'zod';
import {
	mattermostInputSchemas,
	mattermostOutputSchemas,
} from './openapi-schema';
import type {
	MattermostOperationInputs,
	MattermostOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Mattermost operation name.

export type MattermostEndpointInputs = MattermostOperationInputs;
export type MattermostEndpointOutputs = MattermostOperationOutputs;

export type {
	MattermostJsonValue,
	MattermostOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MattermostEndpointInputSchemas =
	mattermostInputSchemas as unknown as Readonly<
		Record<keyof MattermostEndpointInputs, z.ZodType>
	>;

export const MattermostEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mattermostOutputSchemas as unknown as Readonly<
		Record<keyof MattermostEndpointOutputs, z.ZodType>
	>;
