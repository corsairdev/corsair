import type { BrevoContext } from '../index';
import type { Contact } from './contact-schema';

export function contactCacheFields(contact: Contact) {
	return {
		id: contact.id,
		email: contact.email ?? undefined,
		emailBlacklisted: contact.emailBlacklisted ?? undefined,
		smsBlacklisted: contact.smsBlacklisted ?? undefined,
		createdAt: contact.createdAt,
		modifiedAt: contact.modifiedAt,
		attributes: contact.attributes ?? undefined,
	};
}

/** Saves a page of contacts. A failed save never fails the read. */
export async function cacheContacts(
	ctx: BrevoContext,
	contacts: Contact[] | null | undefined,
): Promise<void> {
	if (!contacts || !ctx.db?.contacts) return;
	try {
		for (const contact of contacts) {
			await ctx.db.contacts.upsertByEntityId(
				String(contact.id),
				contactCacheFields(contact),
			);
		}
	} catch (error) {
		console.warn('Failed to save contacts to database:', error);
	}
}
