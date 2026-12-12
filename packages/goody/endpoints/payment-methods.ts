import type { GoodyEndpoints } from '../index';
import { createGoodyGet } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['paymentMethodsList'] = createGoodyGet(
	'goody.paymentMethods.list',
	'/v1/payment_methods',
	GoodyEndpointInputSchemas.paymentMethodsList,
	GoodyEndpointOutputSchemas.paymentMethodsList,
	() => undefined,
);
