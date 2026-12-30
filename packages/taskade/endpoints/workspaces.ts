import type { TaskadeEndpoints } from '..';
import { call } from './call';
import {
	TaskadeEndpointInputSchemas,
	TaskadeEndpointOutputSchemas,
} from './types';

export const list: TaskadeEndpoints['workspacesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'workspaces.list',
			input: TaskadeEndpointInputSchemas.workspacesList,
			output: TaskadeEndpointOutputSchemas.workspacesList,
		},
		input,
		(parsed) => ({ path: '/listSpaces', body: parsed, readOnly: true }),
		(_parsed, result) => ({ count: result.items.length }),
	);
