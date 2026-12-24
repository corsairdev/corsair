import { deflateSync } from 'node:zlib';
import { createCorsair } from 'corsair/core';
import { icloudcontacts } from './index';

// Runs every operation on a real iCloud account, with contacts and a group it
// makes itself and deletes at the end. It never prints what else is there.
const appleId = process.env.ICLOUD_APPLE_ID?.trim();
const key = process.env.ICLOUD_APP_PASSWORD?.trim();
const live = Boolean(process.env.ICLOUD_LIVE && appleId && key);
if (!live)
	process.stderr.write(
		'Skipping iCloud Contacts live tests. Set ICLOUD_LIVE=1, ICLOUD_APPLE_ID and ICLOUD_APP_PASSWORD to run them.\n',
	);

/** A plain blue square, made here so the test carries no picture. */
function png(size: number): Buffer {
	const chunk = (type: string, data: Buffer) => {
		const body = Buffer.concat([Buffer.from(type), data]);
		let crc = 0xffffffff;
		for (const byte of body) {
			crc ^= byte;
			for (let i = 0; i < 8; i++)
				crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
		}
		const head = Buffer.alloc(4);
		head.writeUInt32BE(data.length);
		const tail = Buffer.alloc(4);
		tail.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
		return Buffer.concat([head, body, tail]);
	};
	const header = Buffer.alloc(13);
	header.writeUInt32BE(size, 0);
	header.writeUInt32BE(size, 4);
	header.set([8, 2, 0, 0, 0], 8);
	const row = Buffer.concat([
		Buffer.from([0]),
		Buffer.from(Array(size).fill([27, 173, 248]).flat()),
	]);
	return Buffer.concat([
		Buffer.from('89504e470d0a1a0a', 'hex'),
		chunk('IHDR', header),
		chunk('IDAT', deflateSync(Buffer.concat(Array(size).fill(row)))),
		chunk('IEND', Buffer.alloc(0)),
	]);
}

(live ? describe : describe.skip)('iCloud Contacts, live', () => {
	const { api } = createCorsair({
		plugins: [icloudcontacts({ appleId, key })],
	}).icloudcontacts;
	const run = Date.now();
	const last = `Corsairtest${run}`;
	const made = new Set<string>();
	let contactId = '';
	let second = '';
	let groupId = '';

	afterAll(async () => {
		if (groupId) await api.groups.delete({ groupId }).catch(() => {});
		for (const id of made)
			await api.contacts.delete({ contactId: id }).catch(() => {});
		expect((await api.contacts.search({ query: last })).total).toBe(0);
		expect(
			(await api.groups.list({})).groups.filter(({ name }) =>
				name.includes(String(run)),
			),
		).toEqual([]);
	});

	it('knows whose account it is', async () => {
		expect((await api.account.get({})).name).toBeTruthy();
	});

	it('creates a contact once, with everything in it', async () => {
		const input = {
			uid: `corsair-live-${run}`,
			firstName: 'Zoë',
			lastName: last,
			prefix: 'Dr.',
			nickname: 'Zo; "Z"',
			company: 'Acme, Inc.',
			department: 'R&D',
			jobTitle: 'Chief <Tester>',
			emails: [
				{ email: 'zoe@example.com', label: 'work' },
				{ email: 'zoe.home@example.com' },
				{ email: 'press@example.com', label: 'Press & media' },
			],
			phones: [
				{ phone: '+1 (415) 555-0199' },
				{ phone: '+91 98765 43210', label: 'work' },
			],
			addresses: [
				{
					street: '5 Main St, Apt 2\nBack door',
					city: 'New York',
					state: 'NY',
					postalCode: '10001',
					country: 'United States',
					label: 'home',
				},
			],
			urls: [{ url: 'https://example.com/a,b?c=1;d=2' }],
			relatedNames: [{ name: 'Bo Li', label: 'spouse' }],
			dates: [{ date: '2019-06-01', label: 'anniversary' }],
			birthday: '--04-09',
			note: 'Line 1\nLine 2; 100% 日本 🎉',
		};
		const { contact } = await api.contacts.create(input);
		contactId = contact.id;
		made.add(contactId);
		const stored = (await api.contacts.get({ contactId })).contact;
		const { uid, ...sent } = input;
		expect(stored).toMatchObject({
			...sent,
			uid,
			name: `Dr. Zoë ${last}`,
			emails: [
				{ email: 'zoe@example.com', label: 'work' },
				{ email: 'zoe.home@example.com', label: 'home' },
				{ email: 'press@example.com', label: 'Press & media' },
			],
			phones: [
				{ phone: '+1 (415) 555-0199', label: 'mobile' },
				{ phone: '+91 98765 43210', label: 'work' },
			],
			urls: [{ url: 'https://example.com/a,b?c=1;d=2', label: 'homepage' }],
			isCompany: false,
			hasPhoto: false,
		});
		expect(stored.etag).toBe(contact.etag);
		await expect(api.contacts.create(input)).rejects.toThrow(/already exists/);
	});

	it('knows its own contact when the answer got lost', async () => {
		const real = globalThis.fetch;
		// iCloud saves it, and the plugin is told that it failed.
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input, init) => {
				const reply = await real(input, init);
				return init?.method === 'PUT'
					? new Response(null, { status: 502 })
					: reply;
			});
		try {
			// Before anything can fail, so it is deleted at the end either way.
			made.add(`corsair-lost-${run}.vcf`);
			const { contact } = await api.contacts.create({
				uid: `corsair-lost-${run}`,
				firstName: 'Lost; "é"',
				lastName: last,
				phones: [{ phone: '+44 20 7001 2345', label: 'Press & media' }],
				birthday: '--04-09',
				note: 'Line 1\nLine 2, 日本 🎉',
			});
			expect(contact.etag).toBeTruthy();
			// iCloud swaps a photo for a link, which is no reason to doubt the card.
			const { imported, failed } = await api.contacts.import({
				file: {
					base64: Buffer.from(
						[
							'BEGIN:VCARD',
							'VERSION:3.0',
							`N:${last};Pictured;;;`,
							`FN:Pictured ${last}`,
							'X-ODD;X-P="a b":kept',
							`PHOTO;ENCODING=b;TYPE=PNG:${png(8).toString('base64')}`,
							'END:VCARD',
							'',
						].join('\r\n'),
					).toString('base64'),
				},
			});
			for (const { contactId: id } of [...imported, ...failed])
				if (id) made.add(id);
			expect(failed).toEqual([]);
			expect(imported).toHaveLength(1);
		} finally {
			spy.mockRestore();
		}
	});

	it('finds people however they are asked for', async () => {
		const ids = async (query: string) =>
			(await api.contacts.search({ query })).contacts.map(({ id }) => id);
		for (const query of [
			`zoe ${last}`,
			last.toUpperCase(),
			'zoe@example.com',
			'4155550199',
			'09876543210',
			`acme new york ${last}`,
		])
			expect(await ids(query)).toContain(contactId);
		expect(await ids(`nobody ${last}`)).toEqual([]);
	});

	it('changes only what it is told to, and not over a newer version', async () => {
		const before = (await api.contacts.get({ contactId })).contact;
		const { contact } = await api.contacts.update({
			contactId,
			etag: before.etag ?? undefined,
			jobTitle: null,
			phones: [...before.phones, { phone: '+44 20 7946 0000', label: 'Boat' }],
		});
		const after = (await api.contacts.get({ contactId })).contact;
		expect(after).toEqual({
			...before,
			jobTitle: null,
			phones: contact.phones,
			etag: contact.etag,
			updatedAt: contact.updatedAt,
		});
		expect(after.phones.at(-1)).toEqual({
			phone: '+44 20 7946 0000',
			label: 'Boat',
		});
		await expect(
			api.contacts.update({
				contactId,
				etag: before.etag ?? undefined,
				note: 'late',
			}),
		).rejects.toThrow(/changed since you read it/);
	});

	it('sets, reads and removes a photo', async () => {
		const bytes = png(64);
		const { contact } = await api.contacts.updatePhoto({
			contactId,
			photo: { base64: bytes.toString('base64'), filename: 'blue.png' },
		});
		expect(contact.hasPhoto).toBe(true);
		const photo = await api.contacts.getPhoto({ contactId });
		expect(photo).toMatchObject({
			contentType: 'image/png',
			byteLength: bytes.length,
		});
		expect(photo.contentBase64).toBe(bytes.toString('base64'));
		// An edit after the photo became a link at iCloud keeps it.
		await api.contacts.update({ contactId, note: 'With a photo' });
		expect((await api.contacts.get({ contactId })).contact.hasPhoto).toBe(true);
		expect(
			(await api.contacts.deletePhoto({ contactId })).contact.hasPhoto,
		).toBe(false);
		await expect(api.contacts.getPhoto({ contactId })).rejects.toThrow(
			/no photo/,
		);
	});

	it('hands contacts over as a file and takes one in', async () => {
		const file = await api.contacts.export({ contactIds: [contactId] });
		const vcf =
			file.text ?? Buffer.from(file.contentBase64 ?? '', 'base64').toString();
		expect(vcf).toMatch(/^BEGIN:VCARD\r\n/);
		const { imported, failed } = await api.contacts.import({
			file: {
				base64: Buffer.from(
					`${vcf}BEGIN:VCARD\r\nVERSION:2.1\r\nN;CHARSET=UTF-8;ENCODING=QUOTED-PRINTABLE:${last};J=C3=BCrgen;;;\r\nTEL;CELL:+49 30 901820\r\nEND:VCARD\r\n`,
				).toString('base64'),
				filename: 'people.vcf',
			},
		});
		for (const { contactId: id } of imported) made.add(id);
		expect(failed).toEqual([]);
		expect(imported.map(({ name }) => name).sort()).toEqual([
			`Dr. Zoë ${last}`,
			`Jürgen ${last}`,
		]);
		second = imported.find(({ name }) => name.startsWith('J'))?.contactId ?? '';
		expect(
			(await api.contacts.get({ contactId: second })).contact,
		).toMatchObject({
			firstName: 'Jürgen',
			phones: [{ phone: '+49 30 901820', label: 'mobile' }],
		});
	});

	it('makes a group, fills it, and lists who is in it', async () => {
		const { group } = await api.groups.create({
			name: `Corsair group ${run}`,
			contactIds: [contactId],
		});
		groupId = group.id;
		expect(group.contactCount).toBe(1);
		await api.groups.addContacts({ groupId, contactIds: [second, contactId] });
		await api.groups.update({ groupId, name: `Corsair crew ${run}` });
		expect(
			(await api.groups.list({})).groups.find(({ id }) => id === groupId),
		).toMatchObject({
			name: `Corsair crew ${run}`,
			contactCount: 2,
		});
		const { contacts, nextCursor } = await api.contacts.list({ groupId });
		expect(contacts.map(({ id }) => id).sort()).toEqual(
			[contactId, second].sort(),
		);
		expect(nextCursor).toBeNull();
		const { uid } = (await api.contacts.get({ contactId: second })).contact;
		await api.groups.removeContacts({ groupId, uids: [uid as string] });
		expect(
			(await api.contacts.list({ groupId })).contacts.map(({ id }) => id),
		).toEqual([contactId]);
		await expect(api.contacts.delete({ contactId: groupId })).rejects.toThrow(
			/is a group/,
		);
		await expect(api.groups.delete({ groupId: contactId })).rejects.toThrow(
			/not a group/,
		);
	});

	it('pages through everyone without repeating or skipping', async () => {
		const seen: string[] = [];
		let cursor: string | undefined;
		do {
			const page = await api.contacts.list({ limit: 5, cursor });
			seen.push(...page.contacts.map(({ id }) => id));
			cursor = page.nextCursor ?? undefined;
		} while (cursor);
		expect(new Set(seen).size).toBe(seen.length);
		expect(seen).toEqual(expect.arrayContaining([contactId, second]));
		expect(seen).not.toContain(groupId);
		expect(
			(await api.contacts.list({ limit: 500 })).contacts.map(({ id }) => id),
		).toEqual(seen);
	});

	it('refuses a wrong password in words that help', async () => {
		const wrong = createCorsair({
			plugins: [icloudcontacts({ appleId, key: 'abcd-abcd-abcd-abcd' })],
		}).icloudcontacts;
		await expect(wrong.api.groups.list({})).rejects.toThrow(
			/refused the sign-in \(40[13]\).*app-specific password/,
		);
	});
});
