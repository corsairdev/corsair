import type { Condition } from './filter';
import { column, conditions } from './filter';

const one = (field: string, op: string, value?: Condition['value']) =>
	conditions('order', [{ field, op, value }]);

test('writes conditions in the language of Dolibarr', () => {
	expect(
		conditions('order', [
			{ field: 'ref', op: 'eq', value: 'CO2612-0001' },
			{ field: 'total_ht', op: 'gte', value: 100 },
		]),
	).toBe("(t.ref:=:'CO2612-0001') and (t.total_ht:>=:100)");
	expect(one('ref', 'contains', 'A (b): c')).toBe("(t.ref:like:'%A _b__ c%')");
	expect(one('ref', 'ne', 'A')).toBe("((t.ref:!=:'A') or (t.ref:is:null))");
});

test('sends a list of texts one by one, and a list of ids as a list', () => {
	expect(one('ref', 'in', ['a@b', 'c/d'])).toBe(
		"((t.ref:=:'a@b') or (t.ref:=:'c/d'))",
	);
	expect(one('socid', 'in', [1, 2])).toBe('(t.fk_soc:in:1,2)');
});

test('empty means null, an empty text or no id', () => {
	expect(one('ref_client', 'isEmpty')).toBe(
		"((t.ref_client:is:null) or (t.ref_client:=:''))",
	);
	expect(one('socid', 'isNotEmpty')).toBe(
		'((t.fk_soc:isnot:null) and (t.fk_soc:!=:0))',
	);
	expect(one('date', 'isEmpty')).toBe('((t.date_commande:is:null))');
});

test.each(["x') or (t.rowid:>:0", 'a\\b', 'a\nb'])(
	'refuses the value %j, which could end the condition',
	(value) => {
		expect(() => one('ref', 'eq', value)).toThrow('Nothing was sent');
		expect(() => one('ref', 'in', ['a', value])).toThrow('Nothing was sent');
	},
);
test.each(['50%', 'a\\b', 'a\nb'])('contains refuses %j', (value) => {
	expect(() => one('ref', 'contains', value)).toThrow('Nothing was sent');
});

test('names the table of a column, but not for the entries of a bank account', () => {
	expect(column('order', 'ref')).toBe('t.ref');
	expect(column('bankLine', 'amount')).toBe('amount');
});
