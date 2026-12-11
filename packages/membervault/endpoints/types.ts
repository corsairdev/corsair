import { z } from 'zod';

export const EmptyInput = z.object({});
export const CourseOutput = z.object({
	courses: z.array(
		z.object({
			id: z.string().optional(),
			name: z.string().optional(),
		}),
	),
});
export const AddUserInput = z.object({
	email: z.string().email(),
	course_id: z.number().int(),
	first_name: z.string().min(1).max(80).optional(),
	last_name: z.string().min(1).max(80).optional(),
});
export const CourseUserInput = z.object({
	email: z.string().email(),
	course_id: z.number().int(),
});
export const EmailInput = z.object({
	email: z.string().email(),
});
export const OkOutput = z.object({ ok: z.literal(true) });

export const EndpointInputSchemas = {
	'courses.list': EmptyInput,
	'users.add': AddUserInput,
	'users.remove': CourseUserInput,
	'users.delete': EmailInput,
};

export const EndpointOutputSchemas = {
	'courses.list': CourseOutput,
	'users.add': OkOutput,
	'users.remove': OkOutput,
	'users.delete': OkOutput,
};
