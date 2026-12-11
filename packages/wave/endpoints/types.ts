import type { z } from 'zod';
import { waveInputSchemas, waveOutputSchemas } from './openapi-schema';
import type {
	WaveOperationInputs,
	WaveOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.archive.create`, `invoices.list`).

export type WaveEndpointInputs = WaveOperationInputs;
export type WaveEndpointOutputs = WaveOperationOutputs;

export type {
	WaveJsonValue,
	WaveOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WaveEndpointInputSchemas = waveInputSchemas as unknown as Readonly<
	Record<keyof WaveEndpointInputs, z.ZodType>
>;

export const WaveEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	waveOutputSchemas as unknown as Readonly<
		Record<keyof WaveEndpointOutputs, z.ZodType>
	>;
