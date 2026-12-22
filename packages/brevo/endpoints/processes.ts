import type { BrevoEndpoints } from '../index';
import { callBrevo } from './request';
import {
	BrevoEndpointInputSchemas as In,
	BrevoEndpointOutputSchemas as Out,
} from './types';

export const get: BrevoEndpoints['processesGet'] = async (ctx, input) => {
	const { processId } = In.processesGet.parse(input);
	return callBrevo(ctx, Out.processesGet, {
		name: 'processes.get',
		path: `processes/${processId}`,
		log: { processId },
	});
};
