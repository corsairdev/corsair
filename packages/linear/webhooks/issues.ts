import { logEventFromContext, saveChanges } from 'corsair/core';
import type { LinearWebhooks } from '../index';
import type { LinearIssue } from '../schema/database';
import { createLinearMatch, verifyLinearWebhookSignature } from './types';

// Webhook payloads carry assigneeId but no assignee object; keep the stored one while
// the assignee is unchanged so the row does not lose what list/get stored.
async function storedAssignee(
	ctx: Parameters<LinearWebhooks['issueCreate']['handler']>[0],
	// `assignee` is unknown: the webhook schema doesn't model it, and the value is only passed
	// through when Linear sends one.
	data: { id: string; assigneeId?: string | null; assignee?: unknown },
): Promise<LinearIssue['assignee']> {
	if (data.assignee !== undefined)
		return data.assignee as LinearIssue['assignee'];
	if (!data.assigneeId) return null;
	const prev = await ctx.db.issues?.findByEntityId(data.id);
	return prev?.data.assignee?.id === data.assigneeId
		? prev.data.assignee
		: null;
}

export const issueCreate: LinearWebhooks['issueCreate'] = {
	match: createLinearMatch('Issue', 'create'),

	handler: async (ctx, request) => {
		const webhookSecret = ctx.key;
		const verification = verifyLinearWebhookSignature(request, webhookSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event = request.payload;

		if (event.type !== 'Issue' || event.action !== 'create') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('📋 Linear Issue Created Event:', {
			id: event.data.id,
			identifier: event.data.identifier,
			title: event.data.title,
		});

		let corsairEntityId = '';

		if (ctx.db.issues && event.data.id) {
			try {
				const data = event.data;
				const saved = await saveChanges(ctx, [
					{
						type: 'issues',
						id: data.id,
						newerBy: 'updatedAt',
						data: {
							...data,
							assignee: await storedAssignee(ctx, data),
							number: parseInt(data.identifier.split('-')[1] || '0', 10),
							url: event.url,
							dueDate: data.dueDate ? new Date(data.dueDate ?? '') : null,
							startedAt: data.startedAt ? new Date(data.startedAt ?? '') : null,
							completedAt: data.completedAt
								? new Date(data.completedAt ?? '')
								: null,
							canceledAt: data.canceledAt
								? new Date(data.canceledAt ?? '')
								: null,
							triagedAt: data.triagedAt ? new Date(data.triagedAt ?? '') : null,
							snoozedUntilAt: data.snoozedUntilAt
								? new Date(data.snoozedUntilAt ?? '')
								: null,
							archivedAt: data.archivedAt
								? new Date(data.archivedAt ?? '')
								: null,
							createdAt: new Date(data.createdAt ?? ''),
							updatedAt: new Date(data.updatedAt ?? ''),
						},
					},
				]);

				if ('success' in saved)
					console.warn('Failed to save issue to database:', saved.error);
				else corsairEntityId = saved.corsairEntityId;
			} catch (error) {
				console.warn('Failed to save issue to database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'linear.webhook.issueCreate',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId,
			data: event,
		};
	},
};

export const issueUpdate: LinearWebhooks['issueUpdate'] = {
	match: createLinearMatch('Issue', 'update'),

	handler: async (ctx, request) => {
		const webhookSecret = ctx.key;
		const verification = verifyLinearWebhookSignature(request, webhookSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event = request.payload;

		if (event.type !== 'Issue' || event.action !== 'update') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('📝 Linear Issue Updated Event:', {
			id: event.data.id,
			identifier: event.data.identifier,
			title: event.data.title,
			updatedFields: event.updatedFrom ? Object.keys(event.updatedFrom) : [],
		});

		let corsairEntityId = '';

		if (ctx.db.issues && event.data.id) {
			try {
				const data = event.data;
				const saved = await saveChanges(ctx, [
					{
						type: 'issues',
						id: data.id,
						newerBy: 'updatedAt',
						data: {
							...data,
							assignee: await storedAssignee(ctx, data),
							number: parseInt(data.identifier.split('-')[1] || '0', 10),
							url: event.url,
							dueDate: data.dueDate ? new Date(data.dueDate ?? '') : null,
							startedAt: data.startedAt ? new Date(data.startedAt ?? '') : null,
							completedAt: data.completedAt
								? new Date(data.completedAt ?? '')
								: null,
							canceledAt: data.canceledAt
								? new Date(data.canceledAt ?? '')
								: null,
							triagedAt: data.triagedAt ? new Date(data.triagedAt ?? '') : null,
							snoozedUntilAt: data.snoozedUntilAt
								? new Date(data.snoozedUntilAt ?? '')
								: null,
							archivedAt: data.archivedAt
								? new Date(data.archivedAt ?? '')
								: null,
							createdAt: new Date(data.createdAt ?? ''),
							updatedAt: new Date(data.updatedAt ?? ''),
						},
					},
				]);

				if ('success' in saved)
					console.warn('Failed to update issue in database:', saved.error);
				else corsairEntityId = saved.corsairEntityId;
			} catch (error) {
				console.warn('Failed to update issue in database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'linear.webhook.issueUpdate',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId,
			data: event,
		};
	},
};

export const issueRemove: LinearWebhooks['issueRemove'] = {
	match: createLinearMatch('Issue', 'remove'),

	handler: async (ctx, request) => {
		const webhookSecret = ctx.key;
		const verification = verifyLinearWebhookSignature(request, webhookSecret);
		if (!verification.valid) {
			return {
				success: false,
				statusCode: 401,
				error: verification.error || 'Signature verification failed',
			};
		}

		const event = request.payload;

		if (event.type !== 'Issue' || event.action !== 'remove') {
			return {
				success: true,
				data: undefined,
			};
		}

		console.log('🗑️ Linear Issue Deleted Event:', {
			id: event.data.id,
			identifier: event.data.identifier,
		});

		let corsairEntityId = '';

		if (ctx.db.issues && event.data.id) {
			try {
				const entity = await ctx.db.issues.findByEntityId(event.data.id);
				if (entity) {
					corsairEntityId = entity.id;
				}
				await ctx.db.issues.deleteByEntityId(event.data.id);
			} catch (error) {
				console.warn('Failed to delete issue from database:', error);
			}
		}

		await logEventFromContext(
			ctx,
			'linear.webhook.issueRemove',
			{ ...event },
			'completed',
		);

		return {
			success: true,
			corsairEntityId,
			data: event,
		};
	},
};
