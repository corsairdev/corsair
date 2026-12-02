import type { GoodyEndpoints } from '../index';
import { createGoodyGet } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const get: GoodyEndpoints['currentUserGet'] = createGoodyGet(
	'goody.currentUser.get',
	'/v1/me',
	GoodyEndpointInputSchemas.currentUserGet,
	GoodyEndpointOutputSchemas.currentUserGet,
	() => undefined,
);
