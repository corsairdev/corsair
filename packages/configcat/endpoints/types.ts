import type { z } from 'zod';
import {
	configcatInputSchemas,
	configcatOutputSchemas,
} from './openapi-schema';
import type {
	ConfigCatOperationInputs,
	ConfigCatOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`settings.create`, `settings.list`).

export type ConfigCatEndpointInputs = ConfigCatOperationInputs;
export type ConfigCatEndpointOutputs = ConfigCatOperationOutputs;

export type {
	ConfigCatJsonValue,
	ConfigCatOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ConfigCatEndpointInputSchemas =
	configcatInputSchemas as unknown as Readonly<
		Record<keyof ConfigCatEndpointInputs, z.ZodType>
	>;

export const ConfigCatEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	configcatOutputSchemas as unknown as Readonly<
		Record<keyof ConfigCatEndpointOutputs, z.ZodType>
	>;
