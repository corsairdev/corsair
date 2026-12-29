import type { z } from 'zod';
import {
	processstreetEndpointInputSchemas,
	processstreetEndpointOutputSchemas,
	processstreetEndpointSchemas,
} from './index';

it('retains operation-specific schema types for tasks.get', () => {
	type Input = z.input<(typeof processstreetEndpointInputSchemas)['tasks.get']>;
	const input: Input = {
		workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
		taskId: 'cccccccccccccccccccccc',
	};
	const data = {
		id: 'cccccccccccccccccccccc',
		workflowRunId: 'bbbbbbbbbbbbbbbbbbbbbb',
		name: 'Check documents',
		status: 'NotCompleted',
	};
	expect(processstreetEndpointSchemas['tasks.get'].input.parse(input)).toEqual(
		input,
	);
	expect(processstreetEndpointInputSchemas['tasks.get'].parse(input)).toEqual(
		input,
	);
	expect(
		processstreetEndpointSchemas['tasks.get'].output.parse(data).name,
	).toBe('Check documents');
	expect(processstreetEndpointOutputSchemas['tasks.get'].parse(data).name).toBe(
		'Check documents',
	);
});
