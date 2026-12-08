import type { z } from 'zod';
import { auth0InputSchemas, auth0OutputSchemas } from './openapi-schema';
import type {
	Auth0OperationInputs,
	Auth0OperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type Auth0EndpointInputs = Auth0OperationInputs;
export type Auth0EndpointOutputs = Auth0OperationOutputs;

export type {
	Auth0JsonValue,
	Auth0OperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const Auth0EndpointInputSchemas =
	auth0InputSchemas as unknown as Readonly<
		Record<keyof Auth0EndpointInputs, z.ZodType>
	>;

export const Auth0EndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	auth0OutputSchemas as unknown as Readonly<
		Record<keyof Auth0EndpointOutputs, z.ZodType>
	>;
