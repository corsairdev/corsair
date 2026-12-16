import type { z } from 'zod';
import {
	docsautomatorInputSchemas,
	docsautomatorOutputSchemas,
} from './openapi-schema';
import type {
	DocsAutomatorOperationInputs,
	DocsAutomatorOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`documents.getJob.create`, `invoices.list`).

export type DocsAutomatorEndpointInputs = DocsAutomatorOperationInputs;
export type DocsAutomatorEndpointOutputs = DocsAutomatorOperationOutputs;

export type {
	DocsAutomatorJsonValue,
	DocsAutomatorOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DocsAutomatorEndpointInputSchemas =
	docsautomatorInputSchemas as unknown as Readonly<
		Record<keyof DocsAutomatorEndpointInputs, z.ZodType>
	>;

export const DocsAutomatorEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	docsautomatorOutputSchemas as unknown as Readonly<
		Record<keyof DocsAutomatorEndpointOutputs, z.ZodType>
	>;
