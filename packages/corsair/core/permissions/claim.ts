import { AsyncLocalStorage } from 'node:async_hooks';
import type { CorsairDatabase } from '../../db/kysely/database';

/**
 * How long a call may hold an approval before it counts as abandoned (its
 * process died). An identical call then asks for a new approval; it never
 * inherits the old one.
 */
export const CLAIM_ABANDONED_MS = 5 * 60 * 1_000;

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
 * Moves a record from `approved` to `executing` in one statement, so of any
 * number of callers exactly one gets true.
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
			.set({ status, updated_at: new Date() })
			.where('id', '=', id)
			.where('status', '=', 'executing')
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

// ─────────────────────────────────────────────────────────────────────────────
// executePermission's own call
// ─────────────────────────────────────────────────────────────────────────────

type HeldCall = {
	pluginId: string;
	endpointPath: string;
	tenantId: string;
	/** The args as the guard compares them: JSON. */
	argsJson: string;
};

const heldCall = new AsyncLocalStorage<HeldCall & { used: boolean }>();

/**
 * Runs `fn`, letting the one call described by `held` through the permission
 * guard. executePermission has already taken the approval; this is how the
 * guard tells its call from any other identical one.
 */
export function runHeldCall<T>(held: HeldCall, fn: () => T): T {
	return heldCall.run({ ...held, used: false }, fn);
}

/** True once, for the call {@link runHeldCall} was opened for. */
export function isHeldCall(call: HeldCall): boolean {
	const held = heldCall.getStore();
	if (
		!held ||
		held.used ||
		held.pluginId !== call.pluginId ||
		held.endpointPath !== call.endpointPath ||
		held.tenantId !== call.tenantId ||
		held.argsJson !== call.argsJson
	) {
		return false;
	}
	held.used = true;
	return true;
}
