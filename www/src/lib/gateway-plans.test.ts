import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { GATEWAY_PLANS } from './gateway-plans';

/** Where a button takes someone once they have signed in. */
const afterSignIn = (href = '') => {
	const url = new URL(href);
	assert.equal(url.origin + url.pathname, 'https://hub.corsair.dev/login');
	assert.equal(url.searchParams.get('mode'), 'lug');
	return url.searchParams.get('redirect');
};

describe('the pricing page buttons', () => {
	it('go straight to Hub, each paid plan to its own checkout, monthly and yearly', () => {
		for (const id of ['pro', 'team']) {
			const cta = GATEWAY_PLANS.find((plan) => plan.id === id)?.cta;
			assert.equal(afterSignIn(cta?.href), `/me?plan=${id}`);
			assert.equal(afterSignIn(cta?.yearHref), `/me?plan=${id}-year`);
		}
	});

	it('start Free without a plan', () => {
		const free = GATEWAY_PLANS.find((plan) => plan.id === 'free');
		assert.equal(afterSignIn(free?.cta.href), '/me');
	});
});
