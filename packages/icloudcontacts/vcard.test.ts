import { score } from './search';
import {
	adoptCard,
	applyFields,
	changeMembers,
	createCard,
	createGroup,
	decodeFile,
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
					poBox: null,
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
		expect(readCards('BEGIN:VCARD\nEND:VCARD')).toEqual([]);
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
			emails: [...contact.emails, { email: 'new@example.com', label: 'work' }],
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
		const made = describeCard(adoptCard(card!, 'NEW').card, place);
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
		const { card: made } = adoptCard(card!, 'NEW');
		expect(describeCard(made, place)).toMatchObject({
			phones: [{ phone: '+1-555-0100', label: 'work' }],
			birthday: '--04-09',
			hasPhoto: true,
		});
		expect(photoOf(made)).toEqual({ bytes: Buffer.from(png, 'base64') });
		expect(describeCard(adoptCard(plain!, 'N2').card, place).name).toBe(
			'Just A Name',
		);
	});

	it('keeps a 3.0 card as it is, with a new identity and no memberships', () => {
		const text = writeCard(adoptCard(readCard(IPHONE), 'NEW').card);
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
	group = renameGroup(changeMembers(group, ['u2', 'u3'], ['u1']), 'Crew');
	expect(membersOf(group)).toEqual(['u2', 'u3']);
	expect(writeCard(group)).toContain('FN:Crew\r\nREV');
	// A UUID is the same in either case. Any other uid can be somebody else's.
	const uuid = '5EE84432-9B5A-47B3-8F37-0123456789AB';
	group = changeMembers(group, [uuid, uuid.toLowerCase()], ['U2']);
	expect(membersOf(group)).toEqual(['u2', 'u3', uuid]);
	group = changeMembers(group, ['U3'], [uuid.toLowerCase()]);
	expect(membersOf(group)).toEqual(['u2', 'u3', 'U3']);
});

describe('search', () => {
	const ana = read(IPHONE);
	it.each([
		['nunez', 80],
		['ANA MARIA', 80],
		['an nu', 60],
		['ana maria nunez, dra', 80],
		['ana@example.com', 100],
		['+34 612 34 56 78', 100],
		['0034 612 34 56 78', 100],
		['612345678', 90],
		['\u202a+34\u2011612\u2011345\u2011678\u202c', 100],
		['345 678', 50],
		['madrid cardiologia', 30],
		['luis', 30],
		['28013', 30],
		['bob', 0],
		['ana bob', 0],
		['699999999', 0],
		['a@example.com', 0],
	])('%s scores %i', (query, expected) => {
		expect(score(ana, query)).toBe(expected);
	});

	it('gives the wrong person for none of these', () => {
		const card = (name: string, ...lines: string[]) =>
			read(vcf(`FN:${name}`, ...lines));
		expect(
			score(card('Diana', 'EMAIL:diana@example.com'), 'ana@example.com'),
		).toBe(0);
		expect(score(card('Bob Silva', 'TITLE:Manager'), 'ana silva')).toBe(0);
		expect(
			score(
				card('Carl', 'TEL:+1 415 200 0100', 'TEL:+1 212 555 0199'),
				'+1 415 555 0199',
			),
		).toBe(0);
		expect(score(card('Aaron', 'TEL:555-0199'), '+44 20 7555 0199')).toBe(0);
		expect(score(card('Eve', 'TEL:+1 717 555 0100'), '007')).toBe(0);
	});

	it('finds only the owner of a full number or address', () => {
		const card = (...lines: string[]) => read(vcf('FN:B', ...lines));
		expect(score(card('TEL:+91 20 2555 0100'), '+1 202 555 0100')).toBe(0);
		expect(score(card('TEL:+91 20 2555 0100'), '20 2555 0100')).toBe(90);
		expect(score(card('TEL:9912345678901'), '12345678')).toBe(0);
		expect(score(card('TEL:+49 30 4155550199'), '4155550199')).toBe(0);
		expect(score(card('EMAIL:ana@localhost.example'), 'ana@localhost')).toBe(0);
		expect(score(card('EMAIL:ana@localhost'), 'ana@localhost')).toBe(100);
	});

	it('finds a few digits anywhere, however they begin', () => {
		const london = read(vcf('FN:B', 'TEL:+44 20 7001 2345'));
		expect(score(london, '0012345')).toBe(50);
		expect(score(london, '+44 20')).toBe(50);
		expect(score(london, '+1 20 7001 2345')).toBe(0);
	});

	it('knows a number with and without its country code, and prefers the exact one', () => {
		const local = read(vcf('FN:B', 'TEL:(415) 555-0199'));
		expect(score(local, '+1 415 555 0199')).toBe(90);
		expect(score(local, '+1 212 555 0199')).toBe(0);
		expect(
			score(read(vcf('FN:C', 'TEL:098765 43210')), '+91 98765 43210'),
		).toBe(90);
	});

	it.each([
		['Søren Kjær', 'soren kjaer'],
		['Łukasz', 'lukasz'],
		['Conan O’Brien', "o'brien"],
		['Conan OBrien', "o'brien"],
		['Jean-Luc Picard', 'luc picard'],
		['Ana Silva', 'silva, ana'],
		['Weiß', 'weiss'],
		['山田太郎', '太郎'],
	])('finds %s by %s', (name, query) => {
		expect(score(read(vcf(`FN:${name}`)), query)).toBeGreaterThanOrEqual(60);
	});
});

describe('what a review found', () => {
	const change = (fields: Parameters<typeof applyFields>[1], from: string) =>
		writeCard(applyFields(readCard(from), fields)).replaceAll('\r\n ', '');
	const NAMED_ONLY = vcf('N:;;;;', 'FN:Jane van Doe', 'EMAIL:jane@x.com');

	it('keeps a name that is only in the shown line', () => {
		expect(read(change({ company: 'Acme' }, NAMED_ONLY))).toMatchObject({
			name: 'Jane van Doe',
			firstName: 'Jane van',
			lastName: 'Doe',
			company: 'Acme',
			isCompany: false,
		});
		expect(read(change({ note: 'x' }, NAMED_ONLY)).name).toBe('Jane van Doe');
		expect(
			read(change({ firstName: 'Janet', lastName: 'Doe' }, NAMED_ONLY)).name,
		).toBe('Janet Doe');
		const { card } = adoptCard(
			readCards(
				'BEGIN:VCARD\nVERSION:4.0\nFN:Jane Doe\nORG:Globex\nEND:VCARD',
			)[0]!,
			'N',
		);
		expect(describeCard(card, place)).toMatchObject({
			name: 'Jane Doe',
			lastName: 'Doe',
			company: 'Globex',
			isCompany: false,
		});
	});

	it('changes nothing about a name when a contact is sent back as it was read', () => {
		const { firstName, lastName, company, prefix } = read(NAMED_ONLY);
		expect(
			read(
				change(
					{ firstName, lastName, company, prefix, note: 'Met in Lisbon' },
					NAMED_ONLY,
				),
			).name,
		).toBe('Jane van Doe');
		for (const url of ['https://x.com/a\\b?q=c\\nd', '\\\\server\\share'])
			expect(read(change({ urls: [{ url }] }, NAMED_ONLY)).urls[0]?.url).toBe(
				url,
			);
	});

	it('lets the shown name follow what it was made of, and only that', () => {
		const phoneOnly = vcf(
			'N:;;;;',
			'FN:+1 415 555 0100',
			'TEL;type=CELL:+1 415 555 0100',
		);
		expect(
			read(change({ phones: [{ phone: '+1 212 555 0199' }] }, phoneOnly)).name,
		).toBe('+1 212 555 0199');
		const company = vcf(
			'N:Li;Bo;;;',
			'FN:Acme',
			'ORG:Acme',
			'X-ABShowAs:COMPANY',
		);
		expect(read(change({ company: 'Acme Two' }, company))).toMatchObject({
			name: 'Acme Two',
			isCompany: true,
		});
		expect(
			read(change({ jobTitle: 'x' }, vcf('N:Li;Bo;;;', 'FN:Big Bo'))).name,
		).toBe('Big Bo');
	});

	it('leaves other values of a shared item group alone', () => {
		const shared = vcf(
			'N:X;;;;',
			'FN:X',
			'ITEM1.TEL:+1 415 555 0100',
			'item1.EMAIL:a@x.com',
			'item1.X-ABLabel:Office',
		);
		const after = read(
			change({ emails: [{ email: 'b@x.com', label: 'work' }] }, shared),
		);
		expect(after).toMatchObject({
			phones: [{ phone: '+1 415 555 0100', label: 'Office' }],
			emails: [{ email: 'b@x.com', label: 'work' }],
		});
		const two = vcf(
			'N:X;;;;',
			'FN:X',
			'item1.EMAIL:a@x.com',
			'item1.EMAIL:b@x.com',
			'item1.X-ABLabel:Office',
		);
		expect(
			read(change({ emails: [{ email: 'a@x.com', label: 'Office' }] }, two))
				.emails,
		).toEqual([{ email: 'a@x.com', label: 'Office' }]);
		expect(change({ emails: [] }, two)).not.toContain('X-ABLabel');
	});

	it('saves a number or address written another way', () => {
		const card = vcf(
			'N:X;;;;',
			'FN:X',
			'TEL;type=CELL;type=pref:4155550100',
			'EMAIL;type=HOME:Ana@X.com',
		);
		const text = change(
			{
				phones: [{ phone: '(415) 555-0100', label: 'mobile' }],
				emails: [{ email: 'ana@x.com' }],
			},
			card,
		);
		expect(text).toContain('TEL;type=CELL;type=pref:(415) 555-0100');
		expect(text).toContain('EMAIL;type=HOME:ana@x.com');
	});

	it('keeps what the reader does not show', () => {
		expect(
			change(
				{ department: 'Ops' },
				vcf('N:X;;;;', 'FN:X', 'ORG:Acme;Sales;West'),
			),
		).toContain('ORG:Acme;Ops;West');
		const home = vcf(
			'N:X;;;;',
			'FN:X',
			'item1.ADR;type=HOME:PO 7;Suite 2;1 Main St;Austin;TX;78701;USA',
			'item1.X-ABADR:us',
			'item1.X-APPLE-SUBLOCALITY:Zilker',
		);
		const [address] = read(home).addresses;
		expect(address).toMatchObject({
			poBox: 'PO 7',
			street: 'Suite 2\n1 Main St',
		});
		expect(change({ addresses: [address!] }, home)).toContain(
			'ADR;type=HOME:PO 7;Suite 2;1 Main St;',
		);
		const { poBox: _, ...rest } = address!;
		const typo = change(
			{ addresses: [{ ...rest, street: '1 Main Street' }] },
			home,
		);
		expect(typo).toContain(
			'item1.ADR;type=HOME:PO 7;;1 Main Street;Austin;TX;78701;USA',
		);
		expect(typo).toMatch(
			/item1\.X-ABADR:us[\s\S]*item1\.X-APPLE-SUBLOCALITY:Zilker/,
		);
		const work = change({ addresses: [{ ...address!, label: 'work' }] }, home);
		expect(work).toContain('item1.ADR;type=WORK:');
		expect(work).toContain('SUBLOCALITY:Zilker');
		expect(
			change({ addresses: [{ ...address!, city: 'Dallas' }] }, home),
		).not.toContain('Zilker');
		expect(read(vcf('N:X;;;;', 'FN:X', 'NOTE:One', 'NOTE:Two')).note).toBe(
			'One\nTwo',
		);
	});

	it('carries each PO box over from its own address', () => {
		const two = vcf(
			'N:X;;;;',
			'FN:X',
			'ADR;type=HOME:PO 7;;1 Main St;Austin;TX;78701;USA',
			'ADR;type=WORK:PO 9;;2 Main St;Austin;TX;78701;USA',
		);
		const sent = read(two).addresses.map(({ poBox: _, ...rest }) => rest);
		expect(
			read(change({ addresses: sent }, two)).addresses.map(
				({ poBox }) => poBox,
			),
		).toEqual(['PO 7', 'PO 9']);
		expect(change({ addresses: sent }, two)).toContain(
			'ADR;type=WORK:PO 9;;2 Main St;Austin;TX;78701;USA',
		);
		expect(
			read(
				change({ addresses: sent.map((a) => ({ ...a, poBox: null })) }, two),
			).addresses.map(({ poBox }) => poBox),
		).toEqual([null, null]);
	});

	it('reads a 2.1 photo written as bare rows', () => {
		const jpeg = Buffer.concat([
			Buffer.from([0xff, 0xd8, 0xff]),
			Buffer.alloc(200, 7),
		]);
		const rows = jpeg.toString('base64').match(/.{1,60}/g) ?? [];
		for (const head of [
			'PHOTO;ENCODING=BASE64;TYPE=JPEG:',
			'PHOTO;JPEG;BASE64:',
			`PHOTO;TYPE=JPEG;ENCODING=b:${rows.shift()}`,
		]) {
			const body = head.endsWith(':')
				? (jpeg.toString('base64').match(/.{1,60}/g) ?? [])
				: rows;
			const [card] = readCards(
				[
					'BEGIN:VCARD',
					'VERSION:2.1',
					'N:Li;Bo',
					head,
					...body,
					'',
					'TEL;CELL:+1 555 0100',
					'END:VCARD',
				].join('\r\n'),
			);
			const { card: made, leftOut } = adoptCard(card!, 'N');
			expect(photoOf(made)).toEqual({ bytes: jpeg });
			expect(leftOut).toEqual([]);
			expect(describeCard(made, place).phones).toEqual([
				{ phone: '+1 555 0100', label: 'mobile' },
			]);
		}
	});

	it('keeps a date without a year that way under a new label', () => {
		const old = vcf(
			'N:X;;;;',
			'FN:X',
			'item1.X-ABDATE;X-APPLE-OMIT-YEAR=1604;type=pref:1604-09-12',
			'item1.X-ABLabel:_$!<Anniversary>!$_',
		);
		const text = change(
			{ dates: [{ date: '--09-12', label: 'Moved in' }] },
			old,
		);
		expect(text).toMatch(
			/X-ABDATE;type=pref;X-APPLE-OMIT-YEAR=1604:1604-09-12\r\nitem\d+\.X-ABLabel:Moved in/,
		);
		expect(text).not.toContain('Anniversary');
	});

	it('keeps both kinds of related name on import', () => {
		const [card] = readCards(
			'BEGIN:VCARD\nVERSION:4.0\nFN:X Y\nX-ABRELATEDNAMES:Alice\nRELATED;VALUE=text:Bob\nEND:VCARD',
		);
		expect(
			describeCard(adoptCard(card!, 'N').card, place).relatedNames.map(
				({ name }) => name,
			),
		).toEqual(['Alice', 'Bob']);
	});

	it('marks a date without a year the way Apple does', () => {
		const text = change(
			{ dates: [{ date: '--09-12' }] },
			vcf('N:X;;;;', 'FN:X'),
		);
		expect(text).toContain(
			'X-ABDATE;type=pref;X-APPLE-OMIT-YEAR=1604:1604-09-12',
		);
		const odd = vcf(
			'N:X;;;;',
			'FN:X',
			'BDAY:spring 1990',
			'item1.X-ABDATE:someday',
			'item1.X-ABLabel:Party',
		);
		const { birthday, dates } = read(odd);
		expect(
			change({ birthday, dates: [...dates, { date: '2020-01-02' }] }, odd),
		).toMatch(/BDAY:spring 1990[\s\S]*item1\.X-ABDATE:someday/);
	});

	it('loses nobody in a damaged or nested file', () => {
		const names = (text: string) =>
			readCards(text).map((card) => describeCard(card, place).name);
		expect(
			names(
				'BEGIN:VCARD\nVERSION:2.1\nN:Boss;Big\nFN:Big Boss\nAGENT:\nBEGIN:VCARD\nFN:Sue\nEND:VCARD\nTEL:1\nEND:VCARD',
			),
		).toEqual(['Big Boss']);
		expect(
			names(
				'BEGIN:VCARD\nFN:One\nBEGIN:VCARD\nFN:Two\nEND:VCARD\n\uFEFFBEGIN:VCARD\nFN:Three\nEND:VCARD',
			),
		).toEqual(['One', 'Two', 'Three']);
		expect(
			names(
				'BEGIN:VCARD\nFN;ENCODING=QUOTED-PRINTABLE:Q=\nEND:VCARD\nBEGIN:VCARD\nFN:R\nEND:VCARD',
			),
		).toEqual(['Q=', 'R']);
	});

	it('refuses a card built to take for ever', () => {
		const lines = Array.from(
			{ length: 16_000 },
			(_, i) => `TEL;TYPE=x${i}:${i}`,
		);
		const begin = Date.now();
		expect(() => readCards(vcf('FN:X', ...lines))).toThrow(
			/more than 1000 lines/,
		);
		const most = readCards(
			vcf('FN:X', ...lines.slice(0, 900)).replace('3.0', '4.0'),
		)[0]!;
		adoptCard(most, 'N');
		expect(Date.now() - begin).toBeLessThan(1000);
	});

	it('reads files that are not UTF-8', () => {
		const text = 'BEGIN:VCARD\r\nFN:Jürgen Müller\r\nEND:VCARD\r\n';
		const latin = Uint8Array.from([...text].map((c) => c.charCodeAt(0)));
		const wide = Buffer.from(`\uFEFF${text}`, 'utf16le');
		for (const bytes of [
			Buffer.from(text),
			latin,
			wide,
			Buffer.from(wide).swap16(),
		])
			expect(
				readCards(decodeFile(bytes)).map(
					(card) => describeCard(card, place).name,
				),
			).toEqual(['Jürgen Müller']);
	});

	it('brings old and new kinds of card along, and says what could not come', () => {
		const [card] = readCards(
			[
				'BEGIN:VCARD',
				'VERSION:4.0',
				'N:Li;Bo;;;',
				'FN:Bo Li',
				'ANNIVERSARY:20150912',
				'RELATED;TYPE=spouse;VALUE=text:Ana',
				'ROLE:Cook',
				'IMPP:xmpp:bo@example.org',
				'NOTE:One',
				'NOTE:Two',
				'ORG:Acme;Sales;West',
				'TEL;TYPE="cell,text":+1 555 0100',
				'TEL:+1 555 0111',
				'LOGO:data:image/png;base64,AAAA',
				'BDAY:1985',
				'END:VCARD',
			].join('\n'),
		);
		const { card: made, leftOut } = adoptCard(card!, 'N');
		expect(describeCard(made, place)).toMatchObject({
			dates: [{ date: '2015-09-12', label: 'anniversary' }],
			relatedNames: [{ name: 'Ana', label: 'spouse' }],
			jobTitle: 'Cook',
			note: 'One\nTwo',
			phones: [
				{ phone: '+1 555 0100', label: 'mobile' },
				{ phone: '+1 555 0111', label: null },
			],
			birthday: null,
		});
		expect(writeCard(made)).toContain('IMPP:xmpp:bo@example.org');
		expect(writeCard(made)).toContain('ORG:Acme;Sales;West');
		expect(leftOut).toEqual(['logo', 'birthday "1985"']);
		const [encoded] = readCards(
			'BEGIN:VCARD\nVERSION:2.1\nN;ENCODING=QUOTED-PRINTABLE:Li=3BWu;Bo\nEND:VCARD',
		);
		expect(describeCard(adoptCard(encoded!, 'N').card, place)).toMatchObject({
			lastName: 'Li;Wu',
			firstName: 'Bo',
		});
	});
});
