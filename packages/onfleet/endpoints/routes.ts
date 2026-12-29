import type { Route } from '../transport';

// https://docs.onfleet.com/reference/introduction
export const routes = {
	'auth.test': {
		method: 'GET',
		path: '/auth/test',
		riskLevel: 'read',
		description:
			'Check that the API key works. The reply names the organization.',
	},
	'organization.get': {
		method: 'GET',
		path: '/organization',
		riskLevel: 'read',
		description:
			'Get your organization with its time zone, country and connected organizations.',
	},
	'organization.getConnected': {
		method: 'GET',
		path: '/organizations/{id}',
		riskLevel: 'read',
		description:
			'Get a connected organization, one of the delegatees in organization.get.',
	},
	'admins.list': {
		method: 'GET',
		path: '/admins',
		riskLevel: 'read',
		description: 'List administrators with their role and teams.',
	},
	'admins.create': {
		method: 'POST',
		path: '/admins',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add an administrator to the dashboard. Onfleet emails them an invitation, and they can see and change deliveries.',
	},
	'admins.update': {
		method: 'PUT',
		path: '/admins/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the details or the rights of an administrator. super and standard cannot be swapped: remove the administrator and add them again.',
	},
	'admins.delete': {
		method: 'DELETE',
		path: '/admins/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an administrator, who loses access at once.',
	},
	'admins.searchMetadata': {
		method: 'POST',
		path: '/admins/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Find administrators by metadata. All entries you give must match.',
	},
	'recipients.create': {
		method: 'POST',
		path: '/recipients',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a recipient. The phone number identifies a person: for a number that is already stored, the new name and notes replace the old ones. Look with recipients.findByPhone first, and change a stored one with recipients.update.',
	},
	'recipients.get': {
		method: 'GET',
		path: '/recipients/{id}',
		riskLevel: 'read',
		description: 'Get one recipient.',
	},
	'recipients.allowMessages': {
		method: 'PUT',
		path: '/recipients/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send this person text messages about their deliveries again. Only for someone who agreed to that: the setting also holds that a person asked for no messages.',
	},
	'recipients.update': {
		method: 'PUT',
		path: '/recipients/{id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, notes or metadata of a recipient, or send them no more text messages. recipients.allowMessages turns those on again. A phone number cannot be changed: add a new recipient instead.',
	},
	'recipients.findByName': {
		method: 'GET',
		path: '/recipients/name/{name}',
		riskLevel: 'read',
		description: 'Find a recipient by exact name.',
	},
	'recipients.findByPhone': {
		method: 'GET',
		path: '/recipients/phone/{phone}',
		query: ['skipPhoneNumberValidation'],
		riskLevel: 'read',
		description: 'Find a recipient by phone number.',
	},
	'recipients.searchMetadata': {
		method: 'POST',
		path: '/recipients/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Find recipients by metadata. All entries you give must match.',
	},
	'hubs.list': {
		method: 'GET',
		path: '/hubs',
		riskLevel: 'read',
		description: 'List hubs, the places where routes start and end.',
	},
	'hubs.create': {
		method: 'POST',
		path: '/hubs',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a hub. With teams, the routes of those teams start and end there.',
	},
	'hubs.update': {
		method: 'PUT',
		path: '/hubs/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a hub. Routes of its teams start and end at the new address.',
	},
	'workers.list': {
		method: 'GET',
		path: '/workers',
		query: ['filter', 'teams', 'states', 'phones'],
		comma: ['filter', 'teams', 'states', 'phones'],
		riskLevel: 'read',
		description:
			'List drivers with their location, duty status, tasks and teams.',
	},
	'workers.create': {
		method: 'POST',
		path: '/workers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a driver. Onfleet texts them an invitation with a temporary password.',
	},
	'workers.get': {
		method: 'GET',
		path: '/workers/{id}',
		query: ['filter', 'analytics', 'from', 'to'],
		comma: ['filter'],
		riskLevel: 'read',
		description:
			'Get one driver, with working time and distances if you ask for analytics.',
	},
	'workers.update': {
		method: 'PUT',
		path: '/workers/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a driver. teams and vehicle replace what was there, and a driver sees the tasks of their teams.',
	},
	'workers.delete': {
		method: 'DELETE',
		path: '/workers/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a driver, who loses access to the app at once.',
	},
	'workers.findNearby': {
		method: 'GET',
		path: '/workers/location',
		query: ['longitude', 'latitude', 'radius'],
		riskLevel: 'read',
		description: 'Find drivers on duty near a place.',
	},
	'workers.getSchedule': {
		method: 'GET',
		path: '/workers/{id}/schedule',
		riskLevel: 'read',
		description: 'Get the shifts of a driver.',
	},
	'workers.setSchedule': {
		method: 'POST',
		path: '/workers/{id}/schedule',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the shifts of a driver. Days you give replace what was there, and days before this week are not saved.',
	},
	'workers.listTasks': {
		method: 'GET',
		path: '/workers/{id}/tasks',
		query: ['isPickupTask', 'from', 'to', 'lastId'],
		riskLevel: 'read',
		description: 'List the tasks a driver has now, up to 64 at a time.',
	},
	'workers.searchMetadata': {
		method: 'POST',
		path: '/workers/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Find drivers by metadata. All entries you give must match.',
	},
	'workers.getManifest': {
		method: 'GET',
		path: '/integrations/manifest/generate',
		query: ['hubId', 'workerId', 'lastId'],
		riskLevel: 'read',
		description:
			'Get the delivery manifest of a driver: vehicle, hub, departure time and up to 64 stops in order.',
	},
	'teams.list': {
		method: 'GET',
		path: '/teams',
		riskLevel: 'read',
		description: 'List teams with their drivers, managers and hub.',
	},
	'teams.create': {
		method: 'POST',
		path: '/teams',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a team. Its drivers and managers get access to its tasks.',
	},
	'teams.get': {
		method: 'GET',
		path: '/teams/{id}',
		riskLevel: 'read',
		description: 'Get one team.',
	},
	'teams.update': {
		method: 'PUT',
		path: '/teams/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a team. workers and managers replace the whole list.',
	},
	'teams.delete': {
		method: 'DELETE',
		path: '/teams/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a team.',
	},
	'teams.listTasks': {
		method: 'GET',
		path: '/teams/{id}/tasks',
		query: ['isPickupTask', 'from', 'to', 'lastId'],
		riskLevel: 'read',
		description:
			'List tasks of a team that no driver has yet, up to 64 at a time.',
	},
	'teams.estimate': {
		method: 'GET',
		path: '/teams/{id}/estimate',
		query: [
			'dropoffLocation',
			'pickupLocation',
			'pickupTime',
			'restrictedVehiclesTypes',
			'serviceTime',
		],
		comma: ['dropoffLocation', 'pickupLocation', 'restrictedVehiclesTypes'],
		riskLevel: 'read',
		description:
			'Estimate how long the nearest driver of a team needs for a pickup, a dropoff or both, for a task that does not exist yet.',
	},
	'teams.dispatch': {
		method: 'POST',
		path: '/teams/{id}/dispatch',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Assign the tasks of a team to its drivers on duty in the best order. It runs in the background; the event dispatch.completed or tasks.list shows the result.',
	},
	'teams.searchMetadata': {
		method: 'POST',
		path: '/teams/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Find teams by metadata. All entries you give must match.',
	},
	'destinations.create': {
		method: 'POST',
		path: '/destinations',
		body: 'json',
		riskLevel: 'write',
		description:
			'Store an address and get its coordinates. Read warnings in the reply: they say when only a part of the address was found.',
	},
	'destinations.get': {
		method: 'GET',
		path: '/destinations/{id}',
		riskLevel: 'read',
		description: 'Get one stored destination.',
	},
	'destinations.searchMetadata': {
		method: 'POST',
		path: '/destinations/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Find destinations by metadata. All entries you give must match.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/tasks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a pickup or dropoff. Without container and autoAssign it stays unassigned. A driver who gets it is told in the app, and the recipient gets the text messages the organization has set up. The name and notes of a recipient whose phone number is already stored are replaced.',
	},
	'tasks.deleteMany': {
		method: 'DELETE',
		path: '/tasks',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete several tasks. Active and completed ones stay: compare totalTasksRemoved with the number you sent.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/tasks/all',
		query: [
			'from',
			'to',
			'lastId',
			'state',
			'worker',
			'containers',
			'dependencies',
			'completeBeforeBefore',
			'completeAfterAfter',
			'assignmentHistory',
		],
		comma: ['state', 'containers', 'dependencies'],
		riskLevel: 'read',
		description:
			'List tasks from a time range, up to 64 at a time. The reply has lastId as long as there may be more.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/tasks/{id}',
		query: ['assignmentHistory'],
		riskLevel: 'read',
		description:
			'Get one task with its driver, arrival time, recipient and proof of delivery. A photo is at https://uploads.us.prod.onfleet.com/ID/800x.png and a signature at https://uploads.us.prod.onfleet.com/ID/282x.png, with photoUploadId or signatureUploadId as the ID.',
	},
	'tasks.update': {
		method: 'PUT',
		path: '/tasks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a task that is not completed. The driver sees the change, the recipient can get a text message, and container moves the task to another driver or team. barcodes and dependencies replace the whole list.',
	},
	'tasks.delete': {
		method: 'DELETE',
		path: '/tasks/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task that is not active or completed.',
	},
	'tasks.getByShortId': {
		method: 'GET',
		path: '/tasks/shortId/{shortId}',
		query: ['assignmentHistory'],
		riskLevel: 'read',
		description: 'Get one task by its short id.',
	},
	'tasks.clone': {
		method: 'POST',
		path: '/tasks/{id}/clone',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy a task, with other values where you give them. The recipient of the copy can get text messages too.',
	},
	'tasks.complete': {
		method: 'POST',
		path: '/tasks/{id}/complete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Complete an active task by force, as a success or a failure. The recipient can get a text message, and a completed task cannot be changed.',
	},
	'tasks.createBatch': {
		method: 'POST',
		path: '/tasks/batch-async',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create up to 500 tasks in the background. Drivers and recipients are told as with tasks.create. Follow the job with tasks.getBatch.',
	},
	'tasks.getBatch': {
		method: 'GET',
		path: '/tasks/batch/{jobId}',
		mixed: true,
		riskLevel: 'read',
		description:
			'Get the state of a batch, with the tasks that were made and the ones that failed.',
	},
	'tasks.autoAssign': {
		method: 'POST',
		path: '/tasks/autoAssign',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Assign tasks to drivers on duty, by distance or by load.',
	},
	'tasks.searchMetadata': {
		method: 'POST',
		path: '/tasks/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Find tasks by metadata. All entries you give must match.',
	},
	'tasks.searchCustomFields': {
		method: 'POST',
		path: '/tasks/customFields/search',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Find tasks by the values of custom fields.',
	},
	'containers.get': {
		method: 'GET',
		path: '/containers/{type}/{id}',
		riskLevel: 'read',
		description:
			'Get the ordered tasks of a driver, a team or the organization.',
	},
	'containers.insertTasks': {
		method: 'PUT',
		path: '/containers/{type}/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Assign tasks to a driver, a team or the organization, at a place in the list. The other tasks stay.',
	},
	'containers.replaceTasks': {
		method: 'PUT',
		path: '/containers/workers/{workerId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the full, ordered task list of a driver. Tasks you leave out become unassigned.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/webhooks',
		riskLevel: 'read',
		description:
			'List webhooks with their address, trigger and whether they are on.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/webhooks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send one kind of event to an address. The address must answer the check request of Onfleet right away.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/webhooks/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change the address, name or trigger of a webhook.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/webhooks/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook.',
	},
	'orders.create': {
		method: 'POST',
		path: '/taskOrders',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Order a delivery from a courier: a pickup and a dropoff. The courier sees it at once, and it can cost money.',
	},
	'orders.get': {
		method: 'GET',
		path: '/taskOrders/{shortId}',
		riskLevel: 'read',
		description: 'Get one order with both tasks, its price and its status.',
	},
	'orders.update': {
		method: 'PUT',
		path: '/taskOrders/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an order that has not started. Give both tasks, each with only the fields that change.',
	},
	'orders.cancel': {
		method: 'POST',
		path: '/taskOrders/cancel',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel orders that have not been completed.',
	},
	'orders.clone': {
		method: 'POST',
		path: '/taskOrders/{id}/clone',
		riskLevel: 'destructive',
		description:
			'Order the same delivery again. The copy has no times, price or service. Only the client can do this.',
	},
	'orders.reject': {
		method: 'POST',
		path: '/taskOrders/{shortId}/reject',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Refuse an order from a client. Only the courier can do this.',
	},
	'orders.setLineItems': {
		method: 'POST',
		path: '/taskOrders/{id}/lineItems',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add or change cost items of an order. Custom items you leave out are removed.',
	},
	'orders.quote': {
		method: 'POST',
		path: '/deliveryServices/quote',
		query: ['clientId'],
		body: 'json',
		riskLevel: 'read',
		description:
			'Get prices from the services of a courier for an order that is not made yet. Use the id of a quote as deliveryServiceId in orders.create.',
	},
	'routePlans.list': {
		method: 'GET',
		path: '/routePlans',
		query: [
			'workerId',
			'startTimeFrom',
			'startTimeTo',
			'createdTimeFrom',
			'createdTimeTo',
			'hasTasks',
			'limit',
		],
		riskLevel: 'read',
		description:
			'List route plans with their tasks, driver, times and delay. There are no pages: narrow the time range when you get 500.',
	},
	'routePlans.create': {
		method: 'POST',
		path: '/routePlans',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a route plan. With worker, the driver gets the route and its tasks.',
	},
	'routePlans.get': {
		method: 'GET',
		path: '/routePlans/{id}',
		riskLevel: 'read',
		description: 'Get one route plan.',
	},
	'routePlans.update': {
		method: 'PUT',
		path: '/routePlans/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change the driver, times or start and end of a route plan.',
	},
	'routePlans.delete': {
		method: 'DELETE',
		path: '/routePlans/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a route plan that has no tasks and has not started.',
	},
	'routePlans.setTasks': {
		method: 'PUT',
		path: '/routePlans/{id}/tasks',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the full, ordered task list of a route plan. Tasks you leave out are removed from it.',
	},
	'optimizations.schedule': {
		method: 'POST',
		path: '/optimizations/scheduled',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set up a route optimization. The reply has its id and warnings; without an id, fix the errors in issues first. Then call optimizations.start. Give serviceTime, maxViolationTime, maxTasksPerRoute, schedulingMethod and mode unless the organization has a default profile. Needs an Enterprise plan.',
	},
	'optimizations.start': {
		method: 'POST',
		path: '/optimizations/{id}/start',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Start the calculation. With autoApplyAssignment the drivers get their tasks when it ends.',
	},
	'optimizations.getStatus': {
		method: 'GET',
		path: '/optimizations/{id}/status',
		riskLevel: 'read',
		description: 'See how far the calculation is.',
	},
	'optimizations.abort': {
		method: 'POST',
		path: '/optimizations/{id}/abort',
		empty: true,
		riskLevel: 'destructive',
		description: 'Stop a calculation.',
	},
	'optimizations.apply': {
		method: 'POST',
		path: '/optimizations/{id}/apply',
		empty: true,
		riskLevel: 'destructive',
		description: 'Assign the tasks to the drivers as calculated.',
	},
	'taskTemplates.list': {
		method: 'GET',
		path: '/cfGroups/task',
		riskLevel: 'read',
		description:
			'List task templates, sets of custom fields for tasks. Needs an Enterprise plan.',
	},
	'taskTemplates.create': {
		method: 'POST',
		path: '/cfGroups/task',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a task template from custom fields. Use its id as customFieldGroup in tasks.create.',
	},
	'taskTemplates.update': {
		method: 'PUT',
		path: '/cfGroups/task/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a task template. fields replaces the whole list.',
	},
	'taskTemplates.delete': {
		method: 'DELETE',
		path: '/cfGroups/task/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task template.',
	},
	'taskTemplates.listFields': {
		method: 'POST',
		path: '/cfGroups/task/search/fields',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the custom fields a template can use, for pickups, dropoffs or both.',
	},
} as const satisfies Record<string, Route>;
