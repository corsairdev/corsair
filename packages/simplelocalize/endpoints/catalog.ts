// Generated with endpoints/operation-types.ts from SimpleLocalize's OpenAPI spec:
// one entry per operation in simplelocalize-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { simplelocalizeSchemaEntry } from './openapi-schema';
import { createSimpleLocalizeOperation as op } from './operations';

export const simplelocalizeEndpointsNested = {
	activity: {
		list: op('activity.list'),
		listChanges: op('activity.listChanges'),
	},
	autoTranslation: {
		startJobs: op('autoTranslation.startJobs'),
		translateText: op('autoTranslation.translateText'),
		translateTextWithProvider: op('autoTranslation.translateTextWithProvider'),
	},
	comments: {
		create: op('comments.create'),
		list: op('comments.list'),
	},
	contributors: {
		invite: op('contributors.invite'),
		list: op('contributors.list'),
		remove: op('contributors.remove'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	environments: {
		create: op('environments.create'),
		getStatus: op('environments.getStatus'),
		list: op('environments.list'),
		publish: op('environments.publish'),
	},
	files: {
		export: op('files.export'),
		import: op('files.import'),
		listFormats: op('files.listFormats'),
	},
	glossary: {
		delete: op('glossary.delete'),
		list: op('glossary.list'),
		upsert: op('glossary.upsert'),
	},
	hosting: {
		updateCustomStorage: op('hosting.updateCustomStorage'),
	},
	jobs: {
		get: op('jobs.get'),
		list: op('jobs.list'),
	},
	languages: {
		create: op('languages.create'),
		delete: op('languages.delete'),
		get: op('languages.get'),
		list: op('languages.list'),
		update: op('languages.update'),
	},
	project: {
		get: op('project.get'),
		getAccess: op('project.getAccess'),
		getSettings: op('project.getSettings'),
		getSetup: op('project.getSetup'),
		updateSettings: op('project.updateSettings'),
	},
	projects: {
		create: op('projects.create'),
		list: op('projects.list'),
	},
	qa: {
		countIssues: op('qa.countIssues'),
		listTranslationsWithIssues: op('qa.listTranslationsWithIssues'),
		runChecks: op('qa.runChecks'),
	},
	reports: {
		getMembersActivity: op('reports.getMembersActivity'),
	},
	screenshots: {
		create: op('screenshots.create'),
	},
	suggestions: {
		create: op('suggestions.create'),
		list: op('suggestions.list'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	translationKeys: {
		create: op('translationKeys.create'),
		createMany: op('translationKeys.createMany'),
		delete: op('translationKeys.delete'),
		deleteById: op('translationKeys.deleteById'),
		deleteMany: op('translationKeys.deleteMany'),
		get: op('translationKeys.get'),
		list: op('translationKeys.list'),
		listAll: op('translationKeys.listAll'),
		update: op('translationKeys.update'),
		updateById: op('translationKeys.updateById'),
		updateDescription: op('translationKeys.updateDescription'),
		uploadScreenshot: op('translationKeys.uploadScreenshot'),
		uploadScreenshotFile: op('translationKeys.uploadScreenshotFile'),
	},
	translations: {
		list: op('translations.list'),
		update: op('translations.update'),
		updateMany: op('translations.updateMany'),
	},
} as const;

export const simplelocalizeEndpointSchemas = {
	'activity.list': simplelocalizeSchemaEntry('activity.list'),
	'activity.listChanges': simplelocalizeSchemaEntry('activity.listChanges'),
	'autoTranslation.startJobs': simplelocalizeSchemaEntry(
		'autoTranslation.startJobs',
	),
	'autoTranslation.translateText': simplelocalizeSchemaEntry(
		'autoTranslation.translateText',
	),
	'autoTranslation.translateTextWithProvider': simplelocalizeSchemaEntry(
		'autoTranslation.translateTextWithProvider',
	),
	'comments.create': simplelocalizeSchemaEntry('comments.create'),
	'comments.list': simplelocalizeSchemaEntry('comments.list'),
	'contributors.invite': simplelocalizeSchemaEntry('contributors.invite'),
	'contributors.list': simplelocalizeSchemaEntry('contributors.list'),
	'contributors.remove': simplelocalizeSchemaEntry('contributors.remove'),
	'customers.create': simplelocalizeSchemaEntry('customers.create'),
	'customers.delete': simplelocalizeSchemaEntry('customers.delete'),
	'customers.get': simplelocalizeSchemaEntry('customers.get'),
	'customers.list': simplelocalizeSchemaEntry('customers.list'),
	'customers.update': simplelocalizeSchemaEntry('customers.update'),
	'environments.create': simplelocalizeSchemaEntry('environments.create'),
	'environments.getStatus': simplelocalizeSchemaEntry('environments.getStatus'),
	'environments.list': simplelocalizeSchemaEntry('environments.list'),
	'environments.publish': simplelocalizeSchemaEntry('environments.publish'),
	'files.export': simplelocalizeSchemaEntry('files.export'),
	'files.import': simplelocalizeSchemaEntry('files.import'),
	'files.listFormats': simplelocalizeSchemaEntry('files.listFormats'),
	'glossary.delete': simplelocalizeSchemaEntry('glossary.delete'),
	'glossary.list': simplelocalizeSchemaEntry('glossary.list'),
	'glossary.upsert': simplelocalizeSchemaEntry('glossary.upsert'),
	'hosting.updateCustomStorage': simplelocalizeSchemaEntry(
		'hosting.updateCustomStorage',
	),
	'jobs.get': simplelocalizeSchemaEntry('jobs.get'),
	'jobs.list': simplelocalizeSchemaEntry('jobs.list'),
	'languages.create': simplelocalizeSchemaEntry('languages.create'),
	'languages.delete': simplelocalizeSchemaEntry('languages.delete'),
	'languages.get': simplelocalizeSchemaEntry('languages.get'),
	'languages.list': simplelocalizeSchemaEntry('languages.list'),
	'languages.update': simplelocalizeSchemaEntry('languages.update'),
	'project.get': simplelocalizeSchemaEntry('project.get'),
	'project.getAccess': simplelocalizeSchemaEntry('project.getAccess'),
	'project.getSettings': simplelocalizeSchemaEntry('project.getSettings'),
	'project.getSetup': simplelocalizeSchemaEntry('project.getSetup'),
	'project.updateSettings': simplelocalizeSchemaEntry('project.updateSettings'),
	'projects.create': simplelocalizeSchemaEntry('projects.create'),
	'projects.list': simplelocalizeSchemaEntry('projects.list'),
	'qa.countIssues': simplelocalizeSchemaEntry('qa.countIssues'),
	'qa.listTranslationsWithIssues': simplelocalizeSchemaEntry(
		'qa.listTranslationsWithIssues',
	),
	'qa.runChecks': simplelocalizeSchemaEntry('qa.runChecks'),
	'reports.getMembersActivity': simplelocalizeSchemaEntry(
		'reports.getMembersActivity',
	),
	'screenshots.create': simplelocalizeSchemaEntry('screenshots.create'),
	'suggestions.create': simplelocalizeSchemaEntry('suggestions.create'),
	'suggestions.list': simplelocalizeSchemaEntry('suggestions.list'),
	'tags.create': simplelocalizeSchemaEntry('tags.create'),
	'tags.delete': simplelocalizeSchemaEntry('tags.delete'),
	'tags.list': simplelocalizeSchemaEntry('tags.list'),
	'tags.update': simplelocalizeSchemaEntry('tags.update'),
	'translationKeys.create': simplelocalizeSchemaEntry('translationKeys.create'),
	'translationKeys.createMany': simplelocalizeSchemaEntry(
		'translationKeys.createMany',
	),
	'translationKeys.delete': simplelocalizeSchemaEntry('translationKeys.delete'),
	'translationKeys.deleteById': simplelocalizeSchemaEntry(
		'translationKeys.deleteById',
	),
	'translationKeys.deleteMany': simplelocalizeSchemaEntry(
		'translationKeys.deleteMany',
	),
	'translationKeys.get': simplelocalizeSchemaEntry('translationKeys.get'),
	'translationKeys.list': simplelocalizeSchemaEntry('translationKeys.list'),
	'translationKeys.listAll': simplelocalizeSchemaEntry(
		'translationKeys.listAll',
	),
	'translationKeys.update': simplelocalizeSchemaEntry('translationKeys.update'),
	'translationKeys.updateById': simplelocalizeSchemaEntry(
		'translationKeys.updateById',
	),
	'translationKeys.updateDescription': simplelocalizeSchemaEntry(
		'translationKeys.updateDescription',
	),
	'translationKeys.uploadScreenshot': simplelocalizeSchemaEntry(
		'translationKeys.uploadScreenshot',
	),
	'translationKeys.uploadScreenshotFile': simplelocalizeSchemaEntry(
		'translationKeys.uploadScreenshotFile',
	),
	'translations.list': simplelocalizeSchemaEntry('translations.list'),
	'translations.update': simplelocalizeSchemaEntry('translations.update'),
	'translations.updateMany': simplelocalizeSchemaEntry(
		'translations.updateMany',
	),
} satisfies RequiredPluginEndpointSchemas<typeof simplelocalizeEndpointsNested>;

export const simplelocalizeEndpointMeta = {
	'activity.list': {
		riskLevel: 'read',
		description:
			"Lists the project's latest activity (imports, exports, edits, auto-translations, publications, up to the 500 newest), with who, when and how many keys. Page size defaults to 10, at most 50.",
	},
	'activity.listChanges': {
		riskLevel: 'read',
		description:
			"Lists the changes of one activity entry: each key's old and new key or text, language and action.",
	},
	'autoTranslation.startJobs': {
		riskLevel: 'destructive',
		description:
			"Starts auto-translation jobs for the given languages (all target languages when omitted), with each language's configured provider, and returns the jobs (jobs.get follows them). Uses the project's auto-translation quota. options: FORCE_REPLACE overwrites existing translations, REPLACE_OUTDATED only outdated ones, AUTO_PUBLISH publishes when done, EXCLUDE_VARIABLES and USE_TRANSLATION_KEYS change what is sent.",
	},
	'autoTranslation.translateText': {
		riskLevel: 'destructive',
		description:
			"Translates a text into one project language with that language's configured provider, without storing it; sourceLanguage and context are optional. Counts against the auto-translation quota, except a text translated in the last 7 days (cached).",
	},
	'autoTranslation.translateTextWithProvider': {
		riskLevel: 'destructive',
		description:
			"Translates a text with a provider you name (GOOGLE_TRANSLATE, DEEPL, OPEN_AI, OPEN_ROUTER, CUSTOM_AI, ANTHROPIC or GEMINI) into targetLanguage, without storing it. targetProjectLanguage and sourceProjectLanguage apply the project languages' settings; deeplFormality and description tune the result. Uses the auto-translation quota or the provider key in the project settings.",
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			"Adds a comment to one translation (key, namespace, language), posted as the personal token's user, who needs write access to the language. Project members can see it in the editor. Needs a personal token (personal_access_token or the personalAccessToken option).",
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Lists the comments on one translation (key, namespace and language): author, content and time. Paged with page (from 0) and size. Needs a personal token (personal_access_token or the personalAccessToken option).',
	},
	'contributors.invite': {
		riskLevel: 'destructive',
		description:
			'Invites a person to a project by email, as TRANSLATOR, DEVELOPER or ADMIN; SimpleLocalize emails them an invitation link. Translators can be limited to languages, tags and customers: each assignedLanguages, assignedTags and assignedCustomers entry takes access ALLOW or DENY, as do defaultLanguageAccess, defaultTagAccess and defaultCustomerAccess, and permissions are ALLOW or DENY each. Needs a paid plan; limited to 1 request per second. Needs a personal token (personal_access_token or the personalAccessToken option).',
	},
	'contributors.list': {
		riskLevel: 'read',
		description:
			"Lists a project's contributors: name, email, status (ACCEPTED or INVITED), role (TRANSLATOR, ADMIN or OWNER) and, for translators, their permissions and the languages, tags and customers they can access. Needs a paid plan. Needs a personal token (personal_access_token or the personalAccessToken option).",
	},
	'contributors.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a contributor (by email) from a project; they lose access at once. Needs a paid plan. Needs a personal token (personal_access_token or the personalAccessToken option).',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Creates a customer, for translations that differ per customer: key, optional display name and description. Returns the customer. Customers need the Business plan; the Community plan answers 402 Upgrade your plan.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a customer with its customer-specific translations.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Returns one customer by key: display name and description.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			"Lists the project's customers (per-customer translation variants): key, display name and description.",
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			"Updates a customer's key, display name or description. Returns the customer.",
	},
	'environments.create': {
		riskLevel: 'write',
		description:
			'Creates a custom Translation Hosting environment: a unique key (not _latest or _production), a name and a color. Returns nothing. Custom environments need a paid plan; the Community plan answers 402 Upgrade your plan.',
	},
	'environments.getStatus': {
		riskLevel: 'read',
		description:
			"Returns one Translation Hosting environment (_latest, _production or a custom key): number of keys and languages, last publication and its hosted file URLs. Answers 404 until the environment's first publication.",
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			"Lists the project's Translation Hosting environments (_latest, _production and custom ones) with their key, name, color, number of keys, last publication and hosted file URLs.",
	},
	'environments.publish': {
		riskLevel: 'destructive',
		description:
			"Publishes translations to a Translation Hosting environment; apps loading from it get them at once. _latest takes the editor's translations (labels, and translationKeys to publish only up to 100 key and namespace pairs); _production takes _latest's; a custom key takes what its project settings say. Limited to 10 requests a minute per project.",
	},
	'files.export': {
		riskLevel: 'read',
		description:
			'Exports translations in downloadFormat and returns download links (one file, or one per language or namespace with downloadOptions SPLIT_BY_LANGUAGES or SPLIT_BY_NAMESPACES), filtered by languageKeys, tags, namespace or customerId. Other options include INCLUDE_DESCRIPTIONS, ONLY_NOT_TRANSLATED and ONLY_TRANSLATED. Limited to 60 requests a minute per project.',
	},
	'files.import': {
		riskLevel: 'destructive',
		description:
			"Imports a translation file (multipart field file) in uploadFormat (e.g. single-language-json, multi-language-json, yaml, android-strings, localizable-xcstrings, java-properties). languageKey names the language for single-language formats; namespace, tags and customerId apply to what's imported. importOptions: REPLACE_TRANSLATION_IF_FOUND overwrites existing translations, PUBLISH_AFTER_IMPORT publishes to Translation Hosting at once. Returns counts of keys and translations found and changed. Limited to 60 requests a minute per project.",
	},
	'files.listFormats': {
		riskLevel: 'read',
		description:
			'Lists the file formats SimpleLocalize imports and exports (the uploadFormat and downloadFormat values), with their options. SimpleLocalize answers it without a token, but the plugin still needs a connected account: it sends the project API key like every other call.',
	},
	'glossary.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a glossary entry, found by its source term (sourceText), with all its translations.',
	},
	'glossary.list': {
		riskLevel: 'read',
		description:
			"Lists the project's glossary entries, sorted by source term: each term with its source language, case sensitivity and translations (with accepted alternative forms) per target language.",
	},
	'glossary.upsert': {
		riskLevel: 'write',
		description:
			'Adds a glossary entry (sourceText in sourceLanguage, with translations per targets[].targetLanguage); an entry with the same sourceText is updated instead. caseSensitive makes QA checks match exact capitalization; targets[].forms lists accepted plural or case forms. Each target takes targetLanguage and targetText. Languages must exist in the project.',
	},
	'hosting.updateCustomStorage': {
		riskLevel: 'destructive',
		description:
			"Sets where Translation Hosting publishes files: SimpleLocalize's CDN (provider NONE), or the project's own Amazon S3 (accessKey, secretKey, region, bucket), Azure Blob Storage (accountName, accountKey, containerName) or Google Cloud Storage (credentialsJson, bucket) with an optional pathPrefix. SimpleLocalize checks the connection first and keeps the old settings if it fails.",
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Returns one job by its jobId (from jobs.list, qa.runChecks or autoTranslation.startJobs): type, status, progress and timing.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			"Lists the project's jobs (auto-translation, QA checks and others) with their type, status and progress, optionally by status.",
	},
	'languages.create': {
		riskLevel: 'write',
		description:
			'Adds a language to the project: key (e.g. de, pt-BR, en_US; the key your translation files use) and an optional display name. Returns the language.',
	},
	'languages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a language from the project with all its translations.',
	},
	'languages.get': {
		riskLevel: 'read',
		description:
			'Returns one project language by key: its name and whether it is the default.',
	},
	'languages.list': {
		riskLevel: 'read',
		description:
			"Lists the project's languages with their key, name and whether each is the default.",
	},
	'languages.update': {
		riskLevel: 'write',
		description:
			"Renames a project language's key or name, or makes it the default language (isDefault). Returns the language.",
	},
	'project.get': {
		riskLevel: 'read',
		description:
			"Returns the API key's project: name, project token, languages, namespaces, key and translation counts per language, plan and usage.",
	},
	'project.getAccess': {
		riskLevel: 'read',
		description:
			"Returns the personal token user's role in a project, the permissions it allows and the languages they can access. projectToken names the project (sent as X-Project-Token). Needs a personal token (personal_access_token or the personalAccessToken option).",
	},
	'project.getSettings': {
		riskLevel: 'read',
		description:
			'Returns the project settings by section: name, AI, auto-translation (with the AI context), Translation Hosting, QA checks, community suggestions and tasks. Translation provider API keys come back masked as **** (empty when not set).',
	},
	'project.getSetup': {
		riskLevel: 'read',
		description:
			"Returns the project's setup steps with their status, and what an app needs to load its translations: the project token, languages, namespaces and Translation Hosting URLs.",
	},
	'project.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Updates the sections and fields present in the body (same shape as project.getSettings) and returns the settings; everything else stays. A masked key (****) keeps the stored provider key and an empty string removes it. Changing translationHosting marks every hosted file as changed, so the next publication republishes them all. Needs the project API key, or the personal token of the owner or an administrator.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			"Creates a project owned by the personal token's user and returns it with its new project token and API key (a secret). Needs a personal token (personal_access_token or the personalAccessToken option).",
	},
	'projects.list': {
		riskLevel: 'destructive',
		description:
			"Lists the projects of the personal token's user, each with its name, project token, API key, languages, key and translation counts, plan and role. The answer holds every project's API key, a secret. Needs a personal token (personal_access_token or the personalAccessToken option).",
	},
	'qa.countIssues': {
		riskLevel: 'read',
		description:
			"Counts the project's open QA issues by language, check type and severity.",
	},
	'qa.listTranslationsWithIssues': {
		riskLevel: 'read',
		description:
			'Lists translations with open QA issues, most severe first: key, namespace, language, text, check type, severity and how often the issue was found. Filter by language, check type or severity. Customer-specific translations are left out. Paged with page (from 0) and size.',
	},
	'qa.runChecks': {
		riskLevel: 'write',
		description:
			'Starts a job that runs QA checks over the whole project (placeholders, glossary terms, length, spelling and more); follow it with jobs.get (its jobId).',
	},
	'reports.getMembersActivity': {
		riskLevel: 'read',
		description:
			"Returns each project member's activity between startDate and endDate (default: the current month): translation changes, reviews, words translated and reviewed by hand in the Translation Editor (counted in the source language) and hours in the editor. Lists members' names and emails. projectToken names the project (sent as X-Project-Token). Needs a personal token (personal_access_token or the personalAccessToken option).",
	},
	'screenshots.create': {
		riskLevel: 'write',
		description:
			'Uploads one screenshot (base64 PNG or JPEG, with a name) and attaches it to several translation keys at once (translationKeys: key and namespace pairs). ocr can list texts found on the image.',
	},
	'suggestions.create': {
		riskLevel: 'write',
		description:
			'Suggests a translation for one key and language. With a personal token it is attributed to that user; without one it is anonymous, which works only when the project allows anonymous suggestions for the language.',
	},
	'suggestions.list': {
		riskLevel: 'read',
		description:
			'Lists the community suggestions for one translation (key, namespace and language): suggested text, author (when not anonymous), votes and time. Paged with page (from 0) and size. A personal token is optional.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Creates a tag: name (2 to 16 letters, digits, spaces, _, - or .) and color (6 hex digits without #, e.g. FF5733). Fails if the tag exists.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a tag and removes it from every translation key.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: "Lists the project's tags with their name and color.",
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			"Renames a tag: name is required and must differ from the current name (SimpleLocalize refuses the same name), and color (6 hex digits without #) can change with it. Keys keep the tag under its new name. Fails if the tag doesn't exist.",
	},
	'translationKeys.create': {
		riskLevel: 'write',
		description:
			'Creates a translation key in the project; fails if the key already exists in that namespace. namespace (default namespace when omitted), description (editable in the editor) and codeDescription (read-only there) are optional, up to 500 characters each; charactersLimit caps translation length.',
	},
	'translationKeys.createMany': {
		riskLevel: 'write',
		description:
			"Creates up to 100 translation keys in one call, each as in translationKeys.create. Keys that already exist don't fail the call: the answer lists the failures.",
	},
	'translationKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a translation key, found by key and namespace, with its translations in every language.',
	},
	'translationKeys.deleteById': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a translation key by ID, with its translations in every language. Fails if the key doesn't exist.",
	},
	'translationKeys.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes up to 100 translation keys (key and namespace each) with their translations. Missing keys don't fail the call: the answer lists the failures.",
	},
	'translationKeys.get': {
		riskLevel: 'read',
		description:
			'Returns one translation key by key and namespace (empty namespace when omitted) with its metadata: description, code description, character limit, tags, lock, screenshots and last seen date.',
	},
	'translationKeys.list': {
		riskLevel: 'read',
		description:
			"Lists the project's translation keys with their metadata (description, code description, character limit, tags, lock, screenshots, last seen), filtered by exact key or namespace (case-sensitive). Page size defaults to 100, at most 2,500. Paged with page (from 0) and size.",
	},
	'translationKeys.listAll': {
		riskLevel: 'read',
		description:
			'Lists every translation key of the project with only its ID, key and namespace, without paging. id narrows it to one key.',
	},
	'translationKeys.update': {
		riskLevel: 'write',
		description:
			"Updates a translation key found by its current key and namespace: bodyKey and bodyNamespace rename or move it; description and code description (500 characters each), character limit (-1 clears it), tags, attributes, code references, deprecated, or lock: true to stop changes to it. Fails if the key doesn't exist or the new key and namespace are taken.",
	},
	'translationKeys.updateById': {
		riskLevel: 'write',
		description:
			'Updates a translation key by its ID (translationKeys.listAll): key, namespace, description, code description or character limit (-1 clears it). Null and empty fields are left as they are. Fails if the new key and namespace are taken.',
	},
	'translationKeys.updateDescription': {
		riskLevel: 'write',
		description:
			"Sets the editor description of a translation key found by key and namespace; description '' clears it (null is not accepted). Up to 500 characters.",
	},
	'translationKeys.uploadScreenshot': {
		riskLevel: 'write',
		description:
			"Attaches a screenshot (base64 PNG or JPEG, up to 2 MB) to a translation key found by key and namespace, replacing any screenshot it had. Fails if the key doesn't exist.",
	},
	'translationKeys.uploadScreenshotFile': {
		riskLevel: 'write',
		description:
			"Attaches a screenshot file (multipart, PNG or JPEG, up to 4 MB) to a translation key found by key and namespace, replacing any screenshot it had. Fails if the key doesn't exist.",
	},
	'translations.list': {
		riskLevel: 'read',
		description:
			"Lists translations (key, namespace, language, text, review status, last change), filtered by key, namespace, language, text status, review status or customer, or searched by text or text-and-key (3 characters at least; a search returns at most 10). version REVIEWED returns each translation's last reviewed text. Customer filters need the Business plan. Paged with page (from 0) and size. Page size defaults to 100, at most 2,500.",
	},
	'translations.update': {
		riskLevel: 'write',
		description:
			"Sets one translation's text and review status (REVIEWED or NOT_REVIEWED), found by key, namespace and language (and customerId for a customer translation). text is required: to change only the review status, send the current text. Without reviewStatus the translation becomes NOT_REVIEWED. Fails if the key, language or customer doesn't exist.",
	},
	'translations.updateMany': {
		riskLevel: 'write',
		description:
			"Updates up to 100 translations in one call, each as in translations.update (text is required; an omitted reviewStatus resets it to NOT_REVIEWED). Failed items don't fail the call: the answer lists them with their error.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof simplelocalizeEndpointsNested
>;
