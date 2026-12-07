import { agencyEndpoint, omit, webhookPath } from '../helpers';

export const AgencyWebhookEndpoints = {
	list: agencyEndpoint('listWebhooks', 'GET', () => 'agency/webhooks'),
	create: agencyEndpoint(
		'createWebhook',
		'POST',
		() => 'agency/webhooks',
		(input) => input,
	),
	update: agencyEndpoint(
		'updateWebhook',
		'PATCH',
		(input) => webhookPath(input.webhook_id),
		(input) => omit(input, 'webhook_id', 'idempotency_key'),
		undefined,
		(input) => ({ 'Idempotency-Key': input.idempotency_key }),
	),
	delete: agencyEndpoint('deleteWebhook', 'DELETE', (input) =>
		webhookPath(input.webhook_id),
	),
	test: agencyEndpoint(
		'testWebhook',
		'POST',
		(input) => `${webhookPath(input.webhook_id)}/test`,
	),
	listDeliveries: agencyEndpoint(
		'listWebhookDeliveries',
		'GET',
		(input) => `${webhookPath(input.webhook_id)}/deliveries`,
		undefined,
		(input) => omit(input, 'webhook_id'),
	),
} as const;
