// Generated from Rebrandly's OpenAPI spec (https://developers.rebrandly.com/openapi/openapi.public.yaml (Rebrandly API, version 7.0.2),
// fetched 2026-12-10); rebrandly-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type RebrandlyJsonValue =
	| null
	| boolean
	| number
	| string
	| RebrandlyJsonValue[]
	| { [key: string]: RebrandlyJsonValue | undefined };

export const REBRANDLY_OPERATION_IDS = [
	'account.countAppKeys',
	'account.get',
	'account.getBillingData',
	'account.getStats',
	'account.listAppKeys',
	'account.listFeatures',
	'account.listSubscriptions',
	'account.updateBillingData',
	'accountDomains.count',
	'accountDomains.countSearch',
	'accountDomains.countSubdomains',
	'accountDomains.countWorkspaces',
	'accountDomains.create',
	'accountDomains.delete',
	'accountDomains.disableAutorenew',
	'accountDomains.disableFallback',
	'accountDomains.disableHomepage',
	'accountDomains.enableAutorenew',
	'accountDomains.get',
	'accountDomains.list',
	'accountDomains.listSubdomains',
	'accountDomains.listWorkspaces',
	'accountDomains.search',
	'accountDomains.setFallback',
	'accountDomains.setHomepage',
	'accountDomains.update',
	'accountInvites.count',
	'accountInvites.countWorkspaces',
	'accountInvites.create',
	'accountInvites.createMany',
	'accountInvites.delete',
	'accountInvites.get',
	'accountInvites.list',
	'accountInvites.listWorkspaces',
	'accountInvites.resend',
	'accountWorkspaces.count',
	'accountWorkspaces.create',
	'accountWorkspaces.delete',
	'accountWorkspaces.get',
	'accountWorkspaces.invite',
	'accountWorkspaces.list',
	'accountWorkspaces.removeTtl',
	'accountWorkspaces.update',
	'addons.get',
	'addons.list',
	'analytics.query',
	'apps.count',
	'apps.create',
	'apps.delete',
	'apps.get',
	'apps.list',
	'apps.listLinks',
	'apps.update',
	'customAttributes.count',
	'customAttributes.create',
	'customAttributes.delete',
	'customAttributes.get',
	'customAttributes.list',
	'domains.count',
	'domains.get',
	'domains.getRegistrantData',
	'domains.list',
	'domains.share',
	'domains.unshare',
	'entitlements.countRevoked',
	'entitlements.listRevoked',
	'features.list',
	'linkRotator.create',
	'linkRotator.deleteAll',
	'linkRotator.get',
	'linkRotator.list',
	'linkRotator.replaceAll',
	'linkRotator.update',
	'linkRules.count',
	'linkRules.create',
	'linkRules.delete',
	'linkRules.get',
	'linkRules.list',
	'linkRules.update',
	'links.addTag',
	'links.attachApp',
	'links.attachScript',
	'links.bulkCreate',
	'links.bulkUpsert',
	'links.count',
	'links.countApps',
	'links.countScripts',
	'links.countSearch',
	'links.countSearchByBody',
	'links.countTags',
	'links.create',
	'links.delete',
	'links.deleteOpenGraph',
	'links.detachApp',
	'links.detachScript',
	'links.get',
	'links.getApp',
	'links.getOpenGraph',
	'links.list',
	'links.listApps',
	'links.listScripts',
	'links.listTags',
	'links.removeTag',
	'links.search',
	'links.searchByBody',
	'links.setOpenGraph',
	'links.toggleFavourite',
	'links.update',
	'plans.count',
	'plans.get',
	'plans.list',
	'plans.listFeatures',
	'reports.countExecutions',
	'reports.countTemplates',
	'reports.deleteTemplate',
	'reports.getSchedule',
	'reports.getTemplate',
	'reports.listExecutions',
	'reports.listResults',
	'reports.listTemplates',
	'reports.pauseSchedule',
	'reports.resumeSchedule',
	'reports.runSchedule',
	'reports.setSchedule',
	'scripts.count',
	'scripts.countLinks',
	'scripts.create',
	'scripts.delete',
	'scripts.get',
	'scripts.list',
	'scripts.listLinks',
	'scripts.update',
	'search.count',
	'search.query',
	'tags.count',
	'tags.countLinks',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.listLinks',
	'tags.update',
	'workspaces.count',
	'workspaces.countDomains',
	'workspaces.countInvites',
	'workspaces.countTeammates',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.getConversionTracking',
	'workspaces.getDomain',
	'workspaces.getFeatures',
	'workspaces.getTeammate',
	'workspaces.invite',
	'workspaces.list',
	'workspaces.listDomains',
	'workspaces.listInvites',
	'workspaces.listTeammates',
	'workspaces.removeTeammate',
	'workspaces.removeTtl',
	'workspaces.setTeammate',
	'workspaces.shareDomain',
	'workspaces.unshareDomain',
	'workspaces.update',
	'workspaces.updateConversionTracking',
] as const;

export type RebrandlyOperationId = (typeof REBRANDLY_OPERATION_IDS)[number];

/** Input for creating or updating a link */
export type RebrandlyLinkInputInput = {
	/** Target URL where the link redirects */
	destination: string;
	/** Custom URL path (auto-generated if not provided) */
	slashtag?: string;
	/** Domain public ID to use for the link */
	domainId?: string;
	/** Domain object (alternative to domainId) */
	domain?: {
		id?: string;
		fullName?: string;
	};
	/** Human-readable title */
	title?: string;
	/** Link description (requires links.notes feature) */
	description?: string;
	/** Scripts to attach (requires links.scripts feature) */
	scripts?: Array<{
		id?: string;
	}>;
	/** Time to live in seconds (requires links.expiration feature) */
	ttl?: number;
	/** Enable HTTPS */
	https?: boolean;
};

/** Input for creating/updating a rotator rule */
export type RebrandlyRotatorRuleInputInput = {
	/** Target destination URL */
	destination: string;
	/** Traffic weight percentage (0-100) */
	weight?: number;
	/** Rule priority/rank */
	rank?: number;
};

export type RebrandlyAccount = {
	/** Account public ID */
	id?: string | null;
	email?: string | null;
	fullName?: string | null;
	avatarUrl?: string | null;
	createdAt?: string | null;
	subscription?: {
		plan?: Record<string, RebrandlyJsonValue> | null;
		limits?: Record<string, RebrandlyJsonValue> | null;
		billing?: Record<string, RebrandlyJsonValue> | null;
	} | null;
};

/** Domain owned by the account */
export type RebrandlyAccountDomain = {
	/** Domain public ID (32 characters) */
	id?: string | null;
	/** Full domain name */
	fullName?: string | null;
	/** Top-level domain */
	topLevelDomain?: string | null;
	/** Domain type (USER = custom, SYSTEM = rebrandly provided) */
	type?: string | null;
	/** Owner account public ID */
	ownerId?: string | null;
	/** Domain provider name */
	provider?: string | null;
	/** Domain hierarchy level (1 = root domain) */
	level?: number | null;
	/** Whether domain is managed by Rebrandly */
	managed?: boolean | null;
	/** Whether HTTPS is enabled */
	https?: boolean | null;
	status?: {
		/** DNS verification status */
		dns?: string | null;
		/** Domain subscription status */
		subscription?: string | null;
	} | null;
	sharing?: {
		protocol?: {
			default?: string | null;
			allowed?: Array<string> | null;
		} | null;
	} | null;
	routing?: {
		addressing?: string | null;
		hostnames?: Array<{
			hostname?: string | null;
			layer?: string | null;
			managed?: boolean | null;
		}> | null;
		homepage?: {
			mode?: string | null;
			url?: string | null;
		} | null;
		fallback?: {
			mode?: string | null;
			url?: string | null;
			targetDomain?: string | null;
		} | null;
		/** Root URL for the domain */
		root?: string | null;
	} | null;
	/** Parent domain (for subdomains) */
	parent?: {
		id?: string | null;
		fullName?: string | null;
		managed?: boolean | null;
	} | null;
	/** Number of subdomains */
	subdomains?: number | null;
	/** DNS nameservers */
	nameservers?: Array<string> | null;
	/** Whether auto-renewal is enabled */
	autorenew?: boolean | null;
	/** Domain expiration information */
	expiration?: {
		date?: string | null;
		targetDate?: string | null;
	} | null;
	/** Domain pricing */
	price?: {
		registration?: number | null;
		renewal?: number | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Feature granted to an account */
export type RebrandlyAccountFeature = {
	/** Feature code identifier */
	id?: string | null;
	/** Feature configuration */
	config?: Record<string, RebrandlyJsonValue> | null;
	/** Whether the feature is revoked */
	revoked?: boolean | null;
	/** Whether this feature comes from an addon */
	isAddon?: boolean | null;
};

/** Purchasable addon for extending account capabilities */
export type RebrandlyAddon = {
	/** Addon public ID */
	id?: string | null;
	/** Resource type this addon applies to (e.g., 'links', 'domains') */
	resource?: string | null;
	/** Addon lifecycle type */
	lifecycle?: string | null;
	/** Whether this is a standard addon */
	isStandard?: boolean | null;
	/** Features granted by this addon */
	features?: Array<{
		/** Feature code */
		id?: string | null;
		/** Feature configuration */
		config?: Record<string, RebrandlyJsonValue> | null;
		isAddon?: boolean | null;
	}> | null;
	/** Block/unit configuration */
	block?: {
		/** Number of units in a block */
		units?: number | null;
	} | null;
	/** Available pricing deals for this addon */
	deals?: Array<{
		/** Deal public ID */
		id?: string | null;
		cycle?: {
			price?: {
				full?: number | null;
				net?: number | null;
				vat?: number | null;
			} | null;
			recurrence?: {
				interval?: string | null;
				count?: number | null;
			} | null;
		} | null;
		/** External payment provider ID */
		external?: string | null;
	}> | null;
};

/** Mobile app for deep linking */
export type RebrandlyApp = {
	/** App public ID */
	id?: string | null;
	/** App namespace/bundle identifier */
	namespace?: string | null;
	/** App display name */
	name?: string | null;
	/** URL scheme for deep linking */
	scheme?: string | null;
	/** Mobile platform type */
	type?: string | null;
	/** URL to app store listing */
	installUrl?: string | null;
	/** Deep link path template */
	path?: string | null;
	/** Fallback behavior when app is not installed */
	fallback?: {
		/** How to handle users without the app */
		mode?: string | null;
		/** Fallback destination URL */
		destination?: string | null;
	} | null;
	/** Whether the app is active */
	active?: boolean | null;
	/** Whether the app is marked as deleted */
	deleted?: boolean | null;
	/** Whether the app is being deleted */
	deleting?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** API key/credential for account access */
export type RebrandlyAppKey = {
	/** App key public ID */
	id?: string | null;
	/** Descriptive name for the key */
	name?: string | null;
	/** The API key value (only shown on creation) */
	apiKey?: string | null;
	/** Permission scopes granted to this key */
	scopes?: Array<string> | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Account billing information */
export type RebrandlyBillingData = {
	/** Customer/Company name (2-128 characters) */
	customerName?: string | null;
	/** Country code (ISO 2-letter) */
	country?: string | null;
	/** Tax country code if different from country */
	taxCountry?: string | null;
	/** Street address (2-256 characters) */
	address?: string | null;
	/** Additional address line */
	addressLine2?: string | null;
	/** City name (2-90 characters) */
	city?: string | null;
	/** State/Province (1-60 characters) */
	state?: string | null;
	/** Postal/ZIP code (max 20 characters) */
	postalCode?: string | null;
	/** Tax registration code (VAT number, etc.) */
	regCode?: string | null;
	/** Phone number (3-22 characters) */
	phoneNumber?: string | null;
};

export type RebrandlyConversionTrackingSettings = {
	/** Whether conversion tracking is enabled for this workspace */
	enabled?: boolean | null;
	/** Attribution window in days. `null` when conversion tracking is not configured or disabled. Defaults to 30 when enabled without specifying a value. */
	attributionWindow?: number | null;
	/** Whether the workspace Owner has created a conversion tracking API key. API keys are account-level resources always created by the account they belong to, so existence implies the Owner created it. The key value itself is never exposed. On the dedicated… */
	apiKeyCreatedByOwner?: boolean | null;
};

/** Custom attribute definition for links */
export type RebrandlyCustomAttribute = {
	/** Custom attribute public ID */
	id?: string | null;
	/** Attribute key name */
	key?: string | null;
	/** Attribute value type */
	type?: string | null;
};

export type RebrandlyDomain = {
	/** Domain public ID */
	id?: string | null;
	/** Full domain name */
	fullName?: string | null;
	/** TLD */
	topLevelDomain?: string | null;
	type?: string | null;
	status?: {
		dns?: string | null;
		subscription?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type RebrandlyFeature = {
	/** Feature code (e.g., 'links.tags') */
	id?: string | null;
	name?: string | null;
	description?: string | null;
	config?: Record<string, RebrandlyJsonValue> | null;
};

/** Account invite */
export type RebrandlyInvite = {
	/** Invite public ID */
	id?: string | null;
	/** Invitee's email address */
	email?: string | null;
	/** Role to be granted upon acceptance */
	role?: string | null;
	/** Invite status */
	status?: string | null;
	createdAt?: string | null;
	/** When the invite expires */
	expiresAt?: string | null;
	/** Workspaces the invitee will have access to */
	workspaces?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
};

export type RebrandlyLink = {
	/** Link public ID (link_public_id) */
	id?: string | null;
	/** Human-readable title for the link */
	title?: string | null;
	/** URL path component */
	slashtag?: string | null;
	/** Target URL where the link redirects */
	destination?: string | null;
	/** Complete short URL (domain + slashtag) */
	shortUrl?: string | null;
	/** Public ID of the domain used */
	domainId?: string | null;
	/** Full domain name */
	domainName?: string | null;
	/** Domain object with details */
	domain?: {
		id?: string | null;
		ref?: string | null;
		fullName?: string | null;
		sharing?: Record<string, RebrandlyJsonValue> | null;
	} | null;
	/** Number of clicks on the link */
	clicks?: number | null;
	/** Timestamp when link was created */
	createdAt?: string | null;
	/** Timestamp when link was last updated */
	updatedAt?: string | null;
	/** Link status */
	status?: string | null;
	/** Link description (only if links.notes feature is enabled) */
	description?: string | null;
	/** Workspace information */
	workspace?: {
		/** Workspace public ID */
		id?: string | null;
	} | null;
	/** Whether the link supports HTTPS */
	https?: boolean | null;
};

export type RebrandlyLinkRule = {
	/** Rule public ID */
	id?: string | null;
	rank?: number | null;
	destination?: string | null;
	conditions?: Array<{
		type?: string | null;
		value?: string | null;
	}> | null;
	createdAt?: string | null;
};

/** OpenGraph metadata for social sharing */
export type RebrandlyOpenGraph = {
	/** OpenGraph title */
	title?: string | null;
	/** OpenGraph description */
	description?: string | null;
	/** OpenGraph image URL */
	image?: string | null;
	/** Image width in pixels */
	imageWidth?: number | null;
	/** Image height in pixels */
	imageHeight?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type RebrandlyPlan = {
	/** Plan public ID */
	id?: string | null;
	name?: string | null;
	description?: string | null;
	price?: number | null;
	features?: Array<Record<string, RebrandlyJsonValue>> | null;
};

/** Report execution result */
export type RebrandlyReportExecution = {
	/** Execution public ID */
	id?: string | null;
	/** Template that was executed */
	templateId?: string | null;
	/** Execution status */
	status?: string | null;
	startedAt?: string | null;
	completedAt?: string | null;
	/** Execution result data */
	result?: Record<string, RebrandlyJsonValue> | null;
	/** Error message if execution failed */
	error?: string | null;
	createdAt?: string | null;
};

/** Report template schedule configuration */
export type RebrandlyReportSchedule = {
	/** Schedule public ID */
	id?: string | null;
	/** Associated template ID */
	templateId?: string | null;
	/** Whether the schedule is active */
	active?: boolean | null;
	/** Recurrence configuration */
	recurrence?: {
		/** Recurrence period unit */
		period?: string | null;
		/** Number of period units between executions */
		units?: number | null;
	} | null;
	/** Data timespan for each execution */
	timespan?: {
		unit?: string | null;
		units?: number | null;
	} | null;
	/** Timezone for scheduling (e.g., UTC, America/New_York) */
	timezone?: string | null;
	/** Next scheduled execution time */
	nextExecutionTimestamp?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Custom report template */
export type RebrandlyReportTemplate = {
	/** Template public ID */
	id?: string | null;
	/** Template name */
	name?: string | null;
	/** Template description */
	description?: string | null;
	/** Query definition for the report */
	query?: Record<string, RebrandlyJsonValue> | null;
	/** Schedule configuration */
	schedule?: {
		id?: string | null;
		frequency?: string | null;
		active?: boolean | null;
		nextRun?: string | null;
	} | null;
	/** Last time the report was executed */
	lastExecutionTimestamp?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Rotator rule for A/B testing or traffic distribution */
export type RebrandlyRotatorRule = {
	/** Rule public ID */
	id?: string | null;
	/** Rule priority/rank */
	rank?: number | null;
	/** Target destination URL */
	destination?: string | null;
	/** Traffic weight percentage (0-100) */
	weight?: number | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type RebrandlyScript = {
	/** Script public ID */
	id?: string | null;
	name?: string | null;
	/** Script code/content */
	value?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type RebrandlyTag = {
	/** Tag public ID */
	id?: string | null;
	name?: string | null;
	color?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Account teammate */
export type RebrandlyTeammate = {
	/** Teammate public ID */
	id?: string | null;
	/** Teammate's email address */
	email?: string | null;
	/** Teammate's full name */
	fullName?: string | null;
	/** Avatar image URL */
	avatarUrl?: string | null;
	/** Role within the account */
	role?: string | null;
	createdAt?: string | null;
	/** Teammate status */
	status?: string | null;
};

export type RebrandlyWorkspace = {
	/** Workspace public ID */
	id?: string | null;
	/** Workspace name */
	name?: string | null;
	/** Workspace avatar URL */
	avatarUrl?: string | null;
	/** Number of links in workspace */
	links?: number | null;
	/** Number of teammates in workspace */
	teammates?: number | null;
	/** Number of domains in workspace */
	domains?: number | null;
	owner?: {
		id?: string | null;
		email?: string | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	type?: string | null;
	default?: boolean | null;
	revoked?: boolean | null;
	role?: string | null;
	clicks?: number | null;
	sessions?: number | null;
	expiration?: {
		ttl?: number | null;
	} | null;
	/** Conversion tracking settings for this workspace. Only present when `include=conversionTracking` is requested on the list endpoint. */
	conversionTracking?: RebrandlyConversionTrackingSettings | null;
};

export type RebrandlyOperationInputs = {
	'account.countAppKeys': Record<string, never>;
	'account.get': Record<string, never>;
	'account.getBillingData': Record<string, never>;
	'account.getStats': Record<string, never>;
	'account.listAppKeys': {
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'account.listFeatures': {
		/** Filter by revoked status */
		revoked?: boolean;
	};
	'account.listSubscriptions': Record<string, never>;
	'account.updateBillingData': {
		/** Customer/Company name (2-128 characters) */
		customerName: string;
		/** Country code (ISO 2-letter) */
		country: string;
		/** Tax country code if different from country */
		taxCountry?: string;
		/** Street address (2-256 characters) */
		address: string;
		/** Additional address line */
		addressLine2?: string;
		/** City name (2-90 characters) */
		city: string;
		/** State/Province (1-60 characters) */
		state?: string;
		/** Postal/ZIP code (max 20 characters) */
		postalCode?: string;
		/** Tax registration code (VAT number, etc.) */
		regCode?: string;
		/** Phone number (3-22 characters) */
		phoneNumber?: string;
	};
	'accountDomains.count': {
		type?: 'USER' | 'SERVICE';
		active?: boolean;
	};
	'accountDomains.countSearch': {
		/** Search term */
		term?: string;
	};
	'accountDomains.countSubdomains': {
		domain_id: string;
	};
	'accountDomains.countWorkspaces': {
		domain_id: string;
		type?: string;
		revoked?: boolean;
		status?: 'attached';
	};
	'accountDomains.create': {
		/** Full domain name */
		fullName: string;
		/** Custom 404 page URL (requires feature) */
		custom404?: string;
		/** Custom homepage URL (requires feature) */
		customHomepage?: string;
		/** Enable HTTPS */
		https?: boolean;
		/** Domain provider */
		provider?: string;
		/** Custom nameservers */
		nameservers?: Array<string>;
	};
	'accountDomains.delete': {
		domain_id: string;
	};
	'accountDomains.disableAutorenew': {
		domain_id: string;
	};
	'accountDomains.disableFallback': {
		domain_id: string;
	};
	'accountDomains.disableHomepage': {
		domain_id: string;
	};
	'accountDomains.enableAutorenew': {
		domain_id: string;
	};
	'accountDomains.get': {
		/** Domain public ID (32 characters) */
		domain_id: string;
	};
	'accountDomains.list': {
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by domain type */
		type?: 'USER' | 'SERVICE';
		/** Filter by active status */
		active?: boolean;
	};
	'accountDomains.listSubdomains': {
		domain_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'accountDomains.listWorkspaces': {
		domain_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by workspace type */
		type?: string;
		/** Filter by revocation status */
		revoked?: boolean;
		/** Filter by attachment status */
		status?: 'attached';
	};
	'accountDomains.search': {
		/** Search term */
		term?: string;
	};
	'accountDomains.setFallback': {
		domain_id: string;
		/** Fallback destination URL */
		url?: string;
		/** Routing policy */
		policy?: 'redirect' | 'frame';
		/** Target domain for fallback */
		targetDomain?: string;
	};
	'accountDomains.setHomepage': {
		domain_id: string;
		/** Homepage destination URL */
		url: string;
		/** Routing policy */
		policy?: 'redirect' | 'frame';
	};
	'accountDomains.update': {
		domain_id: string;
		/** Enable auto-renewal */
		autorenew?: boolean;
		/** Enable HTTPS */
		https?: boolean;
	};
	'accountInvites.count': {
		status?: 'pending' | 'accepted' | 'expired';
	};
	'accountInvites.countWorkspaces': {
		invite_id: string;
		type?: string;
		/** Search term */
		term?: string;
	};
	'accountInvites.create': {
		/** Email address to invite */
		email: string;
		/** Role to grant (default is user) */
		role?: 'admin' | 'user' | 'guest' | 'viewer';
		/** Workspace IDs to grant access to */
		workspaces?: Array<string>;
	};
	'accountInvites.createMany': {
		emails: Array<string>;
		/** Workspace IDs to invite to */
		workspaces?: Array<string>;
	};
	'accountInvites.delete': {
		invite_id: string;
	};
	'accountInvites.get': {
		invite_id: string;
	};
	'accountInvites.list': {
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by invite status */
		status?: 'pending' | 'accepted' | 'expired';
	};
	'accountInvites.listWorkspaces': {
		invite_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Search term */
		term?: string;
		type?: string;
	};
	'accountInvites.resend': {
		invite_id: string;
	};
	'accountWorkspaces.count': {
		type?: string;
		/** Search term */
		term?: string;
		revoked?: boolean;
	};
	'accountWorkspaces.create': {
		name: string;
		type?: 'classic' | 'extended';
		expiration?: {
			ttl?: number;
		};
	};
	'accountWorkspaces.delete': {
		workspace_id: string;
		/** Move to trash instead of permanent delete */
		trash?: boolean;
	};
	'accountWorkspaces.get': {
		workspace_id: string;
	};
	'accountWorkspaces.invite': {
		workspace_id: string;
		emails: Array<string>;
		role?: 'admin' | 'user' | 'guest' | 'viewer';
	};
	'accountWorkspaces.list': {
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Search term */
		term?: string;
		type?: 'classic' | 'extended' | 'gallery';
		revoked?: boolean;
	};
	'accountWorkspaces.removeTtl': {
		workspace_id: string;
	};
	'accountWorkspaces.update': {
		workspace_id: string;
		name?: string;
	};
	'addons.get': {
		addon_id: string;
	};
	'addons.list': {
		/** Filter standard addons */
		standard?: boolean;
	};
	'analytics.query': {
		/** Workspace ID. The response covers this workspace only. */
		workspace?: string;
		/** Required unless `start_date` and `end_date` are sent. The span to count, in UTC. Day periods end today, today included. Month periods are whole calendar months ending with the current one. `last_24_hours` runs from the start of the current hour minus 24 hours to the end of the current hour, so… */
		period?:
			| 'last_24_hours'
			| 'last_7_days'
			| 'last_30_days'
			| 'last_3_months'
			| 'last_6_months'
			| 'last_12_months';
		/** First day of a custom range, used instead of `period`. Send it with `end_date`, and not with `period`. A date (`2026-11-01`) or a date-time with a time zone, counted as its UTC day. Send a `+` offset as `%2B`. Refused with `403` when it is after today, after `end_date`, or before the plan's… */
		start_date?: string;
		/** Last day of a custom range, included. Same format as `start_date`. A date after today counts as today. The range can be at most 730 days. */
		end_date?: string;
		/** Counts to return, as a comma-separated list or repeated as `metrics[]`. - `clicks`: all clicks. - `human_clicks`: clicks from people. - `human_qr`: QR code scans from people. - `bot_clicks`: clicks from bots. */
		metrics: Array<'clicks' | 'human_clicks' | 'human_qr' | 'bot_clicks'>;
		/** Splits the counts into one row per value. Leave it out for one row covering the whole workspace. Cannot be combined with `granularity`. - `link_id` rows carry `link` (`shortUrl`, `destination`) for links of this workspace; any other ID is labeled "Deleted link". Some workspaces have no per-link… */
		dimension?:
			| 'link_id'
			| 'referrer_host'
			| 'source_channel'
			| 'utm_campaign'
			| 'utm_source'
			| 'utm_medium'
			| 'utm_content'
			| 'utm_term'
			| 'country_code'
			| 'region_name'
			| 'city_name'
			| 'user_language_tag'
			| 'device_type'
			| 'device_platform'
			| 'browser';
		/** Returns a `series` of counts per period. Only without `dimension`; `hour` only with `last_24_hours`, `last_7_days`, `last_30_days`, or a custom range of 31 days or less. */
		granularity?: 'hour' | 'day' | 'month';
		/** Limits the counts to the given values. Keys are the `dimension` values above. Send several values by repeating the key: `filters[country_code][]=US&filters[country_code][]=PL`. Commas are not separators. A single value can be sent without `[]`. Values of one key match any of them; different keys… */
		filters?: Record<string, Array<string>>;
		/** `sort[metric]` (one of the requested metrics) and `sort[direction]`. Defaults to the first metric, descending. Only with `dimension`. */
		sort?: {
			metric?: string;
			direction?: 'asc' | 'desc';
		};
		/** Rows per page. Only with `dimension`. */
		limit?: number;
		/** Rows to skip, for the next page. Only with `dimension`. */
		offset?: number;
	};
	'apps.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term */
		term?: string;
	};
	'apps.create': {
		/** Workspace public ID */
		workspace?: string;
		/** App display name */
		name: string;
		/** App namespace/bundle identifier */
		namespace: string;
		/** URL scheme for deep linking */
		scheme?: string;
		type: 'ios' | 'android';
		/** URL to app store listing */
		installUrl?: string;
		/** Deep link path template */
		path?: string;
		fallback?: {
			mode?: 'web' | 'prompt';
			destination?: string;
		};
	};
	'apps.delete': {
		/** Workspace public ID */
		workspace?: string;
		app_id: string;
	};
	'apps.get': {
		/** Workspace public ID */
		workspace?: string;
		app_id: string;
	};
	'apps.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Search term */
		term?: string;
	};
	'apps.listLinks': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		app_id: string;
	};
	'apps.update': {
		/** Workspace public ID */
		workspace?: string;
		app_id: string;
		/** App display name */
		name: string;
		/** App namespace/bundle identifier */
		namespace: string;
		/** URL scheme for deep linking */
		scheme?: string;
		type: 'ios' | 'android';
		/** URL to app store listing */
		installUrl?: string;
		/** Deep link path template */
		path?: string;
		fallback?: {
			mode?: 'web' | 'prompt';
			destination?: string;
		};
	};
	'customAttributes.count': {
		/** Workspace public ID */
		workspace?: string;
		type?: string;
	};
	'customAttributes.create': {
		/** Workspace public ID */
		workspace?: string;
		/** Attribute key name */
		key: string;
		/** Attribute value type */
		type: 'string' | 'numeric';
	};
	'customAttributes.delete': {
		/** Workspace public ID */
		workspace?: string;
		custom_attribute_id: string;
	};
	'customAttributes.get': {
		/** Workspace public ID */
		workspace?: string;
		custom_attribute_id: string;
	};
	'customAttributes.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		type?: string;
	};
	'domains.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Filter by active status */
		active?: boolean;
		/** Filter by verification status */
		verified?: boolean;
	};
	'domains.get': {
		/** Workspace public ID */
		workspace?: string;
		/** Domain public ID (32 characters) */
		domain_id: string;
	};
	'domains.getRegistrantData': Record<string, never>;
	'domains.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by active status */
		active?: boolean;
		/** Filter by verification status */
		verified?: boolean;
		/** Filter by domain type */
		type?: 'user' | 'service';
	};
	'domains.share': {
		/** Workspace public ID */
		workspace?: string;
		/** Domain public ID to share */
		domain_id: string;
	};
	'domains.unshare': {
		/** Workspace public ID */
		workspace?: string;
		/** Domain public ID to unshare */
		domain_id: string;
	};
	'entitlements.countRevoked': Record<string, never>;
	'entitlements.listRevoked': Record<string, never>;
	'features.list': Record<string, never>;
	'linkRotator.create': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Target destination URL */
		destination: string;
		/** Traffic weight percentage (0-100) */
		weight?: number;
		/** Rule priority/rank */
		rank?: number;
	};
	'linkRotator.deleteAll': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'linkRotator.get': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Rotator rule public ID */
		rule_id: string;
	};
	'linkRotator.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'linkRotator.replaceAll': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Complete list of rotator rules */
		rules: Array<RebrandlyRotatorRuleInputInput>;
	};
	'linkRotator.update': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Rotator rule public ID */
		rule_id: string;
		/** Target destination URL */
		destination: string;
		/** Traffic weight percentage (0-100) */
		weight?: number;
		/** Rule priority/rank */
		rank?: number;
	};
	'linkRules.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'linkRules.create': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Redirect destination when conditions match */
		destination: string;
		/** Conditions that must match for rule to apply */
		conditions: Array<{
			/** Condition type */
			type?: 'device' | 'location' | 'time' | 'platform';
			/** Condition value to match */
			value?: string;
		}>;
		/** Rule priority (lower numbers evaluated first) */
		rank?: number;
	};
	'linkRules.delete': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Rule public ID */
		rule_id: string;
	};
	'linkRules.get': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Rule public ID */
		rule_id: string;
	};
	'linkRules.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Link public ID */
		link_id: string;
	};
	'linkRules.update': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Rule public ID */
		rule_id: string;
		/** Redirect destination when conditions match */
		destination?: string;
		/** Conditions that must match for rule to apply */
		conditions?: Array<{
			/** Condition type */
			type?: 'device' | 'location' | 'time' | 'platform';
			/** Condition value to match */
			value?: string;
		}>;
		/** Rule priority (lower numbers evaluated first) */
		rank?: number;
	};
	'links.addTag': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Tag public ID to assign */
		tag_id: string;
	};
	'links.attachApp': {
		/** Workspace public ID */
		workspace?: string;
		link_id: string;
		app_id: string;
		/** Deep link path */
		path?: string;
		/** Use as fallback destination */
		fallback?: boolean;
	};
	'links.attachScript': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Script public ID to attach */
		script_id: string;
	};
	'links.bulkCreate': {
		/** Workspace public ID */
		workspace?: string;
		links: Array<RebrandlyLinkInputInput>;
	};
	'links.bulkUpsert': {
		/** Workspace public ID */
		workspace?: string;
		links: Array<RebrandlyLinkInputInput>;
	};
	'links.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Filter by domain ID */
		'domain.id'?: string;
		/** Filter by favourite status */
		favourite?: boolean;
	};
	'links.countApps': {
		/** Workspace public ID */
		workspace?: string;
		link_id: string;
	};
	'links.countScripts': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'links.countSearch': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term, at least 2 characters (matches destination, slashtag and title) */
		term?: string;
		/** Only links with these statuses (`active`, `trashed`), sent comma-joined */
		status?: Array<'active' | 'trashed'>;
		/** Which part of the link the term is matched against (`destination`, `slashtag`), sent comma-joined */
		searchBy?: Array<'destination' | 'slashtag'>;
	};
	'links.countSearchByBody': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term to count matches */
		term?: string;
	};
	'links.countTags': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'links.create': {
		/** Workspace ID header (required by middleware) */
		workspace?: string;
		/** Target URL where the short link redirects */
		destination: string;
		/** Public ID of the domain to use (must be verified and shared with workspace) */
		domainId?: string;
		/** Alternative way to specify domain (legacy) */
		domain?: {
			id?: string;
		};
		/** Custom path component (auto-generated if not provided, must be unique) */
		slashtag?: string;
		/** Human-readable title for the link */
		title?: string;
		/** Link description (requires `links.notes` feature) */
		description?: string;
	};
	'links.delete': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'links.deleteOpenGraph': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'links.detachApp': {
		/** Workspace public ID */
		workspace?: string;
		link_id: string;
		app_id: string;
	};
	'links.detachScript': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Script public ID to detach */
		script_id: string;
	};
	'links.get': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'links.getApp': {
		/** Workspace public ID */
		workspace?: string;
		link_id: string;
		app_id: string;
	};
	'links.getOpenGraph': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
	};
	'links.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by domain ID */
		'domain.id'?: string;
		/** Filter by domain full name */
		'domain.fullName'?: string;
		/** Filter by exact slashtag */
		slashtag?: string;
		/** Filter by creator account ID */
		'creator.id'?: string;
		/** Filter by favourite status */
		favourite?: boolean;
		/** Filter by active status */
		'status.active'?: boolean;
		/** Only links created on or after this date (YYYY-MM-DD) */
		dateFrom?: string;
		/** Only links created on or before this date (YYYY-MM-DD) */
		dateTo?: string;
	};
	'links.listApps': {
		/** Workspace public ID */
		workspace?: string;
		link_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Search term */
		term?: string;
	};
	'links.listScripts': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'links.listTags': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Link public ID */
		link_id: string;
	};
	'links.removeTag': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Tag public ID to remove */
		tag_id: string;
	};
	'links.search': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term, at least 2 characters (matches destination, slashtag and title) */
		term?: string;
		/** Filter by domain ID */
		'domain.id'?: string;
		/** Filter by tag ID */
		'tag.id'?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Only links with these statuses (`active`, `trashed`), sent comma-joined */
		status?: Array<'active' | 'trashed'>;
		/** Which part of the link the term is matched against (`destination`, `slashtag`), sent comma-joined */
		searchBy?: Array<'destination' | 'slashtag'>;
	};
	'links.searchByBody': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term (matches destination, slashtag, title) */
		term?: string;
		domain?: {
			/** Filter by domain ID */
			id?: string;
		};
		tag?: {
			/** Filter by tag ID */
			id?: string;
		};
		/** Maximum results to return */
		limit?: number;
		/** Cursor for pagination */
		last?: string;
	};
	'links.setOpenGraph': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** OpenGraph title */
		title?: string;
		/** OpenGraph description */
		description?: string;
		/** OpenGraph image URL */
		image?: string;
	};
	'links.toggleFavourite': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** Set favourite status */
		favourite?: boolean;
	};
	'links.update': {
		/** Workspace public ID */
		workspace?: string;
		/** Link public ID */
		link_id: string;
		/** New destination URL */
		destination: string;
		/** New slashtag (must be unique for domain) */
		slashtag?: string;
		/** Link title for display */
		title: string;
		/** Link notes/description */
		description?: string;
		/** Mark as favourite */
		favourite?: boolean;
	};
	'plans.count': {
		isStandard?: boolean;
	};
	'plans.get': {
		plan_id: string;
	};
	'plans.list': {
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		isStandard?: boolean;
	};
	'plans.listFeatures': {
		plan_id: string;
	};
	'reports.countExecutions': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
	};
	'reports.countTemplates': {
		/** Workspace public ID */
		workspace?: string;
	};
	'reports.deleteTemplate': {
		/** Workspace public ID */
		workspace?: string;
		/** Template public ID */
		template_id: string;
	};
	'reports.getSchedule': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
	};
	'reports.getTemplate': {
		/** Workspace public ID */
		workspace?: string;
		/** Template public ID */
		template_id: string;
	};
	'reports.listExecutions': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'reports.listResults': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'reports.listTemplates': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by elapsed schedules */
		'schedule.elapsed'?: boolean;
		/** Filter by active schedules */
		'schedule.active'?: boolean;
	};
	'reports.pauseSchedule': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
	};
	'reports.resumeSchedule': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
	};
	'reports.runSchedule': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
	};
	'reports.setSchedule': {
		/** Workspace public ID */
		workspace?: string;
		template_id: string;
		/** Whether the schedule is active */
		active?: boolean;
		recurrence?: {
			period?: 'day' | 'week' | 'month';
			units?: number;
		};
		timespan?: {
			unit?: 'hour' | 'day' | 'week' | 'month';
			units?: number;
		};
		/** Timezone for scheduling */
		timezone?: string;
		/** Next scheduled execution time */
		nextExecutionTimestamp?: string;
	};
	'scripts.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Filter by active status */
		'status.active'?: boolean;
	};
	'scripts.countLinks': {
		/** Workspace public ID */
		workspace?: string;
		script_id: string;
	};
	'scripts.create': {
		/** Workspace public ID */
		workspace?: string;
		name: string;
		value: string;
	};
	'scripts.delete': {
		/** Workspace public ID */
		workspace?: string;
		/** Script public ID */
		script_id: string;
	};
	'scripts.get': {
		/** Workspace public ID */
		workspace?: string;
		/** Script public ID */
		script_id: string;
	};
	'scripts.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Filter by active status */
		'status.active'?: boolean;
	};
	'scripts.listLinks': {
		/** Workspace public ID */
		workspace?: string;
		script_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'scripts.update': {
		/** Workspace public ID */
		workspace?: string;
		/** Script public ID */
		script_id: string;
		name: string;
		value: string;
	};
	'search.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term */
		term?: string;
		mode?: 'strict' | 'flexible';
	};
	'search.query': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term */
		term?: string;
		linksLimit?: number;
		domainsLimit?: number;
		mode?: 'strict' | 'flexible';
	};
	'tags.count': {
		/** Workspace public ID */
		workspace?: string;
		/** Search term */
		term?: string;
		/** Filter by active status */
		'status.active'?: boolean;
	};
	'tags.countLinks': {
		/** Workspace public ID */
		workspace?: string;
		/** Tag public ID */
		tag_id: string;
	};
	'tags.create': {
		/** Workspace public ID */
		workspace?: string;
		/** Tag display name */
		name: string;
		/** Tag color (hex code) */
		color: string;
	};
	'tags.delete': {
		/** Workspace public ID */
		workspace?: string;
		/** Tag public ID */
		tag_id: string;
	};
	'tags.get': {
		/** Workspace public ID */
		workspace?: string;
		/** Tag public ID */
		tag_id: string;
	};
	'tags.list': {
		/** Workspace public ID */
		workspace?: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Search term */
		term?: string;
	};
	'tags.listLinks': {
		/** Workspace public ID */
		workspace?: string;
		/** Tag public ID */
		tag_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
	};
	'tags.update': {
		/** Workspace public ID */
		workspace?: string;
		/** Tag public ID */
		tag_id: string;
		/** New tag name */
		name?: string;
		/** New tag color (hex code) */
		color?: string;
	};
	'workspaces.count': {
		/** Search term */
		term?: string;
		type?: string;
		revoked?: boolean;
	};
	'workspaces.countDomains': {
		workspace_id: string;
		type?: string;
		status?: string;
	};
	'workspaces.countInvites': {
		workspace_id: string;
		status?: 'pending' | 'accepted' | 'expired';
	};
	'workspaces.countTeammates': {
		/** Search term */
		term?: string;
		workspace_id: string;
	};
	'workspaces.create': {
		/** Workspace name */
		name: string;
		type?: 'classic' | 'extended' | 'gallery';
		/** Workspace description */
		notes?: string;
		/** Workspace avatar URL */
		avatarUrl?: string;
		expiration?: {
			/** Link TTL in seconds */
			ttl?: number;
		};
	};
	'workspaces.delete': {
		workspace_id: string;
		/** Move to trash (soft delete) instead of permanent delete */
		trash?: boolean;
	};
	'workspaces.get': {
		workspace_id: string;
	};
	'workspaces.getConversionTracking': {
		/** The public ID of the workspace */
		workspace_id: string;
	};
	'workspaces.getDomain': {
		workspace_id: string;
		domain_id: string;
	};
	'workspaces.getFeatures': {
		workspace_id: string;
		/** Filter by revoked status */
		revoked?: boolean;
	};
	'workspaces.getTeammate': {
		workspace_id: string;
		teammate_id: string;
	};
	'workspaces.invite': {
		workspace_id: string;
		emails?: Array<string>;
		message?: string;
		role?: 'owner' | 'admin' | 'user' | 'guest' | 'viewer';
	};
	'workspaces.list': {
		/** Sorting criteria */
		orderBy?: 'name' | 'createdAt';
		/** Sorting direction */
		orderDir?: 'asc' | 'desc';
		/** Pagination offset */
		offset?: number;
		/** Pagination limit */
		limit?: number;
	};
	'workspaces.listDomains': {
		workspace_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		type?: 'user' | 'system';
		status?: string;
	};
	'workspaces.listInvites': {
		workspace_id: string;
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		status?: 'pending' | 'accepted' | 'expired';
	};
	'workspaces.listTeammates': {
		/** Maximum number of results (default 25, max 25) */
		limit?: number;
		/** Field to sort by */
		orderBy?: string;
		/** Sort direction */
		orderDir?: 'asc' | 'desc';
		/** Cursor for pagination (last item ID from previous page) */
		last?: string;
		/** Search term */
		term?: string;
		workspace_id: string;
	};
	'workspaces.removeTeammate': {
		workspace_id: string;
		teammate_id: string;
	};
	'workspaces.removeTtl': {
		workspace_id: string;
	};
	'workspaces.setTeammate': {
		workspace_id: string;
		teammate_id: string;
		/** Role to assign to the teammate */
		role?: 'admin' | 'user' | 'guest' | 'viewer';
	};
	'workspaces.shareDomain': {
		workspace_id: string;
		domain_id: string;
	};
	'workspaces.unshareDomain': {
		workspace_id: string;
		domain_id: string;
	};
	'workspaces.update': {
		workspace_id: string;
		name?: string;
		notes?: string;
		avatarUrl?: string;
		expiration?: {
			ttl?: number;
		};
	};
	'workspaces.updateConversionTracking': {
		/** The public ID of the workspace */
		workspace_id: string;
		/** Whether conversion tracking is enabled for this workspace */
		enabled: boolean;
		/** Attribution window in days. Defaults to 30 when enabling without specifying a value. When disabling, the previous value is preserved (from DB if not provided in body). */
		attributionWindow?: number;
	};
};

export type RebrandlyOperationOutputs = {
	'account.countAppKeys': {
		count?: number | null;
	};
	'account.get': RebrandlyAccount;
	'account.getBillingData': RebrandlyBillingData;
	'account.getStats': Record<string, RebrandlyJsonValue>;
	'account.listAppKeys': Array<RebrandlyAppKey>;
	'account.listFeatures': Array<RebrandlyAccountFeature>;
	'account.listSubscriptions': Array<{
		id?: string | null;
		planName?: string | null;
		startDate?: string | null;
		endDate?: string | null;
	}>;
	'account.updateBillingData': RebrandlyBillingData;
	'accountDomains.count': {
		count?: number | null;
	};
	'accountDomains.countSearch': {
		count?: number | null;
	};
	'accountDomains.countSubdomains': {
		count?: number | null;
	};
	'accountDomains.countWorkspaces': {
		count?: number | null;
	};
	'accountDomains.create': RebrandlyAccountDomain;
	'accountDomains.delete': RebrandlyAccountDomain;
	'accountDomains.disableAutorenew': Record<string, RebrandlyJsonValue>;
	'accountDomains.disableFallback': RebrandlyAccountDomain;
	'accountDomains.disableHomepage': RebrandlyAccountDomain;
	'accountDomains.enableAutorenew': Record<string, RebrandlyJsonValue>;
	'accountDomains.get': RebrandlyAccountDomain;
	'accountDomains.list': Array<RebrandlyAccountDomain>;
	'accountDomains.listSubdomains': Array<RebrandlyAccountDomain>;
	'accountDomains.listWorkspaces': Array<RebrandlyWorkspace>;
	'accountDomains.search': Array<RebrandlyAccountDomain>;
	'accountDomains.setFallback': RebrandlyAccountDomain;
	'accountDomains.setHomepage': RebrandlyAccountDomain;
	'accountDomains.update': RebrandlyAccountDomain;
	'accountInvites.count': {
		count?: number | null;
	};
	'accountInvites.countWorkspaces': {
		count?: number | null;
	};
	'accountInvites.create': RebrandlyInvite;
	'accountInvites.createMany': Record<string, RebrandlyJsonValue>;
	'accountInvites.delete': Record<string, RebrandlyJsonValue>;
	'accountInvites.get': RebrandlyInvite;
	'accountInvites.list': Array<RebrandlyInvite>;
	'accountInvites.listWorkspaces': Array<RebrandlyWorkspace>;
	'accountInvites.resend': Record<string, RebrandlyJsonValue>;
	'accountWorkspaces.count': {
		count?: number | null;
	};
	'accountWorkspaces.create': RebrandlyWorkspace;
	'accountWorkspaces.delete': Record<string, RebrandlyJsonValue>;
	'accountWorkspaces.get': RebrandlyWorkspace;
	'accountWorkspaces.invite': Record<string, RebrandlyJsonValue>;
	'accountWorkspaces.list': Array<RebrandlyWorkspace>;
	'accountWorkspaces.removeTtl': Record<string, RebrandlyJsonValue>;
	'accountWorkspaces.update': RebrandlyWorkspace;
	'addons.get': RebrandlyAddon;
	'addons.list': Array<RebrandlyAddon>;
	'analytics.query': {
		/** The span counted. `to` is exclusive. */
		range?: {
			from?: string | null;
			to?: string | null;
		} | null;
		granularity?: string | null;
		/** The requested metrics over the whole workspace, filters applied. */
		total?: Record<string, number> | null;
		/** Only with `dimension`. Clicks whose value is not known. */
		unknown?: Record<string, number> | null;
		/** Only with `dimension`. Rows across all pages. */
		totalRows?: number | null;
		rows?: Array<{
			key?: string | null;
			label?: string | null;
			/** Only for `link_id`, for a link of this workspace. */
			link?: {
				shortUrl?: string | null;
				destination?: string | null;
			} | null;
			/** Only for `referrer_host`. */
			channel?: string | null;
			metrics?: Record<string, number> | null;
			/** Only with `granularity`. */
			series?: Array<{
				period?: string | null;
				metrics?: Record<string, number> | null;
			}> | null;
		}> | null;
		/** The span the counts cover, and any part of it with no data. */
		coverage?: {
			from?: string | null;
			to?: string | null;
			/** `true` when `missing` is empty. */
			complete?: boolean | null;
			/** Ranges with no data. Show them as missing, not as zero clicks. */
			missing?: Array<{
				from?: string | null;
				to?: string | null;
				reason?: string | null;
			}> | null;
		} | null;
		/** Notes on the answer: - `per_link_excluded`: this workspace has no per-link data. A `link_id` breakdown returns no rows and `unknown` equals `total`. With a `link_id` filter, treat the counts as unavailable, not as zero. - `breakdown_truncated`: `source_channel` and `referrer_host` breakdowns… */
		caveats?: Array<{
			code?: string | null;
			/** The workspaces the caveat is about. */
			workspaceIds?: Array<string> | null;
			message?: string | null;
		}> | null;
		/** The last instant the counts cover. Clicks after it are not counted yet. */
		freshnessBoundary?: string | null;
	};
	'apps.count': {
		count?: number | null;
	};
	'apps.create': RebrandlyApp;
	'apps.delete': Record<string, RebrandlyJsonValue>;
	'apps.get': RebrandlyApp;
	'apps.list': Array<RebrandlyApp>;
	'apps.listLinks': Array<RebrandlyLink>;
	'apps.update': RebrandlyApp;
	'customAttributes.count': {
		count?: number | null;
	};
	'customAttributes.create': RebrandlyCustomAttribute;
	'customAttributes.delete': Record<string, RebrandlyJsonValue>;
	'customAttributes.get': RebrandlyCustomAttribute;
	'customAttributes.list': Array<RebrandlyCustomAttribute>;
	'domains.count': {
		/** Number of domains matching criteria */
		count?: number | null;
	};
	'domains.get': RebrandlyDomain;
	'domains.getRegistrantData': Record<string, RebrandlyJsonValue>;
	'domains.list': Array<RebrandlyDomain>;
	'domains.share': Record<string, RebrandlyJsonValue>;
	'domains.unshare': Record<string, RebrandlyJsonValue>;
	'entitlements.countRevoked': {
		count?: number | null;
	};
	'entitlements.listRevoked': {
		workspaces?: Array<RebrandlyWorkspace> | null;
		domains?: Array<RebrandlyDomain> | null;
		features?: Array<RebrandlyFeature> | null;
	};
	'features.list': Array<RebrandlyFeature>;
	'linkRotator.create': RebrandlyRotatorRule;
	'linkRotator.deleteAll': Record<string, RebrandlyJsonValue>;
	'linkRotator.get': RebrandlyRotatorRule;
	'linkRotator.list': Array<RebrandlyRotatorRule>;
	'linkRotator.replaceAll': Array<RebrandlyRotatorRule>;
	'linkRotator.update': RebrandlyRotatorRule;
	'linkRules.count': {
		count?: number | null;
	};
	'linkRules.create': RebrandlyLinkRule;
	'linkRules.delete': RebrandlyLinkRule;
	'linkRules.get': RebrandlyLinkRule;
	'linkRules.list': Array<RebrandlyLinkRule>;
	'linkRules.update': RebrandlyLinkRule;
	'links.addTag': Record<string, RebrandlyJsonValue>;
	'links.attachApp': Record<string, RebrandlyJsonValue>;
	'links.attachScript': Record<string, RebrandlyJsonValue>;
	'links.bulkCreate': {
		/** Number of links created */
		count?: number | null;
		links?: Array<RebrandlyLink> | null;
	};
	'links.bulkUpsert': {
		/** Number of links processed */
		count?: number | null;
		links?: Array<RebrandlyLink> | null;
	};
	'links.count': {
		count?: number | null;
	};
	'links.countApps': {
		count?: number | null;
	};
	'links.countScripts': {
		/** Number of scripts attached */
		count?: number | null;
	};
	'links.countSearch': {
		count?: number | null;
	};
	'links.countSearchByBody': {
		count?: number | null;
	};
	'links.countTags': {
		count?: number | null;
	};
	'links.create': RebrandlyLink;
	'links.delete': RebrandlyLink;
	'links.deleteOpenGraph': Record<string, RebrandlyJsonValue>;
	'links.detachApp': Record<string, RebrandlyJsonValue>;
	'links.detachScript': Record<string, RebrandlyJsonValue>;
	'links.get': RebrandlyLink;
	'links.getApp': RebrandlyApp;
	'links.getOpenGraph': RebrandlyOpenGraph;
	'links.list': Array<RebrandlyLink>;
	'links.listApps': Array<RebrandlyApp>;
	'links.listScripts': Array<RebrandlyScript>;
	'links.listTags': Array<RebrandlyTag>;
	'links.removeTag': Record<string, RebrandlyJsonValue>;
	'links.search': Array<RebrandlyLink>;
	'links.searchByBody': Array<RebrandlyLink>;
	'links.setOpenGraph': RebrandlyOpenGraph;
	'links.toggleFavourite': RebrandlyLink;
	'links.update': RebrandlyLink;
	'plans.count': {
		count?: number | null;
	};
	'plans.get': RebrandlyPlan;
	'plans.list': Array<RebrandlyPlan>;
	'plans.listFeatures': Array<{
		/** Feature code */
		id?: string | null;
		/** Feature configuration (present for plan-specific overrides) */
		config?: Record<string, RebrandlyJsonValue> | null;
	}>;
	'reports.countExecutions': {
		count?: number | null;
	};
	'reports.countTemplates': {
		/** Number of report templates */
		count?: number | null;
	};
	'reports.deleteTemplate': RebrandlyReportTemplate;
	'reports.getSchedule': RebrandlyReportSchedule;
	'reports.getTemplate': RebrandlyReportTemplate;
	'reports.listExecutions': Array<RebrandlyReportExecution>;
	'reports.listResults': Array<RebrandlyReportExecution>;
	'reports.listTemplates': Array<RebrandlyReportTemplate>;
	'reports.pauseSchedule': Record<string, RebrandlyJsonValue>;
	'reports.resumeSchedule': Record<string, RebrandlyJsonValue>;
	'reports.runSchedule': Record<string, RebrandlyJsonValue>;
	'reports.setSchedule': RebrandlyReportSchedule;
	'scripts.count': {
		/** Number of scripts matching criteria */
		count?: number | null;
	};
	'scripts.countLinks': {
		count?: number | null;
	};
	'scripts.create': RebrandlyScript;
	'scripts.delete': RebrandlyScript;
	'scripts.get': RebrandlyScript;
	'scripts.list': Array<RebrandlyScript>;
	'scripts.listLinks': Array<RebrandlyLink>;
	'scripts.update': RebrandlyScript;
	'search.count': {
		/** Number of matching links */
		links?: number | null;
		/** Number of matching domains */
		domains?: number | null;
	};
	'search.query': {
		links?: Array<RebrandlyLink> | null;
		domains?: Array<RebrandlyDomain> | null;
	};
	'tags.count': {
		/** Total number of tags matching criteria */
		count?: number | null;
	};
	'tags.countLinks': {
		/** Number of links with this tag */
		count?: number | null;
	};
	'tags.create': RebrandlyTag;
	'tags.delete': RebrandlyTag;
	'tags.get': RebrandlyTag;
	'tags.list': Array<RebrandlyTag>;
	'tags.listLinks': Array<RebrandlyLink>;
	'tags.update': RebrandlyTag;
	'workspaces.count': {
		count?: number | null;
	};
	'workspaces.countDomains': {
		count?: number | null;
	};
	'workspaces.countInvites': {
		count?: number | null;
	};
	'workspaces.countTeammates': {
		count?: number | null;
	};
	'workspaces.create': RebrandlyWorkspace;
	'workspaces.delete': Record<string, RebrandlyJsonValue>;
	'workspaces.get': RebrandlyWorkspace;
	'workspaces.getConversionTracking': RebrandlyConversionTrackingSettings;
	'workspaces.getDomain': RebrandlyDomain;
	'workspaces.getFeatures': Array<RebrandlyAccountFeature>;
	'workspaces.getTeammate': RebrandlyTeammate;
	'workspaces.invite': Record<string, RebrandlyJsonValue>;
	'workspaces.list': Array<{
		/** Unique identifier of the workspace */
		id?: string | null;
		/** Name of the workspace */
		name?: string | null;
		/** Whether this is the default (main) workspace */
		default?: boolean | null;
		/** Type of workspace */
		type?: string | null;
		/** UTC creation date/time of the workspace */
		createdAt?: string | null;
		/** Workspace owner details */
		owner?: {
			/** Unique identifier of the owner */
			id?: string | null;
			/** Username of the owner */
			username?: string | null;
		} | null;
		/** The authenticated user's role in this workspace */
		role?: string | null;
		/** Subscription information derived from the workspace owner's plan */
		subscription?: {
			/** The subscription plan category of the workspace owner (e.g. free, growth, enterprise) */
			category?: string | null;
			/** Resource usage and limits for the workspace owner's account */
			limits?: {
				domains?: {
					/** Number of domains used */
					used?: number | null;
					/** Number of domains included in the plan */
					included?: number | null;
				} | null;
			} | null;
			/** Billing information */
			billing?: {
				/** Extra billing details */
				extra?: Record<string, RebrandlyJsonValue> | null;
			} | null;
		} | null;
	}>;
	'workspaces.listDomains': Array<RebrandlyDomain>;
	'workspaces.listInvites': Array<RebrandlyInvite>;
	'workspaces.listTeammates': Array<RebrandlyTeammate>;
	'workspaces.removeTeammate': Record<string, RebrandlyJsonValue>;
	'workspaces.removeTtl': Record<string, RebrandlyJsonValue>;
	'workspaces.setTeammate': Record<string, RebrandlyJsonValue>;
	'workspaces.shareDomain': Record<string, RebrandlyJsonValue>;
	'workspaces.unshareDomain': Record<string, RebrandlyJsonValue>;
	'workspaces.update': RebrandlyWorkspace;
	'workspaces.updateConversionTracking': RebrandlyConversionTrackingSettings;
};
