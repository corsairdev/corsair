import type { Route } from '../client';
export const routes = {
	'page.getInfo': {
		method: 'GET',
		path: '/fb/page/getInfo',
		status: [200],
		description:
			'Read the connected page and its plan. Limit of 100 requests per second.',
		riskLevel: 'read',
	},
	'page.createTag': {
		method: 'POST',
		path: '/fb/page/createTag',
		status: [200],
		description: 'Create a subscriber tag. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'page.getTags': {
		method: 'GET',
		path: '/fb/page/getTags',
		status: [200],
		description: 'List page tags. Limit of 100 requests per second.',
		riskLevel: 'read',
	},
	'page.removeTag': {
		method: 'POST',
		path: '/fb/page/removeTag',
		status: [200],
		description:
			'Permanently delete a tag from the page and all subscribers. Limit of 10 requests per second.',
		riskLevel: 'destructive',
	},
	'page.removeTagByName': {
		method: 'POST',
		path: '/fb/page/removeTagByName',
		status: [200],
		description:
			'Permanently delete a tag by name from the page and all subscribers. Limit of 10 requests per second.',
		riskLevel: 'destructive',
	},
	'page.createCustomField': {
		method: 'POST',
		path: '/fb/page/createCustomField',
		status: [200],
		description:
			'Create a custom subscriber field. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'page.getGrowthTools': {
		method: 'GET',
		path: '/fb/page/getGrowthTools',
		status: [200],
		description:
			'List growth tools for the page. Limit of 100 requests per second.',
		riskLevel: 'read',
	},
	'page.getFlows': {
		method: 'GET',
		path: '/fb/page/getFlows',
		status: [200],
		description:
			'List flows and their folders. Limit of 10 requests per second.',
		riskLevel: 'read',
	},
	'page.getCustomFields': {
		method: 'GET',
		path: '/fb/page/getCustomFields',
		status: [200],
		description:
			'List custom subscriber fields. Limit of 100 requests per second.',
		riskLevel: 'read',
	},
	'page.getOtnTopics': {
		method: 'GET',
		path: '/fb/page/getOtnTopics',
		status: [200],
		description:
			'List one-time notification topics. Limit of 100 requests per second.',
		riskLevel: 'read',
	},
	'page.getBotFields': {
		method: 'GET',
		path: '/fb/page/getBotFields',
		status: [200],
		description:
			'List bot fields and their current values. Limit of 100 requests per second.',
		riskLevel: 'read',
	},
	'page.createBotField': {
		method: 'POST',
		path: '/fb/page/createBotField',
		status: [200],
		description: 'Create a bot field. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'page.setBotField': {
		method: 'POST',
		path: '/fb/page/setBotField',
		status: [200],
		description: 'Set a bot field by ID. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'page.setBotFieldByName': {
		method: 'POST',
		path: '/fb/page/setBotFieldByName',
		status: [200],
		description: 'Set a bot field by name. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'page.setBotFields': {
		method: 'POST',
		path: '/fb/page/setBotFields',
		status: [200],
		description:
			'Update up to 20 bot fields by ID or name. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'sending.sendContent': {
		method: 'POST',
		path: '/fb/sending/sendContent',
		status: [200],
		description: 'Send message content to a subscriber.',
		riskLevel: 'destructive',
	},
	'sending.sendFlow': {
		method: 'POST',
		path: '/fb/sending/sendFlow',
		status: [200],
		description: 'Start a flow for a subscriber.',
		riskLevel: 'destructive',
	},
	'subscriber.getInfo': {
		method: 'GET',
		path: '/fb/subscriber/getInfo',
		status: [200],
		description: 'Get a subscriber by ID. Limit of 10 requests per second.',
		riskLevel: 'read',
	},
	'subscriber.findByName': {
		method: 'GET',
		path: '/fb/subscriber/findByName',
		status: [200],
		description: 'Find subscribers by name. Limit of 10 requests per second.',
		riskLevel: 'read',
	},
	'subscriber.findByCustomField': {
		method: 'GET',
		path: '/fb/subscriber/findByCustomField',
		status: [200],
		description:
			'Find subscribers by a custom field value. Limit of 10 requests per second.',
		riskLevel: 'read',
	},
	'subscriber.findBySystemField': {
		method: 'GET',
		path: '/fb/subscriber/findBySystemField',
		status: [200],
		description:
			'Find a subscriber using either an email address or a phone number. Limit of 50 requests per second.',
		riskLevel: 'read',
	},
	'subscriber.addTag': {
		method: 'POST',
		path: '/fb/subscriber/addTag',
		status: [200],
		description: 'Assign a tag by ID.',
		riskLevel: 'write',
	},
	'subscriber.addTagByName': {
		method: 'POST',
		path: '/fb/subscriber/addTagByName',
		status: [200],
		description: 'Assign a tag by name.',
		riskLevel: 'write',
	},
	'subscriber.removeTag': {
		method: 'POST',
		path: '/fb/subscriber/removeTag',
		status: [200],
		description: 'Remove a tag from a subscriber by ID.',
		riskLevel: 'destructive',
	},
	'subscriber.removeTagByName': {
		method: 'POST',
		path: '/fb/subscriber/removeTagByName',
		status: [200],
		description: 'Remove a tag from a subscriber by name.',
		riskLevel: 'destructive',
	},
	'subscriber.setCustomField': {
		method: 'POST',
		path: '/fb/subscriber/setCustomField',
		status: [200],
		description: 'Set one custom field by ID. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'subscriber.setCustomFields': {
		method: 'POST',
		path: '/fb/subscriber/setCustomFields',
		status: [200],
		description:
			'Update up to 20 custom fields for a subscriber by ID or name. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'subscriber.setCustomFieldByName': {
		method: 'POST',
		path: '/fb/subscriber/setCustomFieldByName',
		status: [200],
		description:
			'Set one custom field by name. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
	'subscriber.createSubscriber': {
		method: 'POST',
		path: '/fb/subscriber/createSubscriber',
		status: [200],
		description: 'Create a subscriber with channel consent details.',
		riskLevel: 'write',
	},
	'subscriber.updateSubscriber': {
		method: 'POST',
		path: '/fb/subscriber/updateSubscriber',
		status: [200],
		description:
			'Update a subscriber profile. Limit of 10 requests per second.',
		riskLevel: 'write',
	},
} as const satisfies Record<string, Route>;
