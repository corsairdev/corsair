import type { Route } from '../transport';

// https://open.manus.ai/docs/v2/introduction
export const routes = {
	'agents.get': {
		method: 'GET',
		path: '/v2/agent.detail',
		query: ['agent_id'],
		riskLevel: 'read',
		description: 'Get one agent with its nickname, description and main task.',
	},
	'agents.list': {
		method: 'GET',
		path: '/v2/agent.list',
		riskLevel: 'read',
		description:
			'List the custom agents of this account. The task_id of an agent is its lasting conversation.',
	},
	'agents.update': {
		method: 'POST',
		path: '/v2/agent.update',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the nickname or description of an agent.',
	},
	'artifacts.list': {
		method: 'GET',
		path: '/v2/artifact.list',
		query: [
			'limit',
			'cursor',
			'name',
			'type',
			'favorite',
			'oauth_client_id',
			'api_key_id',
		],
		riskLevel: 'read',
		description:
			'List what tasks have made, such as documents, slides, images and websites, newest first. Pass next_cursor back as cursor for the next page, with the same filters.',
	},
	'browsers.listOnline': {
		method: 'GET',
		path: '/v2/browser.onlineList',
		riskLevel: 'read',
		description:
			'List the browsers of this user that are online, for a task that asks to use one.',
	},
	'connectors.list': {
		method: 'GET',
		path: '/v2/connector.list',
		riskLevel: 'read',
		description:
			'List the connectors installed in this account. Their ids go in message.connectors of tasks.create.',
	},
	'devices.list': {
		method: 'GET',
		path: '/v2/device.list',
		query: ['limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List the cloud computers and desktops that tasks can run on. Pass next_cursor back as cursor for the next page.',
	},
	'files.delete': {
		method: 'POST',
		path: '/v2/file.delete',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete an uploaded file before its 48 hours are over.',
	},
	'files.get': {
		method: 'GET',
		path: '/v2/file.detail',
		query: ['file_id'],
		riskLevel: 'read',
		description:
			'Get an uploaded file with its status and a download link that works for 3 minutes.',
	},
	'files.upload': {
		method: 'POST',
		path: '/v2/file.upload',
		body: 'json',
		riskLevel: 'write',
		description:
			'Upload a file, from content or a public address, to attach to a task or project. Use the file id in tasks.create, tasks.sendMessage, projects.addFile or skills.upload. Manus removes it after 48 hours.',
	},
	'projects.addFile': {
		method: 'POST',
		path: '/v2/project.addFile',
		body: 'json',
		riskLevel: 'write',
		description:
			'Copy an uploaded file into a project, where every task of the project can read it. Upload it first with files.upload.',
	},
	'projects.create': {
		method: 'POST',
		path: '/v2/project.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a project. Its instruction applies to every task in it.',
	},
	'projects.removeFile': {
		method: 'POST',
		path: '/v2/project.deleteFile',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Delete a file from a project.',
	},
	'projects.get': {
		method: 'GET',
		path: '/v2/project.detail',
		query: ['project_id'],
		riskLevel: 'read',
		description:
			'Get one project with its instruction, default connectors and default skills.',
	},
	'projects.list': {
		method: 'GET',
		path: '/v2/project.list',
		riskLevel: 'read',
		description: 'List projects with their ids, names and creation times.',
	},
	'projects.listFiles': {
		method: 'GET',
		path: '/v2/project.listFiles',
		query: ['project_id', 'limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List the files of a project, newest first. Pass next_cursor back as cursor for the next page.',
	},
	'projects.update': {
		method: 'POST',
		path: '/v2/project.update',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name or instruction of a project. An empty instruction clears it.',
	},
	'projects.setDefaults': {
		method: 'POST',
		path: '/v2/project.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the default connectors or default skills of a project. Each list replaces the whole old list, and an empty one clears it.',
	},
	'skills.get': {
		method: 'GET',
		path: '/v2/skill.detail',
		query: ['skill_id'],
		riskLevel: 'read',
		description:
			'Get one skill with a link to download its package, which works for 24 hours.',
	},
	'skills.list': {
		method: 'GET',
		path: '/v2/skill.list',
		query: ['project_id', 'scope'],
		riskLevel: 'read',
		description:
			'List installed skills, or the skill library of the team with scope team. Their ids go in enable_skills or force_skills of a message.',
	},
	'skills.upload': {
		method: 'POST',
		path: '/v2/skill.upload',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a skill to this account, the team or a project from an uploaded zip package. With overwrite true it replaces the skill of the same name.',
	},
	'tasks.confirmAction': {
		method: 'POST',
		path: '/v2/task.confirmAction',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Approve or answer an action a task is waiting on, such as sending an email or publishing. The agent then carries it out. Take event_id from waiting_for_event_id in the newest status_update of tasks.listMessages, and check what it will do first. Answer plain questions with tasks.sendMessage.',
	},
	'tasks.create': {
		method: 'POST',
		path: '/v2/task.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Start a Manus task. The agent works on its own, spends credits, and may act through the connectors it was given. Answers at once with the task_id; follow it with tasks.get and read the result with tasks.listMessages. Set interactive_mode to true to let it ask questions.',
	},
	'tasks.delete': {
		method: 'POST',
		path: '/v2/task.delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a task for good. Stop it first if it is running.',
	},
	'tasks.get': {
		method: 'GET',
		path: '/v2/task.detail',
		query: ['task_id'],
		riskLevel: 'read',
		description:
			'Get one task with its status and credits used. running: still working. waiting: needs an answer or an approval. stopped: read the result with tasks.listMessages.',
	},
	'tasks.list': {
		method: 'GET',
		path: '/v2/task.list',
		query: [
			'limit',
			'cursor',
			'order',
			'scope',
			'agent_id',
			'project_id',
			'oauth_client_id',
			'api_key_id',
			'include_deleted',
			'is_archived',
			'sort',
			'owner_ids',
			'owned_only',
			'participant_id',
			'keyword',
			'status',
			'is_favorite',
			'is_shared',
		],
		riskLevel: 'read',
		description:
			'List tasks, newest first. Only tasks this account created are listed, unless sort is last_activity, which also shows shared ones and opens the filters by owner, status and keyword. Pass next_cursor back as cursor for the next page.',
	},
	'tasks.listMessages': {
		method: 'GET',
		path: '/v2/task.listMessages',
		query: [
			'task_id',
			'limit',
			'cursor',
			'start_event_id',
			'order',
			'verbose',
			'slides_format',
			'markdown_format',
			'include_cover',
		],
		riskLevel: 'read',
		description:
			'Read what was said and made in a task: messages, attachments, status changes, questions and structured results. Set order to desc for the newest first. Pass next_cursor back as cursor for the next page.',
	},
	'tasks.sendMessage': {
		method: 'POST',
		path: '/v2/task.sendMessage',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send a follow-up or an answer to a task. It starts the agent again and spends credits. By default it interrupts what the agent is doing; set delivery_mode to steer or queue to avoid that.',
	},
	'tasks.stop': {
		method: 'POST',
		path: '/v2/task.stop',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Stop a running task. tasks.sendMessage can start it again.',
	},
	'tasks.update': {
		method: 'POST',
		path: '/v2/task.update',
		body: 'json',
		riskLevel: 'write',
		description:
			'Rename a task, archive it, or show or hide it in the task list.',
	},
	'tasks.setVisibility': {
		method: 'POST',
		path: '/v2/task.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set who can see a task: only its creator, the team, or anyone with the link.',
	},
	'usage.getCredits': {
		method: 'GET',
		path: '/v2/usage.availableCredits',
		riskLevel: 'read',
		description: 'Get the credits left, by kind, and when they are refreshed.',
	},
	'usage.list': {
		method: 'GET',
		path: '/v2/usage.list',
		query: ['limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List credit changes for each task, newest first. Pass next_cursor back as cursor for the next page.',
	},
	'usage.listTeamMembers': {
		method: 'GET',
		path: '/v2/usage.teamLog',
		query: ['limit', 'cursor', 'start_date', 'end_date', 'sort_by', 'is_asc'],
		riskLevel: 'read',
		description:
			'List tasks and credits used by each team member in a period. Members see only themselves. Pass next_cursor back as cursor for the next page.',
	},
	'usage.listTeamDays': {
		method: 'GET',
		path: '/v2/usage.teamStatistic',
		query: ['start_date', 'end_date'],
		riskLevel: 'read',
		description: 'List the credits a team used on each day of a period.',
	},
	'account.getUser': {
		method: 'GET',
		path: '/v2/user.me',
		riskLevel: 'read',
		description:
			'Get the Manus user this connection belongs to. A standard Open App gets only the user id.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/v2/webhook.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send task events to an HTTPS address. Manus sends it a test request first, which must get status 200.',
	},
	'webhooks.delete': {
		method: 'POST',
		path: '/v2/webhook.delete',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Stop sending task events to an address.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/v2/webhook.list',
		riskLevel: 'read',
		description: 'List the webhooks of this account.',
	},
	'webhooks.getPublicKey': {
		method: 'GET',
		path: '/v2/webhook.publicKey',
		riskLevel: 'read',
		description:
			'Get the public key that checks the signature of webhook deliveries.',
	},
	'websites.listCheckpoints': {
		method: 'GET',
		path: '/v2/website.listCheckpoints',
		query: ['task_id', 'website_id'],
		riskLevel: 'read',
		description:
			'List the saved versions of a website, newest first, and which one is live.',
	},
	'websites.publish': {
		method: 'POST',
		path: '/v2/website.publish',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Put the newest version of a website online. It is open to everyone unless you set visibility. Follow it with websites.getStatus until publish_status is published or failed.',
	},
	'websites.getStatus': {
		method: 'GET',
		path: '/v2/website.status',
		query: ['task_id', 'website_id'],
		riskLevel: 'read',
		description:
			'Get a website Manus built: whether it is live, its addresses, who can see it and a screenshot.',
	},
	'websites.update': {
		method: 'POST',
		path: '/v2/website.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the title of a website, who can see it, or whether new versions go online by themselves.',
	},
} as const satisfies Record<string, Route>;
