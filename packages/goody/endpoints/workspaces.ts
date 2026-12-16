import type { GoodyEndpoints } from '../index';
import { createGoodyGet } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['workspacesList'] = createGoodyGet(
	'goody.workspaces.list',
	'/v1/workspaces',
	GoodyEndpointInputSchemas.workspacesList,
	GoodyEndpointOutputSchemas.workspacesList,
	() => undefined,
);
