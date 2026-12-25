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
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'account.get': {
		method: 'GET',
		path: '/users/v1/member',
		query: [],
		riskLevel: 'read',
		description: 'Read the SOLAPI member who signed in.',
	},
	'balance.get': {
		method: 'GET',
		path: '/cash/v1/balance',
		query: [],
		riskLevel: 'read',
		description:
			'Read the balance and points in KRW, with the settings for automatic top-ups and low balance alerts.',
	},
	'balance.listHistory': {
		method: 'GET',
		path: '/cash/v1/balance/history',
		query: ['startKey', 'limit', 'createdFrom', 'createdTo', 'type', 'groupId'],
		riskLevel: 'read',
		description:
			'List what changed the balance: sent messages, refunds, top-ups and transfers. Pass nextKey back as startKey.',
		rename: { createdFrom: 'dateCreated[gte]', createdTo: 'dateCreated[lte]' },
	},
	'balance.listTopUps': {
		method: 'GET',
		path: '/cash/v1/recharge-history',
		query: ['startKey', 'limit', 'createdFrom', 'createdTo', 'type', 'groupId'],
		riskLevel: 'read',
		description:
			'List the top-ups of the balance. Pass nextKey back as startKey.',
		rename: { createdFrom: 'dateCreated[gte]', createdTo: 'dateCreated[lte]' },
	},
	'prices.get': {
		method: 'GET',
		path: '/pricing/v1/messaging',
		query: ['countryId', 'serviceMethod'],
		riskLevel: 'read',
		description:
			'Read what each type of message costs this account in KRW, for one country.',
	},
	'prices.listByCountry': {
		method: 'GET',
		path: '/pricing/v1/messaging/countries',
		query: ['countryId', 'serviceMethod', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'List message prices by country. Raise offset by limit for more.',
	},
	'messages.send': {
		method: 'POST',
		path: '/messages/v4/send-many/detail',
		query: [],
		riskLevel: 'destructive',
		description:
			"Send AlimTalk, brand, text, fax or voice messages to one or more people, now or at scheduledDate. It costs balance. If automatic top-up is on, SOLAPI charges the account's card when the balance runs low. failedMessageList in the reply names the ones that were refused. SOLAPI refuses SMS, LMS, MMS and RCS from servers outside Korea from 15 March 2027, and the whole request with them. AlimTalk and brand messages still go, with disableSms true.",
	},
	'messages.list': {
		method: 'GET',
		path: '/messages/v4/list',
		query: [
			'startKey',
			'limit',
			'startDate',
			'endDate',
			'dateType',
			'messageId',
			'groupId',
			'to',
			'from',
			'type',
			'statusCode',
		],
		riskLevel: 'read',
		description:
			'List messages with their text, delivery status and time, newest first. messageList is an object with the message ID as key. SOLAPI keeps them for 12 months.',
	},
	'statistics.get': {
		method: 'GET',
		path: '/messages/v4/statistics',
		query: ['startDate', 'endDate'],
		riskLevel: 'read',
		description:
			'Sum up a period: messages by type, how many arrived, and what they cost.',
	},
	'statistics.listDaily': {
		method: 'GET',
		path: '/messages/v4/statistics/daily',
		query: ['startDate', 'endDate', 'offset', 'limit'],
		riskLevel: 'read',
		description:
			'List the days of a period with their messages by status code and type. Raise offset by limit for more.',
	},
	'groups.list': {
		method: 'GET',
		path: '/messages/v4/groups',
		query: ['startKey', 'limit', 'startDate', 'endDate', 'dateType'],
		riskLevel: 'read',
		description:
			'List message groups with their status, counts and cost. groupList is an object with the group ID as key. Pass nextKey back as startKey.',
	},
	'groups.get': {
		method: 'GET',
		path: '/messages/v4/groups/{groupId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one group: how many messages it holds, how many arrived and what it cost.',
	},
	'groups.create': {
		method: 'POST',
		path: '/messages/v4/groups',
		query: [],
		riskLevel: 'write',
		description:
			'Create an empty group for up to a million messages. Nothing goes out until groups.send or groups.schedule.',
	},
	'groups.listMessages': {
		method: 'GET',
		path: '/messages/v4/groups/{groupId}/messages',
		query: ['startKey', 'limit'],
		riskLevel: 'read',
		description:
			'List the messages in a group with their status. Pass nextKey back as startKey.',
	},
	'groups.addMessages': {
		method: 'PUT',
		path: '/messages/v4/groups/{groupId}/messages',
		query: [],
		riskLevel: 'write',
		description:
			'Add up to 10,000 messages to a group that has not been sent. They wait there.',
	},
	'groups.removeMessages': {
		method: 'DELETE',
		path: '/messages/v4/groups/{groupId}/messages',
		query: [],
		riskLevel: 'destructive',
		description: 'Take messages out of a group that has not been sent.',
	},
	'groups.send': {
		method: 'POST',
		path: '/messages/v4/groups/{groupId}/send',
		query: [],
		riskLevel: 'destructive',
		description:
			"Send every message in a group now. It costs balance and cannot be stopped. If automatic top-up is on, SOLAPI charges the account's card when the balance runs low. SOLAPI refuses SMS, LMS, MMS and RCS from servers outside Korea from 15 March 2027, and the whole request with them. AlimTalk and brand messages still go, with disableSms true.",
	},
	'groups.schedule': {
		method: 'POST',
		path: '/messages/v4/groups/{groupId}/schedule',
		query: [],
		riskLevel: 'destructive',
		description:
			"Send every message in a group at a time within six months. The cost is taken when it goes out. If automatic top-up is on, SOLAPI charges the account's card when the balance runs low. SOLAPI refuses SMS, LMS, MMS and RCS from servers outside Korea from 15 March 2027, and the whole request with them. AlimTalk and brand messages still go, with disableSms true.",
	},
	'groups.cancelSchedule': {
		method: 'DELETE',
		path: '/messages/v4/groups/{groupId}/schedule',
		query: [],
		riskLevel: 'destructive',
		description:
			'Cancel the planned time of a group, so it does not go out. Its messages stay.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/messages/v4/groups/{groupId}',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a group that has not been sent, with its messages.',
	},
	'senderNumbers.list': {
		method: 'GET',
		path: '/senderid/v1/numbers',
		query: [],
		riskLevel: 'read',
		description:
			'List the sender numbers of the account with their status and what each still needs.',
	},
	'senderNumbers.listActive': {
		method: 'GET',
		path: '/senderid/v1/numbers/active',
		query: [],
		riskLevel: 'read',
		description: 'List the sender numbers that can send now.',
	},
	'senderNumbers.check': {
		method: 'GET',
		path: '/senderid/v1/check-numbers/{phoneNumber}',
		query: [],
		riskLevel: 'read',
		description:
			'See whether another account already uses a number as its sender number.',
	},
	'senderNumbers.register': {
		method: 'POST',
		path: '/senderid/v1/numbers',
		query: [],
		riskLevel: 'destructive',
		description:
			'Register a sender number. SOLAPI then reviews it, or asks the person to confirm the number in the console. Documents are IDs from files.upload.',
	},
	'senderNumbers.setStatus': {
		method: 'PUT',
		path: '/senderid/v1/numbers/{phoneNumber}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Turn a sender number on or off. Messages cannot be sent from one that is off.',
	},
	'senderNumbers.delete': {
		method: 'DELETE',
		path: '/senderid/v1/numbers/{phoneNumber}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a sender number that is off. SOLAPI emails the account about it.',
	},
	'senderAliases.list': {
		method: 'GET',
		path: '/senderid/v1/extra-data/numbers',
		query: ['senderId'],
		riskLevel: 'read',
		description: 'List the names given to sender numbers.',
	},
	'senderAliases.set': {
		method: 'POST',
		path: '/senderid/v1/extra-data/numbers',
		query: [],
		riskLevel: 'write',
		description: 'Give a sender number a name, or change it.',
	},
	'senderAliases.delete': {
		method: 'DELETE',
		path: '/senderid/v1/extra-data/numbers',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete the name of a sender number.',
	},
	'channels.list': {
		method: 'GET',
		path: '/kakao/v2/channels',
		query: [
			'startKey',
			'limit',
			'createdFrom',
			'createdTo',
			'channelId',
			'searchId',
			'categoryCode',
			'isMine',
		],
		riskLevel: 'read',
		description:
			'List the KakaoTalk channels linked to the account. channelId is the pfId that messages need. Pass startKey back for more.',
		rename: { createdFrom: 'dateCreated[gte]', createdTo: 'dateCreated[lte]' },
	},
	'channels.get': {
		method: 'GET',
		path: '/kakao/v2/channels/{channelId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one linked channel.',
	},
	'channels.listCategories': {
		method: 'GET',
		path: '/kakao/v2/channels/categories',
		query: [],
		riskLevel: 'read',
		description: 'List the category codes for channels.add.',
	},
	'channels.requestToken': {
		method: 'POST',
		path: '/kakao/v2/channels/token',
		query: [],
		riskLevel: 'destructive',
		description:
			"Send the code that channels.add needs to the phone of a channel's admin, by AlimTalk.",
	},
	'channels.add': {
		method: 'POST',
		path: '/kakao/v2/channels',
		query: [],
		riskLevel: 'destructive',
		description:
			'Link a KakaoTalk channel to the account with the code its admin received, so that messages can go out in its name.',
	},
	'channels.remove': {
		method: 'DELETE',
		path: '/kakao/v2/channels/{channelId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Unlink a channel from SOLAPI. This also deletes the AlimTalk templates registered to it. The channel in KakaoTalk stays.',
	},
	'templates.list': {
		method: 'GET',
		path: '/kakao/v2/templates/',
		query: [
			'startKey',
			'limit',
			'createdFrom',
			'createdTo',
			'channelId',
			'name',
			'status',
			'isHidden',
			'isMine',
		],
		riskLevel: 'read',
		description:
			'List AlimTalk templates with their text and review status. Pass nextKey back as startKey.',
		rename: { createdFrom: 'dateCreated[gte]', createdTo: 'dateCreated[lte]' },
	},
	'templates.get': {
		method: 'GET',
		path: '/kakao/v2/templates/{templateId}',
		query: [],
		riskLevel: 'read',
		description:
			'Read one AlimTalk template with its variables, its review status and comments from the review.',
	},
	'templates.listSendable': {
		method: 'GET',
		path: '/kakao/v2/templates/sendable',
		query: ['channelId', 'templateId'],
		riskLevel: 'read',
		description:
			'List the AlimTalk templates that can be sent now: approved, and not dormant or hidden.',
	},
	'templates.listCategories': {
		method: 'GET',
		path: '/kakao/v2/templates/categories',
		query: [],
		riskLevel: 'read',
		description: 'List the category codes for templates.create.',
	},
	'templates.create': {
		method: 'POST',
		path: '/kakao/v2/templates',
		query: [],
		riskLevel: 'write',
		description:
			'Write an AlimTalk template for a channel or a channel group. Kakao has to approve it before it can be sent: templates.requestReview asks for that.',
	},
	'templates.update': {
		method: 'PUT',
		path: '/kakao/v2/templates/{templateId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change an AlimTalk template. It cannot be sent again until Kakao has approved the new version.',
	},
	'templates.rename': {
		method: 'PUT',
		path: '/kakao/v2/templates/{templateId}/name',
		query: [],
		riskLevel: 'write',
		description: 'Rename an AlimTalk template. It stays approved.',
	},
	'templates.requestReview': {
		method: 'PUT',
		path: '/kakao/v2/templates/{templateId}/inspection',
		query: [],
		riskLevel: 'destructive',
		description:
			'Send an AlimTalk template to Kakao for review, which takes one to three working days.',
	},
	'templates.cancelReview': {
		method: 'PUT',
		path: '/kakao/v2/templates/{templateId}/inspection/cancel',
		query: [],
		riskLevel: 'write',
		description:
			'Take an AlimTalk template back from review, to edit it. templates.requestReview sends it again.',
	},
	'templates.reactivate': {
		method: 'POST',
		path: '/kakao/v2/templates/{templateId}/relese-dormant',
		query: [],
		riskLevel: 'write',
		description:
			'Wake up an approved AlimTalk template that Kakao put to sleep because nobody used it.',
	},
	'templates.delete': {
		method: 'DELETE',
		path: '/kakao/v2/templates/{templateId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an AlimTalk template for good. Messages can no longer use it.',
	},
	'brandTemplates.list': {
		method: 'GET',
		path: '/kakao/v2/brand-templates/',
		query: [
			'startKey',
			'limit',
			'createdFrom',
			'createdTo',
			'pfId',
			'name',
			'status',
		],
		riskLevel: 'read',
		description:
			'List the brand message templates. Pass startKey back for more.',
		rename: { createdFrom: 'dateCreated[gte]', createdTo: 'dateCreated[lte]' },
	},
	'brandTemplates.listSendable': {
		method: 'GET',
		path: '/kakao/v2/brand-templates/sendable',
		query: ['pfId', 'brandTemplateId'],
		riskLevel: 'read',
		description: 'List the brand message templates that can be sent now.',
	},
	'brandTemplates.create': {
		method: 'POST',
		path: '/kakao/v2/brand-templates',
		query: [],
		riskLevel: 'write',
		description:
			'Write a brand message template for a channel. It needs no review and can be sent at once.',
	},
	'brandTemplates.update': {
		method: 'PUT',
		path: '/kakao/v2/brand-templates/{brandTemplateId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a brand message template. Send all its parts from brandTemplates.list: SOLAPI keeps only the name when you leave it out. The new version is used at once.',
	},
	'brandTemplates.copy': {
		method: 'POST',
		path: '/kakao/v2/brand-templates/{brandTemplateId}/copy',
		query: [],
		riskLevel: 'write',
		description:
			'Copy a brand message template that another account shares into your own channel, with its pictures.',
	},
	'brandTemplates.delete': {
		method: 'DELETE',
		path: '/kakao/v2/brand-templates/{brandTemplateId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a brand message template. Messages can no longer use it.',
	},
	'files.list': {
		method: 'GET',
		path: '/storage/v1/files',
		query: ['startKey', 'limit', 'createdFrom', 'createdTo', 'type', 'name'],
		riskLevel: 'read',
		description:
			'List uploaded pictures and documents with their links. Pass nextKey back as startKey.',
		rename: { createdFrom: 'dateCreated[gte]', createdTo: 'dateCreated[lte]' },
	},
	'files.get': {
		method: 'GET',
		path: '/storage/v1/files/{fileId}',
		query: [],
		riskLevel: 'read',
		description: 'Read one uploaded file with its link.',
	},
	'files.delete': {
		method: 'DELETE',
		path: '/storage/v1/files/{fileId}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an uploaded file for good. SOLAPI refuses while a template or message still uses it.',
	},
} as const satisfies Record<string, Route>;
