import type { BrevoEndpoints } from '../index';
import { callBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const list: BrevoEndpoints['segmentsList'] = async (ctx, input) =>
	callBrevo(ctx, Out.segmentsList, {
		name: 'segments.list',
		path: 'contacts/segments',
		query: In.segmentsList.parse(input),
	});
