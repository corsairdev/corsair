import { createShipdayWebhookHandler } from './helpers';
import { isOrderStatusWebhook, OrderStatusUpdateWebhookSchema } from './types';

export function createOrderStatusWebhook() {
	return createShipdayWebhookHandler({
		operation: 'shipday.webhook.orders.statusUpdated',
		match: isOrderStatusWebhook,
		schema: OrderStatusUpdateWebhookSchema,
		metadata: (payload) => ({
			event: payload.event,
			orderId: payload.order.id,
			orderStatus: payload.order_status,
		}),
	});
}

export const statusUpdated = createOrderStatusWebhook();
