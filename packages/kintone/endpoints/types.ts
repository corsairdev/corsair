import type { z } from 'zod';
import { kintoneInputSchemas, kintoneOutputSchemas } from './openapi-schema';
import type {
	KintoneOperationInputs,
	KintoneOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`appPreview.addFields.create`, `invoices.list`).

export type KintoneEndpointInputs = KintoneOperationInputs;
export type KintoneEndpointOutputs = KintoneOperationOutputs;

export type {
	KintoneJsonValue,
	KintoneOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const KintoneEndpointInputSchemas =
	kintoneInputSchemas as unknown as Readonly<
		Record<keyof KintoneEndpointInputs, z.ZodType>
	>;

export const KintoneEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	kintoneOutputSchemas as unknown as Readonly<
		Record<keyof KintoneEndpointOutputs, z.ZodType>
	>;
