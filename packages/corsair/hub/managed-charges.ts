import { AsyncLocalStorage } from 'node:async_hooks';

import type { ManagedPricingCall } from './managed-pricing-auth';

// Who is told of each charge Hub takes for a call on Corsair's provider key,
// with the idempotency key it was taken under. Corsair Cloud's runtime listens
// around each call a script makes, so that when the script is stopped by its
// time limit it can name the exact charges of the calls still running and
// have Hub give them back; without the key it could only say when each call
// started. Nothing listens outside the runtime, and nothing changes for a
// call when nothing does.

/** One charge Hub took: the call, and the key the charge is kept under. */
export type ManagedCharge = ManagedPricingCall;

/** Told of a charge as it is taken. It may be async; the call never waits on it, and its failure is dropped. */
export type ManagedChargeListener = (
	charge: ManagedCharge,
) => void | Promise<void>;

const listeners = new AsyncLocalStorage<ManagedChargeListener>();

/**
 * Runs `fn` with `onCharge` told of every charge Hub takes for a managed call
 * inside it, as the charge is taken (before the provider is called). Each
 * call reports to the listener around it, the innermost where they nest.
 */
export function withManagedChargeListener<T>(
	onCharge: ManagedChargeListener,
	fn: () => Promise<T>,
): Promise<T> {
	return listeners.run(onCharge, fn);
}

/** Tells the listener around this call, if any, of a charge. Never throws or rejects: a listener can't fail the call. */
export function noteManagedCharge(charge: ManagedCharge): void {
	const listener = listeners.getStore();
	if (!listener) return;
	try {
		const told = listener({ ...charge });
		// An async listener's failure would otherwise be an unhandled rejection,
		// which can stop the process. Not awaited: the provider call goes on now.
		if (told && typeof told.then === 'function') told.then(undefined, () => {});
	} catch {
		// The call goes on whatever the listener did.
	}
}
