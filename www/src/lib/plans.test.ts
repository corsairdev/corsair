import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import {
	credits,
	members,
	monthly,
	packPrice,
	plans,
	yearly,
} from '@/lib/plans';

// llms.txt is a plain file, so nothing builds its numbers from the plans.
const text = readFileSync(
	join(import.meta.dirname, '..', '..', 'public', 'llms.txt'),
	'utf8',
);
const lineOf = (name: string) =>
	text.split('\n').find((line) => line.startsWith(`- **${name},`)) ?? '';

test('the plans agents read in llms.txt are the plans on the pricing page', () => {
	const { free, pro, team, enterprise } = plans;
	for (const fact of [
		`${free.connections} connections`,
		members(free),
		credits(free),
	])
		assert.ok(lineOf('Free').includes(fact), 'Free: ' + fact);
	for (const plan of [pro, team])
		for (const fact of [
			`${monthly(plan)} or ${yearly(plan)}`,
			credits(plan),
			members(plan),
		])
			assert.ok(lineOf(plan.name).includes(fact), plan.name + ': ' + fact);
	assert.match(lineOf(enterprise.name), new RegExp(members(enterprise), 'i'));
	assert.ok(text.includes(`${packPrice} per 1,000`));
});
