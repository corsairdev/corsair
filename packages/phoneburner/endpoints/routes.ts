export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'members.getCurrent': {
		method: 'GET',
		path: '/members/me',
		query: [],
		riskLevel: 'read',
		description: 'Read the member this connection acts as.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		query: [
			'page',
			'page_size',
			'category_id',
			'updated_from',
			'updated_to',
			'created_from',
			'created_to',
			'email_address',
			'include_trashed',
		],
		riskLevel: 'read',
		description:
			'List the active contacts of the member. At most 10 of these can run at once.',
	},
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{contact_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one contact with its phones, emails, notes and custom fields.',
	},
	'contacts.find': {
		method: 'GET',
		path: '/contact',
		query: ['phone', 'email', 'scope', 'page', 'page_size'],
		riskLevel: 'read',
		description:
			'Find contacts of the team by phone number or by email address.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'contacts.findByLeadId': {
		method: 'GET',
		path: '/contacts/leadids/{lead_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read every contact with this lead ID, trashed ones too. PhoneBurner answers 404 when there is none.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/contacts',
		query: [],
		riskLevel: 'write',
		description:
			'Add a contact. If its duplicate checks find one with the same phone, email, lead ID or external ID, nothing changes: PhoneBurner refuses with 409, and the error gives the IDs of those contacts. allow_duplicates turns the checks on phone and email off. Campaigns that use a tag you add can then email or text the contact.',
		fixed: { on_duplicate: 'skip' },
	},
	'contacts.upsert': {
		method: 'POST',
		path: '/contacts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a contact, or overwrite the matching one with the fields you send. A match has the same phone, email, lead ID or external ID. The opt-in status you send replaces the one it has, so read the contact first. Campaigns that use a tag you add can then email or text the contact.',
		fixed: { on_duplicate: 'update' },
	},
	'contacts.update': {
		method: 'PUT',
		path: '/contacts/{contact_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a contact. Fields you leave out stay, except first_name and ad_code, which you always send. Campaigns that use a tag you add can then email or text the contact.',
	},
	'contacts.transfer': {
		method: 'PUT',
		path: '/contacts/{contact_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a contact to another member, with its calendar events and tasks. You may no longer be able to see it.',
	},
	'contacts.restore': {
		method: 'PUT',
		path: '/contacts/{contact_id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a contact out of the trash.',
		fixed: { trashed: 0 },
	},
	'contacts.trash': {
		method: 'DELETE',
		path: '/contacts/{contact_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move a contact to the trash. contacts.restore brings it back.',
		empty: true,
	},
	'contacts.trashMany': {
		method: 'DELETE',
		path: '/contacts',
		query: [],
		riskLevel: 'destructive',
		description:
			'Move several contacts to the trash. PhoneBurner stops at the first one it cannot find, and the ones before it stay in the trash.',
		empty: true,
	},
	'contacts.deletePermanently': {
		method: 'DELETE',
		path: '/contacts/{contact_id}',
		query: ['permanent'],
		riskLevel: 'destructive',
		description: 'Delete a contact for good. It cannot be restored.',
		empty: true,
	},
	'contacts.listActivities': {
		method: 'GET',
		path: '/contacts/{contact_id}/activities',
		query: ['days'],
		riskLevel: 'read',
		description:
			'List what happened with a contact, such as calls and emails, over the last days.',
	},
	'activities.list': {
		method: 'GET',
		path: '/contactactivities',
		query: ['date_from', 'date_to', 'page', 'page_size', 'sort_order'],
		riskLevel: 'read',
		description:
			'List what happened across the contacts of the member between two dates.',
	},
	'contacts.listChanges': {
		method: 'GET',
		path: '/contacts/{contact_id}/auditlog',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the changes made to a contact, newest first.',
	},
	'changes.list': {
		method: 'GET',
		path: '/contactauditlog',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description: 'List the changes this member made to contacts.',
	},
	'contactEmails.list': {
		method: 'GET',
		path: '/contacts/{contact_id}/emails',
		query: [],
		riskLevel: 'read',
		description: 'List every email address of a contact.',
	},
	'contactEmails.get': {
		method: 'GET',
		path: '/contacts/{contact_id}/emails/{email_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one email address of a contact.',
	},
	'contactEmails.add': {
		method: 'POST',
		path: '/contacts/{contact_id}/emails',
		query: [],
		riskLevel: 'write',
		description:
			'Add an email address to a contact. PhoneBurner refuses one the contact already has. PhoneBurner does not say which opt-in status a new address gets. contacts.get shows double_opt_status for the primary address only, so check any other one in PhoneBurner.',
	},
	'contactEmails.update': {
		method: 'PUT',
		path: '/contacts/{contact_id}/emails/{email_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change an email address of a contact. With is_primary false on the primary one, the contact has none. PhoneBurner does not say which opt-in status a new address gets. contacts.get shows double_opt_status for the primary address only, so check any other one in PhoneBurner.',
	},
	'contactEmails.replaceAll': {
		method: 'PUT',
		path: '/contacts/{contact_id}/emails',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace every email address of a contact with this list. Mark exactly one as primary. Addresses that are not in it are deleted. PhoneBurner does not say which opt-in status a new address gets. contacts.get shows double_opt_status for the primary address only, so check any other one in PhoneBurner.',
	},
	'contactEmails.delete': {
		method: 'DELETE',
		path: '/contacts/{contact_id}/emails/{email_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an email address of a contact. If it was the primary one, the contact has no primary email.',
		empty: true,
	},
	'contactPhones.list': {
		method: 'GET',
		path: '/contacts/{contact_id}/phones',
		query: [],
		riskLevel: 'read',
		description: 'List every phone number of a contact.',
	},
	'contactPhones.get': {
		method: 'GET',
		path: '/contacts/{contact_id}/phones/{phone_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one phone number of a contact.',
	},
	'contactPhones.add': {
		method: 'POST',
		path: '/contacts/{contact_id}/phones',
		query: [],
		riskLevel: 'write',
		description: 'Add a phone number to a contact.',
	},
	'contactPhones.update': {
		method: 'PUT',
		path: '/contacts/{contact_id}/phones/{phone_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change a phone number of a contact. To make another number the primary one, use contactPhones.replaceAll.',
	},
	'contactPhones.replaceAll': {
		method: 'PUT',
		path: '/contacts/{contact_id}/phones',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace every phone number of a contact with this list. Mark exactly one as primary. Numbers that are not in it, or are written another way, are deleted with their labels.',
	},
	'contactPhones.delete': {
		method: 'DELETE',
		path: '/contacts/{contact_id}/phones/{phone_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a phone number of a contact. If it was the primary one, the oldest that is left takes its place.',
		empty: true,
	},
	'contactTags.list': {
		method: 'GET',
		path: '/contacts/{contact_id}/tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags of a contact.',
	},
	'contactTags.add': {
		method: 'POST',
		path: '/contacts/{contact_id}/tags',
		query: [],
		riskLevel: 'write',
		description:
			'Tag a contact. A tag that does not exist yet is created. Campaigns that use the tag can then email or text the contact.',
	},
	'contactTags.remove': {
		method: 'DELETE',
		path: '/contacts/{contact_id}/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a tag off a contact. The tag itself stays.',
		empty: true,
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		query: [],
		riskLevel: 'read',
		description: 'List the tags.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag, or get the one with that name.',
	},
	'tags.rename': {
		method: 'PUT',
		path: '/tags/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename one of your own tags.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tag_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete one of your own tags. It comes off every contact and out of every campaign and task that uses it.',
		empty: true,
	},
	'contactFields.list': {
		method: 'GET',
		path: '/contacts/{contact_id}/customfields',
		query: [],
		riskLevel: 'read',
		description: 'List the custom field values of a contact.',
	},
	'contactFields.set': {
		method: 'PUT',
		path: '/contacts/{contact_id}/customfields/{custom_field_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Set a custom field of a contact. It replaces the value that is there.',
	},
	'contactFields.clear': {
		method: 'DELETE',
		path: '/contacts/{contact_id}/customfields/{custom_field_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Remove the value of a custom field from a contact.',
		empty: true,
	},
	'customFields.list': {
		method: 'GET',
		path: '/customfields',
		query: [],
		riskLevel: 'read',
		description: 'List the custom fields with the options of dropdowns.',
	},
	'customFields.get': {
		method: 'GET',
		path: '/customfields/{custom_field_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one custom field.',
	},
	'customFields.create': {
		method: 'POST',
		path: '/customfields',
		query: [],
		riskLevel: 'write',
		description:
			'Create a custom field. The options of a dropdown can only be added in the PhoneBurner app.',
	},
	'customFields.update': {
		method: 'PUT',
		path: '/customfields/{custom_field_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename or move a custom field.',
	},
	'customFields.changeType': {
		method: 'PUT',
		path: '/customfields/{custom_field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change the type of a custom field. Changing it to a date rewrites the values on every contact.',
	},
	'customFields.delete': {
		method: 'DELETE',
		path: '/customfields/{custom_field_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a custom field with its values on every contact, also on contacts of other members if the field is shared.',
		empty: true,
	},
	'folders.list': {
		method: 'GET',
		path: '/folders?flattened=1',
		query: [],
		riskLevel: 'read',
		description: 'List the folders of contacts, shared ones too.',
	},
	'folders.get': {
		method: 'GET',
		path: '/folders/{folder_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one folder.',
	},
	'folders.create': {
		method: 'POST',
		path: '/folders',
		query: [],
		riskLevel: 'write',
		description:
			'Create a folder. With an unknown parent_id it lands at the top level.',
	},
	'folders.update': {
		method: 'PUT',
		path: '/folders/{folder_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename or move a folder.',
	},
	'folders.delete': {
		method: 'DELETE',
		path: '/folders/{folder_id}',
		query: ['move_folder_id'],
		riskLevel: 'destructive',
		description:
			'Delete a folder. If contacts are in it, name another folder for them.',
		empty: true,
	},
	'notes.list': {
		method: 'GET',
		path: '/contact/{contact_id}/notes',
		query: [],
		riskLevel: 'read',
		description: 'List the notes of a contact with who wrote them.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'notes.listForCall': {
		method: 'GET',
		path: '/note',
		query: ['call_id'],
		riskLevel: 'read',
		description: 'List the notes taken on one call.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'notes.get': {
		method: 'GET',
		path: '/note/{note_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one note.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'notes.update': {
		method: 'PUT',
		path: '/note/{note_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Change the text of a note, or pin it. Only its author or their team admin can.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'notes.delete': {
		method: 'DELETE',
		path: '/note/{note_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a note for good.',
		host: 'https://www.phoneburner.com/api/rest',
		empty: true,
	},
	'dialSessions.list': {
		method: 'GET',
		path: '/dialsession',
		query: ['page', 'page_size', 'date_start', 'date_end'],
		riskLevel: 'read',
		description: 'List the dial sessions of the member, without their calls.',
	},
	'dialSessions.get': {
		method: 'GET',
		path: '/dialsession/{dialsession_id}',
		query: ['page', 'page_size', 'include_recording', 'include_transcript'],
		riskLevel: 'read',
		description:
			'Read one dial session with its calls. The user_id of a call is the contact.',
	},
	'calls.get': {
		method: 'GET',
		path: '/dialsession/call/{call_id}',
		query: ['include_recording', 'include_transcript'],
		riskLevel: 'read',
		description: 'Read one call of a dial session.',
	},
	'calls.getTranscript': {
		method: 'GET',
		path: '/transcript/{transcript_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read what was said on a recorded call, with its summary.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'dialSessions.getUsage': {
		method: 'GET',
		path: '/dialsession/usage',
		query: ['date_start', 'date_end'],
		riskLevel: 'read',
		description:
			'Read how much the member and the team dialed between two dates. Times are in seconds.',
	},
	'dialSessions.launch': {
		method: 'POST',
		path: '/dialsession',
		query: [],
		riskLevel: 'destructive',
		description:
			'Prepare a power dialer session and get the link that opens it. redirect_url signs the member in, works once and for 15 minutes: give it only to them. New contacts in the list are added and matching ones are overwritten. With preview_mode 0 the dialer calls people by itself once the link is open. A result the member picks can send an email or leave a voicemail. Only the first 500 of contacts are dialed, the rest are still added, and one that cannot be added is left out without an error. Tags on a contact can start campaigns that email or text it. A launch that nobody opened yet is replaced.',
	},
	'dispositions.list': {
		method: 'GET',
		path: '/dispositions',
		query: [],
		riskLevel: 'read',
		description: 'List the call results and the sets of buttons for them.',
	},
	'dispositions.getSet': {
		method: 'GET',
		path: '/disposition/button_set/{button_set_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one set of disposition buttons.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'dispositions.getButton': {
		method: 'GET',
		path: '/disposition/button/{button_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one disposition button and what it does, such as sending an email.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'doNotCall.list': {
		method: 'GET',
		path: '/dnc',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the numbers on your Do Not Call list.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'doNotCall.check': {
		method: 'GET',
		path: '/dnc/{phone}',
		query: [],
		riskLevel: 'read',
		description:
			'Check whether a number is on your Do Not Call list or on the list PhoneBurner keeps for everyone.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'doNotCall.checkMany': {
		method: 'POST',
		path: '/dnc/bulk-check',
		query: [],
		riskLevel: 'read',
		description:
			'Check up to 500 numbers. false also comes back for a number that is too short to check.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'doNotCall.add': {
		method: 'POST',
		path: '/dnc',
		query: [],
		riskLevel: 'write',
		description:
			'Put a number on your Do Not Call list, so the dialer skips it.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'doNotCall.addMany': {
		method: 'POST',
		path: '/dnc/bulk',
		query: [],
		riskLevel: 'write',
		description:
			'Put up to 500 numbers on your Do Not Call list. The reply says what happened to each.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'doNotCall.remove': {
		method: 'DELETE',
		path: '/dnc/{phone}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Take a number off your Do Not Call list, so the dialer can call it again. It also comes off the contacts of the owner of the list that have this number. Someone who asked not to be called may be called. PhoneBurner refuses with 409 if the person opted out themselves. still_blocked true means that it still must not be called.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'dialer.getSettings': {
		method: 'GET',
		path: '/dialer/settings',
		query: [],
		riskLevel: 'read',
		description: 'Read the dialer settings with the values each one allows.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'dialer.updateSettings': {
		method: 'PATCH',
		path: '/dialer/settings',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change how the dialer works for the member, such as ringing time and how long voicemail data is kept. If one setting is refused, none is saved.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'members.list': {
		method: 'GET',
		path: '/members?flatten_members=1',
		query: ['page', 'page_size'],
		riskLevel: 'read',
		description:
			'List the members this connection can manage. Most members see only themselves here: team.list shows the team. Tokens for the members are left out.',
		hide: [
			'members.members.*.oauth',
			'members.members.*.*.oauth',
			'members.members.oauth',
		],
	},
	'members.get': {
		method: 'GET',
		path: '/members/{user_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one member. A token for the member is left out.',
		hide: [
			'members.members.*.oauth',
			'members.members.*.*.oauth',
			'members.members.oauth',
		],
	},
	'members.listSeats': {
		method: 'GET',
		path: '/members/seats',
		query: [],
		riskLevel: 'read',
		description:
			'List the seat levels of the team and how many are free. Only the main admin of a team can.',
	},
	'members.create': {
		method: 'POST',
		path: '/members',
		query: [],
		riskLevel: 'destructive',
		description:
			'Give a free seat of the team to a new member. PhoneBurner emails them a welcome message to set their password.',
		hide: [
			'members.members.*.oauth',
			'members.members.*.*.oauth',
			'members.members.oauth',
		],
	},
	'members.update': {
		method: 'PUT',
		path: '/members/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Change the name, sign-in name, email or phone of a member.',
		hide: [
			'members.members.*.oauth',
			'members.members.*.*.oauth',
			'members.members.oauth',
		],
	},
	'members.delete': {
		method: 'DELETE',
		path: '/members/{user_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a member of the team and cancel their subscription.',
		empty: true,
	},
	'members.getTimezone': {
		method: 'GET',
		path: '/members/{user_id}/timezones',
		query: [],
		riskLevel: 'read',
		description: 'Read the time zone of a member.',
	},
	'members.setTimezone': {
		method: 'PUT',
		path: '/members/{user_id}/timezones',
		query: [],
		riskLevel: 'write',
		description: 'Set the time zone of a member.',
	},
	'timezones.list': {
		method: 'GET',
		path: '/timezones',
		query: [],
		riskLevel: 'read',
		description: 'List the time zones a member can have.',
	},
	'team.list': {
		method: 'GET',
		path: '/member',
		query: [],
		riskLevel: 'read',
		description:
			'List the member and the people under them, as links that hold their team IDs.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'team.get': {
		method: 'GET',
		path: '/member/{member_uuid}',
		query: [],
		riskLevel: 'read',
		description: 'Read one person of the team.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'groups.list': {
		method: 'GET',
		path: '/member_group/group',
		query: [],
		riskLevel: 'read',
		description: 'List the groups of members you made.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'groups.get': {
		method: 'GET',
		path: '/member_group/group/{group_identity}',
		query: [],
		riskLevel: 'read',
		description: 'Read one group and who is in it.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'groups.create': {
		method: 'POST',
		path: '/member_group/group',
		query: [],
		riskLevel: 'write',
		description: 'Create a group of team members.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'groups.rename': {
		method: 'PUT',
		path: '/member_group/group/{group_identity}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a group.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'groups.setMembers': {
		method: 'PUT',
		path: '/member_group/group/{group_identity}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace who is in a group. People you leave out are taken out of it.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/member_group/group/{group_identity}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a group. Its members stay on the team.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'transferAgents.list': {
		method: 'GET',
		path: '/agent',
		query: [],
		riskLevel: 'read',
		description: 'List the people a call can be transferred to.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'voicemails.list': {
		method: 'GET',
		path: '/voicemails',
		query: [],
		riskLevel: 'read',
		description: 'List the voicemail recordings the member can drop on a call.',
	},
	'content.list': {
		method: 'GET',
		path: '/content',
		query: ['type', 'list'],
		riskLevel: 'read',
		description:
			'List saved content, such as call scripts and email or text templates.',
	},
	'numbers.search': {
		method: 'GET',
		path: '/numberpurchasing/inventory',
		query: ['areacode', 'city', 'state', 'count'],
		riskLevel: 'read',
		description:
			'Search phone numbers you could add, by area code or by city and state. Buying one is only possible in the PhoneBurner app.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'numbers.getPrice': {
		method: 'GET',
		path: '/numberpurchasing/inventory/{number_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read what adding a phone number would cost today.',
		host: 'https://www.phoneburner.com/api/rest',
	},
	'webhookUrls.list': {
		method: 'GET',
		path: '/webhook',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks for contact and texting events. Only the host of each address shows, because the rest can hold a key.',
		maskUrls: ['uri', '_embedded.webhooks.*.uri', '_embedded.webhook.*.uri'],
		host: 'https://www.phoneburner.com/api/rest',
	},
	'webhookUrls.get': {
		method: 'GET',
		path: '/webhook/{webhook_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one webhook. Only the host of its address shows, because the rest can hold a key.',
		maskUrls: ['uri', '_embedded.webhooks.*.uri', '_embedded.webhook.*.uri'],
		host: 'https://www.phoneburner.com/api/rest',
	},
	'webhookUrls.create': {
		method: 'POST',
		path: '/webhook',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send contact or texting events to an address of yours. Personal data goes to it from then on.',
		maskUrls: ['uri', '_embedded.webhooks.*.uri', '_embedded.webhook.*.uri'],
		host: 'https://www.phoneburner.com/api/rest',
	},
	'webhookUrls.update': {
		method: 'POST',
		path: '/webhook/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Replace the type and address of a webhook.',
		maskUrls: ['uri', '_embedded.webhooks.*.uri', '_embedded.webhook.*.uri'],
		host: 'https://www.phoneburner.com/api/rest',
	},
	'webhookUrls.delete': {
		method: 'DELETE',
		path: '/webhook/{webhook_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Stop sending events to an address.',
		host: 'https://www.phoneburner.com/api/rest',
		empty: true,
	},
} as const satisfies Record<string, Route>;
