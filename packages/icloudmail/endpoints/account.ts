import { identity } from '../compose';
import { readLogin, withImap } from '../connection';
import { mailboxes, SPECIAL } from '../read';
import { operation } from './operation';
import { schemas } from './types';

export const account = {
	get: operation({
		...schemas.accountGet,
		riskLevel: 'read',
		description:
			"Get the connected address, the owner's name and the inbox's message counts",
		run: (key) =>
			withImap(key, 'account.get', async (client) => {
				const { email } = readLogin(key);
				const inbox = await client.status('INBOX', {
					messages: true,
					unseen: true,
				});
				const boxes = await mailboxes(client);
				const sent = boxes.find((box) => box.specialUse === SPECIAL.sent);
				const name = (await identity(client, sent?.path)).get(email);
				return {
					email,
					...(name ? { name } : {}),
					messages: (inbox && inbox.messages) || 0,
					unread: (inbox && inbox.unseen) || 0,
				};
			}),
	}),
};
