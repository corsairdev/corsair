import { randomUUID } from 'node:crypto';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { dav, ICloudContactsError, mayHaveLanded } from '../dav';
import { fold, score } from '../search';
import type { Stored } from '../store';
import {
	edit,
	listIds,
	readAll,
	readGroups,
	readMany,
	readOne,
	remove,
	save,
} from '../store';
import type { Card } from '../vcard';
import {
	adoptCard,
	applyFields,
	callIt,
	changeMembers,
	createCard,
	decodeFile,
	describe,
	isGroup,
	membersOf,
	photoOf,
	photoType,
	readCards,
	sameUid,
	setPhoto,
	uidOf,
	withPhoto,
	writeCard,
} from '../vcard';
import { operation } from './operation';
import { schemas } from './types';

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_IMPORT_BYTES = 20 * 1024 * 1024;
const MAX_IMPORT_CONTACTS = 200;
/** Each photo is a request of its own, and a whole address book of them would take minutes. */
const MAX_EXPORT_PHOTOS = 25;
const AT_ONCE = 4;

const invalid = (message: string) =>
	new ICloudContactsError(message, 'invalid');
const read = ({ card, ...place }: Stored) => describe(card, place);

/** A file from the caller. It is read before anything goes to iCloud, so one that can't be read is a refusal. */
const readFile: typeof resolveFileInput = (input, options) =>
	resolveFileInput(input, options).catch((error) => {
		throw invalid(error.message);
	});

/** A group is stored as a card too, and must not be edited as if it were a person. */
function person(stored: Stored): Stored {
	if (isGroup(stored.card))
		throw invalid('This id is a group. Use the groups operations for it.');
	return stored;
}
const change =
	(make: (card: Card) => Card) =>
	(card: Card): Card =>
		make(person({ id: '', etag: null, card }).card);

/** People in a group, whatever their cards' file names are. */
export async function groupMembers(
	key: string,
	op: string,
	groupId: string,
	unreadable: string[],
) {
	const group = await readOne(key, op, groupId);
	if (!isGroup(group.card)) throw invalid('That id is a contact, not a group.');
	const uids = membersOf(group.card);
	const direct = await readMany(
		key,
		op,
		uids.map((uid) => `${uid}.vcf`),
		unreadable,
	);
	const people = (cards: Stored[]) =>
		cards.filter(({ card }) => !isGroup(card));
	// Cards made by other apps can be stored under a name that is not their uid, so
	// a card found by name counts only when it also says it is that member.
	const wanted = new Set(uids.map(sameUid));
	const found = new Set(direct.map(({ card }) => sameUid(uidOf(card) ?? '')));
	if (
		direct.length === uids.length &&
		[...wanted].every((uid) => found.has(uid))
	)
		return people(direct);
	unreadable.length = 0;
	return people(await readAll(key, op, unreadable)).filter(({ card }) =>
		wanted.has(sameUid(uidOf(card) ?? '')),
	);
}

/** A photo's bytes, from the card or from the link iCloud put in its place. */
async function photoBytes(key: string, op: string, card: Card) {
	const photo = photoOf(card);
	if (!photo) return null;
	if ('bytes' in photo) return photo.bytes;
	// iCloud keeps photos on another of its servers, behind the same login.
	return (await dav(key, { op, method: 'GET', url: photo.url })).bytes;
}

/**
 * A deleted person's uid stays in every group they were in, so they are taken
 * out. Returns the groups that could not be read or changed, or null when iCloud
 * didn't say which there are. The delete itself is done by then.
 */
async function leaveGroups(
	key: string,
	uid: string | null,
): Promise<string[] | null> {
	if (!uid) return [];
	const missed: string[] = [];
	const groups = await readGroups(key, 'contacts.delete', missed).catch(
		() => null,
	);
	if (!groups) return null;
	for (const { id, card } of groups) {
		if (!membersOf(card).some((member) => sameUid(member) === sameUid(uid)))
			continue;
		await edit(key, 'contacts.delete', id, undefined, (current) =>
			changeMembers(current, [], [uid]),
		).catch(() => missed.push(id));
	}
	return missed;
}

export const contacts = {
	list: operation({
		...schemas.contactsList,
		riskLevel: 'read',
		description:
			'List contacts, all or those in one group, a page at a time. To find someone, use contacts.search',
		run: async (key, { groupId, limit, cursor }) => {
			const unreadable: string[] = [];
			if (groupId) {
				const found = (
					await groupMembers(key, 'contacts.list', groupId, unreadable)
				).sort((a, b) => (a.id < b.id ? -1 : 1));
				const rest = cursor ? found.filter(({ id }) => id > cursor) : found;
				const page = rest.slice(0, limit);
				return {
					contacts: page.map(read),
					nextCursor: rest.length > limit ? (page.at(-1)?.id ?? null) : null,
					unreadable,
				};
			}
			const ids = await listIds(key, 'contacts.list');
			const rest = cursor ? ids.filter((id) => id > cursor) : ids;
			const page: Stored[] = [];
			let seen = 0;
			// Groups sit between the people, so a page may need a second look.
			while (page.length < limit && seen < rest.length) {
				const next = rest.slice(seen, seen + limit - page.length);
				seen += next.length;
				page.push(
					...(await readMany(key, 'contacts.list', next, unreadable)).filter(
						({ card }) => !isGroup(card),
					),
				);
			}
			return {
				contacts: page.map(read),
				nextCursor: seen < rest.length ? (rest[seen - 1] ?? null) : null,
				unreadable,
			};
		},
	}),
	search: operation({
		...schemas.contactsSearch,
		riskLevel: 'read',
		description:
			'Find contacts by name, email, phone number, company, place or note. Accents, case and phone formats do not matter. A full email finds only who has it. A full phone number also finds one that differs only by a missing country or area code, and three to seven digits match anywhere in a number. Check the name before you write to or call someone',
		run: async (key, { query, limit }) => {
			const unreadable: string[] = [];
			const found = (await readAll(key, 'contacts.search', unreadable))
				.filter(({ card }) => !isGroup(card))
				.map((stored) => {
					const contact = read(stored);
					return { contact, fit: score(contact, query) };
				})
				.filter(({ fit }) => fit > 0)
				.sort(
					(a, b) =>
						b.fit - a.fit ||
						fold(a.contact.name).localeCompare(fold(b.contact.name)),
				);
			return {
				contacts: found.slice(0, limit).map(({ contact }) => contact),
				total: found.length,
				unreadable,
			};
		},
	}),
	get: operation({
		...schemas.contactsGet,
		riskLevel: 'read',
		description: 'Get one contact',
		run: async (key, { contactId }) => ({
			contact: read(person(await readOne(key, 'contacts.get', contactId))),
		}),
	}),
	create: operation({
		...schemas.contactsCreate,
		riskLevel: 'write',
		description:
			'Add a contact. Needs a name, company, email or phone number. Search first: iCloud does not merge duplicates',
		run: async (key, { uid: given, ...fields }) => {
			const uid = given ?? randomUUID().toUpperCase();
			const card = createCard(uid, fields);
			const id = `${uid}.vcf`;
			const etag = await save(key, 'contacts.create', id, card, null);
			return { contact: read({ id, etag, card }) };
		},
	}),
	update: operation({
		...schemas.contactsUpdate,
		riskLevel: 'write',
		description:
			'Change a contact. Only the fields you send change, and null clears one. A list you send, such as phones, replaces the whole list: read the contact first to add to it',
		run: async (key, { contactId, etag, ...fields }) => {
			if (!Object.values(fields).some((value) => value !== undefined))
				throw invalid('Send at least one field to change.');
			return {
				contact: read(
					await edit(
						key,
						'contacts.update',
						contactId,
						etag,
						change((card) => applyFields(card, fields)),
					),
				),
			};
		},
	}),
	delete: operation({
		...schemas.contactsDelete,
		riskLevel: 'destructive',
		description:
			"Delete a contact from iCloud, its groups and all the owner's devices. Send the etag you read with it, so that only that version is deleted",
		run: async (key, { contactId, etag }) => {
			// Read first, so a group id can't delete a group from here.
			const stored = person(await readOne(key, 'contacts.delete', contactId));
			await remove(
				key,
				'contacts.delete',
				contactId,
				etag ?? stored.etag ?? undefined,
			);
			const uid = uidOf(stored.card);
			return {
				deleted: true as const,
				contactId,
				uid,
				stillInGroups: await leaveGroups(key, uid),
			};
		},
	}),
	getPhoto: operation({
		...schemas.contactsGetPhoto,
		riskLevel: 'read',
		description: "Get a contact's photo as a file",
		run: async (key, { contactId }) => {
			const { card } = person(
				await readOne(key, 'contacts.getPhoto', contactId),
			);
			const bytes = await photoBytes(key, 'contacts.getPhoto', card);
			if (!bytes)
				throw new ICloudContactsError(
					'This contact has no photo.',
					'not_found',
				);
			const [extension, contentType] = photoType(bytes) ?? [
				'bin',
				'application/octet-stream',
			];
			return toFileOutput(bytes, contentType, {
				filename: `${contactId.replace(/\.vcf$/i, '')}.${extension.toLowerCase()}`,
			});
		},
	}),
	updatePhoto: operation({
		...schemas.contactsUpdatePhoto,
		riskLevel: 'write',
		description: "Set or replace a contact's photo",
		run: async (key, { contactId, etag, photo }) => {
			const { bytes } = await readFile(photo, {
				maxBytes: MAX_PHOTO_BYTES,
				fallbackName: 'photo',
			});
			return {
				contact: read(
					await edit(
						key,
						'contacts.updatePhoto',
						contactId,
						etag,
						change((card) => setPhoto(card, bytes)),
					),
				),
			};
		},
	}),
	deletePhoto: operation({
		...schemas.contactsDeletePhoto,
		riskLevel: 'destructive',
		description: "Remove a contact's photo",
		run: async (key, { contactId, etag }) => ({
			contact: read(
				await edit(
					key,
					'contacts.deletePhoto',
					contactId,
					etag,
					change((card) => setPhoto(card, null)),
				),
			),
		}),
	}),
	export: operation({
		...schemas.contactsExport,
		riskLevel: 'read',
		description:
			'Get contacts as one .vcf file, to hand to another app. For photos too, ask for 25 contacts at most: with more, the file has none. photosMissing lists whose photo is not in it',
		run: async (key, { contactIds }) => {
			const ids = [...new Set(contactIds)];
			const found = await readMany(key, 'contacts.export', ids);
			if (found.length < ids.length) {
				const here = new Set(found.map(({ id }) => id));
				throw new ICloudContactsError(
					`Nothing was exported: ${ids.filter((id) => !here.has(id)).length} of these ids are not contacts any more. Search again for current ids.`,
					'not_found',
				);
			}
			for (const stored of found) person(stored);
			const cards: Card[] = [];
			const photosMissing: string[] = [];
			for (let i = 0; i < found.length; i += AT_ONCE)
				cards.push(
					...(await Promise.all(
						found.slice(i, i + AT_ONCE).map(async ({ id, card }) => {
							const bytes =
								found.length > MAX_EXPORT_PHOTOS
									? null
									: await photoBytes(key, 'contacts.export', card).catch(
											() => null,
										);
							const made = withPhoto(card, bytes);
							if (photoOf(card) && !photoOf(made)) photosMissing.push(id);
							return made;
						}),
					)),
				);
			return {
				...toFileOutput(
					Buffer.from(cards.map(writeCard).join(''), 'utf8'),
					'text/vcard',
					{ filename: 'contacts.vcf' },
				),
				photosMissing,
			};
		},
	}),
	import: operation({
		...schemas.contactsImport,
		riskLevel: 'write',
		description:
			'Add the contacts of a .vcf file. Each becomes a new contact, even when the person is there already. leftOut names what could not come along',
		run: async (key, { file }) => {
			const { bytes } = await readFile(file, {
				maxBytes: MAX_IMPORT_BYTES,
				fallbackName: 'contacts.vcf',
			});
			const cards = readCards(decodeFile(bytes)).filter(
				(card) => !isGroup(card),
			);
			if (!cards.length)
				throw invalid('This is not a .vcf file with contacts in it.');
			if (cards.length > MAX_IMPORT_CONTACTS)
				throw invalid(
					`The file has ${cards.length} contacts. Import ${MAX_IMPORT_CONTACTS} at most in one call.`,
				);
			const imported: {
				contactId: string;
				name: string;
				leftOut: string[];
			}[] = [];
			const failed: {
				name: string;
				reason: string;
				contactId: string | null;
			}[] = [];
			let refusal: ApiError | undefined;
			const add = async (card: Card) => {
				const uid = randomUUID().toUpperCase();
				const contactId = `${uid}.vcf`;
				try {
					const { card: made, leftOut } = adoptCard(card, uid);
					await save(key, 'contacts.import', contactId, made, null);
					imported.push({ contactId, name: callIt(made), leftOut });
				} catch (error) {
					if (!(error instanceof ApiError)) throw error;
					refusal ??= error;
					failed.push({
						name: callIt(card),
						reason: error.message,
						contactId: mayHaveLanded(error) ? contactId : null,
					});
				}
			};
			for (let i = 0; i < cards.length; i += AT_ONCE)
				await Promise.all(cards.slice(i, i + AT_ONCE).map(add));
			// Nothing saved and nothing in doubt: the first refusal as it came, with its status.
			if (
				!imported.length &&
				refusal &&
				failed.every(({ contactId }) => contactId === null)
			)
				throw refusal;
			return { imported, failed };
		},
	}),
};
