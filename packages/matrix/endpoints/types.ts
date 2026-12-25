import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// The vendor leaves the shape of these objects open: customers and integrations name the keys.
const map = z.record(z.string(), z.json());
// Apps keep encryption secrets under these names.
const settingName = z
	.string()
	.regex(
		/^(?!m\.(?:secret_storage|cross_signing|megolm_backup)\.)./,
		'Encryption secrets are not available here',
	)
	.describe('Name of the setting, such as m.direct');

const mChangePasswordRecord = z.looseObject({ enabled: z.boolean().nullish() });
const mSetDisplaynameRecord = z.looseObject({ enabled: z.boolean().nullish() });
const stickyRecord = z.looseObject({ duration_ms: z.number().nullish() });
const unsignedRecord = z.looseObject({ redacted_because: z.json().nullish() });
const chunkRecord = z.looseObject({
	event_id: z.string().nullish(),
	type: z.string().nullish(),
	state_key: z.string().nullish(),
	sender: z.string().nullish(),
	origin_server_ts: z.number().nullish(),
	content: map.nullish(),
	sticky: stickyRecord.nullish(),
	unsigned: unsignedRecord.nullish(),
	room_id: z.string().nullish(),
});
const infoInput = z.strictObject({
	mimetype: z.string().optional().describe('Media type, such as image/png'),
	size: z.number().int().optional().describe('Size in bytes'),
	w: z.number().int().optional().describe('Width in pixels'),
	h: z.number().int().optional().describe('Height in pixels'),
	duration: z.number().int().optional().describe('Length in milliseconds'),
	thumbnail_url: z
		.string()
		.optional()
		.describe('mxc:// address of a small version'),
});
const mMentionsInput = z.strictObject({
	user_ids: z.array(z.string().min(1)).optional().describe('User IDs'),
	room: z.boolean().optional().describe('Notify everyone in the room'),
});
const filterInput = z.strictObject({
	limit: z.number().int().optional().describe('How many to return at most'),
	not_senders: z
		.array(z.string())
		.optional()
		.describe('Leave out these user IDs'),
	not_types: z
		.array(z.string())
		.optional()
		.describe('Leave out these event types. An asterisk stands for any text.'),
	senders: z.array(z.string()).optional().describe('Only these user IDs'),
	types: z
		.array(z.string())
		.optional()
		.describe('Only these event types. An asterisk stands for any text.'),
	unread_thread_notifications: z
		.boolean()
		.optional()
		.describe('Count unread messages per thread'),
	lazy_load_members: z
		.boolean()
		.optional()
		.describe('Only return members who sent something'),
	include_redundant_members: z
		.boolean()
		.optional()
		.describe('Return members again that were sent before'),
	not_rooms: z
		.array(z.string())
		.optional()
		.describe('Leave out these room IDs'),
	rooms: z.array(z.string()).optional().describe('Only these room IDs'),
	contains_url: z
		.boolean()
		.optional()
		.describe('true for events with a file, false for those without'),
});
const presenceRecord = z.looseObject({
	events: z
		.array(
			z.looseObject({ content: map.nullish(), type: z.string().nullish() }),
		)
		.nullish(),
});
const presenceInput = z.strictObject({
	limit: z.number().int().optional().describe('How many to return at most'),
	not_senders: z
		.array(z.string())
		.optional()
		.describe('Leave out these user IDs'),
	not_types: z
		.array(z.string())
		.optional()
		.describe('Leave out these event types. An asterisk stands for any text.'),
	senders: z.array(z.string()).optional().describe('Only these user IDs'),
	types: z
		.array(z.string())
		.optional()
		.describe('Only these event types. An asterisk stands for any text.'),
});
const presenceRecord2 = z.looseObject({
	limit: z.number().nullish(),
	not_senders: z.array(z.string()).nullish(),
	not_types: z.array(z.string()).nullish(),
	senders: z.array(z.string()).nullish(),
	types: z.array(z.string()).nullish(),
});
const ephemeralRecord = z.looseObject({
	limit: z.number().nullish(),
	not_senders: z.array(z.string()).nullish(),
	not_types: z.array(z.string()).nullish(),
	senders: z.array(z.string()).nullish(),
	types: z.array(z.string()).nullish(),
	unread_thread_notifications: z.boolean().nullish(),
	lazy_load_members: z.boolean().nullish(),
	include_redundant_members: z.boolean().nullish(),
	not_rooms: z.array(z.string()).nullish(),
	rooms: z.array(z.string()).nullish(),
	contains_url: z.boolean().nullish(),
});
const conditionRecord = z.looseObject({
	kind: z.string().nullish(),
	key: z.string().nullish(),
	pattern: z.string().nullish(),
	is: z.string().nullish(),
	value: z.union([z.string(), z.number(), z.boolean()]).nullish(),
});
const contentRecord = z.looseObject({
	actions: z.array(z.union([z.string(), map])).nullish(),
	default: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	rule_id: z.string().nullish(),
	conditions: z.array(conditionRecord).nullish(),
	pattern: z.string().nullish(),
});
const bridgesListProtocolsRecord = z.looseObject({
	user_fields: z.array(z.string()).nullish(),
	location_fields: z.array(z.string()).nullish(),
	icon: z.string().nullish(),
	field_types: z
		.record(
			z.string(),
			z
				.looseObject({
					regexp: z.string().nullish(),
					placeholder: z.string().nullish(),
				})
				.nullable(),
		)
		.nullish(),
	instances: z
		.array(
			z.looseObject({
				desc: z.string().nullish(),
				icon: z.string().nullish(),
				fields: map.nullish(),
				network_id: z.string().nullish(),
				instance_id: z.string().nullish(),
			}),
		)
		.nullish(),
});
const bridgesListRoomRecord = z.looseObject({
	alias: z.string().nullish(),
	protocol: z.string().nullish(),
	fields: map.nullish(),
});
const bridgesListUserRecord = z.looseObject({
	userid: z.string().nullish(),
	protocol: z.string().nullish(),
	fields: map.nullish(),
});

export const matrixEndpointInputSchemas = {
	'me.get': z.strictObject({}),
	'me.listContacts': z.strictObject({}),
	'me.removeContact': z.strictObject({
		id_server: z
			.string()
			.optional()
			.describe(
				'Identity server it was shared with. The homeserver finds it if left out.',
			),
		medium: z
			.enum(['email', 'msisdn'])
			.describe('email for an email address, msisdn for a phone number'),
		address: z
			.string()
			.describe(
				'The email address, or the phone number with country code and no plus',
			),
	}),
	'me.unbindContact': z.strictObject({
		id_server: z
			.string()
			.optional()
			.describe(
				'Identity server it was shared with. The homeserver finds it if left out.',
			),
		medium: z
			.enum(['email', 'msisdn'])
			.describe('email for an email address, msisdn for a phone number'),
		address: z
			.string()
			.describe(
				'The email address, or the phone number with country code and no plus',
			),
	}),
	'server.listVersions': z.strictObject({}),
	'server.getCapabilities': z.strictObject({}),
	'server.listCallTransports': z.strictObject({}),
	'rooms.listJoined': z.strictObject({}),
	'rooms.getSummary': z.strictObject({
		roomIdOrAlias: z
			.string()
			.describe('Room ID, or an address such as #support:example.com'),
		via: z
			.array(z.string())
			.optional()
			.describe('Servers to go through, for a room your server does not know'),
	}),
	'rooms.listShared': z.strictObject({
		user_id: z.string().min(1).describe('User ID, such as @kim:example.com'),
		from: z.string().optional().describe('Where to go on, from the last reply'),
	}),
	'rooms.listSpaceRooms': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		suggested_only: z
			.boolean()
			.optional()
			.describe('Only rooms the space suggests'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		max_depth: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many levels of spaces inside spaces to follow'),
		from: z.string().optional().describe('Where to go on, from the last reply'),
	}),
	'rooms.create': z.strictObject({
		room_alias_name: z
			.string()
			.optional()
			.describe(
				'First part of an address for the room: support gives #support:example.com',
			),
		name: z.string().optional().describe('Name of the room'),
		topic: z.string().optional().describe('Topic of the room'),
		room_version: z
			.string()
			.optional()
			.describe('Room version. The server chooses if left out.'),
		creation_content: z
			.strictObject({
				type: z
					.string()
					.optional()
					.describe('Kind of the room. m.space makes a space.'),
				'm.federate': z
					.boolean()
					.optional()
					.describe('False keeps people of other servers out'),
			})
			.optional()
			.describe('Settings that can never be changed later'),
		initial_state: z
			.array(
				z.strictObject({
					type: z
						.string()
						.regex(
							/^(?!m\.room\.(?:member|third_party_invite|join_rules|history_visibility|guest_access|power_levels)$)/,
						)
						.describe(
							'Name of the setting. For people use rooms.invite. Who can join or read is set with rooms.setState, rights with rooms.setPowerLevels.',
						),
					state_key: z
						.string()
						.optional()
						.describe('Key of the setting, empty for most'),
					content: map.describe('The setting'),
				}),
			)
			.optional()
			.describe('Settings to start with, such as m.room.avatar'),
	}),
	'rooms.createDirect': z.strictObject({
		invite: z.array(z.string()).describe('User IDs of the people to invite'),
		name: z.string().optional().describe('Name of the room'),
		topic: z.string().optional().describe('Topic of the room'),
	}),
	'rooms.createDirectWithAdmins': z.strictObject({
		invite: z.array(z.string()).describe('User IDs of the people to invite'),
		name: z.string().optional().describe('Name of the room'),
		topic: z.string().optional().describe('Topic of the room'),
	}),
	'rooms.join': z.strictObject({
		roomIdOrAlias: z
			.string()
			.describe('Room ID, or an address such as #support:example.com'),
		via: z
			.array(z.string())
			.optional()
			.describe('Servers to go through, for a room your server does not know'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.knock': z.strictObject({
		roomIdOrAlias: z
			.string()
			.describe('Room ID, or an address such as #support:example.com'),
		via: z
			.array(z.string())
			.optional()
			.describe('Servers to go through, for a room your server does not know'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.leave': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.forget': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'rooms.invite': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		user_id: z.string().min(1).describe('User ID, such as @kim:example.com'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.kick': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		user_id: z.string().min(1).describe('User ID, such as @kim:example.com'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.ban': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		user_id: z.string().min(1).describe('User ID, such as @kim:example.com'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.unban': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		user_id: z.string().min(1).describe('User ID, such as @kim:example.com'),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'rooms.listMembers': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		at: z
			.string()
			.optional()
			.describe('Point in time, as a prev_batch token from sync.get'),
		membership: z
			.enum(['join', 'invite', 'knock', 'leave', 'ban'])
			.optional()
			.describe('Only people with this membership'),
		not_membership: z
			.enum(['join', 'invite', 'knock', 'leave', 'ban'])
			.optional()
			.describe('Leave out people with this membership'),
	}),
	'rooms.listJoinedMembers': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'rooms.listState': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'rooms.getState': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventType: z
			.string()
			.describe(
				'Name of the setting, such as m.room.join_rules or m.room.power_levels',
			),
		stateKey: z
			.string()
			.optional()
			.describe(
				'Key of the setting. Leave it out for most, or give a user ID for m.room.member.',
			),
		format: z
			.enum(['content', 'event'])
			.optional()
			.describe('content for the setting alone, event with sender and time'),
	}),
	'rooms.setPowerLevels': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		users: z
			.record(z.string(), z.number().int())
			.describe(
				'Level of each user ID. 100 is an admin, 50 a moderator. Keep yourself in it, or you lose your rights.',
			),
		users_default: z
			.number()
			.int()
			.optional()
			.describe('Level of everyone else, 0 if left out'),
		events: z
			.record(z.string(), z.number().int())
			.optional()
			.describe(
				'Level needed to send each event type, such as {"m.room.power_levels":100}',
			),
		events_default: z
			.number()
			.int()
			.optional()
			.describe('Level needed to send a message, 0 if left out'),
		state_default: z
			.number()
			.int()
			.optional()
			.describe('Level needed to change a setting, 50 if left out'),
		invite: z
			.number()
			.int()
			.optional()
			.describe('Level needed to invite, 0 if left out'),
		kick: z
			.number()
			.int()
			.optional()
			.describe('Level needed to remove people, 50 if left out'),
		ban: z
			.number()
			.int()
			.optional()
			.describe('Level needed to ban, 50 if left out'),
		redact: z
			.number()
			.int()
			.optional()
			.describe('Level needed to remove messages of others, 50 if left out'),
		notifications: z
			.record(z.string(), z.number().int())
			.optional()
			.describe('Level needed to notify everyone, as {"room":50}'),
	}),
	'rooms.setState': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventType: z
			.string()
			.describe(
				'Name of the setting, such as m.room.join_rules or m.room.power_levels',
			),
		stateKey: z
			.string()
			.optional()
			.describe(
				'Key of the setting. Leave it out for most, or give a user ID for m.room.member.',
			),
		body: map.describe('The whole new setting, such as {"join_rule":"public"}'),
	}),
	'rooms.setName': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		name: z.string().describe('New name'),
	}),
	'rooms.setTopic': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		topic: z.string().describe('New topic'),
	}),
	'rooms.upgrade': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		new_version: z
			.string()
			.describe('Room version, from server.getCapabilities'),
		additional_creators: z
			.array(z.string())
			.optional()
			.describe(
				'User IDs who get the same full rights as you, from room version 12',
			),
	}),
	'rooms.report': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		reason: z.string().describe('What is wrong. Server admins read it.'),
	}),
	'aliases.list': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'aliases.get': z.strictObject({
		roomAlias: z
			.string()
			.describe('Address of the room, such as #support:example.com'),
	}),
	'aliases.create': z.strictObject({
		roomAlias: z
			.string()
			.describe('Address of the room, such as #support:example.com'),
		room_id: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'aliases.remove': z.strictObject({
		roomAlias: z
			.string()
			.describe('Address of the room, such as #support:example.com'),
	}),
	'directory.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		since: z
			.string()
			.optional()
			.describe('Where to go on: next_batch or prev_batch from the last reply'),
		server: z
			.string()
			.optional()
			.describe('Homeserver to ask, such as matrix.org. Yours if left out.'),
	}),
	'directory.search': z.strictObject({
		server: z
			.string()
			.optional()
			.describe('Homeserver to ask, such as matrix.org. Yours if left out.'),
		limit: z.number().int().optional().describe('How many to return at most'),
		since: z
			.string()
			.optional()
			.describe('Where to go on: next_batch or prev_batch from the last reply'),
		filter: z
			.strictObject({
				generic_search_term: z
					.string()
					.optional()
					.describe('Text in the name, topic or address'),
				room_types: z
					.array(z.string().nullable())
					.optional()
					.describe(
						'Kinds of rooms: m.space for spaces, null for normal rooms',
					),
			})
			.optional()
			.describe('What to match'),
		include_all_networks: z
			.boolean()
			.optional()
			.describe('Also search bridged networks'),
		third_party_instance_id: z
			.string()
			.min(1)
			.optional()
			.describe('Only this bridged network'),
	}),
	'directory.getVisibility': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'directory.setVisibility': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		visibility: z
			.enum(['private', 'public'])
			.describe('public to list the room, private to take it out'),
	}),
	'messages.list': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		from: z.string().optional().describe('Where to go on, from the last reply'),
		to: z
			.string()
			.optional()
			.describe('Where to stop, as a token from another reply'),
		dir: z.enum(['b', 'f']).describe('f goes forward in time, b goes back'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		filter: z
			.string()
			.optional()
			.describe('Filter as JSON text, such as {"types":["m.room.message"]}'),
	}),
	'messages.send': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		txnId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own ID for this request. Sent again with the same ID, it is not done twice. Left out, a new one is made.',
			),
		sticky_duration_ms: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Send again to people who join within this time, in milliseconds',
			),
		msgtype: z
			.enum([
				'm.text',
				'm.notice',
				'm.emote',
				'm.image',
				'm.file',
				'm.audio',
				'm.video',
				'm.location',
			])
			.describe(
				'm.text for text, m.notice for a message from a bot, m.emote for an action, or a kind of file',
			),
		body: z
			.string()
			.min(1)
			.describe('Text of the message. For a file, its caption or name.'),
		format: z
			.literal('org.matrix.custom.html')
			.optional()
			.describe('Set this when you give formatted_body'),
		formatted_body: z.string().optional().describe('The text as HTML'),
		url: z
			.string()
			.optional()
			.describe(
				'mxc:// address from media.upload, for a picture, file, audio or video',
			),
		filename: z
			.string()
			.optional()
			.describe('Name of the file, when body is a caption'),
		info: infoInput.optional().describe('Details of the file'),
		geo_uri: z
			.string()
			.optional()
			.describe('Place for m.location, such as geo:51.5008,0.1247'),
		'm.mentions': mMentionsInput
			.optional()
			.describe(
				'People to notify. Without it a name in the text notifies nobody.',
			),
		'm.relates_to': z
			.strictObject({
				rel_type: z
					.enum(['m.thread', 'm.replace', 'm.reference'])
					.optional()
					.describe(
						'm.thread for a message in a thread, m.replace for an edit. Leave it out for a reply.',
					),
				event_id: z
					.string()
					.min(1)
					.optional()
					.describe('First message of the thread, or the message to edit'),
				is_falling_back: z
					.boolean()
					.optional()
					.describe(
						'True for a thread message that answers no one in particular',
					),
				'm.in_reply_to': z
					.strictObject({ event_id: z.string().min(1).describe('Event ID') })
					.optional()
					.describe('The message it answers'),
			})
			.optional()
			.describe('What it answers or changes'),
		'm.new_content': z
			.strictObject({
				msgtype: z
					.enum([
						'm.text',
						'm.notice',
						'm.emote',
						'm.image',
						'm.file',
						'm.audio',
						'm.video',
						'm.location',
					])
					.describe('Kind of the message'),
				body: z
					.string()
					.min(1)
					.describe('Text of the message. For a file, its caption or name.'),
				format: z
					.literal('org.matrix.custom.html')
					.optional()
					.describe('Set this when you give formatted_body'),
				formatted_body: z.string().optional().describe('The text as HTML'),
				url: z
					.string()
					.optional()
					.describe(
						'mxc:// address from media.upload, for a picture, file, audio or video',
					),
				filename: z
					.string()
					.optional()
					.describe('Name of the file, when body is a caption'),
				info: infoInput.optional().describe('Details of the file'),
				geo_uri: z
					.string()
					.optional()
					.describe('Place for m.location, such as geo:51.5008,0.1247'),
				'm.mentions': mMentionsInput
					.optional()
					.describe(
						'People to notify. Without it a name in the text notifies nobody.',
					),
			})
			.optional()
			.describe('The new message, for an edit'),
	}),
	'messages.react': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		txnId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own ID for this request. Sent again with the same ID, it is not done twice. Left out, a new one is made.',
			),
		sticky_duration_ms: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Send again to people who join within this time, in milliseconds',
			),
		'm.relates_to': z
			.strictObject({
				rel_type: z.literal('m.annotation').describe('Always m.annotation'),
				event_id: z.string().min(1).describe('Event ID of the message'),
				key: z
					.string()
					.regex(/^(?:\P{L}|\u2139){1,32}$/u)
					.describe(
						'The emoji, such as 👍. No letters: everyone on the server can read it, also in encrypted rooms.',
					),
			})
			.describe('The reaction'),
	}),
	'messages.redact': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		txnId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own ID for this request. Sent again with the same ID, it is not done twice. Left out, a new one is made.',
			),
		reason: z
			.string()
			.optional()
			.describe('Reason. Others in the room can see it.'),
	}),
	'messages.search': z.strictObject({
		next_batch: z
			.string()
			.optional()
			.describe('next_batch from the last reply'),
		search_categories: z
			.strictObject({
				room_events: z
					.strictObject({
						search_term: z.string().describe('What to search for'),
						keys: z
							.array(z.enum(['content.body', 'content.name', 'content.topic']))
							.optional()
							.describe('Where to look. Everywhere if left out.'),
						filter: filterInput.optional().describe('Limit what is searched'),
						order_by: z
							.enum(['recent', 'rank'])
							.optional()
							.describe('recent for newest first, rank for best match'),
						event_context: z
							.strictObject({
								before_limit: z
									.number()
									.int()
									.optional()
									.describe('How many before'),
								after_limit: z
									.number()
									.int()
									.optional()
									.describe('How many after'),
								include_profile: z
									.boolean()
									.optional()
									.describe('Also return names and pictures of the senders'),
							})
							.optional()
							.describe('Also return messages around each result'),
						include_state: z
							.boolean()
							.optional()
							.describe('Also return the current settings of the rooms'),
						groupings: z
							.strictObject({
								group_by: z
									.array(
										z.strictObject({
											key: z
												.enum(['room_id', 'sender'])
												.optional()
												.describe(
													'Field of the event, such as content.body, or the permission',
												),
										}),
									)
									.optional()
									.describe('What to group by'),
							})
							.optional()
							.describe('Group the results'),
					})
					.optional()
					.describe('Search in messages, names and topics'),
			})
			.describe(
				'What to search. room_events holds the search text and filters.',
			),
	}),
	'messages.getContext': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		limit: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return at most'),
		filter: z
			.string()
			.optional()
			.describe('Filter as JSON text, such as {"types":["m.room.message"]}'),
	}),
	'messages.report': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		reason: z
			.string()
			.optional()
			.describe('What is wrong. Server admins read it.'),
	}),
	'threads.list': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		include: z
			.enum(['all', 'participated'])
			.optional()
			.describe('all, or only threads you took part in'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		from: z.string().optional().describe('Where to go on, from the last reply'),
	}),
	'events.get': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
	}),
	'events.findByTime': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		ts: z.number().int().describe('Point in time, in milliseconds since 1970'),
		dir: z
			.enum(['f', 'b'])
			.describe(
				'f for the first event after the time, b for the last one before it',
			),
	}),
	'events.send': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventType: z.string().describe('Type of the event, such as m.room.message'),
		txnId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own ID for this request. Sent again with the same ID, it is not done twice. Left out, a new one is made.',
			),
		body: map.describe('Content of the event'),
	}),
	'events.listRelations': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		from: z.string().optional().describe('Where to go on, from the last reply'),
		to: z
			.string()
			.optional()
			.describe('Where to stop, as a token from another reply'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		dir: z
			.enum(['b', 'f'])
			.optional()
			.describe('f goes forward in time, b goes back'),
		recurse: z
			.boolean()
			.optional()
			.describe('Also include relations of relations'),
	}),
	'events.listRelationsByKind': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		relType: z
			.string()
			.describe(
				'Kind of relation: m.thread, m.annotation for reactions, m.replace for edits or m.reference',
			),
		from: z.string().optional().describe('Where to go on, from the last reply'),
		to: z
			.string()
			.optional()
			.describe('Where to stop, as a token from another reply'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		dir: z
			.enum(['b', 'f'])
			.optional()
			.describe('f goes forward in time, b goes back'),
		recurse: z
			.boolean()
			.optional()
			.describe('Also include relations of relations'),
	}),
	'events.listRelationsByType': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		relType: z
			.string()
			.describe(
				'Kind of relation: m.thread, m.annotation for reactions, m.replace for edits or m.reference',
			),
		eventType: z.string().describe('Type of the event, such as m.room.message'),
		from: z.string().optional().describe('Where to go on, from the last reply'),
		to: z
			.string()
			.optional()
			.describe('Where to stop, as a token from another reply'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		dir: z
			.enum(['b', 'f'])
			.optional()
			.describe('f goes forward in time, b goes back'),
		recurse: z
			.boolean()
			.optional()
			.describe('Also include relations of relations'),
	}),
	'delayedEvents.schedule': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		eventType: z.string().describe('Type of the event, such as m.room.message'),
		txnId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own ID for this request. Sent again with the same ID, it is not done twice. Left out, a new one is made.',
			),
		delay_ms: z
			.number()
			.int()
			.min(1)
			.describe('How long to wait, in milliseconds'),
		state_key: z
			.string()
			.optional()
			.describe('Give it to change a room setting. Empty for most settings.'),
		sticky_duration_ms: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Send again to people who join within this time, in milliseconds',
			),
		content: map.describe('Content of the event'),
	}),
	'delayedEvents.get': z.strictObject({
		delayId: z.string().min(1).describe('ID from delayedEvents.schedule'),
	}),
	'delayedEvents.send': z.strictObject({
		delayId: z.string().min(1).describe('ID from delayedEvents.schedule'),
	}),
	'delayedEvents.cancel': z.strictObject({
		delayId: z.string().min(1).describe('ID from delayedEvents.schedule'),
	}),
	'delayedEvents.restart': z.strictObject({
		delayId: z.string().min(1).describe('ID from delayedEvents.schedule'),
	}),
	'receipts.send': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		receiptType: z
			.enum(['m.read', 'm.read.private', 'm.fully_read'])
			.describe('m.read, which others see, m.read.private or m.fully_read'),
		eventId: z.string().min(1).describe('Event ID of the message'),
		thread_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Mark only this thread, by the event ID of its first message, or main for messages outside threads',
			),
	}),
	'receipts.setMarkers': z.strictObject({
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		'm.fully_read': z
			.string()
			.optional()
			.describe('Event ID you have read up to. Only you see it.'),
		'm.read': z
			.string()
			.optional()
			.describe('Event ID you have read up to. Others see it.'),
		'm.read.private': z
			.string()
			.optional()
			.describe('Event ID you have read up to. Only you see it.'),
	}),
	'typing.set': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		typing: z.boolean().describe('true while you type, false to stop'),
		timeout: z
			.number()
			.int()
			.optional()
			.describe('How long to show it, in milliseconds'),
	}),
	'presence.get': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
	}),
	'presence.set': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		presence: z
			.enum(['online', 'offline', 'unavailable'])
			.describe('Whether you are online'),
		status_msg: z
			.string()
			.optional()
			.describe('Status text. Leaving it out clears it.'),
	}),
	'profile.get': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
	}),
	'profile.getField': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
		keyName: z
			.string()
			.describe('Name of the field, such as displayname, avatar_url or m.tz'),
	}),
	'profile.setDisplayName': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		displayname: z.string().describe('New display name'),
	}),
	'profile.setAvatar': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		avatar_url: z.string().describe('mxc:// address from media.upload'),
	}),
	'profile.setField': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		keyName: z
			.string()
			.describe('Name of the field, such as displayname, avatar_url or m.tz'),
		body: map.describe(
			'The field with its new value, such as {"m.tz":"Europe/London"}',
		),
	}),
	'profile.removeField': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		keyName: z
			.string()
			.describe('Name of the field, such as displayname, avatar_url or m.tz'),
	}),
	'users.search': z.strictObject({
		search_term: z.string().describe('Name or user ID to search for'),
		limit: z.number().int().optional().describe('How many to return at most'),
	}),
	'users.report': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
		reason: z.string().describe('What is wrong. Server admins read it.'),
	}),
	'media.upload': z.strictObject({ file: FileInputSchema }),
	'media.download': z.strictObject({
		serverName: z
			.string()
			.describe('First part of the mxc:// address, such as example.com'),
		mediaId: z.string().min(1).describe('Last part of the mxc:// address'),
	}),
	'media.getThumbnail': z.strictObject({
		serverName: z
			.string()
			.describe('First part of the mxc:// address, such as example.com'),
		mediaId: z.string().min(1).describe('Last part of the mxc:// address'),
		width: z.number().int().min(1).describe('Width you want, in pixels'),
		height: z.number().int().min(1).describe('Height you want, in pixels'),
		method: z
			.enum(['crop', 'scale'])
			.optional()
			.describe('crop to fill the size, scale to fit inside it'),
		animated: z
			.boolean()
			.optional()
			.describe('Keep the animation if there is one'),
	}),
	'media.getUrlPreview': z.strictObject({
		url: z.string().describe('Address of the web page'),
		ts: z
			.number()
			.int()
			.optional()
			.describe('Point in time, in milliseconds since 1970'),
	}),
	'media.getLimits': z.strictObject({}),
	'sync.get': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'ID from filters.create, or a filter as JSON text, such as {"room":{"timeline":{"limit":10}}}',
			),
		since: z
			.string()
			.optional()
			.describe(
				'next_batch from your last sync. Without it everything comes back, which is large.',
			),
		full_state: z
			.boolean()
			.optional()
			.describe('Return all room settings, not only the changed ones'),
		timeout: z
			.number()
			.int()
			.min(0)
			.max(20000)
			.optional()
			.describe('How long to wait for something new, in milliseconds'),
		use_state_after: z
			.boolean()
			.optional()
			.describe(
				'Give the room settings as they are after the last message, in state_after',
			),
	}),
	'filters.create': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		event_fields: z
			.array(z.string())
			.optional()
			.describe('Only these fields of each event, such as content.body'),
		event_format: z
			.enum(['client', 'federation'])
			.optional()
			.describe('client is the normal form'),
		presence: presenceInput.optional().describe('Whether you are online'),
		account_data: presenceInput.optional().describe('Your account settings'),
		room: z
			.strictObject({
				not_rooms: z
					.array(z.string())
					.optional()
					.describe('Leave out these room IDs'),
				rooms: z.array(z.string()).optional().describe('Only these room IDs'),
				ephemeral: filterInput.optional().describe('Typing and read receipts'),
				include_leave: z
					.boolean()
					.optional()
					.describe('Include rooms you left'),
				state: filterInput.optional().describe('Room settings'),
				timeline: filterInput.optional().describe('Messages and other events'),
				account_data: filterInput.optional().describe('Your account settings'),
			})
			.optional()
			.describe('Events in rooms'),
	}),
	'filters.get': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		filterId: z.string().min(1).describe('ID from filters.create'),
	}),
	'notifications.list': z.strictObject({
		from: z.string().optional().describe('Where to go on, from the last reply'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many to return at most'),
		only: z
			.literal('highlight')
			.optional()
			.describe('highlight for mentions and keywords only'),
	}),
	'pushRules.list': z.strictObject({}),
	'pushRules.get': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
	}),
	'pushRules.set': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
		before: z
			.string()
			.optional()
			.describe('ID of the rule that this one comes right before'),
		after: z
			.string()
			.optional()
			.describe('ID of the rule that this one comes right after'),
		actions: z
			.array(z.union([z.string(), map]))
			.describe(
				'What happens: notify, or a tweak such as {"set_tweak":"highlight"}. An empty list does nothing.',
			),
		conditions: z
			.array(
				z.strictObject({
					kind: z
						.string()
						.describe(
							'event_match, event_property_is, event_property_contains, contains_display_name, room_member_count or sender_notification_permission',
						),
					key: z
						.string()
						.optional()
						.describe(
							'Field of the event, such as content.body, or the permission',
						),
					pattern: z
						.string()
						.optional()
						.describe('Text to match. An asterisk stands for any text.'),
					is: z
						.string()
						.optional()
						.describe('Number of members, such as 2 or >10'),
					value: z
						.union([z.string(), z.number().int(), z.boolean()])
						.nullable()
						.optional()
						.describe('Exact value of the field'),
				}),
			)
			.optional()
			.describe('What a message must match, for override and underride rules'),
		pattern: z
			.string()
			.optional()
			.describe(
				'Word to match, for content rules. An asterisk stands for any text.',
			),
	}),
	'pushRules.remove': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
	}),
	'pushRules.getEnabled': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
	}),
	'pushRules.setEnabled': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
		enabled: z.boolean().describe('true for on, false for off'),
	}),
	'pushRules.getActions': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
	}),
	'pushRules.setActions': z.strictObject({
		kind: z
			.enum(['override', 'underride', 'sender', 'room', 'content'])
			.describe(
				'Kind of rule. override and underride have conditions, content matches a word, room and sender match an ID.',
			),
		ruleId: z
			.string()
			.min(1)
			.describe(
				'ID of the rule. For room and sender rules it is the room or user ID.',
			),
		actions: z
			.array(z.union([z.string(), map]))
			.describe(
				'What happens: notify, or a tweak such as {"set_tweak":"highlight"}. An empty list does nothing.',
			),
	}),
	'pushers.list': z.strictObject({}),
	'devices.list': z.strictObject({}),
	'devices.get': z.strictObject({
		deviceId: z.string().min(1).describe('Session ID, from devices.list'),
	}),
	'devices.rename': z.strictObject({
		deviceId: z.string().min(1).describe('Session ID, from devices.list'),
		display_name: z.string().optional().describe('New name of the session'),
	}),
	'tags.list': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
	}),
	'tags.set': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		tag: z
			.string()
			.describe(
				'Name of the tag: m.favourite, m.lowpriority or your own as u.name',
			),
		order: z
			.number()
			.optional()
			.describe(
				'Place among rooms with this tag, from 0 to 1. Lower comes first.',
			),
	}),
	'tags.remove': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		tag: z
			.string()
			.describe(
				'Name of the tag: m.favourite, m.lowpriority or your own as u.name',
			),
	}),
	'accountData.get': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		type: settingName,
	}),
	'accountData.set': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		type: settingName,
		body: map.describe('The whole new setting'),
	}),
	'accountData.getForRoom': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		type: settingName,
	}),
	'accountData.setForRoom': z.strictObject({
		userId: z.string().min(1).describe('Your own user ID, from me.get'),
		roomId: z.string().min(1).describe('Room ID, such as !abc:example.com'),
		type: settingName,
		body: map.describe('The whole new setting'),
	}),
	'bridges.listProtocols': z.strictObject({}),
	'bridges.getProtocol': z.strictObject({
		protocol: z
			.string()
			.describe('Name of the network, from bridges.listProtocols'),
	}),
	'bridges.listRooms': z.strictObject({
		protocol: z
			.string()
			.describe('Name of the network, from bridges.listProtocols'),
		fields: z
			.record(z.string(), z.string())
			.optional()
			.describe('Values to search by. bridges.getProtocol gives the names.'),
	}),
	'bridges.listUsers': z.strictObject({
		protocol: z
			.string()
			.describe('Name of the network, from bridges.listProtocols'),
		fields: z
			.record(z.string(), z.string())
			.optional()
			.describe('Values to search by. bridges.getProtocol gives the names.'),
	}),
	'bridges.findByRoom': z.strictObject({
		alias: z.string().describe('Address of the Matrix room'),
	}),
	'bridges.findByUser': z.strictObject({
		userid: z.string().describe('Matrix user ID'),
	}),
	'admin.getSessions': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
	}),
	'admin.getSuspension': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
	}),
	'admin.setSuspension': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
		suspended: z.boolean().describe('true to suspend, false to lift it'),
	}),
	'admin.getLock': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
	}),
	'admin.setLock': z.strictObject({
		userId: z.string().min(1).describe('User ID, such as @kim:example.com'),
		locked: z.boolean().describe('true to lock, false to unlock'),
	}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const matrixEndpointOutputSchemas = {
	'me.get': z.looseObject({
		user_id: z.string(),
		device_id: z.string().nullish(),
		is_guest: z.boolean().nullish(),
	}),
	'me.listContacts': z.looseObject({
		threepids: z.array(
			z.looseObject({
				medium: z.string().nullish(),
				address: z.string().nullish(),
				validated_at: z.number().nullish(),
				added_at: z.number().nullish(),
			}),
		),
	}),
	'me.removeContact': z.looseObject({
		id_server_unbind_result: z.string().nullish(),
	}),
	'me.unbindContact': z.looseObject({
		id_server_unbind_result: z.string().nullish(),
	}),
	'server.listVersions': z.looseObject({
		versions: z.array(z.string()),
		unstable_features: z.record(z.string(), z.boolean().nullable()).nullish(),
	}),
	'server.getCapabilities': z.looseObject({
		capabilities: z.looseObject({
			'm.change_password': mChangePasswordRecord.nullish(),
			'm.forget_forced_upon_leave': z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			'm.room_versions': z
				.looseObject({
					default: z.string().nullish(),
					available: z.record(z.string(), z.string().nullable()).nullish(),
				})
				.nullish(),
			'm.set_displayname': mSetDisplaynameRecord.nullish(),
			'm.set_avatar_url': mSetDisplaynameRecord.nullish(),
			'm.3pid_changes': mChangePasswordRecord.nullish(),
			'm.get_login_token': mChangePasswordRecord.nullish(),
			'm.preview_url': z
				.looseObject({ enabled: z.boolean().nullish() })
				.nullish(),
			'm.delayed_events': z
				.looseObject({
					max_delay_ms: z.number().nullish(),
					max_scheduled: z.number().nullish(),
				})
				.nullish(),
			'm.profile_fields': z
				.looseObject({
					allowed: z.array(z.string()).nullish(),
					disallowed: z.array(z.string()).nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
			'm.account_moderation': z
				.looseObject({
					suspend: z.boolean().nullish(),
					lock: z.boolean().nullish(),
				})
				.nullish(),
		}),
	}),
	'server.listCallTransports': z.looseObject({
		transports: z.array(z.looseObject({ type: z.string().nullish() })),
	}),
	'rooms.listJoined': z.looseObject({ joined_rooms: z.array(z.string()) }),
	'rooms.getSummary': z.looseObject({
		canonical_alias: z.string().nullish(),
		name: z.string().nullish(),
		num_joined_members: z.number().nullish(),
		room_id: z.string(),
		topic: z.string().nullish(),
		world_readable: z.boolean().nullish(),
		guest_can_join: z.boolean().nullish(),
		avatar_url: z.string().nullish(),
		join_rule: z.string().nullish(),
		room_type: z.string().nullish(),
		allowed_room_ids: z.array(z.string()).nullish(),
		encryption: z.string().nullish(),
		room_version: z.string().nullish(),
		membership: z.string().nullish(),
	}),
	'rooms.listShared': z.looseObject({
		joined: z.array(z.string()),
		count: z.number().nullish(),
		next_batch: z.string().nullish(),
	}),
	'rooms.listSpaceRooms': z.looseObject({
		rooms: z.array(
			z.looseObject({
				canonical_alias: z.string().nullish(),
				name: z.string().nullish(),
				num_joined_members: z.number().nullish(),
				room_id: z.string().nullish(),
				topic: z.string().nullish(),
				world_readable: z.boolean().nullish(),
				guest_can_join: z.boolean().nullish(),
				avatar_url: z.string().nullish(),
				join_rule: z.string().nullish(),
				room_type: z.json().nullish(),
				allowed_room_ids: z.json().nullish(),
				encryption: z.json().nullish(),
				room_version: z.json().nullish(),
				children_state: z
					.array(
						z.looseObject({
							content: map.nullish(),
							state_key: z.string().nullish(),
							type: z.string().nullish(),
							sender: z.string().nullish(),
							origin_server_ts: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		next_batch: z.string().nullish(),
	}),
	'rooms.create': z.looseObject({ room_id: z.string() }),
	'rooms.createDirect': z.looseObject({ room_id: z.string() }),
	'rooms.createDirectWithAdmins': z.looseObject({ room_id: z.string() }),
	'rooms.join': z.looseObject({ room_id: z.string() }),
	'rooms.knock': z.looseObject({ room_id: z.string() }),
	'rooms.leave': map,
	'rooms.forget': map,
	'rooms.invite': map,
	'rooms.kick': map,
	'rooms.ban': map,
	'rooms.unban': map,
	'rooms.listMembers': z.looseObject({ chunk: z.array(chunkRecord) }),
	'rooms.listJoinedMembers': z.looseObject({ joined: map }),
	'rooms.listState': z.array(chunkRecord),
	'rooms.getState': z.union([
		map,
		z.looseObject({
			content: map.nullish(),
			type: z.string().nullish(),
			event_id: z.string().nullish(),
			sender: z.string().nullish(),
			origin_server_ts: z.number().nullish(),
			unsigned: z.looseObject({ age: z.number().nullish() }).nullish(),
			room_id: z.string().nullish(),
			state_key: z.string().nullish(),
		}),
	]),
	'rooms.setPowerLevels': z.looseObject({ event_id: z.string() }),
	'rooms.setState': z.looseObject({ event_id: z.string() }),
	'rooms.setName': z.looseObject({ event_id: z.string() }),
	'rooms.setTopic': z.looseObject({ event_id: z.string() }),
	'rooms.upgrade': z.looseObject({ replacement_room: z.string() }),
	'rooms.report': map,
	'aliases.list': z.looseObject({ aliases: z.array(z.string()) }),
	'aliases.get': z.looseObject({
		room_id: z.string(),
		servers: z.array(z.string()).nullish(),
	}),
	'aliases.create': map,
	'aliases.remove': map,
	'directory.list': z.looseObject({
		chunk: z.array(
			z.looseObject({
				canonical_alias: z.string().nullish(),
				name: z.string().nullish(),
				num_joined_members: z.number().nullish(),
				room_id: z.string().nullish(),
				topic: z.string().nullish(),
				world_readable: z.boolean().nullish(),
				guest_can_join: z.boolean().nullish(),
				avatar_url: z.string().nullish(),
				join_rule: z.string().nullish(),
				room_type: z.string().nullish(),
			}),
		),
		next_batch: z.string().nullish(),
		prev_batch: z.string().nullish(),
		total_room_count_estimate: z.number().nullish(),
	}),
	'directory.search': z.looseObject({
		chunk: z.array(
			z.looseObject({
				canonical_alias: z.string().nullish(),
				name: z.string().nullish(),
				num_joined_members: z.number().nullish(),
				room_id: z.string().nullish(),
				topic: z.string().nullish(),
				world_readable: z.boolean().nullish(),
				guest_can_join: z.boolean().nullish(),
				avatar_url: z.string().nullish(),
				join_rule: z.string().nullish(),
				room_type: z.string().nullish(),
			}),
		),
		next_batch: z.string().nullish(),
		prev_batch: z.string().nullish(),
		total_room_count_estimate: z.number().nullish(),
	}),
	'directory.getVisibility': z.looseObject({ visibility: z.string() }),
	'directory.setVisibility': map,
	'messages.list': z.looseObject({
		start: z.string().nullish(),
		end: z.string().nullish(),
		chunk: z.array(chunkRecord),
		state: z.array(chunkRecord).nullish(),
	}),
	'messages.send': z.looseObject({ event_id: z.string() }),
	'messages.react': z.looseObject({ event_id: z.string() }),
	'messages.redact': z.looseObject({ event_id: z.string() }),
	'messages.search': z.looseObject({
		search_categories: z.looseObject({
			room_events: z
				.looseObject({
					count: z.number().nullish(),
					highlights: z.array(z.string()).nullish(),
					results: z
						.array(
							z.looseObject({
								rank: z.number().nullish(),
								result: chunkRecord.nullish(),
								context: z
									.looseObject({
										start: z.string().nullish(),
										end: z.string().nullish(),
										profile_info: map.nullish(),
										events_before: z.array(chunkRecord).nullish(),
										events_after: z.array(chunkRecord).nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					state: map.nullish(),
					groups: z
						.record(
							z.string(),
							z
								.record(
									z.string(),
									z
										.looseObject({
											next_batch: z.string().nullish(),
											order: z.number().nullish(),
											results: z.array(z.string()).nullish(),
										})
										.nullable(),
								)
								.nullable(),
						)
						.nullish(),
					next_batch: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'messages.getContext': z.looseObject({
		start: z.string().nullish(),
		end: z.string().nullish(),
		events_before: z.array(chunkRecord).nullish(),
		event: chunkRecord.nullish(),
		events_after: z.array(chunkRecord).nullish(),
		state: z.array(chunkRecord).nullish(),
	}),
	'messages.report': map,
	'threads.list': z.looseObject({
		chunk: z.array(chunkRecord),
		next_batch: z.string().nullish(),
	}),
	'events.get': z.looseObject({
		event_id: z.string(),
		type: z.string().nullish(),
		state_key: z.string().nullish(),
		sender: z.string().nullish(),
		origin_server_ts: z.number().nullish(),
		content: map.nullish(),
		sticky: stickyRecord.nullish(),
		unsigned: unsignedRecord.nullish(),
		room_id: z.string().nullish(),
	}),
	'events.findByTime': z.looseObject({
		event_id: z.string(),
		origin_server_ts: z.number().nullish(),
	}),
	'events.send': z.looseObject({ event_id: z.string() }),
	'events.listRelations': z.looseObject({
		next_batch: z.string().nullish(),
		prev_batch: z.string().nullish(),
		recursion_depth: z.number().nullish(),
		chunk: z.array(chunkRecord),
	}),
	'events.listRelationsByKind': z.looseObject({
		next_batch: z.string().nullish(),
		prev_batch: z.string().nullish(),
		recursion_depth: z.number().nullish(),
		chunk: z.array(chunkRecord),
	}),
	'events.listRelationsByType': z.looseObject({
		next_batch: z.string().nullish(),
		prev_batch: z.string().nullish(),
		recursion_depth: z.number().nullish(),
		chunk: z.array(chunkRecord),
	}),
	'delayedEvents.schedule': z.looseObject({ delay_id: z.string() }),
	'delayedEvents.get': z.looseObject({
		delay_id: z.string(),
		room_id: z.string().nullish(),
		type: z.string().nullish(),
		state_key: z.string().nullish(),
		delay_ms: z.number().nullish(),
		delayed_since_ts: z.number().nullish(),
		content: map.nullish(),
		finalised: z
			.looseObject({
				error: z.looseObject({ errcode: z.string().nullish() }).nullish(),
				event_id: z.string().nullish(),
				finalised_ts: z.number().nullish(),
			})
			.nullish(),
	}),
	'delayedEvents.send': map,
	'delayedEvents.cancel': map,
	'delayedEvents.restart': map,
	'receipts.send': map,
	'receipts.setMarkers': map,
	'typing.set': map,
	'presence.get': z.looseObject({
		presence: z.string(),
		last_active_ago: z.number().nullish(),
		status_msg: z.string().nullish(),
		currently_active: z.boolean().nullish(),
	}),
	'presence.set': map,
	'profile.get': z.looseObject({
		avatar_url: z.string().nullish(),
		displayname: z.string().nullish(),
		'm.tz': z.string().nullish(),
	}),
	'profile.getField': map,
	'profile.setDisplayName': map,
	'profile.setAvatar': map,
	'profile.setField': map,
	'profile.removeField': map,
	'users.search': z.looseObject({
		results: z.array(
			z.looseObject({
				user_id: z.string().nullish(),
				display_name: z.string().nullish(),
				avatar_url: z.string().nullish(),
			}),
		),
		limited: z.boolean().nullish(),
	}),
	'users.report': map,
	'media.upload': z.looseObject({ content_uri: z.string() }),
	'media.download': FileOutputSchema,
	'media.getThumbnail': FileOutputSchema,
	'media.getUrlPreview': z.looseObject({
		'matrix:image:size': z.number().nullish(),
		'og:image': z.string().nullish(),
	}),
	'media.getLimits': z.looseObject({ 'm.upload.size': z.number().nullish() }),
	'sync.get': z.looseObject({
		next_batch: z.string(),
		rooms: z
			.looseObject({
				join: map.nullish(),
				invite: map.nullish(),
				knock: map.nullish(),
				leave: map.nullish(),
			})
			.nullish(),
		presence: presenceRecord.nullish(),
		account_data: presenceRecord.nullish(),
		to_device: map.nullish(),
		device_lists: map.nullish(),
		device_one_time_keys_count: z
			.record(z.string(), z.number().nullable())
			.nullish(),
	}),
	'filters.create': z.looseObject({ filter_id: z.string() }),
	'filters.get': z.looseObject({
		event_fields: z.array(z.string()).nullish(),
		event_format: z.string().nullish(),
		presence: presenceRecord2.nullish(),
		account_data: presenceRecord2.nullish(),
		room: z
			.looseObject({
				not_rooms: z.array(z.string()).nullish(),
				rooms: z.array(z.string()).nullish(),
				ephemeral: ephemeralRecord.nullish(),
				include_leave: z.boolean().nullish(),
				state: ephemeralRecord.nullish(),
				timeline: ephemeralRecord.nullish(),
				account_data: ephemeralRecord.nullish(),
			})
			.nullish(),
	}),
	'notifications.list': z.looseObject({
		next_token: z.string().nullish(),
		notifications: z.array(
			z.looseObject({
				actions: z.array(z.union([map, z.string()])).nullish(),
				event: z
					.looseObject({
						event_id: z.string().nullish(),
						type: z.string().nullish(),
						state_key: z.string().nullish(),
						sender: z.string().nullish(),
						origin_server_ts: z.number().nullish(),
						content: map.nullish(),
						sticky: stickyRecord.nullish(),
						unsigned: z
							.looseObject({
								age: z.number().nullish(),
								redacted_because: map.nullish(),
								transaction_id: z.string().nullish(),
								delay_id: z.string().nullish(),
								prev_content: map.nullish(),
								prev_sender: z.string().nullish(),
								replaces_state: z.string().nullish(),
								membership: z.string().nullish(),
								sticky_duration_remaining_ms: z.number().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				profile_tag: z.string().nullish(),
				read: z.boolean().nullish(),
				room_id: z.string().nullish(),
				ts: z.number().nullish(),
			}),
		),
	}),
	'pushRules.list': z.looseObject({
		global: z.looseObject({
			content: z.array(contentRecord).nullish(),
			override: z.array(contentRecord).nullish(),
			room: z.array(contentRecord).nullish(),
			sender: z.array(contentRecord).nullish(),
			underride: z.array(contentRecord).nullish(),
		}),
	}),
	'pushRules.get': z.looseObject({
		actions: z.array(z.union([z.string(), map])).nullish(),
		default: z.boolean().nullish(),
		enabled: z.boolean().nullish(),
		rule_id: z.string(),
		conditions: z.array(conditionRecord).nullish(),
		pattern: z.string().nullish(),
	}),
	'pushRules.set': map,
	'pushRules.remove': map,
	'pushRules.getEnabled': z.looseObject({ enabled: z.boolean() }),
	'pushRules.setEnabled': map,
	'pushRules.getActions': z.looseObject({
		actions: z.array(z.union([z.string(), map])),
	}),
	'pushRules.setActions': map,
	'pushers.list': z.looseObject({
		pushers: z.array(
			z.looseObject({
				pushkey: z.string().nullish(),
				kind: z.string().nullish(),
				app_id: z.string().nullish(),
				app_display_name: z.string().nullish(),
				device_display_name: z.string().nullish(),
				profile_tag: z.string().nullish(),
				lang: z.string().nullish(),
				data: z
					.looseObject({
						url: z.string().nullish(),
						format: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'devices.list': z.looseObject({
		devices: z.array(
			z.looseObject({
				device_id: z.string().nullish(),
				display_name: z.string().nullish(),
				last_seen_ip: z.string().nullish(),
				last_seen_ts: z.number().nullish(),
			}),
		),
	}),
	'devices.get': z.looseObject({
		device_id: z.string(),
		display_name: z.string().nullish(),
		last_seen_ip: z.string().nullish(),
		last_seen_ts: z.number().nullish(),
	}),
	'devices.rename': map,
	'tags.list': z.looseObject({
		tags: z.record(
			z.string(),
			z.looseObject({ order: z.number().nullish() }).nullable(),
		),
	}),
	'tags.set': map,
	'tags.remove': map,
	'accountData.get': map,
	'accountData.set': map,
	'accountData.getForRoom': map,
	'accountData.setForRoom': map,
	'bridges.listProtocols': z.record(
		z.string(),
		bridgesListProtocolsRecord.nullable(),
	),
	'bridges.getProtocol': z.looseObject({
		user_fields: z.array(z.string()).nullish(),
		location_fields: z.array(z.string()).nullish(),
		icon: z.string().nullish(),
		field_types: z
			.record(
				z.string(),
				z
					.looseObject({
						regexp: z.string().nullish(),
						placeholder: z.string().nullish(),
					})
					.nullable(),
			)
			.nullish(),
		instances: z
			.array(
				z.looseObject({
					desc: z.string().nullish(),
					icon: z.string().nullish(),
					fields: map.nullish(),
					network_id: z.string().nullish(),
					instance_id: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'bridges.listRooms': z.array(bridgesListRoomRecord),
	'bridges.listUsers': z.array(bridgesListUserRecord),
	'bridges.findByRoom': z.array(bridgesListRoomRecord),
	'bridges.findByUser': z.array(bridgesListUserRecord),
	'admin.getSessions': z.looseObject({
		user_id: z.string().nullish(),
		devices: z
			.record(
				z.string(),
				z
					.looseObject({
						sessions: z
							.array(
								z.looseObject({
									connections: z
										.array(
											z.looseObject({
												ip: z.string().nullish(),
												last_seen: z.number().nullish(),
												user_agent: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					})
					.nullable(),
			)
			.nullish(),
	}),
	'admin.getSuspension': z.looseObject({ suspended: z.boolean() }),
	'admin.setSuspension': z.looseObject({ suspended: z.boolean() }),
	'admin.getLock': z.looseObject({ locked: z.boolean() }),
	'admin.setLock': z.looseObject({ locked: z.boolean() }),
};
