import { bare, change, part, tidy } from './shapes';

test('hides the password of a shared note wherever its label shows', () => {
	const label = {
		attributeId: 'a1',
		noteId: 'n1',
		type: 'label',
		name: 'shareCredentials',
		value: 'sam:secret',
	};
	for (const name of [
		'shareCredentials',
		'SHARECREDENTIALS',
		'child:shareCredentials',
		'disabled:child:shareCredentials',
	])
		expect(tidy({ noteId: 'n1', attributes: [{ ...label, name }] })).toEqual({
			noteId: 'n1',
			attributes: [
				{ attributeId: 'a1', noteId: 'n1', type: 'label', name, hidden: true },
			],
		});
	expect(
		tidy({ ...label, name: 'project', value: 'sam:secret' }),
	).toMatchObject({ value: 'sam:secret' });
});

test('leaves out what only the server needs, and no text of the customer', () => {
	expect(
		tidy({
			noteId: 'n1',
			title: 'blobId <b> & version',
			blobId: 'x',
			dateCreated: '2027-01-01 10:00:00.000+0100',
			utcDateCreated: '2027-01-01 09:00:00.000Z',
			version: { app: '0.109.0' },
			nothing: null,
		}),
	).toEqual({
		noteId: 'n1',
		title: 'blobId <b> & version',
		dateCreated: '2027-01-01 10:00:00.000+0100',
		version: { app: '0.109.0' },
		nothing: null,
	});
	expect(tidy({ notifications: [], version: 'abc' })).toEqual({
		notifications: [],
	});
	expect(tidy({ appVersion: '1', dataDirectory: '/home/sam' })).toEqual({
		appVersion: '1',
	});
});

test.each([
	['project', 'project'],
	['child:run', 'run'],
	['disabled:Run', 'run'],
	['child:child:disabled:run', 'run'],
	['childhood', 'childhood'],
])('reads the name %s as %s', (name, expected) =>
	expect(bare(name)).toBe(expected),
);

test('a change says what the note is called now, and then', () => {
	const row = {
		noteId: 'n1',
		title: 'Old',
		current_title: 'New',
		current_isDeleted: 0,
		current_deleteId: null,
		current_isProtected: false,
		date: 'd',
		utcDate: 'u',
	};
	expect(change(row)).toEqual({
		noteId: 'n1',
		title: 'New',
		titleThen: 'Old',
		date: 'd',
		isDeleted: false,
	});
	expect(
		change({
			...row,
			title: 'New',
			current_isDeleted: true,
			canBeUndeleted: true,
		}),
	).toEqual({
		noteId: 'n1',
		title: 'New',
		date: 'd',
		isDeleted: true,
		canBeRestored: true,
	});
});

test.each([
	[undefined, undefined, { length: 5, from: 0, more: false, content: 'abcde' }],
	[2, 2, { length: 5, from: 2, more: true, content: 'cd' }],
	[3, 2, { length: 5, from: 3, more: false, content: 'de' }],
	[9, 2, { length: 5, from: 9, more: false, content: '' }],
])('gives a part from %s of %s characters', (from, most, expected) => {
	expect(part('abcde', from, most)).toEqual(expected);
});
