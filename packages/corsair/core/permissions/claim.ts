import { AsyncLocalStorage } from 'node:async_hooks';
import type { CorsairDatabase } from '../../db/kysely/database';

/**
 * How long a call may hold an approval before it counts as abandoned (its
 * process died). An identical call then asks for a new approval; it never
 * inherits the old one.
 */
export const CLAIM_ABANDONED_MS = 5 * 60 * 1_000;

/** The error on an approval {@link retireApproval} closed. */
const ABANDONED_ERROR = 'The call using this approval did not finish in time.';

/** A single-use approval, held by the one call that may run on it. */
export type ApprovalClaim = {
	/** The endpoint returned: the approval is used, whatever fails after this. */
	spend(): void;
	/** Records the approval as completed. */
	complete(): Promise<void>;
	/**
	 * Closes a call that ended without completing: a call that never returned
	 * gives the approval back so it can be tried again, one that did is recorded
	 * as completed. Never throws, so it can't hide the call's own error.
	 */
	settle(): Promise<void>;
};

/**
 * Moves an unexpired record from `approved` to `executing` in one statement, so
 * of any number of callers exactly one gets true.
 */
export async function takeApproval(
	db: CorsairDatabase,
	id: string,
): Promise<boolean> {
	const taken = await db.db
		.updateTable('corsair_permissions')
		.set({ status: 'executing', updated_at: new Date() })
		.where('id', '=', id)
		.where('status', '=', 'approved')
		.where('expires_at', '>', new Date().toISOString())
		.returning('id')
		.executeTakeFirst();
	return taken !== undefined;
}

/** Takes the approval for one call, or undefined when another call has it. */
export async function claimApproval(
	db: CorsairDatabase,
	id: string,
): Promise<ApprovalClaim | undefined> {
	if (!(await takeApproval(db, id))) return undefined;

	let spent = false;
	let closed = false;
	const close = async (status: 'completed' | 'approved') => {
		await db.db
			.updateTable('corsair_permissions')
			.set({
				status,
				updated_at: new Date(),
				// Drops the abandonment error if the call returned after all.
				...(status === 'completed' ? { error: null } : {}),
			})
			.where('id', '=', id)
			.where((eb) =>
				// A call that returns after its approval was closed as abandoned did
				// run, so the record says so. Nothing reopens it.
				status === 'completed'
					? eb.or([
							eb('status', '=', 'executing'),
							eb.and([
								eb('status', '=', 'failed'),
								eb('error', '=', ABANDONED_ERROR),
							]),
						])
					: eb('status', '=', 'executing'),
			)
			.execute();
		closed = true;
	};

	return {
		spend() {
			spent = true;
		},
		async complete() {
			spent = true;
			await close('completed');
		},
		async settle() {
			if (closed) return;
			try {
				await close(spent ? 'completed' : 'approved');
			} catch (error) {
				console.error(
					`[corsair] could not update approval '${id}' after its call ended:`,
					error,
				);
			}
		},
	};
}

/**
 * Closes an approval whose call never finished, so that call failing late can't
 * hand it back after a new request has replaced it. The age is checked again
 * here: since the caller read the record, that call may have ended and another
 * taken the approval. False when so.
 */
export async function retireApproval(
	db: CorsairDatabase,
	id: string,
): Promise<boolean> {
	const retired = await db.db
		.updateTable('corsair_permissions')
		.set({
			status: 'failed',
			error: ABANDONED_ERROR,
			updated_at: new Date(),
		})
		.where('id', '=', id)
		.where('status', '=', 'executing')
		.where('updated_at', '<=', new Date(Date.now() - CLAIM_ABANDONED_MS))
		.returning('id')
		.executeTakeFirst();
	return retired !== undefined;
}

// ─────────────────────────────────────────────────────────────────────────────
// executePermission's own call
// ─────────────────────────────────────────────────────────────────────────────

/** The one call executePermission has taken an approval for, and how far it got. */
export type HeldCall = {
	pluginId: string;
	endpointPath: string;
	tenantId: string;
	/** The args as the guard compares them: JSON. */
	argsJson: string;
	/**
	 * `taken` once the binding layer picks the call up, `returned` once its
	 * endpoint has. A call that ends on `taken` without an error was stopped by
	 * a before hook.
	 */
	state: 'waiting' | 'taken' | 'returned';
};

const heldCall = new AsyncLocalStorage<HeldCall>();

/**
 * Runs `fn`, letting the one call `held` describes through the permission
 * guard. This is how the guard tells executePermission's call from any other
 * identical one.
 */
export function runHeldCall<T>(held: HeldCall, fn: () => T): T {
	return heldCall.run(held, fn);
}

/**
 * The claim for the call {@link runHeldCall} was opened for, once. It only
 * notes that the endpoint returned: executePermission records the outcome.
 */
export function takeHeldCall(call: {
	pluginId: string;
	endpointPath: string;
	tenantId: string;
	/** unknown: each endpoint has its own args, compared here as JSON. */
	args: unknown;
}): ApprovalClaim | undefined {
	const held = heldCall.getStore();
	if (
		held?.state !== 'waiting' ||
		held.pluginId !== call.pluginId ||
		held.endpointPath !== call.endpointPath ||
		held.tenantId !== call.tenantId ||
		held.argsJson !== JSON.stringify(call.args)
	) {
		return undefined;
	}
	held.state = 'taken';
	return {
		spend() {
			held.state = 'returned';
		},
		async complete() {},
		async settle() {},
	};
}
