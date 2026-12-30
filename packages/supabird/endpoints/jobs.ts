import { logEventFromContext } from 'corsair/core';
import type { SupabirdEndpoints } from '..';
import { makeSupabirdRequest } from '../client';
import {
	SupabirdEndpointInputSchemas as inputs,
	SupabirdEndpointOutputSchemas as outputs,
} from './types';

export const get: SupabirdEndpoints['jobsGet'] = async (ctx, input) => {
	const { job_id } = inputs.jobsGet.parse(input);
	const response = await makeSupabirdRequest(ctx.key, {
		method: 'GET',
		path: `/jobs/${job_id}`,
	});
	await logEventFromContext(ctx, 'supabird.jobs.get', { job_id }, 'completed');
	return outputs.jobsGet.parse(response);
};
