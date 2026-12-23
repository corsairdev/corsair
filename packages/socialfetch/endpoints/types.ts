import type { z } from 'zod';
import type {
	SocialfetchEndpointInputs,
	SocialfetchEndpointOutputs,
} from './generated/operation-types';
import { socialfetchOperationIds } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';

export type {
	SocialfetchEndpointInputs,
	SocialfetchEndpointOutputs,
	SocialfetchOperationId,
} from './generated/operation-types';

/** By operation name. Each schema is built when it is first read. */
function lazySchemas(build: (id: string) => z.ZodType) {
	return Object.defineProperties(
		{},
		Object.fromEntries(
			socialfetchOperationIds.map((id) => [
				id,
				{ enumerable: true, get: () => build(id) },
			]),
		),
	);
}

export const SocialfetchEndpointInputSchemas = lazySchemas(
	inputSchema,
) as Readonly<Record<keyof SocialfetchEndpointInputs, z.ZodType>>;

export const SocialfetchEndpointOutputSchemas = lazySchemas(
	outputSchema,
) as Readonly<Record<keyof SocialfetchEndpointOutputs, z.ZodType>>;
