import { list as agentsList, prompt as agentsPrompt } from './agents';
import {
	archive as projectsArchive,
	create as projectsCreate,
	get as projectsGet,
	list as projectsList,
	restore as projectsRestore,
} from './projects';
import {
	complete as tasksComplete,
	create as tasksCreate,
	list as tasksList,
	uncomplete as tasksUncomplete,
	update as tasksUpdate,
} from './tasks';
import {
	deleteWebhook,
	create as webhooksCreate,
	list as webhooksList,
} from './webhooks';
import { list as workspacesList } from './workspaces';

export const Workspaces = {
	list: workspacesList,
};

export const Projects = {
	list: projectsList,
	get: projectsGet,
	create: projectsCreate,
	archive: projectsArchive,
	restore: projectsRestore,
};

export const Tasks = {
	list: tasksList,
	create: tasksCreate,
	update: tasksUpdate,
	complete: tasksComplete,
	uncomplete: tasksUncomplete,
};

export const Agents = {
	list: agentsList,
	prompt: agentsPrompt,
};

export const Webhooks = {
	create: webhooksCreate,
	list: webhooksList,
	delete: deleteWebhook,
};

export * from './types';
