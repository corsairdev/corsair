// Generated from MillionVerifier's API reference (https://developer.millionverifier.com/,
// fetched 2026-12-08); millionverifier-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MillionVerifierJsonValue =
	| null
	| boolean
	| number
	| string
	| MillionVerifierJsonValue[]
	| { [key: string]: MillionVerifierJsonValue | undefined };

export const MILLIONVERIFIER_OPERATION_IDS = [
	'account.getCredits',
	'emails.verify',
	'files.delete',
	'files.download',
	'files.get',
	'files.list',
	'files.stop',
	'files.upload',
] as const;

export type MillionVerifierOperationId =
	(typeof MILLIONVERIFIER_OPERATION_IDS)[number];

export type MillionVerifierOperationInputs = {
	'account.getCredits': Record<string, never>;
	'emails.verify': {
		/** Email address that needs to be verified */
		email: string;
		/** Time in seconds to terminate the connection in case no response recevied from the recipient server. You can set between 2 and 60 seconds. Default timeout is 20 seconds. */
		timeout?: number;
	};
	'files.delete': {
		/** The file id that files.upload or files.list returned (a UUID; older files have a number). */
		file_id: string;
	};
	'files.download': {
		/** The file id that files.upload or files.list returned (a UUID; older files have a number). */
		file_id: string;
		/** Download only filtered results */
		filter:
			| 'ok'
			| 'ok_and_catch_all'
			| 'unknown'
			| 'invalid'
			| 'all'
			| 'custom';
		/** With filter 'custom': only these results. Left out, all of them. */
		statuses?: Array<'ok' | 'catch_all' | 'unknown' | 'invalid' | 'disposable'>;
		/** When the 'custom' filter is used, this option decides whether to filter for free domains or not. If omitted, both type of domains will be in the results */
		free?: '1' | '0';
		/** When the 'custom' filter is used, this option decides whether to filter for role emails or not. If omitted, both type of emails will be in the results */
		role?: '1' | '0';
	};
	'files.get': {
		/** The file id that files.upload or files.list returned (a UUID; older files have a number). */
		file_id: string;
	};
	'files.list': {
		/** Offset for pagination */
		offset?: number;
		/** The amount of files to show on one page. Defaults to 50, which is also the maximum amount that can be used for limit */
		limit?: number;
		/** Only these file ids. */
		id?: Array<string>;
		/** Only files whose name contains this text. */
		name?: string;
		/** Only files in these states. */
		status?: Array<
			| 'in_progress'
			| 'error'
			| 'finished'
			| 'canceled'
			| 'paused'
			| 'in_queue_to_start'
		>;
		/** Filter for files that were updated after the given date time (yyyy-MM-dd HH:mm:ss). */
		updated_at_from?: string;
		/** Filter for files that were updated before the given date time (yyyy-MM-dd HH:mm:ss). */
		updated_at_to?: string;
		/** Filter for files that were created after the given date time (yyyy-MM-dd HH:mm:ss). */
		createdate_from?: string;
		/** Filter for files that were created before the given date time (yyyy-MM-dd HH:mm:ss). */
		createdate_to?: string;
		/** Filter for files that has a progress over the given percentage */
		percent_from?: number;
		/** Filter for files that has a progress below the given percentage */
		percent_to?: number;
		/** "1": only files that had an error; "0": only files without. */
		has_error?: '1' | '0';
	};
	'files.stop': {
		/** The file id that files.upload or files.list returned (a UUID; older files have a number). */
		file_id: string;
	};
	'files.upload': {
		/** The name the file gets in MillionVerifier, ending in .txt or .csv. */
		file_name: string;
		/** The emails to verify, sent as a .txt file with one email per line. */
		emails?: Array<string>;
		/** The text of a .txt or .csv file holding the emails; other CSV columns are kept in the report. */
		content?: string;
	};
};

export type MillionVerifierOperationOutputs = {
	'account.getCredits': {
		/** Remaining credits */
		credits?: MillionVerifierJsonValue | null;
		/** Remaining credits, same as "credits" */
		bulk_credits?: MillionVerifierJsonValue | null;
		renewing_credits?: MillionVerifierJsonValue | null;
		plan?: MillionVerifierJsonValue | null;
	};
	'emails.verify': {
		/** The verified email address. */
		email?: MillionVerifierJsonValue | null;
		/** The quality of the email address. */
		quality?: MillionVerifierJsonValue | null;
		/** The result of email verification. */
		result?: MillionVerifierJsonValue | null;
		/** The result of email verification as an integer. 1 (ok), 2 (catch_all), 3 (unknown), 4 (error), 5 (disposable), 6 (invalid) */
		resultcode?: MillionVerifierJsonValue | null;
		/** Subresult of email verification. */
		subresult?: MillionVerifierJsonValue | null;
		/** True if the email address is provided by a free email service such as Gmail or Yahoo. */
		free?: MillionVerifierJsonValue | null;
		/** True if the email address if linked to a role as opposed to a person. For example: admin@, sales@ */
		role?: MillionVerifierJsonValue | null;
		/** Autocorrection suggestion for common typos. */
		didyoumean?: MillionVerifierJsonValue | null;
		/** Remaining credits in your account. */
		credits?: MillionVerifierJsonValue | null;
		/** The time in milliseconds for the email verification. */
		executiontime?: MillionVerifierJsonValue | null;
		/** Error message displayed here if result is "error". */
		error?: MillionVerifierJsonValue | null;
		/** Whether the request was made with a real or demo API key */
		livemode?: MillionVerifierJsonValue | null;
	};
	'files.delete': {
		/** Result of the request */
		result?: MillionVerifierJsonValue | null;
		/** Error message if the request resulted in an error */
		error?: MillionVerifierJsonValue | null;
	};
	'files.download': {
		/** The response body as text. */
		text: string;
		/** The content type MillionVerifier answered with. */
		contentType: string | null;
	};
	'files.get': {
		/** The ID of the uploaded file */
		file_id?: MillionVerifierJsonValue | null;
		/** The name of the uploaded file */
		file_name?: MillionVerifierJsonValue | null;
		/** The status of the verification */
		status?: MillionVerifierJsonValue | null;
		/** The number of unique emails found in the file */
		unique_emails?: MillionVerifierJsonValue | null;
		/** The last update of the file */
		updated_at?: MillionVerifierJsonValue | null;
		/** The date of creation */
		createdate?: MillionVerifierJsonValue | null;
		/** Progress percentage */
		percent?: MillionVerifierJsonValue | null;
		/** Total rows in the file */
		total_rows?: MillionVerifierJsonValue | null;
		/** Amount of verified */
		verified?: MillionVerifierJsonValue | null;
		/** Amount of unverified */
		unverified?: MillionVerifierJsonValue | null;
		/** Amount of ok emails */
		ok?: MillionVerifierJsonValue | null;
		/** Amount of catch all emails */
		catch_all?: MillionVerifierJsonValue | null;
		/** Amount of disposable emails */
		disposable?: MillionVerifierJsonValue | null;
		/** Amount of invalid emails */
		invalid?: MillionVerifierJsonValue | null;
		/** Amount of unknown emails */
		unknown?: MillionVerifierJsonValue | null;
		/** Amount of emails that needs to be reverified */
		reverify?: MillionVerifierJsonValue | null;
		/** Amount of credits needed for the verification of the file */
		credit?: MillionVerifierJsonValue | null;
		/** Amount of estimated seconds it will take to verify the file */
		estimated_time_sec?: MillionVerifierJsonValue | null;
		/** Any errors that happened with the file */
		error?: MillionVerifierJsonValue | null;
	};
	'files.list': {
		/** An array of files */
		files?: Array<{
			/** The ID of the uploaded file */
			file_id?: MillionVerifierJsonValue | null;
			/** The name of the uploaded file */
			file_name?: MillionVerifierJsonValue | null;
			/** The status of the verification */
			status?: MillionVerifierJsonValue | null;
			/** The number of unique emails found in the file */
			unique_emails?: MillionVerifierJsonValue | null;
			/** The last update of the file */
			updated_at?: MillionVerifierJsonValue | null;
			/** The date of creation */
			createdate?: MillionVerifierJsonValue | null;
			/** Progress percentage */
			percent?: MillionVerifierJsonValue | null;
			/** Total rows in the file */
			total_rows?: MillionVerifierJsonValue | null;
			/** Amount of verified */
			verified?: MillionVerifierJsonValue | null;
			/** Amount of unverified */
			unverified?: MillionVerifierJsonValue | null;
			/** Amount of ok emails */
			ok?: MillionVerifierJsonValue | null;
			/** Amount of catch all emails */
			catch_all?: MillionVerifierJsonValue | null;
			/** Amount of disposable emails */
			disposable?: MillionVerifierJsonValue | null;
			/** Amount of invalid emails */
			invalid?: MillionVerifierJsonValue | null;
			/** Amount of unknown emails */
			unknown?: MillionVerifierJsonValue | null;
			/** Amount of emails that needs to be reverified */
			reverify?: MillionVerifierJsonValue | null;
			/** Amount of credits needed for the verification of the file */
			credit?: MillionVerifierJsonValue | null;
			/** Amount of estimated seconds it will take to verify the file */
			estimated_time_sec?: MillionVerifierJsonValue | null;
			/** Any errors that happened with the file */
			error?: MillionVerifierJsonValue | null;
		}> | null;
		/** The amount of total files matching the given filters */
		total?: MillionVerifierJsonValue | null;
	};
	'files.stop': {
		/** Result of the request */
		result?: MillionVerifierJsonValue | null;
		/** Error message if the request resulted in an error */
		error?: MillionVerifierJsonValue | null;
	};
	'files.upload': {
		/** The ID of the uploaded file */
		file_id?: MillionVerifierJsonValue | null;
		/** The name of the uploaded file */
		file_name?: MillionVerifierJsonValue | null;
		/** The status of the verification */
		status?: MillionVerifierJsonValue | null;
		/** Number of unique emails in file */
		unique_emails?: MillionVerifierJsonValue | null;
		/** The last update of the file */
		updated_at?: MillionVerifierJsonValue | null;
		/** The date of creation */
		createdate?: MillionVerifierJsonValue | null;
		/** Progress percentage */
		percent?: MillionVerifierJsonValue | null;
		/** Total rows in the file */
		total_rows?: MillionVerifierJsonValue | null;
		/** Amount of verified */
		verified?: MillionVerifierJsonValue | null;
		/** Amount of unverified */
		unverified?: MillionVerifierJsonValue | null;
		/** Amount of ok emails */
		ok?: MillionVerifierJsonValue | null;
		/** Amount of catch all emails */
		catch_all?: MillionVerifierJsonValue | null;
		/** Amount of disposable emails */
		disposable?: MillionVerifierJsonValue | null;
		/** Amount of invalid emails */
		invalid?: MillionVerifierJsonValue | null;
		/** Amount of unknown emails */
		unknown?: MillionVerifierJsonValue | null;
		/** Amount of emails that needs to be reverified */
		reverify?: MillionVerifierJsonValue | null;
		/** Amount of credits needed for the verification of the file */
		credit?: MillionVerifierJsonValue | null;
		/** Amount of estimated seconds it will take to verify the file */
		estimated_time_sec?: MillionVerifierJsonValue | null;
		/** Error message */
		error?: MillionVerifierJsonValue | null;
		/** Available credits */
		credits?: MillionVerifierJsonValue | null;
	};
};
