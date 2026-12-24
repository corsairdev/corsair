import { ICloudMailError } from './connection';

/**
 * IMAP numbers a message inside one mailbox, and only for as long as that
 * mailbox keeps its uidValidity. An id holds all three, so an old one is
 * refused instead of naming some other message.
 */
export type MessageRef = { mailbox: string; uidValidity: string; uid: number };

export const messageId = ({ mailbox, uidValidity, uid }: MessageRef) =>
	`${Buffer.from(mailbox).toString('base64url')}.${uidValidity}.${uid}`;

export function parseMessageId(id: string): MessageRef {
	const [, mailbox, uidValidity, uid] =
		/^([\w-]{1,2000})\.(\d{1,20})\.(\d{1,10})$/.exec(id) ?? [];
	if (!mailbox || !uidValidity || !Number(uid))
		throw new ICloudMailError(
			'That is not a message id from this plugin. messages.list and messages.search return them.',
			'invalid',
		);
	return {
		mailbox: Buffer.from(mailbox, 'base64url').toString(),
		uidValidity,
		uid: Number(uid),
	};
}

/** The ids by mailbox, so each mailbox is opened once. */
export function byMailbox(ids: string[]): Map<string, MessageRef[]> {
	const groups = new Map<string, MessageRef[]>();
	for (const id of new Set(ids)) {
		const ref = parseMessageId(id);
		const key = `${ref.uidValidity} ${ref.mailbox}`;
		groups.set(key, [...(groups.get(key) ?? []), ref]);
	}
	return groups;
}
