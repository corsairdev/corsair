// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { z } from 'zod';

function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined &&
			![
				'meta',
				'metadata',
				'variables',
				'data',
				'properties',
				'customData',
				'topic_data',
				'raw',
				'headers',
				'query_params',
				'content',
				'profile',
				'message',
				'elements',
			].includes(k) &&
			((names.test(k) &&
				!(k === 'state' && v === 'DRAFT') &&
				!(k === 'enabled' && 'state' in value && value.state === 'DRAFT')) ||
				hasSensitiveSetting(v, names)),
	);
}
// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const courierEndpointInputSchemas = {
	'messages.list': z.strictObject({
		archived: z.boolean().nullable().optional(),
		cursor: z.string().min(1).nullable().optional(),
		event: z.string().min(1).nullable().optional(),
		list: z.string().min(1).nullable().optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
		notification: z.string().min(1).nullable().optional(),
		provider: z.array(z.string().min(1).nullable()).optional(),
		recipient: z.string().min(1).nullable().optional(),
		status: z.array(z.string().min(1).nullable()).optional(),
		tag: z.array(z.string().min(1).nullable()).optional(),
		tags: z.string().min(1).nullable().optional(),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
		enqueued_after: z.string().min(1).nullable().optional(),
		traceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
	}),
	'audiences.delete': z.strictObject({
		audience_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'audiences.get': z.strictObject({
		audience_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'audiences.update': z.strictObject({
		audience_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			name: z.string().min(1).nullable().optional(),
			description: z.string().min(1).nullable().optional(),
			operator: z.enum(['AND', 'OR']).optional(),
			filter: z
				.strictObject({
					operator: z.string().min(1).optional(),
					filters: z.array(z.record(z.string(), z.json())).optional(),
					path: z.string().min(1).optional(),
					value: z.json().optional(),
				})
				.optional(),
		}),
	}),
	'audiences.listAudiences': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
	}),
	'audiences.listMembers': z.strictObject({
		audience_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'auditEvents.get': z.strictObject({
		'audit-event-id': z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'auditEvents.list': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
	}),
	'automations.invokeAdHocAutomation': z.strictObject({
		body: z.strictObject({
			automation: z.strictObject({
				cancelation_token: z.string().min(1).nullable().optional(),
				steps: z.array(z.record(z.string(), z.json())),
			}),
			brand: z.string().min(1).nullable().optional(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			profile: z.record(z.string(), z.json()).nullable().optional(),
			recipient: z.string().min(1).nullable().optional(),
			template: z.string().min(1).nullable().optional(),
		}),
	}),
	'automations.invokeAutomationTemplate': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			brand: z.string().min(1).nullable().optional(),
			data: z.record(z.string(), z.json()).nullable().optional(),
			profile: z.record(z.string(), z.json()).nullable().optional(),
			recipient: z.string().min(1).nullable(),
			template: z.string().min(1).nullable().optional(),
		}),
	}),
	'automations.listRuns': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.string().min(1).optional(),
		status: z.string().min(1).optional(),
		template_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
	}),
	'automations.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		version: z.enum(['published', 'draft']).optional(),
	}),
	'automations.listRunSteps': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'brands.create': z.strictObject({
		body: z.strictObject({
			id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
			name: z.string().min(1),
			settings: z.strictObject({
				colors: z
					.looseObject({
						primary: z.string().min(1).optional(),
						secondary: z.string().min(1).optional(),
					})
					.optional(),
				email: z
					.strictObject({
						templateOverride: z.record(z.string(), z.json()).optional(),
						head: z.record(z.string(), z.json()).optional(),
						footer: z.record(z.string(), z.json()).optional(),
						header: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				inapp: z
					.strictObject({
						borderRadius: z.string().min(1).nullable().optional(),
						disableMessageIcon: z.boolean().nullable().optional(),
						fontFamily: z.string().min(1).nullable().optional(),
						placement: z.enum(['top', 'bottom', 'left', 'right']).optional(),
						widgetBackground: z.record(z.string(), z.json()),
						colors: z.record(z.string(), z.json()),
						icons: z.record(z.string(), z.json()),
					})
					.optional(),
			}),
			snippets: z
				.strictObject({
					items: z.array(z.record(z.string(), z.json())).nullable().optional(),
				})
				.optional(),
		}),
	}),
	'brands.list': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
		limit: z.number().int().optional(),
	}),
	'brands.delete': z.strictObject({
		brand_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'brands.get': z.strictObject({
		brand_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'brands.replace': z.strictObject({
		brand_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			settings: z
				.strictObject({
					colors: z
						.looseObject({
							primary: z.string().min(1).optional(),
							secondary: z.string().min(1).optional(),
						})
						.optional(),
					email: z
						.strictObject({
							templateOverride: z.record(z.string(), z.json()).optional(),
							head: z.record(z.string(), z.json()).optional(),
							footer: z.record(z.string(), z.json()).optional(),
							header: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					inapp: z
						.strictObject({
							borderRadius: z.string().min(1).nullable().optional(),
							disableMessageIcon: z.boolean().nullable().optional(),
							fontFamily: z.string().min(1).nullable().optional(),
							placement: z.enum(['top', 'bottom', 'left', 'right']).optional(),
							widgetBackground: z.record(z.string(), z.json()),
							colors: z.record(z.string(), z.json()),
							icons: z.record(z.string(), z.json()),
						})
						.optional(),
				})
				.optional(),
			snippets: z
				.strictObject({
					items: z.array(z.record(z.string(), z.json())).nullable().optional(),
				})
				.optional(),
		}),
	}),
	'broadcasts.archive': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'broadcasts.retrieve': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'broadcasts.update': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'broadcasts.cancel': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'broadcasts.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			channel: z.enum(['email', 'sms', 'push', 'inbox', 'slack', 'msteams']),
		}),
	}),
	'broadcasts.list': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
		limit: z.number().int().optional(),
	}),
	'broadcasts.duplicate': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'broadcasts.retrieveContent': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		version: z.string().min(1).optional(),
	}),
	'broadcasts.putContent': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			content: z.strictObject({
				version: z.string().min(1),
				elements: z.array(z.record(z.string(), z.json())),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'broadcasts.schedule': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			recipient_type: z.enum(['list', 'audience']),
			recipient_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			scheduled_to: z.string().min(1),
			timezone: z.string().min(1).optional(),
		}),
	}),
	'broadcasts.send': z.strictObject({
		broadcastId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			recipient_type: z.enum(['list', 'audience']),
			recipient_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'bulk.ingestUsers': z.strictObject({
		job_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			users: z.array(
				z.strictObject({
					preferences: z.record(z.string(), z.json()).optional(),
					profile: z.record(z.string(), z.json()).nullable().optional(),
					recipient: z.string().min(1).nullable().optional(),
					data: z.json().nullable().optional(),
					to: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'bulk.getJob': z.strictObject({
		job_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bulk.createJob': z.strictObject({
		body: z.strictObject({
			message: z.strictObject({
				brand: z.string().min(1).nullable().optional(),
				data: z.record(z.string(), z.json()).nullable().optional(),
				event: z.string().min(1),
				message: z
					.strictObject({
						template: z.string().min(1).optional(),
						content: z.record(z.string(), z.json()).optional(),
						brand_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						channels: z.record(z.string(), z.json()).optional(),
						data: z.record(z.string(), z.json()).optional(),
						metadata: z.record(z.string(), z.json()).optional(),
						providers: z.record(z.string(), z.json()).optional(),
						routing: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				template: z.string().min(1).nullable().optional(),
				content: z.record(z.string(), z.json()).optional(),
				locale: z.record(z.string(), z.json()).nullable().optional(),
				override: z.record(z.string(), z.json()).nullable().optional(),
			}),
		}),
	}),
	'bulk.getUsers': z.strictObject({
		job_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'bulk.runJob': z.strictObject({
		job_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'digests.listInstances': z.strictObject({
		schedule_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'digests.release': z.strictObject({
		schedule_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'journeys.archiveTemplate': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'journeys.getTemplate': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		version: z.string().min(1).optional(),
	}),
	'journeys.replaceTemplate': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.union([
			z.strictObject({
				notification: z.strictObject({
					name: z.string().min(1),
					tags: z.array(z.string().min(1)),
					brand: z
						.strictObject({
							id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					subscription: z
						.strictObject({
							topic_id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					content: z.strictObject({
						elements: z.array(z.json()),
						version: z.enum(['2022-01-01']),
					}),
				}),
				state: z.string().min(1).optional(),
			}),
			z.looseObject({ name: z.string(), content: z.json() }),
		]),
	}),
	'journeys.archive': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'journeys.get': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		version: z.string().min(1).optional(),
	}),
	'journeys.replace': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			name: z.string().min(1),
			nodes: z.array(z.record(z.string(), z.json())),
			enabled: z.boolean().optional(),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			cancelation_token: z.string().min(1).optional(),
		}),
	}),
	'journeys.cancel': z.strictObject({
		body: z.union([
			z.strictObject({ cancelation_token: z.string().min(1) }),
			z.strictObject({ run_id: z.string().min(1) }),
		]),
	}),
	'journeys.create': z
		.strictObject({
			body: z.strictObject({
				name: z.string().min(1),
				nodes: z.array(z.record(z.string(), z.json())),
				enabled: z.boolean().optional(),
				state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
				cancelation_token: z.string().min(1).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(state|published|enabled|publish|status|webhook|trigger_empty|schedule|schedules)$/i,
				),
			'Use journeys.createAndPublish for live settings.',
		),
	'journeys.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		version: z.enum(['published', 'draft']).optional(),
	}),
	'journeys.createTemplate': z
		.strictObject({
			templateId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			body: z.strictObject({
				state: z.string().min(1).optional(),
				channel: z.string().min(1),
				notification: z.strictObject({
					name: z.string().min(1),
					tags: z.array(z.string().min(1)),
					brand: z
						.strictObject({
							id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					subscription: z
						.strictObject({
							topic_id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					content: z.strictObject({
						elements: z.array(z.json()),
						version: z.enum(['2022-01-01']),
					}),
				}),
				providerKey: z.string().min(1).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(state|published|enabled|publish|status|webhook|trigger_empty|schedule|schedules)$/i,
				),
			'Use journeys.createTemplateAndPublish for live settings.',
		),
	'journeys.listTemplates': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'journeys.getRun': z.strictObject({
		run_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'journeys.getTemplateContent': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		version: z.string().min(1).optional(),
	}),
	'journeys.replaceTemplateContent': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			content: z.strictObject({
				version: z.string().min(1),
				elements: z.array(z.record(z.string(), z.json())),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'journeys.invoke': z.strictObject({
		retryKey: z
			.string()
			.regex(/^[\x21-\x7e]{1,128}$/)
			.optional(),
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			user_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			profile: z.record(z.string(), z.json()).optional(),
			data: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'journeys.listRuns': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.string().min(1).optional(),
		status: z.string().min(1).optional(),
		template_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
	}),
	'journeys.listRunSteps': z.strictObject({
		run_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'journeys.listTemplateVersions': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'journeys.listVersions': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'journeys.publishTemplate': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'journeys.publish': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'journeys.replaceTemplateLocale': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		notificationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		localeId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			elements: z.array(
				z.looseObject({
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					content: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
					href: z.string().min(1).optional(),
					src: z.string().min(1).optional(),
					elements: z.array(z.record(z.string(), z.json())).optional(),
					raw: z.record(z.string(), z.json()).optional(),
				}),
			),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'lists.addSubscribers': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			recipients: z.array(
				z.strictObject({
					recipientId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					preferences: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'lists.getSubscribers': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'lists.updateSubscribers': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			recipients: z.array(
				z.strictObject({
					recipientId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					preferences: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'lists.delete': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'lists.get': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'lists.update': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			preferences: z
				.strictObject({
					categories: z.record(z.string(), z.json()).optional(),
					notifications: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
		}),
	}),
	'lists.list': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
		pattern: z.string().min(1).nullable().optional(),
	}),
	'lists.restore': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.record(z.string(), z.json()),
	}),
	'lists.subscribe': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			preferences: z
				.strictObject({
					categories: z.record(z.string(), z.json()).optional(),
					notifications: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
		}),
	}),
	'lists.unsubscribe': z.strictObject({
		list_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messages.archive': z.strictObject({
		request_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.cancel': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.getContent': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.getHistory': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		type: z.string().min(1).nullable().optional(),
	}),
	'messages.get': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.resend': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'workspacePreferences.archive': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'workspacePreferences.retrieve': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'workspacePreferences.replace': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			routing_options: z
				.array(
					z.enum([
						'direct_message',
						'email',
						'push',
						'sms',
						'webhook',
						'inbox',
					]),
				)
				.nullable()
				.optional(),
			has_custom_routing: z.boolean().nullable().optional(),
		}),
	}),
	'workspacePreferences.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			routing_options: z
				.array(
					z.enum([
						'direct_message',
						'email',
						'push',
						'sms',
						'webhook',
						'inbox',
					]),
				)
				.nullable()
				.optional(),
			has_custom_routing: z.boolean().nullable().optional(),
		}),
	}),
	'workspacePreferences.list': z.strictObject({}),
	'workspacePreferences.listLogs': z.strictObject({
		user_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		since: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'workspacePreferences.publish': z.strictObject({
		body: z
			.strictObject({
				heading: z.string().min(1).nullable().optional(),
				description: z.string().min(1).nullable().optional(),
				brand_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable()
					.optional(),
			})
			.optional(),
	}),
	'previews.archiveDeviceSet': z.strictObject({
		deviceSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'previews.retrieveDeviceSet': z.strictObject({
		deviceSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'previews.updateDeviceSet': z.strictObject({
		deviceSetId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			name: z.string().min(1),
			device_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'previews.createDeviceSet': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			device_ids: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'previews.listDeviceSets': z.strictObject({}),
	'previews.listDevices': z.strictObject({}),
	'routingStrategies.archive': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'routingStrategies.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'routingStrategies.replace': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			tags: z.array(z.string().min(1)).nullable().optional(),
			routing: z.strictObject({
				method: z.enum(['all', 'single']),
				channels: z.array(z.json()),
			}),
			channels: z.record(z.string(), z.json()).optional(),
			providers: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'routingStrategies.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			tags: z.array(z.string().min(1)).nullable().optional(),
			routing: z.strictObject({
				method: z.enum(['all', 'single']),
				channels: z.array(z.json()),
			}),
			channels: z.record(z.string(), z.json()).optional(),
			providers: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'routingStrategies.list': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
		limit: z.number().int().optional(),
	}),
	'routingStrategies.listNotifications': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		cursor: z.string().min(1).nullable().optional(),
		limit: z.number().int().optional(),
	}),
	'notifications.archive': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'notifications.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		version: z.string().min(1).optional(),
	}),
	'notifications.replace': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			notification: z.strictObject({
				alias: z.string().min(1).nullable().optional(),
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z
					.strictObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				subscription: z
					.strictObject({
						topic_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				routing: z
					.strictObject({
						strategy_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				content: z.strictObject({
					version: z.string().min(1),
					elements: z.array(z.json()),
				}),
				email: z
					.strictObject({
						from: z.string().min(1).optional(),
						reply_to: z.string().min(1).optional(),
						cc: z.array(z.json()).optional(),
						bcc: z.array(z.json()).optional(),
					})
					.nullable()
					.optional(),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'notifications.cancelSubmission': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		submissionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'notifications.getSubmissionChecks': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		submissionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'notifications.replaceSubmissionChecks': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		submissionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			checks: z.array(
				z.strictObject({
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					status: z.enum(['RESOLVED', 'FAILED', 'PENDING']),
					type: z.enum(['custom']),
				}),
			),
		}),
	}),
	'notifications.create': z
		.strictObject({
			body: z.strictObject({
				notification: z.strictObject({
					alias: z.string().min(1).nullable().optional(),
					name: z.string().min(1),
					tags: z.array(z.string().min(1)),
					brand: z
						.strictObject({
							id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					subscription: z
						.strictObject({
							topic_id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					routing: z
						.strictObject({
							strategy_id: z.union([
								z.string().min(1),
								z.number().int().transform(String),
							]),
						})
						.nullable(),
					content: z.strictObject({
						version: z.string().min(1),
						elements: z.array(z.json()),
					}),
					email: z
						.strictObject({
							from: z.string().min(1).optional(),
							reply_to: z.string().min(1).optional(),
							cc: z.array(z.json()).optional(),
							bcc: z.array(z.json()).optional(),
						})
						.nullable()
						.optional(),
				}),
				state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(state|published|enabled|publish|status|webhook|trigger_empty|schedule|schedules)$/i,
				),
			'Use notifications.createAndPublish for live settings.',
		),
	'notifications.list': z.strictObject({
		cursor: z.string().min(1).nullable().optional(),
		limit: z.number().int().optional(),
		notes: z.boolean().nullable().optional(),
		event_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		tags: z.string().min(1).optional(),
	}),
	'notifications.getContent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		version: z.string().min(1).optional(),
	}),
	'notifications.putContent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			content: z.strictObject({
				version: z.string().min(1),
				elements: z.array(z.record(z.string(), z.json())),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'notifications.getMetrics': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		granularity: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH']).optional(),
		lookback: z.string().min(1).optional(),
		start: z.string().min(1).optional(),
		end: z.string().min(1).optional(),
	}),
	'notifications.listVersions': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'notifications.publish': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'notifications.putElement': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			elementId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			body: z.looseObject({
				type: z.string().min(1),
				channels: z.array(z.string().min(1)).optional(),
				data: z.record(z.string(), z.json()).optional(),
				if: z.string().min(1).optional(),
				loop: z.string().min(1).optional(),
				ref: z.string().min(1).optional(),
				state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(state|published|enabled|publish|status|webhook|trigger_empty|schedule|schedules)$/i,
				),
			'Use notifications.putElementAndPublish for live settings.',
		),
	'notifications.putLocale': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			localeId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			body: z.strictObject({
				elements: z.array(
					z.looseObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						content: z.string().min(1).optional(),
						title: z.string().min(1).optional(),
						href: z.string().min(1).optional(),
						src: z.string().min(1).optional(),
						elements: z.array(z.record(z.string(), z.json())).optional(),
						raw: z.record(z.string(), z.json()).optional(),
					}),
				),
				state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(state|published|enabled|publish|status|webhook|trigger_empty|schedule|schedules)$/i,
				),
			'Use notifications.putLocaleAndPublish for live settings.',
		),
	'tenants.replaceTemplate': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			published: z.boolean().optional(),
			template: z.strictObject({
				channels: z.record(z.string(), z.json()).optional(),
				content: z.strictObject({
					version: z.string().min(1),
					elements: z.array(z.json()),
					scope: z.enum(['default', 'strict']).optional(),
				}),
				providers: z.record(z.string(), z.json()).optional(),
				routing: z
					.strictObject({
						method: z.enum(['all', 'single']),
						channels: z.array(z.json()),
					})
					.optional(),
			}),
		}),
	}),
	'tenants.deleteTemplate': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'tenants.getTemplateVersion': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		version: z.string().min(1),
	}),
	'tenants.publishTemplate': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'tenants.createOrReplace': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			parent_tenant_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
			default_preferences: z
				.strictObject({
					items: z.array(z.record(z.string(), z.json())).nullable().optional(),
				})
				.optional(),
			properties: z.record(z.string(), z.json()).nullable().optional(),
			user_profile: z.record(z.string(), z.json()).nullable().optional(),
			brand_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
		}),
	}),
	'tenants.delete': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'tenants.get': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'tenants.createOrReplaceDefaultPreferencesForTopic': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			status: z.enum(['OPTED_OUT', 'OPTED_IN', 'REQUIRED']),
			has_custom_routing: z.boolean().nullable().optional(),
			custom_routing: z
				.array(
					z.enum([
						'direct_message',
						'email',
						'push',
						'sms',
						'webhook',
						'inbox',
					]),
				)
				.nullable()
				.optional(),
		}),
	}),
	'tenants.removeDefaultPreferencesForTopic': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'tenants.list': z.strictObject({
		parent_tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
		limit: z.number().int().nullable().optional(),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'inbound.track': z.strictObject({
		body: z.strictObject({
			event: z.string().min(1),
			messageId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			properties: z.record(z.string(), z.json()),
			type: z.enum(['track']),
			userId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
		}),
	}),
	'profiles.create': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ profile: z.record(z.string(), z.json()) }),
	}),
	'profiles.delete': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'profiles.get': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'profiles.replace': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ profile: z.record(z.string(), z.json()) }),
	}),
	'profiles.mergeProfile': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			patch: z.array(
				z.strictObject({
					op: z.string().min(1),
					path: z.string().min(1),
					value: z.json().nullable().optional(),
					from: z.string().min(1).optional(),
				}),
			),
		}),
	}),
	'profiles.deleteListSubscription': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'profiles.getListSubscriptions': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'profiles.subscribeToList': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			lists: z.array(
				z.strictObject({
					listId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					preferences: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'workspacePreferences.deleteTopicDigest': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'workspacePreferences.releaseTopicDigest': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
			tenant_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'workspacePreferences.archiveTopic': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'workspacePreferences.getTopic': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'workspacePreferences.replaceTopic': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			default_status: z.enum(['OPTED_OUT', 'OPTED_IN', 'REQUIRED']),
			routing_options: z
				.array(
					z.enum([
						'direct_message',
						'email',
						'push',
						'sms',
						'webhook',
						'inbox',
					]),
				)
				.nullable()
				.optional(),
			allowed_preferences: z
				.array(z.enum(['snooze', 'channel_preferences']))
				.nullable()
				.optional(),
			include_unsubscribe_header: z.boolean().nullable().optional(),
			topic_data: z.record(z.string(), z.json()).nullable().optional(),
			digest: z
				.strictObject({
					template_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					schedules: z.array(z.record(z.string(), z.json())).optional(),
					categories: z.array(z.record(z.string(), z.json())).optional(),
					trigger_empty: z.boolean().optional(),
					audience_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'workspacePreferences.createTopic': z
		.strictObject({
			section_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().min(1).nullable().optional(),
				default_status: z.enum(['OPTED_OUT', 'OPTED_IN', 'REQUIRED']),
				routing_options: z
					.array(
						z.enum([
							'direct_message',
							'email',
							'push',
							'sms',
							'webhook',
							'inbox',
						]),
					)
					.nullable()
					.optional(),
				allowed_preferences: z
					.array(z.enum(['snooze', 'channel_preferences']))
					.nullable()
					.optional(),
				include_unsubscribe_header: z.boolean().nullable().optional(),
				topic_data: z.record(z.string(), z.json()).nullable().optional(),
				digest: z
					.strictObject({
						template_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						schedules: z.array(z.record(z.string(), z.json())),
						categories: z.array(z.record(z.string(), z.json())).optional(),
						trigger_empty: z.boolean().optional(),
						audience_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					})
					.nullable()
					.optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(state|published|enabled|publish|status|webhook|trigger_empty|schedule|schedules)$/i,
				),
			'Use workspacePreferences.createTopicAndPublish for live settings.',
		),
	'workspacePreferences.listTopics': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'notifications.createPreview': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			device_set_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			device_ids: z
				.array(z.union([z.string().min(1), z.number().int().transform(String)]))
				.optional(),
			template_version: z.string().min(1).optional(),
			locale: z.string().min(1).optional(),
			data: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'notifications.listPreviews': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		cursor: z.string().min(1).nullable().optional(),
		limit: z.number().int().optional(),
	}),
	'notifications.getPreview': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		previewRunId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'messages.send': z.strictObject({
		retryKey: z
			.string()
			.regex(/^[\x21-\x7e]{1,128}$/)
			.optional(),
		body: z.strictObject({
			message: z.looseObject({
				to: z.union([z.looseObject({}), z.array(z.looseObject({}))]),
				template: z.string().optional(),
				content: z.looseObject({}).optional(),
				data: z.record(z.string(), z.json()).optional(),
				routing: z
					.looseObject({
						method: z.string().optional(),
						channels: z.array(z.json()).optional(),
					})
					.optional(),
				channels: z.record(z.string(), z.json()).optional(),
				providers: z.record(z.string(), z.json()).optional(),
				metadata: z.looseObject({}).optional(),
				context: z.looseObject({}).optional(),
				brand: z.string().optional(),
				delay: z.looseObject({}).optional(),
				timeout: z.json().optional(),
				preferences: z.looseObject({}).optional(),
			}),
		}),
	}),
	'users.addTenant': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			profile: z.record(z.string(), z.json()).nullable().optional(),
		}),
	}),
	'users.removeTenant': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'users.addTenants': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			tenants: z.array(
				z.strictObject({
					user_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.nullable()
						.optional(),
					type: z.enum(['user']).nullable().optional(),
					tenant_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					profile: z.record(z.string(), z.json()).nullable().optional(),
				}),
			),
		}),
	}),
	'users.listTenants': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		limit: z.number().int().nullable().optional(),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'users.removeAllTenants': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'tenants.getTemplate': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'tenants.listTemplates': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		limit: z.number().int().nullable().optional(),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'tenants.listUsers': z.strictObject({
		tenant_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		limit: z.number().int().nullable().optional(),
		cursor: z.string().min(1).nullable().optional(),
	}),
	'users.deletePreference': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
	}),
	'users.getPreference': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
	}),
	'users.updatePreference': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		topic_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
		body: z.strictObject({
			topic: z.strictObject({
				digest_schedule_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable()
					.optional(),
				status: z.enum(['OPTED_IN', 'OPTED_OUT', 'REQUIRED']),
				custom_routing: z
					.array(
						z.enum([
							'direct_message',
							'email',
							'push',
							'sms',
							'webhook',
							'inbox',
						]),
					)
					.nullable()
					.optional(),
				has_custom_routing: z.boolean().nullable().optional(),
			}),
		}),
	}),
	'users.listPreferences': z.strictObject({
		cursor: z.string().optional(),
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
	}),
	'users.replacePreferences': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
		body: z.strictObject({
			topics: z.array(
				z.strictObject({
					topic_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					status: z.enum(['OPTED_IN', 'OPTED_OUT']),
					has_custom_routing: z.boolean().optional(),
					custom_routing: z.array(z.json()).optional(),
				}),
			),
		}),
	}),
	'users.updatePreferences': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		tenant_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.nullable()
			.optional(),
		body: z.strictObject({
			topics: z.array(
				z.strictObject({
					topic_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					status: z.enum(['OPTED_IN', 'OPTED_OUT']),
					has_custom_routing: z.boolean().optional(),
					custom_routing: z.array(z.json()).optional(),
				}),
			),
		}),
	}),
	'journeys.createAndPublish': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			nodes: z.array(z.record(z.string(), z.json())),
			enabled: z.boolean().optional(),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			cancelation_token: z.string().min(1).optional(),
		}),
	}),
	'journeys.createTemplateAndPublish': z.strictObject({
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			state: z.string().min(1).optional(),
			channel: z.string().min(1),
			notification: z.strictObject({
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z
					.strictObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				subscription: z
					.strictObject({
						topic_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				content: z.strictObject({
					elements: z.array(z.json()),
					version: z.enum(['2022-01-01']),
				}),
			}),
			providerKey: z.string().min(1).optional(),
		}),
	}),
	'notifications.createAndPublish': z.strictObject({
		body: z.strictObject({
			notification: z.strictObject({
				alias: z.string().min(1).nullable().optional(),
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z
					.strictObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				subscription: z
					.strictObject({
						topic_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				routing: z
					.strictObject({
						strategy_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.nullable(),
				content: z.strictObject({
					version: z.string().min(1),
					elements: z.array(z.json()),
				}),
				email: z
					.strictObject({
						from: z.string().min(1).optional(),
						reply_to: z.string().min(1).optional(),
						cc: z.array(z.json()).optional(),
						bcc: z.array(z.json()).optional(),
					})
					.nullable()
					.optional(),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'notifications.putElementAndPublish': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		elementId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.looseObject({
			type: z.string().min(1),
			channels: z.array(z.string().min(1)).optional(),
			data: z.record(z.string(), z.json()).optional(),
			if: z.string().min(1).optional(),
			loop: z.string().min(1).optional(),
			ref: z.string().min(1).optional(),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'notifications.putLocaleAndPublish': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		localeId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			elements: z.array(
				z.looseObject({
					id: z.union([z.string().min(1), z.number().int().transform(String)]),
					content: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
					href: z.string().min(1).optional(),
					src: z.string().min(1).optional(),
					elements: z.array(z.record(z.string(), z.json())).optional(),
					raw: z.record(z.string(), z.json()).optional(),
				}),
			),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'workspacePreferences.createTopicAndPublish': z.strictObject({
		section_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			default_status: z.enum(['OPTED_OUT', 'OPTED_IN', 'REQUIRED']),
			routing_options: z
				.array(
					z.enum([
						'direct_message',
						'email',
						'push',
						'sms',
						'webhook',
						'inbox',
					]),
				)
				.nullable()
				.optional(),
			allowed_preferences: z
				.array(z.enum(['snooze', 'channel_preferences']))
				.nullable()
				.optional(),
			include_unsubscribe_header: z.boolean().nullable().optional(),
			topic_data: z.record(z.string(), z.json()).nullable().optional(),
			digest: z
				.strictObject({
					template_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					schedules: z.array(z.record(z.string(), z.json())),
					categories: z.array(z.record(z.string(), z.json())).optional(),
					trigger_empty: z.boolean().optional(),
					audience_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
};
export const courierEndpointOutputSchemas = {
	'messages.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'audiences.delete': z.null().nullable(),
	'audiences.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			operator: z.string().nullish(),
			filter: z
				.looseObject({
					operator: z.string().nullish(),
					filters: z.array(z.record(z.string(), z.json())).nullish(),
					path: z.string().nullish(),
					value: z.json().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'audiences.update': z
		.looseObject({
			audience: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					operator: z.string().nullish(),
					filter: z.looseObject({ value: z.json().nullish() }).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'audiences.listAudiences': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'audiences.listMembers': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			items: z.array(z.looseObject({})),
		})
		.refine(hasPayload),
	'auditEvents.get': z
		.looseObject({
			auditEventId: z.union([z.string(), z.number()]).nullish(),
			actor: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
				})
				.nullish(),
			target: z.string().nullish(),
			source: z.string().nullish(),
			timestamp: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'auditEvents.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(z.looseObject({ type: z.string().nullish() })),
		})
		.refine(hasPayload),
	'automations.invokeAdHocAutomation': z
		.looseObject({ runId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'automations.invokeAutomationTemplate': z
		.looseObject({ runId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'automations.listRuns': z
		.looseObject({
			runs: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			next_cursor: z.string().nullish(),
		})
		.refine(hasPayload),
	'automations.list': z
		.looseObject({
			templates: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			cursor: z.string().nullish(),
		})
		.refine(hasPayload),
	'automations.listRunSteps': z
		.looseObject({
			steps: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'brands.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			settings: z
				.looseObject({
					colors: z.looseObject({}).nullish(),
					email: z.looseObject({}).nullish(),
					inapp: z.looseObject({}).nullish(),
				})
				.nullish(),
			snippets: z
				.looseObject({
					items: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			version: z.string().nullish(),
		})
		.refine(hasPayload),
	'brands.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'brands.delete': z.null().nullable(),
	'brands.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			settings: z
				.looseObject({
					colors: z.looseObject({}).nullish(),
					email: z.looseObject({}).nullish(),
					inapp: z.looseObject({}).nullish(),
				})
				.nullish(),
			snippets: z
				.looseObject({
					items: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			version: z.string().nullish(),
		})
		.refine(hasPayload),
	'brands.replace': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			settings: z
				.looseObject({
					colors: z.looseObject({}).nullish(),
					email: z.looseObject({}).nullish(),
					inapp: z.looseObject({}).nullish(),
				})
				.nullish(),
			snippets: z
				.looseObject({
					items: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			version: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.archive': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.cancel': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					channel: z.string().nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'broadcasts.duplicate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.retrieveContent': z
		.looseObject({
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'broadcasts.putContent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.schedule': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'broadcasts.send': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			channel: z.string().nullish(),
			status: z.string(),
			schedule: z
				.looseObject({
					recipient_type: z.string().nullish(),
					recipient_id: z.union([z.string(), z.number()]).nullish(),
					scheduled_to: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			created_by: z.string().nullish(),
			updated_by: z.string().nullish(),
			archived_at: z.string().nullish(),
			archived_by: z.string().nullish(),
		})
		.refine(hasPayload),
	'bulk.ingestUsers': z.null().nullable(),
	'bulk.getJob': z
		.looseObject({
			job: z
				.looseObject({
					definition: z
						.looseObject({ message: z.record(z.string(), z.json()).nullish() })
						.nullish(),
					enqueued: z.union([z.string(), z.number()]).nullish(),
					failures: z.union([z.string(), z.number()]).nullish(),
					received: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'bulk.createJob': z
		.looseObject({ jobId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'bulk.getUsers': z
		.looseObject({
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'bulk.runJob': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'digests.listInstances': z
		.looseObject({
			type: z.string().nullish(),
			items: z.array(
				z.looseObject({
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			has_more: z.boolean().nullish(),
			cursor: z.string().nullish(),
			url: z.string().nullish(),
			next_url: z.string().nullish(),
		})
		.refine(hasPayload),
	'digests.release': z.null().nullable(),
	'journeys.archiveTemplate': z.null().nullable(),
	'journeys.getTemplate': z
		.looseObject({
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			content: z
				.looseObject({
					elements: z.array(z.record(z.string(), z.json())).nullish(),
					version: z.string().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.replaceTemplate': z
		.looseObject({
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			content: z
				.looseObject({
					elements: z.array(z.record(z.string(), z.json())).nullish(),
					version: z.string().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.archive': z.null().nullable(),
	'journeys.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			state: z.string().nullish(),
			enabled: z.boolean().nullish(),
			nodes: z.array(z.record(z.string(), z.json())).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'journeys.replace': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			state: z.string().nullish(),
			enabled: z.boolean().nullish(),
			nodes: z.array(z.record(z.string(), z.json())).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'journeys.cancel': z
		.looseObject({
			cancelation_token: z.string().nullish(),
			run_id: z.string().nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			state: z.string().nullish(),
			enabled: z.boolean().nullish(),
			nodes: z.array(z.record(z.string(), z.json())).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'journeys.list': z
		.looseObject({
			templates: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
			cursor: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.createTemplate': z
		.looseObject({
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			content: z
				.looseObject({
					elements: z.array(z.record(z.string(), z.json())).nullish(),
					version: z.string().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.listTemplates': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'journeys.getRun': z
		.looseObject({
			run: z
				.looseObject({
					run_id: z.union([z.string(), z.number()]).nullish(),
					template_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					source: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'journeys.getTemplateContent': z
		.looseObject({
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'journeys.replaceTemplateContent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.invoke': z
		.looseObject({ runId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'journeys.listRuns': z
		.looseObject({
			runs: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			next_cursor: z.string().nullish(),
			prev_cursor: z.string().nullish(),
		})
		.refine(hasPayload),
	'journeys.listRunSteps': z
		.looseObject({
			steps: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'journeys.listTemplateVersions': z
		.looseObject({
			versions: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'journeys.listVersions': z
		.looseObject({
			results: z.array(z.looseObject({ name: z.string().nullish() })),
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'journeys.publishTemplate': z.null().nullable(),
	'journeys.publish': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			state: z.string().nullish(),
			enabled: z.boolean().nullish(),
			nodes: z.array(z.record(z.string(), z.json())).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'journeys.replaceTemplateLocale': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'lists.addSubscribers': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'lists.getSubscribers': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			items: z.array(z.looseObject({})),
		})
		.refine(hasPayload),
	'lists.updateSubscribers': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'lists.delete': z.null().nullable(),
	'lists.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			created: z.string().nullish(),
			updated: z.string().nullish(),
		})
		.refine(hasPayload),
	'lists.update': z.null().nullable(),
	'lists.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'lists.restore': z.null().nullable(),
	'lists.subscribe': z.null().nullable(),
	'lists.unsubscribe': z.null().nullable(),
	'messages.archive': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'messages.cancel': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			status: z.string(),
			enqueued: z.union([z.string(), z.number()]).nullish(),
			sent: z.union([z.string(), z.number()]).nullish(),
			delivered: z.union([z.string(), z.number()]).nullish(),
			opened: z.union([z.string(), z.number()]).nullish(),
			clicked: z.union([z.string(), z.number()]).nullish(),
			recipient: z.string().nullish(),
			event: z.string().nullish(),
			notification: z.string().nullish(),
			error: z.string().nullish(),
			reason: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.getContent': z
		.looseObject({
			results: z.array(z.looseObject({ channel: z.string().nullish() })),
		})
		.refine(hasPayload),
	'messages.getHistory': z
		.looseObject({ results: z.array(z.record(z.string(), z.json())) })
		.refine(hasPayload),
	'messages.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			status: z.string(),
			enqueued: z.union([z.string(), z.number()]).nullish(),
			sent: z.union([z.string(), z.number()]).nullish(),
			delivered: z.union([z.string(), z.number()]).nullish(),
			opened: z.union([z.string(), z.number()]).nullish(),
			clicked: z.union([z.string(), z.number()]).nullish(),
			recipient: z.string().nullish(),
			event: z.string().nullish(),
			notification: z.string().nullish(),
			error: z.string().nullish(),
			reason: z.string().nullish(),
			providers: z.array(z.record(z.string(), z.json())).nullish(),
		})
		.refine(hasPayload),
	'messages.resend': z
		.looseObject({ messageId: z.union([z.string(), z.number()]) })
		.refine(hasPayload),
	'workspacePreferences.archive': z.null().nullable(),
	'workspacePreferences.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			has_custom_routing: z.boolean().nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
			topics: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.replace': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			has_custom_routing: z.boolean().nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
			topics: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			has_custom_routing: z.boolean().nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
			topics: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.list': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'workspacePreferences.listLogs': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'workspacePreferences.publish': z
		.looseObject({
			page_id: z.union([z.string(), z.number()]).nullish(),
			published_at: z.string().nullish(),
			published_by: z.string().nullish(),
			published_version: z.union([z.string(), z.number()]).nullish(),
			preview_url: z.string().nullish(),
		})
		.refine(hasPayload),
	'previews.archiveDeviceSet': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			device_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'previews.retrieveDeviceSet': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			device_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'previews.updateDeviceSet': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			device_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'previews.createDeviceSet': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			device_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'previews.listDeviceSets': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'previews.listDevices': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'routingStrategies.archive': z.null().nullable(),
	'routingStrategies.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			routing: z
				.looseObject({
					method: z.string().nullish(),
					channels: z.array(z.json()).nullish(),
				})
				.nullish(),
			channels: z.record(z.string(), z.json()).nullish(),
			providers: z.record(z.string(), z.json()).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'routingStrategies.replace': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			routing: z
				.looseObject({
					method: z.string().nullish(),
					channels: z.array(z.json()).nullish(),
				})
				.nullish(),
			channels: z.record(z.string(), z.json()).nullish(),
			providers: z.record(z.string(), z.json()).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'routingStrategies.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			routing: z
				.looseObject({
					method: z.string().nullish(),
					channels: z.array(z.json()).nullish(),
				})
				.nullish(),
			channels: z.record(z.string(), z.json()).nullish(),
			providers: z.record(z.string(), z.json()).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'routingStrategies.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'routingStrategies.listNotifications': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'notifications.archive': z.null().nullable(),
	'notifications.retrieve': z
		.looseObject({
			alias: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			routing: z
				.looseObject({
					strategy_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					version: z.string().nullish(),
					elements: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			email: z
				.looseObject({
					from: z.union([z.string(), z.number()]).nullish(),
					reply_to: z.string().nullish(),
					cc: z.array(z.string()).nullish(),
					bcc: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.replace': z
		.looseObject({
			alias: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			routing: z
				.looseObject({
					strategy_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					version: z.string().nullish(),
					elements: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			email: z
				.looseObject({
					from: z.union([z.string(), z.number()]).nullish(),
					reply_to: z.string().nullish(),
					cc: z.array(z.string()).nullish(),
					bcc: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.cancelSubmission': z.null().nullable(),
	'notifications.getSubmissionChecks': z
		.looseObject({
			checks: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.replaceSubmissionChecks': z
		.looseObject({
			checks: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.create': z
		.looseObject({
			alias: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			routing: z
				.looseObject({
					strategy_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					version: z.string().nullish(),
					elements: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			email: z
				.looseObject({
					from: z.union([z.string(), z.number()]).nullish(),
					reply_to: z.string().nullish(),
					cc: z.array(z.string()).nullish(),
					bcc: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.list': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(z.record(z.string(), z.json())),
		})
		.refine(hasPayload),
	'notifications.getContent': z.record(z.string(), z.json()).refine(hasPayload),
	'notifications.putContent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'notifications.getMetrics': z
		.looseObject({
			notificationId: z.union([z.string(), z.number()]).nullish(),
			granularity: z.string().nullish(),
			start: z.string().nullish(),
			end: z.string().nullish(),
			series: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'notifications.listVersions': z
		.looseObject({
			versions: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.publish': z.null().nullable(),
	'notifications.putElement': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'notifications.putLocale': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'tenants.replaceTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			published_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'tenants.deleteTemplate': z.null().nullable(),
	'tenants.getTemplateVersion': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			published_at: z.string().nullish(),
			version: z.string().nullish(),
			data: z.looseObject({
				routing: z.looseObject({}).nullish(),
				content: z.looseObject({}).nullish(),
			}),
		})
		.refine(hasPayload),
	'tenants.publishTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			published_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'tenants.createOrReplace': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			parent_tenant_id: z.union([z.string(), z.number()]).nullish(),
			default_preferences: z
				.looseObject({
					items: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			properties: z.record(z.string(), z.json()).nullish(),
			user_profile: z.record(z.string(), z.json()).nullish(),
			brand_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'tenants.delete': z.null().nullable(),
	'tenants.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			parent_tenant_id: z.union([z.string(), z.number()]).nullish(),
			default_preferences: z
				.looseObject({
					items: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			properties: z.record(z.string(), z.json()).nullish(),
			user_profile: z.record(z.string(), z.json()).nullish(),
			brand_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'tenants.createOrReplaceDefaultPreferencesForTopic': z.null().nullable(),
	'tenants.removeDefaultPreferencesForTopic': z.null().nullable(),
	'tenants.list': z
		.looseObject({
			cursor: z.string().nullish(),
			has_more: z.boolean().nullish(),
			items: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			next_url: z.string().nullish(),
			url: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'inbound.track': z
		.looseObject({ messageId: z.union([z.string(), z.number()]) })
		.refine(hasPayload),
	'profiles.create': z.looseObject({ status: z.string() }).refine(hasPayload),
	'profiles.delete': z.null().nullable(),
	'profiles.get': z
		.looseObject({
			profile: z.record(z.string(), z.json()).nullish(),
			preferences: z
				.looseObject({
					categories: z.record(z.string(), z.json()).nullish(),
					notifications: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'profiles.replace': z.looseObject({ status: z.string() }).refine(hasPayload),
	'profiles.mergeProfile': z.null().nullable(),
	'profiles.deleteListSubscription': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'profiles.getListSubscriptions': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'profiles.subscribeToList': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'workspacePreferences.deleteTopicDigest': z.null().nullable(),
	'workspacePreferences.releaseTopicDigest': z.null().nullable(),
	'workspacePreferences.archiveTopic': z.null().nullable(),
	'workspacePreferences.getTopic': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			default_status: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			allowed_preferences: z.array(z.string()).nullish(),
			include_unsubscribe_header: z.boolean().nullish(),
			topic_data: z.record(z.string(), z.json()).nullish(),
			digest: z
				.looseObject({
					template_id: z.union([z.string(), z.number()]).nullish(),
					schedules: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.record(z.string(), z.json())).nullish(),
					trigger_empty: z.boolean().nullish(),
					audience_id: z.union([z.string(), z.number()]).nullish(),
					created: z.string().nullish(),
					updated: z.string().nullish(),
				})
				.nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.replaceTopic': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			default_status: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			allowed_preferences: z.array(z.string()).nullish(),
			include_unsubscribe_header: z.boolean().nullish(),
			topic_data: z.record(z.string(), z.json()).nullish(),
			digest: z
				.looseObject({
					template_id: z.union([z.string(), z.number()]).nullish(),
					schedules: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.record(z.string(), z.json())).nullish(),
					trigger_empty: z.boolean().nullish(),
					audience_id: z.union([z.string(), z.number()]).nullish(),
					created: z.string().nullish(),
					updated: z.string().nullish(),
				})
				.nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.createTopic': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			default_status: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			allowed_preferences: z.array(z.string()).nullish(),
			include_unsubscribe_header: z.boolean().nullish(),
			topic_data: z.record(z.string(), z.json()).nullish(),
			digest: z
				.looseObject({
					template_id: z.union([z.string(), z.number()]).nullish(),
					schedules: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.record(z.string(), z.json())).nullish(),
					trigger_empty: z.boolean().nullish(),
					audience_id: z.union([z.string(), z.number()]).nullish(),
					created: z.string().nullish(),
					updated: z.string().nullish(),
				})
				.nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.listTopics': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'notifications.createPreview': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			template_id: z.union([z.string(), z.number()]).nullish(),
			template_version: z.string().nullish(),
			status: z.string(),
			device_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			failure_reason: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'notifications.listPreviews': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'notifications.getPreview': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			template_id: z.union([z.string(), z.number()]).nullish(),
			template_version: z.string().nullish(),
			status: z.string(),
			device_ids: z.array(z.union([z.string(), z.number()])).nullish(),
			failure_reason: z.string().nullish(),
			created_at: z.string().nullish(),
			results: z.array(z.looseObject({ status: z.string().nullish() })),
		})
		.refine(hasPayload),
	'messages.send': z
		.looseObject({ requestId: z.union([z.string(), z.number()]) })
		.refine(hasPayload),
	'users.addTenant': z.null().nullable(),
	'users.removeTenant': z.null().nullable(),
	'users.addTenants': z.null().nullable(),
	'users.listTenants': z
		.looseObject({
			items: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			has_more: z.boolean().nullish(),
			url: z.string().nullish(),
			next_url: z.string().nullish(),
			cursor: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.removeAllTenants': z.null().nullable(),
	'tenants.getTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			published_at: z.string().nullish(),
			version: z.string().nullish(),
			data: z.looseObject({
				routing: z.looseObject({}).nullish(),
				content: z.looseObject({}).nullish(),
			}),
		})
		.refine(hasPayload),
	'tenants.listTemplates': z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			url: z.string().nullish(),
			next_url: z.string().nullish(),
			cursor: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'tenants.listUsers': z
		.looseObject({
			items: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			has_more: z.boolean().nullish(),
			url: z.string().nullish(),
			next_url: z.string().nullish(),
			cursor: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'users.deletePreference': z.null().nullable(),
	'users.getPreference': z
		.looseObject({
			topic: z
				.looseObject({
					custom_routing: z.array(z.string()).nullish(),
					default_status: z.string().nullish(),
					has_custom_routing: z.boolean().nullish(),
					section_id: z.union([z.string(), z.number()]).nullish(),
					section_name: z.string().nullish(),
					status: z.string().nullish(),
					topic_id: z.union([z.string(), z.number()]).nullish(),
					topic_name: z.string().nullish(),
					digest_schedule_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'users.updatePreference': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasPayload),
	'users.listPreferences': z
		.looseObject({
			paging: z
				.looseObject({
					cursor: z.string().nullish(),
					more: z.boolean().nullish(),
				})
				.nullish(),
			items: z.array(z.looseObject({ status: z.string().nullish() })),
		})
		.refine(hasPayload),
	'users.replacePreferences': z
		.looseObject({
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			deleted: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'users.updatePreferences': z
		.looseObject({
			items: z.array(z.looseObject({ status: z.string().nullish() })),
			errors: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'journeys.createAndPublish': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			state: z.string().nullish(),
			enabled: z.boolean().nullish(),
			nodes: z.array(z.record(z.string(), z.json())).nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			published: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'journeys.createTemplateAndPublish': z
		.looseObject({
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			content: z
				.looseObject({
					elements: z.array(z.record(z.string(), z.json())).nullish(),
					version: z.string().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
	'notifications.createAndPublish': z
		.looseObject({
			alias: z.json().nullish(),
			id: z.union([z.string(), z.number()]),
			state: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			creator: z.string().nullish(),
			updated: z.union([z.string(), z.number()]).nullish(),
			updater: z.string().nullish(),
			name: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			brand: z
				.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			subscription: z
				.looseObject({ topic_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			routing: z
				.looseObject({
					strategy_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			content: z
				.looseObject({
					version: z.string().nullish(),
					elements: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			email: z
				.looseObject({
					from: z.union([z.string(), z.number()]).nullish(),
					reply_to: z.string().nullish(),
					cc: z.array(z.string()).nullish(),
					bcc: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'notifications.putElementAndPublish': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'notifications.putLocaleAndPublish': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			version: z.string().nullish(),
			elements: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			state: z.string().nullish(),
		})
		.refine(hasPayload),
	'workspacePreferences.createTopicAndPublish': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			default_status: z.string().nullish(),
			routing_options: z.array(z.string()).nullish(),
			allowed_preferences: z.array(z.string()).nullish(),
			include_unsubscribe_header: z.boolean().nullish(),
			topic_data: z.record(z.string(), z.json()).nullish(),
			digest: z
				.looseObject({
					template_id: z.union([z.string(), z.number()]).nullish(),
					schedules: z.array(z.record(z.string(), z.json())).nullish(),
					categories: z.array(z.record(z.string(), z.json())).nullish(),
					trigger_empty: z.boolean().nullish(),
					audience_id: z.union([z.string(), z.number()]).nullish(),
					created: z.string().nullish(),
					updated: z.string().nullish(),
				})
				.nullish(),
			created: z.string().nullish(),
			creator: z.string().nullish(),
			updated: z.string().nullish(),
			updater: z.string().nullish(),
		})
		.refine(hasPayload),
};
