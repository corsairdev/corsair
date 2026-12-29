import { routes } from './endpoints/routes';
import type { Problem, Raw, Route } from './transport';
import { before, notSent, run } from './transport';
import { inTurn, inTurnAll } from './turns';

type Id = keyof typeof routes;
type Loose = Record<string, Raw>;

/** The error codes of awork that say more than the status, in our own words. */
const MEANS: Record<string, string> = {
	'workspaceid-missing': 'the API key or the sign-in was not accepted',
	unauthorized:
		'this user may not do that in awork, or the connection lacks the access for it',
	'not-found': 'there is no such record, or this user cannot see it',
	'entity-archived': 'the record is archived',
	'duplication-violation': 'there is already one with this value',
	'already-exist-error': 'it is already there',
	'database-commit': 'awork could not save it',
	'concurrency-violation': 'someone else changed it at the same moment',
	'date-dependency':
		'two dates do not fit together, such as a start after the end',
	'date-out-of-range': 'a date is out of range',
	'value-out-of-range': 'a value is out of range',
	'invalid-operation': 'the record does not allow this change',
	'invalid-model': 'a value was not accepted',
	'validation-failed': 'a value was not accepted',
	'illegal-property-transition': 'a value cannot change this way',
	'invalid-filter-or-order': 'filterby or orderby was not understood',
	'invalid-batch-operation': 'the records cannot be changed together',
	'deactivated-user': 'the person is deactivated',
	'request-body-too-large': 'the file is too large',
	'insufficient-subscription-level': 'the awork plan does not include this',
	'insufficient-seats': 'the awork plan has no free seat left',
	'server-error': 'the server had a fault',
};

// The descriptions of a refusal can hold names, so only its code and its field names are used.
export function problem(status: number, body: Raw): Problem {
	const { code, validationErrors } = Object(body);
	const known =
		typeof code === 'string' && Object.hasOwn(MEANS, code) ? code : undefined;
	const lacksAccess =
		status === 401 && Boolean(code) && code !== 'workspaceid-missing';
	return {
		text:
			known !== undefined
				? MEANS[known]
				: status === 401 && !lacksAccess
					? 'the API key or the sign-in was not accepted'
					: undefined,
		code: known,
		fields:
			Array.isArray(validationErrors) &&
			validationErrors.map((one) => Object(one).property),
		// awork says 401 to a user without the right as well, always with a code. Their key
		// still works, so they must not be asked to connect again.
		...(lacksAccess && { status: 403 }),
	};
}

export function target(resolved: string) {
	const { key } = JSON.parse(resolved);
	return {
		base: 'https://api.awork.com/api/v1',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
}

/**
 * awork replaces the whole record on an update. These are the fields it would clear or reset
 * when they are missing, so they are read first and sent along.
 */
const KEEPS: Partial<Record<Id, readonly string[]>> = {
	'projects.update': [
		'name',
		'isPrivate',
		'description',
		'startDate',
		'dueDate',
		'companyId',
		'timeBudget',
		'isBillableByDefault',
		'projectTypeId',
		'color',
		'deductNonBillableHours',
		'isProjectKeyVisible',
	],
	'tasks.update': [
		'name',
		'description',
		'isPrio',
		'startOn',
		'dueOn',
		'laneOrder',
		'plannedDuration',
		'primaryTaskListId',
		'deriveDatesFromSubtasks',
	],
	'milestones.update': ['name', 'color', 'dueDate'],
	'taskLists.update': ['name', 'plannedDuration'],
	'tasks.updateChecklistItem': ['name', 'isDone', 'order'],
	// Without userId, awork would make the comment one of the user behind the connection.
	'projects.updateComment': ['message', 'userId', 'previews'],
	'tasks.updateComment': ['message', 'userId', 'previews'],
	'companies.update': ['name', 'description', 'industry'],
	'companies.updateContact': [
		'label',
		'value',
		'type',
		'subType',
		'addressLine1',
		'addressLine2',
		'zipCode',
		'city',
		'state',
		'country',
		'isAddress',
	],
	'timeEntries.update': [
		'isBillable',
		'isBilled',
		'taskId',
		'projectId',
		'note',
		'timezone',
		'typeOfWorkId',
		'userId',
	],
};

/** The arguments that awork wants in another form. The input schema of their operation has checked them. */
type Given = {
	taskIds: string[];
	statusId: string;
	names: string[];
	projectId?: string;
	taskListIds?: string[];
	openTasks: keyof typeof OPEN_TASKS;
	moveToTaskListId?: string;
	projects: keyof typeof PROJECTS;
	moveToCompanyId?: string;
	timeEntryIds: string[];
	type: string;
	start?: string;
	end?: string;
	duration?: number;
};
const OPEN_TASKS = {
	done: 'task-to-done',
	keep: 'task-remove',
	move: 'task-move',
	delete: 'task-delete',
};
const PROJECTS = {
	keep: 'delete-only-company',
	move: 'move',
	deleteButKeepTime: 'delete-all-without-timeentries',
	deleteAll: 'delete-all',
};

/** What an invoice is made from. */
const PAID = ['start', 'end', 'duration', 'projectId', 'isBillable'];

/** awork keeps the day and the time of day in two fields. */
function at(name: 'start' | 'end', time: number) {
	const text = new Date(time).toISOString();
	return {
		[`${name}DateUtc`]: `${text.slice(0, 19)}Z`,
		[`${name}TimeUtc`]: text.slice(11, 19),
	};
}
function moment(day: Raw, time: Raw) {
	const found = Date.parse(
		`${String(day).slice(0, 10)}T${String(time).slice(0, 8)}Z`,
	);
	return Number.isNaN(found) ? undefined : found;
}

/** When a time entry was, after a change of its start, its end or its length. */
function timing(
	now: Loose,
	{ start, end, duration }: Given,
	stop: (why: string) => never,
) {
	const { startDateUtc, startTimeUtc, endDateUtc, endTimeUtc } = now;
	const from = moment(startDateUtc, startTimeUtc);
	const to = moment(endDateUtc, endTimeUtc);
	const begin = start === undefined ? undefined : Date.parse(start);
	const close = end === undefined ? undefined : Date.parse(end);
	// That can be a paused timer. Sent back with its length, awork would take it as finished.
	if (
		!endDateUtc &&
		now.duration &&
		(begin === undefined || close === undefined)
	)
		return stop(
			'it has a length and no end, as a paused timer can have, and this would end it. Use timer.stop first, or give start and end',
		);
	if (begin === undefined && close === undefined && duration === undefined)
		return {
			startDateUtc,
			startTimeUtc,
			endDateUtc,
			endTimeUtc,
			// awork takes a start and an end, or one of them and a length. It keeps the breaks itself.
			...(from === undefined || to === undefined
				? { duration: now.duration }
				: {}),
		};
	if (!endDateUtc && !now.duration) {
		if (begin === undefined || close !== undefined || duration !== undefined)
			return stop(
				'its timer still runs, so only the start can change. timer.stop ends it',
			);
		return { ...at('start', begin), duration: now.duration };
	}
	if (duration !== undefined)
		return {
			...(begin !== undefined
				? at('start', begin)
				: close !== undefined
					? at('end', close)
					: { startDateUtc, startTimeUtc }),
			duration,
		};
	if (close !== undefined) {
		const first = begin ?? from;
		if (first === undefined)
			return stop('it has no time of day for its start. Give start too');
		if (close <= first) return stop('end has to be after its start');
		return { ...at('start', first), ...at('end', close) };
	}
	// Only the start is new: the end moves along, so breaks and length stay.
	if (from !== undefined && to !== undefined)
		return { ...at('start', begin!), ...at('end', begin! + to - from) };
	return { ...at('start', begin!), duration: now.duration };
}

/** The body of a request, where it is not simply the arguments. */
function form(id: Id, args: Loose): Raw {
	const given = args as Given;
	switch (id) {
		case 'projects.addTags':
		case 'tasks.addTags':
			return args.tags;
		case 'projects.removeTags':
		case 'tasks.removeTags':
			return given.names.map((name) => ({ name }));
		case 'projects.setCustomFields':
		case 'tasks.setCustomFields':
			return args.values;
		case 'tasks.setAssignees':
			return args.userIds;
		case 'tasks.setStatus':
			return given.taskIds.map((taskId) => ({
				taskId,
				statusId: given.statusId,
			}));
		case 'taskLists.addTasks':
			return given.taskIds.map((taskId) => ({ taskId }));
		case 'taskLists.removeTasks':
			return args.taskIds;
		case 'taskLists.archive':
			return {
				isArchived: true,
				taskOperation: OPEN_TASKS[given.openTasks],
				taskListId: given.moveToTaskListId,
				deleteTimeTrackings: args.deleteTimeTrackings,
			};
		case 'taskLists.restore':
			return { isArchived: false };
		case 'companies.delete':
			return {
				deleteOperation: PROJECTS[given.projects],
				moveToCompany: given.moveToCompanyId,
			};
		case 'companies.addContact': {
			const { companyId: _, ...rest } = args;
			return { ...rest, isAddress: given.type === 'address' };
		}
		case 'timeEntries.setBilled':
		case 'timeEntries.setBillable':
			return { ...args, requireAllTimeEntries: true };
		case 'tasks.create': {
			const { projectId, taskListIds: _, ...rest } = args;
			return {
				...rest,
				baseType: projectId === undefined ? 'private' : 'projecttask',
				entityId: projectId,
				lists: given.taskListIds?.map((listId) => ({ id: listId })),
			};
		}
		case 'timeEntries.create': {
			const { start: _, end: _e, ...rest } = args;
			return {
				...rest,
				...at('start', Date.parse(given.start!)),
				...(given.end !== undefined && at('end', Date.parse(given.end))),
			};
		}
		default:
			return undefined;
	}
}

/** The answer to a change of several time entries, when it changed all of them. */
function allOf(id: Id, given: readonly string[], result: Raw) {
	const { ids } = Object(Object(result).ok);
	const done = new Set(
		(Array.isArray(ids) ? ids : []).map((one) => String(one).toLowerCase()),
	);
	const left = given.filter((one) => !done.has(one.toLowerCase()));
	if (left.length)
		throw new Error(
			`awork ${id}: awork changes all time entries or none, and did not accept ${left.length} of them, such as ${left.slice(0, 5).join(', ')}. Check the outcome before retrying.`,
		);
	return result;
}

export async function send(resolved: string, id: Id, args: Loose) {
	const route: Route = routes[id];
	const account = target(resolved);
	const call = (how: Route, sent: Loose) =>
		run(id, how, account, sent, problem);
	const whole = (body: Raw) =>
		call({ ...route, body: 'json', whole: true }, { ...args, body });
	const stop = (why: string): never => {
		throw notSent(`awork ${id}: ${why}. Nothing was changed.`);
	};
	const keeps = KEEPS[id];
	if (keeps)
		return inTurn('awork', id, route, args, async () => {
			const read = async (): Promise<Loose> =>
				Object(
					await before(() =>
						call(
							{ ...route, method: 'GET', body: undefined, riskLevel: 'read' },
							args,
						),
					),
				);
			const change = (now: Loose) => {
				const own = args[/\{(\w+)\}$/.exec(route.path)![1]!];
				if (String(now.id).toLowerCase() !== String(own).toLowerCase())
					return stop('the record as it is now could not be read');
				const inPath = new Set(
					[...route.path.matchAll(/\{(\w+)\}/g)].map(([, name]) => name),
				);
				const changes = Object.fromEntries(
					Object.entries(args).filter(
						([name, value]) => !inPath.has(name) && value !== undefined,
					),
				);
				const body: Loose = {
					...Object.fromEntries(keeps.map((name) => [name, now[name]])),
					...changes,
				};
				// awork hides the details of a company that another workspace shares, so they would be lost.
				if (id === 'companies.update' && now.isExternal === true)
					return stop('the company belongs to another workspace');
				if (id === 'projects.update' && now.isRetainer === true) {
					if (args.timeBudget !== undefined)
						return stop(
							'the time budget of a retainer project comes from its retainers',
						);
					body.timeBudget = undefined;
				}
				if (
					id === 'projects.update' &&
					args.isPrivate === true &&
					now.isPrivate !== true &&
					Number(now.trackedDuration) > 0
				)
					return stop(
						'awork can delete the tracked time of a public project that becomes private. Move its time entries to another project first',
					);
				if (id === 'timeEntries.update') {
					if (
						now.isBilled === true &&
						args.isBilled === undefined &&
						PAID.some((name) => args[name] !== undefined)
					)
						return stop(
							'it was invoiced already. Give isBilled too: true if it stays invoiced, false if it has to be invoiced again',
						);
					if (
						now.taskId &&
						args.taskId === undefined &&
						args.projectId !== undefined &&
						String(args.projectId).toLowerCase() !==
							String(now.projectId).toLowerCase()
					)
						return stop(
							'it belongs to a task of the project it is in. Give taskId too: a task of the new project, or null',
						);
					for (const name of ['start', 'end', 'duration']) delete body[name];
					Object.assign(body, timing(now, args as Given, stop));
				}
				return whole(body);
			};
			const now = await read();
			// A timer stops through its person. Until this entry has an end, that must not happen
			// between the look at it and the change, or the change would undo the stop.
			if (id === 'timeEntries.update' && !now.endDateUtc && now.userId)
				return inTurnAll('awork', 'timer', [String(now.userId)], async () =>
					change(await read()),
				);
			return change(now);
		});
	if (id.startsWith('timer.') && route.riskLevel !== 'read')
		return inTurnAll('awork', id, [String(args.userId)], () =>
			call(route, args),
		);
	const body = form(id, args);
	// timeEntries.update sends an entry back whole, so it must not run beside one of these.
	if (id === 'timeEntries.setBilled' || id === 'timeEntries.setBillable')
		return inTurnAll('awork', id, (args as Given).timeEntryIds, async () =>
			allOf(id, (args as Given).timeEntryIds, await whole(body)),
		);
	return body !== undefined
		? whole(body)
		: call(
				route,
				route.query?.includes('pageSize')
					? { ...args, pageSize: args.pageSize ?? 100 }
					: args,
			);
}
