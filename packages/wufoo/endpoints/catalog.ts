// Generated with endpoints/operation-types.ts from Wufoo's API documentation page:
// one entry per operation in wufoo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { wufooSchemaEntry } from './openapi-schema';
import { createWufooOperation as op } from './operations';

export const wufooEndpointsNested = {
	entries: {
		count: op('entries.count'),
		list: op('entries.list'),
		submit: op('entries.submit'),
	},
	forms: {
		countComments: op('forms.countComments'),
		get: op('forms.get'),
		list: op('forms.list'),
		listComments: op('forms.listComments'),
		listFields: op('forms.listFields'),
	},
	reports: {
		countEntries: op('reports.countEntries'),
		get: op('reports.get'),
		list: op('reports.list'),
		listEntries: op('reports.listEntries'),
		listFields: op('reports.listFields'),
		listWidgets: op('reports.listWidgets'),
	},
	users: {
		list: op('users.list'),
	},
	webhooks: {
		add: op('webhooks.add'),
		delete: op('webhooks.delete'),
	},
} as const;

export const wufooEndpointSchemas = {
	'entries.count': wufooSchemaEntry('entries.count'),
	'entries.list': wufooSchemaEntry('entries.list'),
	'entries.submit': wufooSchemaEntry('entries.submit'),
	'forms.countComments': wufooSchemaEntry('forms.countComments'),
	'forms.get': wufooSchemaEntry('forms.get'),
	'forms.list': wufooSchemaEntry('forms.list'),
	'forms.listComments': wufooSchemaEntry('forms.listComments'),
	'forms.listFields': wufooSchemaEntry('forms.listFields'),
	'reports.countEntries': wufooSchemaEntry('reports.countEntries'),
	'reports.get': wufooSchemaEntry('reports.get'),
	'reports.list': wufooSchemaEntry('reports.list'),
	'reports.listEntries': wufooSchemaEntry('reports.listEntries'),
	'reports.listFields': wufooSchemaEntry('reports.listFields'),
	'reports.listWidgets': wufooSchemaEntry('reports.listWidgets'),
	'users.list': wufooSchemaEntry('users.list'),
	'webhooks.add': wufooSchemaEntry('webhooks.add'),
	'webhooks.delete': wufooSchemaEntry('webhooks.delete'),
} satisfies RequiredPluginEndpointSchemas<typeof wufooEndpointsNested>;

export const wufooEndpointMeta = {
	'entries.count': {
		riskLevel: 'read',
		description:
			'Counts a form\'s entries (`EntryCount`, a string such as `"8"`), or only those matching `filters` (the same filters as entries.list). Use it to plan entries.list pages. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test).',
	},
	'entries.list': {
		riskLevel: 'read',
		description:
			"Returns a form's entries, as the Entry Manager shows them: `EntryId`, `DateCreated`, `CreatedBy` (`public` for a form submission), `DateUpdated`, `UpdatedBy`, and one `Field##` string per form field (ids from forms.listFields). `system: true` adds the system fields (IP address, last page, complete or partial, payment status, total, currency, transaction id, processor). Live (2026-12-08), on a form without payments: `IP`, `LastPage`, `CompleteSubmission` and `Immutable`, which the docs don't list. `filters` are the Entry Manager's: each `{ field, operator, value }` (an API field id such as `Field2` or `EntryId`; `Contains`, `Begins_with`, `Is_greater_than`, `Is_on`, `Is_after`, `Is_not_NULL`...; dates as `YYYY-MM-DD HH:MM:SS` Pacific time), sent as `Filter1`, `Filter2`...; `match: 'OR'` keeps entries matching any filter instead of all. `sort` (an API field id) and `sortDirection` order them; `pageStart` (0 by default) and `pageSize` (25 by default, at most 100) page through them. Dates are in the timezone of the key's user. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test).",
	},
	'entries.submit': {
		riskLevel: 'destructive',
		description:
			'Submits a new entry to a form, as if someone filled it in: `fields` maps each API field id (`Field1`, `Field105`..., from forms.listFields) to its value. Wufoo checks the form\'s field validation, required fields and activity limits (entry limit, schedule, form turned off). A saved entry answers 201 `{ Success: 1, EntryId, EntryLink }` (plus `RedirectUrl` when the form redirects). A refused one answers 200 `{ Success: 0, ErrorText, FieldErrors }`; the plugin raises it as an error that names each field and its reason (live: `Field2: Please enter a numeric value.`). Wufoo allows "50 submissions per Wufoo User in a 5 minute sliding window"; past it the call answers 429 and is not retried (Wufoo: "Try again in a few minutes"). Needs approval: the form\'s notification and confirmation emails and its integrations (webhooks, Zapier...) run as for any submission, and each entry counts against the plan\'s monthly entries (Free 100; a paid plan pays $0.05 for each entry over its limit, and a free form is turned off at its limit).',
	},
	'forms.countComments': {
		riskLevel: 'read',
		description:
			"Counts the comments on a form's entries (`Count`). Live (2026-12-08): `Count` came back as the number 0, while the docs' example shows a string; both are accepted. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test).",
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			'Returns one form (in a one-item `Forms` list): name, description, confirmation message, URL slug and permanent `Hash`, notification email, public or not, start and end dates, entry limit and API links. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test). An unknown form answers 404 `Invalid identifier.`.',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'Lists the forms the key\'s user may open: name, description, URL slug and permanent `Hash`, public or not, language, start and end dates, entry limit, created and updated dates, and API links to the fields and entries. Pages of up to 1,000 (`limit`, `page`). `includeTodayCount` adds `EntryCountToday`. Live (2026-12-08): `EntryCountToday` is a number, not a string like the other counts, and forms also carry `"Array": null`.',
	},
	'forms.listComments': {
		riskLevel: 'read',
		description:
			"Returns the comments people left on a form's entries in the Entry Manager: comment id, entry id, text, who wrote it and when. `entryId` keeps one entry's comments; `pageStart` and `pageSize` (25 by default, at most 100) page through them. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test).",
	},
	'forms.listFields': {
		riskLevel: 'read',
		description:
			"Returns a form's fields: the API id each value uses (`Field1`, `Field105`...), title, type, instructions, required or not, page, default value, and the `Choices` of radio, select and checkbox fields. Checkbox, name, address and likert fields have `SubFields`, one API id per part; their values in entries and entries.submit use those ids. The default fields (`EntryId`, `DateCreated`, `CreatedBy`, `LastUpdated`, `UpdatedBy`) come first. `system: true` adds the system fields (IP address, last page, complete or partial, payment status, total, currency, transaction id, processor). Live (2026-12-08), on a form without payments: `IP`, `LastPage`, `CompleteSubmission` and `Immutable`, which the docs don't list. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test).",
	},
	'reports.countEntries': {
		riskLevel: 'read',
		description:
			'Counts the entries a report shows (`EntryCount`, a string such as `"9"`). Name the report by its hash or URL slug.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			"Returns one report (in a one-item `Reports` list): name, description, URL slug and permanent `Hash`, public or not, and API links. Name it by its hash or its URL slug (such as `wufoo-api-example-report`). Live (2026-12-08): a report's hash can equal its form's hash, so a hash alone doesn't say which kind it is.",
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Lists the reports the key\'s user may open: name, description, URL slug and permanent `Hash`, public or not, created and updated dates, and API links to their fields, entries and widgets. Live (2026-12-08): `IsPublic` came back as the string `"0"` here and as the number 0 from reports.get; both are accepted.',
	},
	'reports.listEntries': {
		riskLevel: 'read',
		description:
			"Returns the entries a report shows, with the report's own filters applied: `EntryId`, dates, who created and updated each, and one `Field##` value per field. `system: true` adds the system fields (IP address, last page, complete or partial, payment status, total, currency, transaction id, processor). Live (2026-12-08), on a form without payments: `IP`, `LastPage`, `CompleteSubmission` and `Immutable`, which the docs don't list. Name the report by its hash or URL slug.",
	},
	'reports.listFields': {
		riskLevel: 'read',
		description:
			"Returns the fields of the report's form, with their API ids, titles, types and choices, as forms.listFields does. `system: true` adds the system fields (IP address, last page, complete or partial, payment status, total, currency, transaction id, processor). Live (2026-12-08), on a form without payments: `IP`, `LastPage`, `CompleteSubmission` and `Immutable`, which the docs don't list. Name the report by its hash or URL slug.",
	},
	'reports.listWidgets': {
		riskLevel: 'read',
		description:
			"Returns a report's widgets: name, size, `Hash` (the id its embed code uses) and type (`fieldChart`, `bigNumber`, `bar`, `line` or `pie`) with a readable `TypeDesc`. Name the report by its hash or URL slug.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			"Lists the account's users: user name, email, time zone, company, whether each is the account creator or an admin and may create forms, reports and themes, profile image links, and API links to the forms and reports they may open. Wufoo also returns each user's API key (`ApiKey`); the plugin removes it from the answer.",
	},
	'webhooks.add': {
		riskLevel: 'destructive',
		description:
			"Adds a webhook to a form: Wufoo then POSTs every new entry to `url` (form-encoded `Field##` values, `EntryId`, `DateCreated`, `CreatedBy`, `IP` and `HandshakeKey`; with `metadata: true` also the form and field structures as JSON text). Wufoo keeps one webhook per URL: calling it again with the same `url` updates that webhook (with the handshake key stored now) instead of adding another. Answers `{ WebHookPutResult: { Hash } }`; keep the `Hash` for webhooks.delete, since no route lists a form's webhooks. A form takes at most 10 integrations (403 past that). Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test). Needs approval: every new entry of the form, with everything people type in it, goes to `url`. The webhook's `handshakeKey` is never an input: the plugin sends the first handshake key stored for the account (its webhook secret, `webhook_signature`; the `webhookSecret` option for the default tenant), so the secret never passes through the agent and the plugin can tell Wufoo's deliveries from anyone else's. With no key stored, the call is refused before anything is sent: store one first. Point it only at this tenant's own Corsair webhook URL: Wufoo gives the destination that handshake key, and whoever holds it can post deliveries this tenant accepts. Webhooks need a paid plan: Wufoo's help center says \"PAID FEATURE: Integrations are only available on paid plans\", and on a free account (2026-12-08) this route answered 402 Payment Required.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Removes a webhook from a form by the `Hash` webhooks.add returned, and answers `{ WebHookDeleteResult: { Hash } }`. Without the hash, call webhooks.add again with the same `url` to get it. Live (2026-12-08): a hash the form doesn\'t have answers 404 `Invalid WebHook hash.`, on a free plan too. Name the form by its hash (`Hash`, which never changes) or its URL slug (`Url`); the slug comes from the title the form was first saved with (live: `corsairplugintest` for a form titled corsair-plugin-test). Needs approval: deliveries to that URL stop. Webhooks need a paid plan (Wufoo: "PAID FEATURE: Integrations are only available on paid plans").',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof wufooEndpointsNested>;
