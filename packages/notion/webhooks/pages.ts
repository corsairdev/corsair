import type { EntityChange, WebhookRequest } from 'corsair/core';
import { logEventFromContext, saveChanges } from 'corsair/core';
import { makeNotionRequest } from '../client';
import type { NotionContext, NotionWebhooks } from '../index';
import { resolveNotionKey } from '../key';
import { toPageChanges, toPageDeleteChanges } from './changes';
import type { PageEvent, PageEventType } from './types';
import { createNotionMatch, verifyNotionWebhookSignature } from './types';

// Events carry ids only, so every type except page.deleted re-reads the page.
function pageHook<T extends PageEventType>(type: T, logName: string) {
	return {
		match: createNotionMatch(type),
		handler: async (
			ctx: NotionContext,
			request: WebhookRequest<PageEvent<T>>,
		) => {
			const verification = verifyNotionWebhookSignature(request, ctx.key);
			if (!verification.valid) {
				return {
					success: false,
					statusCode: 401,
					error: verification.error || 'Signature verification failed',
				};
			}

			const event = request.payload;
			if (event.type !== type) {
				return { success: false, statusCode: 400, error: 'Invalid event type' };
			}

			let changes: EntityChange[];
			try {
				changes =
					type === 'page.deleted'
						? toPageDeleteChanges(event)
						: toPageChanges(
								await makeNotionRequest(
									`v1/pages/${event.entity.id}`,
									// ctx.key is the signing secret in a webhook
									await resolveNotionKey(ctx.options, ctx as never, 'endpoint'),
								),
							);
			} catch (error) {
				return {
					success: false,
					statusCode: 500,
					error: error instanceof Error ? error.message : String(error),
				};
			}

			const saved = await saveChanges(ctx, changes);
			if ('error' in saved) return saved;

			await logEventFromContext(
				ctx,
				logName,
				{
					id: event.id,
					type: event.type,
					timestamp: event.timestamp,
					workspace_id: event.workspace_id,
					entity_id: event.entity.id,
					entity_type: event.entity.type,
				},
				'completed',
			);
			return { success: true, data: event };
		},
	};
}

export const pageCreated = pageHook(
	'page.created',
	'notion.webhook.pageCreated',
) as NotionWebhooks['pageCreated'];
export const pageContentUpdated = pageHook(
	'page.content_updated',
	'notion.webhook.pageContentUpdated',
) as NotionWebhooks['pageContentUpdated'];
export const pagePropertiesUpdated = pageHook(
	'page.properties_updated',
	'notion.webhook.pagePropertiesUpdated',
) as NotionWebhooks['pagePropertiesUpdated'];
export const pageDeleted = pageHook(
	'page.deleted',
	'notion.webhook.pageDeleted',
) as NotionWebhooks['pageDeleted'];
export const pageMoved = pageHook(
	'page.moved',
	'notion.webhook.pageMoved',
) as NotionWebhooks['pageMoved'];
export const pageUndeleted = pageHook(
	'page.undeleted',
	'notion.webhook.pageUndeleted',
) as NotionWebhooks['pageUndeleted'];
