import type { HydraDbEndpoints } from '..';
import { call } from './call';
import {
	HydraDbEndpointInputSchemas as Inputs,
	HydraDbEndpointOutputSchemas as Outputs,
} from './types';

// POST /feedback answers the normal envelope, unlike the /connectors routes.
export const create: HydraDbEndpoints['feedbackCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'feedback.create',
			input: Inputs.feedbackCreate,
			output: Outputs.feedbackCreate,
		},
		input,
		({
			request_id,
			rating,
			feedback,
			ground_truth,
			source,
			database,
			collection,
			metadata,
		}) => ({
			method: 'POST',
			path: '/feedback',
			body: {
				request_id,
				rating,
				feedback,
				ground_truth,
				source,
				database,
				collection,
				metadata,
			},
		}),
		{
			log: ({ rating }, result) => ({
				rating,
				recorded: result.recorded ?? undefined,
			}),
		},
	);
