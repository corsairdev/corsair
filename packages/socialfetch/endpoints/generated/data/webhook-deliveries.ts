// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. manifest.ts reads them.
export const webhookDeliveriesOperations: Record<string, () => unknown> = {
	'webhookDeliveries.redeliver': () => ({
		vendorId: 'webhookDeliveries.redeliver',
		method: 'POST',
		path: '/v1/webhook-deliveries/{id}/redeliver',
		fields: [['id', 'path', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [{ type: 'string', minLength: 1 }, { type: 'integer' }],
					description: 'Webhook delivery id to redeliver.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				attempt: {
					type: 'integer',
					description:
						'Attempt number queued for this manual redelivery of the original event to its endpoint.',
				},
			},
		},
	}),
};
export const webhookDeliveriesDefinitions: Record<string, () => unknown> = {};
