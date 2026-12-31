import type { Route } from '../transport';

// https://docs.langflow.org/api-reference-api-examples
export const routes = {
	'connections.list': {
		method: 'GET',
		path: '/api/v1/connections',
		query: ['provider'],
		riskLevel: 'read',
		description:
			'Lists the accounts of other apps that flows can use, with their state. Their keys are not shown.',
	},
	'connections.checkHealth': {
		method: 'POST',
		path: '/api/v1/connections/{connection_id}/health',
		riskLevel: 'read',
		description: 'Checks now whether a connected account still works.',
	},
	'connections.delete': {
		method: 'DELETE',
		path: '/api/v1/connections/{connection_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a connected account. Flows and triggers that use it stop working.',
	},
	'server.getVersion': {
		method: 'GET',
		path: '/api/v1/version',
		riskLevel: 'read',
		description: 'Gives the version of the Langflow server.',
	},
	'flows.list': {
		method: 'GET',
		path: '/api/v1/flows/',
		query: ['folder_id', 'flow_type', 'page', 'size'],
		riskLevel: 'read',
		description:
			'Lists flows with name, project and address, without what is inside them.',
	},
	'flows.create': {
		method: 'POST',
		path: '/api/v1/flows/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a new private flow, empty or from what flows.export gives. It runs only when something starts it. Components bring their Python code along, which then runs on the server and can read global variables. Keys and passwords have to be added in Langflow.',
	},
	'flows.get': {
		method: 'GET',
		path: '/api/v1/flows/{flow_id}',
		riskLevel: 'read',
		description:
			'Shows a flow: its settings, its components with their ids and values, and how they are connected. Code, keys and passwords are left out.',
	},
	'flows.update': {
		method: 'PATCH',
		path: '/api/v1/flows/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, description, project, address or lock of a flow. Fields left out stay.',
	},
	'flows.updateComponent': {
		method: 'PATCH',
		path: '/api/v1/flows/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes settings of one component in a flow, such as a prompt or a model name, for everyone who uses the flow. The rest of the flow stays. A setting fed by a connection keeps coming from there.',
	},
	'flows.setAccess': {
		method: 'PATCH',
		path: '/api/v1/flows/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a flow public or private. A public one can be used by anyone who has the link, with all it does and costs.',
	},
	'flows.setMcp': {
		method: 'PATCH',
		path: '/api/v1/flows/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Offers a flow as a tool to MCP clients, or takes it away. Clients that reach the address of its project can then run it. On a server that signs everyone in by itself, that address can work without any key.',
	},
	'flows.delete': {
		method: 'DELETE',
		path: '/api/v1/flows/{flow_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a flow for good, with its chats, schedules and history, even when it is locked. Apps that call it stop working.',
	},
	'flows.export': {
		method: 'POST',
		path: '/api/v1/flows/download/',
		riskLevel: 'read',
		description:
			'Gives the whole flow as Langflow stores it, to keep or to make a copy with flows.create. Keys and passwords are left out. It can be large.',
	},
	'users.list': {
		method: 'GET',
		path: '/api/v1/users/',
		query: ['skip', 'limit', 'search'],
		riskLevel: 'read',
		description:
			'Lists the people on the server. Needs the key of an administrator.',
	},
	'users.create': {
		method: 'POST',
		path: '/api/v1/users/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a person who can sign in with a password you choose. Whether they are active at once depends on the server.',
	},
	'account.get': {
		method: 'GET',
		path: '/api/v1/users/whoami',
		riskLevel: 'read',
		description: 'Shows whom the connected key belongs to.',
	},
	'users.get': {
		method: 'GET',
		path: '/api/v1/users/{user_id}',
		riskLevel: 'read',
		description: 'Gives one person. Needs the key of an administrator.',
	},
	'users.update': {
		method: 'PATCH',
		path: '/api/v1/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the sign-in name of a person or locks them out. Fields left out stay.',
	},
	'users.setSuperuser': {
		method: 'PATCH',
		path: '/api/v1/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a person control over the whole server, or takes it away.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/api/v1/users/{user_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a person for good, with everything they have: flows, files, chats and keys. It goes on in the background after the reply.',
	},
	'flows.listBuilds': {
		method: 'GET',
		path: '/api/v1/monitor/builds',
		query: ['flow_id'],
		riskLevel: 'read',
		description:
			'Shows what each component of a flow last gave, and whether it worked.',
	},
	'flows.deleteBuilds': {
		method: 'DELETE',
		path: '/api/v1/monitor/builds',
		query: ['flow_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clears what the components of a flow last gave. The flow stays as it is.',
	},
	'sessions.list': {
		method: 'GET',
		path: '/api/v1/monitor/messages/sessions',
		query: ['flow_id', 'limit', 'offset'],
		riskLevel: 'read',
		description: 'Lists the chats of your flows by their session.',
	},
	'messages.list': {
		method: 'GET',
		path: '/api/v1/monitor/messages',
		query: [
			'flow_id',
			'session_id',
			'sender',
			'order_by',
			'order',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description: 'Lists chat messages of your flows, of one flow or one chat.',
	},
	'messages.delete': {
		method: 'DELETE',
		path: '/api/v1/monitor/messages',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes chat messages for good. Ids that are not there are skipped without a word.',
	},
	'messages.update': {
		method: 'PUT',
		path: '/api/v1/monitor/messages/{message_id}',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Changes the text of a chat message. The flow remembers the new text, and the message is marked as edited.',
	},
	'sessions.rename': {
		method: 'PATCH',
		path: '/api/v1/monitor/messages/session/{old_session_id}',
		query: ['new_session_id'],
		riskLevel: 'destructive',
		description:
			'Gives a chat another session. When there is a chat with it already, the two become one and cannot be parted again.',
	},
	'sessions.delete': {
		method: 'DELETE',
		path: '/api/v1/monitor/messages/session/{session_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a whole chat for good, in every flow of yours that has it, and what memory bases kept from it. A session that is not there is no error.',
	},
	'flows.listTransactions': {
		method: 'GET',
		path: '/api/v1/monitor/transactions',
		query: ['flow_id', 'page', 'size'],
		riskLevel: 'read',
		description:
			'Lists what went in and out of each component of a flow, newest first.',
	},
	'traces.list': {
		method: 'GET',
		path: '/api/v1/monitor/traces',
		query: [
			'flow_id',
			'session_id',
			'status',
			'query',
			'start_time',
			'end_time',
			'page',
			'size',
		],
		riskLevel: 'read',
		description: 'Lists runs of your flows with state, time and tokens.',
	},
	'traces.deleteAll': {
		method: 'DELETE',
		path: '/api/v1/monitor/traces',
		query: ['flow_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the records of all runs of a flow.',
	},
	'traces.get': {
		method: 'GET',
		path: '/api/v1/monitor/traces/{trace_id}',
		mixed: true,
		riskLevel: 'read',
		description: 'Gives one run with every step, its time, tokens and errors.',
	},
	'traces.delete': {
		method: 'DELETE',
		path: '/api/v1/monitor/traces/{trace_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the record of one run.',
	},
	'projects.list': {
		method: 'GET',
		path: '/api/v1/projects/',
		riskLevel: 'read',
		description: 'Lists projects.',
	},
	'projects.create': {
		method: 'POST',
		path: '/api/v1/projects/',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes an empty project.',
	},
	'projects.get': {
		method: 'GET',
		path: '/api/v1/projects/{project_id}',
		query: ['page', 'size', 'search'],
		riskLevel: 'read',
		description: 'Gives one project with a page of its flows.',
	},
	'projects.update': {
		method: 'PATCH',
		path: '/api/v1/projects/{project_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a project or changes its description. The address its MCP clients use follows the name. Fields left out stay.',
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/api/v1/projects/{project_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a project for good, with its evaluations and every flow in it, also those of other people, and their chats and history.',
	},
	'projects.export': {
		method: 'GET',
		path: '/api/v1/projects/download/{project_id}',
		reply: 'file',
		accept: 'application/zip',
		riskLevel: 'read',
		description:
			'Gives a project with its flows as a zip file. Keys and passwords are left out.',
	},
	'projects.import': {
		method: 'POST',
		path: '/api/v1/projects/upload/',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'destructive',
		description:
			'Makes a new project from a file of projects.export, with its flows and their code. A file with a flow that is public or offered to MCP clients, agents or webhooks is refused without keep_sharing. Flows keep their ids, so those that are on the server already are refused. Keys and passwords have to be added in Langflow.',
	},
	'triggers.list': {
		method: 'GET',
		path: '/api/v1/triggers',
		query: ['flow_id', 'state', 'limit', 'offset'],
		riskLevel: 'read',
		description:
			'Lists what starts your flows: schedules, webhooks and events of other apps.',
	},
	'triggers.createSchedule': {
		method: 'POST',
		path: '/api/v1/triggers',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Runs a flow at fixed times from now on, each time with everything the flow does and costs.',
	},
	'triggers.get': {
		method: 'GET',
		path: '/api/v1/triggers/{trigger_id}',
		riskLevel: 'read',
		description: 'Gives one trigger with its times, state and last error.',
	},
	'triggers.updateSchedule': {
		method: 'PATCH',
		path: '/api/v1/triggers/{trigger_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, times or tries of a schedule. Another kind of trigger is refused. Fields left out stay.',
	},
	'triggers.delete': {
		method: 'DELETE',
		path: '/api/v1/triggers/{trigger_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a trigger with its events.',
	},
	'triggers.enable': {
		method: 'POST',
		path: '/api/v1/triggers/{trigger_id}/enable',
		riskLevel: 'destructive',
		description: 'Turns a trigger on. From then on it runs its flow.',
	},
	'triggers.disable': {
		method: 'POST',
		path: '/api/v1/triggers/{trigger_id}/disable',
		riskLevel: 'destructive',
		description:
			'Turns a trigger off. The flow no longer runs by itself until triggers.enable.',
	},
	'triggers.listEvents': {
		method: 'GET',
		path: '/api/v1/triggers/{trigger_id}/events',
		query: ['limit', 'offset', 'filter'],
		riskLevel: 'read',
		description: 'Lists the times a trigger fired, with the result.',
	},
	'triggers.replay': {
		method: 'POST',
		path: '/api/v1/triggers/{trigger_id}/replay',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Runs the flow again for an earlier event, with everything it does and costs.',
	},
	'triggers.test': {
		method: 'POST',
		path: '/api/v1/triggers/{trigger_id}/test',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Fires a trigger once as a test, even one that is turned off. The flow really runs.',
	},
	'datasets.list': {
		method: 'GET',
		path: '/api/v1/datasets/',
		query: ['search', 'page', 'size'],
		riskLevel: 'read',
		description:
			'Lists datasets: questions with good answers to test flows with.',
	},
	'datasets.create': {
		method: 'POST',
		path: '/api/v1/datasets/',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes an empty dataset.',
	},
	'datasets.get': {
		method: 'GET',
		path: '/api/v1/datasets/{dataset_id}',
		riskLevel: 'read',
		description: 'Gives one dataset with the number of its items.',
	},
	'datasets.update': {
		method: 'PATCH',
		path: '/api/v1/datasets/{dataset_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Renames a dataset or changes its description. Fields left out stay.',
	},
	'datasets.delete': {
		method: 'DELETE',
		path: '/api/v1/datasets/{dataset_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a dataset with its items. Evaluations that use it can no longer run.',
	},
	'datasets.duplicate': {
		method: 'POST',
		path: '/api/v1/datasets/{dataset_id}/duplicate',
		riskLevel: 'write',
		description: 'Makes a copy of a dataset with its items.',
	},
	'datasets.listItems': {
		method: 'GET',
		path: '/api/v1/datasets/{dataset_id}/items',
		query: ['search', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists the items of a dataset.',
	},
	'datasets.addItems': {
		method: 'POST',
		path: '/api/v1/datasets/{dataset_id}/items',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds items at the end of a dataset.',
	},
	'datasets.updateItem': {
		method: 'PATCH',
		path: '/api/v1/datasets/{dataset_id}/items/{item_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an item. The text before is gone. Fields left out stay.',
	},
	'datasets.deleteItems': {
		method: 'POST',
		path: '/api/v1/datasets/{dataset_id}/items/delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes items of a dataset.',
	},
	'datasets.previewImport': {
		method: 'POST',
		path: '/api/v1/datasets/{dataset_id}/import/preview',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'read',
		description:
			'Shows the columns and first lines of a CSV file, without saving anything.',
	},
	'datasets.importCsv': {
		method: 'POST',
		path: '/api/v1/datasets/{dataset_id}/import',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description: 'Adds the lines of a CSV file to a dataset.',
	},
	'datasets.exportCsv': {
		method: 'GET',
		path: '/api/v1/datasets/{dataset_id}/export',
		reply: 'file',
		accept: 'text/csv',
		riskLevel: 'read',
		description: 'Gives a dataset as a CSV file.',
	},
	'evaluations.list': {
		method: 'GET',
		path: '/api/v1/evaluations',
		query: ['project_id', 'flow_id', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists evaluations with their last result.',
	},
	'evaluations.create': {
		method: 'POST',
		path: '/api/v1/evaluations',
		body: 'json',
		mixed: true,
		riskLevel: 'write',
		description:
			'Sets up a test of a flow against a dataset. Nothing runs until evaluations.start.',
	},
	'evaluations.check': {
		method: 'GET',
		path: '/api/v1/evaluations/check',
		query: ['flow_id', 'output_vertex_id', 'flow_version_id'],
		riskLevel: 'read',
		description:
			'Says whether a flow can be evaluated, and lists its outputs and models.',
	},
	'evaluations.estimate': {
		method: 'POST',
		path: '/api/v1/evaluations/estimate',
		body: 'json',
		riskLevel: 'read',
		description:
			'Estimates the model calls, tokens and cost of a run in US dollars, without running anything.',
	},
	'evaluations.get': {
		method: 'GET',
		path: '/api/v1/evaluations/{evaluation_id}',
		riskLevel: 'read',
		description: 'Gives one evaluation.',
	},
	'evaluations.update': {
		method: 'PATCH',
		path: '/api/v1/evaluations/{evaluation_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an evaluation. Fields left out stay, and runs that are done keep their results.',
	},
	'evaluations.delete': {
		method: 'DELETE',
		path: '/api/v1/evaluations/{evaluation_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an evaluation with all its runs and results.',
	},
	'evaluationRuns.list': {
		method: 'GET',
		path: '/api/v1/evaluations/{evaluation_id}/runs',
		query: ['page', 'size'],
		riskLevel: 'read',
		description: 'Lists the runs of an evaluation.',
	},
	'evaluations.start': {
		method: 'POST',
		path: '/api/v1/evaluations/{evaluation_id}/runs',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Starts a run: the flow really runs once for every item of the dataset, with everything it does and costs. See evaluations.estimate first.',
	},
	'evaluationRuns.get': {
		method: 'GET',
		path: '/api/v1/evaluation-runs/{run_id}',
		mixed: true,
		riskLevel: 'read',
		description: 'Gives one run with how far it is and its scores.',
	},
	'evaluationRuns.cancel': {
		method: 'POST',
		path: '/api/v1/evaluation-runs/{run_id}/cancel',
		mixed: true,
		riskLevel: 'destructive',
		description: 'Stops a run. The results until then stay.',
	},
	'evaluationRuns.listResults': {
		method: 'GET',
		path: '/api/v1/evaluation-runs/{run_id}/results',
		query: ['passed', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists the results of a run, item by item.',
	},
	'evaluationRuns.exportCsv': {
		method: 'GET',
		path: '/api/v1/evaluation-runs/{run_id}/export',
		reply: 'file',
		accept: 'text/csv',
		riskLevel: 'read',
		description: 'Gives the results of a run as a CSV file.',
	},
	'files.list': {
		method: 'GET',
		path: '/api/v2/files',
		riskLevel: 'read',
		description: 'Lists the files you uploaded, all at once.',
	},
	'files.upload': {
		method: 'POST',
		path: '/api/v2/files',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Uploads a file for flows to read, up to 100 MB. Its path goes into files of runs.start, or into the path setting of a file component.',
	},
	'files.download': {
		method: 'GET',
		path: '/api/v2/files/{file_id}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Gives a file.',
	},
	'files.rename': {
		method: 'PUT',
		path: '/api/v2/files/{file_id}',
		query: ['name'],
		riskLevel: 'destructive',
		description:
			'Changes the name shown for a file. Its path stays, so flows still find it.',
	},
	'files.delete': {
		method: 'DELETE',
		path: '/api/v2/files/{file_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a file for good. Flows that read it fail.',
	},
	'runs.get': {
		method: 'GET',
		path: '/api/v2/workflows',
		query: ['job_id'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Gives the state of a run from runs.start, and its answer when it is done. A failed run comes back with status failed and the reason.',
	},
	'runs.run': {
		method: 'POST',
		path: '/api/v2/workflows',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Runs a flow and waits for its answer. The flow can call models that cost money, run code on the server, send messages and change things elsewhere. Use runs.start for one that takes longer than two minutes.',
	},
	'runs.start': {
		method: 'POST',
		path: '/api/v2/workflows',
		body: 'json',
		mixed: true,
		riskLevel: 'destructive',
		description:
			'Starts a flow and comes back at once with the id of the run, for runs.get. The flow can call models that cost money, run code on the server, send messages and change things elsewhere.',
	},
	'runs.stop': {
		method: 'POST',
		path: '/api/v2/workflows/stop',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Stops a run. What it did until then stays.',
	},
	'runs.listPending': {
		method: 'GET',
		path: '/api/v2/workflows/pending',
		query: ['flow_id'],
		riskLevel: 'read',
		description:
			'Lists runs of a flow that wait for a person to decide something.',
	},
	'runs.resume': {
		method: 'POST',
		path: '/api/v2/workflows/{job_id}/resume',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Answers the question a run waits for, and the run goes on with whatever it does next.',
	},
} as const satisfies Record<string, Route>;
