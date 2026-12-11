import type { z } from 'zod';
import {
	zendesksellInputSchemas,
	zendesksellOutputSchemas,
} from './openapi-schema';
import type {
	ZendeskSellOperationInputs,
	ZendeskSellOperationOutputs,
} from './operation-types';

// Input and output types keyed by the operation name.

export type ZendeskSellEndpointInputs = ZendeskSellOperationInputs;

import type { ZendeskSellEmptySuccess } from './operations';
export type ZendeskSellEndpointOutputs = {
	[Id in keyof ZendeskSellOperationOutputs]:
		| ZendeskSellOperationOutputs[Id]
		| ZendeskSellEmptySuccess;
};

export type {
	ZendeskSellJsonValue,
	ZendeskSellOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZendeskSellEndpointInputSchemas =
	zendesksellInputSchemas as unknown as Readonly<
		Record<keyof ZendeskSellEndpointInputs, z.ZodType>
	>;

export const ZendeskSellEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zendesksellOutputSchemas as unknown as Readonly<
		Record<keyof ZendeskSellEndpointOutputs, z.ZodType>
	>;
