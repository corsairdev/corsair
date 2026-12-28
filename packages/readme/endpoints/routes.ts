export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Query lists the vendor reads as one text with commas. */
	csv?: readonly string[];
	/** The body goes out as a form instead of JSON. */
	form?: true;
	/** An input object whose entries become query fields of their own. */
	spread?: string;
	/** Query fields the vendor wants in double quotes. */
	quoted?: readonly string[];
	/** Query fields sent as one JSON text. */
	json?: readonly string[];
	/** Milliseconds to wait for the answer. One minute unless set. */
	timeout?: number;
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** Credentials in the reply, left out by path. * stands for every item or key. */
	hide?: readonly string[];
	/** Webhook addresses in the reply. People put keys in them, so only the host shows. */
	maskUrls?: readonly string[];
	/** An empty object is a real answer here, such as nothing found. */
	mayBeEmpty?: true;
	/** A finished change answers with at least one of these fields, by path. */
	tells?: readonly string[];
	/** What a finished change answers: a field by its path, and its value, or several with | between them. One is enough. */
	says?: Readonly<Record<string, string>>;
	/** What a refusal looks like in a reply that seems fine, by path and value, and what it means. */
	fails?: Readonly<{ when: Readonly<Record<string, string>>; say: string }>;
	/** The list a finished delete answers with, empty or not, by path. */
	emptied?: string;
	/** JSON:API: the type of the record, the path field with its ID, and the input
	 * fields that name other records, each with its relationship and type. */
	jsonapi?: {
		type: string;
		id?: string;
		rel?: Readonly<Record<string, readonly [name: string, type: string]>>;
	};
	/** Fields of the body that hold a file. The body goes out as a multipart form. */
	files?: readonly string[];
	/** The body goes out as application/x-www-form-urlencoded. Lists are joined by commas. */
	urlencoded?: true;
	/** The reply is a file. */
	binary?: true;
	/** The name of that file when the vendor gives none. */
	filename?: string;
};

export const routes = {
	'pages.get': {
		method: 'GET',
		path: '/v2/branches/{branch}/pages/{section}/{slug}',
		query: ['expand_reusable_content', 'reduce'],
		riskLevel: 'read',
		description:
			'Read a page with its Markdown text and settings. On a reference page the part of the API definition for its endpoint is in api.schema.',
	},
	'pages.create': {
		method: 'POST',
		path: '/v2/branches/{branch}/pages/{section}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a page. It is public unless privacy.view is anyone_with_link. On stable or another public version, readers see it at once. On another branch it waits for a merge in ReadMe.',
		headers: { Prefer: 'prefer' },
		tells: ['data.uri'],
	},
	'pages.update': {
		method: 'PATCH',
		path: '/v2/branches/{branch}/pages/{section}/{slug}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a page. Fields you leave out stay. A new slug changes its address. A new privacy.view can publish or hide all pages below it as well: should_cascade_visibility decides, and with true pages_below has to be their number. A wrong number changes nothing and tells you the right one. On stable or another public version, readers see it at once.',
		headers: { Prefer: 'prefer' },
		tells: ['data.uri'],
	},
	'pages.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}/pages/{section}/{slug}',
		query: ['cleanup_definition'],
		riskLevel: 'destructive',
		description:
			'Delete a page from a branch. On stable or another public version, readers see it at once. It cannot be undone.',
		empty: true,
	},
	'pages.listCustomBlocks': {
		method: 'GET',
		path: '/v2/branches/{branch}/pages/{section}/{slug}/custom_blocks',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the custom blocks a page uses. Go on with page while paging.next is set.',
	},
	'categories.list': {
		method: 'GET',
		path: '/v2/branches/{branch}/categories/{section}',
		query: [],
		riskLevel: 'read',
		description:
			'List the categories of a section in the order of the sidebar.',
	},
	'categories.get': {
		method: 'GET',
		path: '/v2/branches/{branch}/categories/{section}/{title}',
		query: [],
		riskLevel: 'read',
		description: 'Read one category by its title.',
	},
	'categories.listPages': {
		method: 'GET',
		path: '/v2/branches/{branch}/categories/{section}/{title}/pages',
		query: [],
		riskLevel: 'read',
		description:
			'List the pages of a category, also the ones below other pages. To see all pages, go through categories.list first.',
	},
	'categories.create': {
		method: 'POST',
		path: '/v2/branches/{branch}/categories',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a category in the sidebar. On stable or another public version, readers see it at once.',
		tells: ['data.uri'],
	},
	'categories.update': {
		method: 'PATCH',
		path: '/v2/branches/{branch}/categories/{section}/{title}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a category or move it in the sidebar. On stable or another public version, readers see it at once.',
		tells: ['data.uri'],
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}/categories/{section}/{title}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a category. ReadMe does not say what happens to the pages in it, so move them first. It cannot be undone.',
		empty: true,
	},
	'branches.list': {
		method: 'GET',
		path: '/v2/branches',
		query: ['sort_by', 'prefix', 'page', 'per_page', 'search', 'changes'],
		riskLevel: 'read',
		description:
			'List the versions of the docs. With prefix, such as v2.0, list the branches of that version: then page, per_page, search and changes work too.',
	},
	'branches.get': {
		method: 'GET',
		path: '/v2/branches/{branch}',
		query: [],
		riskLevel: 'read',
		description: 'Read one version or branch.',
	},
	'branches.create': {
		method: 'POST',
		path: '/v2/branches',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a branch to work on, or a new version of the docs. Readers do not see a branch before somebody merges it in ReadMe, but everybody with its link can open it. A new version is hidden unless privacy.view says otherwise: public shows it to readers, and default makes it the one readers land on.',
		tells: ['data.uri', 'data.name'],
	},
	'branches.update': {
		method: 'PATCH',
		path: '/v2/branches/{branch}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Rename a branch, or change a version. privacy.view decides whether readers see a version, and default moves everybody to it.',
		tells: ['data.uri', 'data.name'],
	},
	'branches.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}',
		query: ['require_no_changes'],
		riskLevel: 'destructive',
		description:
			'Delete a branch with what was written on it. require_no_changes true deletes it only when nothing in it is unmerged, false deletes unmerged work too. It cannot be undone.',
		empty: true,
	},
	'branches.deleteVersion': {
		method: 'DELETE',
		path: '/v2/branches/{branch}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a whole version of the docs with all its pages, for all readers. branches.list shows the versions, and the one with privacy.view default is what everybody lands on. It cannot be undone.',
		empty: true,
	},
	'apiDefinitions.list': {
		method: 'GET',
		path: '/v2/branches/{branch}/apis',
		query: [],
		riskLevel: 'read',
		description:
			'List the API definitions (OpenAPI, Swagger, Postman) behind the API reference. upload.status tells whether the last upload worked.',
	},
	'apiDefinitions.get': {
		method: 'GET',
		path: '/v2/branches/{branch}/apis/{filename}',
		query: [],
		riskLevel: 'read',
		description: 'Read one API definition with its whole content.',
	},
	'apiDefinitions.create': {
		method: 'POST',
		path: '/v2/branches/{branch}/apis',
		query: [],
		riskLevel: 'destructive',
		description:
			'Upload an API definition. ReadMe makes the reference pages from it, one for each endpoint. On stable or another public version, readers see it at once. It works in the background: apiDefinitions.get shows upload.status, which is that of the last upload to this file, whoever made it.',
		says: { 'data.upload.status': 'pending|done|pending_update' },
		files: ['schema'],
	},
	'apiDefinitions.update': {
		method: 'PUT',
		path: '/v2/branches/{branch}/apis/{filename}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace an API definition. The reference pages change with it. A page is deleted, with its address and what was written on it, when its endpoint is gone from the file, or when an endpoint without operationId has another path or method. On stable or another public version, readers see it at once. It works in the background: apiDefinitions.get shows upload.status, which is that of the last upload to this file, whoever made it.',
		says: { 'data.upload.status': 'pending|done|pending_update' },
		files: ['schema'],
	},
	'apiDefinitions.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}/apis/{filename}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an API definition from the reference. On stable or another public version, readers see it at once. It cannot be undone.',
		empty: true,
	},
	'apiDefinitions.validate': {
		method: 'POST',
		path: '/v2/validate/api',
		query: [],
		riskLevel: 'read',
		description:
			'Check an API definition before you upload it. Nothing is saved. A definition with a fault is refused.',
		files: ['schema'],
	},
	'recipes.list': {
		method: 'GET',
		path: '/v2/branches/{branch}/recipes',
		query: [],
		riskLevel: 'read',
		description:
			'List the recipes: walkthroughs that explain code step by step.',
	},
	'recipes.get': {
		method: 'GET',
		path: '/v2/branches/{branch}/recipes/{slug}',
		query: [],
		riskLevel: 'read',
		description: 'Read one recipe.',
	},
	'recipes.create': {
		method: 'POST',
		path: '/v2/branches/{branch}/recipes',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a recipe. It is public unless privacy.view is anyone_with_link. On stable or another public version, readers see it at once.',
		tells: ['data.uri'],
	},
	'recipes.update': {
		method: 'PATCH',
		path: '/v2/branches/{branch}/recipes/{slug}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a recipe. Send steps and code whole. On stable or another public version, readers see it at once.',
		tells: ['data.uri'],
	},
	'recipes.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}/recipes/{slug}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a recipe. On stable or another public version, readers see it at once. It cannot be undone.',
		empty: true,
	},
	'customPages.list': {
		method: 'GET',
		path: '/v2/branches/{branch}/custom_pages',
		query: [],
		riskLevel: 'read',
		description:
			'List the custom pages: pages outside the sidebar, in Markdown or HTML.',
	},
	'customPages.get': {
		method: 'GET',
		path: '/v2/branches/{branch}/custom_pages/{slug}',
		query: ['expand_reusable_content'],
		riskLevel: 'read',
		description: 'Read one custom page.',
	},
	'customPages.create': {
		method: 'POST',
		path: '/v2/branches/{branch}/custom_pages',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a custom page. It is public unless privacy.view is anyone_with_link. HTML in it runs in the browser of every reader. On stable or another public version, readers see it at once.',
		headers: { Prefer: 'prefer' },
		tells: ['data.uri'],
	},
	'customPages.update': {
		method: 'PATCH',
		path: '/v2/branches/{branch}/custom_pages/{slug}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a custom page. Fields you leave out stay. HTML in it runs in the browser of every reader. On stable or another public version, readers see it at once.',
		headers: { Prefer: 'prefer' },
		tells: ['data.uri'],
	},
	'customPages.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}/custom_pages/{slug}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a custom page. On stable or another public version, readers see it at once. It cannot be undone.',
		empty: true,
	},
	'customBlocks.list': {
		method: 'GET',
		path: '/v2/branches/{branch}/custom_blocks',
		query: ['page', 'per_page', 'type', 'inherit', 'name'],
		riskLevel: 'read',
		description:
			'List the custom blocks: content and components that many pages share.',
	},
	'customBlocks.get': {
		method: 'GET',
		path: '/v2/branches/{branch}/custom_blocks/{identifier}',
		query: [],
		riskLevel: 'read',
		description: 'Read one custom block with its source.',
	},
	'customBlocks.create': {
		method: 'POST',
		path: '/v2/branches/{branch}/custom_blocks',
		query: [],
		riskLevel: 'write',
		description:
			'Create a custom block. No page uses it before you put its tag into one. content is not in every plan.',
		tells: ['data.uri'],
	},
	'customBlocks.update': {
		method: 'PATCH',
		path: '/v2/branches/{branch}/custom_blocks/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a custom block on every page that uses it. customBlocks.listPages shows them. On stable or another public version, readers see it at once.',
		tells: ['data.uri'],
	},
	'customBlocks.delete': {
		method: 'DELETE',
		path: '/v2/branches/{branch}/custom_blocks/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a custom block. Pages that use it lose that part. It cannot be undone.',
		empty: true,
	},
	'customBlocks.listPages': {
		method: 'GET',
		path: '/v2/branches/{branch}/custom_blocks/{identifier}/pages',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the pages that use a custom block.',
	},
	'customBlocks.startScan': {
		method: 'POST',
		path: '/v2/branches/{branch}/custom_blocks/{identifier}/pages/scan',
		query: [],
		riskLevel: 'write',
		description:
			'Start looking for all pages that use a custom block. customBlocks.getScan shows the result.',
		says: { 'data.status': 'completed|processing' },
	},
	'customBlocks.getScan': {
		method: 'GET',
		path: '/v2/branches/{branch}/custom_blocks/{identifier}/pages/scan',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'Read the state and the pages found by customBlocks.startScan.',
	},
	'changelogs.list': {
		method: 'GET',
		path: '/v2/changelogs',
		query: ['page', 'per_page', 'visibility', 'include_custom_blocks'],
		riskLevel: 'read',
		description: 'List the changelog entries.',
	},
	'changelogs.get': {
		method: 'GET',
		path: '/v2/changelogs/{identifier}',
		query: [],
		riskLevel: 'read',
		description: 'Read one changelog entry.',
	},
	'changelogs.create': {
		method: 'POST',
		path: '/v2/changelogs',
		query: [],
		riskLevel: 'destructive',
		description:
			'Write a changelog entry. It has no branches: with privacy.view public, readers see it at once and people who follow the RSS feed get it. Without it only people with the link do.',
		tells: ['data.uri'],
	},
	'changelogs.update': {
		method: 'PATCH',
		path: '/v2/changelogs/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a changelog entry. It has no branches, so readers see a change to a public entry at once.',
		tells: ['data.uri'],
	},
	'changelogs.delete': {
		method: 'DELETE',
		path: '/v2/changelogs/{identifier}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a changelog entry. It is gone in all versions. It cannot be undone.',
		empty: true,
	},
	'images.list': {
		method: 'GET',
		path: '/v2/images',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description: 'List the images that were uploaded.',
	},
	'images.get': {
		method: 'GET',
		path: '/v2/images/{identifier}',
		query: [],
		riskLevel: 'read',
		description: 'Read the address and size of one image.',
	},
	'images.upload': {
		method: 'POST',
		path: '/v2/images',
		query: ['resize_height'],
		riskLevel: 'write',
		description:
			'Upload an image. It gets a public address, and nobody sees it in the docs before a page uses it.',
		files: ['file'],
		tells: ['data.uri', 'data.url'],
	},
	'fonts.upload': {
		method: 'POST',
		path: '/v2/fonts/{slot}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Upload a font for headings, text or code. The docs of all versions use it from then on, for all readers.',
		files: ['file'],
		tells: ['data.url'],
	},
	'glossary.get': {
		method: 'GET',
		path: '/v2/projects/me/glossary',
		query: ['include_group'],
		riskLevel: 'read',
		description:
			'Read the glossary. include_group true adds the terms of the Enterprise group.',
	},
	'glossary.update': {
		method: 'PATCH',
		path: '/v2/projects/me/glossary',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add terms to the glossary or change them. Terms you leave out stay. Readers see it at once in all versions.',
		tells: ['data.terms'],
	},
	'glossary.replace': {
		method: 'PUT',
		path: '/v2/projects/me/glossary',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace the whole glossary, in all versions. Terms you leave out are deleted, and an empty list deletes all of them. Read glossary.get first and send all terms you want to keep.',
		emptied: 'data.terms',
	},
	'project.get': {
		method: 'GET',
		path: '/v2/projects/me',
		query: [],
		riskLevel: 'read',
		description:
			'Read the settings of the project: name, address, look, privacy, AI, redirects. Keys and secrets of connected services are left out.',
		hide: [
			'data.custom_login.jwt_secret',
			'data.integrations.intercom.secure_mode.key',
			'data.integrations.postman.key',
			'data.integrations.postman.client_secret',
			'data.integrations.koala.key',
			'data.integrations.localize.key',
			'data.integrations.recaptcha.secret_key',
			'data.integrations.segment.key',
			'data.integrations.speakeasy.key',
			'data.integrations.typekit.key',
			'data.mcp.openai_challenge_token',
			'data.notification_settings.project_topic_key',
			'data.privacy.password',
			'data.mcp.privacy.password',
			'data.mcp.oauth_credentials',
			'data.mcp.inherited_oauth_config',
		],
		maskUrls: ['data.webhooks.*.url'],
	},
	'project.update': {
		method: 'PATCH',
		path: '/v2/projects/me',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change settings of the whole project, for all versions and readers at once. Settings you leave out stay. default_version is the version readers land on when they name none, and health_check with status down tells readers that the API is down. Send redirects as a whole list, from project.get. privacy.view admin closes the docs to everybody outside the project, public opens them.',
		hide: [
			'data.custom_login.jwt_secret',
			'data.integrations.intercom.secure_mode.key',
			'data.integrations.postman.key',
			'data.integrations.postman.client_secret',
			'data.integrations.koala.key',
			'data.integrations.localize.key',
			'data.integrations.recaptcha.secret_key',
			'data.integrations.segment.key',
			'data.integrations.speakeasy.key',
			'data.integrations.typekit.key',
			'data.mcp.openai_challenge_token',
			'data.notification_settings.project_topic_key',
			'data.privacy.password',
			'data.mcp.privacy.password',
			'data.mcp.oauth_credentials',
			'data.mcp.inherited_oauth_config',
		],
		maskUrls: ['data.webhooks.*.url'],
		tells: ['data.id', 'data.name', 'data.subdomain'],
	},
	'apiKeys.list': {
		method: 'GET',
		path: '/v2/projects/{subdomain}/apikeys',
		query: ['page', 'per_page'],
		riskLevel: 'read',
		description:
			'List the API keys of the project with label, scopes and last use. The keys themselves are left out.',
		hide: ['data.*.token'],
	},
	'apiKeys.get': {
		method: 'GET',
		path: '/v2/projects/{subdomain}/apikeys/{api_key_id}',
		query: [],
		riskLevel: 'read',
		description:
			'Read the label, scopes and last use of one API key. The key itself is left out.',
		hide: ['data.token'],
	},
	'apiKeys.rename': {
		method: 'PATCH',
		path: '/v2/projects/{subdomain}/apikeys/{api_key_id}',
		query: [],
		riskLevel: 'destructive',
		description: 'Give an API key another label.',
		hide: ['data.token'],
		tells: ['data.label'],
	},
	'apiKeys.delete': {
		method: 'DELETE',
		path: '/v2/projects/{subdomain}/apikeys/{api_key_id}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete an API key. Everything that uses it stops at once, this connection too when it is its own key. It cannot be undone.',
		empty: true,
	},
	'account.listOutboundIps': {
		method: 'GET',
		path: '/v2/outbound_ips',
		query: [],
		riskLevel: 'read',
		description:
			'List the IP addresses that ReadMe calls your servers from, for a firewall. They stay valid for at least 7 days.',
	},
	'discussions.get': {
		method: 'GET',
		path: '/v2/discuss/{identifier}',
		query: [],
		riskLevel: 'read',
		description: 'Read one question from the forum of the docs.',
	},
	'search.query': {
		method: 'GET',
		path: '/v2/search',
		query: [
			'query',
			'include_breadcrumbs',
			'section',
			'version',
			'projects',
			'page',
			'per_page',
			'include_counts',
		],
		riskLevel: 'read',
		description:
			'Search the docs for words. Find a page here before you read or change it.',
	},
	'search.listSections': {
		method: 'GET',
		path: '/v2/search/sections',
		query: ['version', 'projects'],
		riskLevel: 'read',
		description:
			'List the sections of your own that the docs have, beside guides and reference.',
	},
	'search.suggestPages': {
		method: 'GET',
		path: '/v2/search/not_found_suggestions',
		query: ['pathname', 'version'],
		riskLevel: 'read',
		description:
			'Find pages for an address that does not exist, such as a broken link.',
	},
	'askAi.ask': {
		method: 'POST',
		path: '/v2/owlbot/ask',
		query: [],
		riskLevel: 'destructive',
		description:
			'Ask the AI of the docs a question and get an answer with its sources. It uses the AI credits of the project, and the question goes into the Ask AI log.',
		timeout: 180000,
		tells: ['data.answer'],
	},
	'askAi.startExport': {
		method: 'POST',
		path: '/v2/owlbot/export',
		query: [],
		riskLevel: 'write',
		description:
			'Start an export of the questions readers asked the AI, with the answers. askAi.getExport gives the file.',
		headers: { 'X-Timezone': 'timezone' },
	},
	'askAi.getExport': {
		method: 'GET',
		path: '/v2/owlbot/export/{id}',
		query: [],
		riskLevel: 'read',
		description:
			'Get the address of an export as a CSV file. null means that it is not ready yet. Everybody who has the address can open it, for 10 minutes.',
		mayBeEmpty: true,
	},
	'metrics.getTotalPageViews': {
		method: 'GET',
		path: '/v2/pageview/total',
		query: ['rangeLength', 'resolution', 'rangeStart', 'rangeEnd'],
		riskLevel: 'read',
		description:
			'Count the page views of the docs. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.getUniquePageViews': {
		method: 'GET',
		path: '/v2/pageview/unique',
		query: ['rangeLength', 'resolution', 'rangeStart', 'rangeEnd'],
		riskLevel: 'read',
		description:
			'Count the unique page views of the docs. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.getPageViewChange': {
		method: 'GET',
		path: '/v2/pageview/historical',
		query: ['rangeLength', 'resolution', 'rangeStart', 'rangeEnd'],
		riskLevel: 'read',
		description:
			'Compare page views with the period before, in percent. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.listPageViewsOverTime': {
		method: 'GET',
		path: '/v2/pageview/views-per-day',
		query: ['rangeStart', 'rangeEnd', 'resolution', 'rangeLength'],
		riskLevel: 'read',
		description:
			'Count page views for each hour, day, week or month. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.listTopPages': {
		method: 'GET',
		path: '/v2/pageview/top',
		query: [
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the pages with the most views. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.listTopReaders': {
		method: 'GET',
		path: '/v2/pageview/users',
		query: [
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the signed-in readers with the most page views, by email address. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.getPageReaders': {
		method: 'GET',
		path: '/v2/pageview/{path}',
		query: [
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'See who read one page and how often. Only on the Enterprise plan.',
		host: 'https://metrics.readme.io',
	},
	'metrics.listSearches': {
		method: 'GET',
		path: '/v2/search/list',
		query: [
			'searchTerm',
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List what readers searched for and which result they opened. link null means that they opened none. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.listTopSearches': {
		method: 'GET',
		path: '/v2/search/top-search-terms',
		query: [
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the words readers search for most. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.getSearchTerm': {
		method: 'GET',
		path: '/v2/search/{searchTerm}',
		query: [
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'See who searched for some words and how often. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.getPageQuality': {
		method: 'GET',
		path: '/v2/thumb/average',
		query: [
			'path',
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
		],
		riskLevel: 'read',
		description:
			'Count the helpful votes and all votes for pages over time. Only on the Enterprise plan.',
		host: 'https://metrics.readme.io',
	},
	'metrics.listBestPages': {
		method: 'GET',
		path: '/v2/thumb/best',
		query: [
			'path',
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the pages with the most helpful votes. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.listWorstPages': {
		method: 'GET',
		path: '/v2/thumb/worst',
		query: [
			'path',
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List the pages with the most votes for not helpful. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.listPageComments': {
		method: 'GET',
		path: '/v2/thumb/comments',
		query: [
			'path',
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'List what readers wrote when they voted on a page. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
	'metrics.getPageVotes': {
		method: 'GET',
		path: '/v2/thumb/{path}',
		query: [
			'email',
			'rangeLength',
			'resolution',
			'rangeStart',
			'rangeEnd',
			'page',
			'pageSize',
		],
		riskLevel: 'read',
		description:
			'Read the votes and comments on one page. Only on the Enterprise plan.',
		headers: { 'X-Timezone': 'timezone' },
		host: 'https://metrics.readme.io',
	},
} as const satisfies Record<string, Route>;
