// Generated with endpoints/operation-types.ts from Creatomate's API reference:
// one entry per operation in creatomate-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { creatomateSchemaEntry } from './openapi-schema';
import { createCreatomateOperation as op } from './operations';

export const creatomateEndpointsNested = {
	feeds: {
		get: op('feeds.get'),
		getSample: op('feeds.getSample'),
		list: op('feeds.list'),
	},
	renders: {
		create: op('renders.create'),
		createForTags: op('renders.createForTags'),
		get: op('renders.get'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
} as const;

export const creatomateEndpointSchemas = {
	'feeds.get': creatomateSchemaEntry('feeds.get'),
	'feeds.getSample': creatomateSchemaEntry('feeds.getSample'),
	'feeds.list': creatomateSchemaEntry('feeds.list'),
	'renders.create': creatomateSchemaEntry('renders.create'),
	'renders.createForTags': creatomateSchemaEntry('renders.createForTags'),
	'renders.get': creatomateSchemaEntry('renders.get'),
	'templates.create': creatomateSchemaEntry('templates.create'),
	'templates.delete': creatomateSchemaEntry('templates.delete'),
	'templates.get': creatomateSchemaEntry('templates.get'),
	'templates.list': creatomateSchemaEntry('templates.list'),
	'templates.update': creatomateSchemaEntry('templates.update'),
} satisfies RequiredPluginEndpointSchemas<typeof creatomateEndpointsNested>;

export const creatomateEndpointMeta = {
	'feeds.get': {
		riskLevel: 'read',
		description:
			'Returns one feed of the project. Feeds are read-only through the API.',
	},
	'feeds.getSample': {
		riskLevel: 'read',
		description:
			'Returns a sample of a feed: its last rows. Feeds are read-only through the API.',
	},
	'feeds.list': {
		riskLevel: 'read',
		description:
			'Returns the feeds in the project: the spreadsheet-like tables in the Creatomate dashboard where each row becomes one render. Feeds are read-only through the API: rows and mappings are edited in the dashboard.',
	},
	'renders.create': {
		riskLevel: 'destructive',
		description:
			'Starts a render and answers right away (202) with the render at status `planned`; its `url` links to the file only once status is `succeeded`. Poll renders.get, or set `webhook_url`. Render a template with `template_id` plus `modifications`, or leave `template_id` out and send RenderScript at the top level (`output_format`, `width`, `height`, `elements`, ...); a template render can also override RenderScript root settings such as `output_format`. The response may carry `errors` (the render will fail) and `warnings` (parts ignored, such as a modification that matches no element). Each finished render spends credits: an image is 1 credit, a video scales with width x height x frame rate x duration. Set `dry_run: true` to validate instead: Creatomate answers 200 with `valid`, `errors`, `warnings` and the effective `source`, spends nothing and queues nothing.',
	},
	'renders.createForTags': {
		riskLevel: 'destructive',
		description:
			"Creatomate's v1 render route: like renders.create, but it returns an array with one render per template. Send `tags` to render every template carrying those tags with the same modifications (batch rendering), or a single `template_id`. Each render spends credits. Poll each render with renders.get, or set `webhook_url`.",
	},
	'renders.get': {
		riskLevel: 'read',
		description:
			'Returns a render with its current `status`: planned, waiting, transcribing, rendering, succeeded or failed. On succeeded, `url` is the finished file (plus `snapshot_url` when a snapshot time is set); on failed, read `error_message`. Renders and their files expire 30 days after creation. Creatomate recommends a webhook over polling for large batches.',
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Adds a template to the project from RenderScript (201 with the new template). A value the engine would reject answers 400 with a `hint` listing the first problems and nothing is saved; parts it would ignore, such as a misspelled property, are saved and listed in `warnings`.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a template from the project (204, no body). The template stops resolving for new renders; renders already made from it are not affected.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Returns one template including its RenderScript in `source`, for example to edit it or render a variation of it. A template ID is also the last part of the template editor URL.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Returns the metadata of every template in the project (ID, name, tags, creation and update dates), newest update first. It never includes the RenderScript source: use templates.get for that.',
	},
	'templates.update': {
		riskLevel: 'destructive',
		description:
			'A partial update: only the fields sent change. Send at least one of `name`, `tags` or `source`. `tags` and `source` replace the current values with no undo (destructive, like the delete). A `source` is checked like a new template: a rejected value answers 400 and nothing changes; ignored parts are saved and listed in `warnings`.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof creatomateEndpointsNested
>;
