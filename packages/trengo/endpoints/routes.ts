import type { Route } from '../transport';

// https://developers.trengo.com/reference/list-all-tickets
export const routes = {
	'reports.listAgents': {
		method: 'GET',
		path: '/reporting/agent_performance',
		query: [
			'page',
			'start_date',
			'end_date',
			'team_ids[]',
			'channel_ids[]',
			'label_ids[]',
			'user_ids[]',
		],
		riskLevel: 'read',
		description:
			'List the performance of each person: replies, assigned and closed tickets, and response times. Trengo does not name the unit of the times in its reports. Its webhooks give the first response time in seconds.',
	},
	'tickets.assign': {
		method: 'POST',
		path: '/tickets/{ticket_id}/assign',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Assign a ticket to a person or a team. Journeys and rules of the account may message the customer.',
	},
	'journeys.abortRun': {
		method: 'POST',
		path: '/capture/{journey_id}/runs/{journey_run_id}/abort',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Stop a run. It cannot go on afterwards.',
	},
	'tickets.close': {
		method: 'POST',
		path: '/tickets/{ticket_id}/close',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Close a ticket. This plugin has no operation to open it again. Journeys and rules of the account may message the customer.',
	},
	'boards.createCard': {
		method: 'POST',
		path: '/boards/{boardId}/cards',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a card to a board.',
	},
	'profiles.create': {
		method: 'POST',
		path: '/profiles',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a profile, which joins the contacts of one person or company.',
	},
	'tickets.list': {
		method: 'GET',
		path: '/tickets',
		query: [
			'page',
			'status',
			'contact_id',
			'users[]',
			'channels[]',
			'labels[]',
			'last_message_type',
			'sort',
			'updated_at_gt',
		],
		riskLevel: 'read',
		description:
			'List the tickets this key can see, newest activity first. Filter by status, contact, person, channel or label.',
	},
	'tickets.create': {
		method: 'POST',
		path: '/tickets',
		body: 'json',
		riskLevel: 'write',
		description:
			'Open a ticket for a contact in a channel. Write to the customer with messages.send. Journeys and rules of the account may message the customer.',
	},
	'whatsapp.listTemplates': {
		method: 'GET',
		path: '/wa_templates',
		query: [
			'channel_id',
			'status',
			'search',
			'language',
			'label_id',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'List WhatsApp templates with their status and parts. Only ACCEPTED ones can be sent.',
	},
	'whatsapp.createTemplate': {
		method: 'POST',
		path: '/wa_templates',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Create a WhatsApp template and submit it to Meta for review.',
	},
	'contacts.create': {
		method: 'POST',
		path: '/channels/{channel_id}/contacts',
		body: 'json',
		repeat: ['channel_id'],
		riskLevel: 'write',
		description:
			'Add a contact to a channel. If the email or phone number is there already, Trengo adds nobody and returns the contact that has it. It does not say whether the name you send changes that contact. Journeys and rules of the account may message the customer.',
	},
	'contacts.get': {
		method: 'GET',
		path: '/contacts/{id}',
		query: ['include'],
		riskLevel: 'read',
		description: 'Get one contact.',
	},
	'contacts.update': {
		method: 'PUT',
		path: '/contacts/{id}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change the name or the groups of a contact. The groups you send take the place of those there. Trengo does not say what happens to a value you leave out, and contacts.get does not show the groups. So to change only the name, ask which groups the contact is in and send them too.',
	},
	'contacts.delete': {
		method: 'DELETE',
		path: '/contacts/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact.',
	},
	'messages.getEmail': {
		method: 'GET',
		path: '/tickets/{ticket_id}/full_email_messages/{message_id}',
		riskLevel: 'read',
		description: 'Get the full email behind a message, with its original HTML.',
	},
	'tickets.get': {
		method: 'GET',
		path: '/tickets/{ticket_id}',
		riskLevel: 'read',
		description: 'Get one ticket with its custom field values.',
	},
	'journeys.run': {
		method: 'POST',
		path: '/capture/{journey_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Start a journey for a contact. The journey can send messages. An unknown phone number or email becomes a new contact, and attributes change a contact that exists.',
	},
	'contacts.list': {
		method: 'GET',
		path: '/contacts',
		query: ['page', 'term'],
		riskLevel: 'read',
		description:
			'List contacts, or search them by email, phone number or name.',
	},
	'messages.list': {
		method: 'GET',
		path: '/tickets/{ticket_id}/messages',
		query: ['page'],
		riskLevel: 'read',
		description: 'List the messages and notes of a ticket.',
	},
	'messages.send': {
		method: 'POST',
		path: '/tickets/{ticket_id}/messages',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send a message to the customer of a ticket, through the channel of the ticket.',
	},
	'messages.addNote': {
		method: 'POST',
		path: '/tickets/{ticket_id}/messages',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an internal note to a ticket. The customer does not get it.',
	},
	'channels.listVoice': {
		method: 'GET',
		path: '/channels',
		riskLevel: 'read',
		description: 'List the voice channels. Their passwords are left out.',
	},
	'reports.getHistogram': {
		method: 'GET',
		path: '/reporting/histograms',
		query: [
			'metric',
			'interval',
			'start_date',
			'end_date',
			'team_ids[]',
			'channel_ids[]',
			'label_ids[]',
			'direction',
		],
		riskLevel: 'read',
		description:
			'Get one ticket metric over time, by hour, day, week, month or year.',
	},
	'reports.getMetrics': {
		method: 'GET',
		path: '/reporting/metrics',
		query: [
			'metric[]',
			'start_date',
			'end_date',
			'team_ids[]',
			'channel_ids[]',
			'label_ids[]',
			'direction',
		],
		riskLevel: 'read',
		description:
			'Get totals for a period, such as new tickets and first response time. Trengo does not name the unit of the times in its reports. Its webhooks give the first response time in seconds.',
	},
	'whatsapp.sendTemplate': {
		method: 'POST',
		path: '/wa_sessions',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Send an approved WhatsApp template to a phone number or to the customer of a ticket. WhatsApp charges for some templates. Give recipient_phone_number or ticket_id, not both.',
	},
	'reports.listTickets': {
		method: 'GET',
		path: '/reporting/details/ticket',
		query: [
			'page',
			'sort_by',
			'sort_order',
			'team_ids[]',
			'channel_ids[]',
			'label_ids[]',
			'direction',
			'statuses[]',
			'created_start_date',
			'created_end_date',
			'closed_start_date',
			'closed_end_date',
			'assigned_start_date',
			'assigned_end_date',
			'start_after_ticket_id',
		],
		riskLevel: 'read',
		description:
			'List tickets with their resolution and response times. Trengo does not name the unit of the times in its reports. Its webhooks give the first response time in seconds.',
	},
	'boards.updateCard': {
		method: 'PUT',
		path: '/boards/{boardId}/cards/{cardId}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Rename a card or move it to another stage. What you leave out stays.',
	},
	'boards.setCardPeople': {
		method: 'PUT',
		path: '/boards/{boardId}/cards/{cardId}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Set the owners or the contacts of a card. The list you send takes the place of the one there. What you leave out stays.',
	},
	'boards.deleteCard': {
		method: 'DELETE',
		path: '/boards/{boardId}/cards/{cardId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a card from a board.',
	},
	'journeys.setRunVariables': {
		method: 'POST',
		path: '/capture/{journey_id}/runs/{journey_run_id}/update_variables',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change variables of a run that is under way. Later messages of the run can use them.',
	},
	'files.upload': {
		method: 'POST',
		path: '/upload',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Upload an image (JPEG or PNG, 5 MB), video (MP4, 16 MB) or document (PDF or DOCX, 5 MB) for a WhatsApp template. The reply has the ID and the web address of the file.',
	},
	'users.list': {
		method: 'GET',
		path: '/reporting/users',
		query: ['is_online', 'take', 'random', 'page'],
		riskLevel: 'read',
		description: 'List the people of the account and who is online.',
	},
} as const satisfies Record<string, Route>;
