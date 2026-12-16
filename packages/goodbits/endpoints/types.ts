import { z } from 'zod';

export const EmptyInput = z.object({});
export const SuccessOutput = z.object({ success: z.literal(true) });
export const NewsletterOutput = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
});
export const SubscriberInput = z.object({
	email: z.string().min(1),
	first_name: z.string().min(1).optional(),
	last_name: z.string().min(1).optional(),
});
export const SubscriberOutput = z.object({
	email: z.string().optional(),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	status: z.string().optional(),
});
export const SubscriberStatusInput = z.object({
	email: z.string().min(1),
	status: z.enum(['unsubscribed', 'cleaned', 'pending', 'deleted']),
});
export const EmailInput = z.object({ email: z.string().min(1) });
export const LinkInput = z.object({
	url: z.string().min(1),
	title: z.string().min(1).optional(),
	description: z.string().min(1).optional(),
});
export const LinkOutput = z.object({
	id: z.string().optional(),
	url: z.string().optional(),
	title: z.string().optional(),
});

export const EndpointInputSchemas = {
	'newsletter.get': EmptyInput,
	'subscribers.create': SubscriberInput,
	'subscribers.update': SubscriberStatusInput,
	'subscribers.delete': EmailInput,
	'links.create': LinkInput,
};

export const EndpointOutputSchemas = {
	'newsletter.get': NewsletterOutput,
	'subscribers.create': SubscriberOutput,
	'subscribers.update': SubscriberOutput,
	'subscribers.delete': SuccessOutput,
	'links.create': LinkOutput,
};
