import type { FileInput } from 'corsair/http';
import {
	ApiError,
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// Every call is one POST of a Pave query: https://app.jobtread.com/docs
const URL = 'https://api.jobtread.com/pave';
const LIMIT = 25 * 1024 * 1024;
// What JobTread sends has no type until an endpoint's output schema has read it. Every operation has a shape of its own,
// so no stricter type fits the code they share.
type Reply = unknown;
// An object in such a reply, or the checked input of any operation. The keys differ per operation.
type Json = Record<string, Reply>;
const current = {
	id: {},
	name: {},
	expiresAt: {},
	user: {
		id: {},
		name: {},
		memberships: { nodes: { id: {}, organization: { id: {}, name: {} } } },
	},
};
// The fields each record returns unless the caller asks for others.
const selections: Record<string, Json> = {
	account: {
		id: {},
		name: {},
		type: {},
		createdAt: {},
		archivedAt: {},
		isTaxable: {},
		organization: { id: {}, name: {} },
	},
	comment: {
		id: {},
		name: {},
		message: {},
		createdAt: {},
		isPinned: {},
		targetType: {},
		isVisibleToCustomerRoles: {},
		isVisibleToVendorRoles: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		task: { id: {}, name: {} },
		document: { id: {}, name: {} },
		organization: { id: {}, name: {} },
		dailyLog: { id: {} },
	},
	contact: {
		id: {},
		name: {},
		title: {},
		firstName: {},
		lastName: {},
		createdAt: {},
		account: { id: {}, name: {} },
	},
	costCode: {
		id: {},
		name: {},
		fullName: {},
		number: {},
		createdAt: {},
		isActive: {},
		organization: { id: {}, name: {} },
	},
	costGroup: {
		id: {},
		name: {},
		description: {},
		createdAt: {},
		quantity: {},
		position: {},
		job: { id: {}, name: {} },
		document: { id: {}, name: {} },
		unit: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	costItem: {
		id: {},
		name: {},
		description: {},
		createdAt: {},
		isTaxable: {},
		price: {},
		priceWithTax: {},
		quantity: {},
		unitPrice: {},
		jobArea: {},
		position: {},
		job: { id: {}, name: {} },
		document: { id: {}, name: {} },
		costCode: { id: {}, name: {} },
		costType: { id: {}, name: {} },
		unit: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	costType: {
		id: {},
		name: {},
		createdAt: {},
		isActive: {},
		isTaxable: {},
		organization: { id: {}, name: {} },
	},
	customField: {
		id: {},
		name: {},
		type: {},
		createdAt: {},
		targetType: {},
		position: {},
		options: {},
		organization: { id: {}, name: {} },
	},
	dailyLog: {
		id: {},
		notes: {},
		createdAt: {},
		date: {},
		job: { id: {}, name: {} },
		user: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	dashboard: {
		id: {},
		name: {},
		type: {},
		createdAt: {},
		organization: { id: {}, name: {} },
	},
	dataView: {
		id: {},
		name: {},
		type: {},
		createdAt: {},
		position: {},
		user: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	document: {
		id: {},
		name: {},
		fullName: {},
		subject: {},
		number: {},
		type: {},
		status: {},
		description: {},
		createdAt: {},
		closedAt: {},
		issueDate: {},
		dueDate: {},
		balance: {},
		amountPaid: {},
		price: {},
		priceWithTax: {},
		jobArea: {},
		requireSignature: {},
		signedAt: {},
		externalId: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		task: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	documentPayment: {
		id: {},
		createdAt: {},
		amount: {},
		document: { id: {}, name: {} },
	},
	documentRecipient: {
		id: {},
		createdAt: {},
		requireSignature: {},
		signedAt: {},
		document: { id: {}, name: {} },
		user: { id: {}, name: {} },
	},
	documentTemplate: {
		id: {},
		name: {},
		type: {},
		description: {},
		createdAt: {},
		requireSignature: {},
		organization: { id: {}, name: {} },
	},
	event: {
		id: {},
		type: {},
		createdAt: {},
		organization: { id: {}, name: {} },
	},
	file: {
		id: {},
		name: {},
		type: {},
		description: {},
		createdAt: {},
		folder: {},
		size: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		task: { id: {}, name: {} },
		document: { id: {}, name: {} },
		location: { id: {}, name: {} },
		contact: { id: {}, name: {} },
		organization: { id: {}, name: {} },
		dailyLog: { id: {} },
	},
	fileTag: {
		id: {},
		name: {},
		description: {},
		createdAt: {},
		color: {},
		organization: { id: {}, name: {} },
	},
	form: {
		id: {},
		name: {},
		description: {},
		createdAt: {},
		isActive: {},
		targetType: {},
		organization: { id: {}, name: {} },
	},
	formSubmission: {
		id: {},
		createdAt: {},
		isSubmitted: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		user: { id: {}, name: {} },
		organization: { id: {}, name: {} },
		form: { id: {}, name: {} },
	},
	job: {
		id: {},
		name: {},
		number: {},
		description: {},
		createdAt: {},
		closedOn: {},
		scheduleIsPublished: {},
		priceType: {},
		location: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	location: {
		id: {},
		name: {},
		address: {},
		formattedAddress: {},
		city: {},
		state: {},
		postalCode: {},
		createdAt: {},
		account: { id: {}, name: {} },
		contact: { id: {}, name: {} },
	},
	membership: {
		id: {},
		createdAt: {},
		account: { id: {}, name: {} },
		user: { id: {}, name: {} },
		role: { id: {}, name: {} },
		contact: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	organization: {
		id: {},
		name: {},
		address: {},
		formattedAddress: {},
		city: {},
		state: {},
		postalCode: {},
		createdAt: {},
	},
	payment: {
		id: {},
		type: {},
		description: {},
		createdAt: {},
		paidAt: {},
		amount: {},
		externalId: {},
		account: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	plan: {
		id: {},
		name: {},
		createdAt: {},
		page: {},
		position: {},
		job: { id: {}, name: {} },
	},
	role: {
		id: {},
		name: {},
		type: {},
		createdAt: {},
		organization: { id: {}, name: {} },
	},
	task: {
		id: {},
		name: {},
		description: {},
		createdAt: {},
		startDate: {},
		endDate: {},
		startTime: {},
		endTime: {},
		progress: {},
		isToDo: {},
		isGroup: {},
		targetType: {},
		position: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		location: { id: {}, name: {} },
		organization: { id: {}, name: {} },
		taskType: { id: {}, name: {} },
	},
	taskAssignment: {
		id: {},
		createdAt: {},
		task: { id: {}, name: {} },
		membership: { id: {} },
	},
	taskTemplate: {
		id: {},
		name: {},
		createdAt: {},
		isToDo: {},
		organization: { id: {}, name: {} },
	},
	taskType: {
		id: {},
		name: {},
		createdAt: {},
		color: {},
		organization: { id: {}, name: {} },
	},
	timeEntry: {
		id: {},
		type: {},
		notes: {},
		createdAt: {},
		startedAt: {},
		endedAt: {},
		isApproved: {},
		minutes: {},
		job: { id: {}, name: {} },
		user: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	unit: {
		id: {},
		name: {},
		createdAt: {},
		isActive: {},
		organization: { id: {}, name: {} },
	},
	user: { id: {}, name: {}, emailAddress: {}, phoneNumber: {}, createdAt: {} },
	webForm: {
		id: {},
		name: {},
		type: {},
		createdAt: {},
		organization: { id: {}, name: {} },
	},
	webhook: {
		id: {},
		createdAt: {},
		eventTypes: {},
		error: {},
		organization: { id: {}, name: {} },
	},
	workflow: {
		id: {},
		name: {},
		description: {},
		emailAddress: {},
		createdAt: {},
		isActive: {},
		organization: { id: {}, name: {} },
	},
	workflowRun: {
		id: {},
		status: {},
		createdAt: {},
		startedAt: {},
		organization: { id: {}, name: {} },
		workflow: { id: {}, name: {} },
	},
	costCodeMapping: {
		id: {},
		name: {},
		createdAt: {},
		costCode: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	costTypeMapping: {
		id: {},
		name: {},
		createdAt: {},
		costType: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	customFieldMapping: {
		id: {},
		name: {},
		createdAt: {},
		targetType: {},
		customField: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	taskTypeMapping: {
		id: {},
		name: {},
		createdAt: {},
		organization: { id: {}, name: {} },
		taskType: { id: {}, name: {} },
	},
	unitMapping: {
		id: {},
		name: {},
		createdAt: {},
		unit: { id: {}, name: {} },
		organization: { id: {}, name: {} },
	},
	ace: {
		id: {},
		createdAt: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		document: { id: {}, name: {} },
		role: { id: {}, name: {} },
		location: { id: {}, name: {} },
		dailyLog: { id: {} },
		membership: { id: {} },
		fileTag: { id: {}, name: {} },
	},
	customFieldValue: {
		id: {},
		createdAt: {},
		job: { id: {}, name: {} },
		account: { id: {}, name: {} },
		location: { id: {}, name: {} },
		contact: { id: {}, name: {} },
		customField: { id: {}, name: {} },
		booleanValue: {},
		dateValue: {},
		datetimeValue: {},
		numberValue: {},
		timeValue: {},
		value: {},
	},
	selectionAssignment: {
		id: {},
		createdAt: {},
		requireSignature: {},
		job: { id: {}, name: {} },
		membership: { id: {} },
	},
	planTask: {
		id: {},
		createdAt: {},
		x: {},
		y: {},
		task: { id: {}, name: {} },
		plan: { id: {}, name: {} },
	},
	userCertification: { id: {}, createdAt: {}, user: { id: {}, name: {} } },
	formField: {
		id: {},
		name: {},
		type: {},
		description: {},
		createdAt: {},
		isActive: {},
		position: {},
		form: { id: {}, name: {} },
	},
	formReviewerAssignment: {
		id: {},
		createdAt: {},
		role: { id: {}, name: {} },
		form: { id: {}, name: {} },
	},
	formSubmitterAssignment: {
		id: {},
		createdAt: {},
		role: { id: {}, name: {} },
		form: { id: {}, name: {} },
	},
	uploadRequest: {
		id: {},
		type: {},
		createdAt: {},
		size: {},
		method: {},
		organization: { id: {}, name: {} },
		downloadUrl: {},
	},
};
// Fields that change data, hand out credentials or hold a stream open. A read may not name them,
// not even through an alias such as {"x":{"_":"signQuery"}}.
const blocked = new Set<string>([
	...[
		'cancelWorkflowRun',
		'closeNegativePayable',
		'copyTaskTemplateToTarget',
		'createAccount',
		'createAce',
		'createComment',
		'createContact',
		'createCostCode',
		'createCostCodeMapping',
		'createCostGroup',
		'createCostItem',
		'createCostType',
		'createCostTypeMapping',
		'createCustomField',
		'createCustomFieldMapping',
		'createDailyLog',
		'createDashboard',
		'createDataView',
		'createDocument',
		'createDocumentPayment',
		'createDocumentRecipient',
		'createDocumentReference',
		'createDocumentTemplate',
		'createFile',
		'createFileTag',
		'createForm',
		'createFormSubmission',
		'createJob',
		'createLocation',
		'createPayment',
		'createPlan',
		'createPlanTask',
		'createRole',
		'createSelectionAssignment',
		'createTask',
		'createTaskTemplate',
		'createTaskType',
		'createTaskTypeMapping',
		'createTasksFromBudget',
		'createTimeEntry',
		'createUnit',
		'createUnitMapping',
		'createUploadRequest',
		'createWebForm',
		'createWebhook',
		'createWorkflow',
		'createWorkflowRun',
		'deleteAccount',
		'deleteAce',
		'deleteComment',
		'deleteConferenceEventAttendee',
		'deleteContact',
		'deleteCostCode',
		'deleteCostCodeMapping',
		'deleteCostGroup',
		'deleteCostItem',
		'deleteCostType',
		'deleteCostTypeMapping',
		'deleteCustomField',
		'deleteCustomFieldMapping',
		'deleteDailyLog',
		'deleteDashboard',
		'deleteDataView',
		'deleteDocument',
		'deleteDocumentPayment',
		'deleteDocumentRecipient',
		'deleteDocumentReference',
		'deleteDocumentTemplate',
		'deleteFile',
		'deleteFileTag',
		'deleteForm',
		'deleteFormSubmission',
		'deleteJob',
		'deleteJobArea',
		'deleteLocation',
		'deletePayment',
		'deletePlan',
		'deletePlanTask',
		'deleteRole',
		'deleteSelectionAssignment',
		'deleteTask',
		'deleteTaskTemplate',
		'deleteTaskType',
		'deleteTaskTypeMapping',
		'deleteTimeEntry',
		'deleteUnit',
		'deleteUnitMapping',
		'deleteWebForm',
		'deleteWebhook',
		'deleteWorkflow',
		'markCommentAsUnread',
		'notifyTaskAssignees',
		'pdf',
		'renameFolder',
		'rerunWorkflowRun',
		'sendAceNotification',
		'sendDocument',
		'submitWebForm',
		'updateAccount',
		'updateComment',
		'updateCommentFile',
		'updateContact',
		'updateCostCode',
		'updateCostGroup',
		'updateCostItem',
		'updateCostType',
		'updateCustomField',
		'updateDailyLog',
		'updateDashboard',
		'updateDataView',
		'updateDocument',
		'updateDocumentPayment',
		'updateDocumentRecipient',
		'updateDocumentTemplate',
		'updateFile',
		'updateFileTag',
		'updateForm',
		'updateFormSubmission',
		'updateJob',
		'updateJobArea',
		'updateJobContact',
		'updateLineItemFile',
		'updateLocation',
		'updateMembership',
		'updatePayment',
		'updatePlan',
		'updatePlanTask',
		'updateRole',
		'updateSelectionAssignment',
		'updateTask',
		'updateTaskAssignment',
		'updateTaskTemplate',
		'updateTaskType',
		'updateTimeEntry',
		'updateUnit',
		'updateUploadRequest',
		'updateWebForm',
		'updateWorkflow',
	],
	'signQuery',
	'grantKey',
	'evoSessionJwt',
	'accessToken',
	'refreshToken',
	'accessKey',
	'apiKeySid',
	'clientSecret',
	'stripeIntegrationCustomerSessionClientSecret',
	'stripeIntegrationPaymentIntents',
	'qbdIntegration',
	'poolcorpIntegrationOauthUrl',
	'onEventCreated',
	'onEphemeralEventCreated',
]);

// In ["name","=","Smith"] and {"value":"Smith"} the last part is what to compare with, never a field.
const literal = (v: Reply) =>
	typeof v === 'string' ||
	(Array.isArray(v) && v.every((x) => typeof x === 'string'));
const compares = /^(?:=|!=|<|<=|>|>=|like|in|not in)$/;
export function checkRead(value: Reply): void {
	if (typeof value === 'string') {
		if (blocked.has(value))
			throw new Error('JobTread read queries may not use ' + value + '.');
	} else if (Array.isArray(value))
		(value.length === 3 &&
		typeof value[1] === 'string' &&
		compares.test(value[1]) &&
		literal(value[2])
			? value.slice(0, 1)
			: value
		).forEach(checkRead);
	else if (value && typeof value === 'object')
		for (const [k, v] of Object.entries(value)) {
			checkRead(k);
			if (k !== 'value' || !literal(v)) checkRead(v);
		}
}

function selection(type: string, fields: Reply): Json {
	return fields && typeof fields === 'object'
		? { ...fields, id: {} }
		: selections[type]!;
}

function reason(status: number) {
	return status === 401 || status === 403
		? 'The grant key is wrong, has expired after three months without use, or lacks access to this.'
		: status === 404
			? 'The record was not found.'
			: status === 429
				? 'Too many requests. Wait a little, then try again.'
				: status >= 500 || status === 408
					? 'JobTread could not confirm the result.'
					: 'JobTread refused the request. Check the ids, the required fields and any field names you passed.';
}

async function call(
	key: string,
	id: keyof typeof routes,
	query: Json,
): Promise<Json> {
	const change = routes[id].riskLevel !== 'read';
	const res = await fetch(URL, {
		method: 'POST',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({ query: { ...query, $: { grantKey: key } } }),
		redirect: 'error',
		signal: AbortSignal.timeout(60000),
	});
	// The error text can repeat what was sent, so it is left out.
	if (!res.ok) {
		const unclear = res.status >= 500 || res.status === 408;
		throw new ApiError(
			{ method: 'POST', url: id },
			{
				status: res.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'JobTread ' +
				id +
				' (' +
				res.status +
				'). ' +
				reason(res.status) +
				(unclear && routes[id].riskLevel !== 'read'
					? ' Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(res) },
		);
	}
	let data;
	try {
		data = JSON.parse((await read(res)).toString('utf8'));
	} catch (e) {
		if (e instanceof Error && e.message === 'Response too large') throw e;
		throw new Error(change ? 'Accepted' : 'Unreadable');
	}
	if (!data || typeof data !== 'object' || Array.isArray(data))
		throw new Error(change ? 'Accepted' : 'Unreadable');
	return data;
}
const at = (value: Reply, key: string) =>
	value && typeof value === 'object' ? (value as Json)[key] : undefined;

// The endpoint schema validates each request before dispatch and each result on return.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Json,
): Promise<Reply> {
	const { key } = JSON.parse(resolved);
	// The generated table keeps literal types per operation. This is the shape they share.
	const route = routes[id] as {
		kind: string;
		field?: string;
		type?: string;
		parents?: Record<string, string>;
		force?: Json;
		returnFields?: boolean;
		riskLevel: string;
	};
	const { kind, field = '', type = '', force } = route;
	try {
		if (kind === 'current') {
			const grant = at(
				await call(key, id, { currentGrant: current }),
				'currentGrant',
			);
			// A missing or wrong key is answered with status 200 and an empty grant.
			if (grant === null)
				throw new ApiError(
					{ method: 'POST', url: id },
					{
						status: 401,
						ok: false,
						statusText: 'Request failed',
						url: id,
						body: undefined,
					},
					'JobTread ' + id + ' (401). ' + reason(401),
				);
			return grant;
		}
		if (kind === 'query') {
			checkRead(args.query);
			return await call(key, id, args.query as Json);
		}
		if (kind === 'value')
			return at(
				await call(key, id, {
					[field]: {
						$: args,
						...(field === 'tutorials'
							? { id: {}, name: {}, description: {} }
							: {}),
					},
				}),
				field,
			);
		if (kind === 'get') {
			checkRead(args.fields);
			const record = at(
				await call(key, id, {
					[field]: { $: { id: args.id }, ...selection(type, args.fields) },
				}),
				field,
			);
			if (record === null)
				throw new Error(
					'No ' + field + ' has that id, or this key may not see it',
				);
			return record;
		}
		if (kind === 'list') {
			checkRead([args.fields, args.where, args.sortBy]);
			const { fields, ...rest } = args;
			const parent = Object.keys(route.parents!).find(
				(p) => rest[p + 'Id'] !== undefined,
			)!;
			const input = Object.fromEntries(
				Object.entries({ size: 25, ...rest }).filter(
					([k, v]) => k !== parent + 'Id' && v !== undefined,
				),
			);
			const name = route.parents![parent]!;
			const found = at(
				await call(key, id, {
					[parent]: {
						$: { id: rest[parent + 'Id'] },
						id: {},
						[name]: { $: input, nextPage: {}, nodes: selection(type, fields) },
					},
				}),
				parent,
			);
			if (found === null) throw new Error('No ' + parent + ' has that id');
			return at(found, name);
		}
		if (kind === 'upload') return await upload(key, id, args);
		if (kind === 'download') {
			const record = at(
				await call(key, id, {
					file: { $: { id: args.id }, id: {}, name: {}, url: {} },
				}),
				'file',
			);
			const url = at(record, 'url');
			if (typeof url !== 'string') throw new Error('No file has that id');
			// The link is signed, so the grant key is not sent to it.
			const got = await downloadPublicFile(url, {
				maxBytes: LIMIT,
				httpsOnly: true,
			});
			const name = at(record, 'name');
			return toFileOutput(got.bytes, got.contentType, {
				maxBytes: LIMIT,
				filename: typeof name === 'string' ? name : undefined,
			});
		}
		const wanted = route.returnFields ? 'returnFields' : 'fields';
		const { [wanted]: fields, ...input } = args;
		checkRead(fields);
		const $ = { ...input, ...force };
		if (kind === 'create') {
			const made = 'created' + type[0]!.toUpperCase() + type.slice(1);
			return at(
				at(
					await call(key, id, {
						[field]: { $, [made]: selection(type, fields) },
					}),
					field,
				),
				made,
			);
		}
		if (kind === 'update')
			return at(
				at(
					await call(key, id, {
						[field]: {
							$,
							[type]: { $: { id: args.id }, ...selection(type, fields) },
						},
					}),
					field,
				),
				type,
			);
		const data = await call(key, id, {
			[field]: { $, ...(kind === 'pdf' ? selections[type] : {}) },
		});
		return kind === 'pdf'
			? data[field]
			: field in data
				? { done: true }
				: undefined;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		const m = e instanceof Error ? e.message : '';
		if (m === 'Accepted')
			throw new Error(
				'JobTread ' +
					id +
					": JobTread accepted the change, but its reply couldn't be read. Check the outcome before retrying.",
			);
		if (/^(JobTread read queries|No \w+ has that id|The file )/.test(m))
			throw new Error(
				m.startsWith('JobTread')
					? m
					: 'JobTread ' + id + ': ' + m.replace(/\.$/, '') + '.',
			);
		throw new Error(
			'JobTread ' +
				id +
				': ' +
				(m === 'Response too large'
					? 'The reply is over 25 MB. Ask for fewer fields or a smaller size'
					: 'Request failed or response unreadable') +
				'.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
}

async function upload(key: string, id: keyof typeof routes, args: Json) {
	const { organizationId, file, name, ...target } = args;
	// FileInputSchema checked the shape. Nothing reaches JobTread until the file is in hand.
	const f = await resolveFileInput(file as FileInput, {
		maxBytes: LIMIT,
		httpsOnly: true,
	});
	const filename = typeof name === 'string' ? name : f.filename;
	const slot = at(
		at(
			await call(key, id, {
				createUploadRequest: {
					$: { organizationId, size: f.bytes.byteLength, type: f.contentType },
					createdUploadRequest: { id: {}, url: {}, method: {}, headers: {} },
				},
			}),
			'createUploadRequest',
		),
		'createdUploadRequest',
	);
	const url = at(slot, 'url');
	if (typeof url !== 'string' || !url.startsWith('https://'))
		throw new Error('Unreadable');
	const headers = Object.entries(at(slot, 'headers') ?? {}).filter(
		(h): h is [string, string] => typeof h[1] === 'string',
	);
	// The address and headers come from JobTread for this one file. The grant key is not sent there.
	const put = await fetch(url, {
		method: String(at(slot, 'method') ?? 'PUT'),
		headers,
		body: new Blob([new Uint8Array(f.bytes)]),
		redirect: 'error',
		signal: AbortSignal.timeout(180000),
	});
	if (!put.ok) throw new Error('The file storage refused the upload');
	const uploadRequestId = at(slot, 'id');
	try {
		const created = at(
			at(
				await call(key, id, {
					createFile: {
						$: { ...target, name: filename, uploadRequestId },
						createdFile: selections.file,
					},
				}),
				'createFile',
			),
			'createdFile',
		);
		if (!created) throw new Error('Unreadable');
		return created;
	} catch (e) {
		// The bytes are stored, so say how to finish without sending them again.
		const type =
			typeof target.targetType === 'string' ? target.targetType : 'job';
		const look = JSON.stringify({
			[type]: {
				$: { id: target.targetId },
				id: {},
				files: {
					$: { size: 100 },
					nextPage: {},
					nodes: { id: {}, name: {}, size: {}, createdAt: {} },
				},
			},
		});
		const next =
			'The file is stored, but JobTread did not confirm that it is attached. Look for it first with queries.read and the query ' +
			look +
			'. Compare the size and time too, since a name can repeat, and send nextPage back as page until there is none. If it is missing, call files.create with uploadRequestId ' +
			(typeof uploadRequestId === 'string' &&
			/^[\w-]{1,64}$/.test(uploadRequestId)
				? uploadRequestId
				: 'from a new upload') +
			'.';
		if (e instanceof ApiError)
			throw new ApiError(
				{ method: 'POST', url: id },
				{
					status: e.status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'JobTread ' + id + ' (' + e.status + '). ' + next,
				{ retryAfter: e.retryAfter },
			);
		throw new Error(next);
	}
}
