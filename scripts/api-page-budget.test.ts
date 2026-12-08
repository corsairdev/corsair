import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fitApiOperations } from './api-page-budget.ts';

const op = (name: string, size: number) => ({
	full: name.repeat(size),
	brief: name,
});

test('every operation keeps its full form when the page fits', () => {
	const r = fitApiOperations([op('a', 4), op('b', 4)], 8);
	assert.deepEqual(r, { mdx: ['aaaa', 'bbbb'], fullCount: 2 });
});

test('past the budget the rest are brief, even ones that would still fit', () => {
	const r = fitApiOperations([op('a', 4), op('b', 6), op('c', 1)], 8);
	assert.deepEqual(r, { mdx: ['aaaa', 'b', 'c'], fullCount: 1 });
});
