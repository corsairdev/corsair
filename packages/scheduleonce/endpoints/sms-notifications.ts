import type { ScheduleonceEndpoints } from '..';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['smsNotificationsList'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'smsNotifications.list',
			input: Inputs.smsNotificationsList,
			output: Outputs.smsNotificationsList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/notifications/sms',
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
