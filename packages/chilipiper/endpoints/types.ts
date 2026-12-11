import type { FileOutput } from 'corsair/http';
import type { z } from 'zod';
import {
	chilipiperInputSchemas,
	chilipiperOutputSchemas,
} from './openapi-schema';
import type {
	ChiliPiperJsonValue,
	ChiliPiperOperationInputs,
	ChiliPiperOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`assignmentTableDefinitions.create.create`, `invoices.list`).

export type ChiliPiperEndpointInputs = ChiliPiperOperationInputs;
type ExactOutput =
	| FileOutput
	| { text: string; contentType: string | null }
	| { success: true };

type AbsentResponseFields<Output> = Partial<
	Record<
		string extends keyof Output ? never : Exclude<keyof Output, 'success'>,
		never
	>
>;

export type ChiliPiperEndpointOutputs = {
	[Id in keyof ChiliPiperOperationOutputs]: ChiliPiperOperationOutputs[Id] extends ExactOutput
		? ChiliPiperOperationOutputs[Id]
		:
				| ChiliPiperOperationOutputs[Id]
				| ({
						success: true;
						unconfirmedResponse?: true;
						rawResponse?: ChiliPiperJsonValue;
				  } & AbsentResponseFields<ChiliPiperOperationOutputs[Id]>);
};

export type {
	ChiliPiperJsonValue,
	ChiliPiperOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ChiliPiperEndpointInputSchemas =
	chilipiperInputSchemas as unknown as Readonly<
		Record<keyof ChiliPiperEndpointInputs, z.ZodType>
	>;

export const ChiliPiperEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	chilipiperOutputSchemas as unknown as Readonly<
		Record<keyof ChiliPiperEndpointOutputs, z.ZodType>
	>;
