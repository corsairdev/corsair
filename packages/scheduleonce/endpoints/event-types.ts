import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['eventTypesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'eventTypes.list',
			input: Inputs.eventTypesList,
			output: Outputs.eventTypesList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/event-types',
			query: { ...parsed },
		}),
		{
			shape: listShape,
			log: (_, result) => ({
				count: result.data.length,
				hasNextPageAfter: result.nextPageAfter !== null,
			}),
		},
	);

export const get: ScheduleonceEndpoints['eventTypesGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'eventTypes.get',
			input: Inputs.eventTypesGet,
			output: Outputs.eventTypesGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/event-types/${seg(id)}`,
		}),
	);
