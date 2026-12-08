// Generated with endpoints/operation-types.ts from the Aircall API reference:
// one entry per operation in aircall-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { aircallSchemaEntry } from './openapi-schema';
import { createAircallOperation as op } from './operations';

export const aircallEndpointsNested = {
	calls: {
		archive: op('calls.archive'),
		comment: op('calls.comment'),
		dial: op('calls.dial'),
		dialInWorkspace: op('calls.dialInWorkspace'),
		get: op('calls.get'),
		getActionItems: op('calls.getActionItems'),
		getCustomSummaryResult: op('calls.getCustomSummaryResult'),
		getEvaluations: op('calls.getEvaluations'),
		getPlaybookResult: op('calls.getPlaybookResult'),
		getPredictedCsat: op('calls.getPredictedCsat'),
		getRealtimeTranscription: op('calls.getRealtimeTranscription'),
		getSentiments: op('calls.getSentiments'),
		getSummary: op('calls.getSummary'),
		getTopics: op('calls.getTopics'),
		getTranscription: op('calls.getTranscription'),
		list: op('calls.list'),
		pauseRecording: op('calls.pauseRecording'),
		resumeRecording: op('calls.resumeRecording'),
		search: op('calls.search'),
		sendInsightCards: op('calls.sendInsightCards'),
		tag: op('calls.tag'),
		transfer: op('calls.transfer'),
		unarchive: op('calls.unarchive'),
	},
	company: {
		get: op('company.get'),
	},
	configuration: {
		create: op('configuration.create'),
		deleteMany: op('configuration.deleteMany'),
		list: op('configuration.list'),
	},
	connection: {
		ping: op('connection.ping'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		search: op('contacts.search'),
		update: op('contacts.update'),
	},
	conversations: {
		assign: op('conversations.assign'),
		close: op('conversations.close'),
		get: op('conversations.get'),
		list: op('conversations.list'),
		markRead: op('conversations.markRead'),
		markUnread: op('conversations.markUnread'),
		reopen: op('conversations.reopen'),
	},
	emailDetails: {
		create: op('emailDetails.create'),
		delete: op('emailDetails.delete'),
		update: op('emailDetails.update'),
	},
	engagements: {
		list: op('engagements.list'),
	},
	messages: {
		send: op('messages.send'),
		sendGroup: op('messages.sendGroup'),
		sendGroupInWorkspace: op('messages.sendGroupInWorkspace'),
		sendInWorkspace: op('messages.sendInWorkspace'),
		sendWhatsApp: op('messages.sendWhatsApp'),
		sendWhatsAppInWorkspace: op('messages.sendWhatsAppInWorkspace'),
	},
	numbers: {
		get: op('numbers.get'),
		getRegistrationStatus: op('numbers.getRegistrationStatus'),
		getWhatsappStatus: op('numbers.getWhatsappStatus'),
		list: op('numbers.list'),
		update: op('numbers.update'),
	},
	phoneDetails: {
		create: op('phoneDetails.create'),
		delete: op('phoneDetails.delete'),
		update: op('phoneDetails.update'),
	},
	recording: {
		deleteMany: op('recording.deleteMany'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	teams: {
		addUser: op('teams.addUser'),
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		removeUser: op('teams.removeUser'),
	},
	templates: {
		list: op('templates.list'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		getAvailability: op('users.getAvailability'),
		list: op('users.list'),
		listAvailability: op('users.listAvailability'),
		listNumbers: op('users.listNumbers'),
		update: op('users.update'),
	},
	voicemail: {
		deleteMany: op('voicemail.deleteMany'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const aircallEndpointSchemas = {
	'calls.archive': aircallSchemaEntry('calls.archive'),
	'calls.comment': aircallSchemaEntry('calls.comment'),
	'calls.dial': aircallSchemaEntry('calls.dial'),
	'calls.dialInWorkspace': aircallSchemaEntry('calls.dialInWorkspace'),
	'calls.get': aircallSchemaEntry('calls.get'),
	'calls.getActionItems': aircallSchemaEntry('calls.getActionItems'),
	'calls.getCustomSummaryResult': aircallSchemaEntry(
		'calls.getCustomSummaryResult',
	),
	'calls.getEvaluations': aircallSchemaEntry('calls.getEvaluations'),
	'calls.getPlaybookResult': aircallSchemaEntry('calls.getPlaybookResult'),
	'calls.getPredictedCsat': aircallSchemaEntry('calls.getPredictedCsat'),
	'calls.getRealtimeTranscription': aircallSchemaEntry(
		'calls.getRealtimeTranscription',
	),
	'calls.getSentiments': aircallSchemaEntry('calls.getSentiments'),
	'calls.getSummary': aircallSchemaEntry('calls.getSummary'),
	'calls.getTopics': aircallSchemaEntry('calls.getTopics'),
	'calls.getTranscription': aircallSchemaEntry('calls.getTranscription'),
	'calls.list': aircallSchemaEntry('calls.list'),
	'calls.pauseRecording': aircallSchemaEntry('calls.pauseRecording'),
	'calls.resumeRecording': aircallSchemaEntry('calls.resumeRecording'),
	'calls.search': aircallSchemaEntry('calls.search'),
	'calls.sendInsightCards': aircallSchemaEntry('calls.sendInsightCards'),
	'calls.tag': aircallSchemaEntry('calls.tag'),
	'calls.transfer': aircallSchemaEntry('calls.transfer'),
	'calls.unarchive': aircallSchemaEntry('calls.unarchive'),
	'company.get': aircallSchemaEntry('company.get'),
	'configuration.create': aircallSchemaEntry('configuration.create'),
	'configuration.deleteMany': aircallSchemaEntry('configuration.deleteMany'),
	'configuration.list': aircallSchemaEntry('configuration.list'),
	'connection.ping': aircallSchemaEntry('connection.ping'),
	'contacts.create': aircallSchemaEntry('contacts.create'),
	'contacts.delete': aircallSchemaEntry('contacts.delete'),
	'contacts.get': aircallSchemaEntry('contacts.get'),
	'contacts.list': aircallSchemaEntry('contacts.list'),
	'contacts.search': aircallSchemaEntry('contacts.search'),
	'contacts.update': aircallSchemaEntry('contacts.update'),
	'conversations.assign': aircallSchemaEntry('conversations.assign'),
	'conversations.close': aircallSchemaEntry('conversations.close'),
	'conversations.get': aircallSchemaEntry('conversations.get'),
	'conversations.list': aircallSchemaEntry('conversations.list'),
	'conversations.markRead': aircallSchemaEntry('conversations.markRead'),
	'conversations.markUnread': aircallSchemaEntry('conversations.markUnread'),
	'conversations.reopen': aircallSchemaEntry('conversations.reopen'),
	'emailDetails.create': aircallSchemaEntry('emailDetails.create'),
	'emailDetails.delete': aircallSchemaEntry('emailDetails.delete'),
	'emailDetails.update': aircallSchemaEntry('emailDetails.update'),
	'engagements.list': aircallSchemaEntry('engagements.list'),
	'messages.send': aircallSchemaEntry('messages.send'),
	'messages.sendGroup': aircallSchemaEntry('messages.sendGroup'),
	'messages.sendGroupInWorkspace': aircallSchemaEntry(
		'messages.sendGroupInWorkspace',
	),
	'messages.sendInWorkspace': aircallSchemaEntry('messages.sendInWorkspace'),
	'messages.sendWhatsApp': aircallSchemaEntry('messages.sendWhatsApp'),
	'messages.sendWhatsAppInWorkspace': aircallSchemaEntry(
		'messages.sendWhatsAppInWorkspace',
	),
	'numbers.get': aircallSchemaEntry('numbers.get'),
	'numbers.getRegistrationStatus': aircallSchemaEntry(
		'numbers.getRegistrationStatus',
	),
	'numbers.getWhatsappStatus': aircallSchemaEntry('numbers.getWhatsappStatus'),
	'numbers.list': aircallSchemaEntry('numbers.list'),
	'numbers.update': aircallSchemaEntry('numbers.update'),
	'phoneDetails.create': aircallSchemaEntry('phoneDetails.create'),
	'phoneDetails.delete': aircallSchemaEntry('phoneDetails.delete'),
	'phoneDetails.update': aircallSchemaEntry('phoneDetails.update'),
	'recording.deleteMany': aircallSchemaEntry('recording.deleteMany'),
	'tags.create': aircallSchemaEntry('tags.create'),
	'tags.delete': aircallSchemaEntry('tags.delete'),
	'tags.get': aircallSchemaEntry('tags.get'),
	'tags.list': aircallSchemaEntry('tags.list'),
	'tags.update': aircallSchemaEntry('tags.update'),
	'teams.addUser': aircallSchemaEntry('teams.addUser'),
	'teams.create': aircallSchemaEntry('teams.create'),
	'teams.delete': aircallSchemaEntry('teams.delete'),
	'teams.get': aircallSchemaEntry('teams.get'),
	'teams.list': aircallSchemaEntry('teams.list'),
	'teams.removeUser': aircallSchemaEntry('teams.removeUser'),
	'templates.list': aircallSchemaEntry('templates.list'),
	'users.create': aircallSchemaEntry('users.create'),
	'users.delete': aircallSchemaEntry('users.delete'),
	'users.get': aircallSchemaEntry('users.get'),
	'users.getAvailability': aircallSchemaEntry('users.getAvailability'),
	'users.list': aircallSchemaEntry('users.list'),
	'users.listAvailability': aircallSchemaEntry('users.listAvailability'),
	'users.listNumbers': aircallSchemaEntry('users.listNumbers'),
	'users.update': aircallSchemaEntry('users.update'),
	'voicemail.deleteMany': aircallSchemaEntry('voicemail.deleteMany'),
	'webhooks.create': aircallSchemaEntry('webhooks.create'),
	'webhooks.delete': aircallSchemaEntry('webhooks.delete'),
	'webhooks.get': aircallSchemaEntry('webhooks.get'),
	'webhooks.list': aircallSchemaEntry('webhooks.list'),
	'webhooks.update': aircallSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof aircallEndpointsNested>;

export const aircallEndpointMeta = {
	'calls.archive': {
		riskLevel: 'write',
		description: 'Sets the archived attribute of a Call to false .',
	},
	'calls.comment': {
		riskLevel: 'destructive',
		description:
			'Comments (also called Notes) can be added to Calls and a Call can have a maximum of five of them. After five comments added, those requests will fail with a 400 HTTP code. A comment posted via the Public API does not have an owner.',
	},
	'calls.dial': {
		riskLevel: 'destructive',
		description:
			'Outbound calls can be automatically started for a User from their Aircall Workspace. It is often used to build a Click-to-call feature!',
	},
	'calls.dialInWorkspace': {
		riskLevel: 'destructive',
		description:
			"Sending a request to this endpoint will fill the User's Aircall Workspace with the to params. They will then be able to start the call within Aircall Workspace and will be free to choose from which Number they want to start the call from. It is often used to build a Click-to-dial feature!",
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			'Use this endpoint to asynchronously retrieve a Call data like duration, direction, status, timestamps, comments or tags…',
	},
	'calls.getActionItems': {
		riskLevel: 'read',
		description: 'Use this endpoint to get action items from a call.',
	},
	'calls.getCustomSummaryResult': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the custom summary result for a specific call.',
	},
	'calls.getEvaluations': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve the evaluations for a specific call.',
	},
	'calls.getPlaybookResult': {
		riskLevel: 'read',
		description:
			"Use this endpoint to get playbook result from a call. You'll need to subscribe to AI Assist Pro to generate and to call this endpoint.",
	},
	'calls.getPredictedCsat': {
		riskLevel: 'read',
		description: 'Use this endpoint to retrieve Predicted CSAT scores.',
	},
	'calls.getRealtimeTranscription': {
		riskLevel: 'read',
		description:
			'realtime_transcription endpoint will be deprecated soon. Please migrate to transcription endpoint.',
	},
	'calls.getSentiments': {
		riskLevel: 'read',
		description: 'Use this endpoint to retrieve sentiments.',
	},
	'calls.getSummary': {
		riskLevel: 'read',
		description: 'Use this endpoint to retrieve summary from a call.',
	},
	'calls.getTopics': {
		riskLevel: 'read',
		description: 'Use this endpoint to retrieve topics from a call.',
	},
	'calls.getTranscription': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve a transcription after a call is ended.',
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Fetch all Calls associated to a company and their information.',
	},
	'calls.pauseRecording': {
		riskLevel: 'write',
		description:
			'When live recording is active on a Call , it can be automatically paused via the Public API.',
	},
	'calls.resumeRecording': {
		riskLevel: 'write',
		description:
			'When live recording is active on a Call and has been paused, it can be automatically resumed via the Public API.',
	},
	'calls.search': {
		riskLevel: 'read',
		description:
			'Search for specific Calls depending on several Query Params like user_id , phone_number or tags . Given a call transferred between A and B phone numbers, the call will not appear when filtering by A but it will for B .',
	},
	'calls.sendInsightCards': {
		riskLevel: 'destructive',
		description:
			'Insight Cards display custom data to Agents in their Aircall Workspace during ongoing Calls.',
	},
	'calls.tag': {
		riskLevel: 'write',
		description:
			'Tags are created in the Dashboard by Admins and calls can be tagged by Agents from Aircall Workspace .',
	},
	'calls.transfer': {
		riskLevel: 'destructive',
		description:
			'Calls can be transferred to another User , Team or phone number.',
	},
	'calls.unarchive': {
		riskLevel: 'write',
		description: 'Sets the archived attribute of a Call to false .',
	},
	'company.get': {
		riskLevel: 'read',
		description: 'Company information can be retrieved with this GET request.',
	},
	'configuration.create': {
		riskLevel: 'destructive',
		description:
			'Create or update the number configuration to allow a number to use the Send Message Skipping Aircall Inbox or Send WhatsApp Message Skipping Aircall Inbox endpoints.',
	},
	'configuration.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete configuration associated to a number Numbers for Aircall Messaging public api.',
	},
	'configuration.list': {
		riskLevel: 'destructive',
		description:
			'Fetch settings associated to a number Numbers and their information for Aircall Messaging public api.',
	},
	'connection.ping': {
		riskLevel: 'read',
		description: 'Verify the Aircall API credential',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Contacts created via Aircall Public API will be automatically shared across the company.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact from the Company.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Fetch all the shared Contacts associated to a company with their phone numbers and emails information.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			"Search within a company's shared Contacts with extra query parameters.",
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Update a shared Contact. Response will be the updated Contact.',
	},
	'conversations.assign': {
		riskLevel: 'write',
		description:
			'Assigns a Conversation to a User , or reassigns it to another User.',
	},
	'conversations.close': {
		riskLevel: 'write',
		description:
			'Closes an opened Conversation . This is the same action as when an agent closes a Conversation in Aircall Workspace.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Fetch the data of a single Conversation with its id : status, Number, assignee and dates.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Fetch all Conversations of a company, with the most recent ones first.',
	},
	'conversations.markRead': {
		riskLevel: 'write',
		description:
			'Marks a Conversation as read for every User of your Company who has it unread.',
	},
	'conversations.markUnread': {
		riskLevel: 'write',
		description:
			'Marks a Conversation as unread for every User assigned to its Number .',
	},
	'conversations.reopen': {
		riskLevel: 'write',
		description: 'Reopens a closed Conversation .',
	},
	'emailDetails.create': {
		riskLevel: 'write',
		description:
			'Emails can be added one by one to a Contact (with a limit of 20, beyond 20 emails, a 400 error will be returned).',
	},
	'emailDetails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Email addresses can be removed from a Contact by using the following endpoint.',
	},
	'emailDetails.update': {
		riskLevel: 'write',
		description:
			'The value field must be sent each time an email address is updated.',
	},
	'engagements.list': {
		riskLevel: 'read',
		description:
			'Fetch the history of a Conversation : its calls, messages, WhatsApp messages, assignments, unassignments, closes and reopens. The most recent Engagements come first.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Send a text message or a multimedia message from a public api configured number.',
	},
	'messages.sendGroup': {
		riskLevel: 'destructive',
		description:
			'Send a group message with text or multimedia from a public api configured number.',
	},
	'messages.sendGroupInWorkspace': {
		riskLevel: 'destructive',
		description:
			'Send a group text message from an Aircall SMS-capable number that will be stored and added in the group conversation. If no group conversation with the recipients already exists, it will be created.',
	},
	'messages.sendInWorkspace': {
		riskLevel: 'destructive',
		description:
			'Send a text message from an Aircall SMS-capable number that will be stored and added in the agents’ conversation. If no conversation with the recipient already exists, it will be created.',
	},
	'messages.sendWhatsApp': {
		riskLevel: 'destructive',
		description:
			'Send a WhatsApp message (text, media, or template) from a WhatsApp-capable number directly to a recipient, without storing the message in the Aircall agent inbox.',
	},
	'messages.sendWhatsAppInWorkspace': {
		riskLevel: 'destructive',
		description:
			"Send a WhatsApp message from an Aircall WhatsApp-capable number that will be stored and visible in the agents' conversation inbox. If no conversation with the recipient already exists, it will be created.",
	},
	'numbers.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Number .',
	},
	'numbers.getRegistrationStatus': {
		riskLevel: 'read',
		description: 'Fetch compliance status for:',
	},
	'numbers.getWhatsappStatus': {
		riskLevel: 'read',
		description:
			'Retrieve the current WhatsApp registration and health status of a WhatsApp-capable number. Use this endpoint to check whether a number is online, its messaging limit tier, and whether it can currently send messages.',
	},
	'numbers.list': {
		riskLevel: 'read',
		description:
			'Fetch all Numbers associated to a company and their information.',
	},
	'numbers.update': {
		riskLevel: 'write',
		description:
			'Updates a specific Number . Response will be the updated Number .',
	},
	'phoneDetails.create': {
		riskLevel: 'write',
		description:
			'Phone numbers can be added one by one to a Contact (with a limit of 20, beyond 20 numbers, a 400 error will be returned).',
	},
	'phoneDetails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Phone numbers can be removed from a Contact by using the following endpoint.',
	},
	'phoneDetails.update': {
		riskLevel: 'write',
		description: "Phone number's value will be normalized before being stored.",
	},
	'recording.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the recording of a specific Call . It takes between 10 and 15 minutes to delete a call recording from our servers.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Aircall will perform validation before inserting new Tag (like presence of a name ).',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Tag will be removed from Calls .',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Tag.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Fetch all Tags associated to a company and their information.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Some fields can be updated via the Public API.',
	},
	'teams.addUser': {
		riskLevel: 'write',
		description: 'Users can be added one by one to a Team .',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'A name must be provided when creating a Team .',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'When deleting Teams , they will be removed from the Numbers call distribution.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific Team .',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Fetch all Teams associated to a company and their information.',
	},
	'teams.removeUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Users can be deleted one by one from a Team .',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of WhatsApp templates associated with a WhatsApp-capable number. The number must be registered for WhatsApp to use this endpoint.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			"Users can be created one at a time. After creation, a unique user ID will be included in the response's payload. An invitation email will be sent to the User V2 , they will have to confirm their account before being able to use Aircall.",
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"When deleting a User , all data associated to them will also be destroyed and won't be recoverable.",
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific User V2 .',
	},
	'users.getAvailability': {
		riskLevel: 'read',
		description:
			"Retrieve the detailed availability of a specific User, displayed in the Dashboard's Activity Feed.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Fetch all Users V2 associated to a Company and their information.',
	},
	'users.listAvailability': {
		riskLevel: 'read',
		description:
			"List the detailed availability of all Users, displayed in the Dashboard's Activity Feed.",
	},
	'users.listNumbers': {
		riskLevel: 'read',
		description: 'Fetch all Numbers associated to a specific User V2 .',
	},
	'users.update': {
		riskLevel: 'write',
		description:
			"Some fields can be updated via the Public API. For instance, a User V2's availability status could be automatically updated based on information from their calendar or a workforce management tool.",
	},
	'voicemail.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the voicemail of a specific Call . It can take up to 1 minute to delete a call voicemail from our servers.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Webhook creation can be done either from the Aircall Dashboard or via the Public API. Webhook have a list of events attached to it, linked to Calls , Users , Contacts and/or Numbers .',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Webhook objects can be deleted either from the Aircall Dashboard or via the Public API. Aircall will stop sending events and configuration of the Webhook will be lost.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description: 'Retrieve details of a specific Webhook.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			'Fetch all Webhooks associated to a company and their information.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Webhook objects can be updated either from the Aircall Dashboard or via the Public API.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof aircallEndpointsNested>;
