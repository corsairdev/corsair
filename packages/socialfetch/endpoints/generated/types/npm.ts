// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Contributor = {
	name?: string | null;
	url?: string | null;
	githubUsername?: string | null;
};
export type Dependent = {
	name?: string | null;
	description?: string | null;
	version?: string | null;
	distTags?: Record<string, string> | null;
	maintainers?: Array<string> | null;
	publisher?: {
		username?: string | null;
	} | null;
	lastPublish?: {
		username?: string | null;
		at?: string | null;
	} | null;
	publishedAt?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	types?: {
		typescript?: {
			bundled?: string | null;
			package?: string | null;
		} | null;
	} | null;
	isHighImpact?: boolean | null;
};
export type Dist = {
	tarballUrl?: string | null;
	shasum?: string | null;
	integrity?: string | null;
	fileCount?: number | null;
	unpackedSize?: number | null;
	signatures?: Array<{
		keyid?: string | null;
		sig?: string | null;
	}> | null;
};
export type Entrypoint = {
	main?: string | null;
	module?: string | null;
	types?: string | null;
	type?: string | null;
	exports?: string | Array<unknown> | Record<string, unknown> | unknown | null;
};
export type Org = {
	name?: string | null;
	type?: 'user' | 'org' | (string & {}) | null;
	fullName?: string | null;
	githubUsername?: string | null;
	description?: string | null;
	requiresTwoFactor?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	orgs?: Array<Record<string, unknown>> | null;
	packagesTotal?: number | null;
};
export type Package = {
	name?: string | null;
	scope?: string | null;
	version?: string | null;
	description?: string | null;
	keywords?: Array<string> | null;
	license?:
		| string
		| {
				type?: string | null;
				url?: string | null;
		  }
		| unknown
		| null;
	homepage?: string | null;
	bugsUrl?: string | null;
	repository?: {
		type?: string | null;
		url?: string | null;
		directory?: string | null;
	} | null;
	author?: {
		name?: string | null;
		url?: string | null;
	} | null;
	contributors?: Array<Contributor> | null;
	maintainers?: Array<{
		username?: string | null;
	}> | null;
	publisher?: Publisher | null;
	funding?: Array<{
		type?: string | null;
		url?: string | null;
	}> | null;
	deprecated?: string | null;
	hasInstallScript?: boolean | null;
	bin?: Record<string, string> | null;
	entrypoints?: Entrypoint | null;
	files?: Array<string> | null;
	sideEffects?: boolean | null;
	engines?: Record<string, string> | null;
	os?: Array<string> | null;
	cpu?: Array<string> | null;
	workspaces?: Array<string> | null;
	scripts?: Record<string, string> | null;
	dependencies?: Record<string, string> | null;
	devDependencies?: Record<string, string> | null;
	peerDependencies?: Record<string, string> | null;
	peerDependenciesMeta?: Record<string, Record<string, unknown>> | null;
	optionalDependencies?: Record<string, string> | null;
	bundleDependencies?: Array<string> | boolean | unknown | null;
	dist?: Dist | null;
	provenance?: {
		available?: boolean | null;
		predicateType?: string | null;
	} | null;
	gitHead?: string | null;
	publishedWith?: {
		node?: string | null;
		npm?: string | null;
	} | null;
	types?: 'bundled' | 'definitelyTyped' | (string & {}) | null | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	page?: number | null;
	perPage?: number | null;
	total?: number | null;
};
export type Publisher = {
	username?: string | null;
	trustedPublisher?: {
		id?: string | null;
		oidcConfigId?: string | null;
	} | null;
	approver?: {
		username?: string | null;
	} | null;
};
export type Version = {
	version?: string | null;
	publishedAt?: string | null;
	deprecated?: string | null;
	hasProvenance?: boolean | null;
	integrity?: string | null;
	unpackedSize?: number | null;
	fileCount?: number | null;
};
export type NpmInputs = {
	'npm.getDownloads': {
		name?: string;
		period?: 'last-day' | 'last-week' | 'last-month' | 'last-year';
		from?: string;
		to?: string;
		granularity?: 'total' | 'daily';
	};
	'npm.getOrg': {
		name: string;
	};
	'npm.getPackage': {
		name: string;
	};
	'npm.getPackageDetails': {
		name: string;
	};
	'npm.getPackagesDownloads': {
		names: Array<string> | string;
		period?: 'last-day' | 'last-week' | 'last-month' | 'last-year';
		from?: string;
		to?: string;
		granularity?: 'total' | 'daily';
	};
	'npm.getProvenance': {
		name: string;
		version?: string;
		include?: 'raw';
	};
	'npm.getUser': {
		username: string;
	};
	'npm.getVersion': {
		name: string;
		version: string;
	};
	'npm.getVersionDownloads': {
		name: string;
	};
	'npm.listAdvisories': {
		name: string;
		version?: 'all' | string;
	};
	'npm.listDependents': {
		name: string;
		page?: number;
		cursor?: string;
	};
	'npm.listOrgPackages': {
		name: string;
		page?: number;
		cursor?: string;
	};
	'npm.listRegistryChanges': {
		since?: number | null;
		limit?: number;
		cursor?: string;
	};
	'npm.listRegistryPackages': {
		after?: string;
		limit?: number;
		cursor?: string;
	};
	'npm.listRegistryRecent': Record<string, never>;
	'npm.listUserPackages': {
		username: string;
		page?: number;
		cursor?: string;
	};
	'npm.listVersions': {
		name: string;
		limit?: number;
		cursor?: string;
	};
	'npm.search': {
		query: string;
		sort?: 'optimal' | 'popularity' | 'quality' | 'maintenance';
		quality?: number | null;
		popularity?: number | null;
		maintenance?: number | null;
		limit?: number;
		page?: number;
		cursor?: string;
	};
};
export type NpmOutputs = {
	'npm.getDownloads': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		granularity?: 'total' | 'daily' | (string & {}) | null;
		total?: number | null;
		start?: string | null;
		end?: string | null;
		days?: Array<{
			day?: string | null;
			downloads?: number | null;
		}> | null;
		clamped?: boolean | null;
	}>;
	'npm.getOrg': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		org?: Org | null;
	}>;
	'npm.getPackage': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		distTags?: Record<string, string> | null;
		latestVersion?: string | null;
		package?: Package | null;
		downloads?: {
			weekly?: number | null;
			start?: string | null;
			end?: string | null;
		} | null;
		complete?: boolean | null;
		missing?: Array<string> | null;
	}>;
	'npm.getPackageDetails': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		package?: {
			name?: string | null;
			scope?: string | null;
			version?: string | null;
			description?: string | null;
			keywords?: Array<string> | null;
			license?:
				| string
				| {
						type?: string | null;
						url?: string | null;
				  }
				| unknown
				| null;
			homepage?: string | null;
			bugsUrl?: string | null;
			repository?: {
				type?: string | null;
				url?: string | null;
				directory?: string | null;
			} | null;
			author?: {
				name?: string | null;
				url?: string | null;
			} | null;
			contributors?: Array<Contributor> | null;
			maintainers?: Array<{
				username?: string | null;
			}> | null;
			publisher?: Publisher | null;
			funding?: Array<{
				type?: string | null;
				url?: string | null;
			}> | null;
			deprecated?: string | null;
			hasInstallScript?: boolean | null;
			bin?: Record<string, string> | null;
			entrypoints?: Entrypoint | null;
			files?: Array<string> | null;
			sideEffects?: boolean | null;
			engines?: Record<string, string> | null;
			os?: Array<string> | null;
			cpu?: Array<string> | null;
			workspaces?: Array<string> | null;
			scripts?: Record<string, string> | null;
			dependencies?: Record<string, string> | null;
			devDependencies?: Record<string, string> | null;
			peerDependencies?: Record<string, string> | null;
			peerDependenciesMeta?: Record<string, Record<string, unknown>> | null;
			optionalDependencies?: Record<string, string> | null;
			bundleDependencies?: Array<string> | boolean | unknown | null;
			dist?: Dist | null;
			provenance?: {
				available?: boolean | null;
				predicateType?: string | null;
			} | null;
			gitHead?: string | null;
			publishedWith?: {
				node?: string | null;
				npm?: string | null;
			} | null;
			types?: 'bundled' | 'definitelyTyped' | (string & {}) | null | null;
			distTags?: Record<string, string> | null;
			latestVersion?: string | null;
			createdAt?: string | null;
			modifiedAt?: string | null;
			starCount?: number | null;
			readme?: string | null;
			readmeFilename?: string | null;
			versionCount?: number | null;
			unpublished?: {
				at?: string | null;
				versions?: Array<string> | null;
			} | null;
			dependentsCount?: number | null;
			downloads?: {
				weekly?: Array<{
					from?: string | null;
					to?: string | null;
					downloads?: number | null;
				}> | null;
			} | null;
			lastPublish?: {
				username?: string | null;
				at?: string | null;
			} | null;
			isSecurityPlaceholder?: boolean | null;
			versions?: Array<Version> | null;
		} | null;
		complete?: boolean | null;
		missing?: Array<string> | null;
	}>;
	'npm.getPackagesDownloads': SocialfetchResult<{
		results?: Array<{
			name?: string | null;
			status?: 'found' | 'not_found' | 'unavailable' | (string & {}) | null;
			start?: string | null;
			end?: string | null;
			total?: number | null;
			days?: Array<{
				day?: string | null;
				downloads?: number | null;
			}> | null;
		}> | null;
		summary?: {
			requested?: number | null;
			found?: number | null;
			notFound?: number | null;
			unavailable?: number | null;
		} | null;
		page?: Page | null;
	}>;
	'npm.getProvenance': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		version?: string | null;
		attestations?: Array<{
			kind?: 'publish' | 'slsa-provenance' | 'unknown' | (string & {}) | null;
			predicateType?: string | null;
			subject?: {
				purl?: string | null;
				sha512?: string | null;
			} | null;
			source?: {
				repositoryUrl?: string | null;
				workflowPath?: string | null;
				ref?: string | null;
				commit?: string | null;
				event?: string | null;
				repositoryId?: string | null;
				ownerId?: string | null;
			} | null;
			builder?: string | null;
			runUrl?: string | null;
			transparencyLog?: {
				logIndex?: number | null;
				integratedAt?: string | null;
			} | null;
			raw?: Record<string, unknown> | null;
		}> | null;
	}>;
	'npm.getUser': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		user?: Org | null;
	}>;
	'npm.getVersion': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		version?: Package | null;
	}>;
	'npm.getVersionDownloads': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		package?: string | null;
		downloads?: Record<string, number> | null;
		versionCount?: number | null;
	}>;
	'npm.listAdvisories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		versions?: Array<string> | null;
		advisories?: Array<{
			id?: number | null;
			url?: string | null;
			title?: string | null;
			severity?:
				| 'low'
				| 'moderate'
				| 'high'
				| 'critical'
				| (string & {})
				| null;
			vulnerableVersions?: string | null;
			cwe?: Array<string> | null;
			cvss?: {
				score?: number | null;
				vectorString?: string | null;
			} | null;
		}> | null;
	}>;
	'npm.listDependents': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		dependents?: Array<Dependent> | null;
		page?: Page | null;
	}>;
	'npm.listOrgPackages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		scopeType?: 'user' | 'org' | (string & {}) | null | null;
		packages?: Array<Dependent> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'npm.listRegistryChanges': SocialfetchResult<{
		changes?: Array<{
			seq?: number | null;
			name?: string | null;
			deleted?: boolean | null;
		}> | null;
		lastSeq?: number | null;
		page?: Page | null;
	}>;
	'npm.listRegistryPackages': SocialfetchResult<{
		packages?: Array<{
			name?: string | null;
		}> | null;
		total?: number | null;
		offset?: number | null;
		page?: Page | null;
	}>;
	'npm.listRegistryRecent': SocialfetchResult<{
		items?: Array<{
			name?: string | null;
			description?: string | null;
			publisher?: string | null;
			publishedAt?: string | null;
		}> | null;
		count?: number | null;
	}>;
	'npm.listUserPackages': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		username?: string | null;
		packages?: Array<Dependent> | null;
		total?: number | null;
		page?: Page | null;
	}>;
	'npm.listVersions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		name?: string | null;
		versions?: Array<Version> | null;
		versionCount?: number | null;
		unpublished?: {
			at?: string | null;
			versions?: Array<string> | null;
		} | null;
		page?: Page | null;
	}>;
	'npm.search': SocialfetchResult<{
		results?: Array<{
			name?: string | null;
			version?: string | null;
			description?: string | null;
			keywords?: Array<string> | null;
			license?: string | null;
			homepage?: string | null;
			repositoryUrl?: string | null;
			bugsUrl?: string | null;
			publishedAt?: string | null;
			publisher?: Publisher | null;
			maintainers?: Array<{
				username?: string | null;
			}> | null;
			score?: {
				final?: number | null;
				quality?: number | null;
				popularity?: number | null;
				maintenance?: number | null;
			} | null;
			searchScore?: number | null;
			downloads?: {
				weekly?: number | null;
				monthly?: number | null;
			} | null;
			dependentsCount?: number | null;
			indexedAt?: string | null;
		}> | null;
		total?: number | null;
		page?: Page | null;
	}>;
};
