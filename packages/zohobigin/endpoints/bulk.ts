import { makeZohoBiginRequest } from '../client';
import type {
	ZohoBiginEndpointInputs,
	ZohoBiginEndpointOutputs,
	ZohoBiginEndpoints,
} from '../index';

export const createBulkReadJob: ZohoBiginEndpoints['createBulkReadJob'] =
	async (ctx, input: ZohoBiginEndpointInputs['createBulkReadJob']) => {
		return await makeZohoBiginRequest<
			ZohoBiginEndpointOutputs['createBulkReadJob']
		>('read', ctx, {
			method: 'POST',
			body: input,
			api: 'bulk',
		});
	};

export const getBulkReadJobStatus: ZohoBiginEndpoints['getBulkReadJobStatus'] =
	async (ctx, input: ZohoBiginEndpointInputs['getBulkReadJobStatus']) => {
		const { job_id } = input;
		return await makeZohoBiginRequest<
			ZohoBiginEndpointOutputs['getBulkReadJobStatus']
		>(`read/${job_id}`, ctx, {
			method: 'GET',
			api: 'bulk',
		});
	};

export const downloadBulkReadResult: ZohoBiginEndpoints['downloadBulkReadResult'] =
	async (ctx, input: ZohoBiginEndpointInputs['downloadBulkReadResult']) => {
		const { job_id } = input;
		return await makeZohoBiginRequest<
			ZohoBiginEndpointOutputs['downloadBulkReadResult']
		>(`read/${job_id}/result`, ctx, {
			method: 'GET',
			api: 'bulk',
		});
	};
