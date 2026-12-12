// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const scheduleDate = z.union([
	z.iso.date(),
	z
		.string()
		.regex(
			/^\d{4}-\d{2}-\d{2}[ T](?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?$/,
		)
		.refine((value) => z.iso.date().safeParse(value.slice(0, 10)).success, {
			message: 'Use a valid schedule date.',
		}),
]);
const operations = {
	'analytics.getBySite': define(
		'GET',
		'/prod/report/dashboard/{id}',
		{
			id: z.string().min(1),
			type: z.enum([
				'newsubscribers',
				'unsubscribes',
				'notifications',
				'notificationclicks',
				'optin',
				'inactive',
				'revenue',
			]),
			startDate: z.iso.date(),
			endDate: z.iso.date(),
		},
		z.record(z.string(), z.number()),
		{ query: ['type', 'startDate', 'endDate'] },
	),
	'analytics.getAll': define(
		'GET',
		'/prod/report/dashboard',
		{
			type: z.enum([
				'newsubscribers',
				'unsubscribes',
				'notifications',
				'notificationclicks',
				'optin',
				'inactive',
				'revenue',
			]),
			startDate: z.iso.date(),
			endDate: z.iso.date(),
			breakdown: z.boolean().optional(),
		},
		z.union([
			z.record(z.string(), z.number()),
			z.record(z.string(), z.record(z.string(), z.number())),
		]),
		{ query: ['type', 'startDate', 'endDate', 'breakdown'] },
	),
	'notificationLogs.list': define(
		'GET',
		'/prod/log/notifications/{id}',
		{
			id: z.string().min(1),
			subscriber_uid: z.string().optional(),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				body: z.string().nullish(),
				campaignId: z.number().nullish(),
				createdAt: z.string().nullish(),
				idSite: z.string().nullish(),
				link: z.string().nullish(),
				sent_date: z.string().nullish(),
				status: z.number().nullish(),
				subscriber_uid: z.string().nullish(),
				title: z.string().nullish(),
				type: z.number().nullish(),
				uid: z.string().nullish(),
			}),
		),
		{ query: ['subscriber_uid', 'limit', 'skip'] },
	),
	'attributeLogs.list': define(
		'GET',
		'/prod/log/attributes/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				attribute: z.string().nullish(),
				createdAt: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				owner_uid: z.string().nullish(),
				subscriber_uid: z.string().nullish(),
				updatedAt: z.unknown().nullish(),
				value: z.string().nullish(),
			}),
		),
		{ query: ['limit', 'skip'] },
	),
	'pageviewLogs.list': define(
		'GET',
		'/prod/log/pageviews/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				createdAt: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				id_visit: z.number().nullish(),
				page_title: z.string().nullish(),
				page_url: z.string().nullish(),
				subscriber_uid: z.string().nullish(),
			}),
		),
		{ query: ['limit', 'skip'] },
	),
	'eventLogs.list': define(
		'GET',
		'/prod/log/events/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.union([
				z.looseObject({
					createdAt: z.string().nullish(),
					event_action: z.string().nullish(),
					event_category: z.string().nullish(),
					event_label: z.string().nullish(),
					event_value: z.number().nullish(),
					id_site: z.number().nullish(),
					subscriber_uid: z.string().nullish(),
				}),
				z.looseObject({
					createdAt: z.string().nullish(),
					event_action: z.string().nullish(),
					event_category: z.string().nullish(),
					event_label: z.string().nullish(),
					event_value: z.unknown().nullish(),
					id_site: z.number().nullish(),
					subscriber_uid: z.string().nullish(),
				}),
			]),
		),
		{ query: ['limit', 'skip'] },
	),
	'aliasLogs.list': define(
		'GET',
		'/prod/log/alias/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				createdAt: z.string().nullish(),
				idSite: z.number().nullish(),
				subscriber_uid: z.string().nullish(),
				updatedAt: z.string().nullish(),
				user: z.string().nullish(),
			}),
		),
		{ query: ['limit', 'skip'] },
	),
	'pixels.create': define(
		'POST',
		'/prod/pixels/{idSite}',
		{ idSite: z.string().min(1), body: z.strictObject({ name: z.string() }) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'pixels.list': define(
		'GET',
		'/prod/pixels/{idSite}',
		{ idSite: z.string().min(1) },
		z.array(
			z.looseObject({
				active: z.string().nullish(),
				createdAt: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				name: z.string().nullish(),
				value: z.string().nullish(),
			}),
		),
		{},
	),
	'pixels.get': define(
		'GET',
		'/prod/pixel/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			idSite: z.number().nullish(),
			name: z.string().nullish(),
			value: z.string().nullish(),
			active: z.string().nullish(),
			createdAt: z.string().nullish(),
		}),
		{},
	),
	'pixels.update': define(
		'POST',
		'/prod/pixel/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				name: z.string(),
				value: z.strictObject({
					event_category: z.string(),
					event_action: z.string(),
					event_label: z.string().optional(),
					event_value: z.int().optional(),
				}),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'pixels.delete': define(
		'DELETE',
		'/prod/pixel/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'prompts.create': define(
		'POST',
		'/prod/prompts',
		{
			body: z.strictObject({
				idSite: z.string(),
				name: z.string().optional(),
				type: z.union([z.literal(1), z.literal(3)]).optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'prompts.get': define(
		'GET',
		'/prod/prompt/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			uid: z.string().nullish(),
			idSite: z.string().nullish(),
			name: z.string().nullish(),
			header_text: z.string().nullish(),
			header_text_color: z.string().nullish(),
			body_text: z.string().nullish(),
			body_text_color: z.string().nullish(),
			cancel_button_text: z.string().nullish(),
			cancel_button_text_color: z.string().nullish(),
			cancel_button_color: z.string().nullish(),
			approve_button_text: z.string().nullish(),
			approve_button_text_color: z.string().nullish(),
			approve_button_color: z.string().nullish(),
			active: z.string().nullish(),
			icon_url: z.string().nullish(),
			prompt_color: z.string().nullish(),
			prompt_type: z.string().nullish(),
			prompt_position: z.string().nullish(),
			prompt_sticky: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			code: z.string().nullish(),
		}),
		{},
	),
	'prompts.update': define(
		'PUT',
		'/prod/prompt/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				name: z.string().optional(),
				header_text: z.string().optional(),
				header_text_color: z.string().optional(),
				body_text: z.string().optional(),
				body_text_color: z.string().optional(),
				cancel_button_text: z.string().optional(),
				cancel_button_text_color: z.string().optional(),
				cancel_button_color: z.string().optional(),
				approve_button_text: z.string().optional(),
				approve_button_text_color: z.string().optional(),
				approve_button_color: z.string().optional(),
				icon_url: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'prompts.delete': define(
		'DELETE',
		'/prod/prompt/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.string().nullish(),
		}),
		{},
	),
	'prompts.list': define(
		'GET',
		'/prod/prompts/{idSite}',
		{ idSite: z.string().min(1) },
		z.array(
			z.looseObject({
				active: z.number().nullish(),
				approve_button_color: z.string().nullish(),
				approve_button_text: z.string().nullish(),
				approve_button_text_color: z.string().nullish(),
				body_text: z.string().nullish(),
				body_text_color: z.string().nullish(),
				cancel_button_color: z.string().nullish(),
				cancel_button_text: z.string().nullish(),
				cancel_button_text_color: z.string().nullish(),
				createdAt: z.string().nullish(),
				header_text: z.string().nullish(),
				header_text_color: z.string().nullish(),
				icon_url: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				name: z.string().nullish(),
				prompt_color: z.unknown().nullish(),
				prompt_position: z.unknown().nullish(),
				prompt_sticky: z.number().nullish(),
				prompt_type: z.number().nullish(),
				uid: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
		{},
	),
	'promptConditions.create': define(
		'POST',
		'/prod/prompts/{idSite}/condition',
		{
			idSite: z.string().min(1),
			body: z.strictObject({
				page: z.string(),
				promptId: z.int(),
				autoPrompt: z.int(),
				priority: z.int(),
				device_type: z.string().optional(),
				seconds_delay: z.int().nullable().optional(),
				scroll_delay: z.int().nullable().optional(),
				pages_delay: z.int().nullable().optional(),
				cookie_required: z.string().optional(),
				browser: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'promptConditions.get': define(
		'GET',
		'/prod/prompts/{idSite}/condition/{id}',
		{ idSite: z.string().min(1), id: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			page: z.string().nullish(),
			promptId: z.number().nullish(),
			autoPrompt: z.number().nullish(),
			idSite: z.number().nullish(),
			device_type: z.string().nullish(),
			browser: z.string().nullish(),
			seconds_delay: z.unknown().nullish(),
			scroll_delay: z.number().nullish(),
			pages_delay: z.unknown().nullish(),
			cookie_required: z.unknown().nullish(),
			disabled: z.unknown().nullish(),
			priority: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{},
	),
	'promptConditions.update': define(
		'PUT',
		'/prod/prompts/{idSite}/condition/{id}',
		{
			idSite: z.string().min(1),
			id: z.string().min(1),
			body: z.strictObject({
				page: z.string(),
				promptId: z.int(),
				autoPrompt: z.int(),
				priority: z.int(),
				device_type: z.string().optional(),
				seconds_delay: z.int().nullable().optional(),
				scroll_delay: z.int().nullable().optional(),
				pages_delay: z.int().nullable().optional(),
				cookie_required: z.string().optional(),
				browser: z.string().optional(),
				disabled: z.int().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'promptConditions.delete': define(
		'DELETE',
		'/prod/prompts/{idSite}/condition/{id}',
		{ idSite: z.string().min(1), id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'promptConditions.list': define(
		'GET',
		'/prod/prompts/{idSite}/conditions',
		{ idSite: z.string().min(1) },
		z.array(
			z.union([
				z.looseObject({
					autoPrompt: z.number().nullish(),
					browser: z.string().nullish(),
					cookie_required: z.unknown().nullish(),
					createdAt: z.string().nullish(),
					device_type: z.string().nullish(),
					disabled: z.unknown().nullish(),
					id: z.number().nullish(),
					idSite: z.number().nullish(),
					page: z.string().nullish(),
					pages_delay: z.unknown().nullish(),
					priority: z.number().nullish(),
					promptId: z.number().nullish(),
					scroll_delay: z.number().nullish(),
					seconds_delay: z.unknown().nullish(),
					updatedAt: z.string().nullish(),
				}),
				z.looseObject({
					autoPrompt: z.number().nullish(),
					browser: z.string().nullish(),
					cookie_required: z.unknown().nullish(),
					createdAt: z.string().nullish(),
					device_type: z.string().nullish(),
					disabled: z.unknown().nullish(),
					id: z.number().nullish(),
					idSite: z.number().nullish(),
					page: z.string().nullish(),
					pages_delay: z.unknown().nullish(),
					priority: z.number().nullish(),
					promptId: z.number().nullish(),
					scroll_delay: z.unknown().nullish(),
					seconds_delay: z.unknown().nullish(),
					updatedAt: z.string().nullish(),
				}),
			]),
		),
		{},
	),
	'promptConditions.getDefault': define(
		'GET',
		'/prod/prompts/{idSite}/default-condition',
		{ idSite: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			page: z.string().nullish(),
			promptId: z.number().nullish(),
			autoPrompt: z.number().nullish(),
			idSite: z.number().nullish(),
			device_type: z.string().nullish(),
			browser: z.string().nullish(),
			seconds_delay: z.unknown().nullish(),
			scroll_delay: z.unknown().nullish(),
			pages_delay: z.unknown().nullish(),
			cookie_required: z.unknown().nullish(),
			disabled: z.unknown().nullish(),
			priority: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{},
	),
	'users.getCurrent': define(
		'GET',
		'/prod/user/',
		{},
		z.looseObject({
			uid: z.string().nullish(),
			timezone: z.string().nullish(),
			registration_date: z.string().nullish(),
			last_login: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			trial: z.number().nullish(),
			trial_end: z.string().nullish(),
			teamId: z.unknown().nullish(),
			wp: z.number().nullish(),
			shopify: z.number().nullish(),
			type: z.string().nullish(),
		}),
		{},
	),
	'users.updateCurrent': define(
		'PUT',
		'/prod/user/',
		{
			body: z.strictObject({
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				timezone: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			user: z
				.looseObject({
					uid: z.string().nullish(),
					timezone: z.string().nullish(),
					registration_date: z.string().nullish(),
					last_login: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					trial: z.string().nullish(),
					trial_end: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'notifications.send': define(
		'POST',
		'/prod/push/',
		{
			body: z
				.strictObject({
					idSite: z.int(),
					title: z.string(),
					body: z.string(),
					link: z.url({ protocol: /^https?$/ }),
					subscriber_uids: z.array(z.string().min(1)).min(1).optional(),
					segmentId: z.int().optional(),
					alias: z.string().min(3).optional(),
					customIcon: z.string().optional(),
					customImage: z.string().optional(),
					push_ttl: z.int().optional(),
					auto_hide: z.int().optional(),
					collapse_key: z.string().optional(),
					actions: z
						.strictObject({
							a01: z
								.strictObject({
									title: z.string().optional(),
									link: z.string().optional(),
								})
								.optional(),
							a02: z
								.strictObject({
									title: z.string().optional(),
									link: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
				})
				.refine(
					(body) =>
						[body.subscriber_uids, body.segmentId, body.alias].filter(
							(target) => target !== undefined,
						).length === 1 &&
						(body.alias === undefined || body.alias.includes('==')),
					{
						message: 'Choose one audience. A tracked alias uses field==value.',
					},
				),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			objectId: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'manualCampaigns.create': define(
		'POST',
		'/prod/campaigns/',
		{
			body: z.strictObject({
				name: z.string(),
				idSite: z.string(),
				title: z.string().optional(),
				body: z.string().optional(),
				link: z.url({ protocol: /^https?$/ }).optional(),
				schedule_date: scheduleDate.optional(),
				segments: z.string().optional(),
				automation: z.string().optional(),
				push_ttl: z.int().optional(),
				collapse_key: z.string().optional(),
				auto_hide: z.int().optional(),
				tz_delivery: z.int().optional(),
				status: z.enum(['1', '2']).optional(),
				customIcon: z.string().optional(),
				customImage: z.string().optional(),
				conversion_trigger: z
					.strictObject({
						eventCategory: z.string().optional(),
						eventAction: z.string().optional(),
					})
					.optional(),
				actions: z
					.strictObject({
						a01: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
						a02: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			campaignId: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'manualCampaigns.get': define(
		'GET',
		'/prod/campaign/{id}',
		{ id: z.string().min(1), load: z.string().optional() },
		z.looseObject({
			id: z.number().nullish(),
			uid: z.string().nullish(),
			idSite: z.number().nullish(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			link: z.string().nullish(),
			customIcon: z.unknown().nullish(),
			customImage: z.unknown().nullish(),
			segments: z.string().nullish(),
			conversion_trigger: z.unknown().nullish(),
			push_ttl: z.number().nullish(),
			auto_hide: z.unknown().nullish(),
			collapse_key: z.unknown().nullish(),
			schedule_date: z.string().nullish(),
			ab_version: z.unknown().nullish(),
			ab_linked_campaign: z.unknown().nullish(),
			push_src: z.unknown().nullish(),
			push_src_values: z.unknown().nullish(),
			tz_delivery: z.number().nullish(),
			sent_date: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			automation: z.unknown().nullish(),
			automation_end: z.unknown().nullish(),
			actions: z.unknown().nullish(),
			status: z.number().nullish(),
			shared_id: z.unknown().nullish(),
			clicked_a01: z.unknown().nullish(),
			clicked_a02: z.unknown().nullish(),
			schedule_pretty_time: z.string().nullish(),
			schedule_pretty_date: z.string().nullish(),
			campaign_results: z
				.looseObject({
					sent: z.number().nullish(),
					delivered: z.number().nullish(),
					bounced: z.number().nullish(),
					clicked: z.number().nullish(),
					clicked_a01: z.number().nullish(),
					clicked_a02: z.number().nullish(),
					conversions: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['load'] },
	),
	'manualCampaigns.update': define(
		'PUT',
		'/prod/campaign/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				name: z.string().optional(),
				title: z.string().optional(),
				body: z.string().optional(),
				link: z.url({ protocol: /^https?$/ }).optional(),
				schedule_date: scheduleDate.optional(),
				segments: z.string().optional(),
				automation: z.string().optional(),
				automation_end: z.iso.date().optional(),
				push_ttl: z.int().optional(),
				auto_hide: z.int().optional(),
				collapse_key: z.string().optional(),
				tz_delivery: z.int().optional(),
				customIcon: z.string().optional(),
				customImage: z.string().optional(),
				status: z.union([z.literal(1), z.literal(2)]).optional(),
				version_b: z
					.strictObject({
						status: z.int().optional(),
						title: z.string().optional(),
						body: z.string().optional(),
						link: z.string().optional(),
						customIcon: z.string().optional(),
						customImage: z.string().optional(),
						actions: z
							.strictObject({
								a01: z
									.strictObject({
										title: z.string().optional(),
										link: z.string().optional(),
									})
									.optional(),
								a02: z
									.strictObject({
										title: z.string().optional(),
										link: z.string().optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
				conversion_trigger: z
					.strictObject({
						eventCategory: z.string().optional(),
						eventAction: z.string().optional(),
					})
					.optional(),
				actions: z
					.strictObject({
						a01: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
						a02: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			campaignId: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'manualCampaigns.delete': define(
		'DELETE',
		'/prod/campaign/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			campaignId: z.string().nullish(),
		}),
		{},
	),
	'manualCampaigns.list': define(
		'GET',
		'/prod/campaigns/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				ab_linked_campaign: z.unknown().nullish(),
				actions: z
					.looseObject({
						a01: z
							.looseObject({
								link: z.unknown().nullish(),
								title: z.unknown().nullish(),
							})
							.nullish(),
						a02: z
							.looseObject({
								link: z.unknown().nullish(),
								title: z.unknown().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				body: z.string().nullish(),
				collapse_key: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				customIcon: z.string().nullish(),
				customImage: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				link: z.string().nullish(),
				name: z.string().nullish(),
				push_src: z.unknown().nullish(),
				push_src_values: z.unknown().nullish(),
				schedule_date: z.string().nullish(),
				segments: z.string().nullish(),
				sent_date: z.unknown().nullish(),
				status: z.number().nullish(),
				title: z.string().nullish(),
				uid: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
		{ query: ['limit', 'skip'] },
	),
	'manualCampaigns.listClicks': define(
		'GET',
		'/prod/campaign/{id}/clicks',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				subscriber_uid: z.string().nullish(),
			}),
		),
		{},
	),
	'manualCampaigns.getDailyResults': define(
		'GET',
		'/prod/campaign/{id}/results',
		{
			id: z.string().min(1),
			startDate: z.string(),
			endDate: z.string(),
			includeShared: z.int().optional(),
		},
		z.looseObject({
			sent: z.record(z.string(), z.number()).nullish(),
			delivered: z.record(z.string(), z.number()).nullish(),
			bounced: z.record(z.string(), z.number()).nullish(),
			clicked: z.record(z.string(), z.number()).nullish(),
			conversions: z.record(z.string(), z.number()).nullish(),
		}),
		{ query: ['startDate', 'endDate', 'includeShared'] },
	),
	'manualCampaigns.listShares': define(
		'GET',
		'/prod/campaign/{id}/shared',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				campaign_id: z.number().nullish(),
				id_site: z.number().nullish(),
			}),
		),
		{},
	),
	'manualCampaigns.share': define(
		'POST',
		'/prod/campaign/{id}/shared',
		{
			id: z.string().min(1),
			body: z.strictObject({ sites: z.array(z.int()) }),
		},
		z.looseObject({ result: z.string().nullish() }),
		{ body: 'body' },
	),
	'triggeredCampaigns.create': define(
		'POST',
		'/prod/event-campaigns/',
		{ body: z.strictObject({ name: z.string(), idSite: z.string() }) },
		z.looseObject({
			result: z.string().nullish(),
			campaignId: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'triggeredCampaigns.get': define(
		'GET',
		'/prod/event-campaign/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			uid: z.string().nullish(),
			idSite: z.number().nullish(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			link: z.string().nullish(),
			customIcon: z.string().nullish(),
			delay: z.number().nullish(),
			eventCategory: z.string().nullish(),
			eventAction: z.string().nullish(),
			eventLabel: z.string().nullish(),
			conversion_trigger: z.unknown().nullish(),
			collapse_key: z.unknown().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			status: z.number().nullish(),
			bounced: z.unknown().nullish(),
			campaign_results: z
				.looseObject({
					sent: z.number().nullish(),
					delivered: z.number().nullish(),
					bounced: z.number().nullish(),
					clicked: z.number().nullish(),
					conversions: z.number().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'triggeredCampaigns.update': define(
		'PUT',
		'/prod/event-campaign/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				name: z.string().optional(),
				title: z.string().optional(),
				body: z.string().optional(),
				link: z.url({ protocol: /^https?$/ }).optional(),
				status: z.union([z.literal(1), z.literal(5)]).optional(),
				eventAction: z.string().optional(),
				eventCategory: z.string().optional(),
				eventLabel: z.string().optional(),
				delay: z.int().optional(),
				drip: z.string().optional(),
				customIcon: z.string().optional(),
				customImage: z.string().optional(),
				target_device: z.string().optional(),
				actions: z
					.strictObject({
						a01: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
						a02: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				collapse_key: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			campaignId: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'triggeredCampaigns.delete': define(
		'DELETE',
		'/prod/event-campaign/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			campaignId: z.string().nullish(),
		}),
		{},
	),
	'triggeredCampaigns.list': define(
		'GET',
		'/prod/event-campaigns/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.union([
				z.looseObject({
					body: z.string().nullish(),
					bounced: z.unknown().nullish(),
					campaign_results: z
						.looseObject({
							bounced: z.number().nullish(),
							clicked: z.number().nullish(),
							conversions: z.number().nullish(),
							delivered: z.number().nullish(),
							sent: z.number().nullish(),
						})
						.nullish(),
					clickcount: z.unknown().nullish(),
					collapse_key: z.unknown().nullish(),
					conversion_trigger: z.unknown().nullish(),
					conversions: z.unknown().nullish(),
					createdAt: z.string().nullish(),
					customIcon: z.string().nullish(),
					delay: z.number().nullish(),
					draft: z.boolean().nullish(),
					eventAction: z.string().nullish(),
					eventCategory: z.string().nullish(),
					eventLabel: z.string().nullish(),
					id: z.number().nullish(),
					idSite: z.number().nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					sentcount: z.unknown().nullish(),
					status: z.number().nullish(),
					title: z.string().nullish(),
					uid: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
				z.looseObject({
					body: z.string().nullish(),
					bounced: z.unknown().nullish(),
					campaign_results: z
						.looseObject({
							bounced: z.number().nullish(),
							clicked: z.number().nullish(),
							conversions: z.number().nullish(),
							delivered: z.number().nullish(),
							sent: z.number().nullish(),
						})
						.nullish(),
					clickcount: z.unknown().nullish(),
					collapse_key: z.unknown().nullish(),
					conversion_trigger: z.unknown().nullish(),
					conversions: z.unknown().nullish(),
					createdAt: z.string().nullish(),
					customIcon: z.string().nullish(),
					delay: z.number().nullish(),
					eventAction: z.string().nullish(),
					eventCategory: z.string().nullish(),
					eventLabel: z.string().nullish(),
					id: z.number().nullish(),
					idSite: z.number().nullish(),
					link: z.string().nullish(),
					name: z.string().nullish(),
					sentcount: z.unknown().nullish(),
					status: z.number().nullish(),
					title: z.string().nullish(),
					uid: z.string().nullish(),
					updatedAt: z.string().nullish(),
				}),
			]),
		),
		{ query: ['limit', 'skip'] },
	),
	'triggeredCampaigns.getDailyResults': define(
		'GET',
		'/prod/event-campaign/{id}/results',
		{
			id: z.string().min(1),
			startDate: z.string(),
			endDate: z.string(),
			includeShared: z.int().optional(),
		},
		z.looseObject({
			sent: z.record(z.string(), z.number()).nullish(),
			delivered: z.record(z.string(), z.number()).nullish(),
			bounced: z.record(z.string(), z.number()).nullish(),
			clicked: z.record(z.string(), z.number()).nullish(),
			conversions: z.record(z.string(), z.number()).nullish(),
		}),
		{ query: ['startDate', 'endDate', 'includeShared'] },
	),
	'triggeredCampaigns.listShares': define(
		'GET',
		'/prod/event-campaign/{id}/shared',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				campaign_id: z.number().nullish(),
				id_site: z.number().nullish(),
			}),
		),
		{},
	),
	'triggeredCampaigns.share': define(
		'POST',
		'/prod/event-campaign/{id}/shared',
		{
			id: z.string().min(1),
			body: z.strictObject({ sites: z.array(z.int()) }),
		},
		z.looseObject({ result: z.string().nullish() }),
		{ body: 'body' },
	),
	'rssCampaigns.create': define(
		'POST',
		'/prod/rss-notifications/',
		{ body: z.strictObject({ name: z.string(), idSite: z.string() }) },
		z.looseObject({
			result: z.string().nullish(),
			campaignId: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'rssCampaigns.get': define(
		'GET',
		'/prod/rss-notification/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			idSite: z.number().nullish(),
			name: z.string().nullish(),
			feed_url: z.string().nullish(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			link: z.string().nullish(),
			segments: z.string().nullish(),
			status: z.number().nullish(),
			uid: z.string().nullish(),
			customIcon: z.string().nullish(),
			customImage: z.string().nullish(),
			actions: z
				.looseObject({
					a01: z
						.looseObject({
							title: z.string().nullish(),
							link: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			collapse_key: z.unknown().nullish(),
			max_enabled: z.number().nullish(),
			max_type: z.string().nullish(),
			max_value: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			campaign_results: z
				.looseObject({
					sent: z.number().nullish(),
					delivered: z.number().nullish(),
					bounced: z.number().nullish(),
					clicked: z.number().nullish(),
					conversions: z.number().nullish(),
					conversions_value: z.number().nullish(),
					clicked_a01: z.number().nullish(),
					clicked_a02: z.number().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'rssCampaigns.update': define(
		'PUT',
		'/prod/rss-notification/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				name: z.string().optional(),
				feed_url: z.url({ protocol: /^https?$/ }).optional(),
				title: z.string().optional(),
				body: z.string().optional(),
				link: z
					.union([z.url({ protocol: /^https?$/ }), z.literal('{rss_link}')])
					.describe('HTTP(S) URL or the {rss_link} campaign variable.')
					.optional(),
				customIcon: z.string().optional(),
				customImage: z.string().optional(),
				status: z.union([z.literal(1), z.literal(2)]),
				segments: z.string().optional(),
				max_enabled: z.int().optional(),
				max_type: z.string().optional(),
				max_value: z.int().optional(),
				actions: z
					.strictObject({
						a01: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
						a02: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
				collapse_key: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			campaignId: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'rssCampaigns.delete': define(
		'DELETE',
		'/prod/rss-notification/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			campaignId: z.string().nullish(),
		}),
		{},
	),
	'rssCampaigns.list': define(
		'GET',
		'/prod/rss-notifications/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				actions: z.string().nullish(),
				body: z.string().nullish(),
				campaign_results: z
					.looseObject({
						bounced: z.number().nullish(),
						clicked: z.number().nullish(),
						clicked_a01: z.number().nullish(),
						clicked_a02: z.number().nullish(),
						conversions: z.number().nullish(),
						conversions_value: z.number().nullish(),
						delivered: z.number().nullish(),
						sent: z.number().nullish(),
					})
					.nullish(),
				collapse_key: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				customIcon: z.string().nullish(),
				customImage: z.string().nullish(),
				feed_url: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				link: z.string().nullish(),
				max_enabled: z.number().nullish(),
				max_type: z.string().nullish(),
				max_value: z.number().nullish(),
				name: z.string().nullish(),
				segments: z.string().nullish(),
				status: z.number().nullish(),
				title: z.string().nullish(),
				uid: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
		{ query: ['limit', 'skip'] },
	),
	'rssCampaigns.getDailyResults': define(
		'GET',
		'/prod/rss-notifications/{id}/results',
		{ id: z.string().min(1), startDate: z.string(), endDate: z.string() },
		z.looseObject({
			sent: z.record(z.string(), z.number()).nullish(),
			delivered: z.record(z.string(), z.number()).nullish(),
			bounced: z.record(z.string(), z.number()).nullish(),
			clicked: z.record(z.string(), z.number()).nullish(),
			conversions: z.record(z.string(), z.number()).nullish(),
		}),
		{ query: ['startDate', 'endDate'] },
	),
	'rssCampaigns.listShares': define(
		'GET',
		'/prod/rss-notifications/{id}/shared',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				campaign_id: z.number().nullish(),
				id_site: z.number().nullish(),
			}),
		),
		{},
	),
	'rssCampaigns.share': define(
		'POST',
		'/prod/rss-notifications/{id}/shared',
		{
			id: z.string().min(1),
			body: z.strictObject({ sites: z.array(z.int()) }),
		},
		z.looseObject({ result: z.string().nullish() }),
		{ body: 'body' },
	),
	'welcomeCampaigns.get': define(
		'GET',
		'/prod/site/{idSite}/welcome',
		{ idSite: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			title: z.string().nullish(),
			body: z.string().nullish(),
			link: z.string().nullish(),
			customImage: z.string().nullish(),
			customIcon: z.string().nullish(),
			idSite: z.number().nullish(),
			status: z.number().nullish(),
			conversion_trigger: z
				.looseObject({
					eventCategory: z.string().nullish(),
					eventAction: z.string().nullish(),
					eventLabel: z.string().nullish(),
				})
				.nullish(),
			actions: z
				.looseObject({
					a01: z
						.looseObject({
							title: z.string().nullish(),
							link: z.string().nullish(),
						})
						.nullish(),
					a02: z
						.looseObject({
							title: z.string().nullish(),
							link: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			campaign_results: z
				.looseObject({
					sent: z.number().nullish(),
					delivered: z.number().nullish(),
					bounced: z.number().nullish(),
					clicked: z.number().nullish(),
					clicked_a01: z.number().nullish(),
					clicked_a02: z.number().nullish(),
					conversions: z.number().nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'welcomeCampaigns.upsert': define(
		'POST',
		'/prod/site/{idSite}/welcome/upsert',
		{
			idSite: z.string().min(1),
			body: z.strictObject({
				title: z.string(),
				body: z.string(),
				link: z
					.union([
						z.url({ protocol: /^https?$/ }),
						z.string().regex(/^\{website_url\}(?:[/?#][^\s]*)?$/),
					])
					.describe('HTTP(S) URL or {website_url} with an optional suffix.'),
				status: z.enum(['0', '1']),
				customIcon: z.string().optional(),
				customImage: z.string().optional(),
				conversion_trigger: z
					.strictObject({
						eventCategory: z.string().optional(),
						eventAction: z.string().optional(),
					})
					.optional(),
				actions: z
					.strictObject({
						a01: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
						a02: z
							.strictObject({
								title: z.string().optional(),
								link: z.string().optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'welcomeCampaigns.getDailyResults': define(
		'GET',
		'/prod/welcome-notifications/{id}/results',
		{ id: z.string().min(1), startDate: z.string(), endDate: z.string() },
		z.looseObject({
			sent: z.record(z.string(), z.number()).nullish(),
			delivered: z.record(z.string(), z.number()).nullish(),
			bounced: z.record(z.string(), z.number()).nullish(),
			clicked: z.record(z.string(), z.number()).nullish(),
			conversions: z.record(z.string(), z.number()).nullish(),
		}),
		{ query: ['startDate', 'endDate'] },
	),
	'apiCampaigns.list': define(
		'GET',
		'/prod/api-campaigns/{id}',
		{
			id: z.string().min(1),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
		},
		z.array(
			z.looseObject({
				alias: z.unknown().nullish(),
				body: z.string().nullish(),
				campaignId: z.unknown().nullish(),
				createdAt: z.string().nullish(),
				customIcon: z.string().nullish(),
				customImage: z.string().nullish(),
				id: z.number().nullish(),
				idSite: z.number().nullish(),
				link: z.string().nullish(),
				objectId: z.string().nullish(),
				owner_uid: z.string().nullish(),
				processed: z.number().nullish(),
				response: z.string().nullish(),
				segmentId: z.unknown().nullish(),
				title: z.string().nullish(),
				uids: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
		{ query: ['limit', 'skip'] },
	),
	'apiCampaigns.getDailyResults': define(
		'GET',
		'/prod/api-campaigns/{idSite}/results',
		{ idSite: z.int(), startDate: z.string(), endDate: z.string() },
		z.looseObject({
			sent: z.record(z.string(), z.number()).nullish(),
			delivered: z.record(z.string(), z.number()).nullish(),
			bounced: z.record(z.string(), z.number()).nullish(),
			clicked: z.record(z.string(), z.number()).nullish(),
			conversions: z.record(z.string(), z.number()).nullish(),
		}),
		{ query: ['startDate', 'endDate'] },
	),
	'segments.create': define(
		'POST',
		'/prod/segments/',
		{
			body: z.strictObject({
				idSite: z.string(),
				name: z.string().optional(),
				definition: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'segments.get': define(
		'GET',
		'/prod/segment/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			idsegment: z.number().nullish(),
			owner: z.string().nullish(),
			name: z.string().nullish(),
			definition: z.string().nullish(),
			idSite: z.number().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			deleted: z.number().nullish(),
		}),
		{},
	),
	'segments.update': define(
		'PUT',
		'/prod/segment/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				name: z.string().optional(),
				definition: z.string().optional(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			idSegment: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'segments.delete': define(
		'DELETE',
		'/prod/segment/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			idSegment: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'segments.list': define(
		'GET',
		'/prod/segments/{idSite}',
		{ idSite: z.string().min(1) },
		z.array(
			z.looseObject({
				createdAt: z.string().nullish(),
				definition: z.string().nullish(),
				deleted: z.number().nullish(),
				idSite: z.number().nullish(),
				idsegment: z.number().nullish(),
				name: z.string().nullish(),
				owner: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
		{},
	),
	'segments.getDailyCounts': define(
		'GET',
		'/prod/segment/{id}/results',
		{ id: z.string().min(1), startDate: z.iso.date(), endDate: z.iso.date() },
		z.record(z.string(), z.number()),
		{ query: ['startDate', 'endDate'] },
	),
	'segments.listShares': define(
		'GET',
		'/prod/segment/{id}/shared',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				idSite: z.number().nullish(),
				idsegment: z.number().nullish(),
				shared_id: z.string().nullish(),
			}),
		),
		{},
	),
	'segments.share': define(
		'POST',
		'/prod/segment/{id}/shared',
		{
			id: z.string().min(1),
			body: z.strictObject({ sites: z.array(z.int()) }),
		},
		z.array(
			z.looseObject({
				idSite: z.number().nullish(),
				idsegment: z.number().nullish(),
				shared_id: z.string().nullish(),
			}),
		),
		{ body: 'body' },
	),
	'subscribers.list': define(
		'GET',
		'/prod/subscribers/{id}',
		{
			id: z.int(),
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
			include: z
				.enum([
					'attributes',
					'notifications',
					'attributes,notifications',
					'notifications,attributes',
				])
				.optional(),
			segmentId: z.int().optional(),
			subscriberId: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			skip: z.number().nullish(),
			limit: z.number().nullish(),
			segmentId: z.unknown().nullish(),
			filter: z.unknown().nullish(),
			subscribers: z
				.array(
					z.looseObject({
						alias: z.looseObject({ user: z.unknown().nullish() }).nullish(),
						attributes: z
							.looseObject({ subscription_url: z.unknown().nullish() })
							.nullish(),
						browserLang: z.string().nullish(),
						browserName: z.string().nullish(),
						city: z.string().nullish(),
						country: z.string().nullish(),
						createdAt: z.string().nullish(),
						deviceType: z.string().nullish(),
						idSite: z.string().nullish(),
						notifications: z.array(z.unknown()).nullish(),
						operatingSystemCode: z.string().nullish(),
						postal: z.string().nullish(),
						region: z.string().nullish(),
						subscriberId: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['limit', 'skip', 'include', 'segmentId', 'subscriberId'] },
	),
	'subscribers.track': define(
		'POST',
		'/prod/subscriber',
		{
			body: z
				.strictObject({
					idSite: z.string(),
					subscriber_uid: z.string().optional(),
					user: z.string().optional(),
					email: z.string().optional(),
					attributes: z
						.union([
							z.string(),
							z.record(
								z.string(),
								z.union([z.string(), z.number(), z.boolean()]),
							),
						])
						.optional(),
					event: z
						.strictObject({
							category: z.union([z.string(), z.int()]),
							action: z.union([z.string(), z.int()]),
							label: z.union([z.string(), z.int()]).optional(),
							value: z.int().optional(),
							variables: z
								.record(z.string(), z.union([z.string(), z.int()]))
								.optional(),
						})
						.optional(),
				})
				.refine(
					(body) =>
						Boolean(body.subscriber_uid || body.user || body.email) &&
						Boolean(body.event || body.attributes),
					{
						message:
							'Choose a subscriber or tracked alias and include an event or attributes.',
					},
				),
		},
		z.looseObject({ result: z.string().nullish() }),
		{ body: 'body' },
	),
	'websites.create': define(
		'POST',
		'/prod/sites/',
		{
			body: z.strictObject({
				url: z.url({ protocol: /^https?$/ }),
				name: z.string(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'websites.list': define(
		'GET',
		'/prod/sites/',
		{
			limit: z.string().min(1).optional(),
			skip: z.string().min(1).optional(),
			load: z.string().optional(),
		},
		z.array(
			z.union([
				z.looseObject({
					active: z.number().nullish(),
					auto_prompt: z.number().nullish(),
					createdAt: z.string().nullish(),
					icon: z.string().nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					promptId: z.number().nullish(),
					uid: z.string().nullish(),
					url: z.string().nullish(),
					webPushID: z.string().nullish(),
				}),
				z.looseObject({
					active: z.number().nullish(),
					auto_prompt: z.number().nullish(),
					createdAt: z.string().nullish(),
					icon: z.string().nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					promptId: z.number().nullish(),
					uid: z.string().nullish(),
					url: z.string().nullish(),
					webPushID: z.unknown().nullish(),
				}),
				z.looseObject({
					active: z.number().nullish(),
					auto_prompt: z.number().nullish(),
					createdAt: z.string().nullish(),
					icon: z.string().nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					promptId: z.unknown().nullish(),
					uid: z.string().nullish(),
					url: z.string().nullish(),
					webPushID: z.string().nullish(),
				}),
			]),
		),
		{ query: ['limit', 'skip', 'load'] },
	),
	'websites.get': define(
		'GET',
		'/prod/site/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			id: z.number().nullish(),
			uid: z.string().nullish(),
			url: z.string().nullish(),
			name: z.string().nullish(),
			icon: z.string().nullish(),
			promptId: z.number().nullish(),
			webPushID: z.string().nullish(),
			auto_prompt: z.number().nullish(),
			createdAt: z.string().nullish(),
			active: z.number().nullish(),
		}),
		{},
	),
	'websites.update': define(
		'PUT',
		'/prod/site/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({ name: z.string(), icon: z.string().optional() }),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'websites.delete': define(
		'DELETE',
		'/prod/site/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.string().nullish(),
		}),
		{},
	),
	'websitePermissions.list': define(
		'GET',
		'/prod/site/{idSite}/permitted',
		{ idSite: z.string().min(1) },
		z.array(
			z.union([
				z.looseObject({
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					owner: z.boolean().nullish(),
					uid: z.string().nullish(),
				}),
				z.looseObject({
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					uid: z.string().nullish(),
				}),
			]),
		),
		{},
	),
	'websitePermissions.grant': define(
		'POST',
		'/prod/site/{idSite}/permitted',
		{ idSite: z.string().min(1), body: z.strictObject({ email: z.email() }) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
			id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'websitePermissions.revoke': define(
		'DELETE',
		'/prod/site/{idSite}/permitted',
		{ idSite: z.string().min(1), body: z.strictObject({ uid: z.string() }) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'websiteSettings.get': define(
		'GET',
		'/prod/site/{id}/settings',
		{ id: z.string().min(1) },
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{},
	),
	'websiteSettings.update': define(
		'POST',
		'/prod/site/{id}/settings',
		{
			id: z.string().min(1),
			body: z.strictObject({
				collect_ip: z.int(),
				collect_ip_as_attribute: z.int(),
				collect_suburl: z.int(),
				collect_ua_as_attribute: z.int(),
				track_clicks_as_events: z.int(),
				track_subscribe_as_event: z.int(),
				retention_length: z.int(),
				frequency_cap: z.int(),
			}),
		},
		z.looseObject({
			result: z.string().nullish(),
			message: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'websiteCode.get': define(
		'GET',
		'/prod/site/code/{id}',
		{ id: z.string().min(1) },
		z.looseObject({
			url: z.string().nullish(),
			value: z.string().nullish(),
			idSite: z.number().nullish(),
			uid: z.string().nullish(),
		}),
		{},
	),
	'websiteKeys.list': define(
		'GET',
		'/prod/site/{id}/keys',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				active: z.number().nullish(),
				created_at: z.string().nullish(),
				id: z.number().nullish(),
				id_site: z.number().nullish(),
				is_primary: z.number().nullish(),
				pub: z.string().nullish(),
				type: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		),
		{},
	),
	'websiteVariables.list': define(
		'GET',
		'/prod/site/variables/{id}',
		{ id: z.string().min(1) },
		z.array(
			z.looseObject({
				created_at: z.string().nullish(),
				id: z.number().nullish(),
				id_site: z.number().nullish(),
				name: z.string().nullish(),
				snippet: z.string().nullish(),
				updated_at: z.string().nullish(),
				value: z.string().nullish(),
			}),
		),
		{},
	),
	'websiteVariables.upsert': define(
		'POST',
		'/prod/site/variables/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({ name: z.string(), value: z.string() }),
		},
		z.boolean(),
		{ body: 'body' },
	),
	'websiteVariables.delete': define(
		'DELETE',
		'/prod/site/variables/{id}',
		{ id: z.string().min(1), body: z.strictObject({ name: z.string() }) },
		z.boolean(),
		{ body: 'body' },
	),
} as const;
export const endpoints = {
	analytics: {
		getBySite: operations['analytics.getBySite'].endpoint,
		getAll: operations['analytics.getAll'].endpoint,
	},
	notificationLogs: {
		list: operations['notificationLogs.list'].endpoint,
	},
	attributeLogs: {
		list: operations['attributeLogs.list'].endpoint,
	},
	pageviewLogs: {
		list: operations['pageviewLogs.list'].endpoint,
	},
	eventLogs: {
		list: operations['eventLogs.list'].endpoint,
	},
	aliasLogs: {
		list: operations['aliasLogs.list'].endpoint,
	},
	pixels: {
		create: operations['pixels.create'].endpoint,
		list: operations['pixels.list'].endpoint,
		get: operations['pixels.get'].endpoint,
		update: operations['pixels.update'].endpoint,
		delete: operations['pixels.delete'].endpoint,
	},
	prompts: {
		create: operations['prompts.create'].endpoint,
		get: operations['prompts.get'].endpoint,
		update: operations['prompts.update'].endpoint,
		delete: operations['prompts.delete'].endpoint,
		list: operations['prompts.list'].endpoint,
	},
	promptConditions: {
		create: operations['promptConditions.create'].endpoint,
		get: operations['promptConditions.get'].endpoint,
		update: operations['promptConditions.update'].endpoint,
		delete: operations['promptConditions.delete'].endpoint,
		list: operations['promptConditions.list'].endpoint,
		getDefault: operations['promptConditions.getDefault'].endpoint,
	},
	users: {
		getCurrent: operations['users.getCurrent'].endpoint,
		updateCurrent: operations['users.updateCurrent'].endpoint,
	},
	notifications: {
		send: operations['notifications.send'].endpoint,
	},
	manualCampaigns: {
		create: operations['manualCampaigns.create'].endpoint,
		get: operations['manualCampaigns.get'].endpoint,
		update: operations['manualCampaigns.update'].endpoint,
		delete: operations['manualCampaigns.delete'].endpoint,
		list: operations['manualCampaigns.list'].endpoint,
		listClicks: operations['manualCampaigns.listClicks'].endpoint,
		getDailyResults: operations['manualCampaigns.getDailyResults'].endpoint,
		listShares: operations['manualCampaigns.listShares'].endpoint,
		share: operations['manualCampaigns.share'].endpoint,
	},
	triggeredCampaigns: {
		create: operations['triggeredCampaigns.create'].endpoint,
		get: operations['triggeredCampaigns.get'].endpoint,
		update: operations['triggeredCampaigns.update'].endpoint,
		delete: operations['triggeredCampaigns.delete'].endpoint,
		list: operations['triggeredCampaigns.list'].endpoint,
		getDailyResults: operations['triggeredCampaigns.getDailyResults'].endpoint,
		listShares: operations['triggeredCampaigns.listShares'].endpoint,
		share: operations['triggeredCampaigns.share'].endpoint,
	},
	rssCampaigns: {
		create: operations['rssCampaigns.create'].endpoint,
		get: operations['rssCampaigns.get'].endpoint,
		update: operations['rssCampaigns.update'].endpoint,
		delete: operations['rssCampaigns.delete'].endpoint,
		list: operations['rssCampaigns.list'].endpoint,
		getDailyResults: operations['rssCampaigns.getDailyResults'].endpoint,
		listShares: operations['rssCampaigns.listShares'].endpoint,
		share: operations['rssCampaigns.share'].endpoint,
	},
	welcomeCampaigns: {
		get: operations['welcomeCampaigns.get'].endpoint,
		upsert: operations['welcomeCampaigns.upsert'].endpoint,
		getDailyResults: operations['welcomeCampaigns.getDailyResults'].endpoint,
	},
	apiCampaigns: {
		list: operations['apiCampaigns.list'].endpoint,
		getDailyResults: operations['apiCampaigns.getDailyResults'].endpoint,
	},
	segments: {
		create: operations['segments.create'].endpoint,
		get: operations['segments.get'].endpoint,
		update: operations['segments.update'].endpoint,
		delete: operations['segments.delete'].endpoint,
		list: operations['segments.list'].endpoint,
		getDailyCounts: operations['segments.getDailyCounts'].endpoint,
		listShares: operations['segments.listShares'].endpoint,
		share: operations['segments.share'].endpoint,
	},
	subscribers: {
		list: operations['subscribers.list'].endpoint,
		track: operations['subscribers.track'].endpoint,
	},
	websites: {
		create: operations['websites.create'].endpoint,
		list: operations['websites.list'].endpoint,
		get: operations['websites.get'].endpoint,
		update: operations['websites.update'].endpoint,
		delete: operations['websites.delete'].endpoint,
	},
	websitePermissions: {
		list: operations['websitePermissions.list'].endpoint,
		grant: operations['websitePermissions.grant'].endpoint,
		revoke: operations['websitePermissions.revoke'].endpoint,
	},
	websiteSettings: {
		get: operations['websiteSettings.get'].endpoint,
		update: operations['websiteSettings.update'].endpoint,
	},
	websiteCode: {
		get: operations['websiteCode.get'].endpoint,
	},
	websiteKeys: {
		list: operations['websiteKeys.list'].endpoint,
	},
	websiteVariables: {
		list: operations['websiteVariables.list'].endpoint,
		upsert: operations['websiteVariables.upsert'].endpoint,
		delete: operations['websiteVariables.delete'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'analytics.getBySite': {
		input: operations['analytics.getBySite'].input,
		output: operations['analytics.getBySite'].output,
	},
	'analytics.getAll': {
		input: operations['analytics.getAll'].input,
		output: operations['analytics.getAll'].output,
	},
	'notificationLogs.list': {
		input: operations['notificationLogs.list'].input,
		output: operations['notificationLogs.list'].output,
	},
	'attributeLogs.list': {
		input: operations['attributeLogs.list'].input,
		output: operations['attributeLogs.list'].output,
	},
	'pageviewLogs.list': {
		input: operations['pageviewLogs.list'].input,
		output: operations['pageviewLogs.list'].output,
	},
	'eventLogs.list': {
		input: operations['eventLogs.list'].input,
		output: operations['eventLogs.list'].output,
	},
	'aliasLogs.list': {
		input: operations['aliasLogs.list'].input,
		output: operations['aliasLogs.list'].output,
	},
	'pixels.create': {
		input: operations['pixels.create'].input,
		output: operations['pixels.create'].output,
	},
	'pixels.list': {
		input: operations['pixels.list'].input,
		output: operations['pixels.list'].output,
	},
	'pixels.get': {
		input: operations['pixels.get'].input,
		output: operations['pixels.get'].output,
	},
	'pixels.update': {
		input: operations['pixels.update'].input,
		output: operations['pixels.update'].output,
	},
	'pixels.delete': {
		input: operations['pixels.delete'].input,
		output: operations['pixels.delete'].output,
	},
	'prompts.create': {
		input: operations['prompts.create'].input,
		output: operations['prompts.create'].output,
	},
	'prompts.get': {
		input: operations['prompts.get'].input,
		output: operations['prompts.get'].output,
	},
	'prompts.update': {
		input: operations['prompts.update'].input,
		output: operations['prompts.update'].output,
	},
	'prompts.delete': {
		input: operations['prompts.delete'].input,
		output: operations['prompts.delete'].output,
	},
	'prompts.list': {
		input: operations['prompts.list'].input,
		output: operations['prompts.list'].output,
	},
	'promptConditions.create': {
		input: operations['promptConditions.create'].input,
		output: operations['promptConditions.create'].output,
	},
	'promptConditions.get': {
		input: operations['promptConditions.get'].input,
		output: operations['promptConditions.get'].output,
	},
	'promptConditions.update': {
		input: operations['promptConditions.update'].input,
		output: operations['promptConditions.update'].output,
	},
	'promptConditions.delete': {
		input: operations['promptConditions.delete'].input,
		output: operations['promptConditions.delete'].output,
	},
	'promptConditions.list': {
		input: operations['promptConditions.list'].input,
		output: operations['promptConditions.list'].output,
	},
	'promptConditions.getDefault': {
		input: operations['promptConditions.getDefault'].input,
		output: operations['promptConditions.getDefault'].output,
	},
	'users.getCurrent': {
		input: operations['users.getCurrent'].input,
		output: operations['users.getCurrent'].output,
	},
	'users.updateCurrent': {
		input: operations['users.updateCurrent'].input,
		output: operations['users.updateCurrent'].output,
	},
	'notifications.send': {
		input: operations['notifications.send'].input,
		output: operations['notifications.send'].output,
	},
	'manualCampaigns.create': {
		input: operations['manualCampaigns.create'].input,
		output: operations['manualCampaigns.create'].output,
	},
	'manualCampaigns.get': {
		input: operations['manualCampaigns.get'].input,
		output: operations['manualCampaigns.get'].output,
	},
	'manualCampaigns.update': {
		input: operations['manualCampaigns.update'].input,
		output: operations['manualCampaigns.update'].output,
	},
	'manualCampaigns.delete': {
		input: operations['manualCampaigns.delete'].input,
		output: operations['manualCampaigns.delete'].output,
	},
	'manualCampaigns.list': {
		input: operations['manualCampaigns.list'].input,
		output: operations['manualCampaigns.list'].output,
	},
	'manualCampaigns.listClicks': {
		input: operations['manualCampaigns.listClicks'].input,
		output: operations['manualCampaigns.listClicks'].output,
	},
	'manualCampaigns.getDailyResults': {
		input: operations['manualCampaigns.getDailyResults'].input,
		output: operations['manualCampaigns.getDailyResults'].output,
	},
	'manualCampaigns.listShares': {
		input: operations['manualCampaigns.listShares'].input,
		output: operations['manualCampaigns.listShares'].output,
	},
	'manualCampaigns.share': {
		input: operations['manualCampaigns.share'].input,
		output: operations['manualCampaigns.share'].output,
	},
	'triggeredCampaigns.create': {
		input: operations['triggeredCampaigns.create'].input,
		output: operations['triggeredCampaigns.create'].output,
	},
	'triggeredCampaigns.get': {
		input: operations['triggeredCampaigns.get'].input,
		output: operations['triggeredCampaigns.get'].output,
	},
	'triggeredCampaigns.update': {
		input: operations['triggeredCampaigns.update'].input,
		output: operations['triggeredCampaigns.update'].output,
	},
	'triggeredCampaigns.delete': {
		input: operations['triggeredCampaigns.delete'].input,
		output: operations['triggeredCampaigns.delete'].output,
	},
	'triggeredCampaigns.list': {
		input: operations['triggeredCampaigns.list'].input,
		output: operations['triggeredCampaigns.list'].output,
	},
	'triggeredCampaigns.getDailyResults': {
		input: operations['triggeredCampaigns.getDailyResults'].input,
		output: operations['triggeredCampaigns.getDailyResults'].output,
	},
	'triggeredCampaigns.listShares': {
		input: operations['triggeredCampaigns.listShares'].input,
		output: operations['triggeredCampaigns.listShares'].output,
	},
	'triggeredCampaigns.share': {
		input: operations['triggeredCampaigns.share'].input,
		output: operations['triggeredCampaigns.share'].output,
	},
	'rssCampaigns.create': {
		input: operations['rssCampaigns.create'].input,
		output: operations['rssCampaigns.create'].output,
	},
	'rssCampaigns.get': {
		input: operations['rssCampaigns.get'].input,
		output: operations['rssCampaigns.get'].output,
	},
	'rssCampaigns.update': {
		input: operations['rssCampaigns.update'].input,
		output: operations['rssCampaigns.update'].output,
	},
	'rssCampaigns.delete': {
		input: operations['rssCampaigns.delete'].input,
		output: operations['rssCampaigns.delete'].output,
	},
	'rssCampaigns.list': {
		input: operations['rssCampaigns.list'].input,
		output: operations['rssCampaigns.list'].output,
	},
	'rssCampaigns.getDailyResults': {
		input: operations['rssCampaigns.getDailyResults'].input,
		output: operations['rssCampaigns.getDailyResults'].output,
	},
	'rssCampaigns.listShares': {
		input: operations['rssCampaigns.listShares'].input,
		output: operations['rssCampaigns.listShares'].output,
	},
	'rssCampaigns.share': {
		input: operations['rssCampaigns.share'].input,
		output: operations['rssCampaigns.share'].output,
	},
	'welcomeCampaigns.get': {
		input: operations['welcomeCampaigns.get'].input,
		output: operations['welcomeCampaigns.get'].output,
	},
	'welcomeCampaigns.upsert': {
		input: operations['welcomeCampaigns.upsert'].input,
		output: operations['welcomeCampaigns.upsert'].output,
	},
	'welcomeCampaigns.getDailyResults': {
		input: operations['welcomeCampaigns.getDailyResults'].input,
		output: operations['welcomeCampaigns.getDailyResults'].output,
	},
	'apiCampaigns.list': {
		input: operations['apiCampaigns.list'].input,
		output: operations['apiCampaigns.list'].output,
	},
	'apiCampaigns.getDailyResults': {
		input: operations['apiCampaigns.getDailyResults'].input,
		output: operations['apiCampaigns.getDailyResults'].output,
	},
	'segments.create': {
		input: operations['segments.create'].input,
		output: operations['segments.create'].output,
	},
	'segments.get': {
		input: operations['segments.get'].input,
		output: operations['segments.get'].output,
	},
	'segments.update': {
		input: operations['segments.update'].input,
		output: operations['segments.update'].output,
	},
	'segments.delete': {
		input: operations['segments.delete'].input,
		output: operations['segments.delete'].output,
	},
	'segments.list': {
		input: operations['segments.list'].input,
		output: operations['segments.list'].output,
	},
	'segments.getDailyCounts': {
		input: operations['segments.getDailyCounts'].input,
		output: operations['segments.getDailyCounts'].output,
	},
	'segments.listShares': {
		input: operations['segments.listShares'].input,
		output: operations['segments.listShares'].output,
	},
	'segments.share': {
		input: operations['segments.share'].input,
		output: operations['segments.share'].output,
	},
	'subscribers.list': {
		input: operations['subscribers.list'].input,
		output: operations['subscribers.list'].output,
	},
	'subscribers.track': {
		input: operations['subscribers.track'].input,
		output: operations['subscribers.track'].output,
	},
	'websites.create': {
		input: operations['websites.create'].input,
		output: operations['websites.create'].output,
	},
	'websites.list': {
		input: operations['websites.list'].input,
		output: operations['websites.list'].output,
	},
	'websites.get': {
		input: operations['websites.get'].input,
		output: operations['websites.get'].output,
	},
	'websites.update': {
		input: operations['websites.update'].input,
		output: operations['websites.update'].output,
	},
	'websites.delete': {
		input: operations['websites.delete'].input,
		output: operations['websites.delete'].output,
	},
	'websitePermissions.list': {
		input: operations['websitePermissions.list'].input,
		output: operations['websitePermissions.list'].output,
	},
	'websitePermissions.grant': {
		input: operations['websitePermissions.grant'].input,
		output: operations['websitePermissions.grant'].output,
	},
	'websitePermissions.revoke': {
		input: operations['websitePermissions.revoke'].input,
		output: operations['websitePermissions.revoke'].output,
	},
	'websiteSettings.get': {
		input: operations['websiteSettings.get'].input,
		output: operations['websiteSettings.get'].output,
	},
	'websiteSettings.update': {
		input: operations['websiteSettings.update'].input,
		output: operations['websiteSettings.update'].output,
	},
	'websiteCode.get': {
		input: operations['websiteCode.get'].input,
		output: operations['websiteCode.get'].output,
	},
	'websiteKeys.list': {
		input: operations['websiteKeys.list'].input,
		output: operations['websiteKeys.list'].output,
	},
	'websiteVariables.list': {
		input: operations['websiteVariables.list'].input,
		output: operations['websiteVariables.list'].output,
	},
	'websiteVariables.upsert': {
		input: operations['websiteVariables.upsert'].input,
		output: operations['websiteVariables.upsert'].output,
	},
	'websiteVariables.delete': {
		input: operations['websiteVariables.delete'].input,
		output: operations['websiteVariables.delete'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'analytics.getBySite': {
		riskLevel: 'read',
		description: 'Shows a report of specific metrics over time.',
	},
	'analytics.getAll': {
		riskLevel: 'read',
		description: 'Shows a report of specific metrics over time.',
	},
	'notificationLogs.list': {
		riskLevel: 'read',
		description:
			'Fetches the most recent notification logs for a site. Note: this is a sample of notification logs; this will not return a comprehensive log of all notifications to all subscribers. Only recent notifications are retained, and on high volume sites that window can be short.',
	},
	'attributeLogs.list': {
		riskLevel: 'read',
		description: 'Fetches Attributes Logs.',
	},
	'pageviewLogs.list': {
		riskLevel: 'read',
		description: 'Fetches Pageview Logs.',
	},
	'eventLogs.list': {
		riskLevel: 'read',
		description: 'Fetches the Event Log.',
	},
	'aliasLogs.list': {
		riskLevel: 'read',
		description: 'Fetches the Alias Log.',
	},
	'pixels.create': {
		riskLevel: 'write',
		description: 'Creates a cross domain tracking pixel.',
	},
	'pixels.list': {
		riskLevel: 'read',
		description: 'Fetches the cross domain tracking pixels for a website.',
	},
	'pixels.get': {
		riskLevel: 'read',
		description: 'Fetches a cross domain tracking pixel by ID.',
	},
	'pixels.update': {
		riskLevel: 'write',
		description: 'Updates a cross domain tracking pixel by ID.',
	},
	'pixels.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a cross domain tracking pixel by ID.',
	},
	'prompts.create': {
		riskLevel: 'write',
		description: 'Create a named browser opt-in prompt for a website.',
	},
	'prompts.get': {
		riskLevel: 'read',
		description: 'Fetches an opt-in prompt by ID.',
	},
	'prompts.update': {
		riskLevel: 'write',
		description: 'Updates an opt-in prompt.',
	},
	'prompts.delete': {
		riskLevel: 'destructive',
		description: 'Deletes an opt-in prompt.',
	},
	'prompts.list': {
		riskLevel: 'read',
		description: 'Fetches all opt-in prompts for a website.',
	},
	'promptConditions.create': {
		riskLevel: 'destructive',
		description:
			'Creates opt-in prompt condition Note: If autoPrompt is set to true, seconds_delay, scroll_delay, and pages_delay should be set to NULL. If autoPrompt is set to false, provide a value for only one of the delay options, setting the other two to NULL (e.g. seconds_delay = 5, scroll_delay = NULL, pages_delay = NULL) If values are set for multiple delay options, they will be evaluated in the following order: autoPrompt, scroll_delay, seconds_delay, pages_delay.',
	},
	'promptConditions.get': {
		riskLevel: 'read',
		description: 'Fetches opt-in prompt condition by ID.',
	},
	'promptConditions.update': {
		riskLevel: 'destructive',
		description:
			'Updates opt-in prompt condition by ID Note: If autoPrompt is set to true, seconds_delay, scroll_delay, and pages_delay should be set to NULL. If autoPrompt is set to false, provide a value for only one of the delay options, setting the other two to NULL (e.g. seconds_delay = 5, scroll_delay = NULL, pages_delay = NULL) If values are set for multiple delay options, they will be evaluated in the following order: autoPrompt, scroll_delay, seconds_delay, pages_delay. When updating the default prompt condition, priority should be set to 0 and page should be set to *.',
	},
	'promptConditions.delete': {
		riskLevel: 'destructive',
		description: 'Deletes opt-in prompt condition by ID.',
	},
	'promptConditions.list': {
		riskLevel: 'read',
		description: 'Fetches all opt-in prompt conditions for a website.',
	},
	'promptConditions.getDefault': {
		riskLevel: 'read',
		description: 'Fetches the default opt-in prompt conditions for a website.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Read the authenticated Aimtell profile and its account settings.',
	},
	'users.updateCurrent': {
		riskLevel: 'write',
		description: 'Update the authenticated profile name or time zone.',
	},
	'notifications.send': {
		riskLevel: 'destructive',
		description:
			'Queue a web push to a specific segment, subscriber list or tracked alias. A successful response returns the queued request ID.',
	},
	'manualCampaigns.create': {
		riskLevel: 'destructive',
		description:
			'Create a draft or schedule a manual push campaign. A scheduled campaign sends to the chosen audience.',
	},
	'manualCampaigns.get': {
		riskLevel: 'read',
		description: 'Fetches a specific MANUAL Campaign.',
	},
	'manualCampaigns.update': {
		riskLevel: 'destructive',
		description:
			'Update or schedule a manual push campaign. For A/B campaigns include version_b when updating settings shared between variants.',
	},
	'manualCampaigns.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific Campaign.',
	},
	'manualCampaigns.list': {
		riskLevel: 'read',
		description: 'Enables you to fetch all MANUAL campaigns.',
	},
	'manualCampaigns.listClicks': {
		riskLevel: 'read',
		description:
			'Enables you to fetch all clicks from a MANUAL campaign, broken down on a subscriber level.',
	},
	'manualCampaigns.getDailyResults': {
		riskLevel: 'read',
		description:
			'Fetches Manual Campaign Results (by Day) Revenue for Monetized Campaigns is Included in Results.',
	},
	'manualCampaigns.listShares': {
		riskLevel: 'read',
		description:
			'Returns every site the manual campaign is shared with, along with the copied campaign ID on each site. Returns an empty array if the campaign is not shared.',
	},
	'manualCampaigns.share': {
		riskLevel: 'destructive',
		description:
			'Shares this manual campaign with one or more additional sites. The campaign must target exactly one segment, and that segment must already be shared with every site listed here (see Share Segment). Edits to this campaign automatically propagate to the shared copies. To stop sharing with a site, delete the copied campaign on that site.',
	},
	'triggeredCampaigns.create': {
		riskLevel: 'write',
		description:
			'Create the draft record for a push notification triggered by a subscriber event.',
	},
	'triggeredCampaigns.get': {
		riskLevel: 'read',
		description: 'Fetches Event Triggered Campaign.',
	},
	'triggeredCampaigns.update': {
		riskLevel: 'destructive',
		description: 'Update an Event Triggered Campaign.',
	},
	'triggeredCampaigns.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific Event Triggered Campaign.',
	},
	'triggeredCampaigns.list': {
		riskLevel: 'read',
		description: 'Fetches All Event Triggered Campaigns.',
	},
	'triggeredCampaigns.getDailyResults': {
		riskLevel: 'read',
		description:
			'Fetches Event Campaign Results (by Day) Revenue for Monetized Campaigns is Included in Results.',
	},
	'triggeredCampaigns.listShares': {
		riskLevel: 'read',
		description:
			'Returns every site the triggered campaign is shared with, along with the copied campaign ID on each site. Returns an empty array if the campaign is not shared.',
	},
	'triggeredCampaigns.share': {
		riskLevel: 'destructive',
		description:
			'Shares this triggered campaign with one or more additional sites. The campaign must target exactly one segment, and that segment must already be shared with every site listed here (see Share Segment). Edits to this campaign automatically propagate to the shared copies. To stop sharing with a site, delete the copied campaign on that site.',
	},
	'rssCampaigns.create': {
		riskLevel: 'write',
		description: 'Create a named RSS notification draft for a website.',
	},
	'rssCampaigns.get': {
		riskLevel: 'read',
		description: 'Fetches a Specific RSS Campaign.',
	},
	'rssCampaigns.update': {
		riskLevel: 'destructive',
		description: 'Update a RSS Campaign.',
	},
	'rssCampaigns.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific RSS Campaign.',
	},
	'rssCampaigns.list': {
		riskLevel: 'read',
		description: 'Fetches All RSS Campaigns.',
	},
	'rssCampaigns.getDailyResults': {
		riskLevel: 'read',
		description: 'Fetches RSS Campaign Results (by Day).',
	},
	'rssCampaigns.listShares': {
		riskLevel: 'read',
		description:
			'Returns every site the RSS campaign is shared with, along with the copied campaign ID on each site. Returns an empty array if the campaign is not shared.',
	},
	'rssCampaigns.share': {
		riskLevel: 'destructive',
		description:
			'Shares this RSS campaign with one or more additional sites. The campaign must target exactly one segment, and that segment must already be shared with every site listed here (see Share Segment). Edits to this campaign automatically propagate to the shared copies. To stop sharing with a site, delete the copied campaign on that site.',
	},
	'welcomeCampaigns.get': {
		riskLevel: 'read',
		description: 'Fetches the Welcome Campaign for a specific website.',
	},
	'welcomeCampaigns.upsert': {
		riskLevel: 'destructive',
		description: 'Update a Welcome Campaign for a Specific Website.',
	},
	'welcomeCampaigns.getDailyResults': {
		riskLevel: 'read',
		description: 'Fetches Welcome Campaign Results (by Day).',
	},
	'apiCampaigns.list': {
		riskLevel: 'read',
		description:
			'Fetches the most recent API push campaigns for a site, newest first. A campaign is listed once Send Push Notification has processed it successfully. Requests that fail during processing are not listed. Up to the most recent 120,000 campaigns per site are retained.',
	},
	'apiCampaigns.getDailyResults': {
		riskLevel: 'read',
		description: 'Fetches API Campaign Results (by Day).',
	},
	'segments.create': {
		riskLevel: 'write',
		description: 'Create a NEW Segment.',
	},
	'segments.get': {
		riskLevel: 'read',
		description: 'Fetches a specific Segment.',
	},
	'segments.update': {
		riskLevel: 'write',
		description: 'Update a Specific Segment.',
	},
	'segments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific Segment.',
	},
	'segments.list': {
		riskLevel: 'read',
		description: 'Fetches all Segments for account.',
	},
	'segments.getDailyCounts': {
		riskLevel: 'read',
		description: 'Fetches a specific Segment.',
	},
	'segments.listShares': {
		riskLevel: 'read',
		description:
			'Returns every site this segment is shared with. Returns an empty array if the segment is not shared.',
	},
	'segments.share': {
		riskLevel: 'destructive',
		description:
			'Shares this segment with one or more additional sites, creating a matching segment on each. Sharing a segment is a prerequisite for sharing any campaign that targets it. Segments using the following conditions cannot be shared: Exists In Segment, Does Not Exist In Segment, Manual Campaign Clicked, Triggered Campaign Clicked, RSS Campaign Clicked. Returns the full shared group, including sites shared previously.',
	},
	'subscribers.list': {
		riskLevel: 'read',
		description:
			'Fetches subscribers for a given site. Optionally filter by segment or a specific subscriber.',
	},
	'subscribers.track': {
		riskLevel: 'destructive',
		description:
			'Record a custom event, attributes, or both for a subscriber matched by ID or a tracked alias. A custom event can trigger notifications.',
	},
	'websites.create': {
		riskLevel: 'write',
		description: 'Add a Website to Account.',
	},
	'websites.list': {
		riskLevel: 'read',
		description: 'Grabs all active websites for account.',
	},
	'websites.get': {
		riskLevel: 'read',
		description: 'Returns information about a website.',
	},
	'websites.update': {
		riskLevel: 'write',
		description: "Update a Website's Name or Icon.",
	},
	'websites.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific Website.',
	},
	'websitePermissions.list': {
		riskLevel: 'read',
		description: 'Returns a list of users that have access to a site.',
	},
	'websitePermissions.grant': {
		riskLevel: 'destructive',
		description:
			'Grants access to a site to a registered user by email address.',
	},
	'websitePermissions.revoke': {
		riskLevel: 'destructive',
		description: 'Removes access to a site to a registered user by uid.',
	},
	'websiteSettings.get': {
		riskLevel: 'read',
		description: "Get a Website's Tracking Settings.",
	},
	'websiteSettings.update': {
		riskLevel: 'destructive',
		description:
			'Set the website tracking, collection, retention and notification frequency settings.',
	},
	'websiteCode.get': {
		riskLevel: 'read',
		description: 'Returns Aimtell push & website tracking code.',
	},
	'websiteKeys.list': {
		riskLevel: 'read',
		description:
			'List the configuration and activation status of website keys. Private key material is omitted.',
	},
	'websiteVariables.list': {
		riskLevel: 'read',
		description: "Gets a Website's Custom Variables.",
	},
	'websiteVariables.upsert': {
		riskLevel: 'destructive',
		description: 'Creates or Updates a Custom Variable for a Website.',
	},
	'websiteVariables.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a Custom Variable for a Website by Name.',
	},
} as const;
