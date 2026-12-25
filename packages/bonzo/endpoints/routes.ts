import type { Route } from '../transport';

// https://docs.getbonzo.com/api/public-api/new
export const routes = {
	'compliance.list': {
		method: 'GET',
		path: '/v3/compliance/{type}',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List campaigns, pipelines or broadcasts that wait for a compliance decision.',
	},
	'compliance.approve': {
		method: 'POST',
		path: '/v3/compliance/{type}/approve/{id}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Approve a campaign, pipeline or broadcast, which lets it send to prospects, from send_at when given. Once approved it can text, email or call everyone in it.',
	},
	'compliance.reject': {
		method: 'POST',
		path: '/v3/compliance/{type}/reject/{id}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Reject a campaign, pipeline or broadcast, with a reason for its author.',
	},
	'messages.get': {
		method: 'GET',
		path: '/v3/messages/{message}',
		riskLevel: 'read',
		description: 'Get one message.',
	},
	'prospects.listMessages': {
		method: 'GET',
		path: '/v3/prospects/{prospect}/messages',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the messages with a prospect, page by page.',
	},
	'account.getUsageTypes': {
		method: 'GET',
		path: '/v3/usage-types',
		riskLevel: 'read',
		description: 'List what the Bonzo tokens of the account are used for.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/v3/campaigns',
		query: ['page'],
		riskLevel: 'read',
		description: 'List campaigns.',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/v3/campaigns/{campaign}/get',
		riskLevel: 'read',
		description: 'Get one campaign with its sequence.',
	},
	'campaigns.getNextEvent': {
		method: 'POST',
		path: '/v3/campaigns/{prospect}/next-event',
		riskLevel: 'read',
		description: 'Get what the campaign sends to a prospect next.',
	},
	'campaigns.cancelNextEvent': {
		method: 'DELETE',
		path: '/v3/campaigns/{prospect}/next-event',
		query: ['next_event_id'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel the next campaign message to a prospect. Later messages of the campaign still go out.',
	},
	'campaigns.listSequenceDays': {
		method: 'GET',
		path: '/v3/sequences/{sequence}/get-days',
		riskLevel: 'read',
		description: 'List the days of a sequence with what is sent on each.',
	},
	'chat.sendGif': {
		method: 'POST',
		path: '/v3/chat/{chatRoom}/store-gif',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Send a GIF from an address to everyone in a chat room.',
	},
	'chat.listPhotos': {
		method: 'GET',
		path: '/v3/chat/{chatRoom}/photos',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the pictures in a chat room, page by page.',
	},
	'chat.listDocuments': {
		method: 'GET',
		path: '/v3/chat/{chatRoom}/documents',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the documents in a chat room, page by page.',
	},
	'chat.listUsers': {
		method: 'GET',
		path: '/v3/chat/users',
		riskLevel: 'read',
		description: 'List the colleagues you can chat with.',
	},
	'chat.addMembers': {
		method: 'POST',
		path: '/v3/chat/{chatRoom}/add-members',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Add colleagues to a chat room.',
	},
	'chat.removeMember': {
		method: 'DELETE',
		path: '/v3/chat/{chatRoom}/remove-member/{user}',
		riskLevel: 'destructive',
		description: 'Remove a colleague from a chat room.',
	},
	'chat.listMessages': {
		method: 'GET',
		path: '/v3/chat/{chatRoom}',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the messages of a chat room, page by page.',
	},
	'chat.send': {
		method: 'POST',
		path: '/v3/chat/{chatRoom}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Send a message to everyone in a chat room.',
	},
	'chat.updateRoom': {
		method: 'PUT',
		path: '/v3/chat/{chatRoom}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, description or topic of a chat room. Send every value you want to keep, because Bonzo does not say what happens to those left out.',
	},
	'chat.search': {
		method: 'POST',
		path: '/v3/chat/{chatRoom}/search',
		body: 'json',
		riskLevel: 'read',
		description: 'Search the messages of a chat room.',
	},
	'chat.markRead': {
		method: 'POST',
		path: '/v3/chat/{chatRoom}/read/{chatMessage}',
		riskLevel: 'write',
		description: 'Mark a chat message as read.',
	},
	'chat.deleteMessage': {
		method: 'POST',
		path: '/v3/chat-message/{chatMessage}/delete',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a chat message.',
	},
	'chat.listRooms': {
		method: 'GET',
		path: '/v3/chat/all-rooms',
		riskLevel: 'read',
		description: 'List the chat rooms you are in.',
	},
	'chat.createRoom': {
		method: 'POST',
		path: '/v3/chat/new',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a chat room with colleagues, who see it at once. For type the reference gives numbers without names: read an existing record to see which one you need.',
	},
	'chat.leaveRoom': {
		method: 'DELETE',
		path: '/v3/chat/{chatRoom}/leave',
		riskLevel: 'destructive',
		description: 'Leave a chat room.',
	},
	'chat.deleteRoom': {
		method: 'DELETE',
		path: '/v3/chat/{chatRoom}/delete',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a chat room with its messages.',
	},
	'chat.openDirect': {
		method: 'POST',
		path: '/v3/chat/users/{user}',
		riskLevel: 'write',
		description: 'Open a private chat room with a colleague.',
	},
	'conversations.list': {
		method: 'GET',
		path: '/v3/conversations',
		query: ['exclude', 'view', 'page'],
		riskLevel: 'read',
		description: 'List conversations with prospects, page by page.',
	},
	'conversations.markRead': {
		method: 'POST',
		path: '/v3/conversations/{prospect}/read',
		riskLevel: 'write',
		description: 'Mark the conversation with a prospect as read.',
	},
	'conversations.count': {
		method: 'GET',
		path: '/v3/conversations/count',
		riskLevel: 'read',
		description: 'Count the conversations.',
	},
	'conversations.listGroups': {
		method: 'GET',
		path: '/v3/prospects/{prospect}/conversations',
		riskLevel: 'read',
		description: 'List the group conversations a prospect is in.',
	},
	'conversations.createGroup': {
		method: 'POST',
		path: '/v3/prospects/conversations/new/{prospect}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Start a group conversation of prospects and phone numbers. conversations.sendToGroup writes to it.',
	},
	'conversations.renameGroup': {
		method: 'PUT',
		path: '/v3/prospects/{prospect}/conversations/{groupConversation}',
		body: 'json',
		riskLevel: 'write',
		description: 'Rename a group conversation.',
	},
	'conversations.getGroupHistory': {
		method: 'GET',
		path: '/v3/prospects/{groupConversation}/conversations/history',
		query: ['page'],
		riskLevel: 'read',
		description: 'Read the messages of a group conversation, page by page.',
	},
	'signatures.list': {
		method: 'GET',
		path: '/v3/email/signatures',
		riskLevel: 'read',
		description: 'List your email signatures.',
	},
	'signatures.create': {
		method: 'POST',
		path: '/v3/email/signatures',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create an email signature. is_primary makes it the one your emails use.',
	},
	'signatures.get': {
		method: 'GET',
		path: '/v3/email/signatures/{signature}',
		riskLevel: 'read',
		description: 'Get one email signature.',
	},
	'signatures.update': {
		method: 'PUT',
		path: '/v3/email/signatures/{signature}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Replace the content of an email signature. is_primary makes it the one your emails use. Send every value you want to keep, because Bonzo does not say what happens to those left out. name is one of them.',
	},
	'signatures.delete': {
		method: 'DELETE',
		path: '/v3/email/signatures/{signature}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email signature.',
	},
	'lists.list': {
		method: 'GET',
		path: '/v3/lists',
		query: ['type'],
		riskLevel: 'read',
		description:
			'List saved lists. For type the reference gives numbers without names: read an existing record to see which one you need.',
	},
	'lists.delete': {
		method: 'DELETE',
		path: '/v3/lists/{entityList}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a saved list. Bonzo does not say what happens to a broadcast that still uses it: check first.',
	},
	'lists.setPinned': {
		method: 'POST',
		path: '/v3/lists/{entityList}/pin',
		body: 'json',
		riskLevel: 'write',
		description: 'Pin a saved list, or unpin it.',
	},
	'favorites.add': {
		method: 'POST',
		path: '/v3/favorite/{type}/{id}',
		riskLevel: 'write',
		description: 'Mark a sequence, prospect, list or template as a favorite.',
	},
	'favorites.remove': {
		method: 'DELETE',
		path: '/v3/favorite/{type}/{id}',
		riskLevel: 'write',
		description: 'Take the favorite mark off. favorites.add puts it back.',
	},
	'fields.listGroups': {
		method: 'GET',
		path: '/v3/settings/fields/groups',
		riskLevel: 'read',
		description: 'List the groups of custom fields.',
	},
	'fields.createGroup': {
		method: 'POST',
		path: '/v3/settings/fields/groups',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a group of custom fields. is_public shows it to others, roles says to whom.',
	},
	'fields.getGroup': {
		method: 'GET',
		path: '/v3/settings/fields/groups/{fieldGroup}',
		riskLevel: 'read',
		description: 'Get one group of custom fields.',
	},
	'fields.updateGroup': {
		method: 'PUT',
		path: '/v3/settings/fields/groups/{fieldGroup}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a group of custom fields. is_public and roles decide who sees it. Send every value you want to keep, because Bonzo does not say what happens to those left out.',
	},
	'fields.deleteGroup': {
		method: 'DELETE',
		path: '/v3/settings/fields/groups/{fieldGroup}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group of custom fields.',
	},
	'fields.duplicateGroup': {
		method: 'POST',
		path: '/v3/settings/fields/groups/{fieldGroup}/duplicate',
		riskLevel: 'write',
		description: 'Copy a group of custom fields.',
	},
	'fields.moveGroup': {
		method: 'POST',
		path: '/v3/settings/fields/groups/{fieldGroup}/set-order',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the place of a group of custom fields.',
	},
	'fields.useGroupTemplate': {
		method: 'POST',
		path: '/v3/settings/fields/groups/template/{fieldGroup}',
		riskLevel: 'write',
		description: 'Make a group of custom fields from a template.',
	},
	'prospects.listFields': {
		method: 'GET',
		path: '/v3/settings/fields/prospect/{prospect}',
		riskLevel: 'read',
		description: 'List the field groups that apply to a prospect.',
	},
	'prospects.getFieldGroup': {
		method: 'POST',
		path: '/v3/settings/fields/{fieldGroup}/details/{prospect}',
		riskLevel: 'read',
		description: 'Get the values of one field group for a prospect.',
	},
	'imports.list': {
		method: 'GET',
		path: '/v3/imports',
		riskLevel: 'read',
		description: 'List the imports of prospects.',
	},
	'imports.listFields': {
		method: 'GET',
		path: '/v3/imports/{import}/fields',
		riskLevel: 'read',
		description: 'List the columns of an import with its first rows.',
	},
	'imports.getProgress': {
		method: 'GET',
		path: '/v3/imports/{import}/progress',
		riskLevel: 'read',
		description: 'Get how far an import is, with its successes and failures.',
	},
	'imports.retry': {
		method: 'POST',
		path: '/v3/imports/{import}/retry',
		riskLevel: 'destructive',
		description:
			'Run an import of prospects again. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'templates.listMergeTags': {
		method: 'GET',
		path: '/v3/merge-tags',
		riskLevel: 'read',
		description: 'List the merge tags that messages can use.',
	},
	'voicemails.updateBroadcast': {
		method: 'PUT',
		path: '/v3/broadcast-voicemails/{voicemail}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rename a voicemail made for a broadcast. Whether it is shown (is_visible) cannot be sent here: look at it afterwards.',
	},
	'voicemails.deleteBroadcast': {
		method: 'DELETE',
		path: '/v3/broadcast-voicemails/{voicemail}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a voicemail made for a broadcast. Bonzo does not say what happens to a campaign or broadcast that still uses it: check first.',
	},
	'voicemails.list': {
		method: 'GET',
		path: '/v3/prerecorded-voicemails',
		riskLevel: 'read',
		description: 'List your recorded voicemails.',
	},
	'voicemails.update': {
		method: 'PUT',
		path: '/v3/prerecorded-voicemails/{voicemail}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rename a recorded voicemail. Whether it is shown (is_visible) cannot be sent here: look at it afterwards.',
	},
	'voicemails.delete': {
		method: 'DELETE',
		path: '/v3/prerecorded-voicemails/{voicemail}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a recorded voicemail. Bonzo does not say what happens to a campaign or broadcast that still uses it: check first.',
	},
	'messages.sendEmail': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/email',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Send an email to a prospect.',
	},
	'messages.sendSms': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/sms',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send a text to a prospect, with a picture when attachment_url is given.',
	},
	'messages.uploadSmsAttachment': {
		method: 'POST',
		path: '/v3/attachments/sms',
		body: 'multipart',
		files: ['attachment'],
		maxFile: 4,
		riskLevel: 'write',
		description:
			'Upload a file, up to 4 MB, for a text. The reply has its path.',
	},
	'conversations.sendToGroup': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/send-message/sms/{conversation}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send a text to everyone in a group conversation, at once or at send_at.',
	},
	'messages.sendVoicemail': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/voicemail/{voicemail}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send a recorded voicemail to a prospect, at once or at send_at.',
	},
	'messages.log': {
		method: 'POST',
		path: '/v3/prospects/{prospectIdentifier}/message-log',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a message or call that happened outside Bonzo to the history of a prospect. A message logged as incoming may count as a reply of the prospect, which pauses their campaign.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/v3/notifications',
		query: ['paginate', 'page'],
		riskLevel: 'read',
		description:
			'List your notifications, page by page. paginate is the number on a page.',
	},
	'notifications.count': {
		method: 'GET',
		path: '/v3/notifications/count',
		riskLevel: 'read',
		description: 'Count your unread notifications.',
	},
	'notifications.delete': {
		method: 'DELETE',
		path: '/v3/notifications/delete/{notification}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a notification.',
	},
	'notifications.markRead': {
		method: 'POST',
		path: '/v3/notifications/read/{notification}',
		riskLevel: 'write',
		description: 'Mark a notification as read.',
	},
	'notifications.markAllRead': {
		method: 'POST',
		path: '/v3/notifications/read-all',
		riskLevel: 'write',
		description: 'Mark all your notifications as read.',
	},
	'pipelines.list': {
		method: 'GET',
		path: '/v3/pipelines',
		query: ['page'],
		riskLevel: 'read',
		description: 'List pipelines with their stages.',
	},
	'pipelines.get': {
		method: 'GET',
		path: '/v3/pipelines/fetch/{pipeline}',
		riskLevel: 'read',
		description: 'Get one pipeline with its stages.',
	},
	'prospects.moveToPipelineStage': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/pipeline-stage/{pipelineStage}',
		riskLevel: 'destructive',
		description:
			'Move a prospect to a pipeline stage. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.removeFromPipelineStage': {
		method: 'POST',
		path: '/v3/pipeline-stages/{pipelineStage}/unassign/{prospect}',
		riskLevel: 'destructive',
		description:
			'Take a prospect out of a pipeline stage. Putting them back runs the messages of that stage again.',
	},
	'pipelines.listStageProspects': {
		method: 'GET',
		path: '/v3/pipeline-stages/{pipelineStage}/prospects',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the prospects in a pipeline stage, page by page.',
	},
	'account.listTimezones': {
		method: 'GET',
		path: '/v3/timezones',
		riskLevel: 'read',
		description: 'List the time zones Bonzo knows.',
	},
	'prospects.enrich': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/enrich',
		riskLevel: 'destructive',
		description:
			'Look up more details about a prospect and add them. This costs Bonzo tokens of the account, 15 for each prospect.',
	},
	'messages.call': {
		method: 'POST',
		path: '/v3/call',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Call the prospect with this phone number.',
	},
	'prospects.getCommunication': {
		method: 'GET',
		path: '/v3/prospects/{prospect}/communication',
		query: ['only_activity', 'page'],
		riskLevel: 'read',
		description:
			'Get the messages, calls and activity of a prospect, page by page.',
	},
	'fields.listDatasets': {
		method: 'GET',
		path: '/v3/dataset/fields/{businessEntity}',
		riskLevel: 'read',
		description:
			'List the sets of fields of a team. businessEntity is business_entity_id of a prospect.',
	},
	'fields.listAll': {
		method: 'GET',
		path: '/v3/fields/modifiers/allfields',
		riskLevel: 'read',
		description: 'List the fields of a prospect that rules can be set for.',
	},
	'consent.listOptOutPreferences': {
		method: 'GET',
		path: '/v3/prospects/opt-outs/preferences/{type}',
		riskLevel: 'read',
		description: 'List the opt-out choices for dnc or unsubscribed.',
	},
	'prospects.list': {
		method: 'GET',
		path: '/v3/prospects',
		query: ['order', 'page'],
		riskLevel: 'read',
		description:
			'List prospects, page by page. order is desc for the newest first, or asc.',
	},
	'prospects.create': {
		method: 'POST',
		path: '/v3/prospects',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a prospect. Bonzo files it in a campaign. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.get': {
		method: 'GET',
		path: '/v3/prospects/{prospect}',
		riskLevel: 'read',
		description:
			'Get one prospect with contact details, campaigns, pipeline stage, tags, opt-outs and custom fields.',
	},
	'prospects.update': {
		method: 'PUT',
		path: '/v3/prospects/{prospect}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the details of a prospect. Send every value you want to keep, because Bonzo does not say what happens to those left out. assigned_to gives the prospect to another person. Tags cannot be sent here: look at them afterwards. Bonzo does not say whether an opt-out survives a new phone number or email: check do-not-contact afterwards.',
	},
	'prospects.delete': {
		method: 'DELETE',
		path: '/v3/prospects/{prospect}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a prospect. Bonzo does not say whether an opt-out survives when the same person is created again: check do-not-contact afterwards.',
	},
	'prospects.setDoNotCall': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/dnc',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn do-not-contact on or off for a prospect. Turning it off lets Bonzo contact them again: do that only when they agreed.',
	},
	'prospects.setStatus': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/status',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the campaign status of a prospect: active, responded or non-active. active lets the campaign go on sending. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.moveToCampaign': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/campaign/{campaign}',
		riskLevel: 'destructive',
		description:
			'Move a prospect to a campaign, which starts sending to them. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.createInCampaign': {
		method: 'POST',
		path: '/v3/prospects/campaign/{campaign}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a prospect in the campaign you name, which starts sending to them. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.createInPipelineStage': {
		method: 'POST',
		path: '/v3/prospects/pipeline/{pipelineStage}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a prospect in a pipeline stage. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.count': {
		method: 'GET',
		path: '/v3/prospects/fetch/count',
		riskLevel: 'read',
		description: 'Count the prospects you can see.',
	},
	'messages.createProspectAndSend': {
		method: 'POST',
		path: '/v3/prospects/create-or-update-and-message',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a prospect, or change the one that matches, and text them the message at once. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'prospects.linkIntegration': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/integration',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Store the id that another system has for this prospect.',
	},
	'prospects.listSharedUsers': {
		method: 'GET',
		path: '/v3/prospects/{prospect}/share',
		riskLevel: 'read',
		description: 'List the people a prospect is shared with.',
	},
	'consent.listTcpa': {
		method: 'GET',
		path: '/v3/prospects/{prospect}/tcpa',
		riskLevel: 'read',
		description:
			'List the consent to calls and texts (TCPA) on record for a prospect.',
	},
	'consent.setTcpa': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/tcpa',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record whether a prospect consented to calls and texts (TCPA) on a phone number: yes, revoked or no_response. Record only what the prospect said; yes lets the team contact them.',
	},
	'prospects.listTags': {
		method: 'GET',
		path: '/v3/tags',
		riskLevel: 'read',
		description: 'List the tags of prospects.',
	},
	'fields.listForBusiness': {
		method: 'GET',
		path: '/v3/get-prospect-fields/{businessEntity}',
		riskLevel: 'read',
		description:
			'List the custom fields of a team. businessEntity is business_entity_id of a prospect.',
	},
	'fields.listRules': {
		method: 'GET',
		path: '/v3/fields/modifiers/{type}',
		riskLevel: 'read',
		description:
			'List which fields of prospects or loans are required or read-only.',
	},
	'fields.createRule': {
		method: 'POST',
		path: '/v3/fields/modifiers/{type}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a field of prospects or loans required or read-only for the team.',
	},
	'fields.deleteRule': {
		method: 'DELETE',
		path: '/v3/fields/modifiers/{modifier}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the rule of a field.',
	},
	'prospectNotes.list': {
		method: 'GET',
		path: '/v3/prospects/{prospect}/notes',
		riskLevel: 'read',
		description: 'List the notes on a prospect.',
	},
	'prospectNotes.create': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/notes',
		body: 'json',
		fixed: { send_to_listing_agent: false, send_to_buyer_agent: false },
		riskLevel: 'write',
		description:
			'Add a note to a prospect. It is not sent to the agents of the deal: use prospectNotes.createAndSend for that.',
	},
	'prospectNotes.createAndSend': {
		method: 'POST',
		path: '/v3/prospects/{prospect}/notes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a note to a prospect and send it to the listing agent, the buyer agent or both.',
	},
	'prospectNotes.update': {
		method: 'PUT',
		path: '/v3/prospects/{prospect}/notes/{note}',
		body: 'json',
		fixed: { send_to_listing_agent: false, send_to_buyer_agent: false },
		riskLevel: 'destructive',
		description:
			'Replace the text of a note. A pin or a place in the conversation is lost unless you send it again. It is not sent to the agents of the deal.',
	},
	'prospectNotes.delete': {
		method: 'DELETE',
		path: '/v3/prospects/{prospect}/notes/{note}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note.',
	},
	'prospectStatuses.list': {
		method: 'GET',
		path: '/v3/prospects/custom-status',
		riskLevel: 'read',
		description: 'List the statuses of prospects with their sub-statuses.',
	},
	'prospectStatuses.create': {
		method: 'POST',
		path: '/v3/prospects/custom-status',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a status for prospects, with sub-statuses if you like.',
	},
	'prospectStatuses.update': {
		method: 'PUT',
		path: '/v3/prospects/custom-status/{status}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rename a status for prospects. Send every value you want to keep, because Bonzo does not say what happens to those left out. business_tag is one of them.',
	},
	'prospectStatuses.delete': {
		method: 'DELETE',
		path: '/v3/prospects/custom-status/{status}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a status for prospects. Bonzo does not say what happens to prospects that have it: check first.',
	},
	'prospectStatuses.createSubStatus': {
		method: 'POST',
		path: '/v3/prospects/custom-status/{status}/sub-status',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a sub-status to a status.',
	},
	'prospectStatuses.updateSubStatus': {
		method: 'PUT',
		path: '/v3/prospects/custom-status/{status}/sub-status/{subStatus}',
		body: 'json',
		riskLevel: 'write',
		description: 'Rename a sub-status.',
	},
	'prospectStatuses.deleteSubStatus': {
		method: 'DELETE',
		path: '/v3/prospects/custom-status/{status}/sub-status/{subStatus}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a sub-status.',
	},
	'account.getNotificationPreferences': {
		method: 'GET',
		path: '/v3/settings/notification-preferences',
		riskLevel: 'read',
		description: 'Get which notifications you get, and where.',
	},
	'account.setNotificationPreferences': {
		method: 'POST',
		path: '/v3/settings/notification-preferences',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Set the channels for one kind of notification to you. The channels you send take the place of those there.',
	},
	'phoneNumbers.listAvailable': {
		method: 'GET',
		path: '/v3/numbers/available',
		query: ['country', 'area_code', 'postal_code', 'locality', 'region'],
		riskLevel: 'read',
		description: 'List phone numbers that can be bought.',
	},
	'phoneNumbers.transfer': {
		method: 'POST',
		path: '/v3/numbers/owned/transfer/{losingUser}/{gainingUser}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Move a phone number from one person to another. Calls and texts to it then reach the other person.',
	},
	'phoneNumbers.list': {
		method: 'GET',
		path: '/v3/numbers/owned',
		query: ['type'],
		riskLevel: 'read',
		description:
			'List the phone numbers of the account. For type the reference gives numbers without names: read an existing record to see which one you need.',
	},
	'phoneNumbers.buy': {
		method: 'POST',
		path: '/v3/numbers/owned',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Buy a phone number. The account pays for it.',
	},
	'team.deleteLogo': {
		method: 'DELETE',
		path: '/v3/settings/team/{company}/logo',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the logo of a company.',
	},
	'team.getSettings': {
		method: 'GET',
		path: '/v3/settings/team/{company}',
		riskLevel: 'read',
		description: 'Get the settings of a company.',
	},
	'team.updateSettings': {
		method: 'PUT',
		path: '/v3/settings/team/{company}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the settings of a company, among them the disclaimers in every email and text, who messages come from and call recording. Send every value you want to keep, because Bonzo does not say what happens to those left out. enable_email_unsubscribe_header decides whether emails carry the unsubscribe header.',
	},
	'account.getSettings': {
		method: 'GET',
		path: '/v3/settings/general',
		riskLevel: 'read',
		description:
			'Get your own settings: name, forwarding, timeouts, email footer and links.',
	},
	'account.updateSettings': {
		method: 'POST',
		path: '/v3/settings/general',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change your own settings. phone_forward and email_forward send calls and mail elsewhere. Send every value you want to keep, because Bonzo does not say what happens to those left out. enable_realtor_automation switches an automation for agents on or off, which Bonzo does not explain further.',
	},
	'account.setTimezone': {
		method: 'POST',
		path: '/v3/settings/user-timezone',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change the time zone your sequences run in, and so the hours at which they send.',
	},
	'designs.list': {
		method: 'GET',
		path: '/v3/integrations/studio/designs',
		riskLevel: 'read',
		description: 'List the designs made in the studio.',
	},
	'designs.get': {
		method: 'GET',
		path: '/v3/integrations/studio/designs/{designId}',
		riskLevel: 'read',
		description: 'Get the address where a design can be downloaded.',
	},
	'companies.list': {
		method: 'GET',
		path: '/v3/superuser/teams',
		riskLevel: 'read',
		description: 'List all companies. For superusers of an enterprise.',
	},
	'companies.get': {
		method: 'GET',
		path: '/v3/superuser/teams/{business}',
		riskLevel: 'read',
		description: 'Get one company. For superusers of an enterprise.',
	},
	'companies.update': {
		method: 'PUT',
		path: '/v3/superuser/teams/{business}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a company. permissions and addons change what it can do and pays for. Send every value you want to keep, because Bonzo does not say what happens to those left out. For superusers of an enterprise.',
	},
	'companies.delete': {
		method: 'DELETE',
		path: '/v3/superuser/teams/{business}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a company. For superusers of an enterprise.',
	},
	'companies.create': {
		method: 'POST',
		path: '/v3/superuser/teams/create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a company with its first user, who can then sign in. addons are paid parts of the plan. For superusers of an enterprise.',
	},
	'companies.createUser': {
		method: 'POST',
		path: '/v3/superuser/team/{business}/user',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a user in a company, who can then sign in. For superusers of an enterprise.',
	},
	'tasks.setCompleted': {
		method: 'POST',
		path: '/v3/tasks/{task}/change-completion',
		body: 'json',
		riskLevel: 'write',
		description: 'Mark a task as done, or as open again with completed false.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/v3/tasks',
		query: ['prospect_id', 'user_ids', 'page'],
		riskLevel: 'read',
		description: 'List tasks, of one prospect or some people if you like.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/v3/tasks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a task, for a prospect or on its own. remind_before and notification_channels set its reminders.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/v3/tasks/{task}',
		riskLevel: 'read',
		description: 'Get one task.',
	},
	'tasks.update': {
		method: 'PUT',
		path: '/v3/tasks/{task}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a task. type, title, date, time, frequency and length are always needed. Send every value you want to keep, because Bonzo does not say what happens to those left out.',
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/v3/tasks/{task}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task.',
	},
	'tasks.count': {
		method: 'GET',
		path: '/v3/tasks/count',
		query: ['prospect_id', 'user_ids'],
		riskLevel: 'read',
		description: 'Count tasks, of one prospect or some people if you like.',
	},
	'tasks.addDisposition': {
		method: 'POST',
		path: '/v3/task/{task}/assign/{taskDisposition}',
		riskLevel: 'write',
		description: 'Give a task an outcome.',
	},
	'tasks.removeDisposition': {
		method: 'DELETE',
		path: '/v3/task/{task}/assign/{taskDisposition}',
		riskLevel: 'write',
		description:
			'Take an outcome off a task. tasks.addDisposition puts it back.',
	},
	'tasks.listDispositions': {
		method: 'GET',
		path: '/v3/task-dispositions',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the outcomes a task can be given.',
	},
	'taskTemplates.list': {
		method: 'GET',
		path: '/v3/task-templates',
		riskLevel: 'read',
		description: 'List task templates.',
	},
	'taskTemplates.create': {
		method: 'POST',
		path: '/v3/task-templates',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a task template.',
	},
	'taskTemplates.update': {
		method: 'PUT',
		path: '/v3/task-templates/{template}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a task template. Send every value you want to keep, because Bonzo does not say what happens to those left out.',
	},
	'taskTemplates.delete': {
		method: 'DELETE',
		path: '/v3/task-templates/{template}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task template.',
	},
	'companies.listNames': {
		method: 'GET',
		path: '/v3/superuser/teams/names',
		query: ['only_active'],
		riskLevel: 'read',
		description:
			'List the names of all companies. For superusers of an enterprise.',
	},
	'team.listMembers': {
		method: 'GET',
		path: '/v3/team/members',
		query: ['search', 'page'],
		riskLevel: 'read',
		description: 'List or search the people of the team.',
	},
	'team.createMember': {
		method: 'POST',
		path: '/v3/team/members',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a user in the team, who can then sign in. Bonzo emails them unless send_password_email is false. purchase_number also buys a phone number.',
	},
	'templates.listFolders': {
		method: 'GET',
		path: '/v3/template-event/folders',
		query: ['visibility'],
		riskLevel: 'read',
		description:
			'List the folders of templates. The reference gives numbers without names: read an existing record to see which one you need.',
	},
	'templates.createFolder': {
		method: 'POST',
		path: '/v3/template-event/folders',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a folder for templates.',
	},
	'templates.renameFolder': {
		method: 'PUT',
		path: '/v3/template-event/folders/{templateFolder}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rename a folder of templates. Send every value you want to keep, because Bonzo does not say what happens to those left out. user is one of them.',
	},
	'templates.deleteFolder': {
		method: 'DELETE',
		path: '/v3/template-event/folders/{templateFolder}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a folder of templates. Bonzo does not say what happens to the templates in it.',
	},
	'templates.list': {
		method: 'GET',
		path: '/v3/template-events',
		query: [
			'folder_id',
			'only_favorites',
			'template_type',
			'target_type',
			'name',
			'team_ids',
			'user_ids',
			'visibility',
		],
		riskLevel: 'read',
		description:
			'List message and task templates. For target_type and visibility the reference gives numbers without names: read an existing record to see which one you need.',
	},
	'templates.create': {
		method: 'POST',
		path: '/v3/template-events',
		body: 'json',
		fixed: { is_public: false },
		riskLevel: 'write',
		description:
			'Create a template that is not public. templates.update can share it. For target_type the reference gives numbers without names: read an existing record to see which one you need.',
	},
	'templates.update': {
		method: 'PUT',
		path: '/v3/template-events/{templateEvent}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a template. is_public shows it to others in Bonzo. Send every value you want to keep, because Bonzo does not say what happens to those left out. The reference gives numbers without names: read an existing record to see which one you need.',
	},
	'templates.delete': {
		method: 'DELETE',
		path: '/v3/template-events/{templateEvent}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a template. Bonzo does not say what happens to a campaign or pipeline stage that still uses it: check first.',
	},
	'templates.addSmsAttachment': {
		method: 'POST',
		path: '/v3/template-sms/{templateSms}/store-attachment',
		body: 'multipart',
		files: ['attachment'],
		riskLevel: 'destructive',
		description:
			'Add a file to a text template. Later texts made from it carry the file.',
	},
	'templates.removeSmsAttachment': {
		method: 'POST',
		path: '/v3/template-sms/{templateSms}/remove-attachment/{file}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a file from a text template.',
	},
	'templates.listVoicemails': {
		method: 'GET',
		path: '/v3/template-voicemail/templates',
		riskLevel: 'read',
		description: 'List the voicemail templates.',
	},
	'templates.copyVoicemail': {
		method: 'POST',
		path: '/v3/template-voicemail/{toVoicemail}/from-template/{fromVoicemail}',
		riskLevel: 'destructive',
		description:
			'Put the recording of one voicemail template in another. It takes the place of the recording there.',
	},
	'templates.removeVoicemailRecording': {
		method: 'POST',
		path: '/v3/template-voicemail/{templateVoicemail}/remove-attachment',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove the recording from a voicemail template.',
	},
	'pipelines.listStageEvents': {
		method: 'GET',
		path: '/v3/pipeline-stages/{pipelineStage}/events',
		riskLevel: 'read',
		description: 'List what a pipeline stage sends or does by itself.',
	},
	'pipelines.updateStageEvent': {
		method: 'PUT',
		path: '/v3/template-event/{templateEvent}/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change what a pipeline stage sends or does by itself. Prospects in the stage get the new version. Send every value you want to keep, because Bonzo does not say what happens to those left out. The reference gives numbers without names: read an existing record to see which one you need.',
	},
	'pipelines.deleteStageEvent': {
		method: 'DELETE',
		path: '/v3/template-event/{templateEvent}/delete',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an event from a pipeline stage. Prospects no longer get it.',
	},
	'pipelines.moveStageEvent': {
		method: 'POST',
		path: '/v3/template-event/{templateEvent}/set-order',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the place of an event in a pipeline stage, and so the order in which prospects get its messages.',
	},
	'account.get': {
		method: 'GET',
		path: '/v3/me',
		riskLevel: 'read',
		description: 'Get the person this token belongs to.',
	},
	'team.updateMember': {
		method: 'PUT',
		path: '/v3/team/members/{user}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a user of the team. role, permissions and password change what they can do and how they sign in. Send every value you want to keep, because Bonzo does not say what happens to those left out.',
	},
	'team.deleteMember': {
		method: 'DELETE',
		path: '/v3/team/members/{user}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a user of the team.',
	},
	'account.deleteAvatar': {
		method: 'DELETE',
		path: '/v3/settings/avatar',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete your profile picture.',
	},
	'verification.listSubmissions': {
		method: 'GET',
		path: '/v3/verification/brand/{business}',
		riskLevel: 'read',
		description:
			'List what was sent to the phone carriers to verify a company.',
	},
	'verification.submit': {
		method: 'POST',
		path: '/v3/verification/brand/{business}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send the details of a company to the phone carriers, so that its calls and texts are trusted.',
	},
	'verification.buyVetting': {
		method: 'POST',
		path: '/v3/verification/brand/{business}/vetting',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Buy an extra check of a company by the phone carriers. The account pays for it.',
	},
	'videos.update': {
		method: 'PUT',
		path: '/v3/videos/{video}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a video. is_public and the share fields decide who can watch it. Send every value you want to keep, because Bonzo does not say what happens to those left out.',
	},
	'videos.delete': {
		method: 'DELETE',
		path: '/v3/videos/{video}',
		query: ['archive'],
		riskLevel: 'destructive',
		description:
			'Delete a video for good, or put it in the archive with archive true.',
	},
	'videos.list': {
		method: 'GET',
		path: '/v3/videos/fetch',
		riskLevel: 'read',
		description: 'List videos.',
	},
	'videos.listFolders': {
		method: 'GET',
		path: '/v3/videos/folders',
		query: ['search'],
		riskLevel: 'read',
		description: 'List the folders of videos.',
	},
	'videos.createFolder': {
		method: 'POST',
		path: '/v3/videos/folders',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a folder for videos.',
	},
	'videos.renameFolder': {
		method: 'PUT',
		path: '/v3/videos/folders/{folder}',
		body: 'json',
		riskLevel: 'write',
		description: 'Rename a folder of videos.',
	},
	'videos.deleteFolder': {
		method: 'DELETE',
		path: '/v3/videos/folders/{folder}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a folder of videos. Bonzo does not say what happens to the videos in it.',
	},
	'leadWebhooks.list': {
		method: 'GET',
		path: '/v3/webhooks',
		riskLevel: 'read',
		description: 'List the webhooks that take in leads from other systems.',
	},
	'leadWebhooks.create': {
		method: 'POST',
		path: '/v3/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a webhook that takes in leads from another system and files them in a campaign (sequence_id) or pipeline stage. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
	'leadWebhooks.get': {
		method: 'GET',
		path: '/v3/webhooks/{webhook}',
		riskLevel: 'read',
		description: 'Get one webhook that takes in leads.',
	},
	'leadWebhooks.update': {
		method: 'PUT',
		path: '/v3/webhooks/{webhook}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a webhook that takes in leads. Send every value you want to keep, because Bonzo does not say what happens to those left out. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves. run_enrichment and run_scrubber have to be sent, so that an update never switches off the do-not-call check by itself.',
	},
	'leadWebhooks.delete': {
		method: 'DELETE',
		path: '/v3/webhooks/{webhook}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook that takes in leads. Leads sent to it no longer arrive.',
	},
	'leadWebhooks.getOrCreate': {
		method: 'POST',
		path: '/v3/webhooks/get-or-create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Get the webhook that takes in leads for an integration, or create it when there is none. The campaigns and pipeline stages of the account may text, email or call the prospect by themselves.',
	},
} as const satisfies Record<string, Route>;
