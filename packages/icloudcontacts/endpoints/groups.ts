import { randomUUID } from 'node:crypto';
import { ICloudContactsError } from '../dav';
import type { Stored } from '../store';
import { edit, readGroups, readMany, readOne, remove, save } from '../store';
import type { Card } from '../vcard';
import {
	changeMembers,
	createGroup,
	isGroup,
	membersOf,
	nameOf,
	renameGroup,
	uidOf,
} from '../vcard';
import { operation } from './operation';
import { schemas } from './types';

const read = ({ id, etag, card }: Stored) => ({
	id,
	etag,
	name: nameOf(card),
	contactCount: membersOf(card).length,
});

function group(card: Card): Card {
	if (!isGroup(card))
		throw new ICloudContactsError(
			'That id is a contact, not a group. Take one from groups.list.',
			'invalid',
		);
	return card;
}

/** Groups name people by the uid in their card, not by the card's id. */
async function uidsOf(key: string, op: string, contactIds: string[]) {
	const ids = [...new Set(contactIds)];
	const uids = (await readMany(key, op, ids)).flatMap(({ card }) =>
		isGroup(card) ? [] : (uidOf(card) ?? []),
	);
	if (uids.length < ids.length)
		throw new ICloudContactsError(
			`Nothing was changed: ${ids.length - uids.length} of these ids are not contacts. Search again for current ids.`,
			'not_found',
		);
	return uids;
}

export const groups = {
	list: operation({
		...schemas.groupsList,
		riskLevel: 'read',
		description:
			'List the contact groups (Apple also calls them lists) and how many people each has',
		run: async (key) => ({
			groups: (await readGroups(key, 'groups.list'))
				.filter(({ card }) => isGroup(card))
				.map(read)
				.sort((a, b) => a.name.localeCompare(b.name)),
		}),
	}),
	create: operation({
		...schemas.groupsCreate,
		riskLevel: 'write',
		description: 'Add a contact group, empty or with people in it',
		run: async (key, { name, contactIds }) => {
			const uids = contactIds?.length
				? await uidsOf(key, 'groups.create', contactIds)
				: [];
			const uid = randomUUID().toUpperCase();
			const id = `${uid}.vcf`;
			const card = changeMembers(createGroup(uid, name), uids, []);
			const etag = await save(key, 'groups.create', id, card, null);
			return { group: read({ id, etag, card }) };
		},
	}),
	update: operation({
		...schemas.groupsUpdate,
		riskLevel: 'write',
		description: 'Rename a contact group',
		run: async (key, { groupId, name }) => ({
			group: read(
				await edit(key, 'groups.update', groupId, undefined, (card) =>
					renameGroup(group(card), name),
				),
			),
		}),
	}),
	delete: operation({
		...schemas.groupsDelete,
		riskLevel: 'destructive',
		description: 'Delete a contact group. The people in it stay',
		run: async (key, { groupId }) => {
			const { card, etag } = await readOne(key, 'groups.delete', groupId);
			group(card);
			await remove(key, 'groups.delete', groupId, etag ?? undefined);
			return { deleted: true as const, groupId };
		},
	}),
	addContacts: operation({
		...schemas.groupsAddContacts,
		riskLevel: 'write',
		description: 'Put contacts in a group',
		run: async (key, { groupId, contactIds }) => {
			const uids = await uidsOf(key, 'groups.addContacts', contactIds);
			return {
				group: read(
					await edit(key, 'groups.addContacts', groupId, undefined, (card) =>
						changeMembers(group(card), uids, []),
					),
				),
			};
		},
	}),
	removeContacts: operation({
		...schemas.groupsRemoveContacts,
		riskLevel: 'write',
		description:
			'Take contacts out of a group. The contacts themselves stay. Also takes the id or uid of someone who was deleted',
		run: async (key, { groupId, contactIds }) => {
			const ids = [...new Set(contactIds)];
			const known = new Map(
				(await readMany(key, 'groups.removeContacts', ids)).map(
					({ id, card }) => [id, uidOf(card)],
				),
			);
			return {
				group: read(
					await edit(
						key,
						'groups.removeContacts',
						groupId,
						undefined,
						(card) => {
							const members = new Set(
								membersOf(group(card)).map((uid) => uid.toUpperCase()),
							);
							const uids = ids.map((id) => {
								const uid = known.get(id);
								if (uid) return uid;
								// Someone who was deleted is still a member, by the uid their id was made from.
								const gone = id.replace(/\.vcf$/i, '');
								if (members.has(gone.toUpperCase())) return gone;
								throw new ICloudContactsError(
									'Nothing was changed: one of these ids is neither a contact nor a member of the group.',
									'not_found',
								);
							});
							return changeMembers(card, [], uids);
						},
					),
				),
			};
		},
	}),
};
