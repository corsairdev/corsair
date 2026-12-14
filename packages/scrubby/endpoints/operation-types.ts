// Generated from Scrubby's OpenAPI spec (https://docs.scrubby.io/scrubby-openapi.json,
// fetched 1.0.0); scrubby-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ScrubbyJsonValue =
	| null
	| boolean
	| number
	| string
	| ScrubbyJsonValue[]
	| { [key: string]: ScrubbyJsonValue | undefined };

export const SCRUBBY_OPERATION_IDS = [
	'batches.getResults',
	'batches.submit',
	'deepBatches.getResults',
	'deepBatches.submit',
	'emails.validate',
] as const;

export type ScrubbyOperationId = (typeof SCRUBBY_OPERATION_IDS)[number];

export type ScrubbyBulkEmailResponse = {
	/** Always `processing`: the batch is queued, not done yet. */
	status?: string | null;
	/** Unique batch ID. Save this to use with /fetch_bulk_results. */
	identifier?: string | null;
	/** The endpoint to call for results. */
	fetch_result_endpoint?: string | null;
	/** Number of emails in this batch. */
	total?: number | null;
	/** Credits consumed for this batch. */
	credits_used?: number | null;
	/** Credits left in your account. */
	remaining_credits?: number | null;
	/** Wait this many seconds before your first call to /fetch_bulk_results. */
	retry_after_seconds?: number | null;
};

export type ScrubbyBulkResultItem = {
	/** `pending` = still processing. Once completed: `Valid`, `Invalid`, `Risky`, or `Unknown`. */
	result?: string | null;
	/** Detailed status code (e.g. OK, HARD_BOUNCE, PROCESSING). */
	status?: string | null;
	/** Simplified deliverability label. `PROCESSING` means still pending. */
	quick_status?: string | null;
};

export type ScrubbyDeepBulkEmailResponse = {
	/** Always `processing`: the batch is queued. */
	status?: string | null;
	/** Unique batch ID. Save this to use with /fetch_bulk_results/deep. */
	identifier?: string | null;
	/** The endpoint to call for results. */
	fetch_result_endpoint?: string | null;
	/** Number of emails in this batch. */
	total?: number | null;
	/** Credits consumed. Deep verification uses more credits per email. */
	credits_used?: number | null;
	/** Credits left in your account. */
	remaining_credits?: number | null;
	/** Max wait in seconds before polling. Deep verification can take up to 86400s (24 hours). */
	retry_after_seconds?: number | null;
	/** Always `Deep` for this endpoint. */
	verification_type?: string | null;
};

export type ScrubbyFetchResultResponse = {
	/** `processing` = still running, poll again. `completed` = all results are final, stop polling. */
	status?: string | null;
	/** The batch identifier you submitted. */
	identifier?: string | null;
	/** Suggested seconds to wait before polling again. */
	retry_after_seconds?: number | null;
	/** Each email mapped to its result. Shows `pending` until the batch is `completed`. */
	results?: Record<string, ScrubbyBulkResultItem> | null;
};

export type ScrubbyDeepFetchResultResponse = Omit<
	ScrubbyFetchResultResponse,
	'results'
> & {
	/** Email addresses mapped to their 24-hour verification results. */
	results_24?: Record<string, ScrubbyBulkResultItem> | null;
	/** Email addresses mapped to their 48-hour verification results. */
	results_48?: Record<string, ScrubbyBulkResultItem> | null;
	/** Email addresses mapped to their 72-hour verification results. */
	results_72?: Record<string, ScrubbyBulkResultItem> | null;
};

export type ScrubbySingleEmailResponse = {
	/** The email that was validated. */
	email?: string | null;
	/** `Valid` = safe to send. `Invalid` = do not send. `Risky` = deliverable but risky. `Unknown` = could not be determined. */
	result?: string | null;
	/** Detailed status code (e.g. OK, HARD_BOUNCE, SOFT_BOUNCE). */
	status?: string | null;
	/** `OK` = safe. `HARD_BOUNCE` = invalid. `SOFT_BOUNCE` = temporarily undeliverable. `UNKNOWN` = undetermined. */
	quick_status?: string | null;
	/** Credits consumed by this request. */
	credits_used?: number | null;
	/** Credits left in your account. */
	remaining_credits?: number | null;
	/** Seconds to wait before retrying. `0` means no retry needed. */
	retry_after_seconds?: number | null;
};

export type ScrubbyOperationInputs = {
	'batches.getResults': {
		/** The identifier returned by the submit endpoint. The API generates this; you do not create it. */
		identifier: string;
	};
	'batches.submit': {
		/** List of email addresses to validate. */
		email: Array<string>;
	};
	'deepBatches.getResults': {
		/** The identifier returned by the submit endpoint. The API generates this; you do not create it. */
		identifier: string;
	};
	'deepBatches.submit': {
		/** List of email addresses to validate. */
		email: Array<string>;
	};
	'emails.validate': {
		/** The email address to validate. */
		email: string;
	};
};

export type ScrubbyOperationOutputs = {
	'batches.getResults': ScrubbyFetchResultResponse;
	'batches.submit': ScrubbyBulkEmailResponse;
	'deepBatches.getResults': ScrubbyDeepFetchResultResponse;
	'deepBatches.submit': ScrubbyDeepBulkEmailResponse;
	'emails.validate': ScrubbySingleEmailResponse;
};
