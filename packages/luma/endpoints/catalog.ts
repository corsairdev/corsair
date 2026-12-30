// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const contactSelector = z
	.strictObject({
		contact_id: z.string().min(1).optional(),
		email: z.email().optional(),
	})
	.refine((value) => Boolean(value.contact_id || value.email), {
		message: 'Supply a contact ID or email.',
	});

const operations = {
	'events.get': define(
		'GET',
		'/v1/events/get',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_id: z.string(),
		},
		z.union([
			z.looseObject({
				platform: z.string().nullish(),
				meeting_url: z.string().nullish(),
				id: z.string().nullish(),
				user_id: z.string().nullable().nullish(),
				calendar_id: z.string().nullish(),
				start_at: z.string().nullish(),
				duration_interval: z.string().nullish(),
				end_at: z.string().nullish(),
				created_at: z.string().nullish(),
				timezone: z.string().nullish(),
				name: z.string().nullish(),
				cover_url: z.string().nullish(),
				url: z.string().nullish(),
				visibility: z.string().nullish(),
				location_type: z.string().nullish(),
				location_visibility: z.string().nullish(),
				waitlist_status: z.string().nullish(),
				registration_open: z.boolean().nullish(),
				require_approval: z.boolean().nullish(),
				spots_remaining: z.number().nullable().nullish(),
				display_price: z
					.union([
						z.looseObject({
							amount: z.number().nullish(),
							currency: z.string().nullish(),
							is_flexible: z.boolean().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				access: z.string().nullish(),
				geo_address_json: z
					.union([
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullable().nullish(),
							region: z.string().nullable().nullish(),
							country: z.string().nullable().nullish(),
							city_state: z.string().nullable().nullish(),
							full_address: z.string().nullable().nullish(),
							google_maps_place_id: z.string().nullable().nullish(),
							apple_maps_place_id: z.string().nullable().nullish(),
							description: z.string().nullable().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				coordinate: z
					.union([
						z.looseObject({
							longitude: z.number().nullish(),
							latitude: z.number().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				description: z.string().nullish(),
				description_md: z.string().nullish(),
				hosts: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullable().nullish(),
							avatar_url: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			z.looseObject({
				platform: z.string().nullish(),
				id: z.string().nullish(),
				user_id: z.string().nullable().nullish(),
				created_by_api_key_id: z.string().nullable().nullish(),
				calendar_id: z.string().nullish(),
				start_at: z.string().nullish(),
				duration_interval: z.string().nullish(),
				end_at: z.string().nullish(),
				created_at: z.string().nullish(),
				timezone: z.string().nullish(),
				name: z.string().nullish(),
				geo_address_json: z
					.union([
						z.looseObject({
							address: z.string().nullish(),
							city: z.string().nullable().nullish(),
							region: z.string().nullable().nullish(),
							country: z.string().nullable().nullish(),
							city_state: z.string().nullable().nullish(),
							full_address: z.string().nullable().nullish(),
							google_maps_place_id: z.string().nullable().nullish(),
							apple_maps_place_id: z.string().nullable().nullish(),
							description: z.string().nullable().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				coordinate: z
					.union([
						z.looseObject({
							longitude: z.number().nullish(),
							latitude: z.number().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				meeting_url: z.string().nullable().nullish(),
				location_type: z.string().nullish(),
				location_visibility: z.string().nullish(),
				cover_url: z.string().nullish(),
				registration_questions: z
					.array(
						z.union([
							z.looseObject({
								id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								required: z.unknown().nullish(),
								source: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								required: z.unknown().nullish(),
								source: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
								collect_job_title: z.unknown().nullish(),
								job_title_label: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								required: z.unknown().nullish(),
								source: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
								options: z.unknown().nullish(),
								multiple: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								required: z.unknown().nullish(),
								source: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
								multiline: z.unknown().nullish(),
							}),
							z.looseObject({
								id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								required: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
								terms: z.unknown().nullish(),
							}),
						]),
					)
					.nullish(),
				url: z.string().nullish(),
				visibility: z.string().nullish(),
				waitlist_status: z.string().nullish(),
				registration_open: z.boolean().nullish(),
				require_approval: z.boolean().nullish(),
				max_capacity: z.number().nullable().nullish(),
				can_register_for_multiple_tickets: z.boolean().nullish(),
				spots_remaining: z.number().nullable().nullish(),
				display_price: z
					.union([
						z.looseObject({
							amount: z.number().nullish(),
							currency: z.string().nullish(),
							is_flexible: z.boolean().nullish(),
						}),
						z.null(),
					])
					.nullish(),
				feedback_email: z
					.looseObject({
						enabled: z.boolean().nullish(),
						delay: z.string().nullish(),
					})
					.nullish(),
				name_requirement: z.string().nullish(),
				phone_number_requirement: z.union([z.string(), z.null()]).nullish(),
				reminders_disabled: z.boolean().nullish(),
				show_guest_list: z.boolean().nullish(),
				access: z.string().nullish(),
				description: z.string().nullish(),
				description_md: z.string().nullish(),
				confirmation_email_md: z.string().nullish(),
				pending_approval_email_md: z.string().nullish(),
				declined_email_md: z.string().nullish(),
				hosts: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							email: z.string().nullish(),
							name: z.string().nullable().nullish(),
							first_name: z.string().nullable().nullish(),
							last_name: z.string().nullable().nullish(),
							avatar_url: z.string().nullish(),
						}),
					)
					.nullish(),
				guest_counts: z
					.looseObject({
						approved: z
							.looseObject({
								guests: z.number().nullish(),
								tickets: z.number().nullish(),
							})
							.nullish(),
						pending_approval: z
							.looseObject({
								guests: z.number().nullish(),
								tickets: z.number().nullish(),
							})
							.nullish(),
						waitlist: z
							.looseObject({
								guests: z.number().nullish(),
								tickets: z.number().nullish(),
							})
							.nullish(),
						invited: z
							.looseObject({
								guests: z.number().nullish(),
								tickets: z.number().nullish(),
							})
							.nullish(),
						declined: z
							.looseObject({
								guests: z.number().nullish(),
								tickets: z.number().nullish(),
							})
							.nullish(),
						checked_in: z
							.looseObject({
								guests: z.number().nullish(),
								tickets: z.number().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				tax_config: z
					.union([
						z.looseObject({
							tax_percent: z.number().nullish(),
							tax_name: z.string().nullish(),
						}),
						z.null(),
					])
					.nullish(),
			}),
		]),
		{ query: ['event_id'] },
	),
	'calendars.get': define(
		'GET',
		'/v1/calendars/get',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			id: z.string().nullish(),
			launch_status: z.string().nullish(),
			tint_color: z.union([z.string(), z.null()]).nullish(),
			name: z.string().nullish(),
			slug: z.string().nullable().nullish(),
			avatar_url: z.string().nullable().nullish(),
			url: z.string().nullish(),
			description: z.string().nullable().nullish(),
			social_image_url: z.string().nullable().nullish(),
			cover_image_url: z.string().nullable().nullish(),
			is_personal: z.boolean().nullish(),
			location: z
				.union([
					z.looseObject({
						city: z.string().nullish(),
						region: z.string().nullable().nullish(),
						country: z.string().nullable().nullish(),
						country_code: z.string().nullable().nullish(),
						timezone: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			coordinate: z
				.union([
					z.looseObject({
						longitude: z.number().nullish(),
						latitude: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			instagram_handle: z.string().nullable().nullish(),
			twitter_handle: z.string().nullable().nullish(),
			youtube_handle: z.string().nullable().nullish(),
			tiktok_handle: z.string().nullable().nullish(),
			linkedin_handle: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			event_defaults: z
				.looseObject({
					visibility: z.string().nullish(),
					show_guest_list: z.boolean().nullish(),
					feedback_email: z
						.looseObject({ enabled: z.boolean().nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{},
	),
	'calendarEvents.list': define(
		'GET',
		'/v1/calendars/events/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			before: z.iso.datetime({ offset: true }).optional(),
			after: z.iso.datetime({ offset: true }).optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
			platforms: z.array(z.enum(['luma', 'external'])).optional(),
			sort_column: z.enum(['start_at']).optional(),
			sort_direction: z
				.enum(['asc', 'desc', 'asc nulls last', 'desc nulls last'])
				.optional(),
			status: z.enum(['approved', 'pending']).optional(),
			access: z.array(z.enum(['manage', 'view'])).optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						tags: z.array(z.unknown()).nullish(),
						submitted_by: z.unknown().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{
			query: [
				'before',
				'after',
				'pagination_cursor',
				'pagination_limit',
				'platforms',
				'sort_column',
				'sort_direction',
				'status',
				'access',
			],
		},
	),
	'guests.get': define(
		'GET',
		'/v1/events/guests/get',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_id: z.string(),
			id: z.string(),
		},
		z.looseObject({
			id: z.string().nullish(),
			user_id: z.string().nullish(),
			user_email: z.string().nullish(),
			user_name: z.string().nullable().nullish(),
			user_first_name: z.string().nullable().nullish(),
			user_last_name: z.string().nullable().nullish(),
			approval_status: z.string().nullish(),
			invited_at: z.union([z.string(), z.null()]).nullish(),
			joined_at: z.union([z.string(), z.null()]).nullish(),
			registered_at: z.union([z.string(), z.null()]).nullish(),
			registration_answers: z
				.union([
					z.array(
						z.union([
							z.looseObject({
								label: z.unknown().nullish(),
								question_id: z.unknown().nullish(),
								value: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
							}),
							z.looseObject({
								label: z.unknown().nullish(),
								question_id: z.unknown().nullish(),
								job_title_label: z.unknown().nullish(),
								value: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
							}),
							z.looseObject({
								label: z.unknown().nullish(),
								question_id: z.unknown().nullish(),
								value: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
								multiple: z.unknown().nullish(),
							}),
							z.looseObject({
								label: z.unknown().nullish(),
								question_id: z.unknown().nullish(),
								value: z.unknown().nullish(),
								question_type: z.unknown().nullish(),
								multiline: z.unknown().nullish(),
							}),
						]),
					),
					z.null(),
				])
				.nullish(),
			utm_source: z.string().nullable().nullish(),
			attribution_params: z
				.union([z.record(z.string(), z.string()), z.null()])
				.nullish(),
			event_tickets: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						amount: z.number().nullish(),
						amount_discount: z.number().nullish(),
						amount_tax: z.number().nullish(),
						currency: z.union([z.string(), z.null()]).nullish(),
						checked_in_at: z.union([z.string(), z.null()]).nullish(),
						event_ticket_type_id: z.string().nullish(),
						is_captured: z.boolean().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			event_ticket_orders: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						amount: z.number().nullish(),
						amount_discount: z.number().nullish(),
						amount_tax: z.number().nullish(),
						currency: z.union([z.string(), z.null()]).nullish(),
						coupon_info: z
							.union([
								z.looseObject({
									api_id: z.unknown().nullish(),
									percent_off: z.unknown().nullish(),
									cents_off: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									code: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						is_captured: z.boolean().nullish(),
						amount_refunded: z.number().nullish(),
					}),
				)
				.nullish(),
			is_ticket_key_invalidated: z.boolean().nullish(),
		}),
		{ query: ['event_id', 'id'] },
	),
	'guests.list': define(
		'GET',
		'/v1/events/guests/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_id: z.string(),
			approval_status: z
				.enum([
					'approved',
					'session',
					'pending_approval',
					'invited',
					'declined',
					'waitlist',
				])
				.optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
			sort_column: z
				.enum(['name', 'email', 'created_at', 'registered_at', 'checked_in_at'])
				.optional(),
			sort_direction: z
				.enum(['asc', 'desc', 'asc nulls last', 'desc nulls last'])
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						user_id: z.string().nullish(),
						user_email: z.string().nullish(),
						user_name: z.string().nullable().nullish(),
						user_first_name: z.string().nullable().nullish(),
						user_last_name: z.string().nullable().nullish(),
						approval_status: z.string().nullish(),
						invited_at: z.union([z.string(), z.null()]).nullish(),
						joined_at: z.union([z.string(), z.null()]).nullish(),
						registered_at: z.union([z.string(), z.null()]).nullish(),
						registration_answers: z
							.union([z.array(z.unknown()), z.null()])
							.nullish(),
						utm_source: z.string().nullable().nullish(),
						attribution_params: z
							.union([z.record(z.string(), z.unknown()), z.null()])
							.nullish(),
						event_tickets: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									amount: z.unknown().nullish(),
									amount_discount: z.unknown().nullish(),
									amount_tax: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									checked_in_at: z.unknown().nullish(),
									event_ticket_type_id: z.unknown().nullish(),
									is_captured: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{
			query: [
				'event_id',
				'approval_status',
				'pagination_cursor',
				'pagination_limit',
				'sort_column',
				'sort_direction',
			],
		},
	),
	'users.getSelf': define(
		'GET',
		'/v1/users/get-self',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			avatar_url: z.string().nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullable().nullish(),
			last_name: z.string().nullable().nullish(),
		}),
		{},
	),
	'apiKeys.getSelf': define(
		'GET',
		'/v1/api-keys/get-self',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullable().nullish(),
			scope: z
				.union([
					z.looseObject({
						type: z.string().nullish(),
						calendar: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								is_personal: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						type: z.string().nullish(),
						organization: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					}),
				])
				.nullish(),
			calendar: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						is_personal: z.boolean().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			acting_user: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						avatar_url: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			created_at: z.string().nullish(),
			last_used_at: z.union([z.string(), z.null()]).nullish(),
		}),
		{},
	),
	'contactTags.list': define(
		'GET',
		'/v1/calendars/contact-tags/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
		}),
		{},
	),
	'eventTags.list': define(
		'GET',
		'/v1/calendars/event-tags/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
		}),
		{},
	),
	'admins.list': define(
		'GET',
		'/v1/calendars/admins/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						avatar_url: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullable().nullish(),
						last_name: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
		}),
		{},
	),
	'entities.lookup': define(
		'GET',
		'/v1/entities/lookup',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			slug: z.string(),
		},
		z.looseObject({
			entity: z
				.union([
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							calendar: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									slug: z.unknown().nullish(),
									avatar_url: z.unknown().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							event: z
								.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									slug: z.unknown().nullish(),
									cover_url: z.unknown().nullish(),
									start_at: z.unknown().nullish(),
									end_at: z.unknown().nullish(),
								})
								.nullish(),
						}),
					]),
					z.null(),
				])
				.nullish(),
		}),
		{ query: ['slug'] },
	),
	'places.search': define(
		'GET',
		'/v1/places/search',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			query: z.string().min(1),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						place_id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						full_address: z.string().nullable().nullish(),
						coordinate: z
							.union([
								z.looseObject({
									longitude: z.unknown().nullish(),
									latitude: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['query'] },
	),
	'images.search': define(
		'GET',
		'/v1/images/search',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			query: z.string().min(1),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						image_url: z.string().nullish(),
						description: z.string().nullable().nullish(),
						tags: z.array(z.string()).nullish(),
						colors: z.union([z.array(z.unknown()), z.null()]).nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{ query: ['query', 'pagination_cursor', 'pagination_limit'] },
	),
	'calendarEvents.lookup': define(
		'GET',
		'/v1/calendars/events/lookup',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			platform: z.enum(['external', 'luma']).optional(),
			url: z.string().optional(),
			event_id: z.string().optional(),
			event_api_id: z.string().optional(),
		},
		z.looseObject({
			event: z
				.union([
					z.looseObject({
						id: z.string().nullish(),
						status: z.string().nullish(),
						submitted_by: z
							.union([
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									avatar_url: z.unknown().nullish(),
									email: z.unknown().nullish(),
									first_name: z.unknown().nullish(),
									last_name: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
					}),
					z.null(),
				])
				.nullish(),
		}),
		{ query: ['platform', 'url', 'event_id', 'event_api_id'] },
	),
	'contacts.list': define(
		'GET',
		'/v1/calendars/contacts/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			query: z.string().nullable().optional(),
			tags: z.union([z.array(z.string()), z.null()]).optional(),
			calendar_membership_tier_id: z.string().nullable().optional(),
			membership_status: z
				.union([
					z.enum([
						'approved',
						'pending',
						'approved-pending-payment',
						'declined',
					]),
					z.null(),
				])
				.optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
			sort_column: z
				.enum([
					'created_at',
					'event_checked_in_count',
					'event_approved_count',
					'name',
					'revenue_usd_cents',
				])
				.optional(),
			sort_direction: z
				.enum(['asc', 'desc', 'asc nulls last', 'desc nulls last'])
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						user_id: z.string().nullish(),
						created_at: z.string().nullish(),
						event_approved_count: z.number().nullish(),
						event_checked_in_count: z.number().nullish(),
						revenue_usd_cents: z.number().nullish(),
						tags: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						membership: z
							.union([
								z.looseObject({
									status: z.unknown().nullish(),
									calendar_membership_tier_id: z.unknown().nullish(),
									registration_answers: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						name: z.string().nullable().nullish(),
						avatar_url: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullable().nullish(),
						last_name: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{
			query: [
				'query',
				'tags',
				'calendar_membership_tier_id',
				'membership_status',
				'pagination_cursor',
				'pagination_limit',
				'sort_column',
				'sort_direction',
			],
		},
	),
	'coupons.list': define(
		'GET',
		'/v1/events/coupons/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_id: z.string(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						code: z.string().nullish(),
						remaining_count: z.number().nullish(),
						valid_start_at: z.union([z.string(), z.null()]).nullish(),
						valid_end_at: z.union([z.string(), z.null()]).nullish(),
						percent_off: z.number().nullable().nullish(),
						cents_off: z.number().nullable().nullish(),
						currency: z.union([z.string(), z.null()]).nullish(),
						event_ticket_type_id: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{ query: ['event_id', 'pagination_cursor', 'pagination_limit'] },
	),
	'calendarCoupons.list': define(
		'GET',
		'/v1/calendars/coupons/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						code: z.string().nullish(),
						remaining_count: z.number().nullish(),
						valid_start_at: z.union([z.string(), z.null()]).nullish(),
						valid_end_at: z.union([z.string(), z.null()]).nullish(),
						percent_off: z.number().nullable().nullish(),
						cents_off: z.number().nullable().nullish(),
						currency: z.union([z.string(), z.null()]).nullish(),
						event_ticket_type_id: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{ query: ['pagination_cursor', 'pagination_limit'] },
	),
	'ticketTypes.list': define(
		'GET',
		'/v1/events/ticket-types/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_id: z.string(),
			include_hidden: z.string().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						require_approval: z.boolean().nullish(),
						is_hidden: z.boolean().nullish(),
						description: z.union([z.string(), z.null()]).nullish(),
						valid_start_at: z.union([z.unknown(), z.null()]).nullish(),
						valid_end_at: z.union([z.unknown(), z.null()]).nullish(),
						max_capacity: z.number().nullable().nullish(),
						max_per_guest: z.number().nullable().nullish(),
						tint_color: z.union([z.string(), z.null()]).nullish(),
						type: z.string().nullish(),
						cents: z.union([z.number(), z.null()]).nullish(),
						currency: z.string().nullable().nullish(),
						is_flexible: z.boolean().nullish(),
						min_cents: z.union([z.number(), z.null()]).nullish(),
						id: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['event_id', 'include_hidden'] },
	),
	'ticketTypes.get': define(
		'GET',
		'/v1/events/ticket-types/get',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_ticket_type_id: z.string(),
		},
		z.looseObject({
			name: z.string().nullish(),
			require_approval: z.boolean().nullish(),
			is_hidden: z.boolean().nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			valid_start_at: z.union([z.string(), z.null()]).nullish(),
			valid_end_at: z.union([z.string(), z.null()]).nullish(),
			max_capacity: z.number().nullable().nullish(),
			max_per_guest: z.number().nullable().nullish(),
			tint_color: z.union([z.string(), z.null()]).nullish(),
			type: z.string().nullish(),
			cents: z.union([z.number(), z.null()]).nullish(),
			currency: z.string().nullable().nullish(),
			is_flexible: z.boolean().nullish(),
			min_cents: z.union([z.number(), z.null()]).nullish(),
			id: z.string().nullish(),
		}),
		{ query: ['event_ticket_type_id'] },
	),
	'blasts.list': define(
		'GET',
		'/v1/events/blasts/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			event_id: z.string(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						event_id: z.string().nullish(),
						subject: z.string().nullable().nullish(),
						content_md: z.string().nullish(),
						status: z.string().nullish(),
						scheduled_for: z.string().nullish(),
						sent_at: z.union([z.string(), z.null()]).nullish(),
						recipient_groups: z
							.array(
								z.looseObject({
									status: z.unknown().nullish(),
									event_ticket_type_id: z.unknown().nullish(),
								}),
							)
							.nullish(),
						recipient_count: z.number().nullish(),
						email_open_count: z.number().nullish(),
						sender: z
							.looseObject({
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
							})
							.nullish(),
						can_edit: z.boolean().nullish(),
						can_reschedule: z.boolean().nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['event_id'] },
	),
	'blasts.get': define(
		'GET',
		'/v1/events/blasts/get',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			blast_id: z.string(),
		},
		z.looseObject({
			id: z.string().nullish(),
			event_id: z.string().nullish(),
			subject: z.string().nullable().nullish(),
			content_md: z.string().nullish(),
			status: z.string().nullish(),
			scheduled_for: z.string().nullish(),
			sent_at: z.union([z.string(), z.null()]).nullish(),
			recipient_groups: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						event_ticket_type_id: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			recipient_count: z.number().nullish(),
			email_open_count: z.number().nullish(),
			sender: z
				.looseObject({
					type: z.string().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullish(),
			can_edit: z.boolean().nullish(),
			can_reschedule: z.boolean().nullish(),
		}),
		{ query: ['blast_id'] },
	),
	'membershipTiers.list': define(
		'GET',
		'/v1/memberships/tiers/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullable().nullish(),
						tint_color: z.string().nullish(),
						access_info: z
							.union([
								z.looseObject({
									type: z.unknown().nullish(),
									require_approval: z.unknown().nullish(),
								}),
								z.looseObject({
									type: z.unknown().nullish(),
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									require_approval: z.unknown().nullish(),
								}),
								z.looseObject({
									type: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									stripe_account_id: z.unknown().nullish(),
									stripe_product_id: z.unknown().nullish(),
									stripe_monthly_price_id: z.unknown().nullish(),
									amount_monthly: z.unknown().nullish(),
									stripe_yearly_price_id: z.unknown().nullish(),
									amount_yearly: z.unknown().nullish(),
									require_approval: z.unknown().nullish(),
								}),
							])
							.nullish(),
						is_hidden: z.boolean().nullish(),
						registration_questions: z.array(z.unknown()).nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{ query: ['pagination_cursor', 'pagination_limit'] },
	),
	'webhooks.list': define(
		'GET',
		'/v1/webhooks/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						url: z.string().nullish(),
						event_types: z.array(z.string()).nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{ query: ['pagination_cursor', 'pagination_limit'] },
	),
	'webhooks.get': define(
		'GET',
		'/v2/webhooks/get',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			id: z.string(),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			event_types: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ query: ['id'] },
	),
	'organizationAdmins.list': define(
		'GET',
		'/v1/organizations/admins/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						avatar_url: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullable().nullish(),
						last_name: z.string().nullable().nullish(),
						api_id: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'organizationCalendars.list': define(
		'GET',
		'/v1/organizations/calendars/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						launch_status: z.string().nullish(),
						tint_color: z.union([z.string(), z.null()]).nullish(),
						name: z.string().nullish(),
						slug: z.string().nullable().nullish(),
						avatar_url: z.string().nullable().nullish(),
						url: z.string().nullish(),
						description: z.string().nullable().nullish(),
						social_image_url: z.string().nullable().nullish(),
						cover_image_url: z.string().nullable().nullish(),
						is_personal: z.boolean().nullish(),
						location: z
							.union([
								z.looseObject({
									city: z.unknown().nullish(),
									region: z.unknown().nullish(),
									country: z.unknown().nullish(),
									country_code: z.unknown().nullish(),
									timezone: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						coordinate: z
							.union([
								z.looseObject({
									longitude: z.unknown().nullish(),
									latitude: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						instagram_handle: z.string().nullable().nullish(),
						twitter_handle: z.string().nullable().nullish(),
						youtube_handle: z.string().nullable().nullish(),
						tiktok_handle: z.string().nullable().nullish(),
						linkedin_handle: z.string().nullable().nullish(),
						website: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{ query: ['pagination_cursor', 'pagination_limit'] },
	),
	'organizationEvents.list': define(
		'GET',
		'/v1/organizations/events/list',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			before: z.iso.datetime({ offset: true }).optional(),
			after: z.iso.datetime({ offset: true }).optional(),
			pagination_cursor: z.string().optional(),
			pagination_limit: z.int().positive().optional(),
			sort_direction: z
				.enum(['asc', 'desc', 'asc nulls last', 'desc nulls last'])
				.optional(),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						platform: z.string().nullish(),
						id: z.string().nullish(),
						user_id: z.string().nullable().nullish(),
						created_by_api_key_id: z.string().nullable().nullish(),
						calendar_id: z.string().nullish(),
						start_at: z.string().nullish(),
						duration_interval: z.string().nullish(),
						end_at: z.string().nullish(),
						created_at: z.string().nullish(),
						timezone: z.string().nullish(),
						name: z.string().nullish(),
						geo_address_json: z
							.union([
								z.looseObject({
									address: z.unknown().nullish(),
									city: z.unknown().nullish(),
									region: z.unknown().nullish(),
									country: z.unknown().nullish(),
									city_state: z.unknown().nullish(),
									full_address: z.unknown().nullish(),
									google_maps_place_id: z.unknown().nullish(),
									apple_maps_place_id: z.unknown().nullish(),
									description: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						coordinate: z
							.union([
								z.looseObject({
									longitude: z.unknown().nullish(),
									latitude: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						meeting_url: z.string().nullable().nullish(),
						location_type: z.string().nullish(),
						location_visibility: z.string().nullish(),
						cover_url: z.string().nullish(),
						registration_questions: z.array(z.unknown()).nullish(),
						url: z.string().nullish(),
						visibility: z.string().nullish(),
						waitlist_status: z.string().nullish(),
						registration_open: z.boolean().nullish(),
						require_approval: z.boolean().nullish(),
						max_capacity: z.number().nullable().nullish(),
						can_register_for_multiple_tickets: z.boolean().nullish(),
						spots_remaining: z.number().nullable().nullish(),
						display_price: z
							.union([
								z.looseObject({
									amount: z.unknown().nullish(),
									currency: z.unknown().nullish(),
									is_flexible: z.unknown().nullish(),
								}),
								z.null(),
							])
							.nullish(),
						feedback_email: z
							.looseObject({
								enabled: z.boolean().nullish(),
								delay: z.string().nullish(),
							})
							.nullish(),
						name_requirement: z.string().nullish(),
						phone_number_requirement: z.union([z.string(), z.null()]).nullish(),
						reminders_disabled: z.boolean().nullish(),
						show_guest_list: z.boolean().nullish(),
						api_id: z.string().nullish(),
						user_api_id: z.string().nullable().nullish(),
						calendar_api_id: z.string().nullish(),
						zoom_meeting_url: z.string().nullable().nullish(),
						geo_latitude: z.string().nullable().nullish(),
						geo_longitude: z.string().nullable().nullish(),
						managing_calendars: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									launch_status: z.unknown().nullish(),
									tint_color: z.unknown().nullish(),
									name: z.unknown().nullish(),
									slug: z.unknown().nullish(),
									avatar_url: z.unknown().nullish(),
									url: z.unknown().nullish(),
									description: z.unknown().nullish(),
									social_image_url: z.unknown().nullish(),
									cover_image_url: z.unknown().nullish(),
									is_personal: z.unknown().nullish(),
									location: z.unknown().nullish(),
									coordinate: z.unknown().nullish(),
									instagram_handle: z.unknown().nullish(),
									twitter_handle: z.unknown().nullish(),
									youtube_handle: z.unknown().nullish(),
									tiktok_handle: z.unknown().nullish(),
									linkedin_handle: z.unknown().nullish(),
									website: z.unknown().nullish(),
									status: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			has_more: z.boolean().nullish(),
			next_cursor: z.string().nullish(),
		}),
		{
			query: [
				'before',
				'after',
				'pagination_cursor',
				'pagination_limit',
				'sort_direction',
			],
		},
	),
	'events.create': define(
		'POST',
		'/v1/events/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				confirmation_email_md: z.string().optional(),
				pending_approval_email_md: z.string().optional(),
				declined_email_md: z.string().optional(),
				can_register_for_multiple_tickets: z.boolean().optional(),
				cover_url: z.string().optional(),
				create_meeting: z.enum(['zoom', 'google-meet']).optional(),
				meeting_owner_email: z.email().optional(),
				description_md: z.string().optional(),
				end_at: z.iso.datetime({ offset: true }).optional(),
				font: z
					.union([
						z.enum([
							'alternate',
							'alverata',
							'avant-garde',
							'beaufort',
							'berkeley',
							'blithe',
							'caslon',
							'degular',
							'departure',
							'factoria',
							'futura',
							'garamond',
							'geist-mono',
							'google',
							'ivy-mode',
							'ivy-presto',
							'museo',
							'neuzeit',
							'new-spirit',
							'poster',
							'roc-grotesk',
							'season',
							'snpro',
							'strenuous',
							'pearl',
						]),
						z.null(),
					])
					.optional(),
				geo_address_json: z
					.union([
						z.strictObject({ type: z.literal('manual'), address: z.string() }),
						z.strictObject({
							type: z.literal('google'),
							place_id: z.string(),
							description: z.string().nullable().optional(),
						}),
						z.strictObject({
							type: z.literal('lookup'),
							query: z.string().min(1),
							description: z.string().nullable().optional(),
						}),
					])
					.optional(),
				location_visibility: z.enum(['public', 'guests-only']).optional(),
				max_capacity: z.number().nullable().optional(),
				meeting_url: z.string().optional(),
				name: z.string(),
				name_requirement: z.enum(['full-name', 'first-last']).optional(),
				phone_number_requirement: z
					.union([z.enum(['optional', 'required']), z.null()])
					.optional(),
				registration_open: z.boolean().optional(),
				registration_questions: z
					.array(
						z.union([
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('agree-check'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('company'),
								collect_job_title: z.boolean().nullable().optional(),
								job_title_label: z.string().nullable().optional(),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('github'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('instagram'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('linkedin'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('phone-number'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('select'),
								options: z.array(z.string()).max(250),
								multiple: z.boolean().nullable().optional(),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('telegram'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('text'),
								multiline: z.boolean().nullable().optional(),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('twitter'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('url'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('youtube'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								question_type: z.literal('terms'),
								terms: z.union([
									z.strictObject({
										content_type: z.literal('text'),
										content_md: z.string(),
										collect_signature: z.boolean(),
										require_review: z.boolean().optional(),
									}),
									z.strictObject({
										content_type: z.literal('link'),
										url: z.url({ protocol: /^https?$/ }),
										collect_signature: z.boolean(),
									}),
								]),
							}),
						]),
					)
					.optional(),
				reminders_disabled: z.boolean().optional(),
				feedback_email: z
					.strictObject({ enabled: z.boolean(), delay: z.string().optional() })
					.optional(),
				show_guest_list: z.boolean().optional(),
				slug: z.string().min(3).max(50).optional(),
				start_at: z.iso.datetime({ offset: true }),
				theme: z
					.enum([
						'standard',
						'cross',
						'diamond',
						'falling-leaves',
						'fireworks',
						'floral',
						'grain-dark',
						'grain-light',
						'grid',
						'bats',
						'holiday-diwali',
						'holiday-foliage',
						'holiday-hanukkah',
						'lights',
						'holiday-pie',
						'holiday-santa',
						'holiday-sweater',
						'holiday-turkey',
						'hypnotic',
						'ascii-dark',
						'ascii-light',
						'celebrate-dark',
						'celebrate-light',
						'clouds',
						'impressionist',
						'starry',
						'aurora',
						'rain-dark',
						'rain-light',
						'arcade',
						'seaside-dark',
						'seaside-light',
						'glow-dark',
						'glow-light',
						'paper-dark',
						'paper-light',
						'tiles-dark',
						'tiles-light',
						'rothko-dark',
						'rothko-light',
						'riso-dark',
						'riso-light',
						'pegboard-dark',
						'pegboard-light',
						'glass-dark',
						'glass-light',
						'knit-dark',
						'knit-light',
						'denim-dark',
						'denim-light',
						'banknote-dark',
						'banknote-light',
						'blueprint-dark',
						'blueprint-light',
						'life',
						'matrix',
						'particles-bokeh',
						'particles-champagne',
						'plus',
						'iridescent-dark',
						'iridescent-light',
						'polkadot',
						'pool-dark',
						'pool-light',
						'snake',
						'blocks',
						'snow-dark',
						'snow-light',
						'space-war',
						'sunny-shades',
						'tamagotchi',
						'warp',
						'wave',
						'zigzag',
					])
					.optional(),
				timezone: z.string(),
				tint_color: z.string().optional(),
				visibility: z.enum(['public', 'members-only', 'private']).optional(),
				waitlist_status: z.enum(['disabled', 'enabled']).optional(),
				ticket_types: z
					.array(
						z.strictObject({
							name: z.string().min(1).max(30),
							require_approval: z.boolean().optional(),
							is_hidden: z.boolean().optional(),
							description: z.union([z.string().max(1000), z.null()]).optional(),
							valid_start_at: z
								.union([
									z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
									z.null(),
								])
								.optional(),
							valid_end_at: z
								.union([
									z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
									z.null(),
								])
								.optional(),
							max_capacity: z.number().nullable().optional(),
							max_per_guest: z.number().nullable().optional(),
							tint_color: z.union([z.string(), z.null()]).optional(),
							type: z.enum(['free', 'paid']),
							cents: z
								.union([z.int().min(0).max(9007199254740991), z.null()])
								.optional(),
							currency: z.string().nullable().optional(),
							is_flexible: z.boolean().optional(),
							min_cents: z
								.union([z.int().min(0).max(9007199254740991), z.null()])
								.optional(),
						}),
					)
					.min(1)
					.max(200)
					.optional(),
			}),
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: true },
	),
	'events.update': define(
		'POST',
		'/v1/events/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				suppress_email: z.boolean().optional(),
				suppress_notifications: z.boolean().optional(),
				tax_config: z
					.union([
						z.strictObject({
							tax_percent: z.number(),
							tax_name: z.string().min(2).max(30),
						}),
						z.null(),
					])
					.optional(),
				confirmation_email_md: z.string().optional(),
				pending_approval_email_md: z.string().optional(),
				declined_email_md: z.string().optional(),
				can_register_for_multiple_tickets: z.boolean().optional(),
				cover_url: z.string().optional(),
				create_meeting: z.enum(['zoom', 'google-meet']).optional(),
				meeting_owner_email: z.email().optional(),
				description_md: z.string().optional(),
				end_at: z.iso.datetime({ offset: true }).optional(),
				font: z
					.union([
						z.enum([
							'alternate',
							'alverata',
							'avant-garde',
							'beaufort',
							'berkeley',
							'blithe',
							'caslon',
							'degular',
							'departure',
							'factoria',
							'futura',
							'garamond',
							'geist-mono',
							'google',
							'ivy-mode',
							'ivy-presto',
							'museo',
							'neuzeit',
							'new-spirit',
							'poster',
							'roc-grotesk',
							'season',
							'snpro',
							'strenuous',
							'pearl',
						]),
						z.null(),
					])
					.optional(),
				geo_address_json: z
					.union([
						z.strictObject({ type: z.literal('manual'), address: z.string() }),
						z.strictObject({
							type: z.literal('google'),
							place_id: z.string(),
							description: z.string().nullable().optional(),
						}),
						z.strictObject({
							type: z.literal('lookup'),
							query: z.string().min(1),
							description: z.string().nullable().optional(),
						}),
					])
					.optional(),
				location_visibility: z.enum(['public', 'guests-only']).optional(),
				max_capacity: z.number().nullable().optional(),
				meeting_url: z.string().optional(),
				name: z.string().optional(),
				name_requirement: z.enum(['full-name', 'first-last']).optional(),
				phone_number_requirement: z
					.union([z.enum(['optional', 'required']), z.null()])
					.optional(),
				registration_open: z.boolean().optional(),
				registration_questions: z
					.array(
						z.union([
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('agree-check'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('company'),
								collect_job_title: z.boolean().nullable().optional(),
								job_title_label: z.string().nullable().optional(),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('github'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('instagram'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('linkedin'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('phone-number'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('select'),
								options: z.array(z.string()).max(250),
								multiple: z.boolean().nullable().optional(),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('telegram'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('text'),
								multiline: z.boolean().nullable().optional(),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('twitter'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('url'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								source: z
									.union([
										z.strictObject({
											type: z.literal('calendar'),
											calendar_api_id: z.string(),
											question_id: z.string(),
										}),
										z.null(),
									])
									.optional(),
								question_type: z.literal('youtube'),
							}),
							z.strictObject({
								id: z.string(),
								label: z.string(),
								required: z.boolean(),
								question_type: z.literal('terms'),
								terms: z.union([
									z.strictObject({
										content_type: z.literal('text'),
										content_md: z.string(),
										collect_signature: z.boolean(),
										require_review: z.boolean().optional(),
									}),
									z.strictObject({
										content_type: z.literal('link'),
										url: z.url({ protocol: /^https?$/ }),
										collect_signature: z.boolean(),
									}),
								]),
							}),
						]),
					)
					.optional(),
				reminders_disabled: z.boolean().optional(),
				feedback_email: z
					.strictObject({ enabled: z.boolean(), delay: z.string().optional() })
					.optional(),
				show_guest_list: z.boolean().optional(),
				slug: z.string().min(3).max(50).optional(),
				start_at: z.iso.datetime({ offset: true }).optional(),
				theme: z
					.enum([
						'standard',
						'cross',
						'diamond',
						'falling-leaves',
						'fireworks',
						'floral',
						'grain-dark',
						'grain-light',
						'grid',
						'bats',
						'holiday-diwali',
						'holiday-foliage',
						'holiday-hanukkah',
						'lights',
						'holiday-pie',
						'holiday-santa',
						'holiday-sweater',
						'holiday-turkey',
						'hypnotic',
						'ascii-dark',
						'ascii-light',
						'celebrate-dark',
						'celebrate-light',
						'clouds',
						'impressionist',
						'starry',
						'aurora',
						'rain-dark',
						'rain-light',
						'arcade',
						'seaside-dark',
						'seaside-light',
						'glow-dark',
						'glow-light',
						'paper-dark',
						'paper-light',
						'tiles-dark',
						'tiles-light',
						'rothko-dark',
						'rothko-light',
						'riso-dark',
						'riso-light',
						'pegboard-dark',
						'pegboard-light',
						'glass-dark',
						'glass-light',
						'knit-dark',
						'knit-light',
						'denim-dark',
						'denim-light',
						'banknote-dark',
						'banknote-light',
						'blueprint-dark',
						'blueprint-light',
						'life',
						'matrix',
						'particles-bokeh',
						'particles-champagne',
						'plus',
						'iridescent-dark',
						'iridescent-light',
						'polkadot',
						'pool-dark',
						'pool-light',
						'snake',
						'blocks',
						'snow-dark',
						'snow-light',
						'space-war',
						'sunny-shades',
						'tamagotchi',
						'warp',
						'wave',
						'zigzag',
					])
					.optional(),
				timezone: z.string().optional(),
				tint_color: z.string().optional(),
				visibility: z.enum(['public', 'members-only', 'private']).optional(),
				waitlist_status: z.enum(['disabled', 'enabled']).optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'guests.updateStatus': define(
		'POST',
		'/v1/events/guests/update-status',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				guest_id: z.string(),
				status: z.enum([
					'approved',
					'declined',
					'pending_approval',
					'waitlist',
				]),
				should_refund: z.boolean().optional(),
				notify_guest: z.boolean().nullable().optional(),
				send_email: z.boolean().nullable().optional(),
				message: z.union([z.string().max(200), z.null()]).optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'guests.updateTickets': define(
		'POST',
		'/v1/events/guests/update-tickets',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				guest_id: z.string(),
				ticket_ids_to_remove: z.array(z.string()).optional(),
				should_refund: z.boolean().nullable().optional(),
				tickets_to_add: z
					.array(z.strictObject({ event_ticket_type_id: z.string() }))
					.optional(),
				notify_guest: z.boolean().nullable().optional(),
				send_email: z.boolean().nullable().optional(),
			}),
		},
		z.looseObject({
			refunds: z
				.array(
					z.looseObject({
						event_ticket_order_id: z.string().nullish(),
						amount: z.number().nullish(),
						currency: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true },
	),
	'guests.sendInvites': define(
		'POST',
		'/v1/events/guests/send-invites',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				guests: z.array(
					z.strictObject({
						email: z.string(),
						name: z.string().nullable().optional(),
					}),
				),
				message: z.union([z.string().max(200), z.null()]).optional(),
			}),
		},
		z.looseObject({
			skipped: z
				.array(z.looseObject({ email: z.string().nullish() }))
				.nullish(),
		}),
		{ body: true },
	),
	'guests.add': define(
		'POST',
		'/v1/events/guests/add',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				guests: z.array(
					z.strictObject({
						email: z.string(),
						name: z.string().nullable().optional(),
						registration_answers: z
							.union([
								z.array(
									z.strictObject({
										question_id: z.string(),
										value: z.union([
											z.string(),
											z.boolean(),
											z.array(z.string()),
											z.strictObject({
												company: z.string().nullable().optional(),
												job_title: z.string().nullable().optional(),
											}),
										]),
									}),
								),
								z.null(),
							])
							.optional(),
					}),
				),
				ticket: z
					.union([
						z.strictObject({ event_ticket_type_id: z.string() }),
						z.null(),
					])
					.optional(),
				tickets: z
					.union([
						z.array(z.strictObject({ event_ticket_type_id: z.string() })),
						z.null(),
					])
					.optional(),
				approval_status: z
					.union([
						z.enum(['approved', 'pending_approval', 'waitlist']),
						z.null(),
					])
					.optional(),
				notify_guests: z.boolean().nullable().optional(),
				send_email: z.boolean().nullable().optional(),
			}),
		},
		z.looseObject({
			skipped: z
				.array(z.looseObject({ email: z.string().nullish() }))
				.nullish(),
		}),
		{ body: true },
	),
	'hosts.add': define(
		'POST',
		'/v1/events/hosts/add',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				email: z.string(),
				access_level: z
					.union([z.enum(['none', 'check-in', 'manager']), z.null()])
					.optional(),
				is_visible: z.boolean().optional(),
				name: z.string().optional(),
				position: z.int().min(0).max(9007199254740991).optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'hosts.update': define(
		'POST',
		'/v1/events/hosts/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				email: z.string(),
				access_level: z.enum(['none', 'check-in', 'manager']).optional(),
				is_visible: z.boolean().optional(),
				position: z.int().min(0).max(9007199254740991).optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'hosts.remove': define(
		'POST',
		'/v1/events/hosts/remove',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ event_id: z.string(), email: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'coupons.create': define(
		'POST',
		'/v1/events/coupons/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				code: z.string().min(1).max(20),
				remaining_count: z.int().min(0).max(1000000).optional(),
				valid_start_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				valid_end_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				discount: z.union([
					z.strictObject({
						discount_type: z.literal('percent'),
						percent_off: z.number().min(0).max(100),
					}),
					z.strictObject({
						discount_type: z.literal('amount'),
						cents_off: z.number().min(0),
						currency: z.enum([
							'solana_sol',
							'solana_usdc',
							'aed',
							'afn',
							'all',
							'amd',
							'ang',
							'aoa',
							'ars',
							'aud',
							'awg',
							'azn',
							'bam',
							'bbd',
							'bdt',
							'bgn',
							'bhd',
							'bif',
							'bmd',
							'bnd',
							'bob',
							'brl',
							'bsd',
							'bwp',
							'byn',
							'bzd',
							'cad',
							'cdf',
							'chf',
							'clp',
							'cny',
							'cop',
							'crc',
							'cve',
							'czk',
							'djf',
							'dkk',
							'dop',
							'dzd',
							'egp',
							'etb',
							'eur',
							'fjd',
							'fkp',
							'gbp',
							'gel',
							'ghs',
							'gip',
							'gmd',
							'gnf',
							'gtq',
							'gyd',
							'hkd',
							'hnl',
							'htg',
							'huf',
							'idr',
							'ils',
							'inr',
							'isk',
							'jmd',
							'jod',
							'jpy',
							'kes',
							'kgs',
							'khr',
							'kmf',
							'krw',
							'kwd',
							'kyd',
							'kzt',
							'lak',
							'lbp',
							'lkr',
							'lrd',
							'lsl',
							'mad',
							'mdl',
							'mga',
							'mkd',
							'mmk',
							'mnt',
							'mop',
							'mur',
							'mvr',
							'mwk',
							'mxn',
							'myr',
							'mzn',
							'nad',
							'ngn',
							'nio',
							'nok',
							'npr',
							'nzd',
							'omr',
							'pab',
							'pen',
							'pgk',
							'php',
							'pkr',
							'pln',
							'pyg',
							'qar',
							'ron',
							'rsd',
							'rub',
							'rwf',
							'sar',
							'sbd',
							'scr',
							'sek',
							'sgd',
							'shp',
							'sle',
							'sos',
							'srd',
							'std',
							'szl',
							'thb',
							'tjs',
							'tnd',
							'top',
							'try',
							'ttd',
							'twd',
							'tzs',
							'uah',
							'ugx',
							'usd',
							'uyu',
							'uzs',
							'vnd',
							'vuv',
							'wst',
							'xaf',
							'xcd',
							'xof',
							'xpf',
							'yer',
							'zar',
							'zmw',
						]),
					}),
				]),
				event_id: z.string(),
				event_ticket_type_id: z.string().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			code: z.string().nullish(),
			remaining_count: z.number().nullish(),
			valid_start_at: z.union([z.string(), z.null()]).nullish(),
			valid_end_at: z.union([z.string(), z.null()]).nullish(),
			percent_off: z.number().nullable().nullish(),
			cents_off: z.number().nullable().nullish(),
			currency: z.union([z.string(), z.null()]).nullish(),
			event_ticket_type_id: z.string().nullable().nullish(),
		}),
		{ body: true },
	),
	'coupons.update': define(
		'POST',
		'/v1/events/coupons/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				code: z.string(),
				remaining_count: z
					.int()
					.min(-9007199254740991)
					.max(9007199254740991)
					.optional(),
				valid_start_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				valid_end_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'calendarCoupons.create': define(
		'POST',
		'/v1/calendars/coupons/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				code: z.string().min(1).max(20),
				remaining_count: z.int().min(0).max(1000000).optional(),
				valid_start_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				valid_end_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				discount: z.union([
					z.strictObject({
						discount_type: z.literal('percent'),
						percent_off: z.number().min(0).max(100),
					}),
					z.strictObject({
						discount_type: z.literal('amount'),
						cents_off: z.number().min(0),
						currency: z.enum([
							'solana_sol',
							'solana_usdc',
							'aed',
							'afn',
							'all',
							'amd',
							'ang',
							'aoa',
							'ars',
							'aud',
							'awg',
							'azn',
							'bam',
							'bbd',
							'bdt',
							'bgn',
							'bhd',
							'bif',
							'bmd',
							'bnd',
							'bob',
							'brl',
							'bsd',
							'bwp',
							'byn',
							'bzd',
							'cad',
							'cdf',
							'chf',
							'clp',
							'cny',
							'cop',
							'crc',
							'cve',
							'czk',
							'djf',
							'dkk',
							'dop',
							'dzd',
							'egp',
							'etb',
							'eur',
							'fjd',
							'fkp',
							'gbp',
							'gel',
							'ghs',
							'gip',
							'gmd',
							'gnf',
							'gtq',
							'gyd',
							'hkd',
							'hnl',
							'htg',
							'huf',
							'idr',
							'ils',
							'inr',
							'isk',
							'jmd',
							'jod',
							'jpy',
							'kes',
							'kgs',
							'khr',
							'kmf',
							'krw',
							'kwd',
							'kyd',
							'kzt',
							'lak',
							'lbp',
							'lkr',
							'lrd',
							'lsl',
							'mad',
							'mdl',
							'mga',
							'mkd',
							'mmk',
							'mnt',
							'mop',
							'mur',
							'mvr',
							'mwk',
							'mxn',
							'myr',
							'mzn',
							'nad',
							'ngn',
							'nio',
							'nok',
							'npr',
							'nzd',
							'omr',
							'pab',
							'pen',
							'pgk',
							'php',
							'pkr',
							'pln',
							'pyg',
							'qar',
							'ron',
							'rsd',
							'rub',
							'rwf',
							'sar',
							'sbd',
							'scr',
							'sek',
							'sgd',
							'shp',
							'sle',
							'sos',
							'srd',
							'std',
							'szl',
							'thb',
							'tjs',
							'tnd',
							'top',
							'try',
							'ttd',
							'twd',
							'tzs',
							'uah',
							'ugx',
							'usd',
							'uyu',
							'uzs',
							'vnd',
							'vuv',
							'wst',
							'xaf',
							'xcd',
							'xof',
							'xpf',
							'yer',
							'zar',
							'zmw',
						]),
					}),
				]),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			code: z.string().nullish(),
			remaining_count: z.number().nullish(),
			valid_start_at: z.union([z.string(), z.null()]).nullish(),
			valid_end_at: z.union([z.string(), z.null()]).nullish(),
			percent_off: z.number().nullable().nullish(),
			cents_off: z.number().nullable().nullish(),
			currency: z.union([z.string(), z.null()]).nullish(),
			event_ticket_type_id: z.string().nullable().nullish(),
		}),
		{ body: true },
	),
	'calendarCoupons.update': define(
		'POST',
		'/v1/calendars/coupons/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				code: z.string(),
				remaining_count: z
					.int()
					.min(-9007199254740991)
					.max(9007199254740991)
					.optional(),
				valid_start_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
				valid_end_at: z
					.union([z.iso.datetime({ offset: true }), z.null()])
					.optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'contacts.import': define(
		'POST',
		'/v1/calendars/contacts/import',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				contacts: z.array(
					z.strictObject({
						email: z.string(),
						name: z.string().nullable().optional(),
					}),
				),
				tags: z.union([z.array(z.string()), z.null()]).optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'contacts.block': define(
		'POST',
		'/v1/calendars/contacts/block',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: contactSelector,
		},
		z.looseObject({}),
		{ body: true },
	),
	'contacts.remove': define(
		'POST',
		'/v1/calendars/contacts/remove',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: contactSelector,
		},
		z.looseObject({}),
		{ body: true },
	),
	'contacts.restore': define(
		'POST',
		'/v1/calendars/contacts/restore',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: contactSelector,
		},
		z.looseObject({}),
		{ body: true },
	),
	'contactTags.create': define(
		'POST',
		'/v1/calendars/contact-tags/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string(),
				color: z
					.union([
						z.enum([
							'cranberry',
							'barney',
							'red',
							'green',
							'blue',
							'purple',
							'yellow',
							'orange',
						]),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: true },
	),
	'contactTags.update': define(
		'POST',
		'/v1/calendars/contact-tags/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				tag_id: z.string(),
				name: z.string().optional(),
				color: z
					.enum([
						'cranberry',
						'barney',
						'red',
						'green',
						'blue',
						'purple',
						'yellow',
						'orange',
					])
					.optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'contactTags.delete': define(
		'POST',
		'/v1/calendars/contact-tags/delete',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ tag_id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'contactTags.apply': define(
		'POST',
		'/v1/calendars/contact-tags/apply',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				tag: z.string(),
				user_ids: z.array(z.string()).optional(),
				emails: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			applied_count: z.number().nullish(),
			skipped_count: z.number().nullish(),
		}),
		{ body: true },
	),
	'contactTags.unapply': define(
		'POST',
		'/v1/calendars/contact-tags/unapply',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				tag: z.string(),
				user_ids: z.array(z.string()).optional(),
				emails: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			removed_count: z.number().nullish(),
			skipped_count: z.number().nullish(),
		}),
		{ body: true },
	),
	'eventTags.create': define(
		'POST',
		'/v1/calendars/event-tags/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string(),
				color: z
					.union([
						z.enum([
							'cranberry',
							'barney',
							'red',
							'green',
							'blue',
							'purple',
							'yellow',
							'orange',
						]),
						z.null(),
					])
					.optional(),
			}),
		},
		z.looseObject({ id: z.string().nullish() }),
		{ body: true },
	),
	'eventTags.update': define(
		'POST',
		'/v1/calendars/event-tags/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				tag_id: z.string(),
				name: z.string().optional(),
				color: z
					.enum([
						'cranberry',
						'barney',
						'red',
						'green',
						'blue',
						'purple',
						'yellow',
						'orange',
					])
					.optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'eventTags.delete': define(
		'POST',
		'/v1/calendars/event-tags/delete',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ tag_id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'eventTags.apply': define(
		'POST',
		'/v1/calendars/event-tags/apply',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				tag: z.string(),
				event_ids: z.array(z.string()).min(1),
			}),
		},
		z.looseObject({
			applied_count: z.number().nullish(),
			skipped_count: z.number().nullish(),
		}),
		{ body: true },
	),
	'eventTags.unapply': define(
		'POST',
		'/v1/calendars/event-tags/unapply',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				tag: z.string(),
				event_ids: z.array(z.string()).min(1),
			}),
		},
		z.looseObject({
			removed_count: z.number().nullish(),
			skipped_count: z.number().nullish(),
		}),
		{ body: true },
	),
	'calendarEvents.add': define(
		'POST',
		'/v1/calendars/events/add',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.union([
				z.strictObject({
					platform: z.literal('external'),
					submission_mode: z.enum(['auto', 'pending']).optional(),
					url: z.string(),
					name: z.string().max(500),
					start_at: z.iso.datetime({ offset: true }),
					duration_interval: z.string(),
					timezone: z.string(),
					geo_address_json: z
						.union([
							z.union([
								z.strictObject({
									type: z.literal('manual'),
									address: z.string(),
								}),
								z.strictObject({
									type: z.literal('google'),
									place_id: z.string(),
									description: z.string().nullable().optional(),
								}),
								z.strictObject({
									type: z.literal('lookup'),
									query: z.string().min(1),
									description: z.string().nullable().optional(),
								}),
							]),
							z.null(),
						])
						.optional(),
					host: z.union([z.string().max(500), z.null()]).optional(),
				}),
				z
					.strictObject({
						platform: z.literal('luma'),
						submission_mode: z.enum(['auto', 'pending']).optional(),
						event_id: z.string().optional(),
						event_api_id: z.string().optional(),
					})
					.refine(
						(value) =>
							Boolean(value.event_id?.trim() || value.event_api_id?.trim()),
						{ message: 'Supply a Luma event ID.' },
					),
			]),
		},
		z.looseObject({ id: z.string().nullish(), status: z.string().nullish() }),
		{ body: true },
	),
	'calendarEvents.approve': define(
		'POST',
		'/v1/calendars/events/approve',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ calendar_event_id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'calendarEvents.reject': define(
		'POST',
		'/v1/calendars/events/reject',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				calendar_event_id: z.string(),
				message: z.string().optional(),
				notify_submitter: z.boolean().optional(),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'ticketTypes.create': define(
		'POST',
		'/v1/events/ticket-types/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				name: z.string().min(1).max(30),
				require_approval: z.boolean().optional(),
				is_hidden: z.boolean().optional(),
				description: z.union([z.string().max(1000), z.null()]).optional(),
				valid_start_at: z
					.union([
						z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
						z.null(),
					])
					.optional(),
				valid_end_at: z
					.union([
						z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
						z.null(),
					])
					.optional(),
				max_capacity: z.number().nullable().optional(),
				max_per_guest: z.number().nullable().optional(),
				tint_color: z.union([z.string(), z.null()]).optional(),
				type: z.enum(['free', 'paid']),
				cents: z
					.union([z.int().min(0).max(9007199254740991), z.null()])
					.optional(),
				currency: z.string().nullable().optional(),
				is_flexible: z.boolean().optional(),
				min_cents: z
					.union([z.int().min(0).max(9007199254740991), z.null()])
					.optional(),
			}),
		},
		z.looseObject({
			name: z.string().nullish(),
			require_approval: z.boolean().nullish(),
			is_hidden: z.boolean().nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			valid_start_at: z.union([z.string(), z.null()]).nullish(),
			valid_end_at: z.union([z.string(), z.null()]).nullish(),
			max_capacity: z.number().nullable().nullish(),
			max_per_guest: z.number().nullable().nullish(),
			tint_color: z.union([z.string(), z.null()]).nullish(),
			type: z.string().nullish(),
			cents: z.union([z.number(), z.null()]).nullish(),
			currency: z.string().nullable().nullish(),
			is_flexible: z.boolean().nullish(),
			min_cents: z.union([z.number(), z.null()]).nullish(),
			id: z.string().nullish(),
		}),
		{ body: true },
	),
	'ticketTypes.update': define(
		'POST',
		'/v1/events/ticket-types/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_ticket_type_id: z.string(),
				name: z.string().min(1).max(30).optional(),
				require_approval: z.boolean().optional(),
				is_hidden: z.boolean().optional(),
				description: z.union([z.string().max(1000), z.null()]).optional(),
				valid_start_at: z
					.union([
						z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
						z.null(),
					])
					.optional(),
				valid_end_at: z
					.union([
						z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
						z.null(),
					])
					.optional(),
				max_capacity: z.number().nullable().optional(),
				max_per_guest: z.number().nullable().optional(),
				tint_color: z.union([z.string(), z.null()]).optional(),
				type: z.enum(['free', 'paid']).optional(),
				cents: z
					.union([z.int().min(0).max(9007199254740991), z.null()])
					.optional(),
				currency: z.string().nullable().optional(),
				is_flexible: z.boolean().optional(),
				min_cents: z
					.union([z.int().min(0).max(9007199254740991), z.null()])
					.optional(),
			}),
		},
		z.looseObject({
			name: z.string().nullish(),
			require_approval: z.boolean().nullish(),
			is_hidden: z.boolean().nullish(),
			description: z.union([z.string(), z.null()]).nullish(),
			valid_start_at: z.union([z.string(), z.null()]).nullish(),
			valid_end_at: z.union([z.string(), z.null()]).nullish(),
			max_capacity: z.number().nullable().nullish(),
			max_per_guest: z.number().nullable().nullish(),
			tint_color: z.union([z.string(), z.null()]).nullish(),
			type: z.string().nullish(),
			cents: z.union([z.number(), z.null()]).nullish(),
			currency: z.string().nullable().nullish(),
			is_flexible: z.boolean().nullish(),
			min_cents: z.union([z.number(), z.null()]).nullish(),
			id: z.string().nullish(),
		}),
		{ body: true },
	),
	'ticketTypes.delete': define(
		'POST',
		'/v1/events/ticket-types/delete',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ event_ticket_type_id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'blasts.create': define(
		'POST',
		'/v1/events/blasts/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				recipient_groups: z
					.array(
						z.strictObject({
							status: z.enum([
								'approved',
								'checked_in',
								'pending_approval',
								'waitlist',
								'invited',
							]),
							event_ticket_type_id: z.string().nullable().optional(),
						}),
					)
					.min(1)
					.optional(),
				scheduled_for: z.iso.datetime({ offset: true }).optional(),
				subject: z.union([z.string().max(200), z.null()]).optional(),
				content_md: z.string().min(1),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			event_id: z.string().nullish(),
			subject: z.string().nullable().nullish(),
			content_md: z.string().nullish(),
			status: z.string().nullish(),
			scheduled_for: z.string().nullish(),
			sent_at: z.union([z.string(), z.null()]).nullish(),
			recipient_groups: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						event_ticket_type_id: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			recipient_count: z.number().nullish(),
			email_open_count: z.number().nullish(),
			sender: z
				.looseObject({
					type: z.string().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullish(),
			can_edit: z.boolean().nullish(),
			can_reschedule: z.boolean().nullish(),
		}),
		{ body: true },
	),
	'blasts.update': define(
		'POST',
		'/v1/events/blasts/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				blast_id: z.string(),
				recipient_groups: z
					.array(
						z.strictObject({
							status: z.enum([
								'approved',
								'checked_in',
								'pending_approval',
								'waitlist',
								'invited',
							]),
							event_ticket_type_id: z.string().nullable().optional(),
						}),
					)
					.min(1)
					.optional(),
				scheduled_for: z.iso.datetime({ offset: true }).optional(),
				subject: z.union([z.string().max(200), z.null()]).optional(),
				content_md: z.string().min(1).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			event_id: z.string().nullish(),
			subject: z.string().nullable().nullish(),
			content_md: z.string().nullish(),
			status: z.string().nullish(),
			scheduled_for: z.string().nullish(),
			sent_at: z.union([z.string(), z.null()]).nullish(),
			recipient_groups: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						event_ticket_type_id: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			recipient_count: z.number().nullish(),
			email_open_count: z.number().nullish(),
			sender: z
				.looseObject({
					type: z.string().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullish(),
			can_edit: z.boolean().nullish(),
			can_reschedule: z.boolean().nullish(),
		}),
		{ body: true },
	),
	'blasts.delete': define(
		'POST',
		'/v1/events/blasts/delete',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ blast_id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'membershipMembers.add': define(
		'POST',
		'/v1/memberships/members/add',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				email: z.email(),
				membership_tier_id: z.string(),
				registration_answers: z
					.array(
						z.union([
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.boolean(),
								question_type: z.literal('agree-check'),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								job_title_label: z.string().nullable().optional(),
								value: z.strictObject({
									company: z.string().nullable().optional(),
									job_title: z.string().nullable().optional(),
								}),
								question_type: z.literal('company'),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.string().nullable(),
								question_type: z.literal('phone-number'),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.string().nullable(),
								question_type: z.literal('select'),
								multiple: z.union([z.literal(false), z.null()]).optional(),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.union([z.array(z.string()), z.null()]),
								question_type: z.literal('select'),
								multiple: z.literal(true),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.union([
									z.union([z.string(), z.literal(true)]),
									z.null(),
								]),
								question_type: z.literal('terms'),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.string().nullable(),
								question_type: z.union([
									z.literal('github'),
									z.literal('instagram'),
									z.literal('linkedin'),
									z.literal('telegram'),
									z.literal('text'),
									z.literal('twitter'),
									z.literal('youtube'),
								]),
								multiline: z.boolean().nullable().optional(),
							}),
							z.strictObject({
								label: z.string(),
								question_id: z.string(),
								value: z.string().nullable(),
								question_type: z.literal('url'),
							}),
						]),
					)
					.optional(),
				skip_payment: z.boolean().optional(),
			}),
		},
		z.looseObject({
			membership_id: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: true },
	),
	'membershipMembers.updateStatus': define(
		'POST',
		'/v1/memberships/members/update-status',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				user_id: z.string(),
				status: z.enum(['approved', 'declined']),
			}),
		},
		z.looseObject({}),
		{ body: true },
	),
	'webhooks.create': define(
		'POST',
		'/v2/webhooks/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				url: z.string(),
				event_types: z
					.array(
						z.enum([
							'*',
							'calendar.event.added',
							'calendar.event.submitted',
							'calendar.person.subscribed',
							'calendar.person.unsubscribed',
							'event.canceled',
							'event.created',
							'event.updated',
							'guest.registered',
							'guest.refunded',
							'guest.updated',
							'ticket.registered',
						]),
					)
					.min(1),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			event_types: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ body: true },
	),
	'webhooks.update': define(
		'POST',
		'/v2/webhooks/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				id: z.string(),
				event_types: z
					.array(
						z.enum([
							'*',
							'calendar.event.added',
							'calendar.event.submitted',
							'calendar.person.subscribed',
							'calendar.person.unsubscribed',
							'event.canceled',
							'event.created',
							'event.updated',
							'guest.registered',
							'guest.refunded',
							'guest.updated',
							'ticket.registered',
						]),
					)
					.min(1)
					.optional(),
				status: z.enum(['active', 'paused']).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			event_types: z.array(z.string()).nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
		{ body: true },
	),
	'webhooks.delete': define(
		'POST',
		'/v1/webhooks/delete',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
	'events.cancel': define(
		'POST',
		'/v1/events/cancel',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				event_id: z.string(),
				should_refund: z.boolean().optional(),
			}),
		},
		z.looseObject({}),
		{ cancel: true, body: true },
	),
	'admins.add': define(
		'POST',
		'/v1/calendars/admins/add',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ emails: z.array(z.string()).min(1).max(20) }),
		},
		z.looseObject({
			entries: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						avatar_url: z.string().nullish(),
						email: z.string().nullish(),
						first_name: z.string().nullable().nullish(),
						last_name: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: true },
	),
	'calendars.update': define(
		'POST',
		'/v1/calendars/update',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				calendar_id: z.string(),
				name: z.string().optional(),
				launch_status: z
					.enum(['launched', 'coming-soon', 'archived'])
					.optional(),
				slug: z.string().optional(),
				description: z.string().optional(),
				avatar_url: z.url({ protocol: /^https?$/ }).optional(),
				tint_color: z.string().optional(),
				website: z.string().nullable().optional(),
				instagram_handle: z.string().nullable().optional(),
				twitter_handle: z.string().nullable().optional(),
				youtube_handle: z.string().nullable().optional(),
				tiktok_handle: z.string().nullable().optional(),
				linkedin_handle: z.string().nullable().optional(),
				location: z
					.union([
						z.union([
							z.strictObject({
								type: z.literal('google'),
								place_id: z.string().min(1),
							}),
							z.strictObject({
								type: z.literal('lookup'),
								query: z.string().min(1),
							}),
						]),
						z.null(),
					])
					.optional(),
				event_defaults: z
					.strictObject({
						visibility: z
							.enum(['public', 'members-only', 'private'])
							.optional(),
						show_guest_list: z.boolean().optional(),
						feedback_email: z.strictObject({ enabled: z.boolean() }).optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			launch_status: z.string().nullish(),
			tint_color: z.union([z.string(), z.null()]).nullish(),
			name: z.string().nullish(),
			slug: z.string().nullable().nullish(),
			avatar_url: z.string().nullable().nullish(),
			url: z.string().nullish(),
			description: z.string().nullable().nullish(),
			social_image_url: z.string().nullable().nullish(),
			cover_image_url: z.string().nullable().nullish(),
			is_personal: z.boolean().nullish(),
			location: z
				.union([
					z.looseObject({
						city: z.string().nullish(),
						region: z.string().nullable().nullish(),
						country: z.string().nullable().nullish(),
						country_code: z.string().nullable().nullish(),
						timezone: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			coordinate: z
				.union([
					z.looseObject({
						longitude: z.number().nullish(),
						latitude: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			instagram_handle: z.string().nullable().nullish(),
			twitter_handle: z.string().nullable().nullish(),
			youtube_handle: z.string().nullable().nullish(),
			tiktok_handle: z.string().nullable().nullish(),
			linkedin_handle: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			event_defaults: z
				.looseObject({
					visibility: z.string().nullish(),
					show_guest_list: z.boolean().nullish(),
					feedback_email: z
						.looseObject({ enabled: z.boolean().nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{ body: true },
	),
	'organizationCalendars.create': define(
		'POST',
		'/v2/organizations/calendars/create',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({
				name: z.string(),
				slug: z.string().optional(),
				description: z.string().optional(),
				avatar_url: z.url({ protocol: /^https?$/ }).optional(),
				tint_color: z.string().optional(),
				launch_status: z
					.enum(['launched', 'coming-soon', 'archived'])
					.optional(),
				website: z.string().nullable().optional(),
				instagram_handle: z.string().nullable().optional(),
				twitter_handle: z.string().nullable().optional(),
				youtube_handle: z.string().nullable().optional(),
				tiktok_handle: z.string().nullable().optional(),
				linkedin_handle: z.string().nullable().optional(),
				location: z
					.union([
						z.strictObject({
							type: z.literal('google'),
							place_id: z.string().min(1),
						}),
						z.strictObject({
							type: z.literal('lookup'),
							query: z.string().min(1),
						}),
					])
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			launch_status: z.string().nullish(),
			tint_color: z.union([z.string(), z.null()]).nullish(),
			name: z.string().nullish(),
			slug: z.string().nullable().nullish(),
			avatar_url: z.string().nullable().nullish(),
			url: z.string().nullish(),
			description: z.string().nullable().nullish(),
			social_image_url: z.string().nullable().nullish(),
			cover_image_url: z.string().nullable().nullish(),
			is_personal: z.boolean().nullish(),
			location: z
				.union([
					z.looseObject({
						city: z.string().nullish(),
						region: z.string().nullable().nullish(),
						country: z.string().nullable().nullish(),
						country_code: z.string().nullable().nullish(),
						timezone: z.string().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			coordinate: z
				.union([
					z.looseObject({
						longitude: z.number().nullish(),
						latitude: z.number().nullish(),
					}),
					z.null(),
				])
				.nullish(),
			instagram_handle: z.string().nullable().nullish(),
			twitter_handle: z.string().nullable().nullish(),
			youtube_handle: z.string().nullable().nullish(),
			tiktok_handle: z.string().nullable().nullish(),
			linkedin_handle: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
		}),
		{ body: true },
	),
	'organizationEvents.transferCalendar': define(
		'POST',
		'/v1/organizations/events/transfer-calendar',
		{
			calendarId: z
				.string()
				.regex(/^cal-[\w-]+$/)
				.optional(),
			body: z.strictObject({ event_id: z.string(), calendar_id: z.string() }),
		},
		z.looseObject({}),
		{ body: true },
	),
} as const;
export const endpoints = {
	events: {
		get: operations['events.get'].endpoint,
		create: operations['events.create'].endpoint,
		update: operations['events.update'].endpoint,
		cancel: operations['events.cancel'].endpoint,
	},
	calendars: {
		get: operations['calendars.get'].endpoint,
		update: operations['calendars.update'].endpoint,
	},
	calendarEvents: {
		list: operations['calendarEvents.list'].endpoint,
		lookup: operations['calendarEvents.lookup'].endpoint,
		add: operations['calendarEvents.add'].endpoint,
		approve: operations['calendarEvents.approve'].endpoint,
		reject: operations['calendarEvents.reject'].endpoint,
	},
	guests: {
		get: operations['guests.get'].endpoint,
		list: operations['guests.list'].endpoint,
		updateStatus: operations['guests.updateStatus'].endpoint,
		updateTickets: operations['guests.updateTickets'].endpoint,
		sendInvites: operations['guests.sendInvites'].endpoint,
		add: operations['guests.add'].endpoint,
	},
	users: {
		getSelf: operations['users.getSelf'].endpoint,
	},
	apiKeys: {
		getSelf: operations['apiKeys.getSelf'].endpoint,
	},
	contactTags: {
		list: operations['contactTags.list'].endpoint,
		create: operations['contactTags.create'].endpoint,
		update: operations['contactTags.update'].endpoint,
		delete: operations['contactTags.delete'].endpoint,
		apply: operations['contactTags.apply'].endpoint,
		unapply: operations['contactTags.unapply'].endpoint,
	},
	eventTags: {
		list: operations['eventTags.list'].endpoint,
		create: operations['eventTags.create'].endpoint,
		update: operations['eventTags.update'].endpoint,
		delete: operations['eventTags.delete'].endpoint,
		apply: operations['eventTags.apply'].endpoint,
		unapply: operations['eventTags.unapply'].endpoint,
	},
	admins: {
		list: operations['admins.list'].endpoint,
		add: operations['admins.add'].endpoint,
	},
	entities: {
		lookup: operations['entities.lookup'].endpoint,
	},
	places: {
		search: operations['places.search'].endpoint,
	},
	images: {
		search: operations['images.search'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		import: operations['contacts.import'].endpoint,
		block: operations['contacts.block'].endpoint,
		remove: operations['contacts.remove'].endpoint,
		restore: operations['contacts.restore'].endpoint,
	},
	coupons: {
		list: operations['coupons.list'].endpoint,
		create: operations['coupons.create'].endpoint,
		update: operations['coupons.update'].endpoint,
	},
	calendarCoupons: {
		list: operations['calendarCoupons.list'].endpoint,
		create: operations['calendarCoupons.create'].endpoint,
		update: operations['calendarCoupons.update'].endpoint,
	},
	ticketTypes: {
		list: operations['ticketTypes.list'].endpoint,
		get: operations['ticketTypes.get'].endpoint,
		create: operations['ticketTypes.create'].endpoint,
		update: operations['ticketTypes.update'].endpoint,
		delete: operations['ticketTypes.delete'].endpoint,
	},
	blasts: {
		list: operations['blasts.list'].endpoint,
		get: operations['blasts.get'].endpoint,
		create: operations['blasts.create'].endpoint,
		update: operations['blasts.update'].endpoint,
		delete: operations['blasts.delete'].endpoint,
	},
	membershipTiers: {
		list: operations['membershipTiers.list'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		get: operations['webhooks.get'].endpoint,
		create: operations['webhooks.create'].endpoint,
		update: operations['webhooks.update'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
	organizationAdmins: {
		list: operations['organizationAdmins.list'].endpoint,
	},
	organizationCalendars: {
		list: operations['organizationCalendars.list'].endpoint,
		create: operations['organizationCalendars.create'].endpoint,
	},
	organizationEvents: {
		list: operations['organizationEvents.list'].endpoint,
		transferCalendar:
			operations['organizationEvents.transferCalendar'].endpoint,
	},
	hosts: {
		add: operations['hosts.add'].endpoint,
		update: operations['hosts.update'].endpoint,
		remove: operations['hosts.remove'].endpoint,
	},
	membershipMembers: {
		add: operations['membershipMembers.add'].endpoint,
		updateStatus: operations['membershipMembers.updateStatus'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'events.get': {
		input: operations['events.get'].input,
		output: operations['events.get'].output,
	},
	'calendars.get': {
		input: operations['calendars.get'].input,
		output: operations['calendars.get'].output,
	},
	'calendarEvents.list': {
		input: operations['calendarEvents.list'].input,
		output: operations['calendarEvents.list'].output,
	},
	'guests.get': {
		input: operations['guests.get'].input,
		output: operations['guests.get'].output,
	},
	'guests.list': {
		input: operations['guests.list'].input,
		output: operations['guests.list'].output,
	},
	'users.getSelf': {
		input: operations['users.getSelf'].input,
		output: operations['users.getSelf'].output,
	},
	'apiKeys.getSelf': {
		input: operations['apiKeys.getSelf'].input,
		output: operations['apiKeys.getSelf'].output,
	},
	'contactTags.list': {
		input: operations['contactTags.list'].input,
		output: operations['contactTags.list'].output,
	},
	'eventTags.list': {
		input: operations['eventTags.list'].input,
		output: operations['eventTags.list'].output,
	},
	'admins.list': {
		input: operations['admins.list'].input,
		output: operations['admins.list'].output,
	},
	'entities.lookup': {
		input: operations['entities.lookup'].input,
		output: operations['entities.lookup'].output,
	},
	'places.search': {
		input: operations['places.search'].input,
		output: operations['places.search'].output,
	},
	'images.search': {
		input: operations['images.search'].input,
		output: operations['images.search'].output,
	},
	'calendarEvents.lookup': {
		input: operations['calendarEvents.lookup'].input,
		output: operations['calendarEvents.lookup'].output,
	},
	'contacts.list': {
		input: operations['contacts.list'].input,
		output: operations['contacts.list'].output,
	},
	'coupons.list': {
		input: operations['coupons.list'].input,
		output: operations['coupons.list'].output,
	},
	'calendarCoupons.list': {
		input: operations['calendarCoupons.list'].input,
		output: operations['calendarCoupons.list'].output,
	},
	'ticketTypes.list': {
		input: operations['ticketTypes.list'].input,
		output: operations['ticketTypes.list'].output,
	},
	'ticketTypes.get': {
		input: operations['ticketTypes.get'].input,
		output: operations['ticketTypes.get'].output,
	},
	'blasts.list': {
		input: operations['blasts.list'].input,
		output: operations['blasts.list'].output,
	},
	'blasts.get': {
		input: operations['blasts.get'].input,
		output: operations['blasts.get'].output,
	},
	'membershipTiers.list': {
		input: operations['membershipTiers.list'].input,
		output: operations['membershipTiers.list'].output,
	},
	'webhooks.list': {
		input: operations['webhooks.list'].input,
		output: operations['webhooks.list'].output,
	},
	'webhooks.get': {
		input: operations['webhooks.get'].input,
		output: operations['webhooks.get'].output,
	},
	'organizationAdmins.list': {
		input: operations['organizationAdmins.list'].input,
		output: operations['organizationAdmins.list'].output,
	},
	'organizationCalendars.list': {
		input: operations['organizationCalendars.list'].input,
		output: operations['organizationCalendars.list'].output,
	},
	'organizationEvents.list': {
		input: operations['organizationEvents.list'].input,
		output: operations['organizationEvents.list'].output,
	},
	'events.create': {
		input: operations['events.create'].input,
		output: operations['events.create'].output,
	},
	'events.update': {
		input: operations['events.update'].input,
		output: operations['events.update'].output,
	},
	'guests.updateStatus': {
		input: operations['guests.updateStatus'].input,
		output: operations['guests.updateStatus'].output,
	},
	'guests.updateTickets': {
		input: operations['guests.updateTickets'].input,
		output: operations['guests.updateTickets'].output,
	},
	'guests.sendInvites': {
		input: operations['guests.sendInvites'].input,
		output: operations['guests.sendInvites'].output,
	},
	'guests.add': {
		input: operations['guests.add'].input,
		output: operations['guests.add'].output,
	},
	'hosts.add': {
		input: operations['hosts.add'].input,
		output: operations['hosts.add'].output,
	},
	'hosts.update': {
		input: operations['hosts.update'].input,
		output: operations['hosts.update'].output,
	},
	'hosts.remove': {
		input: operations['hosts.remove'].input,
		output: operations['hosts.remove'].output,
	},
	'coupons.create': {
		input: operations['coupons.create'].input,
		output: operations['coupons.create'].output,
	},
	'coupons.update': {
		input: operations['coupons.update'].input,
		output: operations['coupons.update'].output,
	},
	'calendarCoupons.create': {
		input: operations['calendarCoupons.create'].input,
		output: operations['calendarCoupons.create'].output,
	},
	'calendarCoupons.update': {
		input: operations['calendarCoupons.update'].input,
		output: operations['calendarCoupons.update'].output,
	},
	'contacts.import': {
		input: operations['contacts.import'].input,
		output: operations['contacts.import'].output,
	},
	'contacts.block': {
		input: operations['contacts.block'].input,
		output: operations['contacts.block'].output,
	},
	'contacts.remove': {
		input: operations['contacts.remove'].input,
		output: operations['contacts.remove'].output,
	},
	'contacts.restore': {
		input: operations['contacts.restore'].input,
		output: operations['contacts.restore'].output,
	},
	'contactTags.create': {
		input: operations['contactTags.create'].input,
		output: operations['contactTags.create'].output,
	},
	'contactTags.update': {
		input: operations['contactTags.update'].input,
		output: operations['contactTags.update'].output,
	},
	'contactTags.delete': {
		input: operations['contactTags.delete'].input,
		output: operations['contactTags.delete'].output,
	},
	'contactTags.apply': {
		input: operations['contactTags.apply'].input,
		output: operations['contactTags.apply'].output,
	},
	'contactTags.unapply': {
		input: operations['contactTags.unapply'].input,
		output: operations['contactTags.unapply'].output,
	},
	'eventTags.create': {
		input: operations['eventTags.create'].input,
		output: operations['eventTags.create'].output,
	},
	'eventTags.update': {
		input: operations['eventTags.update'].input,
		output: operations['eventTags.update'].output,
	},
	'eventTags.delete': {
		input: operations['eventTags.delete'].input,
		output: operations['eventTags.delete'].output,
	},
	'eventTags.apply': {
		input: operations['eventTags.apply'].input,
		output: operations['eventTags.apply'].output,
	},
	'eventTags.unapply': {
		input: operations['eventTags.unapply'].input,
		output: operations['eventTags.unapply'].output,
	},
	'calendarEvents.add': {
		input: operations['calendarEvents.add'].input,
		output: operations['calendarEvents.add'].output,
	},
	'calendarEvents.approve': {
		input: operations['calendarEvents.approve'].input,
		output: operations['calendarEvents.approve'].output,
	},
	'calendarEvents.reject': {
		input: operations['calendarEvents.reject'].input,
		output: operations['calendarEvents.reject'].output,
	},
	'ticketTypes.create': {
		input: operations['ticketTypes.create'].input,
		output: operations['ticketTypes.create'].output,
	},
	'ticketTypes.update': {
		input: operations['ticketTypes.update'].input,
		output: operations['ticketTypes.update'].output,
	},
	'ticketTypes.delete': {
		input: operations['ticketTypes.delete'].input,
		output: operations['ticketTypes.delete'].output,
	},
	'blasts.create': {
		input: operations['blasts.create'].input,
		output: operations['blasts.create'].output,
	},
	'blasts.update': {
		input: operations['blasts.update'].input,
		output: operations['blasts.update'].output,
	},
	'blasts.delete': {
		input: operations['blasts.delete'].input,
		output: operations['blasts.delete'].output,
	},
	'membershipMembers.add': {
		input: operations['membershipMembers.add'].input,
		output: operations['membershipMembers.add'].output,
	},
	'membershipMembers.updateStatus': {
		input: operations['membershipMembers.updateStatus'].input,
		output: operations['membershipMembers.updateStatus'].output,
	},
	'webhooks.create': {
		input: operations['webhooks.create'].input,
		output: operations['webhooks.create'].output,
	},
	'webhooks.update': {
		input: operations['webhooks.update'].input,
		output: operations['webhooks.update'].output,
	},
	'webhooks.delete': {
		input: operations['webhooks.delete'].input,
		output: operations['webhooks.delete'].output,
	},
	'events.cancel': {
		input: operations['events.cancel'].input,
		output: operations['events.cancel'].output,
	},
	'admins.add': {
		input: operations['admins.add'].input,
		output: operations['admins.add'].output,
	},
	'calendars.update': {
		input: operations['calendars.update'].input,
		output: operations['calendars.update'].output,
	},
	'organizationCalendars.create': {
		input: operations['organizationCalendars.create'].input,
		output: operations['organizationCalendars.create'].output,
	},
	'organizationEvents.transferCalendar': {
		input: operations['organizationEvents.transferCalendar'].input,
		output: operations['organizationEvents.transferCalendar'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'events.get': {
		riskLevel: 'read',
		description: 'Return details about an event.',
	},
	'calendars.get': {
		riskLevel: 'read',
		description: 'Get information about the calendar.',
	},
	'calendarEvents.list': {
		riskLevel: 'read',
		description:
			'Every event and API key on Luma is managed by a [Luma Calendar](https://help.luma.com/p/luma-calendar-overview).',
	},
	'guests.get': {
		riskLevel: 'read',
		description:
			'Get detailed information for an event guest by looking them up by their ID.',
	},
	'guests.list': {
		riskLevel: 'read',
		description:
			'Get list of guests who have registered or been invited to an event.',
	},
	'users.getSelf': {
		riskLevel: 'read',
		description:
			'Deprecated for API keys: returns the user who created the key, who isn’t necessarily the one acting.',
	},
	'apiKeys.getSelf': {
		riskLevel: 'read',
		description:
			'Get the API key making the request: what it can access, the calendar this request acts on, and who its requests act as.',
	},
	'contactTags.list': {
		riskLevel: 'read',
		description: 'List Contact Tags in Luma.',
	},
	'eventTags.list': {
		riskLevel: 'read',
		description: 'List Event Tags in Luma.',
	},
	'admins.list': {
		riskLevel: 'read',
		description: 'List all admins for the calendar.',
	},
	'entities.lookup': {
		riskLevel: 'read',
		description:
			'Look up an event or calendar by its slug, Luma URL, or permanent public path such as `event/evt-...`, `e/evt-...`, or `calendar/cal-...`.',
	},
	'places.search': {
		riskLevel: 'read',
		description: 'Search Google Maps for a place and get up to 5 candidates.',
	},
	'images.search': {
		riskLevel: 'read',
		description:
			'Search Luma’s gallery of stock event cover images by keyword.',
	},
	'calendarEvents.lookup': {
		riskLevel: 'read',
		description: 'See if an event already exists on the calendar.',
	},
	'contacts.list': { riskLevel: 'read', description: 'List Contacts in Luma.' },
	'coupons.list': {
		riskLevel: 'read',
		description: 'List all coupons that have been created for an event.',
	},
	'calendarCoupons.list': {
		riskLevel: 'read',
		description: 'List all coupons that have been created for a calendar.',
	},
	'ticketTypes.list': {
		riskLevel: 'read',
		description: 'List all ticket types for an event.',
	},
	'ticketTypes.get': {
		riskLevel: 'read',
		description: 'Get a single ticket type by ID.',
	},
	'blasts.list': {
		riskLevel: 'read',
		description:
			'List the blasts (emails to guests) on an event, newest first.',
	},
	'blasts.get': { riskLevel: 'read', description: 'Get Blast in Luma.' },
	'membershipTiers.list': {
		riskLevel: 'read',
		description:
			"List the calendar's membership tiers, including hidden ones (see is_hidden).",
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List all webhook endpoints for the calendar.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get details about a specific webhook endpoint.',
	},
	'organizationAdmins.list': {
		riskLevel: 'read',
		description: 'List all admins for the organization.',
	},
	'organizationCalendars.list': {
		riskLevel: 'read',
		description: 'List all calendars belonging to the organization.',
	},
	'organizationEvents.list': {
		riskLevel: 'read',
		description:
			'List all events across all calendars belonging to the organization.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			'Events created with a team calendar or organization API key have no host, so no one hosting the event gets notified about registrations (guests still get their confirmations).',
	},
	'events.update': {
		riskLevel: 'destructive',
		description:
			'Update an event. Changes to the time or location can notify guests.',
	},
	'guests.updateStatus': {
		riskLevel: 'destructive',
		description: 'Update a guest’s status.',
	},
	'guests.updateTickets': {
		riskLevel: 'destructive',
		description: 'Add or remove tickets from an existing guest.',
	},
	'guests.sendInvites': {
		riskLevel: 'destructive',
		description: 'Send guests an invite to an event.',
	},
	'guests.add': {
		riskLevel: 'destructive',
		description: 'Add guests to the event.',
	},
	'hosts.add': {
		riskLevel: 'destructive',
		description: 'Add a host to an event and send a calendar invitation.',
	},
	'hosts.update': {
		riskLevel: 'write',
		description:
			"Update a host's permissions, visibility, or display order on an event.",
	},
	'hosts.remove': {
		riskLevel: 'destructive',
		description: 'Remove a host from an event.',
	},
	'coupons.create': {
		riskLevel: 'write',
		description:
			'Create a coupon that can be applied when a guest is registering for an event.',
	},
	'coupons.update': {
		riskLevel: 'write',
		description: 'Update Coupon in Luma.',
	},
	'calendarCoupons.create': {
		riskLevel: 'write',
		description:
			'Create a coupon that can be applied to any event that is managed by the calendar.',
	},
	'calendarCoupons.update': {
		riskLevel: 'write',
		description: 'Update Coupon in Luma.',
	},
	'contacts.import': {
		riskLevel: 'write',
		description:
			'Import contacts to your calendar to easily invite them to events and send them newsletters.',
	},
	'contacts.block': {
		riskLevel: 'destructive',
		description:
			'Block a contact so they can’t follow your calendar or join its events.',
	},
	'contacts.remove': {
		riskLevel: 'destructive',
		description: 'Remove a contact from your calendar.',
	},
	'contacts.restore': {
		riskLevel: 'write',
		description:
			'Restore a blocked or removed contact, returning them to your active contacts.',
	},
	'contactTags.create': {
		riskLevel: 'write',
		description: 'Create Contact Tag in Luma.',
	},
	'contactTags.update': {
		riskLevel: 'write',
		description: 'Update Contact Tag in Luma.',
	},
	'contactTags.delete': {
		riskLevel: 'destructive',
		description: 'Delete Contact Tag in Luma.',
	},
	'contactTags.apply': {
		riskLevel: 'write',
		description: 'Apply a tag to existing calendar contacts.',
	},
	'contactTags.unapply': {
		riskLevel: 'write',
		description: 'Unapply a tag from calendar contacts.',
	},
	'eventTags.create': {
		riskLevel: 'write',
		description: 'Create an event tag on the calendar.',
	},
	'eventTags.update': {
		riskLevel: 'write',
		description: 'Update Event Tag in Luma.',
	},
	'eventTags.delete': {
		riskLevel: 'destructive',
		description: 'Delete Event Tag in Luma.',
	},
	'eventTags.apply': {
		riskLevel: 'write',
		description:
			'Apply a tag to events on the calendar, including external events.',
	},
	'eventTags.unapply': {
		riskLevel: 'write',
		description:
			'Unapply a tag from events on the calendar, including external events.',
	},
	'calendarEvents.add': {
		riskLevel: 'write',
		description:
			'Add or submit an existing event (on Luma or on an external platform) to the Luma calendar.',
	},
	'calendarEvents.approve': {
		riskLevel: 'write',
		description: 'Approve a pending event submission on your calendar.',
	},
	'calendarEvents.reject': {
		riskLevel: 'destructive',
		description: 'Reject a pending event submission on your calendar.',
	},
	'ticketTypes.create': {
		riskLevel: 'write',
		description: 'Create a new ticket type for an event.',
	},
	'ticketTypes.update': {
		riskLevel: 'write',
		description: 'Update an existing ticket type configuration.',
	},
	'ticketTypes.delete': {
		riskLevel: 'destructive',
		description: 'Soft delete a ticket type.',
	},
	'blasts.create': {
		riskLevel: 'destructive',
		description:
			"Email a message to an event's guests now, or at `scheduled_for`.",
	},
	'blasts.update': {
		riskLevel: 'destructive',
		description: 'Update Blast in Luma.',
	},
	'blasts.delete': {
		riskLevel: 'destructive',
		description: 'Delete Blast in Luma.',
	},
	'membershipMembers.add': {
		riskLevel: 'destructive',
		description: 'Add a user to a membership tier and send its welcome email.',
	},
	'membershipMembers.updateStatus': {
		riskLevel: 'destructive',
		description: "Update a member's membership status.",
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Create a new webhook endpoint to receive event notifications.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			"Update a webhook endpoint's event types or status (active/paused).",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a webhook endpoint.',
	},
	'events.cancel': {
		riskLevel: 'destructive',
		description:
			'Permanently cancel an event, notify guests, and refund paid guests when requested.',
	},
	'admins.add': {
		riskLevel: 'destructive',
		description: 'Add admins to the calendar.',
	},
	'calendars.update': {
		riskLevel: 'write',
		description: "Update a calendar's settings.",
	},
	'organizationCalendars.create': {
		riskLevel: 'write',
		description: 'Create a new calendar within the organization.',
	},
	'organizationEvents.transferCalendar': {
		riskLevel: 'destructive',
		description:
			'Transfer an event from its current managing calendar to a different calendar within the organization.',
	},
} as const;
