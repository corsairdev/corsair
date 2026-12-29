import { z } from 'zod';

const form = z.object({
	directory: z.string().optional(),
	name: z.string().optional(),
	state: z.string().optional(),
});

export const EmptyInput = z.object({});
export const FormDirInput = z.object({ form_dir: z.string().min(1) });
export const ResultsInput = FormDirInput.extend({
	limit: z.number().int().min(1).max(500).optional(),
	page: z.number().int().min(1).optional(),
	after_date: z.string().min(1).max(40).optional(),
	before_date: z.string().min(1).max(40).optional(),
	after_id: z.string().min(1).max(40).optional(),
	before_id: z.string().min(1).max(40).optional(),
	sort_id: z.string().min(1).max(40).optional(),
	sort_direction: z.string().min(1).max(20).optional(),
});
export const FormsOutput = z.object({ forms: z.array(form) });
export const FormOutput = form;
export const ItemsOutput = z.object({
	items: z.array(
		z.object({
			id: z.string().optional(),
			position: z.number().optional(),
			label: z.string().optional(),
		}),
	),
});
export const ResultsOutput = z.object({
	results: z.array(
		z.object({
			id: z.string().optional(),
			date: z.string().optional(),
			values: z.record(z.string(), z.string()),
		}),
	),
});
export const HooksOutput = z.object({
	webhooks: z.array(
		z.object({
			event: z.string().optional(),
			url: z.string().optional(),
		}),
	),
});

export const EndpointInputSchemas = {
	'forms.list': EmptyInput,
	'forms.get': FormDirInput,
	'items.list': FormDirInput,
	'results.list': ResultsInput,
	'webhooks.list': FormDirInput,
};

export const EndpointOutputSchemas = {
	'forms.list': FormsOutput,
	'forms.get': FormOutput,
	'items.list': ItemsOutput,
	'results.list': ResultsOutput,
	'webhooks.list': HooksOutput,
};
