import type { GoodyWebhooks } from '../index';
import {
	createGoodyWebhookHandler,
	GOODY_ORDER_BATCH_COMPLETED_EVENT_TYPES,
	GOODY_ORDER_BATCH_CREATED_EVENT_TYPES,
	OrderBatchCompletedEventSchema,
	OrderBatchCreatedEventSchema,
} from './types';

export const created: GoodyWebhooks['orderBatchesCreated'] =
	createGoodyWebhookHandler(
		'goody.webhook.orderBatches.created',
		GOODY_ORDER_BATCH_CREATED_EVENT_TYPES,
		OrderBatchCreatedEventSchema,
	);

export const completed: GoodyWebhooks['orderBatchesCompleted'] =
	createGoodyWebhookHandler(
		'goody.webhook.orderBatches.completed',
		GOODY_ORDER_BATCH_COMPLETED_EVENT_TYPES,
		OrderBatchCompletedEventSchema,
	);
