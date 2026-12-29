// https://guides.rubygems.org/rubygems-org-api/
export const routes = {
	'gems.get': {
		path: '/api/v1/gems/{name}.json',
		method: 'GET',
		auth: false,
		description:
			'Read gem metadata, dependencies, licensing and project links.',
		riskLevel: 'read',
	},
	'gems.search': {
		path: '/api/v1/search.json',
		method: 'GET',
		auth: false,
		description: 'Search the registry in pages of 30. Stop at an empty page.',
		riskLevel: 'read',
	},
	'gems.autocomplete': {
		path: '/api/v1/search/autocomplete',
		method: 'GET',
		auth: false,
		description: 'Suggest gem names matching a query.',
		riskLevel: 'read',
	},
	'gems.reverseDependencies': {
		path: '/api/v1/gems/{name}/reverse_dependencies.json',
		method: 'GET',
		auth: false,
		description:
			'List gems that depend on this gem. Filter by runtime or development dependency.',
		riskLevel: 'read',
	},
	'gems.mine': {
		path: '/api/v1/gems.json',
		method: 'GET',
		auth: true,
		description:
			'List the gems owned by the API key account. Requires index_rubygems.',
		riskLevel: 'read',
	},
	'versions.list': {
		path: '/api/v1/versions/{name}.json',
		method: 'GET',
		auth: false,
		description:
			'List published versions, platforms, Ruby requirements and download counts.',
		riskLevel: 'read',
	},
	'versions.latest': {
		path: '/api/v1/versions/{name}/latest.json',
		method: 'GET',
		auth: false,
		description:
			'Look up the latest version. RubyGems returns unknown when no release exists.',
		riskLevel: 'read',
	},
	'versions.get': {
		path: '/api/v2/rubygems/{name}/versions/{version}.json',
		method: 'GET',
		auth: false,
		description:
			'Get release details for a version and optional platform or Ruby ABI.',
		riskLevel: 'read',
	},
	'versions.contents': {
		path: '/api/v2/rubygems/{name}/versions/{version}/contents.json',
		method: 'GET',
		auth: false,
		description:
			'Read a file manifest with SHA-256 checksums. Older releases may have no manifest.',
		riskLevel: 'read',
	},
	'versions.attestations': {
		path: '/api/v1/attestations/{full_name}.json',
		method: 'GET',
		auth: false,
		description:
			'Get the Sigstore bundles attached to a release. This retrieves the published data without verifying it.',
		riskLevel: 'read',
	},
	'versions.reverseDependencies': {
		path: '/api/v1/versions/{name}/reverse_dependencies.json',
		method: 'GET',
		auth: false,
		description:
			'Find the full names of published releases that depend on a gem.',
		riskLevel: 'read',
	},
	'versions.timeframe': {
		path: '/api/v1/timeframe_versions.json',
		method: 'GET',
		auth: false,
		description:
			'List releases within seven days, in pages of 30. Supply ISO timestamps with a timezone.',
		riskLevel: 'read',
	},
	'downloads.total': {
		path: '/api/v1/downloads.json',
		method: 'GET',
		auth: false,
		description: 'Read the download count for the registry.',
		riskLevel: 'read',
	},
	'downloads.version': {
		path: '/api/v1/downloads/{full_name}.json',
		method: 'GET',
		auth: false,
		description: 'Compare a release download count with the total for its gem.',
		riskLevel: 'read',
	},
	'downloads.top': {
		path: '/api/v1/downloads/all.json',
		method: 'GET',
		auth: false,
		description: 'List the 50 most downloaded versions with download counts.',
		riskLevel: 'read',
	},
	'owners.list': {
		path: '/api/v1/gems/{name}/owners.json',
		method: 'GET',
		auth: false,
		description: 'List gem owners and maintainers.',
		riskLevel: 'read',
	},
	'owners.gems': {
		path: '/api/v1/owners/{handle}/gems.json',
		method: 'GET',
		auth: false,
		description: 'List gems for an owner handle or numeric ID.',
		riskLevel: 'read',
	},
	'profiles.get': {
		path: '/api/v1/profiles/{handle}.json',
		method: 'GET',
		auth: false,
		description: 'Read a public account profile by handle or numeric ID.',
		riskLevel: 'read',
	},
	'activity.latest': {
		path: '/api/v1/activity/latest.json',
		method: 'GET',
		auth: false,
		description: 'List 50 gems added to RubyGems.org for the first time.',
		riskLevel: 'read',
	},
	'activity.updated': {
		path: '/api/v1/activity/just_updated.json',
		method: 'GET',
		auth: false,
		description: 'List 50 gems with recent updates.',
		riskLevel: 'read',
	},
	'subscriptions.list': {
		path: '/api/v1/web_hooks.json',
		method: 'GET',
		auth: true,
		description:
			'List webhook failure counts grouped by gem. Receiver URLs stay private.',
		riskLevel: 'read',
	},
	'subscriptions.create': {
		path: '/api/v1/web_hooks',
		method: 'POST',
		auth: true,
		description:
			'Register an HTTPS endpoint for gem pushes. An asterisk subscribes to every gem.',
		riskLevel: 'destructive',
	},
	'subscriptions.remove': {
		path: '/api/v1/web_hooks/remove',
		method: 'DELETE',
		auth: true,
		description: 'Remove a subscription by gem name and exact receiver URL.',
		riskLevel: 'destructive',
	},
	'subscriptions.fire': {
		path: '/api/v1/web_hooks/fire',
		method: 'POST',
		auth: true,
		description:
			'Send a test notification to an HTTPS receiver. RubyGems may deliver the test and then return HTTP 500. Check the receiver before retrying to avoid duplicate actions.',
		riskLevel: 'destructive',
	},
} as const;
export function requiresKey(id: string) {
	return !Object.hasOwn(routes, id) || routes[id as keyof typeof routes].auth;
}
