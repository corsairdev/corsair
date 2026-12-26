import type { OperationCoverage, RemoteToolCoverage } from 'corsair/core';
import type { GmailEndpointInputs } from '../endpoints/types';
import { buildGmailQuery } from '../endpoints/types';
import { KNOWN_HEADERS } from './convert';
import { isToolPage } from './paging';

const ASKS_EVERY_TIME = 'Google asks the person to approve every one.';
const ASKS_FOR_OTHERS =
	'Google asks the person to approve it when anyone else receives it.';
const EMAIL =
	'Recipients go out without display names, and images are removed from HTML. The answer has no labelIds.';
const NO_REPLY_FOUND = 'inReplyTo with an email that is not in this mailbox †';
const HELD_BACK =
	'Drafts, and mail Google holds back (spam, confidential, encrypted, suspicious), are left out; omittedContent counts only some of it.';
const SEARCH_REFUSES =
	'drafts (use drafts.list); spam, also through in: anywhere or includeSpamTrash; a page token from the gmail plugin';

/** Every operation of the gmail plugin, and what it becomes here. The README's table is printed from this. */
export const operations: Record<string, OperationCoverage> = {
	'messages.list': {
		tool: 'search_threads, list_labels',
		differs: `Google finds conversations and gives up to 5 messages of each. A page is newest first, and the pages go conversation by conversation. Messages are checked against the labels asked for (labelIds, isUnread, isStarred, in except snoozed, and terms like is:unread), but not against other terms, nor against one side of an OR: some that do not match can come along, and in a conversation of more than 5 a match can be missing. A page is at most 50 conversations, and resultSizeEstimate counts conversations. ${HELD_BACK}`,
		refuses: SEARCH_REFUSES,
	},
	'messages.get': {
		tool: 'get_message',
		differs:
			'With format metadata, and for a message with attachments or other special parts, the headers are From, To, Cc, Bcc, Subject and Date only. Attachments have no size. Drafts and mail Google holds back are not found.',
		refuses:
			'metadataHeaders other than those six; format raw for a message with attachments, inline images, an invitation or a very large body †',
	},
	'messages.send': {
		tool: 'send_message, search_threads',
		differs: `${ASKS_FOR_OTHERS} ${EMAIL} A reply is placed by threadId; inReplyTo only finds the conversation.`,
		refuses: `raw; from (an alias); ${NO_REPLY_FOUND}`,
	},
	'messages.modify': {
		tool: 'update_message_labels, trash_message, untrash_message, mark_message_spam, unmark_message_spam',
		differs: `The answer has no threadId, and no labelIds after a move into or out of trash or spam. Such a move is a call of its own. Into the trash or out of spam: ${ASKS_EVERY_TIME}`,
		refuses: 'more than one of: into the trash, into spam, out of spam',
	},
	'messages.batchModify': {
		tool: 'update_message_labels, trash_message, untrash_message, mark_message_spam, unmark_message_spam',
		differs:
			'One call for each message, so a failure can leave some of them changed; the error says how many. For one message Google asks as in messages.modify.',
		refuses:
			'more than 100 messages; TRASH and SPAM for several messages; what messages.modify refuses',
	},
	'messages.trash': {
		tool: 'trash_message',
		differs: `${ASKS_EVERY_TIME} The answer has only the id.`,
	},
	'messages.untrash': {
		tool: 'untrash_message',
		differs: 'The answer has only the id.',
	},
	'messages.getAttachment': { tool: null },
	'labels.list': { tool: 'list_labels' },
	'labels.get': { tool: 'list_labels' },
	'labels.create': { tool: 'create_label' },
	'labels.update': {
		tool: 'update_label',
		differs: 'Fields left out keep their value.',
	},
	'labels.delete': { tool: null },
	'drafts.list': {
		tool: 'list_drafts',
		differs:
			'A page is at most 50 drafts. No resultSizeEstimate, and message.id is not always there. Drafts Google holds back are left out; omittedContent counts them.',
		refuses: 'a page token from the gmail plugin',
	},
	'drafts.get': {
		tool: 'get_draft',
		differs:
			'No historyId and sizeEstimate. With format metadata the headers are From, To, Cc, Bcc, Subject and Date only, without display names.',
		refuses:
			'a draft with attachments, since Google does not list them (format minimal and metadata work) †',
	},
	'drafts.create': {
		tool: 'create_draft, search_threads, get_thread',
		differs: `A reply draft (threadId or inReplyTo) answers the last message of the conversation and quotes it. ${EMAIL} message.id is not always there.`,
		refuses: `raw; from (an alias); ${NO_REPLY_FOUND}`,
	},
	'drafts.update': {
		tool: 'update_draft, get_draft',
		differs: `The draft stays in its conversation. ${EMAIL} message.id is not always there.`,
		refuses:
			'raw; from (an alias); a version without a recipient list, subject or text that the draft has, since Google would keep the old one †',
	},
	'drafts.delete': { tool: null },
	'drafts.send': {
		tool: 'send_message, search_threads',
		differs: `${ASKS_FOR_OTHERS} A new message differs as in messages.send.`,
		refuses:
			'an id and a new message together; for a new message, what messages.send refuses',
	},
	'threads.list': {
		tool: 'search_threads, list_labels',
		differs: `A page is at most 50 conversations. No historyId. ${HELD_BACK}`,
		refuses: SEARCH_REFUSES,
	},
	'threads.get': {
		tool: 'get_thread',
		differs:
			'Messages come with the headers From, To, Cc, Bcc, Subject and Date only, and no attachment sizes. Drafts in the conversation and mail Google holds back are left out.',
		refuses: 'metadataHeaders other than From, To, Cc, Bcc, Subject and Date',
	},
	'threads.modify': {
		tool: 'label_thread, unlabel_thread, trash_thread, untrash_thread, mark_thread_spam, unmark_thread_spam',
		differs: `The answer has only the id. A label added also goes on later messages of the conversation. A move into or out of trash or spam is a call of its own. Into the trash or out of spam: ${ASKS_EVERY_TIME}`,
		refuses: 'more than one of: into the trash, into spam, out of spam',
	},
	'threads.trash': {
		tool: 'trash_thread',
		differs: `${ASKS_EVERY_TIME} The answer has only the id.`,
	},
	'threads.untrash': {
		tool: 'untrash_thread',
		differs: 'The answer has only the id.',
	},
};

type Inputs = GmailEndpointInputs;
type Fields = NonNullable<Inputs['draftsSend']['message']>;

const NO_SPAM = "Google's tools leave spam out.";
const NO_DRAFTS = 'Google leaves drafts out of this search. Use drafts.list.';
const OTHER_PAGE =
	'this pageToken is from the normal Gmail API. Start again without it.';
const BATCH_MAX = 100;
const SPECIAL = new Set(['TRASH', 'SPAM']);

const message = (m: Fields | undefined) =>
	m?.raw !== undefined
		? 'Google takes an email as fields, not as raw. Pass to, subject and text or html.'
		: m?.from !== undefined
			? 'Google always sends from the account’s own address.'
			: null;

/** A search that asks for this place. One that keeps it out (`-in:spam`) doesn't. */
const asksFor = (query: string, places: string) =>
	new RegExp(`(^|[\\s({])(in|is|label):"?(${places})(?![\\w-])`, 'i').test(
		query,
	);

const search = (
	i: { labelIds?: string[]; includeSpamTrash?: boolean; pageToken?: string },
	query: string,
) => {
	if (i.pageToken && !isToolPage(i.pageToken)) return OTHER_PAGE;
	if (
		i.includeSpamTrash ||
		i.labelIds?.includes('SPAM') ||
		asksFor(query, 'spam|anywhere')
	)
		return NO_SPAM;
	if (i.labelIds?.includes('DRAFT') || asksFor(query, 'drafts?'))
		return NO_DRAFTS;
	return null;
};

const headers = (i: { metadataHeaders?: string[] }) => {
	const known = new Set(KNOWN_HEADERS.map((h) => h.toLowerCase()));
	const missing = i.metadataHeaders?.filter((h) => !known.has(h.toLowerCase()));
	return missing?.length ? `Google doesn't give ${missing.join(', ')}.` : null;
};

/** Google holds each of these for the person, so two in one call would ask for the first again on every repeat. */
const moves = (i: { addLabelIds?: string[]; removeLabelIds?: string[] }) =>
	[
		i.addLabelIds?.includes('TRASH'),
		i.addLabelIds?.includes('SPAM'),
		i.removeLabelIds?.includes('SPAM'),
	].filter(Boolean).length > 1
		? 'Google asks about trash and spam one at a time. Make one call for each.'
		: null;

const checks: {
	// The input of each operation, as its schema types it.
	[operation: string]: (input: never) => string | null;
} = {
	'messages.list': (i: Inputs['messagesList']) => search(i, buildGmailQuery(i)),
	'threads.list': (i: Inputs['threadsList']) => search(i, i.q ?? ''),
	'drafts.list': (i: Inputs['draftsList']) =>
		i.pageToken && !isToolPage(i.pageToken) ? OTHER_PAGE : null,
	'messages.get': headers,
	'threads.get': headers,
	'messages.send': message,
	'drafts.create': (i: Inputs['draftsCreate']) => message(i.draft?.message),
	'drafts.update': (i: Inputs['draftsUpdate']) => message(i.draft?.message),
	'drafts.send': (i: Inputs['draftsSend']) =>
		i.id && i.message
			? 'Google sends a draft as it is. Update it first, then send it by id.'
			: message(i.message),
	'messages.modify': moves,
	'threads.modify': moves,
	'messages.batchModify': (i: Inputs['messagesBatchModify']) => {
		const ids = i.ids ?? [];
		if (ids.length > BATCH_MAX)
			return `at most ${BATCH_MAX} messages in one call.`;
		const special = [
			...(i.addLabelIds ?? []),
			...(i.removeLabelIds ?? []),
		].some((label) => SPECIAL.has(label));
		return special && ids.length > 1
			? 'Google asks the person about each message put in the trash or taken out of spam, so do them one at a time.'
			: moves(i);
	},
};

export const remoteTools: RemoteToolCoverage = {
	operations,
	covers(operation, input) {
		if (!operations[operation]?.tool) return 'Google has no tool for it.';
		const given = (input ?? {}) as { userId?: string };
		if (given.userId && given.userId !== 'me')
			return 'Google’s tools reach only the signed-in mailbox.';
		return checks[operation]?.(given as never) ?? null;
	},
};
