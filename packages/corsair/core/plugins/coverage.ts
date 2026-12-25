/**
 * For a plugin that reaches an app through the vendor's own tools and offers the
 * operations of the app's normal plugin: what each operation becomes.
 */
export type OperationCoverage = {
	/** The vendor's tools it is made of. Null: the vendor has none, and the plugin has no such operation. */
	tool: string | null;
	/** How the answer or the effect differs from the normal plugin's. Absent: it doesn't. */
	differs?: string;
	/** Inputs it can't do; `covers` refuses them. */
	refuses?: string;
};

export type RemoteToolCoverage = {
	operations: Record<string, OperationCoverage>;
	/**
	 * Why this input can't go through the vendor's tools, or null when it can.
	 * A plain check of the input: it sends nothing, so a host can ask it before
	 * any permission check and use the normal plugin instead.
	 */
	// unknown: each operation has its own input, checked field by field.
	covers(operation: string, input: unknown): string | null;
};

/** The vendor's tools can't do this input. Thrown before anything is sent, or by a read. */
export class NotCoveredError extends Error {
	/** A 4xx: the call did not run (see mayHaveRun). */
	readonly status = 422;

	constructor(
		readonly operation: string,
		readonly why: string,
	) {
		super(`${operation} can't do this here: ${why}`);
		Object.setPrototypeOf(this, new.target.prototype);
		this.name = 'NotCoveredError';
	}
}
