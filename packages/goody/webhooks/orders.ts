import type { GoodyWebhooks } from '../index';
import {
	createGoodyWebhookHandler,
	OrderCanceledEventSchema,
	OrderCreatedEventSchema,
	OrderDeliveredEventSchema,
	OrderGiftAcceptedEventSchema,
	OrderGiftOpenedEventSchema,
	OrderRefundedEventSchema,
	OrderShippedEventSchema,
	OrderThankYouNoteAddedEventSchema,
} from './types';

export const created: GoodyWebhooks['ordersCreated'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.created',
		'order.created',
		OrderCreatedEventSchema,
	);

export const giftOpened: GoodyWebhooks['ordersGiftOpened'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.giftOpened',
		'order.gift_opened',
		OrderGiftOpenedEventSchema,
	);

export const giftAccepted: GoodyWebhooks['ordersGiftAccepted'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.giftAccepted',
		'order.gift_accepted',
		OrderGiftAcceptedEventSchema,
	);

export const thankYouNoteAdded: GoodyWebhooks['ordersThankYouNoteAdded'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.thankYouNoteAdded',
		'order.thank_you_note_added',
		OrderThankYouNoteAddedEventSchema,
	);

export const shipped: GoodyWebhooks['ordersShipped'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.shipped',
		'order.shipped',
		OrderShippedEventSchema,
	);

export const delivered: GoodyWebhooks['ordersDelivered'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.delivered',
		'order.delivered',
		OrderDeliveredEventSchema,
	);

export const canceled: GoodyWebhooks['ordersCanceled'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.canceled',
		'order.canceled',
		OrderCanceledEventSchema,
	);

export const refunded: GoodyWebhooks['ordersRefunded'] =
	createGoodyWebhookHandler(
		'goody.webhook.orders.refunded',
		'order.refunded',
		OrderRefundedEventSchema,
	);
