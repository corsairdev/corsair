import { randomUUID } from 'node:crypto';
import { ICloudContactsError } from '../dav';
import type { Stored } from '../store';
import { edit, readGroups, readMany, readOne, remove, save } from '../store';
import type { Card } from '../vcard';
import {
	changeMembers,
	createGroup,
	isGroup,
	isUuid,
	membersOf,
	nameOf,
	renameGroup,
	sameUid,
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
		run: async (key) => {
			const unreadable: string[] = [];
			return {
				groups: (await readGroups(key, 'groups.list', unreadable))
					.filter(({ card }) => isGroup(card))
					.map(read)
					.sort((a, b) => a.name.localeCompare(b.name)),
				unreadable,
			};
		},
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
			'Take contacts out of a group. The contacts themselves stay. For someone who was deleted, send the uid that contacts.delete returned',
		run: async (key, { groupId, contactIds }) => {
			const ids = [...new Set(contactIds)];
			const unreadable: string[] = [];
			const known = new Map(
				(await readMany(key, 'groups.removeContacts', ids, unreadable)).map(
					({ id, card }) => [id, uidOf(card)],
				),
			);
			// Still there, so not someone who was deleted, and nobody can say who it is.
			if (unreadable.length)
				throw new ICloudContactsError(
					'Nothing was changed: iCloud did not send one of these contacts in a form the plugin can read.',
					'bad_reply',
				);
			return {
				group: read(
					await edit(
						key,
						'groups.removeContacts',
						groupId,
						undefined,
						(card) => {
							const members = new Set(membersOf(group(card)).map(sameUid));
							const uids = ids.map((id) => {
								const uid = known.get(id);
								if (uid) return uid;
								// Someone who was deleted is still a member, by their uid.
								if (members.has(sameUid(id))) return id;
								// The file of a card is mostly named by its uid. Only a UUID can't
								// also be the uid of somebody else.
								const name = id.replace(/\.vcf$/i, '');
								if (isUuid(name) && members.has(sameUid(name))) return name;
								throw new ICloudContactsError(
									'Nothing was changed: one of these ids is neither a contact nor a member of the group. For a deleted contact, send its uid.',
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
