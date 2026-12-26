import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
	advice,
	creditsAt,
	keyboardPosition,
	positionFor,
	stretchAt,
} from './credit-scale';
import { plans, usageScale } from './plans';

const at = (position: number) => creditsAt(position, stretchAt(position));

test('the end of each stretch is what that plan includes', () => {
	plans.forEach(({ credits }, i) => {
		if (credits) assert.equal(at(i + 1), credits);
	});
	assert.equal(at(0), usageScale.min);
	assert.equal(at(plans.length), usageScale.max);
});

test('an amount keeps its place on the bar', () => {
	for (const credits of [100, 1_000, 2_000, 20_000, 50_000, 100_000, 300_000])
		assert.equal(at(positionFor(credits)), credits);
});

test('the arrow keys move by the step of the stretch and stop at the ends', () => {
	const press = (key: string, credits: number) => {
		const position = positionFor(credits);
		const next = keyboardPosition(key, stretchAt(position), credits);
		assert.notEqual(next, undefined);
		return at(next ?? 0);
	};
	assert.equal(press('ArrowRight', 1_000), 2_000);
	assert.equal(press('ArrowRight', 20_000), 21_000);
	assert.equal(press('ArrowRight', usageScale.max), usageScale.max);
	assert.equal(press('ArrowLeft', usageScale.min), usageScale.min);
	assert.equal(press('Home', 50_000), usageScale.min);
	assert.equal(press('End', 50_000), usageScale.max);
	assert.equal(keyboardPosition('a', 1, 2_000), undefined);
});

test('the advice names the plan that covers an amount and the price below it', () => {
	assert.equal(advice(1_000), 'Free covers it.');
	assert.equal(
		advice(21_000),
		'Team covers it. On Pro, the extra 1,000 cost $1.50.',
	);
});
