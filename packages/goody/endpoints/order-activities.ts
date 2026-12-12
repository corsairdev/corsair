import type { GoodyEndpoints } from '../index';
import { createGoodyGet } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['orderActivitiesList'] = createGoodyGet(
	'goody.orderActivities.list',
	'/v1/order_activities',
	GoodyEndpointInputSchemas.orderActivitiesList,
	GoodyEndpointOutputSchemas.orderActivitiesList,
);
