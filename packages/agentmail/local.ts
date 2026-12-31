import type { AgentMailMessage } from './schema';
import { AgentMailMessage as MessageRow } from './schema/database';

/** The part of the local messages table used here. */
type MessageTable = {
	upsertByEntityId: (
		id: string,
		data: AgentMailMessage,
	) => Promise<{ id?: string } | null | undefined>;
	findByEntityId: (id: string) => Promise<{ data: AgentMailMessage } | null>;
	search: (options: {
		data: { thread_id: string } | { inbox_id: string };
		limit: number;
		offset?: number;
	}) => Promise<{ data: AgentMailMessage }[]>;
	deleteByEntityId: (id: string) => Promise<boolean>;
};
export type LocalContext = { db: { messages?: MessageTable } };

// `unknown`: what AgentMail sent, checked by MessageRow before it is kept.
export async function saveMessage(
	ctx: LocalContext,
	message: unknown,
): Promise<string> {
	const id = (message as { message_id?: unknown } | null)?.message_id;
	const row = MessageRow.safeParse({ ...(message as object), id });
	if (!ctx.db.messages || !row.success) return '';
	const saved = await ctx.db.messages.upsertByEntityId(row.data.id, row.data);
	return saved?.id ?? '';
}

const PAGE = 100;

/** The saved messages of a thread or an inbox. */
async function savedOf(
	table: MessageTable,
	data: { thread_id: string } | { inbox_id: string },
) {
	const all: AgentMailMessage[] = [];
	for (;;) {
		const page = await table.search({
			data,
			limit: PAGE,
			offset: all.length,
		});
		all.push(...page.map((row) => row.data));
		if (page.length < PAGE) return all;
	}
}

// `unknown`: a validated input field, one label or a list of them.
const listed = (labels: unknown): string[] =>
	([] as string[]).concat((labels as string | string[] | undefined) ?? []);

type Answer = {
	messages?: unknown[];
	updates?: { message_id?: string; labels?: string[] }[];
	message_id?: string;
	labels?: string[];
};

async function relabel(
	table: MessageTable,
	{ message_id, labels }: { message_id?: string; labels?: string[] },
) {
	if (!message_id || !labels) return;
	const row = await table.findByEntityId(message_id);
	if (row) await table.upsertByEntityId(message_id, { ...row.data, labels });
}

/**
 * Keeps the local copy of messages in step with what an operation read or
 * changed. The call itself has already worked, so a failure here only warns.
 */
export async function keepLocal(
	ctx: LocalContext,
	id: string,
	// `unknown`: the operation's validated input and AgentMail's answer.
	input: Record<string, unknown>,
	answer: unknown,
): Promise<void> {
	const table = ctx.db?.messages;
	if (!table || typeof answer !== 'object' || answer === null) return;
	const { messages, updates, ...one } = answer as Answer;
	try {
		switch (id) {
			case 'messages.list':
			case 'messages.batchGet':
			case 'threads.get':
				for (const message of messages ?? []) await saveMessage(ctx, message);
				return;
			case 'messages.get':
				await saveMessage(ctx, answer);
				return;
			case 'messages.update':
				await relabel(table, one);
				return;
			case 'messages.batchUpdate':
				for (const update of updates ?? []) await relabel(table, update);
				return;
			case 'messages.delete':
				await table.deleteByEntityId(String(input.message_id));
				return;
			case 'threads.update': {
				// The answer has the thread's labels, not each message's: apply the
				// same change to every saved message. Removing wins, as at AgentMail.
				const remove = new Set(listed(input.remove_labels));
				for (const row of await savedOf(table, {
					thread_id: String(input.thread_id),
				})) {
					const labels = [
						...new Set([...row.labels, ...listed(input.add_labels)]),
					].filter((label) => !remove.has(label));
					await table.upsertByEntityId(row.message_id, { ...row, labels });
				}
				return;
			}
			case 'threads.delete':
				for (const row of await savedOf(table, {
					thread_id: String(input.thread_id),
				}))
					await table.deleteByEntityId(row.message_id);
				return;
			case 'inboxes.delete':
				for (const row of await savedOf(table, {
					inbox_id: String(input.inbox_id),
				}))
					await table.deleteByEntityId(row.message_id);
				return;
		}
	} catch (error) {
		console.warn(
			`AgentMail ${id} worked, but its local copy was not saved: ${error instanceof Error ? error.name : 'unknown error'}`,
		);
	}
}
