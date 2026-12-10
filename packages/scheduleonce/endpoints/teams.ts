import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['teamsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'teams.list',
			input: Inputs.teamsList,
			output: Outputs.teamsList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/teams',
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

export const get: ScheduleonceEndpoints['teamsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'teams.get',
			input: Inputs.teamsGet,
			output: Outputs.teamsGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/teams/${seg(id)}`,
		}),
	);
