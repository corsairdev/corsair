import type { MnemoverseEndpoints } from '..';
import { call } from './call';
import {
	MnemoverseEndpointInputSchemas as Inputs,
	MnemoverseEndpointOutputSchemas as Outputs,
} from './types';

export const write: MnemoverseEndpoints['memoryWrite'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'memory.write',
			input: Inputs.memoryWrite,
			output: Outputs.memoryWrite,
		},
		input,
		(body) => ({ method: 'POST', path: '/memory/write', body }),
		(_, result) => ({
			stored: result.stored,
			superseded: result.superseded.length,
		}),
	);

export const writeBatch: MnemoverseEndpoints['memoryWriteBatch'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'memory.writeBatch',
			input: Inputs.memoryWriteBatch,
			output: Outputs.memoryWriteBatch,
		},
		input,
		({ items, idempotency_key }) => ({
			method: 'POST',
			// The hyphenated route: the underscore one ignores Idempotency-Key.
			path: '/memory/write-batch',
			body: { items },
			headers: idempotency_key
				? { 'Idempotency-Key': idempotency_key }
				: undefined,
		}),
		(_, result) => ({
			total: result.total_count,
			stored: result.stored_count,
		}),
	);

export const read: MnemoverseEndpoints['memoryRead'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'memory.read',
			input: Inputs.memoryRead,
			output: Outputs.memoryRead,
		},
		input,
		(body) => ({ method: 'POST', path: '/memory/read', body }),
		(_, result) => ({
			items: result.items.length,
			episodicHit: result.episodic_hit,
		}),
	);

export const recent: MnemoverseEndpoints['memoryRecent'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'memory.recent',
			input: Inputs.memoryRecent,
			output: Outputs.memoryRecent,
		},
		input,
		(body) => ({ method: 'POST', path: '/memory/recent', body }),
		(_, result) => ({
			items: result.items.length,
			hasMore: result.next_cursor !== null,
		}),
	);

export const feedback: MnemoverseEndpoints['memoryFeedback'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'memory.feedback',
			input: Inputs.memoryFeedback,
			output: Outputs.memoryFeedback,
		},
		input,
		(body) => ({ method: 'POST', path: '/memory/feedback', body }),
		(parsed, result) => ({
			rated: parsed.atom_ids.length,
			updated: result.updated_count,
		}),
	);

export const stats: MnemoverseEndpoints['memoryStats'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'memory.stats',
			input: Inputs.memoryStats,
			output: Outputs.memoryStats,
		},
		input,
		() => ({ method: 'GET', path: '/memory/stats' }),
		(_, result) => ({ totalAtoms: result.total_atoms }),
	);
