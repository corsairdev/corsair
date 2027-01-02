export const MAX_USER_BUILT_INTEGRATIONS = 5;

export type ClaimBlockReason = 'limit_reached';

export type UserClaimEligibility = {
	canClaim: boolean;
	blockReason: ClaimBlockReason | null;
	builtCount: number;
};

/**
 * Every claim a user still holds counts against the cap — in progress, ready to
 * review, and finished alike.
 */
export function canClaimMore(activeClaimCount: number): boolean {
	return activeClaimCount < MAX_USER_BUILT_INTEGRATIONS;
}

export function claimEligibilityForCount(
	builtCount: number,
): UserClaimEligibility {
	const canClaim = canClaimMore(builtCount);
	return {
		canClaim,
		blockReason: canClaim ? null : 'limit_reached',
		builtCount,
	};
}
