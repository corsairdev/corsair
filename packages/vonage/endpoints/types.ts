// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { FileOutputSchema } from 'corsair/http';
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

export const vonageEndpointInputSchemas = {
	'account.balance': z.strictObject({}),
	'account.update': z
		.strictObject({
			// Vonage clears a callback when it receives an empty string.
			moCallBackUrl: z.union([z.url(), z.literal('')]).optional(),
			drCallBackUrl: z.union([z.url(), z.literal('')]).optional(),
		})
		.refine(
			(v) => v.moCallBackUrl !== undefined || v.drCallBackUrl !== undefined,
			'Supply moCallBackUrl or drCallBackUrl. An empty string removes it.',
		),
	'numbers.list': z.strictObject({
		country: z.string().length(2).optional(),
		index: z.number().int().positive().optional(),
		size: z.number().int().min(1).max(100).optional(),
		pattern: z.string().min(1).optional(),
		search_pattern: z.number().int().nonnegative().optional(),
		application_id: z.string().min(1).optional(),
		has_application: z.boolean().optional(),
	}),
	'numbers.search': z.strictObject({
		index: z.number().int().positive().optional(),
		size: z.number().int().min(1).max(100).optional(),
		pattern: z.string().min(1).optional(),
		search_pattern: z.number().int().nonnegative().optional(),
		country: z.string().min(1),
		features: z.string().min(1).optional(),
		type: z.string().min(1).optional(),
	}),
	'numbers.buy': z.strictObject({
		country: z.string().min(1),
		msisdn: z.string().min(1),
	}),
	'numbers.cancel': z.strictObject({
		country: z.string().min(1),
		msisdn: z.string().min(1),
	}),
	'numbers.update': z
		.strictObject({
			country: z.string().min(1),
			msisdn: z.string().min(1),
			moHttpUrl: z.union([z.url(), z.literal('')]).optional(),
			app_id: z.string().min(1).optional(),
			voiceCallbackType: z.string().min(1).optional(),
			voiceCallbackValue: z.string().min(1).optional(),
		})
		.refine(
			(v) =>
				!!(
					v.moHttpUrl !== undefined ||
					v.app_id ||
					v.voiceCallbackType ||
					v.voiceCallbackValue
				),
		),
	'sms.send': z.strictObject({
		from: z.string().min(1),
		to: z.string().min(1),
		text: z.string().min(1),
		type: z.enum(['text', 'unicode']).optional(),
		'client-ref': z.string().min(1).optional(),
		callback: z.url().optional(),
		'status-report-req': z.boolean().optional(),
		ttl: z.number().int().positive().optional(),
		'entity-id': z.string().min(1).optional(),
		'content-id': z.string().min(1).optional(),
	}),
	'applications.getUsers': z.strictObject({
		page_size: z.number().optional(),
		order: z.enum(['asc', 'desc', 'ASC', 'DESC']).optional(),
		cursor: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
	}),
	'applications.createUser': z.strictObject({
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				display_name: z.string().min(1).optional(),
				image_url: z.string().min(1).optional(),
				properties: z
					.strictObject({
						custom_data: z.record(z.string(), z.json()).optional(),
						ttl: z.number().int().optional(),
					})
					.optional(),
				channels: z
					.strictObject({
						pstn: z.array(z.record(z.string(), z.json())).optional(),
						sip: z.array(z.record(z.string(), z.json())).optional(),
						vbc: z.array(z.record(z.string(), z.json())).optional(),
						websocket: z.array(z.record(z.string(), z.json())).optional(),
						sms: z.array(z.record(z.string(), z.json())).optional(),
						mms: z.array(z.record(z.string(), z.json())).optional(),
						whatsapp: z.array(z.record(z.string(), z.json())).optional(),
						viber: z.array(z.record(z.string(), z.json())).optional(),
						messenger: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'applications.getUser': z.strictObject({ id: z.string().min(1) }),
	'applications.updateUser': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				display_name: z.string().min(1).optional(),
				image_url: z.string().min(1).optional(),
				channels: z
					.strictObject({
						pstn: z.array(z.record(z.string(), z.json())).optional(),
						sip: z.array(z.record(z.string(), z.json())).optional(),
						vbc: z.array(z.record(z.string(), z.json())).optional(),
						websocket: z.array(z.record(z.string(), z.json())).optional(),
						sms: z.array(z.record(z.string(), z.json())).optional(),
						mms: z.array(z.record(z.string(), z.json())).optional(),
						whatsapp: z.array(z.record(z.string(), z.json())).optional(),
						viber: z.array(z.record(z.string(), z.json())).optional(),
						messenger: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'applications.deleteUser': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.listCalls': z.strictObject({
		status: z
			.enum([
				'answered',
				'completed',
				'started',
				'ringing',
				'busy',
				'failed',
				'cancelled',
				'timeout',
			])
			.optional(),
		date_start: z.string().min(1).optional(),
		date_end: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		record_index: z.number().int().optional(),
		order: z.enum(['asc', 'desc']).optional(),
		conversation_uuid: z.string().min(1).optional(),
		call_uuid: z.string().min(1).optional(),
	}),
	'voice.createCall': z.strictObject({
		body: z.strictObject({
			to: z.array(z.record(z.string(), z.json())),
			from: z.record(z.string(), z.json()).optional(),
			random_from_number: z.boolean().optional(),
			answer_url: z.array(z.string().min(1)).optional(),
			answer_method: z.enum(['GET', 'POST', 'get', 'post']).optional(),
			ncco: z.array(z.record(z.string(), z.json())).optional(),
			event_url: z.array(z.string().min(1)).optional(),
			event_method: z.enum(['GET', 'POST']).optional(),
			event_type: z.enum(['synchronous', 'asynchronous']).optional(),
			machine_detection: z.enum(['continue', 'hangup']).optional(),
			advanced_machine_detection: z
				.strictObject({
					behavior: z.enum(['continue', 'hangup']),
					mode: z.enum(['default', 'detect', 'detect_beep']).optional(),
					beep_timeout: z.number().int(),
					call_screener: z.boolean().optional(),
				})
				.optional(),
			length_timer: z.number().int().optional(),
			ringing_timer: z.number().int().optional(),
			return_cps_on_started: z.boolean().optional(),
		}),
	}),
	'voice.getCall': z.strictObject({ call_uuid: z.string().min(1) }),
	'voice.updateCall': z.strictObject({
		call_uuid: z.string().min(1),
		body: z.strictObject({
			action: z.enum([
				'hangup',
				'mute',
				'unmute',
				'earmuff',
				'unearmuff',
				'transfer',
			]),
			destination: z
				.strictObject({
					type: z.enum(['ncco', 'conversation']),
					ncco: z.array(z.record(z.string(), z.json())).optional(),
					url: z.array(z.string().min(1)).optional(),
					url_method: z.enum(['GET', 'POST']).optional(),
					conversation: z
						.strictObject({
							id: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.startTalk': z.strictObject({
		call_uuid: z.string().min(1),
		body: z.strictObject({
			text: z.string().min(1),
			loop: z.number().int().optional(),
			level: z.number().optional(),
			voice_name: z
				.enum([
					'Aditi',
					'Agnieszka',
					'Alessio',
					'Amy',
					'Aria',
					'Arlet',
					'Arthur',
					'Astrid',
					'Ayanda',
					'Bianca',
					'Brian',
					'Camila',
					'Carla',
					'Carmen',
					'Celine',
					'Chantal',
					'Chipmunk',
					'Conchita',
					'Cristiano',
					'Daniel',
					'Dora',
					'Emma',
					'Enrique',
					'Eric',
					'Ewa',
					'Filiz',
					'Gabrielle',
					'Geraint',
					'Giorgio',
					'Gwyneth',
					'Hannah',
					'Hans',
					'Hiujin',
					'Ines',
					'Ivy',
					'Jacek',
					'Jan',
					'Jennifer',
					'Jitka',
					'Joanna',
					'Joey',
					'Justin',
					'Kajal',
					'Karl',
					'Kendra',
					'Kevin',
					'Kimberly',
					'Lea',
					'Liam',
					'Liv',
					'Lotte',
					'Lucia',
					'Lupe',
					'Mads',
					'Maja',
					'Marlene',
					'Mathieu',
					'Matthew',
					'Maxim',
					'Mia',
					'Miguel',
					'Mizuki',
					'Naja',
					'Nicole',
					'Olivia',
					'Pedro',
					'Penelope',
					'Raveena',
					'Ricardo',
					'Ruben',
					'Russell',
					'Salli',
					'Seoyeon',
					'Suvi',
					'Takumi',
					'Tatyana',
					'Vicki',
					'Vitoria',
					'Zeina',
					'Zhiyu',
				])
				.optional(),
			language: z
				.enum([
					'af-ZA',
					'ar',
					'bg-BG',
					'bn-IN',
					'ca-ES',
					'cmn-CN',
					'cmn-TW',
					'cs-CZ',
					'cy-GB',
					'da-DK',
					'de-AT',
					'de-DE',
					'el-GR',
					'en-AU',
					'en-GB',
					'en-GB-SCT',
					'en-GB-WLS',
					'en-IE',
					'en-IN',
					'en-NZ',
					'en-US',
					'en-ZA',
					'es-CO',
					'es-ES',
					'es-MX',
					'es-US',
					'eu-ES',
					'fi-FI',
					'fil-PH',
					'fr-CA',
					'fr-FR',
					'gl-ES',
					'gu-IN',
					'he-IL',
					'hi-IN',
					'hu-HU',
					'id-ID',
					'is-IS',
					'it-IT',
					'ja-JP',
					'kn-IN',
					'ko-KR',
					'lt-LT',
					'lv-LV',
					'ml-IN',
					'mr-IN',
					'ms-MY',
					'nb-NO',
					'nl-BE',
					'nl-NL',
					'no-NO',
					'pa-IN',
					'pl-PL',
					'pt-BR',
					'pt-PT',
					'ro-RO',
					'ru-RU',
					'sk-SK',
					'sr-RS',
					'sv-SE',
					'ta-IN',
					'te-IN',
					'th-TH',
					'tr-TR',
					'uk-UA',
					'vi-VN',
					'yue-CN',
					'yue-HK',
				])
				.optional(),
			style: z.number().int().optional(),
			premium: z.boolean().optional(),
			provider: z.enum(['google', 'amazon', 'deepgram']).optional(),
			providerOptions: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'voice.stopTalk': z.strictObject({ call_uuid: z.string().min(1) }),
	'voice.startStream': z.strictObject({
		call_uuid: z.string().min(1),
		body: z.strictObject({
			stream_url: z.array(z.string().min(1)),
			loop: z.number().int().optional(),
			level: z.number().optional(),
		}),
	}),
	'voice.stopStream': z.strictObject({ call_uuid: z.string().min(1) }),
	'voice.sendDtmf': z.strictObject({
		call_uuid: z.string().min(1),
		body: z.strictObject({
			digits: z.string().min(1),
			method: z.enum(['in', 'out']).optional(),
		}),
	}),
	'voice.subscribeDtmf': z.strictObject({
		call_uuid: z.string().min(1),
		body: z.strictObject({ event_url: z.array(z.string().min(1)).optional() }),
	}),
	'voice.unsubscribeDtmf': z.strictObject({ call_uuid: z.string().min(1) }),
	'conversations.getMembers': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		page_size: z.number().int().optional(),
		order: z.enum(['asc', 'desc', 'ASC', 'DESC']).optional(),
		cursor: z.string().min(1).optional(),
	}),
	'conversations.createMember': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			state: z.enum(['invited', 'joined']),
			user: z.strictObject({
				id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable()
					.optional(),
				name: z.string().min(1).nullable().optional(),
			}),
			channel: z.strictObject({
				type: z.enum([
					'app',
					'phone',
					'sip',
					'websocket',
					'vbc',
					'whatsapp',
					'sms',
					'mms',
					'viber',
					'messenger',
				]),
				to: z.record(z.string(), z.json()).optional(),
				from: z.record(z.string(), z.json()).optional(),
				id: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				headers: z.record(z.string(), z.json()).optional(),
				'content-type': z.string().min(1).optional(),
			}),
			media: z
				.strictObject({
					audio_settings: z
						.strictObject({
							enabled: z.boolean().optional(),
							earmuffed: z.boolean().optional(),
							muted: z.boolean().optional(),
						})
						.optional(),
					audio: z.boolean().optional(),
				})
				.optional(),
			knocking_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
			member_id_inviting: z.string().min(1).optional(),
			from: z.string().min(1).optional(),
		}),
	}),
	'conversations.getMember': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		member_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'conversations.updateMember': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		member_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			state: z.enum(['joined', 'left']),
			from: z.string().min(1).optional(),
			reason: z
				.strictObject({
					code: z.string().min(1).optional(),
					text: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'conversations.createEvent': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.record(z.string(), z.json()),
	}),
	'conversations.getEvents': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		start_id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		end_id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		event_type: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		order: z.enum(['asc', 'desc', 'ASC', 'DESC']).optional(),
		cursor: z.string().min(1).optional(),
		exclude_deleted_events: z.boolean().optional(),
		filter_group_type: z.enum(['ChatEvents']).optional(),
		filter_group_version: z.number().optional(),
	}),
	'conversations.getEvent': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		event_id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'conversations.deleteEvent': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		event_id: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		from: z.string().min(1).optional(),
	}),
	'media.listAndSearchMediaItems': z.strictObject({
		start_time: z.string().min(1).optional(),
		end_time: z.string().min(1).optional(),
		order: z.enum(['ascending', 'descending']).optional(),
		page_size: z.number().int().optional(),
		page_index: z.number().int().optional(),
		application_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		account_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		metadata_primary: z.string().min(1).optional(),
		metadata_secondary: z.string().min(1).optional(),
	}),
	'verify.newRequest': z.strictObject({
		body: z.strictObject({
			locale: z.string().min(1).optional(),
			channel_timeout: z.number().int().optional(),
			client_ref: z.string().min(1).optional(),
			code_length: z.number().int().optional(),
			code: z.string().min(1).optional(),
			brand: z.string().min(1),
			template_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			fraud_check: z.boolean().optional(),
			workflow: z.array(z.record(z.string(), z.json())).min(1),
		}),
	}),
	'verify.cancelRequest': z.strictObject({
		request_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'verify.nextWorkflow': z.strictObject({
		request_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'verify.listTemplates': z.strictObject({
		page_size: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'verify.createTemplate': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'verify.getTemplate': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'verify.deleteTemplate': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'verify.updateTemplate': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			is_default: z.boolean().optional(),
		}),
	}),
	'verify.listTemplateFragments': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		page_size: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'verify.addTemplateFragmentToTemplate': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			channel: z.enum(['sms', 'voice']),
			locale: z.string().min(1),
			text: z.string().min(1),
		}),
	}),
	'verify.getTemplateFragment': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		template_fragment_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'verify.updateTemplateFragment': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		template_fragment_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ text: z.string().min(1) }),
	}),
	'verify.deleteTemplateFragment': z.strictObject({
		template_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		template_fragment_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'reports.downloadReport': z.strictObject({
		file_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'subaccounts.createSubAccount': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			secret: z.string().min(1).optional(),
			use_primary_account_balance: z.boolean().optional(),
		}),
	}),
	'subaccounts.retrieveSubaccount': z.strictObject({
		subaccount_key: z.string().min(1),
	}),
	'subaccounts.modifySubaccount': z.strictObject({
		subaccount_key: z.string().min(1),
		body: z.strictObject({
			suspended: z.boolean().optional(),
			use_primary_account_balance: z.boolean().optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'subaccounts.retrieveSubaccountVoiceCpsLimit': z.strictObject({
		subaccount_key: z.string().min(1),
	}),
	'subaccounts.modifySubaccountVoiceCpsLimit': z.strictObject({
		subaccount_key: z.string().min(1),
		body: z.strictObject({ cps_limit: z.number().int() }),
	}),
	'subaccounts.retrieveCreditTransfers': z.strictObject({
		start_date: z.string().min(1),
		end_date: z.string().min(1).optional(),
		subaccount: z.string().min(1).optional(),
	}),
	'subaccounts.transferCredit': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			amount: z.number(),
			reference: z.string().min(1).optional(),
		}),
	}),
	'subaccounts.retrieveBalanceTransfers': z.strictObject({
		start_date: z.string().min(1),
		end_date: z.string().min(1).optional(),
		subaccount: z.string().min(1).optional(),
	}),
	'subaccounts.transferBalance': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			amount: z.number(),
			reference: z.string().min(1).optional(),
		}),
	}),
	'subaccounts.transferNumber': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1).optional(),
			to: z.string().min(1).optional(),
			number: z.number().optional(),
			country: z.string().min(1).optional(),
		}),
	}),
	'video.sendSignal': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ type: z.string().min(1), data: z.string().min(1) }),
	}),
	'video.migrateSession': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.stopArchive': z.strictObject({
		archive_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.startBroadcast': z.strictObject({
		body: z.strictObject({
			sessionId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			layout: z
				.strictObject({
					type: z.enum([
						'bestFit',
						'custom',
						'horizontalPresentation',
						'pip',
						'verticalPresentation',
					]),
					stylesheet: z.string().min(1).optional(),
					screenshareType: z
						.enum([
							'bestFit',
							'custom',
							'horizontalPresentation',
							'pip',
							'verticalPresentation',
						])
						.optional(),
				})
				.optional(),
			maxDuration: z.number().int().optional(),
			outputs: z.strictObject({
				hls: z
					.strictObject({
						dvr: z.boolean().optional(),
						lowLatency: z.boolean().optional(),
					})
					.optional(),
				rtmp: z.array(z.record(z.string(), z.json())).optional(),
			}),
			resolution: z
				.enum([
					'640x480',
					'1280x720',
					'1920x1080',
					'480x640',
					'720x1280',
					'1080x1920',
				])
				.optional(),
			streamMode: z.enum(['auto', 'manual']).optional(),
			multiBroadcastTag: z.string().min(1).optional(),
			maxBitrate: z.number().optional(),
		}),
	}),
	'video.stopBroadcast': z.strictObject({
		broadcast_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'media.download': z.strictObject({ id: z.string().min(1) }),
	'applications.list': z.strictObject({
		page_size: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'applications.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			keys: z
				.strictObject({ public_key: z.string().min(1).optional() })
				.optional(),
			capabilities: z
				.strictObject({
					voice: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
							signed_callbacks: z.boolean().optional(),
							conversations_ttl: z.number().int().optional(),
							leg_persistence_time: z.number().int().optional(),
							region: z
								.enum([
									'na-east',
									'na-west',
									'eu-east',
									'eu-west',
									'apac-sng',
									'apac-australia',
								])
								.optional(),
						})
						.optional(),
					rtc: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
							signed_callbacks: z.boolean().optional(),
						})
						.optional(),
					messages: z
						.strictObject({
							version: z.string().min(1).optional(),
							webhooks: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					vbc: z.record(z.string(), z.json()).optional(),
					network_apis: z
						.strictObject({
							network_application_id: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							redirect_uri: z.string().min(1).optional(),
						})
						.optional(),
					meetings: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					verify: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					video: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
							storage: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
			privacy: z
				.strictObject({ improve_ai: z.boolean().optional() })
				.optional(),
		}),
	}),
	'applications.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'applications.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1),
			keys: z
				.strictObject({ public_key: z.string().min(1).optional() })
				.optional(),
			capabilities: z
				.strictObject({
					verify: z
						.looseObject({
							webhooks: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					voice: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
							signed_callbacks: z.boolean().optional(),
							conversations_ttl: z.number().int().optional(),
							leg_persistence_time: z.number().int().optional(),
							region: z
								.enum([
									'na-east',
									'na-west',
									'eu-east',
									'eu-west',
									'apac-sng',
									'apac-australia',
								])
								.optional(),
						})
						.optional(),
					rtc: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
							signed_callbacks: z.boolean().optional(),
						})
						.optional(),
					messages: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					vbc: z.record(z.string(), z.json()).optional(),
					network_apis: z
						.strictObject({
							network_application_id: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							redirect_uri: z.string().min(1).optional(),
						})
						.optional(),
					meetings: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					video: z
						.strictObject({
							webhooks: z.record(z.string(), z.json()).optional(),
							storage: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
			privacy: z
				.strictObject({ improve_ai: z.boolean().optional() })
				.optional(),
		}),
	}),
	'applications.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messages.send': z.strictObject({
		body: z
			.looseObject({
				channel: z.string().min(1),
				message_type: z.string().min(1),
				to: z.string().min(1),
				from: z.string().min(1),
				text: z.string().min(1).optional(),
				image: z.looseObject({ url: z.url() }).optional(),
				audio: z.looseObject({ url: z.url() }).optional(),
				video: z.looseObject({ url: z.url() }).optional(),
				file: z.looseObject({ url: z.url() }).optional(),
				template: z.looseObject({ name: z.string() }).optional(),
				custom: z.record(z.string(), z.json()).optional(),
			})
			.refine(
				(v) =>
					Object.hasOwn(v, v.message_type) && v[v.message_type] !== undefined,
				{
					message: 'Include content matching message_type.',
					path: ['message_type'],
				},
			),
	}),
	'messages.update': z.strictObject({
		message_uuid: z.string().min(1),
		body: z.record(z.string(), z.json()),
	}),
	'conversations.pushNcco': z.strictObject({
		conversation_uuid: z.string().min(1),
		body: z.array(z.record(z.string(), z.json())),
	}),
	'conversations.record': z.strictObject({
		conversation_uuid: z.string().min(1),
		body: z.strictObject({
			action: z.enum(['start', 'stop']),
			event_url: z.array(z.string().min(1)).optional(),
			event_method: z.enum(['GET', 'POST']).optional(),
			split: z.enum(['conversation']).optional(),
			format: z.enum(['mp3', 'wav']).optional(),
			transcription: z
				.strictObject({
					language: z
						.enum([
							'af-ZA',
							'am-ET',
							'ar-AE',
							'ar-BH',
							'ar-DZ',
							'ar-EG',
							'ar-IL',
							'ar-IQ',
							'ar-JO',
							'ar-KW',
							'ar-LB',
							'ar-MA',
							'ar-OM',
							'ar-PS',
							'ar-QA',
							'ar-SA',
							'ar-TN',
							'az-AZ',
							'bg-BG',
							'bn-BD',
							'bn-IN',
							'ca-ES',
							'cmn-Hans-CN',
							'cmn-Hant-TW',
							'cs-CZ',
							'da-DK',
							'de-DE',
							'el-GR',
							'en-AU',
							'en-CA',
							'en-GB',
							'en-GH',
							'en-IE',
							'en-IN',
							'en-KE',
							'en-NG',
							'en-NZ',
							'en-PH',
							'en-SG',
							'en-TZ',
							'en-US',
							'en-ZA',
							'es-AR',
							'es-BO',
							'es-CL',
							'es-CO',
							'es-CR',
							'es-DO',
							'es-EC',
							'es-ES',
							'es-GT',
							'es-HN',
							'es-MX',
							'es-NI',
							'es-PA',
							'es-PE',
							'es-PR',
							'es-PY',
							'es-SV',
							'es-US',
							'es-UY',
							'es-VE',
							'et-EE',
							'eu-ES',
							'fa-IR',
							'fil-PH',
							'fi-FI',
							'fr-CA',
							'fr-FR',
							'gl-ES',
							'gu-IN',
							'he-IL',
							'hi-IN',
							'hr-HR',
							'hu-HU',
							'hy-AM',
							'id-ID',
							'is-IS',
							'it-IT',
							'ja-JP',
							'jv-ID',
							'ka-GE',
							'km-KH',
							'kn-IN',
							'ko-KR',
							'lo-LA',
							'lt-LT',
							'lv-LV',
							'mk-MK',
							'ml-IN',
							'mn-MN',
							'mr-IN',
							'ms-MY',
							'my-MM',
							'nb-NO',
							'ne-NP',
							'nl-BE',
							'nl-NL',
							'pa-Guru-IN',
							'pl-PL',
							'pt-BR',
							'pt-PT',
							'ro-RO',
							'ru-RU',
							'si-LK',
							'sk-SK',
							'sl-SI',
							'sr-RS',
							'su-ID',
							'sv-SE',
							'sw-KE',
							'sw-TZ',
							'ta-IN',
							'ta-LK',
							'ta-MY',
							'ta-SG',
							'te-IN',
							'th-TH',
							'tr-TR',
							'uk-UA',
							'ur-IN',
							'ur-PK',
							'uz-UZ',
							'vi-VN',
							'yue-Hant-HK',
							'zh',
							'zh-TW',
							'zu-ZA',
						])
						.optional(),
					sentiment_analysis: z.boolean().optional(),
					event_url: z.array(z.string().min(1)).optional(),
					event_method: z.enum(['GET', 'POST']).optional(),
					provider: z.enum(['amazon', 'deepgram']).optional(),
					provider_options: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
		}),
	}),
	'conversations.startTalk': z.strictObject({
		conversation_uuid: z.string().min(1),
		body: z.strictObject({
			text: z.string().min(1),
			loop: z.number().int().optional(),
			level: z.number().optional(),
			voice_name: z
				.enum([
					'Aditi',
					'Agnieszka',
					'Alessio',
					'Amy',
					'Aria',
					'Arlet',
					'Arthur',
					'Astrid',
					'Ayanda',
					'Bianca',
					'Brian',
					'Camila',
					'Carla',
					'Carmen',
					'Celine',
					'Chantal',
					'Chipmunk',
					'Conchita',
					'Cristiano',
					'Daniel',
					'Dora',
					'Emma',
					'Enrique',
					'Eric',
					'Ewa',
					'Filiz',
					'Gabrielle',
					'Geraint',
					'Giorgio',
					'Gwyneth',
					'Hannah',
					'Hans',
					'Hiujin',
					'Ines',
					'Ivy',
					'Jacek',
					'Jan',
					'Jennifer',
					'Jitka',
					'Joanna',
					'Joey',
					'Justin',
					'Kajal',
					'Karl',
					'Kendra',
					'Kevin',
					'Kimberly',
					'Lea',
					'Liam',
					'Liv',
					'Lotte',
					'Lucia',
					'Lupe',
					'Mads',
					'Maja',
					'Marlene',
					'Mathieu',
					'Matthew',
					'Maxim',
					'Mia',
					'Miguel',
					'Mizuki',
					'Naja',
					'Nicole',
					'Olivia',
					'Pedro',
					'Penelope',
					'Raveena',
					'Ricardo',
					'Ruben',
					'Russell',
					'Salli',
					'Seoyeon',
					'Suvi',
					'Takumi',
					'Tatyana',
					'Vicki',
					'Vitoria',
					'Zeina',
					'Zhiyu',
				])
				.optional(),
			language: z
				.enum([
					'af-ZA',
					'ar',
					'bg-BG',
					'bn-IN',
					'ca-ES',
					'cmn-CN',
					'cmn-TW',
					'cs-CZ',
					'cy-GB',
					'da-DK',
					'de-AT',
					'de-DE',
					'el-GR',
					'en-AU',
					'en-GB',
					'en-GB-SCT',
					'en-GB-WLS',
					'en-IE',
					'en-IN',
					'en-NZ',
					'en-US',
					'en-ZA',
					'es-CO',
					'es-ES',
					'es-MX',
					'es-US',
					'eu-ES',
					'fi-FI',
					'fil-PH',
					'fr-CA',
					'fr-FR',
					'gl-ES',
					'gu-IN',
					'he-IL',
					'hi-IN',
					'hu-HU',
					'id-ID',
					'is-IS',
					'it-IT',
					'ja-JP',
					'kn-IN',
					'ko-KR',
					'lt-LT',
					'lv-LV',
					'ml-IN',
					'mr-IN',
					'ms-MY',
					'nb-NO',
					'nl-BE',
					'nl-NL',
					'no-NO',
					'pa-IN',
					'pl-PL',
					'pt-BR',
					'pt-PT',
					'ro-RO',
					'ru-RU',
					'sk-SK',
					'sr-RS',
					'sv-SE',
					'ta-IN',
					'te-IN',
					'th-TH',
					'tr-TR',
					'uk-UA',
					'vi-VN',
					'yue-CN',
					'yue-HK',
				])
				.optional(),
			style: z.number().int().optional(),
			premium: z.boolean().optional(),
			provider: z.enum(['google', 'amazon', 'deepgram']).optional(),
			providerOptions: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'conversations.stopTalk': z.strictObject({
		conversation_uuid: z.string().min(1),
	}),
	'conversations.startStream': z.strictObject({
		conversation_uuid: z.string().min(1),
		body: z.strictObject({
			stream_url: z.array(z.string().min(1)),
			loop: z.number().int().optional(),
			level: z.number().optional(),
		}),
	}),
	'conversations.stopStream': z.strictObject({
		conversation_uuid: z.string().min(1),
	}),
	'conversations.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			display_name: z.string().min(1).nullable().optional(),
			image_url: z.string().min(1).optional(),
			properties: z
				.strictObject({
					ttl: z.number().int().optional(),
					type: z.string().min(1).optional(),
					custom_sort_key: z.string().min(1).optional(),
					custom_data: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
			numbers: z
				.array(
					z.strictObject({
						type: z.enum([
							'phone',
							'sip',
							'app',
							'websocket',
							'vbc',
							'whatsapp',
						]),
						number: z.string().min(1).optional(),
						uri: z.string().min(1).optional(),
						user: z.string().min(1).optional(),
						domain: z.string().min(1).optional(),
						extension: z.string().min(1).optional(),
						headers: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
			callback: z
				.strictObject({
					url: z.string().min(1).optional(),
					event_mask: z.string().min(1).optional(),
					params: z
						.strictObject({
							applicationId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							ncco_url: z.string().min(1).optional(),
						})
						.optional(),
					method: z.enum(['POST', 'GET']).optional(),
				})
				.optional(),
		}),
	}),
	'conversations.retrieve': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'conversations.replace': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			state: z.enum(['INACTIVE']).optional(),
			name: z.string().min(1).optional(),
			display_name: z.string().min(1).nullable().optional(),
			image_url: z.string().min(1).optional(),
			properties: z
				.strictObject({
					ttl: z.number().int().optional(),
					type: z.string().min(1).optional(),
					custom_sort_key: z.string().min(1).optional(),
					custom_data: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
			numbers: z
				.array(
					z.strictObject({
						type: z.enum([
							'phone',
							'sip',
							'app',
							'websocket',
							'vbc',
							'whatsapp',
						]),
						number: z.string().min(1).optional(),
						uri: z.string().min(1).optional(),
						user: z.string().min(1).optional(),
						domain: z.string().min(1).optional(),
						extension: z.string().min(1).optional(),
						headers: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
			callback: z
				.strictObject({
					url: z.string().min(1).optional(),
					event_mask: z.string().min(1).optional(),
					params: z
						.strictObject({
							applicationId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							ncco_url: z.string().min(1).optional(),
						})
						.optional(),
					method: z.enum(['POST', 'GET']).optional(),
				})
				.optional(),
		}),
	}),
	'conversations.delete': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'conversations.getUsers': z.strictObject({
		user_id: z.union([z.string().min(1), z.number().int().transform(String)]),
		state: z.enum(['INVITED', 'JOINED', 'LEFT']).optional(),
		date_start: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		order: z.enum(['asc', 'desc', 'ASC', 'DESC']).optional(),
		order_by: z.enum(['created', 'custom_sort_key']).optional(),
		cursor: z.string().min(1).optional(),
		include_custom_data: z.boolean().optional(),
	}),
	'media.retrieve': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'media.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			title: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			mime_type: z.string().min(1).optional(),
			public: z.boolean().optional(),
			auth_mode: z.enum(['normal', 'anon']).optional(),
			ttl: z.number().int().optional(),
			metadata_primary: z.string().min(1).optional(),
			metadata_secondary: z.string().min(1).optional(),
			max_downloads_allowed: z.number().int().optional(),
		}),
	}),
	'media.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.createNumberAssociation': z.strictObject({
		body: z.strictObject({
			lvn: z.string().min(1),
			credential_name: z.string().min(1),
		}),
	}),
	'voice.deleteNumberAssociation': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.listProviders': z.strictObject({}),
	'insight.getBasic': z.strictObject({
		number: z.string().min(1),
		country: z.string().min(1).optional(),
	}),
	'insight.getStandard': z.strictObject({
		number: z.string().min(1),
		country: z.string().min(1).optional(),
		cnam: z.boolean().optional(),
	}),
	'insight.getAdvanced': z.strictObject({
		real_time_data: z.boolean().optional(),
		number: z.string().min(1),
		country: z.string().min(1).optional(),
		cnam: z.boolean().optional(),
		ip: z.string().min(1).optional(),
	}),
	'reports.createSyncReport': z.strictObject({
		product: z.enum([
			'SMS',
			'SMS-TRAFFIC-CONTROL',
			'VOICE-CALL',
			'VOICE-FAILED',
			'VOICE-TTS',
			'IN-APP-VOICE',
			'WEBSOCKET-CALL',
			'ASR',
			'AMD',
			'VERIFY-API',
			'VERIFY-V2',
			'NUMBER-INSIGHT',
			'CONVERSATION-EVENT',
			'CONVERSATION-MESSAGE',
			'MESSAGES',
			'VIDEO-API',
			'NETWORK-API-EVENT',
			'IDENTITY-INSIGHTS',
			'REPORTS-USAGE',
		]),
		account_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		date_start: z.string().min(1).optional(),
		date_end: z.string().min(1).optional(),
		cursor: z.string().min(1).optional(),
		iv: z.string().min(1).optional(),
		id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		direction: z.enum(['inbound', 'outbound']).optional(),
		status: z.string().min(1).optional(),
		from: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
		country: z.string().min(1).optional(),
		network: z.string().min(1).optional(),
		number: z.string().min(1).optional(),
		locale: z.string().min(1).optional(),
		include_message: z.boolean().optional(),
		show_concatenated: z.boolean().optional(),
		account_ref: z.string().min(1).optional(),
		call_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		leg_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		provider: z
			.enum([
				'whatsapp',
				'sms',
				'mms',
				'messenger',
				'viber_service_msg',
				'instagram',
				'rcs',
				'email',
			])
			.optional(),
		number_type: z.string().min(1).optional(),
		channel: z.enum(['v2', 'email', 'silent_auth']).optional(),
		parent_request_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		request_type: z.string().min(1).optional(),
		risk: z.string().min(1).optional(),
		swapped: z.boolean().optional(),
		conversation_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		session_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		meeting_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		product_name: z.string().min(1).optional(),
		request_session_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		product_path: z.string().min(1).optional(),
		correlation_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		request_id: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		insight_name: z.string().min(1).optional(),
		status_code: z.string().min(1).optional(),
	}),
	'reports.createJob': z.strictObject({ body: z.record(z.string(), z.json()) }),
	'reports.getJob': z.strictObject({
		reportId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'reports.abortJob': z.strictObject({
		reportId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.sendConnectionSignal': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		connection_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ type: z.string().min(1), data: z.string().min(1) }),
	}),
	'video.disconnect': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		connection_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.getStream': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		stream_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.listStreams': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.updateStreams': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			items: z.array(
				z.strictObject({
					id: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					layoutClassList: z.array(z.json()).optional(),
				}),
			),
		}),
	}),
	'video.muteStream': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		stream_id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'video.muteParticipants': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			active: z.boolean(),
			excludedStreamIds: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'video.listConnections': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.listArchives': z.strictObject({
		offset: z.number().int().optional(),
		count: z.number().int().optional(),
		sessionId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'video.startArchive': z.strictObject({
		body: z.strictObject({
			sessionId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			hasAudio: z.boolean().optional(),
			hasVideo: z.boolean().optional(),
			hasTranscription: z.boolean().optional(),
			transcriptionProperties: z
				.strictObject({
					primaryLanguageCode: z
						.enum([
							'af-ZA',
							'am-ET',
							'ar-AE',
							'ar-BH',
							'ar-DZ',
							'ar-EG',
							'ar-IL',
							'ar-IQ',
							'ar-JO',
							'ar-KW',
							'ar-LB',
							'ar-MA',
							'ar-MR',
							'ar-OM',
							'ar-PS',
							'ar-QA',
							'ar-SA',
							'ar-SY',
							'ar-TN',
							'ar-YE',
							'az-AZ',
							'bg-BG',
							'bn-BD',
							'bn-IN',
							'bs-BA',
							'ca-ES',
							'cs-CZ',
							'da-DK',
							'de-AT',
							'de-CH',
							'de-DE',
							'el-GR',
							'en-AU',
							'en-CA',
							'en-GB',
							'en-GH',
							'en-HK',
							'en-IE',
							'en-IN',
							'en-KE',
							'en-NG',
							'en-NZ',
							'en-PH',
							'en-PK',
							'en-SG',
							'en-TZ',
							'en-US',
							'en-ZA',
							'es-AR',
							'es-BO',
							'es-CL',
							'es-CO',
							'es-CR',
							'es-DO',
							'es-EC',
							'es-ES',
							'es-GT',
							'es-HN',
							'es-MX',
							'es-NI',
							'es-PA',
							'es-PE',
							'es-PR',
							'es-PY',
							'es-SV',
							'es-US',
							'es-UY',
							'es-VE',
							'et-EE',
							'eu-ES',
							'fa-IR',
							'fi-FI',
							'fr-BE',
							'fr-CA',
							'fr-CH',
							'fr-FR',
							'gl-ES',
							'gu-IN',
							'hi-IN',
							'hr-HR',
							'hu-HU',
							'hy-AM',
							'id-ID',
							'is-IS',
							'it-CH',
							'it-IT',
							'iw-IL',
							'ja-JP',
							'jv-ID',
							'ka-GE',
							'kk-KZ',
							'km-KH',
							'kn-IN',
							'ko-KR',
							'lo-LA',
							'lt-LT',
							'lv-LV',
							'mk-MK',
							'ml-IN',
							'mn-MN',
							'mr-IN',
							'ms-MY',
							'my-MM',
							'ne-NP',
							'nl-BE',
							'nl-NL',
							'no-NO',
							'pl-PL',
							'pt-BR',
							'pt-PT',
							'ro-RO',
							'ru-RU',
							'rw-RW',
							'si-LK',
							'sk-SK',
							'sl-SI',
							'sq-AL',
							'sr-RS',
							'st-ZA',
							'su-ID',
							'sv-SE',
							'sw-KE',
							'sw-TZ',
							'ta-IN',
							'ta-LK',
							'ta-MY',
							'ta-SG',
							'te-IN',
							'th-TH',
							'tr-TR',
							'ts-ZA',
							'uk-UA',
							'ur-IN',
							'ur-PK',
							'uz-UZ',
							've-ZA',
							'vi-VN',
							'xh-ZA',
							'zu-ZA',
						])
						.optional(),
					hasSummary: z.boolean().optional(),
				})
				.optional(),
			layout: z
				.strictObject({
					type: z
						.enum([
							'bestFit',
							'custom',
							'horizontalPresentation',
							'pip',
							'verticalPresentation',
						])
						.optional(),
					stylesheet: z.string().min(1).optional(),
					screenshareType: z
						.enum([
							'bestFit',
							'custom',
							'horizontalPresentation',
							'pip',
							'verticalPresentation',
						])
						.optional(),
				})
				.optional(),
			multiArchiveTag: z.string().min(1).optional(),
			name: z.string().min(1).optional(),
			outputMode: z.enum(['composed', 'individual']).optional(),
			resolution: z
				.enum([
					'640x480',
					'480x640',
					'1280x720',
					'720x1280',
					'1080x1920',
					'1920x1080',
				])
				.optional(),
			streamMode: z.enum(['auto', 'manual']).optional(),
			maxBitrate: z.number().optional(),
			quantizationParameter: z.number().optional(),
		}),
	}),
	'video.getArchive': z.strictObject({
		archive_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.deleteArchive': z.strictObject({
		archive_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.updateArchiveStreams': z.strictObject({
		archive_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.record(z.string(), z.json()).optional(),
	}),
	'video.updateArchiveLayout': z.strictObject({
		archive_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z
			.strictObject({
				type: z
					.enum([
						'bestFit',
						'custom',
						'horizontalPresentation',
						'pip',
						'verticalPresentation',
					])
					.optional(),
				stylesheet: z.string().min(1).optional(),
				screenshareType: z
					.enum([
						'bestFit',
						'custom',
						'horizontalPresentation',
						'pip',
						'verticalPresentation',
					])
					.optional(),
			})
			.optional(),
	}),
	'video.dial': z.strictObject({
		body: z.strictObject({
			sessionId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			token: z.string().min(1),
			sip: z.strictObject({
				uri: z.string().min(1),
				from: z.string().min(1).optional(),
				headers: z
					.strictObject({ headerKey: z.string().min(1).optional() })
					.optional(),
				auth: z
					.strictObject({
						username: z.string().min(1).optional(),
						password: z.string().min(1).optional(),
					})
					.optional(),
				secure: z.boolean().optional(),
				video: z.boolean().optional(),
				observeForceMute: z.boolean().optional(),
			}),
		}),
	}),
	'video.playDtmf': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ digits: z.string().min(1) }),
	}),
	'video.playConnectionDtmf': z.strictObject({
		session_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		connection_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ digits: z.string().min(1) }),
	}),
	'video.listBroadcasts': z.strictObject({
		offset: z.number().int().optional(),
		count: z.number().int().optional(),
		sessionId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'video.getBroadcast': z.strictObject({
		broadcast_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.updateBroadcastLayout': z.strictObject({
		broadcast_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z
			.strictObject({
				type: z
					.enum([
						'bestFit',
						'custom',
						'horizontalPresentation',
						'pip',
						'verticalPresentation',
					])
					.optional(),
				stylesheet: z.string().min(1).optional(),
				screenshareType: z
					.enum([
						'bestFit',
						'custom',
						'horizontalPresentation',
						'pip',
						'verticalPresentation',
					])
					.optional(),
			})
			.optional(),
	}),
	'video.updateBroadcastStreams': z.strictObject({
		broadcast_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.record(z.string(), z.json()).optional(),
	}),
	'video.startCaptions': z.strictObject({
		body: z.strictObject({
			sessionId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			token: z.string().min(1),
			languageCode: z
				.enum([
					'af-ZA',
					'ar-AE',
					'ar-SA',
					'eu-ES',
					'ca-ES',
					'zh-HK',
					'zh-CN',
					'zh-TW',
					'hr-HR',
					'cs-CZ',
					'da-DK',
					'nl-NL',
					'en-AU',
					'en-GB',
					'en-IN',
					'en-IE',
					'en-NZ',
					'en-AB',
					'en-ZA',
					'en-US',
					'en-WL',
					'fa-IR',
					'fi-FI',
					'fr-FR',
					'fr-CA',
					'gl-ES',
					'de-DE',
					'de-CH',
					'el-GR',
					'he-IL',
					'hi-IN',
					'id-ID',
					'it-IT',
					'ja-JP',
					'ko-KR',
					'lv-LV',
					'ms-MY',
					'no-NO',
					'pl-PL',
					'pt-PT',
					'pt-BR',
					'ro-RO',
					'ru-RU',
					'sr-RS',
					'sk-SK',
					'so-SO',
					'es-ES',
					'es-US',
					'sv-SE',
					'tl-PH',
					'th-TH',
					'uk-UA',
					'vi-VN',
					'zu-ZA',
				])
				.optional(),
			maxDuration: z.number().optional(),
			partialCaptions: z.boolean().optional(),
			statusCallbackUrl: z.string().min(1).optional(),
		}),
	}),
	'video.stopCaptions': z.strictObject({
		captions_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.connect': z.strictObject({
		body: z.strictObject({
			sessionId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			token: z.string().min(1),
			websocket: z.strictObject({
				uri: z.string().min(1),
				streams: z.array(z.string().min(1)).optional(),
				subscriptionMode: z.enum(['all', 'selected', 'none']).optional(),
				headers: z.record(z.string(), z.json()).optional(),
				audioRate: z.number().optional(),
				bidirectional: z.boolean().optional(),
				audioTransport: z
					.strictObject({
						transport: z.enum(['binary', 'json']).optional(),
						encoding: z.enum(['base64']).optional(),
						audio_field: z.string().min(1).optional(),
						receive_audio_field: z.string().min(1).optional(),
						static_fields: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'video.startRender': z.strictObject({
		body: z
			.strictObject({
				sessionId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				token: z.string().min(1).optional(),
				url: z.string().min(1).optional(),
				maxDuration: z.number().optional(),
				resolution: z
					.enum([
						'640x480',
						'480x640',
						'1280x720',
						'720x1280',
						'1080x1920',
						'1920x1080',
					])
					.optional(),
				properties: z.strictObject({ name: z.string().min(1) }).optional(),
			})
			.optional(),
	}),
	'video.listRenders': z.strictObject({
		offset: z.number().int().optional(),
		count: z.number().int().optional(),
	}),
	'video.getRender': z.strictObject({
		experience_composer_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'video.deleteRender': z.strictObject({
		experience_composer_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.downloadRecording': z.strictObject({ id: z.string().min(1) }),
	'video.createSession': z.strictObject({
		archiveMode: z.enum(['manual', 'always']).optional(),
		'p2p.preference': z.enum(['enabled', 'disabled']).optional(),
		location: z.string().min(1).optional(),
		e2ee: z.boolean().optional(),
	}),
	'verify.checkCode': z.strictObject({
		request_id: z.string().min(1),
		body: z.strictObject({ code: z.string().min(1) }),
	}),
	'video.downloadArchive': z.strictObject({
		archive_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sip.listDomains': z.strictObject({ owner: z.string().min(1).optional() }),
	'sip.createDomain': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			domain_type: z.enum(['app', 'trunk']).optional(),
			application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			acl: z.array(z.string().min(1)),
			digest_auth: z.boolean().optional(),
			trunk_name: z.string().min(1).optional(),
			siptrunk_region: z
				.enum([
					'na-east',
					'na-west',
					'eu-west',
					'eu-east',
					'apac-sng',
					'apac-australia',
				])
				.optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'sip.getDomain': z.strictObject({ domain_name: z.string().min(1) }),
	'sip.updateDomain': z.strictObject({
		domain_name: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			domain_type: z.enum(['app', 'trunk']).optional(),
			application_id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			acl: z.array(z.string().min(1)),
			digest_auth: z.boolean().optional(),
			trunk_name: z.string().min(1).optional(),
			siptrunk_region: z
				.enum([
					'na-east',
					'na-west',
					'eu-west',
					'eu-east',
					'apac-sng',
					'apac-australia',
				])
				.optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'sip.deleteDomain': z.strictObject({
		domain_name: z.string().min(1),
		cascade: z.boolean().optional(),
	}),
	'sip.listDomainUsers': z.strictObject({ domain_name: z.string().min(1) }),
	'sip.createDomainUser': z.strictObject({
		domain_name: z.string().min(1),
		body: z.strictObject({ key: z.string().min(1), secret: z.string().min(1) }),
	}),
	'sip.getDomainUser': z.strictObject({
		domain_name: z.string().min(1),
		user_key: z.string().min(1),
	}),
	'sip.updateDomainUser': z.strictObject({
		domain_name: z.string().min(1),
		user_key: z.string().min(1),
		body: z.strictObject({ key: z.string().min(1), secret: z.string().min(1) }),
	}),
	'sip.deleteDomainUser': z.strictObject({
		domain_name: z.string().min(1),
		user_key: z.string().min(1),
	}),
	'sip.listDomainEndpoints': z.strictObject({ domain_name: z.string().min(1) }),
	'sip.createDomainEndpoint': z.strictObject({
		domain_name: z.string().min(1),
		body: z.strictObject({
			uri: z.string().min(1),
			priority: z.number().int().optional(),
			id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'sip.getDomainEndpoint': z.strictObject({
		domain_name: z.string().min(1),
		endpoint_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sip.updateDomainEndpoint': z.strictObject({
		domain_name: z.string().min(1),
		endpoint_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			uri: z.string().min(1),
			priority: z.number().int().optional(),
			id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'sip.deleteDomainEndpoint': z.strictObject({
		domain_name: z.string().min(1),
		endpoint_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'conversations.list': z.strictObject({
		name: z.string().min(1).optional(),
		date_start: z.string().min(1).optional(),
		date_end: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		order: z.enum(['asc', 'desc', 'ASC', 'DESC']).optional(),
		cursor: z.string().min(1).optional(),
	}),
	'conversations.getCurrentUser': z.strictObject({
		conversation_id: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'subaccounts.list': z.strictObject({}),
	'insight.requestAdvancedLookup': z.strictObject({
		callback: z.string().min(1),
		number: z.string().min(1),
		country: z.string().min(1).optional(),
		cnam: z.boolean().optional(),
		ip: z.string().min(1).optional(),
	}),
};
export const vonageEndpointOutputSchemas = {
	'account.balance': z
		.looseObject({
			value: z.union([z.number(), z.string()]),
			autoReload: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'account.update': z
		.looseObject({
			'mo-callback-url': z.string().nullish(),
			'dr-callback-url': z.string().nullish(),
			'max-outbound-request': z.union([z.number(), z.string()]).nullish(),
		})
		.refine(hasPayload),
	'numbers.list': z.union([
		z.strictObject({}),
		z.looseObject({
			count: z.union([z.number(), z.string()]).optional(),
			numbers: z
				.array(
					z.looseObject({
						country: z.string(),
						msisdn: z.string(),
						features: z.array(z.string()).nullish(),
						cost: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'numbers.search': z.union([
		z.strictObject({}),
		z.looseObject({
			count: z.union([z.number(), z.string()]).optional(),
			numbers: z
				.array(
					z.looseObject({
						country: z.string(),
						msisdn: z.string(),
						features: z.array(z.string()).nullish(),
						cost: z.union([z.number(), z.string()]).nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'numbers.buy': z
		.looseObject({
			'error-code': z.union([z.number(), z.string()]),
			'error-code-label': z.string().optional(),
		})
		.refine(hasPayload),
	'numbers.cancel': z
		.looseObject({
			'error-code': z.union([z.number(), z.string()]),
			'error-code-label': z.string().optional(),
		})
		.refine(hasPayload),
	'numbers.update': z
		.looseObject({
			'error-code': z.union([z.number(), z.string()]),
			'error-code-label': z.string().optional(),
		})
		.refine(hasPayload),
	'sms.send': z
		.looseObject({
			'message-count': z.union([z.number(), z.string()]),
			messages: z.array(
				z.looseObject({
					status: z.union([z.number(), z.string()]),
					'message-id': z.string().nullish(),
					'error-text': z.string().nullish(),
					'remaining-balance': z.union([z.number(), z.string()]).nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'applications.getUsers': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					users: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					first: z.looseObject({}).nullish(),
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'applications.createUser': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			image_url: z.string().nullish(),
			properties: z
				.looseObject({
					custom_data: z.record(z.string(), z.json()).nullish(),
					ttl: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			channels: z
				.looseObject({
					pstn: z.array(z.record(z.string(), z.json())).nullish(),
					sip: z.array(z.record(z.string(), z.json())).nullish(),
					vbc: z.array(z.record(z.string(), z.json())).nullish(),
					websocket: z.array(z.record(z.string(), z.json())).nullish(),
					sms: z.array(z.record(z.string(), z.json())).nullish(),
					mms: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					viber: z.array(z.record(z.string(), z.json())).nullish(),
					messenger: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'applications.getUser': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			image_url: z.string().nullish(),
			properties: z
				.looseObject({
					custom_data: z.record(z.string(), z.json()).nullish(),
					ttl: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			channels: z
				.looseObject({
					pstn: z.array(z.record(z.string(), z.json())).nullish(),
					sip: z.array(z.record(z.string(), z.json())).nullish(),
					vbc: z.array(z.record(z.string(), z.json())).nullish(),
					websocket: z.array(z.record(z.string(), z.json())).nullish(),
					sms: z.array(z.record(z.string(), z.json())).nullish(),
					mms: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					viber: z.array(z.record(z.string(), z.json())).nullish(),
					messenger: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'applications.updateUser': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			image_url: z.string().nullish(),
			properties: z
				.looseObject({
					custom_data: z.record(z.string(), z.json()).nullish(),
					ttl: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			channels: z
				.looseObject({
					pstn: z.array(z.record(z.string(), z.json())).nullish(),
					sip: z.array(z.record(z.string(), z.json())).nullish(),
					vbc: z.array(z.record(z.string(), z.json())).nullish(),
					websocket: z.array(z.record(z.string(), z.json())).nullish(),
					sms: z.array(z.record(z.string(), z.json())).nullish(),
					mms: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					viber: z.array(z.record(z.string(), z.json())).nullish(),
					messenger: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'applications.deleteUser': z.null().nullable(),
	'voice.listCalls': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			record_index: z.union([z.string(), z.number()]).nullish(),
			count: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					calls: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					first: z.looseObject({}).nullish(),
					last: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.createCall': z
		.looseObject({
			uuid: z.string(),
			conversation_uuid: z.string().nullish(),
			status: z.string(),
			direction: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.getCall': z
		.looseObject({
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
			uuid: z.string().nullish(),
			conversation_uuid: z.string().nullish(),
			to: z
				.looseObject({
					type: z.string().nullish(),
					number: z.string().nullish(),
					name: z.string().nullish(),
					dtmf_answer: z.string().nullish(),
					uri: z.string().nullish(),
				})
				.nullish(),
			from: z
				.looseObject({
					type: z.string().nullish(),
					number: z.string().nullish(),
					name: z.string().nullish(),
					dtmf_answer: z.string().nullish(),
					uri: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			direction: z.string().nullish(),
			rate: z.string().nullish(),
			price: z.string().nullish(),
			duration: z.string().nullish(),
			start_time: z.string().nullish(),
			end_time: z.string().nullish(),
			network: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.updateCall': z.null().nullable(),
	'voice.startTalk': z
		.looseObject({ message: z.string().nullish(), uuid: z.string() })
		.refine(hasPayload),
	'voice.stopTalk': z
		.looseObject({ message: z.string().nullish(), uuid: z.string() })
		.refine(hasPayload),
	'voice.startStream': z
		.looseObject({ message: z.string().nullish(), uuid: z.string() })
		.refine(hasPayload),
	'voice.stopStream': z
		.looseObject({ message: z.string().nullish(), uuid: z.string() })
		.refine(hasPayload),
	'voice.sendDtmf': z
		.looseObject({ message: z.string().nullish(), uuid: z.string() })
		.refine(hasPayload),
	'voice.subscribeDtmf': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'voice.unsubscribeDtmf': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'conversations.getMembers': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					members: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					first: z.looseObject({}).nullish(),
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'conversations.createMember': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			conversation_id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			timestamp: z
				.looseObject({
					invited: z.string().nullish(),
					joined: z.string().nullish(),
					left: z.string().nullish(),
				})
				.nullish(),
			initiator: z
				.looseObject({
					invited: z.looseObject({}).nullish(),
					joined: z.looseObject({}).nullish(),
					left: z.looseObject({}).nullish(),
				})
				.nullish(),
			channel: z
				.looseObject({
					type: z.string().nullish(),
					to: z.record(z.string(), z.json()).nullish(),
					from: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					'content-type': z.string().nullish(),
				})
				.nullish(),
			media: z
				.looseObject({
					audio_settings: z.looseObject({}).nullish(),
					audio: z.boolean().nullish(),
				})
				.nullish(),
			_embedded: z
				.looseObject({
					user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.getMember': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			conversation_id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			timestamp: z
				.looseObject({
					invited: z.string().nullish(),
					joined: z.string().nullish(),
					left: z.string().nullish(),
				})
				.nullish(),
			initiator: z
				.looseObject({
					invited: z.looseObject({}).nullish(),
					joined: z.looseObject({}).nullish(),
					left: z.looseObject({}).nullish(),
				})
				.nullish(),
			channel: z
				.looseObject({
					type: z.string().nullish(),
					to: z.record(z.string(), z.json()).nullish(),
					from: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					'content-type': z.string().nullish(),
				})
				.nullish(),
			media: z
				.looseObject({
					audio_settings: z.looseObject({}).nullish(),
					audio: z.boolean().nullish(),
				})
				.nullish(),
			_embedded: z
				.looseObject({
					user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.updateMember': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			conversation_id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			timestamp: z
				.looseObject({
					invited: z.string().nullish(),
					joined: z.string().nullish(),
					left: z.string().nullish(),
				})
				.nullish(),
			initiator: z
				.looseObject({
					invited: z.looseObject({}).nullish(),
					joined: z.looseObject({}).nullish(),
					left: z.looseObject({}).nullish(),
				})
				.nullish(),
			channel: z
				.looseObject({
					type: z.string().nullish(),
					to: z.record(z.string(), z.json()).nullish(),
					from: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					'content-type': z.string().nullish(),
				})
				.nullish(),
			media: z
				.looseObject({
					audio_settings: z.looseObject({}).nullish(),
					audio: z.boolean().nullish(),
				})
				.nullish(),
			_embedded: z
				.looseObject({
					user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.createEvent': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			body: z.json().nullish(),
			timestamp: z.string().nullish(),
			state: z.json().nullish(),
			_embedded: z
				.looseObject({
					from_user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					from_member: z
						.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
						.nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.getEvents': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					events: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					first: z.looseObject({}).nullish(),
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'conversations.getEvent': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			body: z.json().nullish(),
			timestamp: z.string().nullish(),
			state: z.json().nullish(),
			_embedded: z
				.looseObject({
					from_user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					from_member: z
						.looseObject({ id: z.union([z.string(), z.number()]).nullish() })
						.nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.deleteEvent': z.null().nullable(),
	'media.listAndSearchMediaItems': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			page_index: z.union([z.string(), z.number()]).nullish(),
			count: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					media: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					first: z.looseObject({}).nullish(),
					last: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.newRequest': z
		.looseObject({
			request_id: z.union([z.string(), z.number()]),
			check_url: z.string().nullish(),
		})
		.refine(hasPayload),
	'verify.cancelRequest': z.null().nullable(),
	'verify.nextWorkflow': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'verify.listTemplates': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			total_pages: z.union([z.string(), z.number()]).nullish(),
			total_items: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					templates: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
					first: z.looseObject({}).nullish(),
					last: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.createTemplate': z
		.looseObject({
			template_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			is_default: z.boolean().nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					fragments: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.getTemplate': z
		.looseObject({
			template_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			is_default: z.boolean().nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					fragments: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.deleteTemplate': z.null().nullable(),
	'verify.updateTemplate': z
		.looseObject({
			template_id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			is_default: z.boolean().nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					fragments: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.listTemplateFragments': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			total_pages: z.union([z.string(), z.number()]).nullish(),
			total_items: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					template_fragments: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
					first: z.looseObject({}).nullish(),
					last: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.addTemplateFragmentToTemplate': z
		.looseObject({
			template_fragment_id: z.union([z.string(), z.number()]).nullish(),
			channel: z.string().nullish(),
			locale: z.string().nullish(),
			text: z.string().nullish(),
			date_updated: z.string().nullish(),
			date_created: z.string().nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					template: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.getTemplateFragment': z
		.looseObject({
			template_fragment_id: z.union([z.string(), z.number()]).nullish(),
			channel: z.string().nullish(),
			locale: z.string().nullish(),
			text: z.string().nullish(),
			date_updated: z.string().nullish(),
			date_created: z.string().nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					template: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.updateTemplateFragment': z
		.looseObject({
			template_fragment_id: z.union([z.string(), z.number()]).nullish(),
			channel: z.string().nullish(),
			locale: z.string().nullish(),
			text: z.string().nullish(),
			date_updated: z.string().nullish(),
			date_created: z.string().nullish(),
			_links: z
				.looseObject({
					self: z.looseObject({}).nullish(),
					template: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'verify.deleteTemplateFragment': z.null().nullable(),
	'reports.downloadReport': FileOutputSchema,
	'subaccounts.createSubAccount': z
		.looseObject({
			name: z.string().nullish(),
			use_primary_account_balance: z.boolean().nullish(),
			created_at: z.string().nullish(),
			suspended: z.boolean().nullish(),
			balance: z.union([z.string(), z.number()]).nullish(),
			credit_limit: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'subaccounts.retrieveSubaccount': z
		.looseObject({
			name: z.string().nullish(),
			use_primary_account_balance: z.boolean().nullish(),
			created_at: z.string().nullish(),
			suspended: z.boolean().nullish(),
			balance: z.union([z.string(), z.number()]).nullish(),
			credit_limit: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'subaccounts.modifySubaccount': z
		.looseObject({
			name: z.string().nullish(),
			use_primary_account_balance: z.boolean().nullish(),
			created_at: z.string().nullish(),
			suspended: z.boolean().nullish(),
			balance: z.union([z.string(), z.number()]).nullish(),
			credit_limit: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'subaccounts.retrieveSubaccountVoiceCpsLimit': z
		.looseObject({
			cps_limit: z.union([z.string(), z.number()]).nullish(),
			primary_account: z
				.looseObject({ cps_limit: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'subaccounts.modifySubaccountVoiceCpsLimit': z
		.looseObject({
			cps_limit: z.union([z.string(), z.number()]).nullish(),
			primary_account: z
				.looseObject({ cps_limit: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'subaccounts.retrieveCreditTransfers': z
		.looseObject({
			_embedded: z
				.looseObject({
					'credit-transfers': z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subaccounts.transferCredit': z
		.looseObject({
			credit_transfer_id: z.union([z.string(), z.number()]).nullish(),
			amount: z.union([z.string(), z.number()]).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			reference: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'subaccounts.retrieveBalanceTransfers': z
		.looseObject({
			_embedded: z
				.looseObject({
					balance_transfers: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subaccounts.transferBalance': z
		.looseObject({
			balance_transfer_id: z.union([z.string(), z.number()]).nullish(),
			amount: z.union([z.string(), z.number()]).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			reference: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.refine(hasPayload),
	'subaccounts.transferNumber': z
		.looseObject({
			number: z.string().nullish(),
			country: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.sendSignal': z.null().nullable(),
	'video.migrateSession': z
		.looseObject({ message: z.string().nullish() })
		.refine(hasPayload),
	'video.stopArchive': z
		.looseObject({
			createdAt: z.union([z.string(), z.number()]).nullish(),
			duration: z.union([z.string(), z.number()]).nullish(),
			hasAudio: z.boolean().nullish(),
			hasVideo: z.boolean().nullish(),
			hasTranscription: z.boolean().nullish(),
			transcription: z
				.looseObject({
					status: z.string().nullish(),
					url: z.string().nullish(),
					reason: z.string().nullish(),
					primaryLanguageCode: z.string().nullish(),
					hasSummary: z.boolean().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			multiArchiveTag: z.string().nullish(),
			name: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			reason: z.string().nullish(),
			resolution: z.string().nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			size: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			streamMode: z.string().nullish(),
			streams: z.array(z.looseObject({})).nullish(),
			url: z.string().nullish(),
			maxBitrate: z.union([z.string(), z.number()]).nullish(),
			quantizationParameter: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.startBroadcast': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			multiBroadcastTag: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			updatedAt: z.union([z.string(), z.number()]).nullish(),
			maxDuration: z.union([z.string(), z.number()]).nullish(),
			maxBitrate: z.union([z.string(), z.number()]).nullish(),
			broadcastUrls: z
				.looseObject({
					hls: z.string().nullish(),
					rtmp: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			settings: z.looseObject({ hls: z.looseObject({}).nullish() }).nullish(),
			resolution: z.string().nullish(),
			hasAudio: z.boolean().nullish(),
			hasVideo: z.boolean().nullish(),
			streamMode: z.string().nullish(),
			status: z.string().nullish(),
			streams: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'video.stopBroadcast': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			multiBroadcastTag: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			updatedAt: z.union([z.string(), z.number()]).nullish(),
			maxDuration: z.union([z.string(), z.number()]).nullish(),
			maxBitrate: z.union([z.string(), z.number()]).nullish(),
			broadcastUrls: z
				.looseObject({
					hls: z.string().nullish(),
					rtmp: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			settings: z.looseObject({ hls: z.looseObject({}).nullish() }).nullish(),
			resolution: z.string().nullish(),
			hasAudio: z.boolean().nullish(),
			hasVideo: z.boolean().nullish(),
			streamMode: z.string().nullish(),
			status: z.string().nullish(),
			streams: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'media.download': FileOutputSchema,
	'applications.list': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			total_items: z.union([z.string(), z.number()]).nullish(),
			total_pages: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					applications: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'applications.create': z
		.looseObject({
			keys: z.looseObject({ public_key: z.string().nullish() }).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			capabilities: z
				.looseObject({
					voice: z.looseObject({}).nullish(),
					messages: z.looseObject({}).nullish(),
					rtc: z.looseObject({}).nullish(),
					vbc: z.record(z.string(), z.json()).nullish(),
					network_apis: z.looseObject({}).nullish(),
					meetings: z.looseObject({}).nullish(),
					verify: z.looseObject({}).nullish(),
					video: z.looseObject({}).nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ improve_ai: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'applications.get': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			capabilities: z
				.looseObject({
					voice: z.looseObject({}).nullish(),
					messages: z.looseObject({}).nullish(),
					rtc: z.looseObject({}).nullish(),
					vbc: z.record(z.string(), z.json()).nullish(),
					network_apis: z.looseObject({}).nullish(),
					meetings: z.looseObject({}).nullish(),
					verify: z.looseObject({}).nullish(),
					video: z.looseObject({}).nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ improve_ai: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'applications.update': z
		.looseObject({
			keys: z.looseObject({ public_key: z.string().nullish() }).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			capabilities: z
				.looseObject({
					voice: z.looseObject({}).nullish(),
					messages: z.looseObject({}).nullish(),
					rtc: z.looseObject({}).nullish(),
					vbc: z.record(z.string(), z.json()).nullish(),
					network_apis: z.looseObject({}).nullish(),
					meetings: z.looseObject({}).nullish(),
					verify: z.looseObject({}).nullish(),
					video: z.looseObject({}).nullish(),
				})
				.nullish(),
			privacy: z.looseObject({ improve_ai: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'applications.delete': z.null().nullable(),
	'messages.send': z
		.looseObject({
			message_uuid: z.string().nullish(),
			workflow_id: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.update': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'conversations.pushNcco': z
		.looseObject({ message: z.string().nullish(), uuid: z.string() })
		.refine(hasPayload),
	'conversations.record': z.null().nullable(),
	'conversations.startTalk': z
		.looseObject({ message: z.string().nullish(), uuid: z.string().nullish() })
		.refine(hasPayload),
	'conversations.stopTalk': z
		.looseObject({ message: z.string().nullish(), uuid: z.string().nullish() })
		.refine(hasPayload),
	'conversations.startStream': z
		.looseObject({ message: z.string().nullish(), uuid: z.string().nullish() })
		.refine(hasPayload),
	'conversations.stopStream': z
		.looseObject({ message: z.string().nullish(), uuid: z.string().nullish() })
		.refine(hasPayload),
	'conversations.create': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			image_url: z.string().nullish(),
			state: z.string().nullish(),
			sequence_number: z.union([z.string(), z.number()]).nullish(),
			timestamp: z
				.looseObject({
					created: z.string().nullish(),
					updated: z.string().nullish(),
					destroyed: z.string().nullish(),
				})
				.nullish(),
			properties: z
				.looseObject({
					ttl: z.union([z.string(), z.number()]).nullish(),
					custom_sort_key: z.string().nullish(),
					custom_data: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			media_state: z
				.looseObject({
					earmuff: z.boolean().nullish(),
					mute: z.boolean().nullish(),
					play_stream: z.boolean().nullish(),
					recording: z.boolean().nullish(),
					transcribing: z.boolean().nullish(),
					tts: z.boolean().nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			image_url: z.string().nullish(),
			state: z.string().nullish(),
			sequence_number: z.union([z.string(), z.number()]).nullish(),
			timestamp: z
				.looseObject({
					created: z.string().nullish(),
					updated: z.string().nullish(),
					destroyed: z.string().nullish(),
				})
				.nullish(),
			properties: z
				.looseObject({
					ttl: z.union([z.string(), z.number()]).nullish(),
					custom_sort_key: z.string().nullish(),
					custom_data: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			media_state: z
				.looseObject({
					earmuff: z.boolean().nullish(),
					mute: z.boolean().nullish(),
					play_stream: z.boolean().nullish(),
					recording: z.boolean().nullish(),
					transcribing: z.boolean().nullish(),
					tts: z.boolean().nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.replace': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			display_name: z.string().nullish(),
			image_url: z.string().nullish(),
			state: z.string().nullish(),
			sequence_number: z.union([z.string(), z.number()]).nullish(),
			timestamp: z
				.looseObject({
					created: z.string().nullish(),
					updated: z.string().nullish(),
					destroyed: z.string().nullish(),
				})
				.nullish(),
			properties: z
				.looseObject({
					ttl: z.union([z.string(), z.number()]).nullish(),
					custom_sort_key: z.string().nullish(),
					custom_data: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			media_state: z
				.looseObject({
					earmuff: z.boolean().nullish(),
					mute: z.boolean().nullish(),
					play_stream: z.boolean().nullish(),
					recording: z.boolean().nullish(),
					transcribing: z.boolean().nullish(),
					tts: z.boolean().nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'conversations.delete': z.null().nullable(),
	'conversations.getUsers': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					conversations: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					first: z.looseObject({}).nullish(),
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'media.retrieve': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			owner_type: z.string().nullish(),
			owner_id: z.union([z.string(), z.number()]).nullish(),
			account_id: z.union([z.string(), z.number()]).nullish(),
			application_id: z.union([z.string(), z.number()]).nullish(),
			auth_mode: z.string().nullish(),
			public: z.boolean().nullish(),
			mime_type: z.string().nullish(),
			media_size: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			original_file_name: z.string().nullish(),
			source_url: z.string().nullish(),
			metadata_primary: z.string().nullish(),
			metadata_secondary: z.string().nullish(),
			requires_pin_code: z.string().nullish(),
			etag: z.string().nullish(),
			max_downloads_allowed: z.union([z.string(), z.number()]).nullish(),
			times_downloaded: z.union([z.string(), z.number()]).nullish(),
			time_created: z.string().nullish(),
			time_last_updated: z.string().nullish(),
			end_of_life: z.string().nullish(),
			last_downloaded: z.string().nullish(),
			malware_scan_enabled: z.boolean().nullish(),
			malware_scan_status: z.string().nullish(),
		})
		.refine(hasPayload),
	'media.update': z.null().nullable(),
	'media.delete': z.null().nullable(),
	'voice.createNumberAssociation': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			lvn: z.string().nullish(),
			provider_name: z.string().nullish(),
			credential_name: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.deleteNumberAssociation': z.null().nullable(),
	'voice.listProviders': z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				logo: z.looseObject({}).nullish(),
			}),
		)
		.refine(hasPayload),
	'insight.getBasic': z
		.looseObject({
			status: z.union([z.string(), z.number()]).nullish(),
			status_message: z.string().nullish(),
			request_id: z.union([z.string(), z.number()]).nullish(),
			international_format_number: z.string().nullish(),
			national_format_number: z.string().nullish(),
			country_code: z.string().nullish(),
			country_code_iso3: z.string().nullish(),
			country_name: z.string().nullish(),
			country_prefix: z.string().nullish(),
		})
		.refine(hasPayload),
	'insight.getStandard': z.record(z.string(), z.json()).refine(hasPayload),
	'insight.getAdvanced': z.record(z.string(), z.json()).refine(hasPayload),
	'reports.createSyncReport': z.record(z.string(), z.json()).refine(hasPayload),
	'reports.createJob': z.record(z.string(), z.json()).refine(hasPayload),
	'reports.getJob': z.record(z.string(), z.json()).refine(hasPayload),
	'reports.abortJob': z.record(z.string(), z.json()).refine(hasPayload),
	'video.sendConnectionSignal': z.null().nullable(),
	'video.disconnect': z.null().nullable(),
	'video.getStream': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			videoType: z.string().nullish(),
			name: z.string().nullish(),
			layoutClassList: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'video.listStreams': z
		.looseObject({
			count: z.union([z.string(), z.number()]).nullish(),
			items: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'video.updateStreams': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.muteStream': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.muteParticipants': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			name: z.string().nullish(),
			environment: z.string().nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.listConnections': z
		.looseObject({
			count: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			items: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'video.listArchives': z
		.looseObject({
			count: z.union([z.string(), z.number()]).nullish(),
			items: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'video.startArchive': z
		.looseObject({
			createdAt: z.union([z.string(), z.number()]).nullish(),
			duration: z.union([z.string(), z.number()]).nullish(),
			hasAudio: z.boolean().nullish(),
			hasVideo: z.boolean().nullish(),
			hasTranscription: z.boolean().nullish(),
			transcription: z
				.looseObject({
					status: z.string().nullish(),
					url: z.string().nullish(),
					reason: z.string().nullish(),
					primaryLanguageCode: z.string().nullish(),
					hasSummary: z.boolean().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			multiArchiveTag: z.string().nullish(),
			name: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			reason: z.string().nullish(),
			resolution: z.string().nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			size: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			streamMode: z.string().nullish(),
			streams: z.array(z.looseObject({})).nullish(),
			url: z.string().nullish(),
			maxBitrate: z.union([z.string(), z.number()]).nullish(),
			quantizationParameter: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.getArchive': z
		.looseObject({
			createdAt: z.union([z.string(), z.number()]).nullish(),
			duration: z.union([z.string(), z.number()]).nullish(),
			hasAudio: z.boolean().nullish(),
			hasVideo: z.boolean().nullish(),
			hasTranscription: z.boolean().nullish(),
			transcription: z
				.looseObject({
					status: z.string().nullish(),
					url: z.string().nullish(),
					reason: z.string().nullish(),
					primaryLanguageCode: z.string().nullish(),
					hasSummary: z.boolean().nullish(),
				})
				.nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			multiArchiveTag: z.string().nullish(),
			name: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			reason: z.string().nullish(),
			resolution: z.string().nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			size: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
			streamMode: z.string().nullish(),
			streams: z.array(z.looseObject({})).nullish(),
			url: z.string().nullish(),
			maxBitrate: z.union([z.string(), z.number()]).nullish(),
			quantizationParameter: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.deleteArchive': z.null().nullable(),
	'video.updateArchiveStreams': z.null().nullable(),
	'video.updateArchiveLayout': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.dial': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			connectionId: z.union([z.string(), z.number()]).nullish(),
			streamId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.playDtmf': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.playConnectionDtmf': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.listBroadcasts': z
		.looseObject({
			count: z.union([z.string(), z.number()]).nullish(),
			items: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'video.getBroadcast': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			multiBroadcastTag: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			updatedAt: z.union([z.string(), z.number()]).nullish(),
			maxDuration: z.union([z.string(), z.number()]).nullish(),
			maxBitrate: z.union([z.string(), z.number()]).nullish(),
			broadcastUrls: z
				.looseObject({
					hls: z.string().nullish(),
					rtmp: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			settings: z.looseObject({ hls: z.looseObject({}).nullish() }).nullish(),
			resolution: z.string().nullish(),
			hasAudio: z.boolean().nullish(),
			hasVideo: z.boolean().nullish(),
			streamMode: z.string().nullish(),
			status: z.string().nullish(),
			streams: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'video.updateBroadcastLayout': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.updateBroadcastStreams': z.null().nullable(),
	'video.startCaptions': z
		.looseObject({ captionsId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'video.stopCaptions': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'video.connect': z
		.looseObject({
			id: z.string(),
			connectionId: z.string().nullish(),
			captionsId: z.string().nullish(),
		})
		.refine(hasPayload),
	'video.startRender': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			callbackUrl: z.string().nullish(),
			updatedAt: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			resolution: z.string().nullish(),
			status: z.string().nullish(),
			streamId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.listRenders': z
		.looseObject({
			count: z.union([z.string(), z.number()]).nullish(),
			items: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'video.getRender': z
		.looseObject({
			reason: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			sessionId: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			callbackUrl: z.string().nullish(),
			updatedAt: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			resolution: z.string().nullish(),
			status: z.string().nullish(),
			streamId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'video.deleteRender': z.null().nullable(),
	'voice.downloadRecording': FileOutputSchema,
	'video.createSession': z
		.array(z.looseObject({ session_id: z.string() }))
		.refine(hasPayload),
	'verify.checkCode': z
		.looseObject({ status: z.string(), request_id: z.string().nullish() })
		.refine(hasPayload),
	'video.downloadArchive': FileOutputSchema,
	'sip.listDomains': z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				domain_type: z.string().nullish(),
				application_id: z.union([z.string(), z.number()]).nullish(),
				acl: z.array(z.string()).nullish(),
				owner: z.string().nullish(),
				digest_auth: z.boolean().nullish(),
				trunk_name: z.string().nullish(),
				siptrunk_region: z.string().nullish(),
				description: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'sip.createDomain': z
		.looseObject({
			name: z.string().nullish(),
			domain_type: z.string().nullish(),
			application_id: z.union([z.string(), z.number()]).nullish(),
			acl: z.array(z.string()).nullish(),
			owner: z.string().nullish(),
			digest_auth: z.boolean().nullish(),
			trunk_name: z.string().nullish(),
			siptrunk_region: z.string().nullish(),
			description: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.getDomain': z
		.looseObject({
			name: z.string().nullish(),
			domain_type: z.string().nullish(),
			application_id: z.union([z.string(), z.number()]).nullish(),
			acl: z.array(z.string()).nullish(),
			owner: z.string().nullish(),
			digest_auth: z.boolean().nullish(),
			trunk_name: z.string().nullish(),
			siptrunk_region: z.string().nullish(),
			description: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.updateDomain': z
		.looseObject({
			name: z.string().nullish(),
			domain_type: z.string().nullish(),
			application_id: z.union([z.string(), z.number()]).nullish(),
			acl: z.array(z.string()).nullish(),
			owner: z.string().nullish(),
			digest_auth: z.boolean().nullish(),
			trunk_name: z.string().nullish(),
			siptrunk_region: z.string().nullish(),
			description: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.deleteDomain': z
		.looseObject({
			name: z.string().nullish(),
			domain_type: z.string().nullish(),
			application_id: z.union([z.string(), z.number()]).nullish(),
			acl: z.array(z.string()).nullish(),
			owner: z.string().nullish(),
			digest_auth: z.boolean().nullish(),
			trunk_name: z.string().nullish(),
			siptrunk_region: z.string().nullish(),
			description: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.listDomainUsers': z
		.array(
			z.looseObject({
				key: z.string().nullish(),
				domain: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'sip.createDomainUser': z
		.looseObject({ key: z.string().nullish(), domain: z.string().nullish() })
		.refine(hasPayload),
	'sip.getDomainUser': z
		.looseObject({ key: z.string().nullish(), domain: z.string().nullish() })
		.refine(hasPayload),
	'sip.updateDomainUser': z
		.looseObject({ key: z.string().nullish(), domain: z.string().nullish() })
		.refine(hasPayload),
	'sip.deleteDomainUser': z
		.looseObject({ key: z.string().nullish(), domain: z.string().nullish() })
		.refine(hasPayload),
	'sip.listDomainEndpoints': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				priority: z.union([z.string(), z.number()]).nullish(),
				uri: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'sip.createDomainEndpoint': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			priority: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.getDomainEndpoint': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			priority: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.updateDomainEndpoint': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			priority: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
		})
		.refine(hasPayload),
	'sip.deleteDomainEndpoint': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			priority: z.union([z.string(), z.number()]).nullish(),
			uri: z.string().nullish(),
		})
		.refine(hasPayload),
	'conversations.list': z
		.looseObject({
			page_size: z.union([z.string(), z.number()]).nullish(),
			_embedded: z
				.looseObject({
					conversations: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			_links: z
				.looseObject({
					first: z.looseObject({}).nullish(),
					self: z.looseObject({}).nullish(),
					next: z.looseObject({}).nullish(),
					prev: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'conversations.getCurrentUser': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			conversation_id: z.union([z.string(), z.number()]).nullish(),
			state: z.string().nullish(),
			timestamp: z
				.looseObject({
					invited: z.string().nullish(),
					joined: z.string().nullish(),
					left: z.string().nullish(),
				})
				.nullish(),
			initiator: z
				.looseObject({
					invited: z.looseObject({}).nullish(),
					joined: z.looseObject({}).nullish(),
					left: z.looseObject({}).nullish(),
				})
				.nullish(),
			channel: z
				.looseObject({
					type: z.string().nullish(),
					to: z.record(z.string(), z.json()).nullish(),
					from: z.record(z.string(), z.json()).nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					'content-type': z.string().nullish(),
				})
				.nullish(),
			media: z
				.looseObject({
					audio_settings: z.looseObject({}).nullish(),
					audio: z.boolean().nullish(),
				})
				.nullish(),
			_embedded: z
				.looseObject({
					user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			_links: z.looseObject({ self: z.looseObject({}).nullish() }).nullish(),
		})
		.refine(hasPayload),
	'subaccounts.list': z
		.looseObject({
			_embedded: z
				.looseObject({
					primary_account: z
						.looseObject({
							name: z.string().nullish(),
							created_at: z.string().nullish(),
						})
						.nullish(),
					subaccounts: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'insight.requestAdvancedLookup': z
		.record(z.string(), z.json())
		.refine(hasPayload),
};
