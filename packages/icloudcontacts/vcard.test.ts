import { score } from './search';
import {
	adoptCard,
	applyFields,
	changeMembers,
	createCard,
	createGroup,
	describe as describeCard,
	membersOf,
	photoOf,
	readCard,
	readCards,
	renameGroup,
	setPhoto,
	writeCard,
} from './vcard';

const vcf = (...lines: string[]) =>
	['BEGIN:VCARD', 'VERSION:3.0', ...lines, 'END:VCARD', ''].join('\r\n');
const place = { id: 'a.vcf', etag: '"1"' };
const read = (text: string) => describeCard(readCard(text), place);

/** What an iPhone writes, quirks included. */
const IPHONE = vcf(
	'PRODID:-//Apple Inc.//iPhone OS 27.1//EN',
	'N:Núñez;Ana;María;Dra.;',
	'FN:Dra. Ana María Núñez',
	'ORG:Clínica Sol\\, S.A.;Cardiología',
	'EMAIL;type=INTERNET;type=HOME;type=pref:Ana@Example.com',
	'item1.EMAIL;type=INTERNET:ana@clinic.example',
	'item1.X-ABLabel:Consulta',
	'TEL;type=IPHONE;type=CELL;type=VOICE;type=pref:+34 612 34 56 78',
	'TEL;type=WORK;type=FAX:+34 91 555 00 00',
	'item2.ADR;type=HOME;type=pref:;;Calle Mayor 5\\n2º A;Madrid;;28013;España',
	'item2.X-ABADR:es',
	'item2.X-APPLE-SUBLOCALITY:Centro',
	'item3.URL;type=pref:https\\://ana.example/a?b=1\\,2',
	'item3.X-ABLabel:_$!<HomePage>!$_',
	'item4.X-ABRELATEDNAMES;type=pref:Luis',
	'item4.X-ABLabel:_$!<Spouse>!$_',
	'item5.X-ABDATE;type=pref:2015-09-12',
	'item5.X-ABLabel:_$!<Anniversary>!$_',
	'X-SOCIALPROFILE;type=linkedin;x-user=ananunez:http://www.linkedin.com/in/ananunez',
	'BDAY;X-APPLE-OMIT-YEAR=1604;value=date:1604-02-29',
	'NOTE:Línea uno\\nLínea dos\\; fin',
	'PHOTO;X-ABCROP-RECTANGLE=ABClipRect_1&0&0&512&512&52I5==;VALUE=uri:https://gat',
	' eway.icloud.com/contacts/1/ck/card/abc',
	'X-IMAGEHASH:abc=',
	'REV:2026-11-02T08:15:30Z',
	'UID:1E482EE8-BC3E-4E09-8AD4-2E4973A902BF',
);

describe('reading a card', () => {
	it('reads what an iPhone wrote', () => {
		expect(read(IPHONE)).toEqual({
			id: 'a.vcf',
			etag: '"1"',
			uid: '1E482EE8-BC3E-4E09-8AD4-2E4973A902BF',
			name: 'Dra. Ana María Núñez',
			prefix: 'Dra.',
			firstName: 'Ana',
			middleName: 'María',
			lastName: 'Núñez',
			suffix: null,
			nickname: null,
			company: 'Clínica Sol, S.A.',
			department: 'Cardiología',
			jobTitle: null,
			isCompany: false,
			emails: [
				{ email: 'Ana@Example.com', label: 'home' },
				{ email: 'ana@clinic.example', label: 'Consulta' },
			],
			phones: [
				{ phone: '+34 612 34 56 78', label: 'iphone' },
				{ phone: '+34 91 555 00 00', label: 'work fax' },
			],
			addresses: [
				{
					street: 'Calle Mayor 5\n2º A',
					city: 'Madrid',
					state: null,
					postalCode: '28013',
					country: 'España',
					label: 'home',
				},
			],
			urls: [{ url: 'https://ana.example/a?b=1,2', label: 'homepage' }],
			relatedNames: [{ name: 'Luis', label: 'spouse' }],
			dates: [{ date: '2015-09-12', label: 'anniversary' }],
			socialProfiles: [
				{
					service: 'linkedin',
					username: 'ananunez',
					url: 'http://www.linkedin.com/in/ananunez',
				},
			],
			birthday: '--02-29',
			note: 'Línea uno\nLínea dos; fin',
			hasPhoto: true,
			updatedAt: '2026-11-02T08:15:30.000Z',
		});
		expect(photoOf(readCard(IPHONE))).toEqual({
			url: 'https://gateway.icloud.com/contacts/1/ck/card/abc',
		});
	});

	it('writes back what it read, byte for byte in content', () => {
		const flat = (text: string) => text.replaceAll('\r\n ', '');
		expect(flat(writeCard(readCard(IPHONE)))).toBe(flat(IPHONE));
	});

	it('survives damaged and odd cards', () => {
		expect(readCards('not a card')).toEqual([]);
		expect(readCards('BEGIN:VCARD\nFN:Cut off')).toEqual([]);
		expect(read(vcf('no colon here', ':x', 'FN:Ok', 'TEL:', 'N')).name).toBe(
			'Ok',
		);
		expect(() => readCard('')).toThrow(/not a vCard/);
		const long = `FN:${'\\'.repeat(50_000)}`;
		const start = Date.now();
		read(
			vcf(
				long,
				`ADR:${';'.repeat(50_000)}`,
				`TEL${';type="'.repeat(20_000)}:1`,
			),
		);
		expect(Date.now() - start).toBeLessThan(2000);
	});
});

describe('changing a card', () => {
	const change = (fields: Parameters<typeof applyFields>[1], from = IPHONE) =>
		writeCard(applyFields(readCard(from), fields)).replaceAll('\r\n ', '');

	it('touches only the lines it is about', () => {
		const before = IPHONE.replaceAll('\r\n ', '').split('\r\n');
		const after = change({ nickname: 'Anita', note: null }).split('\r\n');
		const gone = before.filter((l) => !after.includes(l));
		const added = after.filter((l) => !before.includes(l));
		expect(gone).toEqual([
			'NOTE:Línea uno\\nLínea dos\\; fin',
			'REV:2026-11-02T08:15:30Z',
		]);
		expect(added).toEqual([expect.stringMatching(/^REV:20/), 'NICKNAME:Anita']);
	});

	it('keeps an unchanged phone, email or address with all Apple stored beside it', () => {
		const contact = read(IPHONE);
		const text = change({
			emails: [
				...contact.emails.map(({ email, label }) => ({
					email: email.toLowerCase(),
					label,
				})),
				{ email: 'new@example.com', label: 'work' },
			],
			phones: contact.phones.slice(0, 1),
			addresses: contact.addresses,
		});
		for (const kept of [
			'EMAIL;type=INTERNET;type=HOME;type=pref:Ana@Example.com',
			'item1.X-ABLabel:Consulta',
			'item2.X-APPLE-SUBLOCALITY:Centro',
			'TEL;type=IPHONE;type=CELL;type=VOICE;type=pref:+34 612 34 56 78',
		])
			expect(text).toContain(kept);
		expect(text).toContain('EMAIL;type=INTERNET;type=WORK:new@example.com');
		expect(text).not.toContain('FAX');
	});

	it("takes a removed value's label with it, and gives a new label a free group", () => {
		const text = change({
			emails: [{ email: 'x@example.com', label: 'Night, shift' }],
		});
		expect(text).not.toContain('Consulta');
		expect(text).toContain(
			'item6.EMAIL;type=INTERNET:x@example.com\r\nitem6.X-ABLabel:Night\\, shift',
		);
		expect(
			change({
				urls: [{ url: 'https://b.example', label: 'blog' }],
				relatedNames: [],
			}),
		).not.toContain('Spouse');
	});

	it('relabels a value that stays the same', () => {
		const phones = read(
			change({ phones: [{ phone: '+34 612 34 56 78', label: 'work' }] }),
		).phones;
		expect(phones).toEqual([{ phone: '+34 612 34 56 78', label: 'work' }]);
	});

	it('updates the shown name with the parts, and only then', () => {
		expect(read(change({ firstName: 'Eva', prefix: null })).name).toBe(
			'Eva María Núñez',
		);
		expect(read(change({ jobTitle: 'Doctora' })).name).toBe(
			'Dra. Ana María Núñez',
		);
		expect(
			createCard('u', { firstName: '太郎', lastName: '山田' }).find(
				({ name }) => name === 'FN',
			)?.value,
		).toBe('山田 太郎');
	});

	it('files a card without a person under its company', () => {
		const text = writeCard(
			createCard('u', {
				company: 'Acme; Co',
				phones: [{ phone: '1 800 555 0100', label: 'main' }],
			}),
		);
		expect(text).toContain('FN:Acme\\; Co');
		expect(text).toContain('X-ABShowAs:COMPANY');
		expect(text).toContain('TEL;type=MAIN;type=pref:1 800 555 0100');
		expect(read(text)).toMatchObject({ isCompany: true, name: 'Acme; Co' });
		const person = change({ firstName: 'Bo' }, text);
		expect(person).not.toContain('X-ABShowAs');
		expect(read(person)).toMatchObject({ name: 'Bo', company: 'Acme; Co' });
	});

	it.each([
		[{ emails: [] }, /needs a name/],
		[{ firstName: ' ' }, /needs a name/],
		[{ firstName: 'A', birthday: '1990-02-30' }, /must be real/],
		[{ firstName: 'A', birthday: 'spring' }, /must be real/],
		[{ firstName: 'A', dates: [{ date: '04-09' }] }, /must be real/],
	])('refuses %j', (fields, message) => {
		expect(() => createCard('u', fields)).toThrow(message);
	});

	it('cannot be tricked into writing extra lines', () => {
		const text = writeCard(
			createCard('u', {
				firstName: 'A\r\nTEL:666',
				emails: [{ email: 'a@example.com\r\nNOTE:x', label: 'L\r\nEND:VCARD' }],
				phones: [{ phone: '1\nTEL:2' }],
				urls: [{ url: 'https://x.example\r\nBDAY:2000-01-01' }],
			}),
		);
		expect(
			text
				.split('\r\n')
				.filter((l) => /^(TEL:666|NOTE|END:VCARD|BDAY|TEL:2)/.test(l)),
		).toEqual(['END:VCARD']);
	});

	it('folds long lines without breaking a character', () => {
		const note = '日本語🎉'.repeat(60);
		const text = writeCard(createCard('u', { firstName: 'A', note }));
		for (const line of text.split('\r\n'))
			expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
		expect(read(text).note).toBe(note);
	});
});

describe('files from other apps', () => {
	it('takes an old Android export (2.1, quoted-printable)', () => {
		const [card] = readCards(
			[
				'BEGIN:VCARD',
				'VERSION:2.1',
				'N;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:M=C3=BCller;J=C3=',
				'=BCrgen;;;',
				'FN;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:J=C3=BCrgen M=C3=BCller',
				'TEL;CELL;PREF:+49 30 901820',
				'EMAIL;HOME:jm@example.de',
				'END:VCARD',
			].join('\r\n'),
		);
		const made = describeCard(adoptCard(card!, 'NEW'), place);
		expect(made).toMatchObject({
			uid: 'NEW',
			name: 'Jürgen Müller',
			phones: [{ phone: '+49 30 901820', label: 'mobile' }],
			emails: [{ email: 'jm@example.de', label: 'home' }],
		});
	});

	it('takes a 4.0 card, photo and all, and one with only a full name', () => {
		const png = Buffer.from('89504e470d0a1a0a00', 'hex').toString('base64');
		const [card, plain] = readCards(
			`BEGIN:VCARD\nVERSION:4.0\nFN:Bo Li\nN:Li;Bo;;;\nTEL;TYPE="work,voice";VALUE=uri:tel:+1-555-0100\nBDAY:--0409\nPHOTO:data:image/png;base64,${png}\nEND:VCARD\nBEGIN:VCARD\nVERSION:4.0\nFN:Just A Name\nEND:VCARD\n`,
		);
		const made = adoptCard(card!, 'NEW');
		expect(describeCard(made, place)).toMatchObject({
			phones: [{ phone: '+1-555-0100', label: 'work' }],
			birthday: '--04-09',
			hasPhoto: true,
		});
		expect(photoOf(made)).toEqual({ bytes: Buffer.from(png, 'base64') });
		expect(describeCard(adoptCard(plain!, 'N2'), place).name).toBe(
			'Just A Name',
		);
	});

	it('keeps a 3.0 card as it is, with a new identity and no memberships', () => {
		const text = writeCard(adoptCard(readCard(IPHONE), 'NEW'));
		expect(text).toContain('UID:NEW');
		expect(text).not.toContain('1E482EE8');
		expect(text).toContain('item2.X-APPLE-SUBLOCALITY:Centro');
	});
});

it('replaces a photo and refuses what is not one', () => {
	const jpeg = Uint8Array.from([0xff, 0xd8, 0xff, 1, 2]);
	const card = setPhoto(readCard(IPHONE), jpeg);
	expect(writeCard(card)).toContain('PHOTO;ENCODING=b;TYPE=JPEG:/9j/AQI=');
	expect(writeCard(card)).not.toMatch(/IMAGEHASH|gateway/);
	expect(photoOf(setPhoto(card, null))).toBeNull();
	expect(() => setPhoto(card, Buffer.from('<svg/>'))).toThrow(
		/JPEG, PNG or GIF/,
	);
});

it('adds and removes group members once each', () => {
	let group = changeMembers(
		createGroup('G', 'Team; A'),
		['u1', 'u2', 'u1'],
		[],
	);
	expect(membersOf(group)).toEqual(['u1', 'u2']);
	group = renameGroup(changeMembers(group, ['U2', 'u3'], ['U1']), 'Crew');
	expect(membersOf(group)).toEqual(['u2', 'u3']);
	expect(writeCard(group)).toContain('FN:Crew\r\nREV');
});

describe('search', () => {
	const ana = read(IPHONE);
	it.each([
		['nunez', 80],
		['ANA MARIA', 80],
		['an nu', 60],
		['ana@example.com', 100],
		['612345678', 100],
		['0034 612 34 56 78', 100],
		['+34 612 345 678', 100],
		['madrid cardiologia', 20],
		['luis', 20],
		['bob', 0],
		['ana bob', 0],
		['699999999', 0],
	])('%s scores %i', (query, expected) => {
		expect(score(ana, query)).toBe(expected);
	});
	it('matches a number stored without its country code', () => {
		const local = read(vcf('FN:B', 'TEL:(415) 555-0199'));
		expect(score(local, '+1 415 555 0199')).toBe(100);
		expect(score(local, '+1 212 555 0199')).toBe(0);
	});
});
