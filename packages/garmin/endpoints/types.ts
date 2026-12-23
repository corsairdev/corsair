import type { z } from 'zod';
import { garminInputSchemas, garminResultSchemas } from './openapi-schema';
import type {
	GarminOperationInputs,
	GarminOperationOutputs,
} from './operation-types';
import type {
	GarminSummariesListInput,
	GarminSummariesListOutput,
	GarminSummariesStatusInput,
	GarminSummariesStatusOutput,
} from './summaries';
import {
	GarminSummariesListInputSchema,
	GarminSummariesListOutputSchema,
	GarminSummariesStatusInputSchema,
	GarminSummariesStatusOutputSchema,
} from './summaries';

// Inputs and outputs of every operation, keyed by its Corsair name: the
// Personal API operations from Garmin's spec, plus the summaries operations
// for Garmin sign-in accounts (summaries.ts).

export type GarminEndpointInputs = GarminOperationInputs & {
	'summaries.list': GarminSummariesListInput;
	'summaries.status': GarminSummariesStatusInput;
};
export type GarminEndpointOutputs = GarminOperationOutputs & {
	'summaries.list': GarminSummariesListOutput;
	'summaries.status': GarminSummariesStatusOutput;
};

export type {
	GarminJsonValue,
	GarminOperationId,
} from './operation-types';

/** Adds the summaries schemas to a lazy record, keeping its getters lazy. */
function withSummaries(
	base: Readonly<Record<string, z.ZodType>>,
	summaries: Readonly<Record<'summaries.list' | 'summaries.status', z.ZodType>>,
): Readonly<Record<string, z.ZodType>> {
	return Object.defineProperties(
		{},
		{
			...Object.getOwnPropertyDescriptors(base),
			...Object.getOwnPropertyDescriptors(summaries),
		},
	);
}

/**
 * Every operation's zod schemas by id. Each Personal API key builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GarminEndpointInputSchemas = withSummaries(garminInputSchemas, {
	'summaries.list': GarminSummariesListInputSchema,
	'summaries.status': GarminSummariesStatusInputSchema,
}) as unknown as Readonly<Record<keyof GarminEndpointInputs, z.ZodType>>;

/** What each operation resolves with: the documented answer, no data, or (for a write) a landed write. */
export const GarminEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	withSummaries(garminResultSchemas, {
		'summaries.list': GarminSummariesListOutputSchema,
		'summaries.status': GarminSummariesStatusOutputSchema,
	}) as unknown as Readonly<Record<keyof GarminEndpointOutputs, z.ZodType>>;
