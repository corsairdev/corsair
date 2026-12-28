import type { Route } from '../transport';

// https://www.npmjs.com/package/@pushpress/pushpress
export const routes = {
	'company.get': {
		method: 'GET',
		path: '/company',
		riskLevel: 'read',
		description:
			'Get the gym the API key belongs to: name, address, time zone, phone, email and website.',
	},
	'customers.list': {
		method: 'GET',
		path: '/customers',
		query: ['page', 'limit', 'role', 'email'],
		riskLevel: 'read',
		description:
			'List the people of the gym: members, leads and staff, with contact details, birthday, emergency contact and role. Find one by email with the email filter.',
	},
	'customers.create': {
		method: 'POST',
		path: '/customers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a lead. PushPress can only add leads this way, not members. Its automatic emails go out: to the admins of the gym, to the lead, and to the person given in assignedToStaffId. If the gym uses PushPress Grow, this can also start automatic emails and texts to this address and phone number. Look with customers.list and the email first: the PushPress app refuses an address that someone has already, and it is not known what the API does.',
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{customerId}',
		riskLevel: 'read',
		description:
			'Get one person with contact details, birthday, emergency contact and role.',
	},
	'customers.listAttributions': {
		method: 'GET',
		path: '/attributions/attributions',
		query: ['customer', 'attributionEvent'],
		riskLevel: 'read',
		description:
			'List where people came from when they signed up: the page before and the campaign values of the link.',
	},
	'customers.addAttribution': {
		method: 'POST',
		path: '/attributions/attributions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Save where a person came from when they signed up. It is added next to earlier records, and the API can neither change nor delete it.',
	},
	'classes.list': {
		method: 'GET',
		path: '/classes',
		query: ['page', 'limit', 'startsAfter', 'order', 'access'],
		riskLevel: 'read',
		description:
			'List scheduled classes with coach, start and end. Times are in seconds since 1970. Give startsAfter for the coming ones.',
	},
	'classes.get': {
		method: 'GET',
		path: '/classes/{classId}',
		query: ['expand'],
		riskLevel: 'read',
		description:
			'Get one scheduled class. With expand it also shows where it is and who is booked.',
	},
	'classes.listTypes': {
		method: 'GET',
		path: '/classes/types',
		riskLevel: 'read',
		description:
			'List the kinds of classes the gym has, with the ones no longer in use.',
	},
	'classes.getType': {
		method: 'GET',
		path: '/classes/types/{typeId}',
		riskLevel: 'read',
		description: 'Get one kind of class with its color and description.',
	},
	'events.list': {
		method: 'GET',
		path: '/events',
		query: ['page', 'limit', 'startsAfter', 'order', 'access'],
		riskLevel: 'read',
		description:
			'List events such as workshops and tests, with coach, start, end and whether people need an invitation. Times are in seconds since 1970.',
	},
	'events.get': {
		method: 'GET',
		path: '/events/{eventId}',
		query: ['expand'],
		riskLevel: 'read',
		description:
			'Get one event. With expand it also shows where it is and who is booked.',
	},
	'invitations.list': {
		method: 'GET',
		path: '/invitations',
		query: ['page', 'limit', 'eventId'],
		riskLevel: 'read',
		description: 'List who is invited to an event.',
	},
	'invitations.create': {
		method: 'POST',
		path: '/invitations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Invite people to an event. They can then see and book an event that is by invitation only. It is not known whether PushPress sends them a message about it.',
	},
	'invitations.get': {
		method: 'GET',
		path: '/invitations/{invitationId}',
		riskLevel: 'read',
		description: 'Get one invitation: the event and the person.',
	},
	'invitations.delete': {
		method: 'DELETE',
		path: '/invitations/{invitationId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take back an invitation to an event. A booking the person has already made may stay: look with reservations.list.',
	},
	'appointments.get': {
		method: 'GET',
		path: '/appts/{appointmentId}',
		riskLevel: 'read',
		description:
			'Get one appointment: its kind, start, the person and the staff member.',
	},
	'checkins.count': {
		method: 'GET',
		path: '/checkins/count',
		query: [
			'include',
			'type',
			'customer',
			'after',
			'before',
			'includeHistoricalCheckins',
		],
		riskLevel: 'read',
		description: 'Count check-ins in a period, of everyone or of one person.',
	},
	'checkins.listClasses': {
		method: 'GET',
		path: '/checkins/class',
		query: ['page', 'limit', 'customer', 'after', 'before', 'result'],
		riskLevel: 'read',
		description:
			'List check-ins to classes. Only the ones that worked come, unless you ask for result failure.',
	},
	'checkins.getClass': {
		method: 'GET',
		path: '/checkins/class/{checkinId}',
		riskLevel: 'read',
		description:
			'Get one check-in to a class, with the reason when it was refused.',
	},
	'checkins.listEvents': {
		method: 'GET',
		path: '/checkins/event',
		query: ['page', 'limit', 'customer', 'after', 'before', 'result'],
		riskLevel: 'read',
		description:
			'List check-ins to events. Only the ones that worked come, unless you ask for result failure.',
	},
	'checkins.getEvent': {
		method: 'GET',
		path: '/checkins/event/{checkinId}',
		riskLevel: 'read',
		description: 'Get one check-in to an event.',
	},
	'checkins.listAppointments': {
		method: 'GET',
		path: '/checkins/appointment',
		query: ['next', 'customer', 'after', 'before'],
		riskLevel: 'read',
		description:
			'List check-ins to appointments. Give next from the reply back for more.',
	},
	'checkins.getAppointment': {
		method: 'GET',
		path: '/checkins/appointment/{checkinId}',
		riskLevel: 'read',
		description: 'Get one check-in to an appointment.',
	},
	'checkins.listOpen': {
		method: 'GET',
		path: '/checkins/open',
		query: ['page', 'limit', 'customer', 'after', 'before', 'result'],
		riskLevel: 'read',
		description:
			'List visits during open hours, outside classes. Only the ones that worked come, unless you ask for result failure.',
	},
	'checkins.getOpen': {
		method: 'GET',
		path: '/checkins/open/{checkinId}',
		riskLevel: 'read',
		description: 'Get one visit during open hours.',
	},
	'enrollments.list': {
		method: 'GET',
		path: '/enrollments',
		query: ['page', 'limit', 'customerId', 'status'],
		riskLevel: 'read',
		description:
			'List who is on which plan, with state, billing dates and how many check-ins are used. A check-in limit of -1 means no limit.',
	},
	'enrollments.get': {
		method: 'GET',
		path: '/enrollments/{enrollmentId}',
		riskLevel: 'read',
		description:
			'Get one enrollment: the person, the plan, its state, billing dates and used check-ins.',
	},
	'plans.get': {
		method: 'GET',
		path: '/plans/{planId}',
		riskLevel: 'read',
		description:
			'Get one plan: its name, how it renews and what it lets a member do. The API has no list of plans; enrollments name their plan.',
	},
	'reservations.list': {
		method: 'GET',
		path: '/reservations',
		query: ['page', 'limit', 'calendarItemId'],
		riskLevel: 'read',
		description:
			'List who is booked in a class or an event, with waitlisted and canceled places.',
	},
	'reservations.get': {
		method: 'GET',
		path: '/reservations/{reservationId}',
		riskLevel: 'read',
		description:
			'Get one reservation with its state and, once the person came, the check-in.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks',
		riskLevel: 'read',
		description:
			'List the webhooks of the gym with their events and whether they are on. The path of each address and the signing secrets are hidden.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send events about the gym and its members to an address, starting now. The reply holds the signing secret that the receiver needs. This is the only time the plugin shows it.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/webhooks/{webhookId}',
		riskLevel: 'read',
		description:
			'Get one webhook with its events and whether it is on. The path of its address and its signing secret are hidden.',
	},
	'webhooks.update': {
		method: 'PATCH',
		path: '/webhooks/{webhookId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the events of a webhook, and its address if you give one. The list of events replaces the old one as a whole.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{webhookId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook for good. Its receiver gets no more events. webhooks.deactivate only pauses it.',
	},
	'webhooks.activate': {
		method: 'PATCH',
		path: '/webhooks/{webhookId}/activate',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Turn a webhook on again. Events about the gym and its members go to its address from then on.',
	},
	'webhooks.deactivate': {
		method: 'PATCH',
		path: '/webhooks/{webhookId}/deactivate',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Turn a webhook off without deleting it. Its receiver gets no events until webhooks.activate.',
	},
	'webhooks.rotateSecret': {
		method: 'POST',
		path: '/webhooks/{webhookId}/rotate-signing-secret',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replace the signing secret of a webhook and get the new one. A receiver that still checks with the old one refuses the events, so give it the new one right away.',
	},
} as const satisfies Record<string, Route>;
