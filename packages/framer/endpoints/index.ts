import * as run from './operations';

export const framerEndpointsNested = {
	workspaces: { list: run.workspacesList },
	projects: {
		list: run.projectsList,
		get: run.projectsGet,
		create: run.projectsCreate,
		rename: run.projectsRename,
	},
	site: { update: run.siteUpdate },
	pages: {
		list: run.pagesList,
		get: run.pagesGet,
		create: run.pagesCreate,
		update: run.pagesUpdate,
		delete: run.pagesDelete,
		screenshot: run.pagesScreenshot,
	},
	text: { search: run.textSearch, replace: run.textReplace },
	collections: {
		list: run.collectionsList,
		get: run.collectionsGet,
		create: run.collectionsCreate,
		addFields: run.collectionsAddFields,
		delete: run.collectionsDelete,
	},
	items: {
		list: run.itemsList,
		get: run.itemsGet,
		create: run.itemsCreate,
		update: run.itemsUpdate,
		delete: run.itemsDelete,
	},
	publishing: {
		status: run.publishingStatus,
		getVersion: run.publishingGetVersion,
		publish: run.publishingPublish,
		deploy: run.publishingDeploy,
		unpublish: run.publishingUnpublish,
		setStaging: run.publishingSetStaging,
	},
	branches: {
		list: run.branchesList,
		getChanges: run.branchesGetChanges,
		create: run.branchesCreate,
		merge: run.branchesMerge,
		delete: run.branchesDelete,
	},
	redirects: {
		list: run.redirectsList,
		create: run.redirectsCreate,
		update: run.redirectsUpdate,
		delete: run.redirectsDelete,
	},
	customCode: {
		list: run.customCodeList,
		create: run.customCodeCreate,
		update: run.customCodeUpdate,
		delete: run.customCodeDelete,
	},
	code: {
		list: run.codeList,
		read: run.codeRead,
		search: run.codeSearch,
		create: run.codeCreate,
		update: run.codeUpdate,
		delete: run.codeDelete,
	},
	comments: { list: run.commentsList, resolve: run.commentsResolve },
	members: {
		list: run.membersList,
		add: run.membersAdd,
		update: run.membersUpdate,
		remove: run.membersRemove,
	},
	domains: {
		list: run.domainsList,
		add: run.domainsAdd,
		remove: run.domainsRemove,
	},
	analytics: {
		overview: run.analyticsOverview,
		query: run.analyticsQuery,
		listFunnels: run.analyticsListFunnels,
		getFunnel: run.analyticsGetFunnel,
		getAbTest: run.analyticsGetAbTest,
	},
	assets: { upload: run.assetsUpload },
	docs: { read: run.docsRead },
	programs: { read: run.programsRead, run: run.programsRun },
} as const;

export * from './types';
