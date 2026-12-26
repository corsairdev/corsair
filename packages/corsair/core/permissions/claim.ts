import { AsyncLocalStorage } from 'node:async_hooks';
import type { CorsairDatabase } from '../../db/kysely/database';
import { AuthMissingError } from '../auth/errors/auth-missing';
import { ReconnectRequiredError } from '../auth/errors/reconnect-required';
import type { ProviderApprovalAnswer } from './errors/provider-approval';

/**
 * How long a call may hold an approval before it counts as abandoned (its
 * process died). An identical call then asks for a new approval; it never
 * inherits the old one.
 */
export const CLAIM_ABANDONED_MS = 5 * 60 * 1_000;

/** The error on an approval {@link retireApproval} closed. */
const ABANDONED_ERROR = 'The call using this approval did not finish in time.';

/** The error on an approval whose call may have run, though it threw. */
const UNCLEAR_ERROR =
	'The call using this approval ended without a clear answer, so it may have run.';

/**
 * Whether a call that threw this may have done its work all the same. Only a
 * refusal by the provider (4xx) or by the sign-in says that it didn't. After a
 * timeout, a 5xx or an answer nobody could read, it may have. A plugin that
 * refuses before it sends anything can say so with a 4xx `status` on its error.
 */
// unknown: a catch value has no declared type, and each SDK shapes its own.
export function mayHaveRun(error: unknown, depth = 0): boolean {
	if (!error || typeof error !== 'object') return true;
	if (
		error instanceof AuthMissingError ||
		error instanceof ReconnectRequiredError
	)
		return false;
	const { status, statusCode, cause } = error as {
		status?: unknown;
		statusCode?: unknown;
		cause?: unknown;
	};
	const code = typeof status === 'number' ? status : statusCode;
	if (typeof code === 'number') return code < 400 || code === 408 || code > 499;
	return cause && depth < 2 ? mayHaveRun(cause, depth + 1) : true;
}

/** A single-use approval, held by the one call that may run on it. */
export type ApprovalClaim = {
	/** The person's answers, when it was the provider that asked. */
	answers?: ProviderApprovalAnswer[];
	/** The endpoint returned: the approval is used, whatever fails after this. */
	spend(): void;
	/** The endpoint threw this. Called for every try, since one may have run. */
	// unknown: whatever the endpoint threw.
	threw(error: unknown): void;
	/** Records the approval as completed. */
	complete(): Promise<void>;
	/**
	 * Closes a call that ended without completing. One that returned is recorded
	 * as completed, and one that may have run as failed, so doing it again takes
	 * a new approval. Otherwise the approval is given back. Never throws, so it
	 * can't hide the call's own error.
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
	let unclear = false;
	let closed = false;
	const close = async (status: 'completed' | 'approved' | 'failed') => {
		await db.db
			.updateTable('corsair_permissions')
			.set({
				status,
				updated_at: new Date(),
				// Drops the abandonment error if the call returned after all.
				...(status === 'completed' ? { error: null } : {}),
				...(status === 'failed' ? { error: UNCLEAR_ERROR } : {}),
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
		threw(error) {
			unclear ||= mayHaveRun(error);
		},
		async complete() {
			spent = true;
			await close('completed');
		},
		async settle() {
			if (closed) return;
			try {
				await close(spent ? 'completed' : unclear ? 'failed' : 'approved');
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
	/** The person's answers, when it was the provider that asked. */
	answers?: ProviderApprovalAnswer[];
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
		...(held.answers ? { answers: held.answers } : {}),
		spend() {
			held.state = 'returned';
		},
		threw() {},
		async complete() {},
		async settle() {},
	};
}
