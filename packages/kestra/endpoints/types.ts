import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Ids of executions and task runs. */
const runId = z
	.string()
	.max(128)
	.regex(/^[0-9A-Za-z][\w-]*$/, 'An id of letters and digits');
const namespace = z
	.string()
	.max(150)
	.regex(/^[A-Za-z0-9][\w.-]*$/, 'A namespace such as shop.orders');
const flowId = z
	.string()
	.max(100)
	.regex(/^[A-Za-z0-9][\w.-]*$/, 'The id of a flow');
/** Tasks, triggers and metrics are named by the customer. */
const itemName = z
	.string()
	.max(256)
	.regex(
		/^(?!\.{1,2}$)[^\s/\\%?#]([^/\\%?#]*[^\s/\\%?#])?$/,
		'A name without / \\ % ? #',
	);
const storeKey = z
	.string()
	.max(256)
	.regex(/^[A-Za-z0-9][\w.-]*$/, 'Letters, digits, . _ and -');
const moment = z.iso.datetime({ offset: true });
/** What the inputs of a flow are called is up to the customer. */
const inputs = z.record(
	z.string().min(1),
	z.union([
		z.string(),
		z.number(),
		z.boolean(),
		z.array(z.json()),
		z.record(z.string(), z.json()),
	]),
);
const labelKey = z
	.string()
	.max(256)
	.regex(
		/^(?!system\.)[^\s:[\]]+$/,
		'A label name without spaces, : [ ], that does not start with system.',
	);
const label = z.strictObject({
	key: labelKey,
	value: z.string().min(1).max(1000),
});
// Kestra sets labels such as system.correlationId itself, and they can be searched for.
const labelFilter = z.strictObject({
	key: z
		.string()
		.max(256)
		.regex(/^[^\s:[\]]+$/, 'A label name without spaces, : [ ]'),
	value: z.string().min(1).max(1000),
});
/** Below _flows Kestra keeps the flows themselves. */
const filePath = z
	.string()
	.max(1000)
	.regex(
		/^(\/(?!\.{1,2}(\/|$))[^/\\\u0000-\u001f]{1,255})+$/,
		'A path that starts with /, without . or .. and without / at the end',
	)
	.refine(
		(path) => !/^\/_flows(\/|$)/i.test(path),
		'The folder _flows belongs to Kestra, use the operations of flows',
	);
const folderPath = z.union([z.literal('/'), filePath]);
const storedFile = z
	.string()
	.max(2000)
	.regex(
		/^kestra:\/\/\/(?!.*\.\.)[^\s?#\\]+$/,
		'An address that starts with kestra:///',
	);
const inputFile = z.strictObject({
	input: z.string().min(1).describe('Name of the input, which has type FILE'),
	file: FileInputSchema,
});

export const kestraEndpointInputSchemas = {
	'server.getInfo': z.strictObject({}),
	'expressions.listFilters': z.strictObject({}),
	'expressions.listFunctions': z.strictObject({}),
	'plugins.list': z.strictObject({
		q: z.string().min(1).optional().describe('Text in the name of the plugin'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, up to 1000. Left out, 25'),
	}),
	'plugins.get': z.strictObject({
		type: z
			.string()
			.max(256)
			.regex(
				/^[A-Za-z][\w$]*(\.[A-Za-z_][\w$]*)+$/,
				'A type such as io.kestra.plugin.core.log.Log',
			)
			.describe('Type of the task or trigger, from plugins.list'),
	}),
	'concurrencyLimits.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, up to 1000. Left out, 25'),
	}),
	'concurrencyLimits.get': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
	}),
	'executions.listLatest': z.strictObject({
		flows: z
			.array(z.strictObject({ namespace, flow_id: flowId }))
			.min(1)
			.max(100)
			.describe('The flows'),
	}),
	'executions.getAverageDuration': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
	}),
	'executions.search': z
		.strictObject({
			namespace: namespace.optional().describe('Only this namespace'),
			include_children: z
				.boolean()
				.optional()
				.describe('true also looks in the namespaces below it'),
			flow_id: flowId.optional().describe('Only this flow'),
			states: z
				.array(
					z.enum([
						'CREATED',
						'SUBMITTED',
						'RUNNING',
						'PAUSING',
						'PAUSED',
						'QUEUED',
						'RESTARTED',
						'RETRYING',
						'KILLING',
						'BREAKPOINT',
						'SUCCESS',
						'WARNING',
						'FAILED',
						'KILLED',
						'CANCELLED',
						'SKIPPED',
						'RETRIED',
						'RESUBMITTED',
					]),
				)
				.min(1)
				.optional()
				.describe('Only executions in one of these states'),
			labels: z
				.array(labelFilter)
				.min(1)
				.max(50)
				.optional()
				.describe('Only executions with all of these labels'),
			q: z
				.string()
				.min(1)
				.optional()
				.describe('Text in the id, namespace or flow'),
			started_after: moment
				.optional()
				.describe('Only executions that started at this time or later'),
			started_before: moment
				.optional()
				.describe('Only executions that started before this time'),
			parent_execution_id: runId
				.optional()
				.describe('Only executions that this one started'),
			sort: z
				.enum(['newest', 'oldest'])
				.optional()
				.describe('Left out, newest'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page, from 1. Left out, 1'),
			size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 25'),
		})
		.refine(
			(v) => v.include_children === undefined || v.namespace !== undefined,
			'include_children needs namespace',
		)
		.refine(
			(v) =>
				!v.started_after ||
				!v.started_before ||
				Date.parse(v.started_after) < Date.parse(v.started_before),
			'started_after has to be before started_before',
		),
	'executions.get': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'executions.delete': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'executions.cancelApproval': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId.describe(
			'Task run of the approval: the paused one in taskRunList of executions.get',
		),
	}),
	'executions.changeStatus': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		status: z
			.enum(['SUCCESS', 'WARNING', 'FAILED', 'CANCELLED', 'SKIPPED'])
			.describe('The new end status'),
	}),
	'executions.forceRun': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'executions.interruptTask': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId.describe(
			'The task run that runs now, from executions.get',
		),
		status: z.enum(['FAILED', 'CANCELLED']).describe('How the task ends'),
	}),
	'executions.kill': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		include_subflows: z
			.boolean()
			.optional()
			.describe(
				'Whether the executions it started are stopped too. Left out, true',
			),
	}),
	'executions.updateLabels': z
		.strictObject({
			execution_id: runId.describe('Execution, from executions.search'),
			set: z
				.array(label)
				.min(1)
				.max(50)
				.optional()
				.describe('Labels to add, or to give another value'),
			remove: z
				.array(labelKey)
				.min(1)
				.max(50)
				.optional()
				.describe('Names of labels to take off'),
		})
		.refine((v) => v.set || v.remove, 'Give labels to set or to remove')
		.refine(
			(v) => !v.set?.some(({ key }) => v.remove?.includes(key)),
			'A label is in set and in remove',
		),
	'executions.pause': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'executions.replay': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId
			.optional()
			.describe(
				'Start from this task run, from executions.get. Tasks before it keep their result. Left out, from the first task',
			),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Revision of the flow to run. Left out, the one of the old execution',
			),
		inputs: inputs
			.optional()
			.describe(
				'New values by name. When this is given, every input that is left out takes the default of the flow and not its old value',
			),
		files: z
			.array(inputFile)
			.min(1)
			.max(20)
			.optional()
			.describe('Files for inputs of type FILE'),
	}),
	'executions.reschedule': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		schedule_date: moment.describe('The new start, in the future'),
	}),
	'executions.restart': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'executions.resume': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		inputs: inputs
			.optional()
			.describe('Values by name for what the pause asks'),
	}),
	'executions.review': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId.describe(
			'Task run of the approval: the paused one in taskRunList of executions.get',
		),
		decision: z.enum(['approve', 'deny']).describe('The decision'),
		comment: z
			.string()
			.min(1)
			.optional()
			.describe('Comment that is kept with the decision'),
		inputs: inputs
			.optional()
			.describe('Values by name for what the approval asks'),
	}),
	'executions.changeTaskStatus': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId.describe(
			'Task run: the id of the task in taskRunList of executions.get',
		),
		status: z
			.enum(['SUCCESS', 'WARNING', 'FAILED'])
			.describe('The new status of the task'),
	}),
	'executions.unqueue': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'outputs.downloadFile': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		path: storedFile.describe(
			'Address of the file in the outputs, starting with kestra:///',
		),
		as_json_lines: z
			.boolean()
			.optional()
			.describe(
				'true turns a file of rows in the Ion format of Kestra into JSON lines',
			),
	}),
	'outputs.previewFile': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		path: storedFile.describe(
			'Address of the file in the outputs, starting with kestra:///',
		),
		max_rows: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Rows or lines to show, up to 5000. Left out, 100'),
		encoding: z
			.string()
			.min(1)
			.optional()
			.describe('Encoding of the text. Left out, UTF-8'),
	}),
	'executions.start': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		inputs: inputs
			.optional()
			.describe('Values by name. Inputs that are left out take their default'),
		files: z
			.array(inputFile)
			.min(1)
			.max(20)
			.optional()
			.describe('Files for inputs of type FILE'),
		labels: z
			.array(label)
			.min(1)
			.max(50)
			.optional()
			.describe('Labels for this execution'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Revision of the flow to run. Left out, the newest'),
		schedule_date: moment
			.optional()
			.describe('Start it at this time instead of now'),
	}),
	'executions.checkInputs': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Revision of the flow. Left out, the newest'),
		inputs: inputs
			.optional()
			.describe(
				'Values by name. Left out, only the list of inputs with their defaults',
			),
	}),
	'flows.create': z.strictObject({
		source: z
			.string()
			.min(1)
			.max(1000000)
			.describe(
				'The whole flow in YAML, with id and namespace. Check it with flows.validate first',
			),
		draft: z
			.boolean()
			.optional()
			.describe(
				'true saves a draft, which may have mistakes. Triggers keep to the last revision that is no draft',
			),
	}),
	'flows.listDeprecated': z.strictObject({}),
	'flows.setEnabled': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		enabled: z.boolean().describe('true switches it on, false off'),
	}),
	'flows.search': z
		.strictObject({
			namespace: namespace.optional().describe('Only this namespace'),
			include_children: z
				.boolean()
				.optional()
				.describe('true also looks in the namespaces below it'),
			q: z.string().min(1).optional().describe('Text in the id or namespace'),
			labels: z
				.array(labelFilter)
				.min(1)
				.max(50)
				.optional()
				.describe('Only flows with all of these labels'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page, from 1. Left out, 1'),
			size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 25'),
		})
		.refine(
			(v) => v.include_children === undefined || v.namespace !== undefined,
			'include_children needs namespace',
		),
	'flows.searchSource': z.strictObject({
		q: z.string().min(1).describe('Text to find'),
		namespace: namespace
			.optional()
			.describe('Only this namespace and those below it'),
		case_sensitive: z
			.boolean()
			.optional()
			.describe('true tells capitals and small letters apart'),
		whole_word: z.boolean().optional().describe('true finds whole words only'),
		regex: z
			.boolean()
			.optional()
			.describe('true reads q as a regular expression'),
		scope: z
			.enum(['ALL', 'TASKS', 'TRIGGERS', 'INPUTS'])
			.optional()
			.describe('Part of the flow to look in. Left out, all of it'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(25)
			.optional()
			.describe('Flows on one page, up to 25. Left out, 10'),
	}),
	'flows.validate': z.strictObject({
		source: z.string().min(1).max(1000000).describe('The YAML to check'),
	}),
	'flows.get': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Revision to show, also of a deleted flow. Left out, the newest',
			),
	}),
	'flows.update': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		revision: z
			.number()
			.int()
			.min(1)
			.describe(
				'The revision this change starts from, from flows.get. When there is a newer one by now, nothing is changed',
			),
		source: z
			.string()
			.min(1)
			.max(1000000)
			.describe('The whole flow in YAML, with the same id and namespace'),
		draft: z
			.boolean()
			.optional()
			.describe(
				'true saves a draft, which may have mistakes. Triggers keep to the last revision that is no draft',
			),
	}),
	'flows.restoreRevision': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		revision: z
			.number()
			.int()
			.min(1)
			.describe('The old revision, from flows.listRevisions'),
	}),
	'flows.delete': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
	}),
	'flows.listDependencies': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		only_downstream: z
			.boolean()
			.optional()
			.describe('true leaves out the flows that this one depends on'),
		all_levels: z
			.boolean()
			.optional()
			.describe('true follows the dependencies of dependencies as well'),
	}),
	'flows.listRevisions': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
	}),
	'flows.deleteRevisions': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		revisions: z
			.array(z.number().int().min(1))
			.min(1)
			.max(100)
			.describe('The old revisions, from flows.listRevisions'),
	}),
	'keyValues.list': z
		.strictObject({
			namespace: namespace.optional().describe('Only this namespace'),
			include_children: z
				.boolean()
				.optional()
				.describe('true also looks in the namespaces below it'),
			q: z.string().min(1).optional().describe('Text in the key'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page, from 1. Left out, 1'),
			size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 25'),
		})
		.refine(
			(v) => v.include_children === undefined || v.namespace !== undefined,
			'include_children needs namespace',
		),
	'logs.search': z
		.strictObject({
			namespace: namespace.optional().describe('Only this namespace'),
			include_children: z
				.boolean()
				.optional()
				.describe('true also looks in the namespaces below it'),
			flow_id: flowId.optional().describe('Only this flow'),
			min_level: z
				.enum(['ERROR', 'WARN', 'INFO', 'DEBUG', 'TRACE'])
				.optional()
				.describe('This level and above'),
			q: z.string().min(1).optional().describe('Text in the message'),
			after: moment.optional().describe('Only logs from this time on'),
			before: moment.optional().describe('Only logs before this time'),
			trigger_id: itemName.optional().describe('Only logs of this trigger'),
			sort: z
				.enum(['newest', 'oldest'])
				.optional()
				.describe('Left out, newest'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page, from 1. Left out, 1'),
			size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 25'),
		})
		.refine(
			(v) => v.include_children === undefined || v.namespace !== undefined,
			'include_children needs namespace',
		)
		.refine(
			(v) =>
				!v.after || !v.before || Date.parse(v.after) < Date.parse(v.before),
			'after has to be before before',
		),
	'logs.listForExecution': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_id: itemName
			.optional()
			.describe('Only this task, by its id in the flow'),
		task_run_id: runId
			.optional()
			.describe('Only this task run, from executions.get'),
		min_level: z
			.enum(['ERROR', 'WARN', 'INFO', 'DEBUG', 'TRACE'])
			.optional()
			.describe('This level and above'),
		q: z.string().min(1).optional().describe('Text in the message'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Lines per page, up to 1000. Left out, 200'),
	}),
	'logs.deleteForExecution': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId
			.optional()
			.describe(
				'Only the logs of this task run. Left out, all logs of the execution',
			),
	}),
	'logs.deleteForFlow': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName
			.optional()
			.describe(
				'Only the logs of this trigger. Left out, all logs of the flow',
			),
	}),
	'metrics.aggregate': z
		.strictObject({
			namespace: namespace.describe('Namespace'),
			flow_id: flowId.describe('Flow, from flows.search'),
			metric: itemName.describe('Metric, from metrics.listNames'),
			task_id: itemName
				.optional()
				.describe('Only this task, by its id in the flow'),
			aggregation: z
				.enum(['sum', 'avg', 'min', 'max'])
				.optional()
				.describe('How values are put together. Left out, sum'),
			start: moment
				.optional()
				.describe('From this time. Left out, 30 days ago'),
			end: moment.optional().describe('Up to this time. Left out, now'),
		})
		.refine(
			(v) => !v.start || !v.end || Date.parse(v.start) < Date.parse(v.end),
			'start has to be before end',
		),
	'metrics.listNames': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
	}),
	'metrics.listForExecution': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_id: itemName
			.optional()
			.describe('Only this task, by its id in the flow'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, up to 1000. Left out, 25'),
	}),
	'namespaces.search': z.strictObject({
		q: z.string().min(1).optional().describe('Text in the name'),
		only_with_flows: z
			.boolean()
			.optional()
			.describe('true leaves out namespaces that have no flows'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, up to 1000. Left out, 25'),
	}),
	'flows.listNamespaceDependencies': z.strictObject({
		namespace: namespace.describe('Namespace'),
	}),
	'files.read': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: filePath.describe('File, starting with /'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Revision, from files.listRevisions. Left out, the newest'),
	}),
	'files.write': z
		.strictObject({
			namespace: namespace.describe('Namespace'),
			path: filePath.describe('File, starting with /'),
			text: z
				.string()
				.min(1)
				.max(5000000)
				.optional()
				.describe('The text to put in the file'),
			file: FileInputSchema.optional().describe(
				'The file, in place of text. An archive is stored as it is',
			),
		})
		.refine(
			(v) => (v.text === undefined) !== (v.file === undefined),
			'Give either text or file',
		),
	'files.move': z.strictObject({
		namespace: namespace.describe('Namespace'),
		from: filePath.describe('File or folder to move'),
		to: filePath.describe('Its new path. Nothing may be there yet'),
	}),
	'files.delete': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: filePath.describe('File, starting with /'),
	}),
	'files.deleteFolder': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: filePath.describe('Folder, starting with /'),
	}),
	'files.listFolder': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: folderPath
			.optional()
			.describe('Folder, starting with /. Left out, the top one'),
	}),
	'files.createFolder': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: filePath.describe('Folder to make, starting with /'),
	}),
	'files.listRevisions': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: filePath.describe('File, starting with /'),
	}),
	'files.search': z.strictObject({
		namespace: namespace.describe('Namespace'),
		q: z.string().min(1).describe('Text in the path'),
	}),
	'files.getInfo': z.strictObject({
		namespace: namespace.describe('Namespace'),
		path: filePath.describe('File or folder, starting with /'),
	}),
	'secrets.listInherited': z.strictObject({
		namespace: namespace.describe('Namespace'),
	}),
	'keyValues.listInherited': z.strictObject({
		namespace: namespace.describe('Namespace'),
	}),
	'keyValues.get': z.strictObject({
		namespace: namespace.describe('Namespace'),
		key: storeKey.describe('Key, from keyValues.list'),
	}),
	'keyValues.set': z.strictObject({
		namespace: namespace.describe('Namespace'),
		key: storeKey.describe('Key'),
		value: z
			.union([
				z.string(),
				z.number(),
				z.boolean(),
				z.array(z.json()),
				z.record(z.string(), z.json()),
			])
			.describe(
				'Text, number, true or false, or a list or object. Text stays text, also when it looks like a date or number',
			),
		description: z
			.string()
			.max(500)
			.regex(/^[ -~]+$/, 'Plain ASCII text, the server takes nothing else here')
			.optional()
			.describe(
				'What it is for. Left out, a description that was there is gone',
			),
		expires_in: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Seconds until it goes away. Left out, it stays, also when the old value had an end',
			),
	}),
	'keyValues.delete': z.strictObject({
		namespace: namespace.describe('Namespace'),
		key: storeKey.describe('Key, from keyValues.list'),
	}),
	'outputs.get': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'outputs.listTasks': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
	}),
	'outputs.getTask': z.strictObject({
		execution_id: runId.describe('Execution, from executions.search'),
		task_run_id: runId.describe('Task run, from outputs.listTasks'),
	}),
	'secrets.list': z
		.strictObject({
			namespace: namespace.optional().describe('Only this namespace'),
			include_children: z
				.boolean()
				.optional()
				.describe('true also looks in the namespaces below it'),
			q: z.string().min(1).optional().describe('Text in the name'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page, from 1. Left out, 1'),
			size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 25'),
		})
		.refine(
			(v) => v.include_children === undefined || v.namespace !== undefined,
			'include_children needs namespace',
		),
	'triggers.createBackfill': z
		.strictObject({
			namespace: namespace.describe('Namespace'),
			flow_id: flowId.describe('Flow, from flows.search'),
			trigger_id: itemName.describe('Trigger, from triggers.search'),
			start: moment.describe('First time to run it for'),
			end: moment.describe('Last time to run it for'),
			inputs: inputs.optional().describe('Values by name for every execution'),
			labels: z
				.array(label)
				.min(1)
				.max(50)
				.optional()
				.describe('Labels for every execution'),
		})
		.refine(
			(v) => !v.start || !v.end || Date.parse(v.start) < Date.parse(v.end),
			'start has to be before end',
		),
	'triggers.deleteBackfill': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName.describe('Trigger, from triggers.search'),
	}),
	'triggers.pauseBackfill': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName.describe('Trigger, from triggers.search'),
	}),
	'triggers.resumeBackfill': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName.describe('Trigger, from triggers.search'),
	}),
	'triggers.search': z
		.strictObject({
			namespace: namespace.optional().describe('Only this namespace'),
			include_children: z
				.boolean()
				.optional()
				.describe('true also looks in the namespaces below it'),
			flow_id: flowId.optional().describe('Only this flow'),
			q: z
				.string()
				.min(1)
				.optional()
				.describe('Text in the id, namespace or flow'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page, from 1. Left out, 1'),
			size: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 25'),
		})
		.refine(
			(v) => v.include_children === undefined || v.namespace !== undefined,
			'include_children needs namespace',
		),
	'triggers.setEnabled': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName.describe('Trigger, from triggers.search'),
		enabled: z.boolean().describe('true switches it on, false off'),
		recover_missed_schedules: z
			.boolean()
			.optional()
			.describe(
				'When it is switched on, true also starts the executions it missed, if the trigger is set up for that. Left out, false',
			),
	}),
	'triggers.listForFlow': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page, from 1. Left out, 1'),
		size: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows per page, up to 1000. Left out, 25'),
	}),
	'triggers.restart': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName.describe('Trigger, from triggers.search'),
	}),
	'triggers.unlock': z.strictObject({
		namespace: namespace.describe('Namespace'),
		flow_id: flowId.describe('Flow, from flows.search'),
		trigger_id: itemName.describe('Trigger, from triggers.search'),
	}),
	'server.getUsage': z.strictObject({
		days: z
			.number()
			.int()
			.min(1)
			.max(30)
			.optional()
			.describe('Count executions of this many days, up to 30. Left out, 1'),
	}),
};

export const kestraEndpointOutputSchemas = {
	'server.getInfo': z.looseObject({
		version: text.nullish(),
		edition: text.nullish(),
		commitDate: text.nullish(),
		isCustomDashboardsEnabled: flag.nullish(),
		systemNamespace: text.nullish(),
		hiddenLabelsPrefixes: z.array(text).nullish(),
		isPluginAutoInstallEnabled: flag.nullish(),
	}),
	'expressions.listFilters': z.array(text),
	'expressions.listFunctions': z.array(
		z.looseObject({
			name: text.nullish(),
			arguments: z
				.array(
					z.looseObject({ name: text.nullish(), defaultValue: text.nullish() }),
				)
				.nullish(),
			deprecated: flag.nullish(),
		}),
	),
	'plugins.list': z.looseObject({
		results: z.array(
			z.looseObject({
				name: text.nullish(),
				title: text.nullish(),
				group: text.nullish(),
				tasks: z
					.array(z.looseObject({ type: text.nullish(), title: text.nullish() }))
					.nullish(),
				triggers: z
					.array(z.looseObject({ type: text.nullish(), title: text.nullish() }))
					.nullish(),
				taskRunners: z
					.array(z.looseObject({ type: text.nullish(), title: text.nullish() }))
					.nullish(),
				charts: z
					.array(z.looseObject({ type: text.nullish(), title: text.nullish() }))
					.nullish(),
				description: text.nullish(),
				version: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'plugins.get': z.looseObject({
		properties: z
			.looseObject({
				$schema: text.nullish(),
				properties: z
					.looseObject({
						assets: z
							.looseObject({
								$ref: text.nullish(),
								description: text.nullish(),
								$dynamic: flag.nullish(),
								$group: text.nullish(),
								$required: flag.nullish(),
							})
							.nullish(),
						level: z
							.looseObject({
								type: text.nullish(),
								enum: z.array(text).nullish(),
								title: text.nullish(),
								default: text.nullish(),
								$dynamic: flag.nullish(),
								$required: flag.nullish(),
							})
							.nullish(),
						message: z
							.looseObject({
								title: text.nullish(),
								description: text.nullish(),
								$dynamic: flag.nullish(),
								anyOf: z
									.array(
										z.looseObject({
											type: text.nullish(),
											items: map.nullish(),
										}),
									)
									.nullish(),
								$required: flag.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				required: z.array(text).nullish(),
				title: text.nullish(),
				description: text.nullish(),
				$examples: z
					.array(
						z.looseObject({
							full: flag.nullish(),
							code: text.nullish(),
							lang: text.nullish(),
							title: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		outputs: open.nullish(),
		definitions: z
			.looseObject({
				'io.kestra.core.models.assets.Custom': z
					.looseObject({
						type: text.nullish(),
						properties: z
							.looseObject({
								id: z
									.looseObject({
										type: text.nullish(),
										minLength: count.nullish(),
										maxLength: count.nullish(),
										anyOf: z.array(map).nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								type: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										markdownDescription: text.nullish(),
										minLength: count.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								assetActions: z
									.looseObject({
										title: text.nullish(),
										description: text.nullish(),
										maxItems: count.nullish(),
										type: text.nullish(),
										items: z.looseObject({ $ref: text.nullish() }).nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								description: z
									.looseObject({
										type: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								displayName: z
									.looseObject({
										type: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								metadata: z
									.looseObject({
										type: text.nullish(),
										default: map.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								namespace: z
									.looseObject({
										type: text.nullish(),
										minLength: count.nullish(),
										maxLength: count.nullish(),
										anyOf: z.array(map).nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								partOf: z
									.looseObject({
										$ref: text.nullish(),
										title: text.nullish(),
										description: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								related: z
									.looseObject({
										title: text.nullish(),
										description: text.nullish(),
										maxItems: count.nullish(),
										type: text.nullish(),
										items: z.looseObject({ $ref: text.nullish() }).nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						required: z.array(text).nullish(),
					})
					.nullish(),
				'io.kestra.core.models.flows.FlowAction': z
					.looseObject({
						type: text.nullish(),
						properties: z
							.looseObject({
								flowId: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										minLength: count.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								namespace: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										minLength: count.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								label: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								when: z
									.looseObject({
										title: text.nullish(),
										description: text.nullish(),
										maxItems: count.nullish(),
										type: text.nullish(),
										items: z.looseObject({ $ref: text.nullish() }).nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						required: z.array(text).nullish(),
					})
					.nullish(),
				'io.kestra.core.models.assets.AssetRelationRef': z
					.looseObject({
						type: text.nullish(),
						properties: z
							.looseObject({
								id: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										minLength: count.nullish(),
										maxLength: count.nullish(),
										pattern: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								namespace: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										minLength: count.nullish(),
										maxLength: count.nullish(),
										pattern: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								role: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										maxLength: count.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						required: z.array(text).nullish(),
						title: text.nullish(),
					})
					.nullish(),
				'io.kestra.core.models.assets.AssetsDeclaration': z
					.looseObject({
						type: text.nullish(),
						properties: z
							.looseObject({
								assetFailureBehavior: z
									.looseObject({
										type: text.nullish(),
										enum: z.array(text).nullish(),
										title: text.nullish(),
										description: text.nullish(),
										$dynamic: flag.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								enableAuto: z
									.looseObject({
										anyOf: z.array(map).nullish(),
										description: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								inputs: open.nullish(),
								outputs: open.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				'io.kestra.core.models.FieldCondition': z
					.looseObject({
						type: text.nullish(),
						properties: z
							.looseObject({
								field: z
									.looseObject({
										type: text.nullish(),
										title: text.nullish(),
										minLength: count.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								operator: z
									.looseObject({
										type: text.nullish(),
										enum: z.array(text).nullish(),
										title: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								value: open.nullish(),
							})
							.nullish(),
						required: z.array(text).nullish(),
						title: text.nullish(),
					})
					.nullish(),
				'io.kestra.core.models.assets.AssetIdentifier': z
					.looseObject({
						type: text.nullish(),
						properties: z
							.looseObject({
								id: z
									.looseObject({
										type: text.nullish(),
										minLength: count.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
								type: z
									.looseObject({
										type: text.nullish(),
										$required: flag.nullish(),
									})
									.nullish(),
							})
							.nullish(),
						required: z.array(text).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'concurrencyLimits.list': z.looseObject({
		results: z.array(
			z.looseObject({
				tenantId: text.nullish(),
				namespace: text.nullish(),
				flowId: text.nullish(),
				running: count.nullish(),
				queued: count.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'concurrencyLimits.get': z.looseObject({
		tenantId: text.nullish(),
		namespace: text.nullish(),
		flowId: text.nullish(),
		running: count.nullish(),
	}),
	'executions.listLatest': z.array(
		z.looseObject({
			id: text.nullish(),
			flowId: text.nullish(),
			namespace: text.nullish(),
			startDate: text.nullish(),
			status: text.nullish(),
		}),
	),
	'executions.getAverageDuration': z.looseObject({
		avgDurationMs: count.nullish(),
		count: count.nullish(),
	}),
	'executions.search': z.looseObject({
		results: z.array(
			z.looseObject({
				id: text.nullish(),
				namespace: text.nullish(),
				flowId: text.nullish(),
				flowRevision: count.nullish(),
				lastTaskRun: z
					.looseObject({ taskId: text.nullish(), attempts: count.nullish() })
					.nullish(),
				labels: z
					.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
					.nullish(),
				originalId: text.nullish(),
				state: z
					.looseObject({
						current: text.nullish(),
						duration: text.nullish(),
						startDate: text.nullish(),
						endDate: text.nullish(),
					})
					.nullish(),
				inputs: open.nullish(),
				parentId: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'executions.get': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				duration: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.delete': z.looseObject({ message: text }).nullable(),
	'executions.cancelApproval': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				duration: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.changeStatus': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				duration: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.forceRun': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		scheduleDate: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
	}),
	'executions.interruptTask': z.looseObject({ message: text }).nullable(),
	'executions.kill': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				duration: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
		trigger: z
			.looseObject({ id: text.nullish(), type: text.nullish() })
			.nullish(),
	}),
	'executions.updateLabels': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				duration: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.pause': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				duration: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.replay': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		parentId: text.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.reschedule': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		scheduleDate: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
	}),
	'executions.restart': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({ current: text.nullish(), startDate: text.nullish() })
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.resume': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.review': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({ current: text.nullish(), startDate: text.nullish() })
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.changeTaskStatus': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							duration: text.nullish(),
							startDate: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.unqueue': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		state: z
			.looseObject({ current: text.nullish(), startDate: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
	}),
	'outputs.downloadFile': FileOutputSchema,
	'outputs.previewFile': z.looseObject({
		extension: text.nullish(),
		type: text.nullish(),
		content: open.nullish(),
		truncated: flag.nullish(),
	}),
	'executions.start': z.looseObject({
		id: text,
		namespace: text.nullish(),
		flowId: text.nullish(),
		flowRevision: count.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		originalId: text.nullish(),
		url: text.nullish(),
		state: z
			.looseObject({
				current: text.nullish(),
				startDate: text.nullish(),
				duration: text.nullish(),
				endDate: text.nullish(),
			})
			.nullish(),
		inputs: open.nullish(),
		variables: open.nullish(),
		taskRunList: z
			.array(
				z.looseObject({
					id: text.nullish(),
					taskId: text.nullish(),
					state: z
						.looseObject({
							current: text.nullish(),
							startDate: text.nullish(),
							duration: text.nullish(),
							endDate: text.nullish(),
						})
						.nullish(),
					attempts: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'executions.checkInputs': z.looseObject({
		inputs: open.nullish(),
		checks: z.array(open).nullish(),
		unknown_inputs: z.array(text).nullish(),
	}),
	'flows.create': z.looseObject({
		id: text,
		namespace: text.nullish(),
		revision: count.nullish(),
		description: text.nullish(),
		disabled: flag.nullish(),
		deleted: flag.nullish(),
		draft: flag.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		concurrency: z
			.looseObject({ limit: count.nullish(), behavior: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		outputs: open.nullish(),
		variables: open.nullish(),
		tasks: z
			.array(z.looseObject({ id: text.nullish(), type: text.nullish() }))
			.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					cron: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'flows.listDeprecated': z.array(open),
	'flows.setEnabled': z.looseObject({
		enabled: flag.nullish(),
		changed: flag.nullish(),
	}),
	'flows.search': z.looseObject({
		results: z.array(
			z.looseObject({
				id: text.nullish(),
				namespace: text.nullish(),
				revision: count.nullish(),
				updated: text.nullish(),
				description: text.nullish(),
				disabled: flag.nullish(),
				deleted: flag.nullish(),
				draft: flag.nullish(),
				labels: z
					.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
					.nullish(),
				concurrency: z
					.looseObject({ limit: count.nullish(), behavior: text.nullish() })
					.nullish(),
				inputs: open.nullish(),
				outputs: open.nullish(),
				tasks: z
					.array(z.looseObject({ id: text.nullish(), type: text.nullish() }))
					.nullish(),
				triggers: z
					.array(
						z.looseObject({
							id: text.nullish(),
							type: text.nullish(),
							cron: text.nullish(),
						}),
					)
					.nullish(),
				variables: open.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'flows.searchSource': z.looseObject({
		results: z.array(
			z.looseObject({
				namespace: text.nullish(),
				id: text.nullish(),
				matches: z
					.array(z.looseObject({ line: count.nullish(), text: text.nullish() }))
					.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'flows.validate': z.array(
		z.looseObject({
			index: count.nullish(),
			outdated: flag.nullish(),
			infos: z.array(open).nullish(),
			errors: z
				.array(
					z.looseObject({
						detail: text.nullish(),
						pointer: text.nullish(),
						path: text.nullish(),
					}),
				)
				.nullish(),
			valid: flag.nullish(),
		}),
	),
	'flows.get': z.looseObject({
		id: text,
		namespace: text.nullish(),
		revision: count.nullish(),
		updated: text.nullish(),
		description: text.nullish(),
		disabled: flag.nullish(),
		deleted: flag.nullish(),
		draft: flag.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		concurrency: z
			.looseObject({ limit: count.nullish(), behavior: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		outputs: open.nullish(),
		variables: open.nullish(),
		tasks: z
			.array(z.looseObject({ id: text.nullish(), type: text.nullish() }))
			.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					cron: text.nullish(),
				}),
			)
			.nullish(),
		source: text.nullish(),
	}),
	'flows.update': z.looseObject({
		id: text,
		namespace: text.nullish(),
		revision: count.nullish(),
		description: text.nullish(),
		disabled: flag.nullish(),
		deleted: flag.nullish(),
		draft: flag.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		concurrency: z
			.looseObject({ limit: count.nullish(), behavior: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		outputs: open.nullish(),
		variables: open.nullish(),
		tasks: z
			.array(z.looseObject({ id: text.nullish(), type: text.nullish() }))
			.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					cron: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'flows.restoreRevision': z.looseObject({
		id: text,
		namespace: text.nullish(),
		revision: count.nullish(),
		description: text.nullish(),
		disabled: flag.nullish(),
		deleted: flag.nullish(),
		draft: flag.nullish(),
		labels: z
			.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
			.nullish(),
		concurrency: z
			.looseObject({ limit: count.nullish(), behavior: text.nullish() })
			.nullish(),
		inputs: open.nullish(),
		outputs: open.nullish(),
		variables: open.nullish(),
		tasks: z
			.array(z.looseObject({ id: text.nullish(), type: text.nullish() }))
			.nullish(),
		triggers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					cron: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'flows.delete': z.looseObject({ message: text }).nullable(),
	'flows.listDependencies': z.looseObject({
		nodes: z
			.array(
				z.looseObject({
					uid: text.nullish(),
					namespace: text.nullish(),
					id: text.nullish(),
				}),
			)
			.nullish(),
		edges: z
			.array(
				z.looseObject({
					source: text.nullish(),
					target: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'flows.listRevisions': z.array(
		z.looseObject({
			revision: count.nullish(),
			updated: text.nullish(),
			description: text.nullish(),
			disabled: flag.nullish(),
			deleted: flag.nullish(),
			draft: flag.nullish(),
		}),
	),
	'flows.deleteRevisions': z.looseObject({ message: text }).nullable(),
	'keyValues.list': z.looseObject({
		results: z.array(
			z.looseObject({
				namespace: text.nullish(),
				key: text.nullish(),
				revision: count.nullish(),
				creationDate: text.nullish(),
				updateDate: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'logs.search': z.looseObject({
		results: z.array(
			z.looseObject({
				namespace: text.nullish(),
				flowId: text.nullish(),
				taskId: text.nullish(),
				executionId: text.nullish(),
				taskRunId: text.nullish(),
				attemptNumber: count.nullish(),
				timestamp: text.nullish(),
				level: text.nullish(),
				message: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'logs.listForExecution': z.array(
		z.looseObject({
			namespace: text.nullish(),
			flowId: text.nullish(),
			taskId: text.nullish(),
			executionId: text.nullish(),
			taskRunId: text.nullish(),
			attemptNumber: count.nullish(),
			timestamp: text.nullish(),
			level: text.nullish(),
			message: text.nullish(),
		}),
	),
	'logs.deleteForExecution': z.looseObject({ message: text }).nullable(),
	'logs.deleteForFlow': z.looseObject({ message: text }).nullable(),
	'metrics.aggregate': z.looseObject({
		groupBy: text.nullish(),
		aggregations: z
			.array(
				z.looseObject({
					value: open.nullish(),
					date: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'metrics.listNames': z.array(text),
	'metrics.listForExecution': z.looseObject({
		results: z.array(
			z.looseObject({
				namespace: text.nullish(),
				flowId: text.nullish(),
				taskId: text.nullish(),
				executionId: text.nullish(),
				taskRunId: text.nullish(),
				type: text.nullish(),
				name: text.nullish(),
				value: open.nullish(),
				timestamp: text.nullish(),
				tags: map.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'namespaces.search': z.looseObject({
		results: z.array(z.looseObject({ id: text.nullish() })),
		total: count.nullish(),
	}),
	'flows.listNamespaceDependencies': z.looseObject({
		nodes: z
			.array(
				z.looseObject({
					uid: text.nullish(),
					namespace: text.nullish(),
					id: text.nullish(),
				}),
			)
			.nullish(),
		edges: z
			.array(
				z.looseObject({
					source: text.nullish(),
					target: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'files.read': FileOutputSchema,
	'files.write': z.looseObject({ message: text }).nullable(),
	'files.move': z.looseObject({ message: text }).nullable(),
	'files.delete': z.looseObject({ message: text }).nullable(),
	'files.deleteFolder': z.looseObject({ message: text }).nullable(),
	'files.listFolder': z.array(
		z.looseObject({
			type: text.nullish(),
			size: count.nullish(),
			fileName: text.nullish(),
			lastModifiedTime: count.nullish(),
			creationTime: count.nullish(),
			metadata: map.nullish(),
		}),
	),
	'files.createFolder': z.looseObject({ message: text }).nullable(),
	'files.listRevisions': z.array(z.looseObject({ revision: count.nullish() })),
	'files.search': z.array(text),
	'files.getInfo': z.looseObject({
		type: text.nullish(),
		size: count.nullish(),
		fileName: text.nullish(),
		lastModifiedTime: count.nullish(),
		creationTime: count.nullish(),
		metadata: map.nullish(),
	}),
	'secrets.listInherited': z.array(
		z.looseObject({
			namespace: text.nullish(),
			names: z.array(text).nullish(),
		}),
	),
	'keyValues.listInherited': z.array(
		z.looseObject({
			namespace: text.nullish(),
			key: text.nullish(),
			revision: count.nullish(),
			description: text.nullish(),
			creationDate: text.nullish(),
			updateDate: text.nullish(),
			expirationDate: text.nullish(),
		}),
	),
	'keyValues.get': z.looseObject({
		type: text.nullish(),
		value: open.nullish(),
		revision: count.nullish(),
		updated: text.nullish(),
	}),
	'keyValues.set': z.looseObject({ message: text }).nullable(),
	'keyValues.delete': z.looseObject({ message: text }).nullable(),
	'outputs.get': map.nullable(),
	'outputs.listTasks': z.array(
		z.looseObject({
			taskId: text.nullish(),
			taskRunId: text.nullish(),
			inline: flag.nullish(),
		}),
	),
	'outputs.getTask': map.nullable(),
	'secrets.list': z.looseObject({
		readOnly: flag.nullish(),
		results: z.array(z.looseObject({ key: text.nullish() })),
		total: count.nullish(),
	}),
	'triggers.createBackfill': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		backfill: z
			.looseObject({
				start: text.nullish(),
				end: text.nullish(),
				currentDate: text.nullish(),
				paused: flag.nullish(),
				inputs: open.nullish(),
				previousNextExecutionDate: text.nullish(),
			})
			.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		kind: text.nullish(),
		evaluatedAt: text.nullish(),
		lastTriggeredDate: text.nullish(),
	}),
	'triggers.deleteBackfill': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		evaluatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		lastTriggeredDate: text.nullish(),
		kind: text.nullish(),
	}),
	'triggers.pauseBackfill': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		backfill: z
			.looseObject({
				start: text.nullish(),
				end: text.nullish(),
				currentDate: text.nullish(),
				paused: flag.nullish(),
				inputs: open.nullish(),
				previousNextExecutionDate: text.nullish(),
			})
			.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		kind: text.nullish(),
		evaluatedAt: text.nullish(),
		lastTriggeredDate: text.nullish(),
	}),
	'triggers.resumeBackfill': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		backfill: z
			.looseObject({
				start: text.nullish(),
				end: text.nullish(),
				currentDate: text.nullish(),
				paused: flag.nullish(),
				inputs: open.nullish(),
				labels: z
					.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
					.nullish(),
				previousNextExecutionDate: text.nullish(),
			})
			.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		kind: text.nullish(),
	}),
	'triggers.search': z.looseObject({
		results: z.array(
			z.looseObject({
				trigger: z
					.looseObject({
						id: text.nullish(),
						type: text.nullish(),
						cron: text.nullish(),
					})
					.nullish(),
				state: z
					.looseObject({
						namespace: text.nullish(),
						flowId: text.nullish(),
						triggerId: text.nullish(),
						updatedAt: text.nullish(),
						disabled: flag.nullish(),
						sourceDisabled: flag.nullish(),
						locked: flag.nullish(),
						kind: text.nullish(),
						nextEvaluationDate: text.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'triggers.setEnabled': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		backfill: z
			.looseObject({
				start: text.nullish(),
				end: text.nullish(),
				currentDate: text.nullish(),
				paused: flag.nullish(),
				inputs: open.nullish(),
				labels: z
					.array(z.looseObject({ key: text.nullish(), value: open.nullish() }))
					.nullish(),
				previousNextExecutionDate: text.nullish(),
			})
			.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		kind: text.nullish(),
	}),
	'triggers.listForFlow': z.looseObject({
		results: z.array(
			z.looseObject({
				namespace: text.nullish(),
				flowId: text.nullish(),
				triggerId: text.nullish(),
				updatedAt: text.nullish(),
				disabled: flag.nullish(),
				sourceDisabled: flag.nullish(),
				locked: flag.nullish(),
				kind: text.nullish(),
				nextEvaluationDate: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'triggers.restart': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		evaluatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		lastTriggeredDate: text.nullish(),
		kind: text.nullish(),
	}),
	'triggers.unlock': z.looseObject({
		namespace: text.nullish(),
		flowId: text.nullish(),
		triggerId: text.nullish(),
		updatedAt: text.nullish(),
		evaluatedAt: text.nullish(),
		nextEvaluationDate: text.nullish(),
		disabled: flag.nullish(),
		sourceDisabled: flag.nullish(),
		locked: flag.nullish(),
		lastTriggeredDate: text.nullish(),
		kind: text.nullish(),
	}),
	'server.getUsage': z.looseObject({
		flows: open.nullish(),
		executions: open.nullish(),
	}),
};
