import { z } from 'zod';

export const ContactInput = z
	.object({
		email: z.string().email().optional(),
		contact_id: z.string().min(1).max(128).optional(),
		first_name: z.string().min(1).max(80).optional(),
		last_name: z.string().min(1).max(80).optional(),
	})
	.refine((value) => Boolean(value.email || value.contact_id), {
		message: 'email or contact_id is required',
	});
export const ContactKeyInput = z.object({ contact: z.string().min(1) });
export const ProductInput = z.object({
	id: z.string().min(1).max(64),
	name: z.string().min(1).max(200),
});
export const OkOutput = z.object({ ok: z.literal(true) });
export const ProductOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});

export const EndpointInputSchemas = {
	'contacts.save': ContactInput,
	'contacts.delete': ContactKeyInput,
	'products.create': ProductInput,
};

export const EndpointOutputSchemas = {
	'contacts.save': OkOutput,
	'contacts.delete': OkOutput,
	'products.create': ProductOutput,
};
