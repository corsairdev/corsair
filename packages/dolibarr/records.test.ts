import { dayOf, tidy, timeOf, wanted, wire } from './records';

const at = (text: string) => Date.parse(text) / 1000;

test('shows the named fields that hold something', () => {
	expect(
		tidy('order', {
			id: '7',
			ref: 'CO2612-0001',
			socid: '3',
			fk_project: '0',
			total_ht: '12.50000000',
			note_public: '',
			note_private: null,
			api_key: 'fixture',
			array_options: { options_colour: 'red', options_size: null },
			lines: [],
		}),
	).toEqual({
		id: 7,
		ref: 'CO2612-0001',
		socid: 3,
		total_ht: 12.5,
		array_options: { colour: 'red' },
	});
});

test('reads the lines of a record', () => {
	const { lines } = tidy('order', {
		id: 7,
		lines: [{ id: '9', qty: '2', secret: 'fixture' }],
	});
	expect(lines).toEqual([{ id: 9, qty: 2 }]);
});

// Midnight on the server, for servers from UTC-10 to UTC+13, and the time that is sent.
test.each([
	'2026-12-24T10:00:00Z',
	'2026-12-24T05:00:00Z',
	'2026-12-24T00:00:00Z',
	'2026-12-23T18:30:00Z',
	'2026-12-23T11:00:00Z',
	'2026-12-24T10:30:00Z',
])('a day that starts at %s reads as that day', (start) => {
	expect(tidy('order', { date: at(start) }).date).toBe('2026-12-24');
});

test('sends a day so that it stays the same day on any server', () => {
	expect(dayOf('2026-12-24')).toBe(at('2026-12-24T10:30:00Z'));
	expect(timeOf('2026-12-24T09:15:00+01:00')).toBe(at('2026-12-24T08:15:00Z'));
	expect(wire('order', { date: '2026-12-24' })).toEqual({
		date: at('2026-12-24T10:30:00Z'),
	});
});

test('names the sort of a category', () => {
	expect(tidy('category', { id: 1, type: '2' }).type).toBe('customer');
	expect(tidy('category', { id: 1, type: 0 }).type).toBe('product');
	expect(tidy('category', { id: 1, type: 99 }).type).toBe('99');
});

test('sends custom fields under the names Dolibarr has for them', () => {
	expect(
		wire('order', {
			array_options: { colour: 'red', options_size: null, gift: true },
		}),
	).toEqual({
		array_options: { options_colour: 'red', options_size: '', options_gift: 1 },
	});
});

test('sends a line of a purchase invoice under both of its names', () => {
	expect(wire('supplierInvoiceLine', { subprice: 4, qty: 2 })).toEqual({
		subprice: 4,
		pu_ht: 4,
		qty: 2,
	});
});

test('a list asks for its fields without the lines', () => {
	const fields = wanted('order').split(',');
	expect(fields).toContain('ref');
	expect(fields).not.toContain('lines');
});
