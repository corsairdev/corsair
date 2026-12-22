import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

export const sinchEndpointInputSchemas = {
	'consents.getConsents': z.strictObject({
		app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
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
		app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		identity: z.string().min(1),
	}),
	'contacts.getChannelProfile': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
			recipient: z.record(z.string(), z.json()),
			channel: z.enum(['MESSENGER', 'INSTAGRAM', 'VIBER', 'LINE']),
		}),
	}),
	'contacts.listIdentityConflicts': z.strictObject({
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'events.injectEvent': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.looseObject({
			conversation_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			contact_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			channel_identity: z
				.strictObject({
					app_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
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
	'conversations.stopActiveConversation': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'conversations.injectMessage': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.looseObject({
			accept_time: z.string().min(1),
			channel_identity: z.strictObject({
				app_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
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
			contact_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			direction: z.enum(['TO_APP', 'TO_CONTACT']),
			conversation_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			sender_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			processing_mode: z.enum(['CONVERSATION', 'DISPATCH']).optional(),
			metadata: z.string().min(1).optional(),
		}),
	}),
	'transcoding.transcodeMessage': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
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
				reply_to: z
					.strictObject({
						message_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.optional(),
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
	'projectSettings.deleteSettings': z.strictObject({}),
	'sms.retrieveGroup': z.strictObject({
		group_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.replaceGroup': z.strictObject({
		group_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			members: z.array(z.string().min(1)).optional(),
			name: z.string().min(1).optional(),
			child_groups: z.array(z.string().min(1)).optional(),
			auto_update: z
				.strictObject({
					to: z.string().min(1),
					add: z
						.strictObject({
							first_word: z.string().min(1),
							second_word: z.string().min(1).optional(),
						})
						.optional(),
					remove: z
						.strictObject({
							first_word: z.string().min(1),
							second_word: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'sms.updateGroup': z.strictObject({
		group_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			add: z.array(z.string().min(1)).optional(),
			remove: z.array(z.string().min(1)).optional(),
			name: z.string().min(1).optional(),
			add_from_group: z.string().min(1).optional(),
			remove_from_group: z.string().min(1).optional(),
			auto_update: z
				.strictObject({
					to: z.string().min(1),
					add: z
						.strictObject({
							first_word: z.string().min(1),
							second_word: z.string().min(1).optional(),
						})
						.optional(),
					remove: z
						.strictObject({
							first_word: z.string().min(1),
							second_word: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'sms.deleteGroup': z.strictObject({
		group_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.getBatchMessage': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.replaceBatch': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.record(z.string(), z.json()),
	}),
	'sms.updateBatchMessage': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.record(z.string(), z.json()),
	}),
	'sms.cancelBatchMessage': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.listGroups': z.strictObject({
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
	}),
	'sms.createGroup': z.strictObject({
		body: z.strictObject({
			members: z.array(z.string().min(1)).optional(),
			name: z.string().min(1).optional(),
			child_groups: z.array(z.string().min(1)).optional(),
			auto_update: z
				.strictObject({
					to: z.string().min(1),
					add: z
						.strictObject({
							first_word: z.string().min(1),
							second_word: z.string().min(1).optional(),
						})
						.optional(),
					remove: z
						.strictObject({
							first_word: z.string().min(1),
							second_word: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'sms.listBatches': z.strictObject({
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
		from: z.array(z.string().min(1)).optional(),
		client_reference: z.string().min(1).optional(),
	}),
	'sms.deliveryFeedback': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ recipients: z.array(z.string().min(1)) }),
	}),
	'sms.listInboundMessages': z.strictObject({
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		to: z.array(z.string().min(1)).optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
		client_reference: z.string().min(1).optional(),
	}),
	'sms.retrieveInboundMessage': z.strictObject({
		inbound_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sms.getMembers': z.strictObject({
		group_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.getDeliveryReports': z.strictObject({
		page: z.number().int().optional(),
		page_size: z.number().int().optional(),
		start_date: z.string().min(1).optional(),
		end_date: z.string().min(1).optional(),
		status: z
			.array(
				z.enum([
					'Queued',
					'Dispatched',
					'Aborted',
					'Cancelled',
					'Failed',
					'Delivered',
					'Expired',
					'Rejected',
					'Deleted',
					'Unknown',
				]),
			)
			.optional(),
		code: z.array(z.number().int()).optional(),
		client_reference: z.string().min(1).optional(),
	}),
	'sms.getDeliveryReportByBatchId': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		type: z.enum(['summary', 'full']).optional(),
		status: z
			.array(
				z.enum([
					'Queued',
					'Dispatched',
					'Aborted',
					'Cancelled',
					'Failed',
					'Delivered',
					'Expired',
					'Rejected',
					'Deleted',
					'Unknown',
				]),
			)
			.optional(),
		code: z.array(z.number().int()).optional(),
	}),
	'sms.getDeliveryReportByPhoneNumber': z.strictObject({
		batch_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		recipient_msisdn: z.string().min(1),
	}),
	'numbers.lookupNumberRequirements': z.strictObject({
		body: z.strictObject({
			regionCode: z.string().min(1),
			numberType: z.enum(['LOCAL', 'MOBILE', 'TOLL_FREE']),
		}),
	}),
	'numbers.createNumberOrder': z.strictObject({
		body: z.looseObject({
			regionCode: z.string().min(1),
			numberType: z.enum(['LOCAL', 'MOBILE', 'TOLL_FREE']),
			smsConfiguration: z
				.strictObject({
					servicePlanId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					campaignId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
			voiceConfiguration: z.record(z.string(), z.json()).optional(),
			callbackUrl: z.string().min(1).optional(),
		}),
	}),
	'numbers.getNumberOrder': z.strictObject({
		numberOrderId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'numbers.updateNumberOrderRegistration': z.strictObject({
		numberOrderId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			requestDetails: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'numbers.getNumberOrderRegistration': z.strictObject({
		numberOrderId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'numbers.submitNumberOrder': z.strictObject({
		numberOrderId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'numbers.getCallbackConfiguration': z.strictObject({}),
	'numbers.updateCallbackConfiguration': z.strictObject({
		body: z
			.strictObject({ hmacSecret: z.string().min(1).optional() })
			.optional(),
	}),
	'fax.createService': z.strictObject({
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				incomingWebhookUrl: z.string().min(1).optional(),
				webhookContentType: z
					.enum(['multipart/form-data', 'application/json'])
					.optional(),
				defaultForProject: z.boolean().optional(),
				defaultFrom: z.string().min(1).optional(),
				numberOfRetries: z.number().int().optional(),
				retryDelaySeconds: z.number().int().optional(),
				imageConversionMethod: z.enum(['HALFTONE', 'MONOCHROME']).optional(),
				coverPageId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				saveOutboundFaxDocuments: z.boolean().optional(),
				saveInboundFaxDocuments: z.boolean().optional(),
				scanIncomingBarcodes: z.boolean().optional(),
				inProgressNotifications: z.boolean().optional(),
				resolution: z.enum(['FINE', 'SUPERFINE']).optional(),
			})
			.optional(),
	}),
	'fax.listServices': z.strictObject({
		pageSize: z.number().int().optional(),
		page: z.string().min(1).optional(),
	}),
	'fax.getService': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.updateService': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				incomingWebhookUrl: z.string().min(1).optional(),
				webhookContentType: z
					.enum(['multipart/form-data', 'application/json'])
					.optional(),
				defaultForProject: z.boolean().optional(),
				defaultFrom: z.string().min(1).optional(),
				numberOfRetries: z.number().int().optional(),
				retryDelaySeconds: z.number().int().optional(),
				imageConversionMethod: z.enum(['HALFTONE', 'MONOCHROME']).optional(),
				coverPageId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				saveOutboundFaxDocuments: z.boolean().optional(),
				saveInboundFaxDocuments: z.boolean().optional(),
				scanIncomingBarcodes: z.boolean().optional(),
				inProgressNotifications: z.boolean().optional(),
				resolution: z.enum(['FINE', 'SUPERFINE']).optional(),
			})
			.optional(),
	}),
	'fax.removeService': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.addCoverPage': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			file: z.strictObject({
				fileContent: z.string().min(1),
				fileType: z.enum(['PDF']),
			}),
			name: z.string().min(1),
		}),
	}),
	'fax.listCoverPages': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.deleteCoverPage': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		coverPageId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'fax.getCoverPage': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		coverPageId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'fax.listNumbersForService': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		pageSize: z.number().int().optional(),
		page: z.string().min(1).optional(),
	}),
	'fax.suspendNumber': z.strictObject({
		phoneNumber: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				suspended: z.boolean().optional(),
				note: z.string().min(1).optional(),
			})
			.optional(),
	}),
	'fax.getEmailsForNumber': z.strictObject({
		phoneNumber: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'fax.getEmailsForProject': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'fax.createEmailForProject': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			email: z.string().min(1),
			phoneNumbers: z.array(
				z.strictObject({
					number: z.string().min(1).optional(),
					permissions: z.enum(['both', 'send', 'receive']).optional(),
				}),
			),
		}),
	}),
	'fax.updateEmail': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		email: z.string().min(1),
		body: z.strictObject({
			phoneNumbers: z.array(
				z.strictObject({
					number: z.string().min(1).optional(),
					permissions: z.enum(['both', 'send', 'receive']).optional(),
				}),
			),
		}),
	}),
	'fax.deleteEmail': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		email: z.string().min(1),
	}),
	'fax.getNumbersByEmail': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		email: z.string().min(1),
		pageSize: z.number().int().optional(),
		page: z.string().min(1).optional(),
	}),
	'fax.listDomains': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.createDomain': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
	}),
	'fax.getDomain': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
	}),
	'fax.deleteDomain': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
	}),
	'fax.verifyDomain': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
	}),
	'fax.listTemplates': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
	}),
	'fax.getTemplate': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
		templateName: z.enum([
			'successful outbound fax',
			'unsuccessful outbound fax',
			'successful inbound fax',
			'unsuccessful inbound fax',
		]),
	}),
	'fax.updateTemplate': z.strictObject({
		serviceId: z.union([z.string().min(1), z.number().int().transform(String)]),
		domainName: z.string().min(1),
		templateName: z.enum([
			'successful outbound fax',
			'unsuccessful outbound fax',
			'successful inbound fax',
			'unsuccessful inbound fax',
		]),
		body: z.strictObject({ template: z.string().min(1).optional() }).optional(),
	}),
	'fax.patchUpdateFaxBlockRule': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			faxNumber: z.string().min(1).optional(),
			numberPattern: z.string().min(1).optional(),
			inbound: z.boolean().optional(),
			outbound: z.boolean().optional(),
			enabled: z.boolean().optional(),
			notes: z.string().min(1).optional(),
		}),
	}),
	'voice.callouts': z.strictObject({ body: z.record(z.string(), z.json()) }),
	'verification.startVerification': z.strictObject({
		body: z.record(z.string(), z.json()),
	}),
	'fax.download': z.strictObject({ id: z.string().min(1) }),
	'apps.list': z.strictObject({}),
	'messages.send': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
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
				reply_to: z
					.strictObject({
						message_id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.optional(),
			}),
			message_metadata: z.string().min(1).optional(),
			conversation_metadata: z.record(z.string(), z.json()).optional(),
			queue: z.enum(['NORMAL_PRIORITY', 'HIGH_PRIORITY']).optional(),
			recipient: z.record(z.string(), z.json()),
			ttl: z.string().min(1).optional(),
			processing_strategy: z.enum(['DEFAULT', 'DISPATCH_ONLY']).optional(),
			correlation_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			conversation_metadata_update_strategy: z
				.enum(['REPLACE', 'MERGE_PATCH'])
				.optional(),
			message_content_type: z
				.enum(['CONTENT_UNKNOWN', 'CONTENT_MARKETING', 'CONTENT_NOTIFICATION'])
				.optional(),
		}),
	}),
	'messages.updateMetadata': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		messages_source: z
			.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
			.optional(),
		body: z.strictObject({ metadata: z.string().min(1) }),
	}),
	'messages.get': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		messages_source: z
			.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
			.optional(),
	}),
	'messages.delete': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		messages_source: z
			.enum(['CONVERSATION_SOURCE', 'DISPATCH_SOURCE'])
			.optional(),
	}),
	'messages.list': z.strictObject({
		conversation_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		contact_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		app_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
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
	'messages.listByChannelIdentity': z.strictObject({
		body: z.strictObject({
			channel_identities: z.array(z.string().min(1)).optional(),
			contact_ids: z
				.array(z.union([z.string().min(1), z.number().int().transform(String)]))
				.optional(),
			app_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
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
	'apps.get': z.strictObject({
		app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'apps.delete': z.strictObject({
		app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'webhooks.list': z.strictObject({
		app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'capability.query': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
			recipient: z.record(z.string(), z.json()),
			request_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'contacts.list': z.strictObject({
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		external_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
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
	'contacts.create': z.strictObject({
		body: z.strictObject({
			channel_identities: z.array(
				z.strictObject({
					app_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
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
			external_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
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
	'contacts.get': z.strictObject({
		contact_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'contacts.delete': z.strictObject({
		contact_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'contacts.update': z.strictObject({
		contact_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		update_mask: z.array(z.string().min(1)).optional(),
		body: z.strictObject({
			channel_identities: z
				.array(
					z.strictObject({
						app_id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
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
			display_name: z.string().optional(),
			email: z.string().min(1).optional(),
			external_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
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
	'contacts.merge': z.strictObject({
		destination_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			source_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			strategy: z.enum(['MERGE']).optional(),
		}),
	}),
	'conversations.list': z.strictObject({
		app_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		contact_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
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
	'conversations.create': z.strictObject({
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
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
			contact_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			metadata: z.string().min(1).optional(),
			metadata_json: z.record(z.string(), z.json()).optional(),
			correlation_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'conversations.get': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'conversations.delete': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'conversations.update': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		update_mask: z.array(z.string().min(1)).optional(),
		metadata_update_strategy: z.enum(['REPLACE', 'MERGE_PATCH']).optional(),
		body: z.strictObject({
			id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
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
			app_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			contact_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			metadata: z.string().min(1).optional(),
			metadata_json: z.record(z.string(), z.json()).optional(),
			correlation_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'conversations.listRecent': z.strictObject({
		app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		only_active: z.boolean().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		order: z.enum(['ASC', 'DESC']).optional(),
	}),
	'events.send': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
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
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string().min(1), z.number().int().transform(String)]),
			client_credentials: z
				.strictObject({
					client_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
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
	'webhooks.get': z.strictObject({
		webhook_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'webhooks.update': z.strictObject({
		webhook_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		update_mask: z.array(z.string().min(1)).optional(),
		body: z.strictObject({
			app_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			client_credentials: z
				.strictObject({
					client_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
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
	'webhooks.delete': z.strictObject({
		webhook_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sms.send': z.strictObject({ body: z.record(z.string(), z.json()) }),
	'sms.preview': z.strictObject({
		per_recipient: z.boolean().optional(),
		number_of_recipients: z.number().int().optional(),
		body: z.record(z.string(), z.json()),
	}),
	'numbers.listActiveNumbers': z.strictObject({
		regionCode: z.string().min(1).optional(),
		'numberPattern.pattern': z.string().min(1).optional(),
		'numberPattern.searchPattern': z
			.enum(['START', 'CONTAINS', 'END'])
			.optional(),
		type: z.enum(['LOCAL', 'MOBILE', 'TOLL_FREE']).optional(),
		capability: z.array(z.enum(['SMS', 'VOICE'])).optional(),
		pageSize: z.number().int().optional(),
		pageToken: z.string().min(1).optional(),
		orderBy: z.enum(['phoneNumber', 'displayName']).optional(),
	}),
	'numbers.updateActiveNumber': z.strictObject({
		phoneNumber: z.string().min(1),
		body: z
			.strictObject({
				displayName: z.string().min(1).optional(),
				smsConfiguration: z
					.strictObject({
						servicePlanId: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						campaignId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					})
					.optional(),
				voiceConfiguration: z.record(z.string(), z.json()).optional(),
				callbackUrl: z.string().min(1).optional(),
			})
			.optional(),
	}),
	'numbers.getActiveNumber': z.strictObject({ phoneNumber: z.string().min(1) }),
	'numbers.releaseNumber': z.strictObject({ phoneNumber: z.string().min(1) }),
	'numbers.listAvailableNumbers': z.strictObject({
		'numberPattern.pattern': z.string().min(1).optional(),
		'numberPattern.searchPattern': z
			.enum(['START', 'CONTAINS', 'END'])
			.optional(),
		regionCode: z.string().min(1),
		type: z.enum(['LOCAL', 'MOBILE', 'TOLL_FREE']),
		capabilities: z.array(z.enum(['SMS', 'VOICE'])).optional(),
		size: z.number().int().optional(),
	}),
	'numbers.getAvailableNumber': z.strictObject({
		phoneNumber: z.string().min(1),
	}),
	'numbers.listAvailableRegions': z.strictObject({
		types: z.array(z.enum(['LOCAL', 'MOBILE', 'TOLL_FREE'])).optional(),
	}),
	'numbers.getEmergencyAddress': z.strictObject({
		phoneNumber: z.string().min(1),
	}),
	'numbers.provisionEmergencyAddress': z.strictObject({
		phoneNumber: z.string().min(1),
		body: z.strictObject({
			displayName: z.string().min(1),
			address: z.strictObject({
				streetNumber: z.string().min(1),
				streetInfo: z.string().min(1),
				location: z.string().min(1).optional(),
				city: z.string().min(1),
				state: z.string().min(1),
				postalCode: z.string().min(1),
				postalCodePlusFour: z.string().min(1).optional(),
			}),
		}),
	}),
	'numbers.deprovisionEmergencyAddress': z.strictObject({
		phoneNumber: z.string().min(1),
	}),
	'numbers.validateEmergencyAddress': z.strictObject({
		phoneNumber: z.string().min(1),
		body: z.strictObject({
			displayName: z.string().min(1),
			address: z.strictObject({
				streetNumber: z.string().min(1),
				streetInfo: z.string().min(1),
				location: z.string().min(1).optional(),
				city: z.string().min(1),
				state: z.string().min(1),
				postalCode: z.string().min(1),
				postalCodePlusFour: z.string().min(1).optional(),
			}),
		}),
	}),
	'fax.send': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1).optional(),
			to: z.json(),
			contentUrl: z.json().optional(),
			headerText: z.string().min(1).optional(),
			headerPageNumbers: z.boolean().optional(),
			headerTimeZone: z.string().min(1).optional(),
			retryDelaySeconds: z.number().int().optional(),
			labels: z.record(z.string(), z.json()).optional(),
			callbackUrl: z.string().min(1).optional(),
			callbackUrlContentType: z
				.enum(['multipart/form-data', 'application/json'])
				.optional(),
			imageConversionMethod: z.enum(['HALFTONE', 'MONOCHROME']).optional(),
			maxRetries: z.number().int().optional(),
			resolution: z.enum(['FINE', 'SUPERFINE']).optional(),
			coverPageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			coverPageData: z.record(z.string(), z.json()).optional(),
			inProgressNotifications: z.boolean().optional(),
			serviceId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			files: z
				.array(
					z.strictObject({
						file: z.string().min(1).optional(),
						fileType: z
							.enum(['DOCX', 'PDF', 'TIF', 'JPG', 'TXT', 'HTML', 'PNG'])
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'fax.list': z.strictObject({
		serviceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		createTime: z.string().min(1).optional(),
		direction: z.enum(['OUTBOUND', 'INBOUND']).optional(),
		status: z
			.enum(['QUEUED', 'IN_PROGRESS', 'COMPLETED', 'FAILURE'])
			.optional(),
		to: z.string().min(1).optional(),
		from: z.string().min(1).optional(),
		labels: z.record(z.string(), z.json()).optional(),
		format: z.enum(['csv']).optional(),
		pageSize: z.number().int().optional(),
		page: z.string().min(1).optional(),
		fromCountry: z.string().min(1).optional(),
		toCountry: z.string().min(1).optional(),
	}),
	'fax.getInfoPerId': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.deleteContentById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.listBlockRules': z.strictObject({
		page: z.string().min(1).optional(),
		pageSize: z.number().int().optional(),
		enabled: z.boolean().optional(),
		direction: z.enum(['inbound', 'outbound', 'both']).optional(),
		numberPattern: z.string().min(1).optional(),
		faxNumber: z.string().min(1).optional(),
	}),
	'fax.createBlockRule': z.strictObject({
		body: z.strictObject({
			faxNumber: z.string().min(1).optional(),
			numberPattern: z.string().min(1),
			inbound: z.boolean().optional(),
			outbound: z.boolean().optional(),
			enabled: z.boolean().optional(),
			notes: z.string().min(1).optional(),
		}),
	}),
	'fax.getBlockRule': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.updateBlockRule': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			faxNumber: z.string().min(1).optional(),
			numberPattern: z.string().min(1).optional(),
			inbound: z.boolean().optional(),
			outbound: z.boolean().optional(),
			enabled: z.boolean().optional(),
			notes: z.string().min(1).optional(),
		}),
	}),
	'fax.deleteBlockRule': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.updateCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				instructions: z.array(z.record(z.string(), z.json())).optional(),
				action: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'voice.getCallResult': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.manageCallWithCallLeg': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		callLeg: z.enum(['caller', 'callee', 'both']),
		body: z
			.strictObject({
				instructions: z.array(z.record(z.string(), z.json())).optional(),
				action: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'voice.getConferenceInfo': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.kickConferenceAll': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.manageConferenceParticipant': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			command: z.enum(['mute', 'unmute', 'onhold', 'resume']),
			moh: z.enum(['ring', 'music1', 'music2', 'music3']).optional(),
		}),
	}),
	'voice.kickConferenceParticipant': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.getNumbers': z.strictObject({}),
	'voice.updateNumbers': z.strictObject({
		body: z
			.strictObject({
				numbers: z.array(z.string().min(1)).optional(),
				applicationkey: z.string().min(1).optional(),
				capability: z.enum(['voice', 'sms']).optional(),
			})
			.optional(),
	}),
	'voice.unassignNumber': z.strictObject({
		body: z
			.strictObject({
				number: z.string().min(1).optional(),
				applicationkey: z.string().min(1).optional(),
				capability: z.enum(['voice', 'sms']).optional(),
			})
			.optional(),
	}),
	'voice.getCallbackUrls': z.strictObject({
		applicationkey: z.string().min(1),
	}),
	'voice.updateCallbackUrls': z.strictObject({
		applicationkey: z.string().min(1),
		body: z
			.strictObject({
				url: z
					.strictObject({
						primary: z.string().min(1).optional(),
						fallback: z.string().min(1).optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'verification.getStatusById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'verification.getStatusByIdentity': z.strictObject({
		identityType: z.enum(['number', 'email']),
		endpoint: z.string().min(1),
		method: z.enum([
			'sms',
			'flashcall',
			'callout',
			'seamless',
			'whatsapp',
			'email',
		]),
	}),
	'verification.getStatusByReference': z.strictObject({
		reference: z.string().min(1),
	}),
};
export const sinchEndpointOutputSchemas = {
	'consents.getConsents': z.looseObject({
		identities: z.array(z.looseObject({})).nullish(),
	}),
	'consents.getConsentsAuditRecords': z.looseObject({
		identity: z.looseObject({ identity: z.string().nullish() }).nullish(),
		audit_records: z.array(z.looseObject({})).nullish(),
	}),
	'contacts.getChannelProfile': z.looseObject({
		profile_name: z.string().nullish(),
	}),
	'contacts.listIdentityConflicts': z.looseObject({
		conflicts: z.array(z.looseObject({})).nullish(),
	}),
	'events.injectEvent': z.looseObject({
		event_id: z.union([z.string(), z.number()]).nullish(),
		accepted_time: z.string().nullish(),
	}),
	'conversations.stopActiveConversation': z
		.union([z.null(), z.looseObject({})])
		.nullable(),
	'conversations.injectMessage': z
		.union([z.null(), z.looseObject({})])
		.nullable(),
	'transcoding.transcodeMessage': z.looseObject({
		transcoded_message: z.record(z.string(), z.json()).nullish(),
	}),
	'projectSettings.getSettings': z.looseObject({
		project_id: z.union([z.string(), z.number()]).nullish(),
		settings: z
			.looseObject({ contact_settings: z.looseObject({}).nullish() })
			.nullish(),
	}),
	'projectSettings.createSettings': z.looseObject({
		project_id: z.union([z.string(), z.number()]).nullish(),
		settings: z
			.looseObject({ contact_settings: z.looseObject({}).nullish() })
			.nullish(),
	}),
	'projectSettings.updateSettings': z.looseObject({
		project_id: z.union([z.string(), z.number()]).nullish(),
		settings: z
			.looseObject({ contact_settings: z.looseObject({}).nullish() })
			.nullish(),
	}),
	'projectSettings.deleteSettings': z
		.union([z.null(), z.looseObject({})])
		.nullable(),
	'sms.retrieveGroup': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		size: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		modified_at: z.string().nullish(),
		child_groups: z.array(z.string()).nullish(),
		auto_update: z
			.looseObject({
				to: z.union([z.string(), z.number()]).nullish(),
				add: z.union([z.string(), z.looseObject({})]).nullish(),
				remove: z.union([z.string(), z.looseObject({})]).nullish(),
			})
			.nullish(),
	}),
	'sms.replaceGroup': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		size: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		modified_at: z.string().nullish(),
		child_groups: z.array(z.string()).nullish(),
		auto_update: z
			.looseObject({
				to: z.union([z.string(), z.number()]).nullish(),
				add: z.union([z.string(), z.looseObject({})]).nullish(),
				remove: z.union([z.string(), z.looseObject({})]).nullish(),
			})
			.nullish(),
	}),
	'sms.updateGroup': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		size: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		modified_at: z.string().nullish(),
		child_groups: z.array(z.string()).nullish(),
		auto_update: z
			.looseObject({
				to: z.union([z.string(), z.number()]).nullish(),
				add: z.union([z.string(), z.looseObject({})]).nullish(),
				remove: z.union([z.string(), z.looseObject({})]).nullish(),
			})
			.nullish(),
	}),
	'sms.deleteGroup': z.union([z.null(), z.looseObject({})]).nullable(),
	'sms.getBatchMessage': z.record(z.string(), z.json()),
	'sms.replaceBatch': z.record(z.string(), z.json()),
	'sms.updateBatchMessage': z.record(z.string(), z.json()),
	'sms.cancelBatchMessage': z.record(z.string(), z.json()),
	'sms.listGroups': z.looseObject({
		count: z.union([z.string(), z.number()]).nullish(),
		page: z.union([z.string(), z.number()]).nullish(),
		groups: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		page_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'sms.createGroup': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		size: z.union([z.string(), z.number()]).nullish(),
		created_at: z.string().nullish(),
		modified_at: z.string().nullish(),
		child_groups: z.array(z.string()).nullish(),
		auto_update: z
			.looseObject({
				to: z.union([z.string(), z.number()]).nullish(),
				add: z.union([z.string(), z.looseObject({})]).nullish(),
				remove: z.union([z.string(), z.looseObject({})]).nullish(),
			})
			.nullish(),
	}),
	'sms.listBatches': z.looseObject({
		count: z.union([z.string(), z.number()]).nullish(),
		page: z.union([z.string(), z.number()]).nullish(),
		batches: z.array(z.record(z.string(), z.json())).nullish(),
		page_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'sms.deliveryFeedback': z.union([z.null(), z.looseObject({})]).nullable(),
	'sms.listInboundMessages': z.looseObject({
		count: z.union([z.string(), z.number()]).nullish(),
		page: z.union([z.string(), z.number()]).nullish(),
		inbounds: z.array(z.record(z.string(), z.json())).nullish(),
		page_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'sms.retrieveInboundMessage': z.record(z.string(), z.json()),
	'sms.getMembers': z.array(z.string()),
	'sms.getDeliveryReports': z.looseObject({
		count: z.union([z.string(), z.number()]).nullish(),
		page: z.union([z.string(), z.number()]).nullish(),
		page_size: z.union([z.string(), z.number()]).nullish(),
		delivery_reports: z
			.array(
				z.looseObject({
					status: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'sms.getDeliveryReportByBatchId': z.looseObject({
		batch_id: z.union([z.string(), z.number()]).nullish(),
		client_reference: z.string().nullish(),
		statuses: z
			.array(z.looseObject({ status: z.string().nullish() }))
			.nullish(),
		total_message_count: z.union([z.string(), z.number()]).nullish(),
		type: z.string().nullish(),
	}),
	'sms.getDeliveryReportByPhoneNumber': z.looseObject({
		applied_originator: z.string().nullish(),
		at: z.string().nullish(),
		batch_id: z.union([z.string(), z.number()]).nullish(),
		client_reference: z.string().nullish(),
		code: z.union([z.string(), z.number()]).nullish(),
		encoding: z.string().nullish(),
		number_of_message_parts: z.union([z.string(), z.number()]).nullish(),
		operator: z.string().nullish(),
		operator_status_at: z.string().nullish(),
		recipient: z.string().nullish(),
		status: z.string(),
		type: z.string().nullish(),
	}),
	'numbers.lookupNumberRequirements': z.looseObject({
		fields: z.record(z.string(), z.json()).nullish(),
		attachments: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					title: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'numbers.createNumberOrder': z.looseObject({
		projectId: z.union([z.string(), z.number()]).nullish(),
		idNumberOrder: z.string().nullish(),
		regionCode: z.string().nullish(),
		state: z.string().nullish(),
		numberType: z.string().nullish(),
		orderNumbers: z.array(z.looseObject({})).nullish(),
		smsConfiguration: z
			.looseObject({
				servicePlanId: z.union([z.string(), z.number()]).nullish(),
				campaignId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		voiceConfiguration: z.record(z.string(), z.json()).nullish(),
		expireTime: z.string().nullish(),
		createTime: z.string().nullish(),
		updateTime: z.string().nullish(),
	}),
	'numbers.getNumberOrder': z.looseObject({
		projectId: z.union([z.string(), z.number()]).nullish(),
		idNumberOrder: z.string().nullish(),
		regionCode: z.string().nullish(),
		state: z.string().nullish(),
		numberType: z.string().nullish(),
		orderNumbers: z.array(z.looseObject({})).nullish(),
		smsConfiguration: z
			.looseObject({
				servicePlanId: z.union([z.string(), z.number()]).nullish(),
				campaignId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		voiceConfiguration: z.record(z.string(), z.json()).nullish(),
		expireTime: z.string().nullish(),
		createTime: z.string().nullish(),
		updateTime: z.string().nullish(),
	}),
	'numbers.updateNumberOrderRegistration': z.looseObject({
		requestDetails: z.record(z.string(), z.json()).nullish(),
		attachments: z.array(z.looseObject({})).nullish(),
		logs: z.array(z.looseObject({ message: z.string().nullish() })).nullish(),
	}),
	'numbers.getNumberOrderRegistration': z.looseObject({
		requestDetails: z.record(z.string(), z.json()).nullish(),
		attachments: z.array(z.looseObject({})).nullish(),
		logs: z.array(z.looseObject({ message: z.string().nullish() })).nullish(),
	}),
	'numbers.submitNumberOrder': z.looseObject({
		projectId: z.union([z.string(), z.number()]).nullish(),
		idNumberOrder: z.string().nullish(),
		regionCode: z.string().nullish(),
		state: z.string().nullish(),
		numberType: z.string().nullish(),
		orderNumbers: z.array(z.looseObject({})).nullish(),
		smsConfiguration: z
			.looseObject({
				servicePlanId: z.union([z.string(), z.number()]).nullish(),
				campaignId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		voiceConfiguration: z.record(z.string(), z.json()).nullish(),
		expireTime: z.string().nullish(),
		createTime: z.string().nullish(),
		updateTime: z.string().nullish(),
	}),
	'numbers.getCallbackConfiguration': z.looseObject({
		projectId: z.union([z.string(), z.number()]).nullish(),
		hmacSecret: z.string().nullish(),
	}),
	'numbers.updateCallbackConfiguration': z.looseObject({
		projectId: z.union([z.string(), z.number()]).nullish(),
		hmacSecret: z.string().nullish(),
	}),
	'fax.createService': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		incomingWebhookUrl: z.string().nullish(),
		webhookContentType: z.string().nullish(),
		defaultForProject: z.boolean().nullish(),
		defaultFrom: z.string().nullish(),
		numberOfRetries: z.union([z.string(), z.number()]).nullish(),
		retryDelaySeconds: z.union([z.string(), z.number()]).nullish(),
		imageConversionMethod: z.string().nullish(),
		coverPageId: z.union([z.string(), z.number()]).nullish(),
		saveOutboundFaxDocuments: z.boolean().nullish(),
		saveInboundFaxDocuments: z.boolean().nullish(),
		scanIncomingBarcodes: z.boolean().nullish(),
		inProgressNotifications: z.boolean().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		resolution: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.listServices': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		services: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'fax.getService': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		incomingWebhookUrl: z.string().nullish(),
		webhookContentType: z.string().nullish(),
		defaultForProject: z.boolean().nullish(),
		defaultFrom: z.string().nullish(),
		numberOfRetries: z.union([z.string(), z.number()]).nullish(),
		retryDelaySeconds: z.union([z.string(), z.number()]).nullish(),
		imageConversionMethod: z.string().nullish(),
		coverPageId: z.union([z.string(), z.number()]).nullish(),
		saveOutboundFaxDocuments: z.boolean().nullish(),
		saveInboundFaxDocuments: z.boolean().nullish(),
		scanIncomingBarcodes: z.boolean().nullish(),
		inProgressNotifications: z.boolean().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		resolution: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.updateService': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		incomingWebhookUrl: z.string().nullish(),
		webhookContentType: z.string().nullish(),
		defaultForProject: z.boolean().nullish(),
		defaultFrom: z.string().nullish(),
		numberOfRetries: z.union([z.string(), z.number()]).nullish(),
		retryDelaySeconds: z.union([z.string(), z.number()]).nullish(),
		imageConversionMethod: z.string().nullish(),
		coverPageId: z.union([z.string(), z.number()]).nullish(),
		saveOutboundFaxDocuments: z.boolean().nullish(),
		saveInboundFaxDocuments: z.boolean().nullish(),
		scanIncomingBarcodes: z.boolean().nullish(),
		inProgressNotifications: z.boolean().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		resolution: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.removeService': z.null().nullable(),
	'fax.addCoverPage': z.looseObject({
		file: z
			.looseObject({
				fileContent: z.string().nullish(),
				fileType: z.string().nullish(),
			})
			.nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		serviceId: z.union([z.string(), z.number()]).nullish(),
		createdTime: z.string().nullish(),
		updatedTime: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.listCoverPages': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		coverPages: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'fax.deleteCoverPage': z.null().nullable(),
	'fax.getCoverPage': z.looseObject({
		file: z
			.looseObject({
				fileContent: z.string().nullish(),
				fileType: z.string().nullish(),
			})
			.nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		name: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		serviceId: z.union([z.string(), z.number()]).nullish(),
		createdTime: z.string().nullish(),
		updatedTime: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.listNumbersForService': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		numbers: z.array(z.looseObject({})).nullish(),
	}),
	'fax.suspendNumber': z.looseObject({
		phoneNumber: z.string().nullish(),
		country: z.string().nullish(),
		suspended: z.boolean().nullish(),
		note: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		serviceId: z.union([z.string(), z.number()]).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.getEmailsForNumber': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		emails: z.array(z.string()).nullish(),
	}),
	'fax.getEmailsForProject': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		emails: z.array(z.looseObject({})).nullish(),
	}),
	'fax.createEmailForProject': z.looseObject({
		email: z.string().nullish(),
		phoneNumbers: z.array(z.looseObject({})).nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.updateEmail': z.looseObject({
		email: z.string().nullish(),
		phoneNumbers: z.array(z.looseObject({})).nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'fax.deleteEmail': z.null().nullable(),
	'fax.getNumbersByEmail': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		phoneNumbers: z.array(z.looseObject({})).nullish(),
	}),
	'fax.listDomains': z.looseObject({
		domains: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
	}),
	'fax.createDomain': z.looseObject({
		result: z.string().nullish(),
		records: z
			.looseObject({
				receivingRecords: z.array(z.record(z.string(), z.json())).nullish(),
				sendingRecords: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.nullish(),
	}),
	'fax.getDomain': z.looseObject({
		domain: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				isDisabled: z.boolean().nullish(),
				name: z.string().nullish(),
				requireTls: z.boolean().nullish(),
				skipVerification: z.boolean().nullish(),
				smtpLogin: z.string().nullish(),
				spamAction: z.string().nullish(),
				state: z.string().nullish(),
				type: z.string().nullish(),
				useAutomaticSenderSecurity: z.boolean().nullish(),
				webPrefix: z.string().nullish(),
				webScheme: z.string().nullish(),
				wildcard: z.boolean().nullish(),
				encryptIncomingMessage: z.boolean().nullish(),
				messageTtl: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		receivingDnsRecords: z
			.array(z.looseObject({ value: z.string().nullish() }))
			.nullish(),
		sendingDnsRecords: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'fax.deleteDomain': z.null().nullable(),
	'fax.verifyDomain': z.looseObject({
		domains: z
			.array(z.looseObject({ message: z.string().nullish() }))
			.nullish(),
	}),
	'fax.listTemplates': z.array(
		z.looseObject({
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'fax.getTemplate': z.looseObject({
		template: z
			.looseObject({
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
				version: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
			})
			.nullish(),
	}),
	'fax.updateTemplate': z.looseObject({
		template: z
			.looseObject({
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				id: z.union([z.string(), z.number()]).nullish(),
				version: z
					.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
					.nullish(),
			})
			.nullish(),
	}),
	'fax.patchUpdateFaxBlockRule': z.looseObject({
		faxBlockRule: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				faxNumber: z.string().nullish(),
				projectId: z.union([z.string(), z.number()]).nullish(),
				numberPattern: z.string().nullish(),
				direction: z.string().nullish(),
				inbound: z.boolean().nullish(),
				outbound: z.boolean().nullish(),
				enabled: z.boolean().nullish(),
				notes: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'voice.callouts': z.looseObject({
		callId: z.union([z.string(), z.number()]).nullish(),
	}),
	'verification.startVerification': z.record(z.string(), z.json()),
	'fax.download': FileOutputSchema,
	'apps.list': z.looseObject({
		apps: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'messages.send': z.looseObject({
		accepted_time: z.string().nullish(),
		message_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.updateMetadata': z.looseObject({
		accept_time: z.string().nullish(),
		channel_identity: z
			.looseObject({
				app_id: z.union([z.string(), z.number()]).nullish(),
				channel: z.string().nullish(),
				identity: z.string().nullish(),
			})
			.nullish(),
		contact_id: z.union([z.string(), z.number()]).nullish(),
		conversation_id: z.union([z.string(), z.number()]).nullish(),
		direction: z.string().nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		metadata: z.string().nullish(),
		injected: z.boolean().nullish(),
		sender_id: z.union([z.string(), z.number()]).nullish(),
		processing_mode: z.string().nullish(),
	}),
	'messages.get': z.looseObject({
		accept_time: z.string().nullish(),
		channel_identity: z
			.looseObject({
				app_id: z.union([z.string(), z.number()]).nullish(),
				channel: z.string().nullish(),
				identity: z.string().nullish(),
			})
			.nullish(),
		contact_id: z.union([z.string(), z.number()]).nullish(),
		conversation_id: z.union([z.string(), z.number()]).nullish(),
		direction: z.string().nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		metadata: z.string().nullish(),
		injected: z.boolean().nullish(),
		sender_id: z.union([z.string(), z.number()]).nullish(),
		processing_mode: z.string().nullish(),
	}),
	'messages.delete': z.union([z.null(), z.looseObject({})]).nullable(),
	'messages.list': z.looseObject({
		messages: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'messages.listByChannelIdentity': z.looseObject({
		messages: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'apps.get': z.looseObject({
		conversation_metadata_report_view: z.string().nullish(),
		display_name: z.string().nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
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
	'apps.delete': z.union([z.null(), z.looseObject({})]).nullable(),
	'webhooks.list': z.looseObject({
		webhooks: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'capability.query': z.looseObject({
		app_id: z.union([z.string(), z.number()]).nullish(),
		recipient: z.record(z.string(), z.json()).nullish(),
		request_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'contacts.list': z.looseObject({
		contacts: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'contacts.create': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.get': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.delete': z.union([z.null(), z.looseObject({})]).nullable(),
	'contacts.update': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'contacts.merge': z.looseObject({
		channel_identities: z
			.array(z.looseObject({ channel: z.string().nullish() }))
			.nullish(),
		channel_priority: z.array(z.string()).nullish(),
		display_name: z.string().nullish(),
		email: z.string().nullish(),
		external_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		language: z.string().nullish(),
		metadata: z.string().nullish(),
	}),
	'conversations.list': z.looseObject({
		conversations: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
		total_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'conversations.create': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		last_received: z.string().nullish(),
		active: z.boolean().nullish(),
		active_channel: z.string().nullish(),
		app_id: z.union([z.string(), z.number()]).nullish(),
		contact_id: z.union([z.string(), z.number()]).nullish(),
		metadata: z.string().nullish(),
		metadata_json: z.record(z.string(), z.json()).nullish(),
		correlation_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'conversations.get': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		last_received: z.string().nullish(),
		active: z.boolean().nullish(),
		active_channel: z.string().nullish(),
		app_id: z.union([z.string(), z.number()]).nullish(),
		contact_id: z.union([z.string(), z.number()]).nullish(),
		metadata: z.string().nullish(),
		metadata_json: z.record(z.string(), z.json()).nullish(),
		correlation_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'conversations.delete': z.union([z.null(), z.looseObject({})]).nullable(),
	'conversations.update': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		last_received: z.string().nullish(),
		active: z.boolean().nullish(),
		active_channel: z.string().nullish(),
		app_id: z.union([z.string(), z.number()]).nullish(),
		contact_id: z.union([z.string(), z.number()]).nullish(),
		metadata: z.string().nullish(),
		metadata_json: z.record(z.string(), z.json()).nullish(),
		correlation_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'conversations.listRecent': z.looseObject({
		conversations: z.array(z.looseObject({})).nullish(),
		total_size: z.union([z.string(), z.number()]).nullish(),
	}),
	'events.send': z.looseObject({
		accepted_time: z.string().nullish(),
		event_id: z.union([z.string(), z.number()]).nullish(),
	}),
	'webhooks.create': z.looseObject({
		app_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		target: z.string().nullish(),
		target_type: z.string().nullish(),
		triggers: z.array(z.string()).nullish(),
	}),
	'webhooks.get': z.looseObject({
		app_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		target: z.string().nullish(),
		target_type: z.string().nullish(),
		triggers: z.array(z.string()).nullish(),
	}),
	'webhooks.update': z.looseObject({
		app_id: z.union([z.string(), z.number()]).nullish(),
		id: z.union([z.string(), z.number()]).nullish(),
		target: z.string().nullish(),
		target_type: z.string().nullish(),
		triggers: z.array(z.string()).nullish(),
	}),
	'webhooks.delete': z.union([z.null(), z.looseObject({})]).nullable(),
	'sms.send': z.record(z.string(), z.json()),
	'sms.preview': z.looseObject({
		number_of_recipients: z.union([z.string(), z.number()]).nullish(),
		number_of_messages: z.union([z.string(), z.number()]).nullish(),
		per_recipient: z.array(z.looseObject({})).nullish(),
	}),
	'numbers.listActiveNumbers': z.looseObject({
		activeNumbers: z
			.array(z.looseObject({ type: z.string().nullish() }))
			.nullish(),
		nextPageToken: z.string().nullish(),
		totalSize: z.union([z.string(), z.number()]).nullish(),
	}),
	'numbers.updateActiveNumber': z.looseObject({
		phoneNumber: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		displayName: z.string().nullish(),
		regionCode: z.string().nullish(),
		type: z.string().nullish(),
		capability: z.array(z.string()).nullish(),
		money: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		paymentIntervalMonths: z.union([z.string(), z.number()]).nullish(),
		nextChargeDate: z.string().nullish(),
		expireAt: z.string().nullish(),
		smsConfiguration: z
			.looseObject({
				scheduledProvisioning: z
					.looseObject({ status: z.json().nullish() })
					.nullish(),
				servicePlanId: z.union([z.string(), z.number()]).nullish(),
				campaignId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		voiceConfiguration: z.record(z.string(), z.json()).nullish(),
		callbackUrl: z.string().nullish(),
	}),
	'numbers.getActiveNumber': z.looseObject({
		phoneNumber: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		displayName: z.string().nullish(),
		regionCode: z.string().nullish(),
		type: z.string().nullish(),
		capability: z.array(z.string()).nullish(),
		money: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		paymentIntervalMonths: z.union([z.string(), z.number()]).nullish(),
		nextChargeDate: z.string().nullish(),
		expireAt: z.string().nullish(),
		smsConfiguration: z
			.looseObject({
				scheduledProvisioning: z
					.looseObject({ status: z.json().nullish() })
					.nullish(),
				servicePlanId: z.union([z.string(), z.number()]).nullish(),
				campaignId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		voiceConfiguration: z.record(z.string(), z.json()).nullish(),
		callbackUrl: z.string().nullish(),
	}),
	'numbers.releaseNumber': z.looseObject({
		phoneNumber: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		displayName: z.string().nullish(),
		regionCode: z.string().nullish(),
		type: z.string().nullish(),
		capability: z.array(z.string()).nullish(),
		money: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		paymentIntervalMonths: z.union([z.string(), z.number()]).nullish(),
		nextChargeDate: z.string().nullish(),
		expireAt: z.string().nullish(),
		smsConfiguration: z
			.looseObject({
				scheduledProvisioning: z
					.looseObject({ status: z.json().nullish() })
					.nullish(),
				servicePlanId: z.union([z.string(), z.number()]).nullish(),
				campaignId: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		voiceConfiguration: z.record(z.string(), z.json()).nullish(),
		callbackUrl: z.string().nullish(),
	}),
	'numbers.listAvailableNumbers': z.looseObject({
		availableNumbers: z
			.array(z.looseObject({ type: z.string().nullish() }))
			.nullish(),
	}),
	'numbers.getAvailableNumber': z.looseObject({
		phoneNumber: z.string().nullish(),
		regionCode: z.string().nullish(),
		type: z.string().nullish(),
		capability: z.array(z.string()).nullish(),
		setupPrice: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		monthlyPrice: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		paymentIntervalMonths: z.union([z.string(), z.number()]).nullish(),
		supportingDocumentationRequired: z.boolean().nullish(),
	}),
	'numbers.listAvailableRegions': z.looseObject({
		availableRegions: z.array(z.looseObject({})).nullish(),
	}),
	'numbers.getEmergencyAddress': z.looseObject({
		streetNumber: z.string().nullish(),
		streetInfo: z.string().nullish(),
		location: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		postalCode: z.string().nullish(),
		postalCodePlusFour: z.string().nullish(),
	}),
	'numbers.provisionEmergencyAddress': z.looseObject({
		streetNumber: z.string().nullish(),
		streetInfo: z.string().nullish(),
		location: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		postalCode: z.string().nullish(),
		postalCodePlusFour: z.string().nullish(),
	}),
	'numbers.deprovisionEmergencyAddress': z
		.union([z.null(), z.looseObject({})])
		.nullable(),
	'numbers.validateEmergencyAddress': z.looseObject({
		phoneNumber: z.string().nullish(),
		displayName: z.string().nullish(),
		validatedAddress: z
			.looseObject({
				streetNumber: z.string().nullish(),
				streetInfo: z.string().nullish(),
				location: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postalCode: z.string().nullish(),
				postalCodePlusFour: z.string().nullish(),
			})
			.nullish(),
		validationResult: z.string().nullish(),
		validationMessage: z.string().nullish(),
		correctedAddress: z
			.looseObject({
				streetNumber: z.string().nullish(),
				streetInfo: z.string().nullish(),
				location: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				postalCode: z.string().nullish(),
				postalCodePlusFour: z.string().nullish(),
			})
			.nullish(),
		candidateAddresses: z.array(z.looseObject({})).nullish(),
	}),
	'fax.send': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		direction: z.string().nullish(),
		from: z.union([z.string(), z.number()]).nullish(),
		to: z.union([z.string(), z.number()]).nullish(),
		contentUrl: z.json().nullish(),
		numberOfPages: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish(),
		price: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		barCodes: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		createTime: z.string().nullish(),
		completedTime: z.string().nullish(),
		pagesSentSuccessfully: z.union([z.string(), z.number()]).nullish(),
		headerText: z.string().nullish(),
		headerPageNumbers: z.boolean().nullish(),
		headerTimeZone: z.string().nullish(),
		retryDelaySeconds: z.union([z.string(), z.number()]).nullish(),
		labels: z.record(z.string(), z.json()).nullish(),
		callbackUrl: z.string().nullish(),
		callbackUrlContentType: z.string().nullish(),
		imageConversionMethod: z.string().nullish(),
		errorType: z.string().nullish(),
		errorCode: z.union([z.string(), z.number()]).nullish(),
		errorMessage: z.string().nullish(),
		maxRetries: z.union([z.string(), z.number()]).nullish(),
		retryCount: z.union([z.string(), z.number()]).nullish(),
		hasFile: z.boolean().nullish(),
		resolution: z.string().nullish(),
		coverPageId: z.union([z.string(), z.number()]).nullish(),
		coverPageData: z.record(z.string(), z.json()).nullish(),
		inProgressNotifications: z.boolean().nullish(),
		fromCountry: z.string().nullish(),
		toCountry: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		serviceId: z.union([z.string(), z.number()]).nullish(),
	}),
	'fax.list': z.union([
		z.looseObject({
			page: z.union([z.string(), z.number()]).nullish(),
			totalPages: z.union([z.string(), z.number()]).nullish(),
			pageSize: z.union([z.string(), z.number()]).nullish(),
			totalItems: z.union([z.string(), z.number()]).nullish(),
			faxes: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		FileOutputSchema,
	]),
	'fax.getInfoPerId': z.looseObject({
		id: z.union([z.string(), z.number()]).nullish(),
		direction: z.string().nullish(),
		from: z.union([z.string(), z.number()]).nullish(),
		to: z.union([z.string(), z.number()]).nullish(),
		contentUrl: z.json().nullish(),
		numberOfPages: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish(),
		price: z
			.looseObject({
				currencyCode: z.string().nullish(),
				amount: z.string().nullish(),
			})
			.nullish(),
		barCodes: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				}),
			)
			.nullish(),
		createTime: z.string().nullish(),
		completedTime: z.string().nullish(),
		pagesSentSuccessfully: z.union([z.string(), z.number()]).nullish(),
		headerText: z.string().nullish(),
		headerPageNumbers: z.boolean().nullish(),
		headerTimeZone: z.string().nullish(),
		retryDelaySeconds: z.union([z.string(), z.number()]).nullish(),
		labels: z.record(z.string(), z.json()).nullish(),
		callbackUrl: z.string().nullish(),
		callbackUrlContentType: z.string().nullish(),
		imageConversionMethod: z.string().nullish(),
		errorType: z.string().nullish(),
		errorCode: z.union([z.string(), z.number()]).nullish(),
		errorMessage: z.string().nullish(),
		maxRetries: z.union([z.string(), z.number()]).nullish(),
		retryCount: z.union([z.string(), z.number()]).nullish(),
		hasFile: z.boolean().nullish(),
		resolution: z.string().nullish(),
		coverPageId: z.union([z.string(), z.number()]).nullish(),
		coverPageData: z.record(z.string(), z.json()).nullish(),
		inProgressNotifications: z.boolean().nullish(),
		fromCountry: z.string().nullish(),
		toCountry: z.string().nullish(),
		projectId: z.union([z.string(), z.number()]).nullish(),
		serviceId: z.union([z.string(), z.number()]).nullish(),
	}),
	'fax.deleteContentById': z.null().nullable(),
	'fax.listBlockRules': z.looseObject({
		page: z.union([z.string(), z.number()]).nullish(),
		totalPages: z.union([z.string(), z.number()]).nullish(),
		pageSize: z.union([z.string(), z.number()]).nullish(),
		totalItems: z.union([z.string(), z.number()]).nullish(),
		faxBlockRules: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'fax.createBlockRule': z.looseObject({
		faxBlockRule: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				faxNumber: z.string().nullish(),
				projectId: z.union([z.string(), z.number()]).nullish(),
				numberPattern: z.string().nullish(),
				direction: z.string().nullish(),
				inbound: z.boolean().nullish(),
				outbound: z.boolean().nullish(),
				enabled: z.boolean().nullish(),
				notes: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'fax.getBlockRule': z.looseObject({
		faxBlockRule: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				faxNumber: z.string().nullish(),
				projectId: z.union([z.string(), z.number()]).nullish(),
				numberPattern: z.string().nullish(),
				direction: z.string().nullish(),
				inbound: z.boolean().nullish(),
				outbound: z.boolean().nullish(),
				enabled: z.boolean().nullish(),
				notes: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'fax.updateBlockRule': z.looseObject({
		faxBlockRule: z
			.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				faxNumber: z.string().nullish(),
				projectId: z.union([z.string(), z.number()]).nullish(),
				numberPattern: z.string().nullish(),
				direction: z.string().nullish(),
				inbound: z.boolean().nullish(),
				outbound: z.boolean().nullish(),
				enabled: z.boolean().nullish(),
				notes: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			})
			.nullish(),
	}),
	'fax.deleteBlockRule': z.null().nullable(),
	'voice.updateCall': z.null().nullable(),
	'voice.getCallResult': z.looseObject({
		from: z.record(z.string(), z.json()).nullish(),
		to: z.record(z.string(), z.json()).nullish(),
		domain: z.string().nullish(),
		callId: z.union([z.string(), z.number()]).nullish(),
		duration: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish(),
		result: z.string().nullish(),
		reason: z.string().nullish(),
		timestamp: z.string().nullish(),
		custom: z.string().nullish(),
		userRate: z
			.looseObject({
				currencyId: z.union([z.string(), z.number()]).nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		debit: z
			.looseObject({
				currencyId: z.union([z.string(), z.number()]).nullish(),
				amount: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
	'voice.manageCallWithCallLeg': z.record(z.string(), z.json()),
	'voice.getConferenceInfo': z.looseObject({
		participants: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'voice.kickConferenceAll': z.null().nullable(),
	'voice.manageConferenceParticipant': z.record(z.string(), z.json()),
	'voice.kickConferenceParticipant': z.record(z.string(), z.json()),
	'voice.getNumbers': z.looseObject({
		numbers: z.array(z.looseObject({})).nullish(),
	}),
	'voice.updateNumbers': z.null().nullable(),
	'voice.unassignNumber': z.null().nullable(),
	'voice.getCallbackUrls': z.looseObject({
		url: z
			.looseObject({
				primary: z.string().nullish(),
				fallback: z.string().nullish(),
			})
			.nullish(),
	}),
	'voice.updateCallbackUrls': z.null().nullable(),
	'verification.getStatusById': z.record(z.string(), z.json()),
	'verification.getStatusByIdentity': z.record(z.string(), z.json()),
	'verification.getStatusByReference': z.record(z.string(), z.json()),
};
