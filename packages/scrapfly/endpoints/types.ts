import type { z } from 'zod';
import { scrapflyInputSchemas, scrapflyOutputSchemas } from './openapi-schema';
import type {
	ScrapflyOperationInputs,
	ScrapflyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.get`, `screenshots.capture`).

export type ScrapflyEndpointInputs = ScrapflyOperationInputs;
export type ScrapflyEndpointOutputs = ScrapflyOperationOutputs;

export type {
	ScrapflyJsonValue,
	ScrapflyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ScrapflyEndpointInputSchemas =
	scrapflyInputSchemas as unknown as Readonly<
		Record<keyof ScrapflyEndpointInputs, z.ZodType>
	>;

export const ScrapflyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	scrapflyOutputSchemas as unknown as Readonly<
		Record<keyof ScrapflyEndpointOutputs, z.ZodType>
	>;
