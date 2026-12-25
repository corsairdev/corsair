import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// Ids come back as text or numbers, depending on the call. Both are taken as input.
const id = z.union([z.string().min(1), z.number()]);
// A day that the calendar does not have, such as 2027-02-30, is refused.
const when = z.string().refine((text) => {
	const day =
		/^(?<year>\d{4})-(?<month>\d\d)-(?<date>\d\d)/.exec(text)?.groups ??
		/^(?<month>\d\d)-(?<date>\d\d)-(?<year>\d{4})/.exec(text)?.groups;
	if (!day) return true;
	const { year, month, date } = day;
	const real = new Date(
		Date.UTC(Number(year), Number(month) - 1, Number(date)),
	);
	return (
		real.getUTCMonth() + 1 === Number(month) &&
		real.getUTCDate() === Number(date)
	);
}, 'This day does not exist');
// The vendor leaves the shape of these objects open: customers and integrations name the keys.
const map = z.record(z.string(), z.json());

const layoutInput = z.strictObject({
	caption: z.string().optional(),
	imageSubtitle: z
		.string()
		.optional()
		.describe(
			'Secondary text overlaid on the preview image. Requires imageUrl.',
		),
	imageTitle: z
		.string()
		.optional()
		.describe('Text overlaid on the preview image. Requires imageUrl.'),
	imageUrl: z
		.string()
		.optional()
		.describe(
			'HTTPS preview image fetched by the worker and sent as a hidden card attachment. JPEG, PNG, HEIC, HEIF, and WebP are supported up to 10 MB.',
		),
	subcaption: z.string().optional(),
	summary: z
		.string()
		.optional()
		.describe(
			'Fallback text used in notifications and non-rendering surfaces.',
		),
	trailingCaption: z.string().optional(),
	trailingSubcaption: z.string().optional(),
});
const replyToInput = z.strictObject({
	message_handle: z
		.string()
		.describe('Public handle of the immediate parent message'),
	part_index: z
		.number()
		.optional()
		.describe(
			'Advanced override for a known part of a multipart target. Omit this in normal reply requests and never guess it; requests default to 0.',
		),
});
const textFormattingInput = z.strictObject({
	length: z.number(),
	start: z.number(),
	styles: z.array(z.enum(['bold', 'italic', 'underline', 'strikethrough'])),
});
const appCardRecord = z.looseObject({
	appName: z.string().nullish(),
	extensionBundleId: z.string().nullish(),
	layout: z
		.looseObject({
			caption: z.string().nullish(),
			imageSubtitle: z.string().nullish(),
			imageTitle: z.string().nullish(),
			imageUrl: z.string().nullish(),
			subcaption: z.string().nullish(),
			summary: z.string().nullish(),
			trailingCaption: z.string().nullish(),
			trailingSubcaption: z.string().nullish(),
		})
		.nullish(),
	teamId: z.string().nullish(),
	url: z.string().nullish(),
	appStoreId: z.number().nullish(),
	fallbackText: z.string().nullish(),
	interactive: z.boolean().nullish(),
	sessionIdentifier: z.string().nullish(),
	updateMessageHandle: z.string().nullish(),
});
const appCardRecord2 = z.looseObject({
	balloonBundleId: z.string().nullish(),
	extensionBundleId: z.string().nullish(),
	revision: z.number().nullish(),
	sessionIdentifier: z.string().nullish(),
	teamId: z.string().nullish(),
	url: z.string().nullish(),
});
const locationRecord = z.looseObject({
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
	accuracy: z.number().nullish(),
	altitude: z.number().nullish(),
	duration: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const processingRecord = z.looseObject({
	state: z.string().nullish(),
	retry_pending: z.boolean().nullish(),
	revision: z.number().nullish(),
});
const replyToRecord = z.looseObject({
	message_handle: z.string().nullish(),
	part_index: z.number().nullish(),
});
const threadOriginatorRecord = z.looseObject({
	message_handle: z.string().nullish(),
	part: z.string().nullish(),
});
const voiceMemoTranscriptionRecord = z.looseObject({
	status: z.string().nullish(),
	text: z.string().nullish(),
});
const dataRecord = z.looseObject({
	accountEmail: z.string().nullish(),
	content: z.string().nullish(),
	date_sent: z.string().nullish(),
	date_updated: z.string().nullish(),
	error_code: z.number().nullish(),
	error_detail: z.string().nullish(),
	error_key: z.string().nullish(),
	error_message: z.string().nullish(),
	error_reason: z.string().nullish(),
	from_number: z.string().nullish(),
	group_display_name: z.string().nullish(),
	group_id: z.string().nullish(),
	is_outbound: z.boolean().nullish(),
	is_reaction: z.boolean().nullish(),
	location: locationRecord.nullish(),
	media_url: z.string().nullish(),
	message_handle: z.string().nullish(),
	message_type: z.string().nullish(),
	number: z.string().nullish(),
	opted_out: z.boolean().nullish(),
	participants: z.array(z.string()).nullish(),
	plan: z.string().nullish(),
	processing: processingRecord.nullish(),
	reaction_removed: z.boolean().nullish(),
	reaction_target_guid: z.string().nullish(),
	reaction_target_message_handle: z.string().nullish(),
	reaction_target_part: z.number().nullish(),
	reaction_type: z.string().nullish(),
	reply_to: replyToRecord.nullish(),
	seat_id: z.string().nullish(),
	send_style: z.string().nullish(),
	sendblue_number: z.string().nullish(),
	sender_email: z.string().nullish(),
	service: z.string().nullish(),
	status: z.string().nullish(),
	thread_originator: threadOriginatorRecord.nullish(),
	to_number: z.string().nullish(),
	voice_memo_transcription: voiceMemoTranscriptionRecord.nullish(),
	was_downgraded: z.boolean().nullish(),
});
const groupPhotoRecord = z.looseObject({
	photo_guid: z.string().nullish(),
	url: z.string().nullish(),
});
const contactRecord = z.looseObject({
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	companyName: z.string().nullish(),
	sendblueNumber: z.string().nullish(),
	assignedToEmail: z.string().nullish(),
	customVariables: map.nullish(),
	assigned_to_email: z.string().nullish(),
	company_name: z.string().nullish(),
	contact_id: z.string().nullish(),
	created_at: z.string().nullish(),
	custom_variables: z.record(z.string(), z.string().nullable()).nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	opt_out: z.boolean().nullish(),
	phone: z.string().nullish(),
	sendblue_number: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
	verified: z.boolean().nullish(),
});
const contactRecord2 = z.looseObject({
	created_at: z.string().nullish(),
	phone_number: z.string().nullish(),
	updated_at: z.string().nullish(),
	verification_status: z.string().nullish(),
	verified: z.boolean().nullish(),
});
const lineRecord = z.looseObject({
	phone_number: z.string().nullish(),
	type: z.string().nullish(),
});
const locationRecord2 = z.looseObject({
	accuracy: z.number().nullish(),
	address: z.string().nullish(),
	altitude: z.number().nullish(),
	expiresAt: z.string().nullish(),
	latitude: z.number().nullish(),
	locationType: z.string().nullish(),
	longitude: z.number().nullish(),
	refreshError: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const billingRecord = z.looseObject({
	model: z.string().nullish(),
	current_line_count: z.number().nullish(),
	new_quantity: z.number().nullish(),
	line_minimum: z.number().nullish(),
	subscription_id: z.string().nullish(),
	subscription_item_id: z.string().nullish(),
	quantity: z.number().nullish(),
});
const dataRecord2 = z.looseObject({
	hasProfile: z.boolean().nullish(),
	sharingEnabled: z.boolean().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	displayName: z.string().nullish(),
	hasPhoto: z.boolean().nullish(),
	publishRecordPresent: z.boolean().nullish(),
});
const seatsListRecord = z.looseObject({
	account: z.string().nullish(),
	created_at: z.string().nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	forwarding_number: z.string().nullish(),
	last_name: z.string().nullish(),
	seat_id: z.string().nullish(),
});
const deliveryTargetRecord = z.looseObject({
	code: z.string().nullish(),
	pool_number: z.string().nullish(),
	sms_deep_link: z.string().nullish(),
});
const callCompletedRecord = z.looseObject({
	url: z.string().nullish(),
	sendblue_numbers: z.array(z.string()).nullish(),
});
const webhooksRecord = z.looseObject({
	call_completed: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	call_log: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	contact_created: z
		.array(z.union([z.string(), callCompletedRecord]))
		.nullish(),
	contact_profile: z
		.array(z.union([z.string(), callCompletedRecord]))
		.nullish(),
	inbound_call: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	line_assigned: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	line_blocked: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	outbound: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	receive: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	signingMode: z.string().nullish(),
	typing_indicator: z
		.array(z.union([z.string(), callCompletedRecord]))
		.nullish(),
	verify: z.array(z.union([z.string(), callCompletedRecord])).nullish(),
	voice_memo_transcription: z
		.array(z.union([z.string(), callCompletedRecord]))
		.nullish(),
});

export const sendblueEndpointInputSchemas = {
	'messages.send': z.strictObject({
		idempotency_key: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'Your own key for this one send, such as a UUID. Sending the same request again with it returns the first message instead of a second one.',
			),
		number: z.string().describe('Recipient phone number in E.164 format'),
		app_card: z
			.strictObject({
				appName: z.string(),
				extensionBundleId: z.string().min(1),
				layout: layoutInput.describe(
					"Visible card fields mirroring Apple's MSMessageTemplateLayout.",
				),
				teamId: z.string().min(1),
				url: z
					.string()
					.describe(
						'URL delivered to the iMessage extension on tap. HTTPS URLs are limited to 2048 characters; data URLs carrying inline app state are limited to 16384.',
					),
				appStoreId: id
					.optional()
					.describe(
						'Optional numeric App Store ID for recipients without the extension.',
					),
				fallbackText: z
					.string()
					.optional()
					.describe(
						'Fallback text for notifications and surfaces that cannot render the card.',
					),
				interactive: z
					.boolean()
					.optional()
					.describe(
						"Use Apple's live layout when the extension is installed; false always sends the static template layout.",
					),
				sessionIdentifier: z
					.string()
					.optional()
					.describe(
						'Optional caller-supplied App Card session UUID. Generated automatically when omitted.',
					),
			})
			.optional()
			.describe(
				"A Sendblue App Card rendered with Apple's Messages framework. App Cards require a V2 Mac line and an iMessage-capable recipient; they never fall back to SMS.",
			),
		content: z
			.string()
			.optional()
			.describe(
				'Message text content. Optional when media_url or app_card is provided.',
			),
		from_number: z
			.string()
			.optional()
			.describe(
				'Your registered Sendblue phone number in E.164 format. Optional on dedicated and enterprise ordinary direct sends; automatic capacity-aware selection requires account enablement. Required on free shared-line plans.',
			),
		media_url: z
			.string()
			.optional()
			.describe('URL of media file to send (images, videos, etc.)'),
		pre_reply_override: z
			.boolean()
			.optional()
			.describe(
				'Let one otherwise-blocked message through to a contact who has not replied yet, once per contact per line per day. Must be the boolean true.',
			),
		reply_to: replyToInput
			.optional()
			.describe(
				'Optional inline-reply target. This may be combined with app_card; the resulting App Card is sent as an inline reply to the target.',
			),
		seat_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Optional. Identifies the seat (user) sending the message so the message is attributed to a specific rep. Accepts either the seat UUID or the Firebase Auth subject.',
			),
		send_style: z
			.enum([
				'celebration',
				'shooting_star',
				'fireworks',
				'lasers',
				'love',
				'confetti',
				'balloons',
				'spotlight',
				'echo',
				'invisible',
				'gentle',
				'loud',
				'slam',
			])
			.optional()
			.describe('The iMessage expressive message style'),
		status_callback: z
			.string()
			.optional()
			.describe('Webhook URL that receives message status updates'),
		text_formatting: z
			.array(textFormattingInput)
			.optional()
			.describe(
				'Optional additive native text styles indexed in UTF-16 code units of the exact submitted content. Empty array retains the ordinary plain-text path. Ranges cannot split surrogate pairs.',
			),
	}),
	'messages.sendCarousel': z.strictObject({
		idempotency_key: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'Your own key for this one send, such as a UUID. Sending the same request again with it returns the first message instead of a second one.',
			),
		from_number: z
			.string()
			.describe(
				'Your Sendblue phone number in E.164 format (Mac line for 1:1; V3 Mac line for group carousels)',
			),
		media_urls: z
			.array(z.string())
			.describe('Array of HTTPS image URLs to send as a carousel (2-20 items)'),
		content: z
			.string()
			.optional()
			.describe('Optional caption; formatting ranges index this exact text.'),
		group_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Existing group ID for a group carousel (requires a V3 Mac line; mutually exclusive with number)',
			),
		number: z
			.string()
			.optional()
			.describe(
				'Recipient phone number in E.164 format for a 1:1 carousel (mutually exclusive with group_id/numbers)',
			),
		numbers: z
			.array(z.string())
			.optional()
			.describe(
				'Array of recipient phone numbers in E.164 format for a group carousel (requires a V3 Mac line; mutually exclusive with number)',
			),
		reply_to: replyToInput
			.optional()
			.describe(
				'Immediate parent of an iMessage inline reply. The target must belong to the same account, conversation, and sending line.',
			),
		seat_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Optional. Identifies the seat (user) sending the carousel so it is attributed to a specific rep. Accepts either the seat UUID or the Firebase Auth subject.',
			),
		send_style: z
			.enum([
				'celebration',
				'shooting_star',
				'fireworks',
				'lasers',
				'love',
				'confetti',
				'balloons',
				'spotlight',
				'echo',
				'invisible',
				'gentle',
				'loud',
				'slam',
			])
			.optional()
			.describe('The iMessage expressive message style'),
		status_callback: z
			.string()
			.optional()
			.describe('Webhook URL that receives message status updates'),
		text_formatting: z
			.array(textFormattingInput)
			.optional()
			.describe(
				'Optional additive native text styles indexed in UTF-16 code units of the exact submitted content. Empty array retains the ordinary plain-text path. Ranges cannot split surrogate pairs.',
			),
	}),
	'messages.updateAppCard': z.strictObject({
		message_handle: z.string().describe('message_handle of the message'),
		fallback_text: z
			.string()
			.optional()
			.describe(
				'Replacement fallback text for notifications and non-rendering surfaces.',
			),
		idempotency_key: z
			.string()
			.optional()
			.describe(
				'Reusing this key for the same App Card target returns the original update instead of sending again.',
			),
		interactive: z.boolean().optional(),
		layout: layoutInput
			.optional()
			.describe(
				"Visible card fields mirroring Apple's MSMessageTemplateLayout.",
			),
		send_style: z
			.enum([
				'celebration',
				'shooting_star',
				'fireworks',
				'lasers',
				'love',
				'confetti',
				'balloons',
				'spotlight',
				'echo',
				'invisible',
				'gentle',
				'loud',
				'slam',
			])
			.optional()
			.describe('The iMessage expressive message style for this update.'),
		url: z.string().optional(),
	}),
	'messages.list': z.strictObject({
		account_email: z.string().optional().describe('Filter by account email'),
		created_at_gte: when
			.optional()
			.describe('Filter messages created after this date (ISO 8601 format)'),
		created_at_lte: when
			.optional()
			.describe('Filter messages created before this date (ISO 8601 format)'),
		from_number: z
			.string()
			.optional()
			.describe('Filter by sender phone number'),
		group_id: z.string().min(1).optional().describe('Filter by group ID'),
		is_outbound: z
			.enum(['true', 'false'])
			.optional()
			.describe(
				'Filter by message direction. Use false to get inbound messages (messages sent TO your Sendblue number).',
			),
		limit: z
			.number()
			.optional()
			.describe('Maximum number of messages to return'),
		message_type: z
			.enum(['message', 'group'])
			.optional()
			.describe(
				'Filter by message type (1:1 vs group chat). Only accepts message or group. Common mistake: This is NOT for filtering inbound vs outbound messages. Use is_outbound parameter instead.',
			),
		number: z
			.string()
			.optional()
			.describe('Filter by any phone number (from or to)'),
		offset: z
			.number()
			.optional()
			.describe(
				'Number of messages to skip, at most 1,000,000; a larger value is rejected with 400. To read deep history, narrow the range with created_at_gte / created_at_lte instead of paging deeper.',
			),
		order_by: z
			.enum(['createdAt', 'updatedAt', 'sentAt'])
			.optional()
			.describe('Field to order messages by'),
		order_direction: z.enum(['asc', 'desc']).optional().describe('Sort order'),
		sendblue_number: z
			.string()
			.optional()
			.describe('Filter by Sendblue phone number'),
		sent_at_gte: when
			.optional()
			.describe('Filter messages sent after this date (ISO 8601 format)'),
		sent_at_lte: when
			.optional()
			.describe('Filter messages sent before this date (ISO 8601 format)'),
		service: z
			.enum(['iMessage', 'SMS', 'RCS'])
			.optional()
			.describe('Filter by service type'),
		status: z
			.enum([
				'REGISTERED',
				'PENDING',
				'DECLINED',
				'QUEUED',
				'ACCEPTED',
				'SENT',
				'DELIVERED',
				'ERROR',
				'RECEIVED',
				'SUCCESS',
			])
			.optional()
			.describe('Filter by message status'),
		to_number: z
			.string()
			.optional()
			.describe('Filter by recipient phone number'),
		updated_at_gte: when
			.optional()
			.describe('Filter messages updated after this date (ISO 8601 format)'),
		updated_at_lte: when
			.optional()
			.describe('Filter messages updated before this date (ISO 8601 format)'),
	}),
	'messages.get': z.strictObject({
		message_id: z.string().min(1).describe('message_handle of the message'),
	}),
	'messages.getStatus': z.strictObject({
		handle: z
			.string()
			.describe(
				'The message handle of the message you want to check status for',
			),
	}),
	'messages.remove': z.strictObject({
		message_handle: z.string().describe('message_handle of the message'),
	}),
	'messages.react': z.strictObject({
		from_number: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
		message_handle: z
			.string()
			.describe('Main message_handle of a message you received'),
		reaction: z
			.string()
			.describe(
				'love, like, dislike, laugh, emphasize, question or one emoji. Put - in front to take it back.',
			),
		part_index: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Which part of a multi-part message. Default 0.'),
	}),
	'messages.markRead': z.strictObject({
		number: z
			.string()
			.describe('Phone number of the other person, such as +14155559876'),
		from_number: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
	}),
	'messages.setTyping': z.strictObject({
		from_number: z
			.string()
			.describe(
				'The Sendblue phone number you want to send the typing indicator from (E.164 format). This should be the number you use to send messages.',
			),
		number: z
			.string()
			.describe(
				'The number you want to send a typing indicator to (E.164 format)',
			),
		max_duration_ms: z
			.number()
			.optional()
			.describe(
				'Optional maximum duration for a start indicator, in milliseconds.',
			),
		state: z
			.enum(['start', 'stop'])
			.optional()
			.describe(
				'Optional typing state. Defaults to a start indicator when omitted.',
			),
	}),
	'messages.requestLocation': z.strictObject({
		from_number: z
			.string()
			.describe('Your supported Sendblue number in E.164 format'),
		number: z.string().describe('Recipient phone number in E.164 format'),
	}),
	'groups.sendMessage': z.strictObject({
		idempotency_key: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'Your own key for this one send, such as a UUID. Sending the same request again with it returns the first message instead of a second one.',
			),
		from_number: z
			.string()
			.describe(
				'The phone number to send from. Must be one of your registered Sendblue phone numbers in E.164 format. Without this parameter, the message will fail to send.',
			),
		content: z.string().optional().describe('Message text content'),
		group_id: z
			.string()
			.min(1)
			.optional()
			.describe('Unique identifier for an existing group'),
		media_url: z
			.string()
			.optional()
			.describe(
				'URL of a single media file to send (mutually exclusive with media_urls)',
			),
		media_urls: z
			.array(z.string())
			.optional()
			.describe(
				'Array of 2–20 HTTPS media URLs to send as a single swipeable iMessage group carousel (requires a V3 Mac line; mutually exclusive with media_url)',
			),
		numbers: z
			.array(z.string())
			.optional()
			.describe('Array of recipient phone numbers in E.164 format'),
		reply_to: replyToInput
			.optional()
			.describe(
				'Immediate parent of an iMessage inline reply. The target must belong to the same account, conversation, and sending line.',
			),
		seat_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Optional. Identifies the seat (user) sending the group message so it is attributed to a specific rep. Accepts either the seat UUID or the Firebase Auth subject.',
			),
		text_formatting: z
			.array(textFormattingInput)
			.optional()
			.describe(
				'Optional additive native text styles indexed in UTF-16 code units of the exact submitted content. Empty array retains the ordinary plain-text path. Ranges cannot split surrogate pairs.',
			),
	}),
	'groups.get': z.strictObject({ group_id: z.string().min(1) }),
	'groups.addMember': z.strictObject({
		group_id: z.string().min(1).describe('Group identifier'),
		number: z
			.string()
			.describe(
				'External participant to add or remove, in E.164 format (or an iMessage email address). An account may also add a different active dedicated Sendblue line currently assigned to that same account, with explicit from_number.',
			),
		from_number: z
			.string()
			.optional()
			.describe(
				'The Sendblue line to act from. It must belong to the account and already be a participant of the group. Free API accounts must provide it. It is also required for every account-owned line addition.',
			),
	}),
	'groups.removeMember': z.strictObject({
		group_id: z.string().min(1).describe('Group identifier'),
		number: z
			.string()
			.describe(
				'External participant to add or remove, in E.164 format (or an iMessage email address). An account may also add a different active dedicated Sendblue line currently assigned to that same account, with explicit from_number.',
			),
		from_number: z
			.string()
			.optional()
			.describe(
				'The Sendblue line to act from. It must belong to the account and already be a participant of the group. Free API accounts must provide it. It is also required for every account-owned line addition.',
			),
	}),
	'groups.rename': z.strictObject({
		group_id: z.string().min(1),
		group_name: z
			.string()
			.nullable()
			.describe(
				'New group name; whitespace-only values are rejected, while null or an empty string clears it',
			),
		from_number: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Sendblue line that must perform the change; it must have an iMessage mapping for this group, and no other line is used if it cannot act. Omit or pass null for automatic selection',
			),
	}),
	'groups.setPhoto': z.strictObject({
		group_id: z.string().min(1),
		photo_url: z
			.string()
			.nullable()
			.describe(
				'Direct, publicly resolvable https URL of the image to set (JPEG, PNG, or GIF, at most 5 MB and 25 million aggregate decoded pixels; redirects are not followed); null clears the group photo',
			),
		from_number: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Sendblue line that must perform the change; it must have an iMessage mapping for this group, and no other line is used if it cannot act. Omit or pass null for automatic selection',
			),
	}),
	'contacts.list': z.strictObject({
		cid: z.string().optional().describe('Only the contact with this ID'),
		created_at_gte: when
			.optional()
			.describe(
				'Filter contacts created at or after this ISO 8601 timestamp (event recovery)',
			),
		cursor: z
			.string()
			.optional()
			.describe('next_cursor from the previous page'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Contacts per page. Default 100.'),
		phone_number: z.string().optional().describe('Filter by phone number'),
	}),
	'contacts.get': z.strictObject({
		phone_number: z.string().describe('Phone number, such as +14155551234'),
	}),
	'contacts.count': z.strictObject({}),
	'contacts.lookup': z.strictObject({ phone_numbers: z.array(z.string()) }),
	'contacts.create': z.strictObject({
		number: z
			.string()
			.describe("Contact's phone number in E.164 format (preferred)"),
		assigned_to_email: z
			.string()
			.optional()
			.describe('Email of assigned user (preferred)'),
		custom_variables: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Custom key-value pairs. Keys are human-readable labels; new labels are auto-created.',
			),
		email: z
			.string()
			.nullable()
			.optional()
			.describe("The contact's own email address, or null"),
		first_name: z
			.string()
			.optional()
			.describe("Contact's first name (preferred)"),
		last_name: z
			.string()
			.optional()
			.describe("Contact's last name (preferred)"),
		sendblue_number: z
			.string()
			.optional()
			.describe('Associated Sendblue phone number to send with (preferred)'),
		tags: z.array(z.string()).optional().describe('Tags for the contact'),
	}),
	'contacts.createMany': z.strictObject({
		contacts: z.array(
			z.strictObject({
				phone: z.string().describe('Phone number in E.164 format'),
				company_name: z.string().optional().describe('Company name'),
				custom_variables: z
					.record(z.string(), z.string())
					.optional()
					.describe(
						'Custom key-value pairs. Keys are human-readable labels; new labels are auto-created.',
					),
				email: z
					.string()
					.nullable()
					.optional()
					.describe(
						"Contact's own email address. Enabled accounts may send a valid address or null. Surrounding whitespace is trimmed. Blank strings and unknown.com addresses are invalid. Disabled accounts and unavailable feature checks ignore this field.",
					),
				first_name: z.string().optional().describe("Contact's first name"),
				last_name: z.string().optional().describe("Contact's last name"),
				tags: z.array(z.string()).optional(),
			}),
		),
	}),
	'contacts.update': z.strictObject({
		phone_number: z.string().describe('Phone number, such as +14155551234'),
		assigned_to_email: z
			.string()
			.optional()
			.describe('Email of assigned user (preferred)'),
		company_name: z.string().optional().describe('Company name (preferred)'),
		custom_variables: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Custom key-value pairs. Merged with existing variables (not replaced).',
			),
		email: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Contact's own email address. For enabled accounts, send a valid address to set it or null to clear it. Omit the field to preserve its value. Blank strings and unknown.com addresses are invalid.",
			),
		first_name: z
			.string()
			.optional()
			.describe("Contact's first name (preferred)"),
		last_name: z
			.string()
			.optional()
			.describe("Contact's last name (preferred)"),
		sendblue_number: z
			.string()
			.optional()
			.describe('Associated Sendblue phone number (preferred)'),
	}),
	'contacts.setTags': z.strictObject({
		phone_number: z.string().describe('Phone number, such as +14155551234'),
		tags: z
			.array(z.string())
			.describe(
				'All tags the contact should have. An empty list removes every tag.',
			),
	}),
	'contacts.remove': z.strictObject({
		phone_number: z.string().describe('Phone number, such as +14155551234'),
	}),
	'contacts.removeMany': z.strictObject({
		contact_ids: z
			.array(z.string().min(1))
			.describe('Array of phone numbers in E.164 format to delete'),
	}),
	'contacts.setOptOut': z.strictObject({
		number: z.string().describe('Phone number in E.164 format'),
		opted_out: z
			.boolean()
			.optional()
			.describe('Set to false to opt the contact back in (defaults to true)'),
	}),
	'contacts.sendVerification': z.strictObject({
		number: z.string().describe('Phone number to verify'),
	}),
	'verifiedContacts.list': z.strictObject({}),
	'verifiedContacts.get': z.strictObject({
		phone_number: z.string().describe('Phone number, such as +14155551234'),
	}),
	'verifiedContacts.create': z.strictObject({
		phone_number: z
			.string()
			.describe(
				'Contact phone number. E.164 is recommended; US local numbers are accepted.',
			),
	}),
	'lookups.checkImessage': z.strictObject({
		number: z
			.string()
			.describe(
				'The phone number in E.164 format or email address to evaluate',
			),
	}),
	'lookups.checkCapabilities': z.strictObject({
		number: z.string().describe('Recipient phone number in E.164 format.'),
		from_number: z
			.string()
			.optional()
			.describe('Dedicated Sendblue number in E.164 format.'),
	}),
	'lookups.checkRcs': z.strictObject({
		from_number: z
			.string()
			.describe('Dedicated Sendblue number in E.164 format.'),
		number: z.string().describe('Recipient phone number in E.164 format.'),
	}),
	'locations.list': z.strictObject({
		from_number: z.string().describe('Your Sendblue number in E.164 format'),
	}),
	'locations.get': z.strictObject({
		number: z
			.string()
			.describe('Phone number of the other person, such as +14155559876'),
		from_number: z.string().describe('Your Sendblue number in E.164 format'),
	}),
	'media.upload': z.strictObject({ file: FileInputSchema }),
	'media.uploadFromUrl': z.strictObject({
		media_url: z.string().describe('URL of the media file to upload'),
	}),
	'lines.listStates': z.strictObject({}),
	'lines.getUsage': z.strictObject({}),
	'lines.getContactStatus': z.strictObject({
		number: z
			.string()
			.describe(
				'Contact phone number (E.164 format). Formatted phone numbers are converted to E.164; email addresses are not supported.',
			),
		sendblue_number: z
			.string()
			.describe(
				'Your Sendblue phone number (E.164 format). Old lines still available during a replacement grace period are also supported.',
			),
	}),
	'lines.listAreaCodes': z.strictObject({}),
	'lines.previewAdd': z.strictObject({}),
	'lines.add': z.strictObject({
		preview_token: z
			.string()
			.describe(
				'preview_token from the preview call. It works once, for 10 minutes.',
			),
	}),
	'lines.previewRemove': z.strictObject({
		phone_number: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
	}),
	'lines.remove': z.strictObject({
		preview_token: z
			.string()
			.describe(
				'preview_token from the preview call. It works once, for 10 minutes.',
			),
	}),
	'lines.getCallForwarding': z.strictObject({
		sendblue_number: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
	}),
	'lines.setCallForwarding': z.strictObject({
		sendblue_number: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
		forwarding_number: z
			.string()
			.describe('Phone number to forward calls to (E.164 or US local format)'),
	}),
	'lines.clearCallForwarding': z.strictObject({
		sendblue_number: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
	}),
	'profiles.get': z.strictObject({
		fromNumber: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
	}),
	'profiles.set': z.strictObject({
		fromNumber: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
		firstName: z
			.string()
			.optional()
			.describe('First name. An empty text clears it.'),
		lastName: z
			.string()
			.optional()
			.describe('Last name. An empty text clears it.'),
		photoUrl: z
			.string()
			.optional()
			.describe('Public address of a JPEG or PNG photo'),
		clearPhoto: z
			.boolean()
			.optional()
			.describe('Remove the photo. Not together with photoUrl.'),
	}),
	'profiles.remove': z.strictObject({
		fromNumber: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
	}),
	'profiles.share': z.strictObject({
		fromNumber: z
			.string()
			.describe('Your Sendblue number, such as +14155551234'),
		toNumber: z
			.string()
			.describe('Phone number of the other person, such as +14155559876'),
	}),
	'seats.list': z.strictObject({
		email: z
			.string()
			.optional()
			.describe('Optional exact-match filter on seat email'),
		limit: z.number().optional().describe('Maximum number of seats to return'),
		offset: z.number().optional().describe('Number of seats to skip'),
	}),
	'seats.get': z.strictObject({ seat_id: z.string().min(1) }),
	'seats.count': z.strictObject({
		email: z
			.string()
			.optional()
			.describe('Optional exact-match filter on seat email'),
	}),
	'seats.create': z.strictObject({
		idempotency_key: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'A new UUID for this change. Use the same one only to repeat the same request.',
			),
		email: z.string(),
		forwarding_number: z
			.string()
			.optional()
			.describe(
				'Individual forwarding destination in E.164 format. Omit to leave it unset.',
			),
		role: z.literal('member').optional(),
		send_invitation: z
			.boolean()
			.optional()
			.describe(
				'Set to false to create the seat without sending an invitation email.',
			),
	}),
	'seats.setForwarding': z.strictObject({
		seat_id: z.string().min(1),
		idempotency_key: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'A new UUID for this change. Use the same one only to repeat the same request.',
			),
		forwarding_number: z
			.string()
			.nullable()
			.describe(
				'Use E.164 format to set the destination or JSON null to clear it.',
			),
	}),
	'settings.setAutoMarkRead': z.strictObject({ auto_mark_read: z.boolean() }),
	'settings.setAutoTyping': z.strictObject({
		auto_typing_indicator: z.boolean(),
	}),
	'verifyServices.list': z.strictObject({}),
	'verifyServices.get': z.strictObject({ service_sid: z.string() }),
	'verifyServices.create': z.strictObject({
		friendly_name: z.string().describe('Name people recognise'),
		code_length: z
			.number()
			.int()
			.min(4)
			.max(8)
			.optional()
			.describe('Length of the code. Default 6.'),
		ttl_seconds: z
			.number()
			.int()
			.min(60)
			.max(3600)
			.optional()
			.describe('How long a check stays open, in seconds. Default 300.'),
		use_customer_lines: z
			.boolean()
			.optional()
			.describe('Use your own numbers before the shared ones. Default false.'),
	}),
	'verifyServices.update': z.strictObject({
		service_sid: z.string(),
		friendly_name: z.string().optional().describe('Name people recognise'),
		code_length: z
			.number()
			.int()
			.min(4)
			.max(8)
			.optional()
			.describe('Length of the code. Default 6.'),
		ttl_seconds: z
			.number()
			.int()
			.min(60)
			.max(3600)
			.optional()
			.describe('How long a check stays open, in seconds. Default 300.'),
		use_customer_lines: z
			.boolean()
			.optional()
			.describe('Use your own numbers before the shared ones. Default false.'),
	}),
	'verifyServices.remove': z.strictObject({ service_sid: z.string() }),
	'verifications.create': z.strictObject({
		service_sid: z.string(),
		to: z.string().describe('Phone number to check, such as +14155551212'),
	}),
	'verifications.get': z.strictObject({
		service_sid: z.string(),
		verification_sid: z.string(),
	}),
	'verifications.list': z.strictObject({
		limit: z.number().optional(),
		offset: z.number().optional(),
		updated_at_gte: when.optional(),
	}),
	'authenticators.list': z.strictObject({}),
	'authenticators.remove': z.strictObject({ secret_id: z.string().min(1) }),
	'sandboxes.list': z.strictObject({}),
	'sandboxes.create': z.strictObject({}),
	'sandboxes.runCommand': z.strictObject({
		sandbox_id: z.string().min(1),
		command: z.string().min(1).max(8192).describe('Shell command to run'),
		cwd: z.string().max(1024).optional().describe('Folder to run in'),
		env: z
			.record(z.string(), z.string())
			.optional()
			.describe('Extra environment variables, up to 64'),
		timeout_ms: z
			.number()
			.int()
			.min(1000)
			.max(50000)
			.optional()
			.describe(
				'Time limit in milliseconds. Default 50000. Start longer work in the background.',
			),
	}),
	'sandboxes.writeFile': z.strictObject({
		sandbox_id: z.string().min(1),
		path: z.string().describe('Full path of the file'),
		content: z
			.string()
			.max(65536)
			.describe('Text to write, up to 65,536 characters'),
	}),
	'sandboxes.readFile': z.strictObject({
		sandbox_id: z.string().min(1),
		path: z.string().describe('Full path of the file'),
	}),
	'sandboxes.remove': z.strictObject({ sandbox_id: z.string().min(1) }),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		webhooks: z
			.array(
				z.strictObject({
					url: z.string().describe('HTTPS address that gets the events'),
					secret: z
						.string()
						.optional()
						.describe('Text Sendblue signs events with'),
					sendblue_numbers: z
						.array(z.string())
						.optional()
						.describe(
							'Only messages received by these lines. For type receive.',
						),
				}),
			)
			.describe('Where to send the events'),
		type: z
			.enum([
				'receive',
				'line_blocked',
				'line_assigned',
				'outbound',
				'typing_indicator',
				'call_log',
				'call_completed',
				'inbound_call',
				'contact_profile',
				'voice_memo_transcription',
				'contact_created',
				'verify',
			])
			.describe('Type of webhook to add'),
	}),
	'webhooks.remove': z.strictObject({
		webhooks: z.array(z.string()).describe('Array of webhook URLs to delete'),
		type: z
			.enum([
				'receive',
				'line_blocked',
				'line_assigned',
				'outbound',
				'typing_indicator',
				'call_log',
				'call_completed',
				'inbound_call',
				'contact_profile',
				'voice_memo_transcription',
				'contact_created',
				'verify',
			])
			.describe('Type of webhook to delete from'),
	}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const sendblueEndpointOutputSchemas = {
	'messages.send': z.looseObject({
		account_email: z.string().nullish(),
		app_card: z.union([appCardRecord, appCardRecord2]).nullish(),
		content: z.string().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		error_code: z.number().nullish(),
		error_key: z.string().nullish(),
		error_message: z.string().nullish(),
		from_number: z.string().nullish(),
		is_outbound: z.boolean().nullish(),
		is_reaction: z.boolean().nullish(),
		location: locationRecord.nullish(),
		media_url: z.string().nullish(),
		message_handle: z.string(),
		message_type: z.string().nullish(),
		number: z.string().nullish(),
		processing: processingRecord.nullish(),
		reaction_removed: z.boolean().nullish(),
		reaction_target_guid: z.string().nullish(),
		reaction_target_message_handle: z.string().nullish(),
		reaction_target_part: z.number().nullish(),
		reaction_type: z.string().nullish(),
		reply_to: replyToRecord.nullish(),
		seat_id: z.string().nullish(),
		send_style: z.string().nullish(),
		sender_email: z.string().nullish(),
		status: z.string().nullish(),
		thread_originator: threadOriginatorRecord.nullish(),
		voice_memo_transcription: voiceMemoTranscriptionRecord.nullish(),
	}),
	'messages.sendCarousel': z.looseObject({
		accountEmail: z.string().nullish(),
		from_number: z.string().nullish(),
		is_outbound: z.boolean().nullish(),
		media_url: z.string().nullish(),
		message_handle: z.string(),
		message_type: z.string().nullish(),
		number: z.string().nullish(),
		reply_to: replyToRecord.nullish(),
		status: z.string().nullish(),
		thread_originator: threadOriginatorRecord.nullish(),
	}),
	'messages.updateAppCard': z.looseObject({
		account_email: z.string().nullish(),
		app_card: z.union([appCardRecord, appCardRecord2]).nullish(),
		content: z.string().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		error_code: z.number().nullish(),
		error_key: z.string().nullish(),
		error_message: z.string().nullish(),
		from_number: z.string().nullish(),
		is_outbound: z.boolean().nullish(),
		is_reaction: z.boolean().nullish(),
		location: locationRecord.nullish(),
		media_url: z.string().nullish(),
		message_handle: z.string(),
		message_type: z.string().nullish(),
		number: z.string().nullish(),
		processing: processingRecord.nullish(),
		reaction_removed: z.boolean().nullish(),
		reaction_target_guid: z.string().nullish(),
		reaction_target_message_handle: z.string().nullish(),
		reaction_target_part: z.number().nullish(),
		reaction_type: z.string().nullish(),
		reply_to: replyToRecord.nullish(),
		seat_id: z.string().nullish(),
		send_style: z.string().nullish(),
		sender_email: z.string().nullish(),
		status: z.string().nullish(),
		thread_originator: threadOriginatorRecord.nullish(),
		voice_memo_transcription: voiceMemoTranscriptionRecord.nullish(),
	}),
	'messages.list': z.looseObject({
		data: z.array(dataRecord),
		pagination: z
			.looseObject({
				hasMore: z.boolean().nullish(),
				limit: z.number().nullish(),
				offset: z.number().nullish(),
				total: z.number().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
	}),
	'messages.get': z.looseObject({
		data: dataRecord,
		status: z.string().nullish(),
	}),
	'messages.getStatus': z.looseObject({
		account_email: z.string().nullish(),
		app_card: z.union([appCardRecord, appCardRecord2]).nullish(),
		content: z.string().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		error_code: z.number().nullish(),
		error_key: z.string().nullish(),
		error_message: z.string().nullish(),
		from_number: z.string().nullish(),
		is_outbound: z.boolean().nullish(),
		is_reaction: z.boolean().nullish(),
		location: locationRecord.nullish(),
		media_url: z.string().nullish(),
		message_handle: z.string().nullish(),
		message_type: z.string().nullish(),
		number: z.string().nullish(),
		processing: processingRecord.nullish(),
		reaction_removed: z.boolean().nullish(),
		reaction_target_guid: z.string().nullish(),
		reaction_target_message_handle: z.string().nullish(),
		reaction_target_part: z.number().nullish(),
		reaction_type: z.string().nullish(),
		reply_to: replyToRecord.nullish(),
		seat_id: z.string().nullish(),
		send_style: z.string().nullish(),
		sender_email: z.string().nullish(),
		status: z.string(),
		thread_originator: threadOriginatorRecord.nullish(),
		voice_memo_transcription: voiceMemoTranscriptionRecord.nullish(),
	}),
	'messages.remove': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'messages.react': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
		message_handle: z.string().nullish(),
		reaction: z.string().nullish(),
	}),
	'messages.markRead': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
		number: z.string().nullish(),
	}),
	'messages.setTyping': z.looseObject({
		error_message: z.string().nullish(),
		number: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'messages.requestLocation': z.looseObject({
		message: z.string().nullish(),
		message_handle: z.string().nullish(),
		number: z.string().nullish(),
		status: z.string().nullish(),
		uuid: z.string().nullish(),
	}),
	'groups.sendMessage': z.looseObject({
		account_email: z.string().nullish(),
		app_card: z.union([appCardRecord, appCardRecord2]).nullish(),
		content: z.string().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		error_code: z.number().nullish(),
		error_key: z.string().nullish(),
		error_message: z.string().nullish(),
		from_number: z.string().nullish(),
		is_outbound: z.boolean().nullish(),
		is_reaction: z.boolean().nullish(),
		location: locationRecord.nullish(),
		media_url: z.string().nullish(),
		message_handle: z.string(),
		message_type: z.string().nullish(),
		number: z.string().nullish(),
		processing: processingRecord.nullish(),
		reaction_removed: z.boolean().nullish(),
		reaction_target_guid: z.string().nullish(),
		reaction_target_message_handle: z.string().nullish(),
		reaction_target_part: z.number().nullish(),
		reaction_type: z.string().nullish(),
		reply_to: replyToRecord.nullish(),
		seat_id: z.string().nullish(),
		send_style: z.string().nullish(),
		sender_email: z.string().nullish(),
		status: z.string().nullish(),
		thread_originator: threadOriginatorRecord.nullish(),
		voice_memo_transcription: voiceMemoTranscriptionRecord.nullish(),
	}),
	'groups.get': z.looseObject({
		data: z.looseObject({
			created_at: z.string().nullish(),
			group_id: z.string().nullish(),
			group_name: z.string().nullish(),
			group_photo: groupPhotoRecord.nullish(),
			latest_comm_at: z.string().nullish(),
			latest_message_id: z.string().nullish(),
			participant_numbers: z.array(z.string()).nullish(),
			participants: z
				.array(
					z.looseObject({
						contact_id: z.string().nullish(),
						handle: z.string().nullish(),
						name: z.string().nullish(),
						participant_id: z.string().nullish(),
						phone: z.string().nullish(),
						seat_id: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			updated_at: z.string().nullish(),
			worker_group_id: z.string().nullish(),
		}),
		status: z.string().nullish(),
	}),
	'groups.addMember': z.looseObject({
		error: z.string().nullish(),
		error_message: z.string().nullish(),
		group_id: z.string().nullish(),
		modify_type: z.string().nullish(),
		number: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'groups.removeMember': z.looseObject({
		error: z.string().nullish(),
		error_message: z.string().nullish(),
		group_id: z.string().nullish(),
		modify_type: z.string().nullish(),
		number: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'groups.rename': z.looseObject({
		data: z.looseObject({
			from_number: z.string().nullish(),
			group_id: z.string().nullish(),
			group_name: z.string().nullish(),
		}),
		status: z.string().nullish(),
	}),
	'groups.setPhoto': z.looseObject({
		data: z.looseObject({
			from_number: z.string().nullish(),
			group_id: z.string().nullish(),
			group_photo: groupPhotoRecord.nullish(),
		}),
		status: z.string().nullish(),
	}),
	'contacts.list': z.looseObject({
		contacts: z.array(contactRecord),
		next_cursor: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'contacts.get': z.looseObject({
		contact: contactRecord,
		status: z.string().nullish(),
	}),
	'contacts.count': z.looseObject({ count: z.number() }),
	'contacts.lookup': z.looseObject({
		contacts: z.array(
			z.looseObject({
				contact_id: z.string().nullish(),
				phone: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			}),
		),
		not_found: z.array(z.string()).nullish(),
		status: z.string().nullish(),
	}),
	'contacts.create': z.looseObject({
		contact: contactRecord,
		status: z.string().nullish(),
	}),
	'contacts.createMany': z.looseObject({
		contacts: z.array(contactRecord).nullish(),
		failures: z
			.array(
				z.looseObject({
					contact: map.nullish(),
					error: z.string().nullish(),
					code: z.string().nullish(),
					error_code: z.string().nullish(),
				}),
			)
			.nullish(),
		numberOfContactsCreated: z.number().nullish(),
		status: z.string().nullish(),
	}),
	'contacts.update': z.looseObject({
		contact: contactRecord,
		status: z.string().nullish(),
	}),
	'contacts.setTags': z.looseObject({
		contact: contactRecord,
		status: z.string().nullish(),
	}),
	'contacts.remove': z.looseObject({ status: z.string().nullish() }),
	'contacts.removeMany': z.looseObject({
		amount: z.number().nullish(),
		status: z.string().nullish(),
	}),
	'contacts.setOptOut': z.looseObject({
		number: z.string().nullish(),
		opted_out: z.boolean().nullish(),
		status: z.string().nullish(),
	}),
	'contacts.sendVerification': z.looseObject({ status: z.string().nullish() }),
	'verifiedContacts.list': z.looseObject({
		data: z.looseObject({
			contacts: z.array(contactRecord2).nullish(),
			line: lineRecord.nullish(),
		}),
	}),
	'verifiedContacts.get': z.looseObject({
		data: z.looseObject({
			contact: z
				.looseObject({
					created_at: z.string().nullish(),
					phone_number: z.string().nullish(),
					updated_at: z.string().nullish(),
					verification_status: z.string().nullish(),
					verified: z.boolean().nullish(),
				})
				.nullish(),
			line: lineRecord.nullish(),
		}),
	}),
	'verifiedContacts.create': z.looseObject({
		data: z.looseObject({
			contact: contactRecord2.nullish(),
			line: lineRecord.nullish(),
			verification_instructions: z.string().nullish(),
		}),
	}),
	'lookups.checkImessage': z.looseObject({
		number: z.string().nullish(),
		service: z.string(),
	}),
	'lookups.checkCapabilities': z.looseObject({
		checked_at: z.string().nullish(),
		from_number: z.string().nullish(),
		imessage: z.boolean().nullish(),
		number: z.string().nullish(),
		rcs: z.boolean().nullish(),
	}),
	'lookups.checkRcs': z.looseObject({
		available: z.boolean(),
		from_number: z.string().nullish(),
		number: z.string().nullish(),
	}),
	'locations.list': z.looseObject({
		from_number: z.string().nullish(),
		locations: z.array(
			z.looseObject({
				location: locationRecord2.nullish(),
				number: z.string().nullish(),
				state: z.string().nullish(),
			}),
		),
		status: z.string().nullish(),
	}),
	'locations.get': z.looseObject({
		from_number: z.string().nullish(),
		location: locationRecord2.nullish(),
		number: z.string().nullish(),
		state: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'media.upload': z.looseObject({
		status: z.string().nullish(),
		message: z.string().nullish(),
		media_url: z.string(),
		mediaObjectId: z.string().nullish(),
	}),
	'media.uploadFromUrl': z.looseObject({
		mediaObjectId: z.string(),
		message: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'lines.listStates': z.looseObject({
		data: z.array(
			z.looseObject({
				assignment: z.string().nullish(),
				sendblue_number: z.string().nullish(),
				status: z.string().nullish(),
				worker_id: z.string().nullish(),
				degraded_since: z.string().nullish(),
				effective_until: z.string().nullish(),
				status_changed_at: z.string().nullish(),
			}),
		),
		snapshot_at: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'lines.getUsage': z.looseObject({
		enabled: z.boolean().nullish(),
		lines: z.array(
			z.looseObject({
				availableAt: z.string().nullish(),
				daily: z
					.looseObject({
						resetsAt: z.string().nullish(),
						limit: z.number().nullish(),
						nextSlotAt: z.string().nullish(),
						remaining: z.number().nullish(),
						used: z.number().nullish(),
					})
					.nullish(),
				hourly: z
					.looseObject({
						limit: z.number().nullish(),
						nextSlotAt: z.string().nullish(),
						remaining: z.number().nullish(),
						used: z.number().nullish(),
					})
					.nullish(),
				phone: z.string().nullish(),
				sampledAt: z.string().nullish(),
				state: z.string().nullish(),
				newContactLookbackDays: z.number().nullish(),
			}),
		),
		status: z.string().nullish(),
		pacing: z
			.looseObject({
				enabled: z.boolean().nullish(),
				lines: z
					.array(
						z.looseObject({
							burst: z
								.looseObject({
									limit: z.number().nullish(),
									remaining: z.number().nullish(),
									suggestedDelayMs: z.number().nullish(),
								})
								.nullish(),
							cold: z
								.looseObject({
									limit: z.number().nullish(),
									remaining: z.number().nullish(),
									suggestedDelayMs: z.number().nullish(),
								})
								.nullish(),
							expiresAt: z.string().nullish(),
							newContacts: z
								.looseObject({
									remaining: z.number().nullish(),
									resetsAt: z.string().nullish(),
								})
								.nullish(),
							phone: z.string().nullish(),
							sampledAt: z.string().nullish(),
							state: z.string().nullish(),
							total: z
								.looseObject({
									limit: z.number().nullish(),
									remaining: z.number().nullish(),
									suggestedDelayMs: z.number().nullish(),
								})
								.nullish(),
							warm: z
								.looseObject({
									limit: z.number().nullish(),
									remaining: z.number().nullish(),
									suggestedDelayMs: z.number().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				unavailable: z.boolean().nullish(),
				version: z.number().nullish(),
			})
			.nullish(),
	}),
	'lines.getContactStatus': z.looseObject({
		classification: z.string(),
		known_contact: z.boolean().nullish(),
		new_contact_lookback_days: z.number().nullish(),
		number: z.string().nullish(),
		sampled_at: z.string().nullish(),
		sendblue_number: z.string().nullish(),
		status: z.string().nullish(),
		pacing: z
			.looseObject({
				activity: z.string().nullish(),
				service: z.string().nullish(),
				version: z.number().nullish(),
				warning: z
					.looseObject({
						expires_at: z.string().nullish(),
						reasons: z.array(z.string()).nullish(),
						version: z.number().nullish(),
						new_contacts_remaining: z.number().nullish(),
						new_contacts_reset_at: z.string().nullish(),
						suggested_delay_ms: z.number().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'lines.listAreaCodes': z.looseObject({
		status: z.string().nullish(),
		data: z.looseObject({ area_codes: z.array(z.string()) }),
	}),
	'lines.previewAdd': z.looseObject({
		status: z.string().nullish(),
		preview_token: z.string(),
		expires_at: z.string().nullish(),
		phone_number: z.string().nullish(),
		worker_id: z.string().nullish(),
		subscription_id: z.string().nullish(),
		billing: billingRecord.nullish(),
		effect: z
			.looseObject({
				new_quantity: z.number().nullish(),
				proration: z.string().nullish(),
				note: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'lines.add': z.looseObject({
		status: z.string().nullish(),
		preview_token: z.string().nullish(),
		expires_at: z.string().nullish(),
		phone_number: z.string().nullish(),
		worker_id: z.string().nullish(),
		subscription_id: z.string().nullish(),
		billing: billingRecord.nullish(),
		effect: z
			.looseObject({
				new_quantity: z.number().nullish(),
				proration: z.string().nullish(),
				note: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'lines.previewRemove': z.looseObject({
		status: z.string().nullish(),
		preview_token: z.string(),
		expires_at: z.string().nullish(),
		phone_number: z.string().nullish(),
		worker_id: z.string().nullish(),
		subscription_id: z.string().nullish(),
		billing: billingRecord.nullish(),
		effect: z
			.looseObject({
				new_quantity: z.number().nullish(),
				proration: z.string().nullish(),
				note: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'lines.remove': z.looseObject({
		status: z.string().nullish(),
		preview_token: z.string().nullish(),
		expires_at: z.string().nullish(),
		phone_number: z.string().nullish(),
		worker_id: z.string().nullish(),
		subscription_id: z.string().nullish(),
		billing: billingRecord.nullish(),
		effect: z
			.looseObject({
				new_quantity: z.number().nullish(),
				proration: z.string().nullish(),
				note: z.string().nullish(),
			})
			.nullish(),
		message: z.string().nullish(),
	}),
	'lines.getCallForwarding': z.looseObject({
		forwarding_number: z.string().nullish(),
		sendblue_number: z.string().nullish(),
	}),
	'lines.setCallForwarding': z.looseObject({
		forwarding_number: z.string().nullish(),
		sendblue_number: z.string().nullish(),
	}),
	'lines.clearCallForwarding': z.looseObject({
		forwarding_number: z.string().nullish(),
		sendblue_number: z.string().nullish(),
	}),
	'profiles.get': z.looseObject({
		status: z.string().nullish(),
		data: dataRecord2,
	}),
	'profiles.set': z.looseObject({
		status: z.string().nullish(),
		data: dataRecord2.nullish(),
	}),
	'profiles.remove': z.looseObject({
		status: z.string().nullish(),
		data: dataRecord2.nullish(),
	}),
	'profiles.share': z.looseObject({
		status: z.string().nullish(),
		data: z
			.looseObject({
				fromNumber: z.string().nullish(),
				toNumber: z.string().nullish(),
				requested: z.boolean().nullish(),
				deduplicated: z.boolean().nullish(),
				requestedAt: z.string().nullish(),
				cooldownUntil: z.string().nullish(),
				cooldownPersisted: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'seats.list': z.array(seatsListRecord),
	'seats.get': z.looseObject({
		seat: seatsListRecord,
		status: z.string().nullish(),
	}),
	'seats.count': z.looseObject({ count: z.number() }),
	'seats.create': z.looseObject({
		seat: z.looseObject({
			email: z.string().nullish(),
			forwarding_number: z.string().nullish(),
			invitation_email_delivery: z.string().nullish(),
			seat_id: z.string().nullish(),
		}),
		status: z.string().nullish(),
	}),
	'seats.setForwarding': z.looseObject({
		seat: z.looseObject({
			email: z.string().nullish(),
			forwarding_number: z.string().nullish(),
			seat_id: z.string().nullish(),
		}),
		status: z.string().nullish(),
	}),
	'settings.setAutoMarkRead': z.looseObject({
		status: z.string().nullish(),
		auto_mark_read: z.boolean().nullish(),
	}),
	'settings.setAutoTyping': z.looseObject({
		status: z.string().nullish(),
		auto_typing_indicator: z.boolean().nullish(),
	}),
	'verifyServices.list': z.looseObject({
		services: z.array(
			z.looseObject({
				sid: z.string().nullish(),
				account_sid: z.string().nullish(),
				friendly_name: z.string().nullish(),
				code_length: z.number().nullish(),
				ttl_seconds: z.number().nullish(),
				use_customer_lines: z.boolean().nullish(),
				date_created: z.string().nullish(),
				date_updated: z.string().nullish(),
				url: z.string().nullish(),
			}),
		),
		meta: z
			.looseObject({
				page: z.number().nullish(),
				page_size: z.number().nullish(),
				first_page_url: z.string().nullish(),
				previous_page_url: z.string().nullish(),
				next_page_url: z.string().nullish(),
			})
			.nullish(),
	}),
	'verifyServices.get': z.looseObject({
		sid: z.string(),
		account_sid: z.string().nullish(),
		friendly_name: z.string().nullish(),
		code_length: z.number().nullish(),
		ttl_seconds: z.number().nullish(),
		use_customer_lines: z.boolean().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'verifyServices.create': z.looseObject({
		sid: z.string(),
		account_sid: z.string().nullish(),
		friendly_name: z.string().nullish(),
		code_length: z.number().nullish(),
		ttl_seconds: z.number().nullish(),
		use_customer_lines: z.boolean().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'verifyServices.update': z.looseObject({
		sid: z.string(),
		account_sid: z.string().nullish(),
		friendly_name: z.string().nullish(),
		code_length: z.number().nullish(),
		ttl_seconds: z.number().nullish(),
		use_customer_lines: z.boolean().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		url: z.string().nullish(),
	}),
	'verifyServices.remove': z.null().nullable(),
	'verifications.create': z.looseObject({
		account_sid: z.string().nullish(),
		channel: z.string().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		expires_at: z.string().nullish(),
		service_sid: z.string().nullish(),
		sid: z.string().nullish(),
		status: z.string().nullish(),
		to: z.string().nullish(),
		url: z.string().nullish(),
		delivery_target: deliveryTargetRecord,
		hosted: z
			.looseObject({
				component_script: z.string().nullish(),
				expires_at: z.string().nullish(),
				session_id: z.string().nullish(),
				url: z.string().nullish(),
			})
			.nullish(),
	}),
	'verifications.get': z.looseObject({
		account_sid: z.string().nullish(),
		channel: z.string().nullish(),
		date_created: z.string().nullish(),
		date_updated: z.string().nullish(),
		expires_at: z.string().nullish(),
		service_sid: z.string().nullish(),
		sid: z.string().nullish(),
		status: z.string(),
		to: z.string().nullish(),
		url: z.string().nullish(),
		delivery_target: deliveryTargetRecord.nullish(),
	}),
	'verifications.list': z.looseObject({
		data: z.array(
			z.looseObject({
				channel: z.string().nullish(),
				date_created: z.string().nullish(),
				date_updated: z.string().nullish(),
				service_sid: z.string().nullish(),
				sid: z.string().nullish(),
				status: z.string().nullish(),
				date_completed: z.string().nullish(),
				to: z.string().nullish(),
			}),
		),
		pagination: z
			.looseObject({
				count: z.number().nullish(),
				has_more: z.boolean().nullish(),
				limit: z.number().nullish(),
				offset: z.number().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
	}),
	'authenticators.list': z.looseObject({
		status: z.string().nullish(),
		totp_secrets: z.array(
			z.looseObject({
				id: z.string().nullish(),
				algorithm: z.string().nullish(),
				created_at: z.string().nullish(),
				digits: z.number().nullish(),
				issuer: z.string().nullish(),
				label: z.string().nullish(),
				period: z.number().nullish(),
				secret: z.string().nullish(),
			}),
		),
	}),
	'authenticators.remove': z.looseObject({ status: z.string().nullish() }),
	'sandboxes.list': z.looseObject({
		data: z.looseObject({
			object: z.string().nullish(),
			sandboxes: z.array(
				z.looseObject({
					id: z.string().nullish(),
					object: z.string().nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
			usage: z
				.looseObject({
					object: z.string().nullish(),
					plan: z.string().nullish(),
					used_usd: z.number().nullish(),
					cap_usd: z.number().nullish(),
					remaining_usd: z.number().nullish(),
					rate_usd_per_hour: z.number().nullish(),
					max_active_sandboxes: z.number().nullish(),
				})
				.nullish(),
			connect: z
				.looseObject({
					object: z.string().nullish(),
					prompt: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'sandboxes.create': z.looseObject({
		data: z.looseObject({
			id: z.string(),
			object: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	}),
	'sandboxes.runCommand': z.looseObject({
		data: z.looseObject({
			object: z.string().nullish(),
			sandbox_id: z.string().nullish(),
			command: z.string().nullish(),
			success: z.boolean().nullish(),
			exit_code: z.number().nullish(),
			stdout: z.string().nullish(),
			stderr: z.string().nullish(),
			stdout_truncated: z.boolean().nullish(),
			stderr_truncated: z.boolean().nullish(),
			duration_ms: z.number().nullish(),
		}),
	}),
	'sandboxes.writeFile': z.looseObject({
		data: z
			.looseObject({
				object: z.string().nullish(),
				sandbox_id: z.string().nullish(),
				path: z.string().nullish(),
				size_bytes: z.number().nullish(),
				content: z.string().nullish(),
			})
			.nullish(),
	}),
	'sandboxes.readFile': z.looseObject({
		data: z.looseObject({
			object: z.string().nullish(),
			sandbox_id: z.string().nullish(),
			path: z.string().nullish(),
			size_bytes: z.number().nullish(),
			content: z.string(),
		}),
	}),
	'sandboxes.remove': z.looseObject({
		data: z
			.looseObject({
				id: z.string().nullish(),
				object: z.string().nullish(),
				deleted: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'webhooks.list': z.looseObject({
		rawBodySigningAvailable: z.boolean().nullish(),
		rawBodySigningSelfService: z.boolean().nullish(),
		revision: z.string().nullish(),
		status: z.string().nullish(),
		supportedTypes: z.array(z.string()).nullish(),
		webhooks: webhooksRecord,
	}),
	'webhooks.create': z.looseObject({
		message: z.string().nullish(),
		rawBodySigningAvailable: z.boolean().nullish(),
		rawBodySigningSelfService: z.boolean().nullish(),
		status: z.string().nullish(),
		webhooks: webhooksRecord.nullish(),
	}),
	'webhooks.remove': z.looseObject({
		message: z.string().nullish(),
		status: z.string().nullish(),
	}),
};
