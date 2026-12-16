// Generated from Wufoo's API documentation page (https://wufoo.github.io/docs/,
// fetched 2026-12-08); wufoo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. The generator is kept outside this repository:
// to change an operation, edit its entry in wufoo-manifest.json (the runtime
// contract) and its types here to match; schema.test.ts checks both list the
// same operations, not their fields.

export type WufooJsonValue =
	| null
	| boolean
	| number
	| string
	| WufooJsonValue[]
	| { [key: string]: WufooJsonValue | undefined };

export const WUFOO_OPERATION_IDS = [
	'entries.count',
	'entries.list',
	'entries.submit',
	'forms.countComments',
	'forms.get',
	'forms.list',
	'forms.listComments',
	'forms.listFields',
	'reports.countEntries',
	'reports.get',
	'reports.list',
	'reports.listEntries',
	'reports.listFields',
	'reports.listWidgets',
	'users.list',
	'webhooks.add',
	'webhooks.delete',
] as const;

export type WufooOperationId = (typeof WUFOO_OPERATION_IDS)[number];

export type WufooChoice = {
	Label?: string | null;
	Score?: (string | number) | null;
};

export type WufooComment = {
	CommentId?: (string | number) | null;
	EntryId?: (string | number) | null;
	Text?: string | null;
	CommentedBy?: string | null;
	DateCreated?: string | null;
};

/** An entry: `EntryId`, the dates and who made it, and one `Field##` value per form field (strings). */
export type WufooEntry = {
	EntryId?: (string | number) | null;
	DateCreated?: string | null;
	CreatedBy?: string | null;
	DateUpdated?: string | null;
	UpdatedBy?: string | null;
	IP?: string | null;
	LastPage?: (string | number) | null;
	CompleteSubmission?: (string | number) | null;
	Status?: string | null;
	PurchaseTotal?: (string | number) | null;
	Currency?: string | null;
	TransactionId?: string | null;
	MerchantType?: string | null;
	/** One value per form field, keyed by its API id (`Field1`, `Field105`...). */
	[field: string]: string | number | null | undefined;
};

export type WufooField = {
	/** The API id (`Field1`, `EntryId`...): the key in entries and in entries.submit. */
	ID?: string | null;
	Title?: string | null;
	/** Such as `text`, `number`, `radio`, `checkbox`, `select`, `email`, `date`, `textarea`, `shortname`, `address`, `likert`. */
	Type?: string | null;
	Instructions?: string | null;
	/** Required on the form: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	IsRequired?: (string | number) | null;
	ClassNames?: string | null;
	DefaultVal?: string | null;
	Page?: string | null;
	Choices?: Array<WufooChoice> | null;
	/** Checkbox, name, address and likert fields: one API id per part. */
	SubFields?: Array<WufooSubField> | null;
	HasOtherField?: boolean | null;
	/** One of the system fields (with `system: true`). */
	IsSystem?: boolean | null;
};

export type WufooForm = {
	Name?: string | null;
	Description?: string | null;
	/** The confirmation message shown after a submission. */
	RedirectMessage?: string | null;
	/** The form's URL slug; it changes with the title, so keep `Hash` for a permanent id. */
	Url?: string | null;
	/** The addresses that get notification emails. */
	Email?: string | null;
	/** Anyone with the link can open the form: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	IsPublic?: (string | number) | null;
	Language?: string | null;
	StartDate?: string | null;
	EndDate?: string | null;
	/** Entries the form takes before it closes; `0` for no limit. */
	EntryLimit?: (string | number) | null;
	DateCreated?: string | null;
	DateUpdated?: string | null;
	/** The form's permanent id, usable as `identifier`. */
	Hash?: string | null;
	LinkFields?: string | null;
	LinkEntries?: string | null;
	LinkEntriesCount?: string | null;
	/** With `includeTodayCount`: entries received today (a number live). */
	EntryCountToday?: (string | number) | null;
};

export type WufooPostResponse = {
	/** `1` when the entry was saved. */
	Success?: (string | number) | null;
	EntryId?: (string | number) | null;
	EntryLink?: string | null;
	RedirectUrl?: string | null;
};

export type WufooReport = {
	Name?: string | null;
	Description?: string | null;
	/** The report's URL slug; it changes with the title. */
	Url?: string | null;
	/** Anyone with the link can open the report: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	IsPublic?: (string | number) | null;
	DateCreated?: string | null;
	DateUpdated?: string | null;
	/** The report's permanent id, usable as `identifier`. */
	Hash?: string | null;
	LinkFields?: string | null;
	LinkEntries?: string | null;
	LinkEntriesCount?: string | null;
	LinkWidgets?: string | null;
};

export type WufooSubField = {
	ID?: string | null;
	Label?: string | null;
	DefaultVal?: string | null;
};

export type WufooUser = {
	User?: string | null;
	Email?: string | null;
	TimeZone?: string | null;
	Company?: string | null;
	/** The account creator: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	IsAccountOwner?: (string | number) | null;
	/** May create forms: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	CreateForms?: (string | number) | null;
	/** May create reports: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	CreateReports?: (string | number) | null;
	/** May create themes: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	CreateThemes?: (string | number) | null;
	/** An administrator: `1` (yes) or `0` (no); Wufoo sends it as a string or a number. */
	AdminAccess?: (string | number) | null;
	Image?: string | null;
	LinkForms?: string | null;
	LinkReports?: string | null;
	Hash?: string | null;
	ImageUrlBig?: string | null;
	ImageUrlSmall?: string | null;
	/** No longer used. */
	HttpsEnabled?: (string | number) | null;
};

export type WufooWebHookResult = {
	/** The webhook's id, for webhooks.delete. */
	Hash?: string | null;
};

export type WufooWidget = {
	Name?: string | null;
	/** `small`, `medium` or `large` for graphs; `fill` for charts and numbers. */
	Size?: string | null;
	/** The widget's id, used in its embed code. */
	Hash?: string | null;
	/** `fieldChart`, `bigNumber`, `bar`, `line` or `pie`. */
	Type?: string | null;
	TypeDesc?: string | null;
};

export type WufooOperationInputs = {
	'entries.count': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** Entry Manager filters, sent as `Filter1`, `Filter2`... (`{field} {operator} {value}`). */
		filters?: Array<{
			/** An API field id from forms.listFields, such as `Field2`, `EntryId` or `DateCreated`. */
			field: string;
			operator:
				| 'Contains'
				| 'Does_not_contain'
				| 'Begins_with'
				| 'Ends_with'
				| 'Is_less_than'
				| 'Is_greater_than'
				| 'Is_on'
				| 'Is_before'
				| 'Is_after'
				| 'Is_not_equal_to'
				| 'Is_equal_to'
				| 'Is_not_NULL';
			/** What to compare with; dates as `YYYY-MM-DD HH:MM:SS` in Pacific time (UTC-8/-7). Leave it out for `Is_not_NULL`. */
			value?: string | number;
		}>;
		/** With several filters: `AND` (all match, the default) or `OR` (any matches). */
		match?: 'AND' | 'OR';
	};
	'entries.list': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** Pass `true` to add the system fields (IP address, last page, completion status, payment status and amount). Leave it out otherwise: Wufoo adds them for any value, even `false`. */
		system?: true;
		/** How many to skip (0 by default): `pageStart: 5` with `pageSize: 10` gives entries 6 to 15. */
		pageStart?: number;
		/** How many to return, 25 by default, at most 100. */
		pageSize?: number;
		/** The API field id to sort by, such as `EntryId` or `Field2`. */
		sort?: string;
		/** `ASC` (the default) or `DESC`; applies only with `sort`. */
		sortDirection?: 'ASC' | 'DESC';
		/** Entry Manager filters, sent as `Filter1`, `Filter2`... (`{field} {operator} {value}`). */
		filters?: Array<{
			/** An API field id from forms.listFields, such as `Field2`, `EntryId` or `DateCreated`. */
			field: string;
			operator:
				| 'Contains'
				| 'Does_not_contain'
				| 'Begins_with'
				| 'Ends_with'
				| 'Is_less_than'
				| 'Is_greater_than'
				| 'Is_on'
				| 'Is_before'
				| 'Is_after'
				| 'Is_not_equal_to'
				| 'Is_equal_to'
				| 'Is_not_NULL';
			/** What to compare with; dates as `YYYY-MM-DD HH:MM:SS` in Pacific time (UTC-8/-7). Leave it out for `Is_not_NULL`. */
			value?: string | number;
		}>;
		/** With several filters: `AND` (all match, the default) or `OR` (any matches). */
		match?: 'AND' | 'OR';
	};
	'entries.submit': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** One value per API field id from forms.listFields: `{ Field1: "Wufoo", Field106: 42 }`. */
		fields: Record<string, string | number | boolean>;
	};
	'forms.countComments': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
	};
	'forms.get': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** Adds `EntryCountToday`, the entries the form received today. */
		includeTodayCount?: boolean;
	};
	'forms.list': {
		/** Page number, 1 by default. */
		page?: number;
		/** Forms per page, 1000 by default and at most. */
		limit?: number;
		/** Adds `EntryCountToday`, the entries the form received today. */
		includeTodayCount?: boolean;
	};
	'forms.listComments': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** Only the comments on this entry. */
		entryId?: number;
		/** How many comments to skip (0 by default). */
		pageStart?: number;
		/** How many comments to return, 25 by default, at most 100. */
		pageSize?: number;
	};
	'forms.listFields': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** Pass `true` to add the system fields (IP address, last page, completion status, payment status and amount). Leave it out otherwise: Wufoo adds them for any value, even `false`. */
		system?: true;
	};
	'reports.countEntries': {
		/** The report's hash (which never changes) or its URL slug (such as `wufoo-api-example-report`, which changes when the report is renamed). */
		identifier: string;
	};
	'reports.get': {
		/** The report's hash (which never changes) or its URL slug (such as `wufoo-api-example-report`, which changes when the report is renamed). */
		identifier: string;
	};
	'reports.list': Record<string, never>;
	'reports.listEntries': {
		/** The report's hash (which never changes) or its URL slug (such as `wufoo-api-example-report`, which changes when the report is renamed). */
		identifier: string;
		/** Pass `true` to add the system fields (IP address, last page, completion status, payment status and amount). Leave it out otherwise: Wufoo adds them for any value, even `false`. */
		system?: true;
	};
	'reports.listFields': {
		/** The report's hash (which never changes) or its URL slug (such as `wufoo-api-example-report`, which changes when the report is renamed). */
		identifier: string;
		/** Pass `true` to add the system fields (IP address, last page, completion status, payment status and amount). Leave it out otherwise: Wufoo adds them for any value, even `false`. */
		system?: true;
	};
	'reports.listWidgets': {
		/** The report's hash (which never changes) or its URL slug (such as `wufoo-api-example-report`, which changes when the report is renamed). */
		identifier: string;
	};
	'users.list': Record<string, never>;
	'webhooks.add': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** Where Wufoo posts each new entry. */
		url: string;
		/** Also send the form and field structures (`FormStructure`, `FieldStructure`) with each entry. */
		metadata?: boolean;
	};
	'webhooks.delete': {
		/** The form's hash (such as `s1afea8b1vk0jf7`, which never changes) or its URL slug (such as `wufoo-api-example`, which changes when the form is renamed). */
		identifier: string;
		/** The `Hash` webhooks.add returned. */
		webhookHash: string;
	};
};

export type WufooOperationOutputs = {
	'entries.count': {
		/** A string such as `"8"`. */
		EntryCount?: (string | number) | null;
	};
	'entries.list': {
		Entries?: Array<WufooEntry> | null;
	};
	'entries.submit': WufooPostResponse;
	'forms.countComments': {
		Count?: (string | number) | null;
	};
	'forms.get': {
		Forms?: Array<WufooForm> | null;
	};
	'forms.list': {
		Forms?: Array<WufooForm> | null;
	};
	'forms.listComments': {
		Comments?: Array<WufooComment> | null;
	};
	'forms.listFields': {
		Fields?: Array<WufooField> | null;
	};
	'reports.countEntries': {
		/** A string such as `"9"`. */
		EntryCount?: (string | number) | null;
	};
	'reports.get': {
		Reports?: Array<WufooReport> | null;
	};
	'reports.list': {
		Reports?: Array<WufooReport> | null;
	};
	'reports.listEntries': {
		Entries?: Array<WufooEntry> | null;
	};
	'reports.listFields': {
		Fields?: Array<WufooField> | null;
	};
	'reports.listWidgets': {
		Widgets?: Array<WufooWidget> | null;
	};
	'users.list': {
		Users?: Array<WufooUser> | null;
	};
	'webhooks.add': {
		WebHookPutResult?: WufooWebHookResult | null;
	};
	'webhooks.delete': {
		WebHookDeleteResult?: WufooWebHookResult | null;
	};
};
