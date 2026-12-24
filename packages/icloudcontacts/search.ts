// Finding people the way someone asks for them. iCloud can search too, but it
// looks for "Zoe" and misses "Zoë", and for 4155550199 and misses (415) 555-0199.
import type { Contact } from './vcard';

export const fold = (value: string) =>
	value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
const digits = (value: string) => value.replace(/\D/g, '');

/** The same number with and without its country code: the last digits decide. */
function samePhone(stored: string, asked: string): boolean {
	const a = digits(stored);
	const b = digits(asked).replace(/^00/, '');
	if (a.includes(b)) return true;
	const local = (n: string) => n.replace(/^0+/, '');
	const [short, long] = [local(a), local(b)].sort(
		(x, y) => x.length - y.length,
	) as [string, string];
	return short.length >= 7 && long.endsWith(short);
}

/** How well a contact fits, or 0 when it doesn't. */
export function score(contact: Contact, query: string): number {
	if (/^[+\d\s().\-/]+$/.test(query) && digits(query).length >= 3)
		return contact.phones.some(({ phone }) => samePhone(phone, query))
			? 100
			: scoreWords(contact, query);
	return scoreWords(contact, query);
}

function scoreWords(contact: Contact, query: string): number {
	const wanted = fold(query);
	const name = fold(contact.name);
	const words = wanted.split(/\s+/).filter(Boolean);
	const names = fold(
		[contact.name, contact.firstName, contact.lastName, contact.nickname]
			.filter(Boolean)
			.join(' '),
	).split(/[\s,.-]+/);
	const emails = contact.emails.map(({ email }) => fold(email));
	const rest = fold(
		[
			contact.name,
			contact.nickname,
			contact.company,
			contact.department,
			contact.jobTitle,
			contact.note,
			contact.birthday,
			...contact.phones.map(({ phone }) => phone),
			...contact.urls.map(({ url }) => url),
			...contact.relatedNames.map((related) => related.name),
			...contact.socialProfiles.flatMap((p) => [p.username, p.url]),
			...contact.addresses.flatMap((a) => [
				a.street,
				a.city,
				a.state,
				a.postalCode,
				a.country,
			]),
			...emails,
		]
			.filter(Boolean)
			.join('\n'),
	);
	if (!words.length || !words.every((word) => rest.includes(word))) return 0;
	if (name === wanted || emails.includes(wanted)) return 100;
	if (words.every((word) => names.includes(word))) return 80;
	if (words.every((word) => names.some((part) => part.startsWith(word))))
		return 60;
	if (words.every((word) => name.includes(word))) return 40;
	return 20;
}
