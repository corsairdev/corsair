import { makeTrelloRequest } from '../client';
import type { TrelloEndpoints } from '../index';
import {
	TrelloEndpointInputSchemas,
	TrelloEndpointOutputSchemas,
} from './types';

export const create: TrelloEndpoints['webhooksCreate'] = async (ctx, input) => {
	const body = TrelloEndpointInputSchemas.webhooksCreate.parse(input);
	const result = await makeTrelloRequest('webhooks', ctx.key, {
		method: 'POST',
		body,
	});
	return TrelloEndpointOutputSchemas.webhooksCreate.parse(result);
};
