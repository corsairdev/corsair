/** One answer the provider offers the person, in its own words. */
export type ProviderApprovalChoice = { value: string; label: string };

/**
 * A provider's own request for the person's approval of one call. The texts are
 * the provider's and are shown as they came. `resume` is what the provider needs
 * back to run the call; only the client that made the request reads it.
 */
export type ProviderApprovalRequest = {
	message: string;
	question: string;
	choices: ProviderApprovalChoice[];
	resume: Record<string, string>;
};

/** The person's choice, for the client to send with the repeated call. */
export type ProviderApprovalAnswer = {
	choice: string;
	resume: ProviderApprovalRequest['resume'];
};

/** Providers name a refusal DENY_…; everything else lets the call run. */
export const isRefusal = (choice: string): boolean => /^DENY/i.test(choice);

/**
 * The provider won't run this call until the person approves it on a page the
 * agent doesn't control. Nothing ran. Core turns it into an approval link.
 */
export class ProviderApprovalRequiredError extends Error {
	/** A 4xx: the call did not run (see mayHaveRun). */
	readonly status = 403;

	constructor(readonly request: ProviderApprovalRequest) {
		super('The provider asks the person to approve this call first.');
		Object.setPrototypeOf(this, new.target.prototype);
		this.name = 'ProviderApprovalRequiredError';
	}
}

// unknown: whatever an endpoint threw. By name, since a plugin may carry its
// own copy of this class.
export function asProviderApproval(
	error: unknown,
): ProviderApprovalRequest | undefined {
	return error instanceof Error &&
		error.name === 'ProviderApprovalRequiredError'
		? (error as ProviderApprovalRequiredError).request
		: undefined;
}
