import type { ImapFlow } from 'imapflow';
import { ICloudMailError, withImap } from '../connection';
import { mailboxes as all, pathOf, specialName } from '../read';
import { operation } from './operation';
import { schemas } from './types';

/** A mailbox of the owner's making: iCloud needs the built-in ones where they are. */
async function ownMailbox(client: ImapFlow, name: string): Promise<string> {
	const boxes = await all(client);
	const path = pathOf(boxes, name);
	const box = boxes.find((b) => b.path === path);
	if (box && specialName(box))
		throw new ICloudMailError(
			'That is one of the mailboxes every iCloud account has, and it can not be renamed or deleted.',
			'built_in',
		);
	return path;
}

const parts = (path: string) => path.split('/').filter(Boolean);

export const mailboxes = {
	list: operation({
		...schemas.mailboxesList,
		riskLevel: 'read',
		description: 'List the mailboxes (folders) with their message counts',
		run: (key) =>
			withImap(key, 'mailboxes.list', async (client) => {
				const boxes = await client.list({
					statusQuery: { messages: true, unseen: true },
				});
				return {
					mailboxes: boxes
						.filter((box) => !box.flags.has('\\Noselect'))
						.map((box) => {
							const role = specialName(box);
							return {
								path: box.path,
								name: box.name,
								...(role ? { role } : {}),
								...(box.status?.messages !== undefined
									? { messages: box.status.messages }
									: {}),
								...(box.status?.unseen !== undefined
									? { unread: box.status.unseen }
									: {}),
							};
						}),
				};
			}),
	}),
	create: operation({
		...schemas.mailboxesCreate,
		riskLevel: 'write',
		description: 'Add a mailbox (folder)',
		run: (key, { path }) =>
			withImap(
				key,
				'mailboxes.create',
				async (client) => {
					const made = await client.mailboxCreate(parts(path));
					if (!made.created)
						throw new ICloudMailError(
							'There is already a mailbox by that name.',
							'exists',
						);
					return { path: made.path };
				},
				{ write: true },
			),
	}),
	rename: operation({
		...schemas.mailboxesRename,
		riskLevel: 'write',
		description:
			'Rename a mailbox (folder) or move it into another. Ids of the messages in it change',
		run: (key, { mailbox, newPath }) =>
			withImap(
				key,
				'mailboxes.rename',
				async (client) => {
					const from = await ownMailbox(client, mailbox);
					const { newPath: path } = await client.mailboxRename(
						from,
						parts(newPath),
					);
					return { path };
				},
				{ write: true },
			),
	}),
	delete: operation({
		...schemas.mailboxesDelete,
		riskLevel: 'destructive',
		description:
			'Delete a mailbox (folder) and every message in it, for good. Move the messages out first to keep them',
		run: (key, { mailbox }) =>
			withImap(
				key,
				'mailboxes.delete',
				async (client) => {
					await client.mailboxDelete(await ownMailbox(client, mailbox));
					return { deleted: true as const };
				},
				{ write: true },
			),
	}),
};
