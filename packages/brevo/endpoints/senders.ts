import type { BrevoEndpoints } from '../index';
import { callBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const list: BrevoEndpoints['sendersList'] = async (ctx, input) =>
	callBrevo(ctx, Out.sendersList, {
		name: 'senders.list',
		path: 'senders',
		query: In.sendersList.parse(input),
	});
