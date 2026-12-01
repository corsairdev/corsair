import { z } from 'zod';

export const FormcarryRecordSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1).optional(),
});

export const FormcarryResultSchema = z.object({
	records: z.array(FormcarryRecordSchema),
});
export type FormcarryResult = z.infer<typeof FormcarryResultSchema>;

export const EmptyInputSchema = z.object({});

export const CreateFormInputSchema = z.object({
	title: z.string().min(1),
});

export const DeleteFormInputSchema = z.object({
	formId: z.string().min(1),
});

export const SubmissionsInputSchema = z.object({
	formId: z.string().min(1),
	limit: z.number().int().positive().max(50).optional(),
	page: z.number().int().positive().optional(),
});

export const EndpointInputSchemas = {
	'auth.verify': EmptyInputSchema,
	'forms.create': CreateFormInputSchema,
	'forms.delete': DeleteFormInputSchema,
	'submissions.list': SubmissionsInputSchema,
} as const;

export const EndpointOutputSchemas = {
	'auth.verify': FormcarryResultSchema,
	'forms.create': FormcarryResultSchema,
	'forms.delete': FormcarryResultSchema,
	'submissions.list': FormcarryResultSchema,
} as const;
