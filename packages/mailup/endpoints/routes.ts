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
	'account.get': {
		method: 'GET',
		path: '/Authentication/Info',
		query: [],
		riskLevel: 'read',
		description: 'Read the MailUp user and account this connection works with.',
	},
	'account.getDetails': {
		method: 'GET',
		path: '/Authentication/Details',
		query: [],
		riskLevel: 'read',
		description:
			'Read the plan of the account, when it ends, and the credits that are left for each list.',
	},
	'lists.list': {
		method: 'GET',
		path: '/List',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the mailing lists the user can work with.',
		quoted: ['filterby', 'orderby'],
	},
	'lists.get': {
		method: 'GET',
		path: '/List/{list_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one list with all its settings.',
	},
	'lists.create': {
		method: 'POST',
		path: '/List',
		query: [],
		riskLevel: 'write',
		description:
			'Create a list. MailUp advises against a list per campaign: use groups for that. The list is not public and sends no welcome texts or goodbye emails. Every other setting comes from the list in IdSettings, or from the default list with UseDefaultSettings true. Send one of the two, not both.',
		fixed: { Public: false, SendConfirmSms: false, SendEmailOptout: false },
	},
	'lists.delete': {
		method: 'DELETE',
		path: '/List/{list_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a list. MailUp checks the list_guid against the list. It does not say what happens to the messages and groups, so expect to lose them.',
		headers: { 'If-Match': 'list_guid' },
		empty: true,
	},
	'lists.listCountries': {
		method: 'GET',
		path: '/List/Countries',
		query: [],
		riskLevel: 'read',
		description: 'List the country codes for lists.',
	},
	'lists.listTimezones': {
		method: 'GET',
		path: '/TimeZones',
		query: [],
		riskLevel: 'read',
		description: 'List the time zone codes for lists.',
	},
	'lists.listTemplates': {
		method: 'GET',
		path: '/List/{list_id}/Templates',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the email templates of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'lists.getTemplate': {
		method: 'GET',
		path: '/List/{list_id}/Templates/{template_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one email template with its HTML.',
	},
	'groups.list': {
		method: 'GET',
		path: '/List/{list_id}/Groups',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the groups of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'groups.create': {
		method: 'POST',
		path: '/List/{list_id}/Group',
		query: [],
		riskLevel: 'write',
		description: 'Create a group in a list.',
	},
	'groups.update': {
		method: 'PUT',
		path: '/List/{list_id}/Group/{group_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a group, and set its notes.',
	},
	'groups.empty': {
		method: 'DELETE',
		path: '/List/{list_id}/Group/{group_id}/Recipients',
		query: [],
		riskLevel: 'destructive',
		description: 'Take everyone out of a group. They stay on the list.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/List/{list_id}/Group/{group_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a group.',
		empty: true,
	},
	'groups.listRecipients': {
		method: 'GET',
		path: '/Group/{group_id}/Recipients',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the people in a group.',
		quoted: ['filterby', 'orderby'],
	},
	'recipients.find': {
		method: 'GET',
		path: '/Recipients',
		query: ['email', 'sms', 'pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'Find a person by email address or by mobile number, whether subscribed or not. An empty list can also mean that the number is saved with another prefix.',
		quoted: ['email', 'sms'],
	},
	'recipients.get': {
		method: 'GET',
		path: '/Recipients/{recipient_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one person with their fields, and the lists they are on, left or have to confirm.',
	},
	'recipients.listSubscribed': {
		method: 'GET',
		path: '/List/{list_id}/Recipients/Subscribed',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List who is subscribed to a list.',
		quoted: ['filterby', 'orderby'],
	},
	'recipients.listUnsubscribed': {
		method: 'GET',
		path: '/List/{list_id}/Recipients/Unsubscribed',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List who left a list.',
		quoted: ['filterby', 'orderby'],
	},
	'recipients.listPending': {
		method: 'GET',
		path: '/List/{list_id}/Recipients/Pending',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List who still has to confirm the subscription to a list.',
		quoted: ['filterby', 'orderby'],
	},
	'recipients.listSubscriptions': {
		method: 'GET',
		path: '/Recipients/{recipient_id}/EmailOptins',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List when a person joined and left each list.',
		quoted: ['filterby', 'orderby'],
	},
	'recipients.listGroups': {
		method: 'GET',
		path: '/List/{list_id}/Recipient/{recipient_id}/Groups',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the groups a person is in on one list.',
		quoted: ['filterby', 'orderby'],
	},
	'recipients.add': {
		method: 'POST',
		path: '/List/{list_id}/Recipient',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe a person to a list. Someone who left the list stays unsubscribed, but the fields you send are saved in every case, and an empty value clears the one that is there. The reply is the recipient ID. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits. Automatic emails of the account can go to the person.',
	},
	'recipients.addWithConfirmation': {
		method: 'POST',
		path: '/List/{list_id}/Recipient?ConfirmEmail=true',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a person to a list as pending, and email them a request to confirm. This is the only way back for someone who left the list. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits.',
	},
	'recipients.addToGroup': {
		method: 'POST',
		path: '/Group/{group_id}/Recipient',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe a person to the list of a group, and put them in the group. Someone who left the list stays unsubscribed. The fields you send are saved in every case, and an empty value clears the one that is there. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits. Automatic emails of the account can go to the person.',
	},
	'recipients.importToList': {
		method: 'POST',
		path: '/List/{list_id}/Recipients',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe up to 5,000 people to a list in the background. People who left the list or still have to confirm stay as they are. An empty value changes nothing. MailUp runs one import at a time. The reply is the import ID for imports.getStatus. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits. Automatic emails of the account can go to the people.',
	},
	'recipients.importToGroup': {
		method: 'POST',
		path: '/Group/{group_id}/Recipients',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe up to 5,000 people to the list of a group, and put them in the group, in the background. People who left the list or still have to confirm stay as they are. An empty value changes nothing. MailUp runs one import at a time. The reply is the import ID for imports.getStatus. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits. Automatic emails of the account can go to the people.',
	},
	'recipients.importAsUnsubscribed': {
		method: 'POST',
		path: '/List/{list_id}/Recipients?importType=asOptout',
		query: [],
		riskLevel: 'destructive',
		description:
			'Mark up to 5,000 people as unsubscribed from a list, in the background. New addresses are added as unsubscribed. People who still have to confirm stay pending. MailUp runs one import at a time. The reply is the import ID for imports.getStatus.',
	},
	'recipients.update': {
		method: 'PUT',
		path: '/Recipient/Detail',
		query: [],
		riskLevel: 'write',
		description:
			'Change the fields of a person on every list. Read it with recipients.get and send the present name and mobile number to keep them: the lists of people can show null for a number that is there. null or an empty text means there is none.',
	},
	'recipients.subscribe': {
		method: 'POST',
		path: '/List/{list_id}/Subscribe/{recipient_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Subscribe a person who is in the account to one more list. It reads the person first, and refuses if they left that list or still have to confirm it: use recipients.addWithConfirmation then. Automatic emails of the account can go to the person.',
		empty: true,
	},
	'recipients.unsubscribe': {
		method: 'DELETE',
		path: '/List/{list_id}/Unsubscribe/{recipient_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Unsubscribe a person from a list. Only they can come back, by confirming an email. If SendEmailOptout is on for a list, MailUp emails them a goodbye message.',
		empty: true,
	},
	'recipients.unsubscribeFromLists': {
		method: 'DELETE',
		path: '/List/Unsubscribe/{recipient_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Unsubscribe a person from several lists. Only they can come back, by confirming an email. If SendEmailOptout is on for a list, MailUp emails them a goodbye message.',
	},
	'recipients.joinGroup': {
		method: 'POST',
		path: '/Group/{group_id}/Subscribe/{recipient_id}?confirmSubscription=false',
		query: [],
		riskLevel: 'write',
		description:
			'Put a person in a group without changing whether they are subscribed.',
		empty: true,
	},
	'recipients.leaveGroup': {
		method: 'DELETE',
		path: '/Group/{group_id}/Unsubscribe/{recipient_id}',
		query: [],
		riskLevel: 'write',
		description: 'Take a person out of a group. They stay on the list.',
		empty: true,
	},
	'recipients.deleteFromList': {
		method: 'DELETE',
		path: '/List/{list_id}/Recipient/{recipient_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a person from a list, with the record that they joined or left. To stop emails, unsubscribe them instead.',
	},
	'recipients.deleteEverywhere': {
		method: 'DELETE',
		path: '/Recipients/{recipient_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Remove a person from every list, with the record that they joined or left. The reply says for each list whether it worked. To stop emails, unsubscribe them instead.',
	},
	'recipientFields.list': {
		method: 'GET',
		path: '/Recipient/DynamicFields',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the personal fields of the account with their IDs, such as FirstName.',
		quoted: ['filterby', 'orderby'],
	},
	'imports.list': {
		method: 'GET',
		path: '/Imports',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the imports of recipients.',
		quoted: ['filterby', 'orderby'],
	},
	'imports.get': {
		method: 'GET',
		path: '/Imports/{import_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read the settings of one import.',
	},
	'imports.getStatus': {
		method: 'GET',
		path: '/Import/{import_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read how far an import is, and how many people it added, changed or refused.',
	},
	'messages.list': {
		method: 'GET',
		path: '/List/{list_id}/Emails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the email messages of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'messages.listAll': {
		method: 'GET',
		path: '/User/Emails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the email messages of every list.',
		quoted: ['filterby', 'orderby'],
	},
	'messages.listPublished': {
		method: 'GET',
		path: '/List/{list_id}/Online/Emails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the messages of a list that anyone can read online, with their addresses.',
		quoted: ['filterby', 'orderby'],
	},
	'messages.listArchived': {
		method: 'GET',
		path: '/List/{list_id}/Archived/Emails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the archived messages of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'messages.get': {
		method: 'GET',
		path: '/List/{list_id}/Email/{message_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one email message with its HTML.',
	},
	'messages.create': {
		method: 'POST',
		path: '/List/{list_id}/Email',
		query: [],
		riskLevel: 'write',
		description: 'Create an email message in a list. Nothing is sent.',
	},
	'messages.createFromTemplate': {
		method: 'POST',
		path: '/List/{list_id}/Email/Template/{template_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Create an email message from a template of the list. Nothing is sent.',
	},
	'messages.copy': {
		method: 'POST',
		path: '/List/{list_id}/Email/{message_id}',
		query: [],
		riskLevel: 'write',
		description:
			'Copy an email message, with a new subject or new notes if you send them. Nothing is sent.',
	},
	'messages.update': {
		method: 'PUT',
		path: '/List/{list_id}/Email/{message_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the content and settings of an email message. Read it with messages.get and send everything back with your changes. That read never shows the PreHeader, so ask for its text or it is lost. A sending on hold goes out with the new text. With an empty Tags the old tags stay.',
	},
	'messages.setOnlineVisibility': {
		method: 'PUT',
		path: '/List/{list_id}/Email/{message_id}/OnlineVisibility',
		query: [],
		riskLevel: 'destructive',
		description:
			'Publish a message on the public web page of the list, or take it off.',
		empty: true,
	},
	'messages.delete': {
		method: 'DELETE',
		path: '/List/{list_id}/Email/{message_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete an email message.',
		empty: true,
	},
	'messageAttachments.list': {
		method: 'GET',
		path: '/List/{list_id}/Email/{message_id}/Attachment',
		query: [],
		riskLevel: 'read',
		description:
			'List the attachments of an email message with the slot each one is in.',
	},
	'messageAttachments.delete': {
		method: 'DELETE',
		path: '/List/{list_id}/Email/{message_id}/Attachment/{slot}',
		query: [],
		riskLevel: 'destructive',
		description: 'Take the attachment out of a slot of an email message.',
	},
	'messageTags.list': {
		method: 'GET',
		path: '/List/{list_id}/Tags',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the tags for messages of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'messageTags.create': {
		method: 'POST',
		path: '/List/{list_id}/Tag',
		query: [],
		riskLevel: 'write',
		description: 'Create a tag for messages of a list.',
	},
	'messageTags.rename': {
		method: 'PUT',
		path: '/List/{list_id}/Tag/{tag_id}',
		query: [],
		riskLevel: 'write',
		description: 'Rename a tag, or turn it off.',
	},
	'messageTags.delete': {
		method: 'DELETE',
		path: '/List/{list_id}/Tag/{tag_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a tag from a list.',
		empty: true,
	},
	'messages.sendToList': {
		method: 'POST',
		path: '/List/{list_id}/Email/{message_id}/Send',
		query: [
			'inGroups',
			'notInGroups',
			'datetime',
			'SenderName',
			'SenderAddress',
			'replyto',
		],
		riskLevel: 'destructive',
		description:
			'Email a message to everyone who is subscribed to the list, or to some groups of it. Before it sends, it checks that the groups belong to the list, because MailUp would ignore a wrong one and send to everyone. Do not delete groups of the list while it sends: MailUp has no way to check and send in one step.',
		quoted: ['datetime', 'SenderName', 'SenderAddress', 'replyto'],
		lists: 'csv',
	},
	'messages.sendToGroup': {
		method: 'POST',
		path: '/Group/{group_id}/Email/{message_id}/Send',
		query: ['datetime', 'SenderName', 'SenderAddress', 'replyto'],
		riskLevel: 'destructive',
		description: 'Email a message to everyone in a group who is subscribed.',
		quoted: ['datetime', 'SenderName', 'SenderAddress', 'replyto'],
	},
	'messages.sendToRecipient': {
		method: 'POST',
		path: '/Email/Send',
		query: ['SenderName', 'SenderAddress', 'replyto'],
		riskLevel: 'destructive',
		description: 'Email a message to one person, such as a test to yourself.',
		quoted: ['SenderName', 'SenderAddress', 'replyto'],
	},
	'messages.listSendHistory': {
		method: 'GET',
		path: '/List/{list_id}/Email/{message_id}/SendHistory',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List when a message was sent, by which sender and to how many people.',
		quoted: ['filterby', 'orderby'],
	},
	'sendings.listRunning': {
		method: 'GET',
		path: '/Email/Sendings/Immediate',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the email sendings that are being sent now.',
		quoted: ['filterby', 'orderby'],
	},
	'sendings.listScheduled': {
		method: 'GET',
		path: '/Email/Sendings/Deferred',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the email sendings that are scheduled for later.',
		quoted: ['filterby', 'orderby'],
	},
	'sendings.listOnHold': {
		method: 'GET',
		path: '/Email/Sendings/Undefined',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the email sendings that are on hold without a time.',
		quoted: ['filterby', 'orderby'],
	},
	'sendings.getEarliestTime': {
		method: 'GET',
		path: '/Email/Sending/{sending_id}/Deferred',
		query: [],
		riskLevel: 'read',
		description:
			'Read the earliest time a sending on hold can be scheduled for.',
	},
	'sendings.schedule': {
		method: 'POST',
		path: '/Email/Sendings/{sending_id}/Deferred',
		query: [],
		riskLevel: 'destructive',
		description:
			'Schedule a email sending that is on hold. It goes to all its people at that time, and the time cannot be changed afterwards.',
	},
	'sendings.start': {
		method: 'POST',
		path: '/Email/Sendings/{sending_id}/Immediate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start a email sending that is on hold. It goes to all its people now.',
	},
	'smsSendings.listRunning': {
		method: 'GET',
		path: '/Sms/Sendings/Immediate',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the text message sendings that are being sent now.',
		quoted: ['filterby', 'orderby'],
	},
	'smsSendings.listScheduled': {
		method: 'GET',
		path: '/Sms/Sendings/Deferred',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the text message sendings that are scheduled for later.',
		quoted: ['filterby', 'orderby'],
	},
	'smsSendings.listOnHold': {
		method: 'GET',
		path: '/Sms/Sendings/Undefined',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the text message sendings that are on hold without a time.',
		quoted: ['filterby', 'orderby'],
	},
	'smsSendings.getEarliestTime': {
		method: 'GET',
		path: '/Sms/Sending/{sending_id}/Deferred',
		query: [],
		riskLevel: 'read',
		description:
			'Read the earliest time a sending on hold can be scheduled for.',
	},
	'smsSendings.schedule': {
		method: 'POST',
		path: '/Sms/Sendings/{sending_id}/Deferred',
		query: [],
		riskLevel: 'destructive',
		description:
			'Schedule a text message sending that is on hold. It goes to all its people at that time, and the time cannot be changed afterwards. Text messages use credits, and MailUp documents no way to stop them.',
	},
	'smsSendings.start': {
		method: 'POST',
		path: '/Sms/Sendings/{sending_id}/Immediate',
		query: [],
		riskLevel: 'destructive',
		description:
			'Start a text message sending that is on hold. It goes to all its people now. Text messages use credits, and MailUp documents no way to stop them.',
	},
	'sendings.stop': {
		method: 'POST',
		path: '/Email/Sendings/{sending_id}/Stop',
		query: [],
		riskLevel: 'destructive',
		description:
			'Stop an email sending that is running or scheduled. MailUp allows one stop or delete every 30 seconds.',
		empty: true,
	},
	'sendings.delete': {
		method: 'DELETE',
		path: '/Email/Sendings/{sending_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an email sending. Stop one that is running or scheduled first. MailUp allows one stop or delete every 30 seconds.',
	},
	'trustedSenders.list': {
		method: 'GET',
		path: '/TrustedSenders',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the addresses emails can come from, and which are still waiting for approval.',
		quoted: ['filterby', 'orderby'],
	},
	'trustedSenders.request': {
		method: 'POST',
		path: '/TrustedSenders',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask to send emails from an address. MailUp emails that address a link to approve it. It refuses an address that works already, because MailUp would switch it off until someone opens the new link.',
	},
	'smsMessages.list': {
		method: 'GET',
		path: '/Sms/List/{list_id}/Messages',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List the text messages of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'smsMessages.get': {
		method: 'GET',
		path: '/Sms/List/{list_id}/Message/{message_id}',
		query: [],
		riskLevel: 'read',
		description: 'Read one text message.',
	},
	'smsMessages.create': {
		method: 'POST',
		path: '/Sms/List/{list_id}/Message',
		query: [],
		riskLevel: 'write',
		description: 'Create a text message in a list. Nothing is sent.',
	},
	'smsMessages.update': {
		method: 'PUT',
		path: '/Sms/List/{list_id}/Message/{message_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a text message. Read it with smsMessages.get and send everything back with your changes. A sending on hold goes out with the new text.',
	},
	'smsMessages.delete': {
		method: 'DELETE',
		path: '/Sms/List/{list_id}/Message/{message_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a text message.',
		empty: true,
	},
	'smsMessages.sendToList': {
		method: 'POST',
		path: '/Sms/List/{list_id}/Message/{message_id}/Send',
		query: ['datetime'],
		riskLevel: 'destructive',
		description:
			'Text a message to everyone who is subscribed to texts on the list. It uses SMS credits, which cost money. MailUp documents no way to stop it.',
		quoted: ['datetime'],
	},
	'smsMessages.sendToGroup': {
		method: 'POST',
		path: '/Sms/Group/{group_id}/Message/{message_id}/Send',
		query: ['datetime'],
		riskLevel: 'destructive',
		description:
			'Text a message to everyone in a group who is subscribed to texts. It uses SMS credits, which cost money. MailUp documents no way to stop it.',
		quoted: ['datetime'],
	},
	'smsMessages.sendToRecipient': {
		method: 'POST',
		path: '/Sms/Send',
		query: [],
		riskLevel: 'destructive',
		description:
			'Text a message to one person. MailUp also subscribes them to the texts of the list of the message, so they get later ones too. It checks first, and refuses someone who left the texts of that list or still has to confirm. It uses SMS credits, which cost money. MailUp documents no way to stop it.',
	},
	'smsMessages.getReport': {
		method: 'GET',
		path: '/Sms/{message_id}/Sendings/Report',
		query: [],
		riskLevel: 'read',
		description:
			'Read how many texts a message sent, what they cost and how long it took.',
	},
	'smsMessages.listReportDetails': {
		method: 'GET',
		path: '/Sms/{message_id}/Sendings/ReportDetails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List what happened to each text of a message.',
		quoted: ['filterby', 'orderby'],
	},
	'smsRecipients.listSubscribed': {
		method: 'GET',
		path: '/Sms/List/{list_id}/Recipients/Subscribed',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List who is subscribed to texts on a list.',
		quoted: ['filterby', 'orderby'],
	},
	'smsRecipients.listUnsubscribed': {
		method: 'GET',
		path: '/Sms/List/{list_id}/Recipients/Unsubscribed',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description: 'List who left the texts of a list.',
		quoted: ['filterby', 'orderby'],
	},
	'smsRecipients.add': {
		method: 'POST',
		path: '/Sms/List/{list_id}/Recipient',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe a mobile number to the texts of a list. The reply is the recipient ID. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits. Automatic messages of the account can go to the person.',
	},
	'smsRecipients.subscribe': {
		method: 'POST',
		path: '/Sms/List/{list_id}/Subscribe/{recipient_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Subscribe a person who is in the account to the texts of a list. It reads the person first, and refuses if they left those texts or still have to confirm. If SendConfirmSms is on for the list, a new mobile number gets a welcome text, which uses SMS credits.',
		empty: true,
	},
	'smsRecipients.unsubscribe': {
		method: 'DELETE',
		path: '/Sms/List/{list_id}/Unsubscribe/{recipient_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Unsubscribe a person from the texts of a list.',
		empty: true,
	},
	'messageStats.countRecipients': {
		method: 'GET',
		path: '/Message/{message_id}/Count/Recipients',
		query: [],
		riskLevel: 'read',
		description:
			'Count who got an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.countViews': {
		method: 'GET',
		path: '/Message/{message_id}/Count/Views',
		query: [],
		riskLevel: 'read',
		description:
			'Count the opens of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.countClicks': {
		method: 'GET',
		path: '/Message/{message_id}/Count/Clicks',
		query: [],
		riskLevel: 'read',
		description:
			'Count the clicks in an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.countBounces': {
		method: 'GET',
		path: '/Message/{message_id}/Count/Bounces',
		query: [],
		riskLevel: 'read',
		description:
			'Count the bounces of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.countUnsubscriptions': {
		method: 'GET',
		path: '/Message/{message_id}/Count/Unsubscriptions',
		query: [],
		riskLevel: 'read',
		description:
			'Count who unsubscribed because of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listRecipients': {
		method: 'GET',
		path: '/Message/{message_id}/List/Recipients',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List who got an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listViews': {
		method: 'GET',
		path: '/Message/{message_id}/List/Views',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List who opened an email message, and how often. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listClicks': {
		method: 'GET',
		path: '/Message/{message_id}/List/Clicks',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List who clicked in an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listLinks': {
		method: 'GET',
		path: '/Message/{message_id}/List/UrlClicks',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the links of an email message with their clicks. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listLinkClicks': {
		method: 'GET',
		path: '/Message/{message_id}/List/UrlClickDetails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the links of an email message with who clicked each one. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listBounces': {
		method: 'GET',
		path: '/Message/{message_id}/List/Bounces',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List whose address bounced, and how. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'messageStats.listUnsubscriptions': {
		method: 'GET',
		path: '/Message/{message_id}/List/Unsubscriptions',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List who unsubscribed because of an email message. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'recipientStats.listDeliveries': {
		method: 'GET',
		path: '/Recipient/{recipient_id}/List/Deliveries',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the messages a person got. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'recipientStats.listViews': {
		method: 'GET',
		path: '/Recipient/{recipient_id}/List/Views',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the messages a person opened. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'recipientStats.listClicks': {
		method: 'GET',
		path: '/Recipient/{recipient_id}/List/Clicks',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the messages a person clicked in. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'recipientStats.listBounces': {
		method: 'GET',
		path: '/Recipient/{recipient_id}/List/BouncesDetails',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List the messages that bounced for a person. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'recipientStats.listUnsubscriptions': {
		method: 'GET',
		path: '/Recipient/{recipient_id}/List/Unsubscriptions',
		query: ['pageNumber', 'pageSize', 'filterby', 'orderby'],
		riskLevel: 'read',
		description:
			'List which messages made a person unsubscribe. MailUp keeps this for at most 12 months. After that a count is 0 and a list is empty.',
		quoted: ['filterby', 'orderby'],
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'lists.countRecipients': {
		method: 'GET',
		path: '/List/{list_id}/Count/Recipients',
		query: [],
		riskLevel: 'read',
		description: 'Count who is subscribed to a list.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
	'groups.countRecipients': {
		method: 'GET',
		path: '/List/{list_id}/Group/{group_id}/Count/Recipients',
		query: [],
		riskLevel: 'read',
		description: 'Count who is subscribed in a group.',
		host: 'https://services.mailup.com/API/v1.1/Rest/MailStatisticsService.svc',
	},
} as const satisfies Record<string, Route>;
