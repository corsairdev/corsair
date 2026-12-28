import type { Route } from '../transport';

// https://devdocs.instapage.com/
export const routes = {
	'workspaces.list': {
		method: 'GET',
		path: '/workspaces',
		query: ['page', 'name'],
		riskLevel: 'read',
		description:
			'List the workspaces the API key can reach, with the role in each: owner, manager, editor or viewer. Almost every other call needs the ID of one.',
	},
	'workspaces.create': {
		method: 'POST',
		path: '/workspaces',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an empty workspace. The name has to be new among the workspaces of the owner, and the plan limits how many there can be.',
	},
	'workspaces.get': {
		method: 'GET',
		path: '/workspaces/{workspaceId}',
		riskLevel: 'read',
		description: 'Get one workspace: its name, its owner and your role in it.',
	},
	'workspaces.rename': {
		method: 'PATCH',
		path: '/workspaces/{workspaceId}',
		body: 'json',
		riskLevel: 'write',
		description: 'Give a workspace another name.',
	},
	'teamMembers.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/team-members',
		riskLevel: 'read',
		description:
			'List the people of a workspace with their email, role, invitation and last login. A name shows after the invitation is accepted. The list comes in one piece.',
	},
	'teamMembers.invite': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/team-members',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Invite people to a workspace by email and give each a role. The plan limits how many members there can be. Only the owner and managers can invite.',
	},
	'teamMembers.update': {
		method: 'PUT',
		path: '/workspaces/{workspaceId}/team-members',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Change the role of people in a workspace, and whose plan their API calls count for. The role of the owner cannot change.',
	},
	'teamMembers.remove': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/team-members',
		body: 'json',
		empty: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Take people out of a workspace. They lose access to it. With your own address in the list you leave the workspace yourself. The owner cannot be removed.',
	},
	'pages.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages',
		query: [
			'page',
			'isDeleted',
			'publishStatus',
			'publishMethod',
			'publishedAfter',
			'publishedBefore',
			'createdAfter',
			'createdBefore',
			'updatedAfter',
			'updatedBefore',
			'withGroupId',
		],
		riskLevel: 'read',
		description:
			'List the landing pages of a workspace with their address and whether they are published. Filter by state, way of publishing, group and dates. Dates are in seconds since 1970.',
	},
	'pages.get': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}',
		riskLevel: 'read',
		description:
			'Get one landing page: title, address, state, group and dates.',
	},
	'pages.setGroup': {
		method: 'PATCH',
		path: '/workspaces/{workspaceId}/pages/{pageId}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Put a page in a group of its workspace, or take it out of its group.',
	},
	'pages.delete': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/pages/{pageId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a page with its personalizations. A live page goes offline at once. The API cannot bring it back. In Instapage itself a person can restore it for three days. Running experiments on it have to be stopped first.',
	},
	'pages.search': {
		method: 'GET',
		path: '/pages/search',
		query: ['page', 'id', 'title', 'url'],
		riskLevel: 'read',
		description:
			'Find landing pages in all workspaces by ID, title or address.',
	},
	'pages.publish': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/pages/{pageId}/publication',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Put the newest version of a page live that is not live yet. For a live page use pages.changeUrl. The newest one can be a version someone else saved after you looked: pages.listVersions shows it. A planned publishing or unpublishing is dropped, and the plan limits how many pages are live. Before that, the plugin looks whether another page is at this address and stops if so. It sees only landing pages the API key can reach. Instapage only accepts the request: read pages.get until publishStatus is published and url is the address before you say that the page is live.',
	},
	'pages.changeUrl': {
		method: 'PUT',
		path: '/workspaces/{workspaceId}/pages/{pageId}/publication',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Move a live page to another address, or bring its saved changes live at the same one. Both put the newest saved version live, so look at it first with pages.preview. With a new address the page no longer opens at the old one. The page has to be published and without a running experiment. Before that, the plugin looks whether another page is at this address and stops if so. It sees only landing pages the API key can reach. Instapage only accepts the request: read pages.get until publishStatus is published and url is the address before you say that it is done.',
	},
	'pages.unpublish': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/pages/{pageId}/publication',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take a live page offline, with all its personalized experiences. Visitors can no longer open it. A planned publishing or unpublishing of the page is dropped.',
	},
	'pages.create': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/pages/json',
		body: 'json',
		riskLevel: 'write',
		description:
			'Make a new page from Instapage JSON, such as the content of pages.getContent. It is not live until it is published. Nobody gets an email about its leads yet: set that with leadNotifications.addRecipients, and check its integrations, such as a CRM, in Instapage before it goes live. AMP pages cannot be made this way, and trial accounts and viewers cannot use it.',
	},
	'pages.getContent': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/json',
		riskLevel: 'read',
		description:
			'Get the whole content of a page as Instapage JSON: every variation with its blocks and elements. Use it to copy, change or keep a page. The version for phones can be an item of its own. Not for AMP pages. Trial accounts and viewers cannot use it.',
	},
	'pages.updateContent': {
		method: 'PATCH',
		path: '/workspaces/{workspaceId}/pages/{pageId}/json',
		body: 'json',
		riskLevel: 'write',
		description:
			'Save changed content as a new version of a page. Visitors see it only after pages.publish, or pages.changeUrl for a live page. The plugin stops if a publishing of the page is planned, since that could bring the new version live. Each item you send replaces the one with the same id as a whole, the others stay. The version for phones can be an item of its own, so change that too. Keep the reply of pages.getContent first: the API shows older versions only as a preview.',
	},
	'pages.listVersions': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/versions',
		query: ['page', 'perPage'],
		riskLevel: 'read',
		description:
			'List the saved versions of a page, newest first, with which one is live. Archived ones are in it too.',
	},
	'pages.listVariations': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/variations',
		query: ['version'],
		riskLevel: 'read',
		description:
			'List the A/B variations of a page with their names, which one is the control and which are paused. Instapage allows 5 of these calls a minute for each IP address, which other people can share.',
	},
	'pages.preview': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/preview',
		query: ['version', 'variation'],
		reply: 'text',
		accept: 'text/html',
		riskLevel: 'read',
		description:
			'Get a saved version of a page as finished HTML, without publishing it. Nothing changes. The HTML can be long. Instapage allows 5 previews a minute for each IP address, together with pages.previewContent, and other people can share that address.',
	},
	'pages.previewContent': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/pages/{pageId}/preview',
		body: 'json',
		reply: 'text',
		accept: 'text/html',
		riskLevel: 'read',
		description:
			'Get the HTML that changed content would give, before saving it with pages.updateContent. Nothing is saved. The content can be up to 5 MB. Instapage allows 5 previews a minute for each IP address, together with pages.preview, and other people can share that address.',
	},
	'pages.getSeo': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/seo',
		riskLevel: 'read',
		description:
			'Get what search engines see of a page: title, description, keywords, main address, icon, Schema.org markup and whether it is hidden from them.',
	},
	'pages.updateSeo': {
		method: 'PATCH',
		path: '/workspaces/{workspaceId}/pages/{pageId}/seo',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change what search engines see of a page. Only the values you give change, and the old ones are not kept. They go live when the page is published again: pages.publish, or pages.changeUrl for a live page. A planned publishing does it too. If one value is not accepted, none is saved.',
	},
	'groups.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/groups',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the groups of a workspace, which are the folders for its pages, with the IDs of the pages in each.',
	},
	'groups.create': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/groups',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an empty group for pages. Its name has to be new in the workspace.',
	},
	'groups.rename': {
		method: 'PUT',
		path: '/workspaces/{workspaceId}/groups/{groupId}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Give a group another name.',
	},
	'groups.delete': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/groups/{groupId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete an empty group. Instapage refuses one that still has pages.',
	},
	'personalizations.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/personalizations',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the personalized experiences of a page with their own addresses. The default one is marked.',
	},
	'collections.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/collections',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the collections of a workspace. A collection is one template with many pages that fill its placeholders.',
	},
	'collections.get': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/collections/{collectionId}',
		riskLevel: 'read',
		description:
			'Get one collection with its placeholders and their default values. A new page in it fills these.',
	},
	'collections.listPages': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/collections/{collectionId}/collection-pages',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the pages of a collection with their address and state: not_published, published or published_has_changes.',
	},
	'collections.createPage': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/collections/{collectionId}/collection-pages',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a page to a collection and fill its placeholders. It is not live until collections.publishPage.',
	},
	'collections.publishPage': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/collections/{collectionId}/collection-pages/{collectionPageId}/publication',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Put a page of a collection live. Instapage only accepts the request: read collections.listPages until its status is published before you say that it is live.',
	},
	'collections.unpublishPage': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/collections/{collectionId}/collection-pages/{collectionPageId}/publication',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Take a page of a collection offline. Instapage only accepts the request: read collections.listPages until its status is not_published before you say that it is offline.',
	},
	'collections.deletePage': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/collections/{collectionId}/collection-pages/{collectionPageId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a page from a collection for good. If it is live, it goes offline.',
	},
	'experiments.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/experiments',
		query: ['status[]', 'page'],
		riskLevel: 'read',
		description:
			'List the A/B and AI experiments of a workspace with their page, state and dates.',
	},
	'analytics.get': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/analytics',
		body: 'json',
		riskLevel: 'read',
		description:
			'Count the visits, conversions and leads of pages over time, split by page or variation. Dates are UTC, in seconds since 1970.',
	},
	'submissions.list': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/submissions',
		body: 'json',
		riskLevel: 'read',
		description:
			'Read what visitors sent through the forms of your pages, with the page, the variation and the time. This is personal data. 100 come at once: give meta.nextPageToken back as nextPageToken for more, until it is null.',
	},
	'leadNotifications.get': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/pages/{pageId}/lead-notifications',
		riskLevel: 'read',
		description:
			'Get who receives an email for each new lead of a page, and how that email looks. pending is a person who has not confirmed yet, unsubscribed is one who stopped the emails. A personalized experience can have its own setup in Instapage.',
	},
	'leadNotifications.replace': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/pages/{pageId}/lead-notifications',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Set the lead emails of a page as a whole. What you leave out is lost, so use leadNotifications.update for a single value. People outside the workspace get an email to confirm first.',
	},
	'leadNotifications.update': {
		method: 'PUT',
		path: '/workspaces/{workspaceId}/pages/{pageId}/lead-notifications',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Change single values of the lead emails of a page. The others stay. How the email looks can change only while isBranded is true. The list of recipients is replaced as a whole: use leadNotifications.addRecipients or leadNotifications.removeRecipients to change it one by one.',
	},
	'leadNotifications.addRecipients': {
		method: 'PUT',
		path: '/workspaces/{workspaceId}/pages/{pageId}/lead-notifications/recipients',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Add people who get an email for each new lead of a page. The emails hold what the visitor sent. People outside the workspace get an email to confirm first.',
	},
	'leadNotifications.removeRecipients': {
		method: 'DELETE',
		path: '/workspaces/{workspaceId}/pages/{pageId}/lead-notifications/recipients',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stop the lead emails of a page for these people. Someone outside the workspace has to confirm again to come back.',
	},
	'leadNotifications.sendTest': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/pages/{pageId}/lead-notifications/test',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Send a test of the lead email of a page to the address of your own Instapage account, never to the recipients. Instapage allows 10 an hour for each workspace.',
	},
	'domains.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/domains',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the own domains of a workspace, with their connection, certificate and page for a wrong address.',
	},
	'images.listFolders': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/assets/images/folders',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the image folders of a workspace. Nothing can be uploaded to one that is readOnly.',
	},
	'images.list': {
		method: 'GET',
		path: '/workspaces/{workspaceId}/assets/images/folders/{folderId}/items',
		query: ['page'],
		riskLevel: 'read',
		description:
			'List the images in a folder with their address and alternative text. An address that starts with // needs https: in front.',
	},
	'images.upload': {
		method: 'POST',
		path: '/workspaces/{workspaceId}/assets/images/folders/{folderId}/items',
		body: 'multipart',
		files: ['image'],
		riskLevel: 'write',
		description:
			'Add an image to a folder of a workspace, for use on pages and in collections.',
	},
} as const satisfies Record<string, Route>;
