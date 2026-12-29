// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { FileOutputSchema } from 'corsair/http';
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
			].includes(k) &&
			(names.test(k) || hasSensitiveSetting(v, names)),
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

export const signalwireEndpointInputSchemas = {
	'datasphere.listDocuments': z.strictObject({
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'datasphere.createDocument': z.strictObject({
		body: z.record(z.string(), z.json()),
	}),
	'datasphere.searchDocuments': z.strictObject({
		body: z.strictObject({
			tags: z.array(z.string().min(1)).optional(),
			document_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			query_string: z.string().min(1),
			distance: z.number().optional(),
			count: z.number().int().optional(),
			language: z.string().min(1).optional(),
			pos_to_expand: z.array(z.string().min(1)).optional(),
			max_synonyms: z.number().int().optional(),
		}),
	}),
	'datasphere.listDocumentChunks': z.strictObject({
		documentId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'datasphere.getDocumentChunk': z.strictObject({
		documentId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		chunkId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'datasphere.deleteDocumentChunk': z.strictObject({
		documentId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		chunkId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'datasphere.getDocument': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'datasphere.updateDocument': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ tags: z.array(z.string().min(1)) }),
	}),
	'datasphere.deleteDocument': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listAliasAddresses': z.strictObject({
		page_size: z.number().int().optional(),
		page_number: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'fabric.createAliasAddress': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			resource_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			display_name: z.string().min(1).optional(),
			channels: z.array(z.enum(['audio', 'messaging', 'video'])).optional(),
			codecs: z
				.array(z.enum(['OPUS', 'G722', 'PCMU', 'PCMA', 'G729', 'VP8', 'H264']))
				.optional(),
			context: z.enum(['public', 'private']).optional(),
		}),
	}),
	'fabric.getAliasAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateAliasAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			display_name: z.string().min(1).optional(),
			channels: z.array(z.enum(['audio', 'messaging', 'video'])).optional(),
			codecs: z
				.array(z.enum(['OPUS', 'G722', 'PCMU', 'PCMA', 'G729', 'VP8', 'H264']))
				.optional(),
			context: z.enum(['public', 'private']).optional(),
		}),
	}),
	'fabric.deleteAliasAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listPhoneNumberAddresses': z.strictObject({
		page_size: z.number().int().optional(),
		page_number: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'fabric.createPhoneNumberAddress': z
		.strictObject({
			body: z.strictObject({
				phone_number_id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				number: z.string().min(1).optional(),
				resource_id: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
				handler_type: z.enum(['calling', 'messaging']),
			}),
		})
		.refine((v) => Boolean(v.body.number || v.body.phone_number_id)),
	'fabric.getPhoneNumberAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updatePhoneNumberAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			resource_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'fabric.deletePhoneNumberAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listResources': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.listAiAgents': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createAiAgent': z.strictObject({
		body: z.strictObject({
			hints: z.array(z.string().min(1)).optional(),
			languages: z.array(z.record(z.string(), z.json())).optional(),
			params: z.record(z.string(), z.json()).optional(),
			post_prompt: z.record(z.string(), z.json()).optional(),
			pronounce: z.array(z.record(z.string(), z.json())).optional(),
			prompt: z.record(z.string(), z.json()),
			SWAIG: z.record(z.string(), z.json()).optional(),
			name: z.string().min(1),
		}),
	}),
	'fabric.listAiAgentAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		ai_agent_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'fabric.getAiAgent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateAiAgent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			hints: z.array(z.string().min(1)).optional(),
			languages: z.array(z.record(z.string(), z.json())).optional(),
			params: z.record(z.string(), z.json()).optional(),
			post_prompt: z.record(z.string(), z.json()).optional(),
			pronounce: z.array(z.record(z.string(), z.json())).optional(),
			prompt: z.record(z.string(), z.json()).optional(),
			SWAIG: z.record(z.string(), z.json()).optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'fabric.deleteAiAgent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listCallFlows': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createCallFlow': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			flow_data: z.record(z.string(), z.json()).optional(),
			relayml: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'fabric.getCallFlow': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateCallFlow': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			title: z.string().min(1),
			document_version: z.number().int(),
			flow_data: z.record(z.string(), z.json()).optional(),
			relayml: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'fabric.deleteCallFlow': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listCallFlowAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listCallFlowVersions': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.deployCallFlowVersion': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.record(z.string(), z.json()),
	}),
	'fabric.listConferenceRooms': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createConferenceRoom': z
		.strictObject({
			body: z.strictObject({
				name: z.string().min(1).optional(),
				display_name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				join_from: z.string().min(1).optional(),
				join_until: z.string().min(1).optional(),
				max_members: z.number().int().optional(),
				quality: z.enum(['1080p', '720p']).optional(),
				remove_at: z.string().min(1).optional(),
				remove_after_seconds_elapsed: z.number().int().optional(),
				layout: z
					.enum([
						'grid-responsive',
						'grid-responsive-mobile',
						'highlight-1-responsive',
						'1x1',
						'2x1',
						'2x2',
						'5up',
						'3x3',
						'4x4',
						'5x5',
						'6x6',
						'8x8',
						'10x10',
					])
					.optional(),
				record_on_start: z.boolean().optional(),
				enable_room_previews: z.boolean().optional(),
				meta: z.record(z.string(), z.json()).optional(),
				sync_audio_video: z.boolean().optional(),
				tone_on_entry_and_exit: z.boolean().optional(),
				room_join_video_off: z.boolean().optional(),
				user_join_video_off: z.boolean().optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use fabric.createConferenceRoomWithLiveSettings for live settings.',
		),
	'fabric.getConferenceRoom': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateConferenceRoom': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				name: z.string().min(1).optional(),
				display_name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				join_from: z.string().min(1).optional(),
				join_until: z.string().min(1).optional(),
				max_members: z.number().int().optional(),
				quality: z.enum(['1080p', '720p']).optional(),
				remove_at: z.string().min(1).optional(),
				remove_after_seconds_elapsed: z.number().int().optional(),
				layout: z
					.enum([
						'grid-responsive',
						'grid-responsive-mobile',
						'highlight-1-responsive',
						'1x1',
						'2x1',
						'2x2',
						'5up',
						'3x3',
						'4x4',
						'5x5',
						'6x6',
						'8x8',
						'10x10',
					])
					.optional(),
				record_on_start: z.boolean().optional(),
				enable_room_previews: z.boolean().optional(),
				meta: z.record(z.string(), z.json()).optional(),
				sync_audio_video: z.boolean(),
				tone_on_entry_and_exit: z.boolean().optional(),
				room_join_video_off: z.boolean().optional(),
				user_join_video_off: z.boolean().optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use fabric.updateConferenceRoomWithLiveSettings for live settings.',
		),
	'fabric.deleteConferenceRoom': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listConferenceRoomAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listCxmlApplications': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.getCxmlApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateCxmlApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			display_name: z.string().min(1).optional(),
			account_sid: z.string().min(1).optional(),
			voice_url: z.string().min(1).optional(),
			voice_method: z.enum(['GET', 'POST']).optional(),
			voice_fallback_url: z.string().min(1).optional(),
			voice_fallback_method: z.enum(['GET', 'POST']).optional(),
			status_callback: z.string().min(1).optional(),
			status_callback_method: z.enum(['GET', 'POST']).optional(),
			sms_url: z.string().min(1).optional(),
			sms_method: z.enum(['GET', 'POST']).optional(),
			sms_fallback_url: z.string().min(1).optional(),
			sms_fallback_method: z.enum(['GET', 'POST']).optional(),
			sms_status_callback: z.string().min(1).optional(),
			sms_status_callback_method: z.enum(['GET', 'POST']).optional(),
		}),
	}),
	'fabric.deleteCxmlApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listCxmlApplicationAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listCxmlWebhooks': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createCxmlWebhook': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			script_type: z.enum(['calling', 'messaging', 'faxing']).optional(),
			used_for: z.enum(['calling', 'messaging', 'faxing']).optional(),
			primary_request_url: z.string().min(1),
			primary_request_method: z.enum(['GET', 'POST']).optional(),
			fallback_request_url: z.string().min(1).optional(),
			fallback_request_method: z.enum(['GET', 'POST']).optional(),
			status_callback_url: z.string().min(1).optional(),
			status_callback_method: z.enum(['GET', 'POST']).optional(),
		}),
	}),
	'fabric.listCxmlWebhookAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		cxml_webhook_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'fabric.getCxmlWebhook': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateCxmlWebhook': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			script_type: z.enum(['calling', 'messaging', 'faxing']).optional(),
			used_for: z.enum(['calling', 'messaging', 'faxing']).optional(),
			primary_request_url: z.string().min(1).optional(),
			primary_request_method: z.enum(['GET', 'POST']).optional(),
			fallback_request_url: z.string().min(1).optional(),
			fallback_request_method: z.enum(['GET', 'POST']).optional(),
			status_callback_url: z.string().min(1).optional(),
			status_callback_method: z.enum(['GET', 'POST']).optional(),
		}),
	}),
	'fabric.deleteCxmlWebhook': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listDialogflowAgents': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.getDialogflowAgent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateDialogflowAgent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			say_enabled: z.boolean().optional(),
			say: z.string().min(1).optional(),
			voice: z.string().min(1).optional(),
		}),
	}),
	'fabric.deleteDialogflowAgent': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listDialogflowAgentAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listFreeswitchConnectors': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createFreeswitchConnector': z.strictObject({
		body: z.strictObject({ name: z.string().min(1), token: z.string().min(1) }),
	}),
	'fabric.getFreeswitchConnector': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateFreeswitchConnector': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			caller_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			send_as: z.string().min(1).optional(),
		}),
	}),
	'fabric.deleteFreeswitchConnector': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listFreeswitchConnectorAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listRelayApplications': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createRelayApplication': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			topic: z.string().min(1),
			call_status_callback_url: z.string().min(1).optional(),
		}),
	}),
	'fabric.getRelayApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateRelayApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			topic: z.string().min(1).optional(),
			call_status_callback_url: z.string().min(1).optional(),
		}),
	}),
	'fabric.deleteRelayApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listRelayApplicationAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSipCredentials': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createSipCredential': z.strictObject({
		body: z.strictObject({
			username: z.string().min(1),
			password: z.string().min(1),
			caller_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			send_as: z.string().min(1).optional(),
			ciphers: z
				.array(
					z.enum([
						'AEAD_AES_256_GCM_8',
						'AES_256_CM_HMAC_SHA1_80',
						'AES_CM_128_HMAC_SHA1_80',
						'AES_256_CM_HMAC_SHA1_32',
						'AES_CM_128_HMAC_SHA1_32',
					]),
				)
				.optional(),
			codecs: z
				.array(
					z.enum([
						'PCMU',
						'PCMA',
						'G722',
						'G729',
						'OPUS',
						'OPUS@48000H@20I',
						'OPUS@24000H@20I',
						'OPUS@16000H@20I',
						'OPUS@8000H@20I',
						'VP8',
						'H264',
					]),
				)
				.optional(),
			encryption: z.enum(['required', 'optional', 'default']).optional(),
			call_handler: z
				.enum(['default', 'passthrough', 'block-pstn', 'resource'])
				.optional(),
			calling_handler_resource_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'fabric.getSipCredential': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateSipCredential': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			username: z.string().min(1).optional(),
			password: z.string().min(1).optional(),
			caller_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			send_as: z.string().min(1).optional(),
			ciphers: z
				.array(
					z.enum([
						'AEAD_AES_256_GCM_8',
						'AES_256_CM_HMAC_SHA1_80',
						'AES_CM_128_HMAC_SHA1_80',
						'AES_256_CM_HMAC_SHA1_32',
						'AES_CM_128_HMAC_SHA1_32',
					]),
				)
				.optional(),
			codecs: z
				.array(
					z.enum([
						'PCMU',
						'PCMA',
						'G722',
						'G729',
						'OPUS',
						'OPUS@48000H@20I',
						'OPUS@24000H@20I',
						'OPUS@16000H@20I',
						'OPUS@8000H@20I',
						'VP8',
						'H264',
					]),
				)
				.optional(),
			encryption: z.enum(['required', 'optional', 'default']).optional(),
			call_handler: z
				.enum(['default', 'passthrough', 'block-pstn', 'resource'])
				.optional(),
			calling_handler_resource_id: z.json().optional(),
		}),
	}),
	'fabric.deleteSipCredential': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSipCredentialAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSipGateways': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createSipGateway': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			uri: z.string().min(1),
			encryption: z.enum(['required', 'optional', 'forbidden']),
			ciphers: z.array(
				z.enum([
					'AEAD_AES_256_GCM_8',
					'AES_256_CM_HMAC_SHA1_80',
					'AES_CM_128_HMAC_SHA1_80',
					'AES_256_CM_HMAC_SHA1_32',
					'AES_CM_128_HMAC_SHA1_32',
				]),
			),
			codecs: z.array(
				z.enum([
					'PCMU',
					'PCMA',
					'G722',
					'G729',
					'OPUS',
					'OPUS@48000H@20I',
					'OPUS@24000H@20I',
					'OPUS@16000H@20I',
					'OPUS@8000H@20I',
					'VP8',
					'H264',
				]),
			),
		}),
	}),
	'fabric.getSipGateway': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateSipGateway': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			uri: z.string().min(1),
			encryption: z.enum(['required', 'optional', 'forbidden']),
			ciphers: z.array(
				z.enum([
					'AEAD_AES_256_GCM_8',
					'AES_256_CM_HMAC_SHA1_80',
					'AES_CM_128_HMAC_SHA1_80',
					'AES_256_CM_HMAC_SHA1_32',
					'AES_CM_128_HMAC_SHA1_32',
				]),
			),
			codecs: z.array(
				z.enum([
					'PCMU',
					'PCMA',
					'G722',
					'G729',
					'OPUS',
					'OPUS@48000H@20I',
					'OPUS@24000H@20I',
					'OPUS@16000H@20I',
					'OPUS@8000H@20I',
					'VP8',
					'H264',
				]),
			),
		}),
	}),
	'fabric.deleteSipGateway': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSipGatewayAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSwmlScripts': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createSwmlScript': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			script_type: z.enum(['calling', 'messaging']).optional(),
			contents: z.json(),
			status_callback_url: z.string().min(1).optional(),
		}),
	}),
	'fabric.getSwmlScript': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateSwmlScript': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			script_type: z.enum(['calling', 'messaging']).optional(),
			contents: z.json().optional(),
			status_callback_url: z.string().min(1).optional(),
		}),
	}),
	'fabric.deleteSwmlScript': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSwmlScriptAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSwmlWebhooks': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'fabric.createSwmlWebhook': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			script_type: z.enum(['calling', 'messaging']).optional(),
			used_for: z.enum(['calling', 'messaging']).optional(),
			primary_request_url: z.string().min(1),
			primary_request_method: z.enum(['GET', 'POST']).optional(),
			fallback_request_url: z.string().min(1).optional(),
			fallback_request_method: z.enum(['GET', 'POST']).optional(),
			status_callback_url: z.string().min(1).optional(),
			status_callback_method: z.enum(['GET', 'POST']).optional(),
		}),
	}),
	'fabric.getSwmlWebhook': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateSwmlWebhook': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			script_type: z.enum(['calling', 'messaging']).optional(),
			used_for: z.enum(['calling', 'messaging']).optional(),
			primary_request_url: z.string().min(1).optional(),
			primary_request_method: z.enum(['GET', 'POST']).optional(),
			fallback_request_url: z.string().min(1).optional(),
			fallback_request_method: z.enum(['GET', 'POST']).optional(),
			status_callback_url: z.string().min(1).optional(),
			status_callback_method: z.enum(['GET', 'POST']).optional(),
		}),
	}),
	'fabric.deleteSwmlWebhook': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listSwmlWebhookAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		swml_webhook_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'fabric.getResource': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.deleteResource': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.listResourceAddresses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.assignResourceDomainApplication': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			domain_application_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'fabric.assignResourcePhoneRoute': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			phone_route_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			handler: z.enum(['calling', 'messaging']),
		}),
	}),
	'fabric.assignResourceToSipCredential': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			sip_endpoint_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'fabric.assignResourceWhatsappNumber': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			whatsapp_number_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			handler: z.enum(['calling', 'messaging']),
		}),
	}),
	'fabric.listSipAddresses': z.strictObject({
		page_size: z.number().int().optional(),
		page_number: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'fabric.createSipAddress': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			user: z.string().min(1).optional(),
			context_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			calling_handler_resource_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			ip_auth_enabled: z.boolean().optional(),
			ip_auth: z.array(z.string().min(1)).optional(),
			codecs: z
				.array(z.enum(['OPUS', 'G722', 'PCMU', 'PCMA', 'G729', 'VP8', 'H264']))
				.optional(),
			ciphers: z
				.array(
					z.enum([
						'AEAD_AES_256_GCM_8',
						'AES_256_CM_HMAC_SHA1_80',
						'AES_CM_128_HMAC_SHA1_80',
						'AES_256_CM_HMAC_SHA1_32',
						'AES_CM_128_HMAC_SHA1_32',
					]),
				)
				.optional(),
			encryption: z.enum(['required', 'optional', 'forbidden']).optional(),
			password: z.string().min(1).optional(),
		}),
	}),
	'fabric.getSipAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.updateSipAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			user: z.string().min(1).optional(),
			context_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			ip_auth_enabled: z.boolean().optional(),
			ip_auth: z.array(z.string().min(1)).optional(),
			codecs: z
				.array(z.enum(['OPUS', 'G722', 'PCMU', 'PCMA', 'G729', 'VP8', 'H264']))
				.optional(),
			ciphers: z
				.array(
					z.enum([
						'AEAD_AES_256_GCM_8',
						'AES_256_CM_HMAC_SHA1_80',
						'AES_CM_128_HMAC_SHA1_80',
						'AES_256_CM_HMAC_SHA1_32',
						'AES_CM_128_HMAC_SHA1_32',
					]),
				)
				.optional(),
			encryption: z.enum(['required', 'optional', 'forbidden']).optional(),
			password: z.string().min(1).optional(),
		}),
	}),
	'fabric.deleteSipAddress': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fax.listFaxLogs': z.strictObject({
		include_deleted: z.boolean().optional(),
		created_before: z.string().min(1).optional(),
		created_on: z.string().min(1).optional(),
		created_after: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'fax.getFaxLog': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'logs.listConferences': z.strictObject({
		include_deleted: z.boolean().optional(),
		created_before: z.string().min(1).optional(),
		created_on: z.string().min(1).optional(),
		created_after: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'messaging.listMessageLogs': z.strictObject({
		created_before: z.string().min(1).optional(),
		created_on: z.string().min(1).optional(),
		created_after: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'messaging.getMessageLog': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messaging.createMessage': z.strictObject({
		body: z.looseObject({
			from: z.string().min(1),
			to: z.string().min(1),
			body: z.string().optional(),
			media: z.array(z.string()).optional(),
			status_callback: z.string().optional(),
		}),
	}),
	'messaging.listWhatsappBusinesses': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'messaging.listWhatsappNumbers': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'messaging.retrieveWhatsappNumber': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messaging.listWhatsappTemplates': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		whatsapp_business_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		status: z
			.enum([
				'approved',
				'archived',
				'deleted',
				'disabled',
				'flagged',
				'in_appeal',
				'limit_exceeded',
				'locked',
				'paused',
				'pending',
				'reinstated',
				'pending_deletion',
				'rejected',
			])
			.optional(),
	}),
	'messaging.createWhatsappTemplate': z.strictObject({
		body: z.strictObject({
			whatsapp_business_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			name: z.string().min(1),
			language: z.string().min(1),
			category: z.enum(['utility', 'marketing', 'authentication']),
			parameter_format: z.enum(['named', 'positional']),
			components: z.array(
				z.looseObject({
					type: z.string().min(1),
					text: z.string().optional(),
					buttons: z.array(z.record(z.string(), z.json())).optional(),
				}),
			),
		}),
	}),
	'messaging.retrieveWhatsappTemplate': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messaging.updateWhatsappTemplate': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			category: z.enum(['utility', 'marketing', 'authentication']).optional(),
			components: z
				.array(
					z.looseObject({
						type: z.string().min(1),
						text: z.string().optional(),
						buttons: z.array(z.record(z.string(), z.json())).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'messaging.deleteWhatsappTemplate': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'phoneNumbers.retrieveCallerIdName': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'phoneNumbers.requestCallerIdName': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'phoneNumbers.clearCallerIdName': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'verifiedCallerIds.redialVerificationCall': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'verifiedCallerIds.validateVerificationCode': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ verification_code: z.string().min(1) }),
	}),
	'video.createVideoConference': z
		.strictObject({
			body: z.strictObject({
				name: z.string().min(1).optional(),
				display_name: z.string().min(1),
				description: z.string().min(1).optional(),
				join_from: z.string().min(1).optional(),
				join_until: z.string().min(1).optional(),
				quality: z.enum(['720p', '1080p']).optional(),
				layout: z
					.enum([
						'grid-responsive',
						'grid-responsive-mobile',
						'highlight-1-responsive',
						'1x1',
						'2x1',
						'2x2',
						'5up',
						'3x3',
						'4x4',
						'5x5',
						'6x6',
						'8x8',
						'10x10',
					])
					.optional(),
				size: z.enum(['small', 'medium', 'large']).optional(),
				record_on_start: z.boolean().optional(),
				enable_room_previews: z.boolean().optional(),
				enable_chat: z.boolean().optional(),
				dark_primary: z.string().min(1).optional(),
				dark_background: z.string().min(1).optional(),
				dark_foreground: z.string().min(1).optional(),
				dark_success: z.string().min(1).optional(),
				dark_negative: z.string().min(1).optional(),
				light_primary: z.string().min(1).optional(),
				light_background: z.string().min(1).optional(),
				light_foreground: z.string().min(1).optional(),
				light_success: z.string().min(1).optional(),
				light_negative: z.string().min(1).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use video.createVideoConferenceWithLiveSettings for live settings.',
		),
	'video.listVideoConferences': z.strictObject({
		starts_after: z.string().min(1).optional(),
		ends_before: z.string().min(1).optional(),
		include_active_session: z.boolean().optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.getVideoConference': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		include_active_session: z.boolean().optional(),
	}),
	'video.updateVideoConference': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				display_name: z.string().min(1),
				description: z.string().min(1).optional(),
				join_from: z.string().min(1).optional(),
				join_until: z.string().min(1).optional(),
				quality: z.enum(['720p', '1080p']).optional(),
				layout: z
					.enum([
						'grid-responsive',
						'grid-responsive-mobile',
						'highlight-1-responsive',
						'1x1',
						'2x1',
						'2x2',
						'5up',
						'3x3',
						'4x4',
						'5x5',
						'6x6',
						'8x8',
						'10x10',
					])
					.optional(),
				size: z.enum(['small', 'medium', 'large']).optional(),
				record_on_start: z.boolean().optional(),
				tone_on_entry_and_exit: z.boolean().optional(),
				room_join_video_off: z.boolean().optional(),
				user_join_video_off: z.boolean().optional(),
				enable_room_previews: z.boolean().optional(),
				enable_chat: z.boolean().optional(),
				dark_primary: z.string().min(1).optional(),
				dark_background: z.string().min(1).optional(),
				dark_foreground: z.string().min(1).optional(),
				dark_success: z.string().min(1).optional(),
				dark_negative: z.string().min(1).optional(),
				light_primary: z.string().min(1).optional(),
				light_background: z.string().min(1).optional(),
				light_foreground: z.string().min(1).optional(),
				light_success: z.string().min(1).optional(),
				light_negative: z.string().min(1).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use video.updateVideoConferenceWithLiveSettings for live settings.',
		),
	'video.deleteVideoConference': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.listLogs': z.strictObject({
		include_deleted: z.boolean().optional(),
		created_before: z.string().min(1).optional(),
		created_on: z.string().min(1).optional(),
		created_after: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.getLog': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.listRoomRecordings': z.strictObject({
		media_ttl: z.number().int().optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.getRoomRecording': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		media_ttl: z.number().int().optional(),
	}),
	'video.deleteRoomRecording': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.listRoomRecordingEvents': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.listRoomSessions': z.strictObject({
		room_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		room_name: z.string().min(1).optional(),
		room_name_matches: z.string().min(1).optional(),
		status: z.enum(['in-progress', 'completed']).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.getRoomSession': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.listRoomSessionEvents': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.listRoomSessionMembers': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.listRoomSessionRecordings': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		media_ttl: z.number().int().optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.createRoom': z
		.strictObject({
			body: z.strictObject({
				name: z.string().min(1).optional(),
				display_name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				max_members: z.number().int().optional(),
				quality: z.enum(['720p', '1080p']).optional(),
				join_from: z.string().min(1).optional(),
				join_until: z.string().min(1).optional(),
				remove_at: z.string().min(1).optional(),
				remove_after_seconds_elapsed: z.number().int().optional(),
				layout: z
					.enum([
						'grid-responsive',
						'grid-responsive-mobile',
						'highlight-1-responsive',
						'1x1',
						'2x1',
						'2x2',
						'5up',
						'3x3',
						'4x4',
						'5x5',
						'6x6',
						'8x8',
						'10x10',
					])
					.optional(),
				record_on_start: z.boolean().optional(),
				enable_room_previews: z.boolean().optional(),
				meta: z.record(z.string(), z.json()).optional(),
				sync_audio_video: z.boolean().optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use video.createRoomWithLiveSettings for live settings.',
		),
	'video.listRooms': z.strictObject({
		include_active_session: z.boolean().optional(),
		starts_after: z.string().min(1).optional(),
		ends_before: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'video.getRoom': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		include_active_session: z.boolean().optional(),
	}),
	'video.updateRoom': z
		.strictObject({
			id: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				display_name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				max_members: z.number().int().optional(),
				quality: z.enum(['720p', '1080p']).optional(),
				join_from: z.string().min(1).optional(),
				join_until: z.string().min(1).optional(),
				remove_at: z.string().min(1).optional(),
				remove_after_seconds_elapsed: z.number().int().optional(),
				layout: z
					.enum([
						'grid-responsive',
						'grid-responsive-mobile',
						'highlight-1-responsive',
						'1x1',
						'2x1',
						'2x2',
						'5up',
						'3x3',
						'4x4',
						'5x5',
						'6x6',
						'8x8',
						'10x10',
					])
					.optional(),
				record_on_start: z.boolean().optional(),
				enable_room_previews: z.boolean().optional(),
				meta: z.record(z.string(), z.json()).optional(),
				sync_audio_video: z.boolean().optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use video.updateRoomWithLiveSettings for live settings.',
		),
	'video.deleteRoom': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.getRoomByName': z.strictObject({
		name: z.string().min(1),
		include_active_session: z.boolean().optional(),
	}),
	'voice.listVoiceLogs': z.strictObject({
		created_before: z.string().min(1).optional(),
		created_on: z.string().min(1).optional(),
		created_after: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'voice.getVoiceLog': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.listVoiceLogEvents': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'phoneNumbers.list': z.strictObject({
		filter_name: z.string().min(1).optional(),
		filter_number: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'phoneNumbers.purchase': z.strictObject({
		body: z.strictObject({ number: z.string().min(1) }),
	}),
	'calling.executeCommand': z.strictObject({
		body: z.discriminatedUnion('command', [
			z.strictObject({
				command: z.literal('dial'),
				params: z
					.looseObject({
						from: z.string().min(1),
						to: z.string().min(1).optional(),
						to_script: z.string().min(1).optional(),
						url: z.url().optional(),
						swml: z.json().optional(),
						status_url: z.url().optional(),
					})
					.refine(
						(v) => Boolean(v.to || v.to_script),
						'Supply to or to_script.',
					),
			}),
			z.strictObject({
				command: z.literal('update'),
				params: z.looseObject({
					id: z.string().min(1),
					url: z.string().optional(),
					swml: z.json().optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.end'),
				id: z.string().min(1),
				params: z.looseObject({
					reason: z
						.enum(['hangup', 'cancel', 'busy', 'noAnswer', 'decline', 'error'])
						.optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.disconnect'),
				id: z.string().min(1),
				params: z.record(z.string(), z.json()),
			}),
			z.strictObject({
				command: z.literal('calling.ai_hold'),
				id: z.string().min(1),
				params: z.looseObject({
					timeout: z.json().optional(),
					prompt: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.ai_unhold'),
				id: z.string().min(1),
				params: z.looseObject({ prompt: z.string().min(1).optional() }),
			}),
			z.strictObject({
				command: z.literal('calling.ai_message'),
				id: z.string().min(1),
				params: z.looseObject({
					role: z.enum(['system', 'user', 'assistant']).optional(),
					message_text: z.string().min(1).optional(),
					reset: z
						.looseObject({
							full_reset: z.boolean().optional(),
							user_prompt: z.string().min(1).optional(),
							system_prompt: z.string().min(1).optional(),
						})
						.optional(),
					global_data: z.record(z.string(), z.json()).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.ai.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.ai_sidecar'),
				id: z.string().min(1),
				params: z.record(z.string(), z.json()),
			}),
			z.strictObject({
				command: z.literal('calling.ai_sidecar.poke'),
				id: z.string().min(1),
				params: z.looseObject({ text: z.string().min(1) }),
			}),
			z.strictObject({
				command: z.literal('calling.ai_sidecar.ask'),
				id: z.string().min(1),
				params: z.looseObject({ text: z.string().min(1) }),
			}),
			z.strictObject({
				command: z.literal('calling.ai_sidecar.stop'),
				id: z.string().min(1),
				params: z.record(z.string(), z.json()),
			}),
			z.strictObject({
				command: z.literal('calling.ai_sidecar.status'),
				id: z.string().min(1),
				params: z.record(z.string(), z.json()),
			}),
			z.strictObject({
				command: z.literal('calling.play'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					play: z.array(z.record(z.string(), z.json())),
					volume: z.number().optional(),
					direction: z.enum(['listen', 'speak', 'both']).optional(),
					loop: z.number().int().optional(),
					language: z.string().min(1).optional(),
					voice: z.string().min(1).optional(),
					gender: z.enum(['male', 'female']).optional(),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.play.pause'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.play.resume'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.play.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.play.volume'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					volume: z.number(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.record'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					record: z.looseObject({
						audio: z.looseObject({
							beep: z.boolean().optional(),
							format: z.enum(['mp3', 'wav', 'mp4']).optional(),
							stereo: z.boolean().optional(),
							direction: z.enum(['listen', 'speak', 'both']).optional(),
							initial_timeout: z.number().optional(),
							end_silence_timeout: z.number().optional(),
							max_length: z.number().int().optional(),
							terminators: z.string().min(1).optional(),
							input_sensitivity: z.number().optional(),
						}),
					}),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.record.pause'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					behavior: z.enum(['skip', 'silence']).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.record.resume'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.record.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.collect'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					initial_timeout: z.number().optional(),
					digits: z
						.looseObject({
							max: z.number().int(),
							terminators: z.string().min(1).optional(),
							digit_timeout: z.number().optional(),
						})
						.optional(),
					speech: z
						.looseObject({
							end_silence_timeout: z.number().optional(),
							speech_timeout: z.number().optional(),
							language: z.string().min(1).optional(),
							hints: z.array(z.string().min(1)).optional(),
							model: z.string().min(1).optional(),
							engine: z.enum(['Google', 'Google.V2', 'Deepgram']).optional(),
						})
						.optional(),
					continuous: z.boolean().optional(),
					partial_results: z.boolean().optional(),
					send_start_of_input: z.boolean().optional(),
					start_input_timers: z.boolean().optional(),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.collect.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.collect.start_input_timers'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.detect'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					detect: z.record(z.string(), z.json()),
					timeout: z.number().optional(),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.detect.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.tap'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					tap: z.looseObject({
						type: z.enum(['audio']),
						params: z.looseObject({
							direction: z.enum(['listen', 'speak', 'both']),
						}),
					}),
					device: z.record(z.string(), z.json()),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.tap.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.transcribe'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.transcribe.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.stream'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					url: z.string().min(1),
					name: z.string().min(1).optional(),
					codec: z.string().min(1).optional(),
					track: z
						.enum(['inbound_track', 'outbound_track', 'both_tracks'])
						.optional(),
					authorization_bearer_token: z.string().min(1).optional(),
					custom_parameters: z.record(z.string(), z.json()).optional(),
					status_url: z.string().min(1).optional(),
					status_url_method: z.enum(['GET', 'POST']).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.stream.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.denoise'),
				id: z.string().min(1),
				params: z.record(z.string(), z.json()),
			}),
			z.strictObject({
				command: z.literal('calling.denoise.stop'),
				id: z.string().min(1),
				params: z.record(z.string(), z.json()),
			}),
			z.strictObject({
				command: z.literal('calling.live_transcribe'),
				id: z.string().min(1),
				params: z.looseObject({ action: z.json() }),
			}),
			z.strictObject({
				command: z.literal('calling.live_translate'),
				id: z.string().min(1),
				params: z.looseObject({
					action: z.json(),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.transfer'),
				id: z.string().min(1),
				params: z.looseObject({ dest: z.json() }),
			}),
			z.strictObject({
				command: z.literal('calling.send_fax.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.receive_fax.stop'),
				id: z.string().min(1),
				params: z.looseObject({
					control_id: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.refer'),
				id: z.string().min(1),
				params: z.looseObject({
					device: z.looseObject({
						type: z.enum(['sip']),
						params: z.looseObject({
							to: z.string().min(1),
							from: z.string().min(1).optional(),
							username: z.string().min(1).optional(),
							password: z.string().min(1).optional(),
						}),
					}),
					status_url: z.string().min(1).optional(),
				}),
			}),
			z.strictObject({
				command: z.literal('calling.user_event'),
				id: z.string().min(1),
				params: z.looseObject({ event: z.record(z.string(), z.json()) }),
			}),
		]),
	}),
	'addresses.list': z.strictObject({
		filter_label: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'addresses.create': z
		.strictObject({
			body: z.strictObject({
				label: z.string().min(1),
				country: z.string().min(1),
				first_name: z.string().min(1),
				last_name: z.string().min(1),
				street_number: z.string().min(1),
				street_name: z.string().min(1),
				address_type: z
					.enum([
						'Apartment',
						'Basement',
						'Building',
						'Department',
						'Floor',
						'Office',
						'Penthouse',
						'Suite',
						'Trailer',
						'Unit',
					])
					.optional(),
				address_number: z.string().min(1).optional(),
				city: z.string().min(1),
				state: z.string().min(1),
				postal_code: z.string().min(1),
				emergency_enabled: z.boolean().optional(),
				auto_correct_address: z.boolean().optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(record_on_start|enable_room_previews|emergency_enabled|validate|recording|auto_create|join_from|join_until|remove_at|remove_after_seconds_elapsed|room_join_from|room_join_until|room_session_timeout|end_on_exit|stream_on_start)$/i,
				),
			'Use addresses.createWithLiveSettings for live settings.',
		),
	'addresses.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'addresses.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			label: z.string().min(1),
			country: z.string().min(1),
			first_name: z.string().min(1),
			last_name: z.string().min(1),
			street_number: z.string().min(1),
			street_name: z.string().min(1),
			address_type: z
				.enum([
					'Apartment',
					'Basement',
					'Building',
					'Department',
					'Floor',
					'Office',
					'Penthouse',
					'Suite',
					'Trailer',
					'Unit',
				])
				.optional(),
			address_number: z.string().min(1).optional(),
			city: z.string().min(1),
			state: z.string().min(1),
			postal_code: z.string().min(1),
			emergency_enabled: z.boolean().optional(),
			auto_correct_address: z.boolean().optional(),
		}),
	}),
	'addresses.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'domainApplications.list': z.strictObject({
		filter_domain: z.string().min(1).optional(),
		filter_name: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'domainApplications.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			identifier: z.string().min(1),
			user: z.string().min(1).optional(),
			ip_auth_enabled: z.boolean().optional(),
			ip_auth: z.array(z.string().min(1)).optional(),
			encryption: z.enum(['optional', 'required', 'forbidden']).optional(),
			codecs: z.array(z.string().min(1)).optional(),
			ciphers: z.array(z.string().min(1)).optional(),
			call_handler: z
				.enum([
					'relay_topic',
					'relay_application',
					'laml_webhooks',
					'laml_application',
					'video_room',
					'relay_script',
					'dialogflow',
					'ai_agent',
					'call_flow',
					'relay_context',
				])
				.optional(),
			call_relay_topic: z.string().min(1).optional(),
			call_relay_topic_status_callback_url: z.string().min(1).optional(),
			call_relay_application: z.string().min(1).optional(),
			call_request_url: z.string().min(1).optional(),
			call_request_method: z.enum(['GET', 'POST']).optional(),
			call_fallback_url: z.string().min(1).optional(),
			call_fallback_method: z.enum(['GET', 'POST']).optional(),
			call_status_callback_url: z.string().min(1).optional(),
			call_status_callback_method: z.enum(['GET', 'POST']).optional(),
			call_laml_application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_video_room_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_relay_script_url: z.string().min(1).optional(),
			call_dialogflow_agent_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_ai_agent_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_flow_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_flow_version: z
				.enum(['working_copy', 'current_deployed'])
				.optional(),
			call_relay_context: z.string().min(1).optional(),
			call_relay_context_status_callback_url: z.string().min(1).optional(),
		}),
	}),
	'domainApplications.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'domainApplications.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			identifier: z.string().min(1).optional(),
			user: z.string().min(1).optional(),
			ip_auth_enabled: z.boolean().optional(),
			ip_auth: z.array(z.string().min(1)).optional(),
			encryption: z.enum(['optional', 'required', 'forbidden']).optional(),
			codecs: z.array(z.string().min(1)).optional(),
			ciphers: z.array(z.string().min(1)).optional(),
			call_handler: z
				.enum([
					'relay_topic',
					'relay_application',
					'laml_webhooks',
					'laml_application',
					'video_room',
					'relay_script',
					'dialogflow',
					'ai_agent',
					'call_flow',
					'relay_context',
				])
				.optional(),
			call_relay_topic: z.string().min(1).optional(),
			call_relay_topic_status_callback_url: z.string().min(1).optional(),
			call_relay_application: z.string().min(1).optional(),
			call_request_url: z.string().min(1).optional(),
			call_request_method: z.enum(['GET', 'POST']).optional(),
			call_fallback_url: z.string().min(1).optional(),
			call_fallback_method: z.enum(['GET', 'POST']).optional(),
			call_status_callback_url: z.string().min(1).optional(),
			call_status_callback_method: z.enum(['GET', 'POST']).optional(),
			call_laml_application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_video_room_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_relay_script_url: z.string().min(1).optional(),
			call_dialogflow_agent_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_ai_agent_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_flow_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_flow_version: z
				.enum(['working_copy', 'current_deployed'])
				.optional(),
			call_relay_context: z.string().min(1).optional(),
			call_relay_context_status_callback_url: z.string().min(1).optional(),
		}),
	}),
	'domainApplications.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'importedPhoneNumbers.create': z.strictObject({
		body: z.strictObject({
			number: z.string().min(1),
			number_type: z.enum(['longcode', 'tollfree']),
			capabilities: z.array(z.enum(['sms', 'voice', 'fax', 'mms'])).optional(),
		}),
	}),
	'numbers.lookup': z.strictObject({
		e164_number: z.string().min(1),
		include: z.string().min(1).optional(),
	}),
	'numberGroupMemberships.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numberGroupMemberships.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numberGroups.list': z.strictObject({
		filter_name: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'numberGroups.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			sticky_sender: z.boolean().optional(),
		}),
	}),
	'numberGroups.listMemberships': z.strictObject({
		NumberGroupId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'numberGroups.createMembership': z.strictObject({
		NumberGroupId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			phone_number_id: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'numberGroups.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numberGroups.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			sticky_sender: z.boolean().optional(),
		}),
	}),
	'numberGroups.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'phoneNumbers.searchAvailable': z.strictObject({
		areacode: z.string().min(1).optional(),
		number_type: z.string().min(1).optional(),
		starts_with: z.string().min(1).optional(),
		contains: z.string().min(1).optional(),
		ends_with: z.string().min(1).optional(),
		max_results: z.number().int().optional(),
		region: z.string().min(1).optional(),
		city: z.string().min(1).optional(),
	}),
	'phoneNumbers.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'phoneNumbers.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			call_handler: z
				.enum([
					'relay_context',
					'relay_topic',
					'relay_script',
					'relay_application',
					'relay_connector',
					'relay_sip_endpoint',
					'relay_verto_endpoint',
					'laml_webhooks',
					'laml_application',
					'dialogflow',
					'video_room',
				])
				.optional(),
			call_receive_mode: z.string().min(1).optional(),
			call_request_url: z.string().min(1).optional(),
			call_request_method: z.enum(['GET', 'POST']).optional(),
			call_fallback_url: z.string().min(1).optional(),
			call_fallback_method: z.enum(['GET', 'POST']).optional(),
			call_status_callback_url: z.string().min(1).optional(),
			call_status_callback_method: z.enum(['GET', 'POST']).optional(),
			call_laml_application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_dialogflow_agent_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_relay_topic: z.string().min(1).optional(),
			call_relay_topic_status_callback_url: z.string().min(1).optional(),
			call_relay_script_url: z.string().min(1).optional(),
			call_relay_context: z.string().min(1).optional(),
			call_relay_context_status_callback_url: z.string().min(1).optional(),
			call_relay_application: z.string().min(1).optional(),
			call_relay_connector_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_sip_endpoint_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			call_verto_resource: z.string().min(1).optional(),
			call_video_room_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			message_handler: z
				.enum([
					'relay_context',
					'relay_topic',
					'relay_application',
					'laml_webhooks',
					'laml_application',
				])
				.optional(),
			message_request_url: z.string().min(1).optional(),
			message_request_method: z.enum(['GET', 'POST']).optional(),
			message_fallback_url: z.string().min(1).optional(),
			message_fallback_method: z.enum(['GET', 'POST']).optional(),
			message_laml_application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			message_relay_topic: z.string().min(1).optional(),
			message_relay_context: z.string().min(1).optional(),
			message_relay_application: z.string().min(1).optional(),
		}),
	}),
	'phoneNumbers.release': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'queues.list': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'queues.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			max_size: z.json().optional(),
		}),
	}),
	'queues.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'queues.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			max_size: z.json().optional(),
		}),
	}),
	'queues.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'queues.listMembers': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		queue_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'queues.retrieveMember': z.strictObject({
		queue_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'recordings.deleteCall': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'shortCodes.list': z.strictObject({
		filter_name: z.string().min(1).optional(),
		filter_number: z.string().min(1).optional(),
		page_number: z.number().int().optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
	}),
	'shortCodes.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'shortCodes.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			message_handler: z.enum([
				'relay_context',
				'laml_webhooks',
				'laml_application',
			]),
			message_request_url: z.string().min(1).optional(),
			message_request_method: z.enum(['GET', 'POST']).optional(),
			message_fallback_url: z.string().min(1).optional(),
			message_fallback_method: z.enum(['GET', 'POST']).optional(),
			message_laml_application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			message_relay_context: z.string().min(1).optional(),
		}),
	}),
	'verifiedCallerIds.list': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
		filter_name: z.string().min(1).optional(),
		filter_number: z.string().min(1).optional(),
	}),
	'verifiedCallerIds.create': z.strictObject({
		body: z.strictObject({
			number: z.string().min(1),
			name: z.string().min(1).optional(),
			extension: z.string().min(1).optional(),
		}),
	}),
	'verifiedCallerIds.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'verifiedCallerIds.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'verifiedCallerIds.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'fabric.createConferenceRoomWithLiveSettings': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			display_name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			join_from: z.string().min(1).optional(),
			join_until: z.string().min(1).optional(),
			max_members: z.number().int().optional(),
			quality: z.enum(['1080p', '720p']).optional(),
			remove_at: z.string().min(1).optional(),
			remove_after_seconds_elapsed: z.number().int().optional(),
			layout: z
				.enum([
					'grid-responsive',
					'grid-responsive-mobile',
					'highlight-1-responsive',
					'1x1',
					'2x1',
					'2x2',
					'5up',
					'3x3',
					'4x4',
					'5x5',
					'6x6',
					'8x8',
					'10x10',
				])
				.optional(),
			record_on_start: z.boolean().optional(),
			enable_room_previews: z.boolean().optional(),
			meta: z.record(z.string(), z.json()).optional(),
			sync_audio_video: z.boolean().optional(),
			tone_on_entry_and_exit: z.boolean().optional(),
			room_join_video_off: z.boolean().optional(),
			user_join_video_off: z.boolean().optional(),
		}),
	}),
	'fabric.updateConferenceRoomWithLiveSettings': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			display_name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			join_from: z.string().min(1).optional(),
			join_until: z.string().min(1).optional(),
			max_members: z.number().int().optional(),
			quality: z.enum(['1080p', '720p']).optional(),
			remove_at: z.string().min(1).optional(),
			remove_after_seconds_elapsed: z.number().int().optional(),
			layout: z
				.enum([
					'grid-responsive',
					'grid-responsive-mobile',
					'highlight-1-responsive',
					'1x1',
					'2x1',
					'2x2',
					'5up',
					'3x3',
					'4x4',
					'5x5',
					'6x6',
					'8x8',
					'10x10',
				])
				.optional(),
			record_on_start: z.boolean().optional(),
			enable_room_previews: z.boolean().optional(),
			meta: z.record(z.string(), z.json()).optional(),
			sync_audio_video: z.boolean(),
			tone_on_entry_and_exit: z.boolean().optional(),
			room_join_video_off: z.boolean().optional(),
			user_join_video_off: z.boolean().optional(),
		}),
	}),
	'video.createVideoConferenceWithLiveSettings': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			display_name: z.string().min(1),
			description: z.string().min(1).optional(),
			join_from: z.string().min(1).optional(),
			join_until: z.string().min(1).optional(),
			quality: z.enum(['720p', '1080p']).optional(),
			layout: z
				.enum([
					'grid-responsive',
					'grid-responsive-mobile',
					'highlight-1-responsive',
					'1x1',
					'2x1',
					'2x2',
					'5up',
					'3x3',
					'4x4',
					'5x5',
					'6x6',
					'8x8',
					'10x10',
				])
				.optional(),
			size: z.enum(['small', 'medium', 'large']).optional(),
			record_on_start: z.boolean().optional(),
			enable_room_previews: z.boolean().optional(),
			enable_chat: z.boolean().optional(),
			dark_primary: z.string().min(1).optional(),
			dark_background: z.string().min(1).optional(),
			dark_foreground: z.string().min(1).optional(),
			dark_success: z.string().min(1).optional(),
			dark_negative: z.string().min(1).optional(),
			light_primary: z.string().min(1).optional(),
			light_background: z.string().min(1).optional(),
			light_foreground: z.string().min(1).optional(),
			light_success: z.string().min(1).optional(),
			light_negative: z.string().min(1).optional(),
		}),
	}),
	'video.updateVideoConferenceWithLiveSettings': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			display_name: z.string().min(1),
			description: z.string().min(1).optional(),
			join_from: z.string().min(1).optional(),
			join_until: z.string().min(1).optional(),
			quality: z.enum(['720p', '1080p']).optional(),
			layout: z
				.enum([
					'grid-responsive',
					'grid-responsive-mobile',
					'highlight-1-responsive',
					'1x1',
					'2x1',
					'2x2',
					'5up',
					'3x3',
					'4x4',
					'5x5',
					'6x6',
					'8x8',
					'10x10',
				])
				.optional(),
			size: z.enum(['small', 'medium', 'large']).optional(),
			record_on_start: z.boolean().optional(),
			tone_on_entry_and_exit: z.boolean().optional(),
			room_join_video_off: z.boolean().optional(),
			user_join_video_off: z.boolean().optional(),
			enable_room_previews: z.boolean().optional(),
			enable_chat: z.boolean().optional(),
			dark_primary: z.string().min(1).optional(),
			dark_background: z.string().min(1).optional(),
			dark_foreground: z.string().min(1).optional(),
			dark_success: z.string().min(1).optional(),
			dark_negative: z.string().min(1).optional(),
			light_primary: z.string().min(1).optional(),
			light_background: z.string().min(1).optional(),
			light_foreground: z.string().min(1).optional(),
			light_success: z.string().min(1).optional(),
			light_negative: z.string().min(1).optional(),
		}),
	}),
	'video.createRoomWithLiveSettings': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			display_name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			max_members: z.number().int().optional(),
			quality: z.enum(['720p', '1080p']).optional(),
			join_from: z.string().min(1).optional(),
			join_until: z.string().min(1).optional(),
			remove_at: z.string().min(1).optional(),
			remove_after_seconds_elapsed: z.number().int().optional(),
			layout: z
				.enum([
					'grid-responsive',
					'grid-responsive-mobile',
					'highlight-1-responsive',
					'1x1',
					'2x1',
					'2x2',
					'5up',
					'3x3',
					'4x4',
					'5x5',
					'6x6',
					'8x8',
					'10x10',
				])
				.optional(),
			record_on_start: z.boolean().optional(),
			enable_room_previews: z.boolean().optional(),
			meta: z.record(z.string(), z.json()).optional(),
			sync_audio_video: z.boolean().optional(),
		}),
	}),
	'video.updateRoomWithLiveSettings': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			display_name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			max_members: z.number().int().optional(),
			quality: z.enum(['720p', '1080p']).optional(),
			join_from: z.string().min(1).optional(),
			join_until: z.string().min(1).optional(),
			remove_at: z.string().min(1).optional(),
			remove_after_seconds_elapsed: z.number().int().optional(),
			layout: z
				.enum([
					'grid-responsive',
					'grid-responsive-mobile',
					'highlight-1-responsive',
					'1x1',
					'2x1',
					'2x2',
					'5up',
					'3x3',
					'4x4',
					'5x5',
					'6x6',
					'8x8',
					'10x10',
				])
				.optional(),
			record_on_start: z.boolean().optional(),
			enable_room_previews: z.boolean().optional(),
			meta: z.record(z.string(), z.json()).optional(),
			sync_audio_video: z.boolean().optional(),
		}),
	}),
	'addresses.createWithLiveSettings': z.strictObject({
		body: z.strictObject({
			label: z.string().min(1),
			country: z.string().min(1),
			first_name: z.string().min(1),
			last_name: z.string().min(1),
			street_number: z.string().min(1),
			street_name: z.string().min(1),
			address_type: z
				.enum([
					'Apartment',
					'Basement',
					'Building',
					'Department',
					'Floor',
					'Office',
					'Penthouse',
					'Suite',
					'Trailer',
					'Unit',
				])
				.optional(),
			address_number: z.string().min(1).optional(),
			city: z.string().min(1),
			state: z.string().min(1),
			postal_code: z.string().min(1),
			emergency_enabled: z.boolean().optional(),
			auto_correct_address: z.boolean().optional(),
		}),
	}),
	'recordings.download': z.strictObject({
		id: z.string().min(1),
		format: z.enum(['mp3', 'wav']),
	}),
	'video.downloadRoomRecording': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		media_ttl: z.number().int().optional(),
	}),
	'messaging.redact': z.strictObject({
		message_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ body: z.literal('') }),
	}),
	'recordings.list': z.strictObject({
		page_token: z.string().min(1).optional(),
		page_number: z.number().int().nonnegative().optional(),
		page_size: z.number().int().positive().optional(),
	}),
	'recordings.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
};
export const signalwireEndpointOutputSchemas = {
	'datasphere.listDocuments': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'datasphere.createDocument': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			filename: z.string().nullish(),
			status: z.string(),
			tags: z.array(z.string()).nullish(),
			chunking_strategy: z.string().nullish(),
			max_sentences_per_chunk: z.json().nullish(),
			split_newlines: z.json().nullish(),
			overlap_size: z.json().nullish(),
			chunk_size: z.json().nullish(),
			number_of_chunks: z.union([z.string(), z.number()]).nullish(),
			chunks_uri: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'datasphere.searchDocuments': z
		.looseObject({
			chunks: z.array(z.looseObject({ text: z.string().nullish() })).nullish(),
		})
		.refine(hasPayload),
	'datasphere.listDocumentChunks': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'datasphere.getDocumentChunk': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			datasphere_document_id: z.union([z.string(), z.number()]).nullish(),
			project_id: z.union([z.string(), z.number()]).nullish(),
			status: z.string(),
			tags: z.array(z.string()).nullish(),
			content: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'datasphere.deleteDocumentChunk': z.null().nullable(),
	'datasphere.getDocument': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			filename: z.string().nullish(),
			status: z.string(),
			tags: z.array(z.string()).nullish(),
			chunking_strategy: z.string().nullish(),
			max_sentences_per_chunk: z.json().nullish(),
			split_newlines: z.json().nullish(),
			overlap_size: z.json().nullish(),
			chunk_size: z.json().nullish(),
			number_of_chunks: z.union([z.string(), z.number()]).nullish(),
			chunks_uri: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'datasphere.updateDocument': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			filename: z.string().nullish(),
			status: z.string(),
			tags: z.array(z.string()).nullish(),
			chunking_strategy: z.string().nullish(),
			max_sentences_per_chunk: z.json().nullish(),
			split_newlines: z.json().nullish(),
			overlap_size: z.json().nullish(),
			chunk_size: z.json().nullish(),
			number_of_chunks: z.union([z.string(), z.number()]).nullish(),
			chunks_uri: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'datasphere.deleteDocument': z.null().nullable(),
	'fabric.listAliasAddresses': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			items_count: z.union([z.string(), z.number()]).nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fabric.createAliasAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			display_type: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			codecs: z.json().nullish(),
			context: z.string().nullish(),
			uri: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.getAliasAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			display_type: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			codecs: z.json().nullish(),
			context: z.string().nullish(),
			uri: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.updateAliasAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			display_type: z.string().nullish(),
			channels: z.array(z.string()).nullish(),
			codecs: z.json().nullish(),
			context: z.string().nullish(),
			uri: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteAliasAddress': z.null().nullable(),
	'fabric.listPhoneNumberAddresses': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			items_count: z.union([z.string(), z.number()]).nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fabric.createPhoneNumberAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			handler_type: z.string().nullish(),
			resource_id: z.json().nullish(),
			name: z.string().nullish(),
			phone_number: z.string().nullish(),
			phone_number_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.getPhoneNumberAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			handler_type: z.string().nullish(),
			resource_id: z.json().nullish(),
			name: z.string().nullish(),
			phone_number: z.string().nullish(),
			phone_number_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.updatePhoneNumberAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			handler_type: z.string().nullish(),
			resource_id: z.json().nullish(),
			name: z.string().nullish(),
			phone_number: z.string().nullish(),
			phone_number_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.deletePhoneNumberAddress': z.null().nullable(),
	'fabric.listResources': z
		.looseObject({
			data: z.array(z.record(z.string(), z.json())),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listAiAgents': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createAiAgent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			ai_agent: z
				.looseObject({
					hints: z.array(z.string()).nullish(),
					languages: z.array(z.record(z.string(), z.json())).nullish(),
					params: z.record(z.string(), z.json()).nullish(),
					post_prompt: z.record(z.string(), z.json()).nullish(),
					pronounce: z.array(z.record(z.string(), z.json())).nullish(),
					prompt: z.record(z.string(), z.json()).nullish(),
					SWAIG: z.record(z.string(), z.json()).nullish(),
					agent_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listAiAgentAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getAiAgent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			ai_agent: z
				.looseObject({
					hints: z.array(z.string()).nullish(),
					languages: z.array(z.record(z.string(), z.json())).nullish(),
					params: z.record(z.string(), z.json()).nullish(),
					post_prompt: z.record(z.string(), z.json()).nullish(),
					pronounce: z.array(z.record(z.string(), z.json())).nullish(),
					prompt: z.record(z.string(), z.json()).nullish(),
					SWAIG: z.record(z.string(), z.json()).nullish(),
					agent_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateAiAgent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			ai_agent: z
				.looseObject({
					hints: z.array(z.string()).nullish(),
					languages: z.array(z.record(z.string(), z.json())).nullish(),
					params: z.record(z.string(), z.json()).nullish(),
					post_prompt: z.record(z.string(), z.json()).nullish(),
					pronounce: z.array(z.record(z.string(), z.json())).nullish(),
					prompt: z.record(z.string(), z.json()).nullish(),
					SWAIG: z.record(z.string(), z.json()).nullish(),
					agent_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteAiAgent': z.null().nullable(),
	'fabric.listCallFlows': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fabric.createCallFlow': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			call_flow: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					title: z.string().nullish(),
					flow_data: z.record(z.string(), z.json()).nullish(),
					relayml: z.record(z.string(), z.json()).nullish(),
					document_version: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getCallFlow': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			call_flow: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					title: z.string().nullish(),
					flow_data: z.record(z.string(), z.json()).nullish(),
					relayml: z.record(z.string(), z.json()).nullish(),
					document_version: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateCallFlow': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			call_flow: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					title: z.string().nullish(),
					flow_data: z.record(z.string(), z.json()).nullish(),
					relayml: z.record(z.string(), z.json()).nullish(),
					document_version: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteCallFlow': z.null().nullable(),
	'fabric.listCallFlowAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listCallFlowVersions': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deployCallFlowVersion': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			document_version: z.union([z.string(), z.number()]).nullish(),
			flow_data: z.record(z.string(), z.json()).nullish(),
			relayml: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'fabric.listConferenceRooms': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fabric.createConferenceRoom': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			conference_room: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					display_name: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					join_from: z.json().nullish(),
					join_until: z.json().nullish(),
					remove_at: z.json().nullish(),
					remove_after_seconds_elapsed: z.json().nullish(),
					layout: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					tone_on_entry_and_exit: z.boolean().nullish(),
					room_join_video_off: z.boolean().nullish(),
					user_join_video_off: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					sync_audio_video: z.json().nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					prioritize_handraise: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getConferenceRoom': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			conference_room: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					display_name: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					join_from: z.json().nullish(),
					join_until: z.json().nullish(),
					remove_at: z.json().nullish(),
					remove_after_seconds_elapsed: z.json().nullish(),
					layout: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					tone_on_entry_and_exit: z.boolean().nullish(),
					room_join_video_off: z.boolean().nullish(),
					user_join_video_off: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					sync_audio_video: z.json().nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					prioritize_handraise: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateConferenceRoom': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			conference_room: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					display_name: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					join_from: z.json().nullish(),
					join_until: z.json().nullish(),
					remove_at: z.json().nullish(),
					remove_after_seconds_elapsed: z.json().nullish(),
					layout: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					tone_on_entry_and_exit: z.boolean().nullish(),
					room_join_video_off: z.boolean().nullish(),
					user_join_video_off: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					sync_audio_video: z.json().nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					prioritize_handraise: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteConferenceRoom': z.null().nullable(),
	'fabric.listConferenceRoomAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listCxmlApplications': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getCxmlApplication': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			cxml_application: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					friendly_name: z.string().nullish(),
					voice_url: z.json().nullish(),
					voice_method: z.string().nullish(),
					voice_fallback_url: z.json().nullish(),
					voice_fallback_method: z.string().nullish(),
					status_callback: z.json().nullish(),
					status_callback_method: z.string().nullish(),
					sms_url: z.json().nullish(),
					sms_method: z.string().nullish(),
					sms_fallback_url: z.json().nullish(),
					sms_fallback_method: z.string().nullish(),
					sms_status_callback: z.json().nullish(),
					sms_status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateCxmlApplication': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			cxml_application: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					friendly_name: z.string().nullish(),
					voice_url: z.json().nullish(),
					voice_method: z.string().nullish(),
					voice_fallback_url: z.json().nullish(),
					voice_fallback_method: z.string().nullish(),
					status_callback: z.json().nullish(),
					status_callback_method: z.string().nullish(),
					sms_url: z.json().nullish(),
					sms_method: z.string().nullish(),
					sms_fallback_url: z.json().nullish(),
					sms_fallback_method: z.string().nullish(),
					sms_status_callback: z.json().nullish(),
					sms_status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteCxmlApplication': z.null().nullable(),
	'fabric.listCxmlApplicationAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listCxmlWebhooks': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createCxmlWebhook': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			cxml_webhook: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					script_type: z.string().nullish(),
					used_for: z.string().nullish(),
					primary_request_url: z.string().nullish(),
					primary_request_method: z.string().nullish(),
					fallback_request_url: z.json().nullish(),
					fallback_request_method: z.string().nullish(),
					status_callback_url: z.json().nullish(),
					status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listCxmlWebhookAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getCxmlWebhook': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			cxml_webhook: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					script_type: z.string().nullish(),
					used_for: z.string().nullish(),
					primary_request_url: z.string().nullish(),
					primary_request_method: z.string().nullish(),
					fallback_request_url: z.json().nullish(),
					fallback_request_method: z.string().nullish(),
					status_callback_url: z.json().nullish(),
					status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateCxmlWebhook': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			cxml_webhook: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					script_type: z.string().nullish(),
					used_for: z.string().nullish(),
					primary_request_url: z.string().nullish(),
					primary_request_method: z.string().nullish(),
					fallback_request_url: z.json().nullish(),
					fallback_request_method: z.string().nullish(),
					status_callback_url: z.json().nullish(),
					status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteCxmlWebhook': z.null().nullable(),
	'fabric.listDialogflowAgents': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getDialogflowAgent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dialogflow_agent: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					say_enabled: z.boolean().nullish(),
					say: z.string().nullish(),
					voice: z.string().nullish(),
					display_name: z.string().nullish(),
					dialogflow_reference_id: z.union([z.string(), z.number()]).nullish(),
					dialogflow_reference_name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateDialogflowAgent': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			dialogflow_agent: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					say_enabled: z.boolean().nullish(),
					say: z.string().nullish(),
					voice: z.string().nullish(),
					display_name: z.string().nullish(),
					dialogflow_reference_id: z.union([z.string(), z.number()]).nullish(),
					dialogflow_reference_name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteDialogflowAgent': z.null().nullable(),
	'fabric.listDialogflowAgentAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listFreeswitchConnectors': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fabric.createFreeswitchConnector': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			freeswitch_connector: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					caller_id: z.json().nullish(),
					send_as: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getFreeswitchConnector': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			freeswitch_connector: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					caller_id: z.json().nullish(),
					send_as: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateFreeswitchConnector': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			freeswitch_connector: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					caller_id: z.json().nullish(),
					send_as: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteFreeswitchConnector': z.null().nullable(),
	'fabric.listFreeswitchConnectorAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listRelayApplications': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createRelayApplication': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			relay_application: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					topic: z.string().nullish(),
					call_status_callback_url: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getRelayApplication': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			relay_application: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					topic: z.string().nullish(),
					call_status_callback_url: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateRelayApplication': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			relay_application: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					topic: z.string().nullish(),
					call_status_callback_url: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteRelayApplication': z.null().nullable(),
	'fabric.listRelayApplicationAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listSipCredentials': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createSipCredential': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_endpoint: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					username: z.string().nullish(),
					caller_id: z.union([z.string(), z.number()]).nullish(),
					send_as: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
					call_handler: z.string().nullish(),
					calling_handler_resource_id: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getSipCredential': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_endpoint: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					username: z.string().nullish(),
					caller_id: z.union([z.string(), z.number()]).nullish(),
					send_as: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
					call_handler: z.string().nullish(),
					calling_handler_resource_id: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateSipCredential': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_endpoint: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					username: z.string().nullish(),
					caller_id: z.union([z.string(), z.number()]).nullish(),
					send_as: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
					call_handler: z.string().nullish(),
					calling_handler_resource_id: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteSipCredential': z.null().nullable(),
	'fabric.listSipCredentialAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listSipGateways': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createSipGateway': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_gateway: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					uri: z.string().nullish(),
					name: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getSipGateway': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_gateway: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					uri: z.string().nullish(),
					name: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateSipGateway': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_gateway: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					uri: z.string().nullish(),
					name: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteSipGateway': z.null().nullable(),
	'fabric.listSipGatewayAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listSwmlScripts': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createSwmlScript': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			swml_script: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'fabric.getSwmlScript': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			swml_script: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'fabric.updateSwmlScript': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			swml_script: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteSwmlScript': z.null().nullable(),
	'fabric.listSwmlScriptAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.listSwmlWebhooks': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.createSwmlWebhook': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			swml_webhook: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					script_type: z.string().nullish(),
					used_for: z.string().nullish(),
					primary_request_url: z.string().nullish(),
					primary_request_method: z.string().nullish(),
					fallback_request_url: z.json().nullish(),
					fallback_request_method: z.string().nullish(),
					status_callback_url: z.json().nullish(),
					status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getSwmlWebhook': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			swml_webhook: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					script_type: z.string().nullish(),
					used_for: z.string().nullish(),
					primary_request_url: z.string().nullish(),
					primary_request_method: z.string().nullish(),
					fallback_request_url: z.json().nullish(),
					fallback_request_method: z.string().nullish(),
					status_callback_url: z.json().nullish(),
					status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateSwmlWebhook': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			swml_webhook: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					script_type: z.string().nullish(),
					used_for: z.string().nullish(),
					primary_request_url: z.string().nullish(),
					primary_request_method: z.string().nullish(),
					fallback_request_url: z.json().nullish(),
					fallback_request_method: z.string().nullish(),
					status_callback_url: z.json().nullish(),
					status_callback_method: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteSwmlWebhook': z.null().nullable(),
	'fabric.listSwmlWebhookAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.getResource': z.record(z.string(), z.json()).refine(hasPayload),
	'fabric.deleteResource': z.null().nullable(),
	'fabric.listResourceAddresses': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.assignResourceDomainApplication': z
		.record(z.string(), z.json())
		.refine(hasPayload),
	'fabric.assignResourcePhoneRoute': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			cover_url: z.json().nullish(),
			preview_url: z.json().nullish(),
			locked: z.boolean().nullish(),
			channels: z.record(z.string(), z.json()).nullish(),
			canonical_uri: z.json().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.assignResourceToSipCredential': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sip_endpoint: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					username: z.string().nullish(),
					caller_id: z.union([z.string(), z.number()]).nullish(),
					send_as: z.string().nullish(),
					ciphers: z.array(z.string()).nullish(),
					codecs: z.array(z.string()).nullish(),
					encryption: z.string().nullish(),
					call_handler: z.string().nullish(),
					calling_handler_resource_id: z.json().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.assignResourceWhatsappNumber': z
		.record(z.string(), z.json())
		.refine(hasPayload),
	'fabric.listSipAddresses': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			items_count: z.union([z.string(), z.number()]).nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fabric.createSipAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			context: z.string().nullish(),
			uri: z.string().nullish(),
			user: z.string().nullish(),
			encryption: z.string().nullish(),
			codecs: z.array(z.string()).nullish(),
			ciphers: z.array(z.string()).nullish(),
			ip_auth_enabled: z.boolean().nullish(),
			ip_auth: z.array(z.string()).nullish(),
			calling_handler_resource_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.getSipAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			context: z.string().nullish(),
			uri: z.string().nullish(),
			user: z.string().nullish(),
			encryption: z.string().nullish(),
			codecs: z.array(z.string()).nullish(),
			ciphers: z.array(z.string()).nullish(),
			ip_auth_enabled: z.boolean().nullish(),
			ip_auth: z.array(z.string()).nullish(),
			calling_handler_resource_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.updateSipAddress': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			resource_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			context: z.string().nullish(),
			uri: z.string().nullish(),
			user: z.string().nullish(),
			encryption: z.string().nullish(),
			codecs: z.array(z.string()).nullish(),
			ciphers: z.array(z.string()).nullish(),
			ip_auth_enabled: z.boolean().nullish(),
			ip_auth: z.array(z.string()).nullish(),
			calling_handler_resource_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'fabric.deleteSipAddress': z.null().nullable(),
	'fax.listFaxLogs': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'fax.getFaxLog': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			from: z.json().nullish(),
			to: z.json().nullish(),
			status: z.string(),
			direction: z.json().nullish(),
			source: z.string().nullish(),
			type: z.string().nullish(),
			url: z.string().nullish(),
			remote_station: z.json().nullish(),
			charge: z.union([z.string(), z.number()]).nullish(),
			number_of_pages: z.json().nullish(),
			quality: z.json().nullish(),
			charge_details: z.array(z.looseObject({})).nullish(),
			created_at: z.string().nullish(),
			error_code: z.json().nullish(),
			error_message: z.json().nullish(),
		})
		.refine(hasPayload),
	'logs.listConferences': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(z.record(z.string(), z.json())),
		})
		.refine(hasPayload),
	'messaging.listMessageLogs': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'messaging.getMessageLog': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			status: z.string(),
			direction: z.string().nullish(),
			kind: z.string().nullish(),
			source: z.string().nullish(),
			type: z.string().nullish(),
			url: z.json().nullish(),
			number_of_segments: z.union([z.string(), z.number()]).nullish(),
			charge: z.union([z.string(), z.number()]).nullish(),
			charge_details: z.array(z.looseObject({})).nullish(),
			created_at: z.string().nullish(),
			error_message: z.json().nullish(),
			error_code: z.json().nullish(),
		})
		.refine(hasPayload),
	'messaging.createMessage': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			body: z.string().nullish(),
			status: z.string(),
			direction: z.string().nullish(),
			kind: z.string().nullish(),
			media: z.array(z.string()).nullish(),
			number_of_segments: z.union([z.string(), z.number()]).nullish(),
			error_code: z.json().nullish(),
			error_message: z.json().nullish(),
			created_at: z.string().nullish(),
			project_id: z.union([z.string(), z.number()]).nullish(),
			status_callback_url: z.json().nullish(),
			message_uri: z.string().nullish(),
		})
		.refine(hasPayload),
	'messaging.listWhatsappBusinesses': z
		.looseObject({
			data: z.array(z.looseObject({ created_at: z.string().nullish() })),
		})
		.refine(hasPayload),
	'messaging.listWhatsappNumbers': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'messaging.retrieveWhatsappNumber': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			business_phone_number_id: z.union([z.string(), z.number()]).nullish(),
			phone_number: z.string().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			messaging_handler_resource_id: z.json().nullish(),
			business_name: z.json().nullish(),
			waba_id: z.union([z.string(), z.number()]).nullish(),
			whatsapp_business_id: z.union([z.string(), z.number()]).nullish(),
			voice_enabled: z.boolean().nullish(),
			voice_capable: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messaging.listWhatsappTemplates': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'messaging.createWhatsappTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			category: z.string().nullish(),
			components: z
				.array(z.looseObject({ type: z.string().nullish() }))
				.nullish(),
			language: z.string().nullish(),
			parameter_format: z.string().nullish(),
			template_id: z.union([z.string(), z.number()]).nullish(),
			template_status: z.string().nullish(),
			whatsapp_business_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			discarded_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messaging.retrieveWhatsappTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			category: z.string().nullish(),
			components: z
				.array(z.looseObject({ type: z.string().nullish() }))
				.nullish(),
			language: z.string().nullish(),
			parameter_format: z.string().nullish(),
			template_id: z.union([z.string(), z.number()]).nullish(),
			template_status: z.string().nullish(),
			whatsapp_business_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			discarded_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messaging.updateWhatsappTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			category: z.string().nullish(),
			components: z
				.array(z.looseObject({ type: z.string().nullish() }))
				.nullish(),
			language: z.string().nullish(),
			parameter_format: z.string().nullish(),
			template_id: z.union([z.string(), z.number()]).nullish(),
			template_status: z.string().nullish(),
			whatsapp_business_id: z.union([z.string(), z.number()]).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			discarded_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'messaging.deleteWhatsappTemplate': z
		.looseObject({ success: z.boolean(), errors: z.json().nullish() })
		.refine(hasPayload),
	'phoneNumbers.retrieveCallerIdName': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			phone_number_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			status: z.string(),
			reason: z.json().nullish(),
			required_action: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'phoneNumbers.requestCallerIdName': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			phone_number_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			status: z.string(),
			reason: z.json().nullish(),
			required_action: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'phoneNumbers.clearCallerIdName': z.null().nullable(),
	'verifiedCallerIds.redialVerificationCall': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.string().nullish(),
			extension: z.json().nullish(),
			verified: z.boolean().nullish(),
			verified_at: z.json().nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'verifiedCallerIds.validateVerificationCode': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.string().nullish(),
			extension: z.json().nullish(),
			verified: z.boolean().nullish(),
			verified_at: z.json().nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.createVideoConference': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			quality: z.string().nullish(),
			layout: z.string().nullish(),
			size: z.json().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			enable_chat: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			dark_primary: z.json().nullish(),
			dark_background: z.json().nullish(),
			dark_foreground: z.json().nullish(),
			dark_success: z.json().nullish(),
			dark_negative: z.json().nullish(),
			light_primary: z.json().nullish(),
			light_background: z.json().nullish(),
			light_foreground: z.json().nullish(),
			light_success: z.json().nullish(),
			light_negative: z.json().nullish(),
			meta: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'video.listVideoConferences': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.getVideoConference': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			quality: z.string().nullish(),
			layout: z.string().nullish(),
			size: z.json().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			enable_chat: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			dark_primary: z.json().nullish(),
			dark_background: z.json().nullish(),
			dark_foreground: z.json().nullish(),
			dark_success: z.json().nullish(),
			dark_negative: z.json().nullish(),
			light_primary: z.json().nullish(),
			light_background: z.json().nullish(),
			light_foreground: z.json().nullish(),
			light_success: z.json().nullish(),
			light_negative: z.json().nullish(),
			meta: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'video.updateVideoConference': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			quality: z.string().nullish(),
			layout: z.string().nullish(),
			size: z.json().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			enable_chat: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			dark_primary: z.json().nullish(),
			dark_background: z.json().nullish(),
			dark_foreground: z.json().nullish(),
			dark_success: z.json().nullish(),
			dark_negative: z.json().nullish(),
			light_primary: z.json().nullish(),
			light_background: z.json().nullish(),
			light_foreground: z.json().nullish(),
			light_success: z.json().nullish(),
			light_negative: z.json().nullish(),
			meta: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'video.deleteVideoConference': z.null().nullable(),
	'video.listLogs': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(z.record(z.string(), z.json())),
		})
		.refine(hasPayload),
	'video.getLog': z.record(z.string(), z.json()).refine(hasPayload),
	'video.listRoomRecordings': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.json().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.getRoomRecording': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			room_session_id: z.union([z.string(), z.number()]).nullish(),
			status: z.json(),
			started_at: z.json().nullish(),
			finished_at: z.json().nullish(),
			duration: z.json().nullish(),
			size_in_bytes: z.json().nullish(),
			format: z.json().nullish(),
			cost_in_dollars: z.union([z.string(), z.number()]).nullish(),
			uri: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.deleteRoomRecording': z.null().nullable(),
	'video.listRoomRecordingEvents': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.listRoomSessions': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.json().nullish(),
					status: z.json().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.getRoomSession': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			room_id: z.json().nullish(),
			name: z.json().nullish(),
			display_name: z.json().nullish(),
			max_members: z.json().nullish(),
			quality: z.json().nullish(),
			fps: z.json().nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.json().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			locked: z.boolean().nullish(),
			start_time: z.json().nullish(),
			end_time: z.json().nullish(),
			duration: z.json().nullish(),
			status: z.json(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			preview_url: z.json().nullish(),
			prioritize_handraise: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
		})
		.refine(hasPayload),
	'video.listRoomSessionEvents': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.listRoomSessionMembers': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.json().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.listRoomSessionRecordings': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					status: z.json().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.createRoom': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			max_members: z.union([z.string(), z.number()]).nullish(),
			quality: z.string().nullish(),
			fps: z.union([z.string(), z.number()]).nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.string().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
			meta: z.json().nullish(),
			prioritize_handraise: z.boolean().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.listRooms': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'video.getRoom': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			max_members: z.union([z.string(), z.number()]).nullish(),
			quality: z.string().nullish(),
			fps: z.union([z.string(), z.number()]).nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.string().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
			meta: z.json().nullish(),
			prioritize_handraise: z.boolean().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.updateRoom': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			max_members: z.union([z.string(), z.number()]).nullish(),
			quality: z.string().nullish(),
			fps: z.union([z.string(), z.number()]).nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.string().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
			meta: z.json().nullish(),
			prioritize_handraise: z.boolean().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.deleteRoom': z.null().nullable(),
	'video.getRoomByName': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			max_members: z.union([z.string(), z.number()]).nullish(),
			quality: z.string().nullish(),
			fps: z.union([z.string(), z.number()]).nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.string().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
			meta: z.json().nullish(),
			prioritize_handraise: z.boolean().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.listVoiceLogs': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(z.record(z.string(), z.json())),
		})
		.refine(hasPayload),
	'voice.getVoiceLog': z.record(z.string(), z.json()).refine(hasPayload),
	'voice.listVoiceLogEvents': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ name: z.string().nullish() })),
		})
		.refine(hasPayload),
	'phoneNumbers.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.json().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'phoneNumbers.purchase': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.json().nullish(),
			capabilities: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			e911_address_id: z.json().nullish(),
			e911_status: z.json().nullish(),
			cnam: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			next_billed_at: z.json().nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_receive_mode: z.string().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_dialogflow_agent_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_relay_application: z.json().nullish(),
			call_relay_connector_id: z.json().nullish(),
			call_sip_endpoint_id: z.json().nullish(),
			call_verto_resource: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			message_handler: z.json().nullish(),
			messaging_handler_resource_id: z.json().nullish(),
			message_request_url: z.json().nullish(),
			message_request_method: z.json().nullish(),
			message_fallback_url: z.json().nullish(),
			message_fallback_method: z.json().nullish(),
			message_laml_application_id: z.json().nullish(),
			message_relay_topic: z.json().nullish(),
			message_relay_context: z.json().nullish(),
			country_code: z.json().nullish(),
			pending_port_in: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'calling.executeCommand': z.record(z.string(), z.json()).refine(hasPayload),
	'addresses.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
		})
		.refine(hasPayload),
	'addresses.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			label: z.string().nullish(),
			country: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			street_number: z.string().nullish(),
			street_name: z.string().nullish(),
			address_type: z.json().nullish(),
			address_number: z.json().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postal_code: z.string().nullish(),
			zip_code: z.string().nullish(),
			emergency_enabled: z.boolean().nullish(),
			validated: z.boolean().nullish(),
			validated_at: z.json().nullish(),
		})
		.refine(hasPayload),
	'addresses.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			label: z.string().nullish(),
			country: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			street_number: z.string().nullish(),
			street_name: z.string().nullish(),
			address_type: z.json().nullish(),
			address_number: z.json().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postal_code: z.string().nullish(),
			zip_code: z.string().nullish(),
			emergency_enabled: z.boolean().nullish(),
			validated: z.boolean().nullish(),
			validated_at: z.json().nullish(),
		})
		.refine(hasPayload),
	'addresses.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			label: z.string().nullish(),
			country: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			street_number: z.string().nullish(),
			street_name: z.string().nullish(),
			address_type: z.json().nullish(),
			address_number: z.json().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postal_code: z.string().nullish(),
			zip_code: z.string().nullish(),
			emergency_enabled: z.boolean().nullish(),
			validated: z.boolean().nullish(),
			validated_at: z.json().nullish(),
		})
		.refine(hasPayload),
	'addresses.delete': z.null().nullable(),
	'domainApplications.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					name: z.json().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'domainApplications.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			domain: z.string().nullish(),
			name: z.json().nullish(),
			identifier: z.string().nullish(),
			user: z.string().nullish(),
			ip_auth_enabled: z.boolean().nullish(),
			ip_auth: z.array(z.string()).nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			encryption: z.string().nullish(),
			codecs: z.array(z.string()).nullish(),
			ciphers: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'domainApplications.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			domain: z.string().nullish(),
			name: z.json().nullish(),
			identifier: z.string().nullish(),
			user: z.string().nullish(),
			ip_auth_enabled: z.boolean().nullish(),
			ip_auth: z.array(z.string()).nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			encryption: z.string().nullish(),
			codecs: z.array(z.string()).nullish(),
			ciphers: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'domainApplications.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			type: z.string().nullish(),
			domain: z.string().nullish(),
			name: z.json().nullish(),
			identifier: z.string().nullish(),
			user: z.string().nullish(),
			ip_auth_enabled: z.boolean().nullish(),
			ip_auth: z.array(z.string()).nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			encryption: z.string().nullish(),
			codecs: z.array(z.string()).nullish(),
			ciphers: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'domainApplications.delete': z.null().nullable(),
	'importedPhoneNumbers.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.json().nullish(),
			capabilities: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			e911_address_id: z.json().nullish(),
			e911_status: z.json().nullish(),
			cnam: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			next_billed_at: z.json().nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_receive_mode: z.string().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_dialogflow_agent_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_relay_application: z.json().nullish(),
			call_relay_connector_id: z.json().nullish(),
			call_sip_endpoint_id: z.json().nullish(),
			call_verto_resource: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			message_handler: z.json().nullish(),
			messaging_handler_resource_id: z.json().nullish(),
			message_request_url: z.json().nullish(),
			message_request_method: z.json().nullish(),
			message_fallback_url: z.json().nullish(),
			message_fallback_method: z.json().nullish(),
			message_laml_application_id: z.json().nullish(),
			message_relay_topic: z.json().nullish(),
			message_relay_context: z.json().nullish(),
			country_code: z.json().nullish(),
			pending_port_in: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'numbers.lookup': z
		.looseObject({
			country_code_number: z.union([z.string(), z.number()]).nullish(),
			national_number: z.string().nullish(),
			possible_number: z.boolean().nullish(),
			valid_number: z.boolean().nullish(),
			national_number_formatted: z.string().nullish(),
			international_number_formatted: z.string().nullish(),
			e164: z.string().nullish(),
			location: z.string().nullish(),
			country_code: z.string().nullish(),
			timezones: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			carrier: z
				.looseObject({
					ocn: z.string().nullish(),
					lata: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					jurisdiction: z.string().nullish(),
					lec: z.string().nullish(),
					linetype: z.string().nullish(),
				})
				.nullish(),
			cnam: z
				.looseObject({ caller_id: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'numberGroupMemberships.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			number_group_id: z.union([z.string(), z.number()]).nullish(),
			phone_number: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					number: z.string().nullish(),
					capabilities: z.array(z.string()).nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'numberGroupMemberships.delete': z.null().nullable(),
	'numberGroups.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'numberGroups.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			sticky_sender: z.boolean().nullish(),
			phone_number_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numberGroups.listMemberships': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'numberGroups.createMembership': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			number_group_id: z.union([z.string(), z.number()]).nullish(),
			phone_number: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					number: z.string().nullish(),
					capabilities: z.array(z.string()).nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'numberGroups.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			sticky_sender: z.boolean().nullish(),
			phone_number_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numberGroups.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			sticky_sender: z.boolean().nullish(),
			phone_number_count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numberGroups.delete': z.null().nullable(),
	'phoneNumbers.searchAvailable': z
		.looseObject({
			links: z.record(z.string(), z.json()).nullish(),
			filters: z.record(z.string(), z.json()).nullish(),
			ignored_parameters: z.array(z.string()).nullish(),
			data: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'phoneNumbers.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.json().nullish(),
			capabilities: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			e911_address_id: z.json().nullish(),
			e911_status: z.json().nullish(),
			cnam: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			next_billed_at: z.json().nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_receive_mode: z.string().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_dialogflow_agent_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_relay_application: z.json().nullish(),
			call_relay_connector_id: z.json().nullish(),
			call_sip_endpoint_id: z.json().nullish(),
			call_verto_resource: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			message_handler: z.json().nullish(),
			messaging_handler_resource_id: z.json().nullish(),
			message_request_url: z.json().nullish(),
			message_request_method: z.json().nullish(),
			message_fallback_url: z.json().nullish(),
			message_fallback_method: z.json().nullish(),
			message_laml_application_id: z.json().nullish(),
			message_relay_topic: z.json().nullish(),
			message_relay_context: z.json().nullish(),
			country_code: z.json().nullish(),
			pending_port_in: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'phoneNumbers.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.json().nullish(),
			capabilities: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			e911_address_id: z.json().nullish(),
			e911_status: z.json().nullish(),
			cnam: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			next_billed_at: z.json().nullish(),
			call_handler: z.json().nullish(),
			calling_handler_resource_id: z.json().nullish(),
			call_receive_mode: z.string().nullish(),
			call_request_url: z.json().nullish(),
			call_request_method: z.json().nullish(),
			call_fallback_url: z.json().nullish(),
			call_fallback_method: z.json().nullish(),
			call_status_callback_url: z.json().nullish(),
			call_status_callback_method: z.json().nullish(),
			call_laml_application_id: z.json().nullish(),
			call_dialogflow_agent_id: z.json().nullish(),
			call_relay_topic: z.json().nullish(),
			call_relay_topic_status_callback_url: z.json().nullish(),
			call_relay_script_url: z.json().nullish(),
			call_relay_context: z.json().nullish(),
			call_relay_context_status_callback_url: z.json().nullish(),
			call_relay_application: z.json().nullish(),
			call_relay_connector_id: z.json().nullish(),
			call_sip_endpoint_id: z.json().nullish(),
			call_verto_resource: z.json().nullish(),
			call_video_room_id: z.json().nullish(),
			message_handler: z.json().nullish(),
			messaging_handler_resource_id: z.json().nullish(),
			message_request_url: z.json().nullish(),
			message_request_method: z.json().nullish(),
			message_fallback_url: z.json().nullish(),
			message_fallback_method: z.json().nullish(),
			message_laml_application_id: z.json().nullish(),
			message_relay_topic: z.json().nullish(),
			message_relay_context: z.json().nullish(),
			country_code: z.json().nullish(),
			pending_port_in: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'phoneNumbers.release': z.null().nullable(),
	'queues.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'queues.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			friendly_name: z.string().nullish(),
			max_size: z.json().nullish(),
			current_size: z.union([z.string(), z.number()]).nullish(),
			average_wait_time: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		})
		.refine(hasPayload),
	'queues.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			friendly_name: z.string().nullish(),
			max_size: z.json().nullish(),
			current_size: z.union([z.string(), z.number()]).nullish(),
			average_wait_time: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		})
		.refine(hasPayload),
	'queues.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			friendly_name: z.string().nullish(),
			max_size: z.json().nullish(),
			current_size: z.union([z.string(), z.number()]).nullish(),
			average_wait_time: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
			date_created: z.string().nullish(),
			date_updated: z.string().nullish(),
		})
		.refine(hasPayload),
	'queues.delete': z.null().nullable(),
	'queues.listMembers': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'queues.retrieveMember': z
		.looseObject({
			call_id: z.union([z.string(), z.number()]).nullish(),
			project_id: z.union([z.string(), z.number()]).nullish(),
			queue_id: z.union([z.string(), z.number()]).nullish(),
			position: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
			wait_time: z.json().nullish(),
			date_enqueued: z.json().nullish(),
		})
		.refine(hasPayload),
	'recordings.deleteCall': z.null().nullable(),
	'shortCodes.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.json().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'shortCodes.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.json().nullish(),
			number: z.string().nullish(),
			capabilities: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			code_type: z.string().nullish(),
			country_code: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			next_billed_at: z.json().nullish(),
			lease_duration: z.json().nullish(),
			message_handler: z.json().nullish(),
			message_request_url: z.json().nullish(),
			message_request_method: z.json().nullish(),
			message_fallback_url: z.json().nullish(),
			message_fallback_method: z.json().nullish(),
			message_laml_application_id: z.json().nullish(),
			message_relay_context: z.json().nullish(),
		})
		.refine(hasPayload),
	'shortCodes.update': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.json().nullish(),
			number: z.string().nullish(),
			capabilities: z.array(z.string()).nullish(),
			number_type: z.string().nullish(),
			code_type: z.string().nullish(),
			country_code: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			next_billed_at: z.json().nullish(),
			lease_duration: z.json().nullish(),
			message_handler: z.json().nullish(),
			message_request_url: z.json().nullish(),
			message_request_method: z.json().nullish(),
			message_fallback_url: z.json().nullish(),
			message_fallback_method: z.json().nullish(),
			message_laml_application_id: z.json().nullish(),
			message_relay_context: z.json().nullish(),
		})
		.refine(hasPayload),
	'verifiedCallerIds.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'verifiedCallerIds.create': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.string().nullish(),
			extension: z.json().nullish(),
			verified: z.boolean().nullish(),
			verified_at: z.json().nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'verifiedCallerIds.retrieve': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.string().nullish(),
			extension: z.json().nullish(),
			verified: z.boolean().nullish(),
			verified_at: z.json().nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'verifiedCallerIds.update': z
		.looseObject({
			type: z.string().nullish(),
			id: z.union([z.string(), z.number()]),
			number: z.string().nullish(),
			name: z.string().nullish(),
			extension: z.json().nullish(),
			verified: z.boolean().nullish(),
			verified_at: z.json().nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'verifiedCallerIds.delete': z.null().nullable(),
	'fabric.createConferenceRoomWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			conference_room: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					display_name: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					join_from: z.json().nullish(),
					join_until: z.json().nullish(),
					remove_at: z.json().nullish(),
					remove_after_seconds_elapsed: z.json().nullish(),
					layout: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					tone_on_entry_and_exit: z.boolean().nullish(),
					room_join_video_off: z.boolean().nullish(),
					user_join_video_off: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					sync_audio_video: z.json().nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					prioritize_handraise: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'fabric.updateConferenceRoomWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			project_id: z.union([z.string(), z.number()]).nullish(),
			display_name: z.string().nullish(),
			type: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			conference_room: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					display_name: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					join_from: z.json().nullish(),
					join_until: z.json().nullish(),
					remove_at: z.json().nullish(),
					remove_after_seconds_elapsed: z.json().nullish(),
					layout: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					tone_on_entry_and_exit: z.boolean().nullish(),
					room_join_video_off: z.boolean().nullish(),
					user_join_video_off: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					sync_audio_video: z.json().nullish(),
					meta: z.record(z.string(), z.json()).nullish(),
					prioritize_handraise: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'video.createVideoConferenceWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			quality: z.string().nullish(),
			layout: z.string().nullish(),
			size: z.json().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			enable_chat: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			dark_primary: z.json().nullish(),
			dark_background: z.json().nullish(),
			dark_foreground: z.json().nullish(),
			dark_success: z.json().nullish(),
			dark_negative: z.json().nullish(),
			light_primary: z.json().nullish(),
			light_background: z.json().nullish(),
			light_foreground: z.json().nullish(),
			light_success: z.json().nullish(),
			light_negative: z.json().nullish(),
			meta: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'video.updateVideoConferenceWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			quality: z.string().nullish(),
			layout: z.string().nullish(),
			size: z.json().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			enable_chat: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			dark_primary: z.json().nullish(),
			dark_background: z.json().nullish(),
			dark_foreground: z.json().nullish(),
			dark_success: z.json().nullish(),
			dark_negative: z.json().nullish(),
			light_primary: z.json().nullish(),
			light_background: z.json().nullish(),
			light_foreground: z.json().nullish(),
			light_success: z.json().nullish(),
			light_negative: z.json().nullish(),
			meta: z.json().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'video.createRoomWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			max_members: z.union([z.string(), z.number()]).nullish(),
			quality: z.string().nullish(),
			fps: z.union([z.string(), z.number()]).nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.string().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
			meta: z.json().nullish(),
			prioritize_handraise: z.boolean().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.updateRoomWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.json().nullish(),
			description: z.json().nullish(),
			max_members: z.union([z.string(), z.number()]).nullish(),
			quality: z.string().nullish(),
			fps: z.union([z.string(), z.number()]).nullish(),
			join_from: z.json().nullish(),
			join_until: z.json().nullish(),
			remove_at: z.json().nullish(),
			remove_after_seconds_elapsed: z.json().nullish(),
			layout: z.string().nullish(),
			record_on_start: z.boolean().nullish(),
			tone_on_entry_and_exit: z.boolean().nullish(),
			room_join_video_off: z.boolean().nullish(),
			user_join_video_off: z.boolean().nullish(),
			enable_room_previews: z.json().nullish(),
			sync_audio_video: z.json().nullish(),
			meta: z.json().nullish(),
			prioritize_handraise: z.boolean().nullish(),
			active_session: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					room_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					display_name: z.string().nullish(),
					join_from: z.string().nullish(),
					join_until: z.string().nullish(),
					remove_at: z.string().nullish(),
					remove_after_seconds_elapsed: z
						.union([z.string(), z.number()])
						.nullish(),
					layout: z.string().nullish(),
					max_members: z.union([z.string(), z.number()]).nullish(),
					fps: z.union([z.string(), z.number()]).nullish(),
					quality: z.string().nullish(),
					start_time: z.string().nullish(),
					end_time: z.string().nullish(),
					duration: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					record_on_start: z.boolean().nullish(),
					enable_room_previews: z.boolean().nullish(),
					preview_url: z.string().nullish(),
					audio_video_sync: z.boolean().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'addresses.createWithLiveSettings': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			label: z.string().nullish(),
			country: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			street_number: z.string().nullish(),
			street_name: z.string().nullish(),
			address_type: z.json().nullish(),
			address_number: z.json().nullish(),
			city: z.string().nullish(),
			state: z.string().nullish(),
			postal_code: z.string().nullish(),
			zip_code: z.string().nullish(),
			emergency_enabled: z.boolean().nullish(),
			validated: z.boolean().nullish(),
			validated_at: z.json().nullish(),
		})
		.refine(hasPayload),
	'recordings.download': FileOutputSchema,
	'video.downloadRoomRecording': FileOutputSchema,
	'messaging.redact': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			body: z.string().nullish(),
			status: z.string(),
			direction: z.string().nullish(),
			kind: z.string().nullish(),
			media: z.array(z.string()).nullish(),
			number_of_segments: z.union([z.string(), z.number()]).nullish(),
			error_code: z.json().nullish(),
			error_message: z.json().nullish(),
			created_at: z.string().nullish(),
			project_id: z.union([z.string(), z.number()]).nullish(),
			status_callback_url: z.json().nullish(),
			message_uri: z.string().nullish(),
		})
		.refine(hasPayload),
	'recordings.list': z
		.looseObject({
			links: z
				.looseObject({
					self: z.string().nullish(),
					first: z.string().nullish(),
					next: z.string().nullish(),
					prev: z.string().nullish(),
				})
				.nullish(),
			data: z.array(z.record(z.string(), z.json())),
		})
		.refine(hasPayload),
	'recordings.get': z.record(z.string(), z.json()).refine(hasPayload),
};
