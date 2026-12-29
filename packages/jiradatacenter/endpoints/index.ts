import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { responseBytes, scrubOutput, send, storedValue } from '../client';
import type { JiraDatacenterContext } from '../index';

const acknowledgement = z.object({
	ok: z.literal(true),
	status: z.number(),
	responseVerified: z.literal(false).optional(),
	response: z.unknown().optional(),
});
type Request = Parameters<typeof send>[1];
type Risk = 'read' | 'write' | 'destructive';

function actionableIssues(
	issues: readonly z.core.$ZodIssue[],
): z.core.$ZodIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union') return [issue];
		const nested = issue.errors
			.flat()
			.filter(
				(entry) => entry.code === 'unrecognized_keys' || entry.path.length > 0,
			);
		return nested.length
			? actionableIssues(nested).map((entry) => ({
					...entry,
					path: [...issue.path, ...entry.path],
				}))
			: [issue];
	});
}

function issueSummary(error: z.ZodError) {
	return actionableIssues(error.issues)
		.slice(0, 5)
		.map((issue) => {
			// Unknown input keys and keys in caller-defined JSON are arbitrary text.
			const path = issue.path.filter(
				(part) =>
					typeof part === 'number' || /^[a-z_]{1,32}$/.test(String(part)),
			);
			return `${path.join('.') || 'input'}: ${issue.code === 'unrecognized_keys' ? 'contains unknown fields' : issue.message}`;
		})
		.join(', ');
}

async function decode(response: Response): Promise<unknown> {
	const bytes = await responseBytes(response);
	if (!bytes.byteLength) return undefined;
	const text = Buffer.from(bytes).toString('utf8');
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: Risk,
	description: string,
	input: Input,
	documented: Output,
	wire: (input: z.output<Input>) => Request,
) {
	const output = z.union([documented, acknowledgement]);
	const endpoint: CorsairEndpoint<
		JiraDatacenterContext,
		z.input<Input>,
		z.output<Output> | z.output<typeof acknowledgement>
	> = async (ctx, raw) => {
		const valid = input.safeParse(raw ?? {});
		if (!valid.success)
			throw new Error(
				`Invalid Jira Data Center input for ${id}. ${issueSummary(valid.error)}`,
			);
		const request = wire(valid.data);
		const baseUrl =
			(await storedValue(() => ctx.keys?.get_base_url?.())) ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.baseUrl
				: undefined);
		if (!baseUrl)
			throw new Error(
				'Configure the HTTPS base URL for this Jira Data Center account',
			);
		const response = await send({ key: ctx.key, baseUrl }, request);
		const secrets = [ctx.key];
		let data: unknown;
		let readable = true;
		try {
			const decoded = await decode(response);
			data = scrubOutput(decoded, secrets);
		} catch (error) {
			if (riskLevel === 'read') {
				const reason =
					error instanceof Error &&
					error.message === 'Jira Data Center response exceeds the 25 MiB limit'
						? error.message
						: 'The Jira Data Center response could not be decoded';
				throw new Error(reason);
			}
			readable = false;
		}
		const parsed = documented.safeParse(data);
		const accepted = { ok: true as const, status: response.status };
		let result: z.output<Output> | z.output<typeof acknowledgement>;
		if (parsed.success) {
			result = parsed.data;
		} else if (data === undefined && readable) {
			result = accepted;
		} else if (riskLevel !== 'read') {
			result = {
				...accepted,
				responseVerified: false,
				...(data === undefined
					? {}
					: { response: scrubOutput(data, secrets, true) }),
			};
		} else {
			throw new Error(
				`Jira Data Center ${id} response did not match its documented schema. ${issueSummary(parsed.error)}`,
			);
		}

		return result;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z
	.string()
	.min(1)
	.max(255)
	.refine((value) => value !== '.' && value !== '..');
const text = z.string().min(1);
const fields = z.record(z.string(), z.unknown());
const fieldNames = z.array(text).max(200);
const none = z.strictObject({});
const issueInput = z.strictObject({ issue: id });
const projectInput = z.strictObject({ project: id });
const commentInput = z.strictObject({ ...issueInput.shape, commentId: id });
const worklogInput = z.strictObject({ ...issueInput.shape, worklogId: id });
const page = {
	startAt: z.int().min(0).optional(),
	maxResults: z.int().min(1).optional(),
};
const pageShape = {
	startAt: z.number(),
	maxResults: z.number(),
	total: z.number(),
};
const expand = z.string().optional();
const named = z.looseObject({
	id: z.union([z.string(), z.number()]),
	name: z.string(),
});
const issue = z.looseObject({
	id: z.string(),
	key: z.string(),
	fields: fields.optional(),
});
const project = z.looseObject({
	id: z.union([z.string(), z.number()]),
	key: z.string(),
	name: z.string(),
});
const comment = z.looseObject({ id: z.string(), body: z.string() });
const worklog = z.looseObject({ id: z.string(), timeSpentSeconds: z.number() });
const link = z.looseObject({
	id: z.string(),
	type: z.looseObject({ name: z.string() }),
});
const visibility = z
	.strictObject({ type: z.enum(['group', 'role']), value: text })
	.optional();
const commentBody = { body: text, visibility };
const editableIssue = z
	.strictObject({
		fields: fields.optional(),
		update: z.record(z.string(), z.array(fields)).optional(),
	})
	.refine(
		(value) => !!value.fields || !!value.update,
		'Provide fields or update operations',
	);
const issuePath = (input: { issue: string }) =>
	`/issue/${encodeURIComponent(input.issue)}`;
const projectPath = (input: { project: string }) =>
	`/project/${encodeURIComponent(input.project)}`;
const commentPath = (input: z.output<typeof commentInput>) =>
	`${issuePath(input)}/comment/${encodeURIComponent(input.commentId)}`;
const worklogPath = (input: z.output<typeof worklogInput>) =>
	`${issuePath(input)}/worklog/${encodeURIComponent(input.worklogId)}`;

const operations = {
	'instance.getServerInfo': operation(
		'instance.getServerInfo',
		'read',
		'Read the Jira version and instance information.',
		none,
		z.looseObject({ version: z.string(), baseUrl: z.string() }),
		() => ({ method: 'GET', path: '/serverInfo' }),
	),
	'instance.getCurrentUser': operation(
		'instance.getCurrentUser',
		'read',
		'Get the PAT owner\u2019s Jira username and profile metadata.',
		none,
		z.looseObject({ name: z.string(), active: z.boolean() }),
		() => ({ method: 'GET', path: '/myself' }),
	),
	'projects.list': operation(
		'projects.list',
		'read',
		'List projects visible to the current Jira account.',
		z.strictObject({
			includeArchived: z.boolean().optional(),
			recent: z.int().min(0).optional(),
			expand,
		}),
		z.array(project),
		(input) => ({ method: 'GET', path: '/project', query: input }),
	),
	'projects.get': operation(
		'projects.get',
		'read',
		'Get one project by key or numeric ID.',
		z.strictObject({ ...projectInput.shape, expand }),
		project,
		(input) => ({
			method: 'GET',
			path: projectPath(input),
			errorPath: '/project/:project',
			query: { expand: input.expand },
		}),
	),
	'projects.listComponents': operation(
		'projects.listComponents',
		'read',
		'List a project\u2019s components.',
		projectInput,
		z.array(named),
		(input) => ({
			method: 'GET',
			path: `${projectPath(input)}/components`,
			errorPath: '/project/:project/components',
		}),
	),
	'projects.listVersions': operation(
		'projects.listVersions',
		'read',
		'List a project\u2019s versions.',
		projectInput,
		z.array(named),
		(input) => ({
			method: 'GET',
			path: `${projectPath(input)}/versions`,
			errorPath: '/project/:project/versions',
		}),
	),
	'projects.listStatuses': operation(
		'projects.listStatuses',
		'read',
		'List a project\u2019s statuses.',
		projectInput,
		z.array(z.looseObject({ id: z.string(), statuses: z.array(named) })),
		(input) => ({
			method: 'GET',
			path: `${projectPath(input)}/statuses`,
			errorPath: '/project/:project/statuses',
		}),
	),
	'issues.get': operation(
		'issues.get',
		'read',
		'Get an issue\u2019s visible fields by issue key or ID.',
		z.strictObject({
			...issueInput.shape,
			fields: fieldNames.optional(),
			expand,
			properties: fieldNames.optional(),
		}),
		issue,
		(input) => ({
			method: 'GET',
			path: issuePath(input),
			errorPath: '/issue/:issue',
			query: {
				fields: input.fields?.join(','),
				expand: input.expand,
				properties: input.properties?.join(','),
			},
		}),
	),
	'issues.search': operation(
		'issues.search',
		'read',
		'Search Jira issues with JQL and return the page counters and issue list.',
		z.strictObject({
			jql: text,
			fields: fieldNames.optional(),
			expand: fieldNames.optional(),
			validateQuery: z.boolean().optional(),
			...page,
		}),
		z.looseObject({ ...pageShape, issues: z.array(issue) }),
		(input) => ({ method: 'POST', path: '/search', body: input }),
	),
	'issues.getEditMetadata': operation(
		'issues.getEditMetadata',
		'read',
		'Get fields and allowed values for the current issue and user.',
		issueInput,
		z.looseObject({ fields }),
		(input) => ({
			method: 'GET',
			path: `${issuePath(input)}/editmeta`,
			errorPath: '/issue/:issue/editmeta',
		}),
	),
	'issues.create': operation(
		'issues.create',
		'destructive',
		'Create an issue with project, issue type, summary, and any required instance-specific fields.',
		z.strictObject({
			fields: z.looseObject({
				project: z.union([z.strictObject({ key: id }), z.strictObject({ id })]),
				issuetype: z.union([
					z.strictObject({ id }),
					z.strictObject({ name: text }),
				]),
				summary: text,
				description: z.string().optional(),
			}),
		}),
		issue,
		(input) => ({ method: 'POST', path: '/issue', body: input }),
	),
	'issues.update': operation(
		'issues.update',
		'destructive',
		'Update issue fields or apply Jira field operations. Jira can send notifications.',
		z.strictObject({
			...issueInput.shape,
			changes: editableIssue,
			notifyUsers: z.boolean().optional(),
		}),
		acknowledgement,
		(input) => ({
			method: 'PUT',
			path: issuePath(input),
			errorPath: '/issue/:issue',
			query: { notifyUsers: input.notifyUsers },
			body: input.changes,
		}),
	),
	'issues.delete': operation(
		'issues.delete',
		'destructive',
		'Permanently delete an issue. Optionally delete its subtasks too.',
		z.strictObject({
			...issueInput.shape,
			deleteSubtasks: z.boolean().optional(),
		}),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: issuePath(input),
			errorPath: '/issue/:issue',
			query: { deleteSubtasks: input.deleteSubtasks },
		}),
	),
	'issues.assign': operation(
		'issues.assign',
		'destructive',
		'Assign an issue by Jira username. Use null to unassign it.',
		z.strictObject({ ...issueInput.shape, name: text.nullable() }),
		acknowledgement,
		(input) => ({
			method: 'PUT',
			path: `${issuePath(input)}/assignee`,
			errorPath: '/issue/:issue/assignee',
			body: { name: input.name },
		}),
	),
	'issues.listTransitions': operation(
		'issues.listTransitions',
		'read',
		'List applicable workflow transitions for the issue.',
		z.strictObject({
			...issueInput.shape,
			transitionId: id.optional(),
			expand,
		}),
		z.looseObject({ transitions: z.array(named) }),
		(input) => ({
			method: 'GET',
			path: `${issuePath(input)}/transitions`,
			errorPath: '/issue/:issue/transitions',
			query: { transitionId: input.transitionId, expand: input.expand },
		}),
	),
	'issues.transition': operation(
		'issues.transition',
		'destructive',
		'Apply a workflow transition and supply any required fields.',
		z.strictObject({
			...issueInput.shape,
			transitionId: id,
			fields: fields.optional(),
			update: z.record(z.string(), z.array(fields)).optional(),
		}),
		acknowledgement,
		(input) => ({
			method: 'POST',
			path: `${issuePath(input)}/transitions`,
			errorPath: '/issue/:issue/transitions',
			body: {
				transition: { id: input.transitionId },
				fields: input.fields,
				update: input.update,
			},
		}),
	),
	'comments.list': operation(
		'comments.list',
		'read',
		'List issue comments along with the current page and total count.',
		z.strictObject({
			...issueInput.shape,
			...page,
			expand,
			orderBy: z.enum(['created', '-created', '+created']).optional(),
		}),
		z.looseObject({ ...pageShape, comments: z.array(comment) }),
		(input) => ({
			method: 'GET',
			path: `${issuePath(input)}/comment`,
			errorPath: '/issue/:issue/comment',
			query: {
				startAt: input.startAt,
				maxResults: input.maxResults,
				expand: input.expand,
				orderBy: input.orderBy,
			},
		}),
	),
	'comments.get': operation(
		'comments.get',
		'read',
		'Get a comment by issue and comment IDs.',
		z.strictObject({ ...commentInput.shape, expand }),
		comment,
		(input) => ({
			method: 'GET',
			path: commentPath(input),
			errorPath: '/issue/:issue/comment/:id',
			query: { expand: input.expand },
		}),
	),
	'comments.create': operation(
		'comments.create',
		'destructive',
		'Add a plain-text or Jira wiki markup comment. Jira can notify watchers.',
		z.strictObject({ ...issueInput.shape, ...commentBody, expand }),
		comment,
		(input) => ({
			method: 'POST',
			path: `${issuePath(input)}/comment`,
			errorPath: '/issue/:issue/comment',
			query: { expand: input.expand },
			body: { body: input.body, visibility: input.visibility },
		}),
	),
	'comments.update': operation(
		'comments.update',
		'destructive',
		'Replace a comment\u2019s text and optionally set its role or group visibility.',
		z.strictObject({ ...commentInput.shape, ...commentBody, expand }),
		comment,
		(input) => ({
			method: 'PUT',
			path: commentPath(input),
			errorPath: '/issue/:issue/comment/:id',
			query: { expand: input.expand },
			body: { body: input.body, visibility: input.visibility },
		}),
	),
	'comments.delete': operation(
		'comments.delete',
		'destructive',
		'Permanently delete an issue comment.',
		commentInput,
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: commentPath(input),
			errorPath: '/issue/:issue/comment/:id',
		}),
	),
	'worklogs.list': operation(
		'worklogs.list',
		'read',
		'Get worklogs associated with an issue and its returned page counters.',
		issueInput,
		z.looseObject({ ...pageShape, worklogs: z.array(worklog) }),
		(input) => ({
			method: 'GET',
			path: `${issuePath(input)}/worklog`,
			errorPath: '/issue/:issue/worklog',
		}),
	),
	'worklogs.get': operation(
		'worklogs.get',
		'read',
		'Get a single worklog by issue and worklog IDs.',
		worklogInput,
		worklog,
		(input) => ({
			method: 'GET',
			path: worklogPath(input),
			errorPath: '/issue/:issue/worklog/:id',
		}),
	),
	'worklogs.create': operation(
		'worklogs.create',
		'destructive',
		'Record time spent and apply the selected Jira estimate adjustment.',
		z.strictObject({
			...issueInput.shape,
			timeSpentSeconds: z.int().min(1),
			started: z.string().optional(),
			comment: z.string().optional(),
			visibility,
			adjustEstimate: z.enum(['auto', 'leave', 'new', 'manual']).optional(),
			newEstimate: text.optional(),
			reduceBy: text.optional(),
		}),
		worklog,
		(input) => ({
			method: 'POST',
			path: `${issuePath(input)}/worklog`,
			errorPath: '/issue/:issue/worklog',
			query: {
				adjustEstimate: input.adjustEstimate,
				newEstimate: input.newEstimate,
				reduceBy: input.reduceBy,
			},
			body: {
				timeSpentSeconds: input.timeSpentSeconds,
				started: input.started,
				comment: input.comment,
				visibility: input.visibility,
			},
		}),
	),
	'worklogs.delete': operation(
		'worklogs.delete',
		'destructive',
		'Permanently delete a worklog and leave the issue estimate unchanged.',
		worklogInput,
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: worklogPath(input),
			errorPath: '/issue/:issue/worklog/:id',
			query: { adjustEstimate: 'leave' },
		}),
	),
	'metadata.listFields': operation(
		'metadata.listFields',
		'read',
		'List Jira fields visible to the authenticated app.',
		none,
		z.array(z.looseObject({ id: z.string(), name: z.string() })),
		() => ({ method: 'GET', path: '/field' }),
	),
	'metadata.listIssueTypes': operation(
		'metadata.listIssueTypes',
		'read',
		'List Jira issuetypes visible to the authenticated app.',
		none,
		z.array(named),
		() => ({ method: 'GET', path: '/issuetype' }),
	),
	'metadata.listPriorities': operation(
		'metadata.listPriorities',
		'read',
		'List Jira priorities visible to the authenticated app.',
		none,
		z.array(named),
		() => ({ method: 'GET', path: '/priority' }),
	),
	'metadata.listStatuses': operation(
		'metadata.listStatuses',
		'read',
		'List Jira statuses visible to the authenticated app.',
		none,
		z.array(named),
		() => ({ method: 'GET', path: '/status' }),
	),
	'metadata.listLinkTypes': operation(
		'metadata.listLinkTypes',
		'read',
		'List Jira linktypes visible to the authenticated app.',
		none,
		z.looseObject({ issueLinkTypes: z.array(named) }),
		() => ({ method: 'GET', path: '/issueLinkType' }),
	),
	'links.get': operation(
		'links.get',
		'read',
		'Get a relationship between Jira issues by link ID.',
		z.strictObject({ linkId: id }),
		link,
		(input) => ({
			method: 'GET',
			path: `/issueLink/${encodeURIComponent(input.linkId)}`,
			errorPath: '/issueLink/:id',
		}),
	),
	'links.create': operation(
		'links.create',
		'destructive',
		'Link two issues with a configured Jira relationship type.',
		z.strictObject({ inwardKey: id, outwardKey: id, type: text }),
		acknowledgement,
		(input) => ({
			method: 'POST',
			path: '/issueLink',
			body: {
				inwardIssue: { key: input.inwardKey },
				outwardIssue: { key: input.outwardKey },
				type: { name: input.type },
			},
		}),
	),
	'links.delete': operation(
		'links.delete',
		'destructive',
		'Remove an issue relationship by link ID.',
		z.strictObject({ linkId: id }),
		acknowledgement,
		(input) => ({
			method: 'DELETE',
			path: `/issueLink/${encodeURIComponent(input.linkId)}`,
			errorPath: '/issueLink/:id',
		}),
	),
} as const;
export const jiradatacenterEndpoints = {
	instance: {
		getServerInfo: operations['instance.getServerInfo'].endpoint,
		getCurrentUser: operations['instance.getCurrentUser'].endpoint,
	},
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
		listComponents: operations['projects.listComponents'].endpoint,
		listVersions: operations['projects.listVersions'].endpoint,
		listStatuses: operations['projects.listStatuses'].endpoint,
	},
	issues: {
		get: operations['issues.get'].endpoint,
		search: operations['issues.search'].endpoint,
		getEditMetadata: operations['issues.getEditMetadata'].endpoint,
		create: operations['issues.create'].endpoint,
		update: operations['issues.update'].endpoint,
		delete: operations['issues.delete'].endpoint,
		assign: operations['issues.assign'].endpoint,
		listTransitions: operations['issues.listTransitions'].endpoint,
		transition: operations['issues.transition'].endpoint,
	},
	comments: {
		list: operations['comments.list'].endpoint,
		get: operations['comments.get'].endpoint,
		create: operations['comments.create'].endpoint,
		update: operations['comments.update'].endpoint,
		delete: operations['comments.delete'].endpoint,
	},
	worklogs: {
		list: operations['worklogs.list'].endpoint,
		get: operations['worklogs.get'].endpoint,
		create: operations['worklogs.create'].endpoint,
		delete: operations['worklogs.delete'].endpoint,
	},
	metadata: {
		listFields: operations['metadata.listFields'].endpoint,
		listIssueTypes: operations['metadata.listIssueTypes'].endpoint,
		listPriorities: operations['metadata.listPriorities'].endpoint,
		listStatuses: operations['metadata.listStatuses'].endpoint,
		listLinkTypes: operations['metadata.listLinkTypes'].endpoint,
	},
	links: {
		get: operations['links.get'].endpoint,
		create: operations['links.create'].endpoint,
		delete: operations['links.delete'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const jiradatacenterEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const jiradatacenterEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const jiradatacenterEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const jiradatacenterEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
