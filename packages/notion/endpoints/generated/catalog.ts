// Generated from developers.notion.com/openapi.json (Notion-Version 2026-12-01). Run the Notion generator (corsair-brain kits/plugin-gen/notion) to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createNotionOperation as op } from '../operations';
export const notionGeneratedEndpointsNested = {
	agents: {
		batch: op('agents.batch'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		getInsights: op('agents.getInsights'),
		query: op('agents.query'),
		update: op('agents.update'),
		updateCreditLimit: op('agents.updateCreditLimit'),
	},
	asyncTasks: {
		get: op('asyncTasks.get'),
	},
	blocks: {
		delete: op('blocks.delete'),
		get: op('blocks.get'),
		update: op('blocks.update'),
	},
	customEmojis: {
		list: op('customEmojis.list'),
	},
	databases: {
		create: op('databases.create'),
		update: op('databases.update'),
	},
	fileUploads: {
		complete: op('fileUploads.complete'),
		create: op('fileUploads.create'),
		get: op('fileUploads.get'),
		list: op('fileUploads.list'),
		send: op('fileUploads.send'),
	},
	meetingNotes: {
		create: op('meetingNotes.create'),
		createPage: op('meetingNotes.createPage'),
		query: op('meetingNotes.query'),
		updatePage: op('meetingNotes.updatePage'),
	},
	pages: {
		get: op('pages.get'),
		getMarkdown: op('pages.getMarkdown'),
		getProperty: op('pages.getProperty'),
		move: op('pages.move'),
		update: op('pages.update'),
		updateMarkdown: op('pages.updateMarkdown'),
	},
	sessions: {
		cancel: op('sessions.cancel'),
		get: op('sessions.get'),
		query: op('sessions.query'),
		queryEvents: op('sessions.queryEvents'),
		send: op('sessions.send'),
	},
	skills: {
		get: op('skills.get'),
		getPlugin: op('skills.getPlugin'),
		listPlugins: op('skills.listPlugins'),
		upload: op('skills.upload'),
	},
	users: {
		me: op('users.me'),
	},
	views: {
		create: op('views.create'),
		createQuery: op('views.createQuery'),
		delete: op('views.delete'),
		deleteQuery: op('views.deleteQuery'),
		get: op('views.get'),
		getQueryResults: op('views.getQueryResults'),
		list: op('views.list'),
		update: op('views.update'),
	},
} as const;
export const notionGeneratedEndpointSchemas = {
	'agents.batch': schemaEntry('agents.batch'),
	'agents.delete': schemaEntry('agents.delete'),
	'agents.get': schemaEntry('agents.get'),
	'agents.getInsights': schemaEntry('agents.getInsights'),
	'agents.query': schemaEntry('agents.query'),
	'agents.update': schemaEntry('agents.update'),
	'agents.updateCreditLimit': schemaEntry('agents.updateCreditLimit'),
	'asyncTasks.get': schemaEntry('asyncTasks.get'),
	'blocks.delete': schemaEntry('blocks.delete'),
	'blocks.get': schemaEntry('blocks.get'),
	'blocks.update': schemaEntry('blocks.update'),
	'customEmojis.list': schemaEntry('customEmojis.list'),
	'databases.create': schemaEntry('databases.create'),
	'databases.update': schemaEntry('databases.update'),
	'fileUploads.complete': schemaEntry('fileUploads.complete'),
	'fileUploads.create': schemaEntry('fileUploads.create'),
	'fileUploads.get': schemaEntry('fileUploads.get'),
	'fileUploads.list': schemaEntry('fileUploads.list'),
	'fileUploads.send': schemaEntry('fileUploads.send'),
	'meetingNotes.create': schemaEntry('meetingNotes.create'),
	'meetingNotes.createPage': schemaEntry('meetingNotes.createPage'),
	'meetingNotes.query': schemaEntry('meetingNotes.query'),
	'meetingNotes.updatePage': schemaEntry('meetingNotes.updatePage'),
	'pages.get': schemaEntry('pages.get'),
	'pages.getMarkdown': schemaEntry('pages.getMarkdown'),
	'pages.getProperty': schemaEntry('pages.getProperty'),
	'pages.move': schemaEntry('pages.move'),
	'pages.update': schemaEntry('pages.update'),
	'pages.updateMarkdown': schemaEntry('pages.updateMarkdown'),
	'sessions.cancel': schemaEntry('sessions.cancel'),
	'sessions.get': schemaEntry('sessions.get'),
	'sessions.query': schemaEntry('sessions.query'),
	'sessions.queryEvents': schemaEntry('sessions.queryEvents'),
	'sessions.send': schemaEntry('sessions.send'),
	'skills.get': schemaEntry('skills.get'),
	'skills.getPlugin': schemaEntry('skills.getPlugin'),
	'skills.listPlugins': schemaEntry('skills.listPlugins'),
	'skills.upload': schemaEntry('skills.upload'),
	'users.me': schemaEntry('users.me'),
	'views.create': schemaEntry('views.create'),
	'views.createQuery': schemaEntry('views.createQuery'),
	'views.delete': schemaEntry('views.delete'),
	'views.deleteQuery': schemaEntry('views.deleteQuery'),
	'views.get': schemaEntry('views.get'),
	'views.getQueryResults': schemaEntry('views.getQueryResults'),
	'views.list': schemaEntry('views.list'),
	'views.update': schemaEntry('views.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof notionGeneratedEndpointsNested
>;
export const notionGeneratedEndpointMeta = {
	'agents.batch': {
		description:
			'Apply many agent changes (update_status, update_credit_limit, delete) in one async task; poll it with asyncTasks.get. Credit limits and deletes need a personal access token. Needs a Business plan or above.',
		riskLevel: 'destructive',
	},
	'agents.delete': {
		description:
			'Soft-delete a Custom Agent. Needs a personal access token; a connection (integration) token gets 403 restricted_resource. Needs a Business plan or above.',
		riskLevel: 'destructive',
	},
	'agents.get': {
		description:
			"One Custom Agent's settings, triggers and connections. Pass notion_ai with a personal access token for the personal agent. Needs a Business plan or above.",
		riskLevel: 'read',
	},
	'agents.getInsights': {
		description:
			'Credits used and runs completed by an agent in a time range (unix seconds). Needs a Business plan or above.',
		riskLevel: 'read',
	},
	'agents.query': {
		description:
			"Find the Custom Agents shared with this connection (and, with a personal access token, its user's agents plus the personal agent notion_ai). Needs a Business plan or above.",
		riskLevel: 'read',
	},
	'agents.update': {
		description:
			"Change a Custom Agent's name, description, model or status (active or disabled). A connection needs the Edit selected agents capability. Needs a Business plan or above.",
		riskLevel: 'write',
	},
	'agents.updateCreditLimit': {
		description:
			"Set or clear (null) a Custom Agent's credit limit. Needs a personal access token; a connection (integration) token gets 403 restricted_resource. Needs a Business plan or above.",
		riskLevel: 'write',
	},
	'asyncTasks.get': {
		description:
			'Status and result of an async task (from pages.updateMarkdown with allow_async, or agents.batch). While status is queued, running or retrying, poll again after poll_after_seconds; succeeded and failed are final.',
		riskLevel: 'read',
	},
	'blocks.delete': {
		description: 'Send a block, or a page by its id, to trash.',
		riskLevel: 'destructive',
	},
	'blocks.get': {
		description:
			'One block by id. A page id returns the page as a child_page block.',
		riskLevel: 'read',
	},
	'blocks.update': {
		description:
			"Change a block's content (send the object under its type, e.g. paragraph: {rich_text}) or send it to trash with in_trash.",
		riskLevel: 'destructive',
	},
	'customEmojis.list': {
		description:
			'Custom emojis in the workspace; name finds one by its exact name. Use its id as a custom_emoji icon.',
		riskLevel: 'read',
	},
	'databases.create': {
		description:
			'Create a database (with its first data source) under a page, or at the workspace level with a public integration.',
		riskLevel: 'write',
	},
	'databases.update': {
		description:
			"Change a database's title, description, icon, cover, inline state or lock, move it, or send it to trash. Property schemas live on data sources (dataSources.update).",
		riskLevel: 'destructive',
	},
	'fileUploads.complete': {
		description: 'Finish a multi_part file upload after every part was sent.',
		riskLevel: 'write',
	},
	'fileUploads.create': {
		description:
			'Start a file upload: single_part (up to 20 MB, then fileUploads.send), multi_part (fileUploads.send per part, then fileUploads.complete) or external_url (Notion fetches the file). Attach the returned id as a file_upload in blocks, pages or comments within an hour.',
		riskLevel: 'write',
	},
	'fileUploads.get': {
		description: 'One file upload and its status.',
		riskLevel: 'read',
	},
	'fileUploads.list': {
		description:
			'File uploads made by this connection, newest first. status filters pending, uploaded, expired or failed.',
		riskLevel: 'read',
	},
	'fileUploads.send': {
		description:
			'Send the file bytes (multipart) for a file upload. For multi_part uploads, send each part with part_number 1..n.',
		riskLevel: 'write',
	},
	'meetingNotes.create': {
		description:
			'Create AI meeting notes (a transcription block) from an uploaded audio or video file. Needs a plan with Notetaker (AI meeting notes).',
		riskLevel: 'destructive',
	},
	'meetingNotes.createPage': {
		description:
			'Create a full-page meeting note, or get or create the one for a calendar event. Needs a personal access token or a Worker; a connection token gets 403.',
		riskLevel: 'write',
	},
	'meetingNotes.query': {
		description:
			'Find AI meeting notes in the workspace with filters, sorts and a limit. Needs a plan with Notetaker (AI meeting notes).',
		riskLevel: 'read',
	},
	'meetingNotes.updatePage': {
		description:
			'Link a full-page meeting note to a calendar event. Needs a personal access token or a Worker; a connection token gets 403.',
		riskLevel: 'write',
	},
	'pages.get': {
		description:
			"A page's properties (not its content) on Notion-Version 2026-12-01, where database rows have a data_source_id parent. filter_properties limits which properties come back. Read content with pages.getMarkdown or blocks.getManyChildBlocks.",
		riskLevel: 'read',
	},
	'pages.getMarkdown': {
		description:
			"A page's content as Notion-flavored Markdown (v2). If truncated is true, pass the ids in unknown_block_ids back as page_id to read the rest.",
		riskLevel: 'read',
	},
	'pages.getProperty': {
		description:
			'One property value of a page. property_id is the id exactly as Notion returned it (percent-encoded ids are sent unchanged) or the property name; a name that itself contains %XX is read as encoded, so use the id for those. Paginated for title, rich_text, relation, people and rollup values over 25 items; pass next_cursor as start_cursor.',
		riskLevel: 'read',
	},
	'pages.move': {
		description: 'Move a page under another page or into a data source.',
		riskLevel: 'write',
	},
	'pages.update': {
		description:
			"Change a page's properties, icon, cover or lock; apply a template; erase_content clears the body and in_trash sends the page to trash.",
		riskLevel: 'destructive',
	},
	'pages.updateMarkdown': {
		description:
			"Edit a page's content with Markdown: type insert_content, update_content (search and replace), replace_content_range or replace_content (replaces the whole body). With allow_async, Notion may answer with an async_task instead of the page: poll asyncTasks.get only when the returned object is async_task.",
		riskLevel: 'destructive',
	},
	'sessions.cancel': {
		description:
			'Cancel a session that is queued, running or waiting for an action. Needs a Business plan or above.',
		riskLevel: 'write',
	},
	'sessions.get': {
		description:
			"A session's status, title and required actions. Needs a Business plan or above.",
		riskLevel: 'read',
	},
	'sessions.query': {
		description:
			'Find agent sessions this connection can read, with filters and sorts. Needs a Business plan or above.',
		riskLevel: 'read',
	},
	'sessions.queryEvents': {
		description:
			'Messages, tool calls and status changes in a session, in order. Needs a Business plan or above.',
		riskLevel: 'read',
	},
	'sessions.send': {
		description:
			'Talk to a Custom Agent: omit session_id with agent_id and message to start a session, give session_id to send another message, or actions to answer its required actions. Needs a Business plan or above.',
		riskLevel: 'destructive',
	},
	'skills.get': {
		description:
			'A temporary download URL for a skill directory (instructions and files); the id is the skill page id.',
		riskLevel: 'read',
	},
	'skills.getPlugin': {
		description:
			'A temporary download URL for a plugin directory (its skills and files).',
		riskLevel: 'read',
	},
	'skills.listPlugins': {
		description: 'Skills plugins available to this connection.',
		riskLevel: 'read',
	},
	'skills.upload': {
		description:
			"Replace a skill page's files with a gzip-compressed tar archive (up to 20 MiB).",
		riskLevel: 'write',
	},
	'users.me': {
		description:
			'The bot user of the token in use, with its owner and workspace name.',
		riskLevel: 'read',
	},
	'views.create': {
		description:
			'Create a view (table, board, list, calendar, timeline, gallery, form, chart, map, dashboard) on a data source, with optional filter, sorts and configuration.',
		riskLevel: 'write',
	},
	'views.createQuery': {
		description:
			"Run a view's filter and sorts and return the first page of rows (partial pages: ids only) plus a query id. Read later pages with views.getQueryResults; results are cached for 15 minutes.",
		riskLevel: 'read',
	},
	'views.delete': {
		description: 'Delete a view from its database.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'views.deleteQuery': {
		description: 'Drop a cached view query before it expires.',
		riskLevel: 'write',
	},
	'views.get': {
		description: 'One view with its filter, sorts and configuration.',
		riskLevel: 'read',
	},
	'views.getQueryResults': {
		description:
			'Another page of results of a view query from views.createQuery.',
		riskLevel: 'read',
	},
	'views.list': {
		description:
			'Views of a database (database_id) or data source (data_source_id).',
		riskLevel: 'read',
	},
	'views.update': {
		description:
			"Change a view's name, filter, sorts, quick filters or configuration. Send null to clear filter or sorts.",
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof notionGeneratedEndpointsNested
>;
