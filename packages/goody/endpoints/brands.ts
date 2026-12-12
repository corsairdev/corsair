import type { GoodyEndpoints } from '../index';
import { createGoodyGet } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['brandsList'] = createGoodyGet(
	'goody.brands.list',
	'/v1/brands',
	GoodyEndpointInputSchemas.brandsList,
	GoodyEndpointOutputSchemas.brandsList,
);
