import type { z } from 'zod';
import { signnowInputSchemas, signnowOutputSchemas } from './openapi-schema';
import type {
	SignNowOperationInputs,
	SignNowOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SignNowEndpointInputs = SignNowOperationInputs;
export type SignNowEndpointOutputs = SignNowOperationOutputs;

export type {
	SignNowJsonValue,
	SignNowOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SignNowEndpointInputSchemas =
	signnowInputSchemas as unknown as Readonly<
		Record<keyof SignNowEndpointInputs, z.ZodType>
	>;

export const SignNowEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	signnowOutputSchemas as unknown as Readonly<
		Record<keyof SignNowEndpointOutputs, z.ZodType>
	>;
