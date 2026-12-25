import type { Route } from '../client';

// https://docs.sendblue.com/api-v2/
export const routes = {
	'messages.send': {
		method: 'POST',
		path: '/api/send-message',
		description:
			'Send a text, media or App Card to one person by iMessage, SMS or RCS. It counts toward your line limits. Until the person has replied, links, phone numbers and media are refused, and pre_reply_override lets one such message through a day.',
		riskLevel: 'destructive',
		type: 'application/json',
		headers: { idempotency_key: 'Idempotency-Key' },
	},
	'messages.sendCarousel': {
		method: 'POST',
		path: '/api/send-carousel',
		description:
			'Send a swipeable set of 2 to 20 images to one person (number) or to a group (group_id or numbers).',
		riskLevel: 'destructive',
		type: 'application/json',
		headers: { idempotency_key: 'Idempotency-Key' },
	},
	'messages.updateAppCard': {
		method: 'POST',
		path: '/api/messages/{message_handle}/update-app-card',
		description:
			'Continue an App Card. The person gets a new message in the same card session.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'messages.list': {
		method: 'GET',
		path: '/api/v2/messages',
		description:
			'List messages, sent and received. For new incoming ones, filter by is_outbound false and your sendblue_number, newest first. Use dates rather than a large offset to read far back.',
		riskLevel: 'read',
		query: [
			'account_email',
			'created_at_gte',
			'created_at_lte',
			'from_number',
			'group_id',
			'is_outbound',
			'limit',
			'message_type',
			'number',
			'offset',
			'order_by',
			'order_direction',
			'sendblue_number',
			'sent_at_gte',
			'sent_at_lte',
			'service',
			'status',
			'to_number',
			'updated_at_gte',
			'updated_at_lte',
		],
	},
	'messages.get': {
		method: 'GET',
		path: '/api/v2/messages/{message_id}',
		description:
			'Read one message by its message_handle, with its delivery status.',
		riskLevel: 'read',
	},
	'messages.getStatus': {
		method: 'GET',
		path: '/api/status',
		description: 'Read the delivery status of a sent message.',
		riskLevel: 'read',
		query: ['handle'],
	},
	'messages.remove': {
		method: 'DELETE',
		path: '/api/message/{message_handle}',
		description:
			"Remove a message from Sendblue's records. The other person keeps it.",
		riskLevel: 'destructive',
	},
	'messages.react': {
		method: 'POST',
		path: '/api/send-reaction',
		description:
			'Add or take back a tapback on an iMessage you received. The other person sees it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'messages.markRead': {
		method: 'POST',
		path: '/api/mark-read',
		description:
			'Show the other person that you read their messages. Only in one-to-one chats, and it cannot be taken back.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'messages.setTyping': {
		method: 'POST',
		path: '/api/send-typing-indicator',
		description:
			'Show or stop the typing dots in a recent one-to-one iMessage chat.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'messages.requestLocation': {
		method: 'POST',
		path: '/api/request-location',
		description:
			'Send an iMessage that asks a person to share their location. Their answer arrives as a location message. Not for shared lines.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'groups.sendMessage': {
		method: 'POST',
		path: '/api/send-group-message',
		description:
			'Send a message to a group. Pass group_id for a group you have, or numbers to start a new one with those people.',
		riskLevel: 'destructive',
		type: 'application/json',
		headers: { idempotency_key: 'Idempotency-Key' },
	},
	'groups.get': {
		method: 'GET',
		path: '/api/v2/groups/{group_id}',
		description: 'Read a group with its members, name and photo.',
		riskLevel: 'read',
	},
	'groups.addMember': {
		method: 'POST',
		path: '/api/modify-group',
		description:
			'Add a person to an iMessage group. Everyone in the group sees it. If the result is unclear, read the group before trying again.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { modify_type: 'add_recipient' },
	},
	'groups.removeMember': {
		method: 'POST',
		path: '/api/modify-group',
		description:
			'Remove a person from an iMessage group of at least four. If the result is unclear, read the group before trying again.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { modify_type: 'remove_recipient' },
	},
	'groups.rename': {
		method: 'POST',
		path: '/api/v2/groups/{group_id}/name',
		description:
			'Change the name of an iMessage group for everyone in it. Null clears it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'groups.setPhoto': {
		method: 'POST',
		path: '/api/v2/groups/{group_id}/photo',
		description:
			'Change the photo of an iMessage group for everyone in it. Null clears it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'contacts.list': {
		method: 'GET',
		path: '/api/v2/contacts',
		description:
			'List contacts, newest first. Pass next_cursor back as cursor, with the same filters, until it is null.',
		riskLevel: 'read',
		query: ['cid', 'created_at_gte', 'cursor', 'limit', 'phone_number'],
		always: { pagination: 'cursor' },
	},
	'contacts.get': {
		method: 'GET',
		path: '/api/v2/contacts/{phone_number}',
		description: 'Read one contact by phone number.',
		riskLevel: 'read',
	},
	'contacts.count': {
		method: 'GET',
		path: '/api/v2/contacts/count',
		description: 'Count the contacts in the account.',
		riskLevel: 'read',
	},
	'contacts.lookup': {
		method: 'POST',
		path: '/api/v2/contacts/lookup',
		description:
			"Look up 1 to 100 phone numbers. Returns the ID and tags of those you have, and the numbers you don't.",
		riskLevel: 'read',
		type: 'application/json',
	},
	'contacts.create': {
		method: 'POST',
		path: '/api/v2/contacts',
		description:
			"Add a contact. To change one that exists use contacts.update and contacts.setTags. New custom variables are created on the way. The account's automations may message the customer.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'contacts.createMany': {
		method: 'POST',
		path: '/api/v2/contacts/bulk',
		description:
			"Add several contacts. A contact with the same number can be changed, and Sendblue doesn't say if its tags are then replaced. The call can succeed while some fail, so read failures. The account's automations may message the customer.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'contacts.update': {
		method: 'PUT',
		path: '/api/v2/contacts/{phone_number}',
		description:
			"Change a contact. Only the fields given change, null clears one, and custom variables are merged. For tags use contacts.setTags. The account's automations may message the customer.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'contacts.setTags': {
		method: 'PUT',
		path: '/api/v2/contacts/{phone_number}',
		description:
			"Replace all tags of a contact. Tags you leave out are removed, so send the full list. Each tag this adds runs the account's tag automations once, and they may message the customer. The account's automations may message the customer.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'contacts.remove': {
		method: 'DELETE',
		path: '/api/v2/contacts/{phone_number}',
		description: 'Delete a contact.',
		riskLevel: 'destructive',
	},
	'contacts.removeMany': {
		method: 'DELETE',
		path: '/api/v2/contacts',
		description: 'Delete several contacts by phone number.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'contacts.setOptOut': {
		method: 'POST',
		path: '/api/v2/contacts/opt-out',
		description:
			'Stop messages to a person, or allow them again with opted_out false. Only allow them again when the person asked for it.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'contacts.sendVerification': {
		method: 'POST',
		path: '/api/v2/contacts/verify',
		description: 'Send a verification message to a contact.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'verifiedContacts.list': {
		method: 'GET',
		path: '/v3/verified-contacts',
		description:
			"List the people who may text with your shared line, and that line's number.",
		riskLevel: 'read',
	},
	'verifiedContacts.get': {
		method: 'GET',
		path: '/v3/verified-contacts/{phone_number}',
		description: 'Read whether one person is verified for your shared line.',
		riskLevel: 'read',
	},
	'verifiedContacts.create': {
		method: 'POST',
		path: '/v3/verified-contacts',
		description:
			'Prepare a person for your shared line. They become verified once they text the returned number. Nothing is sent to them.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'lookups.checkImessage': {
		method: 'GET',
		path: '/api/evaluate-service',
		description:
			'Check whether a phone number or email address can get iMessages. It counts toward your lookup limit.',
		riskLevel: 'read',
		query: ['number'],
	},
	'lookups.checkCapabilities': {
		method: 'GET',
		path: '/api/check-capabilities',
		description:
			'Check iMessage and RCS for a phone number. Null means there was no clear answer. It counts toward your lookup limit.',
		riskLevel: 'read',
		query: ['number', 'from_number'],
	},
	'lookups.checkRcs': {
		method: 'GET',
		path: '/api/check-rcs-availability',
		description:
			'Check whether one of your lines can reach a number over RCS. It counts toward your lookup limit.',
		riskLevel: 'read',
		query: ['from_number', 'number'],
	},
	'locations.list': {
		method: 'GET',
		path: '/api/location',
		description:
			'List the people who share their location with one of your lines, with where they are now. Not for shared lines.',
		riskLevel: 'read',
		query: ['from_number'],
	},
	'locations.get': {
		method: 'GET',
		path: '/api/location/{number}',
		description:
			'Read where one person is now, if they share it with your line. Not for shared lines.',
		riskLevel: 'read',
		query: ['from_number'],
	},
	'media.upload': {
		method: 'POST',
		path: '/api/upload-file',
		description:
			'Upload a file of up to 100 MB to send. Returns a media_url for messages.send. Anyone with that address can open the file.',
		riskLevel: 'destructive',
		type: 'multipart/form-data',
	},
	'media.uploadFromUrl': {
		method: 'POST',
		path: '/api/upload-media-object',
		description:
			"Copy a file from a public address to Sendblue's storage, for use in a message.",
		riskLevel: 'write',
		type: 'application/json',
	},
	'lines.listStates': {
		method: 'GET',
		path: '/api/v2/lines/state',
		description:
			'List your lines with their numbers and whether they are online.',
		riskLevel: 'read',
	},
	'lines.getUsage': {
		method: 'GET',
		path: '/api/v2/lines/usage',
		description:
			'Read how many new contacts each line reached this hour and today, and what is left.',
		riskLevel: 'read',
	},
	'lines.getContactStatus': {
		method: 'GET',
		path: '/api/v2/lines/contact-status',
		description:
			'Check whether a person is new to one of your lines or already known. New ones count toward a limit.',
		riskLevel: 'read',
		query: ['number', 'sendblue_number'],
	},
	'lines.listAreaCodes': {
		method: 'GET',
		path: '/accounts/lines/available-area-codes',
		description: 'List the area codes that have free numbers.',
		riskLevel: 'read',
	},
	'lines.previewAdd': {
		method: 'POST',
		path: '/accounts/lines/provision-preview',
		description:
			'Check whether you can add a line and what it does to your bill. Returns a token for lines.add. Nothing is bought.',
		riskLevel: 'write',
	},
	'lines.add': {
		method: 'POST',
		path: '/accounts/lines/provision-confirm',
		description: 'Buy a line. It charges the card on file at once.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'lines.previewRemove': {
		method: 'POST',
		path: '/accounts/lines/deprovision-preview',
		description:
			'Check what giving up a line does. Returns a token for lines.remove. Nothing changes yet.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'lines.remove': {
		method: 'POST',
		path: '/accounts/lines/deprovision-confirm',
		description:
			'Give up a line for good. The number cannot be recovered and there is no refund.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'lines.getCallForwarding': {
		method: 'GET',
		path: '/api/lines/{sendblue_number}/call-forwarding',
		description: 'Read where calls to a line are forwarded.',
		riskLevel: 'read',
	},
	'lines.setCallForwarding': {
		method: 'PUT',
		path: '/api/lines/{sendblue_number}/call-forwarding',
		description:
			'Forward calls to a line to another number. Calls are only forwarded when your company has forwarding turned on.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'lines.clearCallForwarding': {
		method: 'DELETE',
		path: '/api/lines/{sendblue_number}/call-forwarding',
		description:
			'Stop forwarding calls to a line. They go to the company number instead, if there is one.',
		riskLevel: 'destructive',
	},
	'profiles.get': {
		method: 'GET',
		path: '/api/v2/contact-sharing/state',
		description: 'Read the iMessage name and photo of one of your lines.',
		riskLevel: 'read',
		query: ['fromNumber'],
	},
	'profiles.set': {
		method: 'POST',
		path: '/api/v2/contact-sharing/profile',
		description:
			'Set the name and photo people see when a line messages them. It can take a while to apply.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'profiles.remove': {
		method: 'DELETE',
		path: '/api/v2/contact-sharing/profile',
		description: 'Remove the name and photo of a line and stop sharing them.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'profiles.share': {
		method: 'POST',
		path: '/api/v2/contact-sharing/share',
		description:
			"Share a line's name and photo in one existing chat. Repeats within 24 hours are ignored.",
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'seats.list': {
		method: 'GET',
		path: '/api/v2/seats',
		description: 'List the people on your team.',
		riskLevel: 'read',
		query: ['email', 'limit', 'offset'],
	},
	'seats.get': {
		method: 'GET',
		path: '/api/v2/seats/{seat_id}',
		description: 'Read one team member.',
		riskLevel: 'read',
	},
	'seats.count': {
		method: 'GET',
		path: '/api/v2/seats/count',
		description: 'Count the people on your team.',
		riskLevel: 'read',
		query: ['email'],
	},
	'seats.create': {
		method: 'POST',
		path: '/api/v2/seats',
		description:
			'Add a team member. They get an invitation by email unless send_invitation is false. It needs seat changes turned on for your account.',
		riskLevel: 'destructive',
		type: 'application/json',
		headers: { idempotency_key: 'Idempotency-Key' },
	},
	'seats.setForwarding': {
		method: 'PATCH',
		path: '/api/v2/seats/{seat_id}',
		description:
			'Set where calls for a team member are forwarded. Null clears it. It needs seat changes turned on for your account.',
		riskLevel: 'destructive',
		type: 'application/json',
		headers: { idempotency_key: 'Idempotency-Key' },
	},
	'settings.setAutoMarkRead': {
		method: 'POST',
		path: '/accounts/settings/auto-mark-read',
		description:
			'Turn automatic read receipts on or off for all your lines. It replaces a choice made in the dashboard.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'settings.setAutoTyping': {
		method: 'POST',
		path: '/accounts/settings/auto-typing-indicator',
		description: 'Turn automatic typing dots on incoming iMessages on or off.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'verifyServices.list': {
		method: 'GET',
		path: '/api/v2/verify/services',
		description:
			'List your phone verification setups. For the next page, give the next_page_url of the reply.',
		riskLevel: 'read',
	},
	'verifyServices.get': {
		method: 'GET',
		path: '/api/v2/verify/services/{service_sid}',
		description: 'Read one phone verification setup.',
		riskLevel: 'read',
	},
	'verifyServices.create': {
		method: 'POST',
		path: '/api/v2/verify/services',
		description: 'Create a phone verification setup.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'verifyServices.update': {
		method: 'POST',
		path: '/api/v2/verify/services/{service_sid}',
		description:
			'Change a phone verification setup. New checks use it. Open ones keep what they started with.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'verifyServices.remove': {
		method: 'DELETE',
		path: '/api/v2/verify/services/{service_sid}',
		description:
			'Delete a phone verification setup. No new checks can start with it.',
		riskLevel: 'destructive',
		empty: true,
	},
	'verifications.create': {
		method: 'POST',
		path: '/api/v2/verify/services/{service_sid}/verifications',
		description:
			'Start checking a phone number. Show the returned code and number to the person, who texts the code from their phone. Sendblue sends them nothing.',
		riskLevel: 'write',
		type: 'application/json',
	},
	'verifications.get': {
		method: 'GET',
		path: '/api/v2/verify/services/{service_sid}/verifications/{verification_sid}',
		description: 'Read whether a phone check was approved.',
		riskLevel: 'read',
	},
	'verifications.list': {
		method: 'GET',
		path: '/api/v2/verify/verifications',
		description: 'List phone checks across all setups.',
		riskLevel: 'read',
		query: ['limit', 'offset', 'updated_at_gte'],
	},
	'authenticators.list': {
		method: 'GET',
		path: '/api/v2/totp/secrets',
		description:
			'List the stored authenticator entries, without their secrets.',
		riskLevel: 'read',
	},
	'authenticators.remove': {
		method: 'DELETE',
		path: '/api/v2/totp/secrets/{secret_id}',
		description:
			'Delete a stored authenticator entry. Its login codes stop working here.',
		riskLevel: 'destructive',
	},
	'sandboxes.list': {
		method: 'GET',
		path: '/v3/sandboxes',
		description:
			'List your cloud sandboxes, with what they cost so far and what is left.',
		riskLevel: 'read',
	},
	'sandboxes.create': {
		method: 'POST',
		path: '/v3/sandboxes',
		description:
			'Start a cloud Linux sandbox. It costs money for each hour it is awake.',
		riskLevel: 'destructive',
	},
	'sandboxes.runCommand': {
		method: 'POST',
		path: '/v3/sandboxes/{sandbox_id}/exec',
		description:
			'Run a shell command in a sandbox, for up to 50 seconds. A sleeping one wakes with empty storage and costs money while awake.',
		riskLevel: 'destructive',
		type: 'application/json',
		fixed: { timeout_ms: 50000 },
	},
	'sandboxes.writeFile': {
		method: 'POST',
		path: '/v3/sandboxes/{sandbox_id}/files',
		description:
			'Write a text file in a sandbox. It replaces a file with the same path and can wake the sandbox, which costs money.',
		riskLevel: 'destructive',
		type: 'application/json',
	},
	'sandboxes.readFile': {
		method: 'GET',
		path: '/v3/sandboxes/{sandbox_id}/files',
		description:
			'Read a text file of up to 1 MB. Files are lost after 10 idle minutes. Reading from a sleeping sandbox wakes it, which is billed, and finds its files gone.',
		riskLevel: 'read',
		query: ['path'],
	},
	'sandboxes.remove': {
		method: 'DELETE',
		path: '/v3/sandboxes/{sandbox_id}',
		description: 'Delete a sandbox with everything in it.',
		riskLevel: 'destructive',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/api/account/webhooks',
		description:
			'List the addresses that get events, by type. Signing secrets are left out. Keys in an address show as ***.',
		riskLevel: 'read',
		mask: true,
	},
	'webhooks.create': {
		method: 'POST',
		path: '/api/account/webhooks',
		description:
			'Send events of one type to another address. Existing ones stay.',
		riskLevel: 'destructive',
		type: 'application/json',
		mask: true,
	},
	'webhooks.remove': {
		method: 'DELETE',
		path: '/api/account/webhooks',
		description:
			'Stop sending events of one type to an address. Give the whole address, also a part that webhooks.list hides.',
		riskLevel: 'destructive',
		type: 'application/json',
		mask: true,
	},
} as const satisfies Record<string, Route>;
