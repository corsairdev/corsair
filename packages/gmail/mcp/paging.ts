/**
 * Page tokens of this plugin. Google's page of conversations holds more messages
 * than a caller may have asked for, so a token also says after which message to
 * go on. Not how many were returned: a conversation that stopped matching, since
 * the caller marked it read, is gone when the page is read again. The prefix
 * tells it from the normal API's.
 */
const PREFIX = 'mcp.';

export type ToolPage = {
	size: number;
	/** The last message of this page that was looked at. */
	after?: Place;
	token?: string;
};
/**
 * Where a message stands in a page: conversation by conversation, the newest
 * first, and in each from its newest message to its oldest. In the order of all
 * messages by date, one of a conversation that moves up could be passed over.
 */
export type Place = [
	threadTime: number,
	threadId: string,
	time: number,
	id: string,
];

const timeOf = (m: { date?: string }) => Date.parse(m.date ?? '') || 0;

export const placesOf = <M extends { id?: string; date?: string }>(thread: {
	id?: string;
	messages?: M[];
}): { message: M; place: Place }[] => {
	const messages = thread.messages ?? [];
	const newest = Math.max(0, ...messages.map(timeOf));
	return messages.map((message) => ({
		message,
		place: [newest, thread.id ?? '', timeOf(message), message.id ?? ''],
	}));
};

/** Newest first; at the same moment by id, so the order is always the same. */
export function byPlace(a: Place, b: Place): number {
	for (const [i, mine] of a.entries()) {
		const theirs = b[i] as typeof mine;
		if (mine !== theirs) return mine < theirs ? 1 : -1;
	}
	return 0;
}

const safe = (part: string | number) =>
	encodeURIComponent(part).replace(/\./g, '%2E');

export const isToolPage = (token: string) => token.startsWith(PREFIX);

export const pageToken = ({ size, after, token }: ToolPage) =>
	`${PREFIX}${size}.${after?.map(safe).join(',') ?? ''}.${token ?? ''}`;

export function readPage(token: string | undefined): ToolPage | undefined {
	const match = token && /^mcp\.(\d+)\.([^.]*)\.(.*)$/s.exec(token);
	if (!match) return undefined;
	const [threadTime, threadId, time, id] = (match[2] ?? '')
		.split(',')
		.map(decodeURIComponent);
	return {
		size: Number(match[1]),
		...(threadTime
			? {
					after: [
						Number(threadTime),
						threadId ?? '',
						Number(time ?? 0),
						id ?? '',
					],
				}
			: {}),
		...(match[3] ? { token: match[3] } : {}),
	};
}
