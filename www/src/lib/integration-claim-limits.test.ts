import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
	canClaimMore,
	claimEligibilityForCount,
	MAX_USER_BUILT_INTEGRATIONS,
} from './integration-claim-limits';

describe('canClaimMore', () => {
	it('caps a contributor at five held claims', () => {
		assert.equal(MAX_USER_BUILT_INTEGRATIONS, 5);
		assert.equal(canClaimMore(0), true);
		assert.equal(canClaimMore(MAX_USER_BUILT_INTEGRATIONS - 1), true);
		assert.equal(canClaimMore(MAX_USER_BUILT_INTEGRATIONS), false);
	});

	it('stays closed if the count somehow exceeds the cap', () => {
		assert.equal(canClaimMore(MAX_USER_BUILT_INTEGRATIONS + 1), false);
		assert.equal(canClaimMore(10), false);
	});
});

it('returns the held count and only blocks claims at or above the cap', () => {
	for (const builtCount of [0, 4]) {
		assert.deepEqual(claimEligibilityForCount(builtCount), {
			canClaim: true,
			blockReason: null,
			builtCount,
		});
	}
	for (const builtCount of [5, 6]) {
		assert.deepEqual(claimEligibilityForCount(builtCount), {
			canClaim: false,
			blockReason: 'limit_reached',
			builtCount,
		});
	}
});
