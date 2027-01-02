import { NotCoveredError } from 'corsair/core';
import type { McpCaller } from 'corsair/http';
import { ApiError, callMcpToolAs } from 'corsair/http';
import { list as addressList, resolveAttachments } from '../endpoints/compose';
import type {
	GmailEndpointInputs,
	GmailEndpointOutputs,
} from '../endpoints/types';
import { buildGmailQuery } from '../endpoints/types';
import type { Message } from '../types';
import type { ToolDraft, ToolLabel, ToolMessage, ToolThread } from './convert';
import {
	fromLabel,
	toDraft,
	toLabel,
	toMessage,
	toMetadataMessage,
	toMinimalMessage,
	toParsedRawMessage,
	toRawMessage,
	toThread,
} from './convert';
import type { ToolPage } from './paging';
import { byPlace, pageToken, placesOf, readPage } from './paging';

export const GMAIL_MCP_URL = 'https://gmailmcp.googleapis.com/mcp/v1';

type Operation<K extends keyof GmailEndpointInputs> = (
	ctx: McpCaller,
	input: GmailEndpointInputs[K],
) => Promise<GmailEndpointOutputs[K]>;

// unknown: each tool's own arguments, checked by Google against its schema.
type ToolArgs = Record<string, unknown>;

/** Google refuses a field it is given as null or empty text in some tools; one that isn't set isn't sent. */
const given = (args: ToolArgs): ToolArgs =>
	Object.fromEntries(Object.entries(args).filter(([, v]) => v !== undefined));

const tool = <T>(ctx: McpCaller, name: string, args: ToolArgs) =>
	callMcpToolAs<T>(ctx, { url: GMAIL_MCP_URL, tool: name, args: given(args) });

const status = (error: unknown) =>
	error instanceof ApiError ? error.status : undefined;

function notFound(what: string): ApiError {
	return new ApiError(
		{ method: 'POST', url: GMAIL_MCP_URL },
		{
			url: GMAIL_MCP_URL,
			ok: false,
			status: 404,
			statusText: 'Not Found',
			body: { error: { message: what } },
		},
		what,
	);
}

// ── Search ───────────────────────────────────────────────────────────────────

const PAGE_MAX = 50;
/** Each page counts as 10 of the project's requests for the day. */
const PAGES_PER_CALL = 4;

const SYSTEM_LABELS: Record<string, string> = {
	INBOX: 'in:inbox',
	SENT: 'in:sent',
	TRASH: 'in:trash',
	UNREAD: 'is:unread',
	STARRED: 'is:starred',
	IMPORTANT: 'is:important',
};

/** Google's search takes label names; our callers give label ids. */
async function labelTerms(ctx: McpCaller, ids: string[]): Promise<string[]> {
	const own = ids.some(
		(id) => !SYSTEM_LABELS[id] && !id.startsWith('CATEGORY_'),
	);
	const labels = own
		? ((await tool<{ labels?: ToolLabel[] }>(ctx, 'list_labels', {})).labels ??
			[])
		: [];
	return ids.map((id) => {
		if (SYSTEM_LABELS[id]) return SYSTEM_LABELS[id];
		if (id.startsWith('CATEGORY_')) {
			const name = id.slice('CATEGORY_'.length).toLowerCase();
			return `category:${name === 'personal' ? 'primary' : name}`;
		}
		const name = labels.find((l) => l.labelId === id)?.name;
		if (!name) throw notFound(`No label ${id}.`);
		return `label:${name.replace(/["\s/]+/g, '-')}`;
	});
}

type SearchAnswer = {
	threads?: ToolThread[];
	nextPageToken?: string;
	resultCountEstimate?: string;
	omittedContent?: {
		omittedReasonCounts?: { reason?: string; omittedCount?: number }[];
	};
};

async function searchQuery(
	ctx: McpCaller,
	base: string,
	labelIds: string[] | undefined,
) {
	const terms = labelIds?.length ? await labelTerms(ctx, labelIds) : [];
	const query = [base && terms.length ? `(${base})` : base, ...terms]
		.filter(Boolean)
		.join(' ');
	return {
		query: query || undefined,
		includeTrash: /\bin:trash\b/i.test(query) || undefined,
	};
}

const extras = (pages: SearchAnswer[]) => {
	const estimate = pages.at(-1)?.resultCountEstimate;
	const omitted = new Map<string | undefined, number>();
	for (const page of pages) {
		for (const { reason, omittedCount = 0 } of page.omittedContent
			?.omittedReasonCounts ?? [])
			omitted.set(reason, (omitted.get(reason) ?? 0) + omittedCount);
	}
	return {
		...(estimate ? { resultSizeEstimate: Number(estimate) } : {}),
		...(omitted.size > 0
			? {
					omittedContent: {
						omittedReasonCounts: Array.from(
							omitted,
							([reason, omittedCount]) => ({ omittedCount, reason }),
						),
					},
				}
			: {}),
	};
};

/** Search terms a message's own labels answer. */
const LABEL_TERMS: [term: RegExp, label: string, has: boolean][] = [
	[/^is:unread$/i, 'UNREAD', true],
	[/^(is:read|-is:unread)$/i, 'UNREAD', false],
	[/^is:starred$/i, 'STARRED', true],
	[/^-is:starred$/i, 'STARRED', false],
	[/^is:important$/i, 'IMPORTANT', true],
	[/^in:inbox$/i, 'INBOX', true],
	[/^-in:inbox$/i, 'INBOX', false],
	[/^in:sent$/i, 'SENT', true],
	[/^-in:sent$/i, 'SENT', false],
	[/^in:trash$/i, 'TRASH', true],
];

const GROUP = /([^\s(){}]*)([({])([^(){}]*)[)}]/g;

/**
 * The terms of a search that every match has. One side of an OR says nothing
 * about a message, nor do words in a group with a name or a minus before it:
 * `{a b}` means either, `subject:(a b)` is about the subject.
 */
function requiredTerms(query: string): string[] {
	let rest = query.replace(/"[^"]*"/g, ' ');
	for (let before = ''; before !== rest; ) {
		before = rest;
		rest = rest.replace(
			GROUP,
			(_, name: string, open: string, inside: string) =>
				name || open === '{' || /\bOR\b/.test(inside) ? ' ' : ` ${inside} `,
		);
	}
	return /[(){}]|\bOR\b/.test(rest) ? [] : rest.split(/\s+/);
}

/**
 * Google answers with whole conversations, so a message that doesn't match comes
 * along with one that does. What labels can tell apart is told apart here: a
 * caller that marks every unread message as read changes no other.
 */
function matchesLabels(query: string, labelIds: string[] = []) {
	const wanted = [
		...labelIds.map((label) => ({ label, has: true })),
		...requiredTerms(query).flatMap((word) =>
			LABEL_TERMS.flatMap(([term, label, has]) =>
				term.test(word) ? [{ label, has }] : [],
			),
		),
	];
	return ({ labelIds: labels }: ToolMessage) =>
		!labels || wanted.every(({ label, has }) => labels.includes(label) === has);
}

export const messagesList: Operation<'messagesList'> = async (ctx, input) => {
	const base = buildGmailQuery(input);
	const terms = await searchQuery(ctx, base, input.labelIds);
	const matches = matchesLabels(base, input.labelIds);
	const from = readPage(input.pageToken);
	// Without a number, one page: a caller that wants more follows the token.
	const want = input.maxResults;
	const size = from?.size ?? Math.min(want || PAGE_MAX, PAGE_MAX);
	const found: ToolMessage[] = [];
	const pages: SearchAnswer[] = [];
	let at: ToolPage = { ...from, size };
	let next: ToolPage | undefined;
	for (let n = 0; n < (want ? PAGES_PER_CALL : 1); n++) {
		const page = await tool<SearchAnswer>(ctx, 'search_threads', {
			...terms,
			pageSize: size,
			pageToken: at.token,
			view: 'THREAD_VIEW_METADATA_ONLY',
		});
		pages.push(page);
		const { after } = at;
		const left = (page.threads ?? [])
			.flatMap((t) =>
				placesOf({
					id: t.id,
					messages: t.messages?.map((m) => ({ threadId: t.id, ...m })),
				}),
			)
			.filter(({ place }) => !after || byPlace(after, place) < 0)
			.sort((a, b) => byPlace(a.place, b.place));
		let read = 0;
		for (; read < left.length && (!want || found.length < want); read++) {
			const message = left[read]?.message;
			if (message && matches(message)) found.push(message);
		}
		next =
			read < left.length
				? { ...at, after: left[read - 1]?.place ?? after }
				: page.nextPageToken
					? { size, token: page.nextPageToken }
					: undefined;
		if (!next || (want && found.length >= want)) break;
		at = next;
	}
	return {
		messages: found
			.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
			.map(({ id, threadId }) => ({ id, threadId })),
		...(next ? { nextPageToken: pageToken(next) } : {}),
		...extras(pages),
	};
};

export const threadsList: Operation<'threadsList'> = async (ctx, input) => {
	const terms = await searchQuery(ctx, input.q ?? '', input.labelIds);
	const from = readPage(input.pageToken);
	const size = from?.size ?? Math.min(input.maxResults || PAGE_MAX, PAGE_MAX);
	const page = await tool<SearchAnswer>(ctx, 'search_threads', {
		...terms,
		pageSize: size,
		pageToken: from?.token,
		view: 'THREAD_VIEW_SUMMARY',
	});
	return {
		threads: (page.threads ?? []).map((t) => ({
			id: t.id,
			snippet: t.messages?.at(-1)?.snippet,
		})),
		...(page.nextPageToken
			? {
					nextPageToken: pageToken({
						size,
						token: page.nextPageToken,
					}),
				}
			: {}),
		...extras([page]),
	};
};

// ── Reading ──────────────────────────────────────────────────────────────────

/**
 * The email as it was sent, which has every header. Google gives it only for one
 * without files or other special parts, and refuses the rest: undefined.
 */
async function rawOf<T extends ToolMessage>(
	ctx: McpCaller,
	name: string,
	id: ToolArgs,
): Promise<T | undefined> {
	let raw: T;
	try {
		raw = await tool<T>(ctx, name, { ...id, messageFormat: 'RAW' });
	} catch (error) {
		if (status(error) === 400) return undefined;
		throw error;
	}
	if (!raw.raw) return undefined;
	// Google doesn't say which other fields come with it.
	if (raw.labelIds !== undefined) return raw;
	const rest = await tool<T>(ctx, name, { ...id, messageFormat: 'MINIMAL' });
	return { ...rest, ...raw };
}

const NO_RAW =
	'Google gives the raw email only when it has no attachments or other special parts.';

export const messagesGet: Operation<'messagesGet'> = async (ctx, input) => {
	const id = { messageId: input.id };
	const read = (messageFormat: string) =>
		tool<ToolMessage>(ctx, 'get_message', { ...id, messageFormat });
	switch (input.format) {
		case 'minimal':
			return toMinimalMessage(await read('MINIMAL'));
		case 'metadata': {
			const only = input.metadataHeaders;
			return toMetadataMessage(await read('MINIMAL'), only);
		}
		case 'raw': {
			const raw = await rawOf<ToolMessage>(ctx, 'get_message', id);
			if (!raw) throw new NotCoveredError('messages.get', NO_RAW);
			return toRawMessage(raw);
		}
		default: {
			const raw = await rawOf<ToolMessage>(ctx, 'get_message', id);
			return raw
				? toParsedRawMessage(raw)
				: toMessage(await read('FULL_CONTENT'));
		}
	}
};

export const threadsGet: Operation<'threadsGet'> = async (ctx, input) => {
	const full = !input.format || input.format === 'full';
	const thread = await tool<ToolThread>(ctx, 'get_thread', {
		threadId: input.id,
		messageFormat: full ? 'FULL_CONTENT' : 'MINIMAL',
	});
	return toThread(
		thread,
		full
			? toMessage
			: input.format === 'metadata'
				? (m) => toMetadataMessage(m, input.metadataHeaders)
				: toMinimalMessage,
	);
};

// ── Sending and drafts ───────────────────────────────────────────────────────

type Fields = NonNullable<GmailEndpointInputs['draftsSend']['message']>;

/** `Ada <ada@example.com>` as Google's tools want it: the address alone. */
const bare = (address: string) =>
	/<([^<>]+)>\s*$/.exec(address)?.[1]?.trim() ?? address;

const people = (value: Fields['to']) => {
	const addresses = addressList(value).map(bare);
	return addresses.length > 0 ? addresses : undefined;
};

async function emailArgs(fields: Fields): Promise<ToolArgs> {
	const files = await resolveAttachments(fields.attachments ?? []);
	return {
		to: people(fields.to),
		cc: people(fields.cc),
		bcc: people(fields.bcc),
		subject: fields.subject,
		body: fields.text ?? (fields.html === undefined ? '' : undefined),
		htmlBody: fields.html,
		attachments:
			files.length > 0
				? files.map((f) => ({
						content: Buffer.from(f.bytes).toString('base64'),
						filename: f.filename,
						mimeType: f.contentType.split(';')[0]?.trim(),
					}))
				: undefined,
	};
}

/** The conversation a reply belongs to. A Message-ID header alone finds it by search. */
async function threadOf(
	ctx: McpCaller,
	operation: string,
	fields: Fields,
): Promise<string | undefined> {
	if (fields.threadId || !fields.inReplyTo) return fields.threadId;
	const header = fields.inReplyTo.trim().replace(/^<|>$/g, '');
	const { threads } = await tool<SearchAnswer>(ctx, 'search_threads', {
		query: `rfc822msgid:${header}`,
		pageSize: 1,
		view: 'THREAD_VIEW_IDS_ONLY',
	});
	const id = threads?.[0]?.id;
	if (!id) {
		throw new NotCoveredError(
			operation,
			'no email in this mailbox has the Message-ID in inReplyTo.',
		);
	}
	return id;
}

const sent = ({ id, threadId, labelIds }: ToolMessage): Message => ({
	id,
	threadId,
	...(labelIds ? { labelIds } : {}),
});

async function sendEmail(ctx: McpCaller, operation: string, fields: Fields) {
	const args = await emailArgs(fields);
	return sent(
		await tool<ToolMessage>(ctx, 'send_message', {
			...args,
			replyThreadId: await threadOf(ctx, operation, fields),
		}),
	);
}

export const messagesSend: Operation<'messagesSend'> = async (
	ctx,
	{ userId: _me, ...fields },
) => sendEmail(ctx, 'messages.send', fields);

export const draftsSend: Operation<'draftsSend'> = async (ctx, input) =>
	input.message
		? sendEmail(ctx, 'drafts.send', input.message)
		: sent(await tool<ToolMessage>(ctx, 'send_message', { draftId: input.id }));

export const draftsCreate: Operation<'draftsCreate'> = async (ctx, input) => {
	const fields = input.draft?.message ?? {};
	const args = await emailArgs(fields);
	const threadId = await threadOf(ctx, 'drafts.create', fields);
	// Google places a draft by the message it answers, not by conversation.
	const last = threadId
		? (
				await tool<ToolThread>(ctx, 'get_thread', {
					threadId,
					messageFormat: 'METADATA_ONLY',
				})
			).messages?.at(-1)?.id
		: undefined;
	if (threadId && !last) throw notFound(`No conversation ${threadId}.`);
	const draft = await tool<ToolDraft>(ctx, 'create_draft', {
		...args,
		replyToMessageId: last,
	});
	return toDraft(draft, {});
};

/**
 * A new version replaces the whole draft, but Google keeps the old value of a
 * field that comes empty: someone taken off cc would still get the email.
 */
async function assertNothingKept(
	ctx: McpCaller,
	draftId: string,
	args: ToolArgs,
) {
	const body = args.body || args.htmlBody;
	const now = await tool<ToolDraft>(ctx, 'get_draft', {
		draftId,
		messageFormat: body ? 'MINIMAL' : 'PLAIN_TEXT',
	});
	const kept = [
		...(!args.to && now.toRecipients?.length ? ['to'] : []),
		...(!args.cc && now.ccRecipients?.length ? ['cc'] : []),
		...(!args.bcc && now.bccRecipients?.length ? ['bcc'] : []),
		...(!args.subject && now.subject ? ['subject'] : []),
		...(!body && now.plaintextBody?.trim() ? ['text'] : []),
	];
	if (kept.length > 0) {
		throw new NotCoveredError(
			'drafts.update',
			`Google keeps the draft's old ${kept.join(', ')} when the new version has none, so it can't replace the whole draft.`,
		);
	}
}

export const draftsUpdate: Operation<'draftsUpdate'> = async (ctx, input) => {
	const args = await emailArgs(input.draft?.message ?? {});
	await assertNothingKept(ctx, input.id, args);
	const draft = await tool<ToolDraft>(ctx, 'update_draft', {
		draftId: input.id,
		...args,
	});
	return toDraft({ id: input.id, ...draft }, {});
};

export const draftsList: Operation<'draftsList'> = async (ctx, input) => {
	const from = readPage(input.pageToken);
	const size = from?.size ?? Math.min(input.maxResults || PAGE_MAX, PAGE_MAX);
	const page = await tool<SearchAnswer & { drafts?: ToolDraft[] }>(
		ctx,
		'list_drafts',
		{ pageSize: size, pageToken: from?.token, query: input.q },
	);
	return {
		drafts: (page.drafts ?? []).map((d) => toDraft(d, {})),
		...(page.nextPageToken
			? {
					nextPageToken: pageToken({
						size,
						token: page.nextPageToken,
					}),
				}
			: {}),
		...extras([page]),
	};
};

export const draftsGet: Operation<'draftsGet'> = async (ctx, input) => {
	const id = { draftId: input.id };
	if (input.format === 'minimal' || input.format === 'metadata') {
		const draft = await tool<ToolDraft>(ctx, 'get_draft', {
			...id,
			messageFormat: 'MINIMAL',
		});
		return toDraft(
			draft,
			input.format === 'minimal'
				? toMinimalMessage(draft)
				: toMetadataMessage(draft),
		);
	}
	const raw = await rawOf<ToolDraft>(ctx, 'get_draft', id);
	if (!raw) {
		throw new NotCoveredError(
			'drafts.get',
			'this draft has attachments or other special parts, and Google does not list them.',
		);
	}
	return toDraft(
		raw,
		input.format === 'raw' ? toRawMessage(raw) : toParsedRawMessage(raw),
	);
};

// ── Labels ───────────────────────────────────────────────────────────────────

const allLabels = async (ctx: McpCaller) =>
	(
		(await tool<{ labels?: ToolLabel[] }>(ctx, 'list_labels', {})).labels ?? []
	).map(toLabel);

export const labelsList: Operation<'labelsList'> = async (ctx) => ({
	labels: await allLabels(ctx),
});

export const labelsGet: Operation<'labelsGet'> = async (ctx, input) => {
	const label = (await allLabels(ctx)).find((l) => l.id === input.id);
	if (!label) throw notFound(`No label ${input.id}.`);
	return label;
};

export const labelsCreate: Operation<'labelsCreate'> = async (ctx, input) =>
	toLabel(
		await tool<ToolLabel>(ctx, 'create_label', {
			...fromLabel(input.label),
			// As the normal API: a missing parent is not made on the side.
			autoCreateParentLabels: false,
		}),
	);

export const labelsUpdate: Operation<'labelsUpdate'> = async (ctx, input) =>
	toLabel(
		await tool<ToolLabel>(ctx, 'update_label', {
			labelId: input.id,
			...fromLabel(input.label),
		}),
	);

type Change = { addLabelIds?: string[]; removeLabelIds?: string[] };

/** Trash and spam are tools of their own at Google; the rest are labels. */
function split(change: Change, kind: 'message' | 'thread') {
	const add = change.addLabelIds ?? [];
	const remove = change.removeLabelIds ?? [];
	const plain = (ids: string[]) =>
		ids.filter((id) => id !== 'TRASH' && id !== 'SPAM');
	return {
		add: plain(add),
		remove: plain(remove),
		moves: [
			...(remove.includes('TRASH') ? [`untrash_${kind}`] : []),
			...(remove.includes('SPAM') ? [`unmark_${kind}_spam`] : []),
			...(add.includes('SPAM') ? [`mark_${kind}_spam`] : []),
			...(add.includes('TRASH') ? [`trash_${kind}`] : []),
		],
	};
}

async function modifyMessage(ctx: McpCaller, id: string, change: Change) {
	const { add, remove, moves } = split(change, 'message');
	let labelIds: string[] | undefined;
	if (add.length > 0 || remove.length > 0) {
		({ labelIds } = await tool<{ labelIds?: string[] }>(
			ctx,
			'update_message_labels',
			{
				messageId: id,
				addLabelIds: add.length > 0 ? add : undefined,
				removeLabelIds: remove.length > 0 ? remove : undefined,
			},
		));
	}
	for (const move of moves) await tool(ctx, move, { messageId: id });
	// Labels read before a move are out of date after it.
	return { id, ...(labelIds && moves.length === 0 ? { labelIds } : {}) };
}

export const messagesModify: Operation<'messagesModify'> = (ctx, input) =>
	modifyMessage(ctx, input.id, input);

export const messagesBatchModify: Operation<'messagesBatchModify'> = async (
	ctx,
	input,
) => {
	const ids = input.ids ?? [];
	for (const [done, id] of ids.entries()) {
		try {
			await modifyMessage(ctx, id, input);
		} catch (error) {
			if (done > 0 && error instanceof ApiError) {
				error.message = `${done} of ${ids.length} messages were changed, then: ${error.message}`;
			}
			throw error;
		}
	}
};

export const threadsModify: Operation<'threadsModify'> = async (ctx, input) => {
	const { add, remove, moves } = split(input, 'thread');
	const threadId = input.id;
	if (add.length > 0)
		await tool(ctx, 'label_thread', { threadId, labelIds: add });
	if (remove.length > 0)
		await tool(ctx, 'unlabel_thread', { threadId, labelIds: remove });
	for (const move of moves) await tool(ctx, move, { threadId });
	return { id: threadId };
};

const move =
	(name: string, field: 'messageId' | 'threadId') =>
	async (ctx: McpCaller, input: { id: string }) => {
		await tool(ctx, name, { [field]: input.id });
		return { id: input.id };
	};

export const messagesTrash = move('trash_message', 'messageId');
export const messagesUntrash = move('untrash_message', 'messageId');
export const threadsTrash = move('trash_thread', 'threadId');
export const threadsUntrash = move('untrash_thread', 'threadId');
