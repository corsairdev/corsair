// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { z } from 'zod';

// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const knockEndpointInputSchemas = {
	'objects.bulkDeleteSubscriptions': z.strictObject({
		collection: z.string().min(1),
		body: z.strictObject({
			subscriptions: z.array(
				z.strictObject({
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					recipients: z.array(z.json()),
				}),
			),
		}),
	}),
	'users.getPreferenceCenterConfig': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'channels.bulkUpdateMessagesForChannel': z.strictObject({
		channel_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		action: z.enum([
			'seen',
			'unseen',
			'read',
			'unread',
			'archived',
			'unarchived',
			'interacted',
			'archive',
			'unarchive',
			'delete',
		]),
		body: z.strictObject({
			archived: z.enum(['exclude', 'include', 'only']).optional(),
			delivery_status: z
				.enum([
					'queued',
					'sent',
					'delivered',
					'delivery_attempted',
					'undelivered',
					'not_sent',
					'bounced',
				])
				.optional(),
			engagement_status: z
				.enum([
					'seen',
					'unseen',
					'read',
					'unread',
					'archived',
					'unarchived',
					'link_clicked',
					'interacted',
				])
				.optional(),
			has_tenant: z.boolean().optional(),
			newer_than: z.string().min(1).optional(),
			older_than: z.string().min(1).optional(),
			recipient_ids: z
				.array(z.union([z.string().min(1), z.number().int().transform(String)]))
				.optional(),
			tenants: z.array(z.string().min(1)).optional(),
			trigger_data: z.string().min(1).optional(),
			workflows: z.array(z.string().min(1)).optional(),
		}),
	}),
	'bulkOperations.getBulkOperation': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'objects.bulkAddSubscriptions': z.strictObject({
		collection: z.string().min(1),
		body: z.strictObject({
			subscriptions: z.array(
				z.strictObject({
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					properties: z.record(z.string(), z.json()).nullable().optional(),
					recipients: z.array(z.json()),
				}),
			),
		}),
	}),
	'users.list': z.strictObject({
		include: z.array(z.enum(['preferences'])).optional(),
		order: z.enum(['asc', 'desc']).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'objects.delete': z.strictObject({
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'objects.get': z.strictObject({
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'objects.set': z.strictObject({
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.looseObject({
			channel_data: z.record(z.string(), z.json()).optional(),
			locale: z.string().min(1).nullable().optional(),
			name: z.string().min(1).nullable().optional(),
			preferences: z.record(z.string(), z.json()).optional(),
			timezone: z.string().min(1).nullable().optional(),
		}),
	}),
	'users.markGuideInteractedBatch': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			channel_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_key: z.string().min(1),
			guide_step_ref: z.string().min(1),
			metadata: z.record(z.string(), z.json()).optional(),
			tenant: z.string().min(1).optional(),
		}),
	}),
	'users.listSubscriptions': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		include: z.array(z.enum(['preferences'])).optional(),
		'objects[]': z.array(z.json()).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'workflows.cancel': z.strictObject({
		key: z.string().min(1),
		body: z.strictObject({
			cancellation_key: z.string().min(1),
			recipients: z.array(z.json()).nullable().optional(),
		}),
	}),
	'users.markGuideUnarchived': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			guide_key: z.string().min(1),
			tenant: z.string().min(1).optional(),
		}),
	}),
	'users.markGuideArchivedBatch': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			channel_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_key: z.string().min(1),
			guide_step_ref: z.string().min(1),
			is_final: z.boolean().optional(),
			tenant: z.string().min(1).optional(),
			unthrottled: z.boolean().optional(),
		}),
	}),
	'messages.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		tenant: z.string().min(1).optional(),
		channel_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		status: z
			.array(
				z.enum([
					'queued',
					'sent',
					'delivered',
					'delivery_attempted',
					'undelivered',
					'not_sent',
					'bounced',
				]),
			)
			.optional(),
		engagement_status: z
			.array(
				z.enum([
					'seen',
					'unseen',
					'read',
					'unread',
					'archived',
					'unarchived',
					'link_clicked',
					'interacted',
				]),
			)
			.optional(),
		message_ids: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		workflow_categories: z.array(z.string().min(1)).optional(),
		source: z.string().min(1).optional(),
		workflow_run_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		workflow_recipient_run_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		trigger_data: z.string().min(1).optional(),
		'inserted_at.gt': z.string().min(1).optional(),
		'inserted_at.gte': z.string().min(1).optional(),
		'inserted_at.lt': z.string().min(1).optional(),
		'inserted_at.lte': z.string().min(1).optional(),
	}),
	'messages.markInteracted': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z
			.strictObject({ metadata: z.record(z.string(), z.json()).optional() })
			.optional(),
	}),
	'messages.listEvents': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'users.listMessages': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		tenant: z.string().min(1).optional(),
		channel_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		status: z
			.array(
				z.enum([
					'queued',
					'sent',
					'delivered',
					'delivery_attempted',
					'undelivered',
					'not_sent',
					'bounced',
				]),
			)
			.optional(),
		engagement_status: z
			.array(
				z.enum([
					'seen',
					'unseen',
					'read',
					'unread',
					'archived',
					'unarchived',
					'link_clicked',
					'interacted',
				]),
			)
			.optional(),
		message_ids: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		workflow_categories: z.array(z.string().min(1)).optional(),
		source: z.string().min(1).optional(),
		workflow_run_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		workflow_recipient_run_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		trigger_data: z.string().min(1).optional(),
		'inserted_at.gt': z.string().min(1).optional(),
		'inserted_at.gte': z.string().min(1).optional(),
		'inserted_at.lt': z.string().min(1).optional(),
		'inserted_at.lte': z.string().min(1).optional(),
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'objects.bulkDelete': z.strictObject({
		collection: z.string().min(1),
		body: z.strictObject({
			object_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'users.listGuides': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		channel_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		tenant: z.string().min(1).optional(),
		data: z.string().min(1).optional(),
		type: z.string().min(1).optional(),
	}),
	'users.listSchedules': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		workflow: z.string().min(1).optional(),
		tenant: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'messages.getContents': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'users.getInAppFeedSettings': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'users.resetGuideEngagement': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			guide_key: z.string().min(1),
			tenant: z.string().min(1).optional(),
		}),
	}),
	'objects.listPreferenceSets': z.strictObject({
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
	}),
	'messages.listActivities': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		trigger_data: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'tenants.list': z.strictObject({
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		name: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'objects.listMessages': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		tenant: z.string().min(1).optional(),
		channel_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		status: z
			.array(
				z.enum([
					'queued',
					'sent',
					'delivered',
					'delivery_attempted',
					'undelivered',
					'not_sent',
					'bounced',
				]),
			)
			.optional(),
		engagement_status: z
			.array(
				z.enum([
					'seen',
					'unseen',
					'read',
					'unread',
					'archived',
					'unarchived',
					'link_clicked',
					'interacted',
				]),
			)
			.optional(),
		message_ids: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		workflow_categories: z.array(z.string().min(1)).optional(),
		source: z.string().min(1).optional(),
		workflow_run_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		workflow_recipient_run_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		trigger_data: z.string().min(1).optional(),
		'inserted_at.gt': z.string().min(1).optional(),
		'inserted_at.gte': z.string().min(1).optional(),
		'inserted_at.lt': z.string().min(1).optional(),
		'inserted_at.lte': z.string().min(1).optional(),
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messages.markArchivedBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'users.listInAppFeedItems': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		status: z.enum(['unread', 'read', 'unseen', 'seen', 'all']).optional(),
		source: z.string().min(1).optional(),
		tenant: z.string().min(1).optional(),
		has_tenant: z.boolean().optional(),
		workflow_categories: z.array(z.string().min(1)).optional(),
		archived: z.enum(['exclude', 'include', 'only']).optional(),
		trigger_data: z.string().min(1).optional(),
		locale: z.string().min(1).optional(),
		exclude: z.string().min(1).optional(),
		mode: z.enum(['compact', 'rich']).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		'inserted_at.gt': z.string().min(1).optional(),
		'inserted_at.gte': z.string().min(1).optional(),
		'inserted_at.lt': z.string().min(1).optional(),
		'inserted_at.lte': z.string().min(1).optional(),
	}),
	'messages.markUnarchivedBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'users.merge': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			from_user_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'objects.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		collection: z.string().min(1),
		include: z.array(z.enum(['preferences'])).optional(),
	}),
	'workflowRecipientRuns.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messages.markSeen': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'users.bulkDelete': z.strictObject({
		body: z.strictObject({
			user_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'users.bulkIdentify': z.strictObject({
		body: z.strictObject({
			users: z.array(
				z.looseObject({
					avatar: z.string().min(1).nullable().nullish(),
					channel_data: z.record(z.string(), z.json()).nullable().nullish(),
					created_at: z.string().min(1).nullable().nullish(),
					email: z.string().min(1).nullable().nullish(),
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					locale: z.string().min(1).nullable().nullish(),
					name: z.string().min(1).nullable().nullish(),
					phone_number: z.string().min(1).nullable().nullish(),
					preferences: z.record(z.string(), z.json()).nullable().nullish(),
					timezone: z.string().min(1).nullable().nullish(),
				}),
			),
		}),
	}),
	'tenants.bulkSet': z.strictObject({
		body: z.strictObject({ tenants: z.array(z.json()) }),
	}),
	'audiences.removeMembers': z.strictObject({
		key: z.string().min(1),
		body: z.strictObject({
			members: z.array(
				z.strictObject({
					tenant: z.string().min(1).nullable().optional(),
					user: z.record(z.string(), z.json()),
				}),
			),
		}),
	}),
	'audiences.listMembers': z.strictObject({
		key: z.string().min(1),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'audiences.addMembers': z.strictObject({
		key: z.string().min(1),
		create_audience: z.boolean().optional(),
		body: z.strictObject({
			members: z.array(
				z.strictObject({
					tenant: z.string().min(1).nullable().optional(),
					user: z.record(z.string(), z.json()),
				}),
			),
		}),
	}),
	'messages.archive': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'workflows.trigger': z.strictObject({
		retryKey: z
			.string()
			.regex(/^[\x21-\x7e]{1,128}$/)
			.optional(),
		key: z.string().min(1),
		body: z.strictObject({
			actor: z.json().optional(),
			cancellation_key: z.string().min(1).nullable().optional(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			recipients: z.array(z.json()),
			settings: z
				.strictObject({
					sandbox_mode: z.boolean().nullable().optional(),
					skip_delay: z.boolean().nullable().optional(),
				})
				.nullable()
				.optional(),
			tenant: z.json().optional(),
		}),
	}),
	'users.markGuideArchived': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		message_id: z.string().min(1),
		body: z.strictObject({
			channel_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_key: z.string().min(1),
			guide_step_ref: z.string().min(1),
			is_final: z.boolean().optional(),
			tenant: z.string().min(1).optional(),
			unthrottled: z.boolean().optional(),
		}),
	}),
	'tenants.bulkDelete': z.strictObject({
		tenant_ids: z.array(
			z.union([z.string().min(1), z.number().int().transform(String)]),
		),
	}),
	'users.delete': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'users.get': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'users.identify': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.looseObject({
			avatar: z.string().min(1).nullable().nullish(),
			channel_data: z.record(z.string(), z.json()).nullable().nullish(),
			created_at: z.string().min(1).nullable().nullish(),
			email: z.string().min(1).nullable().nullish(),
			locale: z.string().min(1).nullable().nullish(),
			name: z.string().min(1).nullable().nullish(),
			phone_number: z.string().min(1).nullable().nullish(),
			preferences: z.record(z.string(), z.json()).nullable().nullish(),
			timezone: z.string().min(1).nullable().nullish(),
		}),
	}),
	'messages.markInteractedBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
			metadata: z.record(z.string(), z.json()).nullable().optional(),
		}),
	}),
	'tenants.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'tenants.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		resolve_full_preference_settings: z.boolean().optional(),
	}),
	'tenants.set': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		resolve_full_preference_settings: z.boolean().optional(),
		body: z.looseObject({
			channel_data: z.json().optional(),
			name: z.string().min(1).nullable().optional(),
			settings: z
				.strictObject({
					branding: z
						.strictObject({
							icon_url: z.string().min(1).nullable().optional(),
							logo_url: z.string().min(1).nullable().optional(),
							primary_color: z.string().min(1).nullable().optional(),
							primary_color_contrast: z.string().min(1).nullable().optional(),
						})
						.optional(),
					preference_set: z.json().optional(),
				})
				.optional(),
		}),
	}),
	'users.markGuideSeenBatch': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			channel_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			content: z.record(z.string(), z.json()),
			data: z.record(z.string(), z.json()).optional(),
			guide_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_key: z.string().min(1),
			guide_step_ref: z.string().min(1),
			tenant: z.string().min(1).optional(),
		}),
	}),
	'messages.markUnseen': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'objects.deleteSubscriptions': z.strictObject({
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		body: z.strictObject({ recipients: z.array(z.json()) }),
	}),
	'objects.listSubscriptions': z.strictObject({
		mode: z.enum(['recipient', 'object']).optional(),
		include: z.array(z.enum(['preferences'])).optional(),
		'recipients[]': z.array(z.json()).optional(),
		'objects[]': z
			.array(
				z.strictObject({
					collection: z.string().min(1).optional(),
					id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				}),
			)
			.optional(),
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'objects.addSubscriptions': z.strictObject({
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		body: z.strictObject({
			properties: z.record(z.string(), z.json()).nullable().optional(),
			recipients: z.array(z.json()),
		}),
	}),
	'messages.markUnread': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.markRead': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'schedules.delete': z.strictObject({
		body: z.strictObject({
			schedule_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'schedules.list': z.strictObject({
		workflow: z.string().min(1),
		'recipients[]': z.array(z.json()).optional(),
		tenant: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'schedules.create': z.strictObject({
		body: z.strictObject({
			actor: z
				.union([z.string().min(1), z.record(z.string(), z.json())])
				.optional(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			ending_at: z.string().min(1).nullable().optional(),
			recipients: z.array(z.json()),
			repeats: z
				.array(
					z.strictObject({
						__typename: z.string().min(1).optional(),
						day_of_month: z.number().int().nullable().optional(),
						days: z.array(z.json()).nullable().optional(),
						frequency: z.enum(['daily', 'weekly', 'monthly', 'hourly']),
						hours: z.number().int().nullable().optional(),
						interval: z.number().int().optional(),
						minutes: z.number().int().nullable().optional(),
					}),
				)
				.optional(),
			scheduled_at: z.string().min(1).nullable().optional(),
			tenant: z.json().optional(),
			workflow: z.string().min(1),
		}),
	}),
	'schedules.update': z.strictObject({
		body: z.strictObject({
			actor: z.json().nullish(),
			data: z.record(z.string(), z.json()).nullable().nullish(),
			ending_at: z.string().min(1).nullable().nullish(),
			repeats: z
				.array(
					z.strictObject({
						__typename: z.string().min(1).nullish(),
						day_of_month: z.number().int().nullable().nullish(),
						days: z.array(z.json()).nullable().nullish(),
						frequency: z.enum(['daily', 'weekly', 'monthly', 'hourly']),
						hours: z.number().int().nullable().nullish(),
						interval: z.number().int().nullish(),
						minutes: z.number().int().nullable().nullish(),
					}),
				)
				.nullish(),
			schedule_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
			scheduled_at: z.string().min(1).nullable().nullish(),
			tenant: z.json().nullish(),
		}),
	}),
	'objects.deletePreferenceSet': z.strictObject({
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'objects.getPreferenceSet': z.strictObject({
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'objects.updatePreferenceSet': z.strictObject({
		object_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			__persistence_strategy__: z.enum(['merge', 'replace']).optional(),
			categories: z.json().optional(),
			channel_types: z.json().optional(),
			channels: z.json().optional(),
			commercial_subscribed: z.json().optional(),
			workflows: z.json().optional(),
		}),
	}),
	'users.markGuideSeen': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		message_id: z.string().min(1),
		body: z.strictObject({
			channel_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			content: z.record(z.string(), z.json()),
			data: z.record(z.string(), z.json()).optional(),
			guide_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_key: z.string().min(1),
			guide_step_ref: z.string().min(1),
			tenant: z.string().min(1).optional(),
		}),
	}),
	'objects.bulkSet': z.strictObject({
		collection: z.string().min(1),
		body: z.strictObject({
			objects: z.array(
				z.looseObject({
					channel_data: z.json().optional(),
					created_at: z.string().min(1).nullable().optional(),
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					name: z.string().min(1).nullable().optional(),
					preferences: z.json().optional(),
				}),
			),
		}),
	}),
	'messages.markUnseenBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'objects.listSchedules': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		collection: z.string().min(1),
		tenant: z.string().min(1).optional(),
		workflow: z.string().min(1).optional(),
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
	}),
	'schedules.bulkCreate': z.strictObject({
		body: z.strictObject({
			schedules: z.array(
				z.strictObject({
					actor: z
						.union([z.string().min(1), z.record(z.string(), z.json())])
						.optional(),
					data: z.record(z.string(), z.json()).nullable().optional(),
					ending_at: z.string().min(1).nullable().optional(),
					recipient: z.json().optional(),
					repeats: z.array(z.record(z.string(), z.json())).optional(),
					scheduled_at: z.string().min(1).nullable().optional(),
					tenant: z.json().optional(),
					workflow: z.string().min(1),
				}),
			),
		}),
	}),
	'messages.markUnreadBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'workflowRecipientRuns.list': z.strictObject({
		after: z.string().min(1).optional(),
		before: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		workflow: z.string().min(1).optional(),
		status: z
			.array(
				z.enum([
					'queued',
					'processing',
					'paused',
					'completed',
					'cancelled',
					'exited',
				]),
			)
			.optional(),
		tenant: z.string().min(1).optional(),
		has_errors: z.boolean().optional(),
		recipient: z.json().optional(),
		starting_at: z.string().min(1).optional(),
		ending_at: z.string().min(1).optional(),
	}),
	'messages.markSeenBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'users.bulkSetPreferences': z.strictObject({
		body: z.strictObject({
			preferences: z.strictObject({
				__persistence_strategy__: z.enum(['merge', 'replace']).optional(),
				categories: z.json().optional(),
				channel_types: z.json().optional(),
				channels: z.json().optional(),
				commercial_subscribed: z.json().optional(),
				id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				workflows: z.json().optional(),
			}),
			user_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'messages.markReadBatch': z.strictObject({
		body: z.strictObject({
			message_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'messages.batchGetContents': z.strictObject({
		message_ids: z.array(
			z.union([z.string().min(1), z.number().int().transform(String)]),
		),
	}),
	'users.markGuideInteracted': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		message_id: z.string().min(1),
		body: z.strictObject({
			channel_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			guide_key: z.string().min(1),
			guide_step_ref: z.string().min(1),
			metadata: z.record(z.string(), z.json()).optional(),
			tenant: z.string().min(1).optional(),
		}),
	}),
	'messages.get': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.unarchive': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'users.listPreferenceSets': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'users.deletePreferenceSet': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'users.getPreferenceSet': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant: z.string().min(1).optional(),
	}),
	'users.updatePreferenceSet': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			__persistence_strategy__: z.enum(['merge', 'replace']).optional(),
			categories: z.json().optional(),
			channel_types: z.json().optional(),
			channels: z.json().optional(),
			commercial_subscribed: z.json().optional(),
			workflows: z.json().optional(),
		}),
	}),
};
export const knockEndpointOutputSchemas = {
	'objects.bulkDeleteSubscriptions': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.getPreferenceCenterConfig': z
		.looseObject({
			account_name: z.string().nullish(),
			branding: z
				.looseObject({
					dark: z.looseObject({}).nullish(),
					icon_url: z.string().nullish(),
					logo_url: z.string().nullish(),
					primary_color: z.string().nullish(),
					primary_color_contrast: z.string().nullish(),
				})
				.nullish(),
			config: z
				.looseObject({
					body: z.string().nullish(),
					rows: z.array(z.record(z.string(), z.json())).nullish(),
					show_account_name: z.boolean().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			knock_branding_required: z.boolean().nullish(),
			user_email: z.string().nullish(),
		})
		.refine(hasPayload),
	'channels.bulkUpdateMessagesForChannel': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'bulkOperations.getBulkOperation': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'objects.bulkAddSubscriptions': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.list': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'objects.delete': z.null().nullable(),
	'objects.get': z
		.looseObject({
			__typename: z.string().nullish(),
			collection: z.string().nullish(),
			created_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			properties: z.record(z.string(), z.json()).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'objects.set': z
		.looseObject({
			__typename: z.string().nullish(),
			collection: z.string().nullish(),
			created_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			properties: z.record(z.string(), z.json()).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.markGuideInteractedBatch': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'users.listSubscriptions': z
		.looseObject({
			entries: z.array(z.looseObject({})).nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'workflows.cancel': z.null().nullable(),
	'users.markGuideUnarchived': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'users.markGuideArchivedBatch': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'messages.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					channel: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'messages.markInteracted': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.listEvents': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'users.listMessages': z
		.looseObject({
			items: z.array(
				z.looseObject({
					channel: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'objects.bulkDelete': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.listGuides': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			guide_group_display_logs: z.record(z.string(), z.json()).nullish(),
			guide_groups: z.array(z.looseObject({})).nullish(),
			ineligible_guides: z
				.array(z.looseObject({ message: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'users.listSchedules': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'messages.getContents': z
		.looseObject({
			__typename: z.string().nullish(),
			data: z.record(z.string(), z.json()),
			inserted_at: z.string().nullish(),
			message_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'users.getInAppFeedSettings': z
		.looseObject({
			features: z
				.looseObject({ branding_required: z.boolean().nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'users.resetGuideEngagement': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'objects.listPreferenceSets': z
		.array(
			z.looseObject({
				categories: z.json().nullish(),
				channel_types: z.json().nullish(),
				channels: z.json().nullish(),
				commercial_subscribed: z.json().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
				workflows: z.json().nullish(),
			}),
		)
		.refine(hasPayload),
	'messages.listActivities': z
		.looseObject({
			items: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'tenants.list': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'objects.listMessages': z
		.looseObject({
			items: z.array(
				z.looseObject({
					channel: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'messages.markArchivedBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'users.listInAppFeedItems': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			meta: z
				.looseObject({
					__typename: z.string().nullish(),
					total_count: z.union([z.string(), z.number()]).nullish(),
					unread_count: z.union([z.string(), z.number()]).nullish(),
					unseen_count: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			vars: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'messages.markUnarchivedBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'users.merge': z
		.looseObject({
			__typename: z.string().nullish(),
			avatar: z.string().nullish(),
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			phone_number: z.string().nullish(),
			timezone: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'objects.list': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'workflowRecipientRuns.get': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			__typename: z.string().nullish(),
			actor: z.json().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			recipient: z.json().nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			trigger_source: z
				.looseObject({
					audience_key: z.string().nullish(),
					cancellation_key: z.string().nullish(),
					schedule_id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
			workflow_run_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.markSeen': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.bulkDelete': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.bulkIdentify': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'tenants.bulkSet': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'audiences.removeMembers': z.null().nullable(),
	'audiences.listMembers': z
		.looseObject({
			entries: z.array(z.looseObject({})).nullish(),
			page_info: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					total_count: z.union([z.string(), z.number()]).nullish(),
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'audiences.addMembers': z.null().nullable(),
	'messages.archive': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'workflows.trigger': z
		.looseObject({
			workflow_run_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'users.markGuideArchived': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'tenants.bulkDelete': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.delete': z.null().nullable(),
	'users.get': z
		.looseObject({
			__typename: z.string().nullish(),
			avatar: z.string().nullish(),
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			phone_number: z.string().nullish(),
			timezone: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.identify': z
		.looseObject({
			__typename: z.string().nullish(),
			avatar: z.string().nullish(),
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			phone_number: z.string().nullish(),
			timezone: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.markInteractedBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'tenants.delete': z.null().nullable(),
	'tenants.get': z
		.looseObject({
			__typename: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			settings: z
				.looseObject({
					branding: z.looseObject({}).nullish(),
					preference_set: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'tenants.set': z.record(z.string(), z.json()).refine(hasPayload),
	'users.markGuideSeenBatch': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'messages.markUnseen': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'objects.deleteSubscriptions': z
		.array(
			z.looseObject({
				__typename: z.string().nullish(),
				inserted_at: z.string().nullish(),
				object: z
					.looseObject({
						created_at: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				recipient: z.record(z.string(), z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'objects.listSubscriptions': z
		.looseObject({
			entries: z.array(z.looseObject({})).nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'objects.addSubscriptions': z
		.array(
			z.looseObject({
				__typename: z.string().nullish(),
				inserted_at: z.string().nullish(),
				object: z
					.looseObject({
						created_at: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					})
					.nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				recipient: z.record(z.string(), z.json()).nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'messages.markUnread': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.markRead': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'schedules.delete': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actor: z.json().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					last_occurrence_at: z.string().nullish(),
					next_occurrence_at: z.string().nullish(),
					recipient: z.record(z.string(), z.json()).nullish(),
					repeats: z.array(z.record(z.string(), z.json())).nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'schedules.list': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'schedules.create': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actor: z.json().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					last_occurrence_at: z.string().nullish(),
					next_occurrence_at: z.string().nullish(),
					recipient: z.record(z.string(), z.json()).nullish(),
					repeats: z.array(z.record(z.string(), z.json())).nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'schedules.update': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actor: z.json().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					last_occurrence_at: z.string().nullish(),
					next_occurrence_at: z.string().nullish(),
					recipient: z.record(z.string(), z.json()).nullish(),
					repeats: z.array(z.record(z.string(), z.json())).nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'objects.deletePreferenceSet': z.null().nullable(),
	'objects.getPreferenceSet': z
		.looseObject({
			categories: z.json().nullish(),
			channel_types: z.json().nullish(),
			channels: z.json().nullish(),
			commercial_subscribed: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			workflows: z.json().nullish(),
		})
		.refine(hasPayload),
	'objects.updatePreferenceSet': z
		.looseObject({
			categories: z.json().nullish(),
			channel_types: z.json().nullish(),
			channels: z.json().nullish(),
			commercial_subscribed: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			workflows: z.json().nullish(),
		})
		.refine(hasPayload),
	'users.markGuideSeen': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'objects.bulkSet': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.markUnseenBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'objects.listSchedules': z
		.looseObject({
			entries: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'schedules.bulkCreate': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.markUnreadBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'workflowRecipientRuns.list': z
		.looseObject({
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
			page_info: z
				.looseObject({
					__typename: z.string().nullish(),
					after: z.string().nullish(),
					before: z.string().nullish(),
					page_size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'messages.markSeenBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'users.bulkSetPreferences': z
		.looseObject({
			__typename: z.string().nullish(),
			completed_at: z.string().nullish(),
			error_count: z.union([z.string(), z.number()]).nullish(),
			error_items: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			estimated_total_rows: z.union([z.string(), z.number()]).nullish(),
			failed_at: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			name: z.string().nullish(),
			processed_rows: z.union([z.string(), z.number()]).nullish(),
			progress_path: z.string().nullish(),
			started_at: z.string().nullish(),
			status: z.string(),
			success_count: z.union([z.string(), z.number()]).nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.markReadBatch': z
		.union([
			z.array(
				z.looseObject({
					__typename: z.string().nullish(),
					actors: z.array(z.json()).nullish(),
					archived_at: z.string().nullish(),
					channel: z
						.looseObject({
							created_at: z.string().nullish(),
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					channel_id: z.union([z.string(), z.number()]).nullish(),
					clicked_at: z.string().nullish(),
					data: z.record(z.string(), z.json()).nullish(),
					engagement_statuses: z.array(z.string()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					inserted_at: z.string().nullish(),
					interacted_at: z.string().nullish(),
					link_clicked_at: z.string().nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					read_at: z.string().nullish(),
					recipient: z.json().nullish(),
					recipient_snapshot: z
						.looseObject({ name: z.string().nullish() })
						.nullish(),
					scheduled_at: z.string().nullish(),
					seen_at: z.string().nullish(),
					source: z.looseObject({ type: z.string().nullish() }).nullish(),
					status: z.string().nullish(),
					tenant: z.string().nullish(),
					updated_at: z.string().nullish(),
					workflow: z.string().nullish(),
				}),
			),
			z.object({
				successful: z.array(z.json()),
				failures: z.array(
					z.object({ id: z.string(), code: z.string(), parameter: z.string() }),
				),
			}),
		])
		.refine(hasPayload),
	'messages.batchGetContents': z
		.array(
			z.looseObject({
				__typename: z.string().nullish(),
				data: z.record(z.string(), z.json()).nullish(),
				inserted_at: z.string().nullish(),
				message_id: z.union([z.string(), z.number()]).nullish(),
			}),
		)
		.refine(hasPayload),
	'users.markGuideInteracted': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'messages.get': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.unarchive': z
		.looseObject({
			__typename: z.string().nullish(),
			actors: z.array(z.json()).nullish(),
			archived_at: z.string().nullish(),
			channel: z
				.looseObject({
					created_at: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					provider: z.string().nullish(),
					type: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
			channel_id: z.union([z.string(), z.number()]).nullish(),
			clicked_at: z.string().nullish(),
			data: z.record(z.string(), z.json()).nullish(),
			engagement_statuses: z.array(z.string()).nullish(),
			id: z.union([z.string(), z.number()]),
			inserted_at: z.string().nullish(),
			interacted_at: z.string().nullish(),
			link_clicked_at: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			read_at: z.string().nullish(),
			recipient: z.json().nullish(),
			recipient_snapshot: z
				.looseObject({
					channel_id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					via_incoming_webhook: z.boolean().nullish(),
				})
				.nullish(),
			scheduled_at: z.string().nullish(),
			seen_at: z.string().nullish(),
			source: z
				.looseObject({
					__typename: z.string().nullish(),
					branch_path: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.string()).nullish(),
					key: z.string().nullish(),
					step_ref: z.string().nullish(),
					type: z.string().nullish(),
					version_id: z.union([z.string(), z.number()]).nullish(),
					workflow_recipient_run_id: z
						.union([z.string(), z.number()])
						.nullish(),
					workflow_run_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			status: z.string(),
			tenant: z.string().nullish(),
			updated_at: z.string().nullish(),
			workflow: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.listPreferenceSets': z
		.array(
			z.looseObject({
				categories: z.json().nullish(),
				channel_types: z.json().nullish(),
				channels: z.json().nullish(),
				commercial_subscribed: z.json().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
				workflows: z.json().nullish(),
			}),
		)
		.refine(hasPayload),
	'users.deletePreferenceSet': z.null().nullable(),
	'users.getPreferenceSet': z
		.looseObject({
			categories: z.json().nullish(),
			channel_types: z.json().nullish(),
			channels: z.json().nullish(),
			commercial_subscribed: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			workflows: z.json().nullish(),
		})
		.refine(hasPayload),
	'users.updatePreferenceSet': z
		.looseObject({
			categories: z.json().nullish(),
			channel_types: z.json().nullish(),
			channels: z.json().nullish(),
			commercial_subscribed: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			workflows: z.json().nullish(),
		})
		.refine(hasPayload),
};
