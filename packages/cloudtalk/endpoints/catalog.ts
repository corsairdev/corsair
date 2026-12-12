// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

const operations = {
	'agents.list': define(
		'GET',
		'/agents/index.json',
		{
			id: z.int().optional(),
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
			associated_number: z.string().optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								Agent: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										firstname: z.unknown().nullish(),
										lastname: z.unknown().nullish(),
										email: z.unknown().nullish(),
										pass: z.unknown().nullish(),
										daily_price_limit: z.unknown().nullish(),
										is_daily_limit_ok: z.unknown().nullish(),
										status_outbound: z.unknown().nullish(),
										availability_status: z.unknown().nullish(),
										extension: z.unknown().nullish(),
										call_number_id: z.unknown().nullish(),
										default_number: z.unknown().nullish(),
										associated_numbers: z.unknown().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ query: ['id', 'limit', 'page', 'associated_number'], server: 'legacy' },
	),
	'agents.addAnAgent': define(
		'PUT',
		'/agents/add.json',
		{
			body: z.strictObject({
				firstname: z.string(),
				lastname: z.string(),
				email: z.email(),
				pass: z.string(),
				status_outbound: z.boolean().optional(),
				daily_price_limit: z.int().min(1).max(200).optional(),
				extension: z.int().min(1000).max(9999).optional(),
				call_number_id: z.int().min(1).optional(),
			}),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z
						.looseObject({ id: z.union([z.number(), z.string()]).nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'agents.editAnAgent': define(
		'POST',
		'/agents/edit/{agentId}.json',
		{
			agentId: z.int(),
			body: z.strictObject({
				firstname: z.string(),
				lastname: z.string(),
				email: z.email(),
				status_outbound: z.boolean().optional(),
				daily_price_limit: z.int().min(1).max(200).optional(),
				call_number_id: z.int().min(1).optional(),
			}),
		},
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'agents.deleteAnAgent': define(
		'DELETE',
		'/agents/delete/{agentId}.json',
		{ agentId: z.int() },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'groups.listGroups': define(
		'GET',
		'/groups/index.json',
		{
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								Groups: z
									.looseObject({
										id: z.unknown().nullish(),
										internal_name: z.unknown().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ query: ['limit', 'page'], server: 'legacy' },
	),
	'groups.addAgentToGroup': define(
		'PUT',
		'/groups/add.json',
		{ body: z.strictObject({ group_id: z.int(), agent_id: z.int() }) },
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z.looseObject({ id: z.number().nullish() }).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'groups.removeAgentFromGroup': define(
		'DELETE',
		'/groups/delete/{agent_id}.json',
		{ agent_id: z.int(), body: z.strictObject({ group_id: z.int() }) },
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z.looseObject({ id: z.number().nullish() }).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'bulks.contactActions': define(
		'POST',
		'/bulk/contacts.json',
		{
			body: z
				.array(
					z.strictObject({
						action: z.enum([
							'add_contact',
							'edit_contact',
							'delete_contact',
							'add_activity',
							'edit_activity',
							'delete_activity',
							'add_note',
							'edit_note',
							'delete_note',
						]),
						command_id: z.string(),
						data: z.union([
							z.strictObject({
								name: z.string().optional(),
								title: z.string().optional(),
								company: z.string().optional(),
								industry: z.string().optional(),
								website: z.string().optional(),
								address: z.string().optional(),
								city: z.string().optional(),
								zip: z.string().optional(),
								state: z.string().optional(),
								country_id: z.int().optional(),
								favorite_agent: z.int().optional(),
								ExternalUrl: z
									.array(
										z.strictObject({
											name: z.string().max(30).optional(),
											url: z.string().optional(),
										}),
									)
									.max(3)
									.optional(),
								ContactNumber: z
									.array(
										z.strictObject({
											public_number: z.union([z.string(), z.int()]).optional(),
										}),
									)
									.optional(),
								ContactEmail: z
									.array(z.strictObject({ email: z.email().optional() }))
									.optional(),
								ContactsTag: z
									.array(z.strictObject({ name: z.string().optional() }))
									.optional(),
								ContactAttribute: z
									.array(
										z.strictObject({
											attribute_id: z.int().optional(),
											value: z.string().max(255).optional(),
										}),
									)
									.optional(),
							}),
							z.strictObject({ id: z.int().optional() }),
							z.strictObject({
								id: z.int().optional(),
								name: z.string().optional(),
								title: z.string().optional(),
								company: z.string().optional(),
								industry: z.string().optional(),
								website: z.string().optional(),
								address: z.string().optional(),
								city: z.string().optional(),
								zip: z.string().optional(),
								state: z.string().optional(),
								country_id: z.int().optional(),
								favorite_agent: z.int().optional(),
								ExternalUrl: z
									.array(
										z.strictObject({
											name: z.string().max(30).optional(),
											url: z.string().optional(),
										}),
									)
									.max(3)
									.optional(),
								ContactNumber: z
									.array(
										z.strictObject({
											public_number: z.union([z.string(), z.int()]).optional(),
										}),
									)
									.optional(),
								ContactEmail: z
									.array(z.strictObject({ email: z.email().optional() }))
									.optional(),
								ContactsTag: z
									.array(z.strictObject({ name: z.string().optional() }))
									.optional(),
								ContactAttribute: z
									.array(
										z.strictObject({
											attribute_id: z.int().optional(),
											value: z.string().max(255).optional(),
										}),
									)
									.optional(),
							}),
							z.strictObject({
								name: z.string().optional(),
								contact_id: z.int().optional(),
								type: z
									.enum([
										'order',
										'task',
										'chat',
										'ticket',
										'other',
										'invoice',
										'proforma',
										'estimate',
										'cancel',
									])
									.optional(),
								activity_date: z.iso.datetime({ offset: true }).optional(),
								description: z.string().optional(),
								activity_author: z.string().optional(),
								external_id: z.int().optional(),
								external_url: z.string().optional(),
							}),
							z.strictObject({
								id: z.int().optional(),
								name: z.string().optional(),
								contact_id: z.int().optional(),
								type: z
									.enum([
										'order',
										'task',
										'chat',
										'ticket',
										'other',
										'invoice',
										'proforma',
										'estimate',
										'cancel',
									])
									.optional(),
								activity_date: z.iso.datetime({ offset: true }).optional(),
								description: z.string().optional(),
								activity_author: z.string().optional(),
								external_id: z.int().optional(),
								external_url: z.string().optional(),
							}),
							z.strictObject({
								contact_id: z.int().optional(),
								user_id: z.int().optional(),
								note: z.string().optional(),
							}),
							z.strictObject({
								id: z.int().optional(),
								contact_id: z.int().optional(),
								user_id: z.int().optional(),
								note: z.string().optional(),
							}),
						]),
					}),
				)
				.max(10),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								command_id: z.string().nullish(),
								status: z.number().nullish(),
								message: z.string().nullish(),
								data: z.looseObject({}).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'campaigns.listCampaigns': define(
		'GET',
		'/campaigns/index.json',
		{
			id: z.int().optional(),
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								Campaign: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										status: z.unknown().nullish(),
										has_schedule_date: z.unknown().nullish(),
										schedule_start_date: z.unknown().nullish(),
										schedule_start_time: z.unknown().nullish(),
										answer_wait_time: z.unknown().nullish(),
										after_call_dialing_auto: z.unknown().nullish(),
										after_call_time: z.unknown().nullish(),
										is_recording: z.unknown().nullish(),
										call_number_id: z.unknown().nullish(),
										call_script_id: z.unknown().nullish(),
										survey_id: z.unknown().nullish(),
										is_predictive: z.unknown().nullish(),
										calls_percentage: z.unknown().nullish(),
										attempts: z.unknown().nullish(),
										attempts_interval: z.unknown().nullish(),
									})
									.nullish(),
								Button: z.unknown().nullish(),
								Tag: z.unknown().nullish(),
								Group: z.unknown().nullish(),
								Agent: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ query: ['id', 'limit', 'page'], server: 'legacy' },
	),
	'campaigns.addCampaign': define(
		'PUT',
		'/campaigns/add.json',
		{
			body: z.strictObject({
				name: z.string(),
				status: z.string().optional(),
				has_schedule_date: z.boolean().optional(),
				schedule_start_date: z.iso.date().optional(),
				schedule_start_time: z.string().optional(),
				answer_wait_time: z.int().optional(),
				after_call_dialing_auto: z.boolean().optional(),
				after_call_time: z.int().optional(),
				is_recording: z.boolean().optional(),
				call_number_id: z.int().optional(),
				call_script_id: z.int().optional(),
				survey_id: z.int().optional(),
				is_predictive: z.int().optional(),
				calls_percentage: z.int().optional(),
				attempts: z.int().optional(),
				attempts_interval: z.int().optional(),
				Button: z.array(
					z.strictObject({
						title: z.string().optional(),
						type: z
							.enum([
								'successful_positive',
								'successful_negative',
								'rescheduled',
								'unsuccessful_call_again',
								'unsuccessful_do_not_call',
							])
							.optional(),
						color: z.string().optional(),
						description: z.string().optional(),
					}),
				),
				ContactsTag: z
					.array(z.strictObject({ id: z.int().optional() }))
					.optional(),
				Agent: z.array(z.strictObject({ id: z.int().optional() })).optional(),
				Group: z.array(z.strictObject({ id: z.int().optional() })).optional(),
			}),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z
						.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'campaigns.editCampaign': define(
		'POST',
		'/campaigns/edit/{id}.json',
		{
			id: z.union([z.int(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({
				name: z.string(),
				status: z.string().optional(),
				has_schedule_date: z.boolean().optional(),
				schedule_start_date: z.iso.date().optional(),
				schedule_start_time: z.string().optional(),
				answer_wait_time: z.int().optional(),
				after_call_dialing_auto: z.boolean().optional(),
				after_call_time: z.int().optional(),
				is_recording: z.boolean().optional(),
				call_number_id: z.int().optional(),
				call_script_id: z.int().optional(),
				survey_id: z.int().optional(),
				is_predictive: z.int().optional(),
				calls_percentage: z.int().optional(),
				attempts: z.int().optional(),
				attempts_interval: z.int().optional(),
				Button: z.array(
					z.strictObject({
						id: z.int().optional(),
						title: z.string().optional(),
						type: z
							.enum([
								'successful_positive',
								'successful_negative',
								'rescheduled',
								'unsuccessful_call_again',
								'unsuccessful_do_not_call',
							])
							.optional(),
						color: z.string().optional(),
						description: z.string().optional(),
					}),
				),
				ContactsTag: z
					.array(z.strictObject({ id: z.int().optional() }))
					.optional(),
				Agent: z.array(z.strictObject({ id: z.int().optional() })).optional(),
				Group: z.array(z.strictObject({ id: z.int().optional() })).optional(),
			}),
		},
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'campaigns.deleteCampaign': define(
		'DELETE',
		'/campaigns/delete/{id}.json',
		{ id: z.union([z.int(), z.string().regex(/^\d+$/)]) },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'contacts.list': define(
		'GET',
		'/contacts',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			search: z.string().min(2).max(200).optional(),
			tagIds: z.string().optional(),
			type: z.enum(['contact', 'lead']).optional(),
			updatedSince: z.iso.datetime({ offset: true }).optional(),
			customField: z.string().min(1).max(255).optional(),
			customFieldValue: z.string().min(1).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						name: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						company: z.string().nullable().nullish(),
						industry: z.string().nullable().nullish(),
						website: z.string().nullable().nullish(),
						address: z.string().nullable().nullish(),
						city: z.string().nullable().nullish(),
						state: z.string().nullable().nullish(),
						zip: z.string().nullable().nullish(),
						country: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullable()
							.nullish(),
						phones: z.array(z.string()).nullish(),
						emails: z.array(z.string()).nullish(),
						tags: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									readOnly: z.unknown().nullish(),
								}),
							)
							.nullish(),
						customFields: z.record(z.string(), z.string()).nullish(),
						favoriteUserId: z.string().nullable().nullish(),
						source: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						dashboardUrl: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'search',
				'tagIds',
				'type',
				'updatedSince',
				'customField',
				'customFieldValue',
			],
			server: 'public',
		},
	),
	'contacts.create': define(
		'POST',
		'/contacts',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				name: z.string().min(1).max(150),
				type: z.enum(['contact', 'lead']).optional(),
				title: z.string().max(255).optional(),
				company: z.string().max(100).optional(),
				industry: z.string().max(100).optional(),
				website: z.string().max(500).optional(),
				address: z.string().max(255).optional(),
				city: z.string().max(255).optional(),
				state: z.string().max(255).optional(),
				zip: z.string().max(15).optional(),
				countryCode: z.string().optional(),
				phones: z.array(z.string()).max(20).optional(),
				emails: z.array(z.string()).max(20).optional(),
				tagIds: z.array(z.string()).max(50).optional(),
				customFields: z.record(z.string(), z.string().max(255)).optional(),
				favoriteUserId: z.string().optional(),
				matchBy: z.enum(['none', 'phone', 'email', 'emailOrPhone']).optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullable().nullish(),
			title: z.string().nullable().nullish(),
			company: z.string().nullable().nullish(),
			industry: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			address: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
			zip: z.string().nullable().nullish(),
			country: z
				.looseObject({ code: z.string().nullish(), name: z.string().nullish() })
				.nullable()
				.nullish(),
			phones: z.array(z.string()).nullish(),
			emails: z.array(z.string()).nullish(),
			tags: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						readOnly: z.boolean().nullish(),
					}),
				)
				.nullish(),
			customFields: z.record(z.string(), z.string()).nullish(),
			favoriteUserId: z.string().nullable().nullish(),
			source: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			dashboardUrl: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'], server: 'public' },
	),
	'contacts.listNotes': define(
		'GET',
		'/notes/index.json',
		{
			contact_id: z.int().optional(),
			user_id: z.int().optional(),
			keyword: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								ContactNote: z
									.looseObject({
										id: z.unknown().nullish(),
										contact_id: z.unknown().nullish(),
										user_id: z.unknown().nullish(),
										note: z.unknown().nullish(),
										created: z.unknown().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{
			query: ['contact_id', 'user_id', 'keyword', 'limit', 'page'],
			server: 'legacy',
		},
	),
	'contacts.addNote': define(
		'PUT',
		'/notes/add/{contactId}.json',
		{
			contactId: z.int(),
			body: z.strictObject({ user_id: z.int().optional(), note: z.string() }),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z
						.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'contacts.editNote': define(
		'POST',
		'/notes/edit/{noteId}.json',
		{
			noteId: z.union([z.int(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({
				contact_id: z.int(),
				user_id: z.int().optional(),
				note: z.string(),
			}),
		},
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'contacts.deleteNote': define(
		'DELETE',
		'/notes/delete/{noteId}.json',
		{ noteId: z.union([z.int(), z.string().regex(/^\d+$/)]) },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'contacts.listActivities': define(
		'GET',
		'/activity/index.json',
		{
			contact_id: z.int().optional(),
			type: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								ContactActivity: z
									.looseObject({
										id: z.unknown().nullish(),
										contact_id: z.unknown().nullish(),
										type: z.unknown().nullish(),
										name: z.unknown().nullish(),
										description: z.unknown().nullish(),
										activity_author: z.unknown().nullish(),
										external_id: z.unknown().nullish(),
										external_url: z.unknown().nullish(),
										activity_date: z.unknown().nullish(),
										created: z.unknown().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ query: ['contact_id', 'type', 'limit', 'page'], server: 'legacy' },
	),
	'contacts.addActivity': define(
		'PUT',
		'/activity/add/{contactId}.json',
		{
			contactId: z.int(),
			body: z.strictObject({
				type: z.enum([
					'order',
					'task',
					'chat',
					'ticket',
					'other',
					'invoice',
					'proforma',
					'estimate',
					'cancel',
				]),
				name: z.string(),
				activity_date: z.iso.datetime({ offset: true }).optional(),
				description: z.string().optional(),
				activity_author: z.string().optional(),
				external_id: z.int().optional(),
				external_url: z.string().optional(),
			}),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z
						.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'contacts.editActivity': define(
		'POST',
		'/activity/edit/{activityId}.json',
		{
			activityId: z.union([z.int(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({
				contact_id: z.int(),
				type: z
					.enum([
						'order',
						'task',
						'chat',
						'ticket',
						'other',
						'invoice',
						'proforma',
						'estimate',
						'cancel',
					])
					.optional(),
				name: z.string().optional(),
				activity_date: z.iso.datetime({ offset: true }).optional(),
				description: z.string().optional(),
				activity_author: z.string().optional(),
				external_id: z.int().optional(),
				external_url: z.string().optional(),
			}),
		},
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'contacts.deleteActivity': define(
		'DELETE',
		'/activity/delete/{activityId}.json',
		{ activityId: z.union([z.int(), z.string().regex(/^\d+$/)]) },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'numbers.unregisterANumber': define(
		'DELETE',
		'/numbers/clear/{id}.json',
		{ id: z.int() },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'utilities.listCountries': define(
		'GET',
		'/countries/index.json',
		{},
		z.looseObject({
			responseData: z
				.array(
					z.looseObject({
						Country: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.string().nullish(),
								country_code: z.string().nullish(),
								iso3: z.string().nullish(),
								calling_code: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ server: 'legacy' },
	),
	'utilities.listBlacklist': define(
		'GET',
		'/blacklist/index.json',
		{
			id: z.int().optional(),
			country_code: z.int().optional(),
			type: z.enum(['all', 'incoming', 'outgoing']).optional(),
			public_number: z.string().optional(),
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								Blacklist: z
									.looseObject({
										id: z.unknown().nullish(),
										type: z.unknown().nullish(),
										public_number: z.unknown().nullish(),
										created: z.unknown().nullish(),
										modified: z.unknown().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{
			query: ['id', 'country_code', 'type', 'public_number', 'limit', 'page'],
			server: 'legacy',
		},
	),
	'utilities.addNumberToBlacklist': define(
		'PUT',
		'/blacklist/add.json',
		{
			body: z.strictObject({
				type: z.enum(['all', 'incoming', 'outgoing']),
				public_number: z.string(),
			}),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					status: z.number().nullish(),
					data: z
						.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'utilities.editNumberOnBlacklist': define(
		'POST',
		'/blacklist/edit/{id}.json',
		{
			id: z.union([z.int(), z.string().regex(/^\d+$/)]),
			body: z.strictObject({
				type: z.enum(['all', 'incoming', 'outgoing']),
				public_number: z.string(),
			}),
		},
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'utilities.deleteNumberFromBlacklist': define(
		'DELETE',
		'/blacklist/delete/{id}.json',
		{ id: z.union([z.int(), z.string().regex(/^\d+$/)]) },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'sms.sendSms': define(
		'POST',
		'/sms/send.json',
		{
			body: z.strictObject({
				recipient: z.string(),
				message: z.string(),
				sender: z.string(),
				country_code: z.string().optional(),
				images_by_url: z.array(z.string()).optional(),
				images: z.array(z.string()).optional(),
				file_by_url: z.string().optional(),
				file: z.string().optional(),
			}),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					success: z.boolean().nullish(),
					data: z.looseObject({}).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', server: 'legacy' },
	),
	'calls.list': define(
		'GET',
		'/calls/index.json',
		{
			public_internal: z.string().optional(),
			public_external: z.string().optional(),
			date_from: z.iso.datetime({ offset: true }).optional(),
			date_to: z.iso.datetime({ offset: true }).optional(),
			contact_id: z.int().optional(),
			user_id: z.int().optional(),
			agent_extension: z.int().optional(),
			type: z.enum(['incoming', 'outgoing', 'internal']).optional(),
			status: z.enum(['missed', 'answered']).optional(),
			tag_id: z.int().optional(),
			call_id: z.int().optional(),
			limit: z.int().min(1).max(1000).optional(),
			page: z.int().min(1).optional(),
		},
		z.looseObject({
			responseData: z
				.looseObject({
					itemsCount: z.number().nullish(),
					pageCount: z.number().nullish(),
					pageNumber: z.number().nullish(),
					limit: z.number().nullish(),
					data: z
						.array(
							z.looseObject({
								Cdr: z
									.looseObject({
										id: z.unknown().nullish(),
										billsec: z.unknown().nullish(),
										type: z.unknown().nullish(),
										public_external: z.unknown().nullish(),
										public_internal: z.unknown().nullish(),
										recorded: z.unknown().nullish(),
										is_voicemail: z.unknown().nullish(),
										fax_email: z.unknown().nullish(),
										is_redirected: z.unknown().nullish(),
										redirected_from: z.unknown().nullish(),
										transferred_from: z.unknown().nullish(),
										is_local: z.unknown().nullish(),
										user_id: z.unknown().nullish(),
										talking_time: z.unknown().nullish(),
										started_at: z.unknown().nullish(),
										answered_at: z.unknown().nullish(),
										ended_at: z.unknown().nullish(),
										waiting_time: z.unknown().nullish(),
										wrapup_time: z.unknown().nullish(),
										recording_link: z.unknown().nullish(),
									})
									.nullish(),
								Contact: z
									.looseObject({
										id: z.unknown().nullish(),
										name: z.unknown().nullish(),
										title: z.unknown().nullish(),
										company: z.unknown().nullish(),
										industry: z.unknown().nullish(),
										address: z.unknown().nullish(),
										city: z.unknown().nullish(),
										zip: z.unknown().nullish(),
										state: z.unknown().nullish(),
										type: z.unknown().nullish(),
										contact_numbers: z.unknown().nullish(),
										contact_emails: z.unknown().nullish(),
										tags: z.unknown().nullish(),
										external_urls: z.unknown().nullish(),
										custom_fields: z.unknown().nullish(),
										favorite_agent: z.unknown().nullish(),
									})
									.nullish(),
								CallNumber: z
									.looseObject({
										id: z.unknown().nullish(),
										internal_name: z.unknown().nullish(),
										caller_id_e164: z.unknown().nullish(),
										country_code: z.unknown().nullish(),
										area_code: z.unknown().nullish(),
									})
									.nullish(),
								BillingData: z
									.looseObject({ price: z.unknown().nullish() })
									.nullish(),
								Agent: z
									.looseObject({
										id: z.unknown().nullish(),
										firstname: z.unknown().nullish(),
										lastname: z.unknown().nullish(),
										fullname: z.unknown().nullish(),
										email: z.unknown().nullish(),
										language: z.unknown().nullish(),
										role: z.unknown().nullish(),
										status: z.unknown().nullish(),
										default_outbound_number: z.unknown().nullish(),
										associated_numbers: z.unknown().nullish(),
										groups: z.unknown().nullish(),
									})
									.nullish(),
								Notes: z.array(z.unknown()).nullish(),
								Tags: z.array(z.unknown()).nullish(),
								Ratings: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{
			query: [
				'public_internal',
				'public_external',
				'date_from',
				'date_to',
				'contact_id',
				'user_id',
				'agent_extension',
				'type',
				'status',
				'tag_id',
				'call_id',
				'limit',
				'page',
			],
			server: 'legacy',
		},
	),
	'calls.get': define(
		'GET',
		'/calls/{callId}',
		{ callId: z.number() },
		z.looseObject({
			cdr_id: z.number().nullish(),
			uuid: z.string().nullish(),
			company_id: z.number().nullish(),
			date: z.string().nullish(),
			contact: z
				.looseObject({
					id: z.number().nullable().nullish(),
					name: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
					number: z.string().nullish(),
				})
				.nullish(),
			call_tags: z
				.array(
					z.looseObject({
						id: z.number().nullable().nullish(),
						label: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			call_rating: z.number().nullable().nullish(),
			internal_number: z
				.looseObject({
					id: z.number().nullable().nullish(),
					name: z.string().nullable().nullish(),
					number: z.string().nullish(),
				})
				.nullish(),
			call_times: z
				.looseObject({
					total_time: z.number().nullable().nullish(),
					talking_time: z.number().nullable().nullish(),
					wrap_up_time: z.number().nullable().nullish(),
					ringing_time: z.number().nullable().nullish(),
					waiting_time: z.number().nullable().nullish(),
					holding_time: z.number().nullable().nullish(),
				})
				.nullish(),
			direction: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string().nullish(),
			call_steps: z
				.array(
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							id: z.number().nullable().nullish(),
							name: z.string().nullable().nullish(),
							date: z.string().nullish(),
							call_times: z
								.looseObject({
									total_time: z.unknown().nullish(),
									talking_time: z.unknown().nullish(),
									wrap_up_time: z.unknown().nullish(),
									ringing_time: z.unknown().nullish(),
									waiting_time: z.unknown().nullish(),
									holding_time: z.unknown().nullish(),
								})
								.nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							resolved_by: z.number().nullable().nullish(),
							resolved_by_call: z
								.looseObject({
									id: z.unknown().nullish(),
									date: z.unknown().nullish(),
									agent: z.unknown().nullish(),
								})
								.nullish(),
							strategy: z.string().nullish(),
							agent_calls: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							id: z.number().nullable().nullish(),
							name: z.string().nullable().nullish(),
							date: z.string().nullish(),
							call_id: z.number().nullish(),
							call_times: z
								.looseObject({
									total_time: z.unknown().nullish(),
									talking_time: z.unknown().nullish(),
									wrap_up_time: z.unknown().nullish(),
									ringing_time: z.unknown().nullish(),
									waiting_time: z.unknown().nullish(),
									holding_time: z.unknown().nullish(),
								})
								.nullish(),
							group_ids: z.array(z.unknown()).nullish(),
							status: z.string().nullish(),
							reason: z.string().nullish(),
							resolved_by: z.number().nullable().nullish(),
							resolved_by_call: z
								.looseObject({
									id: z.unknown().nullish(),
									date: z.unknown().nullish(),
									agent: z.unknown().nullish(),
								})
								.nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							id: z.number().nullable().nullish(),
							date: z.string().nullish(),
							total_time: z.number().nullable().nullish(),
							option: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							id: z.number().nullable().nullish(),
							date: z.string().nullish(),
							file: z.string().nullable().nullish(),
							total_time: z.number().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							id: z.number().nullable().nullish(),
							date: z.string().nullish(),
							endpoint: z.string().nullable().nullish(),
							status: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			notes: z.array(z.string()).nullish(),
			recorded: z.boolean().nullish(),
			out_of_office: z.boolean().nullish(),
		}),
		{ server: 'analytics' },
	),
	'calls.deleteCallRecording': define(
		'DELETE',
		'/recordings/delete/{callId}.json',
		{ callId: z.int() },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ server: 'legacy' },
	),
	'calls.create': define(
		'POST',
		'/calls/create.json',
		{ body: z.strictObject({ agent_id: z.int(), callee_number: z.string() }) },
		z.looseObject({
			responseData: z.looseObject({ status: z.number().nullish() }).nullish(),
		}),
		{ body: 'body', server: 'legacy', timeoutMs: 120_000 },
	),
	'calls.groupStatistics': define(
		'GET',
		'/statistics/realtime/groups.json',
		{},
		z.looseObject({
			responseData: z
				.looseObject({
					data: z
						.looseObject({
							groups: z
								.array(
									z.looseObject({
										name: z.unknown().nullish(),
										id: z.unknown().nullish(),
										operators: z.unknown().nullish(),
										answered: z.unknown().nullish(),
										unanswered: z.unknown().nullish(),
										abandon_rate: z.unknown().nullish(),
										avg_waiting_time: z.unknown().nullish(),
										max_waiting_time: z.unknown().nullish(),
										avg_call_duration: z.unknown().nullish(),
										real_time: z.unknown().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
		{ server: 'legacy' },
	),
	'conversationIntelligence.summary': define(
		'GET',
		'/ai/calls/{callId}/summary',
		{ callId: z.number() },
		z.looseObject({
			callId: z.number().nullish(),
			summary: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'conversationIntelligence.overallSentiment': define(
		'GET',
		'/ai/calls/{callId}/overall-sentiment',
		{ callId: z.number() },
		z.looseObject({
			callId: z.number().nullish(),
			overallSentiment: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'conversationIntelligence.talkListenRatio': define(
		'GET',
		'/ai/calls/{callId}/talk-listen-ratio',
		{ callId: z.number() },
		z.looseObject({
			callId: z.number().nullish(),
			talkListenRatio: z
				.array(
					z.looseObject({
						caller: z.string().nullish(),
						talkingTime: z.number().nullish(),
						ratio: z.number().nullish(),
					}),
				)
				.nullish(),
			callers: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						id: z.number().nullable().nullish(),
						localIdentifier: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ server: 'public' },
	),
	'conversationIntelligence.topics': define(
		'GET',
		'/ai/calls/{callId}/topics',
		{
			callId: z.number(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		},
		z.looseObject({
			data: z
				.looseObject({
					callId: z.number().nullish(),
					topics: z
						.array(
							z.looseObject({
								spans: z.array(z.unknown()).nullish(),
								topic: z.string().nullish(),
								weight: z.number().nullish(),
							}),
						)
						.nullish(),
					callers: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: z.number().nullable().nullish(),
								localIdentifier: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					offset: z.number().nullish(),
					total: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['limit', 'offset'], server: 'public' },
	),
	'conversationIntelligence.transcription': define(
		'GET',
		'/ai/calls/{callId}/transcription',
		{
			callId: z.number(),
			limit: z.int().min(1).optional(),
			offset: z.int().min(0).optional(),
		},
		z.looseObject({
			data: z
				.looseObject({
					callId: z.number().nullish(),
					segments: z
						.array(
							z.looseObject({
								start: z.number().nullish(),
								end: z.number().nullish(),
								caller: z.string().nullish(),
								text: z.string().nullish(),
							}),
						)
						.nullish(),
					callers: z
						.array(
							z.looseObject({
								type: z.string().nullish(),
								id: z.number().nullable().nullish(),
								localIdentifier: z.string().nullish(),
							}),
						)
						.nullish(),
					language: z.string().nullish(),
				})
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					offset: z.number().nullish(),
					total: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['limit', 'offset'], server: 'public' },
	),
	'conversationIntelligence.smartNotes': define(
		'GET',
		'/ai/calls/{callId}/smart-notes',
		{ callId: z.number() },
		z.looseObject({
			callId: z.number().nullish(),
			smartNotes: z
				.looseObject({
					callDetails: z
						.looseObject({
							callDateTime: z.string().nullish(),
							participants: z
								.array(
									z.looseObject({
										name: z.unknown().nullish(),
										jobPosition: z.unknown().nullish(),
										company: z.unknown().nullish(),
										callerType: z.unknown().nullish(),
									}),
								)
								.nullish(),
							callMetadata: z.string().nullish(),
						})
						.nullish(),
					actionItems: z.array(z.string()).nullish(),
					decisionsMade: z.array(z.string()).nullish(),
					openQuestions: z.array(z.string()).nullish(),
					importantDatesAndDeadlines: z
						.array(
							z.looseObject({
								dateMention: z.string().nullish(),
								eventDescription: z.string().nullish(),
							}),
						)
						.nullish(),
					risksAndIssues: z.array(z.string()).nullish(),
					customerFeedback: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
		{ server: 'public' },
	),
	'voiceAgents.initiateVoiceAgentCall': define(
		'POST',
		'/voice-agent/calls',
		{
			body: z.strictObject({
				call_number: z.string(),
				voice_agent_id: z.string(),
				contact_id: z.union([z.string(), z.int().min(1)]).optional(),
				call_properties: z
					.strictObject({
						output: z
							.strictObject({
								variables: z.record(z.string(), z.json()).optional(),
							})
							.optional(),
						system_prompt: z
							.strictObject({
								variables: z.record(z.string(), z.json()).optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({ session_id: z.string().nullish() }),
		{ body: 'body', server: 'public', timeoutMs: 120_000 },
	),
	'voiceAgents.stopOutboundVoiceAgentCalls': define(
		'POST',
		'/voice-agent/outbound/kill',
		{
			body: z.strictObject({
				duration_seconds: z.int().min(0).max(86400),
				voice_agent_id: z.string().optional(),
				reason: z.string().max(256).optional(),
			}),
		},
		z.looseObject({
			killed_until_unix: z.number().nullish(),
			drained_count: z.number().nullish(),
			cancelled: z.boolean().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'voiceAgents.listVoiceAgents': define(
		'GET',
		'/voice-agents',
		{ limit: z.int().optional(), cursor: z.string().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						attributes: z
							.looseObject({
								agentName: z.string().nullish(),
								createdAt: z.string().nullish(),
								direction: z.string().nullish(),
								language: z.string().nullish(),
								status: z.string().nullish(),
								updatedAt: z.string().nullish(),
								voiceId: z.string().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'voiceAgents.createAVoiceAgent': define(
		'POST',
		'/voice-agents',
		{
			body: z.strictObject({
				agentName: z.string().max(255),
				defaultOutboundNumberId: z.int().nullable(),
				dialTimeoutSeconds: z.int().min(5).max(120).nullable().optional(),
				direction: z.enum(['inbound', 'outbound']),
				elevenLabsSettings: z
					.strictObject({
						asrKeywords: z.array(z.string()).max(100).nullable().optional(),
						backgroundSound: z
							.strictObject({
								isCrossfadeLoopEnabled: z.boolean().nullable().optional(),
								preset: z.enum([
									'city',
									'elevator',
									'elevator2',
									'elevator3',
									'elevator4',
									'office',
									'office2',
									'restaurant',
									'typing',
								]),
								volume: z.number().min(0).max(1).nullable().optional(),
							})
							.optional(),
						interruptionIgnoreTermLanguages: z
							.array(z.string())
							.max(20)
							.nullable()
							.optional(),
						interruptionIgnoreTerms: z
							.array(z.string())
							.max(100)
							.nullable()
							.optional(),
						isSpeculativeTurnEnabled: z.boolean().nullable().optional(),
						isVadEnabled: z.boolean().nullable().optional(),
						turnEagerness: z.enum(['patient', 'normal', 'eager']).optional(),
						turnModel: z.enum(['turn_v2', 'turn_v3']).optional(),
					})
					.optional(),
				failoverOutboundNumberId: z.int().nullable().optional(),
				goalPrompt: z.string().max(20000),
				greeting: z.string().max(2000).optional(),
				guardrails: z
					.array(
						z.strictObject({
							isEnabled: z.boolean(),
							reply: z.string().max(2000).optional(),
							when: z.string().max(2000).optional(),
						}),
					)
					.max(50)
					.nullable()
					.optional(),
				isAgentSpeakingFirst: z.boolean().nullable().optional(),
				knowledgeBaseIds: z.array(z.string()).max(100).nullable().optional(),
				language: z.string().max(16),
				llm: z
					.union([
						z.literal('openai - gpt-4o-mini'),
						z.literal('openai - gpt-4o'),
						z.literal('openai - gpt-4.1'),
						z.literal('openai - gpt-4.1-mini'),
						z.literal('openai - gpt-4.1-nano'),
						z.literal('openai - gpt-5'),
						z.literal('openai - gpt-5-mini'),
						z.literal('openai - gpt-5-nano'),
						z.literal('openai - gpt-5.1'),
						z.literal('openai - gpt-5.2'),
						z.literal('openai - gpt-5.4'),
						z.literal('openai - gpt-5.4-mini'),
						z.literal('openai - gpt-5.4-nano'),
						z.literal('openai - gpt-5.5'),
						z.literal('anthropic - claude-haiku-4-5'),
						z.literal('anthropic - claude-sonnet-4-5'),
						z.literal('anthropic - claude-sonnet-4-6'),
						z.literal('google - gemini-2.5-flash'),
						z.literal('google - gemini-2.5-flash-lite'),
						z.literal('google - gemini-3-flash-preview'),
						z.literal('google - gemini-3.1-flash-lite'),
						z.literal('google - gemini-3.5-flash'),
						z.literal('google - gemini-3.6-flash'),
						z.literal('qwen - qwen36-35b-a3b'),
						z.literal('qwen - qwen35-397b-a17b'),
						z.literal(null),
					])
					.optional(),
				llmOverride: z
					.union([
						z.literal('openai - gpt-4o-mini'),
						z.literal('openai - gpt-4o'),
						z.literal('openai - gpt-4.1'),
						z.literal('openai - gpt-4.1-mini'),
						z.literal('openai - gpt-4.1-nano'),
						z.literal('openai - gpt-5'),
						z.literal('openai - gpt-5-mini'),
						z.literal('openai - gpt-5-nano'),
						z.literal('openai - gpt-5.1'),
						z.literal('openai - gpt-5.2'),
						z.literal('openai - gpt-5.4'),
						z.literal('openai - gpt-5.4-mini'),
						z.literal('openai - gpt-5.4-nano'),
						z.literal('openai - gpt-5.5'),
						z.literal('anthropic - claude-haiku-4-5'),
						z.literal('anthropic - claude-sonnet-4-5'),
						z.literal('anthropic - claude-sonnet-4-6'),
						z.literal('google - gemini-2.5-flash'),
						z.literal('google - gemini-2.5-flash-lite'),
						z.literal('google - gemini-3-flash-preview'),
						z.literal('google - gemini-3.1-flash-lite'),
						z.literal('google - gemini-3.5-flash'),
						z.literal('google - gemini-3.6-flash'),
						z.literal('qwen - qwen36-35b-a3b'),
						z.literal('qwen - qwen35-397b-a17b'),
						z.literal(null),
					])
					.optional(),
				maxCallDurationMinutes: z.int().min(1).max(180),
				minorVersion: z.int().optional(),
				optimizeStreamingLatency: z.int().min(0).max(4),
				provider: z
					.union([
						z.literal('elevenlabs'),
						z.literal('deepgram'),
						z.literal(null),
					])
					.optional(),
				providerOverride: z
					.union([
						z.literal('elevenlabs'),
						z.literal('deepgram'),
						z.literal(null),
					])
					.optional(),
				scenarios: z
					.array(
						z.strictObject({
							action: z
								.union([
									z.literal('toolCall'),
									z.literal('sendSms'),
									z.literal('hangup'),
									z.literal(null),
								])
								.optional(),
							actionParameters: z.record(z.string(), z.json()).optional(),
							isEnabled: z.boolean(),
							reply: z.string().max(2000),
							toolId: z.string().max(64).nullable().optional(),
							triggerType: z
								.enum(['custom', 'booking_confirmed', 'booking_failed'])
								.optional(),
							when: z.string().max(2000).optional(),
						}),
					)
					.max(50)
					.nullable()
					.optional(),
				secondaryLanguages: z.array(z.string()).max(20).nullable().optional(),
				similarity: z.number().min(0).max(1),
				skills: z
					.strictObject({
						answerQuestions: z
							.strictObject({
								action: z.enum([
									'admitUncertainty',
									'offerAlternative',
									'transferToHuman',
								]),
								isEnabled: z.boolean(),
								transferConfig: z
									.strictObject({
										agentExtension: z.string().max(32).nullable().optional(),
										agentId: z.int().nullable().optional(),
										destination: z.enum(['agent', 'group', 'call_flow']),
										groupExtension: z.string().max(32).nullable().optional(),
										groupId: z.int().nullable().optional(),
									})
									.optional(),
							})
							.optional(),
						appointmentBooking: z
							.strictObject({
								calendarEventDescription: z.string().max(2000).optional(),
								calendarId: z.string().max(255),
								durationMinutes: z.int().min(1).max(480),
								eventName: z.string().max(255),
								integrationId: z.string().max(100),
								isEnabled: z.boolean(),
								serviceDescription: z.string().max(2000).optional(),
							})
							.optional(),
						custom: z
							.array(
								z.strictObject({
									isEnabled: z.boolean(),
									name: z.string().max(100),
									prompt: z.string().max(5000),
								}),
							)
							.max(20)
							.nullable()
							.optional(),
						extractData: z
							.strictObject({
								endpoint: z.string().max(2000).optional(),
								isEnabled: z.boolean(),
								properties: z
									.array(
										z.strictObject({
											description: z.string().max(1000),
											name: z.string().max(100),
											type: z.enum(['STRING', 'NUMBER', 'BOOLEAN', 'ARRAY']),
										}),
									)
									.max(50)
									.nullable(),
							})
							.optional(),
						takeMessage: z
							.strictObject({
								isEnabled: z.boolean(),
								prompt: z.string().max(5000).optional(),
							})
							.optional(),
						transferToHuman: z
							.strictObject({
								customProperties: z
									.array(
										z.strictObject({
											description: z.string().max(1000),
											name: z.string().max(100),
											type: z.enum(['STRING', 'NUMBER', 'BOOLEAN', 'ARRAY']),
										}),
									)
									.max(20)
									.nullable()
									.optional(),
								includeProperties: z
									.array(z.enum(['callerName', 'summary']))
									.max(2)
									.nullable()
									.optional(),
								isConfirmationRequired: z.boolean().optional(),
								isEnabled: z.boolean(),
								rules: z
									.array(
										z.strictObject({
											agentExtension: z.string().max(32).nullable().optional(),
											agentId: z.int().nullable().optional(),
											condition: z.string().max(1000),
											destination: z.enum(['agent', 'group', 'call_flow']),
											fallback: z
												.strictObject({
													text: z.string().max(1000).optional(),
													type: z.enum(['none', 'instructions']),
												})
												.optional(),
											groupExtension: z.string().max(32).nullable().optional(),
											groupId: z.int().nullable().optional(),
										}),
									)
									.max(50)
									.nullable(),
							})
							.optional(),
					})
					.optional(),
				stability: z.number().min(0).max(1),
				status: z.enum(['enabled', 'disabled']).optional(),
				temperature: z.number().min(0).max(1),
				tone: z
					.array(
						z.enum([
							'professional',
							'friendly',
							'casual',
							'calm',
							'empathetic',
							'direct',
						]),
					)
					.max(6)
					.nullable()
					.optional(),
				verbosity: z.enum(['concise', 'standard', 'thorough']).optional(),
				voiceId: z.string().max(64),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					attributes: z
						.looseObject({
							agentName: z.string().nullish(),
							createdAt: z.string().nullish(),
							defaultOutboundNumberId: z.number().nullable().nullish(),
							dialTimeoutSeconds: z.number().nullable().nullish(),
							direction: z.string().nullish(),
							elevenLabsSettings: z
								.looseObject({
									asrKeywords: z.unknown().nullish(),
									backgroundSound: z.unknown().nullish(),
									interruptionIgnoreTermLanguages: z.unknown().nullish(),
									interruptionIgnoreTerms: z.unknown().nullish(),
									isSpeculativeTurnEnabled: z.unknown().nullish(),
									isVadEnabled: z.unknown().nullish(),
									turnEagerness: z.unknown().nullish(),
									turnModel: z.unknown().nullish(),
								})
								.nullish(),
							failoverOutboundNumberId: z.number().nullable().nullish(),
							goalPrompt: z.string().nullish(),
							greeting: z.string().nullish(),
							guardrails: z
								.array(
									z.looseObject({
										isEnabled: z.unknown().nullish(),
										reply: z.unknown().nullish(),
										when: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							isAgentSpeakingFirst: z.boolean().nullable().nullish(),
							knowledgeBaseIds: z.array(z.string()).nullable().nullish(),
							language: z.string().nullish(),
							llm: z.string().nullable().nullish(),
							llmOverride: z.string().nullable().nullish(),
							maxCallDurationMinutes: z.number().nullish(),
							minorVersion: z.number().nullish(),
							optimizeStreamingLatency: z.number().nullish(),
							optimizedSettings: z
								.looseObject({
									changes: z.unknown().nullish(),
									effects: z.unknown().nullish(),
									isAvailable: z.unknown().nullish(),
								})
								.nullish(),
							provider: z.string().nullable().nullish(),
							providerOverride: z.string().nullable().nullish(),
							scenarios: z
								.array(
									z.looseObject({
										action: z.unknown().nullish(),
										actionParameters: z.unknown().nullish(),
										isEnabled: z.unknown().nullish(),
										reply: z.unknown().nullish(),
										toolId: z.unknown().nullish(),
										triggerType: z.unknown().nullish(),
										when: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							secondaryLanguages: z.array(z.string()).nullable().nullish(),
							similarity: z.number().nullish(),
							skills: z
								.looseObject({
									answerQuestions: z.unknown().nullish(),
									appointmentBooking: z.unknown().nullish(),
									custom: z.unknown().nullish(),
									extractData: z.unknown().nullish(),
									takeMessage: z.unknown().nullish(),
									transferToHuman: z.unknown().nullish(),
								})
								.nullish(),
							stability: z.number().nullish(),
							status: z.string().nullish(),
							temperature: z.number().nullish(),
							tone: z.array(z.string()).nullable().nullish(),
							updatedAt: z.string().nullish(),
							verbosity: z.string().nullish(),
							voiceId: z.string().nullish(),
						})
						.nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'voiceAgents.getAVoiceAgent': define(
		'GET',
		'/voice-agents/{voiceAgentId}',
		{ voiceAgentId: z.string().min(1) },
		z.looseObject({
			data: z
				.looseObject({
					attributes: z
						.looseObject({
							agentName: z.string().nullish(),
							createdAt: z.string().nullish(),
							defaultOutboundNumberId: z.number().nullable().nullish(),
							dialTimeoutSeconds: z.number().nullable().nullish(),
							direction: z.string().nullish(),
							elevenLabsSettings: z
								.looseObject({
									asrKeywords: z.unknown().nullish(),
									backgroundSound: z.unknown().nullish(),
									interruptionIgnoreTermLanguages: z.unknown().nullish(),
									interruptionIgnoreTerms: z.unknown().nullish(),
									isSpeculativeTurnEnabled: z.unknown().nullish(),
									isVadEnabled: z.unknown().nullish(),
									turnEagerness: z.unknown().nullish(),
									turnModel: z.unknown().nullish(),
								})
								.nullish(),
							failoverOutboundNumberId: z.number().nullable().nullish(),
							goalPrompt: z.string().nullish(),
							greeting: z.string().nullish(),
							guardrails: z
								.array(
									z.looseObject({
										isEnabled: z.unknown().nullish(),
										reply: z.unknown().nullish(),
										when: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							isAgentSpeakingFirst: z.boolean().nullable().nullish(),
							knowledgeBaseIds: z.array(z.string()).nullable().nullish(),
							language: z.string().nullish(),
							llm: z.string().nullable().nullish(),
							llmOverride: z.string().nullable().nullish(),
							maxCallDurationMinutes: z.number().nullish(),
							minorVersion: z.number().nullish(),
							optimizeStreamingLatency: z.number().nullish(),
							optimizedSettings: z
								.looseObject({
									changes: z.unknown().nullish(),
									effects: z.unknown().nullish(),
									isAvailable: z.unknown().nullish(),
								})
								.nullish(),
							provider: z.string().nullable().nullish(),
							providerOverride: z.string().nullable().nullish(),
							scenarios: z
								.array(
									z.looseObject({
										action: z.unknown().nullish(),
										actionParameters: z.unknown().nullish(),
										isEnabled: z.unknown().nullish(),
										reply: z.unknown().nullish(),
										toolId: z.unknown().nullish(),
										triggerType: z.unknown().nullish(),
										when: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							secondaryLanguages: z.array(z.string()).nullable().nullish(),
							similarity: z.number().nullish(),
							skills: z
								.looseObject({
									answerQuestions: z.unknown().nullish(),
									appointmentBooking: z.unknown().nullish(),
									custom: z.unknown().nullish(),
									extractData: z.unknown().nullish(),
									takeMessage: z.unknown().nullish(),
									transferToHuman: z.unknown().nullish(),
								})
								.nullish(),
							stability: z.number().nullish(),
							status: z.string().nullish(),
							temperature: z.number().nullish(),
							tone: z.array(z.string()).nullable().nullish(),
							updatedAt: z.string().nullish(),
							verbosity: z.string().nullish(),
							voiceId: z.string().nullish(),
						})
						.nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'voiceAgents.replaceAVoiceAgent': define(
		'PUT',
		'/voice-agents/{voiceAgentId}',
		{
			voiceAgentId: z.string().min(1),
			body: z.strictObject({
				agentName: z.string().max(255),
				defaultOutboundNumberId: z.int().nullable(),
				dialTimeoutSeconds: z.int().min(5).max(120).nullable().optional(),
				direction: z.enum(['inbound', 'outbound']),
				elevenLabsSettings: z
					.strictObject({
						asrKeywords: z.array(z.string()).max(100).nullable().optional(),
						backgroundSound: z
							.strictObject({
								isCrossfadeLoopEnabled: z.boolean().nullable().optional(),
								preset: z.enum([
									'city',
									'elevator',
									'elevator2',
									'elevator3',
									'elevator4',
									'office',
									'office2',
									'restaurant',
									'typing',
								]),
								volume: z.number().min(0).max(1).nullable().optional(),
							})
							.optional(),
						interruptionIgnoreTermLanguages: z
							.array(z.string())
							.max(20)
							.nullable()
							.optional(),
						interruptionIgnoreTerms: z
							.array(z.string())
							.max(100)
							.nullable()
							.optional(),
						isSpeculativeTurnEnabled: z.boolean().nullable().optional(),
						isVadEnabled: z.boolean().nullable().optional(),
						turnEagerness: z.enum(['patient', 'normal', 'eager']).optional(),
						turnModel: z.enum(['turn_v2', 'turn_v3']).optional(),
					})
					.optional(),
				failoverOutboundNumberId: z.int().nullable().optional(),
				goalPrompt: z.string().max(20000),
				greeting: z.string().max(2000).optional(),
				guardrails: z
					.array(
						z.strictObject({
							isEnabled: z.boolean(),
							reply: z.string().max(2000).optional(),
							when: z.string().max(2000).optional(),
						}),
					)
					.max(50)
					.nullable()
					.optional(),
				isAgentSpeakingFirst: z.boolean().nullable().optional(),
				knowledgeBaseIds: z.array(z.string()).max(100).nullable().optional(),
				language: z.string().max(16),
				llm: z
					.union([
						z.literal('openai - gpt-4o-mini'),
						z.literal('openai - gpt-4o'),
						z.literal('openai - gpt-4.1'),
						z.literal('openai - gpt-4.1-mini'),
						z.literal('openai - gpt-4.1-nano'),
						z.literal('openai - gpt-5'),
						z.literal('openai - gpt-5-mini'),
						z.literal('openai - gpt-5-nano'),
						z.literal('openai - gpt-5.1'),
						z.literal('openai - gpt-5.2'),
						z.literal('openai - gpt-5.4'),
						z.literal('openai - gpt-5.4-mini'),
						z.literal('openai - gpt-5.4-nano'),
						z.literal('openai - gpt-5.5'),
						z.literal('anthropic - claude-haiku-4-5'),
						z.literal('anthropic - claude-sonnet-4-5'),
						z.literal('anthropic - claude-sonnet-4-6'),
						z.literal('google - gemini-2.5-flash'),
						z.literal('google - gemini-2.5-flash-lite'),
						z.literal('google - gemini-3-flash-preview'),
						z.literal('google - gemini-3.1-flash-lite'),
						z.literal('google - gemini-3.5-flash'),
						z.literal('google - gemini-3.6-flash'),
						z.literal('qwen - qwen36-35b-a3b'),
						z.literal('qwen - qwen35-397b-a17b'),
						z.literal(null),
					])
					.optional(),
				llmOverride: z
					.union([
						z.literal('openai - gpt-4o-mini'),
						z.literal('openai - gpt-4o'),
						z.literal('openai - gpt-4.1'),
						z.literal('openai - gpt-4.1-mini'),
						z.literal('openai - gpt-4.1-nano'),
						z.literal('openai - gpt-5'),
						z.literal('openai - gpt-5-mini'),
						z.literal('openai - gpt-5-nano'),
						z.literal('openai - gpt-5.1'),
						z.literal('openai - gpt-5.2'),
						z.literal('openai - gpt-5.4'),
						z.literal('openai - gpt-5.4-mini'),
						z.literal('openai - gpt-5.4-nano'),
						z.literal('openai - gpt-5.5'),
						z.literal('anthropic - claude-haiku-4-5'),
						z.literal('anthropic - claude-sonnet-4-5'),
						z.literal('anthropic - claude-sonnet-4-6'),
						z.literal('google - gemini-2.5-flash'),
						z.literal('google - gemini-2.5-flash-lite'),
						z.literal('google - gemini-3-flash-preview'),
						z.literal('google - gemini-3.1-flash-lite'),
						z.literal('google - gemini-3.5-flash'),
						z.literal('google - gemini-3.6-flash'),
						z.literal('qwen - qwen36-35b-a3b'),
						z.literal('qwen - qwen35-397b-a17b'),
						z.literal(null),
					])
					.optional(),
				maxCallDurationMinutes: z.int().min(1).max(180),
				minorVersion: z.int().optional(),
				optimizeStreamingLatency: z.int().min(0).max(4),
				provider: z
					.union([
						z.literal('elevenlabs'),
						z.literal('deepgram'),
						z.literal(null),
					])
					.optional(),
				providerOverride: z
					.union([
						z.literal('elevenlabs'),
						z.literal('deepgram'),
						z.literal(null),
					])
					.optional(),
				scenarios: z
					.array(
						z.strictObject({
							action: z
								.union([
									z.literal('toolCall'),
									z.literal('sendSms'),
									z.literal('hangup'),
									z.literal(null),
								])
								.optional(),
							actionParameters: z.record(z.string(), z.json()).optional(),
							isEnabled: z.boolean(),
							reply: z.string().max(2000),
							toolId: z.string().max(64).nullable().optional(),
							triggerType: z
								.enum(['custom', 'booking_confirmed', 'booking_failed'])
								.optional(),
							when: z.string().max(2000).optional(),
						}),
					)
					.max(50)
					.nullable()
					.optional(),
				secondaryLanguages: z.array(z.string()).max(20).nullable().optional(),
				similarity: z.number().min(0).max(1),
				skills: z
					.strictObject({
						answerQuestions: z
							.strictObject({
								action: z.enum([
									'admitUncertainty',
									'offerAlternative',
									'transferToHuman',
								]),
								isEnabled: z.boolean(),
								transferConfig: z
									.strictObject({
										agentExtension: z.string().max(32).nullable().optional(),
										agentId: z.int().nullable().optional(),
										destination: z.enum(['agent', 'group', 'call_flow']),
										groupExtension: z.string().max(32).nullable().optional(),
										groupId: z.int().nullable().optional(),
									})
									.optional(),
							})
							.optional(),
						appointmentBooking: z
							.strictObject({
								calendarEventDescription: z.string().max(2000).optional(),
								calendarId: z.string().max(255),
								durationMinutes: z.int().min(1).max(480),
								eventName: z.string().max(255),
								integrationId: z.string().max(100),
								isEnabled: z.boolean(),
								serviceDescription: z.string().max(2000).optional(),
							})
							.optional(),
						custom: z
							.array(
								z.strictObject({
									isEnabled: z.boolean(),
									name: z.string().max(100),
									prompt: z.string().max(5000),
								}),
							)
							.max(20)
							.nullable()
							.optional(),
						extractData: z
							.strictObject({
								endpoint: z.string().max(2000).optional(),
								isEnabled: z.boolean(),
								properties: z
									.array(
										z.strictObject({
											description: z.string().max(1000),
											name: z.string().max(100),
											type: z.enum(['STRING', 'NUMBER', 'BOOLEAN', 'ARRAY']),
										}),
									)
									.max(50)
									.nullable(),
							})
							.optional(),
						takeMessage: z
							.strictObject({
								isEnabled: z.boolean(),
								prompt: z.string().max(5000).optional(),
							})
							.optional(),
						transferToHuman: z
							.strictObject({
								customProperties: z
									.array(
										z.strictObject({
											description: z.string().max(1000),
											name: z.string().max(100),
											type: z.enum(['STRING', 'NUMBER', 'BOOLEAN', 'ARRAY']),
										}),
									)
									.max(20)
									.nullable()
									.optional(),
								includeProperties: z
									.array(z.enum(['callerName', 'summary']))
									.max(2)
									.nullable()
									.optional(),
								isConfirmationRequired: z.boolean().optional(),
								isEnabled: z.boolean(),
								rules: z
									.array(
										z.strictObject({
											agentExtension: z.string().max(32).nullable().optional(),
											agentId: z.int().nullable().optional(),
											condition: z.string().max(1000),
											destination: z.enum(['agent', 'group', 'call_flow']),
											fallback: z
												.strictObject({
													text: z.string().max(1000).optional(),
													type: z.enum(['none', 'instructions']),
												})
												.optional(),
											groupExtension: z.string().max(32).nullable().optional(),
											groupId: z.int().nullable().optional(),
										}),
									)
									.max(50)
									.nullable(),
							})
							.optional(),
					})
					.optional(),
				stability: z.number().min(0).max(1),
				status: z.enum(['enabled', 'disabled']).optional(),
				temperature: z.number().min(0).max(1),
				tone: z
					.array(
						z.enum([
							'professional',
							'friendly',
							'casual',
							'calm',
							'empathetic',
							'direct',
						]),
					)
					.max(6)
					.nullable()
					.optional(),
				verbosity: z.enum(['concise', 'standard', 'thorough']).optional(),
				voiceId: z.string().max(64),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					attributes: z
						.looseObject({
							agentName: z.string().nullish(),
							createdAt: z.string().nullish(),
							defaultOutboundNumberId: z.number().nullable().nullish(),
							dialTimeoutSeconds: z.number().nullable().nullish(),
							direction: z.string().nullish(),
							elevenLabsSettings: z
								.looseObject({
									asrKeywords: z.unknown().nullish(),
									backgroundSound: z.unknown().nullish(),
									interruptionIgnoreTermLanguages: z.unknown().nullish(),
									interruptionIgnoreTerms: z.unknown().nullish(),
									isSpeculativeTurnEnabled: z.unknown().nullish(),
									isVadEnabled: z.unknown().nullish(),
									turnEagerness: z.unknown().nullish(),
									turnModel: z.unknown().nullish(),
								})
								.nullish(),
							failoverOutboundNumberId: z.number().nullable().nullish(),
							goalPrompt: z.string().nullish(),
							greeting: z.string().nullish(),
							guardrails: z
								.array(
									z.looseObject({
										isEnabled: z.unknown().nullish(),
										reply: z.unknown().nullish(),
										when: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							isAgentSpeakingFirst: z.boolean().nullable().nullish(),
							knowledgeBaseIds: z.array(z.string()).nullable().nullish(),
							language: z.string().nullish(),
							llm: z.string().nullable().nullish(),
							llmOverride: z.string().nullable().nullish(),
							maxCallDurationMinutes: z.number().nullish(),
							minorVersion: z.number().nullish(),
							optimizeStreamingLatency: z.number().nullish(),
							optimizedSettings: z
								.looseObject({
									changes: z.unknown().nullish(),
									effects: z.unknown().nullish(),
									isAvailable: z.unknown().nullish(),
								})
								.nullish(),
							provider: z.string().nullable().nullish(),
							providerOverride: z.string().nullable().nullish(),
							scenarios: z
								.array(
									z.looseObject({
										action: z.unknown().nullish(),
										actionParameters: z.unknown().nullish(),
										isEnabled: z.unknown().nullish(),
										reply: z.unknown().nullish(),
										toolId: z.unknown().nullish(),
										triggerType: z.unknown().nullish(),
										when: z.unknown().nullish(),
									}),
								)
								.nullable()
								.nullish(),
							secondaryLanguages: z.array(z.string()).nullable().nullish(),
							similarity: z.number().nullish(),
							skills: z
								.looseObject({
									answerQuestions: z.unknown().nullish(),
									appointmentBooking: z.unknown().nullish(),
									custom: z.unknown().nullish(),
									extractData: z.unknown().nullish(),
									takeMessage: z.unknown().nullish(),
									transferToHuman: z.unknown().nullish(),
								})
								.nullish(),
							stability: z.number().nullish(),
							status: z.string().nullish(),
							temperature: z.number().nullish(),
							tone: z.array(z.string()).nullable().nullish(),
							updatedAt: z.string().nullish(),
							verbosity: z.string().nullish(),
							voiceId: z.string().nullish(),
						})
						.nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'voiceAgents.deleteAVoiceAgent': define(
		'DELETE',
		'/voice-agents/{voiceAgentId}',
		{ voiceAgentId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'voiceAgents.attachAKnowledgeBaseToAVoiceAgent': define(
		'PUT',
		'/voice-agents/{voiceAgentId}/knowledge-bases/{knowledgeBaseId}',
		{ voiceAgentId: z.string().min(1), knowledgeBaseId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'voiceAgents.detachAKnowledgeBaseFromAVoiceAgent': define(
		'DELETE',
		'/voice-agents/{voiceAgentId}/knowledge-bases/{knowledgeBaseId}',
		{ voiceAgentId: z.string().min(1), knowledgeBaseId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'knowledgeBases.listKnowledgeBases': define(
		'GET',
		'/knowledge-bases',
		{ limit: z.int().optional(), cursor: z.string().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						attributes: z
							.looseObject({
								createdAt: z.string().nullish(),
								fileExtension: z.string().nullable().nullish(),
								name: z.string().nullish(),
								sourceType: z.string().nullish(),
								sourceUrl: z.string().nullable().nullish(),
								status: z.string().nullish(),
								updatedAt: z.string().nullish(),
								voiceAgentIds: z.array(z.unknown()).nullable().nullish(),
							})
							.nullish(),
						id: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullable()
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'knowledgeBases.createAKnowledgeBase': define(
		'POST',
		'/knowledge-bases',
		{
			body: z.discriminatedUnion('sourceType', [
				z.strictObject({
					name: z.string().min(1).max(50),
					sourceType: z.literal('URL'),
					url: z.string().min(1),
				}),
				z.strictObject({
					name: z.string().min(1).max(50),
					sourceType: z.literal('CUSTOM'),
					text: z.string().min(1),
				}),
			]),
		},
		z.looseObject({
			data: z
				.looseObject({
					attributes: z
						.looseObject({
							createdAt: z.string().nullish(),
							fileExtension: z.string().nullable().nullish(),
							name: z.string().nullish(),
							sourceType: z.string().nullish(),
							sourceUrl: z.string().nullable().nullish(),
							status: z.string().nullish(),
							updatedAt: z.string().nullish(),
							voiceAgentIds: z.array(z.string()).nullable().nullish(),
						})
						.nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'knowledgeBases.uploadAKnowledgeBaseFile': define(
		'POST',
		'/knowledge-bases/files',
		{ file: FileInputSchema },
		z.looseObject({
			data: z
				.looseObject({
					attributes: z
						.looseObject({
							createdAt: z.string().nullish(),
							fileExtension: z.string().nullable().nullish(),
							name: z.string().nullish(),
							sourceType: z.string().nullish(),
							sourceUrl: z.string().nullable().nullish(),
							status: z.string().nullish(),
							updatedAt: z.string().nullish(),
							voiceAgentIds: z.array(z.string()).nullable().nullish(),
						})
						.nullish(),
					id: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			server: 'public',
			multipart: ['file'],
			timeoutMs: 120_000,
			maxFileBytes: 26214400,
		},
	),
	'knowledgeBases.deleteAKnowledgeBase': define(
		'DELETE',
		'/knowledge-bases/{knowledgeBaseId}',
		{ knowledgeBaseId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'dialerCampaigns.createADialerCampaign': define(
		'POST',
		'/dialer/campaigns',
		{
			body: z.strictObject({
				name: z.string().min(1).max(255),
				mode: z.enum(['sequential', 'parallel']),
				kind: z.enum(['human']).optional(),
				calling_policy: z
					.strictObject({
						answer_wait: z.int().min(0).optional(),
						after_call: z.int().min(0).optional(),
						recording: z.boolean().optional(),
						number_selection: z.string().optional(),
						outbound_number_id: z.int().min(1).nullable().optional(),
						number_rotation_enabled: z.boolean().optional(),
						parallel_calls: z.int().min(0).optional(),
						voicemail_drop_id: z.int().min(0).optional(),
					})
					.optional(),
				queue_policy: z
					.strictObject({
						lock_size: z.int().min(0).optional(),
						pinned_callback_hold_ms: z.int().min(0).optional(),
						refill_amount: z.int().min(0).optional(),
						sizing_mode: z.string().optional(),
						min: z.int().min(0).optional(),
						max: z.int().min(0).optional(),
						multiplier: z.number().min(0).optional(),
						threshold: z.int().min(0).optional(),
						manual_refill: z.boolean().optional(),
					})
					.optional(),
				retry_policy: z
					.strictObject({
						max_attempts: z.int().min(0).nullable().optional(),
						retry_schedule: z
							.array(
								z.strictObject({
									value: z.int().min(1).max(999),
									unit: z.enum(['minutes', 'hours', 'days']),
								}),
							)
							.min(1)
							.max(19)
							.nullable()
							.optional(),
						interval_hours: z.number().min(0).optional(),
						excluded_dispositions: z.array(z.string()).optional(),
						dnc_tag_ids: z.array(z.int().min(0)).optional(),
					})
					.optional(),
				schedule_policy: z
					.strictObject({
						start_date: z.iso.date().optional(),
						start_time: z.string().optional(),
						timezone_rule_enabled: z.boolean().optional(),
					})
					.optional(),
				ttl_policy: z
					.strictObject({
						mode: z.string().optional(),
						hours: z.int().min(0).optional(),
						paused_hours: z.int().min(0).optional(),
					})
					.optional(),
				waterfall_order: z
					.array(z.enum(['favorite', 'rescheduled', 'retry', 'fresh']))
					.optional(),
				agent_permissions: z
					.strictObject({
						skip: z.boolean().optional(),
						remove: z.boolean().optional(),
						reorder: z.boolean().optional(),
					})
					.optional(),
				call_script_id: z.int().min(1).nullable().optional(),
				survey_id: z.int().min(1).nullable().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			mode: z.string().nullish(),
			kind: z.string().nullish(),
			status: z.string().nullish(),
			calling_policy: z
				.looseObject({
					answer_wait: z.number().nullish(),
					after_call: z.number().nullish(),
					recording: z.boolean().nullish(),
					number_selection: z.string().nullish(),
					outbound_number_id: z.number().nullable().nullish(),
					number_rotation_enabled: z.boolean().nullish(),
					parallel_calls: z.number().nullish(),
					voicemail_drop_id: z.number().nullish(),
				})
				.nullish(),
			queue_policy: z
				.looseObject({
					lock_size: z.number().nullish(),
					pinned_callback_hold_ms: z.number().nullish(),
					refill_amount: z.number().nullish(),
					sizing_mode: z.string().nullish(),
					min: z.number().nullish(),
					max: z.number().nullish(),
					multiplier: z.number().nullish(),
					threshold: z.number().nullish(),
					manual_refill: z.boolean().nullish(),
				})
				.nullish(),
			retry_policy: z
				.looseObject({
					max_attempts: z.number().nullable().nullish(),
					retry_schedule: z
						.array(
							z.looseObject({
								value: z.number().nullish(),
								unit: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					interval_hours: z.number().nullish(),
					excluded_dispositions: z.array(z.string()).nullish(),
					dnc_tag_ids: z.array(z.number()).nullish(),
				})
				.nullish(),
			schedule_policy: z
				.looseObject({
					start_date: z.string().nullish(),
					start_time: z.string().nullish(),
					timezone_rule_enabled: z.boolean().nullish(),
				})
				.nullish(),
			ttl_policy: z
				.looseObject({
					mode: z.string().nullish(),
					hours: z.number().nullish(),
					paused_hours: z.number().nullish(),
				})
				.nullish(),
			waterfall_order: z.array(z.string()).nullish(),
			agent_permissions: z
				.looseObject({
					skip: z.boolean().nullish(),
					remove: z.boolean().nullish(),
					reorder: z.boolean().nullish(),
				})
				.nullish(),
			call_script_id: z.string().nullable().nullish(),
			survey_id: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerCampaigns.listDialerCampaigns': define(
		'GET',
		'/dialer/campaigns',
		{
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			status: z
				.enum(['initializing', 'active', 'inactive', 'archived', 'deleted'])
				.optional(),
			include_deleted: z.boolean().optional(),
			mode: z.enum(['sequential', 'parallel']).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						mode: z.string().nullish(),
						kind: z.string().nullish(),
						status: z.string().nullish(),
						calling_policy: z
							.looseObject({
								answer_wait: z.number().nullish(),
								after_call: z.number().nullish(),
								recording: z.boolean().nullish(),
								number_selection: z.string().nullish(),
								outbound_number_id: z.number().nullable().nullish(),
								number_rotation_enabled: z.boolean().nullish(),
								parallel_calls: z.number().nullish(),
								voicemail_drop_id: z.number().nullish(),
							})
							.nullish(),
						queue_policy: z
							.looseObject({
								lock_size: z.number().nullish(),
								pinned_callback_hold_ms: z.number().nullish(),
								refill_amount: z.number().nullish(),
								sizing_mode: z.string().nullish(),
								min: z.number().nullish(),
								max: z.number().nullish(),
								multiplier: z.number().nullish(),
								threshold: z.number().nullish(),
								manual_refill: z.boolean().nullish(),
							})
							.nullish(),
						retry_policy: z
							.looseObject({
								max_attempts: z.number().nullable().nullish(),
								retry_schedule: z.array(z.unknown()).nullable().nullish(),
								interval_hours: z.number().nullish(),
								excluded_dispositions: z.array(z.unknown()).nullish(),
								dnc_tag_ids: z.array(z.unknown()).nullish(),
							})
							.nullish(),
						schedule_policy: z
							.looseObject({
								start_date: z.string().nullish(),
								start_time: z.string().nullish(),
								timezone_rule_enabled: z.boolean().nullish(),
							})
							.nullish(),
						ttl_policy: z
							.looseObject({
								mode: z.string().nullish(),
								hours: z.number().nullish(),
								paused_hours: z.number().nullish(),
							})
							.nullish(),
						waterfall_order: z.array(z.string()).nullish(),
						agent_permissions: z
							.looseObject({
								skip: z.boolean().nullish(),
								remove: z.boolean().nullish(),
								reorder: z.boolean().nullish(),
							})
							.nullish(),
						call_script_id: z.string().nullable().nullish(),
						survey_id: z.string().nullable().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						archived_at: z.string().nullable().nullish(),
						deleted_at: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({ nextCursor: z.string().nullable().nullish() })
				.nullish(),
		}),
		{
			query: ['cursor', 'limit', 'status', 'include_deleted', 'mode'],
			server: 'public',
		},
	),
	'dialerCampaigns.getADialerCampaign': define(
		'GET',
		'/dialer/campaigns/{campaignId}',
		{ campaignId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			mode: z.string().nullish(),
			kind: z.string().nullish(),
			status: z.string().nullish(),
			calling_policy: z
				.looseObject({
					answer_wait: z.number().nullish(),
					after_call: z.number().nullish(),
					recording: z.boolean().nullish(),
					number_selection: z.string().nullish(),
					outbound_number_id: z.number().nullable().nullish(),
					number_rotation_enabled: z.boolean().nullish(),
					parallel_calls: z.number().nullish(),
					voicemail_drop_id: z.number().nullish(),
				})
				.nullish(),
			queue_policy: z
				.looseObject({
					lock_size: z.number().nullish(),
					pinned_callback_hold_ms: z.number().nullish(),
					refill_amount: z.number().nullish(),
					sizing_mode: z.string().nullish(),
					min: z.number().nullish(),
					max: z.number().nullish(),
					multiplier: z.number().nullish(),
					threshold: z.number().nullish(),
					manual_refill: z.boolean().nullish(),
				})
				.nullish(),
			retry_policy: z
				.looseObject({
					max_attempts: z.number().nullable().nullish(),
					retry_schedule: z
						.array(
							z.looseObject({
								value: z.number().nullish(),
								unit: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					interval_hours: z.number().nullish(),
					excluded_dispositions: z.array(z.string()).nullish(),
					dnc_tag_ids: z.array(z.number()).nullish(),
				})
				.nullish(),
			schedule_policy: z
				.looseObject({
					start_date: z.string().nullish(),
					start_time: z.string().nullish(),
					timezone_rule_enabled: z.boolean().nullish(),
				})
				.nullish(),
			ttl_policy: z
				.looseObject({
					mode: z.string().nullish(),
					hours: z.number().nullish(),
					paused_hours: z.number().nullish(),
				})
				.nullish(),
			waterfall_order: z.array(z.string()).nullish(),
			agent_permissions: z
				.looseObject({
					skip: z.boolean().nullish(),
					remove: z.boolean().nullish(),
					reorder: z.boolean().nullish(),
				})
				.nullish(),
			call_script_id: z.string().nullable().nullish(),
			survey_id: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'dialerCampaigns.updateADialerCampaign': define(
		'PATCH',
		'/dialer/campaigns/{campaignId}',
		{
			campaignId: z.string().min(1),
			body: z.strictObject({
				name: z.string().min(1).max(255).optional(),
				mode: z.enum(['sequential', 'parallel']).optional(),
				kind: z.enum(['human', 'voice_agent']).optional(),
				status: z
					.enum(['initializing', 'active', 'inactive', 'archived', 'deleted'])
					.optional(),
				calling_policy: z
					.strictObject({
						answer_wait: z.int().min(0).optional(),
						after_call: z.int().min(0).optional(),
						recording: z.boolean().optional(),
						number_selection: z.string().optional(),
						outbound_number_id: z.int().min(1).nullable().optional(),
						number_rotation_enabled: z.boolean().optional(),
						parallel_calls: z.int().min(0).optional(),
						voicemail_drop_id: z.int().min(0).optional(),
					})
					.optional(),
				queue_policy: z
					.strictObject({
						lock_size: z.int().min(0).optional(),
						pinned_callback_hold_ms: z.int().min(0).optional(),
						refill_amount: z.int().min(0).optional(),
						sizing_mode: z.string().optional(),
						min: z.int().min(0).optional(),
						max: z.int().min(0).optional(),
						multiplier: z.number().min(0).optional(),
						threshold: z.int().min(0).optional(),
						manual_refill: z.boolean().optional(),
					})
					.optional(),
				retry_policy: z
					.strictObject({
						max_attempts: z.int().min(0).nullable().optional(),
						retry_schedule: z
							.array(
								z.strictObject({
									value: z.int().min(1).max(999),
									unit: z.enum(['minutes', 'hours', 'days']),
								}),
							)
							.min(1)
							.max(19)
							.nullable()
							.optional(),
						interval_hours: z.number().min(0).optional(),
						excluded_dispositions: z.array(z.string()).optional(),
						dnc_tag_ids: z.array(z.int().min(0)).optional(),
					})
					.optional(),
				schedule_policy: z
					.strictObject({
						start_date: z.iso.date().optional(),
						start_time: z.string().optional(),
						timezone_rule_enabled: z.boolean().optional(),
					})
					.optional(),
				ttl_policy: z
					.strictObject({
						mode: z.string().optional(),
						hours: z.int().min(0).optional(),
						paused_hours: z.int().min(0).optional(),
					})
					.optional(),
				waterfall_order: z
					.array(z.enum(['favorite', 'rescheduled', 'retry', 'fresh']))
					.optional(),
				agent_permissions: z
					.strictObject({
						skip: z.boolean().optional(),
						remove: z.boolean().optional(),
						reorder: z.boolean().optional(),
					})
					.optional(),
				call_script_id: z.int().min(1).nullable().optional(),
				survey_id: z.int().min(1).nullable().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			mode: z.string().nullish(),
			kind: z.string().nullish(),
			status: z.string().nullish(),
			calling_policy: z
				.looseObject({
					answer_wait: z.number().nullish(),
					after_call: z.number().nullish(),
					recording: z.boolean().nullish(),
					number_selection: z.string().nullish(),
					outbound_number_id: z.number().nullable().nullish(),
					number_rotation_enabled: z.boolean().nullish(),
					parallel_calls: z.number().nullish(),
					voicemail_drop_id: z.number().nullish(),
				})
				.nullish(),
			queue_policy: z
				.looseObject({
					lock_size: z.number().nullish(),
					pinned_callback_hold_ms: z.number().nullish(),
					refill_amount: z.number().nullish(),
					sizing_mode: z.string().nullish(),
					min: z.number().nullish(),
					max: z.number().nullish(),
					multiplier: z.number().nullish(),
					threshold: z.number().nullish(),
					manual_refill: z.boolean().nullish(),
				})
				.nullish(),
			retry_policy: z
				.looseObject({
					max_attempts: z.number().nullable().nullish(),
					retry_schedule: z
						.array(
							z.looseObject({
								value: z.number().nullish(),
								unit: z.string().nullish(),
							}),
						)
						.nullable()
						.nullish(),
					interval_hours: z.number().nullish(),
					excluded_dispositions: z.array(z.string()).nullish(),
					dnc_tag_ids: z.array(z.number()).nullish(),
				})
				.nullish(),
			schedule_policy: z
				.looseObject({
					start_date: z.string().nullish(),
					start_time: z.string().nullish(),
					timezone_rule_enabled: z.boolean().nullish(),
				})
				.nullish(),
			ttl_policy: z
				.looseObject({
					mode: z.string().nullish(),
					hours: z.number().nullish(),
					paused_hours: z.number().nullish(),
				})
				.nullish(),
			waterfall_order: z.array(z.string()).nullish(),
			agent_permissions: z
				.looseObject({
					skip: z.boolean().nullish(),
					remove: z.boolean().nullish(),
					reorder: z.boolean().nullish(),
				})
				.nullish(),
			call_script_id: z.string().nullable().nullish(),
			survey_id: z.string().nullable().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			archived_at: z.string().nullable().nullish(),
			deleted_at: z.string().nullable().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerCampaigns.deleteADialerCampaign': define(
		'DELETE',
		'/dialer/campaigns/{campaignId}',
		{ campaignId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'dialerCampaigns.replaceACampaignsAssociations': define(
		'PUT',
		'/dialer/campaigns/{campaignId}/associations',
		{
			campaignId: z.string().min(1),
			body: z.strictObject({
				target_tag: z
					.array(
						z.union([
							z.strictObject({
								ref_id: z.int().min(1),
								priority: z.int().min(0).optional(),
								label: z.string().max(60).optional(),
							}),
							z.int().min(1),
						]),
					)
					.optional(),
				queue_group: z
					.array(
						z.union([
							z.strictObject({
								ref_id: z.int().min(1),
								priority: z.int().min(0).optional(),
								label: z.string().max(60).optional(),
							}),
							z.int().min(1),
						]),
					)
					.optional(),
				agent: z
					.array(
						z.union([
							z.strictObject({
								ref_id: z.int().min(1),
								priority: z.int().min(0).optional(),
								label: z.string().max(60).optional(),
							}),
							z.int().min(1),
						]),
					)
					.optional(),
			}),
		},
		z.looseObject({
			target_tag: z
				.array(
					z.looseObject({
						ref_id: z.number().nullish(),
						priority: z.number().nullish(),
						label: z.string().nullable().nullish(),
						origin: z.string().nullish(),
					}),
				)
				.nullish(),
			queue_group: z.array(z.number()).nullish(),
			agent: z.array(z.number()).nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerCampaigns.getACampaignsAssociations': define(
		'GET',
		'/dialer/campaigns/{campaignId}/associations',
		{ campaignId: z.string().min(1) },
		z.looseObject({
			target_tag: z
				.array(
					z.looseObject({
						ref_id: z.number().nullish(),
						priority: z.number().nullish(),
						label: z.string().nullable().nullish(),
						origin: z.string().nullish(),
					}),
				)
				.nullish(),
			queue_group: z.array(z.number()).nullish(),
			agent: z.array(z.number()).nullish(),
		}),
		{ server: 'public' },
	),
	'dialerCampaigns.replaceACampaignsDispositionButtons': define(
		'PUT',
		'/dialer/campaigns/{campaignId}/disposition-buttons',
		{
			campaignId: z.string().min(1),
			body: z.strictObject({
				buttons: z.array(
					z.strictObject({
						tag_id: z.int().min(1),
						outcome_kind: z.enum([
							'successful_positive',
							'successful_negative',
							'rescheduled',
							'unsuccessful_call_again',
							'unsuccessful_do_not_call',
						]),
						display_order: z.int().min(0).optional(),
						color: z.json().optional(),
					}),
				),
			}),
		},
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				tag_id: z.string().nullish(),
				outcome_kind: z.string().nullish(),
				color: z.string().nullable().nullish(),
				display_order: z.number().nullish(),
				name: z.string().nullable().nullish(),
				outcome: z.string().nullable().nullish(),
			}),
		),
		{ body: 'body', server: 'public' },
	),
	'dialerCampaigns.getACampaignsDispositionButtons': define(
		'GET',
		'/dialer/campaigns/{campaignId}/disposition-buttons',
		{ campaignId: z.string().min(1) },
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				tag_id: z.string().nullish(),
				outcome_kind: z.string().nullish(),
				color: z.string().nullable().nullish(),
				display_order: z.number().nullish(),
				name: z.string().nullable().nullish(),
				outcome: z.string().nullable().nullish(),
			}),
		),
		{ server: 'public' },
	),
	'dialer.listDispositionTags': define(
		'GET',
		'/dialer/disposition-tags',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullable().nullish(),
						outcome: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({ nextCursor: z.string().nullable().nullish() })
				.nullish(),
		}),
		{ server: 'public' },
	),
	'dialerCampaigns.getACampaignsStatistics': define(
		'GET',
		'/dialer/campaigns/{campaignId}/statistics',
		{
			campaignId: z.string().min(1),
			dateFrom: z.iso.datetime({ offset: true }).optional(),
			dateTo: z.iso.datetime({ offset: true }).optional(),
			includeDurations: z.boolean().optional(),
		},
		z.looseObject({
			campaign_id: z.string().nullish(),
			contact_states: z
				.looseObject({
					pending: z.number().nullish(),
					scheduled: z.number().nullish(),
					completed: z.number().nullish(),
					dnc: z.number().nullish(),
					exhausted: z.number().nullish(),
					excluded: z.number().nullish(),
				})
				.nullish(),
			contact_states_dialable: z
				.looseObject({
					pending: z.number().nullish(),
					scheduled: z.number().nullish(),
					completed: z.number().nullish(),
					dnc: z.number().nullish(),
					exhausted: z.number().nullish(),
					excluded: z.number().nullish(),
				})
				.nullish(),
			contact_states_repeated: z
				.looseObject({
					pending: z.number().nullish(),
					scheduled: z.number().nullish(),
					completed: z.number().nullish(),
					dnc: z.number().nullish(),
					exhausted: z.number().nullish(),
					excluded: z.number().nullish(),
				})
				.nullish(),
			pending_by_category: z
				.looseObject({
					favorite: z.number().nullish(),
					rescheduled: z.number().nullish(),
					retry: z.number().nullish(),
					fresh: z.number().nullish(),
				})
				.nullish(),
			total_contacts_at_range_end: z.number().nullish(),
			open_assignments: z.number().nullish(),
			assigned_by_state: z
				.looseObject({
					pending: z.number().nullish(),
					scheduled: z.number().nullish(),
				})
				.nullish(),
			assigned_pending_by_category: z
				.looseObject({
					favorite: z.number().nullish(),
					rescheduled: z.number().nullish(),
					retry: z.number().nullish(),
					fresh: z.number().nullish(),
				})
				.nullish(),
			total_dialed: z.number().nullish(),
			total_answered: z.number().nullish(),
			answer_rate: z.number().nullish(),
			num_rescheduled: z.number().nullish(),
			num_dropped: z.number().nullish(),
			num_dispositioned: z.number().nullish(),
			num_conversions: z.number().nullish(),
			conversion_rate: z.number().nullish(),
			num_reached_human: z.number().nullish(),
			num_reached_voicemail: z.number().nullish(),
			num_reached_other_machine: z.number().nullish(),
			attempt_no_split: z
				.looseObject({
					first_attempt: z.number().nullish(),
					repeat_attempt: z.number().nullish(),
				})
				.nullish(),
			distinct_called_contacts: z.number().nullable().nullish(),
			distinct_answered_contacts: z.number().nullish(),
			call_durations: z
				.looseObject({
					calls: z.number().nullish(),
					answered_calls: z.number().nullish(),
					talk_seconds: z.number().nullish(),
					total_seconds: z.number().nullish(),
					ring_seconds: z.number().nullish(),
					avg_talk_seconds: z.number().nullish(),
					avg_ring_seconds: z.number().nullish(),
					max_talk_seconds: z.number().nullish(),
				})
				.nullable()
				.nullish(),
			disposition_breakdown: z
				.array(
					z.looseObject({
						tag_id: z.string().nullish(),
						count: z.number().nullish(),
						name: z.string().nullable().nullish(),
						color: z.string().nullable().nullish(),
						outcome: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			updated_at: z.string().nullable().nullish(),
			range: z
				.looseObject({ from: z.string().nullish(), to: z.string().nullish() })
				.nullable()
				.nullish(),
		}),
		{ query: ['dateFrom', 'dateTo', 'includeDurations'], server: 'public' },
	),
	'dialerCampaigns.listACampaignsContacts': define(
		'GET',
		'/dialer/campaigns/{campaignId}/contacts',
		{
			campaignId: z.string().min(1),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			queueTag: z
				.array(
					z.enum([
						'assigned',
						'scheduled',
						'completed',
						'dnc',
						'exhausted',
						'excluded',
						'fresh',
						'retry',
						'rescheduled',
						'favorite',
					]),
				)
				.optional(),
			search: z.string().max(200).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						campaign_contact_id: z.string().nullish(),
						contact_id: z.string().nullish(),
						display_name: z.string().nullable().nullish(),
						phone_number: z.string().nullable().nullish(),
						queue_tag: z.string().nullish(),
						attempt_count: z.number().nullish(),
						next_eligible_at: z.string().nullish(),
						owner_user_id: z.string().nullable().nullish(),
						callback_notes: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({
					nextCursor: z.string().nullable().nullish(),
					total: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['cursor', 'limit', 'queueTag', 'search'], server: 'public' },
	),
	'dialerCampaigns.peekAtTheNextContactsToBeDialed': define(
		'GET',
		'/dialer/campaigns/{campaignId}/contacts/next',
		{
			campaignId: z.string().min(1),
			count: z.int().min(1).max(100).optional(),
		},
		z.array(
			z.looseObject({
				campaign_contact_id: z.string().nullish(),
				contact_id: z.string().nullish(),
				category: z.string().nullish(),
				phone_numbers: z.array(z.string()).nullish(),
				display_name: z.string().nullable().nullish(),
				timezone: z.string().nullable().nullish(),
				callback_notes: z.string().nullable().nullish(),
			}),
		),
		{ query: ['count'], server: 'public' },
	),
	'dialerCampaigns.getOneCampaignContact': define(
		'GET',
		'/dialer/campaigns/{campaignId}/contacts/{campaignContactId}',
		{ campaignId: z.string().min(1), campaignContactId: z.string().min(1) },
		z.looseObject({
			campaign_contact_id: z.string().nullish(),
			contact_id: z.string().nullish(),
			display_name: z.string().nullable().nullish(),
			phone_number: z.string().nullable().nullish(),
			queue_tag: z.string().nullish(),
			attempt_count: z.number().nullish(),
			next_eligible_at: z.string().nullish(),
			owner_user_id: z.string().nullable().nullish(),
			callback_notes: z.string().nullable().nullish(),
			tags: z.array(z.string()).nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'dialerCampaigns.requestACampaignDataExport': define(
		'POST',
		'/dialer/campaigns/{campaignId}/exports',
		{
			campaignId: z.string().min(1),
			body: z.strictObject({
				type: z.enum(['call_history', 'survey_responses']),
				format: z.enum(['csv', 'xlsx']),
				filters: z
					.strictObject({
						contactId: z.int().min(1).optional(),
						userId: z.int().min(1).optional(),
						dateFrom: z.iso.datetime({ offset: true }).optional(),
						dateTo: z.iso.datetime({ offset: true }).optional(),
					})
					.optional(),
			}),
		},
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerExports.getAnExportJobsStatus': define(
		'GET',
		'/dialer/exports/{jobId}',
		{ jobId: z.uuid() },
		z.looseObject({
			jobId: z.string().nullish(),
			status: z.string().nullish(),
			progress: z
				.looseObject({
					currentPartition: z.number().nullish(),
					totalPartitions: z.number().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			completedAt: z.string().nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'dialerScripts.createACallScript': define(
		'POST',
		'/dialer/scripts',
		{
			body: z.strictObject({
				name: z.string().min(1).max(255),
				body: z.string().min(1),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			body: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerScripts.listCallScripts': define(
		'GET',
		'/dialer/scripts',
		{
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			include_archived: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						body: z.string().nullish(),
						is_archived: z.boolean().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({ nextCursor: z.string().nullable().nullish() })
				.nullish(),
		}),
		{ query: ['cursor', 'limit', 'include_archived'], server: 'public' },
	),
	'dialerScripts.getACallScript': define(
		'GET',
		'/dialer/scripts/{scriptId}',
		{ scriptId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			body: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'dialerScripts.updateACallScript': define(
		'PATCH',
		'/dialer/scripts/{scriptId}',
		{
			scriptId: z.string().min(1),
			body: z.strictObject({
				name: z.string().min(1).max(255).optional(),
				body: z.string().min(1).optional(),
				is_archived: z.boolean().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			body: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerScripts.archiveACallScript': define(
		'DELETE',
		'/dialer/scripts/{scriptId}',
		{ scriptId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'dialerSurveys.createASurvey': define(
		'POST',
		'/dialer/surveys',
		{
			body: z.strictObject({
				name: z.string().min(1).max(255),
				questions: z
					.array(
						z.strictObject({
							label: z.string().min(1).max(1000),
							type: z.enum(['text', 'textarea', 'radio', 'checkbox', 'select']),
							is_required: z.boolean().optional(),
							display_order: z.int().min(0).optional(),
							options: z
								.array(
									z.strictObject({
										label: z.string().min(1).max(500),
										display_order: z.int().min(0).optional(),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						is_required: z.boolean().nullish(),
						display_order: z.number().nullish(),
						options: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									display_order: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerSurveys.listSurveys': define(
		'GET',
		'/dialer/surveys',
		{
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			include_archived: z.boolean().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						is_archived: z.boolean().nullish(),
						question_count: z.number().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({ nextCursor: z.string().nullable().nullish() })
				.nullish(),
		}),
		{ query: ['cursor', 'limit', 'include_archived'], server: 'public' },
	),
	'dialerSurveys.getASurvey': define(
		'GET',
		'/dialer/surveys/{surveyId}',
		{ surveyId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						is_required: z.boolean().nullish(),
						display_order: z.number().nullish(),
						options: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									display_order: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'dialerSurveys.renameOrArchiveASurvey': define(
		'PATCH',
		'/dialer/surveys/{surveyId}',
		{
			surveyId: z.string().min(1),
			body: z.strictObject({
				name: z.string().min(1).max(255).optional(),
				is_archived: z.boolean().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						is_required: z.boolean().nullish(),
						display_order: z.number().nullish(),
						options: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									display_order: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'dialerSurveys.replaceASurveysQuestions': define(
		'PUT',
		'/dialer/surveys/{surveyId}/questions',
		{
			surveyId: z.string().min(1),
			body: z.strictObject({
				questions: z.array(
					z.strictObject({
						label: z.string().min(1).max(1000),
						type: z.enum(['text', 'textarea', 'radio', 'checkbox', 'select']),
						is_required: z.boolean().optional(),
						display_order: z.int().min(0).optional(),
						options: z
							.array(
								z.strictObject({
									label: z.string().min(1).max(500),
									display_order: z.int().min(0).optional(),
								}),
							)
							.optional(),
					}),
				),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			is_archived: z.boolean().nullish(),
			questions: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						is_required: z.boolean().nullish(),
						display_order: z.number().nullish(),
						options: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									display_order: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'webhookSubscriptions.listWebhookEventTypes': define(
		'GET',
		'/webhooks/event-types',
		{ include: z.enum(['schema']).optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						description: z.string().nullish(),
						groupName: z.string().nullish(),
						schemas: z.record(z.string(), z.looseObject({})).nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['include'], server: 'public' },
	),
	'webhookSubscriptions.listWebhookEndpoints': define(
		'GET',
		'/webhooks/endpoints',
		{ limit: z.int().optional(), cursor: z.string().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						url: z.string().nullish(),
						description: z.string().nullish(),
						eventTypes: z.array(z.string()).nullable().nullish(),
						status: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						secret: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'webhookSubscriptions.createAWebhookEndpoint': define(
		'POST',
		'/webhooks/endpoints',
		{
			'Idempotency-Key': z.string().max(255).optional(),
			body: z.strictObject({
				url: z.string().max(2048),
				description: z.string().max(500).optional(),
				eventTypes: z.array(z.string()).min(1).nullable().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			description: z.string().nullish(),
			eventTypes: z.array(z.string()).nullable().nullish(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			secret: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'], server: 'public' },
	),
	'webhookSubscriptions.getAWebhookEndpoint': define(
		'GET',
		'/webhooks/endpoints/{endpointId}',
		{ endpointId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			description: z.string().nullish(),
			eventTypes: z.array(z.string()).nullable().nullish(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			secret: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'webhookSubscriptions.updateAWebhookEndpoint': define(
		'PATCH',
		'/webhooks/endpoints/{endpointId}',
		{
			endpointId: z.string().min(1),
			body: z.strictObject({
				url: z.string().max(2048).optional(),
				description: z.string().max(500).optional(),
				eventTypes: z.array(z.string()).min(1).nullable().optional(),
				enabled: z.boolean().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			url: z.string().nullish(),
			description: z.string().nullish(),
			eventTypes: z.array(z.string()).nullable().nullish(),
			status: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			secret: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'webhookSubscriptions.deleteAWebhookEndpoint': define(
		'DELETE',
		'/webhooks/endpoints/{endpointId}',
		{ endpointId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'webhookSubscriptions.sendATestEvent': define(
		'POST',
		'/webhooks/endpoints/{endpointId}/test',
		{
			endpointId: z.string().min(1),
			body: z.strictObject({ eventType: z.string() }),
		},
		z.looseObject({ deliveryId: z.string().nullish() }),
		{ body: 'body', server: 'public' },
	),
	'webhookSubscriptions.listDeliveries': define(
		'GET',
		'/webhooks/endpoints/{endpointId}/deliveries',
		{
			endpointId: z.string().min(1),
			limit: z.int().optional(),
			cursor: z.string().optional(),
			status: z.enum(['succeeded', 'failed']).optional(),
			eventType: z.string().optional(),
			since: z.iso.datetime({ offset: true }).optional(),
			until: z.iso.datetime({ offset: true }).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						eventType: z.string().nullish(),
						eventId: z.string().nullable().nullish(),
						status: z.string().nullish(),
						nextAttemptAt: z.string().nullable().nullish(),
						createdAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			query: ['limit', 'cursor', 'status', 'eventType', 'since', 'until'],
			server: 'public',
		},
	),
	'webhookSubscriptions.getADelivery': define(
		'GET',
		'/webhooks/endpoints/{endpointId}/deliveries/{deliveryId}',
		{ endpointId: z.string().min(1), deliveryId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			eventType: z.string().nullish(),
			eventId: z.string().nullable().nullish(),
			status: z.string().nullish(),
			nextAttemptAt: z.string().nullable().nullish(),
			createdAt: z.string().nullish(),
			payload: z.looseObject({}).nullable().nullish(),
			attempts: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						createdAt: z.string().nullish(),
						status: z.string().nullish(),
						responseStatusCode: z.number().nullish(),
						responseDurationMs: z.number().nullish(),
						responseBody: z.string().nullish(),
						responseTruncated: z.boolean().nullish(),
						trigger: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ server: 'public' },
	),
	'webhookSubscriptions.retryADelivery': define(
		'POST',
		'/webhooks/endpoints/{endpointId}/deliveries/{deliveryId}/retry',
		{ endpointId: z.string().min(1), deliveryId: z.string().min(1) },
		z.looseObject({ deliveryId: z.string().nullish() }),
		{ server: 'public' },
	),
	'contacts.lookUpContacts': define(
		'POST',
		'/contacts/lookup',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			body: z.strictObject({
				phones: z.array(z.string()).max(50).optional(),
				emails: z.array(z.string()).max(50).optional(),
				type: z.enum(['contact', 'lead']).optional(),
			}),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						name: z.string().nullable().nullish(),
						title: z.string().nullable().nullish(),
						company: z.string().nullable().nullish(),
						industry: z.string().nullable().nullish(),
						website: z.string().nullable().nullish(),
						address: z.string().nullable().nullish(),
						city: z.string().nullable().nullish(),
						state: z.string().nullable().nullish(),
						zip: z.string().nullable().nullish(),
						country: z
							.looseObject({
								code: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullable()
							.nullish(),
						phones: z.array(z.string()).nullish(),
						emails: z.array(z.string()).nullish(),
						tags: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									readOnly: z.unknown().nullish(),
								}),
							)
							.nullish(),
						customFields: z.record(z.string(), z.string()).nullish(),
						favoriteUserId: z.string().nullable().nullish(),
						source: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						dashboardUrl: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', query: ['limit', 'cursor'], server: 'public' },
	),
	'contacts.bulkUpsertContacts': define(
		'POST',
		'/contacts/bulk',
		{
			body: z.strictObject({
				matchBy: z.enum(['phone', 'email', 'emailOrPhone']),
				contacts: z
					.array(
						z.strictObject({
							name: z.string().min(1).max(150),
							type: z.enum(['contact', 'lead']).optional(),
							title: z.string().max(255).optional(),
							company: z.string().max(100).optional(),
							industry: z.string().max(100).optional(),
							website: z.string().max(500).optional(),
							address: z.string().max(255).optional(),
							city: z.string().max(255).optional(),
							state: z.string().max(255).optional(),
							zip: z.string().max(15).optional(),
							countryCode: z.string().optional(),
							phones: z.array(z.string()).max(20).optional(),
							emails: z.array(z.string()).max(20).optional(),
							tagIds: z.array(z.string()).max(50).optional(),
							customFields: z
								.record(z.string(), z.string().max(255))
								.optional(),
							favoriteUserId: z.string().optional(),
						}),
					)
					.min(1)
					.max(100),
			}),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.number().nullish(),
						status: z.string().nullish(),
						operation: z.string().nullish(),
						contact: z
							.looseObject({
								id: z.unknown().nullish(),
								type: z.unknown().nullish(),
								name: z.unknown().nullish(),
								title: z.unknown().nullish(),
								company: z.unknown().nullish(),
								industry: z.unknown().nullish(),
								website: z.unknown().nullish(),
								address: z.unknown().nullish(),
								city: z.unknown().nullish(),
								state: z.unknown().nullish(),
								zip: z.unknown().nullish(),
								country: z.unknown().nullish(),
								phones: z.unknown().nullish(),
								emails: z.unknown().nullish(),
								tags: z.unknown().nullish(),
								customFields: z.unknown().nullish(),
								favoriteUserId: z.unknown().nullish(),
								source: z.unknown().nullish(),
								createdAt: z.unknown().nullish(),
								updatedAt: z.unknown().nullish(),
								dashboardUrl: z.unknown().nullish(),
							})
							.nullish(),
						error: z
							.looseObject({
								code: z.unknown().nullish(),
								message: z.unknown().nullish(),
								target: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'contacts.get': define(
		'GET',
		'/contacts/{contactId}',
		{ contactId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullable().nullish(),
			title: z.string().nullable().nullish(),
			company: z.string().nullable().nullish(),
			industry: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			address: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
			zip: z.string().nullable().nullish(),
			country: z
				.looseObject({ code: z.string().nullish(), name: z.string().nullish() })
				.nullable()
				.nullish(),
			phones: z.array(z.string()).nullish(),
			emails: z.array(z.string()).nullish(),
			tags: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						readOnly: z.boolean().nullish(),
					}),
				)
				.nullish(),
			customFields: z.record(z.string(), z.string()).nullish(),
			favoriteUserId: z.string().nullable().nullish(),
			source: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			dashboardUrl: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'contacts.update': define(
		'PATCH',
		'/contacts/{contactId}',
		{
			contactId: z.string().min(1),
			body: z.strictObject({
				name: z.string().min(1).max(150).optional(),
				type: z.enum(['contact']).optional(),
				title: z.string().max(255).nullable().optional(),
				company: z.string().max(100).nullable().optional(),
				industry: z.string().max(100).nullable().optional(),
				website: z.string().max(500).nullable().optional(),
				address: z.string().max(255).nullable().optional(),
				city: z.string().max(255).nullable().optional(),
				state: z.string().max(255).nullable().optional(),
				zip: z.string().max(15).nullable().optional(),
				countryCode: z.string().optional(),
				phones: z.array(z.string()).max(20).optional(),
				emails: z.array(z.string()).max(20).optional(),
				customFields: z
					.record(z.string(), z.string().max(255).nullable())
					.optional(),
				favoriteUserId: z.string().nullable().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullable().nullish(),
			title: z.string().nullable().nullish(),
			company: z.string().nullable().nullish(),
			industry: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			address: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
			zip: z.string().nullable().nullish(),
			country: z
				.looseObject({ code: z.string().nullish(), name: z.string().nullish() })
				.nullable()
				.nullish(),
			phones: z.array(z.string()).nullish(),
			emails: z.array(z.string()).nullish(),
			tags: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						readOnly: z.boolean().nullish(),
					}),
				)
				.nullish(),
			customFields: z.record(z.string(), z.string()).nullish(),
			favoriteUserId: z.string().nullable().nullish(),
			source: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			dashboardUrl: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'contacts.delete': define(
		'DELETE',
		'/contacts/{contactId}',
		{ contactId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'contacts.addTagsToAContact': define(
		'POST',
		'/contacts/{contactId}/tags',
		{
			contactId: z.string().min(1),
			body: z.strictObject({ tagIds: z.array(z.string()).min(1).max(50) }),
		},
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullable().nullish(),
			title: z.string().nullable().nullish(),
			company: z.string().nullable().nullish(),
			industry: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			address: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
			zip: z.string().nullable().nullish(),
			country: z
				.looseObject({ code: z.string().nullish(), name: z.string().nullish() })
				.nullable()
				.nullish(),
			phones: z.array(z.string()).nullish(),
			emails: z.array(z.string()).nullish(),
			tags: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						readOnly: z.boolean().nullish(),
					}),
				)
				.nullish(),
			customFields: z.record(z.string(), z.string()).nullish(),
			favoriteUserId: z.string().nullable().nullish(),
			source: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			dashboardUrl: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'contacts.removeTagsFromAContact': define(
		'DELETE',
		'/contacts/{contactId}/tags',
		{ contactId: z.string().min(1), tagIds: z.string() },
		z.looseObject({
			id: z.string().nullish(),
			type: z.string().nullish(),
			name: z.string().nullable().nullish(),
			title: z.string().nullable().nullish(),
			company: z.string().nullable().nullish(),
			industry: z.string().nullable().nullish(),
			website: z.string().nullable().nullish(),
			address: z.string().nullable().nullish(),
			city: z.string().nullable().nullish(),
			state: z.string().nullable().nullish(),
			zip: z.string().nullable().nullish(),
			country: z
				.looseObject({ code: z.string().nullish(), name: z.string().nullish() })
				.nullable()
				.nullish(),
			phones: z.array(z.string()).nullish(),
			emails: z.array(z.string()).nullish(),
			tags: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						readOnly: z.boolean().nullish(),
					}),
				)
				.nullish(),
			customFields: z.record(z.string(), z.string()).nullish(),
			favoriteUserId: z.string().nullable().nullish(),
			source: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			dashboardUrl: z.string().nullish(),
		}),
		{ query: ['tagIds'], server: 'public' },
	),
	'contacts.listContactTags': define(
		'GET',
		'/contact-tags',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			search: z.string().min(1).max(60).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						integrationName: z.string().nullable().nullish(),
						readOnly: z.boolean().nullish(),
						createdAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor', 'search'], server: 'public' },
	),
	'contacts.createAContactTag': define(
		'POST',
		'/contact-tags',
		{ body: z.strictObject({ name: z.string().min(1).max(60) }) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			integrationName: z.string().nullable().nullish(),
			readOnly: z.boolean().nullish(),
			createdAt: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'contacts.renameAContactTag': define(
		'PATCH',
		'/contact-tags/{tagId}',
		{
			tagId: z.string().min(1),
			body: z.strictObject({ name: z.string().min(1).max(60) }),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			integrationName: z.string().nullable().nullish(),
			readOnly: z.boolean().nullish(),
			createdAt: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'contacts.deleteAContactTag': define(
		'DELETE',
		'/contact-tags/{tagId}',
		{ tagId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'contacts.listContactFields': define(
		'GET',
		'/contact-fields',
		{ limit: z.int().optional(), cursor: z.string().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'callTags.listCallTags': define(
		'GET',
		'/call-tags',
		{
			callType: z.enum(['incoming', 'outgoing']).optional(),
			groupId: z.string().optional(),
			userId: z.string().optional(),
			limit: z.int().optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
						callType: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			query: ['callType', 'groupId', 'userId', 'limit', 'cursor'],
			server: 'public',
		},
	),
	'callTags.listACallsTags': define(
		'GET',
		'/calls/{callId}/tags',
		{ callId: z.string().min(1) },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
						type: z.string().nullish(),
						taggedAt: z.string().nullable().nullish(),
						taggedByUserId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'callTags.addTagsToACall': define(
		'POST',
		'/calls/{callId}/tags',
		{
			callId: z.string().min(1),
			body: z.strictObject({ tagIds: z.array(z.string()).min(1).max(100) }),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
						type: z.string().nullish(),
						taggedAt: z.string().nullable().nullish(),
						taggedByUserId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'callTags.removeTagsFromACall': define(
		'DELETE',
		'/calls/{callId}/tags',
		{ callId: z.string().min(1), tagIds: z.string() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						color: z.string().nullish(),
						type: z.string().nullish(),
						taggedAt: z.string().nullable().nullish(),
						taggedByUserId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['tagIds'], server: 'public' },
	),
	'insightCards.sendAnInsightCard': define(
		'POST',
		'/calls/{callUuid}/insight-cards',
		{
			callUuid: z.uuid(),
			'Idempotency-Key': z.string().min(1).max(255).optional(),
			body: z.strictObject({
				title: z.string().min(1).max(120),
				icon: z
					.enum(['user', 'briefcase', 'file-text', 'tag', 'zap'])
					.optional(),
				blocks: z
					.array(
						z.union([
							z.strictObject({
								kind: z.enum(['fieldList']),
								title: z.string().min(1).max(2000),
								rows: z
									.array(
										z.strictObject({
											label: z.string().min(1).max(2000),
											value: z.string().min(1).max(2000),
											tone: z
												.enum([
													'neutral',
													'info',
													'success',
													'warning',
													'error',
													'yellow',
													'teal',
													'pink',
												])
												.optional(),
										}),
									)
									.min(1)
									.max(50),
								externalUrl: z.url({ protocol: /^https?$/ }).optional(),
								empty: z.string().max(2000).optional(),
							}),
							z.strictObject({
								kind: z.enum(['text']),
								title: z.string().min(1).max(2000),
								text: z.string().min(1).max(2000),
								externalUrl: z.url({ protocol: /^https?$/ }).optional(),
								empty: z.string().max(2000).optional(),
							}),
							z.strictObject({
								kind: z.enum(['link']),
								title: z.string().min(1).max(2000),
								url: z.url({ protocol: /^https?$/ }),
								text: z.string().max(2000).optional(),
								externalUrl: z.url({ protocol: /^https?$/ }).optional(),
								empty: z.string().max(2000).optional(),
							}),
							z.strictObject({
								kind: z.enum(['chipGroup']),
								title: z.string().min(1).max(2000),
								chips: z
									.array(
										z.strictObject({
											label: z.string().min(1).max(2000),
											status: z.enum(['info', 'warning', 'success', 'error']),
											tone: z
												.enum([
													'neutral',
													'info',
													'success',
													'warning',
													'error',
													'yellow',
													'teal',
													'pink',
												])
												.optional(),
										}),
									)
									.min(1)
									.max(50),
								externalUrl: z.url({ protocol: /^https?$/ }).optional(),
								empty: z.string().max(2000).optional(),
							}),
							z.strictObject({
								kind: z.enum(['metric']),
								title: z.string().min(1).max(2000),
								value: z.string().min(1).max(2000),
								unit: z.string().max(2000).optional(),
								tone: z
									.enum([
										'neutral',
										'info',
										'success',
										'warning',
										'error',
										'yellow',
										'teal',
										'pink',
									])
									.optional(),
								externalUrl: z.url({ protocol: /^https?$/ }).optional(),
								empty: z.string().max(2000).optional(),
							}),
							z.strictObject({
								kind: z.enum(['ticketRef']),
								title: z.string().min(1).max(2000),
								ticketId: z.string().min(1).max(2000),
								system: z.string().min(1).max(2000),
								url: z.url({ protocol: /^https?$/ }),
								externalUrl: z.url({ protocol: /^https?$/ }).optional(),
								empty: z.string().max(2000).optional(),
							}),
						]),
					)
					.max(20)
					.optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					id: z.string().nullish(),
					recipient: z
						.looseObject({
							type: z.string().nullish(),
							userId: z.string().nullish(),
						})
						.nullable()
						.nullish(),
					delivery: z.string().nullish(),
					createdAt: z.string().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'], server: 'public' },
	),
	'userStatus.listUserStatuses': define(
		'GET',
		'/user-statuses',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			status: z
				.enum(['online', 'idle', 'offline', 'on_call', 'after_call_work'])
				.optional(),
			updatedSince: z.iso.datetime({ offset: true }).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						userId: z.string().nullish(),
						status: z.string().nullish(),
						statusType: z
							.looseObject({
								id: z.string().nullish(),
								name: z.string().nullish(),
								actAs: z.string().nullish(),
							})
							.nullish(),
						customText: z.string().nullable().nullish(),
						presence: z.string().nullish(),
						source: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor', 'status', 'updatedSince'], server: 'public' },
	),
	'userStatus.getAUsersStatus': define(
		'GET',
		'/user-statuses/{userId}',
		{ userId: z.string().min(1) },
		z.looseObject({
			userId: z.string().nullish(),
			status: z.string().nullish(),
			statusType: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					actAs: z.string().nullish(),
				})
				.nullish(),
			customText: z.string().nullable().nullish(),
			presence: z.string().nullish(),
			source: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'userStatus.setAUsersStatus': define(
		'PUT',
		'/user-statuses/{userId}',
		{
			userId: z.string().min(1),
			body: z.strictObject({
				statusTypeId: z.string(),
				customText: z.string().min(1).max(30).nullable().optional(),
			}),
		},
		z.looseObject({
			userId: z.string().nullish(),
			status: z.string().nullish(),
			statusType: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					actAs: z.string().nullish(),
				})
				.nullish(),
			customText: z.string().nullable().nullish(),
			presence: z.string().nullish(),
			source: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'userStatus.listUserStatusTypes': define(
		'GET',
		'/user-status-types',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						actAs: z.string().nullish(),
						color: z.string().nullable().nullish(),
						emoji: z.string().nullable().nullish(),
						isSystem: z.boolean().nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'messages.send': define(
		'POST',
		'/messages',
		{
			'Idempotency-Key': z.string().min(1).max(50).optional(),
			body: z.strictObject({
				to: z.string(),
				from: z.string().optional(),
				channel: z.enum(['sms', 'whatsapp']).optional(),
				body: z.string().min(1).max(1600).optional(),
				mediaIds: z.array(z.string()).min(1).max(10).optional(),
				whatsappTemplate: z
					.strictObject({
						id: z.string(),
						variables: z.record(z.string(), z.string().max(1600)).optional(),
					})
					.optional(),
				userId: z.string().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullable().nullish(),
			conversationId: z.string().nullable().nullish(),
			direction: z.string().nullish(),
			channel: z.string().nullish(),
			externalNumber: z.string().nullish(),
			internalNumber: z
				.looseObject({
					id: z.string().nullish(),
					numberE164: z.string().nullish(),
					internalName: z.string().nullable().nullish(),
					numberType: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			body: z.string().nullable().nullish(),
			media: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						url: z.string().nullable().nullish(),
						fileName: z.string().nullable().nullish(),
						extension: z.string().nullable().nullish(),
						contentType: z.string().nullable().nullish(),
						urlExpiresAt: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			fragments: z.number().nullable().nullish(),
			whatsappTemplate: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			status: z.string().nullable().nullish(),
			error: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			statusUpdatedAt: z.string().nullish(),
			sentAt: z.string().nullable().nullish(),
			deliveredAt: z.string().nullable().nullish(),
			contact: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullable().nullish(),
					name: z.string().nullable().nullish(),
					company: z.string().nullable().nullish(),
					phones: z.array(z.string()).nullish(),
					emails: z.array(z.string()).nullish(),
				})
				.nullable()
				.nullish(),
			contactAmbiguous: z.boolean().nullish(),
			user: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullable().nullish(),
					firstName: z.string().nullable().nullish(),
					lastName: z.string().nullable().nullish(),
					email: z.string().nullable().nullish(),
					role: z.string().nullable().nullish(),
					language: z.string().nullable().nullish(),
					extension: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			createdAt: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'], server: 'public' },
	),
	'messages.listMessages': define(
		'GET',
		'/messages',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			internalNumberIds: z.string().optional(),
			userId: z.string().optional(),
			contactId: z.string().optional(),
			direction: z.enum(['inbound', 'outbound']).optional(),
			channel: z.enum(['sms', 'mms', 'whatsapp']).optional(),
			createdAfter: z.iso.datetime({ offset: true }).optional(),
			createdBefore: z.iso.datetime({ offset: true }).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						conversationId: z.string().nullable().nullish(),
						direction: z.string().nullish(),
						channel: z.string().nullish(),
						externalNumber: z.string().nullish(),
						internalNumber: z
							.looseObject({
								id: z.unknown().nullish(),
								numberE164: z.unknown().nullish(),
								internalName: z.unknown().nullish(),
								numberType: z.unknown().nullish(),
								country: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						body: z.string().nullable().nullish(),
						media: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									url: z.unknown().nullish(),
									fileName: z.unknown().nullish(),
									extension: z.unknown().nullish(),
									contentType: z.unknown().nullish(),
									urlExpiresAt: z.unknown().nullish(),
								}),
							)
							.nullish(),
						fragments: z.number().nullable().nullish(),
						whatsappTemplate: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						status: z.string().nullable().nullish(),
						error: z
							.looseObject({
								code: z.unknown().nullish(),
								message: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						statusUpdatedAt: z.string().nullish(),
						sentAt: z.string().nullable().nullish(),
						deliveredAt: z.string().nullable().nullish(),
						contact: z
							.looseObject({
								id: z.unknown().nullish(),
								type: z.unknown().nullish(),
								name: z.unknown().nullish(),
								company: z.unknown().nullish(),
								phones: z.unknown().nullish(),
								emails: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						contactAmbiguous: z.boolean().nullish(),
						user: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
								email: z.unknown().nullish(),
								role: z.unknown().nullish(),
								language: z.unknown().nullish(),
								extension: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						createdAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'internalNumberIds',
				'userId',
				'contactId',
				'direction',
				'channel',
				'createdAfter',
				'createdBefore',
			],
			server: 'public',
		},
	),
	'messages.bulkSendMessages': define(
		'POST',
		'/messages/bulk',
		{
			'Idempotency-Key': z.string().min(1).max(50).optional(),
			body: z.strictObject({
				from: z.string().optional(),
				channel: z.enum(['sms', 'whatsapp']).optional(),
				body: z.string().min(1).max(1600).optional(),
				whatsappTemplate: z
					.strictObject({
						id: z.string(),
						variables: z.record(z.string(), z.string().max(1600)).optional(),
					})
					.optional(),
				userId: z.string().optional(),
				messages: z
					.array(
						z.strictObject({
							to: z.string(),
							body: z.string().min(1).max(1600).optional(),
							variables: z.record(z.string(), z.string().max(1600)).optional(),
						}),
					)
					.min(1)
					.max(50),
			}),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						index: z.number().nullish(),
						status: z.string().nullish(),
						message: z
							.looseObject({
								id: z.unknown().nullish(),
								conversationId: z.unknown().nullish(),
								direction: z.unknown().nullish(),
								channel: z.unknown().nullish(),
								externalNumber: z.unknown().nullish(),
								internalNumber: z.unknown().nullish(),
								body: z.unknown().nullish(),
								media: z.unknown().nullish(),
								fragments: z.unknown().nullish(),
								whatsappTemplate: z.unknown().nullish(),
								status: z.unknown().nullish(),
								error: z.unknown().nullish(),
								statusUpdatedAt: z.unknown().nullish(),
								sentAt: z.unknown().nullish(),
								deliveredAt: z.unknown().nullish(),
								contact: z.unknown().nullish(),
								contactAmbiguous: z.unknown().nullish(),
								user: z.unknown().nullish(),
								createdAt: z.unknown().nullish(),
							})
							.nullish(),
						error: z
							.looseObject({
								code: z.unknown().nullish(),
								message: z.unknown().nullish(),
								target: z.unknown().nullish(),
								details: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'], server: 'public' },
	),
	'messages.get': define(
		'GET',
		'/messages/{messageId}',
		{ messageId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullable().nullish(),
			conversationId: z.string().nullable().nullish(),
			direction: z.string().nullish(),
			channel: z.string().nullish(),
			externalNumber: z.string().nullish(),
			internalNumber: z
				.looseObject({
					id: z.string().nullish(),
					numberE164: z.string().nullish(),
					internalName: z.string().nullable().nullish(),
					numberType: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			body: z.string().nullable().nullish(),
			media: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						url: z.string().nullable().nullish(),
						fileName: z.string().nullable().nullish(),
						extension: z.string().nullable().nullish(),
						contentType: z.string().nullable().nullish(),
						urlExpiresAt: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			fragments: z.number().nullable().nullish(),
			whatsappTemplate: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			status: z.string().nullable().nullish(),
			error: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			statusUpdatedAt: z.string().nullish(),
			sentAt: z.string().nullable().nullish(),
			deliveredAt: z.string().nullable().nullish(),
			contact: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullable().nullish(),
					name: z.string().nullable().nullish(),
					company: z.string().nullable().nullish(),
					phones: z.array(z.string()).nullish(),
					emails: z.array(z.string()).nullish(),
				})
				.nullable()
				.nullish(),
			contactAmbiguous: z.boolean().nullish(),
			user: z
				.looseObject({
					id: z.string().nullish(),
					name: z.string().nullable().nullish(),
					firstName: z.string().nullable().nullish(),
					lastName: z.string().nullable().nullish(),
					email: z.string().nullable().nullish(),
					role: z.string().nullable().nullish(),
					language: z.string().nullable().nullish(),
					extension: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			createdAt: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'conversations.listConversations': define(
		'GET',
		'/conversations',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			channel: z.enum(['sms', 'whatsapp']).optional(),
			internalNumberIds: z.string().optional(),
			userId: z.string().optional(),
			contactId: z.string().optional(),
			unread: z.boolean().optional(),
			awaitingReply: z.boolean().optional(),
			createdAfter: z.iso.datetime({ offset: true }).optional(),
			createdBefore: z.iso.datetime({ offset: true }).optional(),
			updatedAfter: z.iso.datetime({ offset: true }).optional(),
			updatedBefore: z.iso.datetime({ offset: true }).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						channel: z.string().nullish(),
						externalNumber: z.string().nullish(),
						internalNumber: z
							.looseObject({
								id: z.unknown().nullish(),
								numberE164: z.unknown().nullish(),
								internalName: z.unknown().nullish(),
								numberType: z.unknown().nullish(),
								country: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						contact: z
							.looseObject({
								id: z.unknown().nullish(),
								type: z.unknown().nullish(),
								name: z.unknown().nullish(),
								company: z.unknown().nullish(),
								phones: z.unknown().nullish(),
								emails: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						contactAmbiguous: z.boolean().nullish(),
						unread: z.boolean().nullish(),
						awaitingReply: z.boolean().nullish(),
						lastInboundAt: z.string().nullable().nullish(),
						lastOutboundAt: z.string().nullable().nullish(),
						lastMessage: z
							.looseObject({
								id: z.unknown().nullish(),
								conversationId: z.unknown().nullish(),
								direction: z.unknown().nullish(),
								channel: z.unknown().nullish(),
								externalNumber: z.unknown().nullish(),
								internalNumber: z.unknown().nullish(),
								body: z.unknown().nullish(),
								media: z.unknown().nullish(),
								fragments: z.unknown().nullish(),
								whatsappTemplate: z.unknown().nullish(),
								status: z.unknown().nullish(),
								error: z.unknown().nullish(),
								statusUpdatedAt: z.unknown().nullish(),
								sentAt: z.unknown().nullish(),
								deliveredAt: z.unknown().nullish(),
								contact: z.unknown().nullish(),
								contactAmbiguous: z.unknown().nullish(),
								user: z.unknown().nullish(),
								createdAt: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						whatsappWindowEndsAt: z.string().nullable().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'channel',
				'internalNumberIds',
				'userId',
				'contactId',
				'unread',
				'awaitingReply',
				'createdAfter',
				'createdBefore',
				'updatedAfter',
				'updatedBefore',
			],
			server: 'public',
		},
	),
	'conversations.lookUpConversations': define(
		'POST',
		'/conversations/lookup',
		{
			body: z.strictObject({
				phones: z.array(z.string()).min(1).max(50),
				channel: z.enum(['sms', 'whatsapp']).optional(),
				limit: z.int().optional(),
				cursor: z.string().optional(),
			}),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						channel: z.string().nullish(),
						externalNumber: z.string().nullish(),
						internalNumber: z
							.looseObject({
								id: z.unknown().nullish(),
								numberE164: z.unknown().nullish(),
								internalName: z.unknown().nullish(),
								numberType: z.unknown().nullish(),
								country: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						contact: z
							.looseObject({
								id: z.unknown().nullish(),
								type: z.unknown().nullish(),
								name: z.unknown().nullish(),
								company: z.unknown().nullish(),
								phones: z.unknown().nullish(),
								emails: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						contactAmbiguous: z.boolean().nullish(),
						unread: z.boolean().nullish(),
						awaitingReply: z.boolean().nullish(),
						lastInboundAt: z.string().nullable().nullish(),
						lastOutboundAt: z.string().nullable().nullish(),
						lastMessage: z
							.looseObject({
								id: z.unknown().nullish(),
								conversationId: z.unknown().nullish(),
								direction: z.unknown().nullish(),
								channel: z.unknown().nullish(),
								externalNumber: z.unknown().nullish(),
								internalNumber: z.unknown().nullish(),
								body: z.unknown().nullish(),
								media: z.unknown().nullish(),
								fragments: z.unknown().nullish(),
								whatsappTemplate: z.unknown().nullish(),
								status: z.unknown().nullish(),
								error: z.unknown().nullish(),
								statusUpdatedAt: z.unknown().nullish(),
								sentAt: z.unknown().nullish(),
								deliveredAt: z.unknown().nullish(),
								contact: z.unknown().nullish(),
								contactAmbiguous: z.unknown().nullish(),
								user: z.unknown().nullish(),
								createdAt: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						whatsappWindowEndsAt: z.string().nullable().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'conversations.getAConversation': define(
		'GET',
		'/conversations/{conversationId}',
		{ conversationId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			channel: z.string().nullish(),
			externalNumber: z.string().nullish(),
			internalNumber: z
				.looseObject({
					id: z.string().nullish(),
					numberE164: z.string().nullish(),
					internalName: z.string().nullable().nullish(),
					numberType: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			contact: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullable().nullish(),
					name: z.string().nullable().nullish(),
					company: z.string().nullable().nullish(),
					phones: z.array(z.string()).nullish(),
					emails: z.array(z.string()).nullish(),
				})
				.nullable()
				.nullish(),
			contactAmbiguous: z.boolean().nullish(),
			unread: z.boolean().nullish(),
			awaitingReply: z.boolean().nullish(),
			lastInboundAt: z.string().nullable().nullish(),
			lastOutboundAt: z.string().nullable().nullish(),
			lastMessage: z
				.looseObject({
					id: z.string().nullable().nullish(),
					conversationId: z.string().nullable().nullish(),
					direction: z.string().nullish(),
					channel: z.string().nullish(),
					externalNumber: z.string().nullish(),
					internalNumber: z
						.looseObject({
							id: z.unknown().nullish(),
							numberE164: z.unknown().nullish(),
							internalName: z.unknown().nullish(),
							numberType: z.unknown().nullish(),
							country: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					body: z.string().nullable().nullish(),
					media: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								url: z.unknown().nullish(),
								fileName: z.unknown().nullish(),
								extension: z.unknown().nullish(),
								contentType: z.unknown().nullish(),
								urlExpiresAt: z.unknown().nullish(),
							}),
						)
						.nullish(),
					fragments: z.number().nullable().nullish(),
					whatsappTemplate: z
						.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					status: z.string().nullable().nullish(),
					error: z
						.looseObject({
							code: z.unknown().nullish(),
							message: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					statusUpdatedAt: z.string().nullish(),
					sentAt: z.string().nullable().nullish(),
					deliveredAt: z.string().nullable().nullish(),
					contact: z
						.looseObject({
							id: z.unknown().nullish(),
							type: z.unknown().nullish(),
							name: z.unknown().nullish(),
							company: z.unknown().nullish(),
							phones: z.unknown().nullish(),
							emails: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					contactAmbiguous: z.boolean().nullish(),
					user: z
						.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							firstName: z.unknown().nullish(),
							lastName: z.unknown().nullish(),
							email: z.unknown().nullish(),
							role: z.unknown().nullish(),
							language: z.unknown().nullish(),
							extension: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					createdAt: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			whatsappWindowEndsAt: z.string().nullable().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'conversations.markAConversationRead': define(
		'PATCH',
		'/conversations/{conversationId}',
		{
			conversationId: z.string().min(1),
			body: z.strictObject({ unread: z.literal(false) }),
		},
		z.looseObject({
			id: z.string().nullish(),
			channel: z.string().nullish(),
			externalNumber: z.string().nullish(),
			internalNumber: z
				.looseObject({
					id: z.string().nullish(),
					numberE164: z.string().nullish(),
					internalName: z.string().nullable().nullish(),
					numberType: z.string().nullable().nullish(),
					country: z.string().nullable().nullish(),
				})
				.nullable()
				.nullish(),
			contact: z
				.looseObject({
					id: z.string().nullish(),
					type: z.string().nullable().nullish(),
					name: z.string().nullable().nullish(),
					company: z.string().nullable().nullish(),
					phones: z.array(z.string()).nullish(),
					emails: z.array(z.string()).nullish(),
				})
				.nullable()
				.nullish(),
			contactAmbiguous: z.boolean().nullish(),
			unread: z.boolean().nullish(),
			awaitingReply: z.boolean().nullish(),
			lastInboundAt: z.string().nullable().nullish(),
			lastOutboundAt: z.string().nullable().nullish(),
			lastMessage: z
				.looseObject({
					id: z.string().nullable().nullish(),
					conversationId: z.string().nullable().nullish(),
					direction: z.string().nullish(),
					channel: z.string().nullish(),
					externalNumber: z.string().nullish(),
					internalNumber: z
						.looseObject({
							id: z.unknown().nullish(),
							numberE164: z.unknown().nullish(),
							internalName: z.unknown().nullish(),
							numberType: z.unknown().nullish(),
							country: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					body: z.string().nullable().nullish(),
					media: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								url: z.unknown().nullish(),
								fileName: z.unknown().nullish(),
								extension: z.unknown().nullish(),
								contentType: z.unknown().nullish(),
								urlExpiresAt: z.unknown().nullish(),
							}),
						)
						.nullish(),
					fragments: z.number().nullable().nullish(),
					whatsappTemplate: z
						.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					status: z.string().nullable().nullish(),
					error: z
						.looseObject({
							code: z.unknown().nullish(),
							message: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					statusUpdatedAt: z.string().nullish(),
					sentAt: z.string().nullable().nullish(),
					deliveredAt: z.string().nullable().nullish(),
					contact: z
						.looseObject({
							id: z.unknown().nullish(),
							type: z.unknown().nullish(),
							name: z.unknown().nullish(),
							company: z.unknown().nullish(),
							phones: z.unknown().nullish(),
							emails: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					contactAmbiguous: z.boolean().nullish(),
					user: z
						.looseObject({
							id: z.unknown().nullish(),
							name: z.unknown().nullish(),
							firstName: z.unknown().nullish(),
							lastName: z.unknown().nullish(),
							email: z.unknown().nullish(),
							role: z.unknown().nullish(),
							language: z.unknown().nullish(),
							extension: z.unknown().nullish(),
						})
						.nullable()
						.nullish(),
					createdAt: z.string().nullish(),
				})
				.nullable()
				.nullish(),
			whatsappWindowEndsAt: z.string().nullable().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'conversations.listAConversationsMessages': define(
		'GET',
		'/conversations/{conversationId}/messages',
		{
			conversationId: z.string().min(1),
			limit: z.int().optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullable().nullish(),
						conversationId: z.string().nullable().nullish(),
						direction: z.string().nullish(),
						channel: z.string().nullish(),
						externalNumber: z.string().nullish(),
						internalNumber: z
							.looseObject({
								id: z.unknown().nullish(),
								numberE164: z.unknown().nullish(),
								internalName: z.unknown().nullish(),
								numberType: z.unknown().nullish(),
								country: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						body: z.string().nullable().nullish(),
						media: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									url: z.unknown().nullish(),
									fileName: z.unknown().nullish(),
									extension: z.unknown().nullish(),
									contentType: z.unknown().nullish(),
									urlExpiresAt: z.unknown().nullish(),
								}),
							)
							.nullish(),
						fragments: z.number().nullable().nullish(),
						whatsappTemplate: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						status: z.string().nullable().nullish(),
						error: z
							.looseObject({
								code: z.unknown().nullish(),
								message: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						statusUpdatedAt: z.string().nullish(),
						sentAt: z.string().nullable().nullish(),
						deliveredAt: z.string().nullable().nullish(),
						contact: z
							.looseObject({
								id: z.unknown().nullish(),
								type: z.unknown().nullish(),
								name: z.unknown().nullish(),
								company: z.unknown().nullish(),
								phones: z.unknown().nullish(),
								emails: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						contactAmbiguous: z.boolean().nullish(),
						user: z
							.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
								firstName: z.unknown().nullish(),
								lastName: z.unknown().nullish(),
								email: z.unknown().nullish(),
								role: z.unknown().nullish(),
								language: z.unknown().nullish(),
								extension: z.unknown().nullish(),
							})
							.nullable()
							.nullish(),
						createdAt: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'messages.listWhatsAppTemplates': define(
		'GET',
		'/whatsapp-templates',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						language: z.string().nullable().nullish(),
						body: z.string().nullish(),
						variables: z.array(z.string()).nullish(),
					}),
				)
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'messages.uploadMedia': define(
		'POST',
		'/message-media',
		{ file: FileInputSchema },
		z.looseObject({
			id: z.string().nullish(),
			contentType: z.string().nullish(),
			size: z.number().nullish(),
			expiresAt: z.string().nullish(),
		}),
		{
			server: 'public',
			multipart: ['file'],
			timeoutMs: 120_000,
			maxFileBytes: 16777216,
		},
	),
	'numbers.listAndSearchNumbers': define(
		'GET',
		'/numbers',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			country: z.string().optional(),
			numberType: z
				.enum([
					'fixed',
					'mobile',
					'toll_free',
					'premium_rate',
					'shared_cost',
					'voip',
					'personal_number',
					'pager',
					'uan',
					'emergency',
					'voicemail',
				])
				.optional(),
			capability: z.string().optional(),
			search: z.string().min(2).max(50).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						number: z.string().nullish(),
						internalName: z.string().nullable().nullish(),
						numberType: z.string().nullish(),
						country: z.string().nullish(),
						capabilities: z
							.looseObject({
								voice: z.boolean().nullish(),
								sms: z.boolean().nullish(),
								mms: z.boolean().nullish(),
								whatsapp: z.boolean().nullish(),
							})
							.nullish(),
						a2pStatus: z.string().nullable().nullish(),
						userRecordingPause: z.string().nullish(),
						mandatoryCallTagging: z.string().nullish(),
						isVip: z.boolean().nullish(),
						callFlow: z
							.looseObject({
								firstStepType: z.string().nullable().nullish(),
								stepCount: z.number().nullish(),
								updatedAt: z.string().nullable().nullish(),
							})
							.nullish(),
						businessHours: z
							.looseObject({
								active: z.boolean().nullish(),
								source: z.string().nullable().nullish(),
							})
							.nullish(),
						createdAt: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{
			query: [
				'limit',
				'cursor',
				'country',
				'numberType',
				'capability',
				'search',
			],
			server: 'public',
		},
	),
	'numbers.getANumber': define(
		'GET',
		'/numbers/{numberId}',
		{ numberId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			number: z.string().nullish(),
			internalName: z.string().nullable().nullish(),
			numberType: z.string().nullish(),
			country: z.string().nullish(),
			capabilities: z
				.looseObject({
					voice: z.boolean().nullish(),
					sms: z.boolean().nullish(),
					mms: z.boolean().nullish(),
					whatsapp: z.boolean().nullish(),
				})
				.nullish(),
			a2pStatus: z.string().nullable().nullish(),
			userRecordingPause: z.string().nullish(),
			mandatoryCallTagging: z.string().nullish(),
			isVip: z.boolean().nullish(),
			callFlow: z
				.looseObject({
					firstStepType: z.string().nullable().nullish(),
					stepCount: z.number().nullish(),
					updatedAt: z.string().nullable().nullish(),
				})
				.nullish(),
			businessHours: z
				.looseObject({
					active: z.boolean().nullish(),
					source: z.string().nullable().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'numbers.updateANumber': define(
		'PATCH',
		'/numbers/{numberId}',
		{
			numberId: z.string().min(1),
			body: z.strictObject({
				internalName: z.string().max(50).nullable().optional(),
				userRecordingPause: z.enum(['company', 'on', 'off']).optional(),
				mandatoryCallTagging: z.enum(['company', 'on', 'off']).optional(),
				isVip: z.boolean().optional(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			number: z.string().nullish(),
			internalName: z.string().nullable().nullish(),
			numberType: z.string().nullish(),
			country: z.string().nullish(),
			capabilities: z
				.looseObject({
					voice: z.boolean().nullish(),
					sms: z.boolean().nullish(),
					mms: z.boolean().nullish(),
					whatsapp: z.boolean().nullish(),
				})
				.nullish(),
			a2pStatus: z.string().nullable().nullish(),
			userRecordingPause: z.string().nullish(),
			mandatoryCallTagging: z.string().nullish(),
			isVip: z.boolean().nullish(),
			callFlow: z
				.looseObject({
					firstStepType: z.string().nullable().nullish(),
					stepCount: z.number().nullish(),
					updatedAt: z.string().nullable().nullish(),
				})
				.nullish(),
			businessHours: z
				.looseObject({
					active: z.boolean().nullish(),
					source: z.string().nullable().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullable().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'numbers.listTheUsersOfANumber': define(
		'GET',
		'/numbers/{numberId}/users',
		{
			numberId: z.string().min(1),
			limit: z.int().optional(),
			cursor: z.string().optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						userId: z.string().nullish(),
						name: z.string().nullish(),
						email: z.string().nullable().nullish(),
						access: z.string().nullish(),
						isDefaultOutbound: z.boolean().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'callFlows.getANumbersCallFlow': define(
		'GET',
		'/numbers/{numberId}/call-flow',
		{
			numberId: z.string().min(1),
			include: z.enum(['names']).optional(),
			'If-None-Match': z.string().optional(),
		},
		z.looseObject({
			numberId: z.string().nullish(),
			etag: z.string().nullish(),
			editable: z.boolean().nullish(),
			problems: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						stepId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			businessHours: z
				.looseObject({
					active: z.boolean().nullish(),
					scope: z.string().nullable().nullish(),
				})
				.nullish(),
			steps: z
				.array(
					z.union([
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							userId: z.string().nullable().nullish(),
							userIdVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							userName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							groupId: z.string().nullable().nullish(),
							groupVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							groupName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voiceAgentId: z.string().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							voiceAgentName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
							voicemailBoxVariable: z.string().nullish(),
							emailNotification: z.string().nullable().nullish(),
							attachRecording: z.string().nullable().nullish(),
							voicemailBoxName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							email: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							options: z.record(z.string(), z.unknown()).nullish(),
							noInput: z.array(z.unknown()).nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							branches: z.array(z.unknown()).nullish(),
							otherwise: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							target: z.string().nullable().nullish(),
							targetNumberId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							method: z.string().nullable().nullish(),
							url: z.string().nullable().nullish(),
							headers: z.array(z.unknown()).nullish(),
							body: z.array(z.unknown()).nullish(),
							parseResponse: z.boolean().nullish(),
							keepResponseAfterCall: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							pattern: z.string().nullable().nullish(),
							retryOnInvalid: z.boolean().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							storedType: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			updatedAt: z.string().nullable().nullish(),
			versionId: z.string().nullable().nullish(),
			dashboardUrl: z.string().nullish(),
		}),
		{ query: ['include'], headers: ['If-None-Match'], server: 'public' },
	),
	'callFlows.replaceANumbersCallFlow': define(
		'PUT',
		'/numbers/{numberId}/call-flow',
		{
			numberId: z.string().min(1),
			'If-Match': z.string().optional(),
			draft: z.boolean().optional(),
			body: z.strictObject({
				steps: z
					.array(
						z.union([
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ringUser']),
								name: z.string().max(100).nullable().optional(),
								userId: z.string().nullable().optional(),
								userIdVariable: z.string().min(1).max(255).optional(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ringFavoriteUser']),
								name: z.string().max(100).nullable().optional(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ringGroup']),
								name: z.string().max(100).nullable().optional(),
								groupId: z.string().nullable().optional(),
								groupVariable: z.string().min(1).max(255).optional(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['voiceAgent']),
								name: z.string().max(100).nullable().optional(),
								voiceAgentId: z.string().nullable(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['playback']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['voicemail']),
								name: z.string().max(100).nullable().optional(),
								voicemailBoxId: z.string().nullable().optional(),
								voicemailBoxVariable: z.string().min(1).max(255).optional(),
								emailNotification: z.union([
									z.literal('on'),
									z.literal('off'),
									z.literal('accountDefault'),
									z.literal(null),
								]),
								attachRecording: z.union([
									z.literal('on'),
									z.literal('off'),
									z.literal('accountDefault'),
									z.literal(null),
								]),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['redirect']),
								name: z.string().max(100).nullable().optional(),
								phoneNumber: z.string().max(255).nullable(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['recording']),
								name: z.string().max(100).nullable().optional(),
								enabled: z.boolean(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['fax']),
								name: z.string().max(100).nullable().optional(),
								email: z.email().max(255).nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['changeCallerId']),
								name: z.string().max(100).nullable().optional(),
								phoneNumber: z.string().max(255).nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['dialByExtension']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
								waitSeconds: z.int().min(1).nullable().optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ivrMenu']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
								waitSeconds: z.int().min(1).nullable(),
								options: z
									.record(
										z.string(),
										z.array(z.record(z.string(), z.json())).min(1),
									)
									.optional(),
								noInput: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['dayTimeSplitter']),
								name: z.string().max(100).nullable().optional(),
								branches: z
									.array(
										z.strictObject({
											days: z.array(
												z.enum([
													'monday',
													'tuesday',
													'wednesday',
													'thursday',
													'friday',
													'saturday',
													'sunday',
												]),
											),
											holidays: z.boolean(),
											from: z.string().nullable(),
											to: z.string().nullable(),
											steps: z.array(z.record(z.string(), z.json())).min(1),
										}),
									)
									.max(50),
								otherwise: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['jumpTo']),
								name: z.string().max(100).nullable().optional(),
								target: z.string().nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['conditionSplitter']),
								name: z.string().max(100).nullable().optional(),
								branches: z
									.array(
										z.strictObject({
											conditions: z
												.array(
													z.strictObject({
														field: z.string(),
														operator: z.enum([
															'equals',
															'notEquals',
															'lessThan',
															'greaterThan',
															'lessThanOrEqual',
															'greaterThanOrEqual',
															'startsWith',
															'endsWith',
															'contains',
															'isEmpty',
															'isSet',
														]),
														value: z
															.union([
																z.string(),
																z.int(),
																z.array(z.string()),
																z.literal(null),
															])
															.optional(),
													}),
												)
												.min(1)
												.max(50),
											steps: z.array(z.record(z.string(), z.json())).min(1),
										}),
									)
									.min(1)
									.max(50),
								otherwise: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['httpRequest']),
								name: z.string().max(100).nullable().optional(),
								method: z.union([
									z.literal('GET'),
									z.literal('POST'),
									z.literal('PUT'),
									z.literal('PATCH'),
									z.literal('DELETE'),
									z.literal(null),
								]),
								url: z.string().min(1).max(2048).nullable(),
								headers: z
									.array(
										z.strictObject({
											name: z.string().min(1).max(256),
											value: z.string().max(8192).nullable().optional(),
										}),
									)
									.max(50)
									.optional(),
								body: z
									.array(
										z.strictObject({
											key: z.string().min(1).max(255),
											value: z.string().min(1).max(8192).nullable(),
										}),
									)
									.max(50)
									.optional(),
								parseResponse: z.boolean(),
								keepResponseAfterCall: z.boolean(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['collectInput']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
								waitSeconds: z.int().min(1).nullable(),
								pattern: z.string().min(1).max(255).nullable(),
								retryOnInvalid: z.boolean().optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['markResolved']),
								name: z.string().max(100).nullable().optional(),
							}),
							z.strictObject({ id: z.string(), type: z.enum(['unsupported']) }),
						]),
					)
					.min(1),
				note: z.string().max(255).optional(),
			}),
		},
		z.union([
			z.looseObject({
				numberId: z.string().nullish(),
				etag: z.string().nullish(),
				editable: z.boolean().nullish(),
				problems: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
							stepId: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
				businessHours: z
					.looseObject({
						active: z.boolean().nullish(),
						scope: z.string().nullable().nullish(),
					})
					.nullish(),
				steps: z
					.array(
						z.union([
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								userId: z.string().nullable().nullish(),
								userIdVariable: z.string().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
								userName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								groupId: z.string().nullable().nullish(),
								groupVariable: z.string().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
								groupName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								voiceAgentId: z.string().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
								voiceAgentName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								voicemailBoxId: z.string().nullable().nullish(),
								voicemailBoxVariable: z.string().nullish(),
								emailNotification: z.string().nullable().nullish(),
								attachRecording: z.string().nullable().nullish(),
								voicemailBoxName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								phoneNumber: z.string().nullable().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								enabled: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								email: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								phoneNumber: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								waitSeconds: z.number().nullable().nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								waitSeconds: z.number().nullable().nullish(),
								options: z.record(z.string(), z.unknown()).nullish(),
								noInput: z.array(z.unknown()).nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								branches: z.array(z.unknown()).nullish(),
								otherwise: z.array(z.unknown()).nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								target: z.string().nullable().nullish(),
								targetNumberId: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								method: z.string().nullable().nullish(),
								url: z.string().nullable().nullish(),
								headers: z.array(z.unknown()).nullish(),
								body: z.array(z.unknown()).nullish(),
								parseResponse: z.boolean().nullish(),
								keepResponseAfterCall: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								waitSeconds: z.number().nullable().nullish(),
								pattern: z.string().nullable().nullish(),
								retryOnInvalid: z.boolean().nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								type: z.string().nullish(),
								storedType: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				updatedAt: z.string().nullish(),
				versionId: z.string().nullable().nullish(),
				dashboardUrl: z.string().nullish(),
				warnings: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
							target: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
			z.looseObject({
				numberId: z.string().nullish(),
				etag: z.string().nullish(),
				editable: z.boolean().nullish(),
				problems: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
							stepId: z.string().nullable().nullish(),
						}),
					)
					.nullish(),
				businessHours: z
					.looseObject({
						active: z.boolean().nullish(),
						scope: z.string().nullable().nullish(),
					})
					.nullish(),
				steps: z
					.array(
						z.union([
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								userId: z.string().nullable().nullish(),
								userIdVariable: z.string().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
								userName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								groupId: z.string().nullable().nullish(),
								groupVariable: z.string().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
								groupName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								voiceAgentId: z.string().nullable().nullish(),
								onAnswered: z.array(z.unknown()).nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
								voiceAgentName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								voicemailBoxId: z.string().nullable().nullish(),
								voicemailBoxVariable: z.string().nullish(),
								emailNotification: z.string().nullable().nullish(),
								attachRecording: z.string().nullable().nullish(),
								voicemailBoxName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								phoneNumber: z.string().nullable().nullish(),
								ringSeconds: z.number().nullable().nullish(),
								onNoAnswer: z.array(z.unknown()).nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								enabled: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								email: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								phoneNumber: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								waitSeconds: z.number().nullable().nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								waitSeconds: z.number().nullable().nullish(),
								options: z.record(z.string(), z.unknown()).nullish(),
								noInput: z.array(z.unknown()).nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								branches: z.array(z.unknown()).nullish(),
								otherwise: z.array(z.unknown()).nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								target: z.string().nullable().nullish(),
								targetNumberId: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								method: z.string().nullable().nullish(),
								url: z.string().nullable().nullish(),
								headers: z.array(z.unknown()).nullish(),
								body: z.array(z.unknown()).nullish(),
								parseResponse: z.boolean().nullish(),
								keepResponseAfterCall: z.boolean().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
								soundId: z.string().nullable().nullish(),
								waitSeconds: z.number().nullable().nullish(),
								pattern: z.string().nullable().nullish(),
								retryOnInvalid: z.boolean().nullish(),
								soundName: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								ref: z.string().nullish(),
								type: z.string().nullish(),
								name: z.string().nullable().nullish(),
							}),
							z.looseObject({
								id: z.string().nullish(),
								type: z.string().nullish(),
								storedType: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				updatedAt: z.string().nullish(),
				versionId: z.string().nullish(),
				dashboardUrl: z.string().nullish(),
				warnings: z
					.array(
						z.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
							target: z.string().nullish(),
						}),
					)
					.nullish(),
				live: z.boolean().nullish(),
			}),
		]),
		{ body: 'body', query: ['draft'], headers: ['If-Match'], server: 'public' },
	),
	'callFlows.deleteANumbersCallFlow': define(
		'DELETE',
		'/numbers/{numberId}/call-flow',
		{
			numberId: z.string().min(1),
			'If-Match': z.string(),
			note: z.string().max(255).optional(),
		},
		z.never(),
		{ query: ['note'], headers: ['If-Match'], server: 'public' },
	),
	'callFlows.validateACallFlow': define(
		'POST',
		'/numbers/{numberId}/call-flow/validate',
		{
			numberId: z.string().min(1),
			'If-Match': z.string().optional(),
			body: z.strictObject({
				steps: z
					.array(
						z.union([
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ringUser']),
								name: z.string().max(100).nullable().optional(),
								userId: z.string().nullable().optional(),
								userIdVariable: z.string().min(1).max(255).optional(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ringFavoriteUser']),
								name: z.string().max(100).nullable().optional(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ringGroup']),
								name: z.string().max(100).nullable().optional(),
								groupId: z.string().nullable().optional(),
								groupVariable: z.string().min(1).max(255).optional(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['voiceAgent']),
								name: z.string().max(100).nullable().optional(),
								voiceAgentId: z.string().nullable(),
								onAnswered: z.array(z.record(z.string(), z.json())).optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['playback']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['voicemail']),
								name: z.string().max(100).nullable().optional(),
								voicemailBoxId: z.string().nullable().optional(),
								voicemailBoxVariable: z.string().min(1).max(255).optional(),
								emailNotification: z.union([
									z.literal('on'),
									z.literal('off'),
									z.literal('accountDefault'),
									z.literal(null),
								]),
								attachRecording: z.union([
									z.literal('on'),
									z.literal('off'),
									z.literal('accountDefault'),
									z.literal(null),
								]),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['redirect']),
								name: z.string().max(100).nullable().optional(),
								phoneNumber: z.string().max(255).nullable(),
								ringSeconds: z.int().min(1).nullable().optional(),
								onNoAnswer: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['recording']),
								name: z.string().max(100).nullable().optional(),
								enabled: z.boolean(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['fax']),
								name: z.string().max(100).nullable().optional(),
								email: z.email().max(255).nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['changeCallerId']),
								name: z.string().max(100).nullable().optional(),
								phoneNumber: z.string().max(255).nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['dialByExtension']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
								waitSeconds: z.int().min(1).nullable().optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['ivrMenu']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
								waitSeconds: z.int().min(1).nullable(),
								options: z
									.record(
										z.string(),
										z.array(z.record(z.string(), z.json())).min(1),
									)
									.optional(),
								noInput: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['dayTimeSplitter']),
								name: z.string().max(100).nullable().optional(),
								branches: z
									.array(
										z.strictObject({
											days: z.array(
												z.enum([
													'monday',
													'tuesday',
													'wednesday',
													'thursday',
													'friday',
													'saturday',
													'sunday',
												]),
											),
											holidays: z.boolean(),
											from: z.string().nullable(),
											to: z.string().nullable(),
											steps: z.array(z.record(z.string(), z.json())).min(1),
										}),
									)
									.max(50),
								otherwise: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['jumpTo']),
								name: z.string().max(100).nullable().optional(),
								target: z.string().nullable(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['conditionSplitter']),
								name: z.string().max(100).nullable().optional(),
								branches: z
									.array(
										z.strictObject({
											conditions: z
												.array(
													z.strictObject({
														field: z.string(),
														operator: z.enum([
															'equals',
															'notEquals',
															'lessThan',
															'greaterThan',
															'lessThanOrEqual',
															'greaterThanOrEqual',
															'startsWith',
															'endsWith',
															'contains',
															'isEmpty',
															'isSet',
														]),
														value: z
															.union([
																z.string(),
																z.int(),
																z.array(z.string()),
																z.literal(null),
															])
															.optional(),
													}),
												)
												.min(1)
												.max(50),
											steps: z.array(z.record(z.string(), z.json())).min(1),
										}),
									)
									.min(1)
									.max(50),
								otherwise: z.array(z.record(z.string(), z.json())).optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['httpRequest']),
								name: z.string().max(100).nullable().optional(),
								method: z.union([
									z.literal('GET'),
									z.literal('POST'),
									z.literal('PUT'),
									z.literal('PATCH'),
									z.literal('DELETE'),
									z.literal(null),
								]),
								url: z.string().min(1).max(2048).nullable(),
								headers: z
									.array(
										z.strictObject({
											name: z.string().min(1).max(256),
											value: z.string().max(8192).nullable().optional(),
										}),
									)
									.max(50)
									.optional(),
								body: z
									.array(
										z.strictObject({
											key: z.string().min(1).max(255),
											value: z.string().min(1).max(8192).nullable(),
										}),
									)
									.max(50)
									.optional(),
								parseResponse: z.boolean(),
								keepResponseAfterCall: z.boolean(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['collectInput']),
								name: z.string().max(100).nullable().optional(),
								soundId: z.string().nullable(),
								waitSeconds: z.int().min(1).nullable(),
								pattern: z.string().min(1).max(255).nullable(),
								retryOnInvalid: z.boolean().optional(),
							}),
							z.strictObject({
								id: z.string().optional(),
								ref: z.string().optional(),
								type: z.enum(['markResolved']),
								name: z.string().max(100).nullable().optional(),
							}),
							z.strictObject({ id: z.string(), type: z.enum(['unsupported']) }),
						]),
					)
					.min(1),
				note: z.string().max(255).optional(),
			}),
		},
		z.looseObject({
			valid: z.boolean().nullish(),
			errors: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						target: z.string().nullish(),
					}),
				)
				.nullish(),
			warnings: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						target: z.string().nullish(),
					}),
				)
				.nullish(),
			changes: z
				.looseObject({
					added: z
						.array(
							z.looseObject({
								target: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					updated: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								target: z.string().nullish(),
								fields: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
					removed: z
						.array(
							z.looseObject({
								id: z.string().nullish(),
								type: z.string().nullish(),
							}),
						)
						.nullish(),
					otherNumbers: z
						.array(
							z.looseObject({
								numberId: z.string().nullish(),
								removedJumpToStepIds: z.array(z.unknown()).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', headers: ['If-Match'], server: 'public' },
	),
	'callFlows.listCallFlowStepTypes': define(
		'GET',
		'/call-flow-step-types',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						label: z.string().nullish(),
						description: z.string().nullish(),
						available: z.boolean().nullish(),
						unavailableReason: z.string().nullable().nullish(),
						branches: z.array(z.string()).nullish(),
						endsArray: z.boolean().nullish(),
						onlyStep: z.boolean().nullish(),
						schema: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'callFlows.listCallFlowVersions': define(
		'GET',
		'/numbers/{numberId}/call-flow/versions',
		{
			numberId: z.string().min(1),
			limit: z.int().optional(),
			cursor: z.string().optional(),
			source: z
				.enum([
					'baseline',
					'dashboard',
					'api',
					'draft',
					'publish',
					'restore',
					'delete',
					'cascade',
				])
				.optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						numberId: z.string().nullish(),
						createdAt: z.string().nullish(),
						source: z.string().nullish(),
						actor: z
							.looseObject({
								type: z.string().nullish(),
								userId: z.string().nullable().nullish(),
								apiKeyId: z.string().nullable().nullish(),
							})
							.nullish(),
						stepCount: z.number().nullish(),
						changes: z
							.looseObject({
								added: z.number().nullish(),
								updated: z.number().nullish(),
								removed: z.number().nullish(),
							})
							.nullable()
							.nullish(),
						note: z.string().nullable().nullish(),
						restoredFromVersionId: z.string().nullable().nullish(),
						live: z.boolean().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor', 'source'], server: 'public' },
	),
	'callFlows.getACallFlowVersion': define(
		'GET',
		'/numbers/{numberId}/call-flow/versions/{versionId}',
		{ numberId: z.string().min(1), versionId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			numberId: z.string().nullish(),
			createdAt: z.string().nullish(),
			source: z.string().nullish(),
			actor: z
				.looseObject({
					type: z.string().nullish(),
					userId: z.string().nullable().nullish(),
					apiKeyId: z.string().nullable().nullish(),
				})
				.nullish(),
			stepCount: z.number().nullish(),
			changes: z
				.looseObject({
					added: z.number().nullish(),
					updated: z.number().nullish(),
					removed: z.number().nullish(),
				})
				.nullable()
				.nullish(),
			note: z.string().nullable().nullish(),
			restoredFromVersionId: z.string().nullable().nullish(),
			live: z.boolean().nullish(),
			steps: z
				.array(
					z.union([
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							userId: z.string().nullable().nullish(),
							userIdVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							userName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							groupId: z.string().nullable().nullish(),
							groupVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							groupName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voiceAgentId: z.string().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							voiceAgentName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
							voicemailBoxVariable: z.string().nullish(),
							emailNotification: z.string().nullable().nullish(),
							attachRecording: z.string().nullable().nullish(),
							voicemailBoxName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							email: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							options: z.record(z.string(), z.unknown()).nullish(),
							noInput: z.array(z.unknown()).nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							branches: z.array(z.unknown()).nullish(),
							otherwise: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							target: z.string().nullable().nullish(),
							targetNumberId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							method: z.string().nullable().nullish(),
							url: z.string().nullable().nullish(),
							headers: z.array(z.unknown()).nullish(),
							body: z.array(z.unknown()).nullish(),
							parseResponse: z.boolean().nullish(),
							keepResponseAfterCall: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							pattern: z.string().nullable().nullish(),
							retryOnInvalid: z.boolean().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							storedType: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			problems: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						stepId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
		}),
		{ server: 'public' },
	),
	'callFlows.restoreACallFlowVersion': define(
		'POST',
		'/numbers/{numberId}/call-flow/versions/{versionId}/restore',
		{
			numberId: z.string().min(1),
			versionId: z.string().min(1),
			'If-Match': z.string(),
			body: z.strictObject({ note: z.string().max(255).optional() }).optional(),
		},
		z.looseObject({
			numberId: z.string().nullish(),
			etag: z.string().nullish(),
			editable: z.boolean().nullish(),
			problems: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						stepId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			businessHours: z
				.looseObject({
					active: z.boolean().nullish(),
					scope: z.string().nullable().nullish(),
				})
				.nullish(),
			steps: z
				.array(
					z.union([
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							userId: z.string().nullable().nullish(),
							userIdVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							userName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							groupId: z.string().nullable().nullish(),
							groupVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							groupName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voiceAgentId: z.string().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							voiceAgentName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
							voicemailBoxVariable: z.string().nullish(),
							emailNotification: z.string().nullable().nullish(),
							attachRecording: z.string().nullable().nullish(),
							voicemailBoxName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							email: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							options: z.record(z.string(), z.unknown()).nullish(),
							noInput: z.array(z.unknown()).nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							branches: z.array(z.unknown()).nullish(),
							otherwise: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							target: z.string().nullable().nullish(),
							targetNumberId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							method: z.string().nullable().nullish(),
							url: z.string().nullable().nullish(),
							headers: z.array(z.unknown()).nullish(),
							body: z.array(z.unknown()).nullish(),
							parseResponse: z.boolean().nullish(),
							keepResponseAfterCall: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							pattern: z.string().nullable().nullish(),
							retryOnInvalid: z.boolean().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							storedType: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			updatedAt: z.string().nullish(),
			versionId: z.string().nullable().nullish(),
			dashboardUrl: z.string().nullish(),
			warnings: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						target: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: 'body', headers: ['If-Match'], server: 'public' },
	),
	'callFlows.publishACallFlowDraft': define(
		'POST',
		'/numbers/{numberId}/call-flow/versions/{versionId}/publish',
		{
			numberId: z.string().min(1),
			versionId: z.string().min(1),
			'If-Match': z.string(),
			body: z.strictObject({ note: z.string().max(255).optional() }).optional(),
		},
		z.looseObject({
			numberId: z.string().nullish(),
			etag: z.string().nullish(),
			editable: z.boolean().nullish(),
			problems: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						stepId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			businessHours: z
				.looseObject({
					active: z.boolean().nullish(),
					scope: z.string().nullable().nullish(),
				})
				.nullish(),
			steps: z
				.array(
					z.union([
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							userId: z.string().nullable().nullish(),
							userIdVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							userName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							groupId: z.string().nullable().nullish(),
							groupVariable: z.string().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							groupName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voiceAgentId: z.string().nullable().nullish(),
							onAnswered: z.array(z.unknown()).nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
							voiceAgentName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
							voicemailBoxVariable: z.string().nullish(),
							emailNotification: z.string().nullable().nullish(),
							attachRecording: z.string().nullable().nullish(),
							voicemailBoxName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							ringSeconds: z.number().nullable().nullish(),
							onNoAnswer: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							enabled: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							email: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							phoneNumber: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							options: z.record(z.string(), z.unknown()).nullish(),
							noInput: z.array(z.unknown()).nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							branches: z.array(z.unknown()).nullish(),
							otherwise: z.array(z.unknown()).nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							target: z.string().nullable().nullish(),
							targetNumberId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							method: z.string().nullable().nullish(),
							url: z.string().nullable().nullish(),
							headers: z.array(z.unknown()).nullish(),
							body: z.array(z.unknown()).nullish(),
							parseResponse: z.boolean().nullish(),
							keepResponseAfterCall: z.boolean().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
							soundId: z.string().nullable().nullish(),
							waitSeconds: z.number().nullable().nullish(),
							pattern: z.string().nullable().nullish(),
							retryOnInvalid: z.boolean().nullish(),
							soundName: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							ref: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullable().nullish(),
						}),
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							storedType: z.string().nullish(),
						}),
					]),
				)
				.nullish(),
			updatedAt: z.string().nullish(),
			versionId: z.string().nullable().nullish(),
			dashboardUrl: z.string().nullish(),
			warnings: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						target: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: 'body', headers: ['If-Match'], server: 'public' },
	),
	'callFlows.listVoicemailBoxes': define(
		'GET',
		'/voicemail-boxes',
		{ limit: z.int().optional(), cursor: z.string().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullable().nullish(),
						email: z.string().nullable().nullish(),
						userId: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor'], server: 'public' },
	),
	'businessHours.getCompanyBusinessHours': define(
		'GET',
		'/business-hours',
		{},
		z.looseObject({
			enabled: z.boolean().nullish(),
			timeZone: z.string().nullish(),
			openingHours: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			specialDates: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						closedAllDay: z.boolean().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			holidaysClosed: z.boolean().nullish(),
			closedAction: z
				.union([
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							extension: z.string().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
					]),
					z.looseObject({}).nullable(),
				])
				.nullish(),
			updatedAt: z.string().nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'businessHours.replaceCompanyBusinessHours': define(
		'PUT',
		'/business-hours',
		{
			body: z.strictObject({
				enabled: z.boolean(),
				openingHours: z
					.array(
						z.strictObject({
							day: z.enum([
								'monday',
								'tuesday',
								'wednesday',
								'thursday',
								'friday',
								'saturday',
								'sunday',
							]),
							from: z.string(),
							to: z.string(),
						}),
					)
					.max(100),
				specialDates: z
					.array(
						z.strictObject({
							date: z.iso.date(),
							closedAllDay: z.boolean().optional(),
							from: z.string().optional(),
							to: z.string().optional(),
						}),
					)
					.max(1000),
				holidaysClosed: z.boolean(),
				closedAction: z.union([
					z.union([
						z.strictObject({
							type: z.enum(['redirect']),
							phoneNumber: z.string().nullable(),
							extension: z.string().optional(),
						}),
						z.strictObject({
							type: z.enum(['voicemail']),
							voicemailBoxId: z.string().nullable(),
						}),
						z.strictObject({
							type: z.enum(['sound']),
							soundId: z.string().nullable(),
						}),
						z.strictObject({
							type: z.enum(['soundThenVoicemail']),
							soundId: z.string().nullable(),
							voicemailBoxId: z.string().nullable(),
						}),
					]),
					z.literal(null),
				]),
			}),
		},
		z.looseObject({
			enabled: z.boolean().nullish(),
			timeZone: z.string().nullish(),
			openingHours: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			specialDates: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						closedAllDay: z.boolean().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			holidaysClosed: z.boolean().nullish(),
			closedAction: z
				.union([
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							extension: z.string().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
					]),
					z.looseObject({}).nullable(),
				])
				.nullish(),
			updatedAt: z.string().nullable().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'businessHours.getANumbersBusinessHours': define(
		'GET',
		'/numbers/{numberId}/business-hours',
		{ numberId: z.string().min(1) },
		z.looseObject({
			numberId: z.string().nullish(),
			useOwnHours: z.boolean().nullish(),
			timeZone: z.string().nullish(),
			openingHours: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			specialDates: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						closedAllDay: z.boolean().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			holidaysClosed: z.boolean().nullish(),
			closedAction: z
				.union([
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							extension: z.string().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
					]),
					z.looseObject({}).nullable(),
				])
				.nullish(),
			updatedAt: z.string().nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'businessHours.replaceANumbersBusinessHours': define(
		'PUT',
		'/numbers/{numberId}/business-hours',
		{
			numberId: z.string().min(1),
			body: z.strictObject({
				useOwnHours: z.boolean(),
				openingHours: z
					.array(
						z.strictObject({
							day: z.enum([
								'monday',
								'tuesday',
								'wednesday',
								'thursday',
								'friday',
								'saturday',
								'sunday',
							]),
							from: z.string(),
							to: z.string(),
						}),
					)
					.max(100)
					.optional(),
				specialDates: z
					.array(
						z.strictObject({
							date: z.iso.date(),
							closedAllDay: z.boolean().optional(),
							from: z.string().optional(),
							to: z.string().optional(),
						}),
					)
					.max(1000)
					.optional(),
				holidaysClosed: z.boolean().optional(),
				closedAction: z
					.union([
						z.union([
							z.strictObject({
								type: z.enum(['redirect']),
								phoneNumber: z.string().nullable(),
								extension: z.string().optional(),
							}),
							z.strictObject({
								type: z.enum(['voicemail']),
								voicemailBoxId: z.string().nullable(),
							}),
							z.strictObject({
								type: z.enum(['sound']),
								soundId: z.string().nullable(),
							}),
							z.strictObject({
								type: z.enum(['soundThenVoicemail']),
								soundId: z.string().nullable(),
								voicemailBoxId: z.string().nullable(),
							}),
						]),
						z.literal(null),
					])
					.optional(),
			}),
		},
		z.looseObject({
			numberId: z.string().nullish(),
			useOwnHours: z.boolean().nullish(),
			timeZone: z.string().nullish(),
			openingHours: z
				.array(
					z.looseObject({
						day: z.string().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			specialDates: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						closedAllDay: z.boolean().nullish(),
						from: z.string().nullish(),
						to: z.string().nullish(),
					}),
				)
				.nullish(),
			holidaysClosed: z.boolean().nullish(),
			closedAction: z
				.union([
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							phoneNumber: z.string().nullable().nullish(),
							extension: z.string().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
						}),
						z.looseObject({
							type: z.string().nullish(),
							soundId: z.string().nullable().nullish(),
							voicemailBoxId: z.string().nullable().nullish(),
						}),
					]),
					z.looseObject({}).nullable(),
				])
				.nullish(),
			updatedAt: z.string().nullable().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'businessHours.listPublicHolidays': define(
		'GET',
		'/holidays',
		{ country: z.string(), year: z.int() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						date: z.string().nullish(),
						name: z.string().nullish(),
						localName: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['country', 'year'], server: 'public' },
	),
	'sounds.listSounds': define(
		'GET',
		'/sounds',
		{
			limit: z.int().optional(),
			cursor: z.string().optional(),
			scope: z.enum(['account', 'default']).optional(),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						scope: z.string().nullish(),
						status: z.string().nullish(),
						inUse: z.boolean().nullish(),
						createdAt: z.string().nullable().nullish(),
						updatedAt: z.string().nullable().nullish(),
						audioUrl: z.string().nullable().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ query: ['limit', 'cursor', 'scope'], server: 'public' },
	),
	'sounds.createASound': define(
		'POST',
		'/sounds',
		{
			'Idempotency-Key': z.string().min(1).max(255).optional(),
			body: z.strictObject({
				name: z.string().min(1).max(60),
				text: z.string().min(1).max(1000),
				voice: z.string(),
				language: z.string(),
			}),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
			status: z.string().nullish(),
			inUse: z.boolean().nullish(),
			createdAt: z.string().nullable().nullish(),
			updatedAt: z.string().nullable().nullish(),
			audioUrl: z.string().nullable().nullish(),
		}),
		{ body: 'body', headers: ['Idempotency-Key'], server: 'public' },
	),
	'sounds.download': define(
		'GET',
		'/sounds/{soundId}',
		{ soundId: z.string().min(1) },
		FileOutputSchema,
		{ server: 'public', downloadSound: true },
	),
	'sounds.getASound': define(
		'GET',
		'/sounds/{soundId}',
		{ soundId: z.string().min(1) },
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
			status: z.string().nullish(),
			inUse: z.boolean().nullish(),
			createdAt: z.string().nullable().nullish(),
			updatedAt: z.string().nullable().nullish(),
			audioUrl: z.string().nullable().nullish(),
		}),
		{ server: 'public' },
	),
	'sounds.renameASound': define(
		'PATCH',
		'/sounds/{soundId}',
		{
			soundId: z.string().min(1),
			body: z.strictObject({ name: z.string().min(1).max(60) }),
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
			status: z.string().nullish(),
			inUse: z.boolean().nullish(),
			createdAt: z.string().nullable().nullish(),
			updatedAt: z.string().nullable().nullish(),
			audioUrl: z.string().nullable().nullish(),
		}),
		{ body: 'body', server: 'public' },
	),
	'sounds.deleteASound': define(
		'DELETE',
		'/sounds/{soundId}',
		{ soundId: z.string().min(1) },
		z.never(),
		{ server: 'public' },
	),
	'sounds.listTextToSpeechVoices': define(
		'GET',
		'/text-to-speech-voices',
		{},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
						gender: z.string().nullish(),
						languages: z.array(z.string()).nullish(),
						previewUrl: z.string().nullish(),
					}),
				)
				.nullish(),
			pagination: z
				.looseObject({
					limit: z.number().nullish(),
					next: z.string().nullable().nullish(),
				})
				.nullish(),
			requestId: z.string().nullish(),
		}),
		{ server: 'public' },
	),
	'sounds.uploadASoundFile': define(
		'POST',
		'/sounds',
		{
			'Idempotency-Key': z.string().min(1).max(255).optional(),
			name: z.string().min(1).max(60),
			file: FileInputSchema,
		},
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
			status: z.string().nullish(),
			inUse: z.boolean().nullish(),
			createdAt: z.string().nullable().nullish(),
			updatedAt: z.string().nullable().nullish(),
			audioUrl: z.string().nullable().nullish(),
		}),
		{
			headers: ['Idempotency-Key'],
			server: 'public',
			multipart: ['name', 'file'],
			timeoutMs: 120_000,
			maxFileBytes: 8000000,
		},
	),
} as const;
export const endpoints = {
	agents: {
		list: operations['agents.list'].endpoint,
		addAnAgent: operations['agents.addAnAgent'].endpoint,
		editAnAgent: operations['agents.editAnAgent'].endpoint,
		deleteAnAgent: operations['agents.deleteAnAgent'].endpoint,
	},
	groups: {
		listGroups: operations['groups.listGroups'].endpoint,
		addAgentToGroup: operations['groups.addAgentToGroup'].endpoint,
		removeAgentFromGroup: operations['groups.removeAgentFromGroup'].endpoint,
	},
	bulks: {
		contactActions: operations['bulks.contactActions'].endpoint,
	},
	campaigns: {
		listCampaigns: operations['campaigns.listCampaigns'].endpoint,
		addCampaign: operations['campaigns.addCampaign'].endpoint,
		editCampaign: operations['campaigns.editCampaign'].endpoint,
		deleteCampaign: operations['campaigns.deleteCampaign'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		create: operations['contacts.create'].endpoint,
		listNotes: operations['contacts.listNotes'].endpoint,
		addNote: operations['contacts.addNote'].endpoint,
		editNote: operations['contacts.editNote'].endpoint,
		deleteNote: operations['contacts.deleteNote'].endpoint,
		listActivities: operations['contacts.listActivities'].endpoint,
		addActivity: operations['contacts.addActivity'].endpoint,
		editActivity: operations['contacts.editActivity'].endpoint,
		deleteActivity: operations['contacts.deleteActivity'].endpoint,
		lookUpContacts: operations['contacts.lookUpContacts'].endpoint,
		bulkUpsertContacts: operations['contacts.bulkUpsertContacts'].endpoint,
		get: operations['contacts.get'].endpoint,
		update: operations['contacts.update'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		addTagsToAContact: operations['contacts.addTagsToAContact'].endpoint,
		removeTagsFromAContact:
			operations['contacts.removeTagsFromAContact'].endpoint,
		listContactTags: operations['contacts.listContactTags'].endpoint,
		createAContactTag: operations['contacts.createAContactTag'].endpoint,
		renameAContactTag: operations['contacts.renameAContactTag'].endpoint,
		deleteAContactTag: operations['contacts.deleteAContactTag'].endpoint,
		listContactFields: operations['contacts.listContactFields'].endpoint,
	},
	numbers: {
		unregisterANumber: operations['numbers.unregisterANumber'].endpoint,
		listAndSearchNumbers: operations['numbers.listAndSearchNumbers'].endpoint,
		getANumber: operations['numbers.getANumber'].endpoint,
		updateANumber: operations['numbers.updateANumber'].endpoint,
		listTheUsersOfANumber: operations['numbers.listTheUsersOfANumber'].endpoint,
	},
	utilities: {
		listCountries: operations['utilities.listCountries'].endpoint,
		listBlacklist: operations['utilities.listBlacklist'].endpoint,
		addNumberToBlacklist: operations['utilities.addNumberToBlacklist'].endpoint,
		editNumberOnBlacklist:
			operations['utilities.editNumberOnBlacklist'].endpoint,
		deleteNumberFromBlacklist:
			operations['utilities.deleteNumberFromBlacklist'].endpoint,
	},
	sms: {
		sendSms: operations['sms.sendSms'].endpoint,
	},
	calls: {
		list: operations['calls.list'].endpoint,
		get: operations['calls.get'].endpoint,
		deleteCallRecording: operations['calls.deleteCallRecording'].endpoint,
		create: operations['calls.create'].endpoint,
		groupStatistics: operations['calls.groupStatistics'].endpoint,
	},
	conversationIntelligence: {
		summary: operations['conversationIntelligence.summary'].endpoint,
		overallSentiment:
			operations['conversationIntelligence.overallSentiment'].endpoint,
		talkListenRatio:
			operations['conversationIntelligence.talkListenRatio'].endpoint,
		topics: operations['conversationIntelligence.topics'].endpoint,
		transcription:
			operations['conversationIntelligence.transcription'].endpoint,
		smartNotes: operations['conversationIntelligence.smartNotes'].endpoint,
	},
	voiceAgents: {
		initiateVoiceAgentCall:
			operations['voiceAgents.initiateVoiceAgentCall'].endpoint,
		stopOutboundVoiceAgentCalls:
			operations['voiceAgents.stopOutboundVoiceAgentCalls'].endpoint,
		listVoiceAgents: operations['voiceAgents.listVoiceAgents'].endpoint,
		createAVoiceAgent: operations['voiceAgents.createAVoiceAgent'].endpoint,
		getAVoiceAgent: operations['voiceAgents.getAVoiceAgent'].endpoint,
		replaceAVoiceAgent: operations['voiceAgents.replaceAVoiceAgent'].endpoint,
		deleteAVoiceAgent: operations['voiceAgents.deleteAVoiceAgent'].endpoint,
		attachAKnowledgeBaseToAVoiceAgent:
			operations['voiceAgents.attachAKnowledgeBaseToAVoiceAgent'].endpoint,
		detachAKnowledgeBaseFromAVoiceAgent:
			operations['voiceAgents.detachAKnowledgeBaseFromAVoiceAgent'].endpoint,
	},
	knowledgeBases: {
		listKnowledgeBases:
			operations['knowledgeBases.listKnowledgeBases'].endpoint,
		createAKnowledgeBase:
			operations['knowledgeBases.createAKnowledgeBase'].endpoint,
		uploadAKnowledgeBaseFile:
			operations['knowledgeBases.uploadAKnowledgeBaseFile'].endpoint,
		deleteAKnowledgeBase:
			operations['knowledgeBases.deleteAKnowledgeBase'].endpoint,
	},
	dialerCampaigns: {
		createADialerCampaign:
			operations['dialerCampaigns.createADialerCampaign'].endpoint,
		listDialerCampaigns:
			operations['dialerCampaigns.listDialerCampaigns'].endpoint,
		getADialerCampaign:
			operations['dialerCampaigns.getADialerCampaign'].endpoint,
		updateADialerCampaign:
			operations['dialerCampaigns.updateADialerCampaign'].endpoint,
		deleteADialerCampaign:
			operations['dialerCampaigns.deleteADialerCampaign'].endpoint,
		replaceACampaignsAssociations:
			operations['dialerCampaigns.replaceACampaignsAssociations'].endpoint,
		getACampaignsAssociations:
			operations['dialerCampaigns.getACampaignsAssociations'].endpoint,
		replaceACampaignsDispositionButtons:
			operations['dialerCampaigns.replaceACampaignsDispositionButtons']
				.endpoint,
		getACampaignsDispositionButtons:
			operations['dialerCampaigns.getACampaignsDispositionButtons'].endpoint,
		getACampaignsStatistics:
			operations['dialerCampaigns.getACampaignsStatistics'].endpoint,
		listACampaignsContacts:
			operations['dialerCampaigns.listACampaignsContacts'].endpoint,
		peekAtTheNextContactsToBeDialed:
			operations['dialerCampaigns.peekAtTheNextContactsToBeDialed'].endpoint,
		getOneCampaignContact:
			operations['dialerCampaigns.getOneCampaignContact'].endpoint,
		requestACampaignDataExport:
			operations['dialerCampaigns.requestACampaignDataExport'].endpoint,
	},
	dialer: {
		listDispositionTags: operations['dialer.listDispositionTags'].endpoint,
	},
	dialerExports: {
		getAnExportJobsStatus:
			operations['dialerExports.getAnExportJobsStatus'].endpoint,
	},
	dialerScripts: {
		createACallScript: operations['dialerScripts.createACallScript'].endpoint,
		listCallScripts: operations['dialerScripts.listCallScripts'].endpoint,
		getACallScript: operations['dialerScripts.getACallScript'].endpoint,
		updateACallScript: operations['dialerScripts.updateACallScript'].endpoint,
		archiveACallScript: operations['dialerScripts.archiveACallScript'].endpoint,
	},
	dialerSurveys: {
		createASurvey: operations['dialerSurveys.createASurvey'].endpoint,
		listSurveys: operations['dialerSurveys.listSurveys'].endpoint,
		getASurvey: operations['dialerSurveys.getASurvey'].endpoint,
		renameOrArchiveASurvey:
			operations['dialerSurveys.renameOrArchiveASurvey'].endpoint,
		replaceASurveysQuestions:
			operations['dialerSurveys.replaceASurveysQuestions'].endpoint,
	},
	webhookSubscriptions: {
		listWebhookEventTypes:
			operations['webhookSubscriptions.listWebhookEventTypes'].endpoint,
		listWebhookEndpoints:
			operations['webhookSubscriptions.listWebhookEndpoints'].endpoint,
		createAWebhookEndpoint:
			operations['webhookSubscriptions.createAWebhookEndpoint'].endpoint,
		getAWebhookEndpoint:
			operations['webhookSubscriptions.getAWebhookEndpoint'].endpoint,
		updateAWebhookEndpoint:
			operations['webhookSubscriptions.updateAWebhookEndpoint'].endpoint,
		deleteAWebhookEndpoint:
			operations['webhookSubscriptions.deleteAWebhookEndpoint'].endpoint,
		sendATestEvent: operations['webhookSubscriptions.sendATestEvent'].endpoint,
		listDeliveries: operations['webhookSubscriptions.listDeliveries'].endpoint,
		getADelivery: operations['webhookSubscriptions.getADelivery'].endpoint,
		retryADelivery: operations['webhookSubscriptions.retryADelivery'].endpoint,
	},
	callTags: {
		listCallTags: operations['callTags.listCallTags'].endpoint,
		listACallsTags: operations['callTags.listACallsTags'].endpoint,
		addTagsToACall: operations['callTags.addTagsToACall'].endpoint,
		removeTagsFromACall: operations['callTags.removeTagsFromACall'].endpoint,
	},
	insightCards: {
		sendAnInsightCard: operations['insightCards.sendAnInsightCard'].endpoint,
	},
	userStatus: {
		listUserStatuses: operations['userStatus.listUserStatuses'].endpoint,
		getAUsersStatus: operations['userStatus.getAUsersStatus'].endpoint,
		setAUsersStatus: operations['userStatus.setAUsersStatus'].endpoint,
		listUserStatusTypes: operations['userStatus.listUserStatusTypes'].endpoint,
	},
	messages: {
		send: operations['messages.send'].endpoint,
		listMessages: operations['messages.listMessages'].endpoint,
		bulkSendMessages: operations['messages.bulkSendMessages'].endpoint,
		get: operations['messages.get'].endpoint,
		listWhatsAppTemplates:
			operations['messages.listWhatsAppTemplates'].endpoint,
		uploadMedia: operations['messages.uploadMedia'].endpoint,
	},
	conversations: {
		listConversations: operations['conversations.listConversations'].endpoint,
		lookUpConversations:
			operations['conversations.lookUpConversations'].endpoint,
		getAConversation: operations['conversations.getAConversation'].endpoint,
		markAConversationRead:
			operations['conversations.markAConversationRead'].endpoint,
		listAConversationsMessages:
			operations['conversations.listAConversationsMessages'].endpoint,
	},
	callFlows: {
		getANumbersCallFlow: operations['callFlows.getANumbersCallFlow'].endpoint,
		replaceANumbersCallFlow:
			operations['callFlows.replaceANumbersCallFlow'].endpoint,
		deleteANumbersCallFlow:
			operations['callFlows.deleteANumbersCallFlow'].endpoint,
		validateACallFlow: operations['callFlows.validateACallFlow'].endpoint,
		listCallFlowStepTypes:
			operations['callFlows.listCallFlowStepTypes'].endpoint,
		listCallFlowVersions: operations['callFlows.listCallFlowVersions'].endpoint,
		getACallFlowVersion: operations['callFlows.getACallFlowVersion'].endpoint,
		restoreACallFlowVersion:
			operations['callFlows.restoreACallFlowVersion'].endpoint,
		publishACallFlowDraft:
			operations['callFlows.publishACallFlowDraft'].endpoint,
		listVoicemailBoxes: operations['callFlows.listVoicemailBoxes'].endpoint,
	},
	businessHours: {
		getCompanyBusinessHours:
			operations['businessHours.getCompanyBusinessHours'].endpoint,
		replaceCompanyBusinessHours:
			operations['businessHours.replaceCompanyBusinessHours'].endpoint,
		getANumbersBusinessHours:
			operations['businessHours.getANumbersBusinessHours'].endpoint,
		replaceANumbersBusinessHours:
			operations['businessHours.replaceANumbersBusinessHours'].endpoint,
		listPublicHolidays: operations['businessHours.listPublicHolidays'].endpoint,
	},
	sounds: {
		listSounds: operations['sounds.listSounds'].endpoint,
		createASound: operations['sounds.createASound'].endpoint,
		getASound: operations['sounds.getASound'].endpoint,
		download: operations['sounds.download'].endpoint,
		renameASound: operations['sounds.renameASound'].endpoint,
		deleteASound: operations['sounds.deleteASound'].endpoint,
		listTextToSpeechVoices:
			operations['sounds.listTextToSpeechVoices'].endpoint,
		uploadASoundFile: operations['sounds.uploadASoundFile'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'agents.list': {
		input: operations['agents.list'].input,
		output: operations['agents.list'].output,
	},
	'agents.addAnAgent': {
		input: operations['agents.addAnAgent'].input,
		output: operations['agents.addAnAgent'].output,
	},
	'agents.editAnAgent': {
		input: operations['agents.editAnAgent'].input,
		output: operations['agents.editAnAgent'].output,
	},
	'agents.deleteAnAgent': {
		input: operations['agents.deleteAnAgent'].input,
		output: operations['agents.deleteAnAgent'].output,
	},
	'groups.listGroups': {
		input: operations['groups.listGroups'].input,
		output: operations['groups.listGroups'].output,
	},
	'groups.addAgentToGroup': {
		input: operations['groups.addAgentToGroup'].input,
		output: operations['groups.addAgentToGroup'].output,
	},
	'groups.removeAgentFromGroup': {
		input: operations['groups.removeAgentFromGroup'].input,
		output: operations['groups.removeAgentFromGroup'].output,
	},
	'bulks.contactActions': {
		input: operations['bulks.contactActions'].input,
		output: operations['bulks.contactActions'].output,
	},
	'campaigns.listCampaigns': {
		input: operations['campaigns.listCampaigns'].input,
		output: operations['campaigns.listCampaigns'].output,
	},
	'campaigns.addCampaign': {
		input: operations['campaigns.addCampaign'].input,
		output: operations['campaigns.addCampaign'].output,
	},
	'campaigns.editCampaign': {
		input: operations['campaigns.editCampaign'].input,
		output: operations['campaigns.editCampaign'].output,
	},
	'campaigns.deleteCampaign': {
		input: operations['campaigns.deleteCampaign'].input,
		output: operations['campaigns.deleteCampaign'].output,
	},
	'contacts.list': {
		input: operations['contacts.list'].input,
		output: operations['contacts.list'].output,
	},
	'contacts.create': {
		input: operations['contacts.create'].input,
		output: operations['contacts.create'].output,
	},
	'contacts.listNotes': {
		input: operations['contacts.listNotes'].input,
		output: operations['contacts.listNotes'].output,
	},
	'contacts.addNote': {
		input: operations['contacts.addNote'].input,
		output: operations['contacts.addNote'].output,
	},
	'contacts.editNote': {
		input: operations['contacts.editNote'].input,
		output: operations['contacts.editNote'].output,
	},
	'contacts.deleteNote': {
		input: operations['contacts.deleteNote'].input,
		output: operations['contacts.deleteNote'].output,
	},
	'contacts.listActivities': {
		input: operations['contacts.listActivities'].input,
		output: operations['contacts.listActivities'].output,
	},
	'contacts.addActivity': {
		input: operations['contacts.addActivity'].input,
		output: operations['contacts.addActivity'].output,
	},
	'contacts.editActivity': {
		input: operations['contacts.editActivity'].input,
		output: operations['contacts.editActivity'].output,
	},
	'contacts.deleteActivity': {
		input: operations['contacts.deleteActivity'].input,
		output: operations['contacts.deleteActivity'].output,
	},
	'numbers.unregisterANumber': {
		input: operations['numbers.unregisterANumber'].input,
		output: operations['numbers.unregisterANumber'].output,
	},
	'utilities.listCountries': {
		input: operations['utilities.listCountries'].input,
		output: operations['utilities.listCountries'].output,
	},
	'utilities.listBlacklist': {
		input: operations['utilities.listBlacklist'].input,
		output: operations['utilities.listBlacklist'].output,
	},
	'utilities.addNumberToBlacklist': {
		input: operations['utilities.addNumberToBlacklist'].input,
		output: operations['utilities.addNumberToBlacklist'].output,
	},
	'utilities.editNumberOnBlacklist': {
		input: operations['utilities.editNumberOnBlacklist'].input,
		output: operations['utilities.editNumberOnBlacklist'].output,
	},
	'utilities.deleteNumberFromBlacklist': {
		input: operations['utilities.deleteNumberFromBlacklist'].input,
		output: operations['utilities.deleteNumberFromBlacklist'].output,
	},
	'sms.sendSms': {
		input: operations['sms.sendSms'].input,
		output: operations['sms.sendSms'].output,
	},
	'calls.list': {
		input: operations['calls.list'].input,
		output: operations['calls.list'].output,
	},
	'calls.get': {
		input: operations['calls.get'].input,
		output: operations['calls.get'].output,
	},
	'calls.deleteCallRecording': {
		input: operations['calls.deleteCallRecording'].input,
		output: operations['calls.deleteCallRecording'].output,
	},
	'calls.create': {
		input: operations['calls.create'].input,
		output: operations['calls.create'].output,
	},
	'calls.groupStatistics': {
		input: operations['calls.groupStatistics'].input,
		output: operations['calls.groupStatistics'].output,
	},
	'conversationIntelligence.summary': {
		input: operations['conversationIntelligence.summary'].input,
		output: operations['conversationIntelligence.summary'].output,
	},
	'conversationIntelligence.overallSentiment': {
		input: operations['conversationIntelligence.overallSentiment'].input,
		output: operations['conversationIntelligence.overallSentiment'].output,
	},
	'conversationIntelligence.talkListenRatio': {
		input: operations['conversationIntelligence.talkListenRatio'].input,
		output: operations['conversationIntelligence.talkListenRatio'].output,
	},
	'conversationIntelligence.topics': {
		input: operations['conversationIntelligence.topics'].input,
		output: operations['conversationIntelligence.topics'].output,
	},
	'conversationIntelligence.transcription': {
		input: operations['conversationIntelligence.transcription'].input,
		output: operations['conversationIntelligence.transcription'].output,
	},
	'conversationIntelligence.smartNotes': {
		input: operations['conversationIntelligence.smartNotes'].input,
		output: operations['conversationIntelligence.smartNotes'].output,
	},
	'voiceAgents.initiateVoiceAgentCall': {
		input: operations['voiceAgents.initiateVoiceAgentCall'].input,
		output: operations['voiceAgents.initiateVoiceAgentCall'].output,
	},
	'voiceAgents.stopOutboundVoiceAgentCalls': {
		input: operations['voiceAgents.stopOutboundVoiceAgentCalls'].input,
		output: operations['voiceAgents.stopOutboundVoiceAgentCalls'].output,
	},
	'voiceAgents.listVoiceAgents': {
		input: operations['voiceAgents.listVoiceAgents'].input,
		output: operations['voiceAgents.listVoiceAgents'].output,
	},
	'voiceAgents.createAVoiceAgent': {
		input: operations['voiceAgents.createAVoiceAgent'].input,
		output: operations['voiceAgents.createAVoiceAgent'].output,
	},
	'voiceAgents.getAVoiceAgent': {
		input: operations['voiceAgents.getAVoiceAgent'].input,
		output: operations['voiceAgents.getAVoiceAgent'].output,
	},
	'voiceAgents.replaceAVoiceAgent': {
		input: operations['voiceAgents.replaceAVoiceAgent'].input,
		output: operations['voiceAgents.replaceAVoiceAgent'].output,
	},
	'voiceAgents.deleteAVoiceAgent': {
		input: operations['voiceAgents.deleteAVoiceAgent'].input,
		output: operations['voiceAgents.deleteAVoiceAgent'].output,
	},
	'voiceAgents.attachAKnowledgeBaseToAVoiceAgent': {
		input: operations['voiceAgents.attachAKnowledgeBaseToAVoiceAgent'].input,
		output: operations['voiceAgents.attachAKnowledgeBaseToAVoiceAgent'].output,
	},
	'voiceAgents.detachAKnowledgeBaseFromAVoiceAgent': {
		input: operations['voiceAgents.detachAKnowledgeBaseFromAVoiceAgent'].input,
		output:
			operations['voiceAgents.detachAKnowledgeBaseFromAVoiceAgent'].output,
	},
	'knowledgeBases.listKnowledgeBases': {
		input: operations['knowledgeBases.listKnowledgeBases'].input,
		output: operations['knowledgeBases.listKnowledgeBases'].output,
	},
	'knowledgeBases.createAKnowledgeBase': {
		input: operations['knowledgeBases.createAKnowledgeBase'].input,
		output: operations['knowledgeBases.createAKnowledgeBase'].output,
	},
	'knowledgeBases.uploadAKnowledgeBaseFile': {
		input: operations['knowledgeBases.uploadAKnowledgeBaseFile'].input,
		output: operations['knowledgeBases.uploadAKnowledgeBaseFile'].output,
	},
	'knowledgeBases.deleteAKnowledgeBase': {
		input: operations['knowledgeBases.deleteAKnowledgeBase'].input,
		output: operations['knowledgeBases.deleteAKnowledgeBase'].output,
	},
	'dialerCampaigns.createADialerCampaign': {
		input: operations['dialerCampaigns.createADialerCampaign'].input,
		output: operations['dialerCampaigns.createADialerCampaign'].output,
	},
	'dialerCampaigns.listDialerCampaigns': {
		input: operations['dialerCampaigns.listDialerCampaigns'].input,
		output: operations['dialerCampaigns.listDialerCampaigns'].output,
	},
	'dialerCampaigns.getADialerCampaign': {
		input: operations['dialerCampaigns.getADialerCampaign'].input,
		output: operations['dialerCampaigns.getADialerCampaign'].output,
	},
	'dialerCampaigns.updateADialerCampaign': {
		input: operations['dialerCampaigns.updateADialerCampaign'].input,
		output: operations['dialerCampaigns.updateADialerCampaign'].output,
	},
	'dialerCampaigns.deleteADialerCampaign': {
		input: operations['dialerCampaigns.deleteADialerCampaign'].input,
		output: operations['dialerCampaigns.deleteADialerCampaign'].output,
	},
	'dialerCampaigns.replaceACampaignsAssociations': {
		input: operations['dialerCampaigns.replaceACampaignsAssociations'].input,
		output: operations['dialerCampaigns.replaceACampaignsAssociations'].output,
	},
	'dialerCampaigns.getACampaignsAssociations': {
		input: operations['dialerCampaigns.getACampaignsAssociations'].input,
		output: operations['dialerCampaigns.getACampaignsAssociations'].output,
	},
	'dialerCampaigns.replaceACampaignsDispositionButtons': {
		input:
			operations['dialerCampaigns.replaceACampaignsDispositionButtons'].input,
		output:
			operations['dialerCampaigns.replaceACampaignsDispositionButtons'].output,
	},
	'dialerCampaigns.getACampaignsDispositionButtons': {
		input: operations['dialerCampaigns.getACampaignsDispositionButtons'].input,
		output:
			operations['dialerCampaigns.getACampaignsDispositionButtons'].output,
	},
	'dialer.listDispositionTags': {
		input: operations['dialer.listDispositionTags'].input,
		output: operations['dialer.listDispositionTags'].output,
	},
	'dialerCampaigns.getACampaignsStatistics': {
		input: operations['dialerCampaigns.getACampaignsStatistics'].input,
		output: operations['dialerCampaigns.getACampaignsStatistics'].output,
	},
	'dialerCampaigns.listACampaignsContacts': {
		input: operations['dialerCampaigns.listACampaignsContacts'].input,
		output: operations['dialerCampaigns.listACampaignsContacts'].output,
	},
	'dialerCampaigns.peekAtTheNextContactsToBeDialed': {
		input: operations['dialerCampaigns.peekAtTheNextContactsToBeDialed'].input,
		output:
			operations['dialerCampaigns.peekAtTheNextContactsToBeDialed'].output,
	},
	'dialerCampaigns.getOneCampaignContact': {
		input: operations['dialerCampaigns.getOneCampaignContact'].input,
		output: operations['dialerCampaigns.getOneCampaignContact'].output,
	},
	'dialerCampaigns.requestACampaignDataExport': {
		input: operations['dialerCampaigns.requestACampaignDataExport'].input,
		output: operations['dialerCampaigns.requestACampaignDataExport'].output,
	},
	'dialerExports.getAnExportJobsStatus': {
		input: operations['dialerExports.getAnExportJobsStatus'].input,
		output: operations['dialerExports.getAnExportJobsStatus'].output,
	},
	'dialerScripts.createACallScript': {
		input: operations['dialerScripts.createACallScript'].input,
		output: operations['dialerScripts.createACallScript'].output,
	},
	'dialerScripts.listCallScripts': {
		input: operations['dialerScripts.listCallScripts'].input,
		output: operations['dialerScripts.listCallScripts'].output,
	},
	'dialerScripts.getACallScript': {
		input: operations['dialerScripts.getACallScript'].input,
		output: operations['dialerScripts.getACallScript'].output,
	},
	'dialerScripts.updateACallScript': {
		input: operations['dialerScripts.updateACallScript'].input,
		output: operations['dialerScripts.updateACallScript'].output,
	},
	'dialerScripts.archiveACallScript': {
		input: operations['dialerScripts.archiveACallScript'].input,
		output: operations['dialerScripts.archiveACallScript'].output,
	},
	'dialerSurveys.createASurvey': {
		input: operations['dialerSurveys.createASurvey'].input,
		output: operations['dialerSurveys.createASurvey'].output,
	},
	'dialerSurveys.listSurveys': {
		input: operations['dialerSurveys.listSurveys'].input,
		output: operations['dialerSurveys.listSurveys'].output,
	},
	'dialerSurveys.getASurvey': {
		input: operations['dialerSurveys.getASurvey'].input,
		output: operations['dialerSurveys.getASurvey'].output,
	},
	'dialerSurveys.renameOrArchiveASurvey': {
		input: operations['dialerSurveys.renameOrArchiveASurvey'].input,
		output: operations['dialerSurveys.renameOrArchiveASurvey'].output,
	},
	'dialerSurveys.replaceASurveysQuestions': {
		input: operations['dialerSurveys.replaceASurveysQuestions'].input,
		output: operations['dialerSurveys.replaceASurveysQuestions'].output,
	},
	'webhookSubscriptions.listWebhookEventTypes': {
		input: operations['webhookSubscriptions.listWebhookEventTypes'].input,
		output: operations['webhookSubscriptions.listWebhookEventTypes'].output,
	},
	'webhookSubscriptions.listWebhookEndpoints': {
		input: operations['webhookSubscriptions.listWebhookEndpoints'].input,
		output: operations['webhookSubscriptions.listWebhookEndpoints'].output,
	},
	'webhookSubscriptions.createAWebhookEndpoint': {
		input: operations['webhookSubscriptions.createAWebhookEndpoint'].input,
		output: operations['webhookSubscriptions.createAWebhookEndpoint'].output,
	},
	'webhookSubscriptions.getAWebhookEndpoint': {
		input: operations['webhookSubscriptions.getAWebhookEndpoint'].input,
		output: operations['webhookSubscriptions.getAWebhookEndpoint'].output,
	},
	'webhookSubscriptions.updateAWebhookEndpoint': {
		input: operations['webhookSubscriptions.updateAWebhookEndpoint'].input,
		output: operations['webhookSubscriptions.updateAWebhookEndpoint'].output,
	},
	'webhookSubscriptions.deleteAWebhookEndpoint': {
		input: operations['webhookSubscriptions.deleteAWebhookEndpoint'].input,
		output: operations['webhookSubscriptions.deleteAWebhookEndpoint'].output,
	},
	'webhookSubscriptions.sendATestEvent': {
		input: operations['webhookSubscriptions.sendATestEvent'].input,
		output: operations['webhookSubscriptions.sendATestEvent'].output,
	},
	'webhookSubscriptions.listDeliveries': {
		input: operations['webhookSubscriptions.listDeliveries'].input,
		output: operations['webhookSubscriptions.listDeliveries'].output,
	},
	'webhookSubscriptions.getADelivery': {
		input: operations['webhookSubscriptions.getADelivery'].input,
		output: operations['webhookSubscriptions.getADelivery'].output,
	},
	'webhookSubscriptions.retryADelivery': {
		input: operations['webhookSubscriptions.retryADelivery'].input,
		output: operations['webhookSubscriptions.retryADelivery'].output,
	},
	'contacts.lookUpContacts': {
		input: operations['contacts.lookUpContacts'].input,
		output: operations['contacts.lookUpContacts'].output,
	},
	'contacts.bulkUpsertContacts': {
		input: operations['contacts.bulkUpsertContacts'].input,
		output: operations['contacts.bulkUpsertContacts'].output,
	},
	'contacts.get': {
		input: operations['contacts.get'].input,
		output: operations['contacts.get'].output,
	},
	'contacts.update': {
		input: operations['contacts.update'].input,
		output: operations['contacts.update'].output,
	},
	'contacts.delete': {
		input: operations['contacts.delete'].input,
		output: operations['contacts.delete'].output,
	},
	'contacts.addTagsToAContact': {
		input: operations['contacts.addTagsToAContact'].input,
		output: operations['contacts.addTagsToAContact'].output,
	},
	'contacts.removeTagsFromAContact': {
		input: operations['contacts.removeTagsFromAContact'].input,
		output: operations['contacts.removeTagsFromAContact'].output,
	},
	'contacts.listContactTags': {
		input: operations['contacts.listContactTags'].input,
		output: operations['contacts.listContactTags'].output,
	},
	'contacts.createAContactTag': {
		input: operations['contacts.createAContactTag'].input,
		output: operations['contacts.createAContactTag'].output,
	},
	'contacts.renameAContactTag': {
		input: operations['contacts.renameAContactTag'].input,
		output: operations['contacts.renameAContactTag'].output,
	},
	'contacts.deleteAContactTag': {
		input: operations['contacts.deleteAContactTag'].input,
		output: operations['contacts.deleteAContactTag'].output,
	},
	'contacts.listContactFields': {
		input: operations['contacts.listContactFields'].input,
		output: operations['contacts.listContactFields'].output,
	},
	'callTags.listCallTags': {
		input: operations['callTags.listCallTags'].input,
		output: operations['callTags.listCallTags'].output,
	},
	'callTags.listACallsTags': {
		input: operations['callTags.listACallsTags'].input,
		output: operations['callTags.listACallsTags'].output,
	},
	'callTags.addTagsToACall': {
		input: operations['callTags.addTagsToACall'].input,
		output: operations['callTags.addTagsToACall'].output,
	},
	'callTags.removeTagsFromACall': {
		input: operations['callTags.removeTagsFromACall'].input,
		output: operations['callTags.removeTagsFromACall'].output,
	},
	'insightCards.sendAnInsightCard': {
		input: operations['insightCards.sendAnInsightCard'].input,
		output: operations['insightCards.sendAnInsightCard'].output,
	},
	'userStatus.listUserStatuses': {
		input: operations['userStatus.listUserStatuses'].input,
		output: operations['userStatus.listUserStatuses'].output,
	},
	'userStatus.getAUsersStatus': {
		input: operations['userStatus.getAUsersStatus'].input,
		output: operations['userStatus.getAUsersStatus'].output,
	},
	'userStatus.setAUsersStatus': {
		input: operations['userStatus.setAUsersStatus'].input,
		output: operations['userStatus.setAUsersStatus'].output,
	},
	'userStatus.listUserStatusTypes': {
		input: operations['userStatus.listUserStatusTypes'].input,
		output: operations['userStatus.listUserStatusTypes'].output,
	},
	'messages.send': {
		input: operations['messages.send'].input,
		output: operations['messages.send'].output,
	},
	'messages.listMessages': {
		input: operations['messages.listMessages'].input,
		output: operations['messages.listMessages'].output,
	},
	'messages.bulkSendMessages': {
		input: operations['messages.bulkSendMessages'].input,
		output: operations['messages.bulkSendMessages'].output,
	},
	'messages.get': {
		input: operations['messages.get'].input,
		output: operations['messages.get'].output,
	},
	'conversations.listConversations': {
		input: operations['conversations.listConversations'].input,
		output: operations['conversations.listConversations'].output,
	},
	'conversations.lookUpConversations': {
		input: operations['conversations.lookUpConversations'].input,
		output: operations['conversations.lookUpConversations'].output,
	},
	'conversations.getAConversation': {
		input: operations['conversations.getAConversation'].input,
		output: operations['conversations.getAConversation'].output,
	},
	'conversations.markAConversationRead': {
		input: operations['conversations.markAConversationRead'].input,
		output: operations['conversations.markAConversationRead'].output,
	},
	'conversations.listAConversationsMessages': {
		input: operations['conversations.listAConversationsMessages'].input,
		output: operations['conversations.listAConversationsMessages'].output,
	},
	'messages.listWhatsAppTemplates': {
		input: operations['messages.listWhatsAppTemplates'].input,
		output: operations['messages.listWhatsAppTemplates'].output,
	},
	'messages.uploadMedia': {
		input: operations['messages.uploadMedia'].input,
		output: operations['messages.uploadMedia'].output,
	},
	'numbers.listAndSearchNumbers': {
		input: operations['numbers.listAndSearchNumbers'].input,
		output: operations['numbers.listAndSearchNumbers'].output,
	},
	'numbers.getANumber': {
		input: operations['numbers.getANumber'].input,
		output: operations['numbers.getANumber'].output,
	},
	'numbers.updateANumber': {
		input: operations['numbers.updateANumber'].input,
		output: operations['numbers.updateANumber'].output,
	},
	'numbers.listTheUsersOfANumber': {
		input: operations['numbers.listTheUsersOfANumber'].input,
		output: operations['numbers.listTheUsersOfANumber'].output,
	},
	'callFlows.getANumbersCallFlow': {
		input: operations['callFlows.getANumbersCallFlow'].input,
		output: operations['callFlows.getANumbersCallFlow'].output,
	},
	'callFlows.replaceANumbersCallFlow': {
		input: operations['callFlows.replaceANumbersCallFlow'].input,
		output: operations['callFlows.replaceANumbersCallFlow'].output,
	},
	'callFlows.deleteANumbersCallFlow': {
		input: operations['callFlows.deleteANumbersCallFlow'].input,
		output: operations['callFlows.deleteANumbersCallFlow'].output,
	},
	'callFlows.validateACallFlow': {
		input: operations['callFlows.validateACallFlow'].input,
		output: operations['callFlows.validateACallFlow'].output,
	},
	'callFlows.listCallFlowStepTypes': {
		input: operations['callFlows.listCallFlowStepTypes'].input,
		output: operations['callFlows.listCallFlowStepTypes'].output,
	},
	'callFlows.listCallFlowVersions': {
		input: operations['callFlows.listCallFlowVersions'].input,
		output: operations['callFlows.listCallFlowVersions'].output,
	},
	'callFlows.getACallFlowVersion': {
		input: operations['callFlows.getACallFlowVersion'].input,
		output: operations['callFlows.getACallFlowVersion'].output,
	},
	'callFlows.restoreACallFlowVersion': {
		input: operations['callFlows.restoreACallFlowVersion'].input,
		output: operations['callFlows.restoreACallFlowVersion'].output,
	},
	'callFlows.publishACallFlowDraft': {
		input: operations['callFlows.publishACallFlowDraft'].input,
		output: operations['callFlows.publishACallFlowDraft'].output,
	},
	'callFlows.listVoicemailBoxes': {
		input: operations['callFlows.listVoicemailBoxes'].input,
		output: operations['callFlows.listVoicemailBoxes'].output,
	},
	'businessHours.getCompanyBusinessHours': {
		input: operations['businessHours.getCompanyBusinessHours'].input,
		output: operations['businessHours.getCompanyBusinessHours'].output,
	},
	'businessHours.replaceCompanyBusinessHours': {
		input: operations['businessHours.replaceCompanyBusinessHours'].input,
		output: operations['businessHours.replaceCompanyBusinessHours'].output,
	},
	'businessHours.getANumbersBusinessHours': {
		input: operations['businessHours.getANumbersBusinessHours'].input,
		output: operations['businessHours.getANumbersBusinessHours'].output,
	},
	'businessHours.replaceANumbersBusinessHours': {
		input: operations['businessHours.replaceANumbersBusinessHours'].input,
		output: operations['businessHours.replaceANumbersBusinessHours'].output,
	},
	'businessHours.listPublicHolidays': {
		input: operations['businessHours.listPublicHolidays'].input,
		output: operations['businessHours.listPublicHolidays'].output,
	},
	'sounds.listSounds': {
		input: operations['sounds.listSounds'].input,
		output: operations['sounds.listSounds'].output,
	},
	'sounds.createASound': {
		input: operations['sounds.createASound'].input,
		output: operations['sounds.createASound'].output,
	},
	'sounds.download': {
		input: operations['sounds.download'].input,
		output: operations['sounds.download'].output,
	},
	'sounds.getASound': {
		input: operations['sounds.getASound'].input,
		output: operations['sounds.getASound'].output,
	},
	'sounds.renameASound': {
		input: operations['sounds.renameASound'].input,
		output: operations['sounds.renameASound'].output,
	},
	'sounds.deleteASound': {
		input: operations['sounds.deleteASound'].input,
		output: operations['sounds.deleteASound'].output,
	},
	'sounds.listTextToSpeechVoices': {
		input: operations['sounds.listTextToSpeechVoices'].input,
		output: operations['sounds.listTextToSpeechVoices'].output,
	},
	'sounds.uploadASoundFile': {
		input: operations['sounds.uploadASoundFile'].input,
		output: operations['sounds.uploadASoundFile'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'agents.list': { riskLevel: 'read', description: 'List agents.' },
	'agents.addAnAgent': { riskLevel: 'write', description: 'Add an agent.' },
	'agents.editAnAgent': { riskLevel: 'write', description: 'Edit an agent.' },
	'agents.deleteAnAgent': {
		riskLevel: 'destructive',
		description: 'Delete an agent.',
	},
	'groups.listGroups': { riskLevel: 'read', description: 'List groups.' },
	'groups.addAgentToGroup': {
		riskLevel: 'write',
		description: 'Add agent to group.',
	},
	'groups.removeAgentFromGroup': {
		riskLevel: 'destructive',
		description: 'Remove agent from group.',
	},
	'bulks.contactActions': {
		riskLevel: 'destructive',
		description: 'Contact actions.',
	},
	'campaigns.listCampaigns': {
		riskLevel: 'read',
		description: 'List campaigns.',
	},
	'campaigns.addCampaign': {
		riskLevel: 'destructive',
		description: 'Add campaign.',
	},
	'campaigns.editCampaign': {
		riskLevel: 'destructive',
		description: 'Edit campaign.',
	},
	'campaigns.deleteCampaign': {
		riskLevel: 'destructive',
		description: 'Delete campaign.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List and search contacts.',
	},
	'contacts.create': { riskLevel: 'write', description: 'Create a contact.' },
	'contacts.listNotes': { riskLevel: 'read', description: 'List notes.' },
	'contacts.addNote': { riskLevel: 'write', description: 'Add note.' },
	'contacts.editNote': { riskLevel: 'write', description: 'Edit note.' },
	'contacts.deleteNote': {
		riskLevel: 'destructive',
		description: 'Delete note.',
	},
	'contacts.listActivities': {
		riskLevel: 'read',
		description: 'List activities.',
	},
	'contacts.addActivity': { riskLevel: 'write', description: 'Add activity.' },
	'contacts.editActivity': {
		riskLevel: 'write',
		description: 'Edit activity.',
	},
	'contacts.deleteActivity': {
		riskLevel: 'destructive',
		description: 'Delete activity.',
	},
	'numbers.unregisterANumber': {
		riskLevel: 'destructive',
		description: 'Unregister a number.',
	},
	'utilities.listCountries': {
		riskLevel: 'read',
		description: 'List countries.',
	},
	'utilities.listBlacklist': {
		riskLevel: 'read',
		description: 'List blacklist.',
	},
	'utilities.addNumberToBlacklist': {
		riskLevel: 'destructive',
		description: 'Add number to blacklist.',
	},
	'utilities.editNumberOnBlacklist': {
		riskLevel: 'destructive',
		description: 'Edit number on blacklist.',
	},
	'utilities.deleteNumberFromBlacklist': {
		riskLevel: 'destructive',
		description: 'Delete number from blacklist.',
	},
	'sms.sendSms': { riskLevel: 'destructive', description: 'Send sms.' },
	'calls.list': { riskLevel: 'read', description: 'Call history.' },
	'calls.get': { riskLevel: 'read', description: 'Get call details.' },
	'calls.deleteCallRecording': {
		riskLevel: 'destructive',
		description: 'Delete call recording.',
	},
	'calls.create': { riskLevel: 'destructive', description: 'Make a call.' },
	'calls.groupStatistics': {
		riskLevel: 'read',
		description: 'Group statistics.',
	},
	'conversationIntelligence.summary': {
		riskLevel: 'read',
		description: 'Summary.',
	},
	'conversationIntelligence.overallSentiment': {
		riskLevel: 'read',
		description: 'Overall sentiment.',
	},
	'conversationIntelligence.talkListenRatio': {
		riskLevel: 'read',
		description: 'Talk-listen ratio.',
	},
	'conversationIntelligence.topics': {
		riskLevel: 'read',
		description: 'Topics.',
	},
	'conversationIntelligence.transcription': {
		riskLevel: 'read',
		description: 'Transcription.',
	},
	'conversationIntelligence.smartNotes': {
		riskLevel: 'read',
		description: 'Smart notes.',
	},
	'voiceAgents.initiateVoiceAgentCall': {
		riskLevel: 'destructive',
		description: 'Initiate VoiceAgent call.',
	},
	'voiceAgents.stopOutboundVoiceAgentCalls': {
		riskLevel: 'destructive',
		description: 'Stop outbound VoiceAgent calls.',
	},
	'voiceAgents.listVoiceAgents': {
		riskLevel: 'read',
		description: 'List voice agents.',
	},
	'voiceAgents.createAVoiceAgent': {
		riskLevel: 'destructive',
		description: 'Create a voice agent.',
	},
	'voiceAgents.getAVoiceAgent': {
		riskLevel: 'read',
		description: 'Get a voice agent.',
	},
	'voiceAgents.replaceAVoiceAgent': {
		riskLevel: 'destructive',
		description: 'Replace a voice agent.',
	},
	'voiceAgents.deleteAVoiceAgent': {
		riskLevel: 'destructive',
		description: 'Delete a voice agent.',
	},
	'voiceAgents.attachAKnowledgeBaseToAVoiceAgent': {
		riskLevel: 'destructive',
		description: 'Attach a knowledge base to a voice agent.',
	},
	'voiceAgents.detachAKnowledgeBaseFromAVoiceAgent': {
		riskLevel: 'destructive',
		description: 'Detach a knowledge base from a voice agent.',
	},
	'knowledgeBases.listKnowledgeBases': {
		riskLevel: 'read',
		description: 'List knowledge bases.',
	},
	'knowledgeBases.createAKnowledgeBase': {
		riskLevel: 'write',
		description: 'Create a knowledge base.',
	},
	'knowledgeBases.uploadAKnowledgeBaseFile': {
		riskLevel: 'write',
		description: 'Upload a knowledge base file.',
	},
	'knowledgeBases.deleteAKnowledgeBase': {
		riskLevel: 'destructive',
		description: 'Delete a knowledge base.',
	},
	'dialerCampaigns.createADialerCampaign': {
		riskLevel: 'destructive',
		description: 'Create a dialer campaign.',
	},
	'dialerCampaigns.listDialerCampaigns': {
		riskLevel: 'read',
		description: 'List dialer campaigns.',
	},
	'dialerCampaigns.getADialerCampaign': {
		riskLevel: 'read',
		description: 'Get a dialer campaign.',
	},
	'dialerCampaigns.updateADialerCampaign': {
		riskLevel: 'destructive',
		description: 'Update a dialer campaign.',
	},
	'dialerCampaigns.deleteADialerCampaign': {
		riskLevel: 'destructive',
		description: 'Delete a dialer campaign.',
	},
	'dialerCampaigns.replaceACampaignsAssociations': {
		riskLevel: 'destructive',
		description: "Replace a campaign's associations.",
	},
	'dialerCampaigns.getACampaignsAssociations': {
		riskLevel: 'read',
		description: "Get a campaign's associations.",
	},
	'dialerCampaigns.replaceACampaignsDispositionButtons': {
		riskLevel: 'destructive',
		description: "Replace a campaign's disposition buttons.",
	},
	'dialerCampaigns.getACampaignsDispositionButtons': {
		riskLevel: 'read',
		description: "Get a campaign's disposition buttons.",
	},
	'dialer.listDispositionTags': {
		riskLevel: 'read',
		description: 'List disposition tags.',
	},
	'dialerCampaigns.getACampaignsStatistics': {
		riskLevel: 'read',
		description: "Get a campaign's statistics.",
	},
	'dialerCampaigns.listACampaignsContacts': {
		riskLevel: 'read',
		description: "List a campaign's contacts.",
	},
	'dialerCampaigns.peekAtTheNextContactsToBeDialed': {
		riskLevel: 'read',
		description: 'Peek at the next contacts to be dialed.',
	},
	'dialerCampaigns.getOneCampaignContact': {
		riskLevel: 'read',
		description: 'Get one campaign contact.',
	},
	'dialerCampaigns.requestACampaignDataExport': {
		riskLevel: 'destructive',
		description: 'Request a campaign data export.',
	},
	'dialerExports.getAnExportJobsStatus': {
		riskLevel: 'read',
		description: "Get an export job's status.",
	},
	'dialerScripts.createACallScript': {
		riskLevel: 'write',
		description: 'Create a call script.',
	},
	'dialerScripts.listCallScripts': {
		riskLevel: 'read',
		description: 'List call scripts.',
	},
	'dialerScripts.getACallScript': {
		riskLevel: 'read',
		description: 'Get a call script.',
	},
	'dialerScripts.updateACallScript': {
		riskLevel: 'write',
		description: 'Update a call script.',
	},
	'dialerScripts.archiveACallScript': {
		riskLevel: 'destructive',
		description: 'Archive a call script.',
	},
	'dialerSurveys.createASurvey': {
		riskLevel: 'write',
		description: 'Create a survey.',
	},
	'dialerSurveys.listSurveys': {
		riskLevel: 'read',
		description: 'List surveys.',
	},
	'dialerSurveys.getASurvey': {
		riskLevel: 'read',
		description: 'Get a survey.',
	},
	'dialerSurveys.renameOrArchiveASurvey': {
		riskLevel: 'destructive',
		description: 'Rename or archive a survey.',
	},
	'dialerSurveys.replaceASurveysQuestions': {
		riskLevel: 'destructive',
		description: "Replace a survey's questions.",
	},
	'webhookSubscriptions.listWebhookEventTypes': {
		riskLevel: 'read',
		description: 'List webhook event types.',
	},
	'webhookSubscriptions.listWebhookEndpoints': {
		riskLevel: 'read',
		description: 'List webhook endpoints.',
	},
	'webhookSubscriptions.createAWebhookEndpoint': {
		riskLevel: 'destructive',
		description: 'Create a webhook endpoint.',
	},
	'webhookSubscriptions.getAWebhookEndpoint': {
		riskLevel: 'read',
		description: 'Get a webhook endpoint.',
	},
	'webhookSubscriptions.updateAWebhookEndpoint': {
		riskLevel: 'destructive',
		description: 'Update a webhook endpoint.',
	},
	'webhookSubscriptions.deleteAWebhookEndpoint': {
		riskLevel: 'destructive',
		description: 'Delete a webhook endpoint.',
	},
	'webhookSubscriptions.sendATestEvent': {
		riskLevel: 'destructive',
		description: 'Send a test event.',
	},
	'webhookSubscriptions.listDeliveries': {
		riskLevel: 'read',
		description: 'List deliveries.',
	},
	'webhookSubscriptions.getADelivery': {
		riskLevel: 'read',
		description: 'Get a delivery.',
	},
	'webhookSubscriptions.retryADelivery': {
		riskLevel: 'destructive',
		description: 'Retry a delivery.',
	},
	'contacts.lookUpContacts': {
		riskLevel: 'read',
		description: 'Look up contacts.',
	},
	'contacts.bulkUpsertContacts': {
		riskLevel: 'destructive',
		description: 'Bulk upsert contacts.',
	},
	'contacts.get': { riskLevel: 'read', description: 'Get a contact.' },
	'contacts.update': { riskLevel: 'write', description: 'Update a contact.' },
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete a contact.',
	},
	'contacts.addTagsToAContact': {
		riskLevel: 'write',
		description: 'Add tags to a contact.',
	},
	'contacts.removeTagsFromAContact': {
		riskLevel: 'destructive',
		description: 'Remove tags from a contact.',
	},
	'contacts.listContactTags': {
		riskLevel: 'read',
		description: 'List contact tags.',
	},
	'contacts.createAContactTag': {
		riskLevel: 'write',
		description: 'Create a contact tag.',
	},
	'contacts.renameAContactTag': {
		riskLevel: 'write',
		description: 'Rename a contact tag.',
	},
	'contacts.deleteAContactTag': {
		riskLevel: 'destructive',
		description: 'Delete a contact tag.',
	},
	'contacts.listContactFields': {
		riskLevel: 'read',
		description: 'List contact fields.',
	},
	'callTags.listCallTags': {
		riskLevel: 'read',
		description: 'List call tags.',
	},
	'callTags.listACallsTags': {
		riskLevel: 'read',
		description: "List a call's tags.",
	},
	'callTags.addTagsToACall': {
		riskLevel: 'write',
		description: 'Add tags to a call.',
	},
	'callTags.removeTagsFromACall': {
		riskLevel: 'destructive',
		description: 'Remove tags from a call.',
	},
	'insightCards.sendAnInsightCard': {
		riskLevel: 'destructive',
		description: 'Send an insight card.',
	},
	'userStatus.listUserStatuses': {
		riskLevel: 'read',
		description: 'List user statuses.',
	},
	'userStatus.getAUsersStatus': {
		riskLevel: 'read',
		description: "Get a user's status.",
	},
	'userStatus.setAUsersStatus': {
		riskLevel: 'write',
		description: "Set a user's status.",
	},
	'userStatus.listUserStatusTypes': {
		riskLevel: 'read',
		description: 'List user status types.',
	},
	'messages.send': { riskLevel: 'destructive', description: 'Send a message.' },
	'messages.listMessages': { riskLevel: 'read', description: 'List messages.' },
	'messages.bulkSendMessages': {
		riskLevel: 'destructive',
		description: 'Bulk send messages.',
	},
	'messages.get': { riskLevel: 'read', description: 'Get a message.' },
	'conversations.listConversations': {
		riskLevel: 'read',
		description: 'List conversations.',
	},
	'conversations.lookUpConversations': {
		riskLevel: 'read',
		description: 'Look up conversations.',
	},
	'conversations.getAConversation': {
		riskLevel: 'read',
		description: 'Get a conversation.',
	},
	'conversations.markAConversationRead': {
		// CloudTalk documents that a conversation can't be marked unread again.
		riskLevel: 'destructive',
		description: 'Mark a conversation read.',
	},
	'conversations.listAConversationsMessages': {
		riskLevel: 'read',
		description: "List a conversation's messages.",
	},
	'messages.listWhatsAppTemplates': {
		riskLevel: 'read',
		description: 'List WhatsApp templates.',
	},
	'messages.uploadMedia': { riskLevel: 'write', description: 'Upload media.' },
	'numbers.listAndSearchNumbers': {
		riskLevel: 'read',
		description: 'List and search numbers.',
	},
	'numbers.getANumber': { riskLevel: 'read', description: 'Get a number.' },
	'numbers.updateANumber': {
		riskLevel: 'write',
		description: 'Update a number.',
	},
	'numbers.listTheUsersOfANumber': {
		riskLevel: 'read',
		description: 'List the users of a number.',
	},
	'callFlows.getANumbersCallFlow': {
		riskLevel: 'read',
		description: "Get a number's call flow.",
	},
	'callFlows.replaceANumbersCallFlow': {
		riskLevel: 'destructive',
		description: "Replace a number's call flow.",
	},
	'callFlows.deleteANumbersCallFlow': {
		riskLevel: 'destructive',
		description: "Delete a number's call flow.",
	},
	'callFlows.validateACallFlow': {
		riskLevel: 'read',
		description: 'Validate a call flow.',
	},
	'callFlows.listCallFlowStepTypes': {
		riskLevel: 'read',
		description: 'List call flow step types.',
	},
	'callFlows.listCallFlowVersions': {
		riskLevel: 'read',
		description: 'List call flow versions.',
	},
	'callFlows.getACallFlowVersion': {
		riskLevel: 'read',
		description: 'Get a call flow version.',
	},
	'callFlows.restoreACallFlowVersion': {
		riskLevel: 'destructive',
		description: 'Restore a call flow version.',
	},
	'callFlows.publishACallFlowDraft': {
		riskLevel: 'destructive',
		description: 'Publish a call flow draft.',
	},
	'callFlows.listVoicemailBoxes': {
		riskLevel: 'read',
		description: 'List voicemail boxes.',
	},
	'businessHours.getCompanyBusinessHours': {
		riskLevel: 'read',
		description: 'Get company business hours.',
	},
	'businessHours.replaceCompanyBusinessHours': {
		riskLevel: 'destructive',
		description: 'Replace company business hours.',
	},
	'businessHours.getANumbersBusinessHours': {
		riskLevel: 'read',
		description: "Get a number's business hours.",
	},
	'businessHours.replaceANumbersBusinessHours': {
		riskLevel: 'destructive',
		description: "Replace a number's business hours.",
	},
	'businessHours.listPublicHolidays': {
		riskLevel: 'read',
		description: 'List public holidays.',
	},
	'sounds.listSounds': { riskLevel: 'read', description: 'List sounds.' },
	'sounds.createASound': { riskLevel: 'write', description: 'Create a sound.' },
	'sounds.download': {
		riskLevel: 'read',
		description: 'Download audio for a completed CloudTalk sound.',
	},
	'sounds.getASound': { riskLevel: 'read', description: 'Get a sound.' },
	'sounds.renameASound': { riskLevel: 'write', description: 'Rename a sound.' },
	'sounds.deleteASound': {
		riskLevel: 'destructive',
		description: 'Delete a sound.',
	},
	'sounds.listTextToSpeechVoices': {
		riskLevel: 'read',
		description: 'List text-to-speech voices.',
	},
	'sounds.uploadASoundFile': {
		riskLevel: 'write',
		description: 'Upload a sound file.',
	},
} as const;
