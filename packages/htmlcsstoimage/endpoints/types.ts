import type { z } from 'zod';
import {
	htmlcsstoimageInputSchemas,
	htmlcsstoimageOutputSchemas,
} from './openapi-schema';
import type {
	HtmlCssToImageOperationInputs,
	HtmlCssToImageOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by the operation name.

export type HtmlCssToImageEndpointInputs = HtmlCssToImageOperationInputs;
export type HtmlCssToImageEndpointOutputs = HtmlCssToImageOperationOutputs;

export type {
	HtmlCssToImageJsonValue,
	HtmlCssToImageOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HtmlCssToImageEndpointInputSchemas =
	htmlcsstoimageInputSchemas as unknown as Readonly<
		Record<keyof HtmlCssToImageEndpointInputs, z.ZodType>
	>;

export const HtmlCssToImageEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	htmlcsstoimageOutputSchemas as unknown as Readonly<
		Record<keyof HtmlCssToImageEndpointOutputs, z.ZodType>
	>;
