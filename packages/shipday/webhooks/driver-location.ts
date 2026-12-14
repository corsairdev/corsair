import { createShipdayWebhookHandler } from './helpers';
import {
	DriverLocationUpdateWebhookSchema,
	isDriverLocationWebhook,
} from './types';

export function createDriverLocationWebhook() {
	return createShipdayWebhookHandler({
		operation: 'shipday.webhook.carriers.locationUpdated',
		match: isDriverLocationWebhook,
		schema: DriverLocationUpdateWebhookSchema,
		metadata: (payload) => ({
			event: payload.event,
			orderId: payload.orderId,
			companyId: payload.companyId,
		}),
	});
}

export const locationUpdated = createDriverLocationWebhook();
