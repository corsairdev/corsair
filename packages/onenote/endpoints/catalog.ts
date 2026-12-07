// Generated with endpoints/operation-types.ts from OneNote's OpenAPI spec:
// one entry per operation in onenote-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { onenoteSchemaEntry } from './openapi-schema';
import { createOneNoteOperation as op } from './operations';

export const onenoteEndpointsNested = {
	notebooks: {
		copy: op('notebooks.copy'),
		copyForGroup: op('notebooks.copyForGroup'),
		copyForSite: op('notebooks.copyForSite'),
		copyForUser: op('notebooks.copyForUser'),
		create: op('notebooks.create'),
		createForGroup: op('notebooks.createForGroup'),
		createForSite: op('notebooks.createForSite'),
		createForUser: op('notebooks.createForUser'),
		get: op('notebooks.get'),
		getForGroup: op('notebooks.getForGroup'),
		getForSite: op('notebooks.getForSite'),
		getForUser: op('notebooks.getForUser'),
		getFromWebUrl: op('notebooks.getFromWebUrl'),
		getFromWebUrlForUser: op('notebooks.getFromWebUrlForUser'),
		list: op('notebooks.list'),
		listForGroup: op('notebooks.listForGroup'),
		listForSite: op('notebooks.listForSite'),
		listForUser: op('notebooks.listForUser'),
		listRecent: op('notebooks.listRecent'),
		listRecentForUser: op('notebooks.listRecentForUser'),
	},
	operations: {
		get: op('operations.get'),
		getForGroup: op('operations.getForGroup'),
		getForSite: op('operations.getForSite'),
		getForUser: op('operations.getForUser'),
	},
	pages: {
		copyToSection: op('pages.copyToSection'),
		copyToSectionForGroup: op('pages.copyToSectionForGroup'),
		copyToSectionForSite: op('pages.copyToSectionForSite'),
		copyToSectionForUser: op('pages.copyToSectionForUser'),
		create: op('pages.create'),
		createForGroup: op('pages.createForGroup'),
		createForSite: op('pages.createForSite'),
		createForUser: op('pages.createForUser'),
		createInSection: op('pages.createInSection'),
		createInSectionForGroup: op('pages.createInSectionForGroup'),
		createInSectionForSite: op('pages.createInSectionForSite'),
		createInSectionForUser: op('pages.createInSectionForUser'),
		delete: op('pages.delete'),
		deleteForGroup: op('pages.deleteForGroup'),
		deleteForSite: op('pages.deleteForSite'),
		deleteForUser: op('pages.deleteForUser'),
		get: op('pages.get'),
		getContent: op('pages.getContent'),
		getContentForGroup: op('pages.getContentForGroup'),
		getContentForSite: op('pages.getContentForSite'),
		getContentForUser: op('pages.getContentForUser'),
		getForGroup: op('pages.getForGroup'),
		getForSite: op('pages.getForSite'),
		getForUser: op('pages.getForUser'),
		list: op('pages.list'),
		listForGroup: op('pages.listForGroup'),
		listForSite: op('pages.listForSite'),
		listForUser: op('pages.listForUser'),
		listInSection: op('pages.listInSection'),
		listInSectionForGroup: op('pages.listInSectionForGroup'),
		listInSectionForSite: op('pages.listInSectionForSite'),
		listInSectionForUser: op('pages.listInSectionForUser'),
		updateContent: op('pages.updateContent'),
		updateContentForGroup: op('pages.updateContentForGroup'),
		updateContentForSite: op('pages.updateContentForSite'),
		updateContentForUser: op('pages.updateContentForUser'),
	},
	resources: {
		download: op('resources.download'),
		downloadForGroup: op('resources.downloadForGroup'),
		downloadForSite: op('resources.downloadForSite'),
		downloadForUser: op('resources.downloadForUser'),
	},
	sectionGroups: {
		createInNotebook: op('sectionGroups.createInNotebook'),
		createInNotebookForGroup: op('sectionGroups.createInNotebookForGroup'),
		createInNotebookForSite: op('sectionGroups.createInNotebookForSite'),
		createInNotebookForUser: op('sectionGroups.createInNotebookForUser'),
		get: op('sectionGroups.get'),
		getForGroup: op('sectionGroups.getForGroup'),
		getForSite: op('sectionGroups.getForSite'),
		getForUser: op('sectionGroups.getForUser'),
		list: op('sectionGroups.list'),
		listForGroup: op('sectionGroups.listForGroup'),
		listForSite: op('sectionGroups.listForSite'),
		listForUser: op('sectionGroups.listForUser'),
		listInNotebook: op('sectionGroups.listInNotebook'),
		listInNotebookForGroup: op('sectionGroups.listInNotebookForGroup'),
		listInNotebookForSite: op('sectionGroups.listInNotebookForSite'),
		listInNotebookForUser: op('sectionGroups.listInNotebookForUser'),
		listInSectionGroup: op('sectionGroups.listInSectionGroup'),
		listInSectionGroupForGroup: op('sectionGroups.listInSectionGroupForGroup'),
		listInSectionGroupForSite: op('sectionGroups.listInSectionGroupForSite'),
		listInSectionGroupForUser: op('sectionGroups.listInSectionGroupForUser'),
	},
	sections: {
		copyToNotebook: op('sections.copyToNotebook'),
		copyToNotebookForGroup: op('sections.copyToNotebookForGroup'),
		copyToNotebookForSite: op('sections.copyToNotebookForSite'),
		copyToNotebookForUser: op('sections.copyToNotebookForUser'),
		copyToSectionGroup: op('sections.copyToSectionGroup'),
		copyToSectionGroupForGroup: op('sections.copyToSectionGroupForGroup'),
		copyToSectionGroupForSite: op('sections.copyToSectionGroupForSite'),
		copyToSectionGroupForUser: op('sections.copyToSectionGroupForUser'),
		createInNotebook: op('sections.createInNotebook'),
		createInNotebookForGroup: op('sections.createInNotebookForGroup'),
		createInNotebookForSite: op('sections.createInNotebookForSite'),
		createInNotebookForUser: op('sections.createInNotebookForUser'),
		createInSectionGroup: op('sections.createInSectionGroup'),
		createInSectionGroupForGroup: op('sections.createInSectionGroupForGroup'),
		createInSectionGroupForSite: op('sections.createInSectionGroupForSite'),
		createInSectionGroupForUser: op('sections.createInSectionGroupForUser'),
		get: op('sections.get'),
		getForGroup: op('sections.getForGroup'),
		getForSite: op('sections.getForSite'),
		getForUser: op('sections.getForUser'),
		list: op('sections.list'),
		listForGroup: op('sections.listForGroup'),
		listForSite: op('sections.listForSite'),
		listForUser: op('sections.listForUser'),
		listInNotebook: op('sections.listInNotebook'),
		listInNotebookForGroup: op('sections.listInNotebookForGroup'),
		listInNotebookForSite: op('sections.listInNotebookForSite'),
		listInNotebookForUser: op('sections.listInNotebookForUser'),
		listInSectionGroup: op('sections.listInSectionGroup'),
		listInSectionGroupForGroup: op('sections.listInSectionGroupForGroup'),
		listInSectionGroupForSite: op('sections.listInSectionGroupForSite'),
		listInSectionGroupForUser: op('sections.listInSectionGroupForUser'),
	},
} as const;

export const onenoteEndpointSchemas = {
	'notebooks.copy': onenoteSchemaEntry('notebooks.copy'),
	'notebooks.copyForGroup': onenoteSchemaEntry('notebooks.copyForGroup'),
	'notebooks.copyForSite': onenoteSchemaEntry('notebooks.copyForSite'),
	'notebooks.copyForUser': onenoteSchemaEntry('notebooks.copyForUser'),
	'notebooks.create': onenoteSchemaEntry('notebooks.create'),
	'notebooks.createForGroup': onenoteSchemaEntry('notebooks.createForGroup'),
	'notebooks.createForSite': onenoteSchemaEntry('notebooks.createForSite'),
	'notebooks.createForUser': onenoteSchemaEntry('notebooks.createForUser'),
	'notebooks.get': onenoteSchemaEntry('notebooks.get'),
	'notebooks.getForGroup': onenoteSchemaEntry('notebooks.getForGroup'),
	'notebooks.getForSite': onenoteSchemaEntry('notebooks.getForSite'),
	'notebooks.getForUser': onenoteSchemaEntry('notebooks.getForUser'),
	'notebooks.getFromWebUrl': onenoteSchemaEntry('notebooks.getFromWebUrl'),
	'notebooks.getFromWebUrlForUser': onenoteSchemaEntry(
		'notebooks.getFromWebUrlForUser',
	),
	'notebooks.list': onenoteSchemaEntry('notebooks.list'),
	'notebooks.listForGroup': onenoteSchemaEntry('notebooks.listForGroup'),
	'notebooks.listForSite': onenoteSchemaEntry('notebooks.listForSite'),
	'notebooks.listForUser': onenoteSchemaEntry('notebooks.listForUser'),
	'notebooks.listRecent': onenoteSchemaEntry('notebooks.listRecent'),
	'notebooks.listRecentForUser': onenoteSchemaEntry(
		'notebooks.listRecentForUser',
	),
	'operations.get': onenoteSchemaEntry('operations.get'),
	'operations.getForGroup': onenoteSchemaEntry('operations.getForGroup'),
	'operations.getForSite': onenoteSchemaEntry('operations.getForSite'),
	'operations.getForUser': onenoteSchemaEntry('operations.getForUser'),
	'pages.copyToSection': onenoteSchemaEntry('pages.copyToSection'),
	'pages.copyToSectionForGroup': onenoteSchemaEntry(
		'pages.copyToSectionForGroup',
	),
	'pages.copyToSectionForSite': onenoteSchemaEntry(
		'pages.copyToSectionForSite',
	),
	'pages.copyToSectionForUser': onenoteSchemaEntry(
		'pages.copyToSectionForUser',
	),
	'pages.create': onenoteSchemaEntry('pages.create'),
	'pages.createForGroup': onenoteSchemaEntry('pages.createForGroup'),
	'pages.createForSite': onenoteSchemaEntry('pages.createForSite'),
	'pages.createForUser': onenoteSchemaEntry('pages.createForUser'),
	'pages.createInSection': onenoteSchemaEntry('pages.createInSection'),
	'pages.createInSectionForGroup': onenoteSchemaEntry(
		'pages.createInSectionForGroup',
	),
	'pages.createInSectionForSite': onenoteSchemaEntry(
		'pages.createInSectionForSite',
	),
	'pages.createInSectionForUser': onenoteSchemaEntry(
		'pages.createInSectionForUser',
	),
	'pages.delete': onenoteSchemaEntry('pages.delete'),
	'pages.deleteForGroup': onenoteSchemaEntry('pages.deleteForGroup'),
	'pages.deleteForSite': onenoteSchemaEntry('pages.deleteForSite'),
	'pages.deleteForUser': onenoteSchemaEntry('pages.deleteForUser'),
	'pages.get': onenoteSchemaEntry('pages.get'),
	'pages.getContent': onenoteSchemaEntry('pages.getContent'),
	'pages.getContentForGroup': onenoteSchemaEntry('pages.getContentForGroup'),
	'pages.getContentForSite': onenoteSchemaEntry('pages.getContentForSite'),
	'pages.getContentForUser': onenoteSchemaEntry('pages.getContentForUser'),
	'pages.getForGroup': onenoteSchemaEntry('pages.getForGroup'),
	'pages.getForSite': onenoteSchemaEntry('pages.getForSite'),
	'pages.getForUser': onenoteSchemaEntry('pages.getForUser'),
	'pages.list': onenoteSchemaEntry('pages.list'),
	'pages.listForGroup': onenoteSchemaEntry('pages.listForGroup'),
	'pages.listForSite': onenoteSchemaEntry('pages.listForSite'),
	'pages.listForUser': onenoteSchemaEntry('pages.listForUser'),
	'pages.listInSection': onenoteSchemaEntry('pages.listInSection'),
	'pages.listInSectionForGroup': onenoteSchemaEntry(
		'pages.listInSectionForGroup',
	),
	'pages.listInSectionForSite': onenoteSchemaEntry(
		'pages.listInSectionForSite',
	),
	'pages.listInSectionForUser': onenoteSchemaEntry(
		'pages.listInSectionForUser',
	),
	'pages.updateContent': onenoteSchemaEntry('pages.updateContent'),
	'pages.updateContentForGroup': onenoteSchemaEntry(
		'pages.updateContentForGroup',
	),
	'pages.updateContentForSite': onenoteSchemaEntry(
		'pages.updateContentForSite',
	),
	'pages.updateContentForUser': onenoteSchemaEntry(
		'pages.updateContentForUser',
	),
	'resources.download': onenoteSchemaEntry('resources.download'),
	'resources.downloadForGroup': onenoteSchemaEntry(
		'resources.downloadForGroup',
	),
	'resources.downloadForSite': onenoteSchemaEntry('resources.downloadForSite'),
	'resources.downloadForUser': onenoteSchemaEntry('resources.downloadForUser'),
	'sectionGroups.createInNotebook': onenoteSchemaEntry(
		'sectionGroups.createInNotebook',
	),
	'sectionGroups.createInNotebookForGroup': onenoteSchemaEntry(
		'sectionGroups.createInNotebookForGroup',
	),
	'sectionGroups.createInNotebookForSite': onenoteSchemaEntry(
		'sectionGroups.createInNotebookForSite',
	),
	'sectionGroups.createInNotebookForUser': onenoteSchemaEntry(
		'sectionGroups.createInNotebookForUser',
	),
	'sectionGroups.get': onenoteSchemaEntry('sectionGroups.get'),
	'sectionGroups.getForGroup': onenoteSchemaEntry('sectionGroups.getForGroup'),
	'sectionGroups.getForSite': onenoteSchemaEntry('sectionGroups.getForSite'),
	'sectionGroups.getForUser': onenoteSchemaEntry('sectionGroups.getForUser'),
	'sectionGroups.list': onenoteSchemaEntry('sectionGroups.list'),
	'sectionGroups.listForGroup': onenoteSchemaEntry(
		'sectionGroups.listForGroup',
	),
	'sectionGroups.listForSite': onenoteSchemaEntry('sectionGroups.listForSite'),
	'sectionGroups.listForUser': onenoteSchemaEntry('sectionGroups.listForUser'),
	'sectionGroups.listInNotebook': onenoteSchemaEntry(
		'sectionGroups.listInNotebook',
	),
	'sectionGroups.listInNotebookForGroup': onenoteSchemaEntry(
		'sectionGroups.listInNotebookForGroup',
	),
	'sectionGroups.listInNotebookForSite': onenoteSchemaEntry(
		'sectionGroups.listInNotebookForSite',
	),
	'sectionGroups.listInNotebookForUser': onenoteSchemaEntry(
		'sectionGroups.listInNotebookForUser',
	),
	'sectionGroups.listInSectionGroup': onenoteSchemaEntry(
		'sectionGroups.listInSectionGroup',
	),
	'sectionGroups.listInSectionGroupForGroup': onenoteSchemaEntry(
		'sectionGroups.listInSectionGroupForGroup',
	),
	'sectionGroups.listInSectionGroupForSite': onenoteSchemaEntry(
		'sectionGroups.listInSectionGroupForSite',
	),
	'sectionGroups.listInSectionGroupForUser': onenoteSchemaEntry(
		'sectionGroups.listInSectionGroupForUser',
	),
	'sections.copyToNotebook': onenoteSchemaEntry('sections.copyToNotebook'),
	'sections.copyToNotebookForGroup': onenoteSchemaEntry(
		'sections.copyToNotebookForGroup',
	),
	'sections.copyToNotebookForSite': onenoteSchemaEntry(
		'sections.copyToNotebookForSite',
	),
	'sections.copyToNotebookForUser': onenoteSchemaEntry(
		'sections.copyToNotebookForUser',
	),
	'sections.copyToSectionGroup': onenoteSchemaEntry(
		'sections.copyToSectionGroup',
	),
	'sections.copyToSectionGroupForGroup': onenoteSchemaEntry(
		'sections.copyToSectionGroupForGroup',
	),
	'sections.copyToSectionGroupForSite': onenoteSchemaEntry(
		'sections.copyToSectionGroupForSite',
	),
	'sections.copyToSectionGroupForUser': onenoteSchemaEntry(
		'sections.copyToSectionGroupForUser',
	),
	'sections.createInNotebook': onenoteSchemaEntry('sections.createInNotebook'),
	'sections.createInNotebookForGroup': onenoteSchemaEntry(
		'sections.createInNotebookForGroup',
	),
	'sections.createInNotebookForSite': onenoteSchemaEntry(
		'sections.createInNotebookForSite',
	),
	'sections.createInNotebookForUser': onenoteSchemaEntry(
		'sections.createInNotebookForUser',
	),
	'sections.createInSectionGroup': onenoteSchemaEntry(
		'sections.createInSectionGroup',
	),
	'sections.createInSectionGroupForGroup': onenoteSchemaEntry(
		'sections.createInSectionGroupForGroup',
	),
	'sections.createInSectionGroupForSite': onenoteSchemaEntry(
		'sections.createInSectionGroupForSite',
	),
	'sections.createInSectionGroupForUser': onenoteSchemaEntry(
		'sections.createInSectionGroupForUser',
	),
	'sections.get': onenoteSchemaEntry('sections.get'),
	'sections.getForGroup': onenoteSchemaEntry('sections.getForGroup'),
	'sections.getForSite': onenoteSchemaEntry('sections.getForSite'),
	'sections.getForUser': onenoteSchemaEntry('sections.getForUser'),
	'sections.list': onenoteSchemaEntry('sections.list'),
	'sections.listForGroup': onenoteSchemaEntry('sections.listForGroup'),
	'sections.listForSite': onenoteSchemaEntry('sections.listForSite'),
	'sections.listForUser': onenoteSchemaEntry('sections.listForUser'),
	'sections.listInNotebook': onenoteSchemaEntry('sections.listInNotebook'),
	'sections.listInNotebookForGroup': onenoteSchemaEntry(
		'sections.listInNotebookForGroup',
	),
	'sections.listInNotebookForSite': onenoteSchemaEntry(
		'sections.listInNotebookForSite',
	),
	'sections.listInNotebookForUser': onenoteSchemaEntry(
		'sections.listInNotebookForUser',
	),
	'sections.listInSectionGroup': onenoteSchemaEntry(
		'sections.listInSectionGroup',
	),
	'sections.listInSectionGroupForGroup': onenoteSchemaEntry(
		'sections.listInSectionGroupForGroup',
	),
	'sections.listInSectionGroupForSite': onenoteSchemaEntry(
		'sections.listInSectionGroupForSite',
	),
	'sections.listInSectionGroupForUser': onenoteSchemaEntry(
		'sections.listInSectionGroupForUser',
	),
} satisfies RequiredPluginEndpointSchemas<typeof onenoteEndpointsNested>;

export const onenoteEndpointMeta = {
	'notebooks.copy': {
		riskLevel: 'write',
		description: 'Invoke action copyNotebook.',
	},
	'notebooks.copyForGroup': {
		riskLevel: 'write',
		description: 'Invoke action copyNotebook.',
	},
	'notebooks.copyForSite': {
		riskLevel: 'write',
		description: 'Invoke action copyNotebook.',
	},
	'notebooks.copyForUser': {
		riskLevel: 'write',
		description: 'Invoke action copyNotebook.',
	},
	'notebooks.create': {
		riskLevel: 'write',
		description: 'Create notebook in OneNote using the documented API.',
	},
	'notebooks.createForGroup': {
		riskLevel: 'write',
		description: 'Create new navigation property to notebooks for groups.',
	},
	'notebooks.createForSite': {
		riskLevel: 'write',
		description: 'Create new navigation property to notebooks for sites.',
	},
	'notebooks.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to notebooks for users.',
	},
	'notebooks.get': {
		riskLevel: 'read',
		description: 'Get notebook in OneNote using the documented API.',
	},
	'notebooks.getForGroup': {
		riskLevel: 'read',
		description: 'Get notebooks from groups.',
	},
	'notebooks.getForSite': {
		riskLevel: 'read',
		description: 'Get notebooks from sites.',
	},
	'notebooks.getForUser': {
		riskLevel: 'read',
		description: 'Get notebooks from users.',
	},
	'notebooks.getFromWebUrl': {
		riskLevel: 'write',
		description: 'Invoke action getNotebookFromWebUrl.',
	},
	'notebooks.getFromWebUrlForUser': {
		riskLevel: 'write',
		description: 'Invoke action getNotebookFromWebUrl.',
	},
	'notebooks.list': {
		riskLevel: 'read',
		description: 'List notebooks in OneNote using the documented API.',
	},
	'notebooks.listForGroup': {
		riskLevel: 'read',
		description: 'Get notebooks from groups.',
	},
	'notebooks.listForSite': {
		riskLevel: 'read',
		description: 'Get notebooks from sites.',
	},
	'notebooks.listForUser': {
		riskLevel: 'read',
		description: 'Get notebooks from users.',
	},
	'notebooks.listRecent': {
		riskLevel: 'read',
		description: 'Invoke function getRecentNotebooks.',
	},
	'notebooks.listRecentForUser': {
		riskLevel: 'read',
		description: 'Invoke function getRecentNotebooks.',
	},
	'operations.get': {
		riskLevel: 'read',
		description: 'Get onenoteOperation.',
	},
	'operations.getForGroup': {
		riskLevel: 'read',
		description: 'Get operations from groups.',
	},
	'operations.getForSite': {
		riskLevel: 'read',
		description: 'Get operations from sites.',
	},
	'operations.getForUser': {
		riskLevel: 'read',
		description: 'Get operations from users.',
	},
	'pages.copyToSection': {
		riskLevel: 'write',
		description: 'Invoke action copyToSection.',
	},
	'pages.copyToSectionForGroup': {
		riskLevel: 'write',
		description: 'Invoke action copyToSection.',
	},
	'pages.copyToSectionForSite': {
		riskLevel: 'write',
		description: 'Invoke action copyToSection.',
	},
	'pages.copyToSectionForUser': {
		riskLevel: 'write',
		description: 'Invoke action copyToSection.',
	},
	'pages.create': {
		riskLevel: 'write',
		description: 'Create onenotePage in OneNote using the documented API.',
	},
	'pages.createForGroup': {
		riskLevel: 'write',
		description: 'Create new navigation property to pages for groups.',
	},
	'pages.createForSite': {
		riskLevel: 'write',
		description: 'Create new navigation property to pages for sites.',
	},
	'pages.createForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to pages for users.',
	},
	'pages.createInSection': {
		riskLevel: 'write',
		description: 'Create page in OneNote using the documented API.',
	},
	'pages.createInSectionForGroup': {
		riskLevel: 'write',
		description: 'Create new navigation property to pages for groups.',
	},
	'pages.createInSectionForSite': {
		riskLevel: 'write',
		description: 'Create new navigation property to pages for sites.',
	},
	'pages.createInSectionForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to pages for users.',
	},
	'pages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete page in OneNote using the documented API.',
	},
	'pages.deleteForGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property pages for groups.',
	},
	'pages.deleteForSite': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property pages for sites.',
	},
	'pages.deleteForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete navigation property pages for users.',
	},
	'pages.get': {
		riskLevel: 'read',
		description: 'Get page in OneNote using the documented API.',
	},
	'pages.getContent': {
		riskLevel: 'read',
		description: 'Get content for the navigation property pages from me.',
	},
	'pages.getContentForGroup': {
		riskLevel: 'read',
		description: 'Get content for the navigation property pages from groups.',
	},
	'pages.getContentForSite': {
		riskLevel: 'read',
		description: 'Get content for the navigation property pages from sites.',
	},
	'pages.getContentForUser': {
		riskLevel: 'read',
		description: 'Get content for the navigation property pages from users.',
	},
	'pages.getForGroup': {
		riskLevel: 'read',
		description: 'Get pages from groups.',
	},
	'pages.getForSite': {
		riskLevel: 'read',
		description: 'Get pages from sites.',
	},
	'pages.getForUser': {
		riskLevel: 'read',
		description: 'Get pages from users.',
	},
	'pages.list': {
		riskLevel: 'read',
		description: 'List onenotePages in OneNote using the documented API.',
	},
	'pages.listForGroup': {
		riskLevel: 'read',
		description: 'Get pages from groups.',
	},
	'pages.listForSite': {
		riskLevel: 'read',
		description: 'Get pages from sites.',
	},
	'pages.listForUser': {
		riskLevel: 'read',
		description: 'Get pages from users.',
	},
	'pages.listInSection': {
		riskLevel: 'read',
		description: 'List pages in OneNote using the documented API.',
	},
	'pages.listInSectionForGroup': {
		riskLevel: 'read',
		description: 'Get pages from groups.',
	},
	'pages.listInSectionForSite': {
		riskLevel: 'read',
		description: 'Get pages from sites.',
	},
	'pages.listInSectionForUser': {
		riskLevel: 'read',
		description: 'Get pages from users.',
	},
	'pages.updateContent': {
		riskLevel: 'write',
		description: 'Edit the HTML content of a OneNote page.',
	},
	'pages.updateContentForGroup': {
		riskLevel: 'write',
		description: 'Edit the HTML content of a OneNote page.',
	},
	'pages.updateContentForSite': {
		riskLevel: 'write',
		description: 'Edit the HTML content of a OneNote page.',
	},
	'pages.updateContentForUser': {
		riskLevel: 'write',
		description: 'Edit the HTML content of a OneNote page.',
	},
	'resources.download': {
		riskLevel: 'read',
		description: 'Get resource in OneNote using the documented API.',
	},
	'resources.downloadForGroup': {
		riskLevel: 'read',
		description:
			'Get content for the navigation property resources from groups.',
	},
	'resources.downloadForSite': {
		riskLevel: 'read',
		description:
			'Get content for the navigation property resources from sites.',
	},
	'resources.downloadForUser': {
		riskLevel: 'read',
		description:
			'Get content for the navigation property resources from users.',
	},
	'sectionGroups.createInNotebook': {
		riskLevel: 'write',
		description: 'Create sectionGroup in OneNote using the documented API.',
	},
	'sectionGroups.createInNotebookForGroup': {
		riskLevel: 'write',
		description: 'Create new navigation property to sectionGroups for groups.',
	},
	'sectionGroups.createInNotebookForSite': {
		riskLevel: 'write',
		description: 'Create new navigation property to sectionGroups for sites.',
	},
	'sectionGroups.createInNotebookForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to sectionGroups for users.',
	},
	'sectionGroups.get': {
		riskLevel: 'read',
		description: 'Get sectionGroup in OneNote using the documented API.',
	},
	'sectionGroups.getForGroup': {
		riskLevel: 'read',
		description: 'Get sectionGroups from groups.',
	},
	'sectionGroups.getForSite': {
		riskLevel: 'read',
		description: 'Get sectionGroups from sites.',
	},
	'sectionGroups.getForUser': {
		riskLevel: 'read',
		description: 'Get sectionGroups from users.',
	},
	'sectionGroups.list': {
		riskLevel: 'read',
		description: 'List sectionGroups in OneNote using the documented API.',
	},
	'sectionGroups.listForGroup': {
		riskLevel: 'read',
		description: 'Get sectionGroups from groups.',
	},
	'sectionGroups.listForSite': {
		riskLevel: 'read',
		description: 'Get sectionGroups from sites.',
	},
	'sectionGroups.listForUser': {
		riskLevel: 'read',
		description: 'Get sectionGroups from users.',
	},
	'sectionGroups.listInNotebook': {
		riskLevel: 'read',
		description: 'List sectionGroups in OneNote using the documented API.',
	},
	'sectionGroups.listInNotebookForGroup': {
		riskLevel: 'read',
		description: 'Get sectionGroups from groups.',
	},
	'sectionGroups.listInNotebookForSite': {
		riskLevel: 'read',
		description: 'Get sectionGroups from sites.',
	},
	'sectionGroups.listInNotebookForUser': {
		riskLevel: 'read',
		description: 'Get sectionGroups from users.',
	},
	'sectionGroups.listInSectionGroup': {
		riskLevel: 'read',
		description: 'List sectionGroups in OneNote using the documented API.',
	},
	'sectionGroups.listInSectionGroupForGroup': {
		riskLevel: 'read',
		description: 'Get sectionGroups from groups.',
	},
	'sectionGroups.listInSectionGroupForSite': {
		riskLevel: 'read',
		description: 'Get sectionGroups from sites.',
	},
	'sectionGroups.listInSectionGroupForUser': {
		riskLevel: 'read',
		description: 'Get sectionGroups from users.',
	},
	'sections.copyToNotebook': {
		riskLevel: 'write',
		description: 'Invoke action copyToNotebook.',
	},
	'sections.copyToNotebookForGroup': {
		riskLevel: 'write',
		description: 'Invoke action copyToNotebook.',
	},
	'sections.copyToNotebookForSite': {
		riskLevel: 'write',
		description: 'Invoke action copyToNotebook.',
	},
	'sections.copyToNotebookForUser': {
		riskLevel: 'write',
		description: 'Invoke action copyToNotebook.',
	},
	'sections.copyToSectionGroup': {
		riskLevel: 'write',
		description: 'Invoke action copyToSectionGroup.',
	},
	'sections.copyToSectionGroupForGroup': {
		riskLevel: 'write',
		description: 'Invoke action copyToSectionGroup.',
	},
	'sections.copyToSectionGroupForSite': {
		riskLevel: 'write',
		description: 'Invoke action copyToSectionGroup.',
	},
	'sections.copyToSectionGroupForUser': {
		riskLevel: 'write',
		description: 'Invoke action copyToSectionGroup.',
	},
	'sections.createInNotebook': {
		riskLevel: 'write',
		description: 'Create section in OneNote using the documented API.',
	},
	'sections.createInNotebookForGroup': {
		riskLevel: 'write',
		description: 'Create new navigation property to sections for groups.',
	},
	'sections.createInNotebookForSite': {
		riskLevel: 'write',
		description: 'Create new navigation property to sections for sites.',
	},
	'sections.createInNotebookForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to sections for users.',
	},
	'sections.createInSectionGroup': {
		riskLevel: 'write',
		description: 'Create section in OneNote using the documented API.',
	},
	'sections.createInSectionGroupForGroup': {
		riskLevel: 'write',
		description: 'Create new navigation property to sections for groups.',
	},
	'sections.createInSectionGroupForSite': {
		riskLevel: 'write',
		description: 'Create new navigation property to sections for sites.',
	},
	'sections.createInSectionGroupForUser': {
		riskLevel: 'write',
		description: 'Create new navigation property to sections for users.',
	},
	'sections.get': {
		riskLevel: 'read',
		description: 'Get section in OneNote using the documented API.',
	},
	'sections.getForGroup': {
		riskLevel: 'read',
		description: 'Get sections from groups.',
	},
	'sections.getForSite': {
		riskLevel: 'read',
		description: 'Get sections from sites.',
	},
	'sections.getForUser': {
		riskLevel: 'read',
		description: 'Get sections from users.',
	},
	'sections.list': {
		riskLevel: 'read',
		description: 'List sections in OneNote using the documented API.',
	},
	'sections.listForGroup': {
		riskLevel: 'read',
		description: 'Get sections from groups.',
	},
	'sections.listForSite': {
		riskLevel: 'read',
		description: 'Get sections from sites.',
	},
	'sections.listForUser': {
		riskLevel: 'read',
		description: 'Get sections from users.',
	},
	'sections.listInNotebook': {
		riskLevel: 'read',
		description: 'List sections in OneNote using the documented API.',
	},
	'sections.listInNotebookForGroup': {
		riskLevel: 'read',
		description: 'Get sections from groups.',
	},
	'sections.listInNotebookForSite': {
		riskLevel: 'read',
		description: 'Get sections from sites.',
	},
	'sections.listInNotebookForUser': {
		riskLevel: 'read',
		description: 'Get sections from users.',
	},
	'sections.listInSectionGroup': {
		riskLevel: 'read',
		description: 'List sections in OneNote using the documented API.',
	},
	'sections.listInSectionGroupForGroup': {
		riskLevel: 'read',
		description: 'Get sections from groups.',
	},
	'sections.listInSectionGroupForSite': {
		riskLevel: 'read',
		description: 'Get sections from sites.',
	},
	'sections.listInSectionGroupForUser': {
		riskLevel: 'read',
		description: 'Get sections from users.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof onenoteEndpointsNested>;
