import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { LinqContext } from '../index';

// Each route uses a different body or query shape. The input schema narrows
// the shared transport fields and preserves each caller's exact argument type.
function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
) {
	const endpoint: CorsairEndpoint<
		LinqContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			throw new Error('Invalid Linq ' + id + ' input');
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Linq ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputServiceType = z.enum(['iMessage', 'SMS', 'RCS']);
const outputLineType = z.enum(['iMessage', 'RCS']);
const outputChatHandle = z.object({
	id: z.string(),
	handle: z.string(),
	service: outputServiceType,
	status: z.enum(['active', 'left', 'removed']).nullable().optional(),
	joined_at: z.string(),
	left_at: z.string().nullable().optional(),
	is_me: z.boolean().nullable().optional(),
	line_type: outputLineType.nullish(),
});
const outputTextDecoration = z.object({
	range: z.array(z.int()).min(2).max(2),
	style: z.enum(['bold', 'italic', 'strikethrough', 'underline']).nullish(),
	animation: z
		.enum([
			'big',
			'small',
			'shake',
			'nod',
			'explode',
			'ripple',
			'bloom',
			'jitter',
		])
		.nullish(),
});
const outputMention = z.object({
	handle: z.string(),
	is_me: z.boolean(),
	range: z.array(z.int()).min(2).max(2),
});
const outputInlineStickerResponse = z.object({
	range: z.array(z.int()).min(2).max(2),
	id: z.string().nullable().optional(),
	url: z.string().nullable().optional(),
	mime_type: z.string().nullable().optional(),
	file_name: z.string().nullable().optional(),
});
const outputReactionType = z.enum([
	'love',
	'like',
	'dislike',
	'laugh',
	'emphasize',
	'question',
	'custom',
	'sticker',
]);
const outputReaction = z.object({
	id: z.string().nullish(),
	is_me: z.boolean(),
	handle: outputChatHandle,
	type: outputReactionType,
	custom_emoji: z.string().nullable().optional(),
	sticker: z
		.object({
			url: z.string().nullish(),
			mime_type: z.string().nullish(),
			width: z.int().nullish(),
			height: z.int().nullish(),
			file_name: z.string().nullish(),
		})
		.nullable()
		.optional(),
});
const outputTextPartResponse = z.object({
	type: z.enum(['text']),
	value: z.string(),
	text_decorations: z.array(outputTextDecoration).nullable().optional(),
	mention: z.string().nullable().optional(),
	mention_range: z.array(z.int()).min(2).max(2).nullable().optional(),
	mentions: z.array(outputMention).nullable().optional(),
	inline_stickers: z.array(outputInlineStickerResponse).nullable().optional(),
	reactions: z.array(outputReaction).nullable(),
});
const outputMediaPartResponse = z.object({
	type: z.enum(['media']),
	id: z.string(),
	url: z.string(),
	filename: z.string(),
	mime_type: z.string(),
	size_bytes: z.int(),
	reactions: z.array(outputReaction).nullable(),
});
const outputLinkPartResponse = z.object({
	type: z.enum(['link']),
	value: z.string(),
	reactions: z.array(outputReaction).nullable(),
});
const outputIMessageAppIdentity = z.object({
	name: z.string(),
	team_id: z.string(),
	bundle_id: z.string(),
	app_store_id: z.int().min(1).nullish(),
});
const outputIMessageAppLayout = z.object({
	caption: z.string().nullish(),
	subcaption: z.string().nullish(),
	trailing_caption: z.string().nullish(),
	trailing_subcaption: z.string().nullish(),
	image_url: z.string().nullish(),
	image_title: z.string().nullish(),
	image_subtitle: z.string().nullish(),
});
const outputIMessageAppPartResponse = z.object({
	type: z.enum(['imessage_app']),
	app: outputIMessageAppIdentity,
	url: z.string(),
	fallback_text: z.string().nullable().optional(),
	layout: outputIMessageAppLayout,
	reactions: z.array(outputReaction).nullable(),
});
const outputAppClipPartResponse = z.object({
	type: z.enum(['app_clip']),
	value: z.string(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	image_url: z.string().nullish(),
	reactions: z.array(outputReaction).nullable(),
});
const outputDeliveryStatus = z.enum([
	'pending',
	'queued',
	'sent',
	'delivered',
	'received',
	'read',
	'failed',
]);
const outputMessageEffect = z.object({
	type: z.enum(['screen', 'bubble']).nullish(),
	name: z.string(),
});
const outputReplyTo = z.object({
	message_id: z.string(),
	part_index: z.int().min(0).nullish(),
});
const outputSentMessage = z.object({
	id: z.string(),
	service: outputServiceType.nullable().optional(),
	preferred_service: outputServiceType.nullable().optional(),
	parts: z.array(
		z.union([
			outputTextPartResponse,
			outputMediaPartResponse,
			outputLinkPartResponse,
			outputIMessageAppPartResponse,
			outputAppClipPartResponse,
		]),
	),
	created_at: z.string(),
	sent_at: z.string().nullable(),
	delivered_at: z.string().nullable().optional(),
	delivery_status: outputDeliveryStatus,
	is_read: z.boolean(),
	effect: outputMessageEffect.nullable().optional(),
	subject: z.string().nullable().optional(),
	from_handle: outputChatHandle.nullable().optional(),
	reply_to: outputReplyTo.nullable().optional(),
});
const outputHealthStatus = z.object({
	status: z.enum(['HEALTHY', 'AT_RISK', 'CRITICAL', 'OPTED_OUT']),
	doc_url: z.string(),
	updated_at: z.string(),
});
const outputCreateChatResult = z.object({
	chat: z.object({
		id: z.string(),
		display_name: z.string().nullable(),
		service: outputServiceType,
		is_group: z.boolean(),
		handles: z.array(outputChatHandle),
		message: outputSentMessage,
		health_status: outputHealthStatus,
	}),
});
const inputExperienceAction = z.strictObject({
	name: z.string().min(1),
	action: z.string(),
	params: z.record(z.string(), z.json()).optional(),
});
const inputTextDecoration = z
	.strictObject({
		range: z.array(z.int()).min(2).max(2),
		style: z.enum(['bold', 'italic', 'strikethrough', 'underline']).optional(),
		animation: z
			.enum([
				'big',
				'small',
				'shake',
				'nod',
				'explode',
				'ripple',
				'bloom',
				'jitter',
			])
			.optional(),
	})
	.refine(
		({ style, animation }) => Boolean(style) !== Boolean(animation),
		'Choose a style or an animation',
	);
const inputInlineSticker = z
	.strictObject({
		range: z.array(z.int()).min(2).max(2),
		url: z.url({ protocol: /^https$/ }).optional(),
		attachment_id: z.uuid().optional(),
	})
	.refine(
		({ url, attachment_id }) => Boolean(url) !== Boolean(attachment_id),
		'Choose an HTTPS URL or an attachment ID',
	);
const inputTextPart = z.strictObject({
	type: z.enum(['text']),
	value: z.string().min(1).max(10000),
	text_decorations: z.array(inputTextDecoration).max(100).optional(),
	inline_stickers: z.array(inputInlineSticker).max(100).optional(),
	mention: z.string().min(1).max(320).optional(),
	mention_range: z.array(z.int()).min(2).max(2).optional(),
});
const inputMediaPart = z
	.strictObject({
		type: z.enum(['media']),
		url: z.url({ protocol: /^https$/ }).optional(),
		attachment_id: z.uuid().optional(),
		sticker: z.boolean().optional(),
	})
	.refine(
		({ url, attachment_id }) => Boolean(url) !== Boolean(attachment_id),
		'Choose an HTTPS URL or an attachment ID',
	);
const inputLinkPart = z.strictObject({
	type: z.enum(['link']),
	value: z.url({ protocol: /^https?$/ }).max(2048),
});
const inputIMessageAppIdentity = z.strictObject({
	name: z.string().min(1).max(64),
	team_id: z.string(),
	bundle_id: z.string().min(1).max(255),
	app_store_id: z.int().min(1).optional(),
});
const inputIMessageAppLayout = z.strictObject({
	caption: z.string().max(512).optional(),
	subcaption: z.string().max(512).optional(),
	trailing_caption: z.string().max(512).optional(),
	trailing_subcaption: z.string().max(512).optional(),
	image_url: z
		.url({ protocol: /^https?$/ })
		.max(2048)
		.optional(),
	image_title: z.string().max(512).optional(),
	image_subtitle: z.string().max(512).optional(),
});
const inputIMessageAppPart = z.strictObject({
	type: z.enum(['imessage_app']),
	app: inputIMessageAppIdentity,
	url: z
		.union([
			z.url({ protocol: /^https$/ }).max(2048),
			z.url({ protocol: /^data$/ }).max(16384),
		])
		.optional(),
	fallback_text: z.string().max(1024).optional(),
	interactive: z.boolean().optional(),
	layout: inputIMessageAppLayout,
});
const inputAppClipPart = z.strictObject({
	type: z.enum(['app_clip']),
	value: z.url({ protocol: /^https?$/ }).max(2048),
	caption: z.string().max(56).optional(),
});
const inputMessagePart = z.union([
	inputTextPart,
	inputMediaPart,
	inputLinkPart,
	inputIMessageAppPart,
	inputAppClipPart,
]);
const inputMessageEffect = z.strictObject({
	type: z.enum(['screen', 'bubble']).optional(),
	name: z.string().min(1).optional(),
});
const inputReplyTo = z.strictObject({
	message_id: z.uuid(),
	part_index: z.int().min(0).optional(),
});
const inputServiceType = z.enum(['iMessage', 'SMS', 'RCS']);
const inputMessageContent = z
	.strictObject({
		experience: inputExperienceAction.optional(),
		parts: z
			.array(inputMessagePart)
			.min(1)
			.max(100)
			.refine(
				(parts) =>
					parts.length === 1 ||
					parts.every((part) => part.type === 'media' || part.type === 'text'),
				'Send links, App Clips and app cards as a single part',
			)
			.refine(
				(parts) =>
					parts.every(
						(part, index) =>
							part.type !== 'text' || parts[index - 1]?.type !== 'text',
					),
				'Separate text parts with media',
			)
			.optional(),
		effect: inputMessageEffect.optional(),
		reply_to: inputReplyTo.optional(),
		subject: z.string().min(1).max(10000).optional(),
		idempotency_key: z.string().max(255).optional(),
		preferred_service: inputServiceType.optional(),
	})
	.refine(
		(v) => Boolean(v.parts?.length) !== Boolean(v.experience),
		'Provide parts or experience',
	);
const inputCreateChatRequest = z.strictObject({
	from: z.string(),
	to: z.array(z.string()).min(1).max(31),
	message: inputMessageContent,
	override_optout: z.boolean().optional(),
	force_notify: z.boolean().optional(),
});
const outputChat = z.object({
	id: z.string(),
	display_name: z.string().nullable(),
	group_chat_icon: z.string().nullable().optional(),
	service: outputServiceType.nullable().optional(),
	handles: z.array(outputChatHandle),
	is_archived: z.boolean(),
	is_group: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
	health_status: outputHealthStatus,
});
const outputListChatsResult = z.object({
	chats: z.array(outputChat),
	next_cursor: z.string().nullable().optional(),
});
const inputUpdateChatRequest = z
	.strictObject({
		display_name: z.string().optional(),
		group_chat_icon: z.url({ protocol: /^https?$/ }).optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const inputAddParticipantRequest = z.strictObject({ handle: z.string() });
const inputRemoveParticipantRequest = z.strictObject({ handle: z.string() });
const inputSetChatBackgroundRequest = z.strictObject({
	type: z.enum(['color', 'dynamic', 'photo']),
	variant: z.string().optional(),
	shades: z.array(z.string()).min(2).max(2).optional(),
	style: z.enum(['sky', 'water', 'aurora']).optional(),
	image_url: z
		.url({ protocol: /^https?$/ })
		.max(2048)
		.optional(),
});
const outputSendMessageResult = z.object({
	chat_id: z.string(),
	created_new_chat: z.boolean(),
	from: z.string(),
	from_selection: z.object({
		reason: z.enum([
			'reused_active_chat',
			'new_best_number',
			'failover_flagged',
		]),
		reused_existing_chat: z.boolean(),
	}),
	is_group: z.boolean(),
	service: outputServiceType,
	handles: z.array(outputChatHandle),
	message: outputSentMessage,
	previous_chat_id: z.string().nullable().optional(),
});
const inputContinuationMessage = z.strictObject({
	text: z.string().min(1).max(10000),
});
const inputSendMessageRequest = z.strictObject({
	to: z.array(z.string()).min(1).max(31),
	exclude_from: z.array(z.string()).max(100).optional(),
	message: inputMessageContent,
	continuation_message: inputContinuationMessage.optional(),
	override_optout: z.boolean().optional(),
	force_notify: z.boolean().optional(),
});
const outputSendMessageResponse = z.object({
	chat_id: z.string(),
	message: outputSentMessage,
});
const inputSendMessageToChatRequest = z.strictObject({
	message: inputMessageContent,
	override_optout: z.boolean().optional(),
	force_notify: z.boolean().optional(),
});
const outputMessage = z.object({
	id: z.string(),
	chat_id: z.string(),
	service: outputServiceType.nullable().optional(),
	preferred_service: outputServiceType.nullable().optional(),
	from: z.string().nullable().optional(),
	from_handle: outputChatHandle.nullable().optional(),
	parts: z
		.array(
			z.union([
				outputTextPartResponse,
				outputMediaPartResponse,
				outputLinkPartResponse,
				outputIMessageAppPartResponse,
				outputAppClipPartResponse,
			]),
		)
		.nullable()
		.optional(),
	reply_to: outputReplyTo.nullable().optional(),
	is_from_me: z.boolean(),
	is_delivered: z.boolean(),
	is_read: z.boolean(),
	delivery_status: outputDeliveryStatus,
	created_at: z.string(),
	updated_at: z.string(),
	sent_at: z.string().nullable().optional(),
	delivered_at: z.string().nullable().optional(),
	read_at: z.string().nullable().optional(),
	reconciled_at: z.string().nullish(),
	effect: outputMessageEffect.nullable().optional(),
	subject: z.string().nullable().optional(),
});
const outputGetMessagesResult = z.object({
	messages: z.array(outputMessage),
	next_cursor: z.string().nullable().optional(),
});
const outputGetThreadResponse = z.object({
	messages: z.array(outputMessage),
	next_cursor: z.string().nullable().optional(),
});
const outputVoiceMemoAttachment = z.object({
	id: z.string(),
	url: z.string(),
	filename: z.string(),
	mime_type: z.string(),
	size_bytes: z.int(),
	duration_ms: z.int().nullable().optional(),
});
const outputChatInfo = z.object({
	id: z.string(),
	handles: z.array(outputChatHandle),
	is_group: z.boolean(),
	service: outputServiceType,
	is_active: z.boolean(),
});
const outputSendVoiceMemoToChatResult = z.object({
	voice_memo: z.object({
		id: z.string(),
		from: z.string(),
		to: z.array(z.string()),
		status: z.string(),
		service: outputServiceType.nullable().optional(),
		voice_memo: outputVoiceMemoAttachment,
		created_at: z.string(),
		chat: outputChatInfo,
	}),
});
const inputSendVoiceMemoToChatRequest = z
	.strictObject({
		voice_memo_url: z.url({ protocol: /^https$/ }).optional(),
		attachment_id: z.uuid().optional(),
		override_optout: z.boolean().optional(),
		force_notify: z.boolean().optional(),
	})
	.refine(
		({ voice_memo_url, attachment_id }) =>
			Boolean(voice_memo_url) !== Boolean(attachment_id),
		'Choose an HTTPS voice memo URL or an attachment ID',
	);
const inputEditMessageRequest = z.strictObject({
	part_index: z.int().optional(),
	text: z.string().min(1).max(10000),
});
const inputUpdateIMessageAppCardRequest = z
	.strictObject({
		app: inputIMessageAppIdentity.optional(),
		url: z
			.url({ protocol: /^(https|data)$/ })
			.max(2048)
			.optional(),
		experience: inputExperienceAction.optional(),
		fallback_text: z.string().max(1024).optional(),
		interactive: z.boolean().optional(),
		layout: inputIMessageAppLayout,
	})
	.refine(
		({ url, experience }) => Boolean(url) !== Boolean(experience),
		'Choose a card URL or an experience',
	);
const outputPollVoter = z.object({ handle: z.string(), voted_at: z.string() });
const outputPollOption = z.object({
	option_id: z.string(),
	text: z.string(),
	can_be_edited: z.boolean(),
	creator_handle: outputChatHandle,
	voters: z.array(outputPollVoter),
});
const outputPoll = z.object({
	options: z.array(outputPollOption),
	total_voters: z.int(),
});
const outputPollEnvelope = z.object({
	chat_id: z.string(),
	message_id: z.string(),
	created_at: z.string(),
	updated_at: z.string(),
	reactions: z.array(outputReaction),
	poll: outputPoll,
});
const inputPollOptionInput = z.strictObject({ text: z.string().min(1) });
const inputPollCreateContent = z.strictObject({
	options: z.array(inputPollOptionInput).min(2),
	idempotency_key: z.string().optional(),
});
const inputCreatePollRequest = z.strictObject({ poll: inputPollCreateContent });
const inputAddPollOptionsRequest = z.strictObject({
	options: z.array(inputPollOptionInput).min(1),
});
const inputPollVoteRequest = z.strictObject({
	option_id: z.uuid(),
	operation: z.enum(['add', 'remove']),
});
const inputReactionType = z.enum([
	'love',
	'like',
	'dislike',
	'laugh',
	'emphasize',
	'question',
	'custom',
	'sticker',
]);
const inputStickerPlacement = z.strictObject({
	x: z.number().min(-1).max(1).optional(),
	y: z.number().min(-1).max(1).optional(),
	scale: z.number().min(0.05).max(2.5).optional(),
	rotation: z.number().min(-180).max(180).optional(),
	anchor: z
		.enum([
			'top_left',
			'top',
			'top_right',
			'left',
			'center',
			'right',
			'bottom_left',
			'bottom',
			'bottom_right',
		])
		.optional(),
});
const inputSendReactionRequest = z.strictObject({
	operation: z.enum(['add', 'remove']),
	type: inputReactionType,
	custom_emoji: z.string().optional(),
	emoji: z.string().max(64).optional(),
	url: z.url({ protocol: /^https?$/ }).optional(),
	attachment_id: z.uuid().optional(),
	part_index: z.int().optional(),
	placement: inputStickerPlacement.optional(),
});
const outputRequestUploadResult = z.object({
	attachment_id: z.string(),
	upload_url: z.string(),
	download_url: z.string(),
	http_method: z.enum(['PUT']),
	expires_at: z.string(),
	required_headers: z.record(z.string(), z.string()),
});
const inputSupportedContentType = z.enum([
	'image/jpeg',
	'image/png',
	'image/gif',
	'image/heic',
	'image/heif',
	'image/tiff',
	'image/bmp',
	'image/svg+xml',
	'image/webp',
	'image/x-icon',
	'video/mp4',
	'video/quicktime',
	'video/mpeg',
	'video/mpeg2',
	'video/x-m4v',
	'video/x-msvideo',
	'video/3gpp',
	'audio/mpeg',
	'audio/mp3',
	'audio/x-m4a',
	'audio/mp4',
	'audio/x-caf',
	'audio/x-wav',
	'audio/x-aiff',
	'audio/aiff',
	'audio/aac',
	'audio/midi',
	'audio/amr',
	'application/pdf',
	'application/vnd.apple.pkpass',
	'text/plain',
	'text/markdown',
	'text/vcard',
	'text/rtf',
	'text/csv',
	'text/html',
	'text/calendar',
	'application/msword',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	'application/vnd.ms-excel',
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'application/vnd.ms-powerpoint',
	'application/vnd.openxmlformats-officedocument.presentationml.presentation',
	'application/x-iwork-pages-sffpages',
	'application/x-iwork-numbers-sffnumbers',
	'application/x-iwork-keynote-sffkey',
	'application/epub+zip',
	'text/xml',
	'application/json',
	'application/zip',
	'application/x-gzip',
]);
const inputRequestUploadRequest = z.strictObject({
	filename: z.string().min(1).max(255),
	content_type: inputSupportedContentType,
	size_bytes: z.int().min(1).max(104857600),
});
const outputSupportedContentType = z.enum([
	'image/jpeg',
	'image/png',
	'image/gif',
	'image/heic',
	'image/heif',
	'image/tiff',
	'image/bmp',
	'image/svg+xml',
	'image/webp',
	'image/x-icon',
	'video/mp4',
	'video/quicktime',
	'video/mpeg',
	'video/mpeg2',
	'video/x-m4v',
	'video/x-msvideo',
	'video/3gpp',
	'audio/mpeg',
	'audio/mp3',
	'audio/x-m4a',
	'audio/mp4',
	'audio/x-caf',
	'audio/x-wav',
	'audio/x-aiff',
	'audio/aiff',
	'audio/aac',
	'audio/midi',
	'audio/amr',
	'application/pdf',
	'application/vnd.apple.pkpass',
	'text/plain',
	'text/markdown',
	'text/vcard',
	'text/rtf',
	'text/csv',
	'text/html',
	'text/calendar',
	'application/msword',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	'application/vnd.ms-excel',
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	'application/vnd.ms-powerpoint',
	'application/vnd.openxmlformats-officedocument.presentationml.presentation',
	'application/x-iwork-pages-sffpages',
	'application/x-iwork-numbers-sffnumbers',
	'application/x-iwork-keynote-sffkey',
	'application/epub+zip',
	'text/xml',
	'application/json',
	'application/zip',
	'application/x-gzip',
]);
const outputAttachment = z.object({
	id: z.string(),
	filename: z.string(),
	content_type: outputSupportedContentType,
	size_bytes: z.int(),
	status: z.enum(['pending', 'complete', 'failed']),
	download_url: z.string().nullish(),
	created_at: z.string(),
});
const outputLineStatus = z.enum(['ACTIVE', 'FLAGGED']);
const outputPhoneReputationState = z.enum([
	'HEALTHY',
	'WATCH',
	'NEEDS_ATTENTION',
	'DELIVERY_LIMITED',
]);
const outputReputationDriverKey = z.enum([
	'low_engagement',
	'overall_conversation_health',
	'volume_spike',
	'new_conversation_rate',
	'opt_out_handling',
	'flagged',
	'other',
]);
const outputPhoneReputationStatus = z.enum(['HEALTHY', 'AT_RISK', 'CRITICAL']);
const outputPhoneReputation = z.object({
	state: outputPhoneReputationState,
	reason_codes: z.array(outputReputationDriverKey),
	status: outputPhoneReputationStatus,
	doc_url: z.string(),
});
const outputPhoneNumberInfoV2 = z.object({
	id: z.string(),
	phone_number: z.string(),
	forwarding_number: z.string().nullable().optional(),
	line_type: outputLineType.nullish(),
	line_status: outputLineStatus.nullish(),
	reputation: outputPhoneReputation,
});
const outputListPhoneNumbersResultV2 = z.object({
	phone_numbers: z.array(outputPhoneNumberInfoV2),
});
const outputAvailableNumberResult = z.object({
	phone_number: z.string(),
	vcf_url: z.string(),
});
const outputUpdatePhoneNumberResponse = z.object({
	id: z.string(),
	phone_number: z.string(),
	forwarding_number: z.string().nullable(),
});
const inputUpdatePhoneNumberRequest = z.strictObject({
	forwarding_number: z.string().nullable(),
});
const outputReputationAuditStarted = z.object({
	audit_id: z.string().min(1),
	status: z.enum(['pending', 'complete', 'error']),
});
const outputReputationDriver = z.object({
	key: outputReputationDriverKey.nullish(),
	label: z.string().nullish(),
	summary: z.string().nullish(),
	metric: z.string().nullish(),
});
const outputReputationActionItem = z.object({
	priority: z.int().nullish(),
	title: z.string().nullish(),
	detail: z.string().nullish(),
	expected_impact: z.enum(['high', 'medium', 'low']).nullish(),
});
const outputReputationOptOutChat = z.object({
	chat_id: z.string().nullish(),
	messages_after_stop: z.int().nullish(),
});
const outputReputationUnhealthyChat = z.object({
	chat_id: z.string().nullish(),
	status: z.enum(['AT_RISK', 'CRITICAL', 'OPTED_OUT']),
	driver_keys: z.array(outputReputationDriverKey).nullish(),
});
const outputReputationEvidence = z.object({
	opt_out_chats: z.array(outputReputationOptOutChat).nullish(),
	unhealthy_chats: z.array(outputReputationUnhealthyChat).nullish(),
});
const outputReputationReport = z.object({
	severity: outputPhoneReputationStatus.nullish(),
	primary_driver: z.string().nullish(),
	drivers: z.array(outputReputationDriver).nullish(),
	action_items: z.array(outputReputationActionItem).nullish(),
	summary_markdown: z.string().nullish(),
	evidence: outputReputationEvidence.nullish(),
});
const outputReputationAudit = z.object({
	audit_id: z.string().min(1),
	phone: z.string().nullish(),
	status: z.enum(['pending', 'complete', 'error']),
	generated_at: z.string().nullish(),
	report: outputReputationReport.nullish(),
});
const outputBlockedHandleEntry = z.object({
	handle: z.string(),
	reason: z.string().nullish(),
	blocked_at: z.string(),
});
const outputListBlockedHandlesResult = z.object({
	blocked_handles: z.array(outputBlockedHandleEntry),
});
const outputBlockedHandleResult = z.object({
	blocked_handle: outputBlockedHandleEntry,
});
const inputBlockHandleRequest = z.strictObject({
	handle: z.string(),
	reason: z.string().optional(),
});
const inputUnblockHandleRequest = z.strictObject({ handle: z.string() });
const outputPaymentRequest = z.object({
	id: z.string(),
	object: z.string(),
	status: z.enum(['requested', 'succeeded', 'canceled', 'expired']),
	mode: z.enum(['payment', 'subscription']),
	amount: z.int(),
	currency: z.string(),
	discount: z
		.object({
			coupon: z.string().nullish(),
			promotion_code: z.string().nullish(),
			label: z.string().nullish(),
		})
		.nullish(),
	price_id: z.string().nullish(),
	interval: z.enum(['day', 'week', 'month', 'year']).nullish(),
	interval_count: z.int().nullish(),
	quantity: z.int().nullish(),
	trial_end: z.string().nullish(),
	description: z.string().nullish(),
	metadata: z.record(z.string(), z.string()).nullish(),
	rail: z.enum(['stripe', 'natural']).nullish(),
	natural: z
		.object({
			payment_request_id: z.string().nullish(),
			transaction_id: z.string().nullish(),
		})
		.nullish(),
	stripe: z
		.object({
			payment_intent_id: z.string().nullish(),
			customer_id: z.string().nullish(),
			subscription_id: z.string().nullish(),
		})
		.nullish(),
	checkout_url: z.string(),
	created_at: z.string(),
	updated_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	paid_at: z.string().nullish(),
});
const inputCreatePaymentRequestRequest = z
	.strictObject({
		mode: z.enum(['payment', 'subscription']).optional(),
		amount: z.int().min(50).optional(),
		currency: z.string().optional(),
		price_id: z.string().optional(),
		quantity: z.int().min(1).max(999).optional(),
		customer_id: z.string().optional(),
		trial_period_days: z.int().min(1).max(730).optional(),
		trial_end: z.iso.datetime({ offset: true }).optional(),
		discount: z
			.strictObject({
				coupon: z.string().max(255).optional(),
				promotion_code: z.string().optional(),
				label: z.string().min(1).max(100).optional(),
			})
			.optional(),
		description: z.string().max(1000).optional(),
		metadata: z.record(z.string(), z.string()).optional(),
		rail: z.enum(['stripe', 'natural']).optional(),
		from: z.string().optional(),
		payer_handle: z.string().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputPaymentRequestList = z.object({
	object: z.enum(['list']),
	data: z.array(outputPaymentRequest),
	has_more: z.boolean(),
});
const outputPaymentProvider = z.object({
	provider: z.string().nullish(),
	status: z.enum(['onboarding', 'ready', 'disabled']),
});
const outputExperienceField = z.object({
	type: z.enum(['string', 'cents', 'int', 'url']).nullish(),
	max: z.int().nullish(),
	required: z.boolean().nullish(),
});
const outputExperienceActionSummary = z.object({
	name: z.string().nullish(),
	summary: z.string().nullish(),
	fields: z.record(z.string(), outputExperienceField),
});
const outputExperienceSummary = z.object({
	experience: z.string().nullish(),
	display_name: z.string().nullish(),
	actions: z.array(outputExperienceActionSummary).nullish(),
});
const outputPaymentHandleConnection = z.object({
	handle: z.string().nullish(),
	status: z.enum(['not_connected', 'pending', 'connected', 'revoked']),
	connect_id: z.string().nullish(),
});
const outputPayment = z.object({
	id: z.string(),
	status: z
		.enum([
			'needs_connection',
			'connecting',
			'awaiting_user_action',
			'ready',
			'authorized',
			'succeeded',
			'declined',
			'canceled',
			'expired',
		])
		.nullish(),
	handle: z.string().nullish(),
	amount_cents: z.int().nullish(),
	currency: z.string().nullish(),
	description: z.string().nullish(),
	metadata: z.record(z.string(), z.string()).nullish(),
	merchant: z.object({ name: z.string(), url: z.string().nullish() }).nullish(),
	attach_url: z.string().nullish(),
	approval_url: z.string().nullish(),
});
const inputCreatePaymentBody = z.strictObject({
	handle: z.string(),
	amount_cents: z.int(),
	currency: z.string(),
	description: z.string().optional(),
	merchant: z
		.strictObject({
			name: z.string().min(1).optional(),
			url: z.url({ protocol: /^https?$/ }).optional(),
		})
		.optional(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const outputWebhookEventType = z.enum([
	'message.sent',
	'message.received',
	'message.read',
	'message.delivered',
	'message.failed',
	'message.edited',
	'reaction.added',
	'reaction.removed',
	'poll.received',
	'poll.failed',
	'poll.sent',
	'poll.delivered',
	'poll.read',
	'poll.updated',
	'poll.vote.added',
	'poll.vote.removed',
	'poll.reaction.added',
	'participant.added',
	'participant.removed',
	'chat.created',
	'chat.group_name_updated',
	'chat.group_icon_updated',
	'chat.group_name_update_failed',
	'chat.group_icon_update_failed',
	'chat.background_updated',
	'chat.background_update_failed',
	'chat.typing_indicator.started',
	'chat.typing_indicator.stopped',
	'phone_number.status_updated',
	'phone_number.assigned',
	'phone_number.released',
	'phone_number.line_type_updated',
	'contact_card.received',
	'location.sharing.started',
	'location.sharing.stopped',
	'payment.succeeded',
	'payment.canceled',
	'payment.expired',
	'payment.declined',
	'payment.authorized',
	'connection.created',
	'connection.revoked',
	'zero_day_retention.updated',
	'phone_number.forwarding_updated',
	'environment.line_moved',
	'contact_card.created',
	'contact_card.updated',
	'contact_card.deleted',
	'api_token.created',
	'api_token.renamed',
	'api_token.expiry_scheduled',
	'api_token.expired',
	'api_token.activated',
	'api_token.deleted',
	'environment.created',
	'environment.renamed',
	'environment.deleted',
	'webhook_subscription.created',
	'webhook_subscription.deleted',
	'webhook_subscription.target_url_changed',
	'webhook_subscription.enabled',
	'webhook_subscription.disabled',
	'webhook_subscription.events.updated',
	'webhook_subscription.phone_numbers.updated',
	'webhook_subscription.routing_headers_set',
	'webhook_subscription.routing_headers_cleared',
	'team_member.added',
	'team_member.signed_in',
	'team_member.signed_out',
]);
const outputWebhookEventsResult = z.object({
	events: z.array(outputWebhookEventType),
	doc_url: z.literal(
		'https://docs.linqapp.com/channel/imessage/guides/webhooks/events',
	),
});
const outputWebhookSubscriptionCreatedResponse = z.object({
	id: z.string(),
	target_url: z.string(),
	routing_id_header: z.string().nullish(),
	routing_key_header: z.string().nullish(),
	subscribed_events: z.array(outputWebhookEventType),
	phone_numbers: z.array(z.string()).nullable().optional(),
	is_active: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
});
const inputWebhookEventType = z.enum([
	'message.sent',
	'message.received',
	'message.read',
	'message.delivered',
	'message.failed',
	'message.edited',
	'reaction.added',
	'reaction.removed',
	'poll.received',
	'poll.failed',
	'poll.sent',
	'poll.delivered',
	'poll.read',
	'poll.updated',
	'poll.vote.added',
	'poll.vote.removed',
	'poll.reaction.added',
	'participant.added',
	'participant.removed',
	'chat.created',
	'chat.group_name_updated',
	'chat.group_icon_updated',
	'chat.group_name_update_failed',
	'chat.group_icon_update_failed',
	'chat.background_updated',
	'chat.background_update_failed',
	'chat.typing_indicator.started',
	'chat.typing_indicator.stopped',
	'phone_number.status_updated',
	'phone_number.assigned',
	'phone_number.released',
	'phone_number.line_type_updated',
	'contact_card.received',
	'location.sharing.started',
	'location.sharing.stopped',
	'payment.succeeded',
	'payment.canceled',
	'payment.expired',
	'payment.declined',
	'payment.authorized',
	'connection.created',
	'connection.revoked',
	'zero_day_retention.updated',
	'phone_number.forwarding_updated',
	'environment.line_moved',
	'contact_card.created',
	'contact_card.updated',
	'contact_card.deleted',
	'api_token.created',
	'api_token.renamed',
	'api_token.expiry_scheduled',
	'api_token.expired',
	'api_token.activated',
	'api_token.deleted',
	'environment.created',
	'environment.renamed',
	'environment.deleted',
	'webhook_subscription.created',
	'webhook_subscription.deleted',
	'webhook_subscription.target_url_changed',
	'webhook_subscription.enabled',
	'webhook_subscription.disabled',
	'webhook_subscription.events.updated',
	'webhook_subscription.phone_numbers.updated',
	'webhook_subscription.routing_headers_set',
	'webhook_subscription.routing_headers_cleared',
	'team_member.added',
	'team_member.signed_in',
	'team_member.signed_out',
]);
const inputCreateWebhookSubscriptionRequest = z.strictObject({
	target_url: z.url({ protocol: /^https?$/ }),
	subscribed_events: z.array(inputWebhookEventType).min(1),
	phone_numbers: z.array(z.string()).optional(),
	routing_key_header: z.string().optional(),
	routing_id_header: z.string().optional(),
});
const outputWebhookSubscriptionResponse = z.object({
	id: z.string(),
	target_url: z.string(),
	routing_id_header: z.string().nullish(),
	routing_key_header: z.string().nullish(),
	subscribed_events: z.array(outputWebhookEventType),
	phone_numbers: z.array(z.string()).nullable().optional(),
	is_active: z.boolean(),
	created_at: z.string(),
	updated_at: z.string(),
});
const outputListWebhookSubscriptionsResult = z.object({
	subscriptions: z.array(outputWebhookSubscriptionResponse),
});
const inputUpdateWebhookSubscriptionRequest = z
	.strictObject({
		target_url: z.url({ protocol: /^https?$/ }).optional(),
		subscribed_events: z.array(inputWebhookEventType).min(1).optional(),
		is_active: z.boolean().optional(),
		phone_numbers: z.array(z.string()).nullable().optional(),
		routing_key_header: z.string().nullable().optional(),
		routing_id_header: z.string().nullable().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputCallVoiceRecord = z.object({
	id: z.string(),
	from: z.string(),
	to: z.string(),
	direction: z.enum(['inbound']),
	status: z
		.enum(['completed', 'busy', 'no_answer', 'failed', 'canceled'])
		.nullable(),
	started_at: z.string().nullable().optional(),
	ended_at: z.string().nullable().optional(),
});
const outputListCallVoiceResult = z.object({
	call_voice: z.array(outputCallVoiceRecord),
	next_cursor: z.string().nullable().optional(),
});
const outputHandleCheckResponse = z.object({
	address: z.string(),
	available: z.boolean(),
	reason: z.enum(['not_supported']).nullish(),
	selected_service: z.string().nullish(),
});
const inputHandleCheckRequest = z.strictObject({
	address: z.string(),
	from: z.string().optional(),
});
const outputContactCardItem = z.object({
	phone_number: z.string(),
	first_name: z.string(),
	last_name: z.string().nullish(),
	image_url: z.string().nullish(),
	is_active: z.boolean(),
});
const outputGetContactCardResponse = z.object({
	contact_cards: z.array(outputContactCardItem),
});
const outputSetContactCardResponse = z.object({
	phone_number: z.string(),
	first_name: z.string(),
	last_name: z.string().nullish(),
	image_url: z.string().nullish(),
	is_active: z.boolean(),
});
const inputSetContactCardRequest = z.strictObject({
	phone_number: z.string(),
	first_name: z.string(),
	last_name: z.string().optional(),
	image_url: z.string().optional(),
});
const inputUpdateContactCardRequest = z
	.strictObject({
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		image_url: z.string().optional(),
	})
	.refine(
		(v) => Object.values(v).some((value) => value !== undefined),
		'Provide at least one field',
	);
const outputLocationRequestResponse = z.object({
	success: z.boolean(),
	message: z.string(),
});
const outputGeoJSONPoint = z.object({
	type: z.enum(['Point']),
	coordinates: z.array(z.number()).min(2).max(2),
});
const outputLocationFeatureProperties = z.object({
	handle: z.string(),
	address: z.string().nullish(),
	locality: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const outputGeoJSONFeature = z.object({
	type: z.enum(['Feature']),
	geometry: outputGeoJSONPoint,
	properties: outputLocationFeatureProperties,
});
const outputGeoJSONFeatureCollection = z.object({
	type: z.enum(['FeatureCollection']),
	features: z.array(outputGeoJSONFeature),
});
const outputGetChatLocationResponse = z.object({
	success: z.boolean(),
	data: outputGeoJSONFeatureCollection,
});
const outputStopChatLocationSharingResponse = z.object({
	success: z.boolean(),
	message: z.string(),
});
const inputStopChatLocationSharingRequest = z.strictObject({
	handle: z.string(),
});
const operations = {
	'chats.create': operation(
		'chats.create',
		'POST',
		'/v3/chats',
		z.strictObject({ body: inputCreateChatRequest }),
		outputCreateChatResult,
		'Create a new chat.',
		'destructive',
	),
	'chats.list': operation(
		'chats.list',
		'GET',
		'/v3/chats',
		z.strictObject({
			from: z.string().optional(),
			to: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
		}),
		outputListChatsResult,
		'List all chats.',
		'read',
	),
	'chats.get': operation(
		'chats.get',
		'GET',
		'/v3/chats/{chatId}',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputChat,
		'Get a chat by ID.',
		'read',
	),
	'chats.update': operation(
		'chats.update',
		'PUT',
		'/v3/chats/{chatId}',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputUpdateChatRequest,
		}),
		z.object({ status: z.string(), chat_id: z.string().nullish() }),
		'Update a chat.',
		'write',
	),
	'chats.addParticipant': operation(
		'chats.addParticipant',
		'POST',
		'/v3/chats/{chatId}/participants',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputAddParticipantRequest,
		}),
		z.object({
			status: z.string(),
			trace_id: z.string().nullish(),
			message: z.string().nullish(),
		}),
		'Add a participant to a chat.',
		'destructive',
	),
	'chats.removeParticipant': operation(
		'chats.removeParticipant',
		'DELETE',
		'/v3/chats/{chatId}/participants',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputRemoveParticipantRequest,
		}),
		z.object({
			status: z.string(),
			trace_id: z.string().nullish(),
			message: z.string().nullish(),
		}),
		'Remove a participant from a chat.',
		'destructive',
	),
	'chats.leave': operation(
		'chats.leave',
		'POST',
		'/v3/chats/{chatId}/leave',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({
			status: z.string(),
			trace_id: z.string().nullish(),
			message: z.string().nullish(),
		}),
		'Leave a group chat.',
		'destructive',
	),
	'chats.startTyping': operation(
		'chats.startTyping',
		'POST',
		'/v3/chats/{chatId}/typing',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Start typing indicator.',
		'destructive',
	),
	'chats.stopTyping': operation(
		'chats.stopTyping',
		'DELETE',
		'/v3/chats/{chatId}/typing',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Stop typing indicator.',
		'destructive',
	),
	'chats.setChatBackground': operation(
		'chats.setChatBackground',
		'POST',
		'/v3/chats/{chatId}/background',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSetChatBackgroundRequest,
		}),
		z.object({ status: z.literal(202) }),
		'Set chat background.',
		'write',
	),
	'chats.removeChatBackground': operation(
		'chats.removeChatBackground',
		'DELETE',
		'/v3/chats/{chatId}/background',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(202) }),
		'Remove chat background.',
		'destructive',
	),
	'chats.markChatAsRead': operation(
		'chats.markChatAsRead',
		'POST',
		'/v3/chats/{chatId}/read',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Mark chat as read.',
		'destructive',
	),
	'chats.shareContactWithChat': operation(
		'chats.shareContactWithChat',
		'POST',
		'/v3/chats/{chatId}/share_contact_card',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Share your contact card with a chat.',
		'destructive',
	),
	'messages.send': operation(
		'messages.send',
		'POST',
		'/v3/messages',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.trim()
				.min(1)
				.max(255)
				.regex(/^[ -~]+$/)
				.optional(),
			body: inputSendMessageRequest,
		}),
		outputSendMessageResult,
		'Send a message (auto-selected from-number).',
		'destructive',
	),
	'messages.sendMessageToChat': operation(
		'messages.sendMessageToChat',
		'POST',
		'/v3/chats/{chatId}/messages',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSendMessageToChatRequest,
		}),
		outputSendMessageResponse,
		'Send a message to an existing chat.',
		'destructive',
	),
	'messages.list': operation(
		'messages.list',
		'GET',
		'/v3/chats/{chatId}/messages',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		}),
		outputGetMessagesResult,
		'Get messages from a chat.',
		'read',
	),
	'messages.getMessageThread': operation(
		'messages.getMessageThread',
		'GET',
		'/v3/messages/{messageId}/thread',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		outputGetThreadResponse,
		'Get all messages in a thread.',
		'read',
	),
	'messages.sendVoiceMemoToChat': operation(
		'messages.sendVoiceMemoToChat',
		'POST',
		'/v3/chats/{chatId}/voicememo',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSendVoiceMemoToChatRequest,
		}),
		outputSendVoiceMemoToChatResult,
		'Send a voice memo to a chat.',
		'destructive',
	),
	'messages.get': operation(
		'messages.get',
		'GET',
		'/v3/messages/{messageId}',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputMessage,
		'Get a message by ID.',
		'read',
	),
	'messages.edit': operation(
		'messages.edit',
		'PATCH',
		'/v3/messages/{messageId}',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputEditMessageRequest,
		}),
		z.union([outputMessage, z.object({ status: z.literal(204) })]),
		'Edit the content of a message part.',
		'destructive',
	),
	'messages.delete': operation(
		'messages.delete',
		'DELETE',
		'/v3/messages/{messageId}',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a message from system.',
		'destructive',
	),
	'messages.updateIMessageAppCard': operation(
		'messages.updateIMessageAppCard',
		'POST',
		'/v3/messages/{messageId}/update',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputUpdateIMessageAppCardRequest,
		}),
		outputSendMessageResponse,
		'Update an iMessage app card in place.',
		'destructive',
	),
	'polls.create': operation(
		'polls.create',
		'POST',
		'/v3/chats/{chatId}/polls',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputCreatePollRequest,
		}),
		outputPollEnvelope,
		'Create and send a poll in a chat.',
		'destructive',
	),
	'polls.addPollOptions': operation(
		'polls.addPollOptions',
		'POST',
		'/v3/messages/{messageId}/poll/options',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputAddPollOptionsRequest,
		}),
		outputPollEnvelope,
		'Add options to a poll.',
		'destructive',
	),
	'polls.castPollVote': operation(
		'polls.castPollVote',
		'POST',
		'/v3/messages/{messageId}/poll/votes',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputPollVoteRequest,
		}),
		outputPollEnvelope,
		'Toggle a vote on a poll option.',
		'destructive',
	),
	'polls.get': operation(
		'polls.get',
		'GET',
		'/v3/messages/{messageId}/poll',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPollEnvelope,
		"Get a poll's current tally.",
		'read',
	),
	'messages.sendReaction': operation(
		'messages.sendReaction',
		'POST',
		'/v3/messages/{messageId}/reactions',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputSendReactionRequest,
		}),
		z.object({
			status: z.string(),
			trace_id: z.string().nullish(),
			message: z.string().nullish(),
		}),
		'Add or remove a reaction to a message.',
		'destructive',
	),
	'messages.updateStickerPlacement': operation(
		'messages.updateStickerPlacement',
		'PATCH',
		'/v3/messages/{messageId}/reactions/{reactionId}',
		z.strictObject({
			messageId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			reactionId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: z.strictObject({ placement: inputStickerPlacement }),
		}),
		z.object({
			success: z.boolean(),
			status: z.string().nullish(),
			trace_id: z.string().nullish(),
		}),
		'Move a sticker already on a message.',
		'destructive',
	),
	'attachments.requestUpload': operation(
		'attachments.requestUpload',
		'POST',
		'/v3/attachments',
		z.strictObject({ body: inputRequestUploadRequest }),
		outputRequestUploadResult,
		'Pre-upload a file.',
		'write',
	),
	'attachments.get': operation(
		'attachments.get',
		'GET',
		'/v3/attachments/{attachmentId}',
		z.strictObject({
			attachmentId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputAttachment,
		'Get attachment metadata.',
		'read',
	),
	'attachments.delete': operation(
		'attachments.delete',
		'DELETE',
		'/v3/attachments/{attachmentId}',
		z.strictObject({
			attachmentId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete an attachment.',
		'destructive',
	),
	'phoneNumbers.list': operation(
		'phoneNumbers.list',
		'GET',
		'/v3/phone_numbers',
		z.strictObject({}),
		outputListPhoneNumbersResultV2,
		'List phone numbers.',
		'read',
	),
	'phoneNumbers.getAvailableNumber': operation(
		'phoneNumbers.getAvailableNumber',
		'GET',
		'/v3/available_number',
		z.strictObject({
			to: z.array(z.string()).min(1).optional(),
			exclude_from: z.array(z.string()).max(100).optional(),
			type: z.enum(['RCS', 'iMessage']).optional(),
		}),
		outputAvailableNumberResult,
		'Get an available sending number.',
		'read',
	),
	'phoneNumbers.update': operation(
		'phoneNumbers.update',
		'PUT',
		'/v3/phone_numbers/{phoneNumberId}',
		z.strictObject({
			phoneNumberId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputUpdatePhoneNumberRequest,
		}),
		outputUpdatePhoneNumberResponse,
		'Update a phone number.',
		'write',
	),
	'phoneNumbers.startReputationAudit': operation(
		'phoneNumbers.startReputationAudit',
		'POST',
		'/v3/phone_numbers/{phoneNumber}/reputation_audit',
		z.strictObject({
			phoneNumber: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputReputationAuditStarted,
		'Start a line reputation audit.',
		'destructive',
	),
	'phoneNumbers.getReputationAudit': operation(
		'phoneNumbers.getReputationAudit',
		'GET',
		'/v3/phone_numbers/{phoneNumber}/reputation_audit/{auditId}',
		z.strictObject({
			phoneNumber: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			auditId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputReputationAudit,
		'Get a line reputation audit.',
		'read',
	),
	'blockedHandles.list': operation(
		'blockedHandles.list',
		'GET',
		'/v3/blocked_handles',
		z.strictObject({}),
		outputListBlockedHandlesResult,
		'List blocked handles.',
		'read',
	),
	'blockedHandles.blockHandle': operation(
		'blockedHandles.blockHandle',
		'POST',
		'/v3/blocked_handles',
		z.strictObject({ body: inputBlockHandleRequest }),
		outputBlockedHandleResult,
		'Block a handle.',
		'destructive',
	),
	'blockedHandles.unblockHandle': operation(
		'blockedHandles.unblockHandle',
		'DELETE',
		'/v3/blocked_handles',
		z.strictObject({ body: inputUnblockHandleRequest }),
		z.object({ status: z.literal(204) }),
		'Unblock a handle.',
		'destructive',
	),
	'paymentRequests.create': operation(
		'paymentRequests.create',
		'POST',
		'/v3/payment_requests',
		z.strictObject({
			'Idempotency-Key': z
				.string()
				.trim()
				.min(1)
				.max(200)
				.regex(/^[ -~]+$/)
				.optional(),
			body: inputCreatePaymentRequestRequest,
		}),
		outputPaymentRequest,
		'Create a payment request.',
		'destructive',
	),
	'paymentRequests.list': operation(
		'paymentRequests.list',
		'GET',
		'/v3/payment_requests',
		z.strictObject({
			limit: z.int().min(1).max(100).optional(),
			offset: z.int().min(0).optional(),
			status: z
				.enum([
					'requested',
					'authorized',
					'succeeded',
					'canceled',
					'expired',
					'declined',
				])
				.optional(),
		}),
		outputPaymentRequestList,
		'List payment requests.',
		'read',
	),
	'paymentRequests.get': operation(
		'paymentRequests.get',
		'GET',
		'/v3/payment_requests/{paymentRequestId}',
		z.strictObject({
			paymentRequestId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPaymentRequest,
		'Get a payment request.',
		'read',
	),
	'paymentRequests.cancel': operation(
		'paymentRequests.cancel',
		'POST',
		'/v3/payment_requests/{paymentRequestId}/cancel',
		z.strictObject({
			paymentRequestId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPaymentRequest,
		'Cancel a payment request.',
		'destructive',
	),
	'payments.getPaymentProvider': operation(
		'payments.getPaymentProvider',
		'GET',
		'/v3/payments/providers/{provider}',
		z.strictObject({
			provider: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPaymentProvider,
		'Get payment-provider status.',
		'read',
	),
	'experiences.list': operation(
		'experiences.list',
		'GET',
		'/v3/experiences',
		z.strictObject({}),
		z
			.object({ experiences: z.array(outputExperienceSummary).nullish() })
			.refine((v) => Object.keys(v).length > 0, 'Missing response fields'),
		'List experiences you can invoke.',
		'read',
	),
	'experiences.get': operation(
		'experiences.get',
		'GET',
		'/v3/experiences/{experience}',
		z.strictObject({
			experience: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputExperienceSummary,
		'Get one experience.',
		'read',
	),
	'paymentHandles.getPaymentHandleConnection': operation(
		'paymentHandles.getPaymentHandleConnection',
		'GET',
		'/v3/payments/handles/{handle}/connection',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPaymentHandleConnection,
		"Get a handle's connection status.",
		'read',
	),
	'paymentHandles.revokePaymentHandleConnection': operation(
		'paymentHandles.revokePaymentHandleConnection',
		'DELETE',
		'/v3/payments/handles/{handle}/connection',
		z.strictObject({
			handle: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPaymentHandleConnection,
		"Revoke a handle's connection.",
		'destructive',
	),
	'payments.create': operation(
		'payments.create',
		'POST',
		'/v3/payments',
		z.strictObject({ body: inputCreatePaymentBody }),
		outputPayment,
		"Create a payment (agent pays on a customer's behalf).",
		'destructive',
	),
	'payments.get': operation(
		'payments.get',
		'GET',
		'/v3/payments/{paymentId}',
		z.strictObject({
			paymentId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPayment,
		'Get a payment.',
		'read',
	),
	'payments.cancel': operation(
		'payments.cancel',
		'POST',
		'/v3/payments/{paymentId}/cancel',
		z.strictObject({
			paymentId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputPayment,
		'Cancel a payment.',
		'destructive',
	),
	'webhooks.listWebhookEvents': operation(
		'webhooks.listWebhookEvents',
		'GET',
		'/v3/webhook-events',
		z.strictObject({}),
		outputWebhookEventsResult,
		'List available webhook event types.',
		'read',
	),
	'webhooks.createWebhookSubscription': operation(
		'webhooks.createWebhookSubscription',
		'POST',
		'/v3/webhook-subscriptions',
		z.strictObject({ body: inputCreateWebhookSubscriptionRequest }),
		outputWebhookSubscriptionCreatedResponse,
		'Create a new webhook subscription.',
		'destructive',
	),
	'webhooks.listWebhookSubscriptions': operation(
		'webhooks.listWebhookSubscriptions',
		'GET',
		'/v3/webhook-subscriptions',
		z.strictObject({}),
		outputListWebhookSubscriptionsResult,
		'List all webhook subscriptions.',
		'read',
	),
	'webhooks.getWebhookSubscription': operation(
		'webhooks.getWebhookSubscription',
		'GET',
		'/v3/webhook-subscriptions/{subscriptionId}',
		z.strictObject({
			subscriptionId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputWebhookSubscriptionResponse,
		'Get a webhook subscription by ID.',
		'read',
	),
	'webhooks.updateWebhookSubscription': operation(
		'webhooks.updateWebhookSubscription',
		'PUT',
		'/v3/webhook-subscriptions/{subscriptionId}',
		z.strictObject({
			subscriptionId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputUpdateWebhookSubscriptionRequest,
		}),
		outputWebhookSubscriptionResponse,
		'Update a webhook subscription.',
		'destructive',
	),
	'webhooks.deleteWebhookSubscription': operation(
		'webhooks.deleteWebhookSubscription',
		'DELETE',
		'/v3/webhook-subscriptions/{subscriptionId}',
		z.strictObject({
			subscriptionId: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		z.object({ status: z.literal(204) }),
		'Delete a webhook subscription.',
		'destructive',
	),
	'calls.listCallVoice': operation(
		'calls.listCallVoice',
		'GET',
		'/v3/phone-numbers/{phoneNumber}/call-voice',
		z.strictObject({
			phoneNumber: z
				.string()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			cursor: z.string().optional(),
			limit: z.int().min(1).max(100).optional(),
		}),
		outputListCallVoiceResult,
		'List carrier (BYOC) voice calls for a phone number.',
		'read',
	),
	'calls.getCallVoice': operation(
		'calls.getCallVoice',
		'GET',
		'/v3/call-voice/{callVoiceId}',
		z.strictObject({
			callVoiceId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputCallVoiceRecord,
		'Get a carrier (BYOC) voice call by ID.',
		'read',
	),
	'capabilities.checkImessageCapability': operation(
		'capabilities.checkImessageCapability',
		'POST',
		'/v3/capability/check_imessage',
		z.strictObject({ body: inputHandleCheckRequest }),
		outputHandleCheckResponse,
		'Check iMessage capability.',
		'read',
	),
	'capabilities.checkRcsCapability': operation(
		'capabilities.checkRcsCapability',
		'POST',
		'/v3/capability/check_rcs',
		z.strictObject({ body: inputHandleCheckRequest }),
		outputHandleCheckResponse,
		'Check RCS capability.',
		'read',
	),
	'contactCard.get': operation(
		'contactCard.get',
		'GET',
		'/v3/contact_card',
		z.strictObject({ phone_number: z.string().optional() }),
		outputGetContactCardResponse,
		'Get contact cards.',
		'read',
	),
	'contactCard.setup': operation(
		'contactCard.setup',
		'POST',
		'/v3/contact_card',
		z.strictObject({ body: inputSetContactCardRequest }),
		outputSetContactCardResponse,
		'Setup contact card.',
		'destructive',
	),
	'contactCard.update': operation(
		'contactCard.update',
		'PATCH',
		'/v3/contact_card',
		z.strictObject({
			phone_number: z.string(),
			body: inputUpdateContactCardRequest,
		}),
		outputSetContactCardResponse,
		'Update contact card.',
		'destructive',
	),
	'location.requestChatLocation': operation(
		'location.requestChatLocation',
		'POST',
		'/v3/chats/{chatId}/location/request',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputLocationRequestResponse,
		'Request location sharing.',
		'destructive',
	),
	'location.getChat': operation(
		'location.getChat',
		'GET',
		'/v3/chats/{chatId}/location',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
		}),
		outputGetChatLocationResponse,
		'Get location data.',
		'read',
	),
	'location.stopChatLocationSharing': operation(
		'location.stopChatLocationSharing',
		'DELETE',
		'/v3/chats/{chatId}/location',
		z.strictObject({
			chatId: z
				.uuid()
				.refine(
					(value) => value !== '' && value !== '.' && value !== '..',
					'Invalid path parameter',
				),
			body: inputStopChatLocationSharingRequest,
		}),
		outputStopChatLocationSharingResponse,
		'Stop location sharing.',
		'destructive',
	),
};
export const linqEndpoints = {
	chats: {
		create: operations['chats.create'].endpoint,
		list: operations['chats.list'].endpoint,
		get: operations['chats.get'].endpoint,
		update: operations['chats.update'].endpoint,
		addParticipant: operations['chats.addParticipant'].endpoint,
		removeParticipant: operations['chats.removeParticipant'].endpoint,
		leave: operations['chats.leave'].endpoint,
		startTyping: operations['chats.startTyping'].endpoint,
		stopTyping: operations['chats.stopTyping'].endpoint,
		setChatBackground: operations['chats.setChatBackground'].endpoint,
		removeChatBackground: operations['chats.removeChatBackground'].endpoint,
		markChatAsRead: operations['chats.markChatAsRead'].endpoint,
		shareContactWithChat: operations['chats.shareContactWithChat'].endpoint,
	},
	messages: {
		send: operations['messages.send'].endpoint,
		sendMessageToChat: operations['messages.sendMessageToChat'].endpoint,
		list: operations['messages.list'].endpoint,
		getMessageThread: operations['messages.getMessageThread'].endpoint,
		sendVoiceMemoToChat: operations['messages.sendVoiceMemoToChat'].endpoint,
		get: operations['messages.get'].endpoint,
		edit: operations['messages.edit'].endpoint,
		delete: operations['messages.delete'].endpoint,
		updateIMessageAppCard:
			operations['messages.updateIMessageAppCard'].endpoint,
		sendReaction: operations['messages.sendReaction'].endpoint,
		updateStickerPlacement:
			operations['messages.updateStickerPlacement'].endpoint,
	},
	polls: {
		create: operations['polls.create'].endpoint,
		addPollOptions: operations['polls.addPollOptions'].endpoint,
		castPollVote: operations['polls.castPollVote'].endpoint,
		get: operations['polls.get'].endpoint,
	},
	attachments: {
		requestUpload: operations['attachments.requestUpload'].endpoint,
		get: operations['attachments.get'].endpoint,
		delete: operations['attachments.delete'].endpoint,
	},
	phoneNumbers: {
		list: operations['phoneNumbers.list'].endpoint,
		getAvailableNumber: operations['phoneNumbers.getAvailableNumber'].endpoint,
		update: operations['phoneNumbers.update'].endpoint,
		startReputationAudit:
			operations['phoneNumbers.startReputationAudit'].endpoint,
		getReputationAudit: operations['phoneNumbers.getReputationAudit'].endpoint,
	},
	blockedHandles: {
		list: operations['blockedHandles.list'].endpoint,
		blockHandle: operations['blockedHandles.blockHandle'].endpoint,
		unblockHandle: operations['blockedHandles.unblockHandle'].endpoint,
	},
	paymentRequests: {
		create: operations['paymentRequests.create'].endpoint,
		list: operations['paymentRequests.list'].endpoint,
		get: operations['paymentRequests.get'].endpoint,
		cancel: operations['paymentRequests.cancel'].endpoint,
	},
	payments: {
		getPaymentProvider: operations['payments.getPaymentProvider'].endpoint,
		create: operations['payments.create'].endpoint,
		get: operations['payments.get'].endpoint,
		cancel: operations['payments.cancel'].endpoint,
	},
	experiences: {
		list: operations['experiences.list'].endpoint,
		get: operations['experiences.get'].endpoint,
	},
	paymentHandles: {
		getPaymentHandleConnection:
			operations['paymentHandles.getPaymentHandleConnection'].endpoint,
		revokePaymentHandleConnection:
			operations['paymentHandles.revokePaymentHandleConnection'].endpoint,
	},
	webhooks: {
		listWebhookEvents: operations['webhooks.listWebhookEvents'].endpoint,
		createWebhookSubscription:
			operations['webhooks.createWebhookSubscription'].endpoint,
		listWebhookSubscriptions:
			operations['webhooks.listWebhookSubscriptions'].endpoint,
		getWebhookSubscription:
			operations['webhooks.getWebhookSubscription'].endpoint,
		updateWebhookSubscription:
			operations['webhooks.updateWebhookSubscription'].endpoint,
		deleteWebhookSubscription:
			operations['webhooks.deleteWebhookSubscription'].endpoint,
	},
	calls: {
		listCallVoice: operations['calls.listCallVoice'].endpoint,
		getCallVoice: operations['calls.getCallVoice'].endpoint,
	},
	capabilities: {
		checkImessageCapability:
			operations['capabilities.checkImessageCapability'].endpoint,
		checkRcsCapability: operations['capabilities.checkRcsCapability'].endpoint,
	},
	contactCard: {
		get: operations['contactCard.get'].endpoint,
		setup: operations['contactCard.setup'].endpoint,
		update: operations['contactCard.update'].endpoint,
	},
	location: {
		requestChatLocation: operations['location.requestChatLocation'].endpoint,
		getChat: operations['location.getChat'].endpoint,
		stopChatLocationSharing:
			operations['location.stopChatLocationSharing'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const linqEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const linqEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const linqEndpointInputSchemas = project('input');
export const linqEndpointOutputSchemas = project('output');
