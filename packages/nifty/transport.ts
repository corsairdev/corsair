import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';

export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query?: readonly string[];
	/** Query lists sent as one comma-separated value. */
	comma?: readonly string[];
	body?: 'json' | 'form' | 'multipart' | 'raw';
	/** The `body` argument is the whole request body. */
	whole?: boolean;
	files?: readonly string[];
	/** Path fields the body carries as well. */
	repeat?: readonly string[];
	contentType?: string;
	accept?: string;
	reply?: 'json' | 'text' | 'file';
	empty?: boolean;
	/** The reply has a documented place for what failed, beside what worked. */
	mixed?: boolean;
	riskLevel: 'read' | 'write' | 'destructive';
	irreversible?: boolean;
	description: string;
};

export type Target = {
	/** Origin and fixed path prefix, without a trailing slash. */
	base: string;
	headers: Record<string, string>;
	query?: Record<string, string>;
	/** Never repeated in an error. */
	secrets: readonly string[];
};

/** What a failed reply says, in our own words. `code` and `fields` come from the API. */
export type Problem = {
	text?: string;
	// Read from an untrusted reply and checked before use.
	code?: unknown;
	// Read from an untrusted reply and checked before use.
	fields?: unknown;
};

const MB = 1024 * 1024;
const WORDS: Record<number, string> = {
	400: 'the request was not accepted',
	401: 'the credentials were not accepted',
	402: 'the plan or balance does not cover this',
	403: 'the credentials do not allow this',
	404: 'there is no such record, or this account cannot see it',
	409: 'it conflicts with the current state',
	413: 'the request is too large',
	415: 'this file type is not accepted',
	422: 'a value was not accepted',
	429: 'too many requests, wait before the next one',
};

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class TooLarge extends Error {}

async function read(response: Response, limit: number) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) return Buffer.concat(parts);
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new TooLarge();
			}
			parts.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
}

function parse(text: string) {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

/** A reply can say no with a status that says yes. */
// The reply has passed no schema yet.
function refused(route: Route, data: unknown) {
	const { error, errors, success, ok } = Object(data);
	return (
		success === false ||
		ok === false ||
		(!route.mixed && Boolean(error || Object.keys(Object(errors)).length))
	);
}

/** One path part. A value that would leave its place in the path is refused. */
// Arguments are typed per operation; here they are looked up by name.
function segment(name: string, value: unknown) {
	const text = String(value ?? '');
	if (
		(typeof value !== 'string' && typeof value !== 'number') ||
		!text ||
		/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(text)
	)
		throw new Error(`Invalid ${name}`);
	return encodeURIComponent(text);
}

const NAMES: Partial<Record<string, string>> = {
	'projectId[in]': 'projectIdIn',
	'resourceType[eq]': 'resourceType',
	'resourceType[in]': 'resourceTypeIn',
	'resourceId[eq]': 'resourceId',
	'resourceId[in]': 'resourceIdIn',
	'action[eq]': 'action',
	'action[in]': 'actionIn',
	'field[eq]': 'field',
	'field[in]': 'fieldIn',
	'createdById[eq]': 'createdById',
	'createdById[in]': 'createdByIdIn',
	'createdAt[gte]': 'createdAtFrom',
	'createdAt[lte]': 'createdAtTo',
	'id[eq]': 'id',
	'id[in]': 'idIn',
	'type[eq]': 'type',
	'type[in]': 'typeIn',
	'memberId[eq]': 'memberId',
	'memberId[in]': 'memberIdIn',
	'agentId[eq]': 'agentId',
	'agentId[in]': 'agentIdIn',
	'fileId[eq]': 'fileId',
	'fileId[in]': 'fileIdIn',
	'taskId[eq]': 'taskId',
	'taskId[in]': 'taskIdIn',
	'videoTimeSeconds[eq]': 'videoTimeSeconds',
	'videoTimeSeconds[gte]': 'videoTimeSecondsFrom',
	'videoTimeSeconds[lte]': 'videoTimeSecondsTo',
	'videoTimeSeconds[null]': 'videoTimeSecondsIsNull',
	'videoTimeSeconds[notNull]': 'videoTimeSecondsIsSet',
	'updatedAt[gte]': 'updatedAtFrom',
	'updatedAt[lte]': 'updatedAtTo',
	'name[eq]': 'name',
	'name[contains]': 'nameContains',
	'name[startsWith]': 'nameStartsWith',
	'lastMessageAt[gte]': 'lastMessageAtFrom',
	'lastMessageAt[lte]': 'lastMessageAtTo',
	'recipientMemberId[eq]': 'recipientMemberId',
	'requestType[eq]': 'requestType',
	'requestType[in]': 'requestTypeIn',
	'formId[eq]': 'formId',
	'formId[in]': 'formIdIn',
	'recurringRuleId[eq]': 'recurringRuleId',
	'recurringRuleId[in]': 'recurringRuleIdIn',
	'createdByActorId[eq]': 'createdByActorId',
	'createdByActorId[in]': 'createdByActorIdIn',
	'checkInId[eq]': 'checkInId',
	'checkInId[in]': 'checkInIdIn',
	'reminderSentAt[gte]': 'reminderSentAtFrom',
	'reminderSentAt[lte]': 'reminderSentAtTo',
	'checklistId[eq]': 'checklistId',
	'checklistId[in]': 'checklistIdIn',
	'completed[eq]': 'completed',
	'inLibrary[eq]': 'inLibrary',
	'projectId[eq]': 'projectId',
	'purgeAt[notNull]': 'purgeAtIsSet',
	'purgeAt[gte]': 'purgeAtFrom',
	'purgeAt[lte]': 'purgeAtTo',
	'parentDocumentId[eq]': 'parentDocumentId',
	'parentDocumentId[in]': 'parentDocumentIdIn',
	'parentDocumentId[null]': 'parentDocumentIdIsNull',
	'parentDocumentId[notNull]': 'parentDocumentIdIsSet',
	'accessType[eq]': 'accessType',
	'accessType[in]': 'accessTypeIn',
	'archived[eq]': 'archived',
	'editorVersion[eq]': 'editorVersion',
	'editorVersion[in]': 'editorVersionIn',
	'favoriteFolderId[eq]': 'favoriteFolderId',
	'favoriteFolderId[in]': 'favoriteFolderIdIn',
	'documentId[eq]': 'documentId',
	'documentId[in]': 'documentIdIn',
	'messageId[eq]': 'messageId',
	'messageId[in]': 'messageIdIn',
	'folderId[eq]': 'folderId',
	'folderId[in]': 'folderIdIn',
	'annotationTaskId[eq]': 'annotationTaskId',
	'annotationTaskId[in]': 'annotationTaskIdIn',
	'uploaderId[eq]': 'uploaderId',
	'uploaderId[in]': 'uploaderIdIn',
	'processed[eq]': 'processed',
	'automation[eq]': 'automation',
	'automation[in]': 'automationIn',
	'docAccessType[eq]': 'docAccessType',
	'docAccessType[in]': 'docAccessTypeIn',
	'goalGroupId[eq]': 'goalGroupId',
	'goalGroupId[in]': 'goalGroupIdIn',
	'ownerId[eq]': 'ownerId',
	'ownerId[in]': 'ownerIdIn',
	'endAt[eq]': 'endAt',
	'endAt[gte]': 'endAtFrom',
	'endAt[lte]': 'endAtTo',
	'color[eq]': 'color',
	'color[in]': 'colorIn',
	'isMilestone[eq]': 'isMilestone',
	'dependencyId[eq]': 'dependencyId',
	'dependencyId[in]': 'dependencyIdIn',
	'statusId[eq]': 'statusId',
	'statusId[in]': 'statusIdIn',
	'ruleId[eq]': 'ruleId',
	'ruleId[in]': 'ruleIdIn',
	'start[gte]': 'startFrom',
	'start[lte]': 'startTo',
	'end[gte]': 'endFrom',
	'end[lte]': 'endTo',
	'email[eq]': 'email',
	'email[contains]': 'emailContains',
	'online[eq]': 'online',
	'pending[eq]': 'pending',
	'authorId[eq]': 'authorId',
	'authorId[in]': 'authorIdIn',
	'chatId[eq]': 'chatId',
	'chatId[in]': 'chatIdIn',
	'annotationId[eq]': 'annotationId',
	'annotationId[in]': 'annotationIdIn',
	'parentMessageId[eq]': 'parentMessageId',
	'parentMessageId[in]': 'parentMessageIdIn',
	'sharedDocumentId[eq]': 'sharedDocumentId',
	'sharedDocumentId[in]': 'sharedDocumentIdIn',
	'subtype[eq]': 'subtype',
	'subtype[in]': 'subtypeIn',
	'subtype[null]': 'subtypeIsNull',
	'subtype[notNull]': 'subtypeIsSet',
	'isEdited[eq]': 'isEdited',
	'isRead[eq]': 'isRead',
	'associationType[eq]': 'associationType',
	'associationId[eq]': 'associationId',
	'associationId[in]': 'associationIdIn',
	'isGeneral[eq]': 'isGeneral',
	'order[eq]': 'order',
	'order[gte]': 'orderFrom',
	'order[lte]': 'orderTo',
	'isDefault[eq]': 'isDefault',
	'appearsOnline[eq]': 'appearsOnline',
	'niceId[eq]': 'niceId',
	'portfolioId[eq]': 'portfolioId',
	'portfolioId[in]': 'portfolioIdIn',
	'listId[eq]': 'listId',
	'listId[in]': 'listIdIn',
	'triggeredById[eq]': 'triggeredById',
	'triggeredById[in]': 'triggeredByIdIn',
	'isShared[eq]': 'isShared',
	'sourceTaskId[eq]': 'sourceTaskId',
	'sourceTaskId[in]': 'sourceTaskIdIn',
	'nextRecurrenceAt[gte]': 'nextRecurrenceAtFrom',
	'nextRecurrenceAt[lte]': 'nextRecurrenceAtTo',
	'date[eq]': 'date',
	'date[gte]': 'dateFrom',
	'date[lte]': 'dateTo',
	'dataType[eq]': 'dataType',
	'chartType[eq]': 'chartType',
	'editable[eq]': 'editable',
	'niceId[in]': 'niceIdIn',
	'parentTaskId[eq]': 'parentTaskId',
	'parentTaskId[in]': 'parentTaskIdIn',
	'labelId[eq]': 'labelId',
	'labelId[in]': 'labelIdIn',
	'assigneeId[eq]': 'assigneeId',
	'assigneeId[in]': 'assigneeIdIn',
	'subscriberId[eq]': 'subscriberId',
	'subscriberId[in]': 'subscriberIdIn',
	'updatedByActorId[eq]': 'updatedByActorId',
	'updatedByActorId[in]': 'updatedByActorIdIn',
	'startAt[gte]': 'startAtFrom',
	'startAt[lte]': 'startAtTo',
	'dueAt[gte]': 'dueAtFrom',
	'dueAt[lte]': 'dueAtTo',
	'completedAt[gte]': 'completedAtFrom',
	'completedAt[lte]': 'completedAtTo',
	'archivedAt[gte]': 'archivedAtFrom',
	'archivedAt[lte]': 'archivedAtTo',
	'schema[eq]': 'schema',
	'schema[in]': 'schemaIn',
	'status[eq]': 'status',
	'status[in]': 'statusIn',
	'kind[eq]': 'kind',
	'kind[in]': 'kindIn',
	'manual[eq]': 'manual',
	'end[null]': 'endIsNull',
	'end[notNull]': 'endIsSet',
	'active[eq]': 'active',
	'url[eq]': 'url',
};
/** The argument that fills a query name: `filter[status]` is given as `status`. */
const argument = (name: string) =>
	NAMES[name] ??
	name
		.replace('[]', '')
		.replace(
			/^\w+\[(\w+)\](?:\[(\w+)\])?$/,
			(_, field: string, more?: string) => (more ? `${field}_${more}` : field),
		);

function filename(response: Response) {
	const header = response.headers.get('Content-Disposition') ?? '';
	const name = /filename="?([^";]+)"?/i.exec(header)?.[1]?.trim();
	return name && !/[\\/\u0000-\u001f\u007f]/.test(name) ? name : undefined;
}

// Form values may be nested; bracket names are how form bodies carry that.
function* pairs(name: string, value: unknown): Generator<[string, string]> {
	if (value === undefined || value === null) return;
	if (Array.isArray(value))
		for (const item of value) yield* pairs(`${name}[]`, item);
	else if (typeof value === 'object')
		for (const [k, v] of Object.entries(value))
			yield* pairs(`${name}[${k}]`, v);
	else yield [name, String(value)];
}

async function encode(
	route: Route,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, unknown>,
	used: ReadonlySet<string>,
	headers: Record<string, string>,
): Promise<RequestInit['body']> {
	const fields = Object.entries(args).filter(
		([name, value]) => !used.has(name) && value !== undefined,
	);
	const whole = route.whole ? args.body : Object.fromEntries(fields);
	if (route.body === 'json') {
		headers['Content-Type'] = route.contentType ?? 'application/json';
		return JSON.stringify(whole ?? {});
	}
	if (route.body === 'raw') {
		// The input schema for a raw body is FileInputSchema.
		const file = await resolveFileInput(whole as FileInput, {
			maxBytes: 100 * MB,
			httpsOnly: true,
		});
		headers['Content-Type'] = file.contentType;
		return new Uint8Array(file.bytes);
	}
	if (route.body === 'form') {
		const form = new URLSearchParams();
		for (const [name, value] of fields)
			for (const pair of pairs(name, value)) form.append(...pair);
		return form;
	}
	const form = new FormData();
	for (const [name, value] of fields) {
		if (!route.files?.includes(name)) {
			for (const pair of pairs(name, value)) form.append(...pair);
			continue;
		}
		const many = Array.isArray(value);
		for (const item of many ? value : [value])
			form.append(
				many ? `${name}[]` : name,
				// The input schema for a file field is FileInputSchema.
				(
					await resolveFileInput(item as FileInput, {
						maxBytes: 100 * MB,
						httpsOnly: true,
					})
				).file,
			);
	}
	return form;
}

/** Sends one operation. The arguments have passed that operation's input schema. */
export async function run(
	id: string,
	route: Route,
	target: Target,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, unknown>,
	// The reply is checked by the operation's output schema after this returns.
	problem: (status: number, body: unknown, id: string) => Problem,
): Promise<unknown> {
	const used = new Set<string>();
	const path = route.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		used.add(name);
		return segment(name, args[name]);
	});
	const url = new URL(target.base + path);
	for (const [name, value] of Object.entries(target.query ?? {}))
		url.searchParams.set(name, value);
	for (const name of route.query ?? []) {
		const field = argument(name);
		used.add(field);
		const value = args[field];
		if (value === undefined || value === null) continue;
		if (Array.isArray(value) && route.comma?.includes(name))
			url.searchParams.append(name, value.join(','));
		else
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(item));
	}
	for (const name of route.repeat ?? []) used.delete(name);
	const headers: Record<string, string> = {
		Accept: route.accept ?? 'application/json',
		...target.headers,
	};
	const body = route.body
		? await encode(route, args, used, headers)
		: undefined;
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		// The cause can hold the address and headers, so it is not passed on.
		throw new Error(`Nifty ${id}: no answer from the server.${warning}`);
	}
	const { status } = response;
	// The body has passed no schema; only its code and field names are repeated.
	const explain = (body: unknown) => {
		const found = problem(status, body, id);
		const safe = (value: string) =>
			/^[A-Za-z0-9_.:[\]-]{1,96}$/.test(value) &&
			!target.secrets.some(
				(secret) =>
					secret && (secret.includes(value) || value.includes(secret)),
			);
		const code =
			['string', 'number'].includes(typeof found.code) &&
			safe(String(found.code))
				? ` ${found.code}`
				: '';
		const fields = (Array.isArray(found.fields) ? found.fields : [])
			.filter((name) => typeof name === 'string' && safe(name))
			.slice(0, 12);
		return { code, fields, text: found.text };
	};
	if (!response.ok) {
		const body = await read(response, MB).catch(() => Buffer.alloc(0));
		const { code, fields, text } = explain(parse(body.toString('utf8')));
		const words =
			text ??
			WORDS[status] ??
			(status >= 500 ? 'the server had a fault' : 'the request failed');
		throw new ApiError(
			{ method: route.method, url: id },
			{
				url: id,
				ok: false,
				status,
				statusText: 'Request failed',
				body: undefined,
			},
			`Nifty ${id} failed (${status}${code}): ${words}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				(status >= 500 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	const file = route.reply === 'file';
	let bytes: Buffer;
	try {
		bytes = await read(response, (file ? 100 : 25) * MB);
	} catch (error) {
		throw new Error(
			`Nifty ${id}: ${error instanceof TooLarge ? 'the answer is too large to read' : 'the answer broke off'}.${warning}`,
		);
	}
	const type = response.headers.get('Content-Type')?.split(';')[0]?.trim();
	// Any reply: a refusal can come with a good status.
	const checked = (data: unknown) => {
		if (!refused(route, data)) return data;
		const { code, fields, text } = explain(data);
		throw new Error(
			`Nifty ${id}: the answer reports an error${code}${text ? `, ${text}` : ''}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				warning,
		);
	};
	if (file) {
		// A file has a name; JSON without one can be a refusal.
		if (type === 'application/json' && !filename(response))
			checked(parse(bytes.toString('utf8')));
		if (!bytes.length) throw new Error(`Nifty ${id}: the file is empty.`);
		return toFileOutput(bytes, type || 'application/octet-stream', {
			filename: filename(response),
			maxBytes: 100 * MB,
		});
	}
	const text = bytes.toString('utf8');
	if (route.reply === 'text') {
		checked(parse(text));
		return text;
	}
	if (route.empty && !text.trim()) return null;
	const data = parse(text);
	if (data === undefined)
		throw new Error(
			warning
				? `Nifty accepted ${id}, but its reply could not be read.${warning}`
				: `Nifty ${id}: the answer was not JSON.`,
		);
	return checked(data);
}
