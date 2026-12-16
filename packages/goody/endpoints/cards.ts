import type { GoodyEndpoints } from '../index';
import { createGoodyGet } from './helpers';
import { GoodyEndpointInputSchemas, GoodyEndpointOutputSchemas } from './types';

export const list: GoodyEndpoints['cardsList'] = createGoodyGet(
	'goody.cards.list',
	'/v1/cards',
	GoodyEndpointInputSchemas.cardsList,
	GoodyEndpointOutputSchemas.cardsList,
);
