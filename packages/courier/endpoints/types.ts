import { z } from 'zod';

export const courierEndpointInputSchemas = {
	'messages.list': z.strictObject({
		archived: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
		event: z.string().min(1).optional(),
		list: z.string().min(1).optional(),
		messageId: z.string().min(1).optional(),
		notification: z.string().min(1).optional(),
		provider: z.array(z.string().min(1)).optional(),
		recipient: z.string().min(1).optional(),
		status: z.array(z.string().min(1)).optional(),
		tag: z.array(z.string().min(1)).optional(),
		tags: z.string().min(1).optional(),
		tenant_id: z.string().min(1).optional(),
		enqueued_after: z.string().min(1).optional(),
		traceId: z.string().min(1).optional(),
	}),
	'audiences.delete': z.strictObject({ audience_id: z.string().min(1) }),
	'audiences.get': z.strictObject({ audience_id: z.string().min(1) }),
	'audiences.update': z.strictObject({
		audience_id: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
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
		cursor: z.string().min(1).optional(),
	}),
	'audiences.listMembers': z.strictObject({
		audience_id: z.string().min(1),
		cursor: z.string().min(1).optional(),
	}),
	'auditEvents.get': z.strictObject({ 'audit-event-id': z.string().min(1) }),
	'auditEvents.list': z.strictObject({ cursor: z.string().min(1).optional() }),
	'automations.invokeAdHocAutomation': z.strictObject({
		body: z.strictObject({
			automation: z.strictObject({
				cancelation_token: z.string().min(1).optional(),
				steps: z.array(z.record(z.string(), z.json())),
			}),
			brand: z.string().min(1).optional(),
			data: z.record(z.string(), z.json()).optional(),
			profile: z.record(z.string(), z.json()).optional(),
			recipient: z.string().min(1).optional(),
			template: z.string().min(1).optional(),
		}),
	}),
	'automations.invokeAutomationTemplate': z.strictObject({
		templateId: z.string().min(1),
		body: z.strictObject({
			brand: z.string().min(1).optional(),
			data: z.record(z.string(), z.json()).optional(),
			profile: z.record(z.string(), z.json()).optional(),
			recipient: z.string().min(1),
			template: z.string().min(1).optional(),
		}),
	}),
	'automations.listRuns': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.string().min(1).optional(),
		status: z.string().min(1).optional(),
		template_id: z.string().min(1).optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
	}),
	'automations.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		version: z.enum(['published', 'draft']).optional(),
	}),
	'automations.listRunSteps': z.strictObject({ id: z.string().min(1) }),
	'brands.create': z.strictObject({
		body: z.strictObject({
			id: z.string().min(1).optional(),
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
						borderRadius: z.string().min(1).optional(),
						disableMessageIcon: z.boolean().optional(),
						fontFamily: z.string().min(1).optional(),
						placement: z.enum(['top', 'bottom', 'left', 'right']).optional(),
						widgetBackground: z.record(z.string(), z.json()),
						colors: z.record(z.string(), z.json()),
						icons: z.record(z.string(), z.json()),
					})
					.optional(),
			}),
			snippets: z
				.strictObject({
					items: z.array(z.record(z.string(), z.json())).optional(),
				})
				.optional(),
		}),
	}),
	'brands.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'brands.delete': z.strictObject({ brand_id: z.string().min(1) }),
	'brands.get': z.strictObject({ brand_id: z.string().min(1) }),
	'brands.replace': z.strictObject({
		brand_id: z.string().min(1),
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
							borderRadius: z.string().min(1).optional(),
							disableMessageIcon: z.boolean().optional(),
							fontFamily: z.string().min(1).optional(),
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
					items: z.array(z.record(z.string(), z.json())).optional(),
				})
				.optional(),
		}),
	}),
	'broadcasts.archive': z.strictObject({ broadcastId: z.string().min(1) }),
	'broadcasts.retrieve': z.strictObject({ broadcastId: z.string().min(1) }),
	'broadcasts.update': z.strictObject({
		broadcastId: z.string().min(1),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'broadcasts.cancel': z.strictObject({ broadcastId: z.string().min(1) }),
	'broadcasts.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			channel: z.enum(['email', 'sms', 'push', 'inbox', 'slack', 'msteams']),
		}),
	}),
	'broadcasts.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'broadcasts.duplicate': z.strictObject({ broadcastId: z.string().min(1) }),
	'broadcasts.schedule': z.strictObject({
		broadcastId: z.string().min(1),
		body: z.strictObject({
			recipient_type: z.enum(['list', 'audience']),
			recipient_id: z.string().min(1),
			scheduled_to: z.string().min(1),
			timezone: z.string().min(1).optional(),
		}),
	}),
	'broadcasts.send': z.strictObject({
		broadcastId: z.string().min(1),
		body: z.strictObject({
			recipient_type: z.enum(['list', 'audience']),
			recipient_id: z.string().min(1),
		}),
	}),
	'bulk.ingestUsers': z.strictObject({
		job_id: z.string().min(1),
		body: z.strictObject({
			users: z.array(
				z.strictObject({
					preferences: z.record(z.string(), z.json()).optional(),
					profile: z.record(z.string(), z.json()).optional(),
					recipient: z.string().min(1).optional(),
					data: z.json().optional(),
					to: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'bulk.getJob': z.strictObject({ job_id: z.string().min(1) }),
	'bulk.createJob': z.strictObject({
		body: z.strictObject({
			message: z.strictObject({
				brand: z.string().min(1).optional(),
				data: z.record(z.string(), z.json()).optional(),
				event: z.string().min(1),
				message: z
					.strictObject({
						template: z.string().min(1).optional(),
						content: z.record(z.string(), z.json()).optional(),
						brand_id: z.string().min(1).optional(),
						channels: z.record(z.string(), z.json()).optional(),
						data: z.record(z.string(), z.json()).optional(),
						metadata: z.record(z.string(), z.json()).optional(),
						providers: z.record(z.string(), z.json()).optional(),
						routing: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
				template: z.string().min(1).optional(),
				content: z.record(z.string(), z.json()).optional(),
				locale: z.record(z.string(), z.json()).optional(),
				override: z.record(z.string(), z.json()).optional(),
			}),
		}),
	}),
	'bulk.getUsers': z.strictObject({
		job_id: z.string().min(1),
		cursor: z.string().min(1).optional(),
	}),
	'bulk.runJob': z.strictObject({ job_id: z.string().min(1) }),
	'digests.listInstances': z.strictObject({
		schedule_id: z.string().min(1),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'digests.release': z.strictObject({ schedule_id: z.string().min(1) }),
	'journeys.archiveTemplate': z.strictObject({
		templateId: z.string().min(1),
		notificationId: z.string().min(1),
	}),
	'journeys.getTemplate': z.strictObject({
		templateId: z.string().min(1),
		notificationId: z.string().min(1),
		version: z.string().min(1).optional(),
	}),
	'journeys.replaceTemplate': z.strictObject({
		templateId: z.string().min(1),
		notificationId: z.string().min(1),
		body: z.strictObject({
			notification: z.strictObject({
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z.strictObject({ id: z.string().min(1) }).nullable(),
				subscription: z
					.strictObject({ topic_id: z.string().min(1) })
					.nullable(),
				content: z.strictObject({
					elements: z.array(z.json()),
					version: z.enum(['2022-01-01']),
				}),
			}),
			state: z.string().min(1).optional(),
		}),
	}),
	'journeys.archive': z.strictObject({ templateId: z.string().min(1) }),
	'journeys.get': z.strictObject({
		templateId: z.string().min(1),
		version: z.string().min(1).optional(),
	}),
	'journeys.replace': z.strictObject({
		templateId: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			nodes: z.array(z.record(z.string(), z.json())),
			enabled: z.boolean().optional(),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			cancelation_token: z.string().min(1).optional(),
		}),
	}),
	'journeys.cancel': z.strictObject({ body: z.record(z.string(), z.json()) }),
	'journeys.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			nodes: z.array(z.record(z.string(), z.json())),
			enabled: z.boolean().optional(),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
			cancelation_token: z.string().min(1).optional(),
		}),
	}),
	'journeys.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		version: z.enum(['published', 'draft']).optional(),
	}),
	'journeys.createTemplate': z.strictObject({
		templateId: z.string().min(1),
		body: z.strictObject({
			state: z.string().min(1).optional(),
			channel: z.string().min(1),
			notification: z.strictObject({
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z.strictObject({ id: z.string().min(1) }).nullable(),
				subscription: z
					.strictObject({ topic_id: z.string().min(1) })
					.nullable(),
				content: z.strictObject({
					elements: z.array(z.json()),
					version: z.enum(['2022-01-01']),
				}),
			}),
			providerKey: z.string().min(1).optional(),
		}),
	}),
	'journeys.listTemplates': z.strictObject({
		templateId: z.string().min(1),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'journeys.getRun': z.strictObject({ run_id: z.string().min(1) }),
	'journeys.invoke': z.strictObject({
		templateId: z.string().min(1),
		body: z.strictObject({
			user_id: z.string().min(1).optional(),
			profile: z.record(z.string(), z.json()).optional(),
			data: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'journeys.listRuns': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.string().min(1).optional(),
		status: z.string().min(1).optional(),
		template_id: z.string().min(1).optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
	}),
	'journeys.listRunSteps': z.strictObject({ run_id: z.string().min(1) }),
	'journeys.listTemplateVersions': z.strictObject({
		templateId: z.string().min(1),
		notificationId: z.string().min(1),
	}),
	'journeys.listVersions': z.strictObject({ templateId: z.string().min(1) }),
	'journeys.publishTemplate': z.strictObject({
		templateId: z.string().min(1),
		notificationId: z.string().min(1),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'journeys.publish': z.strictObject({
		templateId: z.string().min(1),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'journeys.replaceTemplateLocale': z.strictObject({
		templateId: z.string().min(1),
		notificationId: z.string().min(1),
		localeId: z.string().min(1),
		body: z.strictObject({
			elements: z.array(
				z.looseObject({
					id: z.string().min(1),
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
		list_id: z.string().min(1),
		body: z.strictObject({
			recipients: z.array(
				z.strictObject({
					recipientId: z.string().min(1),
					preferences: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'lists.getSubscribers': z.strictObject({
		list_id: z.string().min(1),
		cursor: z.string().min(1).optional(),
	}),
	'lists.updateSubscribers': z.strictObject({
		list_id: z.string().min(1),
		body: z.strictObject({
			recipients: z.array(
				z.strictObject({
					recipientId: z.string().min(1),
					preferences: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'lists.delete': z.strictObject({ list_id: z.string().min(1) }),
	'lists.get': z.strictObject({ list_id: z.string().min(1) }),
	'lists.update': z.strictObject({
		list_id: z.string().min(1),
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
		cursor: z.string().min(1).optional(),
		pattern: z.string().min(1).optional(),
	}),
	'lists.restore': z.strictObject({
		list_id: z.string().min(1),
		body: z.record(z.string(), z.json()),
	}),
	'lists.subscribe': z.strictObject({
		list_id: z.string().min(1),
		user_id: z.string().min(1),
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
		list_id: z.string().min(1),
		user_id: z.string().min(1),
	}),
	'messages.archive': z.strictObject({ request_id: z.string().min(1) }),
	'messages.cancel': z.strictObject({ message_id: z.string().min(1) }),
	'messages.get': z.strictObject({ message_id: z.string().min(1) }),
	'messages.resend': z.strictObject({ message_id: z.string().min(1) }),
	'workspacePreferences.archive': z.strictObject({
		section_id: z.string().min(1),
	}),
	'workspacePreferences.retrieve': z.strictObject({
		section_id: z.string().min(1),
	}),
	'workspacePreferences.replace': z.strictObject({
		section_id: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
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
				.optional(),
			has_custom_routing: z.boolean().optional(),
		}),
	}),
	'workspacePreferences.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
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
				.optional(),
			has_custom_routing: z.boolean().optional(),
		}),
	}),
	'workspacePreferences.list': z.strictObject({}),
	'workspacePreferences.listLogs': z.strictObject({
		user_id: z.string().min(1).optional(),
		tenant_id: z.string().min(1).optional(),
		since: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'workspacePreferences.publish': z.strictObject({
		body: z
			.strictObject({
				heading: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				brand_id: z.string().min(1).optional(),
			})
			.optional(),
	}),
	'previews.archiveDeviceSet': z.strictObject({
		deviceSetId: z.string().min(1),
	}),
	'previews.retrieveDeviceSet': z.strictObject({
		deviceSetId: z.string().min(1),
	}),
	'previews.updateDeviceSet': z.strictObject({
		deviceSetId: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			device_ids: z.array(z.string().min(1)),
		}),
	}),
	'previews.createDeviceSet': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			device_ids: z.array(z.string().min(1)),
		}),
	}),
	'previews.listDeviceSets': z.strictObject({}),
	'previews.listDevices': z.strictObject({}),
	'routingStrategies.archive': z.strictObject({ id: z.string().min(1) }),
	'routingStrategies.retrieve': z.strictObject({ id: z.string().min(1) }),
	'routingStrategies.replace': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			tags: z.array(z.string().min(1)).optional(),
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
			description: z.string().min(1).optional(),
			tags: z.array(z.string().min(1)).optional(),
			routing: z.strictObject({
				method: z.enum(['all', 'single']),
				channels: z.array(z.json()),
			}),
			channels: z.record(z.string(), z.json()).optional(),
			providers: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'routingStrategies.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'routingStrategies.listNotifications': z.strictObject({
		id: z.string().min(1),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'notifications.archive': z.strictObject({ id: z.string().min(1) }),
	'notifications.retrieve': z.strictObject({
		id: z.string().min(1),
		version: z.string().min(1).optional(),
	}),
	'notifications.replace': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			notification: z.strictObject({
				alias: z.string().nullish(),
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z.strictObject({ id: z.string().min(1) }).nullable(),
				subscription: z
					.strictObject({ topic_id: z.string().min(1) })
					.nullable(),
				routing: z.strictObject({ strategy_id: z.string().min(1) }).nullable(),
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
					.optional(),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'notifications.cancelSubmission': z.strictObject({
		id: z.string().min(1),
		submissionId: z.string().min(1),
	}),
	'notifications.getSubmissionChecks': z.strictObject({
		id: z.string().min(1),
		submissionId: z.string().min(1),
	}),
	'notifications.replaceSubmissionChecks': z.strictObject({
		id: z.string().min(1),
		submissionId: z.string().min(1),
		body: z.strictObject({
			checks: z.array(
				z.strictObject({
					id: z.string().min(1),
					status: z.enum(['RESOLVED', 'FAILED', 'PENDING']),
					type: z.enum(['custom']),
				}),
			),
		}),
	}),
	'notifications.create': z.strictObject({
		body: z.strictObject({
			notification: z.strictObject({
				alias: z.string().nullish(),
				name: z.string().min(1),
				tags: z.array(z.string().min(1)),
				brand: z.strictObject({ id: z.string().min(1) }).nullable(),
				subscription: z
					.strictObject({ topic_id: z.string().min(1) })
					.nullable(),
				routing: z.strictObject({ strategy_id: z.string().min(1) }).nullable(),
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
					.optional(),
			}),
			state: z.enum(['DRAFT', 'PUBLISHED']).optional(),
		}),
	}),
	'notifications.list': z.strictObject({
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		notes: z.boolean().optional(),
		event_id: z.string().min(1).optional(),
		tags: z.string().min(1).optional(),
	}),
	'notifications.getMetrics': z.strictObject({
		id: z.string().min(1),
		granularity: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH']).optional(),
		lookback: z.string().min(1).optional(),
		start: z.string().min(1).optional(),
		end: z.string().min(1).optional(),
	}),
	'notifications.listVersions': z.strictObject({
		id: z.string().min(1),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'notifications.publish': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'notifications.putElement': z.strictObject({
		id: z.string().min(1),
		elementId: z.string().min(1),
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
	'notifications.putLocale': z.strictObject({
		id: z.string().min(1),
		localeId: z.string().min(1),
		body: z.strictObject({
			elements: z.array(
				z.looseObject({
					id: z.string().min(1),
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
	'tenants.replaceTemplate': z.strictObject({
		tenant_id: z.string().min(1),
		template_id: z.string().min(1),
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
		tenant_id: z.string().min(1),
		template_id: z.string().min(1),
	}),
	'tenants.getTemplateVersion': z.strictObject({
		tenant_id: z.string().min(1),
		template_id: z.string().min(1),
		version: z.string().min(1),
	}),
	'tenants.publishTemplate': z.strictObject({
		tenant_id: z.string().min(1),
		template_id: z.string().min(1),
		body: z.strictObject({ version: z.string().min(1).optional() }).optional(),
	}),
	'tenants.createOrReplace': z.strictObject({
		tenant_id: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			parent_tenant_id: z.string().min(1).optional(),
			default_preferences: z
				.strictObject({
					items: z.array(z.record(z.string(), z.json())).optional(),
				})
				.optional(),
			properties: z.record(z.string(), z.json()).optional(),
			user_profile: z.record(z.string(), z.json()).optional(),
			brand_id: z.string().min(1).optional(),
		}),
	}),
	'tenants.delete': z.strictObject({ tenant_id: z.string().min(1) }),
	'tenants.get': z.strictObject({ tenant_id: z.string().min(1) }),
	'tenants.createOrReplaceDefaultPreferencesForTopic': z.strictObject({
		tenant_id: z.string().min(1),
		topic_id: z.string().min(1),
		body: z.strictObject({
			status: z.enum(['OPTED_OUT', 'OPTED_IN', 'REQUIRED']),
			has_custom_routing: z.boolean().optional(),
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
				.optional(),
		}),
	}),
	'tenants.removeDefaultPreferencesForTopic': z.strictObject({
		tenant_id: z.string().min(1),
		topic_id: z.string().min(1),
	}),
	'tenants.list': z.strictObject({
		parent_tenant_id: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'inbound.track': z.strictObject({
		body: z.strictObject({
			event: z.string().min(1),
			messageId: z.string().min(1),
			properties: z.record(z.string(), z.json()),
			type: z.enum(['track']),
			userId: z.string().min(1).optional(),
		}),
	}),
	'profiles.create': z.strictObject({
		user_id: z.string().min(1),
		body: z.strictObject({ profile: z.record(z.string(), z.json()) }),
	}),
	'profiles.delete': z.strictObject({ user_id: z.string().min(1) }),
	'profiles.get': z.strictObject({ user_id: z.string().min(1) }),
	'profiles.replace': z.strictObject({
		user_id: z.string().min(1),
		body: z.strictObject({ profile: z.record(z.string(), z.json()) }),
	}),
	'profiles.mergeProfile': z.strictObject({
		user_id: z.string().min(1),
		body: z.strictObject({
			patch: z.array(
				z.strictObject({
					op: z.string().min(1),
					path: z.string().min(1),
					value: z.json().optional(),
					from: z.string().min(1).optional(),
				}),
			),
		}),
	}),
	'profiles.deleteListSubscription': z.strictObject({
		user_id: z.string().min(1),
	}),
	'profiles.getListSubscriptions': z.strictObject({
		user_id: z.string().min(1),
		cursor: z.string().min(1).optional(),
	}),
	'profiles.subscribeToList': z.strictObject({
		user_id: z.string().min(1),
		body: z.strictObject({
			lists: z.array(
				z.strictObject({
					listId: z.string().min(1),
					preferences: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'workspacePreferences.deleteTopicDigest': z.strictObject({
		section_id: z.string().min(1),
		topic_id: z.string().min(1),
	}),
	'workspacePreferences.releaseTopicDigest': z.strictObject({
		section_id: z.string().min(1),
		topic_id: z.string().min(1),
		body: z.strictObject({
			user_id: z.string().min(1),
			tenant_id: z.string().min(1).optional(),
		}),
	}),
	'workspacePreferences.archiveTopic': z.strictObject({
		section_id: z.string().min(1),
		topic_id: z.string().min(1),
	}),
	'workspacePreferences.getTopic': z.strictObject({
		section_id: z.string().min(1),
		topic_id: z.string().min(1),
	}),
	'workspacePreferences.replaceTopic': z.strictObject({
		section_id: z.string().min(1),
		topic_id: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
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
				.optional(),
			allowed_preferences: z
				.array(z.enum(['snooze', 'channel_preferences']))
				.optional(),
			include_unsubscribe_header: z.boolean().optional(),
			topic_data: z.record(z.string(), z.json()).optional(),
			digest: z
				.strictObject({
					template_id: z.string().min(1),
					schedules: z.array(z.record(z.string(), z.json())).optional(),
					categories: z.array(z.record(z.string(), z.json())).optional(),
					trigger_empty: z.boolean().optional(),
					audience_id: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'workspacePreferences.createTopic': z.strictObject({
		section_id: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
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
				.optional(),
			allowed_preferences: z
				.array(z.enum(['snooze', 'channel_preferences']))
				.optional(),
			include_unsubscribe_header: z.boolean().optional(),
			topic_data: z.record(z.string(), z.json()).optional(),
			digest: z
				.strictObject({
					template_id: z.string().min(1),
					schedules: z.array(z.record(z.string(), z.json())),
					categories: z.array(z.record(z.string(), z.json())).optional(),
					trigger_empty: z.boolean().optional(),
					audience_id: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'workspacePreferences.listTopics': z.strictObject({
		section_id: z.string().min(1),
	}),
	'notifications.createPreview': z.strictObject({
		id: z.string().min(1),
		body: z.strictObject({
			device_set_id: z.string().min(1).optional(),
			device_ids: z.array(z.string().min(1)).optional(),
			template_version: z.string().min(1).optional(),
			locale: z.string().min(1).optional(),
			data: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'notifications.listPreviews': z.strictObject({
		id: z.string().min(1),
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'notifications.getPreview': z.strictObject({
		id: z.string().min(1),
		previewRunId: z.string().min(1),
	}),
	'messages.send': z.strictObject({
		body: z.strictObject({ message: z.record(z.string(), z.json()) }),
	}),
	'users.addTenant': z.strictObject({
		user_id: z.string().min(1),
		tenant_id: z.string().min(1),
		body: z.strictObject({
			profile: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'users.removeTenant': z.strictObject({
		user_id: z.string().min(1),
		tenant_id: z.string().min(1),
	}),
	'users.addTenants': z.strictObject({
		user_id: z.string().min(1),
		body: z.strictObject({
			tenants: z.array(
				z.strictObject({
					user_id: z.string().min(1).optional(),
					type: z.enum(['user']).optional(),
					tenant_id: z.string().min(1),
					profile: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'users.listTenants': z.strictObject({
		user_id: z.string().min(1),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'users.removeAllTenants': z.strictObject({ user_id: z.string().min(1) }),
	'tenants.getTemplate': z.strictObject({
		tenant_id: z.string().min(1),
		template_id: z.string().min(1),
	}),
	'tenants.listTemplates': z.strictObject({
		tenant_id: z.string().min(1),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'tenants.listUsers': z.strictObject({
		tenant_id: z.string().min(1),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'users.deletePreference': z.strictObject({
		user_id: z.string().min(1),
		topic_id: z.string().min(1),
		tenant_id: z.string().min(1).optional(),
	}),
	'users.getPreference': z.strictObject({
		user_id: z.string().min(1),
		topic_id: z.string().min(1),
		tenant_id: z.string().min(1).optional(),
	}),
	'users.updatePreference': z.strictObject({
		user_id: z.string().min(1),
		topic_id: z.string().min(1),
		tenant_id: z.string().min(1).optional(),
		body: z.strictObject({
			topic: z.strictObject({
				digest_schedule_id: z.string().min(1).optional(),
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
					.optional(),
				has_custom_routing: z.boolean().optional(),
			}),
		}),
	}),
	'users.listPreferences': z.strictObject({
		user_id: z.string().min(1),
		tenant_id: z.string().min(1).optional(),
	}),
	'users.replacePreferences': z.strictObject({
		user_id: z.string().min(1),
		tenant_id: z.string().min(1).optional(),
		body: z.strictObject({
			topics: z.array(
				z.strictObject({
					topic_id: z.string().min(1),
					status: z.enum(['OPTED_IN', 'OPTED_OUT']),
					has_custom_routing: z.boolean().optional(),
					custom_routing: z.array(z.json()).optional(),
				}),
			),
		}),
	}),
	'users.updatePreferences': z.strictObject({
		user_id: z.string().min(1),
		tenant_id: z.string().min(1).optional(),
		body: z.strictObject({
			topics: z.array(
				z.strictObject({
					topic_id: z.string().min(1),
					status: z.enum(['OPTED_IN', 'OPTED_OUT']),
					has_custom_routing: z.boolean().optional(),
					custom_routing: z.array(z.json()).optional(),
				}),
			),
		}),
	}),
};
export const courierEndpointOutputSchemas = {
	'messages.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
	}),
	'audiences.delete': z.null(),
	'audiences.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		operator: z.string().nullish(),
		filter: z
			.looseObject({
				operator: z.string().nullish(),
				filters: z.array(z.record(z.string(), z.json())).nullish(),
				path: z.string().nullish(),
				value: z.json().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
	}),
	'audiences.update': z.looseObject({
		audience: z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			operator: z.string().nullish(),
			filter: z.looseObject({ value: z.json().nullish() }).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	}),
	'audiences.listAudiences': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		items: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'audiences.listMembers': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		items: z.array(z.looseObject({})),
	}),
	'auditEvents.get': z.looseObject({
		auditEventId: z.string(),
		actor: z.looseObject({
			id: z.string().nullish(),
			email: z.string().nullish(),
		}),
		target: z.string(),
		source: z.string(),
		timestamp: z.string(),
		type: z.string(),
	}),
	'auditEvents.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(z.looseObject({ type: z.string().nullish() })),
	}),
	'automations.invokeAdHocAutomation': z.looseObject({ runId: z.string() }),
	'automations.invokeAutomationTemplate': z.looseObject({ runId: z.string() }),
	'automations.listRuns': z.looseObject({
		runs: z.array(
			z.looseObject({
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		next_cursor: z.string().nullish(),
	}),
	'automations.list': z.looseObject({
		templates: z
			.array(
				z.looseObject({ name: z.string().nullish(), id: z.string().nullish() }),
			)
			.nullish(),
		cursor: z.string().nullish(),
	}),
	'automations.listRunSteps': z.looseObject({
		steps: z.array(
			z.looseObject({
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'brands.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		published: z.union([z.string(), z.number()]).nullish(),
		created: z.union([z.string(), z.number()]),
		updated: z.union([z.string(), z.number()]),
		settings: z
			.looseObject({
				colors: z.looseObject({}).nullish(),
				email: z.looseObject({}).nullish(),
				inapp: z.looseObject({}).nullish(),
			})
			.nullish(),
		snippets: z
			.looseObject({ items: z.array(z.record(z.string(), z.json())).nullish() })
			.nullish(),
		version: z.string().nullish(),
	}),
	'brands.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'brands.delete': z.null(),
	'brands.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		published: z.union([z.string(), z.number()]).nullish(),
		created: z.union([z.string(), z.number()]),
		updated: z.union([z.string(), z.number()]),
		settings: z
			.looseObject({
				colors: z.looseObject({}).nullish(),
				email: z.looseObject({}).nullish(),
				inapp: z.looseObject({}).nullish(),
			})
			.nullish(),
		snippets: z
			.looseObject({ items: z.array(z.record(z.string(), z.json())).nullish() })
			.nullish(),
		version: z.string().nullish(),
	}),
	'brands.replace': z.looseObject({
		id: z.string(),
		name: z.string(),
		published: z.union([z.string(), z.number()]).nullish(),
		created: z.union([z.string(), z.number()]),
		updated: z.union([z.string(), z.number()]),
		settings: z
			.looseObject({
				colors: z.looseObject({}).nullish(),
				email: z.looseObject({}).nullish(),
				inapp: z.looseObject({}).nullish(),
			})
			.nullish(),
		snippets: z
			.looseObject({ items: z.array(z.record(z.string(), z.json())).nullish() })
			.nullish(),
		version: z.string().nullish(),
	}),
	'broadcasts.archive': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.retrieve': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.update': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.cancel': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				channel: z.string().nullish(),
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'broadcasts.duplicate': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.schedule': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'broadcasts.send': z.looseObject({
		id: z.string(),
		name: z.string(),
		channel: z.string(),
		status: z.string(),
		schedule: z
			.looseObject({
				recipient_type: z.string().nullish(),
				recipient_id: z.string().nullish(),
				scheduled_to: z.string().nullish(),
				timezone: z.string().nullish(),
			})
			.nullish(),
		created_at: z.string(),
		updated_at: z.string(),
		created_by: z.string(),
		updated_by: z.string(),
		archived_at: z.string().nullish(),
		archived_by: z.string().nullish(),
	}),
	'bulk.ingestUsers': z.null(),
	'bulk.getJob': z.looseObject({
		job: z.looseObject({
			definition: z
				.looseObject({ message: z.record(z.string(), z.json()).nullish() })
				.nullish(),
			enqueued: z.union([z.string(), z.number()]).nullish(),
			failures: z.union([z.string(), z.number()]).nullish(),
			received: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
		}),
	}),
	'bulk.createJob': z.looseObject({ jobId: z.string() }),
	'bulk.getUsers': z.looseObject({
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
	}),
	'bulk.runJob': z.union([z.null(), z.looseObject({})]),
	'digests.listInstances': z.looseObject({
		type: z.string(),
		items: z.array(
			z.looseObject({
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		has_more: z.boolean(),
		cursor: z.string().nullish(),
		url: z.string().nullish(),
		next_url: z.string().nullish(),
	}),
	'digests.release': z.null(),
	'journeys.archiveTemplate': z.null(),
	'journeys.getTemplate': z.looseObject({
		name: z.string(),
		tags: z.array(z.string()),
		brand: z.looseObject({ id: z.string().nullish() }).nullable(),
		subscription: z.looseObject({ topic_id: z.string().nullish() }).nullable(),
		content: z.looseObject({
			elements: z.array(z.record(z.string(), z.json())).nullish(),
			version: z.string().nullish(),
		}),
		id: z.string().nullish(),
		state: z.string().nullish(),
		created: z.union([z.string(), z.number()]).nullish(),
		creator: z.string().nullish(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
	}),
	'journeys.replaceTemplate': z.looseObject({
		name: z.string(),
		tags: z.array(z.string()),
		brand: z.looseObject({ id: z.string().nullish() }).nullable(),
		subscription: z.looseObject({ topic_id: z.string().nullish() }).nullable(),
		content: z.looseObject({
			elements: z.array(z.record(z.string(), z.json())).nullish(),
			version: z.string().nullish(),
		}),
		id: z.string().nullish(),
		state: z.string().nullish(),
		created: z.union([z.string(), z.number()]).nullish(),
		creator: z.string().nullish(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
	}),
	'journeys.archive': z.null(),
	'journeys.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		state: z.string(),
		enabled: z.boolean(),
		nodes: z.array(z.record(z.string(), z.json())),
		created: z.union([z.string(), z.number()]).nullable(),
		creator: z.string().nullable(),
		updated: z.union([z.string(), z.number()]).nullable(),
		updater: z.string().nullable(),
		published: z.union([z.string(), z.number()]).nullable(),
	}),
	'journeys.replace': z.looseObject({
		id: z.string(),
		name: z.string(),
		state: z.string(),
		enabled: z.boolean(),
		nodes: z.array(z.record(z.string(), z.json())),
		created: z.union([z.string(), z.number()]).nullable(),
		creator: z.string().nullable(),
		updated: z.union([z.string(), z.number()]).nullable(),
		updater: z.string().nullable(),
		published: z.union([z.string(), z.number()]).nullable(),
	}),
	'journeys.cancel': z.record(z.string(), z.json()),
	'journeys.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		state: z.string(),
		enabled: z.boolean(),
		nodes: z.array(z.record(z.string(), z.json())),
		created: z.union([z.string(), z.number()]).nullable(),
		creator: z.string().nullable(),
		updated: z.union([z.string(), z.number()]).nullable(),
		updater: z.string().nullable(),
		published: z.union([z.string(), z.number()]).nullable(),
	}),
	'journeys.list': z.looseObject({
		templates: z
			.array(
				z.looseObject({ name: z.string().nullish(), id: z.string().nullish() }),
			)
			.nullish(),
		cursor: z.string().nullish(),
	}),
	'journeys.createTemplate': z.looseObject({
		name: z.string(),
		tags: z.array(z.string()),
		brand: z.looseObject({ id: z.string().nullish() }).nullable(),
		subscription: z.looseObject({ topic_id: z.string().nullish() }).nullable(),
		content: z.looseObject({
			elements: z.array(z.record(z.string(), z.json())).nullish(),
			version: z.string().nullish(),
		}),
		id: z.string().nullish(),
		state: z.string().nullish(),
		created: z.union([z.string(), z.number()]).nullish(),
		creator: z.string().nullish(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
	}),
	'journeys.listTemplates': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
	}),
	'journeys.getRun': z.looseObject({
		run: z.looseObject({
			run_id: z.string().nullish(),
			template_id: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.array(z.string()).nullish(),
		}),
	}),
	'journeys.invoke': z.looseObject({ runId: z.string() }),
	'journeys.listRuns': z.looseObject({
		runs: z.array(
			z.looseObject({
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
		next_cursor: z.string().nullish(),
		prev_cursor: z.string().nullish(),
	}),
	'journeys.listRunSteps': z.looseObject({
		steps: z.array(
			z.looseObject({
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'journeys.listTemplateVersions': z.looseObject({
		versions: z.array(z.looseObject({})),
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
	}),
	'journeys.listVersions': z.looseObject({
		results: z.array(z.looseObject({ name: z.string().nullish() })),
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
	}),
	'journeys.publishTemplate': z.null(),
	'journeys.publish': z.looseObject({
		id: z.string(),
		name: z.string(),
		state: z.string(),
		enabled: z.boolean(),
		nodes: z.array(z.record(z.string(), z.json())),
		created: z.union([z.string(), z.number()]).nullable(),
		creator: z.string().nullable(),
		updated: z.union([z.string(), z.number()]).nullable(),
		updater: z.string().nullable(),
		published: z.union([z.string(), z.number()]).nullable(),
	}),
	'journeys.replaceTemplateLocale': z.looseObject({
		id: z.string(),
		version: z.string(),
		elements: z.array(z.looseObject({ id: z.string().nullish() })),
		state: z.string(),
	}),
	'lists.addSubscribers': z.union([z.null(), z.looseObject({})]),
	'lists.getSubscribers': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		items: z.array(z.looseObject({})),
	}),
	'lists.updateSubscribers': z.union([z.null(), z.looseObject({})]),
	'lists.delete': z.null(),
	'lists.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		created: z.string().nullish(),
		updated: z.string().nullish(),
	}),
	'lists.update': z.null(),
	'lists.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		items: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'lists.restore': z.null(),
	'lists.subscribe': z.null(),
	'lists.unsubscribe': z.null(),
	'messages.archive': z.union([z.null(), z.looseObject({})]),
	'messages.cancel': z.looseObject({
		id: z.string(),
		status: z.string(),
		enqueued: z.union([z.string(), z.number()]),
		sent: z.union([z.string(), z.number()]).nullish(),
		delivered: z.union([z.string(), z.number()]).nullish(),
		opened: z.union([z.string(), z.number()]).nullish(),
		clicked: z.union([z.string(), z.number()]).nullish(),
		recipient: z.string(),
		event: z.string(),
		notification: z.string(),
		error: z.string().nullish(),
		reason: z.string().nullish(),
	}),
	'messages.get': z.looseObject({
		id: z.string(),
		status: z.string(),
		enqueued: z.union([z.string(), z.number()]),
		sent: z.union([z.string(), z.number()]).nullish(),
		delivered: z.union([z.string(), z.number()]).nullish(),
		opened: z.union([z.string(), z.number()]).nullish(),
		clicked: z.union([z.string(), z.number()]).nullish(),
		recipient: z.string(),
		event: z.string(),
		notification: z.string(),
		error: z.string().nullish(),
		reason: z.string().nullish(),
		providers: z.array(z.record(z.string(), z.json())).nullish(),
	}),
	'messages.resend': z.looseObject({ messageId: z.string() }),
	'workspacePreferences.archive': z.null(),
	'workspacePreferences.retrieve': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		routing_options: z.array(z.string()),
		has_custom_routing: z.boolean(),
		created: z.string(),
		creator: z.string().nullish(),
		updated: z.string().nullish(),
		updater: z.string().nullish(),
		topics: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'workspacePreferences.replace': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		routing_options: z.array(z.string()),
		has_custom_routing: z.boolean(),
		created: z.string(),
		creator: z.string().nullish(),
		updated: z.string().nullish(),
		updater: z.string().nullish(),
		topics: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'workspacePreferences.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		routing_options: z.array(z.string()),
		has_custom_routing: z.boolean(),
		created: z.string(),
		creator: z.string().nullish(),
		updated: z.string().nullish(),
		updater: z.string().nullish(),
		topics: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'workspacePreferences.list': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'workspacePreferences.listLogs': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		items: z.array(
			z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		),
	}),
	'workspacePreferences.publish': z.looseObject({
		page_id: z.string(),
		published_at: z.string(),
		published_by: z.string().nullish(),
		published_version: z.union([z.string(), z.number()]),
		preview_url: z.string().nullish(),
	}),
	'previews.archiveDeviceSet': z.looseObject({
		id: z.string(),
		name: z.string(),
		device_ids: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
		archived_at: z.string().nullish(),
	}),
	'previews.retrieveDeviceSet': z.looseObject({
		id: z.string(),
		name: z.string(),
		device_ids: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
		archived_at: z.string().nullish(),
	}),
	'previews.updateDeviceSet': z.looseObject({
		id: z.string(),
		name: z.string(),
		device_ids: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
		archived_at: z.string().nullish(),
	}),
	'previews.createDeviceSet': z.looseObject({
		id: z.string(),
		name: z.string(),
		device_ids: z.array(z.string()),
		created_at: z.string(),
		updated_at: z.string(),
		archived_at: z.string().nullish(),
	}),
	'previews.listDeviceSets': z.looseObject({
		results: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'previews.listDevices': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'routingStrategies.archive': z.null(),
	'routingStrategies.retrieve': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		routing: z.looseObject({
			method: z.string().nullish(),
			channels: z.array(z.json()).nullish(),
		}),
		channels: z.record(z.string(), z.json()),
		providers: z.record(z.string(), z.json()),
		created: z.union([z.string(), z.number()]),
		creator: z.string(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
	}),
	'routingStrategies.replace': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		routing: z.looseObject({
			method: z.string().nullish(),
			channels: z.array(z.json()).nullish(),
		}),
		channels: z.record(z.string(), z.json()),
		providers: z.record(z.string(), z.json()),
		created: z.union([z.string(), z.number()]),
		creator: z.string(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
	}),
	'routingStrategies.create': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		routing: z.looseObject({
			method: z.string().nullish(),
			channels: z.array(z.json()).nullish(),
		}),
		channels: z.record(z.string(), z.json()),
		providers: z.record(z.string(), z.json()),
		created: z.union([z.string(), z.number()]),
		creator: z.string(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
	}),
	'routingStrategies.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'routingStrategies.listNotifications': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'notifications.archive': z.null(),
	'notifications.retrieve': z.looseObject({
		alias: z.json().nullish(),
		id: z.string(),
		state: z.string(),
		created: z.union([z.string(), z.number()]),
		creator: z.string(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
		name: z.string(),
		tags: z.array(z.string()),
		brand: z.looseObject({ id: z.string().nullish() }).nullable(),
		subscription: z.looseObject({ topic_id: z.string().nullish() }).nullable(),
		routing: z.looseObject({ strategy_id: z.string().nullish() }).nullable(),
		content: z.looseObject({
			version: z.string().nullish(),
			elements: z.array(z.record(z.string(), z.json())).nullish(),
		}),
		email: z
			.looseObject({
				from: z.union([z.string(), z.number()]).nullish(),
				reply_to: z.string().nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'notifications.replace': z.looseObject({
		alias: z.json().nullish(),
		id: z.string(),
		state: z.string(),
		created: z.union([z.string(), z.number()]),
		creator: z.string(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
		name: z.string(),
		tags: z.array(z.string()),
		brand: z.looseObject({ id: z.string().nullish() }).nullable(),
		subscription: z.looseObject({ topic_id: z.string().nullish() }).nullable(),
		routing: z.looseObject({ strategy_id: z.string().nullish() }).nullable(),
		content: z.looseObject({
			version: z.string().nullish(),
			elements: z.array(z.record(z.string(), z.json())).nullish(),
		}),
		email: z
			.looseObject({
				from: z.union([z.string(), z.number()]).nullish(),
				reply_to: z.string().nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'notifications.cancelSubmission': z.null(),
	'notifications.getSubmissionChecks': z.looseObject({
		checks: z.array(
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
	}),
	'notifications.replaceSubmissionChecks': z.looseObject({
		checks: z.array(
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			}),
		),
	}),
	'notifications.create': z.looseObject({
		alias: z.json().nullish(),
		id: z.string(),
		state: z.string(),
		created: z.union([z.string(), z.number()]),
		creator: z.string(),
		updated: z.union([z.string(), z.number()]).nullish(),
		updater: z.string().nullish(),
		name: z.string(),
		tags: z.array(z.string()),
		brand: z.looseObject({ id: z.string().nullish() }).nullable(),
		subscription: z.looseObject({ topic_id: z.string().nullish() }).nullable(),
		routing: z.looseObject({ strategy_id: z.string().nullish() }).nullable(),
		content: z.looseObject({
			version: z.string().nullish(),
			elements: z.array(z.record(z.string(), z.json())).nullish(),
		}),
		email: z
			.looseObject({
				from: z.union([z.string(), z.number()]).nullish(),
				reply_to: z.string().nullish(),
				cc: z.array(z.string()).nullish(),
				bcc: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'notifications.list': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(z.record(z.string(), z.json())),
	}),
	'notifications.getMetrics': z.looseObject({
		notificationId: z.string(),
		granularity: z.string(),
		start: z.string(),
		end: z.string(),
		series: z.array(z.looseObject({})),
	}),
	'notifications.listVersions': z.looseObject({
		versions: z.array(z.looseObject({})),
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
	}),
	'notifications.publish': z.null(),
	'notifications.putElement': z.looseObject({
		id: z.string(),
		version: z.string(),
		elements: z.array(z.looseObject({ id: z.string().nullish() })),
		state: z.string(),
	}),
	'notifications.putLocale': z.looseObject({
		id: z.string(),
		version: z.string(),
		elements: z.array(z.looseObject({ id: z.string().nullish() })),
		state: z.string(),
	}),
	'tenants.replaceTemplate': z.looseObject({
		id: z.string(),
		version: z.string(),
		published_at: z.string().nullish(),
	}),
	'tenants.deleteTemplate': z.null(),
	'tenants.getTemplateVersion': z.looseObject({
		id: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		published_at: z.string().nullable(),
		version: z.string(),
		data: z.looseObject({
			routing: z.looseObject({}).nullish(),
			content: z.looseObject({}).nullish(),
		}),
	}),
	'tenants.publishTemplate': z.looseObject({
		id: z.string(),
		version: z.string(),
		published_at: z.string(),
	}),
	'tenants.createOrReplace': z.looseObject({
		id: z.string(),
		name: z.string(),
		parent_tenant_id: z.string().nullish(),
		default_preferences: z
			.looseObject({ items: z.array(z.record(z.string(), z.json())).nullish() })
			.nullish(),
		properties: z.record(z.string(), z.json()).nullish(),
		user_profile: z.record(z.string(), z.json()).nullish(),
		brand_id: z.string().nullish(),
	}),
	'tenants.delete': z.null(),
	'tenants.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		parent_tenant_id: z.string().nullish(),
		default_preferences: z
			.looseObject({ items: z.array(z.record(z.string(), z.json())).nullish() })
			.nullish(),
		properties: z.record(z.string(), z.json()).nullish(),
		user_profile: z.record(z.string(), z.json()).nullish(),
		brand_id: z.string().nullish(),
	}),
	'tenants.createOrReplaceDefaultPreferencesForTopic': z.null(),
	'tenants.removeDefaultPreferencesForTopic': z.null(),
	'tenants.list': z.looseObject({
		cursor: z.string().nullish(),
		has_more: z.boolean(),
		items: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
		next_url: z.string().nullish(),
		url: z.string(),
		type: z.string(),
	}),
	'inbound.track': z.looseObject({ messageId: z.string() }),
	'profiles.create': z.looseObject({ status: z.string() }),
	'profiles.delete': z.null(),
	'profiles.get': z.looseObject({
		profile: z.record(z.string(), z.json()),
		preferences: z
			.looseObject({
				categories: z.record(z.string(), z.json()).nullish(),
				notifications: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	'profiles.replace': z.looseObject({ status: z.string() }),
	'profiles.mergeProfile': z.null(),
	'profiles.deleteListSubscription': z.looseObject({ status: z.string() }),
	'profiles.getListSubscriptions': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'profiles.subscribeToList': z.looseObject({ status: z.string() }),
	'workspacePreferences.deleteTopicDigest': z.null(),
	'workspacePreferences.releaseTopicDigest': z.null(),
	'workspacePreferences.archiveTopic': z.null(),
	'workspacePreferences.getTopic': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		default_status: z.string(),
		routing_options: z.array(z.string()),
		allowed_preferences: z.array(z.string()),
		include_unsubscribe_header: z.boolean(),
		topic_data: z.record(z.string(), z.json()),
		digest: z
			.looseObject({
				template_id: z.string().nullish(),
				schedules: z.array(z.record(z.string(), z.json())).nullish(),
				categories: z.array(z.record(z.string(), z.json())).nullish(),
				trigger_empty: z.boolean().nullish(),
				audience_id: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			})
			.nullish(),
		created: z.string(),
		creator: z.string().nullish(),
		updated: z.string(),
		updater: z.string().nullish(),
	}),
	'workspacePreferences.replaceTopic': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		default_status: z.string(),
		routing_options: z.array(z.string()),
		allowed_preferences: z.array(z.string()),
		include_unsubscribe_header: z.boolean(),
		topic_data: z.record(z.string(), z.json()),
		digest: z
			.looseObject({
				template_id: z.string().nullish(),
				schedules: z.array(z.record(z.string(), z.json())).nullish(),
				categories: z.array(z.record(z.string(), z.json())).nullish(),
				trigger_empty: z.boolean().nullish(),
				audience_id: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			})
			.nullish(),
		created: z.string(),
		creator: z.string().nullish(),
		updated: z.string(),
		updater: z.string().nullish(),
	}),
	'workspacePreferences.createTopic': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string().nullish(),
		default_status: z.string(),
		routing_options: z.array(z.string()),
		allowed_preferences: z.array(z.string()),
		include_unsubscribe_header: z.boolean(),
		topic_data: z.record(z.string(), z.json()),
		digest: z
			.looseObject({
				template_id: z.string().nullish(),
				schedules: z.array(z.record(z.string(), z.json())).nullish(),
				categories: z.array(z.record(z.string(), z.json())).nullish(),
				trigger_empty: z.boolean().nullish(),
				audience_id: z.string().nullish(),
				created: z.string().nullish(),
				updated: z.string().nullish(),
			})
			.nullish(),
		created: z.string(),
		creator: z.string().nullish(),
		updated: z.string(),
		updater: z.string().nullish(),
	}),
	'workspacePreferences.listTopics': z.looseObject({
		results: z.array(
			z.looseObject({ id: z.string().nullish(), name: z.string().nullish() }),
		),
	}),
	'notifications.createPreview': z.looseObject({
		id: z.string(),
		template_id: z.string(),
		template_version: z.string().nullish(),
		status: z.string(),
		device_ids: z.array(z.string()),
		failure_reason: z.string().nullish(),
		created_at: z.string(),
	}),
	'notifications.listPreviews': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		results: z.array(
			z.looseObject({
				id: z.string().nullish(),
				status: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'notifications.getPreview': z.looseObject({
		id: z.string(),
		template_id: z.string(),
		template_version: z.string().nullish(),
		status: z.string(),
		device_ids: z.array(z.string()),
		failure_reason: z.string().nullish(),
		created_at: z.string(),
		results: z.array(z.looseObject({ status: z.string().nullish() })),
	}),
	'messages.send': z.looseObject({ requestId: z.string() }),
	'users.addTenant': z.null(),
	'users.removeTenant': z.null(),
	'users.addTenants': z.null(),
	'users.listTenants': z.looseObject({
		items: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
		has_more: z.boolean(),
		url: z.string(),
		next_url: z.string().nullish(),
		cursor: z.string().nullish(),
		type: z.string(),
	}),
	'users.removeAllTenants': z.null(),
	'tenants.getTemplate': z.looseObject({
		id: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		published_at: z.string().nullable(),
		version: z.string(),
		data: z.looseObject({
			routing: z.looseObject({}).nullish(),
			content: z.looseObject({}).nullish(),
		}),
	}),
	'tenants.listTemplates': z.looseObject({
		items: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		has_more: z.boolean(),
		url: z.string(),
		next_url: z.string().nullish(),
		cursor: z.string().nullish(),
		type: z.string(),
	}),
	'tenants.listUsers': z.looseObject({
		items: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
		has_more: z.boolean(),
		url: z.string(),
		next_url: z.string().nullish(),
		cursor: z.string().nullish(),
		type: z.string(),
	}),
	'users.deletePreference': z.null(),
	'users.getPreference': z.looseObject({
		topic: z.looseObject({
			custom_routing: z.array(z.string()).nullish(),
			default_status: z.string().nullish(),
			has_custom_routing: z.boolean().nullish(),
			section_id: z.string().nullish(),
			section_name: z.string().nullish(),
			status: z.string().nullish(),
			topic_id: z.string().nullish(),
			topic_name: z.string().nullish(),
			digest_schedule_id: z.string().nullish(),
		}),
	}),
	'users.updatePreference': z.looseObject({ message: z.string() }),
	'users.listPreferences': z.looseObject({
		paging: z.looseObject({
			cursor: z.string().nullish(),
			more: z.boolean().nullish(),
		}),
		items: z.array(z.looseObject({ status: z.string().nullish() })),
	}),
	'users.replacePreferences': z.looseObject({
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		deleted: z.array(z.string()),
	}),
	'users.updatePreferences': z.looseObject({
		items: z.array(z.looseObject({ status: z.string().nullish() })),
		errors: z.array(z.looseObject({})),
	}),
};
