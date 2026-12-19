import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { claimPlan, planLine } from './claim-plan';
import { GATEWAY_PLANS } from './gateway-plans';

describe('paid plans on the pricing page', () => {
	it('say what they cost the way the cards do', () => {
		assert.equal(planLine('pro'), 'Pro, $20 a month');
		assert.equal(planLine('team'), 'Team, $99 a month');
		assert.equal(planLine('pro-year'), 'Pro, billed $192 a year');
		assert.equal(planLine('team-year'), 'Team, billed $950 a year');
	});

	it('send each button to its own checkout, monthly and yearly', () => {
		for (const plan of GATEWAY_PLANS.filter((p) => p.yearPrice)) {
			const of = (href?: string) =>
				new URL(href ?? '', 'http://x').searchParams.get('plan');
			assert.equal(of(plan.cta.href), plan.id);
			assert.equal(of(plan.cta.yearHref), `${plan.id}-year`);
			assert.ok(claimPlan(of(plan.cta.yearHref)));
		}
		const free = GATEWAY_PLANS.find((p) => p.id === 'free');
		assert.equal(free?.cta.href, '/start');
	});
});
