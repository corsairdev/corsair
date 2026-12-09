// Generated from Mailboxvalidator's OpenAPI spec (https://www.mailboxvalidator.com/api-single-validation,
// fetched 2026-12-08); mailboxvalidator-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MailboxvalidatorJsonValue =
	| null
	| boolean
	| number
	| string
	| MailboxvalidatorJsonValue[]
	| { [key: string]: MailboxvalidatorJsonValue | undefined };

export const MAILBOXVALIDATOR_OPERATION_IDS = [
	'emails.checkDisposable',
	'emails.checkFree',
	'emails.validate',
] as const;

export type MailboxvalidatorOperationId =
	(typeof MAILBOXVALIDATOR_OPERATION_IDS)[number];

export type MailboxvalidatorOperationInputs = {
	'emails.checkDisposable': {
		email: string;
	};
	'emails.checkFree': {
		email: string;
	};
	'emails.validate': {
		email: string;
	};
};

export type MailboxvalidatorOperationOutputs = {
	'emails.checkDisposable': {
		email_address?: string | null;
		credits_available?: number | null;
		is_disposable?: boolean | null;
	};
	'emails.checkFree': {
		email_address?: string | null;
		credits_available?: number | null;
		is_free?: boolean | null;
	};
	'emails.validate': {
		email_address?: string | null;
		credits_available?: number | null;
		base_email_address?: string | null;
		domain?: string | null;
		mailboxvalidator_score?: number | null;
		is_free?: boolean | null;
		is_syntax?: boolean | null;
		is_domain?: boolean | null;
		is_smtp?: boolean | null;
		is_verified?: boolean | null;
		is_server_down?: boolean | null;
		is_greylisted?: boolean | null;
		is_disposable?: boolean | null;
		is_suppressed?: boolean | null;
		is_role?: boolean | null;
		is_high_risk?: boolean | null;
		is_catchall?: boolean | null;
		is_dmarc_enforced?: boolean | null;
		is_strict_spf?: boolean | null;
		website_exist?: boolean | null;
		status?: boolean | null;
	};
};
