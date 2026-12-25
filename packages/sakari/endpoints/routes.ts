import type { Route } from '../transport';

// https://developer.sakari.io
export const routes = {
	'accounts.list': {
		method: 'GET',
		path: '/v1/accounts',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the Sakari accounts this sign-in can use, with their ids. API credentials of an account are left out.',
	},
	'accounts.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}',
		riskLevel: 'read',
		description:
			'Get an account with its plan, balance, defaults, options and billing details. API credentials are left out.',
	},
	'accounts.getBalance': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/balance',
		riskLevel: 'read',
		description:
			'See the balance of the account and how many message segments it covers.',
	},
	'accounts.getPlan': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/plan',
		riskLevel: 'read',
		description:
			'Get the plan of the account with its price, credit and commitment.',
	},
	'accounts.changePlan': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/plan',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Move the account to another plan. This changes what it is charged. Check accounts.listPlans and ask before you do it.',
	},
	'accounts.listPlans': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/plans',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the plans the account can choose, with prices and the smallest and largest commitment.',
	},
	'accounts.createCheckout': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/checkout',
		query: ['success_url', 'cancel_url'],
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a payment page that moves a trial account to a paid plan. The reply has its address; the account is charged when someone pays there.',
	},
	'accounts.requestEnterprisePlan': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/plan/enterprise',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send Sakari a request for a larger commitment than the plans allow. Their sales team gets it.',
	},
	'accounts.setAutoTopup': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/autotopup',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn on automatic top-ups: whenever the balance falls below a level, Sakari charges the account for an amount. The operation fails when Sakari answers with other values.',
	},
	'accounts.disableAutoTopup': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/autotopup',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Turn off automatic top-ups. Nothing is added to the balance any more, so messages can stop when it is used up.',
	},
	'accounts.updateBilling': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/billing',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, email, address or tax number on the invoices of the account. Give every value, as Sakari does not say whether left-out ones stay.',
	},
	'attributes.listAll': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/attributes',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the custom attributes of contacts, deals and tickets.',
	},
	'attributes.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/attributes/{attributeType}',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the custom attributes of one type.',
	},
	'attributes.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/attributes/{attributeType}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Create a custom attribute.',
	},
	'attributes.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/attributes/{attributeType}/{attributeId}',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'Get one custom attribute.',
	},
	'attributes.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/attributes/{attributeType}/{attributeId}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Change a custom attribute. Give all three values, as Sakari does not say whether left-out ones stay. Messages that use the old name may no longer show the value.',
	},
	'attributes.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/attributes/{attributeType}/{attributeId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom attribute.',
	},
	'autoresponders.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/autoresponders',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the automatic replies of the account.',
	},
	'autoresponders.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/autoresponders',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create an automatic reply. From then on Sakari texts it to everyone whose message matches, which uses the balance.',
	},
	'autoresponders.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/autoresponders/{autoresponderId}',
		riskLevel: 'read',
		description: 'Get one automatic reply.',
	},
	'autoresponders.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/autoresponders/{autoresponderId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an automatic reply. People get the new text from then on. Give every value you want to keep, as Sakari does not say whether left-out ones stay.',
	},
	'autoresponders.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/autoresponders/{autoresponderId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an automatic reply, so matching messages get no answer from it any more.',
	},
	'phoneNumbers.listAvailable': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/availablephonenumbers',
		query: [
			'country',
			'type',
			'postalCode',
			'features',
			'contains',
			'areaCode',
		],
		riskLevel: 'read',
		description:
			'Search phone numbers that can be bought, with their price. Buying one is done in Sakari.',
	},
	'calls.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/calls',
		query: [
			'conversationId',
			'phonenumberId',
			'contactId',
			'userId',
			'groupId',
			'direction',
			'status',
			'from',
			'to',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'List phone calls, with who called, the status and how long they took.',
	},
	'calls.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/calls/{callId}',
		riskLevel: 'read',
		description: 'Get one phone call.',
	},
	'calls.getRecording': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/calls/recording/{recordingId}',
		reply: 'file',
		accept: 'audio/wav',
		riskLevel: 'read',
		description: 'Download the sound of a recorded call.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/contacts',
		query: [
			'firstName',
			'lastName',
			'mobile',
			'email',
			'tags',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'List contacts, or find them by a part of a name, number or email.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/contacts',
		query: ['mergeStrategy'],
		body: 'json',
		riskLevel: 'write',
		description:
			"Add a contact. When the mobile number already belongs to a contact, that contact is changed instead. The account's automations may message the contact.",
	},
	'contacts.createInLists': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/contacts',
		query: ['mergeStrategy'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Add a contact and put them on lists, which campaigns and drip campaigns text. A list can also send its own opt-in or confirmation message at once. Only for people who agreed to be texted. When the mobile number already belongs to a contact, that contact is changed instead. The account's automations may message the contact.",
	},
	'contacts.import': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/contacts',
		query: ['mergeStrategy'],
		body: 'raw',
		whole: true,
		mixed: true,
		riskLevel: 'destructive',
		description:
			"Add many contacts from a CSV file. Contacts whose mobile number is already there are changed. The reply counts what was added and changed, and lists the rows that failed. Only for people who agreed to be texted. The account's automations may message the contact.",
	},
	'contacts.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/contacts/{contactId}',
		riskLevel: 'read',
		description:
			'Get one contact. blocked has the date from which they are not texted, and optIn the date they agreed.',
	},
	'contacts.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/contacts/{contactId}',
		body: 'json',
		riskLevel: 'write',
		description:
			"Change the name, email or custom attributes of a contact. Sakari does not say that fields left out stay, so the contact is read right before and what you leave out is sent along, its number too. Another change of the same contact at that moment is undone by this: make them one after the other. Afterwards it is read again, and an error says so if the number, lists, consent or blocking are no longer the same. The account's automations may message the contact.",
	},
	'contacts.setMobileNumber': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/contacts/{contactId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Give a contact another mobile number. Messages go to the new number from then on, so the consent of the person has to cover it. The contact is read first and the name, email and attributes are sent along. Another change of the same contact at that moment is undone by this: make them one after the other. Afterwards it is read again, and an error says so if the lists, consent or blocking are no longer the same. The account's automations may message the contact.",
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/contacts/{contactId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact.',
	},
	'conversations.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/conversations',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List conversations with their contact and last message.',
	},
	'conversations.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/conversations/{conversationId}',
		riskLevel: 'read',
		description:
			'Get one conversation. messages.list with its id has the messages.',
	},
	'conversations.close': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/conversations/{conversationId}/close',
		riskLevel: 'write',
		description: 'Close a conversation.',
	},
	'messages.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/messages',
		query: ['contactId', 'conversationId', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List messages, sent and received, of the account, a contact or a conversation.',
	},
	'messages.send': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/messages',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Text people right away, by mobile number or in conversations that are already there. This uses the balance and cannot be taken back. Only for people who agreed to be texted. invalid in the reply lists who did not get it.',
	},
	'messages.sendToTags': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/messages',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Text every contact with the given tags right away. This uses the balance and cannot be taken back. Only for people who agreed to be texted. Sakari does not say whether one tag is enough or all are needed, so give one tag at a time when that matters.',
	},
	'messages.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/messages/{messageId}',
		riskLevel: 'read',
		description: 'Get one message with its status, price and any error.',
	},
	'campaigns.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/campaigns',
		query: ['name', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List campaigns, or find them by name.',
	},
	'campaigns.createManual': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/campaigns',
		body: 'json',
		riskLevel: 'write',
		description:
			'Save a campaign of the manual type, which someone starts in Sakari. This operation does not start it.',
	},
	'campaigns.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
		riskLevel: 'read',
		description: 'Get one campaign with its audience, text and last run.',
	},
	'campaigns.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name and text of a campaign of the manual type. The campaign is read first and its other settings are sent along. Another change of the same campaign at that moment is undone by this: make them one after the other. Afterwards it is read again, and an error says so if its audience or schedule is no longer the same. Other types, and audiences made of a list or conditions, are refused: change those in Sakari.',
	},
	'campaigns.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a campaign.',
	},
	'campaigns.createAndSend': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/quickcampaigns',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a campaign and text everyone on a list, right away or at the time in sendAt. This uses the balance and cannot be taken back. Only for people who agreed to be texted.',
	},
	'templates.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/templates',
		query: ['name', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List message templates, or find them by name.',
	},
	'templates.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/templates',
		body: 'json',
		riskLevel: 'write',
		description: 'Save a message template.',
	},
	'templates.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/templates/{templateId}',
		riskLevel: 'read',
		description: 'Get one message template.',
	},
	'templates.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/templates/{templateId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a message template. Give every value you want to keep, also media, as Sakari does not say whether left-out ones stay.',
	},
	'templates.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/templates/{templateId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a message template.',
	},
	'dripCampaigns.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/dripcampaigns',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List drip campaigns, which text contacts a series of messages.',
	},
	'dripCampaigns.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/dripcampaigns',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a drip campaign that is switched off. dripCampaigns.activate starts it.',
	},
	'dripCampaigns.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}',
		riskLevel: 'read',
		description:
			'Get one drip campaign with its trigger, messages and numbers.',
	},
	'dripCampaigns.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the trigger and messages of a drip campaign. Read it with dripCampaigns.get first and give back its name, description, trigger and messages with your changes, with the id of each message that stays. An active one texts people with the new messages, which uses the balance.',
	},
	'dripCampaigns.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a drip campaign.',
	},
	'dripCampaigns.activate': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}/activate',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Switch a drip campaign on. From then on it texts everyone who meets its trigger, which uses the balance. Check it with dripCampaigns.get first.',
	},
	'dripCampaigns.deactivate': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}/deactivate',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Switch a drip campaign off. Contacts in the middle of it may not get the remaining messages.',
	},
	'dripCampaigns.duplicate': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}/duplicate',
		riskLevel: 'destructive',
		description:
			'Copy a drip campaign. Sakari does not say whether the copy of an active one is active too, so look at active in the reply.',
	},
	'dripCampaigns.migrateToWorkflow': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}/migrate',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Turn a drip campaign into a workflow. There is no operation that turns it back.',
	},
	'dripCampaigns.listExecutions': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/dripcampaigns/{dripCampaignId}/executions',
		query: ['versionId'],
		riskLevel: 'read',
		description:
			'See which contacts went into a drip campaign and how far they are.',
	},
	'forms.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/forms',
		query: ['q', 'orderBy', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the forms that collect contacts on a website.',
	},
	'forms.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/forms',
		query: ['template'],
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a form, empty or from a template. Its design is made in Sakari, and forms.activate puts it live.',
	},
	'forms.listTemplates': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/forms/templates',
		query: ['q', 'orderBy', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the templates a new form can start from.',
	},
	'forms.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/forms/{formId}',
		riskLevel: 'read',
		description: 'Get one form with how often it was seen and sent.',
	},
	'forms.rename': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/forms/{formId}',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the name of a form.',
	},
	'forms.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/forms/{formId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a form.',
	},
	'forms.activate': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/forms/{formId}/activate',
		riskLevel: 'destructive',
		description: 'Put a form live, so visitors can see and send it.',
	},
	'forms.deactivate': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/forms/{formId}/deactivate',
		riskLevel: 'destructive',
		description: 'Take a live form offline.',
	},
	'forms.getAnalytics': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/forms/{formId}/analytics',
		query: ['start', 'end'],
		riskLevel: 'read',
		description: 'See how often a form was seen and sent, by day.',
	},
	'forms.listConversions': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/forms/{formId}/conversions',
		query: ['start', 'end', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'List what visitors sent with a form, with their contact details.',
	},
	'links.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/links',
		query: ['q', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List short links with their clicks.',
	},
	'links.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/links/{linkId}',
		riskLevel: 'read',
		description: 'Get one short link with its clicks.',
	},
	'links.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/links/{linkId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a short link. It may stop working in messages that were already sent.',
	},
	'links.listSources': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/links/{linkId}/sources',
		query: ['sources', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'See which campaigns or other sources the clicks of a link came from.',
	},
	'links.getSource': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/links/{linkId}/sources/{sourceId}',
		riskLevel: 'read',
		description: 'Get the clicks of a link from one source.',
	},
	'links.getSourceStats': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/links/{linkId}/sources/{sourceId}/stats',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'Get the clicks of a link from one source over time.',
	},
	'meetings.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/meetings',
		query: [
			'attendee',
			'mhost',
			'name',
			'date',
			'duration',
			'status',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description: 'List booked meetings.',
	},
	'meetings.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/meetings/{meetingId}',
		riskLevel: 'read',
		description: 'Get one meeting with its hosts, attendees and video link.',
	},
	'meetings.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/meetings/{meetingId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, time or notes of a meeting. The rest is read first and sent along unchanged, as Sakari asks for the whole meeting. Another change of the same meeting at that moment is undone by this: make them one after the other. The attendees may be told.',
	},
	'meetings.cancel': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/meetings/{meetingId}/cancel',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a meeting. The attendees may be told.',
	},
	'meetingEvents.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/meetingevents',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the event types people can book, each with its own booking page.',
	},
	'meetingEvents.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/meetingevents',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create an event type that is switched off. meetingEvents.enable opens it for bookings.',
	},
	'meetingEvents.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/meetingevents/{meetingEventId}',
		riskLevel: 'read',
		description: 'Get one event type with its hours, hosts and settings.',
	},
	'meetingEvents.update': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/meetingevents/{meetingEventId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an event type. People see the new settings on an open booking page. The rest is read first and sent along unchanged, as Sakari asks for the whole event type. Another change of the same event type at that moment is undone by this: make them one after the other.',
	},
	'meetingEvents.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/meetingevents/{meetingEventId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an event type and its booking page.',
	},
	'meetingEvents.enable': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/meetingevents/{meetingEventId}/enable',
		riskLevel: 'destructive',
		description: 'Open an event type, so people can book it.',
	},
	'meetingEvents.disable': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/meetingevents/{meetingEventId}/disable',
		riskLevel: 'destructive',
		description: 'Close an event type, so nobody can book it any more.',
	},
	'meetingEvents.duplicate': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/meetingevents/{meetingEventId}/duplicate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy an event type under another address. Sakari does not say whether the copy of an open one is open too, so look at enabled in the reply.',
	},
	'workflows.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows',
		query: ['type', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List workflows.',
	},
	'workflows.create': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/workflows',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a workflow, from its steps or from a template. workflows.publish puts it to work.',
	},
	'workflows.get': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}',
		riskLevel: 'read',
		description: 'Get one workflow with its versions.',
	},
	'workflows.rename': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name of a workflow. Sakari describes the whole workflow as the body of this call and does not say whether steps that are left out stay, so the versions with their steps could be lost. Copy it with workflows.duplicate first and check it with workflows.listVersions afterwards.',
	},
	'workflows.delete': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a workflow with all its versions.',
	},
	'workflows.duplicate': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/clone',
		body: 'json',
		riskLevel: 'write',
		description: 'Copy a workflow. workflows.publish puts the copy to work.',
	},
	'workflows.publish': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/publish',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Put a workflow to work. From then on it runs for every contact who meets its trigger and may text them, which uses the balance. Check it with workflows.getVersion first.',
	},
	'workflows.deactivate': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/deactivate',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stop a workflow. Contacts in the middle of it may not get the remaining messages.',
	},
	'workflows.listVersions': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions',
		riskLevel: 'read',
		description: 'List the versions of a workflow, by id.',
	},
	'workflows.getVersion': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions/{versionId}',
		riskLevel: 'read',
		description: 'Get one version of a workflow with its steps.',
	},
	'workflows.updateVersion': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions/{versionId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace all steps of a version. A version that is at work may text people by the new steps. Read it with workflows.getVersion and give back all nodes, edges and properties of its definition with your changes.',
	},
	'workflows.deleteVersion': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions/{versionId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a version of a workflow.',
	},
	'workflows.listProperties': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions/{versionId}/properties',
		riskLevel: 'read',
		description: 'List the values a version of a workflow keeps.',
	},
	'workflows.createProperty': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions/{versionId}/properties',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a value that a version of a workflow keeps.',
	},
	'workflows.getMetrics': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/versions/{versionId}/metrics',
		query: ['start', 'end'],
		riskLevel: 'read',
		description: 'See how many contacts took each path of a version.',
	},
	'workflows.addNode': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/nodes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a step to a workflow. Sakari does not say which version it goes to, so a workflow at work may change.',
	},
	'workflows.updateNode': {
		method: 'PUT',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/nodes/{nodeId}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change the settings of a step. Sakari does not say which version is changed, so a workflow at work may change.',
	},
	'workflows.removeNode': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/nodes/{nodeId}',
		query: ['behavior', 'path'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a step of a workflow. Sakari does not say which version is changed, so a workflow at work may change.',
	},
	'workflows.removeEdge': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/edges/{edgeId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a connection between two steps of a workflow. Sakari does not say which version is changed, so a workflow at work may change.',
	},
	'workflows.listExecutions': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/executions',
		query: ['contactId', 'status', 'start', 'end', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the runs of a workflow, for one contact or all.',
	},
	'workflows.getExecution': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/workflows/{workflowId}/executions/{executionId}',
		riskLevel: 'read',
		description: 'Get one run of a workflow with every step it took.',
	},
	'workflowTemplates.list': {
		method: 'GET',
		path: '/v1/workflowtemplates',
		query: ['type', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'List the ready-made workflows a new one can start from.',
	},
	'workflowTemplates.get': {
		method: 'GET',
		path: '/v1/workflowtemplates/{workflowTemplateId}',
		riskLevel: 'read',
		description: 'Get one ready-made workflow.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/v1/accounts/{accountId}/webhooks',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description:
			'List the addresses Sakari sends events to. Only the server of each address is shown, as the rest can hold a token.',
	},
	'webhooks.subscribe': {
		method: 'POST',
		path: '/v1/accounts/{accountId}/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Have Sakari send events to an address of yours. They hold phone numbers and message texts, so use only a server you trust. Sakari does not sign them.',
	},
	'webhooks.unsubscribe': {
		method: 'DELETE',
		path: '/v1/accounts/{accountId}/webhooks/{url}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stop sending events to an address. Give the id of the webhook or its whole address.',
	},
	'files.share': {
		method: 'POST',
		path: '/v1/tools/sharefile',
		body: 'multipart',
		files: ['media'],
		riskLevel: 'destructive',
		description:
			'Upload a file and get a short public link to it, for a message or an MMS. Anyone with the link can open the file until it expires.',
	},
	'prices.get': {
		method: 'GET',
		path: '/v1/prices',
		query: ['plan', 'country', 'frequency', 'commitment', 'credit'],
		riskLevel: 'read',
		description:
			'See what a message segment costs, by plan, country and commitment.',
	},
} as const satisfies Record<string, Route>;
