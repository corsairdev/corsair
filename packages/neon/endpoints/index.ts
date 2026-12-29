import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import {
	neonGeneratedEndpointMeta,
	neonGeneratedEndpointSchemas,
	neonGeneratedEndpointsNested,
} from './generated/catalog';
import { sqlEndpointMeta, sqlEndpointSchemas, sqlEndpoints } from './sql';

/**
 * Every operation in Neon's API (generated from its OpenAPI description,
 * corsair-brain kits/plugin-gen/neon) plus `sql`, which runs SQL on a branch
 * with the same API key.
 */
export const neonEndpointsNested = {
	...neonGeneratedEndpointsNested,
	sql: sqlEndpoints,
} as const;

export const neonEndpointSchemas = {
	...neonGeneratedEndpointSchemas,
	...sqlEndpointSchemas,
} satisfies RequiredPluginEndpointSchemas<typeof neonEndpointsNested>;

export const neonEndpointMeta = {
	...neonGeneratedEndpointMeta,
	...sqlEndpointMeta,
} as const satisfies RequiredPluginEndpointMeta<typeof neonEndpointsNested>;

export { neonOperationIds } from './manifest';
