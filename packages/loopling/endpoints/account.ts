import { logEventFromContext } from 'corsair/core';
import { makeLooplingRequest, readInput } from '../client';
import type { LooplingEndpoints } from '../index';
import {
	LooplingEndpointInputSchemas,
	LooplingEndpointOutputSchemas,
} from './types';

export const get: LooplingEndpoints['accountGet'] = async (ctx, rawInput) => {
	readInput(LooplingEndpointInputSchemas.accountGet, rawInput);
	const account = LooplingEndpointOutputSchemas.accountGet.parse(
		await makeLooplingRequest('/me', ctx.key),
	);
	await logEventFromContext(ctx, 'loopling.account.get', {}, 'completed');
	return account;
};
