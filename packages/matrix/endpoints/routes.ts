import type { Route } from '../client';

// https://spec.matrix.org/latest/client-server-api/
export const routes = {
	'me.get': {
		method: 'GET',
		path: '/_matrix/client/v3/account/whoami',
		description: 'Read which account and session the access token belongs to.',
		riskLevel: 'read',
	},
	'me.listContacts': {
		method: 'GET',
		path: '/_matrix/client/v3/account/3pid',
		description: 'List the email addresses and phone numbers of your account.',
		riskLevel: 'read',
	},
	'me.removeContact': {
		method: 'POST',
		path: '/_matrix/client/v3/account/3pid/delete',
		description:
			'Remove an email address or phone number from your account. It can no longer be used to recover the account.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'me.unbindContact': {
		method: 'POST',
		path: '/_matrix/client/v3/account/3pid/unbind',
		description:
			'Stop people finding you by an email address or phone number. It stays on your account.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'server.listVersions': {
		method: 'GET',
		path: '/_matrix/client/versions',
		description: 'List the versions of the Matrix API the homeserver supports.',
		riskLevel: 'read',
	},
	'server.getCapabilities': {
		method: 'GET',
		path: '/_matrix/client/v3/capabilities',
		description:
			'Read what the homeserver lets you do, such as changing your name or scheduling messages.',
		riskLevel: 'read',
	},
	'server.listCallTransports': {
		method: 'GET',
		path: '/_matrix/client/v1/rtc/transports',
		description: 'List the call services of the homeserver.',
		riskLevel: 'read',
	},
	'rooms.listJoined': {
		method: 'GET',
		path: '/_matrix/client/v3/joined_rooms',
		description: 'List the IDs of the rooms you are in.',
		riskLevel: 'read',
	},
	'rooms.getSummary': {
		method: 'GET',
		path: '/_matrix/client/v1/room_summary/{roomIdOrAlias}',
		description:
			'Read the name, topic, member count and join rule of a room, also before you join it.',
		riskLevel: 'read',
		query: ['via'],
	},
	'rooms.listShared': {
		method: 'GET',
		path: '/_matrix/client/v1/mutual_rooms',
		description: 'List the rooms you share with a person. Newer servers only.',
		riskLevel: 'read',
		query: ['user_id', 'from'],
	},
	'rooms.listSpaceRooms': {
		method: 'GET',
		path: '/_matrix/client/v1/rooms/{roomId}/hierarchy',
		description: 'List the rooms and spaces inside a space.',
		riskLevel: 'read',
		query: ['suggested_only', 'limit', 'max_depth', 'from'],
	},
	'rooms.create': {
		method: 'POST',
		path: '/_matrix/client/v3/createRoom',
		description:
			'Create a private room or space with you as the only member and admin. Invite people with rooms.invite. People can only join with an invitation. rooms.setState opens it to others.',
		riskLevel: 'write',
		type: 'application/json',
		fixed: { preset: 'private_chat' },
	},
	'rooms.createDirect': {
		method: 'POST',
		path: '/_matrix/client/v3/createRoom',
		description:
			'Create a direct message room and invite people to it. They get an invitation.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { is_direct: true, preset: 'private_chat' },
	},
	'rooms.createDirectWithAdmins': {
		method: 'POST',
		path: '/_matrix/client/v3/createRoom',
		description:
			'Create a direct message room and give everyone you invite the same full rights as you.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { is_direct: true, preset: 'trusted_private_chat' },
	},
	'rooms.join': {
		method: 'POST',
		path: '/_matrix/client/v3/join/{roomIdOrAlias}',
		description:
			'Join a room by ID or address, or accept an invitation. The members can see it.',
		riskLevel: 'write',
		query: ['via'],
		type: 'application/json',
	},
	'rooms.knock': {
		method: 'POST',
		path: '/_matrix/client/v3/knock/{roomIdOrAlias}',
		description: 'Ask to be let into a room. Its members see the request.',
		riskLevel: 'destructive',
		query: ['via'],
		type: 'application/json',
	},
	'rooms.leave': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/leave',
		description:
			'Leave a room or turn down an invitation. You need a new invitation to come back to a private room.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.forget': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/forget',
		description:
			'Forget a room you have left. You can no longer read its history. When nobody on your homeserver still has the room, the server can delete it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.invite': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/invite',
		description:
			'Invite a person to a room. With the usual settings they can also read the messages sent before they joined.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.kick': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/kick',
		description:
			'Remove a person from a room. They can come back if the room lets them in.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.ban': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/ban',
		description: 'Remove a person from a room and keep them out.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.unban': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/unban',
		description: 'Lift a ban, so the person can join or be invited again.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.listMembers': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/members',
		description:
			'List the membership events of a room, with invited, banned and former members.',
		riskLevel: 'read',
		query: ['at', 'membership', 'not_membership'],
	},
	'rooms.listJoinedMembers': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/joined_members',
		description: 'List who is in a room now, with names and pictures.',
		riskLevel: 'read',
	},
	'rooms.listState': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/state',
		description:
			'Read all settings of a room, such as name, topic, join rule, permissions and members. Large for busy rooms.',
		riskLevel: 'read',
	},
	'rooms.getState': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/state/{eventType}/{stateKey}',
		description: 'Read one setting of a room, such as m.room.power_levels.',
		riskLevel: 'read',
		query: ['format'],
		saved: true,
	},
	'rooms.setPowerLevels': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/state/m.room.power_levels/',
		description:
			'Set who is admin or moderator of a room and what each level may do. Everything is replaced, so read it first with rooms.getState and m.room.power_levels.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.setState': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/state/{eventType}/{stateKey}',
		description:
			'Replace one setting of a room, such as its permissions or join rule. Everything you leave out is lost. Encryption cannot be turned off again. With m.room.member it invites, removes or bans the person in stateKey.',
		riskLevel: 'destructive',
		type: 'application/json',
		whole: true,
	},
	'rooms.setName': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/state/m.room.name/',
		description: 'Rename a room. A notice shows in the room.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'rooms.setTopic': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/state/m.room.topic/',
		description: 'Set the topic of a room. A notice shows in the room.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'rooms.upgrade': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/upgrade',
		description:
			'Replace a room with a new one of another version. The old room is closed and everyone has to join the new one. Its addresses move to the new room.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'rooms.report': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/report',
		description: 'Report a room to the people who run your homeserver.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'aliases.list': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/aliases',
		description: 'List the addresses of a room on your homeserver.',
		riskLevel: 'read',
	},
	'aliases.get': {
		method: 'GET',
		path: '/_matrix/client/v3/directory/room/{roomAlias}',
		description:
			'Find the room ID behind an address such as #matrix:matrix.org.',
		riskLevel: 'read',
	},
	'aliases.create': {
		method: 'PUT',
		path: '/_matrix/client/v3/directory/room/{roomAlias}',
		description: 'Give a room another address.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'aliases.remove': {
		method: 'DELETE',
		path: '/_matrix/client/v3/directory/room/{roomAlias}',
		description:
			'Remove an address of a room. Links to it stop working. If it was the main address, the room loses that too.',
		riskLevel: 'destructive',
	},
	'directory.list': {
		method: 'GET',
		path: '/_matrix/client/v3/publicRooms',
		description: 'List the public rooms of a homeserver.',
		riskLevel: 'read',
		query: ['limit', 'since', 'server'],
	},
	'directory.search': {
		method: 'POST',
		path: '/_matrix/client/v3/publicRooms',
		description: 'Search the public rooms of a homeserver.',
		riskLevel: 'read',
		query: ['server'],
		type: 'application/json',
	},
	'directory.getVisibility': {
		method: 'GET',
		path: '/_matrix/client/v3/directory/list/room/{roomId}',
		description: 'Read whether a room is in the public room list.',
		riskLevel: 'read',
	},
	'directory.setVisibility': {
		method: 'PUT',
		path: '/_matrix/client/v3/directory/list/room/{roomId}',
		description: 'Add a room to the public room list, or take it out.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'messages.list': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/messages',
		description:
			'Read the messages and other events of a room, newest first with dir b. Encrypted messages come back unreadable.',
		riskLevel: 'read',
		query: ['from', 'to', 'dir', 'limit', 'filter'],
	},
	'messages.send': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/send/m.room.message/{txnId}',
		description:
			'Send a message to a room. It can be a reply, a thread message, an edit or a file. Encrypted rooms are refused.',
		riskLevel: 'destructive',
		query: ['sticky_duration_ms'],
		type: 'application/json',
		text: true,
	},
	'messages.react': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/send/m.reaction/{txnId}',
		description:
			'Add an emoji reaction to a message. Take it back with messages.redact and its event ID.',
		riskLevel: 'write',
		query: ['sticky_duration_ms'],
		type: 'application/json',
	},
	'messages.redact': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/redact/{eventId}/{txnId}',
		description:
			'Delete the content of a message or other event for everyone. It cannot be brought back. Some servers accept an unknown event ID without an error.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'messages.search': {
		method: 'POST',
		path: '/_matrix/client/v3/search',
		description:
			'Search the text of messages, room names and topics in your rooms. Encrypted rooms are not searched.',
		riskLevel: 'read',
		query: ['next_batch'],
		type: 'application/json',
	},
	'messages.getContext': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/context/{eventId}',
		description: 'Read a message with the ones just before and after it.',
		riskLevel: 'read',
		query: ['limit', 'filter'],
	},
	'messages.report': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/report/{eventId}',
		description: 'Report a message to the people who run your homeserver.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'threads.list': {
		method: 'GET',
		path: '/_matrix/client/v1/rooms/{roomId}/threads',
		description: 'List the threads of a room, latest activity first.',
		riskLevel: 'read',
		query: ['include', 'limit', 'from'],
	},
	'events.get': {
		method: 'GET',
		path: '/_matrix/client/v3/rooms/{roomId}/event/{eventId}',
		description: 'Read one message or other event.',
		riskLevel: 'read',
	},
	'events.findByTime': {
		method: 'GET',
		path: '/_matrix/client/v1/rooms/{roomId}/timestamp_to_event',
		description:
			'Find the event closest to a point in time, to start reading from there.',
		riskLevel: 'read',
		query: ['ts', 'dir'],
	},
	'events.send': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/send/{eventType}/{txnId}',
		description:
			'Send an event of any type to a room, such as a poll. Encrypted rooms are refused.',
		riskLevel: 'destructive',
		type: 'application/json',
		whole: true,
		text: true,
	},
	'events.listRelations': {
		method: 'GET',
		path: '/_matrix/client/v1/rooms/{roomId}/relations/{eventId}',
		description:
			'List the replies in a thread, reactions and edits of a message.',
		riskLevel: 'read',
		query: ['from', 'to', 'limit', 'dir', 'recurse'],
	},
	'events.listRelationsByKind': {
		method: 'GET',
		path: '/_matrix/client/v1/rooms/{roomId}/relations/{eventId}/{relType}',
		description:
			'List one kind of relation of a message, such as m.thread for the messages of a thread.',
		riskLevel: 'read',
		query: ['from', 'to', 'limit', 'dir', 'recurse'],
	},
	'events.listRelationsByType': {
		method: 'GET',
		path: '/_matrix/client/v1/rooms/{roomId}/relations/{eventId}/{relType}/{eventType}',
		description:
			'List one kind of relation of a message, limited to one event type.',
		riskLevel: 'read',
		query: ['from', 'to', 'limit', 'dir', 'recurse'],
	},
	'delayedEvents.schedule': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/delayed_event/{eventType}/{txnId}',
		description:
			'Schedule a message or other event for later. Encrypted rooms are refused. Newer servers only. If the room turns on encryption in the meantime, the event still goes out unencrypted.',
		riskLevel: 'destructive',
		type: 'application/json',
		text: true,
	},
	'delayedEvents.get': {
		method: 'GET',
		path: '/_matrix/client/v1/delayed_events/{delayId}',
		description: 'Read a scheduled event and whether it was sent.',
		riskLevel: 'read',
		hide: ['finalised.error.error'],
	},
	'delayedEvents.send': {
		method: 'POST',
		path: '/_matrix/client/v1/delayed_events/{delayId}/send',
		description:
			'Send a scheduled event now. It goes out as plain text, also when the room was encrypted after you scheduled it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'delayedEvents.cancel': {
		method: 'POST',
		path: '/_matrix/client/v1/delayed_events/{delayId}/cancel',
		description: 'Cancel a scheduled event. It is not sent.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'delayedEvents.restart': {
		method: 'POST',
		path: '/_matrix/client/v1/delayed_events/{delayId}/restart',
		description:
			'Start the wait of a scheduled event again from the beginning.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'receipts.send': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/receipt/{receiptType}/{eventId}',
		description:
			'Mark a room or thread as read up to a message. With m.read the others see it, with m.read.private only you.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'receipts.setMarkers': {
		method: 'POST',
		path: '/_matrix/client/v3/rooms/{roomId}/read_markers',
		description: 'Set how far you have read in a room. The others see m.read.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'typing.set': {
		method: 'PUT',
		path: '/_matrix/client/v3/rooms/{roomId}/typing/{userId}',
		description: 'Show or stop showing that you are typing.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'presence.get': {
		method: 'GET',
		path: '/_matrix/client/v3/presence/{userId}/status',
		description: 'Read whether a person is online, with their status text.',
		riskLevel: 'read',
	},
	'presence.set': {
		method: 'PUT',
		path: '/_matrix/client/v3/presence/{userId}/status',
		description:
			'Set whether you are online, and your status text. On servers with presence turned off, nothing changes and no error comes back.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'profile.get': {
		method: 'GET',
		path: '/_matrix/client/v3/profile/{userId}',
		description: 'Read the profile of a person.',
		riskLevel: 'read',
		saved: true,
	},
	'profile.getField': {
		method: 'GET',
		path: '/_matrix/client/v3/profile/{userId}/{keyName}',
		description: 'Read one field of a profile.',
		riskLevel: 'read',
		saved: true,
	},
	'profile.setDisplayName': {
		method: 'PUT',
		path: '/_matrix/client/v3/profile/{userId}/displayname',
		description: 'Change your display name. It changes in all your rooms.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'profile.setAvatar': {
		method: 'PUT',
		path: '/_matrix/client/v3/profile/{userId}/avatar_url',
		description: 'Change your picture. Upload it with media.upload first.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'profile.setField': {
		method: 'PUT',
		path: '/_matrix/client/v3/profile/{userId}/{keyName}',
		description:
			'Set one field of your profile, such as m.tz for your time zone. Others can see it.',
		riskLevel: 'write',
		type: 'application/json',
		whole: true,
	},
	'profile.removeField': {
		method: 'DELETE',
		path: '/_matrix/client/v3/profile/{userId}/{keyName}',
		description:
			'Remove one field from your profile. Removing displayname or avatar_url leaves it empty.',
		riskLevel: 'destructive',
	},
	'users.search': {
		method: 'POST',
		path: '/_matrix/client/v3/user_directory/search',
		description: 'Search for people by name or user ID.',
		riskLevel: 'read',
		type: 'application/json',
	},
	'users.report': {
		method: 'POST',
		path: '/_matrix/client/v3/users/{userId}/report',
		description: 'Report a person to the people who run your homeserver.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'media.upload': {
		method: 'POST',
		path: '/_matrix/media/v3/upload',
		description:
			'Upload a file to the homeserver and get its mxc:// address, for messages.send. Matrix has no call to delete it.',
		riskLevel: 'destructive',
		type: 'application/octet-stream',
		upload: true,
	},
	'media.download': {
		method: 'GET',
		path: '/_matrix/client/v1/media/download/{serverName}/{mediaId}',
		description: 'Download a file from its mxc:// address.',
		riskLevel: 'read',
		accept: '*/*',
		download: true,
	},
	'media.getThumbnail': {
		method: 'GET',
		path: '/_matrix/client/v1/media/thumbnail/{serverName}/{mediaId}',
		description: 'Download a small version of a picture.',
		riskLevel: 'read',
		query: ['width', 'height', 'method', 'animated'],
		accept: '*/*',
		download: true,
	},
	'media.getUrlPreview': {
		method: 'GET',
		path: '/_matrix/client/v1/media/preview_url',
		description:
			'Read the title, description and picture of a web page. The homeserver opens the page.',
		riskLevel: 'read',
		query: ['url', 'ts'],
	},
	'media.getLimits': {
		method: 'GET',
		path: '/_matrix/client/v1/media/config',
		description: 'Read how large an upload can be.',
		riskLevel: 'read',
	},
	'sync.get': {
		method: 'GET',
		path: '/_matrix/client/v3/sync',
		description:
			"Get everything new since your last sync: messages, invitations, read receipts and room changes. With since, the server drops the encryption messages waiting for this session, so don't use the token of a session that an app still uses.",
		riskLevel: 'write',
		query: ['filter', 'since', 'full_state', 'timeout', 'use_state_after'],
		hide: [
			'to_device',
			'device_lists',
			'device_one_time_keys_count',
			'device_unused_fallback_key_types',
		],
		always: { set_presence: 'offline' },
	},
	'filters.create': {
		method: 'POST',
		path: '/_matrix/client/v3/user/{userId}/filter',
		description: 'Save a filter for sync.get.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'filters.get': {
		method: 'GET',
		path: '/_matrix/client/v3/user/{userId}/filter/{filterId}',
		description: 'Read a saved filter.',
		riskLevel: 'read',
	},
	'notifications.list': {
		method: 'GET',
		path: '/_matrix/client/v3/notifications',
		description: 'List the messages you were notified about.',
		riskLevel: 'read',
		query: ['from', 'limit', 'only'],
	},
	'pushRules.list': {
		method: 'GET',
		path: '/_matrix/client/v3/pushrules/',
		description: 'List your rules for which messages notify you.',
		riskLevel: 'read',
	},
	'pushRules.get': {
		method: 'GET',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}',
		description: 'Read one notification rule.',
		riskLevel: 'read',
	},
	'pushRules.set': {
		method: 'PUT',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}',
		description:
			'Add a notification rule, or replace the whole rule with this ID.',
		riskLevel: 'destructive',
		query: ['before', 'after'],
		type: 'application/json',
	},
	'pushRules.remove': {
		method: 'DELETE',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}',
		description:
			'Delete a notification rule. Built-in rules cannot be deleted, only turned off.',
		riskLevel: 'destructive',
	},
	'pushRules.getEnabled': {
		method: 'GET',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}/enabled',
		description: 'Read whether a notification rule is on.',
		riskLevel: 'read',
	},
	'pushRules.setEnabled': {
		method: 'PUT',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}/enabled',
		description: 'Turn a notification rule on or off.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'pushRules.getActions': {
		method: 'GET',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}/actions',
		description: 'Read what a notification rule does.',
		riskLevel: 'read',
	},
	'pushRules.setActions': {
		method: 'PUT',
		path: '/_matrix/client/v3/pushrules/global/{kind}/{ruleId}/actions',
		description:
			'Set what a notification rule does. The actions you give replace the ones before.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'pushers.list': {
		method: 'GET',
		path: '/_matrix/client/v3/pushers',
		description:
			'List where your push notifications go. The push keys are left out. Keys in an address show as ***.',
		riskLevel: 'read',
		mask: true,
		hide: ['pushers[].pushkey'],
	},
	'devices.list': {
		method: 'GET',
		path: '/_matrix/client/v3/devices',
		description:
			'List the sessions signed in to your account, with the last IP address and time.',
		riskLevel: 'read',
	},
	'devices.get': {
		method: 'GET',
		path: '/_matrix/client/v3/devices/{deviceId}',
		description: 'Read one session of your account.',
		riskLevel: 'read',
	},
	'devices.rename': {
		method: 'PUT',
		path: '/_matrix/client/v3/devices/{deviceId}',
		description: 'Rename a session.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'tags.list': {
		method: 'GET',
		path: '/_matrix/client/v3/user/{userId}/rooms/{roomId}/tags',
		description: 'List your tags on a room.',
		riskLevel: 'read',
	},
	'tags.set': {
		method: 'PUT',
		path: '/_matrix/client/v3/user/{userId}/rooms/{roomId}/tags/{tag}',
		description: 'Tag a room for yourself, for example m.favourite.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'tags.remove': {
		method: 'DELETE',
		path: '/_matrix/client/v3/user/{userId}/rooms/{roomId}/tags/{tag}',
		description: 'Take your tag off a room.',
		riskLevel: 'write',
	},
	'accountData.get': {
		method: 'GET',
		path: '/_matrix/client/v3/user/{userId}/account_data/{type}',
		description:
			'Read one of your account settings that apps share, such as m.direct.',
		riskLevel: 'read',
		saved: true,
	},
	'accountData.set': {
		method: 'PUT',
		path: '/_matrix/client/v3/user/{userId}/account_data/{type}',
		description:
			'Replace one of your account settings that apps share. Everything you leave out is lost.',
		riskLevel: 'destructive',
		type: 'application/json',
		whole: true,
	},
	'accountData.getForRoom': {
		method: 'GET',
		path: '/_matrix/client/v3/user/{userId}/rooms/{roomId}/account_data/{type}',
		description: 'Read one of your settings for a room.',
		riskLevel: 'read',
		saved: true,
	},
	'accountData.setForRoom': {
		method: 'PUT',
		path: '/_matrix/client/v3/user/{userId}/rooms/{roomId}/account_data/{type}',
		description:
			'Replace one of your settings for a room. Everything you leave out is lost.',
		riskLevel: 'destructive',
		type: 'application/json',
		whole: true,
	},
	'bridges.listProtocols': {
		method: 'GET',
		path: '/_matrix/client/v3/thirdparty/protocols',
		description: 'List the other chat networks the homeserver is bridged to.',
		riskLevel: 'read',
	},
	'bridges.getProtocol': {
		method: 'GET',
		path: '/_matrix/client/v3/thirdparty/protocol/{protocol}',
		description: 'Read one bridged network, with the fields to search it by.',
		riskLevel: 'read',
	},
	'bridges.listRooms': {
		method: 'GET',
		path: '/_matrix/client/v3/thirdparty/location/{protocol}',
		description:
			'Find the Matrix rooms that stand for a channel on a bridged network.',
		riskLevel: 'read',
		query: ['fields'],
	},
	'bridges.listUsers': {
		method: 'GET',
		path: '/_matrix/client/v3/thirdparty/user/{protocol}',
		description:
			'Find the Matrix users that stand for a person on a bridged network.',
		riskLevel: 'read',
		query: ['fields'],
	},
	'bridges.findByRoom': {
		method: 'GET',
		path: '/_matrix/client/v3/thirdparty/location',
		description: 'Find the bridged channel behind a Matrix room.',
		riskLevel: 'read',
		query: ['alias'],
	},
	'bridges.findByUser': {
		method: 'GET',
		path: '/_matrix/client/v3/thirdparty/user',
		description: 'Find the bridged person behind a Matrix user.',
		riskLevel: 'read',
		query: ['userid'],
	},
	'admin.getSessions': {
		method: 'GET',
		path: '/_matrix/client/v3/admin/whois/{userId}',
		description:
			'List the sessions of a person, with IP addresses. For others than yourself you must be a server admin.',
		riskLevel: 'read',
	},
	'admin.getSuspension': {
		method: 'GET',
		path: '/_matrix/client/v1/admin/suspend/{userId}',
		description: 'Read whether an account is suspended. Server admins only.',
		riskLevel: 'read',
	},
	'admin.setSuspension': {
		method: 'PUT',
		path: '/_matrix/client/v1/admin/suspend/{userId}',
		description:
			'Suspend an account, so it can only read, or lift the suspension. Server admins only. Newer servers only.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'admin.getLock': {
		method: 'GET',
		path: '/_matrix/client/v1/admin/lock/{userId}',
		description: 'Read whether an account is locked. Server admins only.',
		riskLevel: 'read',
	},
	'admin.setLock': {
		method: 'PUT',
		path: '/_matrix/client/v1/admin/lock/{userId}',
		description:
			'Lock an account, so it cannot be used, or unlock it. Server admins only. Newer servers only.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
} as const satisfies Record<string, Route>;
