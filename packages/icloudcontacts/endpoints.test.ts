import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { forgetAccounts } from './dav';
import { APPLE_ID, BOOK, FakeICloud, PASSWORD } from './fake-icloud';
import { iCloudContactsEndpointSchemas, icloudcontacts } from './index';

let icloud: FakeICloud;
const setUp = () =>
	createCorsair({
		plugins: [icloudcontacts({ appleId: APPLE_ID, key: PASSWORD })],
	}).icloudcontacts.api;
let api: ReturnType<typeof setUp>;
beforeEach(() => {
	forgetAccounts();
	icloud = new FakeICloud();
	jest.spyOn(globalThis, 'fetch').mockImplementation(icloud.fetch);
	api = setUp();
});

const vcf = (uid: string, name: string, ...lines: string[]) =>
	[
		'BEGIN:VCARD',
		'VERSION:3.0',
		`N:${name.split(' ')[1] ?? ''};${name.split(' ')[0]};;;`,
		`FN:${name}`,
		...lines,
		`UID:${uid}`,
		'END:VCARD',
		'',
	].join('\r\n');
const group = (uid: string, name: string, ...members: string[]) =>
	vcf(
		uid,
		name,
		'X-ADDRESSBOOKSERVER-KIND:group',
		...members.map((m) => `X-ADDRESSBOOKSERVER-MEMBER:urn:uuid:${m}`),
	);
const fill = () => {
	icloud.put(
		'a.vcf',
		vcf(
			'a',
			'Zoë Diaz',
			'TEL;type=CELL:(415) 555-0199',
			'EMAIL;type=WORK:zoe@example.com',
		),
	);
	icloud.put(
		'b & c.vcf',
		vcf('b & c', 'Bo Li', 'NOTE:Met Zoë <at> dinner & talks'),
	);
	icloud.put('g.vcf', group('g', 'Friends', 'a'));
	icloud.put('odd-name.vcf', vcf('OTHER-UID', 'Cy Ng'));
};
const png = Buffer.from('89504e470d0a1a0a0001', 'hex');

describe('reading', () => {
	beforeEach(fill);

	it('account.get names the owner', async () => {
		expect(await api.account.get({})).toEqual({ name: 'Ana Silva' });
	});

	it('contacts.search ranks people, never groups, and counts them all', async () => {
		const { contacts, total } = await api.contacts.search({
			query: 'zoe',
			limit: 1,
		});
		expect(contacts.map(({ name }) => name)).toEqual(['Zoë Diaz']);
		expect(total).toBe(2);
		expect((await api.contacts.search({ query: 'friends' })).total).toBe(0);
		const sent = icloud.calls.at(-1);
		expect(sent).toMatchObject({ method: 'REPORT', url: BOOK });
		expect(sent?.headers.depth).toBe('1');
	});

	it('contacts.search reads the cards one by one when iCloud cut its answer short', async () => {
		icloud.queue.push(({ body }) =>
			body.includes('addressbook-query')
				? new Response(
						'<multistatus xmlns="DAV:"><response><href>/1234567/carddavhome/card/</href><status>HTTP/1.1 507 Insufficient Storage</status></response></multistatus>',
						{ status: 207 },
					)
				: null,
		);
		expect((await api.contacts.search({ query: 'cy ng' })).total).toBe(1);
		expect(
			icloud.calls.map(
				({ method, body }) =>
					method + (body.includes('multiget') ? ' multiget' : ''),
			),
		).toEqual(['REPORT', 'PROPFIND', 'REPORT multiget']);
	});

	it('contacts.list pages past groups without losing anyone', async () => {
		const names: string[] = [];
		let cursor: string | undefined;
		let pages = 0;
		do {
			const page = await api.contacts.list({ limit: 2, cursor });
			names.push(...page.contacts.map(({ name }) => name));
			cursor = page.nextCursor ?? undefined;
			pages++;
		} while (cursor);
		expect(names).toEqual(['Zoë Diaz', 'Bo Li', 'Cy Ng']);
		expect(pages).toBe(2);
		expect(
			icloud.calls.find(({ body }) => body.includes('multiget'))?.body,
		).toContain('/1234567/carddavhome/card/b%20%26%20c.vcf');
	});

	it('contacts.list finds group members stored under another name', async () => {
		icloud.put('g.vcf', group('g', 'Friends', 'a', 'OTHER-UID', 'deleted'));
		expect(
			(await api.contacts.list({ groupId: 'g.vcf' })).contacts.map(
				({ name }) => name,
			),
		).toEqual(['Zoë Diaz', 'Cy Ng']);
		const first = await api.contacts.list({ groupId: 'g.vcf', limit: 1 });
		expect(first.nextCursor).toBe('a.vcf');
		expect(
			await api.contacts.list({ groupId: 'g.vcf', limit: 1, cursor: 'a.vcf' }),
		).toMatchObject({ contacts: [{ name: 'Cy Ng' }], nextCursor: null });
		await expect(api.contacts.list({ groupId: 'a.vcf' })).rejects.toThrow(
			/not a group/,
		);
	});

	it('contacts.get reads one, and not a group', async () => {
		expect(
			(await api.contacts.get({ contactId: 'b & c.vcf' })).contact,
		).toMatchObject({
			id: 'b & c.vcf',
			etag: '"v2"',
			note: 'Met Zoë <at> dinner & talks',
		});
		await expect(api.contacts.get({ contactId: 'g.vcf' })).rejects.toThrow(
			/groups operations/,
		);
		await expect(
			api.contacts.get({ contactId: '../x' }),
		).rejects.toBeInstanceOf(ApiError);
		await expect(api.contacts.get({ contactId: '..' })).rejects.toThrow(
			/not one iCloud uses/,
		);
		const missing = await api.contacts.get({ contactId: 'zz' }).catch((e) => e);
		expect(missing).toMatchObject({
			status: 404,
			message: expect.stringMatching(/nothing with that id/),
		});
	});

	it('contacts.export joins cards, and refuses when one is gone', async () => {
		const file = await api.contacts.export({
			contactIds: ['a.vcf', 'b & c.vcf', 'a.vcf'],
		});
		const text =
			file.text ?? Buffer.from(file.contentBase64 ?? '', 'base64').toString();
		expect(text.match(/BEGIN:VCARD/g)).toHaveLength(2);
		expect(file).toMatchObject({
			contentType: 'text/vcard',
			filename: 'contacts.vcf',
		});
		await expect(
			api.contacts.export({ contactIds: ['a.vcf', 'gone.vcf'] }),
		).rejects.toThrow(/1 of these ids/);
	});
});

describe('writing', () => {
	beforeEach(fill);

	it('contacts.create never overwrites, and says who is there', async () => {
		const input = {
			uid: 'person-0001',
			firstName: 'Dee',
			phones: [{ phone: '+1 555 0100' }],
		};
		const { contact } = await api.contacts.create(input);
		expect(contact).toMatchObject({
			id: 'person-0001.vcf',
			uid: 'person-0001',
			name: 'Dee',
			etag: '"v5"',
		});
		const sent = icloud.calls.at(-1);
		expect(sent).toMatchObject({
			method: 'PUT',
			url: `${BOOK}person-0001.vcf`,
		});
		expect(sent?.headers).toMatchObject({
			'if-none-match': '*',
			'content-type': 'text/vcard; charset=utf-8',
		});
		await expect(api.contacts.create(input)).rejects.toThrow(
			/403.*already exists/,
		);
		await expect(api.contacts.create({ note: 'nobody' })).rejects.toThrow(
			/needs a name/,
		);
		expect(
			(await api.contacts.create({ emails: [{ email: 'x@example.com' }] }))
				.contact.name,
		).toBe('x@example.com');
	});

	it('contacts.update saves over the version it read, and nothing else', async () => {
		const { contact } = await api.contacts.update({
			contactId: 'a.vcf',
			company: 'Acme',
			etag: '"v1"',
		});
		expect(contact).toMatchObject({
			company: 'Acme',
			name: 'Zoë Diaz',
			etag: '"v5"',
		});
		expect(icloud.calls.at(-1)?.headers['if-match']).toBe('"v1"');
		await expect(
			api.contacts.update({ contactId: 'a.vcf', note: 'x', etag: '"v1"' }),
		).rejects.toThrow(/changed since you read it/);
		await expect(api.contacts.update({ contactId: 'a.vcf' })).rejects.toThrow(
			/at least one field/,
		);
		await expect(
			api.contacts.update({ contactId: 'g.vcf', note: 'x' }),
		).rejects.toThrow(/is a group/);
		icloud.queue.push(({ method }) => {
			if (method === 'PUT') icloud.put('a.vcf', vcf('a', 'Someone Else'));
			return null;
		});
		await expect(
			api.contacts.update({ contactId: 'a.vcf', note: 'x' }),
		).rejects.toThrow(/412.*changed since it was read/);
		expect(icloud.vcf('a.vcf')).toContain('Someone Else');
	});

	it('contacts.delete removes a person at the version it saw, never a group', async () => {
		await expect(api.contacts.delete({ contactId: 'g.vcf' })).rejects.toThrow(
			/is a group/,
		);
		await expect(
			api.contacts.delete({ contactId: 'a.vcf', etag: '"old"' }),
		).rejects.toThrow(/412/);
		expect(await api.contacts.delete({ contactId: 'a.vcf' })).toEqual({
			deleted: true,
			contactId: 'a.vcf',
			uid: 'a',
			stillInGroups: [],
		});
		expect(
			icloud.calls.find(({ method }) => method === 'DELETE')?.headers,
		).toMatchObject({ 'if-match': '"old"' });
		// Their groups stop counting them too.
		expect((await api.groups.list({})).groups[0]?.contactCount).toBe(0);
		expect([...icloud.cards.keys()]).toEqual([
			'b & c.vcf',
			'g.vcf',
			'odd-name.vcf',
		]);
	});

	it('photos go up in the card and come back from the link iCloud leaves', async () => {
		const photo = { base64: png.toString('base64'), filename: 'me.png' };
		expect(
			(await api.contacts.updatePhoto({ contactId: 'a.vcf', photo })).contact
				.hasPhoto,
		).toBe(true);
		expect(icloud.vcf('a.vcf')).toContain(
			'VALUE=uri:https://gateway.icloud.com/',
		);
		const file = await api.contacts.getPhoto({ contactId: 'a.vcf' });
		expect(file).toMatchObject({
			contentType: 'image/png',
			filename: 'a.png',
			contentBase64: png.toString('base64'),
		});
		expect(
			(await api.contacts.deletePhoto({ contactId: 'a.vcf' })).contact.hasPhoto,
		).toBe(false);
		await expect(api.contacts.getPhoto({ contactId: 'a.vcf' })).rejects.toThrow(
			/no photo/,
		);
		await expect(
			api.contacts.updatePhoto({
				contactId: 'a.vcf',
				photo: { base64: Buffer.from('hello').toString('base64') },
			}),
		).rejects.toThrow(/JPEG, PNG or GIF/);
		const large = Buffer.concat([png, Buffer.alloc(450_000)]).toString(
			'base64',
		);
		const before = icloud.sent.length;
		await expect(
			api.contacts.updatePhoto({
				contactId: 'a.vcf',
				photo: { base64: large },
			}),
		).rejects.toThrow(/under about 400 KB/);
		expect(icloud.sent.slice(before).map(({ method }) => method)).toEqual([
			'GET',
		]);
	});

	it('a photo link outside iCloud never gets the login', async () => {
		icloud.put(
			'a.vcf',
			vcf('a', 'Zoë Diaz', 'PHOTO;VALUE=uri:https://evil.example/x.jpg'),
		);
		await expect(api.contacts.getPhoto({ contactId: 'a.vcf' })).rejects.toThrow(
			/outside iCloud/,
		);
		expect(icloud.sent.some(({ url }) => url.includes('evil'))).toBe(false);
	});

	it('contacts.import adds people, skips groups and says who failed', async () => {
		const file = {
			base64: Buffer.from(
				vcf('x', 'New One') + group('y', 'Club', 'x') + vcf('z', 'New Two'),
			).toString('base64'),
		};
		icloud.queue.push(({ method }) =>
			method === 'PUT' ? new Response(null, { status: 403 }) : null,
		);
		const { imported, failed } = await api.contacts.import({ file });
		expect(failed).toEqual([
			{
				name: 'New One',
				reason: expect.stringMatching(/did not save this/),
				contactId: null,
			},
		]);
		expect(imported).toEqual([
			{
				contactId: expect.stringMatching(/^[0-9A-F-]{36}\.vcf$/),
				name: 'New Two',
				leftOut: [],
			},
		]);
		await expect(
			api.contacts.import({
				file: { base64: Buffer.from('a,b').toString('base64') },
			}),
		).rejects.toThrow(/not a .vcf file/);
	});

	it('groups are made, renamed, filled, emptied and deleted, and people stay', async () => {
		expect(await api.groups.list({})).toEqual({
			groups: [{ id: 'g.vcf', etag: '"v3"', name: 'Friends', contactCount: 1 }],
			unreadable: [],
		});
		const { group: crew } = await api.groups.create({
			name: 'Crew; 1',
			contactIds: ['odd-name.vcf'],
		});
		expect(crew).toMatchObject({ name: 'Crew; 1', contactCount: 1 });
		expect(icloud.vcf(crew.id)).toContain(
			'X-ADDRESSBOOKSERVER-MEMBER:urn:uuid:OTHER-UID',
		);
		expect(
			(
				await api.groups.addContacts({
					groupId: crew.id,
					contactIds: ['a.vcf', 'odd-name.vcf'],
				})
			).group.contactCount,
		).toBe(2);
		expect(
			(
				await api.groups.removeContacts({
					groupId: crew.id,
					contactIds: ['odd-name.vcf'],
				})
			).group.contactCount,
		).toBe(1);
		expect(
			(await api.groups.update({ groupId: crew.id, name: 'Team' })).group,
		).toMatchObject({ name: 'Team', contactCount: 1 });
		await expect(
			api.groups.addContacts({
				groupId: crew.id,
				contactIds: ['a.vcf', 'g.vcf'],
			}),
		).rejects.toThrow(/1 of contactIds are not contacts/);
		await expect(
			api.groups.update({ groupId: 'a.vcf', name: 'x' }),
		).rejects.toThrow(/not a group/);
		await expect(api.groups.delete({ groupId: 'a.vcf' })).rejects.toThrow(
			/not a group/,
		);
		expect(await api.groups.delete({ groupId: crew.id })).toEqual({
			deleted: true,
			groupId: crew.id,
		});
		expect(icloud.cards.has('a.vcf')).toBe(true);
	});
});

describe('what a review found', () => {
	beforeEach(fill);

	it('export carries the photo itself, not a link only the owner can open', async () => {
		await api.contacts.updatePhoto({
			contactId: 'a.vcf',
			photo: { base64: png.toString('base64') },
		});
		const text = async (contactIds: string[]) => {
			const file = await api.contacts.export({ contactIds });
			return (
				file.text ?? Buffer.from(file.contentBase64 ?? '', 'base64').toString()
			).replaceAll('\r\n ', '');
		};
		expect(await text(['a.vcf'])).toContain(
			`PHOTO;ENCODING=b;TYPE=PNG:${png.toString('base64')}`,
		);
		expect(await text(['a.vcf'])).not.toContain('gateway.icloud.com');
		icloud.photos.clear();
		expect(await text(['a.vcf', 'b & c.vcf'])).not.toContain('PHOTO');
		await expect(
			api.contacts.export({ contactIds: ['a.vcf', 'g.vcf'] }),
		).rejects.toThrow(/is a group/);
	});

	it('a group inside a group is not a person in it', async () => {
		icloud.put('outer.vcf', group('outer', 'Outer', 'a', 'g'));
		expect(
			(await api.contacts.list({ groupId: 'outer.vcf' })).contacts.map(
				({ name }) => name,
			),
		).toEqual(['Zoë Diaz']);
	});

	it('refuses fields it does not have, instead of saving half of what was meant', async () => {
		const input = { name: 'Ana Silva', phones: [{ phone: '1' }] };
		await expect(api.contacts.create(input)).rejects.toThrow(/name/);
		expect(icloud.sent).toEqual([]);
	});

	it('sends back an odd address that is on the card already', async () => {
		icloud.put(
			'odd.vcf',
			vcf(
				'odd',
				'Odd One',
				'EMAIL:zoe@localhost',
				'EMAIL:jürgen@müller.de',
				'TEL:ask Ana',
			),
		);
		const { contact } = await api.contacts.get({ contactId: 'odd.vcf' });
		const { contact: after } = await api.contacts.update({
			contactId: 'odd.vcf',
			emails: [...contact.emails, { email: 'new@example.com' }],
			phones: contact.phones,
		});
		expect(after.emails.map(({ email }) => email)).toEqual([
			'zoe@localhost',
			'jürgen@müller.de',
			'new@example.com',
		]);
	});

	it('tells a revoked password from something iCloud does not allow', async () => {
		await api.groups.list({});
		const refuse = ({ method }: { method: string }) =>
			method === 'GET' ? new Response(null, { status: 403 }) : null;
		icloud.queue.push(refuse, () => new Response(null, { status: 403 }));
		await expect(api.contacts.get({ contactId: 'a.vcf' })).rejects.toThrow(
			/refused the sign-in/,
		);
		icloud.queue.push(refuse);
		await expect(api.contacts.get({ contactId: 'a.vcf' })).rejects.toThrow(
			/does not allow this/,
		);
	});

	it('one control character does not hide everyone', async () => {
		icloud.put('ctl.vcf', vcf('ctl', 'Ctl', 'NOTE:a\u000bb'));
		expect((await api.contacts.search({ query: 'zoe diaz' })).total).toBe(1);
	});
});

it('search and list name the cards they could not read', async () => {
	fill();
	icloud.put('broken.vcf', 'garbage');
	expect(await api.contacts.search({ query: 'zoe diaz' })).toMatchObject({
		total: 1,
		unreadable: ['broken.vcf'],
	});
	expect((await api.contacts.list({})).unreadable).toEqual(['broken.vcf']);
	expect((await api.contacts.list({ groupId: 'g.vcf' })).unreadable).toEqual(
		[],
	);
});

describe('what CodeRabbit found', () => {
	beforeEach(fill);
	const one = (text: string) => ({
		file: { base64: Buffer.from(text).toString('base64') },
	});
	const lost =
		(landed: boolean) =>
		(sent: { method: string; url: string; body: string }) => {
			if (sent.method !== 'PUT') return null;
			if (landed)
				icloud.put(decodeURIComponent(sent.url.slice(BOOK.length)), sent.body);
			return new Response(null, { status: 502 });
		};

	it('a file named like a member is not proof that it is one', async () => {
		icloud.put('g.vcf', group('g', 'Friends', 'member-1'));
		icloud.put('member-1.vcf', vcf('someone-else', 'Not Her'));
		icloud.put('other.vcf', vcf('member-1', 'Really Her'));
		expect(
			(await api.contacts.list({ groupId: 'g.vcf' })).contacts.map(
				({ name }) => name,
			),
		).toEqual(['Really Her']);
	});

	it('a delete names the groups it could not tidy, tidies the rest, and they can be finished', async () => {
		icloud.put('h.vcf', group('h', 'Work', 'a'));
		icloud.queue.push(({ method, url }) =>
			method === 'PUT' && url.endsWith('g.vcf')
				? new Response(null, { status: 412 })
				: null,
		);
		const { stillInGroups, uid } = await api.contacts.delete({
			contactId: 'a.vcf',
		});
		expect({ stillInGroups, uid }).toEqual({
			stillInGroups: ['g.vcf'],
			uid: 'a',
		});
		const count = async () =>
			(await api.groups.list({})).groups.map(({ name, contactCount }) => [
				name,
				contactCount,
			]);
		expect(await count()).toEqual([
			['Friends', 1],
			['Work', 0],
		]);
		await api.groups.removeContacts({
			groupId: 'g.vcf',
			uids: [uid as string],
		});
		expect(await count()).toEqual([
			['Friends', 0],
			['Work', 0],
		]);
		await expect(
			api.groups.removeContacts({
				groupId: 'g.vcf',
				contactIds: ['nobody.vcf'],
			}),
		).rejects.toThrow(/not contacts/);
		icloud.queue.push(({ body }) =>
			body.includes('KIND') ? new Response(null, { status: 500 }) : null,
		);
		expect(
			(await api.contacts.delete({ contactId: 'odd-name.vcf' })).stillInGroups,
		).toBeNull();
	});

	it('a delete finds the groups when iCloud cut its answer short', async () => {
		icloud.queue.push(({ body }) =>
			body.includes('KIND')
				? new Response(
						'<multistatus xmlns="DAV:"><response><href>/1234567/carddavhome/card/</href><status>HTTP/1.1 507 Insufficient Storage</status></response></multistatus>',
						{ status: 207 },
					)
				: null,
		);
		expect(
			(await api.contacts.delete({ contactId: 'a.vcf' })).stillInGroups,
		).toEqual([]);
		expect(icloud.vcf('g.vcf')).not.toContain('urn:uuid:a');
	});

	it('a delete also names the groups it could not read', async () => {
		icloud.put('broken.vcf', 'KIND:group garbage');
		expect(
			(await api.contacts.delete({ contactId: 'a.vcf' })).stillInGroups,
		).toEqual(['broken.vcf']);
		const { groups, unreadable } = await api.groups.list({});
		expect(groups).toMatchObject([{ name: 'Friends', contactCount: 0 }]);
		expect(unreadable).toEqual(['broken.vcf']);
	});

	it('takes out of a group only who was meant', async () => {
		const gone = '5EE84432-9B5A-47B3-8F37-0123456789AB';
		icloud.put(
			'g.vcf',
			group('g', 'Friends', 'member-1', 'ana-01', 'person.vcf', gone),
		);
		const left = async (
			contactId: string,
			field: 'contactIds' | 'uids' = 'contactIds',
		) => {
			await api.groups.removeContacts({
				groupId: 'g.vcf',
				[field]: [contactId],
			});
			return icloud
				.vcf('g.vcf')
				.match(/(?<=urn:uuid:).*/g)
				?.map((uid) => uid.trim());
		};
		// member-1.vcf is somebody else's card. Unreadable or deleted, it is not member-1.
		icloud.put('member-1.vcf', 'garbage');
		await expect(left('member-1.vcf')).rejects.toThrow(/Nothing was changed/);
		icloud.cards.delete('member-1.vcf');
		await expect(left('member-1.vcf')).rejects.toThrow(/takes its uid/);
		// Not even a UUID says whose file it was, and a group is not a contact.
		await expect(left(`${gone}.vcf`)).rejects.toThrow(/takes its uid/);
		await expect(left('g.vcf')).rejects.toThrow(/not contacts/);
		// Another spelling is another uid, unless it is a UUID.
		await expect(left('ANA-01', 'uids')).rejects.toThrow(/not in the group/);
		await expect(left('ana-01')).rejects.toThrow(/not contacts/);
		// A uid can look like the file of somebody else, who is in the group too.
		icloud.put('person.vcf', vcf('member-1', 'Not Person'));
		expect(await left('person.vcf', 'uids')).toEqual([
			'member-1',
			'ana-01',
			gone,
		]);
		expect(await left('person.vcf')).toEqual(['ana-01', gone]);
		expect(await left(gone.toLowerCase(), 'uids')).toEqual(['ana-01']);
		expect(await left('ana-01', 'uids')).toBeUndefined();
		await expect(
			api.groups.removeContacts({ groupId: 'g.vcf' }),
		).rejects.toThrow(/contactIds or uids/);
	});

	it('a card that says something else is not proof, whatever its stamp', async () => {
		jest.useFakeTimers({
			now: Date.UTC(2026, 0, 1),
			doNotFake: ['setTimeout'],
		});
		try {
			const alice = { uid: 'person-0001', firstName: 'Alice' };
			await api.contacts.create(alice);
			icloud.queue.push(lost(false));
			await expect(
				api.contacts.create({ ...alice, firstName: 'Bob' }),
			).rejects.toThrow(/502.*check before you try again/);
			icloud.queue.push(lost(false));
			expect((await api.contacts.create(alice)).contact.name).toBe('Alice');
		} finally {
			jest.useRealTimers();
		}
	});

	it('a new contact whose answer got lost is looked up, not made twice', async () => {
		icloud.queue.push(lost(true));
		const { contact } = await api.contacts.create({ firstName: 'Dee' });
		expect(contact.etag).toBe('"v5"');
		icloud.queue.push(lost(true));
		expect(await api.contacts.import(one(vcf('x', 'New One')))).toMatchObject({
			imported: [{ name: 'New One' }],
			failed: [],
		});
		// One too long to read back is in doubt, not refused, when iCloud keeps less of it.
		icloud.queue.push((sent) =>
			lost(true)({ ...sent, body: vcf('y', 'Long One') }),
		);
		const dates = Array.from({ length: 600 }, () => 'ANNIVERSARY:2001-02-03');
		expect(
			await api.contacts.import(one(vcf('y', 'Long One', ...dates))),
		).toMatchObject({
			imported: [],
			failed: [{ name: 'Long One', contactId: expect.any(String) }],
		});
		// An older card under the same uid is not the one that was being written.
		icloud.put('person-0001.vcf', vcf('person-0001', 'Older'));
		icloud.queue.push(lost(false));
		await expect(
			api.contacts.create({ uid: 'person-0001', firstName: 'Newer' }),
		).rejects.toThrow(/502.*check before you try again/);
	});

	it('an import says which card to look for when iCloud stays silent', async () => {
		icloud.queue.push(lost(false), ({ method }) =>
			method === 'GET' ? new Response(null, { status: 500 }) : null,
		);
		const { imported, failed } = await api.contacts.import(
			one(vcf('x', 'New One')),
		);
		expect(imported).toEqual([]);
		expect(failed).toEqual([
			{
				name: 'New One',
				reason: expect.stringMatching(/may have gone through/),
				contactId: expect.stringMatching(/\.vcf$/),
			},
		]);
	});

	it('an import that was refused whole keeps the refusal, status and all', async () => {
		icloud.queue.push(({ method }) =>
			method === 'PUT'
				? new Response(null, {
						status: 429,
						headers: { 'retry-after': '3600' },
					})
				: null,
		);
		const error = await api.contacts
			.import(one(vcf('x', 'New One')))
			.catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 429, retryAfter: 3_600_000 });
	});

	it('an export says whose photo is not in it', async () => {
		await api.contacts.updatePhoto({
			contactId: 'a.vcf',
			photo: { base64: png.toString('base64') },
		});
		expect(
			(await api.contacts.export({ contactIds: ['a.vcf', 'b & c.vcf'] }))
				.photosMissing,
		).toEqual([]);
		icloud.photos.clear();
		expect(
			(await api.contacts.export({ contactIds: ['a.vcf', 'b & c.vcf'] }))
				.photosMissing,
		).toEqual(['a.vcf']);
	});
});

it('marks what cannot be undone as destructive', () => {
	const levels = Object.entries(icloudcontacts().endpointMeta ?? {}).map(
		([name, meta]) => [name, meta?.riskLevel],
	);
	const named = (level: string) =>
		levels
			.filter(([, risk]) => risk === level)
			.map(([name]) => name)
			.sort();
	expect(named('destructive')).toEqual([
		'contacts.delete',
		'contacts.deletePhoto',
		'groups.delete',
	]);
	expect(named('read')).toEqual([
		'account.get',
		'contacts.export',
		'contacts.get',
		'contacts.getPhoto',
		'contacts.list',
		'contacts.search',
		'groups.list',
	]);
	expect(named('write')).toHaveLength(8);
	expect(Object.keys(iCloudContactsEndpointSchemas)).toHaveLength(
		levels.length,
	);
});

it('says why with a status, so a refusal does not use up an approval', async () => {
	const refused = async (call: Promise<object>, status: number) => {
		const error = await call.catch((thrown) => thrown);
		expect(error).toBeInstanceOf(ApiError);
		// Hub reads the words from here, and shows 200 characters.
		expect(error.body.error.message).toBe(error.message);
		expect(error.message.length).toBeLessThanOrEqual(200);
		expect(error.status).toBe(status);
	};
	await refused(api.contacts.get({ contactId: '..' }), 400);
	const file = { base64: '!' };
	await refused(api.contacts.import({ file }), 400);
	await refused(
		api.contacts.updatePhoto({ contactId: 'a.vcf', photo: file }),
		400,
	);
	await refused(api.contacts.get({ contactId: 'nope.vcf' }), 404);
	jest.mocked(fetch).mockRejectedValue(new TypeError('fetch failed'));
	await refused(api.contacts.delete({ contactId: 'nope.vcf' }), 504);
});

it('says a wrong password was refused where Hub looks for it', async () => {
	icloud.queue.push(() => new Response('Unauthorized', { status: 401 }));
	await expect(api.groups.list({})).rejects.toMatchObject({
		status: 401,
		body: {
			error: {
				message: expect.stringMatching(/^.{0,40}refused the sign-in.{0,160}$/),
			},
		},
	});
});

it('refuses input that does not fit, naming the field and not the value', async () => {
	const bad = api.contacts.create({
		firstName: 'A',
		emails: [{ email: 'not-an-email' }],
	});
	await expect(bad).rejects.toThrow(/emails\.0\.email: /);
	await expect(bad).rejects.not.toThrow(/not-an-email/);
	expect(icloud.sent).toEqual([]);
});
