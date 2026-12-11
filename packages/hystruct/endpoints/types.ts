import { z } from 'zod';

export const EmptyInput = z.object({});
export const WebhookOutput = z.object({
	webhooks: z.array(
		z.object({
			id: z.string().optional(),
			url: z.string().optional(),
			created_at: z.string().optional(),
			events: z.array(z.string()),
		}),
	),
});

export const EndpointInputSchemas = {
	'webhooks.list': EmptyInput,
};

export const EndpointOutputSchemas = {
	'webhooks.list': WebhookOutput,
};
