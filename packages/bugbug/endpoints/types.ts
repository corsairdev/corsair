import { z } from 'zod';

export const EmptyInput = z.object({});
export const RunInput = z.object({ test_id: z.string() });
export const RunIdInput = z.object({ run_id: z.string() });
export const NamedListOutput = z.object({
	items: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const RunOutput = z.object({
	id: z.string().optional(),
	status: z.string().optional(),
	finished_steps: z.number().optional(),
	total_steps: z.number().optional(),
});

export const EndpointInputSchemas = {
	'tests.list': EmptyInput,
	'suites.list': EmptyInput,
	'runs.create': RunInput,
	'runs.get': RunIdInput,
};

export const EndpointOutputSchemas = {
	'tests.list': NamedListOutput,
	'suites.list': NamedListOutput,
	'runs.create': RunOutput,
	'runs.get': RunOutput,
};
