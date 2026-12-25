import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|^\s|\s$|[\\/%?#\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Ids of Tavus. */
const ref = z
	.string()
	.regex(
		/^[A-Za-z0-9][A-Za-z0-9_-]{1,63}$/,
		'Give the id as the list operations show it',
	);
/** Files that Tavus fetches itself. */
const link = z.url({ protocol: /^https$/ });
/** Languages, such as en, pt-br or es. */
const tongue = z
	.string()
	.regex(
		/^[A-Za-z]{2,3}(-[A-Za-z0-9]{1,8})*$/,
		'Give a language code, such as en or pt-br',
	);

const voiceReply = z.looseObject({
	voice_id: text.nullish(),
	voice_name: text.nullish(),
	description: text.nullish(),
	voice_type: text.nullish(),
	status: text.nullish(),
	error_message: text.nullish(),
	tags: z.array(text).nullish(),
	created_at: text.nullish(),
});
const memoryStoreSummaryReply = z.looseObject({
	memory_store_id: text.nullish(),
	pal_id: text.nullish(),
	participant_tag: text.nullish(),
});
const pinnedMemoryReply = z.looseObject({
	memory_id: text.nullish(),
	memory: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const learnedMemoryReply = z.looseObject({
	profile: map.nullish(),
	timeline: map.nullish(),
});
const canvasInteractionRecordReply = z.looseObject({
	conversation_id: text.nullish(),
	interaction_id: text.nullish(),
	tool_call_id: text.nullish(),
	component: text.nullish(),
	component_version: text.nullish(),
	type: text.nullish(),
	value: map.nullish(),
	metadata: map.nullish(),
	created_at: text.nullish(),
});
const deploymentReply = z.looseObject({
	deployment_id: text.nullish(),
	pal_id: text.nullish(),
	channel: text.nullish(),
	status: text.nullish(),
	name: text.nullish(),
	has_password: flag.nullish(),
	customization: map.nullish(),
	replica_thumbnail_video_url: text.nullish(),
	thumbnail_video_url: text.nullish(),
	thumbnail_image_url: text.nullish(),
	limits: map.nullish(),
	allowed_origins: z.array(text).nullish(),
	usage_total: count.nullish(),
	usage_today: count.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const conferencingLayerReply = z.looseObject({
	username: text.nullish(),
	allowlist: z.array(text).nullish(),
});
const conferencingUsernameCheckReply = z.looseObject({
	available: flag.nullish(),
	reason: text.nullish(),
});
const connectorReply = z.looseObject({
	connector_id: text.nullish(),
	owner_id: count.nullish(),
	team_id: count.nullish(),
	name: text.nullish(),
	source: text.nullish(),
	server_url: text.nullish(),
	auth_config: map.nullish(),
	selected_tool_names: z.array(text).nullish(),
	oauth_status: text.nullish(),
	oauth_scopes: z.array(text).nullish(),
	access_token_expires_at: text.nullish(),
	last_indexed_at: text.nullish(),
	last_index_error: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const toolAuthReply = z.looseObject({
	type: text.nullish(),
	token: text.nullish(),
	username: text.nullish(),
	password: text.nullish(),
	name: text.nullish(),
	value: text.nullish(),
	location: text.nullish(),
	secret: text.nullish(),
	token_url: text.nullish(),
	client_id: text.nullish(),
	client_secret: text.nullish(),
	scope: text.nullish(),
});
const toolApiDeliveryReply = z.looseObject({
	url: text.nullish(),
	method: text.nullish(),
	timeout: count.nullish(),
	headers: z.record(z.string(), id).nullish(),
	auth: toolAuthReply.nullish(),
	body_template: map.nullish(),
	query_params: z.record(z.string(), id).nullish(),
	content_type: text.nullish(),
});
const toolConnectorsDeliveryReply = z.looseObject({
	connector_ids: z.array(text).nullish(),
	task: text.nullish(),
});
const toolDeliveryReply = z.looseObject({
	app_message: flag.nullish(),
	api: toolApiDeliveryReply.nullish(),
	connectors: toolConnectorsDeliveryReply.nullish(),
});
const toolReply = z.looseObject({
	tool_id: text.nullish(),
	owner_id: count.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	parameters: map.nullish(),
	delivery: toolDeliveryReply.nullish(),
	is_system_tool: flag.nullish(),
	trigger_type: text.nullish(),
	origin: text.nullish(),
	on_call: text.nullish(),
	on_resolve: text.nullish(),
	static_filler: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
const skillAttachmentReply = z.looseObject({
	skill_id: text.nullish(),
	config: map.nullish(),
	attached_at: text.nullish(),
	updated_at: text.nullish(),
});

export const tavusEndpointInputSchemas = {
	'videos.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
	}),
	'videos.create': z
		.strictObject({
			face_id: ref.describe('Face that speaks, from faces.list'),
			script: z
				.string()
				.min(1)
				.optional()
				.describe('What it says. Give this or audio_url'),
			audio_url: link
				.optional()
				.describe('Recording to speak instead, as .wav or .mp3'),
			video_name: z.string().min(1).optional().describe('Name'),
			background_url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Website to show behind it'),
			background_source_url: link
				.optional()
				.describe('Video to show behind it. Not with background_url'),
			watermark_image_url: link
				.optional()
				.describe('PNG or JPEG to lay over it'),
			fast: z
				.boolean()
				.optional()
				.describe(
					'true is faster, without background, thumbnails and streaming',
				),
			transparent_background: z
				.boolean()
				.optional()
				.describe('true makes a .webm without background. Only with fast'),
			properties: z
				.strictObject({
					background_scroll: z
						.boolean()
						.optional()
						.describe('false stays at the top of the website'),
					background_scroll_type: z
						.enum(['human', 'smooth'])
						.optional()
						.describe('How it scrolls'),
					background_scroll_depth: z
						.enum(['middle', 'bottom'])
						.optional()
						.describe('How far it scrolls'),
					background_scroll_return: z
						.enum(['return', 'halt'])
						.optional()
						.describe('What it does at the end'),
					start_with_wave: z
						.boolean()
						.optional()
						.describe(
							'true starts with a wave of the hand. Only for some stock faces',
						),
				})
				.optional()
				.describe('How the website behind it scrolls'),
		})
		.refine(
			(value) =>
				(value.script === undefined) !== (value.audio_url === undefined),
			'Give a script or an audio_url',
		)
		.refine(
			(value) => !(value.background_url && value.background_source_url),
			'Give background_url or background_source_url, not both',
		)
		.refine(
			(value) => !value.transparent_background || value.fast,
			'transparent_background needs fast',
		),
	'videos.get': z.strictObject({
		video_id: segment.describe('Video, from videos.list'),
		verbose: z
			.boolean()
			.optional()
			.describe('true adds the still and moving thumbnails'),
	}),
	'videos.delete': z.strictObject({
		video_id: segment.describe('Video, from videos.list'),
	}),
	'videos.erase': z.strictObject({
		video_id: segment.describe('Video, from videos.list'),
	}),
	'videos.rename': z.strictObject({
		video_id: segment.describe('Video, from videos.list'),
		video_name: z.string().min(1).describe('New name'),
	}),
	'faces.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, Tavus decides'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		verbose: z
			.boolean()
			.optional()
			.describe('true adds the kind of face, and if your plan has it'),
		face_type: z
			.enum(['user', 'system'])
			.optional()
			.describe('user: your own faces, system: those of Tavus'),
		face_ids: z.array(ref).min(1).optional().describe('Only these faces'),
		model_name: z
			.enum(['phoenix-4.5', 'phoenix-4', 'phoenix-3'])
			.optional()
			.describe('Only faces of this model'),
		only_available: z
			.boolean()
			.optional()
			.describe('false also gives faces your plan does not have'),
	}),
	'faces.create': z
		.strictObject({
			face_name: z.string().min(1).describe('Name'),
			train_video_url: link
				.optional()
				.describe(
					'Video of the person to learn from. Give this or train_image_url',
				),
			train_image_url: link
				.optional()
				.describe(
					'Picture of the person to learn from. Give default_voice_id too',
				),
			default_voice_id: ref
				.optional()
				.describe(
					'Voice, from voices.list. Only with a picture: a video brings the voice of the person in it',
				),
			auto_fix_training_image: z
				.boolean()
				.optional()
				.describe('true lets an AI repair a picture that does not fit'),
			model_name: z
				.enum(['phoenix-4.5', 'phoenix-4', 'phoenix-3'])
				.optional()
				.describe('Model. Left out, phoenix-4.5'),
			properties: z
				.strictObject({
					background_green_screen: z
						.boolean()
						.optional()
						.describe('true has a green background'),
				})
				.optional(),
		})
		.refine(
			(value) =>
				(value.train_video_url === undefined) !==
				(value.train_image_url === undefined),
			'Give train_video_url or train_image_url',
		)
		.refine(
			(value) => !value.train_image_url || value.default_voice_id,
			'A picture needs default_voice_id',
		)
		.refine(
			(value) => !value.train_video_url || !value.default_voice_id,
			'A video brings the voice of the person in it. Leave out default_voice_id',
		),
	'faces.validateImage': z.strictObject({
		image: FileInputSchema.describe(
			'JPEG, PNG, WebP or HEIC picture, up to 20 MB',
		),
		model: z
			.enum(['phoenix-4.5', 'phoenix-4'])
			.optional()
			.describe('Model you will give to faces.create'),
	}),
	'faces.get': z.strictObject({
		face_id: segment.describe('Face, from faces.list'),
		verbose: z
			.boolean()
			.optional()
			.describe('true adds the kind of face, and if your plan has it'),
	}),
	'faces.update': z
		.strictObject({
			face_id: segment.describe('Face, from faces.list'),
			face_name: z.string().min(1).optional().describe('New name'),
			default_voice_id: ref
				.optional()
				.describe('Voice it speaks with, from voices.list'),
		})
		.refine(
			({ face_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'faces.delete': z.strictObject({
		face_id: segment.describe('Face, from faces.list'),
	}),
	'faces.erase': z.strictObject({
		face_id: segment.describe('Face, from faces.list'),
	}),
	'voices.list': z.strictObject({
		source: z
			.enum(['user', 'system', 'all'])
			.describe('user: your own voices, system: those of Tavus'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page. The first one is 1'),
		sort: z.enum(['asc', 'desc']).optional().describe('Order'),
	}),
	'voices.create': z.strictObject({
		voice_name: z.string().min(1).max(255).describe('Name'),
		training_audio_url: link.describe(
			'Recording of the person: mp3, wav, m4a, flac, ogg, webm, mp4 or mov',
		),
		description: z
			.string()
			.max(1000)
			.optional()
			.describe('What it sounds like'),
		tags: z
			.array(z.string().min(1).max(64))
			.min(1)
			.max(50)
			.optional()
			.describe('Tags to find it by'),
	}),
	'voices.get': z.strictObject({
		voice_id: segment.describe('Voice, from voices.list'),
	}),
	'voices.update': z
		.strictObject({
			voice_id: segment.describe('Voice, from voices.list'),
			voice_name: z.string().min(1).max(255).optional().describe('New name'),
			description: z
				.string()
				.max(1000)
				.nullable()
				.optional()
				.describe('New description. null empties it'),
			tags: z
				.array(z.string().min(1).max(64))
				.min(0)
				.max(50)
				.optional()
				.describe('Tags. They replace the old ones'),
		})
		.refine(
			({ voice_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'voices.delete': z.strictObject({
		voice_id: segment.describe('Voice, from voices.list'),
	}),
	'memories.list': z.strictObject({
		pal_id: ref.optional().describe('Only those of this PAL, from pals.list'),
		participant_tag: z
			.string()
			.min(1)
			.optional()
			.describe('Only memories about this person, by your own id'),
	}),
	'memories.create': z.strictObject({
		pal_id: ref.describe('AI person, from pals.list'),
		participant_tag: z
			.string()
			.min(1)
			.describe(
				'Your own id of the person, as in participant_tags of conversations.create',
			),
		pinned_memories: z
			.array(z.string().min(1).max(500))
			.min(1)
			.max(30)
			.optional()
			.describe('What the PAL should know about them, up to 30 facts'),
	}),
	'memories.get': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
	}),
	'memories.delete': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
	}),
	'memories.listFacts': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
	}),
	'memories.addFact': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
		memory: z
			.string()
			.min(1)
			.max(500)
			.describe('What the PAL should always know about the person'),
	}),
	'memories.updateFact': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
		memory_id: segment.describe('Fact, from memories.listFacts'),
		memory: z.string().min(1).max(500).describe('New text of the fact'),
	}),
	'memories.deleteFact': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
		memory_id: segment.describe('Fact, from memories.listFacts'),
	}),
	'memories.getLearned': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
		type: z
			.enum(['profile', 'timeline'])
			.optional()
			.describe(
				'profile: what it knows about the person, timeline: what was talked about when',
			),
	}),
	'memories.deleteProfile': z.strictObject({
		memory_store_id: segment.describe('Memory, from memories.list'),
		path: z
			.string()
			.regex(/^[^,]+(,[^,]+){0,2}$/, 'Give up to three names with commas')
			.describe(
				'What to forget: up to three names with commas, as memories.getLearned nests them',
			),
	}),
	'memories.deleteTimeline': z
		.strictObject({
			memory_store_id: segment.describe('Memory, from memories.list'),
			timestamp: z
				.string()
				.min(1)
				.optional()
				.describe('Time of one conversation, as memories.getLearned gives it'),
			date: z.iso.date().optional().describe('One day'),
			week: z
				.string()
				.min(1)
				.optional()
				.describe('One week, as memories.getLearned gives it'),
			month: z
				.string()
				.regex(/^\d{4}-(0[1-9]|1[0-2])$/)
				.optional()
				.describe('One month'),
		})
		.refine(
			({ timestamp, date, week, month }) =>
				[timestamp, date, week, month].filter((value) => value !== undefined)
					.length === 1,
			'Give one of timestamp, date, week and month',
		),
	'conversations.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page. The first one is 1'),
		status: z
			.enum(['active', 'ended'])
			.optional()
			.describe('Only conversations in this state'),
	}),
	'conversations.create': z
		.strictObject({
			pal_id: ref.optional().describe('AI person, from pals.list'),
			face_id: ref
				.optional()
				.describe('Face, from faces.list. Left out, the one of the PAL'),
			conversation_name: z.string().min(1).optional().describe('Name'),
			conversational_context: z
				.string()
				.min(1)
				.optional()
				.describe('What it should know in this conversation'),
			custom_greeting: z
				.string()
				.min(1)
				.optional()
				.describe('What it says first, word by word'),
			dynamic_greeting: z
				.boolean()
				.optional()
				.describe('true makes up a greeting'),
			participant_tags: z
				.array(z.string().min(1))
				.min(1)
				.max(1)
				.optional()
				.describe(
					'Your own id of the person, so the PAL remembers them the next time. One at most',
				),
			document_ids: z
				.array(ref)
				.min(1)
				.optional()
				.describe('More documents it knows, from documents.list'),
			document_tags: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('It also knows documents with these tags'),
			document_retrieval_strategy: z
				.enum(['balanced', 'speed', 'quality'])
				.optional()
				.describe('How it looks things up'),
			objectives_id: ref
				.optional()
				.describe('Goals for this conversation, from objectives.list'),
			policy: z
				.enum(['eu'])
				.optional()
				.describe(
					'eu keeps to the rules of the EU for people there: it says that it is an AI and does not read feelings, unless the PAL is set another way',
				),
			audio_only: z
				.boolean()
				.optional()
				.describe('true has a voice and no picture'),
			require_auth: z
				.boolean()
				.optional()
				.describe(
					'true only lets people in with the meeting_token of the reply. Left out, anybody with the link can join',
				),
			test_mode: z
				.boolean()
				.optional()
				.describe(
					'true only tries it out: the conversation is made as ended, no PAL joins and it costs nothing',
				),
			max_participants: z
				.number()
				.int()
				.min(2)
				.optional()
				.describe('People at most, with the PAL as one'),
			properties: z
				.strictObject({
					max_call_duration: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Longest time in seconds. Left out, one hour. Your plan can allow less',
						),
					participant_left_timeout: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe(
							'Seconds until it ends after the last person has left. Left out, 0: at once',
						),
					participant_absent_timeout: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Seconds until it ends if nobody comes. Left out, 5 minutes',
						),
					languages: z
						.array(tongue)
						.min(1)
						.max(43)
						.optional()
						.describe('Languages of this conversation'),
					enable_closed_captions: z
						.boolean()
						.optional()
						.describe('true can show subtitles'),
					apply_greenscreen: z
						.boolean()
						.optional()
						.describe(
							'true has a green background. Not with phoenix-4.5 faces',
						),
				})
				.optional()
				.describe('Limits and looks'),
		})
		.refine(
			(value) => value.pal_id || value.face_id,
			'Give a pal_id or a face_id',
		),
	'conversations.joinMeeting': z.strictObject({
		pal_id: ref.describe('AI person, from pals.list'),
		face_id: ref
			.optional()
			.describe('Face, from faces.list. Left out, the one of the PAL'),
		conversation_name: z.string().min(1).optional().describe('Name'),
		conversational_context: z
			.string()
			.min(1)
			.optional()
			.describe('What it should know in this conversation'),
		custom_greeting: z
			.string()
			.min(1)
			.optional()
			.describe('What it says first, word by word'),
		dynamic_greeting: z
			.boolean()
			.optional()
			.describe('true makes up a greeting'),
		participant_tags: z
			.array(z.string().min(1))
			.min(1)
			.max(1)
			.optional()
			.describe(
				'Your own id of the person, so the PAL remembers them the next time. One at most',
			),
		document_ids: z
			.array(ref)
			.min(1)
			.optional()
			.describe('More documents it knows, from documents.list'),
		document_tags: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('It also knows documents with these tags'),
		document_retrieval_strategy: z
			.enum(['balanced', 'speed', 'quality'])
			.optional()
			.describe('How it looks things up'),
		objectives_id: ref
			.optional()
			.describe('Goals for this conversation, from objectives.list'),
		policy: z
			.enum(['eu'])
			.optional()
			.describe(
				'eu keeps to the rules of the EU for people there: it says that it is an AI and does not read feelings, unless the PAL is set another way',
			),
		meeting_url: z
			.url({
				protocol: /^https$/,
				hostname:
					/(^|\.)(meet\.google\.com|zoom\.us|teams\.microsoft\.com|teams\.live\.com)$/,
			})
			.describe('Link of a Google Meet, Zoom or Teams meeting'),
		properties: z
			.strictObject({
				max_call_duration: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe(
						'Longest time in seconds. Left out, one hour. Your plan can allow less',
					),
				participant_left_timeout: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Seconds until it ends after the last person has left. Left out, 0: at once',
					),
				participant_absent_timeout: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe(
						'Seconds until it ends if nobody comes. Left out, 5 minutes',
					),
				languages: z
					.array(tongue)
					.min(1)
					.max(43)
					.optional()
					.describe('Languages of this conversation'),
			})
			.optional()
			.describe('Limits'),
	}),
	'conversations.get': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
		verbose: z
			.boolean()
			.optional()
			.describe('true adds what was said, what the PAL saw and why it ended'),
	}),
	'conversations.delete': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
	}),
	'conversations.erase': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
	}),
	'conversations.end': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
	}),
	'conversations.sendMessage': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
		text: z
			.string()
			.min(1)
			.max(20000)
			.describe('What the PAL should answer, as if the person had said it'),
	}),
	'conversations.speak': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
		text: z
			.string()
			.min(1)
			.max(20000)
			.describe('What the PAL says, word by word'),
	}),
	'conversations.interrupt': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
	}),
	'conversations.setContext': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
		context: z
			.string()
			.min(1)
			.max(20000)
			.describe('What the PAL should know from now on'),
		mode: z
			.enum(['append', 'replace'])
			.describe('append adds it, replace forgets the context it had'),
	}),
	'conversations.listCanvasAnswers': z.strictObject({
		conversation_id: segment.describe('Conversation, from conversations.list'),
	}),
	'deployments.list': z.strictObject({
		pal_id: ref.optional().describe('Only those of this PAL, from pals.list'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this in the name'),
		status: z
			.array(z.enum(['draft', 'active', 'inactive']))
			.min(1)
			.optional()
			.describe('Only these states'),
		channel: z
			.array(z.enum(['widget', 'embed', 'landing-page']))
			.min(1)
			.optional()
			.describe('Only these kinds'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 20'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		sort: z.enum(['asc', 'desc']).optional().describe('Order'),
	}),
	'deployments.create': z.strictObject({
		pal_id: ref.describe('AI person, from pals.list'),
		channel: z
			.enum(['widget', 'embed', 'landing-page'])
			.describe(
				'widget: a button on your website, embed: inside a page, landing-page: a page at Tavus',
			),
		name: z.string().min(1).describe('Name'),
		allowed_origins: z
			.array(z.url({ protocol: /^https?$/ }))
			.min(1)
			.optional()
			.describe(
				'Websites that may show it. Left out, any website can, and its visitors use your minutes',
			),
		limits: z
			.strictObject({
				daily_call_limit: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Conversations a day'),
				daily_call_limit_per_user: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Conversations a day for one visitor'),
				concurrent_call_limit: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe('Conversations at the same time'),
				max_call_duration: z
					.number()
					.int()
					.min(30)
					.optional()
					.describe('Longest conversation in seconds'),
			})
			.optional()
			.describe(
				'Limits. deployments.setStatus publishes nothing without one on the number of conversations',
			),
	}),
	'deployments.get': z.strictObject({
		deployment_id: segment.describe('Deployment, from deployments.list'),
	}),
	'deployments.update': z
		.strictObject({
			deployment_id: segment.describe('Deployment, from deployments.list'),
			name: z.string().min(1).optional().describe('New name'),
			allowed_origins: z
				.array(z.url({ protocol: /^https?$/ }))
				.min(1)
				.optional()
				.describe('Websites that may show it. They replace the old ones'),
			limits: z
				.strictObject({
					daily_call_limit: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Conversations a day'),
					daily_call_limit_per_user: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Conversations a day for one visitor'),
					concurrent_call_limit: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Conversations at the same time'),
					max_call_duration: z
						.number()
						.int()
						.min(30)
						.optional()
						.describe('Longest conversation in seconds'),
				})
				.optional()
				.describe('New limits. The others stay'),
		})
		.refine(
			({ deployment_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'deployments.setStatus': z.strictObject({
		deployment_id: segment.describe('Deployment, from deployments.list'),
		status: z
			.enum(['active', 'inactive'])
			.describe(
				'active: every visitor can start conversations. It needs a limit on their number. inactive: nobody can',
			),
	}),
	'deployments.delete': z.strictObject({
		deployment_id: segment.describe('Deployment, from deployments.list'),
	}),
	'pals.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page. The first one is 1'),
		pal_type: z
			.enum(['user', 'system'])
			.optional()
			.describe('user: your own PALs, system: those of Tavus'),
	}),
	'pals.create': z
		.strictObject({
			pal_name: z.string().min(1).describe('Name'),
			system_prompt: z
				.string()
				.min(1)
				.optional()
				.describe('Who it is and what it does'),
			default_face_id: ref.describe('Face, from faces.list'),
			greeting: z.string().min(1).optional().describe('What it says first'),
			dynamic_greeting: z
				.boolean()
				.optional()
				.describe('true makes up a greeting if there is none'),
			languages: z
				.array(tongue)
				.min(1)
				.max(43)
				.optional()
				.describe('Languages of its conversations. They replace the old ones'),
			document_ids: z
				.array(ref)
				.min(0)
				.optional()
				.describe(
					'Documents it knows, from documents.list. They replace the old ones',
				),
			document_tags: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe(
					'It also knows every document with one of these tags. They replace the old ones',
				),
			objectives_id: ref
				.optional()
				.describe('Goals of its conversations, from objectives.list'),
			guardrail_ids: z
				.array(ref)
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Rules it has to keep, from guardrails.list. They replace the old ones',
				),
			guardrail_tags: z
				.array(z.string().min(1))
				.min(0)
				.max(50)
				.optional()
				.describe(
					'It also keeps every rule with one of these tags. They replace the old ones',
				),
			disclosure_type: z
				.enum(['auto', 'always', 'off'])
				.optional()
				.describe(
					'When it says that it is an AI. auto: only in conversations with policy eu. Tavus wants people to be told clearly, so give always unless your page says it',
				),
			verbal_disclosure: z
				.string()
				.min(1)
				.optional()
				.describe('How it says that it is an AI'),
			visual_disclosure: z
				.string()
				.min(1)
				.optional()
				.describe('How the screen says it'),
			layers: z
				.strictObject({
					llm: z
						.strictObject({
							model: z
								.string()
								.min(1)
								.optional()
								.describe(
									'Model that thinks, such as tavus-gemma, tavus-gpt-terra or tavus-gpt-sol',
								),
							speculative_inference: z
								.boolean()
								.optional()
								.describe(
									'true starts to think before the person has finished',
								),
							extra_body: z
								.strictObject({
									temperature: z
										.number()
										.min(0)
										.max(2)
										.optional()
										.describe('Higher answers vary more'),
									top_p: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Lower answers vary less'),
								})
								.optional()
								.describe('Both replace the saved ones'),
						})
						.optional()
						.describe('How it thinks'),
					tts: z
						.strictObject({
							tts_engine: z
								.enum(['tavus-auto', 'cartesia', 'elevenlabs', 'azure'])
								.optional()
								.describe(
									'Engine for the voice. tavus-auto finds the best one',
								),
							voice_id: ref
								.optional()
								.describe(
									'Voice, from voices.list. Not together with external_voice_id',
								),
							external_voice_id: z
								.string()
								.min(1)
								.optional()
								.describe('Voice by its id at Cartesia, ElevenLabs or Azure'),
							tts_model_name: z
								.string()
								.min(1)
								.optional()
								.describe('Model of that engine'),
							pronunciation_dictionary_id: ref
								.optional()
								.describe('Word list, from pronunciations.list'),
							voice_settings: z
								.strictObject({
									speed: z
										.number()
										.min(0.5)
										.max(2)
										.optional()
										.describe('Speed, 1 is normal'),
									emotion: z
										.array(z.string().min(1))
										.min(1)
										.optional()
										.describe('Feelings, only for Cartesia'),
									stability: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Only for ElevenLabs'),
									similarity_boost: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Only for ElevenLabs'),
									style: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Only for ElevenLabs'),
									use_speaker_boost: z
										.boolean()
										.optional()
										.describe('Only for ElevenLabs'),
								})
								.optional()
								.describe('How the voice sounds. They replace the saved ones'),
						})
						.optional()
						.describe('How it speaks'),
					stt: z
						.strictObject({
							stt_engine: z
								.enum([
									'tavus-auto',
									'tavus-parakeet',
									'tavus-soniox',
									'tavus-whisper',
									'tavus-deepgram-medical',
									'tavus-advanced',
								])
								.optional()
								.describe('Engine that listens. tavus-auto finds the best one'),
							hotwords: z
								.string()
								.min(1)
								.optional()
								.describe('Names and rare words it should understand'),
						})
						.optional()
						.describe('How it listens'),
					conversational_flow: z
						.strictObject({
							turn_taking_patience: z
								.enum(['low', 'medium', 'high'])
								.optional()
								.describe('low answers fast and may interrupt, high waits'),
							pal_interruptibility: z
								.enum(['low', 'medium', 'high'])
								.optional()
								.describe('high stops as soon as somebody speaks'),
							voice_isolation: z
								.enum([
									'audiovisual-near',
									'audiovisual-tracking',
									'audiovisual-far',
									'near',
									'off',
								])
								.optional()
								.describe('Whose voice it answers'),
							wake_phrase: z
								.string()
								.min(1)
								.optional()
								.describe('It keeps quiet until it hears this'),
							sleep_phrase: z
								.string()
								.min(1)
								.optional()
								.describe('It keeps quiet again after this'),
							idle_engagement: z
								.enum(['off', 'patient', 'eager'])
								.optional()
								.describe('Whether it speaks up when nobody does'),
						})
						.optional()
						.describe('When it speaks'),
					perception: z
						.strictObject({
							perception_model: z
								.enum(['raven-2', 'raven-1', 'raven-0', 'off'])
								.optional()
								.describe('Model that sees and hears. off sees nothing'),
							callouts: z
								.enum(['off', 'on'])
								.optional()
								.describe(
									'on speaks up about what it sees. Only with raven-2, where it is on unless you give off',
								),
							emotion_recognition: z
								.enum(['auto', 'limited', 'full'])
								.optional()
								.describe(
									'Whether it reads feelings from face and voice. The law may forbid that, as in the EU at work and in school',
								),
							perception_analysis_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'Questions to answer after the conversation. They replace the old ones',
								),
							visual_awareness_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'What to watch for on the camera. They replace the old ones',
								),
							screen_awareness_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'What to watch for on a shared screen. Only with raven-2. They replace the old ones',
								),
							audio_awareness_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'What to listen for in the voice. They replace the old ones',
								),
						})
						.optional()
						.describe('What it notices'),
					mcp: z
						.strictObject({
							connectors: z
								.array(ref)
								.min(0)
								.max(10)
								.optional()
								.describe(
									'Connections it may use on its own in a conversation, from connectors.list. They replace the old ones',
								),
							connector_tools: z
								.record(z.string(), z.array(z.string().min(1)).min(1).max(200))
								.optional()
								.describe(
									'The only tools it may use, for each connection by id. A connection that is not named here may use all. They replace the old ones',
								),
							prompt: z
								.string()
								.max(10000)
								.optional()
								.describe('How to use them'),
							spoken_updates: z
								.enum(['outcome', 'none', 'all'])
								.optional()
								.describe('What it says about its work'),
							visual_updates: z
								.enum(['all', 'outcome', 'none'])
								.optional()
								.describe('What it shows of its work'),
						})
						.optional()
						.describe('Other apps it may use'),
				})
				.optional()
				.describe('Finer settings'),
			pipeline_mode: z
				.enum(['full', 'echo'])
				.optional()
				.describe('echo only speaks what it is told'),
		})
		.refine(
			(value) => value.system_prompt || value.pipeline_mode === 'echo',
			'Give a system_prompt',
		)
		.refine(
			(value) =>
				!value.layers?.tts?.voice_id || !value.layers.tts.external_voice_id,
			'Give voice_id or external_voice_id, not both',
		),
	'pals.checkUsername': z.strictObject({
		username: z.string().min(1).describe('Part before @tavusinvite.com'),
	}),
	'pals.get': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
	}),
	'pals.update': z
		.strictObject({
			pal_id: segment.describe('AI person, from pals.list'),
			pal_name: z.string().min(1).optional().describe('Name'),
			system_prompt: z
				.string()
				.min(1)
				.optional()
				.describe('Who it is and what it does'),
			default_face_id: ref.optional().describe('Face, from faces.list'),
			greeting: z.string().min(1).optional().describe('What it says first'),
			dynamic_greeting: z
				.boolean()
				.optional()
				.describe('true makes up a greeting if there is none'),
			languages: z
				.array(tongue)
				.min(1)
				.max(43)
				.optional()
				.describe('Languages of its conversations. They replace the old ones'),
			document_ids: z
				.array(ref)
				.min(0)
				.optional()
				.describe(
					'Documents it knows, from documents.list. They replace the old ones',
				),
			document_tags: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe(
					'It also knows every document with one of these tags. They replace the old ones',
				),
			objectives_id: ref
				.optional()
				.describe('Goals of its conversations, from objectives.list'),
			guardrail_ids: z
				.array(ref)
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Rules it has to keep, from guardrails.list. They replace the old ones',
				),
			guardrail_tags: z
				.array(z.string().min(1))
				.min(0)
				.max(50)
				.optional()
				.describe(
					'It also keeps every rule with one of these tags. They replace the old ones',
				),
			disclosure_type: z
				.enum(['auto', 'always', 'off'])
				.optional()
				.describe(
					'When it says that it is an AI. auto: only in conversations with policy eu. Tavus wants people to be told clearly, so give always unless your page says it',
				),
			verbal_disclosure: z
				.string()
				.min(1)
				.optional()
				.describe('How it says that it is an AI'),
			visual_disclosure: z
				.string()
				.min(1)
				.optional()
				.describe('How the screen says it'),
			layers: z
				.strictObject({
					llm: z
						.strictObject({
							model: z
								.string()
								.min(1)
								.optional()
								.describe(
									'Model that thinks, such as tavus-gemma, tavus-gpt-terra or tavus-gpt-sol',
								),
							speculative_inference: z
								.boolean()
								.optional()
								.describe(
									'true starts to think before the person has finished',
								),
							extra_body: z
								.strictObject({
									temperature: z
										.number()
										.min(0)
										.max(2)
										.optional()
										.describe('Higher answers vary more'),
									top_p: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Lower answers vary less'),
								})
								.optional()
								.describe('Both replace the saved ones'),
						})
						.optional()
						.describe('How it thinks'),
					tts: z
						.strictObject({
							tts_engine: z
								.enum(['tavus-auto', 'cartesia', 'elevenlabs', 'azure'])
								.optional()
								.describe(
									'Engine for the voice. tavus-auto finds the best one',
								),
							voice_id: ref
								.optional()
								.describe(
									'Voice, from voices.list. Not together with external_voice_id',
								),
							external_voice_id: z
								.string()
								.min(1)
								.optional()
								.describe('Voice by its id at Cartesia, ElevenLabs or Azure'),
							tts_model_name: z
								.string()
								.min(1)
								.optional()
								.describe('Model of that engine'),
							pronunciation_dictionary_id: ref
								.optional()
								.describe('Word list, from pronunciations.list'),
							voice_settings: z
								.strictObject({
									speed: z
										.number()
										.min(0.5)
										.max(2)
										.optional()
										.describe('Speed, 1 is normal'),
									emotion: z
										.array(z.string().min(1))
										.min(1)
										.optional()
										.describe('Feelings, only for Cartesia'),
									stability: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Only for ElevenLabs'),
									similarity_boost: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Only for ElevenLabs'),
									style: z
										.number()
										.min(0)
										.max(1)
										.optional()
										.describe('Only for ElevenLabs'),
									use_speaker_boost: z
										.boolean()
										.optional()
										.describe('Only for ElevenLabs'),
								})
								.optional()
								.describe('How the voice sounds. They replace the saved ones'),
						})
						.optional()
						.describe('How it speaks'),
					stt: z
						.strictObject({
							stt_engine: z
								.enum([
									'tavus-auto',
									'tavus-parakeet',
									'tavus-soniox',
									'tavus-whisper',
									'tavus-deepgram-medical',
									'tavus-advanced',
								])
								.optional()
								.describe('Engine that listens. tavus-auto finds the best one'),
							hotwords: z
								.string()
								.min(1)
								.optional()
								.describe('Names and rare words it should understand'),
						})
						.optional()
						.describe('How it listens'),
					conversational_flow: z
						.strictObject({
							turn_taking_patience: z
								.enum(['low', 'medium', 'high'])
								.optional()
								.describe('low answers fast and may interrupt, high waits'),
							pal_interruptibility: z
								.enum(['low', 'medium', 'high'])
								.optional()
								.describe('high stops as soon as somebody speaks'),
							voice_isolation: z
								.enum([
									'audiovisual-near',
									'audiovisual-tracking',
									'audiovisual-far',
									'near',
									'off',
								])
								.optional()
								.describe('Whose voice it answers'),
							wake_phrase: z
								.string()
								.min(1)
								.optional()
								.describe('It keeps quiet until it hears this'),
							sleep_phrase: z
								.string()
								.min(1)
								.optional()
								.describe('It keeps quiet again after this'),
							idle_engagement: z
								.enum(['off', 'patient', 'eager'])
								.optional()
								.describe('Whether it speaks up when nobody does'),
						})
						.optional()
						.describe('When it speaks'),
					perception: z
						.strictObject({
							perception_model: z
								.enum(['raven-2', 'raven-1', 'raven-0', 'off'])
								.optional()
								.describe('Model that sees and hears. off sees nothing'),
							callouts: z
								.enum(['off', 'on'])
								.optional()
								.describe(
									'on speaks up about what it sees. Only with raven-2, where it is on unless you give off',
								),
							emotion_recognition: z
								.enum(['auto', 'limited', 'full'])
								.optional()
								.describe(
									'Whether it reads feelings from face and voice. The law may forbid that, as in the EU at work and in school',
								),
							perception_analysis_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'Questions to answer after the conversation. They replace the old ones',
								),
							visual_awareness_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'What to watch for on the camera. They replace the old ones',
								),
							screen_awareness_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'What to watch for on a shared screen. Only with raven-2. They replace the old ones',
								),
							audio_awareness_queries: z
								.array(z.string().min(1).max(10000))
								.min(0)
								.optional()
								.describe(
									'What to listen for in the voice. They replace the old ones',
								),
						})
						.optional()
						.describe('What it notices'),
					mcp: z
						.strictObject({
							connectors: z
								.array(ref)
								.min(0)
								.max(10)
								.optional()
								.describe(
									'Connections it may use on its own in a conversation, from connectors.list. They replace the old ones',
								),
							connector_tools: z
								.record(z.string(), z.array(z.string().min(1)).min(1).max(200))
								.optional()
								.describe(
									'The only tools it may use, for each connection by id. A connection that is not named here may use all. They replace the old ones',
								),
							prompt: z
								.string()
								.max(10000)
								.optional()
								.describe('How to use them'),
							spoken_updates: z
								.enum(['outcome', 'none', 'all'])
								.optional()
								.describe('What it says about its work'),
							visual_updates: z
								.enum(['all', 'outcome', 'none'])
								.optional()
								.describe('What it shows of its work'),
						})
						.optional()
						.describe('Other apps it may use'),
				})
				.optional()
				.describe('Finer settings'),
			clear: z
				.array(
					z.enum([
						'greeting',
						'objectives_id',
						'languages',
						'verbal_disclosure',
						'visual_disclosure',
						'layers.stt.hotwords',
						'layers.tts.pronunciation_dictionary_id',
						'layers.conversational_flow.wake_phrase',
						'layers.conversational_flow.sleep_phrase',
					]),
				)
				.min(1)
				.optional()
				.describe('Settings to empty'),
		})
		.refine(
			({ pal_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			// The name of a setting can lead to a value of any kind.
			(value) =>
				!(value.clear ?? []).some(
					(name) =>
						name
							.split('.')
							.reduce<unknown>((part, key) => Object(part)[key], value) !==
						undefined,
				),
			'Do not give a value for a setting you clear',
		)
		.refine(
			(value) =>
				!value.layers?.tts?.voice_id || !value.layers.tts.external_voice_id,
			'Give voice_id or external_voice_id, not both',
		),
	'pals.setMeetingEmail': z
		.strictObject({
			pal_id: segment.describe('AI person, from pals.list'),
			username: z
				.string()
				.toLowerCase()
				.regex(/^[a-z0-9][a-z0-9._-]*[a-z0-9]$/)
				.refine(
					(name) => !/^bot\d+$/.test(name),
					'Tavus keeps names such as bot1',
				)
				.describe(
					'Part before @tavusinvite.com. pals.checkUsername tells if it is free',
				),
			allowlist: z
				.array(
					z
						.string()
						.regex(
							/^[^|()\s]+@([A-Za-z0-9-]+\\?\.)+[A-Za-z]{2,}$/,
							'Give an email address, or a pattern for one domain such as .*@acme\\.com',
						),
				)
				.min(1)
				.optional()
				.describe(
					'Who may invite it: email addresses, or patterns for one domain such as .@acme\\.com',
				),
			allow_anybody: z
				.boolean()
				.optional()
				.describe(
					'true instead of an allowlist: anybody who knows the address can bring the PAL into a meeting on your minutes',
				),
		})
		.refine(
			(value) =>
				(value.allowlist === undefined) === (value.allow_anybody === true),
			'Give an allowlist, or allow_anybody: true',
		),
	'pals.removeMeetingEmail': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
	}),
	'pals.delete': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
	}),
	'connectors.list': z.strictObject({}),
	'connectors.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		server_url: link.describe('Address of the MCP server'),
		sign_in: z
			.enum(['oauth2', 'none'])
			.describe(
				'oauth2: open authorize_url of the reply to sign in, none: the server is public',
			),
	}),
	'connectors.get': z.strictObject({
		connector_id: segment.describe('Connection, from connectors.list'),
	}),
	'connectors.rename': z.strictObject({
		connector_id: segment.describe('Connection, from connectors.list'),
		name: z.string().min(1).describe('New name'),
	}),
	'connectors.delete': z.strictObject({
		connector_id: segment.describe('Connection, from connectors.list'),
	}),
	'connectors.listTools': z.strictObject({
		connector_id: segment.describe('Connection, from connectors.list'),
	}),
	'connectors.check': z.strictObject({
		connector_id: segment.describe('Connection, from connectors.list'),
	}),
	'connectors.reconnect': z.strictObject({
		connector_id: segment.describe('Connection, from connectors.list'),
	}),
	'tools.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page. The first one is 1'),
		sort: z.enum(['asc', 'desc']).optional().describe('Order'),
		type: z
			.enum(['user', 'system', 'all'])
			.optional()
			.describe('user: your own tools, system: those every PAL has'),
		name_or_uuid: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this in the name, or with this id'),
	}),
	'tools.create': z
		.strictObject({
			name: z
				.string()
				.regex(/^[A-Za-z_][A-Za-z0-9_]{0,63}$/, 'Use letters, digits and _')
				.describe('Name with letters, digits and _'),
			description: z
				.string()
				.min(1)
				.max(10000)
				.describe('What it does. The PAL reads this to decide when to use it'),
			parameters: z
				.record(z.string(), open)
				.optional()
				.describe('What it needs, as a JSON schema of type object'),
			api: z
				.strictObject({
					url: link
						.optional()
						.describe(
							'Address to call. Its path and values can hold {name} of a parameter',
						),
					method: z
						.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'])
						.optional()
						.describe('Left out, POST'),
					timeout: z
						.number()
						.min(1)
						.max(60)
						.optional()
						.describe('Longest wait in seconds'),
					query_params: z
						.record(z.string(), z.string())
						.optional()
						.describe('Values for the address. No keys here'),
					body_template: z
						.record(z.string(), open)
						.optional()
						.describe(
							'Body as an object, which can hold {name} of a parameter. Not for GET, HEAD and DELETE',
						),
					content_type: z
						.string()
						.min(1)
						.optional()
						.describe('Type of the body'),
				})
				.optional()
				.describe(
					'Address that Tavus calls when the PAL uses the tool. Not with connectors',
				),
			connectors: z
				.strictObject({
					connector_ids: z
						.array(ref)
						.min(1)
						.max(5)
						.describe('Connections to use, from connectors.list'),
					task: z
						.string()
						.min(1)
						.max(4000)
						.describe('What to do after the conversation'),
				})
				.optional()
				.describe(
					'Work in other apps after a conversation. Only with trigger_type post_call',
				),
			trigger_type: z
				.enum(['in_call', 'post_call'])
				.optional()
				.describe(
					'in_call: the PAL uses it while talking, post_call: it runs once after every conversation',
				),
			origin: z
				.enum(['llm', 'vision', 'screen', 'audio'])
				.optional()
				.describe(
					'What makes it run: what is said, seen on camera, seen on a shared screen or heard. Only for in_call',
				),
			on_call: z
				.enum(['generate_filler', 'static_filler', 'silent', 'passthrough'])
				.optional()
				.describe('What the PAL does while it runs'),
			on_resolve: z
				.enum([
					'generate_response',
					'response_in_result',
					'add_to_context',
					'fire_and_forget',
				])
				.optional()
				.describe('What the PAL does with the result'),
			static_filler: z
				.string()
				.min(1)
				.optional()
				.describe('What it says while the tool runs. Needed for static_filler'),
		})
		.refine(
			(value) => !(value.api && value.connectors),
			'Give api or connectors, not both',
		)
		.refine(
			(value) => value.on_call !== 'static_filler' || value.static_filler,
			'Give static_filler',
		)
		.refine(
			(value) => value.trigger_type !== 'post_call' || !value.origin,
			'origin is only for in_call',
		)
		.refine((value) => !value.api || value.api.url, 'Give the url of api')
		.refine(
			(value) => !value.connectors || value.trigger_type === 'post_call',
			'connectors need trigger_type post_call',
		)
		.refine(
			(value) =>
				value.trigger_type !== 'post_call' || value.api || value.connectors,
			'post_call needs api or connectors',
		),
	'tools.get': z.strictObject({
		tool_id: segment.describe('Tool, from tools.list'),
	}),
	'tools.update': z
		.strictObject({
			tool_id: segment.describe('Tool, from tools.list'),
			name: z
				.string()
				.regex(/^[A-Za-z_][A-Za-z0-9_]{0,63}$/, 'Use letters, digits and _')
				.optional()
				.describe('Name with letters, digits and _'),
			description: z
				.string()
				.min(1)
				.max(10000)
				.optional()
				.describe('What it does. The PAL reads this to decide when to use it'),
			parameters: z
				.record(z.string(), open)
				.optional()
				.describe('What it needs, as a JSON schema of type object'),
			api: z
				.strictObject({
					url: link
						.optional()
						.describe(
							'Address to call. Its path and values can hold {name} of a parameter',
						),
					method: z
						.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'])
						.optional()
						.describe('Left out, POST'),
					timeout: z
						.number()
						.min(1)
						.max(60)
						.optional()
						.describe('Longest wait in seconds'),
					query_params: z
						.record(z.string(), z.string())
						.optional()
						.describe('Values for the address. No keys here'),
					body_template: z
						.record(z.string(), open)
						.optional()
						.describe(
							'Body as an object, which can hold {name} of a parameter. Not for GET, HEAD and DELETE',
						),
					content_type: z
						.string()
						.min(1)
						.optional()
						.describe('Type of the body'),
				})
				.optional()
				.describe(
					'Address that Tavus calls when the PAL uses the tool. Not with connectors',
				),
			connectors: z
				.strictObject({
					connector_ids: z
						.array(ref)
						.min(1)
						.max(5)
						.describe('Connections to use, from connectors.list'),
					task: z
						.string()
						.min(1)
						.max(4000)
						.describe('What to do after the conversation'),
				})
				.optional()
				.describe(
					'Work in other apps after a conversation. Only with trigger_type post_call',
				),
			trigger_type: z
				.enum(['in_call', 'post_call'])
				.optional()
				.describe(
					'in_call: the PAL uses it while talking, post_call: it runs once after every conversation',
				),
			origin: z
				.enum(['llm', 'vision', 'screen', 'audio'])
				.optional()
				.describe(
					'What makes it run: what is said, seen on camera, seen on a shared screen or heard. Only for in_call',
				),
			on_call: z
				.enum(['generate_filler', 'static_filler', 'silent', 'passthrough'])
				.optional()
				.describe('What the PAL does while it runs'),
			on_resolve: z
				.enum([
					'generate_response',
					'response_in_result',
					'add_to_context',
					'fire_and_forget',
				])
				.optional()
				.describe('What the PAL does with the result'),
			static_filler: z
				.string()
				.min(1)
				.optional()
				.describe('What it says while the tool runs. Needed for static_filler'),
		})
		.refine(
			({ tool_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(value) => !(value.api && value.connectors),
			'Give api or connectors, not both',
		)
		.refine(
			(value) => value.on_call !== 'static_filler' || value.static_filler,
			'Give static_filler',
		)
		.refine(
			(value) => value.trigger_type !== 'post_call' || !value.origin,
			'origin is only for in_call',
		),
	'tools.delete': z.strictObject({
		tool_id: segment.describe('Tool, from tools.list'),
	}),
	'pals.listTools': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
	}),
	'pals.attachTools': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
		tool_ids: z
			.array(ref)
			.min(1)
			.max(50)
			.describe('Tools, from tools.list, up to 50'),
	}),
	'pals.detachTool': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
		tool_id: segment.describe('Tool, from tools.list'),
	}),
	'skills.list': z.strictObject({}),
	'skills.get': z.strictObject({
		skill_id: segment.describe('Skill, from skills.list'),
	}),
	'pals.listSkills': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
	}),
	'pals.getSkill': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
		skill_id: segment.describe('Skill, from skills.list'),
	}),
	'pals.setSkill': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
		skill_id: segment.describe('Skill, from skills.list'),
		config: z
			.record(z.string(), open)
			.describe(
				'All its settings, as skills.get explains. {} for a skill without settings',
			),
	}),
	'pals.updateSkill': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
		skill_id: segment.describe('Skill, from skills.list'),
		config: z
			.record(z.string(), open)
			.describe('Settings to change. The others stay, and null removes one'),
	}),
	'pals.detachSkill': z.strictObject({
		pal_id: segment.describe('AI person, from pals.list'),
		skill_id: segment.describe('Skill, from skills.list'),
	}),
	'objectives.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page. The first one is 1'),
	}),
	'objectives.create': z.strictObject({
		objectives: z
			.array(
				z.strictObject({
					objective_name: z
						.string()
						.regex(/^\S+$/, 'Leave out spaces')
						.describe('Name without spaces'),
					objective_prompt: z
						.string()
						.min(1)
						.describe('What to find out or reach'),
					confirmation_mode: z
						.enum(['auto', 'manual'])
						.optional()
						.describe('manual asks the person to confirm it'),
					output_variables: z
						.array(z.string().min(1))
						.min(0)
						.optional()
						.describe('Values to collect. They replace the old ones'),
					modality: z
						.enum(['verbal', 'visual'])
						.optional()
						.describe('visual: reached by what the PAL sees'),
					next_conditional_objectives: z
						.record(z.string(), z.string())
						.optional()
						.describe(
							'Names of the goals that can come next, each with its condition',
						),
					next_required_objective: z
						.string()
						.min(1)
						.optional()
						.describe('Name of the goal that comes next'),
				}),
			)
			.min(1)
			.describe('Goals, which can lead from one to the next'),
	}),
	'objectives.get': z.strictObject({
		objectives_id: segment.describe('Objective, from objectives.list'),
	}),
	'objectives.update': z
		.strictObject({
			objectives_id: segment.describe('Objective, from objectives.list'),
			objective_name: z
				.string()
				.regex(/^\S+$/, 'Leave out spaces')
				.optional()
				.describe('Name without spaces'),
			objective_prompt: z
				.string()
				.min(1)
				.optional()
				.describe('What to find out or reach'),
			confirmation_mode: z
				.enum(['auto', 'manual'])
				.optional()
				.describe('manual asks the person to confirm it'),
			output_variables: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('Values to collect. They replace the old ones'),
			modality: z
				.enum(['verbal', 'visual'])
				.optional()
				.describe('visual: reached by what the PAL sees'),
			next_conditional_objectives: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'Names of the goals that can come next, each with its condition',
				),
			next_required_objective: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the goal that comes next'),
			clear: z
				.array(
					z.enum(['next_required_objective', 'next_conditional_objectives']),
				)
				.min(1)
				.optional()
				.describe('Settings to empty'),
		})
		.refine(
			({ objectives_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			// The name of a setting can lead to a value of any kind.
			(value) =>
				!(value.clear ?? []).some(
					(name) =>
						name
							.split('.')
							.reduce<unknown>((part, key) => Object(part)[key], value) !==
						undefined,
				),
			'Do not give a value for a setting you clear',
		)
		.refine(
			(value) =>
				!value.next_required_objective || !value.next_conditional_objectives,
			'Give next_required_objective or next_conditional_objectives, not both',
		),
	'objectives.delete': z.strictObject({
		objectives_id: segment.describe('Objective, from objectives.list'),
	}),
	'guardrails.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		sort: z.enum(['ascending', 'descending']).optional().describe('Order'),
		name_or_uuid: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this in the name, or with this id'),
		tags: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only those with one of these tags'),
	}),
	'guardrails.create': z.strictObject({
		guardrail_name: z
			.string()
			.regex(/^\w{1,100}$/, 'Use letters, digits and _')
			.describe('Name with letters, digits and _'),
		guardrail_prompt: z
			.string()
			.min(1)
			.max(1000)
			.describe('What the PAL must not do'),
		modality: z
			.enum(['verbal', 'visual'])
			.optional()
			.describe('visual: judged by what the PAL sees'),
		app_message: z
			.boolean()
			.optional()
			.describe('false does not tell the app in the call'),
	}),
	'guardrails.listTags': z.strictObject({
		search: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Only those with this in the name'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page. The first one is 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, Tavus decides'),
	}),
	'guardrails.get': z.strictObject({
		guardrail_id: segment.describe('Guardrail, by uuid from guardrails.list'),
	}),
	'guardrails.update': z
		.strictObject({
			guardrail_id: segment.describe('Guardrail, by uuid from guardrails.list'),
			guardrail_name: z
				.string()
				.regex(/^\w{1,100}$/, 'Use letters, digits and _')
				.optional()
				.describe('Name with letters, digits and _'),
			guardrail_prompt: z
				.string()
				.min(1)
				.max(1000)
				.optional()
				.describe('What the PAL must not do'),
			modality: z
				.enum(['verbal', 'visual'])
				.optional()
				.describe('visual: judged by what the PAL sees'),
			app_message: z
				.boolean()
				.optional()
				.describe('false does not tell the app in the call'),
			tags: z
				.array(z.string().min(1).max(64))
				.min(0)
				.max(32)
				.optional()
				.describe(
					'Tags. They replace the old ones. PALs with one of them in guardrail_tags keep this rule at once',
				),
		})
		.refine(
			({ guardrail_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'guardrails.delete': z.strictObject({
		guardrail_id: segment.describe('Guardrail, by uuid from guardrails.list'),
	}),
	'documents.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		sort: z.enum(['ascending', 'descending']).optional().describe('Order'),
		status: z
			.string()
			.min(1)
			.optional()
			.describe('Only documents in this state'),
		name_or_uuid: z
			.string()
			.min(1)
			.optional()
			.describe('Only those with this in the name, or with this id'),
		tags: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only those with one of these tags'),
	}),
	'documents.create': z.strictObject({
		document_url: z
			.url({ protocol: /^https?$/ })
			.describe('Address of a file or website'),
		document_name: z.string().min(1).optional().describe('Name'),
		crawl: z
			.strictObject({
				depth: z
					.number()
					.int()
					.min(1)
					.max(10)
					.optional()
					.describe('How many links deep, up to 10'),
				max_pages: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe('Pages at most, up to 100'),
			})
			.optional()
			.describe('Follows links and reads more pages of the website'),
	}),
	'documents.get': z.strictObject({
		document_id: segment.describe('Document, from documents.list'),
	}),
	'documents.update': z
		.strictObject({
			document_id: segment.describe('Document, from documents.list'),
			document_name: z.string().min(1).optional().describe('New name'),
			tags: z
				.array(z.string().min(1).max(64))
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Tags. They replace the old ones. PALs with one of them in document_tags know this document',
				),
		})
		.refine(
			({ document_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'documents.delete': z.strictObject({
		document_id: segment.describe('Document, from documents.list'),
	}),
	'documents.recrawl': z.strictObject({
		document_id: segment.describe('Document, from documents.list'),
		crawl: z
			.strictObject({
				depth: z
					.number()
					.int()
					.min(1)
					.max(10)
					.optional()
					.describe('How many links deep, up to 10'),
				max_pages: z
					.number()
					.int()
					.min(1)
					.max(100)
					.optional()
					.describe('Pages at most, up to 100'),
			})
			.optional()
			.describe('Only for this time. Left out, the settings from before'),
	}),
	'pronunciations.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on a page, up to 100. Left out, 10'),
		page: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Page. The first one is 0'),
		sort: z.enum(['asc', 'desc']).optional().describe('Order'),
	}),
	'pronunciations.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		rules: z
			.array(
				z.strictObject({
					text: z.string().min(1).max(200).describe('Word'),
					pronunciation: z.string().min(1).max(500).describe('How to say it'),
					type: z
						.enum(['alias', 'ipa'])
						.describe(
							'alias: written like other words, ipa: in phonetic letters',
						),
					case_sensitive: z
						.boolean()
						.optional()
						.describe('true keeps capital letters apart'),
					word_boundaries: z
						.boolean()
						.optional()
						.describe('true only finds whole words'),
				}),
			)
			.min(0)
			.describe('Words and how to say them. They replace the old ones'),
	}),
	'pronunciations.get': z.strictObject({
		dictionary_id: segment.describe('Word list, from pronunciations.list'),
	}),
	'pronunciations.update': z
		.strictObject({
			dictionary_id: segment.describe('Word list, from pronunciations.list'),
			name: z.string().min(1).optional().describe('Name'),
			rules: z
				.array(
					z.strictObject({
						text: z.string().min(1).max(200).describe('Word'),
						pronunciation: z.string().min(1).max(500).describe('How to say it'),
						type: z
							.enum(['alias', 'ipa'])
							.describe(
								'alias: written like other words, ipa: in phonetic letters',
							),
						case_sensitive: z
							.boolean()
							.optional()
							.describe('true keeps capital letters apart'),
						word_boundaries: z
							.boolean()
							.optional()
							.describe('true only finds whole words'),
					}),
				)
				.min(0)
				.optional()
				.describe('Words and how to say them. They replace the old ones'),
		})
		.refine(
			({ dictionary_id: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'pronunciations.delete': z.strictObject({
		dictionary_id: segment.describe('Word list, from pronunciations.list'),
	}),
};

export const tavusEndpointOutputSchemas = {
	'videos.list': z.looseObject({
		data: z.array(
			z.looseObject({
				video_id: text.nullish(),
				video_name: text.nullish(),
				status: text.nullish(),
				data: z.looseObject({ script: text.nullish() }).nullish(),
				download_url: text.nullish(),
				hosted_url: text.nullish(),
				stream_url: text.nullish(),
				status_details: text.nullish(),
				background_url: text.nullish(),
				background_source_url: text.nullish(),
				still_image_thumbnail_url: text.nullish(),
				gif_thumbnail_url: text.nullish(),
				error_details: text.nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'videos.create': z.looseObject({
		video_id: text,
		video_name: text.nullish(),
		status: text.nullish(),
		hosted_url: text.nullish(),
		created_at: text.nullish(),
	}),
	'videos.get': z.looseObject({
		video_id: text.nullish(),
		video_name: text.nullish(),
		status: text.nullish(),
		data: z.looseObject({ script: text.nullish() }).nullish(),
		download_url: text.nullish(),
		stream_url: text.nullish(),
		hosted_url: text.nullish(),
		status_details: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		still_image_thumbnail_url: text.nullish(),
		gif_thumbnail_url: text.nullish(),
	}),
	'videos.delete': z.null(),
	'videos.erase': z.null(),
	'videos.rename': z.null(),
	'faces.list': z.looseObject({
		data: z.array(
			z.looseObject({
				face_id: text.nullish(),
				face_name: text.nullish(),
				default_voice_id: text.nullish(),
				original_voice_id: text.nullish(),
				thumbnail_video_url: text.nullish(),
				training_progress: text.nullish(),
				status: text.nullish(),
				finetune_status: text.nullish(),
				created_at: text.nullish(),
				face_type: text.nullish(),
				model_name: text.nullish(),
				available_for_plan: flag.nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'faces.create': z.looseObject({ face_id: text, status: text.nullish() }),
	'faces.validateImage': z.looseObject({
		passed: flag.nullish(),
		message: text.nullish(),
		checks: z.array(
			z.looseObject({
				id: text.nullish(),
				label: text.nullish(),
				passed: flag.nullish(),
			}),
		),
		details: z
			.looseObject({
				scene_description: text.nullish(),
				issues: z.array(text).nullish(),
			})
			.nullish(),
	}),
	'faces.get': z.looseObject({
		face_id: text.nullish(),
		face_name: text.nullish(),
		default_voice_id: text.nullish(),
		original_voice_id: text.nullish(),
		thumbnail_video_url: text.nullish(),
		training_progress: text.nullish(),
		status: text.nullish(),
		finetune_status: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		error_message: text.nullish(),
		face_type: text.nullish(),
		model_name: text.nullish(),
	}),
	'faces.update': z.looseObject({
		face_id: text,
		face_name: text.nullish(),
		default_voice_id: text.nullish(),
		original_voice_id: text.nullish(),
	}),
	'faces.delete': z.null(),
	'faces.erase': z.null(),
	'voices.list': z.looseObject({
		data: z.array(voiceReply),
		total_count: count.nullish(),
	}),
	'voices.create': z.looseObject({
		voice_id: text,
		voice_name: text.nullish(),
		description: text.nullish(),
		voice_type: text.nullish(),
		status: text.nullish(),
		error_message: text.nullish(),
		tags: z.array(text).nullish(),
		created_at: text.nullish(),
	}),
	'voices.get': voiceReply,
	'voices.update': z.looseObject({
		voice_id: text,
		voice_name: text.nullish(),
		description: text.nullish(),
		voice_type: text.nullish(),
		status: text.nullish(),
		error_message: text.nullish(),
		tags: z.array(text).nullish(),
		created_at: text.nullish(),
	}),
	'voices.delete': z.null(),
	'memories.list': z.looseObject({ data: z.array(memoryStoreSummaryReply) }),
	'memories.create': z.looseObject({
		memory_store_id: text,
		pal_id: text.nullish(),
		participant_tag: text.nullish(),
		pinned_memories: z.array(pinnedMemoryReply).nullish(),
		learned: learnedMemoryReply.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memories.get': z.looseObject({
		memory_store_id: text.nullish(),
		pal_id: text.nullish(),
		participant_tag: text.nullish(),
		pinned_memories: z.array(pinnedMemoryReply),
		learned: learnedMemoryReply.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memories.delete': z.null(),
	'memories.listFacts': z.looseObject({
		pinned_memories: z.array(pinnedMemoryReply),
	}),
	'memories.addFact': z.looseObject({
		memory_id: text,
		memory: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memories.updateFact': z.looseObject({
		memory_id: text,
		memory: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'memories.deleteFact': z.null(),
	'memories.getLearned': learnedMemoryReply,
	'memories.deleteProfile': z.null(),
	'memories.deleteTimeline': z.null(),
	'conversations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				conversation_id: text.nullish(),
				conversation_name: text.nullish(),
				status: text.nullish(),
				conversation_url: text.nullish(),
				callback_url: text.nullish(),
				face_id: text.nullish(),
				pal_id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'conversations.create': z.looseObject({
		conversation_id: text,
		conversation_name: text.nullish(),
		room_url: text.nullish(),
		conversation_url: text.nullish(),
		status: text.nullish(),
		callback_url: text.nullish(),
		created_at: text.nullish(),
		meeting_token: text.nullish(),
	}),
	'conversations.joinMeeting': z.looseObject({
		conversation_id: text,
		conversation_name: text.nullish(),
		room_url: text.nullish(),
		conversation_url: text.nullish(),
		status: text.nullish(),
		callback_url: text.nullish(),
		created_at: text.nullish(),
		meeting_token: text.nullish(),
	}),
	'conversations.get': z.looseObject({
		conversation_id: text.nullish(),
		conversation_name: text.nullish(),
		conversation_url: text.nullish(),
		callback_url: text.nullish(),
		status: text.nullish(),
		face_id: text.nullish(),
		pal_id: text.nullish(),
		policy: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		events: z
			.array(
				z.looseObject({
					event_type: text.nullish(),
					timestamp: text.nullish(),
					properties: map.nullish(),
				}),
			)
			.nullish(),
	}),
	'conversations.delete': z.null(),
	'conversations.erase': z.null(),
	'conversations.end': z
		.looseObject({ conversation_id: text, status: z.literal('ended') })
		.nullable(),
	'conversations.sendMessage': z.null(),
	'conversations.speak': z.null(),
	'conversations.interrupt': z.null(),
	'conversations.setContext': z.null(),
	'conversations.listCanvasAnswers': z.looseObject({
		data: z.array(canvasInteractionRecordReply),
	}),
	'deployments.list': z.looseObject({
		deployments: z.array(deploymentReply),
		total: count.nullish(),
		page: count.nullish(),
		limit: count.nullish(),
	}),
	'deployments.create': z.looseObject({
		deployment_id: text,
		pal_id: text.nullish(),
		channel: text.nullish(),
		status: text.nullish(),
		name: text.nullish(),
		has_password: flag.nullish(),
		customization: map.nullish(),
		replica_thumbnail_video_url: text.nullish(),
		thumbnail_video_url: text.nullish(),
		thumbnail_image_url: text.nullish(),
		limits: map.nullish(),
		allowed_origins: z.array(text).nullish(),
		usage_total: count.nullish(),
		usage_today: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'deployments.get': deploymentReply,
	'deployments.update': z.looseObject({
		deployment_id: text,
		pal_id: text.nullish(),
		channel: text.nullish(),
		status: text.nullish(),
		name: text.nullish(),
		has_password: flag.nullish(),
		customization: map.nullish(),
		replica_thumbnail_video_url: text.nullish(),
		thumbnail_video_url: text.nullish(),
		thumbnail_image_url: text.nullish(),
		limits: map.nullish(),
		allowed_origins: z.array(text).nullish(),
		usage_total: count.nullish(),
		usage_today: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'deployments.setStatus': z.looseObject({
		deployment_id: text,
		pal_id: text.nullish(),
		channel: text.nullish(),
		status: text.nullish(),
		name: text.nullish(),
		has_password: flag.nullish(),
		customization: map.nullish(),
		replica_thumbnail_video_url: text.nullish(),
		thumbnail_video_url: text.nullish(),
		thumbnail_image_url: text.nullish(),
		limits: map.nullish(),
		allowed_origins: z.array(text).nullish(),
		usage_total: count.nullish(),
		usage_today: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'deployments.delete': z.null(),
	'pals.list': z.looseObject({
		data: z.array(
			z.looseObject({
				pal_id: text.nullish(),
				pal_name: text.nullish(),
				system_prompt: text.nullish(),
				callback_url: text.nullish(),
				greeting: text.nullish(),
				dynamic_greeting: flag.nullish(),
				default_face_id: text.nullish(),
				conferencing_email: text.nullish(),
				disclosure_type: text.nullish(),
				verbal_disclosure: text.nullish(),
				visual_disclosure: text.nullish(),
				document_ids: z.array(text).nullish(),
				document_tags: z.array(text).nullish(),
				layers: z
					.looseObject({
						llm: z
							.looseObject({
								model: open.nullish(),
								base_url: open.nullish(),
								api_key: open.nullish(),
								tools: open.nullish(),
							})
							.nullish(),
						tts: z
							.looseObject({
								api_key: open.nullish(),
								tts_engine: open.nullish(),
								voice_id: open.nullish(),
								external_voice_id: open.nullish(),
								voice_settings: open.nullish(),
								tts_model_name: open.nullish(),
								pronunciation_dictionary_id: open.nullish(),
							})
							.nullish(),
						perception: z
							.looseObject({
								perception_model: open.nullish(),
								callouts: open.nullish(),
								emotion_recognition: open.nullish(),
								perception_analysis_queries: open.nullish(),
								visual_awareness_queries: open.nullish(),
								visual_tool_prompt: open.nullish(),
								visual_tools: open.nullish(),
								screen_awareness_queries: open.nullish(),
								screen_tool_prompt: open.nullish(),
								audio_awareness_queries: open.nullish(),
								audio_tool_prompt: open.nullish(),
								audio_tools: open.nullish(),
							})
							.nullish(),
						stt: z
							.looseObject({
								stt_engine: open.nullish(),
								hotwords: open.nullish(),
							})
							.nullish(),
						conferencing: conferencingLayerReply.nullish(),
					})
					.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'pals.create': z.looseObject({
		pal_id: text,
		pal_name: text.nullish(),
		conferencing_email: text.nullish(),
		created_at: text.nullish(),
	}),
	'pals.checkUsername': conferencingUsernameCheckReply,
	'pals.get': z.looseObject({
		pal_id: text.nullish(),
		pal_name: text.nullish(),
		system_prompt: text.nullish(),
		callback_url: text.nullish(),
		greeting: text.nullish(),
		dynamic_greeting: flag.nullish(),
		default_face_id: text.nullish(),
		conferencing_email: text.nullish(),
		disclosure_type: text.nullish(),
		verbal_disclosure: text.nullish(),
		visual_disclosure: text.nullish(),
		document_ids: z.array(text).nullish(),
		document_tags: z.array(text).nullish(),
		layers: z
			.looseObject({
				llm: z
					.looseObject({
						model: text.nullish(),
						base_url: text.nullish(),
						api_key: text.nullish(),
						tools: z.array(open).nullish(),
						headers: map.nullish(),
						extra_body: map.nullish(),
					})
					.nullish(),
				tts: z
					.looseObject({
						api_key: text.nullish(),
						tts_engine: text.nullish(),
						voice_id: text.nullish(),
						external_voice_id: text.nullish(),
						voice_settings: map.nullish(),
						tts_model_name: text.nullish(),
						pronunciation_dictionary_id: text.nullish(),
					})
					.nullish(),
				perception: z
					.looseObject({
						perception_model: text.nullish(),
						callouts: text.nullish(),
						emotion_recognition: text.nullish(),
						perception_analysis_queries: z.array(text).nullish(),
						visual_awareness_queries: z.array(text).nullish(),
						visual_tool_prompt: text.nullish(),
						visual_tools: z
							.array(
								z.looseObject({
									name: open.nullish(),
									description: open.nullish(),
								}),
							)
							.nullish(),
						screen_awareness_queries: z.array(text).nullish(),
						screen_tool_prompt: text.nullish(),
						audio_awareness_queries: z.array(text).nullish(),
						audio_tool_prompt: text.nullish(),
						audio_tools: z
							.array(
								z.looseObject({
									name: open.nullish(),
									description: open.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				stt: z
					.looseObject({ stt_engine: text.nullish(), hotwords: text.nullish() })
					.nullish(),
				conferencing: conferencingLayerReply.nullish(),
				mcp: z
					.looseObject({
						connectors: z.array(text).nullish(),
						connector_tools: z.record(z.string(), z.array(open)).nullish(),
						prompt: text.nullish(),
						spoken_updates: text.nullish(),
						visual_updates: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'pals.update': z.looseObject({
		pal_id: text,
		discarded_maker_changes: flag.nullish(),
	}),
	'pals.setMeetingEmail': z.looseObject({
		pal_id: text,
		discarded_maker_changes: flag.nullish(),
	}),
	'pals.removeMeetingEmail': z.looseObject({
		pal_id: text,
		discarded_maker_changes: flag.nullish(),
	}),
	'pals.delete': z.null(),
	'connectors.list': z.looseObject({ data: z.array(connectorReply) }),
	'connectors.create': z.looseObject({
		connector_id: text,
		owner_id: count.nullish(),
		team_id: count.nullish(),
		name: text.nullish(),
		source: text.nullish(),
		server_url: text.nullish(),
		auth_config: map.nullish(),
		selected_tool_names: z.array(text).nullish(),
		oauth_status: text.nullish(),
		oauth_scopes: z.array(text).nullish(),
		access_token_expires_at: text.nullish(),
		last_indexed_at: text.nullish(),
		last_index_error: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		authorize_url: text.nullish(),
		oauth_state: text.nullish(),
	}),
	'connectors.get': connectorReply,
	'connectors.rename': z.looseObject({
		connector_id: text,
		owner_id: count.nullish(),
		team_id: count.nullish(),
		name: text.nullish(),
		source: text.nullish(),
		server_url: text.nullish(),
		auth_config: map.nullish(),
		selected_tool_names: z.array(text).nullish(),
		oauth_status: text.nullish(),
		oauth_scopes: z.array(text).nullish(),
		access_token_expires_at: text.nullish(),
		last_indexed_at: text.nullish(),
		last_index_error: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'connectors.delete': z.null(),
	'connectors.listTools': z.looseObject({
		tools: z
			.array(
				z.looseObject({
					name: text.nullish(),
					description: text.nullish(),
					inputSchema: map.nullish(),
				}),
			)
			.nullish(),
		selected_tool_names: z.array(text).nullish(),
	}),
	'connectors.check': z.looseObject({
		ok: flag.nullish(),
		tool_count: count.nullish(),
		tool_names: z.array(text).nullish(),
		latency_ms: count.nullish(),
		error: z
			.looseObject({ http_status: count.nullish(), message: text.nullish() })
			.nullish(),
	}),
	'connectors.reconnect': z.looseObject({
		authorize_url: text,
		oauth_state: text.nullish(),
	}),
	'tools.list': z.looseObject({
		data: z.array(toolReply),
		total_count: count.nullish(),
	}),
	'tools.create': z.looseObject({
		tool_id: text,
		owner_id: count.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		parameters: map.nullish(),
		delivery: toolDeliveryReply.nullish(),
		is_system_tool: flag.nullish(),
		trigger_type: text.nullish(),
		origin: text.nullish(),
		on_call: text.nullish(),
		on_resolve: text.nullish(),
		static_filler: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tools.get': toolReply,
	'tools.update': z.looseObject({
		tool_id: text,
		owner_id: count.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		parameters: map.nullish(),
		delivery: toolDeliveryReply.nullish(),
		is_system_tool: flag.nullish(),
		trigger_type: text.nullish(),
		origin: text.nullish(),
		on_call: text.nullish(),
		on_resolve: text.nullish(),
		static_filler: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'tools.delete': z.null(),
	'pals.listTools': z.looseObject({ data: z.array(toolReply) }),
	'pals.attachTools': z.looseObject({ data: z.array(toolReply) }),
	'pals.detachTool': z.null(),
	'skills.list': z.looseObject({
		data: z.array(
			z.looseObject({
				skill_id: text.nullish(),
				display_name: text.nullish(),
				description: text.nullish(),
			}),
		),
	}),
	'skills.get': z.looseObject({
		skill_id: text.nullish(),
		display_name: text.nullish(),
		description: text.nullish(),
	}),
	'pals.listSkills': z.looseObject({
		data: z.record(z.string(), skillAttachmentReply),
	}),
	'pals.getSkill': skillAttachmentReply,
	'pals.setSkill': z.looseObject({
		skill_id: text,
		config: map.nullish(),
		attached_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'pals.updateSkill': z.looseObject({
		skill_id: text,
		config: map.nullish(),
		attached_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'pals.detachSkill': z.null(),
	'objectives.list': z.looseObject({
		data: z.array(
			z.looseObject({
				objectives_id: text.nullish(),
				objective_name: text.nullish(),
				objective_prompt: text.nullish(),
				confirmation_mode: text.nullish(),
				output_variables: z.array(text).nullish(),
				modality: text.nullish(),
				next_conditional_objectives: z.record(z.string(), id).nullish(),
				next_required_objective: text.nullish(),
				callback_url: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'objectives.create': z.looseObject({
		objectives_id: text,
		objective_name: text.nullish(),
		status: text.nullish(),
		created_at: text.nullish(),
	}),
	'objectives.get': z.looseObject({
		data: z.looseObject({
			objective_name: text.nullish(),
			objective_prompt: text.nullish(),
			confirmation_mode: text.nullish(),
			output_variables: z.array(text).nullish(),
			modality: text.nullish(),
			next_conditional_objectives: z.record(z.string(), id).nullish(),
			next_required_objective: text.nullish(),
			callback_url: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		}),
	}),
	'objectives.update': z.looseObject({
		message: z.string().regex(/updated successfully|has these values already/),
	}),
	'objectives.delete': z.null(),
	'guardrails.list': z.looseObject({
		data: z.array(
			z.looseObject({
				uuid: text.nullish(),
				guardrail_name: text.nullish(),
				guardrail_prompt: text.nullish(),
				modality: text.nullish(),
				callback_url: text.nullish(),
				tags: z.array(text).nullish(),
				app_message: flag.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		total_count: count.nullish(),
		page: count.nullish(),
		limit: count.nullish(),
	}),
	'guardrails.create': z.looseObject({
		uuid: text,
		guardrail_name: text.nullish(),
		guardrail_prompt: text.nullish(),
		modality: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		app_message: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'guardrails.listTags': z.looseObject({
		tags: z.array(
			z.looseObject({
				tag: text.nullish(),
				guardrail_ids: z.array(text).nullish(),
			}),
		),
		total_count: count.nullish(),
	}),
	'guardrails.get': z.looseObject({
		uuid: text.nullish(),
		guardrail_name: text.nullish(),
		guardrail_prompt: text.nullish(),
		modality: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		app_message: flag.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'guardrails.update': z.looseObject({
		uuid: text,
		guardrail_name: text.nullish(),
		guardrail_prompt: text.nullish(),
		modality: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		app_message: flag.nullish(),
		updated_at: text.nullish(),
	}),
	'guardrails.delete': z.null(),
	'documents.list': z.looseObject({
		data: z.array(
			z.looseObject({
				document_id: text.nullish(),
				document_name: text.nullish(),
				document_url: text.nullish(),
				status: text.nullish(),
				progress: count.nullish(),
				error_message: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				callback_url: text.nullish(),
				tags: z.array(text).nullish(),
				crawl_config: z
					.looseObject({ depth: count.nullish(), max_pages: count.nullish() })
					.nullish(),
				crawled_urls: z.array(text).nullish(),
				last_crawled_at: text.nullish(),
				crawl_count: count.nullish(),
			}),
		),
		total_count: count.nullish(),
		page: count.nullish(),
		limit: count.nullish(),
	}),
	'documents.create': z.looseObject({
		document_id: text,
		document_name: text.nullish(),
		document_url: text.nullish(),
		status: text.nullish(),
		progress: count.nullish(),
		error_message: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		crawl_config: z
			.looseObject({ depth: count.nullish(), max_pages: count.nullish() })
			.nullish(),
		crawled_urls: z.array(text).nullish(),
		last_crawled_at: text.nullish(),
		crawl_count: count.nullish(),
	}),
	'documents.get': z.looseObject({
		document_id: text.nullish(),
		document_name: text.nullish(),
		document_url: text.nullish(),
		status: text.nullish(),
		progress: count.nullish(),
		error_message: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		crawl_config: z
			.looseObject({ depth: count.nullish(), max_pages: count.nullish() })
			.nullish(),
		crawled_urls: z.array(text).nullish(),
		last_crawled_at: text.nullish(),
		crawl_count: count.nullish(),
	}),
	'documents.update': z.looseObject({
		document_id: text,
		document_name: text.nullish(),
		document_url: text.nullish(),
		status: text.nullish(),
		progress: count.nullish(),
		error_message: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		crawl_config: z
			.looseObject({ depth: count.nullish(), max_pages: count.nullish() })
			.nullish(),
		crawled_urls: z.array(text).nullish(),
		last_crawled_at: text.nullish(),
		crawl_count: count.nullish(),
	}),
	'documents.delete': z.null(),
	'documents.recrawl': z.looseObject({
		document_id: text,
		document_name: text.nullish(),
		document_url: text.nullish(),
		status: text.nullish(),
		progress: count.nullish(),
		error_message: text.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
		callback_url: text.nullish(),
		tags: z.array(text).nullish(),
		crawl_config: z
			.looseObject({ depth: count.nullish(), max_pages: count.nullish() })
			.nullish(),
		crawled_urls: z.array(text).nullish(),
		last_crawled_at: text.nullish(),
		crawl_count: count.nullish(),
	}),
	'pronunciations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				pronunciation_dictionary_id: text.nullish(),
				name: text.nullish(),
				rules_count: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		total_count: count.nullish(),
		page: count.nullish(),
		limit: count.nullish(),
	}),
	'pronunciations.create': z.looseObject({
		pronunciation_dictionary_id: text,
		name: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					text: text.nullish(),
					pronunciation: text.nullish(),
					type: text.nullish(),
					case_sensitive: flag.nullish(),
					word_boundaries: flag.nullish(),
				}),
			)
			.nullish(),
		rules_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'pronunciations.get': z.looseObject({
		pronunciation_dictionary_id: text.nullish(),
		name: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					text: text.nullish(),
					pronunciation: text.nullish(),
					type: text.nullish(),
					case_sensitive: flag.nullish(),
					word_boundaries: flag.nullish(),
				}),
			)
			.nullish(),
		rules_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'pronunciations.update': z.looseObject({
		pronunciation_dictionary_id: text,
		name: text.nullish(),
		rules: z
			.array(
				z.looseObject({
					text: text.nullish(),
					pronunciation: text.nullish(),
					type: text.nullish(),
					case_sensitive: flag.nullish(),
					word_boundaries: flag.nullish(),
				}),
			)
			.nullish(),
		rules_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'pronunciations.delete': z.null(),
};
