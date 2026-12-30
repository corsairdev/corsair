// Finding people the way someone asks for them. iCloud can search too, but it
// looks for "Zoe" and misses "Zoë", and for 4155550199 and misses (415) 555-0199.
//
// An agent may write to or call whoever comes back, so a full email address finds
// only the people who have it, a phone number may differ by no more than a missing
// country or area code, and words match from the start: "ana" is not a manager.
import type { Contact } from './vcard';

/** Letters that Unicode doesn't take apart into a plain one and a mark. */
const PLAIN: Record<string, string> = {
	ø: 'o',
	ł: 'l',
	đ: 'd',
	ð: 'd',
	ı: 'i',
	ß: 'ss',
	æ: 'ae',
	œ: 'oe',
	þ: 'th',
};
export const fold = (value: string) =>
	value
		.normalize('NFKD')
		.replace(/\p{M}/gu, '')
		.toLowerCase()
		.replace(/[øłđðıßæœþ]/g, (letter) => PLAIN[letter] ?? letter);
const digits = (value: string) => value.normalize('NFKD').replace(/\D/g, '');
/** Chinese, Japanese and Korean names run together, so a part can begin anywhere. */
const RUNS_ON =
	/[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const wordsOf = (value: string) =>
	fold(value)
		// O'Brien is one name, whichever apostrophe wrote it.
		.replace(/(?<=\p{L})['’‘ʼ`´](?=\p{L})/gu, '')
		.split(/[^\p{L}\p{N}]+/u)
		.filter(Boolean);

/** Written with its country code, so nothing about it is left to guess. */
const isInternational = (phone: string) =>
	/^(\+|00)/.test(phone.normalize('NFKD').replace(/[^+\d]/g, ''));

/** 100 for the same number, 90 when one side leaves out the country code, 50 for a part that was asked for. */
function phoneScore(stored: string, asked: string): number {
	const a = digits(stored);
	const b = digits(asked);
	if (!a || !b) return 0;
	const bare = (n: string) =>
		(n.length >= 9 ? n.replace(/^00/, '') : n).replace(/^0/, '');
	const [have, want] = [bare(a), bare(b)];
	if (have === want) return 100;
	const [short, long] = have.length < want.length ? [have, want] : [want, have];
	if (
		// +91 20 2555 0100 ends like +1 202 555 0100, and is someone else.
		!(isInternational(stored) && isInternational(asked)) &&
		short.length >= 7 &&
		long.length - short.length <= 3 &&
		long.endsWith(short)
	)
		return 90;
	// Up to seven digits is what people remember of a number, not a whole one.
	return b.length <= 7 && a.includes(b) ? 50 : 0;
}

/** How well a contact fits, or 0 when it doesn't. */
export function score(contact: Contact, query: string): number {
	const asked = query.trim();
	if (/^[^\s@]+@[^\s@]+$/.test(asked))
		return contact.emails.some(
			({ email }) => email.toLowerCase() === asked.toLowerCase(),
		)
			? 100
			: 0;
	// Spaces, dashes, dots, brackets, and the marks that come along when a number is pasted.
	if (
		/^[+\d\s().\-/\p{Pd}\p{Cf}]+$/u.test(asked) &&
		digits(asked).length >= 3
	) {
		const best = Math.max(
			0,
			...contact.phones.map(({ phone }) => phoneScore(phone, asked)),
		);
		if (best || digits(asked).length >= 7) return best;
	}
	return wordScore(contact, asked);
}

function wordScore(contact: Contact, query: string): number {
	const wanted = wordsOf(query);
	if (!wanted.length) return 0;
	const matches = (texts: (string | null)[]) => {
		const words = texts.flatMap((text) => (text ? wordsOf(text) : []));
		return (whole: boolean) =>
			wanted.every((word) =>
				words.some((have) =>
					whole
						? have === word
						: have.startsWith(word) ||
							(RUNS_ON.test(word) && have.includes(word)),
				),
			);
	};
	const names = [
		contact.name,
		contact.firstName,
		contact.middleName,
		contact.lastName,
		contact.nickname,
	];
	const inName = matches(names);
	if (wordsOf(contact.name).join(' ') === wanted.join(' ')) return 100;
	if (inName(true)) return 80;
	if (inName(false)) return 60;
	const anywhere = matches([
		...names,
		contact.company,
		contact.department,
		contact.jobTitle,
		contact.note,
		contact.birthday,
		...contact.emails.map(({ email }) => email),
		...contact.phones.map(({ phone }) => phone),
		...contact.urls.map(({ url }) => url),
		...contact.relatedNames.map(({ name }) => name),
		...contact.socialProfiles.flatMap(({ username, url }) => [username, url]),
		...contact.addresses.flatMap((address) => [
			address.poBox,
			address.street,
			address.city,
			address.state,
			address.postalCode,
			address.country,
		]),
	]);
	return anywhere(true) ? 30 : anywhere(false) ? 20 : 0;
}
