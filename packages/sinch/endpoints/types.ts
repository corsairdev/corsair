import { z } from 'zod';

export const sinchEndpointInputSchemas = {
	'apps.listApps': z.strictObject({}),
	'messages.sendMessage': z.strictObject({
		body: z.strictObject({
			app_id: z.string().min(1),
			callback_url: z.string().min(1).optional(),
			channel_priority_order: z
				.array(
					z.enum([
						'SMS',
						'RCS',
						'WHATSAPP',
						'MMS',
						'KAKAOTALK',
						'KAKAOTALKCHAT',
						'VIBERBM',
						'LINE',
						'INSTAGRAM',
						'MESSENGER',
						'WECHAT',
						'TELEGRAM',
						'APPLEBC',
					]),
				)
				.optional(),
			channel_properties: z.record(z.string(), z.json()).optional(),
			message: z.looseObject({
				explicit_channel_message: z.record(z.string(), z.json()).optional(),
				explicit_channel_omni_message: z
					.record(z.string(), z.json())
					.optional(),
				channel_specific_message: z.record(z.string(), z.json()).optional(),
				agent: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						type: z.enum(['UNKNOWN_AGENT_TYPE', 'HUMAN', 'BOT']).optional(),
						picture_url: z.string().min(1).optional(),
					})
					.optional(),
				reply_to: z.strictObject({ message_id: z.string().min(1) }).optional(),
			}),
			message_metadata: z.string().min(1).optional(),
			conversation_metadata: z.record(z.string(), z.json()).optional(),
			queue: z.enum(['NORMAL_PRIORITY', 'HIGH_PRIORITY']).optional(),
			recipient: z.record(z.string(), z.json()),
			ttl: z.string().min(1).optional(),
			processing_strategy: z.enum(['DEFAULT', 'DISPATCH_ONLY']).optional(),
			correlation_id: z.string().min(1).optional(),
			conversation_metadata_update_strategy: z
				.enum(['REPLACE', 'MERGE_PATCH'])
				.optional(),
			message_content_type: z
				.enum(['CONTENT_UNKNOWN', 'CONTENT_MARKETING', 'CONTENT_NOTIFICATION'])
				.optional(),
		}),
	}),
	'messages.updateMessageMetadata': z.strictObject({
		message_id: z.string().min(1),
		messages_source: z
			.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
			.optional(),
		body: z.strictObject({ metadata: z.string().min(1) }),
	}),
	'messages.getMessage': z.strictObject({
		message_id: z.string().min(1),
		messages_source: z
			.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
			.optional(),
	}),
	'messages.listMessages': z.strictObject({
		conversation_id: z.string().min(1).optional(),
		contact_id: z.string().min(1).optional(),
		app_id: z.string().min(1).optional(),
		channel_identity: z.string().min(1).optional(),
		start_time: z.string().min(1).optional(),
		end_time: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		view: z.enum(['WITH_METADATA', 'WITHOUT_METADATA']).optional(),
		messages_source: z
			.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
			.optional(),
		only_recipient_originated: z.boolean().optional(),
		channel: z
			.enum([
				'SMS',
				'RCS',
				'WHATSAPP',
				'MMS',
				'KAKAOTALK',
				'KAKAOTALKCHAT',
				'VIBERBM',
				'LINE',
				'INSTAGRAM',
				'MESSENGER',
				'WECHAT',
				'TELEGRAM',
				'APPLEBC',
			])
			.optional(),
		direction: z.enum(['TO_APP', 'TO_CONTACT']).optional(),
	}),
	'messages.listMessagesByChannelIdentity': z.strictObject({
		body: z.strictObject({
			channel_identities: z.array(z.string().min(1)).optional(),
			contact_ids: z.array(z.string().min(1)).optional(),
			app_id: z.string().min(1).optional(),
			messages_source: z
				.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
				.optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().min(1).optional(),
			view: z.enum(['WITH_METADATA', 'WITHOUT_METADATA']).optional(),
			start_time: z.string().min(1).optional(),
			end_time: z.string().min(1).optional(),
			channel: z
				.enum([
					'SMS',
					'RCS',
					'WHATSAPP',
					'MMS',
					'KAKAOTALK',
					'KAKAOTALKCHAT',
					'VIBERBM',
					'LINE',
					'INSTAGRAM',
					'MESSENGER',
					'WECHAT',
					'TELEGRAM',
					'APPLEBC',
				])
				.optional(),
			direction: z.enum(['TO_APP', 'TO_CONTACT']).optional(),
		}),
	}),
	'apps.getApp': z.strictObject({ app_id: z.string().min(1) }),
	'webhooks.listWebhooks': z.strictObject({ app_id: z.string().min(1) }),
	'consents.getConsents': z.strictObject({
		app_id: z.string().min(1),
		list_type: z.enum([
			'OPT_OUT_ALL',
			'OPT_OUT_MARKETING',
			'OPT_OUT_NOTIFICATION',
		]),
		page_size: z.number().int().optional(),
		page_number: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'consents.getConsentsAuditRecords': z.strictObject({
		app_id: z.string().min(1),
		identity: z.string().min(1),
	}),
	'capability.queryCapability': z.strictObject({
		body: z.strictObject({
			app_id: z.string().min(1),
			recipient: z.record(z.string(), z.json()),
			request_id: z.string().min(1).optional(),
		}),
	}),
	'contacts.listContacts': z.strictObject({
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		external_id: z.string().min(1).optional(),
		channel: z
			.enum([
				'SMS',
				'RCS',
				'WHATSAPP',
				'MMS',
				'KAKAOTALK',
				'KAKAOTALKCHAT',
				'VIBERBM',
				'LINE',
				'INSTAGRAM',
				'MESSENGER',
				'WECHAT',
				'TELEGRAM',
				'APPLEBC',
			])
			.optional(),
		identity: z.string().min(1).optional(),
	}),
	'contacts.createContact': z.strictObject({
		body: z.strictObject({
			channel_identities: z.array(
				z.strictObject({
					app_id: z.string().min(1).optional(),
					channel: z.enum([
						'SMS',
						'RCS',
						'WHATSAPP',
						'MMS',
						'KAKAOTALK',
						'KAKAOTALKCHAT',
						'VIBERBM',
						'LINE',
						'INSTAGRAM',
						'MESSENGER',
						'WECHAT',
						'TELEGRAM',
						'APPLEBC',
					]),
					identity: z.string().min(1),
				}),
			),
			channel_priority: z
				.array(
					z.enum([
						'SMS',
						'RCS',
						'WHATSAPP',
						'MMS',
						'KAKAOTALK',
						'KAKAOTALKCHAT',
						'VIBERBM',
						'LINE',
						'INSTAGRAM',
						'MESSENGER',
						'WECHAT',
						'TELEGRAM',
						'APPLEBC',
					]),
				)
				.optional(),
			display_name: z.string().min(1).optional(),
			email: z.string().min(1).optional(),
			external_id: z.string().min(1).optional(),
			language: z.enum([
				'AF',
				'SQ',
				'AR',
				'AZ',
				'BN',
				'BG',
				'CA',
				'ZH',
				'ZH_CN',
				'ZH_HK',
				'ZH_TW',
				'HR',
				'CS',
				'DA',
				'NL',
				'EN',
				'EN_GB',
				'EN_US',
				'ET',
				'FIL',
				'FI',
				'FR',
				'DE',
				'EL',
				'GU',
				'HA',
				'HE',
				'HI',
				'HU',
				'ID',
				'GA',
				'IT',
				'JA',
				'KN',
				'KK',
				'KO',
				'LO',
				'LV',
				'LT',
				'MK',
				'MS',
				'ML',
				'MR',
				'NB',
				'FA',
				'PL',
				'PT',
				'PT_BR',
				'PT_PT',
				'PA',
				'RO',
				'RU',
				'SR',
				'SK',
				'SL',
				'ES',
				'ES_AR',
				'ES_ES',
				'ES_MX',
				'SW',
				'SV',
				'TA',
				'TE',
				'TH',
				'TR',
				'UK',
				'UR',
				'UZ',
				'VI',
				'ZU',
			]),
			metadata: z.string().min(1).optional(),
		}),
	}),
	'contacts.getContact': z.strictObject({ contact_id: z.string().min(1) }),
	'contacts.updateContact': z.strictObject({
		contact_id: z.string().min(1),
		update_mask: z.array(z.string().min(1)).optional(),
		body: z.strictObject({
			channel_identities: z
				.array(
					z.strictObject({
						app_id: z.string().min(1).optional(),
						channel: z.enum([
							'SMS',
							'RCS',
							'WHATSAPP',
							'MMS',
							'KAKAOTALK',
							'KAKAOTALKCHAT',
							'VIBERBM',
							'LINE',
							'INSTAGRAM',
							'MESSENGER',
							'WECHAT',
							'TELEGRAM',
							'APPLEBC',
						]),
						identity: z.string().min(1),
					}),
				)
				.optional(),
			channel_priority: z
				.array(
					z.enum([
						'SMS',
						'RCS',
						'WHATSAPP',
						'MMS',
						'KAKAOTALK',
						'KAKAOTALKCHAT',
						'VIBERBM',
						'LINE',
						'INSTAGRAM',
						'MESSENGER',
						'WECHAT',
						'TELEGRAM',
						'APPLEBC',
					]),
				)
				.optional(),
			display_name: z.string().min(1).optional(),
			email: z.string().min(1).optional(),
			external_id: z.string().min(1).optional(),
			id: z.string().min(1).optional(),
			language: z
				.enum([
					'AF',
					'SQ',
					'AR',
					'AZ',
					'BN',
					'BG',
					'CA',
					'ZH',
					'ZH_CN',
					'ZH_HK',
					'ZH_TW',
					'HR',
					'CS',
					'DA',
					'NL',
					'EN',
					'EN_GB',
					'EN_US',
					'ET',
					'FIL',
					'FI',
					'FR',
					'DE',
					'EL',
					'GU',
					'HA',
					'HE',
					'HI',
					'HU',
					'ID',
					'GA',
					'IT',
					'JA',
					'KN',
					'KK',
					'KO',
					'LO',
					'LV',
					'LT',
					'MK',
					'MS',
					'ML',
					'MR',
					'NB',
					'FA',
					'PL',
					'PT',
					'PT_BR',
					'PT_PT',
					'PA',
					'RO',
					'RU',
					'SR',
					'SK',
					'SL',
					'ES',
					'ES_AR',
					'ES_ES',
					'ES_MX',
					'SW',
					'SV',
					'TA',
					'TE',
					'TH',
					'TR',
					'UK',
					'UR',
					'UZ',
					'VI',
					'ZU',
				])
				.optional(),
			metadata: z.string().min(1).optional(),
		}),
	}),
	'contacts.mergeContact': z.strictObject({
		destination_id: z.string().min(1),
		body: z.strictObject({
			source_id: z.string().min(1),
			strategy: z.enum(['MERGE']).optional(),
		}),
	}),
	'contacts.getChannelProfile': z.strictObject({
		body: z.strictObject({
			app_id: z.string().min(1),
			recipient: z.record(z.string(), z.json()),
			channel: z.enum(['MESSENGER', 'INSTAGRAM', 'VIBER', 'LINE']),
		}),
	}),
	'contacts.listIdentityConflicts': z.strictObject({
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'conversations.listConversations': z.strictObject({
		app_id: z.string().min(1).optional(),
		contact_id: z.string().min(1).optional(),
		only_active: z.boolean().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		active_channel: z
			.enum([
				'SMS',
				'RCS',
				'WHATSAPP',
				'MMS',
				'KAKAOTALK',
				'KAKAOTALKCHAT',
				'VIBERBM',
				'LINE',
				'INSTAGRAM',
				'MESSENGER',
				'WECHAT',
				'TELEGRAM',
				'APPLEBC',
			])
			.optional(),
	}),
	'conversations.createConversation': z.strictObject({
		body: z.strictObject({
			active: z.boolean().optional(),
			active_channel: z
				.enum([
					'SMS',
					'RCS',
					'WHATSAPP',
					'MMS',
					'KAKAOTALK',
					'KAKAOTALKCHAT',
					'VIBERBM',
					'LINE',
					'INSTAGRAM',
					'MESSENGER',
					'WECHAT',
					'TELEGRAM',
					'APPLEBC',
				])
				.optional(),
			app_id: z.string().min(1),
			contact_id: z.string().min(1),
			metadata: z.string().min(1).optional(),
			metadata_json: z.record(z.string(), z.json()).optional(),
			correlation_id: z.string().min(1).optional(),
		}),
	}),
	'conversations.getConversation': z.strictObject({
		conversation_id: z.string().min(1),
	}),
	'conversations.updateConversation': z.strictObject({
		conversation_id: z.string().min(1),
		update_mask: z.array(z.string().min(1)).optional(),
		metadata_update_strategy: z.enum(['REPLACE', 'MERGE_PATCH']).optional(),
		body: z.strictObject({
			id: z.string().min(1).optional(),
			active: z.boolean().optional(),
			active_channel: z
				.enum([
					'SMS',
					'RCS',
					'WHATSAPP',
					'MMS',
					'KAKAOTALK',
					'KAKAOTALKCHAT',
					'VIBERBM',
					'LINE',
					'INSTAGRAM',
					'MESSENGER',
					'WECHAT',
					'TELEGRAM',
					'APPLEBC',
				])
				.optional(),
			app_id: z.string().min(1).optional(),
			contact_id: z.string().min(1).optional(),
			metadata: z.string().min(1).optional(),
			metadata_json: z.record(z.string(), z.json()).optional(),
			correlation_id: z.string().min(1).optional(),
		}),
	}),
	'conversations.listRecentConversations': z.strictObject({
		app_id: z.string().min(1),
		only_active: z.boolean().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'events.injectEvent': z.strictObject({
		conversation_id: z.string().min(1),
		body: z.looseObject({
			conversation_id: z.string().min(1).optional(),
			contact_id: z.string().min(1).optional(),
			channel_identity: z
				.strictObject({
					app_id: z.string().min(1).optional(),
					channel: z.enum([
						'SMS',
						'RCS',
						'WHATSAPP',
						'MMS',
						'KAKAOTALK',
						'KAKAOTALKCHAT',
						'VIBERBM',
						'LINE',
						'INSTAGRAM',
						'MESSENGER',
						'WECHAT',
						'TELEGRAM',
						'APPLEBC',
					]),
					identity: z.string().min(1),
				})
				.optional(),
			accept_time: z.string().min(1),
			processing_mode: z.enum(['CONVERSATION', 'DISPATCH']).optional(),
		}),
	}),
	'events.sendEvent': z.strictObject({
		body: z.strictObject({
			app_id: z.string().min(1),
			callback_url: z.string().min(1).optional(),
			channel_priority_order: z
				.array(
					z.enum([
						'SMS',
						'RCS',
						'WHATSAPP',
						'MMS',
						'KAKAOTALK',
						'KAKAOTALKCHAT',
						'VIBERBM',
						'LINE',
						'INSTAGRAM',
						'MESSENGER',
						'WECHAT',
						'TELEGRAM',
						'APPLEBC',
					]),
				)
				.optional(),
			event: z.record(z.string(), z.json()),
			event_metadata: z.string().min(1).optional(),
			queue: z.enum(['NORMAL_PRIORITY', 'HIGH_PRIORITY']).optional(),
			recipient: z.record(z.string(), z.json()),
		}),
	}),
	'transcoding.transcodeMessage': z.strictObject({
		body: z.strictObject({
			app_id: z.string().min(1),
			app_message: z.looseObject({
				explicit_channel_message: z.record(z.string(), z.json()).optional(),
				explicit_channel_omni_message: z
					.record(z.string(), z.json())
					.optional(),
				channel_specific_message: z.record(z.string(), z.json()).optional(),
				agent: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						type: z.enum(['UNKNOWN_AGENT_TYPE', 'HUMAN', 'BOT']).optional(),
						picture_url: z.string().min(1).optional(),
					})
					.optional(),
				reply_to: z.strictObject({ message_id: z.string().min(1) }).optional(),
			}),
			channels: z.array(
				z.enum([
					'SMS',
					'RCS',
					'WHATSAPP',
					'MMS',
					'KAKAOTALK',
					'KAKAOTALKCHAT',
					'VIBERBM',
					'LINE',
					'INSTAGRAM',
					'MESSENGER',
					'WECHAT',
					'TELEGRAM',
					'APPLEBC',
				]),
			),
			from: z.string().min(1).optional(),
			to: z.string().min(1).optional(),
		}),
	}),
	'webhooks.createWebhook': z.strictObject({
		body: z.strictObject({
			app_id: z.string().min(1),
			client_credentials: z
				.strictObject({
					client_id: z.string().min(1),
					client_secret: z.string().min(1),
					endpoint: z.string().min(1),
					scope: z.string().min(1).optional(),
					response_type: z.string().min(1).optional(),
					token_request_type: z.enum(['BASIC', 'FORM']).optional(),
				})
				.optional(),
			secret: z.string().min(1).optional(),
			target: z.string().min(1),
			target_type: z.enum(['DISMISS', 'HTTP']).optional(),
			triggers: z
				.array(
					z.enum([
						'UNSPECIFIED_TRIGGER',
						'MESSAGE_DELIVERY',
						'EVENT_DELIVERY',
						'MESSAGE_INBOUND',
						'EVENT_INBOUND',
						'CONVERSATION_START',
						'CONVERSATION_STOP',
						'CONTACT_CREATE',
						'CONTACT_DELETE',
						'CONTACT_MERGE',
						'CONTACT_UPDATE',
						'UNSUPPORTED',
						'OPT_IN',
						'OPT_OUT',
						'CAPABILITY',
						'CONVERSATION_DELETE',
						'CONTACT_IDENTITIES_DUPLICATION',
						'CHANNEL_EVENT',
						'SMART_CONVERSATION',
						'MESSAGE_INBOUND_SMART_CONVERSATION_REDACTION',
						'RECORD_NOTIFICATION',
						'MESSAGE_SUBMIT',
						'MESSAGE_OBSERVED',
					]),
				)
				.optional(),
		}),
	}),
	'webhooks.getWebhook': z.strictObject({ webhook_id: z.string().min(1) }),
	'webhooks.updateWebhook': z.strictObject({
		webhook_id: z.string().min(1),
		update_mask: z.array(z.string().min(1)).optional(),
		body: z.strictObject({
			app_id: z.string().min(1).optional(),
			client_credentials: z
				.strictObject({
					client_id: z.string().min(1),
					client_secret: z.string().min(1),
					endpoint: z.string().min(1),
					scope: z.string().min(1).optional(),
					response_type: z.string().min(1).optional(),
					token_request_type: z.enum(['BASIC', 'FORM']).optional(),
				})
				.optional(),
			secret: z.string().min(1).optional(),
			target: z.string().min(1),
			target_type: z.enum(['DISMISS', 'HTTP']).optional(),
			triggers: z
				.array(
					z.enum([
						'UNSPECIFIED_TRIGGER',
						'MESSAGE_DELIVERY',
						'EVENT_DELIVERY',
						'MESSAGE_INBOUND',
						'EVENT_INBOUND',
						'CONVERSATION_START',
						'CONVERSATION_STOP',
						'CONTACT_CREATE',
						'CONTACT_DELETE',
						'CONTACT_MERGE',
						'CONTACT_UPDATE',
						'UNSUPPORTED',
						'OPT_IN',
						'OPT_OUT',
						'CAPABILITY',
						'CONVERSATION_DELETE',
						'CONTACT_IDENTITIES_DUPLICATION',
						'CHANNEL_EVENT',
						'SMART_CONVERSATION',
						'MESSAGE_INBOUND_SMART_CONVERSATION_REDACTION',
						'RECORD_NOTIFICATION',
						'MESSAGE_SUBMIT',
						'MESSAGE_OBSERVED',
					]),
				)
				.optional(),
		}),
	}),
	'projectSettings.getSettings': z.strictObject({}),
	'projectSettings.createSettings': z.strictObject({
		body: z.strictObject({
			contact_settings: z
				.strictObject({ unified_contact_id_enabled: z.boolean().optional() })
				.optional(),
		}),
	}),
	'projectSettings.updateSettings': z.strictObject({
		body: z.strictObject({
			contact_settings: z
				.strictObject({ unified_contact_id_enabled: z.boolean().optional() })
				.optional(),
		}),
	}),
};
export const sinchEndpointOutputSchemas = {
	'apps.listApps': z.looseObject({
		apps: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'messages.sendMessage': z.looseObject({
		accepted_time: z.string().nullish(),
		message_id: z.string().nullish(),
	}),
	'messages.updateMessageMetadata': z.looseObject({
		accept_time: z.string().nullish(),
		channel_identity: z
			.looseObject({
				app_id: z.string().nullish(),
				channel: z.string().nullish(),
				identity: z.string().nullish(),
			})
			.nullish(),
		contact_id: z.string().nullish(),
		conversation_id: z.string().nullish(),
		direction: z.string().nullish(),
		id: z.string().nullish(),
		metadata: z.string().nullish(),
		injected: z.boolean().nullish(),
		sender_id: z.string().nullish(),
		processing_mode: z.string().nullish(),
	}),
	'messages.getMessage': z.looseObject({
		accept_time: z.string().nullish(),
		channel_identity: z
			.looseObject({
				app_id: z.string().nullish(),
				channel: z.string().nullish(),
				identity: z.string().nullish(),
			})
			.nullish(),
		contact_id: z.string().nullish(),
		conversation_id: z.string().nullish(),
		direction: z.string().nullish(),
		id: z.string().nullish(),
		metadata: z.string().nullish(),
		injected: z.boolean().nullish(),
		sender_id: z.string().nullish(),
		processing_mode: z.string().nullish(),
	}),
	'messages.listMessages': z.looseObject({
		messages: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'messages.listMessagesByChannelIdentity': z.looseObject({
		messages: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'apps.getApp': z.looseObject({
		conversation_metadata_report_view: z.string().nullish(),
		display_name: z.string().nullish(),
		id: z.string().nullish(),
		rate_limits: z
			.looseObject({
				inbound: z.union([z.string(), z.number()]).nullish(),
				outbound: z.union([z.string(), z.number()]).nullish(),
				webhooks: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		retention_policy: z
			.looseObject({
				retention_type: z.string().nullish(),
				ttl_days: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		dispatch_retention_policy: z
			.looseObject({
				retention_type: z.string().nullish(),
				ttl_days: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		processing_mode: z.string().nullish(),
		smart_conversation: z
			.looseObject({ enabled: z.boolean().nullish() })
			.nullish(),
		queue_stats: z
			.looseObject({
				outbound_size: z.union([z.string(), z.number()]).nullish(),
				outbound_limit: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		callback_settings: z.looseObject({}).nullish(),
		delivery_report_based_fallback: z
			.looseObject({
				enabled: z.boolean().nullish(),
				delivery_report_waiting_time: z
					.union([z.string(), z.number()])
					.nullish(),
			})
			.nullish(),
		message_retry_settings: z
			.looseObject({
				retry_duration: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'webhooks.listWebhooks': z.looseObject({
		webhooks: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'consents.getConsents': z.looseObject({
		identities: z.array(z.looseObject({})).nullish(),
	}),
	'consents.getConsentsAuditRecords': z.looseObject({
		identity: z.looseObject({ identity: z.string().nullish() }).nullish(),
		audit_records: z.array(z.looseObject({})).nullish(),
	}),
	'capability.queryCapability': z.looseObject({
		app_id: z.string().nullish(),
		recipient: z.record(z.string(), z.json()).nullish(),
		request_id: z.string().nullish(),
	}),
	'contacts.listContacts': z.looseObject({
		contacts: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'contacts.createContact': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.string().nullish(),
		id: z.string().nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.getContact': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.string().nullish(),
		id: z.string().nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.updateContact': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.string().nullish(),
		id: z.string().nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.mergeContact': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.string().nullish(),
		id: z.string().nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.getChannelProfile': z.looseObject({
		profile_name: z.string().nullish(),
	}),
	'contacts.listIdentityConflicts': z.looseObject({
		conflicts: z.array(z.looseObject({})).nullish(),
	}),
	'conversations.listConversations': z.looseObject({
		conversations: z
			.array(z.looseObject({ id: z.string().nullish() }))
			.nullish(),
		total_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'conversations.createConversation': z.looseObject({
		id: z.string().nullish(),
		last_received: z.string().nullish(),
		active: z.boolean().nullish(),
		active_channel: z.string().nullish(),
		app_id: z.string().nullish(),
		contact_id: z.string().nullish(),
		metadata: z.string().nullish(),
		metadata_json: z.record(z.string(), z.json()).nullish(),
		correlation_id: z.string().nullish(),
	}),
	'conversations.getConversation': z.looseObject({
		id: z.string().nullish(),
		last_received: z.string().nullish(),
		active: z.boolean().nullish(),
		active_channel: z.string().nullish(),
		app_id: z.string().nullish(),
		contact_id: z.string().nullish(),
		metadata: z.string().nullish(),
		metadata_json: z.record(z.string(), z.json()).nullish(),
		correlation_id: z.string().nullish(),
	}),
	'conversations.updateConversation': z.looseObject({
		id: z.string().nullish(),
		last_received: z.string().nullish(),
		active: z.boolean().nullish(),
		active_channel: z.string().nullish(),
		app_id: z.string().nullish(),
		contact_id: z.string().nullish(),
		metadata: z.string().nullish(),
		metadata_json: z.record(z.string(), z.json()).nullish(),
		correlation_id: z.string().nullish(),
	}),
	'conversations.listRecentConversations': z.looseObject({
		conversations: z.array(z.looseObject({})).nullish(),
		total_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'events.injectEvent': z.looseObject({
		event_id: z.string().nullish(),
		accepted_time: z.string().nullish(),
	}),
	'events.sendEvent': z.looseObject({
		accepted_time: z.string().nullish(),
		event_id: z.string().nullish(),
	}),
	'transcoding.transcodeMessage': z.looseObject({
		transcoded_message: z.record(z.string(), z.json()).nullish(),
	}),
	'webhooks.createWebhook': z.looseObject({
		app_id: z.string().nullish(),
		id: z.string().nullish(),
		target: z.string(),
		target_type: z.string().nullish(),
		triggers: z.array(z.string()).nullish(),
	}),
	'webhooks.getWebhook': z.looseObject({
		app_id: z.string().nullish(),
		id: z.string().nullish(),
		target: z.string(),
		target_type: z.string().nullish(),
		triggers: z.array(z.string()).nullish(),
	}),
	'webhooks.updateWebhook': z.looseObject({
		app_id: z.string().nullish(),
		id: z.string().nullish(),
		target: z.string(),
		target_type: z.string().nullish(),
		triggers: z.array(z.string()).nullish(),
	}),
	'projectSettings.getSettings': z.looseObject({
		project_id: z.string().nullish(),
		settings: z
			.looseObject({ contact_settings: z.looseObject({}).nullish() })
			.nullish(),
	}),
	'projectSettings.createSettings': z.looseObject({
		project_id: z.string().nullish(),
		settings: z
			.looseObject({ contact_settings: z.looseObject({}).nullish() })
			.nullish(),
	}),
	'projectSettings.updateSettings': z.looseObject({
		project_id: z.string().nullish(),
		settings: z
			.looseObject({ contact_settings: z.looseObject({}).nullish() })
			.nullish(),
	}),
};
