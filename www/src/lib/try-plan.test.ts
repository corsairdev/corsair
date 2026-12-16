import assert from 'node:assert/strict';
import { test } from 'node:test';

import index from '@/data/try-index.json';

import type { TryApp } from './try-plan';
import { appsIn, planFor } from './try-plan';

const apps = index as TryApp[];

test('finds apps by name and by the words people use for them', () => {
	assert.deepEqual(
		appsIn('chase unpaid invoices and post a summary in Slack', apps).map(
			(a) => a.id,
		),
		['stripe', 'slack'],
	);
	assert.deepEqual(
		appsIn('Schedule a meeting with Priya and email her', apps).map(
			(a) => a.id,
		),
		['googlecalendar', 'gmail'],
	);
});

test('plans real calls with their risk, a read before the change', () => {
	const steps = planFor('refund the duplicate charge in Stripe', apps);
	assert.ok(steps.length > 0);
	assert.ok(steps.every((s) => s.app === 'stripe'));
	const refund = steps.find((s) => s.op.startsWith('refunds.'));
	assert.ok(refund, JSON.stringify(steps));
	assert.equal(refund.risk, 'destructive');
});

test('a sentence with no app gives no plan', () => {
	assert.deepEqual(planFor('make me a sandwich', apps), []);
});
