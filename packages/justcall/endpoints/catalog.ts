// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { z } from 'zod';
import { define } from './define';

const userGroupSchema = z.union([
	z.looseObject({ group_id: z.int(), group_name: z.string() }),
	z.string(),
]);

const operations = {
	'calls.list': define(
		'GET',
		'/v2.1/calls',
		{
			agent_id: z.number().optional(),
			ai_agent_ids: z.array(z.string()).optional(),
			call_direction: z.enum(['Incoming', 'Outgoing']).optional(),
			call_traits: z
				.array(
					z.enum([
						'QUEUE',
						'CALLBACK',
						'FORWARD',
						'TRANSFER',
						'MERGE',
						'IVR',
						'VOICE_AGENT',
					]),
				)
				.optional(),
			call_type: z
				.enum([
					'OUTGOING_ANSWERED',
					'OUTGOING_UNANSWERED',
					'OUTGOING_BUSY',
					'OUTGOING_FAILED',
					'OUTGOING_RESTRICTED',
					'OUTGOING_BLOCKED',
					'OUTGOING_CANCELLED',
					'INCOMING_ANSWERED',
					'INCOMING_BUSY',
					'INCOMING_FAILED',
					'INCOMING_MISSED',
					'INCOMING_ABANDONED',
					'INCOMING_VOICEMAIL',
				])
				.optional(),
			contact_number: z.number().optional(),
			disposition_codes: z.array(z.string()).optional(),
			fetch_ai_data: z.boolean().optional(),
			fetch_queue_data: z.boolean().optional(),
			from_datetime: z.string().optional(),
			ivr_digit: z.number().optional(),
			justcall_number: z.number().optional(),
			last_call_id_fetched: z.number().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			sort: z.enum(['id', 'datetime']).optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			status: z.string().nullish(),
			count: z.int().nullish(),
			next_page_link: z.string().nullish(),
			data: z.array(
				z.looseObject({
					agent_active: z.string().nullish(),
					agent_email: z.string().nullish(),
					agent_id: z.number().nullish(),
					agent_name: z.string().nullish(),
					call_date: z.string().nullish(),
					call_duration: z
						.looseObject({
							conversation_time: z.number().nullish(),
							friendly_duration: z.string().nullish(),
							handle_time: z.number().nullish(),
							hold_time: z.number().nullish(),
							queue_wait_time: z.number().nullish(),
							ring_time: z.number().nullish(),
							total_duration: z.number().nullish(),
							wrap_up_time: z.number().nullish(),
						})
						.nullish(),
					call_info: z
						.looseObject({
							call_traits: z.array(z.string()).nullish(),
							direction: z.string().nullish(),
							disposition: z.string().nullish(),
							missed_call_reason: z.string().nullish(),
							notes: z.string().nullish(),
							rating: z.string().nullish(),
							recording: z.string().nullish(),
							recording_child: z.string().nullish(),
							status: z.string().nullish(),
							type: z.string().nullish(),
							voicemail_transcription: z.string().nullish(),
						})
						.nullish(),
					call_sid: z.string().nullish(),
					call_time: z.string().nullish(),
					call_user_date: z.string().nullish(),
					call_user_time: z.string().nullish(),
					contact_email: z.string().nullish(),
					contact_name: z.string().nullish(),
					contact_number: z.string().nullish(),
					cost_incurred: z.number().nullish(),
					id: z.number().nullish(),
					ivr_info: z
						.looseObject({
							content: z.string().nullish(),
							digit_pressed: z.string().nullish(),
						})
						.nullish(),
					justcall_ai: z
						.looseObject({
							call_moments: z.array(z.string()).nullish(),
							call_score: z.number().nullish(),
							call_score_parameters: z
								.looseObject({
									call_etiquette: z.number().nullish(),
									customer_sentiment_score: z.number().nullish(),
									de_escalation: z.number().nullish(),
									dead_air_time: z.number().nullish(),
									empathy: z.number().nullish(),
									filler_word: z.number().nullish(),
									greetings: z.number().nullish(),
									monologue_duration: z.number().nullish(),
									talk_listen_ratio: z.number().nullish(),
									words_per_minute: z.number().nullish(),
								})
								.nullish(),
							call_summary: z.string().nullish(),
							customer_sentiment: z.string().nullish(),
							manual_call_score: z.number().nullish(),
							tags: z.array(z.string()).nullish(),
						})
						.nullish(),
					justcall_line_name: z.string().nullish(),
					justcall_number: z.string().nullish(),
					queue: z
						.looseObject({
							entered_at_position: z.string().nullish(),
							exit_reason: z.string().nullish(),
						})
						.nullish(),
					queue_callback: z
						.looseObject({
							callback_attempted: z.string().nullish(),
							callback_attempted_time: z.string().nullish(),
							callback_reached: z.string().nullish(),
							callback_reached_duration: z.string().nullish(),
							callback_reached_time: z.string().nullish(),
							callback_requested: z.string().nullish(),
							callback_requested_time: z.string().nullish(),
							callback_status: z.string().nullish(),
							callback_wait_duration: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		{
			query: [
				'agent_id',
				'ai_agent_ids',
				'call_direction',
				'call_traits',
				'call_type',
				'contact_number',
				'disposition_codes',
				'fetch_ai_data',
				'fetch_queue_data',
				'from_datetime',
				'ivr_digit',
				'justcall_number',
				'last_call_id_fetched',
				'order',
				'page',
				'per_page',
				'sort',
				'to_datetime',
			],
		},
	),
	'calls.get': define(
		'GET',
		'/v2.1/calls/{id}',
		{
			fetch_ai_data: z.boolean().optional(),
			fetch_queue_data: z.boolean().optional(),
			id: z.union([z.string().min(1), z.int().positive()]),
		},
		z.looseObject({
			agent_active: z.string().nullish(),
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			call_date: z.string().nullish(),
			call_duration: z
				.looseObject({
					conversation_time: z.number().nullish(),
					friendly_duration: z.string().nullish(),
					handle_time: z.number().nullish(),
					hold_time: z.number().nullish(),
					queue_wait_time: z.number().nullish(),
					ring_time: z.number().nullish(),
					total_duration: z.number().nullish(),
					wrap_up_time: z.number().nullish(),
				})
				.nullish(),
			call_info: z
				.looseObject({
					call_traits: z.array(z.string()).nullish(),
					direction: z.string().nullish(),
					disposition: z.string().nullish(),
					missed_call_reason: z.string().nullish(),
					notes: z.string().nullish(),
					rating: z.string().nullish(),
					recording: z.string().nullish(),
					recording_child: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					voicemail_transcription: z.string().nullish(),
				})
				.nullish(),
			call_sid: z.string().nullish(),
			call_time: z.string().nullish(),
			call_user_date: z.string().nullish(),
			call_user_time: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			cost_incurred: z.number().nullish(),
			id: z.number().nullish(),
			ivr_info: z
				.looseObject({
					content: z.string().nullish(),
					digit_pressed: z.string().nullish(),
				})
				.nullish(),
			justcall_ai: z
				.looseObject({
					call_moments: z.array(z.string()).nullish(),
					call_score: z.number().nullish(),
					call_score_parameters: z
						.looseObject({
							call_etiquette: z.number().nullish(),
							customer_sentiment_score: z.number().nullish(),
							de_escalation: z.number().nullish(),
							dead_air_time: z.number().nullish(),
							empathy: z.number().nullish(),
							filler_word: z.number().nullish(),
							greetings: z.number().nullish(),
							monologue_duration: z.number().nullish(),
							talk_listen_ratio: z.number().nullish(),
							words_per_minute: z.number().nullish(),
						})
						.nullish(),
					call_summary: z.string().nullish(),
					customer_sentiment: z.string().nullish(),
					manual_call_score: z.number().nullish(),
					tags: z.array(z.string()).nullish(),
				})
				.nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			queue: z
				.looseObject({
					entered_at_position: z.string().nullish(),
					exit_reason: z.string().nullish(),
				})
				.nullish(),
			queue_callback: z
				.looseObject({
					callback_attempted: z.string().nullish(),
					callback_attempted_time: z.string().nullish(),
					callback_reached: z.string().nullish(),
					callback_reached_duration: z.string().nullish(),
					callback_reached_time: z.string().nullish(),
					callback_requested: z.string().nullish(),
					callback_requested_time: z.string().nullish(),
					callback_status: z.string().nullish(),
					callback_wait_duration: z.string().nullish(),
				})
				.nullish(),
		}),
		{ query: ['fetch_ai_data', 'fetch_queue_data'] },
	),
	'calls.update': define(
		'PUT',
		'/v2.1/calls/{id}',
		{
			id: z.string().min(1),
			body: z.strictObject({
				disposition_code: z.string().optional(),
				notes: z.string().optional(),
				rating: z.number().optional(),
			}),
		},
		z.looseObject({
			agent_active: z.string().nullish(),
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			call_date: z.string().nullish(),
			call_duration: z
				.looseObject({
					conversation_time: z.number().nullish(),
					friendly_duration: z.string().nullish(),
					handle_time: z.number().nullish(),
					hold_time: z.number().nullish(),
					queue_wait_time: z.number().nullish(),
					ring_time: z.number().nullish(),
					total_duration: z.number().nullish(),
					wrap_up_time: z.number().nullish(),
				})
				.nullish(),
			call_info: z
				.looseObject({
					call_traits: z.array(z.string()).nullish(),
					direction: z.string().nullish(),
					disposition: z.string().nullish(),
					missed_call_reason: z.string().nullish(),
					notes: z.string().nullish(),
					rating: z.string().nullish(),
					recording: z.string().nullish(),
					recording_child: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					voicemail_transcription: z.string().nullish(),
				})
				.nullish(),
			call_sid: z.string().nullish(),
			call_time: z.string().nullish(),
			call_user_date: z.string().nullish(),
			call_user_time: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			cost_incurred: z.number().nullish(),
			id: z.number().nullish(),
			ivr_info: z
				.looseObject({
					content: z.string().nullish(),
					digit_pressed: z.string().nullish(),
				})
				.nullish(),
			justcall_ai: z
				.looseObject({
					call_moments: z.array(z.string()).nullish(),
					call_score: z.number().nullish(),
					call_score_parameters: z
						.looseObject({
							call_etiquette: z.number().nullish(),
							customer_sentiment_score: z.number().nullish(),
							de_escalation: z.number().nullish(),
							dead_air_time: z.number().nullish(),
							empathy: z.number().nullish(),
							filler_word: z.number().nullish(),
							greetings: z.number().nullish(),
							monologue_duration: z.number().nullish(),
							talk_listen_ratio: z.number().nullish(),
							words_per_minute: z.number().nullish(),
						})
						.nullish(),
					call_summary: z.string().nullish(),
					customer_sentiment: z.string().nullish(),
					manual_call_score: z.number().nullish(),
					tags: z.array(z.string()).nullish(),
				})
				.nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			queue: z
				.looseObject({
					entered_at_position: z.string().nullish(),
					exit_reason: z.string().nullish(),
				})
				.nullish(),
			queue_callback: z
				.looseObject({
					callback_attempted: z.string().nullish(),
					callback_attempted_time: z.string().nullish(),
					callback_reached: z.string().nullish(),
					callback_reached_duration: z.string().nullish(),
					callback_reached_time: z.string().nullish(),
					callback_requested: z.string().nullish(),
					callback_requested_time: z.string().nullish(),
					callback_status: z.string().nullish(),
					callback_wait_duration: z.string().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'calls.getCallJourney': define(
		'GET',
		'/v2.1/calls/{id}/journey',
		{ id: z.string().min(1) },
		z.looseObject({
			call_sid: z.string().nullish(),
			id: z.number().nullish(),
			journeys: z
				.array(
					z.looseObject({
						payload: z.looseObject({}).nullish(),
						sequence: z.number().nullish(),
						stage: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'calls.getVoiceAgentData': define(
		'GET',
		'/v2.1/calls/{id}/voice-agent',
		{ id: z.string().min(1) },
		z.looseObject({
			action_count: z.number().nullish(),
			actions: z
				.array(
					z.looseObject({
						action_id: z.string().nullish(),
						executed_at: z.string().nullish(),
						name: z.string().nullish(),
						output: z.record(z.string(), z.json()).nullish(),
						state: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			ai_agent_id: z.string().nullish(),
			ai_agent_name: z.string().nullish(),
			call_answered_by: z.string().nullish(),
			call_direction: z.string().nullish(),
			call_sid: z.string().nullish(),
			dtmf_input: z
				.array(
					z.looseObject({
						executed_at: z.string().nullish(),
						user_input: z.string().nullish(),
					}),
				)
				.nullish(),
			dynamic_variables: z
				.looseObject({
					before_call: z
						.array(
							z.looseObject({
								name: z.unknown().nullish(),
								type: z.unknown().nullish(),
								value: z.unknown().nullish(),
							}),
						)
						.nullish(),
					during_call: z
						.array(
							z.looseObject({
								name: z.unknown().nullish(),
								type: z.unknown().nullish(),
								value: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			id: z.string().nullish(),
			voicemail_dropped: z.boolean().nullish(),
		}),
		{},
	),
	'contacts.list': define(
		'GET',
		'/v2.1/contacts',
		{
			across_team: z.boolean().optional(),
			agent_ids: z.array(z.number()).optional(),
			contact_number: z.string().optional(),
			first_name: z.string().optional(),
			last_contact_id_fetched: z.number().optional(),
			last_name: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			status: z.array(z.enum(['blacklist', 'dnd', 'dnm'])).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						address: z.string().nullish(),
						agent_id: z.number().nullish(),
						company: z.string().nullish(),
						contact_number: z.string().nullish(),
						created_at: z.string().nullish(),
						email: z.string().nullish(),
						extension: z.number().nullish(),
						first_name: z.string().nullish(),
						id: z.number().nullish(),
						last_name: z.string().nullish(),
						last_updated_at: z.string().nullish(),
						name: z.string().nullish(),
						notes: z
							.array(
								z.looseObject({
									added_at: z.unknown().nullish(),
									description: z.unknown().nullish(),
									id: z.unknown().nullish(),
									last_updated_at: z.unknown().nullish(),
								}),
							)
							.nullish(),
						other_numbers: z
							.array(
								z.looseObject({
									contact_relation_id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									number: z.unknown().nullish(),
								}),
							)
							.nullish(),
						parent_contact_id: z.number().nullish(),
						status: z
							.looseObject({
								blacklist: z.unknown().nullish(),
								dnd: z.unknown().nullish(),
								dnm: z.unknown().nullish(),
							})
							.nullish(),
						status_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{
			query: [
				'across_team',
				'agent_ids',
				'contact_number',
				'first_name',
				'last_contact_id_fetched',
				'last_name',
				'order',
				'page',
				'per_page',
				'status',
			],
		},
	),
	'contacts.create': define(
		'POST',
		'/v2.1/contacts',
		{
			body: z.strictObject({
				across_team: z.union([z.literal(true), z.literal(false)]).optional(),
				address: z.string().optional(),
				agent_id: z.number().optional(),
				agent_ids: z.array(z.string()).optional(),
				company: z.string().optional(),
				contact_number: z.string(),
				email: z.string().optional(),
				extension: z.number().optional(),
				first_name: z.string(),
				last_name: z.string().optional(),
				notes: z.string().optional(),
				other_numbers: z
					.array(
						z.strictObject({
							label: z.string().optional(),
							number: z.string().optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						address: z.string().nullish(),
						agent_id: z.number().nullish(),
						company: z.string().nullish(),
						contact_number: z.string().nullish(),
						created_at: z.string().nullish(),
						email: z.string().nullish(),
						extension: z.number().nullish(),
						first_name: z.string().nullish(),
						id: z.number().nullish(),
						last_name: z.string().nullish(),
						last_updated_at: z.string().nullish(),
						name: z.string().nullish(),
						notes: z
							.array(
								z.looseObject({
									added_at: z.unknown().nullish(),
									description: z.unknown().nullish(),
									id: z.unknown().nullish(),
									last_updated_at: z.unknown().nullish(),
								}),
							)
							.nullish(),
						other_numbers: z
							.array(
								z.looseObject({
									contact_relation_id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									number: z.unknown().nullish(),
								}),
							)
							.nullish(),
						parent_contact_id: z.number().nullish(),
						status: z
							.looseObject({
								blacklist: z.unknown().nullish(),
								dnd: z.unknown().nullish(),
								dnm: z.unknown().nullish(),
							})
							.nullish(),
						status_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'contacts.update': define(
		'PUT',
		'/v2.1/contacts',
		{
			body: z.strictObject({
				across_team: z.boolean().optional(),
				address: z.string().optional(),
				company: z.string().optional(),
				contact_number: z.string().optional(),
				email: z.string().optional(),
				extension: z.number().optional(),
				first_name: z.string().optional(),
				id: z.number().optional(),
				last_name: z.string().optional(),
				notes: z
					.array(z.strictObject({ note: z.string().optional() }))
					.optional(),
				other_numbers: z
					.array(
						z.strictObject({
							label: z.string().optional(),
							number: z.string().optional(),
						}),
					)
					.optional(),
			}),
		},
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						address: z.string().nullish(),
						agent_id: z.number().nullish(),
						company: z.string().nullish(),
						contact_number: z.string().nullish(),
						created_at: z.string().nullish(),
						email: z.string().nullish(),
						extension: z.number().nullish(),
						first_name: z.string().nullish(),
						id: z.number().nullish(),
						last_name: z.string().nullish(),
						last_updated_at: z.string().nullish(),
						name: z.string().nullish(),
						notes: z
							.array(
								z.looseObject({
									added_at: z.unknown().nullish(),
									description: z.unknown().nullish(),
									id: z.unknown().nullish(),
									last_updated_at: z.unknown().nullish(),
								}),
							)
							.nullish(),
						other_numbers: z
							.array(
								z.looseObject({
									contact_relation_id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									number: z.unknown().nullish(),
								}),
							)
							.nullish(),
						parent_contact_id: z.number().nullish(),
						status: z
							.looseObject({
								blacklist: z.unknown().nullish(),
								dnd: z.unknown().nullish(),
								dnm: z.unknown().nullish(),
							})
							.nullish(),
						status_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'contacts.delete': define(
		'DELETE',
		'/v2.1/contacts',
		{
			across_team: z.union([z.literal(true), z.literal(false)]).optional(),
			contact_number: z.string().optional(),
			id: z.number().optional(),
		},
		z.looseObject({ status: z.string().nullish() }),
		{ query: ['across_team', 'contact_number', 'id'] },
	),
	'contacts.get': define(
		'GET',
		'/v2.1/contacts/{id}',
		{ id: z.number() },
		z.looseObject({
			data: z
				.looseObject({
					address: z.string().nullish(),
					agent_id: z.number().nullish(),
					company: z.string().nullish(),
					contact_number: z.string().nullish(),
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					extension: z.number().nullish(),
					first_name: z.string().nullish(),
					id: z.number().nullish(),
					last_name: z.string().nullish(),
					last_updated_at: z.string().nullish(),
					name: z.string().nullish(),
					notes: z
						.array(
							z.looseObject({
								added_at: z.unknown().nullish(),
								description: z.unknown().nullish(),
								id: z.unknown().nullish(),
								last_updated_at: z.unknown().nullish(),
							}),
						)
						.nullish(),
					other_numbers: z
						.array(
							z.looseObject({
								contact_relation_id: z.unknown().nullish(),
								label: z.unknown().nullish(),
								number: z.unknown().nullish(),
							}),
						)
						.nullish(),
					parent_contact_id: z.number().nullish(),
					status: z
						.looseObject({
							blacklist: z.unknown().nullish(),
							dnd: z.unknown().nullish(),
							dnm: z.unknown().nullish(),
						})
						.nullish(),
					status_updated_at: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'contacts.updateContactStatus': define(
		'PUT',
		'/v2.1/contacts/status',
		{
			body: z.strictObject({
				across_team: z.boolean().optional(),
				add_to: z.array(z.enum(['blacklist', 'dnd', 'dnm'])).optional(),
				contact_number: z.string().optional(),
				id: z.number().optional(),
				remove_from: z.array(z.enum(['blacklist', 'dnd', 'dnm'])).optional(),
			}),
		},
		z.looseObject({
			address: z.string().nullish(),
			agent_id: z.number().nullish(),
			company: z.string().nullish(),
			contact_number: z.string().nullish(),
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			extension: z.number().nullish(),
			first_name: z.string().nullish(),
			id: z.number().nullish(),
			last_name: z.string().nullish(),
			last_updated_at: z.string().nullish(),
			name: z.string().nullish(),
			notes: z
				.array(
					z.looseObject({
						added_at: z.string().nullish(),
						description: z.string().nullish(),
						id: z.number().nullish(),
						last_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			other_numbers: z
				.array(
					z.looseObject({
						contact_relation_id: z.number().nullish(),
						label: z.string().nullish(),
						number: z.string().nullish(),
					}),
				)
				.nullish(),
			parent_contact_id: z.number().nullish(),
			status: z
				.looseObject({
					blacklist: z.boolean().nullish(),
					dnd: z.boolean().nullish(),
					dnm: z.boolean().nullish(),
				})
				.nullish(),
			status_updated_at: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'contacts.bulkAddContactsToBlacklist': define(
		'POST',
		'/v2.1/contacts/bulk-add/blacklist',
		{
			body: z.strictObject({
				across_team: z.boolean().optional(),
				add_to: z.array(z.enum(['blacklist', 'dnd', 'dnm'])),
				contact_numbers: z.array(z.string()),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					added: z
						.looseObject({
							agent_ids: z.array(z.unknown()).nullish(),
							numbers: z.array(z.unknown()).nullish(),
						})
						.nullish(),
					failed: z
						.looseObject({
							agent_ids: z.array(z.unknown()).nullish(),
							numbers: z.array(z.unknown()).nullish(),
						})
						.nullish(),
					skipped: z
						.looseObject({
							agent_ids: z.array(z.unknown()).nullish(),
							numbers: z.array(z.unknown()).nullish(),
						})
						.nullish(),
					updated: z
						.looseObject({
							agent_ids: z.array(z.unknown()).nullish(),
							numbers: z.array(z.unknown()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'contacts.listBlacklistContacts': define(
		'GET',
		'/v2.1/contacts/blacklist',
		{
			across_team: z.boolean().optional(),
			agent_ids: z.array(z.string()).optional(),
			contact_number: z.string().optional(),
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			status: z.array(z.enum(['blacklist', 'dnd', 'dnm'])).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						address: z.string().nullish(),
						agent_id: z.number().nullish(),
						company: z.string().nullish(),
						contact_number: z.string().nullish(),
						created_at: z.string().nullish(),
						email: z.string().nullish(),
						extension: z.number().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						last_updated_at: z.string().nullish(),
						name: z.string().nullish(),
						notes: z
							.array(
								z.looseObject({
									added_at: z.unknown().nullish(),
									description: z.unknown().nullish(),
									id: z.unknown().nullish(),
									last_updated_at: z.unknown().nullish(),
								}),
							)
							.nullish(),
						other_numbers: z
							.array(
								z.looseObject({
									contact_relation_id: z.unknown().nullish(),
									label: z.unknown().nullish(),
									number: z.unknown().nullish(),
								}),
							)
							.nullish(),
						parent_contact_id: z.number().nullish(),
						ref_id: z.string().nullish(),
						status: z
							.looseObject({
								blacklist: z.unknown().nullish(),
								dnd: z.unknown().nullish(),
								dnm: z.unknown().nullish(),
							})
							.nullish(),
						status_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{
			query: [
				'across_team',
				'agent_ids',
				'contact_number',
				'first_name',
				'last_name',
				'order',
				'page',
				'per_page',
				'status',
			],
		},
	),
	'phoneNumbers.listAllPhoneNumbers': define(
		'GET',
		'/v2.1/phone-numbers',
		{
			availability_setting: z
				.enum(['Always Open', 'Always Closed', 'Custom Hours'])
				.optional(),
			capabilities: z.enum(['call', 'sms', 'mms']).optional(),
			justcall_line_name: z.string().optional(),
			number_owner_id: z.number().optional(),
			number_type: z.enum(['local', 'mobile', 'toll_free']).optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			shared_agent_id: z.number().optional(),
			shared_group_id: z.number().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						availability_setting: z.string().nullish(),
						business_registration: z.string().nullish(),
						capabilities: z
							.looseObject({
								call: z.unknown().nullish(),
								mms: z.unknown().nullish(),
								sms: z.unknown().nullish(),
							})
							.nullish(),
						current_status: z.string().nullish(),
						friendly_number: z.string().nullish(),
						id: z.number().nullish(),
						justcall_line_name: z.string().nullish(),
						justcall_number: z.string().nullish(),
						number_owner: z
							.looseObject({
								email: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							})
							.nullish(),
						number_type: z.string().nullish(),
						shared_with: z
							.looseObject({
								team_members: z.unknown().nullish(),
								user_groups: z.unknown().nullish(),
							})
							.nullish(),
						sms_compliance: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'availability_setting',
				'capabilities',
				'justcall_line_name',
				'number_owner_id',
				'number_type',
				'order',
				'page',
				'per_page',
				'shared_agent_id',
				'shared_group_id',
			],
		},
	),
	'phoneNumbers.getAPhoneNumber': define(
		'GET',
		'/v2.1/phone-numbers/{id}',
		{ id: z.int() },
		z.looseObject({
			availability_setting: z.string().nullish(),
			business_registration: z.string().nullish(),
			capabilities: z
				.looseObject({
					call: z.string().nullish(),
					mms: z.string().nullish(),
					sms: z.string().nullish(),
				})
				.nullish(),
			current_status: z.string().nullish(),
			friendly_number: z.string().nullish(),
			id: z.number().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			number_owner: z
				.looseObject({
					email: z.string().nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			number_type: z.string().nullish(),
			shared_with: z
				.looseObject({
					team_members: z
						.array(
							z.looseObject({
								email: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					user_groups: z
						.array(
							z.looseObject({
								extension: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			sms_compliance: z.string().nullish(),
		}),
		{},
	),
	'phoneNumbers.detectIncomingNumber': define(
		'POST',
		'/v2.1/phone-numbers/detect',
		{ body: z.strictObject({ phone_number: z.string() }) },
		z.looseObject({
			data: z
				.looseObject({
					operator: z.string().nullish(),
					phone_number: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'rcs.list': define(
		'GET',
		'/v2.1/rcs/messages',
		{
			contact_number: z.string().optional(),
			delivery_status: z
				.enum([
					'read',
					'delivered',
					'sent',
					'received',
					'failed',
					'undelivered',
				])
				.optional(),
			fetch_template_data: z.boolean().optional(),
			from_datetime: z.string().optional(),
			last_message_id_fetched: z.number().optional(),
			message_direction: z.enum(['incoming', 'outgoing']).optional(),
			order: z.enum(['asc', 'desc', 'natural']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			rcs_phone_id: z.number(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						agent_email: z.string().nullish(),
						agent_id: z.number().nullish(),
						agent_name: z.string().nullish(),
						contact_email: z.string().nullish(),
						contact_name: z.string().nullish(),
						contact_number: z.string().nullish(),
						delivery_date: z.string().nullish(),
						delivery_status: z.string().nullish(),
						delivery_time: z.string().nullish(),
						direction: z.string().nullish(),
						failure_reason: z.string().nullish(),
						id: z.number().nullish(),
						justcall_line_name: z.string().nullish(),
						justcall_number: z.string().nullish(),
						message_date: z.string().nullish(),
						message_info: z
							.looseObject({
								body: z.unknown().nullish(),
								is_mms: z.unknown().nullish(),
								is_template: z.unknown().nullish(),
								mms: z.unknown().nullish(),
								template: z.unknown().nullish(),
							})
							.nullish(),
						message_origin: z.string().nullish(),
						message_time: z.string().nullish(),
						message_user_date: z.string().nullish(),
						message_user_time: z.string().nullish(),
						reaction_inbound: z.string().nullish(),
						reaction_inbound_time: z.string().nullish(),
						reaction_outbound: z.string().nullish(),
						reaction_outbound_time: z.string().nullish(),
						read_date: z.string().nullish(),
						read_time: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'contact_number',
				'delivery_status',
				'fetch_template_data',
				'from_datetime',
				'last_message_id_fetched',
				'message_direction',
				'order',
				'page',
				'per_page',
				'rcs_phone_id',
				'to_datetime',
			],
		},
	),
	'rcs.get': define(
		'GET',
		'/v2.1/rcs/messages/{id}',
		{ fetch_template_data: z.boolean().optional(), id: z.number() },
		z.looseObject({
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			delivery_status: z.string().nullish(),
			direction: z.string().nullish(),
			id: z.number().nullish(),
			justcall_number: z.string().nullish(),
			message_date: z.string().nullish(),
			message_info: z
				.looseObject({
					body: z.string().nullish(),
					content_type: z.string().nullish(),
					fallback: z
						.looseObject({
							enabled: z.boolean().nullish(),
							fallback_message_id: z.number().nullish(),
							sent: z.boolean().nullish(),
							text: z.string().nullish(),
						})
						.nullish(),
					is_mms: z.string().nullish(),
					is_template: z.string().nullish(),
					mms: z
						.looseObject({
							content_type: z.string().nullish(),
							media_url: z.string().nullish(),
						})
						.nullish(),
					rcs_content: z.looseObject({}).nullish(),
					template: z
						.looseObject({
							actions: z
								.array(
									z.looseObject({
										action_text: z.unknown().nullish(),
										action_type: z.unknown().nullish(),
										action_value: z.unknown().nullish(),
									}),
								)
								.nullish(),
							actions_count: z.number().nullish(),
							category: z.string().nullish(),
							footer: z.string().nullish(),
							header_type: z.string().nullish(),
							header_value: z.string().nullish(),
							id: z.number().nullish(),
							language: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			message_time: z.string().nullish(),
			message_user_date: z.string().nullish(),
			message_user_time: z.string().nullish(),
			rcs_phone_id: z.number().nullish(),
		}),
		{ query: ['fetch_template_data'] },
	),
	'rcs.sendMessage': define(
		'POST',
		'/v2.1/rcs/messages/send',
		{
			body: z.strictObject({
				body: z.string().optional(),
				contact_number: z.string(),
				media_url: z.string().optional(),
				rcs_phone_id: z.number(),
				template_id: z.number().optional(),
			}),
		},
		z.looseObject({
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			delivery_status: z.string().nullish(),
			direction: z.string().nullish(),
			id: z.number().nullish(),
			justcall_number: z.string().nullish(),
			message_date: z.string().nullish(),
			message_info: z
				.looseObject({
					body: z.string().nullish(),
					content_type: z.string().nullish(),
					fallback: z
						.looseObject({
							enabled: z.boolean().nullish(),
							fallback_message_id: z.number().nullish(),
							sent: z.boolean().nullish(),
							text: z.string().nullish(),
						})
						.nullish(),
					is_mms: z.string().nullish(),
					is_template: z.string().nullish(),
					mms: z
						.looseObject({
							content_type: z.string().nullish(),
							media_url: z.string().nullish(),
						})
						.nullish(),
					rcs_content: z.looseObject({}).nullish(),
					template: z
						.looseObject({
							actions: z
								.array(
									z.looseObject({
										action_text: z.unknown().nullish(),
										action_type: z.unknown().nullish(),
										action_value: z.unknown().nullish(),
									}),
								)
								.nullish(),
							actions_count: z.number().nullish(),
							category: z.string().nullish(),
							footer: z.string().nullish(),
							header_type: z.string().nullish(),
							header_value: z.string().nullish(),
							id: z.number().nullish(),
							language: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			message_time: z.string().nullish(),
			message_user_date: z.string().nullish(),
			message_user_time: z.string().nullish(),
			rcs_phone_id: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'rcsTemplates.listAllTemplates': define(
		'GET',
		'/v2.1/rcs/messages/templates',
		{
			content_type: z.enum(['text', 'media', 'card', 'carousel']).optional(),
			order: z.enum(['asc', 'desc', 'natural']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						actions: z
							.array(
								z.looseObject({
									action_text: z.unknown().nullish(),
									action_type: z.unknown().nullish(),
									action_value: z.unknown().nullish(),
								}),
							)
							.nullish(),
						actions_count: z.number().nullish(),
						body: z.string().nullish(),
						category: z.string().nullish(),
						footer: z.string().nullish(),
						header_type: z.string().nullish(),
						header_value: z.string().nullish(),
						id: z.number().nullish(),
						language: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['content_type', 'order', 'page', 'per_page'] },
	),
	'rcsTemplates.createACardTemplate': define(
		'POST',
		'/v2.1/rcs/messages/templates/card',
		{
			body: z.strictObject({
				actions: z
					.array(
						z.strictObject({
							title: z.string(),
							type: z.enum(['URL', 'PHONE_NUMBER', 'QUICK_REPLY']),
							value: z.string(),
						}),
					)
					.max(4)
					.optional(),
				body: z.string().optional(),
				category: z.string().optional(),
				fallback_enabled: z.boolean().optional(),
				fallback_media: z
					.array(z.strictObject({ mime: z.string(), url: z.string() }))
					.optional(),
				fallback_text: z.string().optional(),
				language: z.string().optional(),
				media_url: z.string().optional(),
				name: z.string(),
				title: z.string().optional(),
				variables: z.record(z.string(), z.string()).optional(),
			}),
		},
		z.looseObject({
			content_type: z.string().nullish(),
			id: z.number().nullish(),
			status: z.string().nullish(),
			template_sid: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'rcsTemplates.createACarouselTemplate': define(
		'POST',
		'/v2.1/rcs/messages/templates/carousel',
		{
			body: z.strictObject({
				body: z.string().optional(),
				cards: z
					.array(
						z.strictObject({
							actions: z
								.array(
									z.strictObject({
										title: z.string(),
										type: z.enum(['URL', 'PHONE_NUMBER', 'QUICK_REPLY']),
										value: z.string(),
									}),
								)
								.max(4)
								.optional(),
							body: z.string().optional(),
							media_url: z.string().optional(),
							title: z.string().optional(),
						}),
					)
					.min(1)
					.max(10),
				category: z.string().optional(),
				fallback_enabled: z.boolean().optional(),
				fallback_media: z
					.array(z.strictObject({ mime: z.string(), url: z.string() }))
					.optional(),
				fallback_text: z.string().optional(),
				language: z.string().optional(),
				name: z.string(),
				variables: z.record(z.string(), z.string()).optional(),
			}),
		},
		z.looseObject({
			content_type: z.string().nullish(),
			id: z.number().nullish(),
			status: z.string().nullish(),
			template_sid: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'rcsTemplates.createAMediaTemplate': define(
		'POST',
		'/v2.1/rcs/messages/templates/media',
		{
			body: z.strictObject({
				body: z.string().optional(),
				category: z.string().optional(),
				fallback_enabled: z.boolean().optional(),
				fallback_media: z
					.array(z.strictObject({ mime: z.string(), url: z.string() }))
					.optional(),
				fallback_text: z.string().optional(),
				language: z.string().optional(),
				media_url: z.string(),
				name: z.string(),
				variables: z.record(z.string(), z.string()).optional(),
			}),
		},
		z.looseObject({
			content_type: z.string().nullish(),
			id: z.number().nullish(),
			status: z.string().nullish(),
			template_sid: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'rcsTemplates.createATextTemplate': define(
		'POST',
		'/v2.1/rcs/messages/templates/text',
		{
			body: z.strictObject({
				body: z.string(),
				category: z.string().optional(),
				fallback_enabled: z.boolean().optional(),
				fallback_media: z
					.array(z.strictObject({ mime: z.string(), url: z.string() }))
					.optional(),
				fallback_text: z.string().optional(),
				language: z.string().optional(),
				name: z.string(),
				variables: z.record(z.string(), z.string()).optional(),
			}),
		},
		z.looseObject({
			content_type: z.string().nullish(),
			id: z.number().nullish(),
			status: z.string().nullish(),
			template_sid: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'rcs.listRCSSenders': define(
		'GET',
		'/v2.1/rcs/phones',
		{ status: z.enum(['pending', 'active', 'disabled']).optional() },
		z.looseObject({
			count: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						brand_name: z.string().nullish(),
						id: z.number().nullish(),
						justcall_number: z.string().nullish(),
						logo: z.string().nullish(),
						status: z.string().nullish(),
						tag_line: z.string().nullish(),
					}),
				)
				.nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['status'] },
	),
	'specialDates.listAllSpecialDates': define(
		'GET',
		'/v2.1/special_dates',
		{
			page: z.number().optional(),
			per_page: z.number().optional(),
			search: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						created_by: z
							.looseObject({
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
							})
							.nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						time_slots: z
							.array(
								z.looseObject({
									from: z.unknown().nullish(),
									to: z.unknown().nullish(),
								}),
							)
							.nullish(),
						timezone: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ query: ['page', 'per_page', 'search'] },
	),
	'specialDates.createASpecialDate': define(
		'POST',
		'/v2.1/special_dates',
		{
			body: z.strictObject({
				name: z.string(),
				time_slots: z.array(
					z.strictObject({ from: z.string(), to: z.string() }),
				),
				timezone: z.string(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					created_by: z
						.looseObject({
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						})
						.nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					time_slots: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'specialDates.deleteASpecialDate': define(
		'DELETE',
		'/v2.1/special_dates/{id}',
		{ id: z.number() },
		z.looseObject({ status: z.string().nullish() }),
		{},
	),
	'specialDates.getASpecialDate': define(
		'GET',
		'/v2.1/special_dates/{id}',
		{ id: z.number() },
		z.looseObject({
			data: z
				.looseObject({
					created_by: z
						.looseObject({
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						})
						.nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					time_slots: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'specialDates.updateASpecialDate': define(
		'PUT',
		'/v2.1/special_dates/{id}',
		{
			id: z.number(),
			body: z.strictObject({
				name: z.string().optional(),
				time_slots: z
					.array(z.strictObject({ from: z.string(), to: z.string() }))
					.optional(),
				timezone: z.string().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					created_by: z
						.looseObject({
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
						})
						.nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					time_slots: z
						.array(
							z.looseObject({
								from: z.string().nullish(),
								to: z.string().nullish(),
							}),
						)
						.nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'callAnalytics.accountAnalytics': define(
		'GET',
		'/v2.1/calls/analytics/account',
		{ from_date: z.string(), to_date: z.string() },
		z.looseObject({
			metadata: z
				.looseObject({
					from_date: z.string().nullish(),
					to_date: z.string().nullish(),
				})
				.nullish(),
			summary: z
				.looseObject({
					avg_call_duration: z.number().nullish(),
					avg_handle_time: z.number().nullish(),
					avg_hold_time: z.number().nullish(),
					avg_post_call_survey_rating: z.number().nullish(),
					avg_queue_time: z.number().nullish(),
					avg_ring_time: z.number().nullish(),
					avg_talk_time: z.number().nullish(),
					avg_wrap_up_time: z.number().nullish(),
					incoming_answer_rate: z.number().nullish(),
					incoming_answered_calls: z.number().nullish(),
					incoming_calls: z.number().nullish(),
					incoming_missed_calls: z.number().nullish(),
					missed_abandoned_before_ringing: z.number().nullish(),
					missed_after_office_hours: z.number().nullish(),
					missed_during_agent_hours: z.number().nullish(),
					outgoing_calls: z.number().nullish(),
					outgoing_connect_rate: z.number().nullish(),
					outgoing_connected_calls: z.number().nullish(),
					outgoing_not_connected_calls: z.number().nullish(),
					sla_rate_30sec: z.number().nullish(),
					total_calls: z.number().nullish(),
					unique_incoming_calls: z.number().nullish(),
					unique_outgoing_calls: z.number().nullish(),
					voicemails_received: z.number().nullish(),
				})
				.nullish(),
		}),
		{ query: ['from_date', 'to_date'] },
	),
	'callAnalytics.agentAnalytics': define(
		'GET',
		'/v2.1/calls/analytics/agent',
		{
			agent_id: z.number().optional(),
			from_date: z.string(),
			to_date: z.string(),
		},
		z.looseObject({
			metadata: z
				.looseObject({
					from_date: z.string().nullish(),
					to_date: z.string().nullish(),
				})
				.nullish(),
			records: z
				.array(
					z.looseObject({
						agent_email: z.string().nullish(),
						agent_id: z.number().nullish(),
						agent_name: z.string().nullish(),
						summary: z
							.looseObject({
								avg_call_duration: z.unknown().nullish(),
								avg_handle_time: z.unknown().nullish(),
								avg_hold_time: z.unknown().nullish(),
								avg_post_call_survey_rating: z.unknown().nullish(),
								avg_queue_time: z.unknown().nullish(),
								avg_ring_time: z.unknown().nullish(),
								avg_talk_time: z.unknown().nullish(),
								avg_wrap_up_time: z.unknown().nullish(),
								incoming_answer_rate: z.unknown().nullish(),
								incoming_answered_calls: z.unknown().nullish(),
								incoming_calls: z.unknown().nullish(),
								incoming_missed_calls: z.unknown().nullish(),
								missed_during_agent_hours: z.unknown().nullish(),
								outgoing_calls: z.unknown().nullish(),
								outgoing_connect_rate: z.unknown().nullish(),
								outgoing_connected_calls: z.unknown().nullish(),
								outgoing_not_connected_calls: z.unknown().nullish(),
								sla_rate_30sec: z.unknown().nullish(),
								total_calls: z.unknown().nullish(),
								unique_incoming_calls: z.unknown().nullish(),
								unique_outgoing_calls: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['agent_id', 'from_date', 'to_date'] },
	),
	'callAnalytics.numberAnalytics': define(
		'GET',
		'/v2.1/calls/analytics/number',
		{
			from_date: z.string(),
			justcall_number: z.string().optional(),
			to_date: z.string(),
		},
		z.looseObject({
			metadata: z
				.looseObject({
					from_date: z.string().nullish(),
					to_date: z.string().nullish(),
				})
				.nullish(),
			records: z
				.array(
					z.looseObject({
						justcall_number: z.string().nullish(),
						summary: z
							.looseObject({
								avg_call_duration: z.unknown().nullish(),
								avg_handle_time: z.unknown().nullish(),
								avg_hold_time: z.unknown().nullish(),
								avg_post_call_survey_rating: z.unknown().nullish(),
								avg_queue_time: z.unknown().nullish(),
								avg_ring_time: z.unknown().nullish(),
								avg_talk_time: z.unknown().nullish(),
								avg_wrap_up_time: z.unknown().nullish(),
								incoming_answer_rate: z.unknown().nullish(),
								incoming_answered_calls: z.unknown().nullish(),
								incoming_calls: z.unknown().nullish(),
								incoming_missed_calls: z.unknown().nullish(),
								missed_abandoned_before_ringing: z.unknown().nullish(),
								missed_after_office_hours: z.unknown().nullish(),
								missed_during_agent_hours: z.unknown().nullish(),
								outgoing_calls: z.unknown().nullish(),
								outgoing_connect_rate: z.unknown().nullish(),
								outgoing_connected_calls: z.unknown().nullish(),
								outgoing_not_connected_calls: z.unknown().nullish(),
								sla_rate_30sec: z.unknown().nullish(),
								total_calls: z.unknown().nullish(),
								unique_incoming_calls: z.unknown().nullish(),
								unique_outgoing_calls: z.unknown().nullish(),
								voicemails_received: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
		{ query: ['from_date', 'justcall_number', 'to_date'] },
	),
	'sms.list': define(
		'GET',
		'/v2.1/texts',
		{
			contact_number: z.string().optional(),
			from_datetime: z.string().optional(),
			justcall_number: z.string().optional(),
			last_sms_id_fetched: z.number().optional(),
			order: z.string().optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			sms_content: z.string().optional(),
			sms_direction: z.enum(['incoming', 'outgoing']).optional(),
			sort: z.enum(['id', 'datetime']).optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						agent_email: z.string().nullish(),
						agent_id: z.number().nullish(),
						agent_name: z.string().nullish(),
						contact_email: z.string().nullish(),
						contact_name: z.string().nullish(),
						contact_number: z.string().nullish(),
						cost_incurred: z.number().nullish(),
						delivery_status: z.string().nullish(),
						direction: z.string().nullish(),
						id: z.number().nullish(),
						is_deleted: z.boolean().nullish(),
						justcall_line_name: z.string().nullish(),
						justcall_number: z.string().nullish(),
						medium: z.string().nullish(),
						sms_date: z.string().nullish(),
						sms_info: z
							.looseObject({
								body: z.string().nullish(),
								is_mms: z.string().nullish(),
								mms: z.array(z.unknown()).nullish(),
							})
							.nullish(),
						sms_time: z.string().nullish(),
						sms_user_date: z.string().nullish(),
						sms_user_time: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
			status_code: z.number().nullish(),
			total_texts: z.number().nullish(),
		}),
		{
			query: [
				'contact_number',
				'from_datetime',
				'justcall_number',
				'last_sms_id_fetched',
				'order',
				'page',
				'per_page',
				'sms_content',
				'sms_direction',
				'sort',
				'to_datetime',
			],
		},
	),
	'sms.get': define(
		'GET',
		'/v2.1/texts/{id}',
		{ id: z.number() },
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			cost_incurred: z.number().nullish(),
			delivery_status: z.string().nullish(),
			direction: z.string().nullish(),
			id: z.number().nullish(),
			is_deleted: z.boolean().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			medium: z.string().nullish(),
			sms_date: z.string().nullish(),
			sms_info: z
				.looseObject({
					body: z.string().nullish(),
					is_mms: z.string().nullish(),
					mms: z
						.array(
							z.looseObject({
								content_type: z.string().nullish(),
								media_url: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			sms_time: z.string().nullish(),
			sms_user_date: z.string().nullish(),
			sms_user_time: z.string().nullish(),
		}),
		{},
	),
	'sms.checkReply': define(
		'POST',
		'/v2.1/texts/checkreply',
		{
			body: z.strictObject({
				contact_number: z.string(),
				justcall_number: z.string().optional(),
			}),
		},
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			cost_incurred: z.number().nullish(),
			delivery_status: z.string().nullish(),
			direction: z.string().nullish(),
			id: z.number().nullish(),
			is_deleted: z.boolean().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			medium: z.string().nullish(),
			sms_date: z.string().nullish(),
			sms_info: z
				.looseObject({
					body: z.string().nullish(),
					is_mms: z.string().nullish(),
					mms: z
						.array(
							z.looseObject({
								content_type: z.string().nullish(),
								media_url: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			sms_time: z.string().nullish(),
			sms_user_date: z.string().nullish(),
			sms_user_time: z.string().nullish(),
		}),
		{ body: 'body', readOnly: true },
	),
	'sms.send': define(
		'POST',
		'/v2.1/texts/new',
		{
			body: z.strictObject({
				body: z.string(),
				contact_number: z.string(),
				justcall_number: z.string(),
				media_url: z.string().optional(),
				restrict_once: z.enum(['Yes', 'No']).optional(),
				schedule_at: z.string().optional(),
			}),
		},
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			cost_incurred: z.number().nullish(),
			delivery_status: z.string().nullish(),
			direction: z.string().nullish(),
			id: z.number().nullish(),
			is_deleted: z.boolean().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			medium: z.string().nullish(),
			sms_date: z.string().nullish(),
			sms_info: z
				.looseObject({
					body: z.string().nullish(),
					is_mms: z.string().nullish(),
					mms: z
						.array(
							z.looseObject({
								content_type: z.string().nullish(),
								media_url: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			sms_time: z.string().nullish(),
			sms_user_date: z.string().nullish(),
			sms_user_time: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'smsTags.listAllTags': define(
		'GET',
		'/v2.1/texts/tags',
		{
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						color_code: z.string().nullish(),
						created_at: z.string().nullish(),
						created_by: z
							.looseObject({
								agent_email: z.unknown().nullish(),
								agent_id: z.unknown().nullish(),
								agent_name: z.unknown().nullish(),
							})
							.nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['order', 'page', 'per_page'] },
	),
	'smsTags.createATag': define(
		'POST',
		'/v2.1/texts/tags',
		{
			body: z.strictObject({
				agent_id: z.number().optional(),
				color_code: z.string(),
				name: z.string(),
			}),
		},
		z.looseObject({
			color_code: z.string().nullish(),
			created_at: z.string().nullish(),
			created_by: z
				.looseObject({
					agent_email: z.string().nullish(),
					agent_id: z.number().nullish(),
					agent_name: z.string().nullish(),
				})
				.nullish(),
			id: z.number().nullish(),
			name: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'smsTags.getATag': define(
		'GET',
		'/v2.1/texts/tags/{id}',
		{ id: z.number() },
		z.looseObject({
			color_code: z.string().nullish(),
			created_at: z.string().nullish(),
			created_by: z
				.looseObject({
					agent_email: z.string().nullish(),
					agent_id: z.number().nullish(),
					agent_name: z.string().nullish(),
				})
				.nullish(),
			id: z.number().nullish(),
			name: z.string().nullish(),
		}),
		{},
	),
	'smsTags.deleteATag': define(
		'DELETE',
		'/v2.1/texts/tags/{id}',
		{ id: z.number() },
		z.looseObject({
			message: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'smsThreads.listAllThreads': define(
		'GET',
		'/v2.1/texts/threads',
		{
			contact_number: z.string().optional(),
			from_datetime: z.string().optional(),
			keyword: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().max(100).optional(),
			phone_id: z.number(),
			tag_id: z.number().optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						latest_text: z
							.looseObject({
								agent_email: z.unknown().nullish(),
								agent_id: z.unknown().nullish(),
								agent_name: z.unknown().nullish(),
								contact_email: z.unknown().nullish(),
								contact_id: z.unknown().nullish(),
								contact_name: z.unknown().nullish(),
								contact_number: z.unknown().nullish(),
								cost_incurred: z.unknown().nullish(),
								delivery_status: z.unknown().nullish(),
								direction: z.unknown().nullish(),
								id: z.unknown().nullish(),
								justcall_line_name: z.unknown().nullish(),
								justcall_number: z.unknown().nullish(),
								medium: z.unknown().nullish(),
								mms: z.unknown().nullish(),
								sms_date: z.unknown().nullish(),
								sms_info: z.unknown().nullish(),
								sms_time: z.unknown().nullish(),
								sms_user_date: z.unknown().nullish(),
								sms_user_time: z.unknown().nullish(),
							})
							.nullish(),
						thread_tags: z
							.array(
								z.looseObject({
									color_code: z.unknown().nullish(),
									created_at: z.unknown().nullish(),
									created_by: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'contact_number',
				'from_datetime',
				'keyword',
				'order',
				'page',
				'per_page',
				'phone_id',
				'tag_id',
				'to_datetime',
			],
		},
	),
	'smsThreads.getAThread': define(
		'GET',
		'/v2.1/texts/threads/{thread_id}',
		{
			limit: z.number().optional(),
			offset: z.number().optional(),
			thread_id: z.string().min(1),
		},
		z.looseObject({
			data: z
				.looseObject({
					contact_email: z.string().nullish(),
					contact_id: z.number().nullish(),
					contact_name: z.string().nullish(),
					contact_number: z.string().nullish(),
					id: z.string().nullish(),
					justcall_line_name: z.string().nullish(),
					justcall_number: z.string().nullish(),
					texts: z
						.looseObject({
							count: z.number().nullish(),
							data: z
								.array(
									z.looseObject({
										agent_email: z.unknown().nullish(),
										agent_id: z.unknown().nullish(),
										agent_name: z.unknown().nullish(),
										cost_incurred: z.unknown().nullish(),
										delivery_status: z.unknown().nullish(),
										direction: z.unknown().nullish(),
										id: z.unknown().nullish(),
										medium: z.unknown().nullish(),
										sms_date: z.unknown().nullish(),
										sms_info: z.unknown().nullish(),
										sms_time: z.unknown().nullish(),
										sms_user_date: z.unknown().nullish(),
										sms_user_time: z.unknown().nullish(),
									}),
								)
								.nullish(),
							total_count: z.number().nullish(),
						})
						.nullish(),
					thread_tags: z
						.array(
							z.looseObject({
								color_code: z.string().nullish(),
								created_at: z.string().nullish(),
								created_by: z.unknown().nullish(),
								id: z.number().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			next_page_link: z.string().nullish(),
			prev_page_link: z.string().nullish(),
		}),
		{ query: ['limit', 'offset'] },
	),
	'smsThreads.addTagToThread': define(
		'POST',
		'/v2.1/texts/threads/tag',
		{
			body: z.strictObject({
				contact_number: z.string().optional(),
				justcall_number: z.string().optional(),
				phone_id: z.number().optional(),
				tag_id: z.number(),
				thread_id: z.string().optional(),
			}),
		},
		z.looseObject({ status: z.string().nullish() }),
		{ body: 'body' },
	),
	'smsThreads.removeTagFromThread': define(
		'DELETE',
		'/v2.1/texts/threads/tag',
		{
			contact_number: z.string().optional(),
			justcall_number: z.string().optional(),
			phone_id: z.number().optional(),
			tag_id: z.number(),
			thread_id: z.string().optional(),
		},
		z.looseObject({ status: z.string().nullish() }),
		{
			query: [
				'contact_number',
				'justcall_number',
				'phone_id',
				'tag_id',
				'thread_id',
			],
		},
	),
	'smsGroups.listAllGroups': define(
		'GET',
		'/v2.1/texts/groups',
		{
			justcall_number: z.string(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().max(100).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						created_via: z
							.looseObject({
								justcall_line_name: z.string().nullish(),
								justcall_number: z.string().nullish(),
							})
							.nullish(),
						group_name: z.string().nullish(),
						id: z.number().nullish(),
						members: z
							.array(
								z.looseObject({
									member_type: z.unknown().nullish(),
									name: z.unknown().nullish(),
									phone_number: z.unknown().nullish(),
									type: z.unknown().nullish(),
								}),
							)
							.nullish(),
						total_members: z.number().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['justcall_number', 'order', 'page', 'per_page'] },
	),
	'smsGroups.createAGroup': define(
		'POST',
		'/v2.1/texts/groups',
		{
			body: z.strictObject({
				body: z.string(),
				group_name: z.string(),
				justcall_number: z.string(),
				members: z.array(
					z.strictObject({
						phone_number: z.string(),
						type: z.enum(['agent', 'contact']),
					}),
				),
			}),
		},
		z.looseObject({
			created_via: z
				.looseObject({
					justcall_line_name: z.string().nullish(),
					justcall_number: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						member_type: z.string().nullish(),
						name: z.string().nullish(),
						phone_number: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'smsGroups.getAGroup': define(
		'GET',
		'/v2.1/texts/groups/{group_id}',
		{ group_id: z.number() },
		z.looseObject({
			created_via: z
				.looseObject({
					justcall_line_name: z.string().nullish(),
					justcall_number: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						member_type: z.string().nullish(),
						name: z.string().nullish(),
						phone_number: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
		}),
		{},
	),
	'smsGroups.deleteAGroup': define(
		'DELETE',
		'/v2.1/texts/groups/{group_id}',
		{ group_id: z.number() },
		z.looseObject({
			message: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'smsGroups.listGroupMessages': define(
		'GET',
		'/v2.1/texts/groups/{group_id}/messages',
		{
			group_id: z.number(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().max(100).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						group_id: z.number().nullish(),
						id: z.number().nullish(),
						medium: z.string().nullish(),
						sent_by: z
							.looseObject({
								member_type: z.string().nullish(),
								name: z.string().nullish(),
								phone_number: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						sms_date: z.string().nullish(),
						sms_info: z.looseObject({ body: z.string().nullish() }).nullish(),
						sms_time: z.string().nullish(),
						sms_user_date: z.string().nullish(),
						sms_user_time: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['order', 'page', 'per_page'] },
	),
	'smsGroups.sendMessageInAGroup': define(
		'POST',
		'/v2.1/texts/groups/{group_id}/messages',
		{
			group_id: z.number(),
			body: z.strictObject({ body: z.string(), justcall_number: z.string() }),
		},
		z.looseObject({
			group_id: z.number().nullish(),
			id: z.number().nullish(),
			medium: z.string().nullish(),
			sent_by: z
				.looseObject({
					member_type: z.string().nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			sms_date: z.string().nullish(),
			sms_info: z.looseObject({ body: z.string().nullish() }).nullish(),
			sms_time: z.string().nullish(),
			sms_user_date: z.string().nullish(),
			sms_user_time: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'smsGroups.getAGroupMessage': define(
		'GET',
		'/v2.1/texts/groups/messages/{message_id}',
		{ message_id: z.number() },
		z.looseObject({
			group_id: z.number().nullish(),
			id: z.number().nullish(),
			medium: z.string().nullish(),
			sent_by: z
				.looseObject({
					member_type: z.string().nullish(),
					name: z.string().nullish(),
					phone_number: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			sms_date: z.string().nullish(),
			sms_info: z.looseObject({ body: z.string().nullish() }).nullish(),
			sms_time: z.string().nullish(),
			sms_user_date: z.string().nullish(),
			sms_user_time: z.string().nullish(),
		}),
		{},
	),
	'smsGroups.addMembersToAGroup': define(
		'PUT',
		'/v2.1/texts/groups/{group_id}/members',
		{
			group_id: z.number(),
			body: z.strictObject({
				members: z.array(
					z.strictObject({
						phone_number: z.string(),
						type: z.enum(['agent', 'contact']),
					}),
				),
			}),
		},
		z.looseObject({
			created_via: z
				.looseObject({
					justcall_line_name: z.string().nullish(),
					justcall_number: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						member_type: z.string().nullish(),
						name: z.string().nullish(),
						phone_number: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'smsGroups.removeMembersFromAGroup': define(
		'DELETE',
		'/v2.1/texts/groups/{group_id}/members',
		{
			group_id: z.number(),
			body: z.strictObject({
				members: z.array(
					z.strictObject({
						phone_number: z.string(),
						type: z.enum(['agent', 'contact']),
					}),
				),
			}),
		},
		z.looseObject({
			created_via: z
				.looseObject({
					justcall_line_name: z.string().nullish(),
					justcall_number: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						member_type: z.string().nullish(),
						name: z.string().nullish(),
						phone_number: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
		}),
		{ body: 'body' },
	),
	'userGroups.listAllUserGroups': define(
		'GET',
		'/v2.1/user_groups',
		{
			order: z.string().optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						group_extension: z.string().nullish(),
						group_name: z.string().nullish(),
						id: z.number().nullish(),
						members: z
							.array(
								z.looseObject({
									email: z.unknown().nullish(),
									extension: z.unknown().nullish(),
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									role: z.unknown().nullish(),
									timezone: z.unknown().nullish(),
								}),
							)
							.nullish(),
						total_members: z.number().nullish(),
						updated_on: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['order', 'page', 'per_page'] },
	),
	'userGroups.createAUserGroup': define(
		'POST',
		'/v2.1/user_groups',
		{
			body: z.strictObject({
				group_extension: z.number(),
				group_name: z.string(),
				member_ids: z.array(z.number()).optional(),
			}),
		},
		z.looseObject({
			group_extension: z.string().nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						extension: z.number().nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
						timezone: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
			updated_on: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'userGroups.getAUserGroup': define(
		'GET',
		'/v2.1/user_groups/{id}',
		{ id: z.number() },
		z.looseObject({
			group_extension: z.string().nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						extension: z.number().nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
						timezone: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
			updated_on: z.string().nullish(),
		}),
		{},
	),
	'userGroups.updateAUserGroup': define(
		'PUT',
		'/v2.1/user_groups/{id}',
		{
			id: z.number(),
			body: z.strictObject({
				group_extension: z.number().optional(),
				group_name: z.string().optional(),
				member_ids: z.array(z.number()).optional(),
			}),
		},
		z.looseObject({
			group_extension: z.string().nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						extension: z.number().nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
						timezone: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
			updated_on: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'userGroups.deleteAUserGroup': define(
		'DELETE',
		'/v2.1/user_groups/{id}',
		{ id: z.number() },
		z.looseObject({ status: z.string().nullish() }),
		{},
	),
	'userGroups.addMembersToAUserGroup': define(
		'PUT',
		'/v2.1/user_groups/{id}/members',
		{
			id: z.number(),
			body: z.strictObject({ member_ids: z.array(z.number()) }),
		},
		z.looseObject({
			group_extension: z.string().nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						extension: z.number().nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
						timezone: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
			updated_on: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'userGroups.removeMembersFromAUserGroup': define(
		'DELETE',
		'/v2.1/user_groups/{id}/members',
		{
			id: z.number(),
			body: z.strictObject({ member_ids: z.array(z.number()) }),
		},
		z.looseObject({
			group_extension: z.string().nullish(),
			group_name: z.string().nullish(),
			id: z.number().nullish(),
			members: z
				.array(
					z.looseObject({
						email: z.string().nullish(),
						extension: z.number().nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						role: z.string().nullish(),
						timezone: z.string().nullish(),
					}),
				)
				.nullish(),
			total_members: z.number().nullish(),
			updated_on: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'users.list': define(
		'GET',
		'/v2.1/users',
		{
			available: z.boolean().optional(),
			email: z.string().optional(),
			group_id: z.number().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			role: z.string().optional(),
		},
		z.looseObject({
			status: z.string().nullish(),
			count: z.int().nullish(),
			next_page_link: z.string().nullish(),
			data: z.array(
				z.looseObject({
					available: z.string().nullish(),
					created_at: z.string().nullish(),
					email: z.string().nullish(),
					extension: z.number().nullish(),
					groups: z.array(userGroupSchema).nullish(),
					id: z.number().nullish(),
					last_login_timestamp: z.string().nullish(),
					name: z.string().nullish(),
					on_call: z.string().nullish(),
					owned_numbers: z.array(z.string()).nullish(),
					role: z.string().nullish(),
					shared_numbers: z.array(z.string()).nullish(),
					timezone: z.string().nullish(),
					unavailability_reason: z.string().nullish(),
					working_hours_type: z.string().nullish(),
				}),
			),
		}),
		{
			query: [
				'available',
				'email',
				'group_id',
				'order',
				'page',
				'per_page',
				'role',
			],
		},
	),
	'users.get': define(
		'GET',
		'/v2.1/users/{id}',
		{ id: z.number() },
		z.looseObject({
			available: z.string().nullish(),
			created_at: z.string().nullish(),
			email: z.string().nullish(),
			extension: z.number().nullish(),
			groups: z.array(userGroupSchema).nullish(),
			id: z.number().nullish(),
			last_login_timestamp: z.string().nullish(),
			name: z.string().nullish(),
			on_call: z.string().nullish(),
			owned_numbers: z.array(z.string()).nullish(),
			role: z.string().nullish(),
			shared_numbers: z.array(z.string()).nullish(),
			timezone: z.string().nullish(),
			unavailability_reason: z.string().nullish(),
			working_hours_type: z.string().nullish(),
		}),
		{},
	),
	'users.updateUserAvailability': define(
		'PUT',
		'/v2.1/users/availability',
		{
			body: z.strictObject({
				agent_id: z.number(),
				is_available: z.union([z.literal(true), z.literal(false)]),
				unavailability_reason: z.string().optional(),
			}),
		},
		z.looseObject({ status: z.string().nullish() }),
		{ body: 'body' },
	),
	'voiceAgents.listAllVoiceAgents': define(
		'GET',
		'/v2.1/voice-agents/list',
		{
			order: z.enum(['desc', 'asc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						actions: z
							.array(
								z.looseObject({
									action_id: z.unknown().nullish(),
									name: z.unknown().nullish(),
									state: z.unknown().nullish(),
									type: z.unknown().nullish(),
								}),
							)
							.nullish(),
						actions_count: z.number().nullish(),
						assigned_numbers: z
							.array(
								z.looseObject({
									justcall_line_name: z.unknown().nullish(),
									justcall_number: z.unknown().nullish(),
									justcall_number_id: z.unknown().nullish(),
								}),
							)
							.nullish(),
						created_date: z.string().nullish(),
						created_time: z.string().nullish(),
						dynamic_variables: z
							.array(
								z.looseObject({
									description: z.unknown().nullish(),
									fallback_value: z.unknown().nullish(),
									name: z.unknown().nullish(),
									type: z.unknown().nullish(),
								}),
							)
							.nullish(),
						id: z.string().nullish(),
						is_active: z.boolean().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
		}),
		{ query: ['order', 'page', 'per_page'] },
	),
	'voiceAgents.initiateACall': define(
		'POST',
		'/v2.1/voice-agents/calls',
		{
			body: z.strictObject({
				ai_agent_id: z.string(),
				contact_number: z.string(),
				dynamic_variables: z
					.array(
						z.strictObject({
							name: z.string().optional(),
							type: z.enum(['string']).optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				has_consent: z.boolean(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					ai_agent_id: z.string().nullish(),
					ai_agent_name: z.string().nullish(),
					call_date: z.string().nullish(),
					call_info: z
						.looseObject({
							direction: z.unknown().nullish(),
							status: z.unknown().nullish(),
						})
						.nullish(),
					call_sid: z.string().nullish(),
					call_time: z.string().nullish(),
					call_user_date: z.string().nullish(),
					call_user_time: z.string().nullish(),
					contact_number: z.string().nullish(),
					dynamic_variables: z
						.array(
							z.looseObject({
								name: z.unknown().nullish(),
								type: z.unknown().nullish(),
								value: z.unknown().nullish(),
							}),
						)
						.nullish(),
					justcall_number: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body', timeoutMs: 120_000 },
	),
	'whatsapp.list': define(
		'GET',
		'/v2.1/whatsapp/messages',
		{
			contact_number: z.string().optional(),
			delivery_status: z
				.enum(['read', 'delivered', 'sent', 'received', 'failed'])
				.optional(),
			fetch_template_data: z.boolean().optional(),
			from_datetime: z.string().optional(),
			justcall_number: z.string().optional(),
			last_message_id_fetched: z.number().optional(),
			message_content: z.string().optional(),
			message_direction: z.enum(['incoming', 'outgoing']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						agent_email: z.string().nullish(),
						agent_id: z.number().nullish(),
						agent_name: z.string().nullish(),
						contact_email: z.string().nullish(),
						contact_name: z.string().nullish(),
						contact_number: z.string().nullish(),
						delivery_date: z.string().nullish(),
						delivery_status: z.string().nullish(),
						delivery_time: z.string().nullish(),
						direction: z.string().nullish(),
						failure_reason: z.string().nullish(),
						id: z.number().nullish(),
						justcall_line_name: z.string().nullish(),
						justcall_number: z.string().nullish(),
						message_date: z.string().nullish(),
						message_info: z
							.looseObject({
								body: z.unknown().nullish(),
								is_mms: z.unknown().nullish(),
								is_template: z.unknown().nullish(),
								mms: z.unknown().nullish(),
								template: z.unknown().nullish(),
							})
							.nullish(),
						message_origin: z.string().nullish(),
						message_time: z.string().nullish(),
						message_user_date: z.string().nullish(),
						message_user_time: z.string().nullish(),
						reaction_inbound: z.string().nullish(),
						reaction_inbound_time: z.string().nullish(),
						reaction_outbound: z.string().nullish(),
						reaction_outbound_time: z.string().nullish(),
						read_date: z.string().nullish(),
						read_time: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'contact_number',
				'delivery_status',
				'fetch_template_data',
				'from_datetime',
				'justcall_number',
				'last_message_id_fetched',
				'message_content',
				'message_direction',
				'order',
				'page',
				'per_page',
				'to_datetime',
			],
		},
	),
	'whatsapp.get': define(
		'GET',
		'/v2.1/whatsapp/messages/{id}',
		{ fetch_template_data: z.boolean().optional(), id: z.number() },
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			delivery_date: z.string().nullish(),
			delivery_status: z.string().nullish(),
			delivery_time: z.string().nullish(),
			direction: z.string().nullish(),
			failure_reason: z.string().nullish(),
			id: z.number().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			message_date: z.string().nullish(),
			message_info: z
				.looseObject({
					body: z.string().nullish(),
					is_mms: z.string().nullish(),
					is_template: z.string().nullish(),
					mms: z
						.looseObject({
							content_type: z.unknown().nullish(),
							media_url: z.unknown().nullish(),
						})
						.nullish(),
					template: z
						.looseObject({
							actions: z.unknown().nullish(),
							actions_count: z.unknown().nullish(),
							category: z.unknown().nullish(),
							footer: z.unknown().nullish(),
							header_type: z.unknown().nullish(),
							header_value: z.unknown().nullish(),
							id: z.unknown().nullish(),
							language: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			message_origin: z.string().nullish(),
			message_time: z.string().nullish(),
			message_user_date: z.string().nullish(),
			message_user_time: z.string().nullish(),
			reaction_inbound: z.string().nullish(),
			reaction_inbound_time: z.string().nullish(),
			reaction_outbound: z.string().nullish(),
			reaction_outbound_time: z.string().nullish(),
			read_date: z.string().nullish(),
			read_time: z.string().nullish(),
		}),
		{ query: ['fetch_template_data'] },
	),
	'whatsapp.sendMessage': define(
		'POST',
		'/v2.1/whatsapp/messages/send',
		{
			body: z.strictObject({
				body: z.string().optional(),
				contact_number: z.string(),
				justcall_number: z.string(),
				media_file_name: z.string().optional(),
				media_url: z.string().optional(),
				restrict_once: z.enum(['Yes', 'No']).optional(),
				template_id: z.number().optional(),
				template_variables: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			delivery_date: z.string().nullish(),
			delivery_status: z.string().nullish(),
			delivery_time: z.string().nullish(),
			direction: z.string().nullish(),
			failure_reason: z.string().nullish(),
			id: z.number().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			message_date: z.string().nullish(),
			message_info: z
				.looseObject({
					body: z.string().nullish(),
					is_mms: z.string().nullish(),
					is_template: z.string().nullish(),
					mms: z
						.looseObject({
							content_type: z.unknown().nullish(),
							media_url: z.unknown().nullish(),
						})
						.nullish(),
					template: z
						.looseObject({
							actions: z.unknown().nullish(),
							actions_count: z.unknown().nullish(),
							category: z.unknown().nullish(),
							footer: z.unknown().nullish(),
							header_type: z.unknown().nullish(),
							header_value: z.unknown().nullish(),
							id: z.unknown().nullish(),
							language: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			message_origin: z.string().nullish(),
			message_time: z.string().nullish(),
			message_user_date: z.string().nullish(),
			message_user_time: z.string().nullish(),
			reaction_inbound: z.string().nullish(),
			reaction_inbound_time: z.string().nullish(),
			reaction_outbound: z.string().nullish(),
			reaction_outbound_time: z.string().nullish(),
			read_date: z.string().nullish(),
			read_time: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'whatsappTemplates.listAllTemplates': define(
		'GET',
		'/v2.1/whatsapp/messages/templates',
		{
			category: z.enum(['Marketing', 'Utility']).optional(),
			justcall_number: z.string(),
			language: z
				.enum([
					'English',
					'English (UK)',
					'English (US)',
					'Spanish',
					'German',
					'Swedish',
					'Finnish',
					'Dutch',
					'French',
					'Turkish',
					'Italian',
					'Polish',
					'Danish',
					'Portuguese (BR)',
					'Portuguese (POR)',
				])
				.optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			template_name: z.string().optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						actions: z
							.array(
								z.looseObject({
									action_text: z.unknown().nullish(),
									action_type: z.unknown().nullish(),
									action_value: z.unknown().nullish(),
								}),
							)
							.nullish(),
						actions_count: z.number().nullish(),
						body: z.string().nullish(),
						category: z.string().nullish(),
						footer: z.string().nullish(),
						header_type: z.string().nullish(),
						header_value: z.string().nullish(),
						id: z.number().nullish(),
						language: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'category',
				'justcall_number',
				'language',
				'order',
				'page',
				'per_page',
				'template_name',
			],
		},
	),
	'whatsapp.checkMessageReply': define(
		'GET',
		'/v2.1/whatsapp/messages/check-reply',
		{ contact_number: z.string(), justcall_number: z.string() },
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			contact_email: z.string().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			delivery_date: z.string().nullish(),
			delivery_status: z.string().nullish(),
			delivery_time: z.string().nullish(),
			direction: z.string().nullish(),
			failure_reason: z.string().nullish(),
			id: z.number().nullish(),
			justcall_line_name: z.string().nullish(),
			justcall_number: z.string().nullish(),
			message_date: z.string().nullish(),
			message_info: z
				.looseObject({
					body: z.string().nullish(),
					is_mms: z.string().nullish(),
					is_template: z.string().nullish(),
					mms: z
						.looseObject({
							content_type: z.unknown().nullish(),
							media_url: z.unknown().nullish(),
						})
						.nullish(),
					template: z
						.looseObject({
							actions: z.unknown().nullish(),
							actions_count: z.unknown().nullish(),
							category: z.unknown().nullish(),
							footer: z.unknown().nullish(),
							header_type: z.unknown().nullish(),
							header_value: z.unknown().nullish(),
							id: z.unknown().nullish(),
							language: z.unknown().nullish(),
							name: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			message_origin: z.string().nullish(),
			message_time: z.string().nullish(),
			message_user_date: z.string().nullish(),
			message_user_time: z.string().nullish(),
			reaction_inbound: z.string().nullish(),
			reaction_inbound_time: z.string().nullish(),
			reaction_outbound: z.string().nullish(),
			reaction_outbound_time: z.string().nullish(),
			read_date: z.string().nullish(),
			read_time: z.string().nullish(),
		}),
		{ query: ['contact_number', 'justcall_number'] },
	),
	'dialerCalls.list': define(
		'GET',
		'/v2.1/sales_dialer/calls',
		{
			agent_id: z.number().optional(),
			call_type: z
				.enum([
					'OUTGOING_ANSWERED_CALL',
					'OUTGOING_HUMAN_ANSWERED',
					'OUTGOING_MACHINE_ANSWERED',
					'OUTGOING_UNANSWERED_CALL',
					'OUTGOING_FAILED_CALL',
					'OUTGOING_RESTRICTED_CALL',
					'OUTGOING_BLOCKED_CALL',
					'OUTGOING_CANCELLED_CALL',
					'OUTGOING_ABANDONED_CALL',
				])
				.optional(),
			campaign_id: z.number().optional(),
			contact_number: z.number().optional(),
			fetch_ai_data: z.boolean().optional(),
			from_datetime: z.string().optional(),
			last_call_id_fetched: z.number().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			sales_dialer_number: z.number().optional(),
			sort: z.enum(['id', 'datetime']).optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			call_date: z.string().nullish(),
			call_id: z.number().nullish(),
			call_info: z
				.looseObject({
					call_answered_by: z.string().nullish(),
					cost_incurred: z.number().nullish(),
					direction: z.string().nullish(),
					disposition: z.string().nullish(),
					duration: z.number().nullish(),
					friendly_duration: z.string().nullish(),
					notes: z.string().nullish(),
					rating: z.number().nullish(),
					reattempt_number: z.number().nullish(),
					recording: z.string().nullish(),
					type: z.string().nullish(),
					vmdrop: z.boolean().nullish(),
				})
				.nullish(),
			call_sid: z.string().nullish(),
			call_time: z.string().nullish(),
			call_user_date: z.string().nullish(),
			call_user_time: z.string().nullish(),
			campaign: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			contact_email: z.string().nullish(),
			contact_id: z.number().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			justcall_ai: z
				.looseObject({
					call_moments: z.array(z.string()).nullish(),
					call_score: z.number().nullish(),
					call_score_parameters: z
						.looseObject({
							call_etiquette: z.number().nullish(),
							customer_sentiment_score: z.number().nullish(),
							de_escalation: z.number().nullish(),
							dead_air_time: z.number().nullish(),
							empathy: z.number().nullish(),
							filler_word: z.number().nullish(),
							greetings: z.number().nullish(),
							monologue_duration: z.number().nullish(),
							talk_listen_ratio: z.number().nullish(),
							words_per_minute: z.number().nullish(),
						})
						.nullish(),
					call_summary: z.string().nullish(),
					customer_sentiment: z.string().nullish(),
					manual_call_score: z.number().nullish(),
					tags: z.array(z.string()).nullish(),
				})
				.nullish(),
			sales_dialer_number: z.string().nullish(),
		}),
		{
			query: [
				'agent_id',
				'call_type',
				'campaign_id',
				'contact_number',
				'fetch_ai_data',
				'from_datetime',
				'last_call_id_fetched',
				'order',
				'page',
				'per_page',
				'sales_dialer_number',
				'sort',
				'to_datetime',
			],
		},
	),
	'dialerCalls.get': define(
		'GET',
		'/v2.1/sales_dialer/calls/{id}',
		{ fetch_ai_data: z.boolean().optional(), id: z.number() },
		z.looseObject({
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			call_date: z.string().nullish(),
			call_id: z.number().nullish(),
			call_info: z
				.looseObject({
					call_answered_by: z.string().nullish(),
					cost_incurred: z.number().nullish(),
					direction: z.string().nullish(),
					disposition: z.string().nullish(),
					duration: z.number().nullish(),
					friendly_duration: z.string().nullish(),
					notes: z.string().nullish(),
					rating: z.number().nullish(),
					reattempt_number: z.number().nullish(),
					recording: z.string().nullish(),
					type: z.string().nullish(),
					vmdrop: z.boolean().nullish(),
				})
				.nullish(),
			call_sid: z.string().nullish(),
			call_time: z.string().nullish(),
			call_user_date: z.string().nullish(),
			call_user_time: z.string().nullish(),
			campaign: z
				.looseObject({
					id: z.number().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			contact_email: z.string().nullish(),
			contact_id: z.number().nullish(),
			contact_name: z.string().nullish(),
			contact_number: z.string().nullish(),
			justcall_ai: z
				.looseObject({
					call_moments: z.array(z.string()).nullish(),
					call_score: z.number().nullish(),
					call_score_parameters: z
						.looseObject({
							call_etiquette: z.number().nullish(),
							customer_sentiment_score: z.number().nullish(),
							de_escalation: z.number().nullish(),
							dead_air_time: z.number().nullish(),
							empathy: z.number().nullish(),
							filler_word: z.number().nullish(),
							greetings: z.number().nullish(),
							monologue_duration: z.number().nullish(),
							talk_listen_ratio: z.number().nullish(),
							words_per_minute: z.number().nullish(),
						})
						.nullish(),
					call_summary: z.string().nullish(),
					customer_sentiment: z.string().nullish(),
					manual_call_score: z.number().nullish(),
					tags: z.array(z.string()).nullish(),
				})
				.nullish(),
			sales_dialer_number: z.string().nullish(),
		}),
		{ query: ['fetch_ai_data'] },
	),
	'dialerCampaigns.listAllCampaigns': define(
		'GET',
		'/v2.1/sales_dialer/campaigns',
		{
			contact_number: z.number().optional(),
			from_datetime: z.string().optional(),
			last_campaign_id_fetched: z.number().optional(),
			order: z.string().optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			sales_dialer_number: z.number().optional(),
			status: z.enum(['all', 'active', 'completed', 'archived']).optional(),
			to_datetime: z.string().optional(),
			type: z.enum(['PowerDial', 'Predictive', 'Dynamic']).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						abandoning_message_id: z.number().nullish(),
						assigned_to_id: z
							.looseObject({ team_members: z.unknown().nullish() })
							.nullish(),
						call_forwarding_number: z.string().nullish(),
						call_scripts: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						contact_dialing_order: z.string().nullish(),
						contacts_count: z
							.looseObject({
								deleted: z.unknown().nullish(),
								duplicate_contacts: z.unknown().nullish(),
								imported: z.unknown().nullish(),
								uploaded: z.unknown().nullish(),
								without_phone_number: z.unknown().nullish(),
							})
							.nullish(),
						country_code: z.string().nullish(),
						created_by_email: z.string().nullish(),
						created_by_id: z.number().nullish(),
						created_by_name: z.string().nullish(),
						created_date: z.string().nullish(),
						created_time: z.string().nullish(),
						default_number: z.string().nullish(),
						disposition_groups: z
							.array(
								z.looseObject({
									id: z.unknown().nullish(),
									name: z.unknown().nullish(),
								}),
							)
							.nullish(),
						id: z.number().nullish(),
						maximum_calls_per_agent: z.number().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						voicemail_message_id: z.number().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'contact_number',
				'from_datetime',
				'last_campaign_id_fetched',
				'order',
				'page',
				'per_page',
				'sales_dialer_number',
				'status',
				'to_datetime',
				'type',
			],
		},
	),
	'dialerCampaigns.createCampaign': define(
		'POST',
		'/v2.1/sales_dialer/campaigns',
		{
			body: z.strictObject({
				abandoning_message_id: z.number().optional(),
				assign_agents: z.string().optional(),
				call_forwarding_number: z.string().optional(),
				call_scripts: z.string().optional(),
				contact_dialing_order: z
					.enum(['first_in_first_out', 'last_in_first_out'])
					.optional(),
				country_code: z.string(),
				default_number: z.string().optional(),
				disposition_groups: z.string().optional(),
				maximum_calls_per_agent: z.number().optional(),
				name: z.string(),
				type: z.enum(['Autodial', 'Predictive', 'Dynamic']).optional(),
				voicemail_message_id: z.number().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					abandoning_message_id: z.number().nullish(),
					assigned_to_id: z
						.looseObject({ team_members: z.unknown().nullish() })
						.nullish(),
					call_forwarding_number: z.string().nullish(),
					call_scripts: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					contact_dialing_order: z.string().nullish(),
					contacts_count: z
						.looseObject({
							deleted: z.unknown().nullish(),
							duplicate_contacts: z.unknown().nullish(),
							imported: z.unknown().nullish(),
							uploaded: z.unknown().nullish(),
							without_phone_number: z.unknown().nullish(),
						})
						.nullish(),
					country_code: z.string().nullish(),
					created_by_email: z.string().nullish(),
					created_by_id: z.number().nullish(),
					created_by_name: z.string().nullish(),
					created_date: z.string().nullish(),
					created_time: z.string().nullish(),
					default_number: z.string().nullish(),
					disposition_groups: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					id: z.number().nullish(),
					maximum_calls_per_agent: z.number().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					voicemail_message_id: z.number().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerCampaigns.getACampaign': define(
		'GET',
		'/v2.1/sales_dialer/campaigns/{id}',
		{ id: z.number() },
		z.looseObject({
			abandoning_message_id: z.number().nullish(),
			assigned_to_id: z
				.looseObject({
					team_members: z
						.array(
							z.looseObject({
								email: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			call_forwarding_number: z.string().nullish(),
			call_scripts: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			contact_dialing_order: z.string().nullish(),
			contacts_count: z
				.looseObject({
					deleted: z.number().nullish(),
					duplicate_contacts: z.number().nullish(),
					imported: z.number().nullish(),
					uploaded: z.number().nullish(),
					without_phone_number: z.number().nullish(),
				})
				.nullish(),
			country_code: z.string().nullish(),
			created_by_email: z.string().nullish(),
			created_by_id: z.number().nullish(),
			created_by_name: z.string().nullish(),
			created_date: z.string().nullish(),
			created_time: z.string().nullish(),
			default_number: z.string().nullish(),
			disposition_groups: z
				.array(
					z.looseObject({
						id: z.number().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			id: z.number().nullish(),
			maximum_calls_per_agent: z.number().nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			voicemail_message_id: z.number().nullish(),
		}),
		{},
	),
	'dialerCampaigns.updateCampaign': define(
		'PUT',
		'/v2.1/sales_dialer/campaigns/{id}',
		{
			id: z.number(),
			body: z.strictObject({
				abandoning_message_id: z.number().optional(),
				assign_agents: z.string().optional(),
				call_forwarding_number: z.string().optional(),
				call_scripts: z.string().optional(),
				contact_dialing_order: z
					.enum(['first_in_first_out', 'last_in_first_out'])
					.optional(),
				country_code: z.string().optional(),
				default_number: z.string().optional(),
				disposition_groups: z.string().optional(),
				maximum_calls_per_agent: z.number().optional(),
				name: z.string().optional(),
				voicemail_message_id: z.number().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					abandoning_message_id: z.number().nullish(),
					assigned_to_id: z
						.looseObject({ team_members: z.unknown().nullish() })
						.nullish(),
					call_forwarding_number: z.string().nullish(),
					call_scripts: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					contact_dialing_order: z.string().nullish(),
					contacts_count: z
						.looseObject({
							deleted: z.unknown().nullish(),
							duplicate_contacts: z.unknown().nullish(),
							imported: z.unknown().nullish(),
							uploaded: z.unknown().nullish(),
							without_phone_number: z.unknown().nullish(),
						})
						.nullish(),
					country_code: z.string().nullish(),
					created_by_email: z.string().nullish(),
					created_by_id: z.number().nullish(),
					created_by_name: z.string().nullish(),
					created_date: z.string().nullish(),
					created_time: z.string().nullish(),
					default_number: z.string().nullish(),
					disposition_groups: z
						.array(
							z.looseObject({
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					id: z.number().nullish(),
					maximum_calls_per_agent: z.number().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					voicemail_message_id: z.number().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerCampaigns.listCampaignContacts': define(
		'GET',
		'/v2.1/sales_dialer/campaigns/contacts',
		{
			campaign_id: z.number(),
			contact_status: z.enum(['Active', 'Invalid', 'DNCA']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			progress_status: z.enum(['Dialed', 'Skipped', 'Undialed']).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						added_to_campaign_at: z.string().nullish(),
						address: z.string().nullish(),
						birthday: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									key: z.unknown().nullish(),
									label: z.unknown().nullish(),
									type: z.unknown().nullish(),
									value: z.unknown().nullish(),
								}),
							)
							.nullish(),
						email: z.string().nullish(),
						id: z.number().nullish(),
						last_updated: z.string().nullish(),
						name: z.string().nullish(),
						occupation: z.string().nullish(),
						phone_number: z.string().nullish(),
						progress_status: z.string().nullish(),
						status: z.string().nullish(),
						status_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'campaign_id',
				'contact_status',
				'order',
				'page',
				'per_page',
				'progress_status',
			],
		},
	),
	'dialerCampaigns.addContactToACampaign': define(
		'POST',
		'/v2.1/sales_dialer/campaigns/contact',
		{
			body: z.strictObject({
				address: z.string().optional(),
				birthday: z.string().optional(),
				campaign_id: z.number(),
				contact_id: z.number().optional(),
				custom_fields: z
					.array(
						z.strictObject({
							id: z.number().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				email: z.string().optional(),
				name: z.string().optional(),
				occupation: z.string().optional(),
				phone_number: z.string().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					address: z.string().nullish(),
					birthday: z.string().nullish(),
					created_at: z.string().nullish(),
					custom_fields: z
						.array(
							z.looseObject({
								key: z.unknown().nullish(),
								label: z.unknown().nullish(),
								type: z.unknown().nullish(),
								value: z.unknown().nullish(),
							}),
						)
						.nullish(),
					email: z.string().nullish(),
					id: z.number().nullish(),
					name: z.string().nullish(),
					occupation: z.string().nullish(),
					phone_number: z.string().nullish(),
					status: z.string().nullish(),
					status_updated_at: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerCampaigns.removeContactFromACampaign': define(
		'DELETE',
		'/v2.1/sales_dialer/campaigns/contact',
		{
			campaign_id: z.number(),
			contact_id: z.number().optional(),
			phone_number: z.string().optional(),
			remove_all: z.boolean().optional(),
		},
		z.looseObject({ status: z.string().nullish() }),
		{ query: ['campaign_id', 'contact_id', 'phone_number', 'remove_all'] },
	),
	'dialerContacts.list': define(
		'GET',
		'/v2.1/sales_dialer/contacts',
		{
			email: z.string().optional(),
			last_contact_id_fetched: z.number().optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			phone_number: z.string().optional(),
			status: z.enum(['Active', 'DNCA']).optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						address: z.string().nullish(),
						birthday: z.string().nullish(),
						created_at: z.string().nullish(),
						custom_fields: z
							.array(
								z.looseObject({
									key: z.unknown().nullish(),
									label: z.unknown().nullish(),
									type: z.unknown().nullish(),
									value: z.unknown().nullish(),
								}),
							)
							.nullish(),
						email: z.string().nullish(),
						id: z.number().nullish(),
						name: z.string().nullish(),
						occupation: z.string().nullish(),
						phone_number: z.string().nullish(),
						status: z.string().nullish(),
						status_updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			status: z.string().nullish(),
			status_code: z.number().nullish(),
			total_count: z.number().nullish(),
		}),
		{
			query: [
				'email',
				'last_contact_id_fetched',
				'order',
				'page',
				'per_page',
				'phone_number',
				'status',
			],
		},
	),
	'dialerContacts.create': define(
		'POST',
		'/v2.1/sales_dialer/contacts',
		{
			body: z.strictObject({
				address: z.string().optional(),
				birthday: z.string().optional(),
				custom_fields: z
					.array(
						z.strictObject({
							id: z.number().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				email: z.string().optional(),
				name: z.string(),
				occupation: z.string().optional(),
				phone_number: z.string(),
			}),
		},
		z.looseObject({
			address: z.string().nullish(),
			birthday: z.string().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						key: z.number().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			email: z.string().nullish(),
			id: z.number().nullish(),
			name: z.string().nullish(),
			occupation: z.string().nullish(),
			phone_number: z.string().nullish(),
			status: z.string().nullish(),
			status_updated_at: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerContacts.get': define(
		'GET',
		'/v2.1/sales_dialer/contacts/{id}',
		{ id: z.number() },
		z.looseObject({
			address: z.string().nullish(),
			birthday: z.string().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						key: z.number().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			email: z.string().nullish(),
			id: z.number().nullish(),
			name: z.string().nullish(),
			occupation: z.string().nullish(),
			phone_number: z.string().nullish(),
			status: z.string().nullish(),
			status_updated_at: z.string().nullish(),
		}),
		{},
	),
	'dialerContacts.update': define(
		'PUT',
		'/v2.1/sales_dialer/contacts/{id}',
		{
			id: z.number(),
			body: z.strictObject({
				address: z.string().optional(),
				birthday: z.string().optional(),
				custom_fields: z
					.array(
						z.strictObject({
							id: z.number().optional(),
							value: z.string().optional(),
						}),
					)
					.optional(),
				email: z.string().optional(),
				name: z.string().optional(),
				occupation: z.string().optional(),
			}),
		},
		z.looseObject({
			address: z.string().nullish(),
			birthday: z.string().nullish(),
			created_at: z.string().nullish(),
			custom_fields: z
				.array(
					z.looseObject({
						key: z.number().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			email: z.string().nullish(),
			id: z.number().nullish(),
			name: z.string().nullish(),
			occupation: z.string().nullish(),
			phone_number: z.string().nullish(),
			status: z.string().nullish(),
			status_updated_at: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerContacts.delete': define(
		'DELETE',
		'/v2.1/sales_dialer/contacts/{id}',
		{ id: z.number() },
		z.looseObject({ status: z.string().nullish() }),
		{},
	),
	'dialerContacts.bulkImportContacts': define(
		'POST',
		'/v2.1/sales_dialer/contacts/bulk_import',
		{
			body: z.strictObject({
				callback_url: z.string().optional(),
				campaign_id: z.number().optional(),
				contacts: z.array(
					z.strictObject({
						address: z.string().optional(),
						birthday: z.string().optional(),
						custom_fields: z
							.array(
								z.strictObject({
									id: z.number().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
						email: z.string().optional(),
						name: z.string().optional(),
						occupation: z.string().optional(),
						phone_number: z.string(),
					}),
				),
			}),
		},
		z.looseObject({
			batch_id: z.string().nullish(),
			import_details: z
				.looseObject({
					rejected_contacts: z
						.array(
							z.looseObject({
								index: z.unknown().nullish(),
								reasons: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			import_status: z.string().nullish(),
			import_summary: z
				.looseObject({
					added: z.number().nullish(),
					duplicate: z.number().nullish(),
					duplicate_list: z.array(z.number()).nullish(),
					queued: z.number().nullish(),
					received: z.number().nullish(),
					rejected: z.number().nullish(),
					rejected_list: z.array(z.number()).nullish(),
				})
				.nullish(),
		}),
		{ body: 'body' },
	),
	'dialerContacts.getBulkImportStatus': define(
		'GET',
		'/v2.1/sales_dialer/contacts/bulk_import/status/{batch_id}',
		{ batch_id: z.string().min(1) },
		z.looseObject({
			batch_id: z.string().nullish(),
			import_details: z
				.looseObject({
					rejected_contacts: z
						.array(
							z.looseObject({
								index: z.unknown().nullish(),
								reasons: z.unknown().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			import_status: z.string().nullish(),
			import_summary: z
				.looseObject({
					added: z.number().nullish(),
					duplicate: z.number().nullish(),
					duplicate_list: z.array(z.number()).nullish(),
					queued: z.number().nullish(),
					received: z.number().nullish(),
					rejected: z.number().nullish(),
					rejected_list: z.array(z.number()).nullish(),
				})
				.nullish(),
			results: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						contact_id: z.number().nullable().nullish(),
						duplicate_of_index: z.number().nullish(),
						index: z.number().nullish(),
						message: z.string().nullish(),
						phone_number: z.string().nullable().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
	'dialerContacts.bulkAddContactsToDNCA': define(
		'POST',
		'/v2.1/sales_dialer/contacts/bulk-add-dnca',
		{
			body: z.strictObject({
				contact_ids: z.array(z.number()).optional(),
				contact_numbers: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					dnca: z.array(z.string()).nullish(),
					dnca_ids: z.array(z.number()).nullish(),
					skipped: z.array(z.string()).nullish(),
					skipped_ids: z.array(z.number()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerContacts.listContactCustomFields': define(
		'GET',
		'/v2.1/sales_dialer/contacts/custom-fields',
		{ id: z.number().optional(), label: z.string().optional() },
		z.looseObject({
			data: z
				.array(
					z.looseObject({
						key: z.number().nullish(),
						label: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			status: z.string().nullish(),
			total: z.number().nullish(),
		}),
		{ query: ['id', 'label'] },
	),
	'dialerCampaigns.updateContactsTimeZone': define(
		'PUT',
		'/v2.1/sales_dialer/campaigns/contacts/timezone',
		{
			body: z.strictObject({
				campaign_id: z.number(),
				contacts: z
					.array(
						z.strictObject({
							contact_id: z.number(),
							value: z.string().optional(),
						}),
					)
					.min(1)
					.max(100),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					campaign_id: z.number().nullish(),
					results: z
						.array(
							z.looseObject({
								contact_id: z.unknown().nullish(),
								reason: z.unknown().nullish(),
								status: z.unknown().nullish(),
								timezone: z.unknown().nullish(),
							}),
						)
						.nullish(),
					timezone_field_type: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerContacts.bulkDeleteContacts': define(
		'POST',
		'/v2.1/sales_dialer/contacts/bulk-delete',
		{
			body: z.strictObject({
				contact_ids: z.array(z.number()).optional(),
				contact_numbers: z.array(z.string()).optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					deleted: z.array(z.string()).nullish(),
					deleted_ids: z.array(z.number()).nullish(),
					skipped: z.array(z.string()).nullish(),
					skipped_ids: z.array(z.number()).nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'dialerAnalytics.agentAnalytics': define(
		'GET',
		'/v2.1/sales_dialer/analytics',
		{
			agent_id: z.number().optional(),
			campaign_id: z.number().optional(),
			from_date: z.string().optional(),
			to_date: z.string().optional(),
		},
		z.looseObject({
			abandoned_calls: z.number().nullish(),
			agent_email: z.string().nullish(),
			agent_id: z.number().nullish(),
			agent_name: z.string().nullish(),
			agent_success_rate: z.number().nullish(),
			answered_calls: z.number().nullish(),
			available_time_in_campaign: z.string().nullish(),
			average_call_duration: z.string().nullish(),
			campaigns_run: z.number().nullish(),
			connection_rate: z.number().nullish(),
			dialed_calls: z.number().nullish(),
			max_call_duration: z.string().nullish(),
			pause_time: z.string().nullish(),
			total_after_call_work: z.string().nullish(),
			total_call_duration: z.string().nullish(),
			total_cost_incurred: z.number().nullish(),
			total_unanswered_calls: z.number().nullish(),
			total_voicemails_drops: z.number().nullish(),
		}),
		{ query: ['agent_id', 'campaign_id', 'from_date', 'to_date'] },
	),
	'conversationIntelligence.listCalls': define(
		'GET',
		'/v2.1/calls_ai',
		{
			agent_id: z.number().optional(),
			ai_agent_ids: z.array(z.string()).optional(),
			fetch_action_items: z.boolean().optional(),
			fetch_ai_insights: z.boolean().optional(),
			fetch_smart_chapters: z.boolean().optional(),
			fetch_summary: z.boolean().optional(),
			fetch_transcription: z.boolean().optional(),
			from_datetime: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			phone_number: z.number().optional(),
			platform: z.enum(['justcall', 'sales_dialer']).optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			action_items: z.string().nullish(),
			call_moments: z.array(z.string()).nullish(),
			call_score: z.number().nullish(),
			call_score_parameters: z
				.looseObject({
					call_etiquette: z.number().nullish(),
					customer_sentiment_score: z.number().nullish(),
					de_escalation: z.number().nullish(),
					dead_air_time: z.number().nullish(),
					empathy: z.number().nullish(),
					filler_word: z.number().nullish(),
					greetings: z.number().nullish(),
					monologue_duration: z.number().nullish(),
					talk_listen_ratio: z.number().nullish(),
					words_per_minute: z.number().nullish(),
				})
				.nullish(),
			call_sid: z.string().nullish(),
			call_summary: z.string().nullish(),
			call_transcription: z
				.looseObject({
					sentence: z.string().nullish(),
					speaker_id: z.string().nullish(),
					speaker_name: z.string().nullish(),
					timestamp: z
						.looseObject({
							endtime: z.unknown().nullish(),
							starttime: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_sentiment: z.string().nullish(),
			id: z.number().nullish(),
			interaction_stats: z
				.looseObject({
					agent_speak_time: z.number().nullish(),
					customer_speak_time: z.number().nullish(),
					customer_story_duration: z.number().nullish(),
					dead_air_time: z.number().nullish(),
					interactivity_count: z.number().nullish(),
					monologue_duration: z.number().nullish(),
				})
				.nullish(),
			manual_call_score: z.number().nullish(),
			overall_sentiment: z.string().nullish(),
			platform: z.string().nullish(),
			smart_chapters: z
				.array(
					z.looseObject({
						overview: z
							.array(z.looseObject({ conversation: z.unknown().nullish() }))
							.nullish(),
						section: z.string().nullish(),
					}),
				)
				.nullish(),
			tags: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'agent_id',
				'ai_agent_ids',
				'fetch_action_items',
				'fetch_ai_insights',
				'fetch_smart_chapters',
				'fetch_summary',
				'fetch_transcription',
				'from_datetime',
				'order',
				'page',
				'per_page',
				'phone_number',
				'platform',
				'to_datetime',
			],
		},
	),
	'conversationIntelligence.getCall': define(
		'GET',
		'/v2.1/calls_ai/{id}',
		{
			fetch_action_items: z.boolean().optional(),
			fetch_ai_insights: z.boolean().optional(),
			fetch_smart_chapters: z.boolean().optional(),
			fetch_summary: z.boolean().optional(),
			fetch_transcription: z.boolean().optional(),
			id: z.number(),
			platform: z.enum(['justcall', 'sales_dialer']).optional(),
		},
		z.looseObject({
			action_items: z.string().nullish(),
			call_moments: z.array(z.string()).nullish(),
			call_score: z.number().nullish(),
			call_score_parameters: z
				.looseObject({
					call_etiquette: z.number().nullish(),
					customer_sentiment_score: z.number().nullish(),
					de_escalation: z.number().nullish(),
					dead_air_time: z.number().nullish(),
					empathy: z.number().nullish(),
					filler_word: z.number().nullish(),
					greetings: z.number().nullish(),
					monologue_duration: z.number().nullish(),
					talk_listen_ratio: z.number().nullish(),
					words_per_minute: z.number().nullish(),
				})
				.nullish(),
			call_sid: z.string().nullish(),
			call_summary: z.string().nullish(),
			call_transcription: z
				.looseObject({
					sentence: z.string().nullish(),
					speaker_id: z.string().nullish(),
					speaker_name: z.string().nullish(),
					timestamp: z
						.looseObject({
							endtime: z.unknown().nullish(),
							starttime: z.unknown().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			customer_sentiment: z.string().nullish(),
			id: z.number().nullish(),
			interaction_stats: z
				.looseObject({
					agent_speak_time: z.number().nullish(),
					customer_speak_time: z.number().nullish(),
					customer_story_duration: z.number().nullish(),
					dead_air_time: z.number().nullish(),
					interactivity_count: z.number().nullish(),
					monologue_duration: z.number().nullish(),
				})
				.nullish(),
			manual_call_score: z.number().nullish(),
			overall_sentiment: z.string().nullish(),
			platform: z.string().nullish(),
			smart_chapters: z
				.array(
					z.looseObject({
						overview: z
							.array(z.looseObject({ conversation: z.unknown().nullish() }))
							.nullish(),
						section: z.string().nullish(),
					}),
				)
				.nullish(),
			tags: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'fetch_action_items',
				'fetch_ai_insights',
				'fetch_smart_chapters',
				'fetch_summary',
				'fetch_transcription',
				'platform',
			],
		},
	),
	'conversationIntelligence.listMeetings': define(
		'GET',
		'/v2.1/meetings_ai',
		{
			agent_id: z.number().optional(),
			fetch_ai_insights: z.boolean().optional(),
			fetch_smart_chapters: z.boolean().optional(),
			fetch_summary: z.boolean().optional(),
			fetch_transcription: z.boolean().optional(),
			from_datetime: z.string().optional(),
			meeting_id: z.string().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			page: z.number().optional(),
			per_page: z.number().optional(),
			platform: z.enum(['zoom', 'google_meet']).optional(),
			to_datetime: z.string().optional(),
		},
		z.looseObject({
			instance_date: z.string().nullish(),
			instance_duration: z.string().nullish(),
			instance_friendly_duration: z.string().nullish(),
			instance_moments: z.array(z.string()).nullish(),
			instance_sid: z.string().nullish(),
			instance_summary: z.string().nullish(),
			instance_time: z.string().nullish(),
			instance_transcription: z
				.array(
					z.looseObject({
						sentence: z.string().nullish(),
						speaker_id: z.string().nullish(),
						timestamp: z
							.looseObject({
								endtime: z.unknown().nullish(),
								starttime: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			instance_user_date: z.string().nullish(),
			instance_user_time: z.string().nullish(),
			interaction_stats: z
				.looseObject({
					agent_speak_time: z.number().nullish(),
					customer_speak_time: z.number().nullish(),
					customer_story_duration: z.number().nullish(),
					dead_air_time: z.number().nullish(),
					interactivity_count: z.number().nullish(),
					monologue_duration: z.number().nullish(),
				})
				.nullish(),
			invitee_emails: z.array(z.string()).nullish(),
			manual_instance_score: z.number().nullish(),
			meeting_id: z.string().nullish(),
			meeting_title: z.string().nullish(),
			platform: z.string().nullish(),
			sentiment: z.string().nullish(),
			smart_chapters: z
				.array(
					z.looseObject({
						overview: z
							.array(z.looseObject({ conversation: z.unknown().nullish() }))
							.nullish(),
						section: z.string().nullish(),
					}),
				)
				.nullish(),
			speakers: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			tags: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'agent_id',
				'fetch_ai_insights',
				'fetch_smart_chapters',
				'fetch_summary',
				'fetch_transcription',
				'from_datetime',
				'meeting_id',
				'order',
				'page',
				'per_page',
				'platform',
				'to_datetime',
			],
		},
	),
	'conversationIntelligence.getMeeting': define(
		'GET',
		'/v2.1/meetings_ai/{instance_sid}',
		{
			fetch_ai_insights: z.boolean().optional(),
			fetch_smart_chapters: z.boolean().optional(),
			fetch_summary: z.boolean().optional(),
			fetch_transcription: z.boolean().optional(),
			instance_sid: z.string().min(1),
		},
		z.looseObject({
			instance_date: z.string().nullish(),
			instance_duration: z.string().nullish(),
			instance_friendly_duration: z.string().nullish(),
			instance_moments: z.array(z.string()).nullish(),
			instance_sid: z.string().nullish(),
			instance_summary: z.string().nullish(),
			instance_time: z.string().nullish(),
			instance_transcription: z
				.array(
					z.looseObject({
						sentence: z.string().nullish(),
						speaker_id: z.string().nullish(),
						timestamp: z
							.looseObject({
								endtime: z.unknown().nullish(),
								starttime: z.unknown().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			instance_user_date: z.string().nullish(),
			instance_user_time: z.string().nullish(),
			interaction_stats: z
				.looseObject({
					agent_speak_time: z.number().nullish(),
					customer_speak_time: z.number().nullish(),
					customer_story_duration: z.number().nullish(),
					dead_air_time: z.number().nullish(),
					interactivity_count: z.number().nullish(),
					monologue_duration: z.number().nullish(),
				})
				.nullish(),
			invitee_emails: z.array(z.string()).nullish(),
			manual_instance_score: z.number().nullish(),
			meeting_id: z.string().nullish(),
			meeting_title: z.string().nullish(),
			platform: z.string().nullish(),
			sentiment: z.string().nullish(),
			smart_chapters: z
				.array(
					z.looseObject({
						overview: z
							.array(z.looseObject({ conversation: z.unknown().nullish() }))
							.nullish(),
						section: z.string().nullish(),
					}),
				)
				.nullish(),
			speakers: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			tags: z.array(z.string()).nullish(),
		}),
		{
			query: [
				'fetch_ai_insights',
				'fetch_smart_chapters',
				'fetch_summary',
				'fetch_transcription',
			],
		},
	),
	'appointments.listAvailableSlots': define(
		'GET',
		'/v2.1/appointments/available-slots',
		{ calendar_link: z.string(), date: z.string(), timezone: z.string() },
		z.looseObject({
			data: z
				.looseObject({
					available_slots: z
						.array(
							z.looseObject({
								end_time: z.unknown().nullish(),
								start_time: z.unknown().nullish(),
							}),
						)
						.nullish(),
					calendar_id: z.string().nullish(),
					calendar_link: z.string().nullish(),
					calendar_name: z.string().nullish(),
					date: z.string().nullish(),
					timezone: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ query: ['calendar_link', 'date', 'timezone'] },
	),
	'appointments.createAnAppointment': define(
		'POST',
		'/v2.1/appointments',
		{
			body: z.strictObject({
				appointment_customer_date: z.string(),
				appointment_customer_time: z.string(),
				calendar_link: z.string(),
				customer_email: z.string(),
				customer_first_name: z.string(),
				customer_last_name: z.string(),
				customer_number: z.string(),
				customer_timezone: z.string(),
				notes: z.string().optional(),
			}),
		},
		z.looseObject({
			data: z
				.looseObject({
					appointment_customer_date: z.string().nullish(),
					appointment_customer_time: z.string().nullish(),
					appointment_date: z.string().nullish(),
					appointment_time: z.string().nullish(),
					appointment_user_date: z.string().nullish(),
					appointment_user_time: z.string().nullish(),
					booked_via: z.string().nullish(),
					calendar_id: z.string().nullish(),
					calendar_language: z.string().nullish(),
					calendar_link: z.string().nullish(),
					calendar_name: z.string().nullish(),
					created_at: z.string().nullish(),
					customer_email: z.string().nullish(),
					customer_first_name: z.string().nullish(),
					customer_ip_address: z.string().nullish(),
					customer_last_name: z.string().nullish(),
					customer_number: z.string().nullish(),
					customer_slot: z.string().nullish(),
					customer_timezone: z.string().nullish(),
					external_attendees: z.array(z.string()).nullish(),
					id: z.string().nullish(),
					notes: z.string().nullish(),
					shared_with_agents: z
						.array(
							z.looseObject({
								email: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					slot_duration: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					user_slot: z.string().nullish(),
					user_timezone: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{ body: 'body' },
	),
	'appointments.getAnAppointment': define(
		'GET',
		'/v2.1/appointments/{id}',
		{ id: z.union([z.int().positive(), z.string().min(1)]) },
		z.looseObject({
			data: z
				.looseObject({
					appointment_customer_date: z.string().nullish(),
					appointment_customer_time: z.string().nullish(),
					appointment_date: z.string().nullish(),
					appointment_time: z.string().nullish(),
					appointment_user_date: z.string().nullish(),
					appointment_user_time: z.string().nullish(),
					booked_via: z.string().nullish(),
					calendar_id: z.string().nullish(),
					calendar_language: z.string().nullish(),
					calendar_link: z.string().nullish(),
					calendar_name: z.string().nullish(),
					created_at: z.string().nullish(),
					customer_email: z.string().nullish(),
					customer_first_name: z.string().nullish(),
					customer_ip_address: z.string().nullish(),
					customer_last_name: z.string().nullish(),
					customer_number: z.string().nullish(),
					customer_slot: z.string().nullish(),
					customer_timezone: z.string().nullish(),
					external_attendees: z.array(z.string()).nullish(),
					id: z.string().nullish(),
					notes: z.string().nullish(),
					shared_with_agents: z
						.array(
							z.looseObject({
								email: z.unknown().nullish(),
								id: z.unknown().nullish(),
								name: z.unknown().nullish(),
							}),
						)
						.nullish(),
					slot_duration: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					user_slot: z.string().nullish(),
					user_timezone: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		}),
		{},
	),
	'webhookSubscriptions.list': define(
		'GET',
		'/v2.1/webhooks',
		{
			type: z
				.enum([
					'call.completed',
					'call.answered',
					'call.initiated',
					'call.incoming',
					'call.updated',
					'call.enters_queue',
					'call.exits_queue',
					'jc.call_ai_generated',
					'call.voicemail',
					'call.missed',
					'call.ai_voice_agent',
					'sms.sent_received',
					'sms.sent',
					'sms.received',
					'sms.status_updated',
					'sd.call_completed',
					'sd.call_updated',
					'sd.call_ai_generated',
					'whatsapp.message_sent',
					'whatsapp.message_received',
					'whatsapp.message_status_updated',
					'appointment.scheduled',
					'jc.contact_status_updated',
				])
				.optional(),
		},
		z.looseObject({
			count: z.number().nullish(),
			current_page: z.number().nullish(),
			data: z
				.array(
					z.looseObject({
						blacklisted_url_count: z.number().nullish(),
						latest_api_version: z.string().nullish(),
						type: z.string().nullish(),
						url_count: z.number().nullish(),
						warning_url_count: z.number().nullish(),
						webhook_urls: z
							.array(
								z.looseObject({
									api_version: z.unknown().nullish(),
									datetime: z.unknown().nullish(),
									status: z.unknown().nullish(),
									url_id: z.unknown().nullish(),
									webhook_url: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			next_page_link: z.string().nullish(),
			per_page: z.number().nullish(),
			prev_page_link: z.string().nullish(),
			total_count: z.number().nullish(),
		}),
		{ query: ['type'] },
	),
	'webhookSubscriptions.create': define(
		'POST',
		'/v2.1/webhooks',
		{
			body: z.strictObject({
				type: z.enum([
					'call.completed',
					'call.answered',
					'call.initiated',
					'call.incoming',
					'call.updated',
					'call.enters_queue',
					'call.exits_queue',
					'jc.call_ai_generated',
					'call.voicemail',
					'call.missed',
					'call.ai_voice_agent',
					'sms.sent_received',
					'sms.sent',
					'sms.received',
					'sms.status_updated',
					'sd.call_completed',
					'sd.call_updated',
					'sd.call_ai_generated',
					'whatsapp.message_sent',
					'whatsapp.message_received',
					'whatsapp.message_status_updated',
					'appointment.scheduled',
					'jc.contact_status_updated',
				]),
				webhook_url: z.string(),
			}),
		},
		z.looseObject({
			blacklisted_url_count: z.number().nullish(),
			latest_api_version: z.string().nullish(),
			type: z.string().nullish(),
			url_count: z.number().nullish(),
			warning_url_count: z.number().nullish(),
			webhook_urls: z
				.array(
					z.looseObject({
						api_version: z.string().nullish(),
						datetime: z.string().nullish(),
						status: z.string().nullish(),
						url_id: z.string().nullish(),
						webhook_url: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{ body: 'body' },
	),
	'webhookSubscriptions.delete': define(
		'DELETE',
		'/v2.1/webhooks/url/{url_id}',
		{ url_id: z.string().min(1) },
		z.looseObject({
			blacklisted_url_count: z.number().nullish(),
			latest_api_version: z.string().nullish(),
			type: z.string().nullish(),
			url_count: z.number().nullish(),
			warning_url_count: z.number().nullish(),
			webhook_urls: z
				.array(
					z.looseObject({
						api_version: z.string().nullish(),
						datetime: z.string().nullish(),
						status: z.string().nullish(),
						url_id: z.string().nullish(),
						webhook_url: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		{},
	),
} as const;
export const endpoints = {
	calls: {
		list: operations['calls.list'].endpoint,
		get: operations['calls.get'].endpoint,
		update: operations['calls.update'].endpoint,
		getCallJourney: operations['calls.getCallJourney'].endpoint,
		getVoiceAgentData: operations['calls.getVoiceAgentData'].endpoint,
	},
	contacts: {
		list: operations['contacts.list'].endpoint,
		create: operations['contacts.create'].endpoint,
		update: operations['contacts.update'].endpoint,
		delete: operations['contacts.delete'].endpoint,
		get: operations['contacts.get'].endpoint,
		updateContactStatus: operations['contacts.updateContactStatus'].endpoint,
		bulkAddContactsToBlacklist:
			operations['contacts.bulkAddContactsToBlacklist'].endpoint,
		listBlacklistContacts:
			operations['contacts.listBlacklistContacts'].endpoint,
	},
	phoneNumbers: {
		listAllPhoneNumbers:
			operations['phoneNumbers.listAllPhoneNumbers'].endpoint,
		getAPhoneNumber: operations['phoneNumbers.getAPhoneNumber'].endpoint,
		detectIncomingNumber:
			operations['phoneNumbers.detectIncomingNumber'].endpoint,
	},
	rcs: {
		list: operations['rcs.list'].endpoint,
		get: operations['rcs.get'].endpoint,
		sendMessage: operations['rcs.sendMessage'].endpoint,
		listRCSSenders: operations['rcs.listRCSSenders'].endpoint,
	},
	rcsTemplates: {
		listAllTemplates: operations['rcsTemplates.listAllTemplates'].endpoint,
		createACardTemplate:
			operations['rcsTemplates.createACardTemplate'].endpoint,
		createACarouselTemplate:
			operations['rcsTemplates.createACarouselTemplate'].endpoint,
		createAMediaTemplate:
			operations['rcsTemplates.createAMediaTemplate'].endpoint,
		createATextTemplate:
			operations['rcsTemplates.createATextTemplate'].endpoint,
	},
	specialDates: {
		listAllSpecialDates:
			operations['specialDates.listAllSpecialDates'].endpoint,
		createASpecialDate: operations['specialDates.createASpecialDate'].endpoint,
		deleteASpecialDate: operations['specialDates.deleteASpecialDate'].endpoint,
		getASpecialDate: operations['specialDates.getASpecialDate'].endpoint,
		updateASpecialDate: operations['specialDates.updateASpecialDate'].endpoint,
	},
	callAnalytics: {
		accountAnalytics: operations['callAnalytics.accountAnalytics'].endpoint,
		agentAnalytics: operations['callAnalytics.agentAnalytics'].endpoint,
		numberAnalytics: operations['callAnalytics.numberAnalytics'].endpoint,
	},
	sms: {
		list: operations['sms.list'].endpoint,
		get: operations['sms.get'].endpoint,
		checkReply: operations['sms.checkReply'].endpoint,
		send: operations['sms.send'].endpoint,
	},
	smsTags: {
		listAllTags: operations['smsTags.listAllTags'].endpoint,
		createATag: operations['smsTags.createATag'].endpoint,
		getATag: operations['smsTags.getATag'].endpoint,
		deleteATag: operations['smsTags.deleteATag'].endpoint,
	},
	smsThreads: {
		listAllThreads: operations['smsThreads.listAllThreads'].endpoint,
		getAThread: operations['smsThreads.getAThread'].endpoint,
		addTagToThread: operations['smsThreads.addTagToThread'].endpoint,
		removeTagFromThread: operations['smsThreads.removeTagFromThread'].endpoint,
	},
	smsGroups: {
		listAllGroups: operations['smsGroups.listAllGroups'].endpoint,
		createAGroup: operations['smsGroups.createAGroup'].endpoint,
		getAGroup: operations['smsGroups.getAGroup'].endpoint,
		deleteAGroup: operations['smsGroups.deleteAGroup'].endpoint,
		listGroupMessages: operations['smsGroups.listGroupMessages'].endpoint,
		sendMessageInAGroup: operations['smsGroups.sendMessageInAGroup'].endpoint,
		getAGroupMessage: operations['smsGroups.getAGroupMessage'].endpoint,
		addMembersToAGroup: operations['smsGroups.addMembersToAGroup'].endpoint,
		removeMembersFromAGroup:
			operations['smsGroups.removeMembersFromAGroup'].endpoint,
	},
	userGroups: {
		listAllUserGroups: operations['userGroups.listAllUserGroups'].endpoint,
		createAUserGroup: operations['userGroups.createAUserGroup'].endpoint,
		getAUserGroup: operations['userGroups.getAUserGroup'].endpoint,
		updateAUserGroup: operations['userGroups.updateAUserGroup'].endpoint,
		deleteAUserGroup: operations['userGroups.deleteAUserGroup'].endpoint,
		addMembersToAUserGroup:
			operations['userGroups.addMembersToAUserGroup'].endpoint,
		removeMembersFromAUserGroup:
			operations['userGroups.removeMembersFromAUserGroup'].endpoint,
	},
	users: {
		list: operations['users.list'].endpoint,
		get: operations['users.get'].endpoint,
		updateUserAvailability: operations['users.updateUserAvailability'].endpoint,
	},
	voiceAgents: {
		listAllVoiceAgents: operations['voiceAgents.listAllVoiceAgents'].endpoint,
		initiateACall: operations['voiceAgents.initiateACall'].endpoint,
	},
	whatsapp: {
		list: operations['whatsapp.list'].endpoint,
		get: operations['whatsapp.get'].endpoint,
		sendMessage: operations['whatsapp.sendMessage'].endpoint,
		checkMessageReply: operations['whatsapp.checkMessageReply'].endpoint,
	},
	whatsappTemplates: {
		listAllTemplates: operations['whatsappTemplates.listAllTemplates'].endpoint,
	},
	dialerCalls: {
		list: operations['dialerCalls.list'].endpoint,
		get: operations['dialerCalls.get'].endpoint,
	},
	dialerCampaigns: {
		listAllCampaigns: operations['dialerCampaigns.listAllCampaigns'].endpoint,
		createCampaign: operations['dialerCampaigns.createCampaign'].endpoint,
		getACampaign: operations['dialerCampaigns.getACampaign'].endpoint,
		updateCampaign: operations['dialerCampaigns.updateCampaign'].endpoint,
		listCampaignContacts:
			operations['dialerCampaigns.listCampaignContacts'].endpoint,
		addContactToACampaign:
			operations['dialerCampaigns.addContactToACampaign'].endpoint,
		removeContactFromACampaign:
			operations['dialerCampaigns.removeContactFromACampaign'].endpoint,
		updateContactsTimeZone:
			operations['dialerCampaigns.updateContactsTimeZone'].endpoint,
	},
	dialerContacts: {
		list: operations['dialerContacts.list'].endpoint,
		create: operations['dialerContacts.create'].endpoint,
		get: operations['dialerContacts.get'].endpoint,
		update: operations['dialerContacts.update'].endpoint,
		delete: operations['dialerContacts.delete'].endpoint,
		bulkImportContacts:
			operations['dialerContacts.bulkImportContacts'].endpoint,
		getBulkImportStatus:
			operations['dialerContacts.getBulkImportStatus'].endpoint,
		bulkAddContactsToDNCA:
			operations['dialerContacts.bulkAddContactsToDNCA'].endpoint,
		listContactCustomFields:
			operations['dialerContacts.listContactCustomFields'].endpoint,
		bulkDeleteContacts:
			operations['dialerContacts.bulkDeleteContacts'].endpoint,
	},
	dialerAnalytics: {
		agentAnalytics: operations['dialerAnalytics.agentAnalytics'].endpoint,
	},
	conversationIntelligence: {
		listCalls: operations['conversationIntelligence.listCalls'].endpoint,
		getCall: operations['conversationIntelligence.getCall'].endpoint,
		listMeetings: operations['conversationIntelligence.listMeetings'].endpoint,
		getMeeting: operations['conversationIntelligence.getMeeting'].endpoint,
	},
	appointments: {
		listAvailableSlots: operations['appointments.listAvailableSlots'].endpoint,
		createAnAppointment:
			operations['appointments.createAnAppointment'].endpoint,
		getAnAppointment: operations['appointments.getAnAppointment'].endpoint,
	},
	webhookSubscriptions: {
		list: operations['webhookSubscriptions.list'].endpoint,
		create: operations['webhookSubscriptions.create'].endpoint,
		delete: operations['webhookSubscriptions.delete'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'calls.list': {
		input: operations['calls.list'].input,
		output: operations['calls.list'].output,
	},
	'calls.get': {
		input: operations['calls.get'].input,
		output: operations['calls.get'].output,
	},
	'calls.update': {
		input: operations['calls.update'].input,
		output: operations['calls.update'].output,
	},
	'calls.getCallJourney': {
		input: operations['calls.getCallJourney'].input,
		output: operations['calls.getCallJourney'].output,
	},
	'calls.getVoiceAgentData': {
		input: operations['calls.getVoiceAgentData'].input,
		output: operations['calls.getVoiceAgentData'].output,
	},
	'contacts.list': {
		input: operations['contacts.list'].input,
		output: operations['contacts.list'].output,
	},
	'contacts.create': {
		input: operations['contacts.create'].input,
		output: operations['contacts.create'].output,
	},
	'contacts.update': {
		input: operations['contacts.update'].input,
		output: operations['contacts.update'].output,
	},
	'contacts.delete': {
		input: operations['contacts.delete'].input,
		output: operations['contacts.delete'].output,
	},
	'contacts.get': {
		input: operations['contacts.get'].input,
		output: operations['contacts.get'].output,
	},
	'contacts.updateContactStatus': {
		input: operations['contacts.updateContactStatus'].input,
		output: operations['contacts.updateContactStatus'].output,
	},
	'contacts.bulkAddContactsToBlacklist': {
		input: operations['contacts.bulkAddContactsToBlacklist'].input,
		output: operations['contacts.bulkAddContactsToBlacklist'].output,
	},
	'contacts.listBlacklistContacts': {
		input: operations['contacts.listBlacklistContacts'].input,
		output: operations['contacts.listBlacklistContacts'].output,
	},
	'phoneNumbers.listAllPhoneNumbers': {
		input: operations['phoneNumbers.listAllPhoneNumbers'].input,
		output: operations['phoneNumbers.listAllPhoneNumbers'].output,
	},
	'phoneNumbers.getAPhoneNumber': {
		input: operations['phoneNumbers.getAPhoneNumber'].input,
		output: operations['phoneNumbers.getAPhoneNumber'].output,
	},
	'phoneNumbers.detectIncomingNumber': {
		input: operations['phoneNumbers.detectIncomingNumber'].input,
		output: operations['phoneNumbers.detectIncomingNumber'].output,
	},
	'rcs.list': {
		input: operations['rcs.list'].input,
		output: operations['rcs.list'].output,
	},
	'rcs.get': {
		input: operations['rcs.get'].input,
		output: operations['rcs.get'].output,
	},
	'rcs.sendMessage': {
		input: operations['rcs.sendMessage'].input,
		output: operations['rcs.sendMessage'].output,
	},
	'rcsTemplates.listAllTemplates': {
		input: operations['rcsTemplates.listAllTemplates'].input,
		output: operations['rcsTemplates.listAllTemplates'].output,
	},
	'rcsTemplates.createACardTemplate': {
		input: operations['rcsTemplates.createACardTemplate'].input,
		output: operations['rcsTemplates.createACardTemplate'].output,
	},
	'rcsTemplates.createACarouselTemplate': {
		input: operations['rcsTemplates.createACarouselTemplate'].input,
		output: operations['rcsTemplates.createACarouselTemplate'].output,
	},
	'rcsTemplates.createAMediaTemplate': {
		input: operations['rcsTemplates.createAMediaTemplate'].input,
		output: operations['rcsTemplates.createAMediaTemplate'].output,
	},
	'rcsTemplates.createATextTemplate': {
		input: operations['rcsTemplates.createATextTemplate'].input,
		output: operations['rcsTemplates.createATextTemplate'].output,
	},
	'rcs.listRCSSenders': {
		input: operations['rcs.listRCSSenders'].input,
		output: operations['rcs.listRCSSenders'].output,
	},
	'specialDates.listAllSpecialDates': {
		input: operations['specialDates.listAllSpecialDates'].input,
		output: operations['specialDates.listAllSpecialDates'].output,
	},
	'specialDates.createASpecialDate': {
		input: operations['specialDates.createASpecialDate'].input,
		output: operations['specialDates.createASpecialDate'].output,
	},
	'specialDates.deleteASpecialDate': {
		input: operations['specialDates.deleteASpecialDate'].input,
		output: operations['specialDates.deleteASpecialDate'].output,
	},
	'specialDates.getASpecialDate': {
		input: operations['specialDates.getASpecialDate'].input,
		output: operations['specialDates.getASpecialDate'].output,
	},
	'specialDates.updateASpecialDate': {
		input: operations['specialDates.updateASpecialDate'].input,
		output: operations['specialDates.updateASpecialDate'].output,
	},
	'callAnalytics.accountAnalytics': {
		input: operations['callAnalytics.accountAnalytics'].input,
		output: operations['callAnalytics.accountAnalytics'].output,
	},
	'callAnalytics.agentAnalytics': {
		input: operations['callAnalytics.agentAnalytics'].input,
		output: operations['callAnalytics.agentAnalytics'].output,
	},
	'callAnalytics.numberAnalytics': {
		input: operations['callAnalytics.numberAnalytics'].input,
		output: operations['callAnalytics.numberAnalytics'].output,
	},
	'sms.list': {
		input: operations['sms.list'].input,
		output: operations['sms.list'].output,
	},
	'sms.get': {
		input: operations['sms.get'].input,
		output: operations['sms.get'].output,
	},
	'sms.checkReply': {
		input: operations['sms.checkReply'].input,
		output: operations['sms.checkReply'].output,
	},
	'sms.send': {
		input: operations['sms.send'].input,
		output: operations['sms.send'].output,
	},
	'smsTags.listAllTags': {
		input: operations['smsTags.listAllTags'].input,
		output: operations['smsTags.listAllTags'].output,
	},
	'smsTags.createATag': {
		input: operations['smsTags.createATag'].input,
		output: operations['smsTags.createATag'].output,
	},
	'smsTags.getATag': {
		input: operations['smsTags.getATag'].input,
		output: operations['smsTags.getATag'].output,
	},
	'smsTags.deleteATag': {
		input: operations['smsTags.deleteATag'].input,
		output: operations['smsTags.deleteATag'].output,
	},
	'smsThreads.listAllThreads': {
		input: operations['smsThreads.listAllThreads'].input,
		output: operations['smsThreads.listAllThreads'].output,
	},
	'smsThreads.getAThread': {
		input: operations['smsThreads.getAThread'].input,
		output: operations['smsThreads.getAThread'].output,
	},
	'smsThreads.addTagToThread': {
		input: operations['smsThreads.addTagToThread'].input,
		output: operations['smsThreads.addTagToThread'].output,
	},
	'smsThreads.removeTagFromThread': {
		input: operations['smsThreads.removeTagFromThread'].input,
		output: operations['smsThreads.removeTagFromThread'].output,
	},
	'smsGroups.listAllGroups': {
		input: operations['smsGroups.listAllGroups'].input,
		output: operations['smsGroups.listAllGroups'].output,
	},
	'smsGroups.createAGroup': {
		input: operations['smsGroups.createAGroup'].input,
		output: operations['smsGroups.createAGroup'].output,
	},
	'smsGroups.getAGroup': {
		input: operations['smsGroups.getAGroup'].input,
		output: operations['smsGroups.getAGroup'].output,
	},
	'smsGroups.deleteAGroup': {
		input: operations['smsGroups.deleteAGroup'].input,
		output: operations['smsGroups.deleteAGroup'].output,
	},
	'smsGroups.listGroupMessages': {
		input: operations['smsGroups.listGroupMessages'].input,
		output: operations['smsGroups.listGroupMessages'].output,
	},
	'smsGroups.sendMessageInAGroup': {
		input: operations['smsGroups.sendMessageInAGroup'].input,
		output: operations['smsGroups.sendMessageInAGroup'].output,
	},
	'smsGroups.getAGroupMessage': {
		input: operations['smsGroups.getAGroupMessage'].input,
		output: operations['smsGroups.getAGroupMessage'].output,
	},
	'smsGroups.addMembersToAGroup': {
		input: operations['smsGroups.addMembersToAGroup'].input,
		output: operations['smsGroups.addMembersToAGroup'].output,
	},
	'smsGroups.removeMembersFromAGroup': {
		input: operations['smsGroups.removeMembersFromAGroup'].input,
		output: operations['smsGroups.removeMembersFromAGroup'].output,
	},
	'userGroups.listAllUserGroups': {
		input: operations['userGroups.listAllUserGroups'].input,
		output: operations['userGroups.listAllUserGroups'].output,
	},
	'userGroups.createAUserGroup': {
		input: operations['userGroups.createAUserGroup'].input,
		output: operations['userGroups.createAUserGroup'].output,
	},
	'userGroups.getAUserGroup': {
		input: operations['userGroups.getAUserGroup'].input,
		output: operations['userGroups.getAUserGroup'].output,
	},
	'userGroups.updateAUserGroup': {
		input: operations['userGroups.updateAUserGroup'].input,
		output: operations['userGroups.updateAUserGroup'].output,
	},
	'userGroups.deleteAUserGroup': {
		input: operations['userGroups.deleteAUserGroup'].input,
		output: operations['userGroups.deleteAUserGroup'].output,
	},
	'userGroups.addMembersToAUserGroup': {
		input: operations['userGroups.addMembersToAUserGroup'].input,
		output: operations['userGroups.addMembersToAUserGroup'].output,
	},
	'userGroups.removeMembersFromAUserGroup': {
		input: operations['userGroups.removeMembersFromAUserGroup'].input,
		output: operations['userGroups.removeMembersFromAUserGroup'].output,
	},
	'users.list': {
		input: operations['users.list'].input,
		output: operations['users.list'].output,
	},
	'users.get': {
		input: operations['users.get'].input,
		output: operations['users.get'].output,
	},
	'users.updateUserAvailability': {
		input: operations['users.updateUserAvailability'].input,
		output: operations['users.updateUserAvailability'].output,
	},
	'voiceAgents.listAllVoiceAgents': {
		input: operations['voiceAgents.listAllVoiceAgents'].input,
		output: operations['voiceAgents.listAllVoiceAgents'].output,
	},
	'voiceAgents.initiateACall': {
		input: operations['voiceAgents.initiateACall'].input,
		output: operations['voiceAgents.initiateACall'].output,
	},
	'whatsapp.list': {
		input: operations['whatsapp.list'].input,
		output: operations['whatsapp.list'].output,
	},
	'whatsapp.get': {
		input: operations['whatsapp.get'].input,
		output: operations['whatsapp.get'].output,
	},
	'whatsapp.sendMessage': {
		input: operations['whatsapp.sendMessage'].input,
		output: operations['whatsapp.sendMessage'].output,
	},
	'whatsappTemplates.listAllTemplates': {
		input: operations['whatsappTemplates.listAllTemplates'].input,
		output: operations['whatsappTemplates.listAllTemplates'].output,
	},
	'whatsapp.checkMessageReply': {
		input: operations['whatsapp.checkMessageReply'].input,
		output: operations['whatsapp.checkMessageReply'].output,
	},
	'dialerCalls.list': {
		input: operations['dialerCalls.list'].input,
		output: operations['dialerCalls.list'].output,
	},
	'dialerCalls.get': {
		input: operations['dialerCalls.get'].input,
		output: operations['dialerCalls.get'].output,
	},
	'dialerCampaigns.listAllCampaigns': {
		input: operations['dialerCampaigns.listAllCampaigns'].input,
		output: operations['dialerCampaigns.listAllCampaigns'].output,
	},
	'dialerCampaigns.createCampaign': {
		input: operations['dialerCampaigns.createCampaign'].input,
		output: operations['dialerCampaigns.createCampaign'].output,
	},
	'dialerCampaigns.getACampaign': {
		input: operations['dialerCampaigns.getACampaign'].input,
		output: operations['dialerCampaigns.getACampaign'].output,
	},
	'dialerCampaigns.updateCampaign': {
		input: operations['dialerCampaigns.updateCampaign'].input,
		output: operations['dialerCampaigns.updateCampaign'].output,
	},
	'dialerCampaigns.listCampaignContacts': {
		input: operations['dialerCampaigns.listCampaignContacts'].input,
		output: operations['dialerCampaigns.listCampaignContacts'].output,
	},
	'dialerCampaigns.addContactToACampaign': {
		input: operations['dialerCampaigns.addContactToACampaign'].input,
		output: operations['dialerCampaigns.addContactToACampaign'].output,
	},
	'dialerCampaigns.removeContactFromACampaign': {
		input: operations['dialerCampaigns.removeContactFromACampaign'].input,
		output: operations['dialerCampaigns.removeContactFromACampaign'].output,
	},
	'dialerContacts.list': {
		input: operations['dialerContacts.list'].input,
		output: operations['dialerContacts.list'].output,
	},
	'dialerContacts.create': {
		input: operations['dialerContacts.create'].input,
		output: operations['dialerContacts.create'].output,
	},
	'dialerContacts.get': {
		input: operations['dialerContacts.get'].input,
		output: operations['dialerContacts.get'].output,
	},
	'dialerContacts.update': {
		input: operations['dialerContacts.update'].input,
		output: operations['dialerContacts.update'].output,
	},
	'dialerContacts.delete': {
		input: operations['dialerContacts.delete'].input,
		output: operations['dialerContacts.delete'].output,
	},
	'dialerContacts.bulkImportContacts': {
		input: operations['dialerContacts.bulkImportContacts'].input,
		output: operations['dialerContacts.bulkImportContacts'].output,
	},
	'dialerContacts.getBulkImportStatus': {
		input: operations['dialerContacts.getBulkImportStatus'].input,
		output: operations['dialerContacts.getBulkImportStatus'].output,
	},
	'dialerContacts.bulkAddContactsToDNCA': {
		input: operations['dialerContacts.bulkAddContactsToDNCA'].input,
		output: operations['dialerContacts.bulkAddContactsToDNCA'].output,
	},
	'dialerContacts.listContactCustomFields': {
		input: operations['dialerContacts.listContactCustomFields'].input,
		output: operations['dialerContacts.listContactCustomFields'].output,
	},
	'dialerCampaigns.updateContactsTimeZone': {
		input: operations['dialerCampaigns.updateContactsTimeZone'].input,
		output: operations['dialerCampaigns.updateContactsTimeZone'].output,
	},
	'dialerContacts.bulkDeleteContacts': {
		input: operations['dialerContacts.bulkDeleteContacts'].input,
		output: operations['dialerContacts.bulkDeleteContacts'].output,
	},
	'dialerAnalytics.agentAnalytics': {
		input: operations['dialerAnalytics.agentAnalytics'].input,
		output: operations['dialerAnalytics.agentAnalytics'].output,
	},
	'conversationIntelligence.listCalls': {
		input: operations['conversationIntelligence.listCalls'].input,
		output: operations['conversationIntelligence.listCalls'].output,
	},
	'conversationIntelligence.getCall': {
		input: operations['conversationIntelligence.getCall'].input,
		output: operations['conversationIntelligence.getCall'].output,
	},
	'conversationIntelligence.listMeetings': {
		input: operations['conversationIntelligence.listMeetings'].input,
		output: operations['conversationIntelligence.listMeetings'].output,
	},
	'conversationIntelligence.getMeeting': {
		input: operations['conversationIntelligence.getMeeting'].input,
		output: operations['conversationIntelligence.getMeeting'].output,
	},
	'appointments.listAvailableSlots': {
		input: operations['appointments.listAvailableSlots'].input,
		output: operations['appointments.listAvailableSlots'].output,
	},
	'appointments.createAnAppointment': {
		input: operations['appointments.createAnAppointment'].input,
		output: operations['appointments.createAnAppointment'].output,
	},
	'appointments.getAnAppointment': {
		input: operations['appointments.getAnAppointment'].input,
		output: operations['appointments.getAnAppointment'].output,
	},
	'webhookSubscriptions.list': {
		input: operations['webhookSubscriptions.list'].input,
		output: operations['webhookSubscriptions.list'].output,
	},
	'webhookSubscriptions.create': {
		input: operations['webhookSubscriptions.create'].input,
		output: operations['webhookSubscriptions.create'].output,
	},
	'webhookSubscriptions.delete': {
		input: operations['webhookSubscriptions.delete'].input,
		output: operations['webhookSubscriptions.delete'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'calls.list': { riskLevel: 'read', description: 'List all calls.' },
	'calls.get': { riskLevel: 'read', description: 'Get a call.' },
	'calls.update': { riskLevel: 'write', description: 'Update a call.' },
	'calls.getCallJourney': {
		riskLevel: 'read',
		description: 'Get call journey.',
	},
	'calls.getVoiceAgentData': {
		riskLevel: 'read',
		description: 'Get voice agent data.',
	},
	'contacts.list': { riskLevel: 'read', description: 'List all contacts.' },
	'contacts.create': { riskLevel: 'write', description: 'Create contact.' },
	'contacts.update': { riskLevel: 'write', description: 'Update contact.' },
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete contact.',
	},
	'contacts.get': { riskLevel: 'read', description: 'Get a contact.' },
	'contacts.updateContactStatus': {
		riskLevel: 'destructive',
		description: 'Update contact status.',
	},
	'contacts.bulkAddContactsToBlacklist': {
		riskLevel: 'destructive',
		description: 'Bulk add contacts to blacklist.',
	},
	'contacts.listBlacklistContacts': {
		riskLevel: 'read',
		description: 'List blacklist contacts.',
	},
	'phoneNumbers.listAllPhoneNumbers': {
		riskLevel: 'read',
		description: 'List all phone numbers.',
	},
	'phoneNumbers.getAPhoneNumber': {
		riskLevel: 'read',
		description: 'Get a phone number.',
	},
	'phoneNumbers.detectIncomingNumber': {
		riskLevel: 'read',
		description: 'Detect incoming number.',
	},
	'rcs.list': { riskLevel: 'read', description: 'List all messages.' },
	'rcs.get': { riskLevel: 'read', description: 'Get a message.' },
	'rcs.sendMessage': { riskLevel: 'destructive', description: 'Send message.' },
	'rcsTemplates.listAllTemplates': {
		riskLevel: 'read',
		description: 'List all templates.',
	},
	'rcsTemplates.createACardTemplate': {
		riskLevel: 'destructive',
		description: 'Create a card template.',
	},
	'rcsTemplates.createACarouselTemplate': {
		riskLevel: 'destructive',
		description: 'Create a carousel template.',
	},
	'rcsTemplates.createAMediaTemplate': {
		riskLevel: 'destructive',
		description: 'Create a media template.',
	},
	'rcsTemplates.createATextTemplate': {
		riskLevel: 'destructive',
		description: 'Create a text template.',
	},
	'rcs.listRCSSenders': { riskLevel: 'read', description: 'List RCS senders.' },
	'specialDates.listAllSpecialDates': {
		riskLevel: 'read',
		description: 'List all special dates.',
	},
	'specialDates.createASpecialDate': {
		riskLevel: 'write',
		description: 'Create a special date.',
	},
	'specialDates.deleteASpecialDate': {
		riskLevel: 'destructive',
		description: 'Delete a special date.',
	},
	'specialDates.getASpecialDate': {
		riskLevel: 'read',
		description: 'Get a special date.',
	},
	'specialDates.updateASpecialDate': {
		riskLevel: 'write',
		description: 'Update a special date.',
	},
	'callAnalytics.accountAnalytics': {
		riskLevel: 'read',
		description: 'Account analytics.',
	},
	'callAnalytics.agentAnalytics': {
		riskLevel: 'read',
		description: 'Agent analytics.',
	},
	'callAnalytics.numberAnalytics': {
		riskLevel: 'read',
		description: 'Number analytics.',
	},
	'sms.list': { riskLevel: 'read', description: 'List all texts.' },
	'sms.get': { riskLevel: 'read', description: 'Get a text.' },
	'sms.checkReply': { riskLevel: 'read', description: 'Check reply.' },
	'sms.send': { riskLevel: 'destructive', description: 'Send SMS/MMS.' },
	'smsTags.listAllTags': { riskLevel: 'read', description: 'List all tags.' },
	'smsTags.createATag': { riskLevel: 'write', description: 'Create a tag.' },
	'smsTags.getATag': { riskLevel: 'read', description: 'Get a tag.' },
	'smsTags.deleteATag': {
		riskLevel: 'destructive',
		description: 'Delete a tag.',
	},
	'smsThreads.listAllThreads': {
		riskLevel: 'read',
		description: 'List all threads.',
	},
	'smsThreads.getAThread': { riskLevel: 'read', description: 'Get a thread.' },
	'smsThreads.addTagToThread': {
		riskLevel: 'write',
		description: 'Add tag to thread.',
	},
	'smsThreads.removeTagFromThread': {
		riskLevel: 'destructive',
		description: 'Remove tag from thread.',
	},
	'smsGroups.listAllGroups': {
		riskLevel: 'read',
		description: 'List all groups.',
	},
	'smsGroups.createAGroup': {
		riskLevel: 'destructive',
		description: 'Create a group.',
	},
	'smsGroups.getAGroup': { riskLevel: 'read', description: 'Get a group.' },
	'smsGroups.deleteAGroup': {
		riskLevel: 'destructive',
		description: 'Delete a group.',
	},
	'smsGroups.listGroupMessages': {
		riskLevel: 'read',
		description: 'List group messages.',
	},
	'smsGroups.sendMessageInAGroup': {
		riskLevel: 'destructive',
		description: 'Send message in a group.',
	},
	'smsGroups.getAGroupMessage': {
		riskLevel: 'read',
		description: 'Get a group message.',
	},
	'smsGroups.addMembersToAGroup': {
		riskLevel: 'write',
		description: 'Add members to a group.',
	},
	'smsGroups.removeMembersFromAGroup': {
		riskLevel: 'destructive',
		description: 'Remove members from a group.',
	},
	'userGroups.listAllUserGroups': {
		riskLevel: 'read',
		description: 'List all user groups.',
	},
	'userGroups.createAUserGroup': {
		riskLevel: 'write',
		description: 'Create a user group.',
	},
	'userGroups.getAUserGroup': {
		riskLevel: 'read',
		description: 'Get a user group.',
	},
	'userGroups.updateAUserGroup': {
		riskLevel: 'write',
		description: 'Update a user group.',
	},
	'userGroups.deleteAUserGroup': {
		riskLevel: 'destructive',
		description: 'Delete a user group.',
	},
	'userGroups.addMembersToAUserGroup': {
		riskLevel: 'write',
		description: 'Add members to a user group.',
	},
	'userGroups.removeMembersFromAUserGroup': {
		riskLevel: 'destructive',
		description: 'Remove members from a user group.',
	},
	'users.list': { riskLevel: 'read', description: 'List all users.' },
	'users.get': { riskLevel: 'read', description: 'Get a user.' },
	'users.updateUserAvailability': {
		riskLevel: 'write',
		description: 'Update user availability.',
	},
	'voiceAgents.listAllVoiceAgents': {
		riskLevel: 'read',
		description: 'List all voice agents.',
	},
	'voiceAgents.initiateACall': {
		riskLevel: 'destructive',
		description: 'Initiate a call.',
	},
	'whatsapp.list': { riskLevel: 'read', description: 'List all messages.' },
	'whatsapp.get': { riskLevel: 'read', description: 'Get a message.' },
	'whatsapp.sendMessage': {
		riskLevel: 'destructive',
		description: 'Send message.',
	},
	'whatsappTemplates.listAllTemplates': {
		riskLevel: 'read',
		description: 'List all templates.',
	},
	'whatsapp.checkMessageReply': {
		riskLevel: 'read',
		description: 'Check message reply.',
	},
	'dialerCalls.list': { riskLevel: 'read', description: 'List all calls.' },
	'dialerCalls.get': { riskLevel: 'read', description: 'Get a call.' },
	'dialerCampaigns.listAllCampaigns': {
		riskLevel: 'read',
		description: 'List all campaigns.',
	},
	'dialerCampaigns.createCampaign': {
		riskLevel: 'destructive',
		description: 'Create campaign.',
	},
	'dialerCampaigns.getACampaign': {
		riskLevel: 'read',
		description: 'Get a campaign.',
	},
	'dialerCampaigns.updateCampaign': {
		riskLevel: 'destructive',
		description: 'Update campaign.',
	},
	'dialerCampaigns.listCampaignContacts': {
		riskLevel: 'read',
		description: 'List campaign contacts.',
	},
	'dialerCampaigns.addContactToACampaign': {
		riskLevel: 'destructive',
		description: 'Add contact to a campaign.',
	},
	'dialerCampaigns.removeContactFromACampaign': {
		riskLevel: 'destructive',
		description: 'Remove contact from a campaign.',
	},
	'dialerContacts.list': {
		riskLevel: 'read',
		description: 'List all contacts.',
	},
	'dialerContacts.create': {
		riskLevel: 'write',
		description: 'Create contact.',
	},
	'dialerContacts.get': { riskLevel: 'read', description: 'Get a contact.' },
	'dialerContacts.update': {
		riskLevel: 'write',
		description: 'Update contact.',
	},
	'dialerContacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete contact.',
	},
	'dialerContacts.bulkImportContacts': {
		riskLevel: 'destructive',
		description: 'Bulk import contacts.',
	},
	'dialerContacts.getBulkImportStatus': {
		riskLevel: 'read',
		description: 'Get bulk import status.',
	},
	'dialerContacts.bulkAddContactsToDNCA': {
		riskLevel: 'destructive',
		description: 'Bulk Add Contacts to DNCA.',
	},
	'dialerContacts.listContactCustomFields': {
		riskLevel: 'read',
		description: 'List contact custom fields.',
	},
	'dialerCampaigns.updateContactsTimeZone': {
		riskLevel: 'destructive',
		description: 'Update contacts time zone.',
	},
	'dialerContacts.bulkDeleteContacts': {
		riskLevel: 'destructive',
		description: 'Bulk Delete Contacts.',
	},
	'dialerAnalytics.agentAnalytics': {
		riskLevel: 'read',
		description: 'Agent analytics.',
	},
	'conversationIntelligence.listCalls': {
		riskLevel: 'read',
		description: 'List calls AI data.',
	},
	'conversationIntelligence.getCall': {
		riskLevel: 'read',
		description: 'Get AI data.',
	},
	'conversationIntelligence.listMeetings': {
		riskLevel: 'read',
		description: 'List meetings AI data.',
	},
	'conversationIntelligence.getMeeting': {
		riskLevel: 'read',
		description: 'Get AI data.',
	},
	'appointments.listAvailableSlots': {
		riskLevel: 'read',
		description: 'List available slots.',
	},
	'appointments.createAnAppointment': {
		riskLevel: 'destructive',
		description: 'Create an appointment.',
	},
	'appointments.getAnAppointment': {
		riskLevel: 'read',
		description: 'Get an appointment.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description: 'List subscribed webhooks.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description: 'Add URL to webhook.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Remove URL from webhook.',
	},
} as const;
