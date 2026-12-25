import type { Route } from '../transport';

// https://kestra.io/docs/api-reference/open-source
export const routes = {
	'server.getInfo': {
		method: 'GET',
		path: '/configs',
		riskLevel: 'read',
		description: 'Gives the version and edition of the server.',
	},
	'expressions.listFilters': {
		method: 'GET',
		path: '/pebble/filters',
		riskLevel: 'read',
		description: 'Lists the filters that expressions in a flow can use.',
	},
	'expressions.listFunctions': {
		method: 'GET',
		path: '/pebble/functions',
		riskLevel: 'read',
		description: 'Lists the functions that expressions in a flow can call.',
	},
	'plugins.list': {
		method: 'GET',
		path: '/plugins',
		query: ['q', 'page', 'size'],
		riskLevel: 'read',
		description:
			'Lists the installed plugins with the types of tasks and triggers they add.',
	},
	'plugins.get': {
		method: 'GET',
		path: '/plugins/{type}',
		riskLevel: 'read',
		description:
			'Gives the documentation of one type of task or trigger, with its properties and examples.',
	},
	'concurrencyLimits.list': {
		method: 'GET',
		path: '/{tenant}/concurrency-limit/search',
		query: ['page', 'size'],
		riskLevel: 'read',
		description:
			'Lists the flows with a limit on how many executions run at once, with how many run and wait now.',
	},
	'concurrencyLimits.get': {
		method: 'GET',
		path: '/{tenant}/concurrency-limit/{namespace}/{flow_id}',
		riskLevel: 'read',
		description:
			'Tells how many executions of a flow with such a limit run now.',
	},
	'executions.listLatest': {
		method: 'POST',
		path: '/{tenant}/executions/latest',
		body: 'json',
		riskLevel: 'read',
		description:
			'Gives the last execution of each named flow. A flow that never ran is left out.',
	},
	'executions.getAverageDuration': {
		method: 'GET',
		path: '/{tenant}/executions/namespaces/{namespace}/flows/{flow_id}/average-duration',
		riskLevel: 'read',
		description:
			'Tells how long the recent executions of a flow took on average, in milliseconds.',
	},
	'executions.search': {
		method: 'GET',
		path: '/{tenant}/executions/search',
		query: [
			'namespace',
			'include_children',
			'flow_id',
			'states',
			'labels',
			'q',
			'started_after',
			'started_before',
			'parent_execution_id',
			'sort',
			'page',
			'size',
		],
		riskLevel: 'read',
		description:
			'Lists executions, newest first, with their status and inputs.',
	},
	'executions.get': {
		method: 'GET',
		path: '/{tenant}/executions/{execution_id}',
		riskLevel: 'read',
		description: 'Gives one execution with the status of each task.',
	},
	'executions.delete': {
		method: 'DELETE',
		path: '/{tenant}/executions/{execution_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an execution that ended, with its logs, metrics and files.',
	},
	'executions.cancelApproval': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/cancel-approval',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Withdraws an approval request without a decision.',
	},
	'executions.changeStatus': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/change-status',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives an execution that ended another end status. No task runs, but flows that wait for this one can start.',
	},
	'executions.forceRun': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/force-run',
		riskLevel: 'destructive',
		description:
			'Runs an execution now that is scheduled, queued or paused, past limits on how many may run at once.',
	},
	'executions.interruptTask': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/interrupt',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stops one running task and ends it as failed or cancelled. The execution goes on from there as the flow says.',
	},
	'executions.kill': {
		method: 'DELETE',
		path: '/{tenant}/executions/{execution_id}/actions/kill',
		query: ['include_subflows'],
		accept: 'text/json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stops an execution for good, in the middle of its tasks. What the tasks did already stays.',
	},
	'executions.updateLabels': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/labels',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds, changes or takes off labels of an execution that ended. Other labels stay as they were a moment before: a change someone else makes at the same time can be lost.',
	},
	'executions.pause': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/pause',
		riskLevel: 'destructive',
		description:
			'Pauses a running execution. The task that runs now still ends.',
	},
	'executions.replay': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/replay',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts a new execution from an old one, from the first task or from a chosen one. The old one stays.',
	},
	'executions.reschedule': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/reschedule',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves an execution that waits for its start date to another date.',
	},
	'executions.restart': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/restart',
		riskLevel: 'destructive',
		description:
			'Runs a failed execution again from the task that failed, as the same execution.',
	},
	'executions.resume': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/resume',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Lets a paused execution go on, with the inputs its pause asks for. An approval is decided with executions.review.',
	},
	'executions.review': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/review',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Approves or denies an approval task in the name of this user. After an approval the execution goes on right away.',
	},
	'executions.changeTaskStatus': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/state',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a task of an execution that ended another status, and runs the tasks after it.',
	},
	'executions.unqueue': {
		method: 'POST',
		path: '/{tenant}/executions/{execution_id}/actions/unqueue',
		riskLevel: 'destructive',
		description:
			'Takes an execution out of the queue and runs it, past the limit on how many may run at once.',
	},
	'outputs.downloadFile': {
		method: 'GET',
		path: '/{tenant}/executions/{execution_id}/file',
		query: ['path', 'as_json_lines'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Downloads a file an execution made. It comes as it is, with any password in it.',
	},
	'outputs.previewFile': {
		method: 'GET',
		path: '/{tenant}/executions/{execution_id}/file/preview',
		query: ['path', 'max_rows', 'encoding'],
		riskLevel: 'read',
		description: 'Shows the first rows or lines of a file an execution made.',
	},
	'executions.start': {
		method: 'POST',
		path: '/{tenant}/executions/{namespace}/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts a flow: all its tasks run with these inputs. Names of inputs are checked first. Follow it with executions.get.',
	},
	'executions.checkInputs': {
		method: 'POST',
		path: '/{tenant}/executions/{namespace}/{flow_id}/validate',
		body: 'json',
		riskLevel: 'read',
		description:
			'Checks inputs against a flow without starting it, and lists the inputs it takes.',
	},
	'flows.create': {
		method: 'POST',
		path: '/{tenant}/flows',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a flow from its source in YAML. Its triggers start to work right away, and the server may install plugins that the flow names. An expression in the source can show what this plugin hides: a log task with {{ vars.password }} writes that value to the log. So read the new source before you approve it.',
	},
	'flows.listDeprecated': {
		method: 'GET',
		path: '/{tenant}/flows/deprecated',
		riskLevel: 'read',
		description:
			'Lists flows that use plugins or properties that will go away.',
	},
	'flows.setEnabled': {
		method: 'POST',
		path: '/{tenant}/flows/enable/by-ids',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches a flow on or off, as a new revision. A flow that is off cannot be started, and its triggers do nothing.',
	},
	'flows.search': {
		method: 'GET',
		path: '/{tenant}/flows/search',
		query: ['namespace', 'include_children', 'q', 'labels', 'page', 'size'],
		riskLevel: 'read',
		description:
			'Lists flows with their labels, inputs, tasks and triggers. Variables and the source are in flows.get.',
	},
	'flows.searchSource': {
		method: 'GET',
		path: '/{tenant}/flows/source',
		query: [
			'q',
			'namespace',
			'case_sensitive',
			'whole_word',
			'scope',
			'page',
			'size',
		],
		riskLevel: 'read',
		description:
			'Finds text in the source of flows and gives the lines. Text inside a hidden password or key is not found, and a flow whose source flows.get leaves out is not either. Kestra looks through 1,000 flows at most, so on a large server give a namespace: nothing found is no proof there.',
	},
	'flows.validate': {
		method: 'POST',
		path: '/{tenant}/flows/validate',
		body: 'json',
		riskLevel: 'read',
		description:
			'Checks the source of flows without saving it. Several flows are split by a line with ---.',
	},
	'flows.get': {
		method: 'GET',
		path: '/{tenant}/flows/{namespace}/{flow_id}',
		query: ['revision'],
		riskLevel: 'read',
		description:
			'Gives a flow with its source in YAML. Webhook keys, passwords, tokens and the like in it are shown as __hidden_1_1__, which flows.update puts back. Secrets are found by their names and forms, so one that stands bare in a script can still be shown.',
	},
	'flows.update': {
		method: 'PUT',
		path: '/{tenant}/flows/{namespace}/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves a new revision of a flow from its whole source. It is refused when revision is not the newest one, looked up just before saving. What is left out of the source is gone from the flow. Triggers use it right away, unless it is saved as a draft. A flow that is off stays off: a source without disabled: true is refused then, unless it is saved as a draft. Kestra has no check for changes in the same moment: a revision someone else saves right then is replaced, and a flow they switch off right then is on again. An expression in the source can show what this plugin hides: a log task with {{ vars.password }} writes that value to the log. So read the new source before you approve it.',
	},
	'flows.restoreRevision': {
		method: 'PUT',
		path: '/{tenant}/flows/{namespace}/{flow_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves the source of an older revision again as the newest one. Triggers use it right away, unless it is saved as a draft. For a flow that is off, a revision in which it was on is refused, unless it is saved as a draft. A flow that someone else switches off in the same moment is on again.',
	},
	'flows.delete': {
		method: 'DELETE',
		path: '/{tenant}/flows/{namespace}/{flow_id}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Deletes a flow and stops its triggers. Its executions stay, and executions that run now go on. To bring it back later, save its source in Kestra first: this plugin shows passwords in it as marks only.',
	},
	'flows.listDependencies': {
		method: 'GET',
		path: '/{tenant}/flows/{namespace}/{flow_id}/dependencies',
		query: ['only_downstream', 'all_levels'],
		riskLevel: 'read',
		description:
			'Shows which flows a flow starts or waits for, and which ones depend on it.',
	},
	'flows.listRevisions': {
		method: 'GET',
		path: '/{tenant}/flows/{namespace}/{flow_id}/revisions',
		riskLevel: 'read',
		description:
			'Lists the saved revisions of a flow. flows.get shows one of them.',
	},
	'flows.deleteRevisions': {
		method: 'DELETE',
		path: '/{tenant}/flows/{namespace}/{flow_id}/revisions',
		query: ['revisions'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes old revisions of a flow. The newest one is refused, because that would delete the flow.',
	},
	'keyValues.list': {
		method: 'GET',
		path: '/{tenant}/kv',
		query: ['namespace', 'include_children', 'q', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists the keys of the key-value store, without their values.',
	},
	'logs.search': {
		method: 'GET',
		path: '/{tenant}/logs/search',
		query: [
			'namespace',
			'include_children',
			'flow_id',
			'min_level',
			'q',
			'after',
			'before',
			'trigger_id',
			'sort',
			'page',
			'size',
		],
		riskLevel: 'read',
		description: 'Searches the logs of all executions, newest first.',
	},
	'logs.listForExecution': {
		method: 'GET',
		path: '/{tenant}/logs/{execution_id}',
		query: ['task_id', 'task_run_id', 'min_level', 'q', 'page', 'size'],
		riskLevel: 'read',
		description: 'Gives the logs of one execution, oldest first.',
	},
	'logs.deleteForExecution': {
		method: 'DELETE',
		path: '/{tenant}/logs/{execution_id}',
		query: ['task_run_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the logs of an execution, or of one of its tasks.',
	},
	'logs.deleteForFlow': {
		method: 'DELETE',
		path: '/{tenant}/logs/{namespace}/{flow_id}',
		query: ['trigger_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the logs of every execution of a flow, or only those of one trigger.',
	},
	'metrics.aggregate': {
		method: 'GET',
		path: '/{tenant}/metrics/aggregates/{namespace}/{flow_id}/{metric}',
		query: ['task_id', 'aggregation', 'start', 'end'],
		riskLevel: 'read',
		description:
			'Adds up a metric of a flow over time, per hour, day or longer, depending on the length of the time range.',
	},
	'metrics.listNames': {
		method: 'GET',
		path: '/{tenant}/metrics/names/{namespace}/{flow_id}',
		riskLevel: 'read',
		description: 'Lists the names of the metrics a flow reports.',
	},
	'metrics.listForExecution': {
		method: 'GET',
		path: '/{tenant}/metrics/{execution_id}',
		query: ['task_id', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists the metrics that the tasks of an execution reported.',
	},
	'namespaces.search': {
		method: 'GET',
		path: '/{tenant}/namespaces/search',
		query: ['q', 'only_with_flows', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists the namespaces.',
	},
	'flows.listNamespaceDependencies': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/dependencies',
		riskLevel: 'read',
		description: 'Shows how the flows of a namespace depend on each other.',
	},
	'files.read': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/files',
		query: ['path', 'revision'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Reads a file of a namespace. It comes as it is, with any password in it.',
	},
	'files.write': {
		method: 'POST',
		path: '/{tenant}/namespaces/{namespace}/files',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Writes a file of a namespace, with folders that are missing. Replaces what is in it, as a new revision, and flows use it from their next execution on.',
	},
	'files.move': {
		method: 'PUT',
		path: '/{tenant}/namespaces/{namespace}/files',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves or renames a file or folder. A path with #, ? or % is refused. Flows that use the old path no longer find it.',
	},
	'files.delete': {
		method: 'DELETE',
		path: '/{tenant}/namespaces/{namespace}/files',
		query: ['path'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one file with its revisions. Folders that are empty after it go too.',
	},
	'files.deleteFolder': {
		method: 'DELETE',
		path: '/{tenant}/namespaces/{namespace}/files',
		query: ['path'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a folder with everything in it. Folders above it that are empty after it go too.',
	},
	'files.listFolder': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/files/directory',
		query: ['path'],
		riskLevel: 'read',
		description: 'Lists what is in a folder of the files of a namespace.',
	},
	'files.createFolder': {
		method: 'POST',
		path: '/{tenant}/namespaces/{namespace}/files/directory',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Creates a folder in the files of a namespace.',
	},
	'files.listRevisions': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/files/revisions',
		query: ['path'],
		riskLevel: 'read',
		description:
			'Lists the saved revisions of a file. files.read gives one of them.',
	},
	'files.search': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/files/search',
		query: ['q'],
		riskLevel: 'read',
		description:
			'Finds files of a namespace by text in their path. / gives all of them.',
	},
	'files.getInfo': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/files/stats',
		query: ['path'],
		riskLevel: 'read',
		description: 'Gives the size and times of a file or folder of a namespace.',
	},
	'secrets.listInherited': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/inherited-secrets',
		riskLevel: 'read',
		description:
			'Lists the names of the secrets a namespace can use, per namespace they come from.',
	},
	'keyValues.listInherited': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/kv/inheritance',
		riskLevel: 'read',
		description:
			'Lists the keys a namespace gets from the namespaces above it, without their values.',
	},
	'keyValues.get': {
		method: 'GET',
		path: '/{tenant}/namespaces/{namespace}/kv/{key}',
		riskLevel: 'read',
		description: 'Gives the value of one key.',
	},
	'keyValues.set': {
		method: 'PUT',
		path: '/{tenant}/namespaces/{namespace}/kv/{key}',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Saves a value under a key, for flows to read. A value that is there is replaced, with its description and end date.',
	},
	'keyValues.delete': {
		method: 'DELETE',
		path: '/{tenant}/namespaces/{namespace}/kv/{key}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a key and its value.',
	},
	'outputs.get': {
		method: 'GET',
		path: '/{tenant}/outputs/executions/{execution_id}',
		empty: true,
		riskLevel: 'read',
		description: 'Gives the outputs of the flow for one execution.',
	},
	'outputs.listTasks': {
		method: 'GET',
		path: '/{tenant}/outputs/tasks/{execution_id}',
		riskLevel: 'read',
		description: 'Lists the tasks of an execution that gave outputs.',
	},
	'outputs.getTask': {
		method: 'GET',
		path: '/{tenant}/outputs/tasks/{execution_id}/{task_run_id}',
		empty: true,
		riskLevel: 'read',
		description: 'Gives the outputs of one task of an execution.',
	},
	'secrets.list': {
		method: 'GET',
		path: '/{tenant}/secrets',
		query: ['namespace', 'include_children', 'q', 'page', 'size'],
		riskLevel: 'read',
		description: 'Lists the names of the secrets. Values are never given.',
	},
	'triggers.createBackfill': {
		method: 'PUT',
		path: '/{tenant}/triggers/backfill/create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Runs a schedule for past dates: one execution for every time it would have started. They are counted first, and more than 100 need max_executions. While the trigger is off, they wait until it is on.',
	},
	'triggers.deleteBackfill': {
		method: 'POST',
		path: '/{tenant}/triggers/backfill/delete',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Ends the backfill of a trigger before it is through. Executions it started stay.',
	},
	'triggers.pauseBackfill': {
		method: 'PUT',
		path: '/{tenant}/triggers/backfill/pause',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Pauses the backfill of a trigger.',
	},
	'triggers.resumeBackfill': {
		method: 'PUT',
		path: '/{tenant}/triggers/backfill/unpause',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Lets a paused backfill go on.',
	},
	'triggers.search': {
		method: 'GET',
		path: '/{tenant}/triggers/search',
		query: ['namespace', 'include_children', 'flow_id', 'q', 'page', 'size'],
		riskLevel: 'read',
		description:
			'Lists the triggers of flows, with when each runs next and whether it is on.',
	},
	'triggers.setEnabled': {
		method: 'PUT',
		path: '/{tenant}/triggers/set-disabled',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switches one trigger on or off, without a change to the flow.',
	},
	'triggers.listForFlow': {
		method: 'GET',
		path: '/{tenant}/triggers/{namespace}/{flow_id}',
		query: ['page', 'size'],
		riskLevel: 'read',
		description:
			'Gives the state of the triggers of one flow, with a backfill that runs.',
	},
	'triggers.restart': {
		method: 'POST',
		path: '/{tenant}/triggers/{namespace}/{flow_id}/{trigger_id}/restart',
		riskLevel: 'destructive',
		description:
			'Resets a trigger that hangs. What it does at the moment is stopped.',
	},
	'triggers.unlock': {
		method: 'POST',
		path: '/{tenant}/triggers/{namespace}/{flow_id}/{trigger_id}/unlock',
		riskLevel: 'destructive',
		description:
			'Frees a trigger that still waits for an execution, so that it can start the next one.',
	},
	'server.getUsage': {
		method: 'GET',
		path: '/{tenant}/usages/all',
		query: ['days'],
		riskLevel: 'read',
		description: 'Counts flows, triggers and executions.',
	},
} as const satisfies Record<string, Route>;
