import type { GoodyEndpoints } from '../index';
import { createGoodyPost } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const create: GoodyEndpoints['commerceUserPaymentMethodsCreate'] =
	createGoodyPost(
		'goody.commerceUserPaymentMethods.create',
		'/v1/commerce_user_payment_methods',
		GoodyEndpointInputSchemas.commerceUserPaymentMethodsCreate,
		GoodyEndpointOutputSchemas.commerceUserPaymentMethodsCreate,
	);
